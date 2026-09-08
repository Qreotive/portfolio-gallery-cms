import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Get the receiver email from settings
    const settings = await prisma.siteSettings.findUnique({ where: { id: 'global' } });
    const contactEmail = settings?.contactEmail || 'hello@example.com';

    const smtpHost = settings?.smtpHost || process.env.SMTP_HOST || 'smtp.gmail.com';
    const smtpPort = Number(settings?.smtpPort || process.env.SMTP_PORT || 587);
    const smtpUser = settings?.smtpUser || process.env.SMTP_USER;
    const smtpPass = settings?.smtpPass || process.env.SMTP_PASS;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465, // true for 465, false for other ports
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const mailOptions = {
      from: `"${name}" <${email}>`, // sender address
      to: contactEmail, // list of receivers
      replyTo: email,
      subject: `New Contact Message from ${name} via Portfolio`, // Subject line
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`, // plain text body
      html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><br/><p><strong>Message:</strong></p><p>${message.replace(/\n/g, '<br/>')}</p>`, // html body
    };

    // Only attempt to send if credentials are provided, else just log it
    if (smtpUser && smtpPass) {
      await transporter.sendMail(mailOptions);
    } else {
      console.log("Mock Email Sent (SMTP credentials not configured):", mailOptions);
    }

    return NextResponse.json({ success: true, message: 'Message sent successfully' });
  } catch (error) {
    console.error('Email sending error:', error);
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }
}
