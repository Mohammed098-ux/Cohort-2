import React from "react";

const SideContent = ({ logo, name }) => {
  return (
    <div className="w-[206px]">
      <div className="flex items-center justify-between p-6 hover:bg-gray-100 h-6 rounded-r-sm transition duration-700 ease-in-out">
        <span className="text-cyan-700">{name}</span>
        <span className="text-gray-400">{logo}</span>
      </div>
    </div>
  );
};

export default SideContent;
