import nodemailer from "nodemailer";
import { MailNamespace } from "./mailer.config";
console.log(
  "process.env.email_pass",
  process.env.email,
  process.env.email_pass
);
export class MailerService {
  static transporter = nodemailer.createTransport({
    host: "smtp.timeweb.ru",
    port: 465,
    secure: true,
    auth: {
      user: process.env.email || "login@vrussia.online",
      pass: process.env.email_pass || "oneaaxtte4",
    },
    debug: true,
    logger: true,
    connectionTimeout: 10000,
    greetingTimeout: 15000,
    socketTimeout: 15000,
    tls: {
      rejectUnauthorized: false,
      minVersion: "TLSv1.2",
    },
    pool: true,
    maxConnections: 300,
    maxMessages: 10000,
  });

  static generateRandomCode(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  static async sendMail(toEmail: string, subject, ...args) {
    try {
      const content: any = MailNamespace.subjectData[subject] ?? null;
      if (!content)
        throw new Error(`There is not config for ${subject} subject`);

      const mailOptions = {
        from: "login@vrussia.online",
        to: toEmail,
        subject: content.subject,
        title: content.title,
        html: content.html(...args),
      };
      await this.transporter.verify();

      await this.transporter.sendMail(mailOptions);
      return true;
    } catch (error) {
      console.error(`❌ | mailer.service.ts | sendMail | error: ${error}`);
      return false;
    }
  }
}

