#!/usr/bin/env bash

# Remove Old Image
docker rm -f nodejs_nginx

# No Cache Build
docker build --no-cache -t nodejs_nginx -f docker/nginx/Dockerfile .

# Nome do container e da rede
CONTAINER_NAME="micro_shooferta_db"
NETWORK_NAME="nginx-for-nodejs-main_db-net"

# Função para verificar se o endpoint já existe na rede
check_and_connect_endpoint() {
  # Verifica se a rede existe
  docker network inspect "$NETWORK_NAME" >/dev/null 2>&1
  if [ $? -ne 0 ]; then
    echo "A rede '$NETWORK_NAME' não existe. Criando a rede..."
    docker network create "$NETWORK_NAME"
  fi

  # Verifica se o container está na rede
  if docker network inspect "$NETWORK_NAME" | grep -q "$CONTAINER_NAME"; then
    echo "O endpoint '$CONTAINER_NAME' já está na rede '$NETWORK_NAME'.  Está  tudo certo!!!"
  else
    echo "Conectando o container '$CONTAINER_NAME' à rede '$NETWORK_NAME'..."
    docker network connect "$NETWORK_NAME" "$CONTAINER_NAME" || echo "Erro ao conectar o endpoint à rede."
  fi
}

# Executa a função de verificação e conexão
check_and_connect_endpoint