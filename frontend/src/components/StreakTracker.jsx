import React from 'react';
import { Flame } from 'lucide-react';

const StreakTracker = ({ streak }) => {
  return (
    <div className="bg-orange-50 border-2 border-orange-200 p-6 rounded-2xl flex items-center gap-4">
      <div className="bg-orange-100 text-orange-500 p-3 rounded-full">
        <Flame size={24} />
      </div>
      <div>
        <h3 className="font-black text-orange-800 text-lg">Eco Streak</h3>
        <p className="text-orange-700 font-medium mt-1">{streak} {streak === 1 ? 'Day' : 'Days'}</p>
      </div>
    </div>
  );
};

export default StreakTracker;