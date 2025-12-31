import { Card } from '../Card/Card';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { CategoriaDespesa } from '../../types';
import { formatCurrency } from '../../utils/format';

ChartJS.register(ArcElement, Tooltip, Legend);

interface ExpensePieChartProps {
  categorias: CategoriaDespesa[];
}

export const ExpensePieChart = ({ categorias }: ExpensePieChartProps) => {
  const colors = [
    'rgba(46, 125, 50, 0.8)',
    'rgba(25, 118, 210, 0.8)',
    'rgba(255, 152, 0, 0.8)',
    'rgba(156, 39, 176, 0.8)',
    'rgba(244, 67, 54, 0.8)',
    'rgba(0, 188, 212, 0.8)',
  ];

  const data = {
    labels: categorias.map(c => c.categoria),
    datasets: [
      {
        data: categorias.map(c => c.valor),
        backgroundColor: colors.slice(0, categorias.length),
        borderColor: '#FFFFFF',
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right' as const,
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const label = context.label || '';
            const value = formatCurrency(context.parsed);
            const total = categorias.reduce((sum, c) => sum + c.valor, 0);
            const percentage = ((context.parsed / total) * 100).toFixed(1);
            return `${label}: ${value} (${percentage}%)`;
          }
        }
      }
    }
  };

  return (
    <Card className="h-80">
      <h3 className="text-lg font-semibold text-neutral-dark mb-4">
        Categorias de Despesas
      </h3>
      <div className="h-64">
        <Pie data={data} options={options} />
      </div>
    </Card>
  );
};

