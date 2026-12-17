import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import DeleteAccountPage from "./pages/DeleteAccountPage";
import SignupPage from "./pages/SignupPage";
import VerifyAccountPage from "./pages/VerifyAccountPage";
import MoreDetailsPage from "./pages/MoreDetailsPage";
import CompletePage from "./pages/CompletePage";
import RedirectingPage from "./pages/RedirectingPage";

function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function RequireGuest({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Navigate to="/complete" replace /> : children;
}

export default function App() {
  const location = useLocation();

  return (
    <Routes>
      {/* Public landing: sign-up or log in */}
      <Route path="/" element={<HomePage />} />

      {/* Public auth routes */}
      <Route
        path="/login"
        element={
          <RequireGuest>
            <LoginPage />
          </RequireGuest>
        }
      />
      <Route path="/register" element={<Navigate to="/signup" replace />} />
      <Route
        path="/signup"
        element={
          <RequireGuest>
            <SignupPage />
          </RequireGuest>
        }
      />
      <Route
        path="/verify-account"
        element={
          <RequireGuest>
            <VerifyAccountPage />
          </RequireGuest>
        }
      />
      <Route
        path="/more-details"
        element={
          <RequireGuest>
            <MoreDetailsPage />
          </RequireGuest>
        }
      />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route
        path="/delete-account"
        element={
          <RequireAuth>
            <DeleteAccountPage />
          </RequireAuth>
        }
      />
      {/* Onboarding completion */}
      <Route path="/complete" element={<CompletePage />} />
      <Route path="/redirecting" element={<RedirectingPage />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
