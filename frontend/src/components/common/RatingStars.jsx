import React from 'react';
import { Star } from 'lucide-react';

const RatingStars = ({ rating = 0, size = 'w-4 h-4', showScore = true, count = null }) => {
  const rounded = Math.round(Number(rating) * 10) / 10;
  return (
    <div className="flex items-center space-x-1.5">
      <div className="inline-flex items-center px-1.5 py-0.5 rounded bg-emerald-700 text-white text-xs font-bold space-x-1">
        <span>{rounded.toFixed(1)}</span>
        <Star className={`${size} fill-white text-white`} />
      </div>
      {count !== null && (
        <span className="text-xs text-slate-500 font-medium">({count.toLocaleString()})</span>
      )}
    </div>
  );
};

export default RatingStars;
