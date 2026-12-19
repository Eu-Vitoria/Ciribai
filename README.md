# Ciribaí — site institucional
## Rodar
npm install && npm run dev   # http://localhost:3000
## Configurar
1. `lib/config.ts`: WhatsApp (DDI+DDD+número), e-mail, link de reservas.
2. Coloque as fotos autorizadas em `public/img/` (nomes em `IMG`). Sem foto, aparece um degradê.
## Publicar
Vercel: envie a pasta para o GitHub, "Import Project" na vercel.com, deploy automático. Ou `npm run build && npm start`.
