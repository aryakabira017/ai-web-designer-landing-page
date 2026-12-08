type PhotoSlotProps = {
  src: string;
  alt: string;
  className?: string;
  label?: string;
  contain?: boolean;
};

export default function PhotoSlot({
  src,
  alt,
  className = "",
  label,
  contain = false,
}: PhotoSlotProps) {
  return (
    <div className={`photo-slot ${className}`}>
      {/* Replace the SVG in /public/images with your own project photo or screenshot. */}
      <img src={src} alt={alt} className={contain ? "photo-contain" : ""} />
      {label ? <span className="photo-caption">{label}</span> : null}
    </div>
  );
}
