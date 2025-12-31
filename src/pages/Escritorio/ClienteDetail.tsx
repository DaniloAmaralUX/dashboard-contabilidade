import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, Upload, TrendingUp, DollarSign, Percent, BarChart3 } from 'lucide-react';
import { Navbar } from '../../components/Navbar/Navbar';
import { FinancialKPI } from '../../components/FinancialKPI/FinancialKPI';
import { RevenueChart } from '../../components/Chart/RevenueChart';
import { ExpensePieChart } from '../../components/Chart/ExpensePieChart';
import { SecondaryButton } from '../../components/Button';
import { ShareModal } from '../../components/ShareModal/ShareModal';
import { mockClientes } from '../../data/mockData';

export const ClienteDetail = () => {
  const { clienteId } = useParams<{ clienteId: string }>();
  const navigate = useNavigate();
  const [showShareModal, setShowShareModal] = useState(false);

  const cliente = mockClientes.find(c => c.cliente_id === clienteId);

  if (!cliente) {
    return (
      <div className="min-h-screen bg-surface">
        <Navbar />
        <div className="container-padding py-8">
          <p>Cliente não encontrado</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      
      <div className="container-padding py-8">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate('/escritorio')}
            className="p-2 hover:bg-neutral-light rounded-small transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-neutral-dark" />
          </button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-neutral-dark mb-1">
              {cliente.nome}
            </h1>
            <div className="flex items-center gap-3">
              <p className="text-neutral-dark/60">
                Período:
              </p>
              {availablePeriods.length > 1 ? (
                <PeriodSelector
                  periods={availablePeriods}
                  currentPeriod={selectedPeriod}
                  onPeriodChange={setSelectedPeriod}
                />
              ) : (
                <span className="text-neutral-dark/60">{cliente.periodo}</span>
              )}
            </div>
          </div>
          <div className="flex gap-3">
            <SecondaryButton onClick={() => navigate(`/escritorio/cliente/${clienteId}/editor`)}>
              <BarChart3 className="w-4 h-4 mr-2" />
              Editar Dashboard
            </SecondaryButton>
            <SecondaryButton onClick={() => setShowShareModal(true)}>
              <Share2 className="w-4 h-4 mr-2" />
              Compartilhar
            </SecondaryButton>
            <SecondaryButton>
              <Upload className="w-4 h-4 mr-2" />
              Upload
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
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

      <ShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        clienteId={cliente.cliente_id}
      />
    </div>
  );
};

