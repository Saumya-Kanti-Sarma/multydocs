import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useOnboarding } from "../context/OnboardingContext";
import AuthCard from "../components/AuthCard";
import InputField from "../components/InputField";
import AddressInput from "../components/AddressInput";
import SignupButton from "../components/SignupButton";
import PrimaryButton from "../components/PrimaryButton";
import { MdError } from "react-icons/md";

const computeStrength = (pw) => {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[a-z]/.test(pw)) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
};

export default function SignupPage() {
  const navigate = useNavigate();
  const { setField, address, city, state, country } = useOnboarding();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "", terms: false });
  const [strength, setStrength] = useState(0);

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
    setField(field, value);
    if (field === "password") setStrength(computeStrength(value));
  };

  const handleGenerate = (pwd) => {
    setForm({ ...form, password: pwd });
    setField("password", pwd);
    setStrength(computeStrength(pwd));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password) {
      setError("Please fill in your name, email address, and password.");
      return;
    }
    if (strength < 5) {
      setError(
        "Please create a stronger password: at least 8 characters with lowercase, uppercase, a number, and a special character."
      );
      return;
    }
    if (!form.terms) {
      setError("Please accept the Terms of Service and Privacy Policy.");
      return;
    }
    if (!city || !state || !country) {
      setError("Please select a valid country, state, and city.");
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

  const isFormValid =
    Boolean(form.name && form.email && form.password && strength >= 5 && form.terms && city && state && country);

  return (
    <section className="flex min-h-screen items-center justify-center bg-(--muted-bg) px-6">
      <div className="w-full max-w-[440px] space-y-8 fade-in">
        <div className="flex flex-col items-center gap-4 text-center">
          <a href="https://multydocs.in" target="_blank" rel="noopener noreferrer">
            <img
              src="/logo.svg"
              alt="MultyDocs"
              width={48}
              height={48}
              className="shrink-0"
            />
          </a>
          <h2 className="text-[28px] font-bold text-(--text) tracking-tight leading-none">
            Create your account
          </h2>
          <p className="text-sm text-(--text-gray) leading-relaxed">
            Get started with MultyDocs. It's free.
          </p>
        </div>

        <AuthCard title="" subtitle="" className="rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-0">
            {/* Account information section */}
            <div className="mb-6">
              <h3 className="text-xs font-semibold text-(--text-gray) tracking-wider uppercase mb-4">
                Account information
              </h3>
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
                strength={strength}
                onGenerate={handleGenerate}
              />
            </div>

            {/* Location section */}
            <div className="mb-6">
              <h3 className="text-xs font-semibold text-(--text-gray) tracking-wider uppercase mb-4">
                Location
              </h3>
              <AddressInput
                value={address}
                onChange={({ city, state, country, address: addr }) => {
                  if (city !== undefined) setField("city", city);
                  if (state !== undefined) setField("state", state);
                  if (country !== undefined) setField("country", country);
                  if (addr !== undefined) setField("address", addr);
                }}
              />
            </div>

            {/* Terms acknowledgement */}
            <label
              className="flex items-center gap-2.5 text-sm text-(--text-gray) cursor-pointer select-none mb-8"
            >
              <input
                type="checkbox"
                checked={form.terms}
                onChange={(e) => handleChange("terms", e.target.checked)}
                required
                className="w-4 h-4 rounded border border-gray-300 text-(--brand-orange) focus:ring-2 focus:ring-(--brand-orange) focus:ring-offset-1"
                aria-required="true"
              />
              <span className="text-sm leading-relaxed">
                I agree to the{" "}
                <span className="text-(--brand-orange) font-medium hover:underline cursor-pointer">
                  Terms of Service
                </span>{" "}
                and{" "}
                <span className="text-(--brand-orange) font-medium hover:underline cursor-pointer">
                  Privacy Policy
                </span>
                .
              </span>
            </label>

            <div className="mt-2">
              <SignupButton
                type="submit"
                loading={loading}
                disabled={loading || !isFormValid}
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
