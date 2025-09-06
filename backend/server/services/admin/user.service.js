const studentInquirieHelper = require('../../helpers/userHelper');

const getUserStats = async () => {
    try {
      const stats = await studentInquirieHelper.getUserStats();
      return stats;
    } catch (error) {
      console.log(`Lead stats retrieval failed: ${error.message}`);
      throw new Error(`Lead stats retrieval failed: ${error.message}`);
    }
  };
  
  const listUserInquiries = async (query) => {
    try {
      return await studentInquirieHelper.listUserInquiries(query);
    } catch (error) {
      console.log(`Student inquiries retrieval failed: ${error.message}`);
      throw new Error(`Student inquiries retrieval failed: ${error.message}`);
    }
  };

  const adminCreateUserWithVerification = async (data) => {
    try {
      return await studentInquirieHelper.adminCreateUserWithVerification(data);
    } catch (error) {
      console.log(`Error while adding a new user: ${error.message}`);
      throw new Error(`Error while adding a new user: ${error.message}`);
    }
  }
  const changeUserStatus = async (id, status) => {
    try {
      return await studentInquirieHelper.changeUserStatusHelper(id, status);
    } catch (error) {
      console.log(`Error while updating status: ${error.message}`);
      throw new Error(`Error while updating status: ${error.message}`);
    }
  };
  
  
  module.exports = {
    listUserInquiries,
    getUserStats,
    changeUserStatus,
    adminCreateUserWithVerification,
  };
  