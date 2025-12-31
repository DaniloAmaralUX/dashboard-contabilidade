import { ReactNode } from 'react';
import { Card } from '../Card/Card';
import { formatCurrency, formatPercent } from '../../utils/format';

interface FinancialKPIProps {
  title: string;
  value: number;
  type?: 'currency' | 'percent' | 'number';
  icon?: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
}

export const FinancialKPI = ({ 
  title, 
  value, 
  type = 'currency',
  icon,
  trend,
  className = '' 
}: FinancialKPIProps) => {
  const formatValue = () => {
    switch (type) {
      case 'currency':
        return formatCurrency(value);
      case 'percent':
        return formatPercent(value);
      default:
        return value.toLocaleString('pt-BR');
    }
  };

  return (
    <Card className={className}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-neutral-dark/60 mb-1">{title}</p>
          <p className="text-2xl font-bold text-neutral-dark">{formatValue()}</p>
          {trend && (
            <div className={`flex items-center gap-1 mt-2 text-sm ${trend.isPositive ? 'text-success' : 'text-danger'}`}>
              <span>{trend.isPositive ? '↑' : '↓'}</span>
              <span>{Math.abs(trend.value).toFixed(1)}%</span>
            </div>
          )}
        </div>
        {icon && (
          <div className="text-primary">
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
};

