import { FaCheckCircle, FaCircle } from "react-icons/fa";

const ORGS = [
  "Pillai College of Arts, Science and Commerce",
  "Pillai University",
  "Other",
];

export default function OrgSelect({ value, onChange, className = "" }) {
  return (
    <div className={["space-y-4", className].filter(Boolean).join(" ")}>
      <p className="text-sm font-semibold text-(--text)">Select your organization</p>
      <div className="space-y-3">
        {ORGS.map((org) => (
          <label key={org} className="flex items-center gap-3 cursor-pointer select-none">
            <input
              type="radio"
              name="organization"
              checked={value === org}
              onChange={() => onChange(org)}
              className="w-5 h-5 text-(--brand-orange) focus:ring-(--brand-orange)"
            />
            {value === org ? <FaCheckCircle className="h-5 w-5 text-(--brand-orange)" /> : <FaCircle className="h-5 w-5 text-gray-400" />}
            <span className="text-sm text-(--text)">{org}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
