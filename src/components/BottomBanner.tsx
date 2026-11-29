import React from 'react';
import { FileSpreadsheet, ArrowUpRight } from 'lucide-react';

const EXCEL_TEMPLATE_URL =
  'https://theseusworkshop.com/l/qnojv?utm_source=github&utm_medium=GitHub%20README';

export const BottomBanner: React.FC = () => {
  return (
    <div className="sticky bottom-0 z-30 w-full bg-[var(--color-bg)] border-t border-[var(--color-border)] px-4 lg:px-10 py-1.5 select-none">
      <div className="max-w-[1400px] mx-auto flex items-center justify-center">
        <a
          href={EXCEL_TEMPLATE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-medium text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors"
        >
          <FileSpreadsheet className="w-3 h-3 text-[var(--color-muted)] group-hover:text-[var(--color-accent)] flex-shrink-0 transition-colors" />
          <span className="text-center leading-tight">
            Get Early Access to the Shop-Floor MRP, BOM Explosion &amp; Production Planning Excel Template (
            <code className="font-mono text-[10px] font-normal text-[var(--color-muted)] group-hover:text-[var(--color-accent)] transition-colors">
              .xlsx
            </code>
            ) — Free / PWYW (
            <code className="font-mono text-[10px] font-normal text-[var(--color-muted)] group-hover:text-[var(--color-accent)] transition-colors">
              $0+
            </code>
            )
          </span>
          <ArrowUpRight className="w-3 h-3 text-[var(--color-muted)] group-hover:text-[var(--color-accent)] flex-shrink-0 transition-colors" />
        </a>
      </div>
    </div>
  );
};
