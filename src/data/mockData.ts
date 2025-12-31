import { Cliente } from '../types';

export const mockClientes: Cliente[] = [
  {
    cliente_id: "CLI001",
    nome: "Empresa ABC Ltda",
    periodo: "2024-Q1",
    indicadores: {
      faturamento: 1250000,
      lucro_liquido: 225000,
      margem_liquida: 0.18,
      liquidez_corrente: 1.5,
      endividamento: 0.6
    },
    receitas_mensais: [
      { mes: "Jan", valor: 400000 },
      { mes: "Fev", valor: 420000 },
      { mes: "Mar", valor: 430000 }
    ],
    despesas_mensais: [
      { mes: "Jan", valor: 320000 },
      { mes: "Fev", valor: 340000 },
      { mes: "Mar", valor: 335000 }
    ],
    categorias_despesas: [
      { categoria: "Pessoal", valor: 180000 },
      { categoria: "Operacional", valor: 120000 },
      { categoria: "Tributos", valor: 250000 },
      { categoria: "Outras", valor: 25000 }
    ]
  },
  {
    cliente_id: "CLI002",
    nome: "Comércio XYZ S.A.",
    periodo: "2024-Q1",
    indicadores: {
      faturamento: 850000,
      lucro_liquido: 127500,
      margem_liquida: 0.15,
      liquidez_corrente: 1.2,
      endividamento: 0.7
    },
    receitas_mensais: [
      { mes: "Jan", valor: 280000 },
      { mes: "Fev", valor: 290000 },
      { mes: "Mar", valor: 280000 }
    ],
    despesas_mensais: [
      { mes: "Jan", valor: 240000 },
      { mes: "Fev", valor: 245000 },
      { mes: "Mar", valor: 242500 }
    ],
      categorias_despesas: [
        { categoria: "Pessoal", valor: 120000 },
        { categoria: "Operacional", valor: 100000 },
        { categoria: "Tributos", valor: 150000 },
        { categoria: "Outras", valor: 20000 }
      ]
    },
    {
      cliente_id: "CLI001",
      nome: "Empresa ABC Ltda",
      periodo: "2024-Q2",
      indicadores: {
        faturamento: 1350000,
        lucro_liquido: 243000,
        margem_liquida: 0.18,
        liquidez_corrente: 1.6,
        endividamento: 0.58
      },
      receitas_mensais: [
        { mes: "Abr", valor: 440000 },
        { mes: "Mai", valor: 450000 },
        { mes: "Jun", valor: 460000 }
      ],
      despesas_mensais: [
        { mes: "Abr", valor: 350000 },
        { mes: "Mai", valor: 360000 },
        { mes: "Jun", valor: 357000 }
      ],
      categorias_despesas: [
        { categoria: "Pessoal", valor: 195000 },
        { categoria: "Operacional", valor: 130000 },
        { categoria: "Tributos", valor: 270000 },
        { categoria: "Outras", valor: 28000 }
      ]
    }
  ];

export const mockUsers = {
  escritorio: {
    id: "usr001",
    email: "escritorio@contabilidade.com",
    role: "escritorio" as const,
    nome: "Escritório Contábil"
  },
  cliente: {
    id: "cli001",
    email: "cliente@empresa.com",
    role: "cliente" as const,
    nome: "Cliente Demo"
  }
};

