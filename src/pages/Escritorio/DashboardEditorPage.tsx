import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, BarChart3, PieChart, TrendingUp, Table } from 'lucide-react';
import { Navbar } from '../../components/Navbar/Navbar';
import { DashboardEditor } from '../../components/DashboardEditor/DashboardEditor';
import { DashboardWidget, WidgetType } from '../../types';
import { mockClientes } from '../../data/mockData';
import { SecondaryButton } from '../../components/Button';

export const DashboardEditorPage = () => {
  const { clienteId } = useParams<{ clienteId: string }>();
  const navigate = useNavigate();
  const [widgets, setWidgets] = useState<DashboardWidget[]>([]);

  const cliente = mockClientes.find((c) => c.cliente_id === clienteId);

  useEffect(() => {
    // Inicializar widgets padrão se não houver nenhum
    if (widgets.length === 0 && cliente) {
      const defaultWidgets: DashboardWidget[] = [
        { id: '1', type: 'kpi', title: 'KPIs Principais' },
        { id: '2', type: 'chart-revenue', title: 'Receitas vs Despesas' },
        { id: '3', type: 'chart-expense', title: 'Categorias de Despesas' },
      ];
      setWidgets(defaultWidgets);
    }
  }, [cliente, widgets.length]);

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

  const availableWidgets = [
    { type: 'kpi' as WidgetType, label: 'KPI Financeiro', icon: <TrendingUp className="w-5 h-5" /> },
    { type: 'chart-revenue' as WidgetType, label: 'Gráfico Receitas vs Despesas', icon: <BarChart3 className="w-5 h-5" /> },
    { type: 'chart-expense' as WidgetType, label: 'Gráfico de Categorias', icon: <PieChart className="w-5 h-5" /> },
    { type: 'table' as WidgetType, label: 'Tabela de Dados', icon: <Table className="w-5 h-5" /> },
  ];

  const handleAddWidget = (type: WidgetType) => {
    const newWidget: DashboardWidget = {
      id: Date.now().toString(),
      type,
      title: availableWidgets.find((w) => w.type === type)?.label,
    };
    setWidgets([...widgets, newWidget]);
  };

  const handleRemoveWidget = (id: string) => {
    setWidgets(widgets.filter((w) => w.id !== id));
  };

  const handleSave = () => {
    // Em produção, salvaria no backend
    console.log('Salvando layout:', widgets);
    alert('Layout salvo com sucesso!');
    navigate(`/escritorio/cliente/${clienteId}`);
  };

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      
      <div className="container-padding py-8">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate(`/escritorio/cliente/${clienteId}`)}
            className="p-2 hover:bg-neutral-light rounded-small transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-neutral-dark" />
          </button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-neutral-dark mb-1">
              Editor - {cliente.nome}
            </h1>
            <p className="text-neutral-dark/60">
              Configure o layout do dashboard
            </p>
          </div>
          <div className="flex gap-3">
            <SecondaryButton onClick={() => navigate(`/escritorio/cliente/${clienteId}`)}>
              Cancelar
            </SecondaryButton>
            <SecondaryButton onClick={handleSave} className="bg-primary text-white hover:bg-primary/90">
              Salvar Layout
            </SecondaryButton>
          </div>
        </div>

        <DashboardEditor
          widgets={widgets}
          onWidgetsChange={setWidgets}
          availableWidgets={availableWidgets}
          onAddWidget={handleAddWidget}
          onRemoveWidget={handleRemoveWidget}
        />
      </div>
    </div>
  );
};

