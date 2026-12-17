import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useOnboarding } from "../context/OnboardingContext";
import AuthCard from "../components/AuthCard";
import OtpInput from "../components/OtpInput";
import PrimaryButton from "../components/PrimaryButton";
import { MdError } from "react-icons/md";

export default function VerifyAccountPage() {
  const navigate = useNavigate();
  const { flow } = useOnboarding();
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sentAt, setSentAt] = useState(Date.now());

  const handleResend = () => {
    setError("");
    setSentAt(Date.now());
  };

  const handleVerify = async () => {
    setError("");
    if (otp.length !== 4) {
      setError("Please enter the 4 digit code.");
      return;
    }
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 800));
      navigate(flow === "login" ? "/complete" : "/more-details", {
        replace: true,
      });
    } catch {
      setError("Verification failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const secondsLeft = Math.max(0, 30 - Math.floor((Date.now() - sentAt) / 1000));

  return (
    <section className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="w-full max-w-md space-y-8 fade-in">
        <div className="flex flex-col items-center gap-4">
          <h2 className="text-3xl font-black text-(--text) tracking-tight">
            Verify account
          </h2>
          <p className="text-sm text-(--text-gray)">
            We&apos;ve sent a 4 digit code to your email. Enter it below.
          </p>
        </div>

        <AuthCard title="Enter verification code" subtitle="Code expires in a few minutes">
          <div className="space-y-0">
            <div className="mb-6">
              <p className="text-sm font-semibold text-(--text)">Verification code</p>
              <OtpInput value={otp} onChange={setOtp} length={4} className="mb-3" />
              <p className="text-xs text-(--text-gray)">
                Enter the 4 digit code sent to your email
              </p>
            </div>

            <PrimaryButton
              type="button"
              onClick={handleVerify}
              loading={loading}
              disabled={loading || otp.length !== 4}
              className="w-full"
            >
              Verify account
            </PrimaryButton>

            <div className="mt-8 space-y-2 text-center">
              <p className="text-xs text-(--text-gray)">
                Didn&apos;t receive the code?
                {secondsLeft > 0 ? (
                  <span className="ml-1 text-(--text-gray)"> Resend in {secondsLeft}s</span>
                ) : (
                  <button
                    type="button"
                    onClick={handleResend}
                    className="ml-1 font-medium text-(--brand-orange) hover:underline transition-colors"
                  >
                    Resend code
                  </button>
                )}
              </p>
              <button
                type="button"
                onClick={() => navigate("/signup", { replace: true })}
                className="text-sm font-medium text-(--brand-orange) hover:underline transition-colors"
              >
                Change details
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-6 flex items-center gap-3 rounded-xl px-4 py-3 text-xs font-medium text-(--error) border border-(--error)/20 bg-(--error)/5"
                aria-live="polite"
              >
                <MdError className="h-3 w-3 shrink-0" aria-hidden="true" />
                {error}
              </div>
            )}
          </div>
        </AuthCard>
      </div>
    </section>
  );
}
