import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useOnboarding } from "../context/OnboardingContext";
import AuthCard from "../components/AuthCard";
import InputField from "../components/InputField";
import AddressInput from "../components/AddressInput";
import SignupButton from "../components/SignupButton";
import PrimaryButton from "../components/PrimaryButton";
import { MdError } from "react-icons/md";

export default function SignupPage() {
  const navigate = useNavigate();
  const { setField, address, city, state, country } = useOnboarding();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
    setField(field, value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.password) {
      setError("Please fill in name, email and password.");
      return;
    }
    if (!city || !state || !country) {
      setError("Please select a valid city, state and country.");
      return;
    }
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 800));
      navigate("/verify-account", { replace: true });
    } catch {
      setError("Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="w-full max-w-md space-y-8 fade-in">
        <div className="flex flex-col items-center gap-4">
          <h2 className="text-3xl font-black text-(--text) tracking-tight">
            Create account
          </h2>
          <p className="text-sm text-(--text-gray)">
            Join MultyDocs to save your generated documents
          </p>
        </div>

        <AuthCard title="Sign up" subtitle="Tell us about yourself and where you're located">
          <form onSubmit={handleSubmit} className="space-y-0">
            <InputField
              id="name"
              label="Full name"
              type="text"
              placeholder="Jane Doe"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              required
              autoComplete="name"
            />
            <InputField
              id="email"
              label="Email address"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              required
              autoComplete="email"
            />
            <InputField
              id="password"
              label="Password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => handleChange("password", e.target.value)}
              required
              showPassword
              autoComplete="new-password"
            />

            <AddressInput
              value={address}
              onChange={({ city: c, state: s, country: cn, address: addr }) => {
                setField("city", c || "");
                setField("state", s || "");
                setField("country", cn || "");
                setField("address", addr || "");
              }}
            />

            <div className="mt-4">
              <SignupButton
                type="submit"
                loading={loading}
                disabled={loading || !city || !state || !country}
                onClick={(e) => e.preventDefault() || handleSubmit(e)}
              />
            </div>

            <p className="mt-8 text-center text-sm text-(--text-gray)">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="font-medium text-(--brand-orange) hover:underline transition-colors"
              >
                Sign in
              </button>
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
