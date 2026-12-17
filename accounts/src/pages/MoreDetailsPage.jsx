import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useOnboarding } from "../context/OnboardingContext";
import AuthCard from "../components/AuthCard";
import OrgSelect from "../components/OrgSelect";
import PrimaryButton from "../components/PrimaryButton";
import { MdError } from "react-icons/md";

export default function MoreDetailsPage() {
  const navigate = useNavigate();
  const { setField, organization } = useOnboarding();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [org, setOrg] = useState(organization || "");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!org) {
      setError("Please select an organization.");
      return;
    }
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 600));
      setField("organization", org);
      navigate("/complete", { replace: true });
    } catch {
      setError("Unable to save organization. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="w-full max-w-md space-y-8 fade-in">
        <div className="flex flex-col items-center gap-4">
          <h2 className="text-3xl font-black text-(--text) tracking-tight">
            Almost done
          </h2>
          <p className="text-sm text-(--text-gray)">
            Select your organization to finish setting up your account.
          </p>
        </div>

        <AuthCard title="Tell us about your organization" subtitle="This helps us route your documents to the right workspace">
          <form onSubmit={handleSubmit} className="space-y-0">
            <OrgSelect value={org} onChange={setOrg} />

            <PrimaryButton type="submit" loading={loading} disabled={loading || !org} className="w-full">
              Continue
            </PrimaryButton>

            <p className="mt-8 text-center text-sm text-(--text-gray)">
              Not listed? Select <span className="font-medium">Other</span>.
            </p>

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
          </form>
        </AuthCard>
      </div>
    </section>
  );
}
