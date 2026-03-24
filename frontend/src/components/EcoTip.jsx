import React from 'react';
import { Lightbulb } from 'lucide-react';

const ecoTips = [
  "Turn off lights when leaving a room.",
  "Use reusable bags for shopping instead of plastic.",
  "Plant trees to help reduce your carbon footprint.",
  "Fix leaky faucets to save water.",
  "Unplug electronics when they are not in use.",
  "Take shorter showers to conserve water.",
  "Compost your food scraps to reduce landfill waste.",
  "Use a reusable water bottle instead of buying bottled water."
];

const EcoTip = () => {
  const tip = ecoTips[Math.floor(Math.random() * ecoTips.length)];

  return (
    <div className="bg-yellow-50 border-2 border-yellow-200 p-6 rounded-2xl flex items-start gap-4">
      <div className="bg-yellow-100 text-yellow-500 p-3 rounded-full">
        <Lightbulb size={24} />
      </div>
      <div>
        <h3 className="font-black text-yellow-800 text-lg">Eco Tip of the Day</h3>
        <p className="text-yellow-700 font-medium mt-1">{tip}</p>
      </div>
    </div>
  );
};

export default EcoTip;