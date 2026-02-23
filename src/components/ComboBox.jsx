import React from "react";
import { IoChevronDown } from "react-icons/io5";

const ComboBox = ({
  label,
  name,
  value,
  onChange,
  options = [],
  placeholder = "Select option",
  disabled = false,
  icon: Icon,
  className = "",
  containerClassName = "",
}) => {
  return (
    <div>
      <label htmlFor={name || ""} className="text-xs text-gray-600 font-bold">
        {label}
      </label>
      <div className={`relative w-full mt-2 ${containerClassName}`}>
        {Icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
            <Icon size={18} />
          </div>
        )}

        <select
          value={value || ""}
          name={name || ""}
          onChange={onChange}
          disabled={disabled}
          className={`
          w-full
          border
          border-gray-400
          py-3
          rounded-xl
          bg-white
          appearance-none
          focus:outline-none
          focus:ring-2
          focus:ring-[#d5eeff]
          ${Icon ? "pl-10" : "pl-4"}
          pr-12
          ${className}
        `}
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.name}
            </option>
          ))}
        </select>

        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
          <IoChevronDown size={18} />
        </div>
      </div>
    </div>
  );
};

export default ComboBox;
