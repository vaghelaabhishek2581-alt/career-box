const studentInquirieService = require('../../services/admin/studentInquirie.service');

const getLeadStats = async (req, res) => {
  try {
    const data = await studentInquirieService.getLeadStats();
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

const listStudentInquiries = async (req, res) => {
  try {
    const data = await studentInquirieService.listStudentInquiries(req.query || {});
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

const changeLeadStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body || {};

    const data = await studentInquirieService.changeLeadStatus(id, status);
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
    getLeadStats,
    listStudentInquiries,
    changeLeadStatus
 };