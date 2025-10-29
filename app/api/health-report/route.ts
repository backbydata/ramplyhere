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
  const { businessName, email, industry, score, category, recommendations, notes } = body ?? {};

  if (!businessName || !email || !industry) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }

  const summary = Array.isArray(recommendations)
    ? recommendations
        .map(
          (item: { question: string; recommendation: string; answer: number }) =>
            `<li><strong>${item.question}</strong><br/>Score: ${item.answer}/20<br/>${item.recommendation}</li>`
        )
        .join('')
    : '';

  const html = `
    <h2>Ramply Health Score Summary</h2>
    <p><strong>Business:</strong> ${businessName}</p>
    <p><strong>Industry:</strong> ${industry}</p>
    <p><strong>Score:</strong> ${score}% (${category})</p>
    ${notes ? `<p><strong>Notes:</strong> ${notes}</p>` : ''}
    <p>Recommendations:</p>
    <ol>${summary}</ol>
    <p><a href="https://www.ramplywork.com/contact">Schedule a strategy session</a> to turn insights into action.</p>
  `;

  const mailOptions = {
    from: process.env.EMAIL_FROM ?? 'Ramply Work <notifications@ramplywork.com>',
    to: email,
    subject: 'Your Ramply Health Score Results',
    html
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
