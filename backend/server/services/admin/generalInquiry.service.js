const generalInquiryHelper = require('../../helpers/generalInquiryHelper');

const getLeadStats = async () => {
    try {
      const stats = await generalInquiryHelper.getLeadStats();
      return stats;
    } catch (error) {
      console.log(`Lead stats retrieval failed: ${error.message}`);
      throw new Error(`Lead stats retrieval failed: ${error.message}`);
    }
  };
  
  const listStudentInquiries = async (query) => {
    try {
      return await generalInquiryHelper.listStudentInquiries(query);
    } catch (error) {
      console.log(`Student inquiries retrieval failed: ${error.message}`);
      throw new Error(`Student inquiries retrieval failed: ${error.message}`);
    }
  };

  const changeLeadStatus = async (id, status) => {
    try {
      return await generalInquiryHelper.changeLeadStatusHelper(id, status);
    } catch (error) {
      console.log(`Error while updating status: ${error.message}`);
      throw new Error(`Error while updating status: ${error.message}`);
    }
  };
  
  
  module.exports = {
    listStudentInquiries,
    getLeadStats,
    changeLeadStatus
  };