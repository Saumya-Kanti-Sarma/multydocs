import { useNavigate } from "react-router-dom";
import { MdMail, MdLock } from "react-icons/md";
import PrimaryButton from "../components/PrimaryButton";

const LINK_TO_LOGO = "https://multydocs.in";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-white px-6">
      <div className="w-full max-w-md space-y-10 fade-in">
        <div className="flex flex-col items-center gap-4">
          <a href={LINK_TO_LOGO} target="_blank" rel="noopener noreferrer">
            <img
              src="/logo.svg"
              alt="MultyDocs"
              width={96}
              height={96}
              className="shrink-0"
            />
          </a>
          <h2 className="text-3xl md:text-4xl font-black text-(--text) tracking-tight text-center">
            MultyDocs
          </h2>
          <p className="text-sm md:text-base text-(--text-gray) text-center">
            Create, share and collaborate on your documents.
          </p>
        </div>

        <div className="space-y-6">
          <PrimaryButton
            onClick={() => navigate("/signup")}
            className="w-full"
          >
            <MdMail className="h-5 w-5 mr-2" /> Sign up
          </PrimaryButton>
          <PrimaryButton
            variant="outline"
            onClick={() => navigate("/login")}
            className="w-full"
          >
            <MdLock className="h-5 w-5 mr-2" /> Log in
          </PrimaryButton>

          <p className="text-center text-xs text-(--text-gray)">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="font-medium text-(--brand-orange) hover:underline transition-colors"
            >
              Sign in
            </button>
          </p>
        </div>

        <p className="text-[10px] text-center text-gray-400 uppercase tracking-wider">
          multydocs &middot; onboarding
        </p>
      </div>
    </section>
  );
}
