import { useEffect, useState } from "react";
import LoadingLoader from "../components/LoadingLoader";

const APP_URL = "https://app.multydocs.in";

export default function RedirectingPage() {
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) {
      setStarted(true);
    }
  }, [started]);

  if (!started) {
    return null;
  }

  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-white px-6">
      <LoadingLoader to={APP_URL} delay={2000} />
      <p className="mt-6 text-xs text-(--text-gray)">
        Will open <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="text-(--brand-orange) hover:underline font-medium">app.multydocs.in</a>
      </p>
    </section>
  );
}
