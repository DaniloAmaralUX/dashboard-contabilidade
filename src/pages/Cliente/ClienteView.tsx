import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TrendingUp, DollarSign, Percent, BarChart3, Download } from 'lucide-react';
import { Card } from '../../components/Card/Card';
import { FinancialKPI } from '../../components/FinancialKPI/FinancialKPI';
import { RevenueChart } from '../../components/Chart/RevenueChart';
import { ExpensePieChart } from '../../components/Chart/ExpensePieChart';
import { PeriodSelector } from '../../components/PeriodSelector/PeriodSelector';
import { SecondaryButton } from '../../components/Button';
import { mockClientes } from '../../data/mockData';
import { exportToPDF } from '../../utils/pdfExport';

export const ClienteView = () => {
  const { clienteId } = useParams<{ clienteId: string }>();
  const navigate = useNavigate();
  const [selectedPeriod, setSelectedPeriod] = useState<string>('2024-Q1');

  // Em produção, isso viria de uma API com validação do token
  const clientesByPeriod = mockClientes.filter(c => c.cliente_id === clienteId);
  const cliente = clientesByPeriod.find(c => c.periodo === selectedPeriod) || clientesByPeriod[0];
  
  // Obter períodos disponíveis para este cliente
  const availablePeriods = Array.from(new Set(clientesByPeriod.map(c => c.periodo)));

  if (!cliente) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center container-padding">
        <Card>
          <div className="text-center">
            <h2 className="text-2xl font-bold text-neutral-dark mb-4">
              Dashboard não encontrado
            </h2>
            <p className="text-neutral-dark/60 mb-6">
              O link pode estar inválido ou expirado.
            </p>
            <button
              onClick={() => navigate('/login')}
              className="px-6 py-3 bg-primary text-white rounded-small font-semibold hover:bg-primary/90 transition-colors"
            >
              Voltar ao Login
            </button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      {/* Header simplificado para cliente */}
      <div className="bg-background border-b border-neutral-light">
        <div className="container-padding">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold text-neutral-dark">
                Dashboard Financeiro
              </h1>
            </div>
            <button
              onClick={() => navigate('/login')}
              className="text-sm text-neutral-dark/60 hover:text-neutral-dark transition-colors"
            >
              Sair
            </button>
          </div>
        </div>
      </div>

      <div className="container-padding py-8">
        <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-neutral-dark mb-1">
              {cliente.nome}
            </h2>
            <p className="text-neutral-dark/60">
              Período: {cliente.periodo}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {availablePeriods.length > 1 && (
              <PeriodSelector
                periods={availablePeriods}
                currentPeriod={selectedPeriod}
                onPeriodChange={setSelectedPeriod}
              />
            )}
            <SecondaryButton onClick={() => exportToPDF(cliente.nome)}>
              <Download className="w-4 h-4 mr-2" />
              Exportar PDF
            </SecondaryButton>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <FinancialKPI
            title="Faturamento"
            value={cliente.indicadores.faturamento}
            type="currency"
            icon={<DollarSign className="w-6 h-6" />}
          />
          <FinancialKPI
            title="Lucro Líquido"
            value={cliente.indicadores.lucro_liquido}
            type="currency"
            icon={<TrendingUp className="w-6 h-6" />}
          />
          <FinancialKPI
            title="Margem Líquida"
            value={cliente.indicadores.margem_liquida}
            type="percent"
            icon={<Percent className="w-6 h-6" />}
          />
          <FinancialKPI
            title="Liquidez Corrente"
            value={cliente.indicadores.liquidez_corrente}
            type="number"
            icon={<BarChart3 className="w-6 h-6" />}
          />
          <FinancialKPI
            title="Endividamento"
            value={cliente.indicadores.endividamento}
            type="percent"
            icon={<BarChart3 className="w-6 h-6" />}
          />
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {cliente.receitas_mensais && cliente.despesas_mensais && (
            <RevenueChart
              receitas={cliente.receitas_mensais}
              despesas={cliente.despesas_mensais}
            />
          )}
          {cliente.categorias_despesas && (
            <ExpensePieChart categorias={cliente.categorias_despesas} />
          )}
        </div>
      </div>
    </div>
  );
};

