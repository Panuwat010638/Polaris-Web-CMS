import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    const body = await req.json();
    const {
      name,
      email,
      phoneNumber,
      companyName,
      lineId,
      service
    } = body;

    const data = await resend.emails.send({
      from: `${name} <onboarding@resend.dev>`,
      to: process.env.NEXT_PUBLIC_CUSTOMER_EMAIL,
      subject: 'ข้อความใหม่จากเว็บไซต์ - Contact Form Submission',
      html: `
        <div style="background-color: #F5F5F0; border: 2px solid #000000; font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #000000; padding: 20px; text-align: center;">
            <h1 style="color:#FFFFFF; margin: 0;">Contact Form Submission</h1>
          </div>
          
          <div style="padding: 20px; background-color: #FFFFFF;">
            <div style="background-color: white; padding: 20px;">
              <h2 style="color: #000000; margin-top: 0;">Contact Details</h2>
              
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #000000; width: 30%;"><strong>Full Name:</strong></td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #000000;">${name}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #000000;"><strong>Email:</strong></td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #000000;">${email}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #000000;"><strong>Phone Number:</strong></td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #000000;">${phoneNumber}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #000000;"><strong>Company Name:</strong></td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #000000;">${companyName || 'Not provided'}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #000000;"><strong>Line ID:</strong></td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #000000;">${lineId || 'Not provided'}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #000000;"><strong>Service:</strong></td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #000000;">${service}</td>
                </tr>
              </table>
            </div>
          </div>
          
          <div style="text-align: center; padding: 20px; color:#FFFFFF; font-size: 12px; background-color: #000000;">
            <p>This message was sent automatically from the website contact form</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json({ success: false, error: 'Failed to send email' });
  }
}