const generalInquiry = require('../models/generalInquiry.modal');

const pctChange = (curr, prev) => {
  if (prev === 0) return curr > 0 ? 100 : 0;
  return Number((((curr - prev) / prev) * 100).toFixed(2));
};
const startOfMonth = (d = new Date()) => {
  const x = new Date(d);
  x.setUTCDate(1);
  x.setUTCHours(0, 0, 0, 0);
  return x;
};
const startOfPrevMonth = (d = new Date()) => {
  const s = startOfMonth(d);
  s.setUTCMonth(s.getUTCMonth() - 1);
  return s;
};

// ---- main
const getLeadStats = async () => {
  try {
    const now = new Date();
    const thisMonthStart = startOfMonth(now);
    const lastMonthStart = startOfPrevMonth(now);

    const [totalNow, pendingNow, resolvedNow, rejectedNow] = await Promise.all([
      generalInquiry.countDocuments({}),
      generalInquiry.countDocuments({ status: 'pending' }),
      generalInquiry.countDocuments({ status: 'resolved' }),
      generalInquiry.countDocuments({ status: 'rejected' }),
    ]);

    const [
      totalLastMonth,
      pendingLastMonth,
      resolvedLastMonth,
      rejectedLastMonth,
    ] = await Promise.all([
      generalInquiry.countDocuments({ createdAt: { $lt: thisMonthStart } }),
      generalInquiry.countDocuments({ status: 'pending',  updatedAt: { $lt: thisMonthStart } }),
      generalInquiry.countDocuments({ status: 'resolved', updatedAt: { $lt: thisMonthStart } }),
      generalInquiry.countDocuments({ status: 'rejected', updatedAt: { $lt: thisMonthStart } }),
    ]);

    return {
      success: true,
      data: {
        totalInquiries: {
          count: totalNow,
          changePct: pctChange(totalNow, totalLastMonth),
        },
        pendingInquiries: {
          count: pendingNow,
          changePct: pctChange(pendingNow, pendingLastMonth),
        },
        resolvedInquiries: {
          count: resolvedNow,
          changePct: pctChange(resolvedNow, resolvedLastMonth),
        },
        rejectedInquiries: {
          count: rejectedNow,
          changePct: pctChange(rejectedNow, rejectedLastMonth),
        },
      },
    };
  } catch (error) {
    console.log(`Lead stats retrieval failed: ${error.message}`);
    return { success: false, message: 'Failed to retrieve lead stats' };
  }
};

const escapeRegex = (s = "") => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const listStudentInquiries = async (query = {}) => {
  try {
    const {
      search,                 // matches fullName / email / phone
      type,                   // maps to fieldOfInterest
      status,                 // optional: "pending" | "resolved" | "rejected"
      page = 1,
      limit = 10,
      sortBy = "createdAt",   // "createdAt" | "updatedAt" | "fullName" | "email"
      sort = "desc",          // "asc" | "desc"
    } = query;

    const pageNum  = Math.max(parseInt(page, 10) || 1, 1);
    const pageSize = Math.max(parseInt(limit, 10) || 10, 1);
    const skip     = (pageNum - 1) * pageSize;

    const match = {};

    // search by name/email/phone
    if (search && String(search).trim()) {
      const rx = new RegExp(escapeRegex(String(search).trim()), "i");
      match.$or = [{ fullName: rx }, { email: rx }, { phone: rx }];
    }

    // map "type" -> fieldOfInterest (supports string or array)
    if (Array.isArray(type) && type.length) {
      match.fieldOfInterest = { $in: type };
    } else if (typeof type === "string" && type.trim()) {
      // exact match; if you prefer partial, use {$regex: new RegExp(escapeRegex(type), "i")}
      match.fieldOfInterest = type.trim();
    }

    // optional status filter
    if (status) match.status = status;

    // sorting
    const allowedSort = new Set(["createdAt", "updatedAt", "fullName", "email"]);
    const sortField = allowedSort.has(String(sortBy)) ? String(sortBy) : "createdAt";
    const sortDir   = String(sort).toLowerCase() === "asc" ? 1 : -1;

    const [items, total] = await Promise.all([
      generalInquiry
        .find(match)
        .sort({ [sortField]: sortDir, _id: 1 })
        .skip(skip)
        .limit(pageSize)
        .lean(),
      generalInquiry.countDocuments(match),
    ]);

    return {
      success: true,
      data: items,
      pagination: {
        total,
        page: pageNum,
        limit: pageSize,
        totalPages: Math.ceil(total / pageSize),
      },
    };
  } catch (error) {
    console.log(`Student inquiries retrieval failed: ${error.message}`);
    throw new Error(`Student inquiries retrieval failed: ${error.message}`);
  }
};


  const changeLeadStatusHelper = async (id, status) => {
    try {
      return await generalInquiry.findByIdAndUpdate(id, { status }, { new: true });
    } catch (error) {
      console.log(`Error while updating status: ${error.message}`);
      throw new Error(`Error while updating status: ${error.message}`);
    }
  };
  const changeLeadStatus = async (id, status) => { 
    try {     
      const allowed = ["pending", "resolved", "rejected"];
      if (!allowed.includes(status)) {
        throw new Error(`Invalid status: ${status}. Allowed: ${allowed.join(", ")}`);
      }
      const updated = await generalInquiry.findByIdAndUpdate(
        id,
        { $set: { status } },
        { new: true, runValidators: true }
      ).lean();
      if (!updated) {
        return { success: false, message: "Inquiry not found" };
      }
      return { success: true, data: updated };
    } catch (error) {
      console.log(`Error while updating status: ${error.message}`);
      throw new Error(`Error while updating status: ${error.message}`);
    }
  };
  
  
  module.exports = {
    getLeadStats,
    listStudentInquiries,
    changeLeadStatus,
    changeLeadStatusHelper
  };