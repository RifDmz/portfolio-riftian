import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { ArchNode } from '../../data/projects';

interface ArchitectureDiagramProps {
  flow: ArchNode[];
  summary: string;
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({ flow, summary }) => {
  return (
    <div className="rounded-2xl border-2 border-[#02122f]/20 bg-[#e9eef6] p-5 text-[#02122f] dark:border-[#8ba3c5]/30 dark:bg-[#0d1d38] dark:text-[#f0ecdd]">
      <div className="flex flex-col items-stretch gap-2.5 md:flex-row md:items-center md:justify-between">
        {flow.map((node, idx) => (
          <React.Fragment key={node.label}>
            <div className="flex-1 rounded-xl border border-[#495b7d]/40 bg-[#faf8f2] px-3.5 py-3 text-center dark:border-[#8ba3c5]/35 dark:bg-[#23354d]">
              <div className="font-display text-xs font-bold text-[#02122f] sm:text-sm dark:text-[#f0ecdd]">
                {node.label}
              </div>
              {node.sublabel && (
                <div className="mt-1 font-mono text-[10px] text-[#495b7d] dark:text-[#8ba3c5]">
                  {node.sublabel}
                </div>
              )}
            </div>
            {idx < flow.length - 1 && (
              <div className="flex items-center justify-center text-[#495b7d] dark:text-[#8ba3c5]">
                <ArrowRight className="h-4 w-4 rotate-90 md:rotate-0" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-[#23354d] dark:text-[#d4deec]">{summary}</p>
    </div>
  );
};
