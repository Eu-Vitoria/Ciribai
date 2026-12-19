import { ArrowRight, MapPin, MessageCircle, Camera, Clock, Truck, Sparkles } from "lucide-react";
import Header from "@/components/Header"; import Gallery from "@/components/Gallery";
import { Reveal, Photo } from "@/components/ui"; import { IMG, SITE, wa } from "@/lib/config";
const H=({k,t}:{k:string;t:string})=><Reveal><p className="mb-4 text-[11px] uppercase tracking-[.35em] text-ocean">{k}</p><h2 className="font-serif text-4xl leading-[1.05] md:text-6xl">{t}</h2></Reveal>;
const blocks=[
 {i:Sparkles,t:"Cor de verdade",d:"Estampas e tons que combinam com o clima de Ilhabela e com quem gosta de aparecer do seu jeito.",img:IMG.b1},
 {i:MapPin,t:"Loja no Perequê",d:"Venha provar, escolher e sair com o look pronto. A vitrine espera por você.",img:IMG.b2},
 {i:Truck,t:"Enviamos para todo o Brasil",d:"Não mora por aqui? Chame no WhatsApp e receba a Ciribaí onde estiver.",img:IMG.b3}];
export default function Home(){return <main id="top">
<Header/>
<section className="relative flex min-h-[100svh] items-end text-white">
  <Photo src={IMG.hero} className="absolute inset-0" label="Looks da Ciribaí"/>
  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/30"/>
  <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 md:pb-28">
    <Reveal><p className="mb-5 text-[11px] uppercase tracking-[.4em]">Moda feminina · Ilhabela/SP</p></Reveal>
    <Reveal d={.1}><h1 className="max-w-4xl font-serif text-5xl leading-[1] md:text-8xl">Seja livre.<br/><em className="font-light">Seja colorida.</em><br/>Seja você.</h1></Reveal>
    <Reveal d={.2}><p className="mt-7 max-w-xl text-lg font-light text-white/90">Moda feminina com alma de ilha: peças para viver cada dia com mais cor, na loja do Perequê ou na sua casa, em qualquer lugar do Brasil.</p></Reveal>
    <Reveal d={.3} className="mt-10 flex flex-wrap gap-4">
      <a href={wa()} target="_blank" rel="noopener" className="btn bg-sand text-forest hover:bg-white">Comprar pelo WhatsApp <ArrowRight size={14}/></a>
      <a href="#sobre" className="btn border border-white/70 hover:bg-white/15">Conheça a Ciribaí</a></Reveal></div></section>

<section id="sobre" className="mx-auto grid max-w-7xl gap-14 px-6 py-28 md:grid-cols-2 md:items-center md:py-40">
  <div><H k="A marca" t="Roupa que acompanha o seu jeito de viver."/>
    <Reveal d={.1}><div className="mt-8 space-y-5 text-lg font-light leading-relaxed text-ink/80">
      <p>A Ciribaí nasceu em Ilhabela com uma ideia simples: moda feminina que deixa você à vontade para ser quem é, sem receita pronta.</p>
      <p>Aqui o convite é para a liberdade e para a cor. Cada peça pede um sorriso, um passeio e uma foto bonita. Se quiser mostrar o seu look, use <strong className="font-medium">#useciribai</strong>.</p></div></Reveal></div>
  <Photo src={IMG.about} className="aspect-[4/5]" label="A Ciribaí"/></section>

<section id="colecao" className="bg-forest px-6 py-28 text-sand">
  <div className="mx-auto max-w-7xl"><H k="Por que Ciribaí" t="Feita para ser usada."/>
    <div className="mt-16 grid gap-8 md:grid-cols-3">{blocks.map((e,i)=><Reveal key={e.t} d={i*.12}>
      <Photo src={e.img} className="aspect-[3/4]" label={e.t}/><e.i className="mt-6" size={20}/>
      <h3 className="mt-3 font-serif text-2xl">{e.t}</h3><p className="mt-2 font-light text-sand/80">{e.d}</p></Reveal>)}</div></div></section>

<section id="looks" className="mx-auto max-w-7xl px-6 py-28"><H k="Looks" t="Veja como fica na vida real."/><div className="mt-14"><Gallery/></div>
  <Reveal className="mt-10"><a href={SITE.instagram} target="_blank" rel="noopener" className="btn border border-forest text-forest hover:bg-forest hover:text-white"><Camera size={15}/>Ver mais no Instagram</a></Reveal></section>

<section id="loja" className="bg-sand2 px-6 py-28"><div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
  <div><H k="Visite a loja" t="Perequê, Ilhabela."/>
    <ul className="mt-10 divide-y divide-ink/10 text-lg font-light">
      <li className="flex gap-4 py-5"><MapPin className="mt-1 shrink-0" size={20}/><span>{SITE.address}<br/><span className="text-sm text-ink/60">CEP {SITE.cep}</span></span></li>
      <li className="flex gap-4 py-5"><Clock className="mt-1 shrink-0" size={20}/><span>{SITE.hours}</span></li>
      <li className="flex gap-4 py-5"><Truck className="mt-1 shrink-0" size={20}/><span>Enviamos para todo o Brasil</span></li></ul></div>
  <iframe title="Mapa da loja Ciribaí" loading="lazy" className="h-[420px] w-full border-0" src={`https://www.google.com/maps?q=${encodeURIComponent("Rua José Dias Barbosa, 83, Perequê, Ilhabela, SP")}&output=embed`}/></div></section>

<section id="contato" className="bg-ink px-6 py-32 text-center text-sand"><Reveal>
  <p className="mb-4 text-[11px] uppercase tracking-[.35em] text-sand/60">Fale com a gente</p>
  <h2 className="mx-auto max-w-3xl font-serif text-5xl md:text-7xl">Seu próximo look está a uma mensagem de distância.</h2>
  <a href={wa()} target="_blank" rel="noopener" className="btn mt-10 bg-sand text-forest hover:bg-white"><MessageCircle size={16}/>Comprar pelo WhatsApp</a>
  <div className="mt-12 flex flex-col items-center gap-2 text-sm font-light text-sand/70">
    <span className="flex gap-2"><MapPin size={16}/>{SITE.address}</span><span className="flex gap-2"><Clock size={16}/>{SITE.hours}</span>
    <a className="flex gap-2 hover:text-white" href={SITE.instagram} target="_blank" rel="noopener"><Camera size={16}/>@ciribai</a></div></Reveal></section>

<footer className="bg-ink px-6 pb-10 text-center text-xs text-sand/40"><p className="font-serif text-2xl tracking-[.4em] text-sand/80">CIRIBAÍ</p><p className="mt-3">© {new Date().getFullYear()} Ciribaí · Moda feminina · Ilhabela/SP · #useciribai</p></footer>
<a href={wa()} target="_blank" rel="noopener" aria-label="WhatsApp" className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110"><MessageCircle/></a>
</main>}