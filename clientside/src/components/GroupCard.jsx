import React from 'react';

const GroupCard = ({ groupName, icon, summaryText, summaryValue, bgColor = "bg-white" }) => {
  return (
    <div className={`${bgColor} rounded-xl shadow-md p-4 w-72 hover:shadow-lg transition-shadow duration-200`}>
      <div className="flex items-start justify-between">
        {/* Left side - Icon */}
        <div className="flex-shrink-0">
          {icon ? (
            <img src={icon} alt={`${groupName} icon`} className="w-12 h-12 rounded-full object-cover" />
          ) : (
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
              {groupName.charAt(0)}
            </div>
          )}
        </div>

        {/* Right side - Menu dots (optional) */}
        <button className="text-gray-400 hover:text-gray-600">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
          </svg>
        </button>
      </div>

      {/* Group Name */}
      <h3 className="text-lg font-bold text-gray-800 mt-3">{groupName}</h3>

      {/* Summary Text */}
      {summaryText && summaryValue && (
        <div className="mt-2 flex items-baseline gap-1">
          <span className="text-sm text-gray-500">{summaryText}:</span>
          <span className="text-md font-semibold text-gray-900">{summaryValue}</span>
        </div>
      )}

      {/* Optional: Just plain summary text without value */}
      {summaryText && !summaryValue && (
        <p className="text-sm text-gray-500 mt-2">{summaryText}</p>
      )}

      {/* Divider */}
      <div className="border-t border-gray-100 mt-3 pt-3">
        <button className="text-xs text-blue-500 hover:text-blue-700 font-medium">
          View Details →
        </button>
      </div>
    </div>
  );
};

export default GroupCard;