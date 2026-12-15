"use client";

import { cn } from "@/lib/utils";
import { useI18n } from "@/context/i18n-context";

interface SectionProps {
  title: string;
  titleEn?: string;
  description?: string;
  descriptionEn?: string;
  className?: string;
  children: React.ReactNode;
}

export function Section({
  title,
  titleEn,
  description,
  descriptionEn,
  className,
  children,
}: SectionProps) {
  const { isEn } = useI18n();
  const displayTitle = isEn && titleEn ? titleEn : title;
  const displayDesc = isEn && descriptionEn ? descriptionEn : description;

  return (
    <section className={cn("mb-14 md:mb-16", className)}>
      <div className="mb-5 space-y-1.5">
        <h2 className="text-[17px] font-medium tracking-[-0.01em] text-foreground md:text-[18px]">{displayTitle}</h2>
        {displayDesc && (
          <p className="max-w-3xl text-[14px] leading-[1.6] text-muted-foreground">{displayDesc}</p>
        )}
      </div>
      <div className="rounded-xl border border-black/[0.08] p-6 md:p-8 dark:border-white/10">
        {children}
      </div>
    </section>
  );
}

export function PageHeader({
  title,
  titleEn,
  description,
  descriptionEn,
}: {
  title: string;
  titleEn?: string;
  description?: string;
  descriptionEn?: string;
}) {
  const { isEn } = useI18n();
  const displayTitle = isEn && titleEn ? titleEn : title;
  const displayDesc = isEn && descriptionEn ? descriptionEn : description;

  return (
    <div className="mb-12 border-b border-black/[0.08] pb-6 space-y-3 dark:border-white/10 md:mb-14">
      <h1 className="text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[1.15] font-medium tracking-[-0.03em] text-foreground">{displayTitle}</h1>
      {displayDesc && (
        <p className="max-w-2xl text-[16px] leading-[1.6] text-muted-foreground">{displayDesc}</p>
      )}
    </div>
  );
}
