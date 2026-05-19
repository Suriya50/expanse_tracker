import React from 'react';
import GroupCard from '../components/GroupCard';

// Example icons (replace with actual image URLs or SVG icons)
import cskIcon from '../assets/csk-icon.png'; // Optional: add your own images

const GroupsDemo = () => {
  const groups = [
    {
      id: 1,
      groupName: "CSK Cricket Team",
      icon: null, // Will show letter "C" as fallback
      summaryText: "Ticket fees",
      summaryValue: "₹500 per person",
      bgColor: "bg-white"
    },
    {
      id: 2,
      groupName: "Weekend Trip Goa",
      icon: null,
      summaryText: "Total collected",
      summaryValue: "₹12,450",
      bgColor: "bg-blue-50"
    },
    {
      id: 3,
      groupName: "Office Lunch Club",
      icon: null,
      summaryText: "Monthly budget left",
      summaryValue: "₹3,200",
      bgColor: "bg-white"
    },
    {
      id: 4,
      groupName: "Birthday Gift Pool",
      icon: null,
      summaryText: "Contributors",
      summaryValue: "8/12 paid",
      bgColor: "bg-gray-50"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Your Groups</h1>
        
        <div className="flex flex-wrap gap-6">
          {groups.map((group) => (
            <GroupCard
              key={group.id}
              groupName={group.groupName}
              icon={group.icon}
              summaryText={group.summaryText}
              summaryValue={group.summaryValue}
              bgColor={group.bgColor}
            />
          ))}
        </div>

        {/* Example of single group card usage */}
        <h2 className="text-xl font-semibold text-gray-700 mt-10 mb-4">Single Card Example</h2>
        <GroupCard
          groupName="CSK Cricket Team"
          icon={null}
          summaryText="Ticket fees"
          summaryValue="₹500 per person"
        />
      </div>
    </div>
  );
};

export default GroupsDemo;