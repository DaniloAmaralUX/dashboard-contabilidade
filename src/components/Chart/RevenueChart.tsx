import { Card } from '../Card/Card';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';
import { ReceitaMensal, DespesaMensal } from '../../types';
import { formatCurrency } from '../../utils/format';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface RevenueChartProps {
  receitas: ReceitaMensal[];
  despesas: DespesaMensal[];
  type?: 'bar' | 'line';
}

export const RevenueChart = ({ receitas, despesas, type = 'bar' }: RevenueChartProps) => {
  const labels = receitas.map(r => r.mes);
  const receitaData = receitas.map(r => r.valor);
  const despesaData = despesas.map(d => d.valor);

  const data = {
    labels,
    datasets: [
      {
        label: 'Receitas',
        data: receitaData,
        backgroundColor: 'rgba(46, 125, 50, 0.6)',
        borderColor: 'rgba(46, 125, 50, 1)',
        borderWidth: 2,
      },
      {
        label: 'Despesas',
        data: despesaData,
        backgroundColor: 'rgba(244, 67, 54, 0.6)',
        borderColor: 'rgba(244, 67, 54, 1)',
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            return `${context.dataset.label}: ${formatCurrency(context.parsed.y)}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value: any) {
            return formatCurrency(value);
          }
        }
      }
    }
  };

  return (
    <Card className="h-80">
      <h3 className="text-lg font-semibold text-neutral-dark mb-4">
        Receitas vs Despesas
      </h3>
      <div className="h-64">
        {type === 'bar' ? (
          <Bar data={data} options={options} />
        ) : (
          <Line data={data} options={options} />
        )}
      </div>
    </Card>
  );
};

