const { SES } = require("aws-sdk");
const fs = require("fs");
const hogan = require("hogan.js");
const config = require("../../../config");

const ses = new SES({
  region: config.emailSetup.region, // Replace with the AWS region for your SES
  accessKeyId: config.emailSetup.accessKeyId,
  secretAccessKey: config.emailSetup.secretAccessKey,
});

const processRecoveryEmail = async (userId, firstName, email, recoverHash) => {
  const link = `${config.url.frontendBaseUrl}/auth/reset-password?id=${userId}&code=${recoverHash}`;
  const templatePath = "./src/lib/mail/formatted_emails/reset_password.html";
  const templateData = {
    userId,
    email,
    firstName,
    link,
    welcomeMessage: "Change password",
  };

  await sendFormattedEmail(
    email,
    "Change password",
    templatePath,
    templateData
  );
};
const sendVerificationEmail = async (email, otp) => {
  const templatePath =
    "./server/utils/mail/formatted_emails/verification_template.html";
  const templateData = {
    otp,
  };

  try {
    await sendFormattedEmail(
      email,
      "Verify Your Account",
      templatePath,
      templateData
    );
  } catch (error) {
    console.error("Error in sendVerificationEmail:", error);
    throw new Error("Failed to send verification email");
  }
};
const sendOrganizationVerifiedEmail = async (email) => {
  const templatePath =
    "./server/utils/mail/formatted_emails/organization_verified.html";
  const templateData = {
    dashboardUrl: "https://dashboard.careerbox.in/dashboard",
  };

  try {
    await sendFormattedEmail(
      email,
      "Organization Verified",
      templatePath,
      templateData
    );
  } catch (error) {
    console.error("Error in sendVerificationEmail:", error);
    throw new Error("Failed to send verification email");
  }
};
const sendFormattedEmail = async (
  email,
  subject,
  templatePath,
  templateData
) => {
  try {
    // Read and compile the template
    const template = fs.readFileSync(templatePath, "utf-8");
    const compiled = hogan.compile(template);
    const rendered = compiled.render(templateData);

    // Send the email
    await sendEmail(email, subject, rendered);
  } catch (error) {
    console.error("Error in sendFormattedEmail:", error);
    throw new Error("Failed to send formatted email");
  }
};
const sendEmail = async (to, subject, content) => {
  if (!config.emailSetup.from) {
    throw new Error("Sender email is not configured");
  }

  const params = {
    Source: config.emailSetup.from,
    Destination: {
      ToAddresses: [to],
    },
    Message: {
      Subject: {
        Data: subject,
        Charset: "UTF-8",
      },
      Body: {
        Html: {
          Data: content,
          Charset: "UTF-8",
        },
      },
    },
  };

  try {
    const result = await ses.sendEmail(params).promise();
    console.log("Email sent successfully:", result);
  } catch (error) {
    console.error("Error sending email:", error);
    throw new Error("Failed to send email");
  }
};

module.exports = {
  sendVerificationEmail,
  processRecoveryEmail,
  sendOrganizationVerifiedEmail,
};
