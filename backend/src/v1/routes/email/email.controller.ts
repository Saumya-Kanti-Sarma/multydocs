import { Request, Response } from "express";
import { HTTP_STATUS } from "../../../constants/constants";
import {
  sendOtpEmail,
  sendCertificateEmail,
} from "./email.service";

export const sendOtp = async (req: Request, res: Response) => {
  try {
    const { email, otp, subject } = req.body;

    if (!email || !otp) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({
        success: false,
        message: "email and otp are required",
      });
    }

    await sendOtpEmail(email, otp, subject);

    return res.status(HTTP_STATUS.OK).json({
      success: true,
      message: "OTP sent successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(HTTP_STATUS.SERVER_ERROR).json({
      success: false,
      message: "Failed to send OTP",
    });
  }
};

export const sendCertificate = async (req: Request, res: Response) => {
  try {
    const { email, recipientName, certificateUrl } = req.body;

    if (!email || !recipientName || !certificateUrl) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({
        success: false,
        message: "email, recipientName, and certificateUrl are required",
      });
    }

    await sendCertificateEmail(email, recipientName, certificateUrl);

    return res.status(HTTP_STATUS.OK).json({
      success: true,
      message: "Certificate sent successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(HTTP_STATUS.SERVER_ERROR).json({
      success: false,
      message: "Failed to send certificate",
    });
  }
};
