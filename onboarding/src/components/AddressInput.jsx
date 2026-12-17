import { useState, useMemo, useCallback, useEffect } from "react";
import {
  Country,
  State,
  City,
} from "country-state-city";

export default function AddressInput({
  value,
  onChange,
  disabled = false,
  className = "",
}) {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [open, setOpen] = useState({ country: false, state: false, city: false });
  const [query, setQuery] = useState({ country: "", state: "", city: "" });
  const [selected, setSelected] = useState({ country: null, state: null, city: null });
  const [error, setError] = useState(null);

  useEffect(() => {
    setCountries(Country.getAllCountries());
  }, []);

  const handleCountrySelect = useCallback((country) => {
    const nextStates = State.getStatesOfCountry(country.isoCode);
    setSelected({ country, state: null, city: null });
    setStates(nextStates);
    setCities([]);
    setQuery((prev) => ({ ...prev, country: country.name, state: "", city: "" }));
    setOpen((prev) => ({ ...prev, country: false, state: true }));
    onChange({ country: country.name, address: country.name });
  }, [onChange]);

  const handleStateSelect = useCallback((state) => {
    const allCities = City.getCitiesOfCountry(selected.country.isoCode);
    const nextCities = allCities.filter((c) => c.stateCode === state.isoCode);
    setSelected((prev) => ({ ...prev, state, city: null }));
    setCities(nextCities);
    setQuery((prev) => ({ ...prev, state: state.name, city: "" }));
    setOpen((prev) => ({ ...prev, state: false, city: true }));
    onChange({ state: state.name });
  }, [selected.country]);

  const handleCitySelect = useCallback((city) => {
    const parts = [city.name, selected.state.name, selected.country.name];
    const address = parts.join(", ");
    setSelected((prev) => ({ ...prev, city }));
    setQuery((prev) => ({ ...prev, city: city.name }));
    setOpen((prev) => ({ ...prev, city: false }));
    setError(null);
    onChange({ city: city.name, address });
  }, [selected.state, selected.country, onChange]);

  const filterCountries = useMemo(
    () =>
      countries.filter((c) =>
        c.name.toLowerCase().includes(query.country.toLowerCase())
      ),
    [countries, query.country]
  );
  const filterStates = useMemo(
    () =>
      states.filter((s) => s.name.toLowerCase().includes(query.state.toLowerCase())),
    [states, query.state]
  );
  const filterCities = useMemo(
    () =>
      cities.filter((c) => c.name.toLowerCase().includes(query.city.toLowerCase())),
    [cities, query.city]
  );

  const isComplete = Boolean(selected.country && selected.state && selected.city);

  const renderField = useCallback((key, label) => {
    const isOpen = open[key];
    const options =
      key === "country"
        ? filterCountries
        : key === "state"
          ? filterStates
          : filterCities;
    const curQuery = query[key];
    const curSelected = selected[key];
    const prevDisabled =
      (key === "state" && !selected.country) ||
      (key === "city" && !selected.state);

    return (
      <div key={key} className="mb-2">
        <label
          htmlFor={`address-${key}`}
          className="block mb-1.5 text-sm font-semibold text-(--text) tracking-tight"
        >
          {label}
        </label>
        <div className="relative">
          <input
            id={`address-${key}`}
            type="text"
            value={curQuery}
            onChange={(e) => {
              const next = e.target.value;
              setQuery((prev) => ({ ...prev, [key]: next }));
              if (!curQuery && next) setOpen((prev) => ({ ...prev, [key]: true }));
            }}
            onFocus={() => {
              if (curQuery || options.length) setOpen((prev) => ({ ...prev, [key]: true }));
            }}
            onBlur={() => setTimeout(() => setOpen((prev) => ({ ...prev, [key]: false })), 150)}
            readOnly={prevDisabled}
            placeholder={prevDisabled ? `Select ${label.toLowerCase()} first` : `Search ${label}...`}
            disabled={prevDisabled || disabled}
            required
            className={[
              "w-full rounded-xl border px-4 py-3 text-(--text) placeholder:text-gray-400 transition-all duration-200 focus:outline-none focus:ring-1",
              prevDisabled ? "bg-gray-100 text-gray-500 cursor-not-allowed" : "border-gray-200 hover:border-(--text-gray)/50 focus:ring-(--brand-orange)",
              error && key === "city" ? "border-(--error) focus:ring-(--error)" : "",
            ].join(" ")}
          />
          {prevDisabled && (
            <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-gray-400">
              locked
            </span>
          )}
          {!prevDisabled && !disabled && isOpen && (
            <div className="absolute z-10 w-full mt-1 rounded-xl border border-gray-200 bg-white shadow-(--shadow-lg) max-h-60 overflow-y-auto z-50">
              {options.length === 0 ? (
                <div className="px-4 py-2 text-sm text-gray-500">No matches</div>
              ) : (
                options.map((opt) => {
                  const matches = curQuery
                    ? opt.name.toLowerCase().includes(curQuery.toLowerCase())
                    : true;
                  return (
                    matches && (
                      <button
                        key={opt.id || opt.isoCode}
                        type="button"
                        onClick={() => {
                          if (key === "country") handleCountrySelect(opt);
                          else if (key === "state") handleStateSelect(opt);
                          else handleCitySelect(opt);
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-(--text) hover:bg-(--muted-bg) hover:text-(--brand-orange) transition-colors"
                      >
                        {opt.name}
                        {curSelected && curSelected.id === (opt.id || opt.isoCode) && (
                          <span className="ml-auto text-(--brand-orange) text-xs">✓</span>
                        )}
                      </button>
                    )
                  );
                })
              )}
            </div>
          )}
          {!prevDisabled && !disabled && isOpen && curQuery && options.length === 0 && (
            <div className="absolute z-10 w-full mt-1 rounded-xl border border-gray-200 bg-white shadow-(--shadow-lg) max-h-60 overflow-y-auto z-50">
              <div className="px-4 py-2 text-sm text-gray-500">No matches</div>
            </div>
          )}
        </div>
        {curSelected && !prevDisabled && (
          <p className="mt-1 text-xs text-(--text-gray)">Selected: {curSelected.name}</p>
        )}
      </div>
    );
  }, [
    open,
    query,
    selected,
    filterCountries,
    filterStates,
    filterCities,
    disabled,
    handleCountrySelect,
    handleStateSelect,
    handleCitySelect,
  ]);

  return (
    <div className={["space-y-4", className].filter(Boolean).join(" ")}>
      <div className="grid md:grid-cols-3 gap-4">
        {renderField("country", "Country")}
        {renderField("state", "State")}
        {renderField("city", "City")}
      </div>

      {error && (
        <p className="mt-2 flex items-center gap-2 text-xs font-medium text-(--error)">
          <span aria-hidden="true">!</span> {error}
        </p>
      )}
      <p className="text-xs text-(--text-gray)">
        Stored as:{" "}
        <span className="font-mono text-(--brand-orange)">{value || ""}</span>{" "}
        {isComplete ? "· valid combination" : "· incomplete"}
      </p>
    </div>
  );
}
