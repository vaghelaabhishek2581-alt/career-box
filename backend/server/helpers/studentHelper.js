const model = require('../models');
const mongoose = require('mongoose');

function getMonthRanges(now = new Date()) {
  const currentStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const currentEnd   = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const prevStart    = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const prevEnd      = currentStart;
  return { currentStart, currentEnd, prevStart, prevEnd };
}

const ALLOWED_STATUSES = ["Pending", "Resolved", "Rejected"];

function pct(current, previous) {
  if (!previous && !current) return 0;
  if (!previous) return 100;
  return ((current - previous) / previous) * 100;
}

function rangeFacet(start, end) {
  return [
    { $match: { createdAt: { $gte: start, $lt: end } } },
    {
      $group: {
        _id: null,
        total:   { $sum: 1 },
        pending:  { $sum: { $cond: [{ $in: ['$status', ['Pending','pending']] }, 1, 0] } },
        resolved: { $sum: { $cond: [{ $in: ['$status', ['Resolved','resolved']] }, 1, 0] } },
        rejected: { $sum: { $cond: [{ $in: ['$status', ['Rejected','rejected']] }, 1, 0] } },
      }
    },
    { $project: { _id: 0, total: 1, pending: 1, resolved: 1, rejected: 1 } }
  ];
}

const getLeadStats = async () => {
  const { currentStart, currentEnd, prevStart, prevEnd } = getMonthRanges();

  const [row] = await model.Lead.aggregate([
    {
      $facet: {
        current:  rangeFacet(currentStart, currentEnd),
        previous: rangeFacet(prevStart, prevEnd),
      }
    },
    {
      $project: {
        current:  { $ifNull: [{ $arrayElemAt: ['$current', 0] },  { total: 0, pending: 0, resolved: 0, rejected: 0 }] },
        previous: { $ifNull: [{ $arrayElemAt: ['$previous', 0] }, { total: 0, pending: 0, resolved: 0, rejected: 0 }] }
      }
    }
  ]);

  const cur = row?.current  || { total: 0, pending: 0, resolved: 0, rejected: 0 };
  const prv = row?.previous || { total: 0, pending: 0, resolved: 0, rejected: 0 };

  return {
    meta: {
      period: 'month',
      currentRange: { start: currentStart, end: currentEnd },
      previousRange:{ start: prevStart, end: prevEnd }
    },
    tiles: {
      total:    { value: cur.total,    changePct: pct(cur.total,    prv.total) },
      pending:  { value: cur.pending,  changePct: pct(cur.pending,  prv.pending) },
      resolved: { value: cur.resolved, changePct: pct(cur.resolved, prv.resolved) },
      rejected: { value: cur.rejected, changePct: pct(cur.rejected, prv.rejected) }
    }
  };
};

const toObjectId = (id) =>
  mongoose.isValidObjectId(id) ? new mongoose.Types.ObjectId(id) : undefined;

const parseDate = (str) => {
  if (!str) return null;
  // allow dd-mm-yyyy
  const m = /^(\d{2})-(\d{2})-(\d{4})$/.exec(String(str));
  if (m) return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
  // allow ISO / any Date.parse-able
  const t = Date.parse(str);
  return Number.isNaN(t) ? null : new Date(t);
};

const startOfDay = (d) => { const x = new Date(d); x.setHours(0,0,0,0); return x; };
const endOfDay   = (d) => { const x = new Date(d); x.setHours(23,59,59,999); return x; };

const buildBaseMatch = ({ status, source, organizationId, organizationCourseId, startDate, endDate }) => {
  const match = {};

  if (status) {
    const s = String(status);
    match.status = { $in: [s, s.toLowerCase(), s[0].toUpperCase() + s.slice(1).toLowerCase()] };
  }
  if (source) match.source = source;
  if (organizationId && toObjectId(organizationId)) match.organizationId = toObjectId(organizationId);
  if (organizationCourseId && toObjectId(organizationCourseId)) match.organizationCourseId = toObjectId(organizationCourseId);

  const sDate = parseDate(startDate);
  const eDate = parseDate(endDate);
  if (sDate && eDate) match.createdAt = { $gte: startOfDay(sDate), $lte: endOfDay(eDate) };
  else if (sDate) match.createdAt = { $gte: startOfDay(sDate) };
  else if (eDate) match.createdAt = { $lte: endOfDay(eDate) };

  return match;
};

const sortMap = (sortBy = 'createdAt', sort = 'desc') => {
  const dir = String(sort).toLowerCase() === 'asc' ? 1 : -1;
  switch (String(sortBy).toLowerCase()) {
    case 'name':
    case 'student':
      return { studentName: dir };
    case 'status':
      return { status: dir };
    case 'course':
      return { courseName: dir };
    case 'institute':
      return { instituteName: dir };
    default:
      return { createdAt: dir };
  }
};

