#!/usr/bin/env bash

# No começo do start.sh
mkdir -p /app/logs
touch /app/logs/app.log

# Função para exibir erros e encerrar o script
handle_error() {
    local message="$1"
    local log="$2"    
    echo -e "\033[0;31m${message}\033[0m" >&2  # Mensagem de erro em vermelho
    echo "$log" >&2
    exit 1
}

# Configuração do Nginx
echo -e "\033[0;32mConfigurando o Nginx...\033[0m"
service nginx stop
rm -rf /etc/nginx
cp -R config/nginx /etc
service nginx start

# Navega até o diretório do projeto
cd /app/api || handle_error "Erro: Falha ao mudar para o diretório /app/api." ""

#echo ".env file created successfully in /app/api"

# Instalação de dependências
echo -e "\033[0;32mInstalando dependências...\033[0m"
DEPENDENCY_OUTPUT=$(npm install 2>&1)
if [ $? -ne 0 ]; then
    handle_error "Erro: Falha ao instalar dependências." "$DEPENDENCY_OUTPUT"
else
    echo -e "\033[0;32mDependências instaladas com sucesso.\033[0m"
fi

# Gerando build
echo -e "\033[0;32mGerando o build...\033[0m"
BUILD_OUTPUT=$(npm run build 2>&1)
if [ $? -ne 0 ]; then
    handle_error "Erro: Falha ao gerar o build." "$BUILD_OUTPUT"
else
    echo -e "\033[0;32mBuild gerado com sucesso.\033[0m"
fi

echo -e "\033[0;32mListando bancos de dados e portas...\033[0m"

# Prisma Generate para Postgres
echo -e "\033[0;32mGerando o Prisma para Postgres...\033[0m"
PRISMA_OUTPUT=$(npm run prisma:generate:postgres 2>&1)
if [ $? -ne 0 ]; then
    handle_error "Erro: Falha ao gerar o Prisma para Postgres." "$PRISMA_OUTPUT"
else
    echo -e "\033[0;32mPrisma para Postgres gerado com sucesso.\033[0m"
fi

# Prisma Generate para MongoDB
echo -e "\033[0;32mGerando o Prisma para MongoDB...\033[0m"
MONGODB_OUTPUT=$(npm run prisma:generate:mongodb 2>&1)
if [ $? -ne 0 ]; then
    handle_error "Erro: Falha ao gerar o Prisma para MongoDB." "$MONGODB_OUTPUT"
else
    echo -e "\033[0;32mPrisma para MongoDB gerado com sucesso.\033[0m"
fi

# Inicia o PM2
echo -e "\033[0;32mIniciando PM2...\033[0m"
pm2 start /app/pm2/pm2-development.json

# Mantém o container ativo
echo -e "\033[0;32mMantendo o container ativo...\033[0m"

# Corrigindo o caminho para o arquivo de log do aplicativo
echo -e "\033[0;32mMantendo o container ativo e monitorando múltiplos logs...\033[0m"
tail -f /var/log/nginx/error.log /app/logs/app.log