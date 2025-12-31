import { ChevronDown } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface PeriodOption {
  value: string;
  label: string;
}

interface PeriodSelectorProps {
  periods: string[];
  currentPeriod: string;
  onPeriodChange: (period: string) => void;
}

export const PeriodSelector = ({
  periods,
  currentPeriod,
  onPeriodChange,
}: PeriodSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formatPeriod = (period: string) => {
    // Formatar período: 2024-Q1 -> Q1 2024
    const match = period.match(/(\d{4})-Q(\d)/);
    if (match) {
      return `Q${match[2]} ${match[1]}`;
    }
    return period;
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-neutral-light rounded-small hover:bg-neutral-light transition-colors text-sm font-semibold text-neutral-dark"
      >
        <span>{formatPeriod(currentPeriod)}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 bg-white border border-neutral-light rounded-small shadow-lg z-50 min-w-[150px]">
          {periods.map((period) => (
            <button
              key={period}
              onClick={() => {
                onPeriodChange(period);
                setIsOpen(false);
              }}
              className={`
                w-full text-left px-4 py-2 text-sm transition-colors
                ${period === currentPeriod
                  ? 'bg-primary/10 text-primary font-semibold'
                  : 'text-neutral-dark hover:bg-neutral-light'
                }
              `}
            >
              {formatPeriod(period)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

