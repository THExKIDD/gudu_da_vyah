import { GoldText } from './GoldText';
import { OrnamentDivider } from './OrnamentDivider';

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  className = '',
}: SectionTitleProps) {
  return (
    <div className={`text-center px-4 ${className}`}>
      {eyebrow && (
        <p className="font-display text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#E8CF8F]/80 mb-2">
          {eyebrow}
        </p>
      )}
      <GoldText
        as="h2"
        className="font-display text-2xl sm:text-3xl font-semibold tracking-wide leading-snug"
      >
        {title}
      </GoldText>
      <OrnamentDivider className="mt-2" />
      {subtitle && (
        <p className="mt-2 text-base sm:text-lg text-[#FBF5E6]/85 max-w-md mx-auto leading-relaxed italic">
          {subtitle}
        </p>
      )}
    </div>
  );
}
