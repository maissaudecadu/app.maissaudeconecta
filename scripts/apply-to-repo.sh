#!/usr/bin/env bash
set -euo pipefail

echo "Aplicando Sprint 2 no repositório atual..."
git status --short

echo "Adicione os arquivos extraídos deste pacote à raiz do repositório."
echo "Depois rode:"
echo "  git add ."
echo "  git commit -m 'feat: initialize Mais Saúde Conecta SaaS Sprint 2'"
echo "  git push origin main"
