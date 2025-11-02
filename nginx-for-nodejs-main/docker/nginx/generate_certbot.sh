#!/bin/bash

# Configurações
DOMAIN="gobarbervip.com.br"
EMAIL="djamilson@gmail.com"
CONTAINER_NAME="nodejs_nginx"

# Função para instalar o Certbot
install_certbot() {
    echo "Verificando se o Certbot está instalado..."
    if ! docker exec $CONTAINER_NAME command -v certbot &> /dev/null; then
        echo "Certbot não encontrado. Instalando Certbot..."
        docker exec $CONTAINER_NAME apk update
        docker exec $CONTAINER_NAME apk add certbot
    fi
}

# Geração ou renovação do certificado SSL
generate_or_renew_certificate() {
    echo "Parando o NGINX..."
    docker exec $CONTAINER_NAME nginx -s stop || echo "NGINX não estava em execução."

    # Criação do arquivo de configuração SSL, se ausente
    if ! docker exec $CONTAINER_NAME [ -f "/etc/letsencrypt/options-ssl-nginx.conf" ]; then
        echo "Criando arquivo options-ssl-nginx.conf..."
        docker exec $CONTAINER_NAME sh -c "echo '# SSL configurations' > /etc/letsencrypt/options-ssl-nginx.conf"
    fi

    if docker exec $CONTAINER_NAME [ -d "/etc/letsencrypt/live/$DOMAIN" ]; then
        echo "Certificado existente encontrado. Tentando renovação..."
        docker exec $CONTAINER_NAME certbot renew --non-interactive --config-dir /etc/letsencrypt --work-dir /etc/letsencrypt --logs-dir /etc/letsencrypt/logs
    else
        echo "Gerando novo certificado..."
        docker exec $CONTAINER_NAME certbot certonly --standalone -d $DOMAIN -d www.$DOMAIN --email $EMAIL --agree-tos --non-interactive \
            --config-dir /etc/letsencrypt --work-dir /etc/letsencrypt --logs-dir /etc/letsencrypt/logs
    fi

    echo "Reiniciando o contêiner para aplicar as mudanças..."
    docker restart $CONTAINER_NAME
}

install_certbot
generate_or_renew_certificate
echo "Processo concluído."
