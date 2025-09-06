const generalInquiryService = require('../../services/admin/generalInquiry.service');

const getGeneralInquiryLeadStats = async (req, res) => {
  try {
    const data = await generalInquiryService.getLeadStats();
    res.status(200).json({ success: true, data });
  } catch (error) {
    console.log(`Error fetching lead stats: ${error.message}`);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch lead stats',
      error: error.message
    });
  }
};

const listGeneralInquiryInquiries = async (req, res) => {
  try {
    const data = await generalInquiryService.listStudentInquiries(req.query || {});
    res.status(200).json({ success: true, data });
  } catch (error) {
    console.log(`Error fetching student inquiries: ${error.message}`);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch student inquiries',
      error: error.message
    });
  }
};

const changeGeneralInquiryLeadStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body || {};

    const data = await generalInquiryService.changeLeadStatus(id, status);
    res.status(200).json({ success: true, data });
  } catch (error) {
    console.log(`Error fetching student inquiries: ${error.message}`);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch student inquiries',
      error: error.message
    });
  }
};

module.exports = { 
    getGeneralInquiryLeadStats,
    listGeneralInquiryInquiries,
    changeGeneralInquiryLeadStatus
 };