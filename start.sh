#!/bin/bash

echo "🚀 Iniciando PDF to Markdown Converter..."
echo ""

# Verificar se node_modules existe
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependências..."
    npm install
    echo ""
fi

# Criar pasta uploads se não existir
if [ ! -d "uploads" ]; then
    echo "📁 Criando pasta de uploads..."
    mkdir uploads
    echo ""
fi

# Iniciar servidor
echo "▶️  Iniciando servidor em modo desenvolvimento..."
echo ""
npm run start:dev

