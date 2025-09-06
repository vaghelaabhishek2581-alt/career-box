import nodemailer from 'nodemailer';
import { render } from '@react-email/render';
import ResetPasswordEmail from '@/components/emails/ResetPasswordEmail';

interface EmailOptions {
  to: string;
  subject: string;
  template: string;
  data: Record<string, any>;
}

export async function sendEmail({ to, subject, template, data }: EmailOptions) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  let html = '';
  switch (template) {
    case 'reset-password':
      html = await render(ResetPasswordEmail({
        name: data.name,
        resetUrl: data.resetUrl
      }));
      break;
    default:
      throw new Error(`Email template ${template} not found`);
  }

  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to,
    subject,
    html,
  });
} 