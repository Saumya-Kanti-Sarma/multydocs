import { SendEmailCommand, SESClient } from "@aws-sdk/client-ses";
import { env } from "../../../constants/env";

const sesClient = new SESClient({
  region: env.AWS_REGION,
  credentials: {
    accessKeyId: env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: env.AWS_SECRET_ACCESS_KEY!,
  },
});

export const sendEmail = async (
  to: string,
  subject: string,
  body: string
): Promise<void> => {
  const command = new SendEmailCommand({
    Source: env.AWS_SES_FROM_EMAIL,
    Destination: {
      ToAddresses: [to],
    },
    Message: {
      Subject: {
        Data: subject,
      },
      Body: {
        Html: {
          Data: body,
        },
      },
    },
  });

  await sesClient.send(command);
};

export const sendOtpEmail = async (to: string, otp: string, subject: string): Promise<void> => {
  const body = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light">
  <title>Your verification code</title>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
</head>
<body style="margin:0;padding:0;background-color:#ffffff;font-family:'Poppins',Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#ffffff;">
    <tr>
      <td align="center" style="padding:24px 16px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">

          <!-- Logo -->
          <tr>
            <td align="left" style="padding:8px 0 24px 0;">
              <a href="https://multydocs.in" target="_blank" style="text-decoration:none;">
                <img src="https://multydocs.in/logo.svg" alt="MultyDocs" height="48" style="display:block;height:48px;width:auto;border:0;outline:none;">
              </a>
            </td>
          </tr>

          <!-- Heading -->
          <tr>
            <td style="padding:16px 0 16px 0;font-family:'Poppins',Helvetica,Arial,sans-serif;font-size:40px;line-height:48px;font-weight:600;color:#1f1f1f;">
              Your verification code
            </td>
          </tr>

          <!-- Intro -->
          <tr>
            <td style="padding:0 0 28px 0;font-family:'Poppins',Helvetica,Arial,sans-serif;font-size:17px;line-height:28px;font-weight:300;color:#2b2b2b;">
              Use the one-time code below to verify your identity and finish setting up your recovery method. Never share this code with anyone, even our support team.
            </td>
          </tr>

          <!-- Label -->
          <tr>
            <td style="padding:0 0 14px 0;font-family:'Poppins',Helvetica,Arial,sans-serif;font-size:18px;line-height:26px;font-weight:500;color:#1f1f1f;">
              Your OTP code
            </td>
          </tr>

          <!-- OTP box -->
          <tr>
            <td style="padding:0 0 20px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #d9d9d9;border-radius:14px;background-color:#ffffff;">
                <tr>
                  <td align="center" style="padding:28px 12px;font-family:'Poppins',Helvetica,Arial,sans-serif;font-size:56px;line-height:64px;font-weight:700;letter-spacing:4px;color:#1f1f1f;">
                    ${otp}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Expiry -->
          <tr>
            <td align="center" style="padding:0 0 28px 0;font-family:'Poppins',Helvetica,Arial,sans-serif;font-size:17px;line-height:26px;font-weight:500;color:#1f1f1f;">
              This code expires in 1 minutes.
            </td>
          </tr>

          <!-- Button -->
          <tr>
            <td style="padding:0 0 32px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center" bgcolor="#FB0100" style="border-radius:10px;background-color:#FB0100;">
                    <a href="{{VERIFY_URL}}" target="_blank" style="display:block;padding:16px 24px;font-family:'Poppins',Helvetica,Arial,sans-serif;font-size:18px;line-height:24px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:10px;">
                      Verify Now
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:0 0 8px 0;font-family:'Poppins',Helvetica,Arial,sans-serif;font-size:13px;line-height:20px;font-weight:300;color:#777777;">
              If you didn't request this code, you can safely ignore this email.
            </td>
          </tr>
          <tr>
            <td style="padding:0;font-family:'Poppins',Helvetica,Arial,sans-serif;font-size:13px;line-height:20px;font-weight:300;color:#999999;">
              &copy; MultyDocs &middot; <a href="https://multydocs.in" target="_blank" style="color:#999999;text-decoration:underline;">multydocs.in</a>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
  await sendEmail(to, subject, body);
};

export const sendCertificateEmail = async (
  to: string,
  recipientName: string,
  certificateUrl: string
): Promise<void> => {
  const subject = "Your Certificate from MultyDocs";
  const body = `
    <h2>Hello ${recipientName},</h2>
    <p>Your certificate is ready. You can download it here:</p>
    <a href="${certificateUrl}" target="_blank">Download Certificate</a>
    <p>Thank you for using MultyDocs.</p>
  `;
  await sendEmail(to, subject, body);
};
