# Funciones de apoyo para las pruebas de seguridad de la Fase 4 (source pruebas-seguridad/comun.sh)
API=${API:-http://localhost:8000}

# curl que muestra el código HTTP al final y envía JSON
curl() { command curl -s -H 'Content-Type: application/json' -w '\n→ HTTP %{http_code}' "$@"; echo; }

# token USUARIO CONTRASEÑA: inicia sesión y devuelve el token firmado
token() {
    command curl -s -X POST "$API/auth/login" -H 'Content-Type: application/json' \
        -d "{\"identificador\":\"$1\",\"contrasena\":\"$2\"}" | jq -r .token
}

# hashes: muestra cómo está guardada la contraseña de cada cuenta en la base
hashes() {
    python3 -c "
import sqlite3
for u, h in sqlite3.connect('${DB:-backend/galeria.db}').execute('select usuario, contrasena from usuarios'):
    print(f'{u:<15} {h[:46]}…')"
}
