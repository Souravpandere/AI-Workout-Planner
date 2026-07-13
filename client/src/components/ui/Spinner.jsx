export default function Spinner({ size = 20, className = "" }) {
  return (
    <div
      className={`rounded-full border-2 border-accent-cyan border-t-transparent animate-spin ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
