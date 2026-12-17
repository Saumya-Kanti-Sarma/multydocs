import { useNavigate } from "react-router-dom";
import { FaGithub, FaArrowRight } from "react-icons/fa";
import PrimaryButton from "../components/PrimaryButton";

const GITHUB_URL = "https://github.com/Saumya-Kanti-Sarma/multydocs";
const APP_URL = "https://app.multydocs.in";

export default function CompletePage() {
  const navigate = useNavigate();

  const openGithub = () => {
    window.open(GITHUB_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-white px-6">
      <div className="w-full max-w-md space-y-10 fade-in">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-50 text-green-600">
            <span className="text-2xl">✓</span>
          </div>
          <h2 className="text-3xl font-black text-(--text) tracking-tight">
            You&apos;re all set
          </h2>
          <p className="text-sm text-(--text-gray)">
            Your MultyDocs account is ready. Contribute to the project on GitHub
            or head to the app.
          </p>
        </div>

        <div className="space-y-4">
          <PrimaryButton
            onClick={openGithub}
            className="w-full"
          >
            <FaGithub className="h-5 w-5 mr-2" /> Contribute on GitHub
          </PrimaryButton>
          <PrimaryButton
            variant="outline"
            onClick={() => navigate("/redirecting", { replace: true })}
            className="w-full"
          >
            Go to app <FaArrowRight className="h-4 w-4 ml-2" />
          </PrimaryButton>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-400">
          <span>GitHub:</span>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-(--brand-orange) hover:underline font-medium"
          >
            github.com/Saumya-Kanti-Sarma/multydocs
          </a>
        </div>
      </div>
    </section>
  );
}
