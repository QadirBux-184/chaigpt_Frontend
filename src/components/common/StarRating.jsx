import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

export default function StarRating({ rating = 0, reviews, size = 14, showValue = true }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div className="flex items-center gap-1" aria-label={`Rated ${rating} out of 5 stars`}>
      <div className="flex text-amber-400" style={{ fontSize: size }}>
        {Array.from({ length: fullStars }).map((_, i) => <FaStar key={`f${i}`} />)}
        {hasHalf && <FaStarHalfAlt />}
        {Array.from({ length: emptyStars }).map((_, i) => <FaRegStar key={`e${i}`} />)}
      </div>
      {showValue && (
        <span className="text-xs text-gray-500 dark:text-gray-300">
          {rating.toFixed(1)} {reviews !== undefined && `(${reviews})`}
        </span>
      )}
    </div>
  );
}
