import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST ?? 'smtp.gmail.com',
  port: Number(process.env.EMAIL_PORT ?? 587),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

export async function POST(request: Request) {
  const body = await request.json();
  const { name, email, company, message } = body ?? {};

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }

  const mailOptions = {
    from: process.env.EMAIL_FROM ?? 'Ramply Work <notifications@ramplywork.com>',
    to: process.env.EMAIL_TO ?? 'hello@ramplywork.com',
    subject: `New inquiry from ${name} (${company ?? 'No company provided'})`,
    text: `${message}\n\nFrom: ${name}\nEmail: ${email}\nCompany: ${company}`,
    html: `<p>${message}</p><p>From: <strong>${name}</strong><br/>Email: <a href="mailto:${email}">${email}</a><br/>Company: ${company}</p>`
  };

  try {
    if (process.env.NODE_ENV === 'production') {
      await transporter.sendMail(mailOptions);
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
