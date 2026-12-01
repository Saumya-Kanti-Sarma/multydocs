import { Router } from "express";
import { sendOtp, sendCertificate } from "./email.controller";

const router = Router();

router.post("/send-otp", sendOtp);
router.post("/send-certificate", sendCertificate);

export default router;
