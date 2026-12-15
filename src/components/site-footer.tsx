"use client";

import Link from "next/link";
import { Layers, Star, ShieldCheck } from "lucide-react";
import { useI18n } from "@/context/i18n-context";

export function SiteFooter() {
  const { t } = useI18n();

  return (
    <footer className="mt-auto w-full border-t border-black/[0.07] dark:border-white/10">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10">
        {/* Left: mark and what the site is */}
        <div className="flex items-center gap-3">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-foreground text-background">
            <Layers className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[14px] font-medium tracking-tight">shadcn-hub</p>
            <p className="mt-0.5 text-[13px] text-muted-foreground">{t("footer.badge")}</p>
          </div>
        </div>

        {/* Right: live visitor count and links */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div className="flex items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://api.visitorbadge.io/api/visitors?path=wangtester.shadcn-hub&label=visits&labelColor=%23a3a3a3&countColor=%23171717&style=flat"
              alt={t("footer.visitors")}
              onError={(event) => {
                const host = event.currentTarget.parentElement;
                if (host) host.style.display = "none";
              }}
              className="h-[18px] rounded"
            />
          </div>

          <Link
            href="https://github.com/wangtester/shadcn-hub"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
          >
            <Star className="h-3.5 w-3.5" />
            <span>{t("footer.star")}</span>
          </Link>

          <Link
            href="https://github.com/wangtester/shadcn-hub/blob/main/LICENSE"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{t("footer.license")}</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
