import React from 'react';
import { Award, Leaf, Recycle, Car } from 'lucide-react';

const Badge = ({ name, icon, unlocked }) => {
  return (
    <div className={`flex flex-col items-center p-4 rounded-lg transition-all duration-300 ${unlocked ? 'bg-green-100 border-2 border-green-200' : 'bg-gray-100 border-2 border-gray-200'}`}>
      <div className={`p-3 rounded-full mb-2 ${unlocked ? 'bg-green-200 text-green-700' : 'bg-gray-200 text-gray-500'}`}>
        {icon}
      </div>
      <p className={`font-bold text-sm text-center ${unlocked ? 'text-green-800' : 'text-gray-600'}`}>{name}</p>
    </div>
  );
};

const Achievements = ({ actions }) => {
  const hasPlantedTree = actions.some(a => a.actionType.toLowerCase().includes('tree'));
  const recyclingCount = actions.filter(a => a.actionType.toLowerCase().includes('recycling')).length;
  const transportCount = actions.filter(a => a.actionType.toLowerCase().includes('transport')).length;

  const badges = [
    { name: 'First Action', icon: <Award size={24} />, unlocked: actions.length > 0 },
    { name: 'Tree Planter', icon: <Leaf size={24} />, unlocked: hasPlantedTree },
    { name: 'Recycling Hero', icon: <Recycle size={24} />, unlocked: recyclingCount >= 10 },
    { name: 'Eco Traveler', icon: <Car size={24} />, unlocked: transportCount >= 5 },
  ];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-eco border border-primary-50">
      <h3 className="text-xl font-black text-primary-900 mb-4">Achievements</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {badges.map((badge, index) => (
          <Badge key={index} {...badge} />
        ))}
      </div>
    </div>
  );
};

export default Achievements;