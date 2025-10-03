import nodemailer from 'nodemailer'
import { BloodType, BLOOD_TYPE_LABELS } from './types'

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_SERVER_HOST,
  port: parseInt(process.env.EMAIL_SERVER_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_SERVER_USER,
    pass: process.env.EMAIL_SERVER_PASSWORD,
  },
})

export interface EmailData {
  to: string
  subject: string
  text: string
  html: string
}

export async function sendEmail(data: EmailData) {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      ...data,
    })
    return { success: true, messageId: info.messageId }
  } catch (error) {
    console.error('Email sending failed:', error)
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

export function createEmergencyBloodRequestEmail(
  donorName: string,
  bloodType: BloodType,
  hospitalName: string,
  urgency: string,
  quantity: number
) {
  const bloodTypeLabel = BLOOD_TYPE_LABELS[bloodType]
  const subject = `🚨 URGENT: Blood Donation Needed - ${bloodTypeLabel} - ${hospitalName}`
  
  const text = `
Dear ${donorName},

URGENT BLOOD DONATION REQUEST

Your blood type ${bloodTypeLabel} is urgently needed at ${hospitalName}.

Request Details:
- Blood Type: ${bloodTypeLabel}
- Quantity Needed: ${quantity} unit(s)
- Urgency Level: ${urgency}
- Hospital: ${hospitalName}

If you are available and eligible to donate, please contact the hospital immediately or visit their blood bank.

IMPORTANT: Please ensure you meet the donation eligibility criteria:
- At least 56 days since last donation
- Good health condition
- Age 18-65 years old

Thank you for being a life-saving blood donor!

BloodConnect Olongapo
City Health Office Partnership
  `

  const html = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #dc2626; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
    .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
    .urgent { background: #fef2f2; border: 2px solid #fca5a5; padding: 15px; border-radius: 8px; margin: 15px 0; }
    .details { background: white; padding: 15px; border-radius: 8px; margin: 15px 0; }
    .footer { text-align: center; margin-top: 20px; color: #666; font-size: 14px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🚨 URGENT BLOOD DONATION REQUEST</h1>
      <p>BloodConnect Olongapo Emergency Alert</p>
    </div>
    <div class="content">
      <p>Dear <strong>${donorName}</strong>,</p>
      
      <div class="urgent">
        <h3>Your blood type <strong>${bloodTypeLabel}</strong> is urgently needed!</h3>
        <p>A hospital in Olongapo needs your help to save lives.</p>
      </div>
      
      <div class="details">
        <h3>Request Details:</h3>
        <ul>
          <li><strong>Blood Type:</strong> ${bloodTypeLabel}</li>
          <li><strong>Quantity Needed:</strong> ${quantity} unit(s)</li>
          <li><strong>Urgency Level:</strong> <span style="color: #dc2626; font-weight: bold;">${urgency}</span></li>
          <li><strong>Hospital:</strong> ${hospitalName}</li>
        </ul>
      </div>
      
      <div class="details">
        <h3>What to do next:</h3>
        <ol>
          <li>Check if you meet eligibility criteria (at least 56 days since last donation)</li>
          <li>Contact the hospital directly if available</li>
          <li>Visit the hospital's blood bank as soon as possible</li>
        </ol>
      </div>
      
      <div class="footer">
        <p>Thank you for being a registered blood donor with BloodConnect Olongapo!</p>
        <p><em>This is an automated emergency alert from the City Health Office</em></p>
      </div>
    </div>
  </div>
</body>
</html>
  `

  return {
    subject,
    text,
    html
  }
}