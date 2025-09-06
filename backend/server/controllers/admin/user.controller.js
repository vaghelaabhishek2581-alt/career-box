const userService = require('../../services/admin/user.service');

const getUserStats = async (req, res) => {
  try {
    const data = await userService.getUserStats();
    res.status(200).json({ success: true, data });
  } catch (error) {
    console.log(`Error fetching user stats: ${error.message}`);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user stats',
      error: error.message
    });
  }
};

const listUserInquiries = async (req, res) => {
  try {
    const data = await userService.listUserInquiries(req.query || {});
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

const adminCreateUserWithVerification = async (req, res) => {
  try {
    const data = await userService.adminCreateUserWithVerification(req.body || {});
    res.status(200).json({ success: true, data });
  } catch (error) {
    console.log(`Error while creating new user by admin: ${error.message}`);
    res.status(500).json({
      success: false,
      message: 'Failed to create new user by admin',
      error: error.message
    });
  }

}
const changeUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body || {};

    const data = await userService.changeUserStatus(id, status);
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
    getUserStats,
    listUserInquiries,
    changeUserStatus,
    adminCreateUserWithVerification
 };