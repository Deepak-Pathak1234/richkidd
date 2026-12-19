export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const alignClasses =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col gap-3.5 max-w-2xl ${alignClasses} ${className}`}>
      {eyebrow && (
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#C6A15B]">
          {eyebrow}
        </span>
      )}
      <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-[-0.01em] text-[#F2EBDD] leading-[1.08]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm sm:text-base text-[#A89F91] font-light leading-relaxed max-w-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
