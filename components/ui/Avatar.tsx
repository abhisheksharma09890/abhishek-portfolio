export function Avatar({ size, className = '' }: { size: number; className?: string }) {
  return (
    <picture>
      <source type="image/avif" srcSet="/images/portrait-160.avif" />
      <img
        src="/images/portrait-160.webp"
        alt="Abhishek Sharma"
        width={size}
        height={size}
        loading="lazy"
        className={`shrink-0 rounded-full object-cover ${className}`}
        style={{ width: size, height: size }}
      />
    </picture>
  );
}
