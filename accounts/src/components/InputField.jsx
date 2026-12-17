import { useState, useCallback, useRef } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { MdError } from "react-icons/md";

const LOWER = "abcdefghijklmnopqrstuvwxyz";
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const DIGITS = "0123456789";
const SPECIAL = "!@#$%^&*()_+-=[]{}|;:,.<>?";
const ALL = LOWER + UPPER + DIGITS + SPECIAL;

function getPasswordRequirementMessage(password) {
  if (!password) return null;
  if (!/[0-9]/.test(password)) return "password must have atleast one number";
  if (!/[^A-Za-z0-9]/.test(password)) return "password must have atleast one special character";
  if (!/[A-Z]/.test(password)) return "password must have atleast one capital case";
  if (password.length < 8) return "password must be atleast 8 digits long";
  return null;
}

export default function InputField({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  error,
  required = false,
  showPassword = false,
  autoComplete,
  strength,
  onGenerate,
}) {
  const [pwVisible, setPwVisible] = useState(false);
  const [generateOpen, setGenerateOpen] = useState(false);
  const [touched, setTouched] = useState(false);
  const wrapperRef = useRef(null);

  const hasError = !!error;
  const showError = hasError && touched;

  const toggle = () => setPwVisible((prev) => !prev);
  const inputType = showPassword && type === "password" ? (pwVisible ? "text" : "password") : type;

  const generatePassword = useCallback(() => {
    const array = new Uint8Array(16);
    crypto.getRandomValues(array);
    let pwd = "";
    pwd += LOWER[array[0] % LOWER.length];
    pwd += UPPER[array[1] % UPPER.length];
    pwd += DIGITS[array[2] % DIGITS.length];
    pwd += SPECIAL[array[3] % SPECIAL.length];
    for (let i = 4; i < 16; i++) {
      pwd += ALL[array[i] % ALL.length];
    }
    return pwd.split("").sort(() => 0.5 - Math.random()).join("");
  }, []);

  const handleFocus = useCallback(() => {
    setTouched(true);
    if (onGenerate) setGenerateOpen(true);
  }, [onGenerate]);

  const handleBlur = useCallback((e) => {
    setTouched(true);
    if (wrapperRef.current && !wrapperRef.current.contains(e.relatedTarget)) {
      setGenerateOpen(false);
    }
  }, []);

  const handleGenerate = useCallback(() => {
    const pwd = generatePassword();
    if (onGenerate) onGenerate(pwd);
    setGenerateOpen(false);
  }, [generatePassword, onGenerate]);

  const requirementMessage =
    strength !== undefined && type === "password"
      ? getPasswordRequirementMessage(value)
      : null;

  return (
    <div className="mb-6" ref={wrapperRef}>
      <label
        htmlFor={id}
        className="block mb-1 text-sm font-medium text-(--text) tracking-tight"
      >
        {label}
      </label>

      {type === "password" && requirementMessage && (
        <p className="mb-2 text-[12px] font-medium text-(--text-gray) leading-none">
          {requirementMessage}
        </p>
      )}

      <div className="relative">
        {showPassword && type === "password" && (
          <>
            <button
              type="button"
              onClick={toggle}
              aria-label={pwVisible ? "Hide password" : "Show password"}
              className="absolute top-1/2 -translate-y-1/2 right-4 flex items-center text-sm text-(--text-gray) hover:text-(--brand-orange)"
            >
              {pwVisible ? <FaEyeSlash className="h-4 w-4" /> : <FaEye className="h-4 w-4" />}
            </button>
            {onGenerate && generateOpen && (
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  handleGenerate();
                }}
                aria-label="Generate strong password"
                className="absolute top-1/2 -translate-y-1/2 right-12 flex items-center text-[8px] text-(--text-gray) hover:text-(--brand-orange)"
                title="Generate strong password"
              >
                Generate
              </button>
            )}
          </>
        )}
        <input
          id={id}
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          onFocus={handleFocus}
          onBlur={handleBlur}
          className={[
            "w-full rounded-xl border px-4 py-3 text-(--text) placeholder:text-gray-400 focus:outline-none h-11",
            showError
              ? "border-(--error)"
              : touched && strength !== undefined && strength < 5
                ? "border-orange-500"
                : requirementMessage
                  ? "border-orange-500"
                  : "border-gray-200 hover:border-(--text-gray)/50",
            showPassword && type === "password" ? "pr-16" : "",
          ].join(" ")}
        />
      </div>

      {showError && (
        <p className="mt-2 flex items-center gap-2 text-xs font-medium text-(--error)">
          <MdError className="h-3 w-3 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
