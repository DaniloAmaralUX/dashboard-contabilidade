export interface Indicadores {
  faturamento: number;
  lucro_liquido: number;
  margem_liquida: number;
  liquidez_corrente: number;
  endividamento: number;
}

export interface ReceitaMensal {
  mes: string;
  valor: number;
}

export interface DespesaMensal {
  mes: string;
  valor: number;
}

export interface CategoriaDespesa {
  categoria: string;
  valor: number;
}

export interface Cliente {
  cliente_id: string;
  nome: string;
  periodo: string;
  indicadores: Indicadores;
  receitas_mensais?: ReceitaMensal[];
  despesas_mensais?: DespesaMensal[];
  categorias_despesas?: CategoriaDespesa[];
}

export type UserRole = 'escritorio' | 'cliente';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  nome?: string;
}

export interface ShareLink {
  id: string;
  cliente_id: string;
  token: string;
  expires_at?: string;
  created_at: string;
}

export type WidgetType = 'kpi' | 'chart-revenue' | 'chart-expense' | 'table';

export interface DashboardWidget {
  id: string;
  type: WidgetType;
  title?: string;
  config?: Record<string, unknown>;
}

export interface DashboardLayout {
  widgets: DashboardWidget[];
  columns: number;
}

