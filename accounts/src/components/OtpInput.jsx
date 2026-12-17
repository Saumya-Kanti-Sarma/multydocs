import { useState } from "react";
import OTPInput from "react-otp-input";

export default function OtpInput({
  value = "",
  onChange,
  disabled = false,
  length = 4,
  className = "",
}) {
  const [inputValue, setInputValue] = useState(value);

  const handleChange = (otp) => {
    setInputValue(otp);
    onChange && onChange(otp);
  };

  const isComplete = inputValue.length === length;

  return (
    <div className={["flex items-center justify-center gap-2", className].filter(Boolean).join(" ")}>
      <OTPInput
        numInputs={length}
        value={inputValue}
        onChange={handleChange}
        isDisabled={disabled}
        separator={""}
        containerStyle={{
          display: "flex",
          gap: "10px",
          justifyContent: "center",
        }}
        inputStyle={{
          width: "52px",
          height: "64px",
          borderRadius: "0.75rem",
          border: `1px solid ${getComputedStyle(document.documentElement).getPropertyValue("--border").trim() || "#e5e7eb"}`,
          color: "var(--text)",
          fontSize: "1.25rem",
          fontWeight: 700,
          textAlign: "center",
          outline: "none",
          transition: "all 0.2s",
        }}
        inputContainerStyle={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      />
    </div>
  );
}
