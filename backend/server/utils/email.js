const AWS = require("aws-sdk");
const config = require("../../config");
console.log(config.emailSetup);
// Option 1: Set region and credentials programmatically (Quick example, not recommended for production)
AWS.config.update({
  region: config.emailSetup.region, // Replace with the AWS region for your SES
  accessKeyId: config.emailSetup.accessKeyId,
  secretAccessKey: config.emailSetup.secretAccessKey,
});

// Option 2 (Preferred): If credentials are handled externally (e.g., via environment variables or an IAM role),
// you can simply specify the region without passing keys directly:
//
// AWS.config.update({ region: 'us-east-1' });

/**
 * Sends an email using AWS SES.
 * @param {string} fromEmail    - The "From" email address (verified in SES).
 * @param {string} toEmail      - The recipient's email address.
 * @param {string} subject      - The subject of the email.
 * @param {string} body         - The text body of the email.
 */
async function sendEmail(fromEmail, toEmail, subject, body) {
  try {
    console.log(process.env.AWS_ACCESS_KEY_ID);
    // Create an SES client
    const ses = new AWS.SES({ apiVersion: "2010-12-01" });

    // Construct the parameters
    const params = {
      Source: fromEmail,
      Destination: {
        ToAddresses: [toEmail],
      },
      Message: {
        Subject: {
          Data: subject,
        },
        Body: {
          Html: {
            Data: `
            <div style="background:#F7F7F7;font-family:'Quicksand', Helvetica, Arial, sans-serif;line-height:1.6;padding:40px 20px">
  <div style="background:#FFFFFF;max-width:480px;margin:0 auto;border-radius:8px;box-shadow:0px 4px 10px rgba(0, 0, 0, 0.05);overflow:hidden">
    <div style="background:black;width:100%;padding:15px 0 5px 0">
      <a href="https://www.careerbox.in" style="display:block;text-align:center;text-decoration:none">
        <img src="https://commonbucket001.s3.ap-south-1.amazonaws.com/careerbox-logo.png" alt="Pickwell Logo" style="height:24px;width:auto" />
      </a>
    </div>
    <div style="padding:5px 30px 20px 30px">
      <p style="color:#333;margin:20px 0;font-size:16px;text-align:center">
        Hi dear user! Here's your code for the Pickwell app.
      </p>
      <div style="text-align:center;margin:20px 0">
        <p style="display:inline-block;font-size:22px;font-weight:bold;background:#40BF40;color:#FFFFFF;padding:10px 20px;border-radius:6px;margin:0">
          ${otp}
        </p>
      </div>
      <p style="color:#333;margin:20px 0;font-size:16px;text-align:center">
        This code is valid for <strong>5 minutes</strong>. If it expires, please request a new one.
        If you did not request this code, you can ignore this email. Thank you! 😊
      </p>
      <hr style="border:none;border-top:1px solid #EEEEEE;margin:20px 0" />
      <footer style="color:#AAA;text-align:center;font-size:12px;line-height:1.4">
        <p style="margin:5px;color:#555">Made with <span style="color:#FF4136;">❤</span> by Pickwell | <a href="https://www.pickwell.app" style="color:#40BF40;text-decoration:none">www.pickwell.app</a></p>
        <p style="margin:5px 0">Need assistance? Contact us via <a href="mailto:support@pickwell.app" style="color:#40BF40;text-decoration:none">support@pickwell.app</a></p>
        <p style="margin:5px 0">© 2025 Pickwell. All rights reserved.</p>
      </footer>
    </div>
  </div>
</div>`,
          },
        },
      },
    };

    // Send the email
    const result = await ses.sendEmail(params).promise();
    console.log("Email sent successfully:", result);
    return result;
  } catch (error) {
    console.error("Failed to send email:", error);
    throw error;
  }
}

// Example usage:
// (async () => {
//   try {
//     await sendEmail(
//       "business@careerbox.in", // Must be verified in your SES
//       "vaghelaabhishek2580@gmail.com",
//       "Test Email from AWS SES",
//       "Hello from AWS SES!"
//     );
//   } catch (error) {
//     console.error("Error in sending email:", error);
//   }
// })();
