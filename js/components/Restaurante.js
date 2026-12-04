DCLite.register('Restaurante', {
  helmet: `
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,600;0,800;0,900;1,600&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
body{margin:0}a{color:#F5C26B}a:hover{color:#FFD98F}
@keyframes bl-ember{0%,100%{opacity:.45;transform:scale(1)}50%{opacity:.85;transform:scale(1.08)}}
@keyframes bl-spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}
@keyframes bl-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes bl-rise{0%{opacity:0;transform:translateY(0) scale(.6)}30%{opacity:1}100%{opacity:0;transform:translateY(-160px) scale(1)}}
@keyframes bl-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.bl-ember{animation:bl-ember 4s ease-in-out infinite}
.bl-spin{animation:bl-spin 40s linear infinite}
.bl-float{animation:bl-float 4.5s ease-in-out infinite}
.bl-rise{animation:bl-rise 3.2s ease-out infinite}
.bl-in{animation:bl-in .4s ease-out both}
.bl-btn:hover{background:#F0683B}
.bl-dish{transition:transform .2s}.bl-dish:hover{transform:translateY(-4px)}
</style>
`,
  tpl: `
<div style="width: 100%; container-type: inline-size; font-family: Inter, sans-serif; color: #F7EDE2; background: #1C120C">
<div style="background: #0B1220; color: #FFFFFF; padding: 10px 5%; display: flex; flex-wrap: wrap; gap: 10px; justify-content: space-between; align-items: center; font-family: Inter, sans-serif; font-size: 13px">
<span style="display: inline-flex; gap: 8px; align-items: center"><span style="background: #FBBF24; color: #0B1220; font-weight: 700; padding: 3px 8px; border-radius: 6px; font-size: 11px">DEMONSTRAÇÃO</span>Site + painel administrativo · nada é enviado</span>
<span style="display: inline-flex; gap: 6px; background: #1E293B; padding: 4px; border-radius: 10px"><sc-for list="{{ modeBtns }}" as="m" hint-placeholder-count="2"><button type="button" onClick="{{ m.pick }}" style="{{ m.s }}">{{ m.t }}<sc-if value="{{ m.hasBadge }}" hint-placeholder-val="{{ false }}"><span style="background: #E2572B; color: #FFFFFF; border-radius: 999px; padding: 0 6px; font-size: 11px">{{ m.badge }}</span></sc-if></button></sc-for></span>
</div>
<sc-if value="{{ showAviso }}" hint-placeholder-val="{{ false }}"><div style="background: #E2572B; color: #FFFFFF; text-align: center; font-size: 14px; font-weight: 600; padding: 10px 5%">📣 {{ aviso }}</div></sc-if>
<sc-if value="{{ isSite }}" hint-placeholder-val="{{ true }}">
<div>

<header style="padding: 16px 5%; border-bottom: 1px solid #3A281C">
<div style="max-width: 1180px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 16px; justify-content: space-between; align-items: center">
<div style="display: flex; gap: 12px; align-items: center">
<svg width="54" height="54" viewBox="0 0 60 60" role="img" aria-label="Logo Brasa e Lenha"><circle cx="30" cy="30" r="28" fill="#2A1A12" stroke="#F5C26B" stroke-width="2"></circle><circle cx="30" cy="30" r="22" fill="none" stroke="#F5C26B" stroke-width="0.8" stroke-dasharray="2 3"></circle><path d="M30 44c6 0 10-4 10-9.5 0-5.5-4-8-5.5-12.5-1.4 2.8-3 4.2-5 4.2 1.5-4 2.8-7.5.5-11.2C24 18 20 24 20 34.5 20 40 24 44 30 44z" fill="#E2572B"></path><path d="M30 44c3 0 5-2 5-5 0-3-2-4.5-3-7-1 2-2 3-3.5 3-1.5 3-3.5 4-3.5 7s2 2 5 2z" fill="#F5C26B"></path><path d="M18 46h24" stroke="#F5C26B" stroke-width="2" stroke-linecap="round"></path></svg>
<div><div style="font-family: Fraunces, serif; font-weight: 900; font-size: 26px; line-height: 1; color: #F5C26B">Brasa &amp; Lenha</div><div style="font-size: 10.5px; letter-spacing: .22em; color: #C9A98C; margin-top: 5px; font-weight: 600">PARRILLA · DESDE [ANO]</div></div>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 20px; align-items: center; font-size: 15px">
<span style="{{ openStyle }}"><span style="{{ openDot }}"></span>{{ openTxt }}</span>
<a href="#cardapio" style="color: #E5D5C5; text-decoration: none">Cardápio</a>
<a href="#onde" style="color: #E5D5C5; text-decoration: none">Onde estamos</a>
<a href="#cardapio" style="display: inline-flex; gap: 8px; align-items: center; background: #E2572B; color: #FFFFFF; text-decoration: none; font-weight: 700; padding: 12px 18px; border-radius: 8px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.bag }}"></path></svg>Pedido · {{ count }}</a>
</div>
</div>
</header>

<section style="padding: 70px 5% 90px; background: #2A1A12; overflow: hidden; position: relative">
<div class="bl-ember" style="position: absolute; left: 62%; top: 55%; width: 760px; height: 760px; margin-left: -380px; margin-top: -380px; border-radius: 50%; background: radial-gradient(circle, rgba(226,87,43,0.5), rgba(226,87,43,0) 60%)"></div>
<div style="max-width: 1180px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 48px; align-items: center; position: relative">
<div style="flex: 1 1 460px; min-width: 0">
<p style="margin: 0; display: inline-flex; gap: 8px; align-items: center; color: #F5C26B; letter-spacing: 0.18em; font-size: 13px; font-weight: 700"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.flame }}"></path></svg>COZINHA NA BRASA</p>
<h1 style="margin: 18px 0 0; font-family: Fraunces, serif; font-size: clamp(34px, 8cqw, 66px); line-height: 1; font-weight: 900">Fogo de chão,<br><span style="font-style: italic; font-weight: 600; color: #F5C26B">direto na sua mesa.</span></h1>
<p style="margin: 22px 0 0; font-size: 19px; line-height: 1.6; color: #E5D5C5; max-width: 500px">Monte seu pedido aqui, escolha o ponto da carne e envie pelo WhatsApp. Sem taxa de aplicativo.</p>
<div style="display: flex; flex-wrap: wrap; gap: 14px; margin-top: 30px">
<a href="#cardapio" style="background: #E2572B; color: #FFFFFF; text-decoration: none; font-weight: 700; font-size: 17px; padding: 16px 28px; border-radius: 8px">Montar meu pedido</a>
<a href="{{ waReserva }}" style="border: 1.5px solid #8A6A52; color: #F7EDE2; text-decoration: none; font-weight: 600; font-size: 17px; padding: 16px 28px; border-radius: 8px">Reservar mesa</a>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 26px; margin-top: 34px">
<sc-for list="{{ perks }}" as="p" hint-placeholder-count="3"><div style="display: flex; gap: 10px; align-items: center; color: #E5D5C5; font-size: 14px"><span style="color: #F5C26B"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ p.icon }}"></path></svg></span>{{ p.t }}</div></sc-for>
</div>
</div>
<div style="flex: 1 1 400px; min-width: 0; height: 460px; perspective: 900px; display: flex; align-items: center; justify-content: center" onMouseMove="{{ heroMove }}" onMouseLeave="{{ heroLeave }}">
<div style="position: relative; width: 360px; height: 360px; transform-style: preserve-3d; transition: transform .15s ease-out; transform: {{ heroT }}">
<div class="bl-spin" style="position: absolute; inset: -10px; border-radius: 50%; border: 2px dashed rgba(245,194,107,0.4)"></div>
<div style="position: absolute; inset: 24px; border-radius: 50%; background: #F3E7D8; box-shadow: 0 40px 70px rgba(0,0,0,0.6); display: flex; align-items: center; justify-content: center; transform: translateZ(30px)"><img src="img/hero_plate.svg" alt="Ilustração de prato de picanha" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover"></div>
<div class="bl-rise" style="position: absolute; left: 45%; bottom: 40%; width: 8px; height: 8px; border-radius: 50%; background: #FFB066; transform: translateZ(50px)"></div>
<div class="bl-rise" style="position: absolute; left: 58%; bottom: 45%; width: 6px; height: 6px; border-radius: 50%; background: #F5C26B; animation-delay: 1.1s"></div>
<div class="bl-rise" style="position: absolute; left: 38%; bottom: 50%; width: 5px; height: 5px; border-radius: 50%; background: #E2572B; animation-delay: 2s"></div>
<div style="position: absolute; right: -40px; top: 10px; transform: translateZ(90px)"><div class="bl-float" style="background: #F5C26B; color: #1C120C; padding: 12px 18px; border-radius: 12px; box-shadow: 0 16px 30px rgba(0,0,0,0.4)"><div style="font-size: 11px; font-weight: 700; letter-spacing: .1em">MAIS PEDIDO</div><div style="font-family: Fraunces, serif; font-weight: 800; font-size: 18px">Picanha na brasa</div></div></div>
<div style="position: absolute; left: -40px; bottom: 30px; transform: translateZ(110px)"><div class="bl-float" style="background: #FFFFFF; color: #1C120C; font-weight: 700; padding: 12px 16px; border-radius: 12px; box-shadow: 0 16px 30px rgba(0,0,0,0.4); animation-delay: 1.2s; display: flex; gap: 8px; align-items: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E2572B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.bike }}"></path></svg>Entrega em ~40 min</div></div>
</div>
</div>
</div>
</section>

<section style="padding: 0 5%; margin-top: -30px; position: relative">
<div style="max-width: 1180px; margin: 0 auto; background: #F5C26B; color: #1C120C; border-radius: 18px; padding: 22px 28px; display: flex; flex-wrap: wrap; gap: 18px; align-items: center; justify-content: space-between; box-shadow: 0 20px 40px rgba(0,0,0,.35)">
<div style="display: flex; gap: 16px; align-items: center"><span style="width: 52px; height: 52px; border-radius: 50%; background: #1C120C; color: #F5C26B; display: flex; align-items: center; justify-content: center"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.users }}"></path></svg></span><div><div style="font-family: Fraunces, serif; font-weight: 900; font-size: 24px">Combo Família · serve 4</div><div style="font-size: 15px">Picanha + costela + 2 acompanhamentos + refri 2L · R$ 189,90</div></div></div>
<button type="button" class="bl-btn" onClick="{{ addCombo }}" style="background: #1C120C; color: #F5C26B; border: 0; font: 700 16px Inter, sans-serif; padding: 15px 24px; border-radius: 10px; cursor: pointer">{{ comboTxt }}</button>
</div>
</section>

<section id="cardapio" style="padding: 80px 5%">
<div style="max-width: 1180px; margin: 0 auto">
<div style="display: flex; flex-wrap: wrap; gap: 16px; justify-content: space-between; align-items: flex-end">
<h2 style="margin: 0; font-family: Fraunces, serif; font-size: clamp(28px, 7cqw, 46px); font-weight: 900">Cardápio</h2>
<p style="margin: 0; color: #C9A98C; font-size: 14px">Clique no prato para ver os detalhes · preços de exemplo</p>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 24px">
<sc-for list="{{ cats }}" as="c" hint-placeholder-count="4"><button type="button" onClick="{{ c.pick }}" style="{{ c.style }}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ c.icon }}"></path></svg>{{ c.label }}<span style="opacity: .6; font-weight: 500">{{ c.n }}</span></button></sc-for>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 28px; margin-top: 28px; align-items: flex-start">
<div style="flex: 2 1 560px; min-width: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px">
<sc-for list="{{ items }}" as="it" hint-placeholder-count="4">
<div class="bl-dish bl-in" style="background: #2A1A12; border-radius: 18px; overflow: hidden; border: 1px solid #3A281C">
<button type="button" onClick="{{ it.toggle }}" style="display: block; width: 100%; padding: 0; border: 0; background: none; color: inherit; text-align: left; cursor: pointer; font-family: inherit">
<div style="height: 150px; background: {{ it.bg }}; position: relative; display: flex; align-items: center; justify-content: center; color: #C9A98C"><img src="{{ it.img }}" alt="{{ it.name }}" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover">
<div style="position: absolute; left: 12px; top: 12px; display: flex; gap: 6px; flex-wrap: wrap"><sc-for list="{{ it.tags }}" as="tg" hint-placeholder-count="1"><span style="{{ tg.s }}"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ tg.icon }}"></path></svg>{{ tg.t }}</span></sc-for></div>
</div>
<div style="padding: 16px 18px 0">
<div style="display: flex; justify-content: space-between; gap: 10px"><h3 style="margin: 0; font-family: Fraunces, serif; font-size: 20px; font-weight: 800">{{ it.name }}</h3><span style="color: #F5C26B; font-weight: 700; white-space: nowrap">{{ it.priceTxt }}</span></div>
<p style="margin: 6px 0 0; color: #C9A98C; font-size: 14px">{{ it.desc }} · <span style="color: #E5D5C5">{{ it.serve }}</span></p>
</div>
</button>
<div style="padding: 0 18px 18px">
<sc-if value="{{ it.open }}" hint-placeholder-val="{{ false }}"><div class="bl-in" style="margin-top: 12px; background: #1C120C; border-radius: 12px; padding: 12px 14px; font-size: 14px; line-height: 1.55; color: #E5D5C5"><strong style="color: #F5C26B">Acompanha:</strong> {{ it.more }}</div></sc-if>
<sc-if value="{{ it.hasPonto }}" hint-placeholder-val="{{ false }}"><div style="display: flex; gap: 6px; margin-top: 12px; flex-wrap: wrap"><sc-for list="{{ it.pontos }}" as="pt" hint-placeholder-count="3"><button type="button" onClick="{{ pt.pick }}" style="{{ pt.s }}">{{ pt.t }}</button></sc-for></div></sc-if>
<div style="display: flex; align-items: center; gap: 12px; margin-top: 14px">
<button type="button" aria-label="Remover um" onClick="{{ it.dec }}" style="width: 44px; height: 44px; border-radius: 10px; border: 1.5px solid #5A4030; background: transparent; color: #F7EDE2; font-size: 20px; cursor: pointer">−</button>
<span style="min-width: 20px; text-align: center; font-weight: 700">{{ it.qty }}</span>
<button type="button" class="bl-btn" onClick="{{ it.inc }}" disabled="{{ it.off }}" style="flex: 1; height: 44px; border-radius: 10px; border: 0; background: #E2572B; color: #FFFFFF; font-weight: 700; font-size: 15px; cursor: pointer; opacity: {{ it.addOp }}">{{ it.addTxt }}</button>
</div>
</div>
</div>
</sc-for>
</div>

<div style="flex: 1 1 320px; min-width: 0; background: #F7EDE2; color: #1C120C; border-radius: 20px; padding: 26px; position: sticky; top: 20px">
<div style="display: flex; gap: 10px; align-items: center"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E2572B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.bag }}"></path></svg><h3 style="margin: 0; font-family: Fraunces, serif; font-size: 26px; font-weight: 900">Seu pedido</h3></div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 16px; background: #EADBC8; padding: 5px; border-radius: 12px">
<sc-for list="{{ modes }}" as="m" hint-placeholder-count="2"><button type="button" onClick="{{ m.pick }}" style="{{ m.s }}"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ m.icon }}"></path></svg>{{ m.t }}</button></sc-for>
</div>
<sc-if value="{{ empty }}" hint-placeholder-val="{{ true }}"><p style="margin: 18px 0 0; color: #6B5A4E">Seu pedido está vazio. Adicione pratos ao lado.</p></sc-if>
<div style="display: flex; flex-direction: column; gap: 10px; margin-top: 16px">
<sc-for list="{{ cart }}" as="ci" hint-placeholder-count="0"><div class="bl-in" style="display: flex; justify-content: space-between; gap: 10px; font-size: 15px"><span><strong>{{ ci.qty }}×</strong> {{ ci.name }}<span style="display: block; font-size: 12px; color: #8A6A52">{{ ci.note }}</span></span><span style="font-weight: 600; white-space: nowrap">{{ ci.sub }}</span></div></sc-for>
</div>
<label style="display: block; margin-top: 16px; font-size: 13px; font-weight: 600; color: #6B5A4E">Observações<textarea rows="2" placeholder="Ex.: sem cebola, troco para R$ 100" style="display: block; width: 100%; box-sizing: border-box; margin-top: 6px; border: 1px solid #D9C8B6; border-radius: 10px; padding: 10px; font: 14px Inter, sans-serif; background: #FFFFFF; resize: vertical" onInput="{{ setObs }}"></textarea></label>
<div style="font-size: 13px; font-weight: 600; color: #6B5A4E; margin-top: 14px">Pagamento na entrega</div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; margin-top: 6px"><sc-for list="{{ rpays }}" as="y" hint-placeholder-count="4"><button type="button" onClick="{{ y.pick }}" style="{{ y.s }}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ y.icon }}"></path></svg>{{ y.t }}</button></sc-for></div>
<div style="border-top: 1px solid #D9C8B6; margin-top: 16px; padding-top: 12px; display: flex; flex-direction: column; gap: 6px; font-size: 15px">
<div style="display: flex; justify-content: space-between"><span>Subtotal</span><span>{{ subtotal }}</span></div>
<div style="display: flex; justify-content: space-between"><span>{{ feeLabel }}</span><span>{{ fee }}</span></div>
<div style="display: flex; justify-content: space-between; font-weight: 900; font-size: 20px; font-family: Fraunces, serif; margin-top: 4px"><span>Total</span><span>{{ total }}</span></div>
</div>
<a href="{{ waLink }}" onClick="{{ sendOrder }}" style="display: flex; gap: 8px; justify-content: center; align-items: center; margin-top: 18px; background: #1C120C; color: #F5C26B; text-decoration: none; font-weight: 700; padding: 15px; border-radius: 10px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.wa }}"></path></svg>Enviar pedido pelo WhatsApp</a>
<sc-if value="{{ sent }}" hint-placeholder-val="{{ false }}"><p class="bl-in" style="margin: 10px 0 0; font-size: 13px; font-weight: 700; color: #2F7A4E; text-align: center">✓ Pedido #{{ sentId }} registrado no painel do restaurante</p></sc-if>
</div>
</div>
</div>
</section>

<section style="padding: 80px 5%; background: #2A1A12">
<div style="max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 22px">
<sc-for list="{{ feats }}" as="f" hint-placeholder-count="3"><div style="border: 1px solid #4A3426; border-radius: 18px; padding: 26px"><span style="width: 52px; height: 52px; border-radius: 14px; background: #3A2418; color: #F5C26B; display: flex; align-items: center; justify-content: center"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ f.icon }}"></path></svg></span><h3 style="margin: 16px 0 0; font-family: Fraunces, serif; font-size: 24px; font-weight: 800">{{ f.t }}</h3><p style="margin: 8px 0 0; color: #C9A98C; line-height: 1.6">{{ f.d }}</p></div></sc-for>
</div>
</section>

<section id="onde" style="padding: 80px 5%">
<div style="max-width: 1180px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 40px; align-items: center">
<div style="flex: 1 1 400px; min-width: 0">
<h2 style="margin: 0; font-family: Fraunces, serif; font-size: clamp(28px, 7cqw, 42px); font-weight: 900">Onde estamos</h2>
<div style="display: flex; flex-direction: column; gap: 12px; margin-top: 20px; color: #E5D5C5; font-size: 17px">
<span style="display: flex; gap: 12px; align-items: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F5C26B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.pin }}"></path></svg>[Rua, número — Bairro, Cidade]</span>
<span style="display: flex; gap: 12px; align-items: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F5C26B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.clock }}"></path></svg>Ter a dom, 11h às 23h · Segunda fechado</span>
</div>
<a href="{{ waReserva }}" style="display: inline-block; margin-top: 26px; background: #E2572B; color: #FFFFFF; text-decoration: none; font-weight: 700; font-size: 17px; padding: 16px 26px; border-radius: 8px">Reservar pelo WhatsApp</a>
</div>
<div style="flex: 1 1 380px; min-width: 0; height: 280px; border-radius: 18px; background: #2A1A12; position: relative; overflow: hidden"><img src="img/map_rest.svg" alt="Mapa ilustrativo" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover"></div>
</div>
</section>
<section style="padding: 64px 5%; background: #1C120C; color: #F7EDE2">
<div style="max-width: 1180px; margin: 0 auto">
<div style="display: flex; flex-wrap: wrap; gap: 14px; justify-content: space-between; align-items: flex-end">
<div><p style="margin: 0; color: #E2572B; font-weight: 700; letter-spacing: .14em; font-size: 12px">FORMAS DE PAGAMENTO</p><h2 style="margin: 8px 0 0; font-family: Fraunces, serif; font-size: clamp(26px, 6.5cqw, 34px); font-weight: 800; line-height: 1.1">Pague do jeito que preferir</h2></div>
<div style="display: inline-flex; gap: 8px; align-items: center; font-size: 13px; font-weight: 700; color: #E2572B"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4"></path></svg>Pagamento seguro</div>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 12px; margin-top: 22px"><div style="display: flex; gap: 12px; align-items: center; background: #2A1A12; border: 1px solid #4A3426; border-radius: 14px; padding: 14px 16px"><span style="width: 42px; height: 42px; border-radius: 12px; background: #3A2418; color: #E2572B; display: flex; align-items: center; justify-content: center; flex: 0 0 auto"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l10 10-10 10L2 12z"></path></svg></span><div><div style="font-weight: 700">Pix</div><div style="font-size: 13px; opacity: .7">na hora do pedido</div></div></div><div style="display: flex; gap: 12px; align-items: center; background: #2A1A12; border: 1px solid #4A3426; border-radius: 14px; padding: 14px 16px"><span style="width: 42px; height: 42px; border-radius: 12px; background: #3A2418; color: #E2572B; display: flex; align-items: center; justify-content: center; flex: 0 0 auto"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18v12H3zM3 10h18M7 15h4"></path></svg></span><div><div style="font-weight: 700">Crédito e débito</div><div style="font-size: 13px; opacity: .7">maquininha na entrega</div></div></div><div style="display: flex; gap: 12px; align-items: center; background: #2A1A12; border: 1px solid #4A3426; border-radius: 14px; padding: 14px 16px"><span style="width: 42px; height: 42px; border-radius: 12px; background: #3A2418; color: #E2572B; display: flex; align-items: center; justify-content: center; flex: 0 0 auto"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4z"></path></svg></span><div><div style="font-weight: 700">Vale-refeição</div><div style="font-size: 13px; opacity: .7">e vale-alimentação</div></div></div><div style="display: flex; gap: 12px; align-items: center; background: #2A1A12; border: 1px solid #4A3426; border-radius: 14px; padding: 14px 16px"><span style="width: 42px; height: 42px; border-radius: 12px; background: #3A2418; color: #E2572B; display: flex; align-items: center; justify-content: center; flex: 0 0 auto"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h18v10H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"></path></svg></span><div><div style="font-weight: 700">Dinheiro</div><div style="font-size: 13px; opacity: .7">informe o troco no pedido</div></div></div></div>
<div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-top: 16px; font-size: 13px"><span style="opacity: .7; margin-right: 4px">Bandeiras aceitas:</span><span style="border: 1px solid #4A3426; background: #2A1A12; border-radius: 6px; padding: 5px 10px; font-size: 12px; font-weight: 700">Visa</span><span style="border: 1px solid #4A3426; background: #2A1A12; border-radius: 6px; padding: 5px 10px; font-size: 12px; font-weight: 700">Mastercard</span><span style="border: 1px solid #4A3426; background: #2A1A12; border-radius: 6px; padding: 5px 10px; font-size: 12px; font-weight: 700">Elo</span><span style="border: 1px solid #4A3426; background: #2A1A12; border-radius: 6px; padding: 5px 10px; font-size: 12px; font-weight: 700">Amex</span><span style="border: 1px solid #4A3426; background: #2A1A12; border-radius: 6px; padding: 5px 10px; font-size: 12px; font-weight: 700">Hipercard</span><span style="border: 1px solid #4A3426; background: #2A1A12; border-radius: 6px; padding: 5px 10px; font-size: 12px; font-weight: 700">VR/VA</span></div>
<p style="margin: 12px 0 0; font-size: 13px; opacity: .65">Escolha a forma de pagamento no carrinho: ela já vai junto com o pedido no WhatsApp.</p>
</div>
</section>
<section style="padding: 80px 5%; background: #2A1A12; color: #F7EDE2">
<div style="max-width: 1180px; margin: 0 auto">
<p style="margin: 0; color: #F5C26B; font-weight: 700; letter-spacing: .14em; font-size: 12px">CONECTADO ÀS SUAS REDES</p>
<h2 style="margin: 10px 0 0; font-family: Fraunces, serif; font-size: clamp(28px, 7cqw, 40px); font-weight: 800; line-height: 1.1">Seu cardápio nas redes, sem taxa de aplicativo</h2>
<p style="margin: 12px 0 0; max-width: 720px; line-height: 1.6; opacity: .85">O cardápio fica ligado ao Instagram e ao Facebook, os pedidos chegam pelo WhatsApp Business e as avaliações do Google aparecem no site. Tudo cai no mesmo painel.</p>
<div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 24px"><a href="#" style="display: inline-flex; gap: 8px; align-items: center; background: #3A2418; color: #F7EDE2; text-decoration: none; border-radius: 999px; padding: 11px 16px; font-weight: 600; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01"></path></svg>@brasaelenha</a><a href="#" style="display: inline-flex; gap: 8px; align-items: center; background: #3A2418; color: #F7EDE2; text-decoration: none; border-radius: 999px; padding: 11px 16px; font-weight: 600; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>Facebook</a><a href="#" style="display: inline-flex; gap: 8px; align-items: center; background: #3A2418; color: #F7EDE2; text-decoration: none; border-radius: 999px; padding: 11px 16px; font-weight: 600; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3v11a4 4 0 1 1-4-4M14 3c0 3 2 5 5 5"></path></svg>TikTok</a><a href="#" style="display: inline-flex; gap: 8px; align-items: center; background: #3A2418; color: #F7EDE2; text-decoration: none; border-radius: 999px; padding: 11px 16px; font-weight: 600; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM10 9l5 3-5 3z"></path></svg>YouTube</a><a href="#" style="display: inline-flex; gap: 8px; align-items: center; background: #3A2418; color: #F7EDE2; text-decoration: none; border-radius: 999px; padding: 11px 16px; font-weight: 600; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"></path></svg>Google Meu Negócio</a><a href="{{ waGeneric }}" style="display: inline-flex; gap: 8px; align-items: center; background: #22C55E; color: #FFFFFF; text-decoration: none; border-radius: 999px; padding: 11px 16px; font-weight: 600; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"></path></svg>WhatsApp</a></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; margin-top: 28px"><div style="border-radius: 16px; background: #1C120C; border: 1px solid #3A281C; padding: 16px; display: flex; flex-direction: column; gap: 10px"><div style="display: flex; gap: 8px; align-items: center; font-size: 13px; font-weight: 700"><span style="color: #E2572B"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01"></path></svg></span>@brasaelenha</div><div style="aspect-ratio: 16 / 10; border-radius: 10px; background: #FCE9DF; display: flex; align-items: center; justify-content: center; color: #E2572B"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01"></path></svg></div><div style="font-size: 13px; line-height: 1.45; opacity: .85">Sexta é dia de costela no bafo 🔥 Peça pelo link da bio.</div></div><div style="border-radius: 16px; background: #1C120C; border: 1px solid #3A281C; padding: 16px; display: flex; flex-direction: column; gap: 10px"><div style="display: flex; gap: 8px; align-items: center; font-size: 13px; font-weight: 700"><span style="color: #E2572B"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"></path></svg></span>Pedido pelo WhatsApp</div><div style="aspect-ratio: 16 / 10; border-radius: 10px; background: #FCE9DF; display: flex; align-items: center; justify-content: center; color: #E2572B"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"></path></svg></div><div style="font-size: 13px; line-height: 1.45; opacity: .85">2x Picanha (ao ponto) + Pão de alho · Entrega · R$ 197,80</div></div><div style="border-radius: 16px; background: #1C120C; border: 1px solid #3A281C; padding: 16px; display: flex; flex-direction: column; gap: 10px"><div style="display: flex; gap: 8px; align-items: center; font-size: 13px; font-weight: 700"><span style="color: #E2572B"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"></path></svg></span>Google · 4,8 ★</div><div style="aspect-ratio: 16 / 10; border-radius: 10px; background: #FCE9DF; display: flex; align-items: center; justify-content: center; color: #E2572B"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"></path></svg></div><div style="font-size: 13px; line-height: 1.45; opacity: .85">“Melhor picanha da região e entrega rápida.”</div></div></div>
</div>
</section>
<a href="{{ waGeneric }}" aria-label="Falar no WhatsApp" style="position: fixed; right: 22px; bottom: 22px; width: 62px; height: 62px; border-radius: 50%; background: #22C55E; color: #FFFFFF; z-index: 30; box-shadow: 0 14px 30px rgba(34,197,94,.45); display: flex; align-items: center; justify-content: center"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"></path></svg></a>
<footer style="padding: 24px 5%; text-align: center; color: #A48A74; font-size: 14px; border-top: 1px solid #3A281C">© Brasa &amp; Lenha · @[instagram] · Site feito por Fagulha</footer>
</div>
</sc-if>
<sc-if value="{{ isAdmLogin }}" hint-placeholder-val="{{ false }}">
<div style="min-height: 820px; display: flex; align-items: center; justify-content: center; padding: 40px 5%; background: #1C120C; font-family: Inter, sans-serif">
<div style="width: 100%; max-width: 420px; background: #FFFFFF; color: #0B1220; border-radius: 22px; padding: 34px; box-sizing: border-box">
<div style="font-weight: 800; font-size: 22px; color: #E2572B">Brasa &amp; Lenha</div><div style="font-size: 13px; color: #64748B">Painel administrativo</div>
<h2 style="margin: 24px 0 0; font-size: 24px">Entrar no painel</h2>
<p style="margin: 6px 0 0; color: #64748B; font-size: 14px">Acesso de demonstração já preenchido.</p>
<label style="display: block; margin-top: 18px; font-size: 13px; font-weight: 700">E-mail<input type="email" value="{{ aEmail }}" onInput="{{ setAEmail }}" style="display: block; width: 100%; box-sizing: border-box; margin-top: 6px; border: 1.5px solid #E2E8F0; border-radius: 10px; padding: 12px 14px; font: 500 15px Inter, sans-serif"></label>
<label style="display: block; margin-top: 12px; font-size: 13px; font-weight: 700">Senha<input type="password" value="{{ aPass }}" onInput="{{ setAPass }}" onKeyDown="{{ aKey }}" style="display: block; width: 100%; box-sizing: border-box; margin-top: 6px; border: 1.5px solid #E2E8F0; border-radius: 10px; padding: 12px 14px; font: 500 15px Inter, sans-serif"></label>
<sc-if value="{{ aErr }}" hint-placeholder-val="{{ false }}"><p style="margin: 10px 0 0; color: #DC2626; font-size: 13px">E-mail ou senha incorretos. Use admin@brasa.demo e demo123.</p></sc-if>
<button type="button" onClick="{{ aLogin }}" style="margin-top: 20px; width: 100%; border: 0; border-radius: 12px; background: #E2572B; color: #FFFFFF; padding: 15px; font: 700 16px Inter, sans-serif; cursor: pointer">Entrar</button>
<button type="button" onClick="{{ goSite }}" style="margin-top: 8px; width: 100%; border: 0; background: none; color: #64748B; padding: 8px; font: 600 14px Inter, sans-serif; cursor: pointer">← Voltar para o site</button>
</div>
</div>
</sc-if>
<sc-if value="{{ isAdm }}" hint-placeholder-val="{{ false }}">
<div style="display: flex; flex-wrap: wrap; min-height: 900px; background: #F1F5F9; font-family: Inter, sans-serif; color: #0B1220">
<aside style="flex: 1 1 220px; max-width: 260px; background: #1C120C; color: #FFFFFF; padding: 22px 14px; box-sizing: border-box; display: flex; flex-direction: column; gap: 6px">
<div style="padding: 0 8px 18px"><div style="font-weight: 800; font-size: 20px; color: #F5C26B">Brasa &amp; Lenha</div><div style="font-size: 12px; opacity: .7">Painel administrativo</div></div>
<sc-for list="{{ admNav }}" as="n" hint-placeholder-count="3"><button type="button" onClick="{{ n.pick }}" style="{{ n.s }}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ n.icon }}"></path></svg><span style="flex: 1; text-align: left">{{ n.t }}</span><sc-if value="{{ n.hasBadge }}" hint-placeholder-val="{{ false }}"><span style="background: #E2572B; border-radius: 999px; padding: 1px 7px; font-size: 11px; font-weight: 700">{{ n.badge }}</span></sc-if></button></sc-for>
<div style="flex: 1"></div>
<button type="button" onClick="{{ goSite }}" style="background: rgba(255,255,255,.1); border: 0; color: #FFFFFF; border-radius: 10px; padding: 12px; font: 600 14px Inter, sans-serif; cursor: pointer; text-align: left">↗ Ver site</button>
<button type="button" onClick="{{ aLogout }}" style="background: none; border: 0; color: rgba(255,255,255,.65); padding: 10px; font: 600 14px Inter, sans-serif; cursor: pointer; text-align: left">Sair</button>
</aside>
<main style="flex: 999 1 560px; min-width: 0; padding: 28px 3%; box-sizing: border-box">
<p style="margin: 0; color: #64748B; font-size: 14px">Olá, equipe Brasa &amp; Lenha 👋</p>
<h1 style="margin: 4px 0 0; font-size: clamp(24px, 6cqw, 30px)">{{ admTitle }}</h1>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; margin-top: 20px">
<sc-for list="{{ admKpis }}" as="k" hint-placeholder-count="4"><div style="background: #FFFFFF; border-radius: 14px; padding: 16px"><div style="font-size: 13px; color: #64748B">{{ k.l }}</div><div style="font-size: 26px; font-weight: 800; margin-top: 4px">{{ k.v }}</div><div style="font-size: 12px; color: #E2572B; margin-top: 2px">{{ k.d }}</div></div></sc-for>
</div>
<sc-if value="{{ tOps }}" hint-placeholder-val="{{ true }}"><div style="margin-top: 18px">
<div style="display: flex; gap: 8px; flex-wrap: wrap"><sc-for list="{{ opsFilters }}" as="f" hint-placeholder-count="4"><button type="button" onClick="{{ f.pick }}" style="{{ f.s }}">{{ f.t }}</button></sc-for></div>
<div style="background: #FFFFFF; border-radius: 14px; margin-top: 12px; overflow: hidden">
<sc-for list="{{ opsRows }}" as="r" hint-placeholder-count="4"><div style="{{ r.rowS }}">
<div style="min-width: 70px; font-weight: 700">{{ r.a }}</div>
<div style="flex: 1; min-width: 180px"><div style="font-weight: 600">{{ r.b }}</div><div style="font-size: 13px; color: #64748B">{{ r.c }}</div></div>
<span style="{{ r.pill }}">{{ r.st }}</span>
<a href="{{ r.wa }}" aria-label="WhatsApp do cliente" style="width: 36px; height: 36px; border-radius: 50%; background: #DCFCE7; color: #16A34A; display: flex; align-items: center; justify-content: center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"></path></svg></a>
<sc-if value="{{ r.hasAct }}" hint-placeholder-val="{{ true }}"><button type="button" onClick="{{ r.act }}" style="border: 0; border-radius: 999px; background: #0B1220; color: #FFFFFF; padding: 9px 14px; font: 700 13px Inter, sans-serif; cursor: pointer">{{ r.actTxt }}</button></sc-if>
</div></sc-for>
<sc-if value="{{ noOps }}" hint-placeholder-val="{{ false }}"><p style="margin: 0; padding: 28px; text-align: center; color: #64748B">Nada por aqui neste filtro.</p></sc-if>
</div>
<p style="margin: 10px 0 0; font-size: 13px; color: #64748B">Monte um pedido no cardápio e clique em “Enviar pedido pelo WhatsApp”: ele aparece aqui como “Novo”.</p>
</div></sc-if>
<sc-if value="{{ tList }}" hint-placeholder-val="{{ false }}"><div style="margin-top: 18px; background: #FFFFFF; border-radius: 14px; overflow: hidden">
<sc-for list="{{ listRows }}" as="r" hint-placeholder-count="5"><div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center; padding: 14px 18px; border-bottom: 1px solid #F1F5F9; opacity: {{ r.op }}">
<span style="width: 40px; height: 40px; border-radius: 12px; background: #FCE9DF; color: #E2572B; display: flex; align-items: center; justify-content: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ r.icon }}"></path></svg></span>
<div style="flex: 1; min-width: 160px"><div style="font-weight: 700">{{ r.a }}</div><div style="font-size: 13px; color: #64748B">{{ r.b }}</div></div>
<span style="font-size: 13px; color: #475569">{{ r.c }}</span>
<sc-if value="{{ r.hasTg }}" hint-placeholder-val="{{ false }}"><span style="font-size: 12px; color: #64748B">{{ r.tgLabel }}</span><button type="button" onClick="{{ r.flip }}" aria-label="{{ r.tgLabel }}" style="{{ r.tg }}"><span style="{{ r.knob }}"></span></button></sc-if>
</div></sc-for>
</div></sc-if>
<sc-if value="{{ tSite }}" hint-placeholder-val="{{ false }}"><div style="margin-top: 18px; display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start">
<div style="flex: 1 1 360px; min-width: 0; background: #FFFFFF; border-radius: 14px; padding: 20px; display: flex; flex-direction: column; gap: 14px">
<div style="font-weight: 800; font-size: 17px">Editar o site</div>
<label style="font-size: 13px; font-weight: 700">Aviso no topo do site<input type="text" value="{{ aviso }}" onInput="{{ setAviso }}" style="display: block; width: 100%; box-sizing: border-box; margin-top: 6px; border: 1.5px solid #E2E8F0; border-radius: 10px; padding: 12px 14px; font: 500 15px Inter, sans-serif"></label>
<sc-for list="{{ siteToggles }}" as="t" hint-placeholder-count="3"><div style="display: flex; gap: 12px; align-items: center; justify-content: space-between; border-top: 1px solid #F1F5F9; padding-top: 12px"><div><div style="font-weight: 700; font-size: 15px">{{ t.t }}</div><div style="font-size: 13px; color: #64748B">{{ t.d }}</div></div><button type="button" onClick="{{ t.flip }}" aria-label="{{ t.t }}" style="{{ t.tg }}"><span style="{{ t.knob }}"></span></button></div></sc-for>
<button type="button" onClick="{{ goSite }}" style="border: 0; border-radius: 10px; background: #E2572B; color: #FFFFFF; padding: 13px; font: 700 15px Inter, sans-serif; cursor: pointer">Ver alterações no site →</button>
</div>
<div style="flex: 1 1 260px; min-width: 0; background: #FFFFFF; border-radius: 14px; padding: 20px">
<div style="font-weight: 800; font-size: 17px">Redes conectadas</div>
<div style="display: flex; flex-direction: column; gap: 10px; margin-top: 14px">
<sc-for list="{{ nets }}" as="n" hint-placeholder-count="5"><div style="display: flex; gap: 10px; align-items: center"><span style="width: 34px; height: 34px; border-radius: 10px; background: #FCE9DF; color: #E2572B; display: flex; align-items: center; justify-content: center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ n.icon }}"></path></svg></span><span style="flex: 1; font-weight: 600">{{ n.t }}</span><span style="font-size: 12px; font-weight: 700; color: #16A34A">● Conectado</span></div></sc-for>
</div>
</div>
</div></sc-if>
</main>
</div>
</sc-if>
</div>
`,
  cls: class extends DCLogic {
  constructor(p) { super(p); this.state = { rpay: 0, aview: 'site', aOk: false, aErr: false, aEmail: 'admin@brasa.demo', aPass: 'demo123', atab: 'ops', aviso: 'Hoje tem costela no bafo! Peça até as 21h.', avisoOn: false, opsF: -1, rOrders: [{ id: 201, cliente: 'Bia L.', itens: '1x Picanha na brasa (ao ponto), 1x Suco natural', total: 108.9, modo: 'Entrega', hora: '12:05', st: 3 }, { id: 202, cliente: 'Leo M.', itens: '1x Combo Família', total: 189.9, modo: 'Retirada', hora: '12:40', st: 2 }, { id: 203, cliente: 'Duda P.', itens: '2x Frango caipira, 1x Pudim', total: 105.8, modo: 'Entrega', hora: '13:10', st: 1 }], esg: { lin: true }, sent: 0, forceOpen: false, closeNow: false, cat: 0, q: {}, ponto: {}, open: '', mode: 0, obs: '' }; }
  renderVals() {
    const s = this.state;
    const brl = (n) => 'R$ ' + n.toFixed(2).replace('.', ',');
    const ic = {
      flame: 'M12 22c4 0 7-2.8 7-7 0-4-3-6-4-9-1 2-2 3-3.5 3C11 6 12 4 11 2 7 5 5 9 5 15c0 4.2 3 7 7 7z',
      grill: 'M4 10h16M6 10a6 6 0 0 0 12 0M8 16l-2 5M16 16l2 5M9 6c0-1 1-1.5 1-3M14 6c0-1 1-1.5 1-3',
      bowl: 'M3 11h18a9 9 0 0 1-18 0zM8 7c0-2 1-3 2-4M14 7c0-2 1-3 2-4',
      cake: 'M4 21h16M5 21v-7h14v7M5 14c2 1.5 4 1.5 7 0s5-1.5 7 0M12 10V7',
      glass: 'M7 3h10l-1 9a4 4 0 0 1-8 0zM12 16v5M8 21h8',
      leaf: 'M5 19C5 11 11 5 20 5c0 9-6 15-14 15M5 19l7-7',
      star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
      users: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c.5-3.5 3-5 6-5s5.5 1.5 6 5M15 15c3 0 5.5 1.5 6 5',
      bike: 'M5 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM5 15h5l3-6h3l3 6M13 9l-2-3H8',
      bag: 'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2',
      pin: 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
      clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
      wa: 'M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z',
      party: 'M4 20l4-12 8 8zM13 4v2M18 6l-1.5 1.5M20 11h-2M15 9l2-2',
      sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5'
    };
    const TAG = { top: { t: 'Mais pedido', icon: ic.star, s: '#F5C26B', c: '#1C120C' }, hot: { t: 'Picante', icon: ic.flame, s: '#E2572B', c: '#FFFFFF' }, veg: { t: 'Vegetariano', icon: ic.leaf, s: '#4D7C3A', c: '#FFFFFF' }, new: { t: 'Novo', icon: ic.star, s: '#F7EDE2', c: '#1C120C' } };
    const menu = [
      { label: 'Na brasa', icon: ic.grill, items: [
        { id: 'pic', name: 'Picanha na brasa', desc: '400 g', serve: 'serve 2', price: 89.9, tags: ['top'], ponto: true, more: 'arroz, farofa da casa, vinagrete e mandioca cozida.', bg: '#5A2E1A' },
        { id: 'cos', name: 'Costela no bafo', desc: '12 horas no fogo', serve: 'serve 2', price: 79.9, tags: ['top'], more: 'mandioca na manteiga, arroz e salada da casa.', bg: '#4E2A18' },
        { id: 'fra', name: 'Frango caipira', desc: 'Sobrecoxa na brasa', serve: 'serve 1', price: 44.9, tags: [], more: 'polenta frita, couve refogada e arroz.', bg: '#5C3A1E' },
        { id: 'lin', name: 'Linguiça apimentada', desc: 'Artesanal', serve: 'serve 2', price: 39.9, tags: ['hot', 'new'], more: 'pão de alho e vinagrete.', bg: '#5A261A' } ] },
      { label: 'Porções', icon: ic.bowl, items: [
        { id: 'man', name: 'Mandioca frita', desc: 'Crocante por fora', serve: 'serve 2', price: 24, tags: ['veg'], more: 'maionese verde da casa.', bg: '#5C4422' },
        { id: 'car', name: 'Arroz carreteiro', desc: 'Com carne seca', serve: 'serve 2', price: 32, tags: [], more: 'cheiro-verde e farofa.', bg: '#4E3A1E' },
        { id: 'pao', name: 'Pão de alho', desc: '6 unidades', serve: 'serve 3', price: 18, tags: ['veg', 'top'], more: 'feito na brasa, com queijo.', bg: '#5A4420' },
        { id: 'leg', name: 'Legumes na brasa', desc: 'Abobrinha, pimentão, cebola', serve: 'serve 2', price: 26, tags: ['veg'], more: 'azeite de ervas.', bg: '#3E4A22' } ] },
      { label: 'Sobremesas', icon: ic.cake, items: [
        { id: 'pud', name: 'Pudim de leite', desc: 'Receita da família', serve: 'individual', price: 16, tags: ['top'], more: 'calda de caramelo.', bg: '#6B4A22' },
        { id: 'aba', name: 'Abacaxi na brasa', desc: 'Com canela', serve: 'individual', price: 18, tags: ['new'], more: 'sorvete de creme.', bg: '#6B5A1E' },
        { id: 'pet', name: 'Petit gâteau', desc: 'Chocolate meio amargo', serve: 'individual', price: 24, tags: [], more: 'sorvete de baunilha.', bg: '#3E2418' } ] },
      { label: 'Bebidas', icon: ic.glass, items: [
        { id: 'suc', name: 'Suco natural', desc: '500 ml', serve: 'laranja, limão ou maracujá', price: 12, tags: [], more: 'feito na hora.', bg: '#6B4A1A' },
        { id: 'ref', name: 'Refrigerante', desc: 'Lata 350 ml', serve: 'vários sabores', price: 7, tags: [], more: 'gelado.', bg: '#4A2A22' },
        { id: 'r2l', name: 'Refrigerante 2 L', desc: 'Para a mesa', serve: 'serve 4', price: 16, tags: [], more: 'gelado.', bg: '#4A2A22' },
        { id: 'agu', name: 'Água com gás', desc: '500 ml', serve: 'individual', price: 6, tags: [], more: 'gelada.', bg: '#2E3A3E' } ] }
    ];
    const all = [].concat.apply([], menu.map((m) => m.items)).concat([{ id: 'combo', name: 'Combo Família', price: 189.9 }]);
    const setQ = (id, d) => { const q = Object.assign({}, this.state.q); q[id] = Math.max(0, (q[id] || 0) + d); this.setState({ q: q }); };
    const PONTOS = ['Mal passada', 'Ao ponto', 'Bem passada'];
    const cats = menu.map((m, i) => ({ label: m.label, icon: m.icon, n: String(m.items.length), pick: () => this.setState({ cat: i, open: '' }),
      style: 'display: inline-flex; gap: 8px; align-items: center; font: 600 15px Inter, sans-serif; padding: 12px 18px; border-radius: 999px; cursor: pointer; border: 1.5px solid ' + (i === s.cat ? '#F5C26B; background: #F5C26B; color: #1C120C' : '#5A4030; background: transparent; color: #F7EDE2') }));
    const IMGS = {'pic': 'img/pic.svg', 'cos': 'img/cos.svg', 'fra': 'img/fra.svg', 'lin': 'img/lin.svg', 'man': 'img/man.svg', 'car': 'img/car.svg', 'pao': 'img/pao.svg', 'leg': 'img/leg.svg', 'pud': 'img/pud.svg', 'aba': 'img/aba.svg', 'pet': 'img/pet.svg', 'suc': 'img/suc.svg', 'ref': 'img/ref.svg', 'r2l': 'img/r2l.svg', 'agu': 'img/agu.svg'};
    const items = menu[s.cat].items.map((it) => Object.assign({}, it, {
      img: IMGS[it.id],
      priceTxt: brl(it.price), qty: s.q[it.id] || 0, off: !!s.esg[it.id], addTxt: s.esg[it.id] ? 'Esgotado' : 'Adicionar', addOp: s.esg[it.id] ? '.45' : '1', inc: () => { if (!this.state.esg[it.id]) setQ(it.id, 1); }, dec: () => setQ(it.id, -1),
      open: s.open === it.id, toggle: () => this.setState({ open: s.open === it.id ? '' : it.id }),
      tags: it.tags.map((k) => ({ t: TAG[k].t, icon: TAG[k].icon, s: 'display: inline-flex; gap: 4px; align-items: center; font-size: 11px; font-weight: 700; padding: 4px 8px; border-radius: 999px; background: ' + TAG[k].s + '; color: ' + TAG[k].c })),
      hasPonto: !!it.ponto,
      pontos: PONTOS.map((t, i) => ({ t: t, pick: () => { const p = Object.assign({}, this.state.ponto); p[it.id] = i; this.setState({ ponto: p }); },
        s: 'font: 600 12px Inter, sans-serif; padding: 8px 10px; border-radius: 999px; cursor: pointer; border: 1px solid ' + (((s.ponto[it.id] != null ? s.ponto[it.id] : 1) === i) ? '#F5C26B; background: #F5C26B; color: #1C120C' : '#5A4030; background: transparent; color: #E5D5C5') }))
    }));
    const cart = all.filter((it) => s.q[it.id] > 0).map((it) => ({ name: it.name, qty: s.q[it.id], sub: brl(it.price * s.q[it.id]), note: it.ponto ? PONTOS[s.ponto[it.id] != null ? s.ponto[it.id] : 1] : '' }));
    const sub = all.reduce((t, it) => t + it.price * (s.q[it.id] || 0), 0);
    const fee = s.mode === 0 && sub > 0 ? 7 : 0;
    const count = all.reduce((t, it) => t + (s.q[it.id] || 0), 0);
    const now = new Date(); const dow = now.getDay(); const hr = now.getHours();
    const isOpen = s.closeNow ? false : (s.forceOpen ? true : (dow !== 1 && hr >= 11 && hr < 23));
    const RP = [['Pix', 'M12 2l10 10-10 10L2 12z'], ['Cartão', 'M3 6h18v12H3zM3 10h18M7 15h4'], ['Vale-refeição', 'M4 7h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4z'], ['Dinheiro', 'M3 7h18v10H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z']];
    const msg = cart.length ? 'Olá! Meu pedido (' + (s.mode === 0 ? 'entrega' : 'retirada') + '):\n' + cart.map((c) => c.qty + 'x ' + c.name + (c.note ? ' (' + c.note + ')' : '')).join('\n') + (s.obs ? '\nObs: ' + s.obs : '') + '\nPagamento: ' + RP[s.rpay][0] + '\nTotal: ' + brl(sub + fee) : 'Olá! Quero fazer um pedido.';
    const wa = (m) => 'https://wa.me/5562993752378?text=' + encodeURIComponent(m);

    const A = '#E2572B';
    const adm = s.aview;
    const pillS = (bg, fg) => 'font-size: 12px; font-weight: 700; padding: 5px 10px; border-radius: 999px; background: ' + bg + '; color: ' + fg;
    const tgS = (on) => 'width: 46px; height: 26px; flex: 0 0 auto; border-radius: 13px; border: 0; cursor: pointer; position: relative; background: ' + (on ? A : '#CBD5E1');
    const knS = (on) => 'position: absolute; top: 3px; left: ' + (on ? '23px' : '3px') + '; width: 20px; height: 20px; border-radius: 50%; background: #FFFFFF; transition: left .2s';
    const fchip = (on) => 'font: 600 13px Inter, sans-serif; padding: 8px 14px; border-radius: 999px; cursor: pointer; border: 1.5px solid ' + (on ? '#0B1220; background: #0B1220; color: #FFFFFF' : '#E2E8F0; background: #FFFFFF; color: #0B1220');
    const aLogin = () => { if (this.state.aEmail.trim() === 'admin@brasa.demo' && this.state.aPass === 'demo123') this.setState({ aview: 'adm', aOk: true, aErr: false }); else this.setState({ aErr: true }); };
    const common = {
      isSite: adm === 'site', isAdmLogin: adm === 'login', isAdm: adm === 'adm',
      modeBtns: [['site', 'Site do cliente', 0], ['adm', 'Painel admin', s.rOrders.filter((x) => x.st === 0).length]].map((m) => { const on = (m[0] === 'site') === (adm === 'site'); return { t: m[1], hasBadge: m[2] > 0, badge: String(m[2]),
        pick: () => this.setState({ aview: m[0] === 'site' ? 'site' : (this.state.aOk ? 'adm' : 'login') }),
        s: 'display: inline-flex; gap: 6px; align-items: center; border: 0; border-radius: 8px; padding: 7px 12px; cursor: pointer; font: 700 13px Inter, sans-serif; ' + (on ? 'background: #FFFFFF; color: #0B1220' : 'background: transparent; color: #CBD5E1') }; }),
      showAviso: adm === 'site' && s.avisoOn && !!s.aviso.trim(), aviso: s.aviso, setAviso: (e) => this.setState({ aviso: e.target.value }),
      aEmail: s.aEmail, aPass: s.aPass, setAEmail: (e) => this.setState({ aEmail: e.target.value }), setAPass: (e) => this.setState({ aPass: e.target.value }),
      aErr: s.aErr, aLogin: aLogin, aKey: (e) => { if (e.key === 'Enter') aLogin(); }, goSite: () => this.setState({ aview: 'site' }), aLogout: () => this.setState({ aview: 'login', aOk: false }),
      tOps: s.atab === 'ops', tList: s.atab === 'list', tSite: s.atab === 'site',
      nets: [['Instagram', 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'], ['Facebook', 'M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z'], ['WhatsApp Business', 'M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z'], ['Google Meu Negócio', 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'], ['TikTok', 'M14 3v11a4 4 0 1 1-4-4M14 3c0 3 2 5 5 5']].map((n) => ({ t: n[0], icon: n[1] }))
    };

    const OS = ['Novo', 'Em preparo', 'Saiu p/ entrega', 'Entregue']; const OC = [['#FEF3C7', '#92400E'], ['#FFEDD5', '#9A3412'], ['#E0F2FE', '#075985'], ['#DCFCE7', '#166534']];
    const sendOrder = () => { if (!cart.length) return; const st = this.state; const id = Math.max.apply(null, st.rOrders.map((x) => x.id)) + 1; const d = new Date();
      this.setState({ rOrders: st.rOrders.concat([{ id: id, cliente: 'Você (pelo site)', itens: cart.map((c) => c.qty + 'x ' + c.name + (c.note ? ' (' + c.note + ')' : '')).join(', '), total: sub + fee, modo: st.mode === 0 ? 'Entrega' : 'Retirada', hora: String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'), st: 0, site: true }]), sent: id }); };
    const roShown = s.rOrders.slice().reverse().filter((x) => s.opsF < 0 || x.st === s.opsF);
    const allItems = [].concat.apply([], menu.map((m) => m.items));
    return {
      ...common,
      rpays: RP.map((y, i) => ({ t: y[0], icon: y[1], pick: () => this.setState({ rpay: i }), s: 'display: inline-flex; gap: 6px; align-items: center; justify-content: center; font: 700 13px Inter, sans-serif; padding: 10px 6px; border-radius: 9px; cursor: pointer; border: 1.5px solid ' + (s.rpay === i ? '#1C120C; background: #1C120C; color: #F5C26B' : '#D9C8B6; background: #FFFFFF; color: #1C120C') })),
      sendOrder: sendOrder, sent: !!s.sent, sentId: String(s.sent || ''), waGeneric: wa('Olá! Vim pelo site da Brasa & Lenha.'),
      admNav: [['ops', 'Pedidos', 'M7 3h10v18l-5-3-5 3z', s.rOrders.filter((x) => x.st === 0).length],['list', 'Cardápio', 'M4 6h16M4 12h16M4 18h10', 0],['site', 'Site e redes', 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-1-3-2 .5-1.5-1.5.5-2-3-1-1 2h-2l-1-2-3 1 .5 2L6 7.5 4 7 3 10l2 1v2l-2 1 1 3 2-.5 1.5 1.5-.5 2 3 1 1-2h2l1 2 3-1-.5-2 1.5-1.5 2 .5 1-3-2-1z', 0]].map((n) => ({ t: n[1], icon: n[2], hasBadge: n[3] > 0, badge: String(n[3]), pick: () => this.setState({ atab: n[0] }),
        s: 'display: flex; gap: 10px; align-items: center; width: 100%; border: 0; border-radius: 10px; padding: 12px; cursor: pointer; font: 600 15px Inter, sans-serif; ' + (s.atab === n[0] ? 'background: ' + A + '; color: #FFFFFF' : 'background: transparent; color: rgba(255,255,255,.75)') })),
      admTitle: { ops: 'Pedidos', list: 'Cardápio', site: 'Site e redes' }[s.atab],
      admKpis: [
        { l: 'Pedidos hoje', v: String(s.rOrders.length), d: s.rOrders.filter((x) => x.st === 0).length + ' novos' },
        { l: 'Faturamento', v: brl(s.rOrders.reduce((t, x) => t + x.total, 0)), d: 'sem taxa de aplicativo' },
        { l: 'Tempo médio', v: '34 min', d: 'do pedido à entrega' },
        { l: 'Itens esgotados', v: String(Object.keys(s.esg).filter((k) => s.esg[k]).length), d: 'no cardápio' }
      ],
      opsFilters: [['Todos', -1]].concat(OS.map((t, i) => [t, i])).map((f) => ({ t: f[0], pick: () => this.setState({ opsF: f[1] }), s: fchip(s.opsF === f[1]) })),
      opsRows: roShown.map((x) => ({ a: '#' + x.id, b: x.cliente + ' · ' + x.modo, c: x.itens + ' · ' + brl(x.total) + ' · ' + x.hora, st: OS[x.st], pill: pillS(OC[x.st][0], OC[x.st][1]),
        rowS: 'display: flex; flex-wrap: wrap; gap: 12px; align-items: center; padding: 14px 18px; border-bottom: 1px solid #F1F5F9; background: ' + (x.site ? '#FFF7ED' : '#FFFFFF'),
        wa: wa('Olá, ' + x.cliente + '! Seu pedido #' + x.id + ' está: ' + OS[x.st] + '.'),
        hasAct: x.st < 3, actTxt: x.st < 3 ? OS[x.st + 1] : '',
        act: () => this.setState({ rOrders: this.state.rOrders.map((y) => y.id === x.id ? Object.assign({}, y, { st: Math.min(3, y.st + 1) }) : y) }) })),
      noOps: roShown.length === 0,
      listRows: allItems.map((it) => { const on = !s.esg[it.id]; return { a: it.name, b: it.desc + ' · ' + it.serve, c: brl(it.price), icon: 'M4 10h16M6 10a6 6 0 0 0 12 0M9 6c0-1 1-1.5 1-3M14 6c0-1 1-1.5 1-3', op: on ? '1' : '.55', hasTg: true, tgLabel: on ? 'Disponível' : 'Esgotado',
        flip: () => { const e = Object.assign({}, this.state.esg); e[it.id] = !e[it.id]; this.setState({ esg: e }); }, tg: tgS(on), knob: knS(on) }; }),
      siteToggles: [['Aviso no topo do site', 'Mostra a faixa com o texto acima', 'avisoOn'], ['Forçar “Aberto agora”', 'Ignora o horário automático', 'forceOpen'], ['Pausar pedidos (cozinha cheia)', 'Mostra “Fechado agora” no site', 'closeNow']].map((t) => ({ t: t[0], d: t[1], flip: () => this.setState({ [t[2]]: !this.state[t[2]] }), tg: tgS(s[t[2]]), knob: knS(s[t[2]]) })),
      ic: ic, cats: cats, items: items, cart: cart, empty: cart.length === 0, count: String(count),
      subtotal: brl(sub), fee: fee ? brl(fee) : 'Grátis', feeLabel: s.mode === 0 ? 'Taxa de entrega' : 'Retirada no balcão', total: brl(sub + fee),
      modes: [{ t: 'Entrega', icon: ic.bike }, { t: 'Retirada', icon: ic.bag }].map((m, i) => ({ t: m.t, icon: m.icon, pick: () => this.setState({ mode: i }),
        s: 'display: inline-flex; gap: 6px; align-items: center; justify-content: center; font: 700 14px Inter, sans-serif; padding: 10px; border-radius: 9px; border: 0; cursor: pointer; ' + (s.mode === i ? 'background: #1C120C; color: #F5C26B' : 'background: transparent; color: #1C120C') })),
      setObs: (e) => this.setState({ obs: e.target.value }),
      addCombo: () => setQ('combo', 1), comboTxt: s.q.combo ? 'Adicionado ✓ (' + s.q.combo + ')' : 'Adicionar combo',
      perks: [{ icon: ic.flame, t: 'Lenha de verdade' }, { icon: ic.bike, t: 'Delivery próprio' }, { icon: ic.users, t: 'Espaço para família' }],
      feats: [{ icon: ic.sun, t: 'Almoço executivo', d: 'Seg a sex, 11h às 15h. Prato do dia com carne na brasa e suco.' }, { icon: ic.party, t: 'Eventos e aniversários', d: 'Espaço reservado para até [X] pessoas, com cardápio fechado.' }, { icon: ic.bike, t: 'Delivery próprio', d: 'Peça direto com a gente e economize a taxa do aplicativo.' }],
      openTxt: isOpen ? 'Aberto agora' : 'Fechado agora',
      openStyle: 'display: inline-flex; gap: 8px; align-items: center; font-size: 13px; font-weight: 700; padding: 7px 12px; border-radius: 999px; background: ' + (isOpen ? 'rgba(74,222,128,.12); color: #86EFAC' : 'rgba(248,113,113,.12); color: #FCA5A5'),
      openDot: 'width: 8px; height: 8px; border-radius: 50%; background: ' + (isOpen ? '#4ADE80' : '#F87171'),
      waLink: wa(msg), waReserva: wa('Olá! Quero reservar uma mesa.'),
      heroT: 'rotateX(' + (s.ry || 0) + 'deg) rotateY(' + (s.rx || 0) + 'deg)',
      heroMove: (e) => { const r = e.currentTarget.getBoundingClientRect(); this.setState({ rx: ((e.clientX - r.left) / r.width - 0.5) * 26, ry: -((e.clientY - r.top) / r.height - 0.5) * 22 }); },
      heroLeave: () => this.setState({ rx: 0, ry: 0 })
    };
  }
}
});
