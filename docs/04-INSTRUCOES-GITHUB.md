# Instruções para subir no GitHub

Como a escrita direta via ferramenta foi bloqueada, este pacote pode ser aplicado manualmente no repositório.

## Opção 1 — Upload pelo GitHub Web

1. Baixe o ZIP entregue.
2. Extraia os arquivos.
3. Acesse o repositório `maissaudecadu/app.maissaudeconecta`.
4. Clique em "Add file" > "Upload files".
5. Envie todos os arquivos extraídos.
6. Commit message sugerido:

```txt
feat: initialize Mais Saúde Conecta SaaS Sprint 2
```

## Opção 2 — Git local

```bash
git clone https://github.com/maissaudecadu/app.maissaudeconecta.git
cd app.maissaudeconecta
cp -R ../mais-saude-saas-sprint2/* .
cp -R ../mais-saude-saas-sprint2/.* . 2>/dev/null || true
git add .
git commit -m "feat: initialize Mais Saúde Conecta SaaS Sprint 2"
git push origin main
```
