import { createContext, useContext, useCallback, useState, useEffect } from "react";

const OnboardingContext = createContext(null);

const INITIAL = {
  step: "signup",
  name: "",
  email: "",
  password: "",
  address: "",
  city: "",
  state: "",
  country: "",
  organization: "",
  flow: "signup",
  emailForLogin: "",
  completed: false,
};

export function OnboardingProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem("multydocs_onboarding");
      return raw ? { ...INITIAL, ...JSON.parse(raw) } : INITIAL;
    } catch {
      return INITIAL;
    }
  });

  useEffect(() => {
    localStorage.setItem("multydocs_onboarding", JSON.stringify(state));
  }, [state]);

  const setField = useCallback((field, value) => {
    setState((prev) => ({ ...prev, [field]: value }));
  }, []);

  const setAddress = useCallback((city, stateName, country) => {
    setState((prev) => ({
      ...prev,
      city,
      state: stateName,
      country,
      address: `${city}, ${stateName}, ${country}`,
    }));
  }, []);

  const setFlow = useCallback((flow) => setState((prev) => ({ ...prev, flow })), []);

  const reset = useCallback(() => setState(INITIAL), []);

  const value = { ...state, setField, setAddress, setFlow, reset };

  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>;
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error("useOnboarding must be used within an OnboardingProvider");
  }
  return context;
}
