import PrimaryButton from "./PrimaryButton";

export default function SignupButton({ disabled = false, loading = false, onClick, className = "" }) {
  return (
    <PrimaryButton
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
      loading={loading}
      className={["w-full", className].filter(Boolean).join(" ")}
    >
      Sign up
    </PrimaryButton>
  );
}
