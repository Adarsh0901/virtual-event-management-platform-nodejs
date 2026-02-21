import { transporter } from "../configs/mailConfig.js";

export const sendEmail = async ({ to, subject, html }) => {
  try {
    const info = await transporter.sendMail({
      from: `"Airtrive Support" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
    });

    return {  messageId: info.messageId, response: info.response };
  } catch (error) {
    console.error("Email error:", error);
    return false;
  }
};