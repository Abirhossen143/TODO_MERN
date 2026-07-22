import React from "react";
import useState from "react";

const Colours = ({ value, checked, name, onChange, color,bgColor }) => {
  return (
    <label className="cursor-pointer">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="hidden"
      />
      <span
        className={`block h-5 w-5 rounded-full sm:h-6 sm:w-6 ${bgColor} ${color === value ? "border-2 border-white" : "border-2 border-transparent"}`}
      ></span>
    </label>
  );
};

export default Colours;
