import { Card } from '../Card/Card';
import { Building2, ArrowRight } from 'lucide-react';
import { Cliente } from '../../types';
import { formatCurrency } from '../../utils/format';

interface ClientCardProps {
  cliente: Cliente;
  onClick: () => void;
}

export const ClientCard = ({ cliente, onClick }: ClientCardProps) => {
  return (
    <Card 
      className="cursor-pointer hover:shadow-lg transition-shadow"
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4 flex-1">
          <div className="p-3 bg-primary/10 rounded-small">
            <Building2 className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-neutral-dark mb-1">
              {cliente.nome}
            </h3>
            <p className="text-sm text-neutral-dark/60 mb-3">
              Período: {cliente.periodo}
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-neutral-dark/60">Faturamento</p>
                <p className="text-sm font-semibold text-neutral-dark">
                  {formatCurrency(cliente.indicadores.faturamento)}
                </p>
              </div>
              <div>
                <p className="text-xs text-neutral-dark/60">Lucro Líquido</p>
                <p className="text-sm font-semibold text-success">
                  {formatCurrency(cliente.indicadores.lucro_liquido)}
                </p>
              </div>
            </div>
          </div>
        </div>
        <ArrowRight className="w-5 h-5 text-neutral-dark/40" />
      </div>
    </Card>
  );
};

