/** @format */

import nodemailer from 'nodemailer';
import config from '../config/config';

interface IEmailOptions {
  to: string;
  subject: string;
  html: string;
}

export const sendEmail = async (data: IEmailOptions) => {
  const transport = nodemailer.createTransport({
    service: 'gmail' as const,
    auth: {
      user: config.EMAIL_HOST,
      pass: config.EMAIL_PASSWORD,
    },
  });

  try {
    await transport.sendMail({
      from: config.EMAIL_HOST,
      to: data.to,
      subject: data.subject,
      html: data.html,
    });
  } catch (error) {
    const err = error as Error;
    console.error(err.message);
    throw new Error(err.message);
  }
};
