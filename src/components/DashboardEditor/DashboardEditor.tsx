import { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, X, Plus } from 'lucide-react';
import { DashboardWidget, WidgetType } from '../../types';
import { Card } from '../Card/Card';
import { PrimaryButton, SecondaryButton } from '../Button';

interface DashboardEditorProps {
  widgets: DashboardWidget[];
  onWidgetsChange: (widgets: DashboardWidget[]) => void;
  availableWidgets: { type: WidgetType; label: string; icon?: React.ReactNode }[];
  onAddWidget: (type: WidgetType) => void;
  onRemoveWidget: (id: string) => void;
}

interface SortableWidgetItemProps {
  widget: DashboardWidget;
  onRemove: (id: string) => void;
}

const SortableWidgetItem = ({ widget, onRemove }: SortableWidgetItemProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: widget.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const getWidgetLabel = (type: WidgetType) => {
    const labels: Record<WidgetType, string> = {
      'kpi': 'KPI Financeiro',
      'chart-revenue': 'Gráfico Receitas vs Despesas',
      'chart-expense': 'Gráfico de Categorias',
      'table': 'Tabela de Dados',
    };
    return labels[type] || type;
  };

  return (
    <div ref={setNodeRef} style={style}>
      <Card className="mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1">
            <div
              {...attributes}
              {...listeners}
              className="cursor-grab active:cursor-grabbing p-2 hover:bg-neutral-light rounded-small transition-colors"
            >
              <GripVertical className="w-5 h-5 text-neutral-dark/40" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-neutral-dark">
                {getWidgetLabel(widget.type)}
              </h4>
              {widget.title && (
                <p className="text-sm text-neutral-dark/60">{widget.title}</p>
              )}
            </div>
          </div>
          <button
            onClick={() => onRemove(widget.id)}
            className="p-2 hover:bg-danger/10 rounded-small transition-colors text-danger"
            title="Remover widget"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </Card>
    </div>
  );
};

export const DashboardEditor = ({
  widgets,
  onWidgetsChange,
  availableWidgets,
  onAddWidget,
  onRemoveWidget,
}: DashboardEditorProps) => {
  const [showAddWidget, setShowAddWidget] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = widgets.findIndex((w) => w.id === active.id);
      const newIndex = widgets.findIndex((w) => w.id === over.id);

      const newWidgets = arrayMove(widgets, oldIndex, newIndex);
      onWidgetsChange(newWidgets);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-neutral-dark mb-2">
            Editor de Dashboard
          </h2>
          <p className="text-neutral-dark/60">
            Arraste os widgets para reorganizar o layout
          </p>
        </div>
        <PrimaryButton onClick={() => setShowAddWidget(!showAddWidget)}>
          <Plus className="w-4 h-4 mr-2" />
          Adicionar Widget
        </PrimaryButton>
      </div>

      {showAddWidget && (
        <Card>
          <h3 className="text-lg font-semibold text-neutral-dark mb-4">
            Adicionar Widget
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {availableWidgets.map((widget) => (
              <button
                key={widget.type}
                onClick={() => {
                  onAddWidget(widget.type);
                  setShowAddWidget(false);
                }}
                className="p-4 border-2 border-dashed border-neutral-light hover:border-primary rounded-card transition-colors text-left"
              >
                <div className="flex items-center gap-3">
                  {widget.icon && <div className="text-primary">{widget.icon}</div>}
                  <div>
                    <p className="font-semibold text-neutral-dark">{widget.label}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </Card>
      )}

      <div>
        <h3 className="text-lg font-semibold text-neutral-dark mb-4">
          Widgets do Dashboard ({widgets.length})
        </h3>
        
        {widgets.length === 0 ? (
          <Card>
            <div className="text-center py-8">
              <p className="text-neutral-dark/60 mb-4">
                Nenhum widget adicionado ainda
              </p>
              <SecondaryButton onClick={() => setShowAddWidget(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Adicionar Primeiro Widget
              </SecondaryButton>
            </div>
          </Card>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={widgets.map((w) => w.id)}
              strategy={verticalListSortingStrategy}
            >
              {widgets.map((widget) => (
                <SortableWidgetItem
                  key={widget.id}
                  widget={widget}
                  onRemove={onRemoveWidget}
                />
              ))}
            </SortableContext>
          </DndContext>
        )}
      </div>
    </div>
  );
};

