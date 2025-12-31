# Dashboard Contabilidade

Aplicação web de dashboard para escritórios de contabilidade apresentarem dados de auditoria de forma visual e simples para seus clientes.

## 🚀 Tecnologias

- **React 18** + **TypeScript**
- **Vite** - Build tool
- **Tailwind CSS** - Estilização
- **Chart.js** + **react-chartjs-2** - Gráficos
- **React Router DOM** - Roteamento
- **React Hook Form** + **Zod** - Formulários e validação
- **Lucide React** - Ícones

## 📦 Instalação

As dependências já foram instaladas! Se precisar reinstalar:

```bash
npm install
```

## 🏃 Executar

O servidor de desenvolvimento já está rodando em background!

**Acesse a aplicação em:** `http://localhost:5173`

Se o servidor não estiver rodando, execute:

```bash
npm run dev
```

## 🔐 Credenciais de Demo

### Escritório (Admin)
- **Email:** `escritorio@contabilidade.com`
- **Senha:** `admin123`

### Cliente (View-only)
- **Email:** `cliente@empresa.com`
- **Senha:** `cliente123`

## 📁 Estrutura do Projeto

```
src/
├── components/      # Componentes reutilizáveis
│   ├── Button/
│   ├── Card/
│   ├── Chart/
│   ├── FinancialKPI/
│   ├── Modal/
│   ├── Navbar/
│   ├── Table/
│   ├── Upload/
│   ├── ClientCard/
│   └── ShareModal/
├── pages/          # Páginas da aplicação
│   ├── Login/
│   ├── Escritorio/
│   └── Cliente/
├── types/          # Tipos TypeScript
├── data/           # Dados mockados
├── utils/          # Funções utilitárias
└── styles/         # Estilos globais
```

## ✨ Funcionalidades

- ✅ Login duplo (Escritório/Cliente)
- ✅ Dashboard do escritório com lista de clientes
- ✅ Visualização detalhada de dados financeiros
- ✅ KPIs financeiros (Faturamento, Lucro, Margem, etc)
- ✅ Gráficos interativos (Receitas vs Despesas, Categorias)
- ✅ Sistema de compartilhamento com links seguros
- ✅ Upload de arquivos CSV/Excel
- ✅ Design responsivo mobile-first
- ✅ Interface profissional com cores de confiança

## 🎨 Design System

O projeto utiliza um design system baseado em fintechs brasileiras com:
- Cores primárias: Verde (#2E7D32) e Azul (#1976D2)
- Tipografia: Inter
- Componentes com sombras suaves e bordas arredondadas
- Layout responsivo com breakpoints mobile-first

## 📝 Comandos Úteis

```bash
# Desenvolvimento (servidor local)
npm run dev

# Build para produção
npm run build

# Preview da build de produção
npm run preview

# Verificar erros de código
npm run lint
```

## ✅ Projeto Criado e Pronto!

Todos os arquivos foram criados com sucesso e o servidor está rodando!

**Acesse agora:** http://localhost:5173

