import React from 'react';
import { Star } from 'lucide-react';

const RatingStars = ({ rating = 0, size = 'w-4 h-4', showScore = true, count = null }) => {
  const numericRating = Number(rating);
  const clamped = Number.isFinite(numericRating) ? Math.min(5, Math.max(0, numericRating)) : 0;
  const rounded = Math.round(clamped * 10) / 10;
  const hasCount = count !== null && count !== undefined && Number.isFinite(Number(count));
  const formattedCount = hasCount ? Number(count).toLocaleString() : '';

  return (
    <div
      className="flex items-center space-x-1.5"
      aria-label={`Rated ${rounded.toFixed(1)} out of 5 stars${hasCount ? ` from ${formattedCount} reviews` : ''}`}
    >
      <div className="inline-flex items-center px-1.5 py-0.5 rounded bg-emerald-700 text-white text-xs font-bold space-x-1">
        {showScore && <span>{rounded.toFixed(1)}</span>}
        <Star className={`${size} fill-white text-white`} aria-hidden="true" />
      </div>
      {hasCount && (
        <span className="text-xs text-slate-500 font-medium">({formattedCount})</span>
      )}
    </div>
  );
};

export default RatingStars;
