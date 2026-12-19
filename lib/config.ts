// EDITE AQUI. Coloque as fotos autorizadas da loja em /public/img (nomes abaixo).
export const SITE = {
  name: "Ciribaí",
  whatsapp: "", // ex.: "5512999999999" (DDI+DDD+número). Se vazio, usa o grupo abaixo.
  groupUrl: "https://chat.whatsapp.com/Hs5joDYWXeDHGSeRpnyqFh", // link do perfil: CONFIRA se está correto
  instagram: "https://www.instagram.com/ciribai/",
  address: "Rua José Dias Barbosa, nº 83, Loja 2 — Perequê, Ilhabela/SP",
  cep: "11633-056",
  hours: "Segunda a sábado, das 10h às 19h",
  message: "Olá! Vim pelo site da Ciribaí e gostaria de conhecer as novidades.",
};
export const wa = () => SITE.whatsapp
  ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.message)}` : SITE.groupUrl || SITE.instagram;
// Sem o arquivo, o site mostra um degradê no lugar.
export const IMG = { hero:"/img/hero.jpg", about:"/img/sobre.jpg", b1:"/img/cor.jpg", b2:"/img/loja.jpg", b3:"/img/envio.jpg",
  g:["/img/g1.jpg","/img/g2.jpg","/img/g3.jpg","/img/g4.jpg","/img/g5.jpg","/img/g6.jpg"] };