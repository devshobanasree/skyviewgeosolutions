import { render } from '@react-email/components';
import nodemailer from 'nodemailer';

import WelcomeMail from '@/emails/WelcomeMail';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  // host: 'smtp.forwardemail.net',
  // port: 465,
  secure: true,
  auth: {
    user: process.env.SENDER_EMAIL_ADDRESS,
    pass: process.env.EMAIL_SECRET_KEY,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

type SendWelcomeMailProps = {
  fullName: string;
  email: string;
  getStartedUrl: string;
  subject: string;
};

export async function sendWelcomeMail(
  fullName: string,
  email: string,
  getStartedUrl: string,
  subject: string
) {
  try {
    const emailHtml = render(
      <WelcomeMail
        fullName={fullName}
        email={email}
        getStartedUrl={getStartedUrl}
      />
    );

    const options = {
      from: process.env.SENDER_EMAIL_ADDRESS as string,
      to: email,
      subject: subject,
      html: emailHtml,
    };

    const mail = await transporter.sendMail(options);

    // console.log('mail', mail.messageId);
    // console.log('mail', mail.response);
    // console.log('mail', mail.envelope);
    return mail;
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message);
      return null;
    }
    return null;
  }
}
