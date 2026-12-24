interface BrandMarkProps {
  className?: string;
}

export default function BrandMark({ className = '' }: BrandMarkProps) {
  return (
    <span
      role="img"
      aria-label="Ranthambore Adventures tiger logo"
      className={`inline-block overflow-hidden rounded-full border border-hairline bg-[#f1eccd] ${className}`}
      style={{
        backgroundImage: "url('/WhatsApp_Image_2026-12-24_at_6.20.33_PM.jpeg')",
        backgroundPosition: 'center 40%',
        backgroundRepeat: 'no-repeat',
        backgroundSize: '330% auto',
      }}
    />
  );
}
