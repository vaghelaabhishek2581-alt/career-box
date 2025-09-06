const twilio = require('twilio');

const accountSid = process.env.TWILIO_ACCOUNT_SID || 'ACdfgg';
const authToken = process.env.TWILIO_AUTH_TOKEN || 'TWILIO_AUTH_TOKEN';
const fromPhone = process.env.TWILIO_PHONE_NUMBER || '+1234567890';

const twilioClient = twilio(accountSid, authToken);

const sendSmsOtp = async (to, otp) => {
    try {
        const message = await twilioClient.messages.create({
            body: `Your OTP is: ${otp}`,
            from: fromPhone,
            to,
        });
        return message;
    } catch (error) {
        throw new Error(`Failed to send SMS: ${error.message}`);
    }
};

module.exports = {
    sendSmsOtp,
};
