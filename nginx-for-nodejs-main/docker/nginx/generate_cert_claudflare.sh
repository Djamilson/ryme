#!/bin/bash

# Configurações
# Definir o conteúdo de cada arquivo como variável
CERT_PEM_CONTENT="-----BEGIN CERTIFICATE-----
-----END CERTIFICATE-----"

KEY_PEM_CONTENT="-----BEGIN PRIVATE KEY-----
-----END PRIVATE KEY-----"

CLOUDFLARE_CRT_CONTENT="-----BEGIN CERTIFICATE-----
-----END CERTIFICATE-----"

# Cria o arquivo cert.pem com o conteúdo fornecido
sudo mkdir -p /etc/ssl
echo "$CERT_PEM_CONTENT" | sudo tee /etc/ssl/cert.pem > /dev/null

# Cria o arquivo key.pem com o conteúdo fornecido
echo "$KEY_PEM_CONTENT" | sudo tee /etc/ssl/key.pem > /dev/null

# Cria o arquivo cloudflare.crt com o conteúdo fornecido
echo "$CLOUDFLARE_CRT_CONTENT" | sudo tee /etc/ssl/cloudflare.crt > /dev/null

# Listar os arquivos criados
echo "Arquivos criados em /etc/ssl/:"
ls -l /etc/ssl/ | grep -E 'cert.pem|key.pem|cloudflare.crt'

echo "Arquivos cert.pem, key.pem e cloudflare.crt criados com sucesso em /etc/ssl/"
echo "Processo concluído."
