#!/bin/bash

# As logos dos bancos ficam no git (fixtures/bancos), mas a pasta uploads/ é
# ignorada e não vai na imagem. Copia as logos que faltarem para uploads/bancos,
# sem sobrescrever o que já estiver lá.
mkdir -p uploads/bancos
for logo in fixtures/bancos/*; do
    [ -e "uploads/bancos/${logo##*/}" ] || cp "$logo" uploads/bancos/
done

python3 manage.py migrate
if [ "$DEBUG" = "True" ]; then
    echo "DEBUG = true"
    python3 manage.py runserver 0.0.0.0:80
else
    echo "DEBUG = false"
    python3 manage.py collectstatic --noinput
    python3 manage.py migrate
    # python3 manage.py loaddata fixtures/categorias.json
    gunicorn -b 0.0.0.0:80 --reload config.wsgi
fi