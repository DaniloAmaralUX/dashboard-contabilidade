# 📤 Instruções para Fazer Push para o GitHub

## Pré-requisitos
- Git instalado no seu sistema
- Acesso ao repositório: https://github.com/DaniloAmaralUX/dashboard-contabilidade.git

## Passo a Passo

### 1. Abra o Git Bash ou Terminal no diretório do projeto

```bash
cd C:\Users\dar\dashboard-contabilidade
```

### 2. Inicialize o repositório Git (se ainda não foi feito)

```bash
git init
```

### 3. Adicione todos os arquivos ao stage

```bash
git add .
```

### 4. Faça o commit inicial

```bash
git commit -m "Initial commit: Dashboard Contabilidade completo com todas as funcionalidades"
```

### 5. Adicione o remote origin

```bash
git remote add origin https://github.com/DaniloAmaralUX/dashboard-contabilidade.git
```

### 6. Renomeie a branch para main

```bash
git branch -M main
```

### 7. Faça o push para o GitHub

```bash
git push -u origin main
```

## Se encontrar erros:

### Se o remote já existir:
```bash
git remote set-url origin https://github.com/DaniloAmaralUX/dashboard-contabilidade.git
```

### Se precisar forçar o push (cuidado!):
```bash
git push -u origin main --force
```

### Verificar o status:
```bash
git status
```

### Verificar remotes configurados:
```bash
git remote -v
```

## Arquivos que serão enviados:

- ✅ Todo o código fonte (src/)
- ✅ Arquivos de configuração (package.json, vite.config.ts, etc.)
- ✅ Documentação (README.md, VERIFICACAO_FINAL.md, etc.)
- ❌ node_modules/ (já está no .gitignore)
- ❌ dist/ (já está no .gitignore)

## Após o push:

O repositório estará disponível em:
https://github.com/DaniloAmaralUX/dashboard-contabilidade

