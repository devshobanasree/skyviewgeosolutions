'use server';

// import WelcomeMail from '@/emails/WelcomeMail';
// import { render } from '@react-email/components';
// import nodemailer from 'nodemailer';
import { sendWelcomeMail } from '../nodemailer';

// import { Resend } from 'resend';
// const resend = new Resend(process.env.RESEND_API_KEY);

export async function createQuery(formData: FormData) {
  try {
    if (!formData) {
      throw new Error('Form data is required');
    }

    const { fullName, companyName, phone, email, subject, message } =
      Object.fromEntries(formData.entries());

    // console.log({ fullName, companyName, phone, email, subject, message });

    // const mail = await resend.emails.send({
    //   from: process.env.SENDER_RESEND_EMAIL as string,
    //   to: email as string,
    //   subject: subject as string,
    //   react: (
    //     <WelcomeMail
    //       fullName={fullName as string}
    //       email={email as string}
    //       getStartedUrl='https://www.skyviewgeosolutions.com/'
    //     />
    //   ),
    // });

    // const transporter = nodemailer.createTransport({
    //   host: 'smtp.forwardemail.net',
    //   port: 465,
    //   secure: true,
    //   auth: {
    //     user: 'my_user',
    //     pass: 'my_password',
    //   },
    // });

    // const emailHtml = render(
    //   <WelcomeMail
    //     fullName={fullName as string}
    //     email={email as string}
    //     getStartedUrl='https://www.skyviewgeosolutions.com/'
    //   />
    // );

    // const options = {
    //   from: process.env.SENDER_EMAIL as string,
    //   to: 'user@gmail.com',
    //   subject: 'hello world',
    //   html: emailHtml,
    // };

    // const mail = await transporter.sendMail(options);

    // console.log('mail', mail);

    const getStartedUrl = process.env.NEXT_SERVER_URL as string;

    const mail = await sendWelcomeMail(
      fullName as string,
      email as string,
      getStartedUrl,
      subject as string
    );

    // console.log('mail', mail?.response.includes('OK'));

    const mailSendingStatus = mail?.response.includes('OK')
      ? 'success'
      : 'failed';

    return mailSendingStatus;
  } catch (error) {
    if (error instanceof Error) {
      console.info(error);
      console.error(error.message);
      return null;
    }
    return null;
  }
}
