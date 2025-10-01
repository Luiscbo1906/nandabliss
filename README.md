# NandaBliss - Loja Online (React)

## Como rodar localmente
1. Baixe o projeto e entre na pasta.
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Rode em modo desenvolvimento:
   ```bash
   npm start
   ```
   Abra http://localhost:3000

## Deploy no Netlify ou Vercel
- Crie um repositório no GitHub e envie todos os arquivos deste projeto.
- Conecte seu repositório no Netlify ou Vercel.
- Configure o comando de build como:
  ```bash
  npm run build
  ```
- O diretório de publicação será `build`.

Seu site ficará disponível em um link como:
- `nandabliss.netlify.app` ou `nandabliss.vercel.app`

## Atualizando produtos
- O catálogo está em `src/produtos.json`.
- Para atualizar, basta substituir esse arquivo com novos produtos.
