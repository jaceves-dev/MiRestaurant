export default function SkeletonCard() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <div className="skeleton skeleton--image" />
      <div className="skeleton-card__info">
        <div className="skeleton skeleton--name" />
        <div className="skeleton skeleton--price" />
      </div>
    </div>
  );
}
