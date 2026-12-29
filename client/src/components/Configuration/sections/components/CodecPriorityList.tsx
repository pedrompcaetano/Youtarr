import React from 'react';
import { Button } from '../../../ui';
import { Add, ArrowDownward, ArrowUpward, Close } from '../../../../lib/icons';

export interface CodecPriorityOption {
  value: string;
  label: string;
}

interface CodecPriorityListProps {
  id: string;
  /** Saved priority order; unknown/duplicate entries are ignored when rendered. */
  value: string[];
  options: CodecPriorityOption[];
  emptyLabel: string;
  describedBy?: string;
  onChange: (value: string[]) => void;
}

/**
 * Reorderable list for optional codec priority settings. Empty means "not
 * configured" so the single Preferred codec setting remains the fallback.
 */
export const CodecPriorityList: React.FC<CodecPriorityListProps> = ({
  id, value, options, emptyLabel, describedBy, onChange,
}) => {
  const known = new Set(options.map((option) => option.value));
  const current = Array.from(new Set(value.filter((codec) => known.has(codec))));
  const remaining = options.filter((option) => !current.includes(option.value));
  const labelFor = (codec: string) => options.find((option) => option.value === codec)?.label || codec;

  const move = (index: number, offset: number) => {
    const target = index + offset;
    if (target < 0 || target >= current.length) return;
    const next = [...current];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  return (
    <div id={id} role="group" aria-describedby={describedBy} className="flex w-full max-w-xl flex-col gap-2">
      {current.length === 0 ? (
        <p className="text-[13px] text-muted-foreground">{emptyLabel}</p>
      ) : (
        <ol className="flex flex-col gap-1.5">
          {current.map((codec, index) => {
            const label = labelFor(codec);
            return (
              <li key={codec} className="flex items-center gap-2 rounded-ui border border-border bg-background px-3 py-1.5 text-sm">
                <span className="w-5 text-xs text-muted-foreground">{index + 1}.</span>
                <span className="min-w-0 flex-1 truncate">{label}</span>
                <Button type="button" variant="ghost" size="icon-sm" aria-label={`Move ${label} up`}
                  disabled={index === 0} onClick={() => move(index, -1)}>
                  <ArrowUpward size={14} aria-hidden="true" />
                </Button>
                <Button type="button" variant="ghost" size="icon-sm" aria-label={`Move ${label} down`}
                  disabled={index === current.length - 1} onClick={() => move(index, 1)}>
                  <ArrowDownward size={14} aria-hidden="true" />
                </Button>
                <Button type="button" variant="ghost" size="icon-sm" aria-label={`Remove ${label}`}
                  onClick={() => onChange(current.filter((item) => item !== codec))}>
                  <Close size={14} aria-hidden="true" />
                </Button>
              </li>
            );
          })}
        </ol>
      )}
      {remaining.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {remaining.map((option) => (
            <Button key={option.value} type="button" variant="outlined" size="small"
              startIcon={<Add size={14} aria-hidden="true" />} aria-label={`Add ${option.label}`}
              onClick={() => onChange([...current, option.value])}>
              {option.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
};