const listStudentInquiries = async (query = {}) => {
  const {
    search,
    status,
    startDate,
    endDate,
    page = 1,
    limit = 10,
    sortBy = 'createdAt',
    sort = 'desc',
    source,
    organizationId,
    organizationCourseId,
    courseId,
  } = query;

  const pageNum = Number(page) > 0 ? Number(page) : 1;
  const limitNum = Number(limit) > 0 ? Number(limit) : 10;
  const skip = (pageNum - 1) * limitNum;

  const baseMatch = buildBaseMatch({
    status, source, organizationId, organizationCourseId, startDate, endDate
  });

  const pipeline = [
    { $match: baseMatch },

    {
      $lookup: {
        from: 'users',
        localField: 'userId',
        foreignField: '_id',
        as: 'user'
      }
    },
    { $unwind: { path: '$user', preserveNullAndEmptyArrays: true } },

    // UserProfile
    {
      $lookup: {
        from: 'userprofiles',
        let: { uid: '$userId' },
        pipeline: [
          { $match: { $expr: { $eq: ['$userId', '$$uid'] } } },
          { $limit: 1 }
        ],
        as: 'profile'
      }
    },
    { $unwind: { path: '$profile', preserveNullAndEmptyArrays: true } },

    // OrganizationCourse
    {
      $lookup: {
        from: 'organizationcourses',
        localField: 'organizationCourseId',
        foreignField: '_id',
        as: 'oc'
      }
    },
    { $unwind: { path: '$oc', preserveNullAndEmptyArrays: true } },

    // Course
    {
      $lookup: {
        from: 'courses',
        localField: 'oc.courseId',
        foreignField: '_id',
        as: 'course'
      }
    },
    { $unwind: { path: '$course', preserveNullAndEmptyArrays: true } },

    // Organization (prefer lead.organizationId else oc.organizationId)
    {
      $lookup: {
        from: 'organizations',
        let: { oid: { $ifNull: ['$organizationId', '$oc.organizationId'] } },
        pipeline: [
          { $match: { $expr: { $eq: ['$_id', '$$oid'] } } },
          { $limit: 1 }
        ],
        as: 'org'
      }
    },
    { $unwind: { path: '$org', preserveNullAndEmptyArrays: true } },

    // Computed fields
    {
      $addFields: {
        // Student ID = User _id (string)
        studentIdStr: { $toString: { $ifNull: ['$user._id', '$userId'] } },

        studentName: {
          $let: {
            vars: {
              first: { $ifNull: ['$profile.profileInformation.basicProfile.firstName', ''] },
              last:  { $ifNull: ['$profile.profileInformation.basicProfile.lastName',  ''] }
            },
            in: {
              $ifNull: [
                { $ifNull: ['$user.fullName', '$user.name'] },
                { $trim: { input: { $concat: ['$$first', ' ', '$$last'] } } }
              ]
            }
          }
        },
        studentEmail: {
          $ifNull: [
            '$user.email',
            { $arrayElemAt: ['$profile.profileInformation.contactDetails.emailAddresses.email', 0] }
          ]
        },
        studentPhone: {
          $let: {
            vars: {
              cc: { $ifNull: [{ $arrayElemAt: ['$profile.profileInformation.contactDetails.phoneNumbers.countryCode', 0] }, '' ] },
              num:{ $ifNull: [{ $arrayElemAt: ['$profile.profileInformation.contactDetails.phoneNumbers.number', 0] }, '' ] }
            },
            in: { $trim: { input: { $concat: ['$$cc', ' ', '$$num'] } } }
          }
        },
        studentCity:    { $arrayElemAt: ['$profile.profileInformation.contactDetails.locations.city', 0] },
        studentCountry: { $arrayElemAt: ['$profile.profileInformation.contactDetails.locations.country', 0] },

        courseName: {
          $ifNull: [
            '$course.name',
            { $ifNull: ['$course.courseName', '$course.title'] }
          ]
        },
        instituteName: { $ifNull: ['$org.profileInfo.organizationName', null] },

        // For filtering later if needed
        orgId: { $ifNull: ['$organizationId', '$oc.organizationId'] },
        crsId: '$oc.courseId',

        // Subject is always fixed
        fixedSubject: 'Admission Query',
        // Message straight from Lead
        messageText: { $ifNull: ['$message', ''] }
      }
    },
  ];

  // Optional filter by courseId
  if (courseId && toObjectId(courseId)) {
    pipeline.push({ $match: { crsId: toObjectId(courseId) } });
  }

  // Search (now also checks studentId)
  if (search && String(search).trim()) {
    const regex = new RegExp(String(search).trim(), 'i');
    pipeline.push({
      $match: {
        $or: [
          { studentName: regex },
          { studentEmail: regex },
          { studentPhone: regex },
          { messageText: regex },
          { courseName: regex },
          { instituteName: regex },
          { studentCity: regex },
          { studentCountry: regex },
          { studentIdStr: regex }
        ]
      }
    });
  }

  // Final projection + pagination
  pipeline.push(
    {
      $project: {
        _id: 1,
        createdAt: 1,
        status: 1,
        source: 1,

        // NEW: subject/message
        subject: '$fixedSubject',
        message: '$messageText',

        student: {
          studentId: '$studentIdStr',    // NEW: user _id as studentId
          name:  '$studentName',
          city:  '$studentCity',
          state: null,
          country: '$studentCountry'
        },
        contact: {
          email: '$studentEmail',
          phone: '$studentPhone'
        },
        course:    { name: '$courseName' },
        institute: { name: '$instituteName' }
      }
    },
    { $sort: sortMap(sortBy, sort) },
    {
      $facet: {
        rows: [
          { $skip: skip },
          { $limit: limitNum }
        ],
        totalCount: [
          { $count: 'count' }
        ]
      }
    }
  );

  const [res] = await model.Lead.aggregate(pipeline);
  const rows = res?.rows || [];
  const total = res?.totalCount?.[0]?.count || 0;

  return {
    rows,
    meta: {
      page: pageNum,
      limit: limitNum,
      total,
      totalPages: Math.ceil(total / limitNum),
      sortBy,
      sort
    }
  };
};

const changeLeadStatusHelper = async (id, status) => {
  if (!ALLOWED_STATUSES.includes(status)) {
    throw new Error(`Invalid status. Allowed: ${ALLOWED_STATUSES.join(", ")}`);
  }
  const updated = await model.Lead.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  );
  if (!updated) {
    throw new Error("Lead not found");
  }
  return updated;
};

module.exports = { 
  getLeadStats,
  listStudentInquiries,
  changeLeadStatusHelper
};
