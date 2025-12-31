# Script para fazer push do projeto para o GitHub
# Execute este script no PowerShell

Write-Host "🚀 Configurando Git e fazendo push para o GitHub..." -ForegroundColor Green

# Mudar para o diretório do projeto
Set-Location $PSScriptRoot

# Verificar se o Git está disponível
try {
    $gitVersion = git --version 2>&1
    Write-Host "✅ Git encontrado: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Git não encontrado! Por favor, instale o Git primeiro." -ForegroundColor Red
    Write-Host "Download: https://git-scm.com/download/win" -ForegroundColor Yellow
    exit 1
}

# Verificar se já é um repositório Git
if (-not (Test-Path .git)) {
    Write-Host "📦 Inicializando repositório Git..." -ForegroundColor Yellow
    git init
}

# Adicionar todos os arquivos
Write-Host "📝 Adicionando arquivos ao stage..." -ForegroundColor Yellow
git add .

# Fazer commit
Write-Host "💾 Fazendo commit..." -ForegroundColor Yellow
$commitMessage = "Initial commit: Dashboard Contabilidade completo com todas as funcionalidades"
git commit -m $commitMessage

# Verificar se o remote já existe
$remoteExists = git remote get-url origin 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "🔗 Adicionando remote origin..." -ForegroundColor Yellow
    git remote add origin https://github.com/DaniloAmaralUX/dashboard-contabilidade.git
} else {
    Write-Host "✅ Remote origin já configurado" -ForegroundColor Green
    git remote set-url origin https://github.com/DaniloAmaralUX/dashboard-contabilidade.git
}

# Renomear branch para main
Write-Host "🌿 Renomeando branch para main..." -ForegroundColor Yellow
git branch -M main

# Fazer push
Write-Host "⬆️ Fazendo push para o GitHub..." -ForegroundColor Yellow
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Push realizado com sucesso!" -ForegroundColor Green
    Write-Host "🔗 Repositório: https://github.com/DaniloAmaralUX/dashboard-contabilidade" -ForegroundColor Cyan
} else {
    Write-Host "❌ Erro ao fazer push. Verifique suas credenciais do GitHub." -ForegroundColor Red
    Write-Host "💡 Dica: Você pode precisar configurar autenticação:" -ForegroundColor Yellow
    Write-Host "   git config --global user.name 'Seu Nome'" -ForegroundColor Yellow
    Write-Host "   git config --global user.email 'seu@email.com'" -ForegroundColor Yellow
}

