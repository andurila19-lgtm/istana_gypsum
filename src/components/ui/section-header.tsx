interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeader({
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={`mb-8 sm:mb-12 md:mb-16 ${centered ? "text-center" : ""}`}>
      <h2
        className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-3 sm:mb-4 font-[var(--font-display)] ${
          light ? "text-white" : "text-gray-900"
        }`}
      >
        {title}
      </h2>
      <div
        className={`w-12 sm:w-16 h-1 rounded-full mb-4 sm:mb-6 ${centered ? "mx-auto" : ""} ${
          light ? "bg-white/60" : "bg-primary"
        }`}
      />
      {subtitle && (
        <p
          className={`text-xs sm:text-base md:text-lg max-w-2xl leading-relaxed ${
            centered ? "mx-auto" : ""
          } ${light ? "text-white/80" : "text-gray-500"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
