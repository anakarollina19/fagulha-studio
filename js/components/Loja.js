DCLite.register('Loja', {
  helmet: `
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap" rel="stylesheet">
<style>
body{margin:0}a{color:#B4532F}a:hover{color:#8F3E22}
@keyframes mr-in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes mr-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@keyframes mr-slide{from{transform:translateX(40px);opacity:0}to{transform:none;opacity:1}}
@keyframes mr-pop{0%{transform:scale(.6)}60%{transform:scale(1.15)}100%{transform:scale(1)}}
.mr-in{animation:mr-in .35s ease-out both}.mr-float{animation:mr-float 6s ease-in-out infinite}.mr-slide{animation:mr-slide .3s ease-out both}.mr-pop{animation:mr-pop .35s ease-out both}
.mr-card{transition:transform .2s, box-shadow .2s}.mr-card:hover{transform:translateY(-6px);box-shadow:0 22px 40px rgba(22,25,28,.12)}
.mr-inp{box-sizing:border-box;width:100%;border:1.5px solid #DDD6CC;border-radius:10px;padding:12px 14px;font:500 15px 'DM Sans',sans-serif;background:#FFFFFF;color:#16191C;outline:none}.mr-inp:focus{border-color:#B4532F}
.mr-row:hover{background:#FAF8F5}
@keyframes mr-pulse{0%{box-shadow:0 0 0 0 rgba(34,197,94,.5)}100%{box-shadow:0 0 0 10px rgba(34,197,94,0)}}.mr-pulse{animation:mr-pulse 1.6s ease-out infinite}
</style>
`,
  tpl: `
<div style="width: 100%; container-type: inline-size; font-family: 'DM Sans', sans-serif; color: #16191C; background: #FAF8F5; min-height: 900px; position: relative">

<div style="background: #16191C; color: #FFFFFF; padding: 10px 5%; display: flex; flex-wrap: wrap; gap: 10px; justify-content: space-between; align-items: center; font-size: 13px">
<span style="display: inline-flex; gap: 8px; align-items: center"><span style="background: #D8B26E; color: #16191C; font-weight: 700; padding: 3px 8px; border-radius: 6px; font-size: 11px">DEMONSTRAÇÃO</span>Simulação de loja online · nenhum dado real é coletado ou enviado</span>
<span style="display: inline-flex; gap: 6px; background: #2A2F33; padding: 4px; border-radius: 10px">
<sc-for list="{{ modeBtns }}" as="m" hint-placeholder-count="2"><button type="button" onClick="{{ m.pick }}" style="{{ m.s }}"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ m.icon }}"></path></svg>{{ m.t }}<sc-if value="{{ m.hasBadge }}" hint-placeholder-val="{{ false }}"><span style="background: #B4532F; color: #FFFFFF; border-radius: 999px; padding: 0 6px; font-size: 11px">{{ m.badge }}</span></sc-if></button></sc-for>
</span>
</div>

<sc-if value="{{ isShop }}" hint-placeholder-val="{{ true }}">
<div>
<div style="background: #B4532F; color: #FFFFFF; text-align: center; font-size: 14px; font-weight: 600; padding: 9px 5%">Frete grátis acima de R$ 199 · Use o cupom <strong>MARE10</strong> e ganhe 10% off</div>
<header style="padding: 16px 5%; background: #FFFFFF; border-bottom: 1px solid #E9E4DC">
<div style="max-width: 1180px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 16px; align-items: center; justify-content: space-between">
<div style="display: flex; gap: 10px; align-items: center">
<svg width="42" height="42" viewBox="0 0 48 48" role="img" aria-label="Logo Maré"><circle cx="24" cy="24" r="23" fill="#1F4E45"></circle><path d="M8 28c4-4 8-4 12 0s8 4 12 0 6-4 8-2" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"></path><path d="M10 20c3-3 6-3 9 0s6 3 9 0" stroke="#D8B26E" stroke-width="3" fill="none" stroke-linecap="round"></path></svg>
<div><div style="font-family: 'DM Serif Display', serif; font-size: 30px; line-height: 1">maré</div><div style="font-size: 10px; letter-spacing: .25em; color: #6B6F73; font-weight: 600">MODA LEVE</div></div>
</div>
<label style="flex: 1 1 260px; max-width: 420px; position: relative; display: block"><span style="position: absolute; left: 14px; top: 13px; color: #8C9094"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5"></path></svg></span><input class="mr-inp" type="search" aria-label="Buscar produtos" placeholder="Buscar vestido, tênis, bolsa..." value="{{ q }}" onInput="{{ setQ }}" style="padding-left: 42px; border-radius: 999px"></label>
<div style="display: flex; gap: 10px; align-items: center">
<button type="button" onClick="{{ goConta }}" style="display: inline-flex; gap: 6px; align-items: center; background: #E7EFEC; border: 0; border-radius: 999px; padding: 11px 15px; cursor: pointer; font: 700 14px 'DM Sans', sans-serif; color: #1F4E45"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6"></path></svg>{{ contaLabel }}</button>
<button type="button" onClick="{{ goLogin }}" style="display: inline-flex; gap: 6px; align-items: center; background: none; border: 1.5px solid #DDD6CC; border-radius: 999px; padding: 10px 14px; cursor: pointer; font: 600 14px 'DM Sans', sans-serif; color: #16191C"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6"></path></svg>Área do lojista</button>
<button type="button" onClick="{{ openCart }}" aria-label="Abrir sacola" style="position: relative; width: 46px; height: 46px; border-radius: 50%; border: 0; background: #16191C; color: #FFFFFF; cursor: pointer; display: flex; align-items: center; justify-content: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2"></path></svg><sc-if value="{{ hasCart }}" hint-placeholder-val="{{ false }}"><span class="mr-pop" style="position: absolute; top: -4px; right: -4px; min-width: 20px; height: 20px; border-radius: 10px; background: #B4532F; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center">{{ cartCount }}</span></sc-if></button>
</div>
</div>
</header>

<section style="padding: 56px 5%; background: #EFE9E1; overflow: hidden">
<div style="max-width: 1180px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 40px; align-items: center">
<div style="flex: 1 1 440px; min-width: 0">
<p style="margin: 0; color: #1F4E45; font-weight: 700; letter-spacing: .18em; font-size: 13px">NOVA COLEÇÃO DE VERÃO</p>
<h1 style="margin: 14px 0 0; font-family: 'DM Serif Display', serif; font-weight: 400; font-size: clamp(38px, 9cqw, 64px); line-height: 1.02">Leve como a brisa,<br>bonita como o mar.</h1>
<p style="margin: 18px 0 0; font-size: 18px; line-height: 1.6; color: #4A4F54; max-width: 480px">Peças em linho e algodão para os dias quentes. Troca grátis em 30 dias.</p>
<a href="#vitrine" style="display: inline-block; margin-top: 28px; background: #16191C; color: #FFFFFF; text-decoration: none; font-weight: 700; padding: 16px 28px; border-radius: 999px">Ver coleção</a>
</div>
<div style="flex: 1 1 380px; min-width: 0; height: 360px; perspective: 1000px; display: flex; justify-content: center; align-items: center" onMouseMove="{{ heroMove }}" onMouseLeave="{{ heroLeave }}">
<div style="position: relative; width: 360px; height: 320px; transform-style: preserve-3d; transition: transform .15s ease-out; transform: {{ heroT }}">
<sc-for list="{{ heroCards }}" as="h" hint-placeholder-count="3"><div style="{{ h.pos }}"><div class="mr-float" style="{{ h.card }}"><svg width="110" height="110" viewBox="0 0 100 100" aria-hidden="true"><path d="{{ h.shape }}" fill="{{ h.color }}"></path><path d="{{ h.detail }}" fill="none" stroke="#00000030" stroke-width="2.5" stroke-linecap="round"></path></svg><div style="font-weight: 700; font-size: 14px; margin-top: 6px">{{ h.name }}</div><div style="color: #B4532F; font-weight: 700; font-size: 14px">{{ h.price }}</div></div></div></sc-for>
</div>
</div>
</div>
</section>

<section id="vitrine" style="padding: 56px 5%">
<div style="max-width: 1180px; margin: 0 auto">
<div style="display: flex; flex-wrap: wrap; gap: 16px; justify-content: space-between; align-items: flex-end">
<div><p style="margin: 0; font-size: 12px; letter-spacing: .18em; font-weight: 700; color: #6B6F73">COLEÇÃO</p><h2 style="margin: 6px 0 0; font-family: 'DM Serif Display', serif; font-weight: 400; font-size: clamp(30px, 7cqw, 42px)">{{ gridTitle }}</h2></div>
<div style="display: inline-flex; background: #FFFFFF; border: 1px solid #E9E4DC; border-radius: 999px; padding: 4px; gap: 2px"><sc-for list="{{ gens }}" as="g" hint-placeholder-count="3"><button type="button" onClick="{{ g.pick }}" style="{{ g.s }}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ g.icon }}"></path></svg>{{ g.t }}</button></sc-for></div>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 14px; justify-content: space-between; align-items: center; margin-top: 18px; padding: 12px 0; border-top: 1px solid #E9E4DC; border-bottom: 1px solid #E9E4DC">
<div style="display: flex; flex-wrap: wrap; gap: 8px"><sc-for list="{{ cats }}" as="c" hint-placeholder-count="4"><button type="button" onClick="{{ c.pick }}" style="{{ c.s }}">{{ c.t }} <span style="opacity: .55; font-weight: 500">{{ c.n }}</span></button></sc-for></div>
<div style="display: flex; gap: 6px; align-items: center; font-size: 14px; color: #6B6F73"><span style="margin-right: 4px">{{ resultCount }} produtos · Ordenar:</span><sc-for list="{{ sorts }}" as="o" hint-placeholder-count="4"><button type="button" onClick="{{ o.pick }}" style="{{ o.s }}">{{ o.t }}<sc-if value="{{ o.hasArrow }}" hint-placeholder-val="{{ false }}"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ o.arrow }}"></path></svg></sc-if></button></sc-for></div>
</div>
<sc-if value="{{ noResults }}" hint-placeholder-val="{{ false }}"><p style="margin: 40px 0; text-align: center; color: #6B6F73">Nenhum produto encontrado para “{{ q }}”.</p></sc-if>
<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 22px; margin-top: 26px">
<sc-for list="{{ grid }}" as="p" hint-placeholder-count="8">
<div class="mr-card mr-in" style="background: #FFFFFF; border-radius: 20px; overflow: hidden; border: 1px solid #E9E4DC">
<button type="button" onClick="{{ p.open }}" style="display: block; width: 100%; border: 0; padding: 0; background: none; cursor: pointer; text-align: left; font-family: inherit; color: inherit">
<div style="height: 220px; background: {{ p.bg }}; display: flex; align-items: center; justify-content: center; position: relative">
<svg width="150" height="150" viewBox="0 0 100 100" aria-hidden="true"><path d="{{ p.shape }}" fill="{{ p.color }}"></path><path d="{{ p.detail }}" fill="none" stroke="#00000030" stroke-width="2.5" stroke-linecap="round"></path></svg>
<sc-if value="{{ p.hasTag }}" hint-placeholder-val="{{ false }}"><span style="position: absolute; left: 12px; top: 12px; background: #16191C; color: #FFFFFF; font-size: 11px; font-weight: 700; padding: 5px 10px; border-radius: 999px">{{ p.tag }}</span></sc-if>
<sc-if value="{{ p.low }}" hint-placeholder-val="{{ false }}"><span style="position: absolute; right: 12px; top: 12px; background: #F6E5DE; color: #8F3E22; font-size: 11px; font-weight: 700; padding: 5px 10px; border-radius: 999px">Últimas {{ p.stock }}</span></sc-if>
</div>
<div style="padding: 16px 18px 4px"><div style="font-size: 12px; letter-spacing: .08em; font-weight: 700; color: #6B6F73; text-transform: uppercase">{{ p.genTxt }} · {{ p.cat }}</div><div style="font-weight: 700; font-size: 17px; margin-top: 2px">{{ p.name }}</div>
<div style="display: flex; gap: 8px; align-items: baseline; margin-top: 6px"><span style="font-weight: 700; font-size: 18px">{{ p.priceTxt }}</span><span style="text-decoration: line-through; color: #8C9094; font-size: 14px">{{ p.oldTxt }}</span></div>
<div style="font-size: 13px; color: #1F4E45; margin-top: 2px">{{ p.inst }}</div><div style="display: flex; gap: 6px; align-items: center; margin-top: 6px; font-size: 13px"><span style="color: #C99A3B; letter-spacing: 1px">{{ p.stars }}</span><span style="color: #6B6F73">{{ p.rTxt }}</span></div></div>
</button>
<div style="padding: 10px 18px 18px; display: flex; gap: 8px"><button type="button" onClick="{{ p.fav }}" aria-label="Favoritar" style="{{ p.favS }}"><svg width="18" height="18" viewBox="0 0 24 24" fill="{{ p.favFill }}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"></path></svg></button><button type="button" onClick="{{ p.quick }}" style="flex: 1; border: 1.5px solid #16191C; background: #FFFFFF; border-radius: 999px; padding: 11px; font: 700 14px 'DM Sans', sans-serif; cursor: pointer; color: #16191C">Adicionar à sacola</button></div>
</div>
</sc-for>
</div>
</div>
</section>

<section style="padding: 40px 5% 64px">
<div style="max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px">
<sc-for list="{{ perks }}" as="k" hint-placeholder-count="4"><div style="display: flex; gap: 14px; align-items: center; background: #FFFFFF; border: 1px solid #E9E4DC; border-radius: 16px; padding: 18px"><span style="width: 44px; height: 44px; border-radius: 12px; background: #E7EFEC; color: #1F4E45; display: flex; align-items: center; justify-content: center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ k.icon }}"></path></svg></span><div><div style="font-weight: 700">{{ k.t }}</div><div style="font-size: 13px; color: #6B6F73">{{ k.d }}</div></div></div></sc-for>
</div>
</section>
<section style="padding: 56px 5%; background: #16191C; color: #FFFFFF">
<div style="max-width: 1180px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 40px; align-items: center">
<div style="flex: 1 1 380px; min-width: 0">
<p style="margin: 0; color: #D8B26E; font-weight: 700; letter-spacing: .16em; font-size: 12px">CONECTADA ÀS SUAS REDES</p>
<h2 style="margin: 10px 0 0; font-family: 'DM Serif Display', serif; font-weight: 400; font-size: clamp(30px, 7cqw, 42px); line-height: 1.1">Venda no site, no Instagram e no WhatsApp ao mesmo tempo</h2>
<p style="margin: 14px 0 0; color: #D5D7D9; line-height: 1.6">Catálogo sincronizado com Instagram Shopping e Facebook, pedidos pelo WhatsApp Business e sua loja no Google. Tudo cai no mesmo painel.</p>
<div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px">
<a href="#" aria-label="Instagram" style="display: inline-flex; gap: 8px; align-items: center; background: #2A2F33; color: #FFFFFF; text-decoration: none; border-radius: 999px; padding: 10px 16px; font-weight: 600; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01"></path></svg>@mare.modaleve</a>
<a href="#" aria-label="Facebook" style="display: inline-flex; gap: 8px; align-items: center; background: #2A2F33; color: #FFFFFF; text-decoration: none; border-radius: 999px; padding: 10px 16px; font-weight: 600; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>Facebook</a>
<a href="#" aria-label="TikTok" style="display: inline-flex; gap: 8px; align-items: center; background: #2A2F33; color: #FFFFFF; text-decoration: none; border-radius: 999px; padding: 10px 16px; font-weight: 600; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3v11a4 4 0 1 1-4-4M14 3c0 3 2 5 5 5"></path></svg>TikTok</a>
<a href="{{ waLoja }}" style="display: inline-flex; gap: 8px; align-items: center; background: #22C55E; color: #FFFFFF; text-decoration: none; border-radius: 999px; padding: 10px 16px; font-weight: 700; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"></path></svg>WhatsApp</a>
<a href="#" aria-label="Google" style="display: inline-flex; gap: 8px; align-items: center; background: #2A2F33; color: #FFFFFF; text-decoration: none; border-radius: 999px; padding: 10px 16px; font-weight: 600; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"></path></svg>Google</a>
</div>
</div>
<div style="flex: 1 1 380px; min-width: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px">
<sc-for list="{{ igFeed }}" as="g" hint-placeholder-count="6"><div style="aspect-ratio: 1; border-radius: 12px; background: {{ g.bg }}; display: flex; align-items: center; justify-content: center; position: relative"><svg width="70%" height="70%" viewBox="0 0 100 100" aria-hidden="true"><path d="{{ g.shape }}" fill="{{ g.color }}"></path></svg><span style="position: absolute; left: 8px; bottom: 6px; font-size: 11px; font-weight: 700; color: #16191C">♥ {{ g.likes }}</span></div></sc-for>
</div>
</div>
</section>
<footer style="background: #FFFFFF; border-top: 1px solid #E9E4DC; padding: 48px 5% 24px; font-size: 14px; color: #4A4F54">
<div style="max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 28px">
<div><div style="font-family: 'DM Serif Display', serif; font-size: 30px; color: #16191C">maré</div><p style="margin: 8px 0 0; line-height: 1.6">Moda leve em linho e algodão, feita para os dias quentes.</p><p style="margin: 10px 0 0; font-weight: 700; color: #16191C">Atendimento: seg a sáb, 9h–19h</p></div>
<div><div style="font-weight: 700; color: #16191C; margin-bottom: 10px">Institucional</div><div style="display: flex; flex-direction: column; gap: 8px"><a href="#" style="color: #4A4F54; text-decoration: none">Sobre a Maré</a><a href="#" style="color: #4A4F54; text-decoration: none">Lojas físicas</a><a href="#" style="color: #4A4F54; text-decoration: none">Trabalhe conosco</a></div></div>
<div><div style="font-weight: 700; color: #16191C; margin-bottom: 10px">Ajuda</div><div style="display: flex; flex-direction: column; gap: 8px"><a href="#" style="color: #4A4F54; text-decoration: none">Trocas e devoluções</a><a href="#" style="color: #4A4F54; text-decoration: none">Prazos de entrega</a><a href="#" style="color: #4A4F54; text-decoration: none">Guia de tamanhos</a></div></div>
<div><div style="font-weight: 700; color: #16191C; margin-bottom: 10px">Formas de pagamento</div><div style="display: flex; flex-wrap: wrap; gap: 6px"><span style="display: inline-flex; gap: 6px; align-items: center; background: #FFFFFF; border: 1px solid #DDD6CC; border-radius: 6px; padding: 5px 9px; font-size: 12px; font-weight: 700; color: #16191C"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l10 10-10 10L2 12z"></path></svg>Pix</span><span style="display: inline-flex; gap: 6px; align-items: center; background: #FFFFFF; border: 1px solid #DDD6CC; border-radius: 6px; padding: 5px 9px; font-size: 12px; font-weight: 700; color: #16191C">Visa</span><span style="display: inline-flex; gap: 6px; align-items: center; background: #FFFFFF; border: 1px solid #DDD6CC; border-radius: 6px; padding: 5px 9px; font-size: 12px; font-weight: 700; color: #16191C">Mastercard</span><span style="display: inline-flex; gap: 6px; align-items: center; background: #FFFFFF; border: 1px solid #DDD6CC; border-radius: 6px; padding: 5px 9px; font-size: 12px; font-weight: 700; color: #16191C">Elo</span><span style="display: inline-flex; gap: 6px; align-items: center; background: #FFFFFF; border: 1px solid #DDD6CC; border-radius: 6px; padding: 5px 9px; font-size: 12px; font-weight: 700; color: #16191C">Amex</span><span style="display: inline-flex; gap: 6px; align-items: center; background: #FFFFFF; border: 1px solid #DDD6CC; border-radius: 6px; padding: 5px 9px; font-size: 12px; font-weight: 700; color: #16191C">Hipercard</span><span style="display: inline-flex; gap: 6px; align-items: center; background: #FFFFFF; border: 1px solid #DDD6CC; border-radius: 6px; padding: 5px 9px; font-size: 12px; font-weight: 700; color: #16191C"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6v12M7 6v12M10 6v12M13 6v12M16 6v12M19 6v12"></path></svg>Boleto</span></div><div style="margin-top: 12px; display: inline-flex; gap: 6px; align-items: center; font-size: 12px; font-weight: 700; color: #1F4E45"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4"></path></svg>Site seguro · certificado SSL</div></div>
</div>
<div style="max-width: 1180px; margin: 28px auto 0; padding-top: 18px; border-top: 1px solid #E9E4DC; display: flex; flex-wrap: wrap; gap: 10px; justify-content: space-between; font-size: 12px; color: #8C9094"><span>© Maré Moda Leve · CNPJ 00.000.000/0001-00 (fictício) · loja de demonstração</span><span>Site feito por Fagulha</span></div>
</footer>

<sc-if value="{{ hasDetail }}" hint-placeholder-val="{{ false }}">
<div style="position: fixed; inset: 0; background: rgba(22,25,28,.55); z-index: 40; display: flex; align-items: center; justify-content: center; padding: 20px">
<div class="mr-in" style="background: #FFFFFF; border-radius: 24px; max-width: 820px; width: 100%; max-height: 90vh; overflow: auto; display: flex; flex-wrap: wrap">
<div style="flex: 1 1 300px; min-height: 300px; background: {{ dt.bg }}; display: flex; align-items: center; justify-content: center"><svg width="240" height="240" viewBox="0 0 100 100" aria-hidden="true"><path d="{{ dt.shape }}" fill="{{ dt.color }}"></path><path d="{{ dt.detail }}" fill="none" stroke="#00000030" stroke-width="2.5" stroke-linecap="round"></path></svg></div>
<div style="flex: 1 1 320px; padding: 30px; box-sizing: border-box">
<div style="display: flex; justify-content: space-between; gap: 10px"><span style="font-size: 13px; color: #6B6F73">{{ dt.cat }}</span><button type="button" aria-label="Fechar" onClick="{{ closeDetail }}" style="border: 0; background: #F1EDE6; width: 36px; height: 36px; border-radius: 50%; cursor: pointer; font-size: 18px">×</button></div>
<h2 style="margin: 6px 0 0; font-family: 'DM Serif Display', serif; font-weight: 400; font-size: 34px">{{ dt.name }}</h2>
<div style="display: flex; gap: 10px; align-items: baseline; margin-top: 8px"><span style="font-weight: 700; font-size: 24px">{{ dt.priceTxt }}</span><span style="text-decoration: line-through; color: #8C9094">{{ dt.oldTxt }}</span></div>
<div style="font-size: 14px; color: #1F4E45">{{ dt.inst }} · Pix com 5% off</div>
<div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin-top: 10px; font-size: 13px"><span style="color: #C99A3B">{{ dt.stars }}</span><span style="color: #6B6F73">{{ dt.rTxt }}</span><span style="display: inline-flex; gap: 6px; align-items: center; background: #F6E5DE; color: #8F3E22; font-weight: 700; padding: 4px 10px; border-radius: 999px"><span class="mr-pulse" style="width: 7px; height: 7px; border-radius: 50%; background: #B4532F"></span>{{ dt.viewers }} pessoas vendo agora</span></div>
<p style="margin: 14px 0 0; color: #4A4F54; line-height: 1.6">{{ dt.desc }}</p>
<p style="margin: 18px 0 8px; font-weight: 700; font-size: 14px">Tamanho</p>
<div style="display: flex; gap: 8px; flex-wrap: wrap"><sc-for list="{{ dtSizes }}" as="z" hint-placeholder-count="4"><button type="button" onClick="{{ z.pick }}" style="{{ z.s }}">{{ z.t }}</button></sc-for></div>
<div style="display: flex; gap: 12px; margin-top: 22px; align-items: center">
<div style="display: flex; align-items: center; border: 1.5px solid #DDD6CC; border-radius: 999px"><button type="button" aria-label="Menos" onClick="{{ dtDec }}" style="width: 44px; height: 44px; border: 0; background: none; font-size: 20px; cursor: pointer">−</button><span style="min-width: 24px; text-align: center; font-weight: 700">{{ dtQty }}</span><button type="button" aria-label="Mais" onClick="{{ dtInc }}" style="width: 44px; height: 44px; border: 0; background: none; font-size: 20px; cursor: pointer">+</button></div>
<button type="button" onClick="{{ dtAdd }}" style="flex: 1; height: 48px; border: 0; border-radius: 999px; background: #B4532F; color: #FFFFFF; font: 700 16px 'DM Sans', sans-serif; cursor: pointer">Adicionar à sacola</button>
</div>
<a href="{{ dtWa }}" style="display: flex; gap: 8px; justify-content: center; align-items: center; margin-top: 10px; border: 1.5px solid #22C55E; color: #15803D; text-decoration: none; border-radius: 999px; padding: 12px; font-weight: 700"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"></path></svg>Comprar pelo WhatsApp</a>
<p style="margin: 14px 0 0; font-size: 13px; color: #6B6F73">{{ dt.stockTxt }}</p>
</div>
</div>
</div>
</sc-if>

<sc-if value="{{ cartOpen }}" hint-placeholder-val="{{ false }}">
<div style="position: fixed; inset: 0; background: rgba(22,25,28,.45); z-index: 45"></div>
<div class="mr-slide" style="position: fixed; top: 0; right: 0; bottom: 0; width: 420px; max-width: 100%; background: #FFFFFF; z-index: 46; display: flex; flex-direction: column; box-shadow: -20px 0 50px rgba(0,0,0,.2)">
<div style="padding: 20px 22px; border-bottom: 1px solid #E9E4DC; display: flex; justify-content: space-between; align-items: center"><h2 style="margin: 0; font-family: 'DM Serif Display', serif; font-weight: 400; font-size: 28px">Sua sacola</h2><button type="button" aria-label="Fechar sacola" onClick="{{ closeCart }}" style="border: 0; background: #F1EDE6; width: 36px; height: 36px; border-radius: 50%; cursor: pointer; font-size: 18px">×</button></div>
<div style="flex: 1; overflow: auto; padding: 18px 22px">
<sc-if value="{{ showDone }}" hint-placeholder-val="{{ false }}">
<div class="mr-in" style="text-align: center; padding: 30px 10px">
<div class="mr-pop" style="width: 74px; height: 74px; border-radius: 50%; background: #1F4E45; color: #FFFFFF; margin: 0 auto; display: flex; align-items: center; justify-content: center"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg></div>
<h3 style="margin: 18px 0 0; font-family: 'DM Serif Display', serif; font-weight: 400; font-size: 28px">Pedido #{{ lastId }} recebido!</h3>
<p style="margin: 10px 0 0; color: #4A4F54; line-height: 1.6">Total {{ lastTotal }}. Você vai receber as atualizações por aqui e pelo WhatsApp.</p>
<button type="button" onClick="{{ goAdminFromDone }}" style="margin-top: 22px; width: 100%; border: 0; border-radius: 999px; background: #16191C; color: #FFFFFF; padding: 15px; font: 700 15px 'DM Sans', sans-serif; cursor: pointer">Ver este pedido no painel do lojista →</button>
<button type="button" onClick="{{ keepShopping }}" style="margin-top: 10px; width: 100%; border: 1.5px solid #DDD6CC; border-radius: 999px; background: #FFFFFF; padding: 13px; font: 700 15px 'DM Sans', sans-serif; cursor: pointer">Continuar comprando</button>
</div>
</sc-if>
<sc-if value="{{ cartEmpty }}" hint-placeholder-val="{{ false }}"><p style="color: #6B6F73; text-align: center; margin-top: 40px">Sua sacola está vazia.</p></sc-if>
<div style="display: flex; flex-direction: column; gap: 14px">
<sc-for list="{{ cartItems }}" as="c" hint-placeholder-count="0">
<div class="mr-in" style="display: flex; gap: 12px; align-items: center">
<div style="width: 70px; height: 70px; border-radius: 12px; background: {{ c.bg }}; display: flex; align-items: center; justify-content: center; flex: 0 0 auto"><svg width="54" height="54" viewBox="0 0 100 100" aria-hidden="true"><path d="{{ c.shape }}" fill="{{ c.color }}"></path></svg></div>
<div style="flex: 1; min-width: 0"><div style="font-weight: 700">{{ c.name }}</div><div style="font-size: 13px; color: #6B6F73">Tam. {{ c.size }} · {{ c.unit }}</div>
<div style="display: flex; gap: 8px; align-items: center; margin-top: 6px"><button type="button" aria-label="Menos" onClick="{{ c.dec }}" style="width: 30px; height: 30px; border-radius: 8px; border: 1px solid #DDD6CC; background: #FFFFFF; cursor: pointer">−</button><span style="font-weight: 700">{{ c.qty }}</span><button type="button" aria-label="Mais" onClick="{{ c.inc }}" style="width: 30px; height: 30px; border-radius: 8px; border: 1px solid #DDD6CC; background: #FFFFFF; cursor: pointer">+</button></div></div>
<div style="font-weight: 700">{{ c.sub }}</div>
</div>
</sc-for>
</div>
<sc-if value="{{ showCheckout }}" hint-placeholder-val="{{ false }}">
<div style="margin-top: 22px; display: flex; flex-direction: column; gap: 10px">
<div style="display: flex; gap: 8px"><input class="mr-inp" type="text" aria-label="Cupom" placeholder="Cupom de desconto" value="{{ coupon }}" onInput="{{ setCoupon }}"><button type="button" onClick="{{ applyCoupon }}" style="border: 0; border-radius: 10px; background: #16191C; color: #FFFFFF; padding: 0 16px; font: 700 14px 'DM Sans', sans-serif; cursor: pointer">Aplicar</button></div>
<sc-if value="{{ hasCouponMsg }}" hint-placeholder-val="{{ false }}"><p style="{{ couponMsgStyle }}">{{ couponMsg }}</p></sc-if>
<div style="background: #FAF8F5; border-radius: 12px; padding: 10px 14px; font-size: 13px; color: #4A4F54"><div style="display: flex; justify-content: space-between"><span>{{ freteHint }}</span></div><div style="height: 6px; border-radius: 3px; background: #E9E4DC; margin-top: 6px; overflow: hidden"><div style="height: 100%; width: {{ fretePct }}%; background: #1F4E45; transition: width .3s"></div></div></div>
<label style="font-size: 13px; font-weight: 700">Seu nome<input class="mr-inp" type="text" placeholder="Ex.: Ana Souza" value="{{ cName }}" onInput="{{ setCName }}" style="margin-top: 6px"></label>
<label style="font-size: 13px; font-weight: 700">Bairro para entrega<input class="mr-inp" type="text" placeholder="Ex.: Setor Bueno" value="{{ cBairro }}" onInput="{{ setCBairro }}" style="margin-top: 6px"></label>
<div style="font-size: 13px; font-weight: 700">Forma de pagamento</div>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px"><sc-for list="{{ pays }}" as="y" hint-placeholder-count="3"><button type="button" onClick="{{ y.pick }}" style="{{ y.s }}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ y.icon }}"></path></svg><span>{{ y.t }}</span><span style="font-size: 11px; font-weight: 600; opacity: .7">{{ y.sub }}</span></button></sc-for></div>
<sc-if value="{{ payPix }}" hint-placeholder-val="{{ true }}"><div class="mr-in" style="display: flex; gap: 14px; align-items: center; background: #FAF8F5; border: 1px solid #E9E4DC; border-radius: 14px; padding: 14px">
<svg width="96" height="96" viewBox="0 0 21 21" shape-rendering="crispEdges" role="img" aria-label="QR Code Pix de demonstração" style="background: #FFFFFF; padding: 4px; border-radius: 8px; flex: 0 0 auto"><path d="{{ qrPath }}" fill="#16191C"></path></svg>
<div style="font-size: 13px; line-height: 1.5"><div style="font-weight: 700; font-size: 14px">Pague com Pix e ganhe 5% off</div><div style="color: #4A4F54">Aprovação na hora. O QR Code aparece após finalizar.</div><div style="margin-top: 6px; font-family: monospace; font-size: 11px; background: #FFFFFF; border: 1px dashed #DDD6CC; border-radius: 6px; padding: 6px 8px; color: #6B6F73">00020126…demo…6304A1B2</div></div>
</div></sc-if>
<sc-if value="{{ payCard }}" hint-placeholder-val="{{ false }}"><div class="mr-in" style="display: flex; flex-direction: column; gap: 10px">
<div style="border-radius: 14px; padding: 16px; color: #FFFFFF; background: linear-gradient(135deg, #16191C, #3A3F44); display: flex; flex-direction: column; gap: 14px"><div style="display: flex; justify-content: space-between; font-size: 12px; opacity: .8"><span>Cartão de teste</span><span>CRÉDITO</span></div><div style="font-family: monospace; font-size: 17px; letter-spacing: 2px">•••• •••• •••• 4242</div><div style="display: flex; justify-content: space-between; font-size: 12px; opacity: .8"><span>{{ cardName }}</span><span>12/29</span></div></div>
<div style="font-size: 13px; font-weight: 700">Parcelamento</div>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px"><sc-for list="{{ insts }}" as="n" hint-placeholder-count="6"><button type="button" onClick="{{ n.pick }}" style="{{ n.s }}"><span style="font-weight: 700">{{ n.t }}</span><span style="font-size: 11px; opacity: .75">{{ n.v }}</span></button></sc-for></div>
<p style="margin: 0; font-size: 11px; color: #8C9094">Demonstração: nenhum dado de cartão é solicitado ou enviado.</p>
</div></sc-if>
<sc-if value="{{ payBoleto }}" hint-placeholder-val="{{ false }}"><div class="mr-in" style="display: flex; gap: 12px; align-items: center; background: #FAF8F5; border: 1px solid #E9E4DC; border-radius: 14px; padding: 14px; font-size: 13px"><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#16191C" stroke-width="1.6" aria-hidden="true"><path d="M4 6v12M6 6v12M9 6v12M11 6v12M14 6v12M17 6v12M19 6v12"></path></svg><div><div style="font-weight: 700">Boleto bancário</div><div style="color: #4A4F54">Vence em 3 dias úteis. Pedido liberado após a compensação.</div></div></div></sc-if>
</div>
</sc-if>
</div>
<sc-if value="{{ showCheckout }}" hint-placeholder-val="{{ false }}">
<div style="padding: 16px 22px 22px; border-top: 1px solid #E9E4DC; display: flex; flex-direction: column; gap: 6px; font-size: 15px">
<div style="display: flex; justify-content: space-between"><span>Subtotal</span><span>{{ subTxt }}</span></div>
<div style="display: flex; justify-content: space-between; color: #1F4E45"><span>Desconto</span><span>{{ discTxt }}</span></div>
<sc-if value="{{ hasPixOff }}" hint-placeholder-val="{{ false }}"><div style="display: flex; justify-content: space-between; color: #1F4E45"><span>Pix (5% off)</span><span>{{ pixOffTxt }}</span></div></sc-if>
<div style="display: flex; justify-content: space-between"><span>Frete</span><span>{{ freteTxt }}</span></div>
<div style="display: flex; justify-content: space-between; font-weight: 700; font-size: 20px; margin-top: 4px"><span>Total</span><span>{{ totalTxt }}</span></div>
<div style="text-align: right; font-size: 13px; color: #6B6F73">{{ totalHint }}</div>
<sc-if value="{{ hasCheckoutErr }}" hint-placeholder-val="{{ false }}"><p style="margin: 4px 0 0; color: #8F3E22; font-size: 13px">Preencha seu nome e bairro para finalizar.</p></sc-if>
<button type="button" onClick="{{ checkout }}" style="margin-top: 10px; border: 0; border-radius: 999px; background: #B4532F; color: #FFFFFF; padding: 16px; font: 700 16px 'DM Sans', sans-serif; cursor: pointer">Finalizar pedido</button>
</div>
</sc-if>
</div>
</sc-if>

<sc-if value="{{ chatOpen }}" hint-placeholder-val="{{ false }}">
<div class="mr-in" style="position: fixed; right: 20px; bottom: 170px; width: 340px; max-width: calc(100% - 40px); height: 440px; background: #FFFFFF; border-radius: 20px; box-shadow: 0 24px 60px rgba(0,0,0,.25); z-index: 35; display: flex; flex-direction: column; overflow: hidden">
<div style="background: #1F4E45; color: #FFFFFF; padding: 14px 16px; display: flex; gap: 10px; align-items: center"><span style="width: 36px; height: 36px; border-radius: 50%; background: #FFFFFF; color: #1F4E45; display: flex; align-items: center; justify-content: center; font-weight: 700">M</span><div style="flex: 1"><div style="font-weight: 700">Atendimento Maré</div><div style="font-size: 12px; opacity: .85">Online agora · responde em minutos</div></div><button type="button" aria-label="Fechar chat" onClick="{{ toggleChat }}" style="border: 0; background: rgba(255,255,255,.2); color: #FFFFFF; width: 32px; height: 32px; border-radius: 50%; cursor: pointer">×</button></div>
<div style="flex: 1; overflow: auto; padding: 14px; display: flex; flex-direction: column; gap: 8px; background: #FAF8F5">
<sc-for list="{{ myChat }}" as="m" hint-placeholder-count="1"><div class="mr-in" style="{{ m.s }}">{{ m.t }}</div></sc-for>
</div>
<div style="padding: 8px 10px 0; display: flex; gap: 6px; flex-wrap: wrap; background: #FFFFFF"><sc-for list="{{ quick }}" as="k" hint-placeholder-count="3"><button type="button" onClick="{{ k.send }}" style="border: 1px solid #CBDAD5; background: #E7EFEC; color: #1F4E45; border-radius: 999px; padding: 6px 10px; font: 600 12px 'DM Sans', sans-serif; cursor: pointer">{{ k.t }}</button></sc-for></div>
<div style="padding: 10px; display: flex; gap: 8px; background: #FFFFFF"><input class="mr-inp" type="text" aria-label="Mensagem" placeholder="Escreva sua mensagem" value="{{ chatText }}" onInput="{{ setChatText }}" onKeyDown="{{ chatKey }}"><button type="button" onClick="{{ sendChat }}" aria-label="Enviar" style="border: 0; border-radius: 10px; background: #1F4E45; color: #FFFFFF; width: 46px; cursor: pointer"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12l16-8-6 16-2-7z"></path></svg></button></div>
</div>
</sc-if>
<a href="{{ waLoja }}" aria-label="Falar no WhatsApp" style="position: fixed; right: 20px; bottom: 94px; width: 62px; height: 62px; border-radius: 50%; background: #22C55E; color: #FFFFFF; z-index: 36; box-shadow: 0 14px 30px rgba(34,197,94,.45); display: flex; align-items: center; justify-content: center"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"></path></svg></a>
<button type="button" onClick="{{ toggleChat }}" aria-label="Abrir atendimento" style="position: fixed; right: 20px; bottom: 20px; width: 62px; height: 62px; border-radius: 50%; border: 0; background: #1F4E45; color: #FFFFFF; cursor: pointer; z-index: 36; box-shadow: 0 14px 30px rgba(31,78,69,.4); display: flex; align-items: center; justify-content: center"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H8l-4 4z"></path></svg><sc-if value="{{ hasUnreadC }}" hint-placeholder-val="{{ false }}"><span class="mr-pop" style="position: absolute; top: -2px; right: -2px; width: 20px; height: 20px; border-radius: 50%; background: #B4532F; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center">{{ unreadC }}</span></sc-if></button>
</div>
</sc-if>

<sc-if value="{{ isConta }}" hint-placeholder-val="{{ false }}">
<div style="min-height: 860px; background: #FAF8F5; padding: 28px 5% 60px">
<div style="max-width: 1100px; margin: 0 auto">
<button type="button" onClick="{{ goShop }}" style="border: 0; background: none; color: #6B6F73; font: 600 14px 'DM Sans', sans-serif; cursor: pointer; padding: 0">← Voltar para a loja</button>
<sc-if value="{{ noCust }}" hint-placeholder-val="{{ true }}">
<div class="mr-in" style="max-width: 440px; margin: 30px auto 0; background: #FFFFFF; border-radius: 24px; padding: 32px; box-sizing: border-box; border: 1px solid #E9E4DC">
<h2 style="margin: 0; font-family: 'DM Serif Display', serif; font-weight: 400; font-size: 32px">{{ authTitle }}</h2>
<p style="margin: 6px 0 0; color: #6B6F73; font-size: 14px">Acompanhe pedidos, salve favoritos e peça trocas.</p>
<sc-if value="{{ regMode }}" hint-placeholder-val="{{ false }}"><label style="display: block; margin-top: 18px; font-size: 13px; font-weight: 700">Nome<input class="mr-inp" type="text" placeholder="Seu nome" value="{{ rName }}" onInput="{{ setRName }}" style="margin-top: 6px"></label></sc-if>
<label style="display: block; margin-top: 16px; font-size: 13px; font-weight: 700">E-mail<input class="mr-inp" type="email" value="{{ cuEmail }}" onInput="{{ setCuEmail }}" style="margin-top: 6px"></label>
<label style="display: block; margin-top: 14px; font-size: 13px; font-weight: 700">Senha<input class="mr-inp" type="password" value="{{ cuPass }}" onInput="{{ setCuPass }}" onKeyDown="{{ cuKey }}" style="margin-top: 6px"></label>
<sc-if value="{{ cuErr }}" hint-placeholder-val="{{ false }}"><p style="margin: 10px 0 0; color: #8F3E22; font-size: 13px">{{ cuErrTxt }}</p></sc-if>
<button type="button" onClick="{{ cuSubmit }}" style="margin-top: 20px; width: 100%; border: 0; border-radius: 999px; background: #1F4E45; color: #FFFFFF; padding: 15px; font: 700 16px 'DM Sans', sans-serif; cursor: pointer">{{ authBtn }}</button>
<button type="button" onClick="{{ toggleReg }}" style="margin-top: 10px; width: 100%; border: 0; background: none; color: #1F4E45; padding: 8px; font: 700 14px 'DM Sans', sans-serif; cursor: pointer">{{ authSwitch }}</button>
<div style="display: flex; gap: 8px; margin-top: 8px"><span style="flex: 1; text-align: center; border: 1.5px solid #DDD6CC; border-radius: 999px; padding: 10px; font-size: 13px; font-weight: 600; color: #4A4F54">Entrar com Google</span><span style="flex: 1; text-align: center; border: 1.5px solid #DDD6CC; border-radius: 999px; padding: 10px; font-size: 13px; font-weight: 600; color: #4A4F54">Entrar com Facebook</span></div>
<p style="margin: 14px 0 0; font-size: 12px; color: #8C9094; text-align: center">Demonstração: conta de teste já preenchida (cliente@mare.demo / 1234). Nada é enviado.</p>
</div>
</sc-if>
<sc-if value="{{ hasCust }}" hint-placeholder-val="{{ false }}">
<div class="mr-in" style="margin-top: 20px; display: flex; flex-wrap: wrap; gap: 20px; align-items: flex-start">
<aside style="flex: 1 1 220px; max-width: 280px; background: #FFFFFF; border: 1px solid #E9E4DC; border-radius: 20px; padding: 20px; box-sizing: border-box">
<div style="display: flex; gap: 12px; align-items: center"><span style="width: 48px; height: 48px; border-radius: 50%; background: #1F4E45; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 20px">{{ custIni }}</span><div><div style="font-weight: 700">{{ custName }}</div><div style="font-size: 13px; color: #6B6F73">{{ custEmail }}</div></div></div>
<div style="display: flex; flex-direction: column; gap: 4px; margin-top: 18px"><sc-for list="{{ accNav }}" as="n" hint-placeholder-count="4"><button type="button" onClick="{{ n.pick }}" style="{{ n.s }}"><span>{{ n.t }}</span><sc-if value="{{ n.hasBadge }}" hint-placeholder-val="{{ false }}"><span style="background: #B4532F; color: #FFFFFF; border-radius: 999px; padding: 1px 7px; font-size: 11px">{{ n.badge }}</span></sc-if></button></sc-for></div>
<button type="button" onClick="{{ cuLogout }}" style="margin-top: 12px; border: 0; background: none; color: #8F3E22; font: 600 14px 'DM Sans', sans-serif; cursor: pointer; padding: 8px 0">Sair da conta</button>
</aside>
<main style="flex: 999 1 520px; min-width: 0">
<sc-if value="{{ accOrders }}" hint-placeholder-val="{{ true }}"><div>
<h2 style="margin: 0; font-family: 'DM Serif Display', serif; font-weight: 400; font-size: 34px">Meus pedidos</h2>
<sc-if value="{{ noMyOrders }}" hint-placeholder-val="{{ false }}"><div style="margin-top: 16px; background: #FFFFFF; border: 1px solid #E9E4DC; border-radius: 18px; padding: 28px; text-align: center; color: #6B6F73">Você ainda não fez pedidos. <button type="button" onClick="{{ goShop }}" style="border: 0; background: none; color: #B4532F; font: 700 15px 'DM Sans', sans-serif; cursor: pointer">Ir às compras →</button></div></sc-if>
<div style="display: flex; flex-direction: column; gap: 14px; margin-top: 16px">
<sc-for list="{{ myOrders }}" as="o" hint-placeholder-count="1">
<div style="background: #FFFFFF; border: 1px solid #E9E4DC; border-radius: 18px; padding: 22px">
<div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: space-between; align-items: center"><div><div style="font-weight: 700; font-size: 18px">Pedido #{{ o.id }}</div><div style="font-size: 13px; color: #6B6F73">{{ o.hora }} · {{ o.itensTxt }} · {{ o.pag }}</div></div><div style="font-weight: 700; font-size: 18px">{{ o.totalTxt }}</div></div>
<div style="display: flex; margin-top: 20px"><sc-for list="{{ o.steps }}" as="st" hint-placeholder-count="4"><div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; position: relative"><div style="{{ st.line }}"></div><span style="{{ st.dot }}">{{ st.k }}</span><span style="{{ st.lab }}">{{ st.t }}</span></div></sc-for></div>
<div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 18px; align-items: center">
<sc-if value="{{ o.canTroca }}" hint-placeholder-val="{{ false }}"><button type="button" onClick="{{ o.troca }}" style="border: 1.5px solid #16191C; background: #FFFFFF; border-radius: 999px; padding: 10px 16px; font: 700 14px 'DM Sans', sans-serif; cursor: pointer">Solicitar troca</button></sc-if>
<sc-if value="{{ o.trocaPedida }}" hint-placeholder-val="{{ false }}"><span style="font-size: 14px; font-weight: 700; color: #1F4E45">✓ Troca solicitada: a loja vai responder no chat</span></sc-if>
<a href="{{ o.wa }}" style="color: #15803D; font-weight: 700; font-size: 14px; text-decoration: none">Falar sobre este pedido no WhatsApp →</a>
</div>
<p style="margin: 12px 0 0; font-size: 12px; color: #8C9094">Dica: no “Painel do lojista”, avance o status deste pedido e volte aqui para ver o rastreio mudar.</p>
</div>
</sc-for>
</div>
</div></sc-if>
<sc-if value="{{ accFavs }}" hint-placeholder-val="{{ false }}"><div>
<h2 style="margin: 0; font-family: 'DM Serif Display', serif; font-weight: 400; font-size: 34px">Favoritos</h2>
<sc-if value="{{ noFavs }}" hint-placeholder-val="{{ false }}"><p style="color: #6B6F73">Toque no coração dos produtos para salvar aqui.</p></sc-if>
<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 14px; margin-top: 16px"><sc-for list="{{ favList }}" as="p" hint-placeholder-count="0"><div style="background: #FFFFFF; border: 1px solid #E9E4DC; border-radius: 16px; overflow: hidden"><div style="height: 140px; background: {{ p.bg }}; display: flex; align-items: center; justify-content: center"><svg width="100" height="100" viewBox="0 0 100 100" aria-hidden="true"><path d="{{ p.shape }}" fill="{{ p.color }}"></path></svg></div><div style="padding: 14px"><div style="font-weight: 700">{{ p.name }}</div><div style="color: #B4532F; font-weight: 700; margin-top: 2px">{{ p.priceTxt }}</div><button type="button" onClick="{{ p.quick }}" style="margin-top: 10px; width: 100%; border: 0; border-radius: 999px; background: #16191C; color: #FFFFFF; padding: 10px; font: 700 13px 'DM Sans', sans-serif; cursor: pointer">Adicionar à sacola</button></div></div></sc-for></div>
</div></sc-if>
<sc-if value="{{ accData }}" hint-placeholder-val="{{ false }}"><div style="background: #FFFFFF; border: 1px solid #E9E4DC; border-radius: 18px; padding: 24px; max-width: 560px">
<h2 style="margin: 0; font-family: 'DM Serif Display', serif; font-weight: 400; font-size: 34px">Meus dados</h2>
<label style="display: block; margin-top: 16px; font-size: 13px; font-weight: 700">Nome<input class="mr-inp" type="text" value="{{ custName }}" onInput="{{ setCustName }}" style="margin-top: 6px"></label>
<label style="display: block; margin-top: 12px; font-size: 13px; font-weight: 700">Bairro de entrega<input class="mr-inp" type="text" value="{{ custBairro }}" onInput="{{ setCustBairro }}" style="margin-top: 6px"></label>
<label style="display: block; margin-top: 12px; font-size: 13px; font-weight: 700">WhatsApp<input class="mr-inp" type="tel" value="{{ custTel }}" onInput="{{ setCustTel }}" style="margin-top: 6px"></label>
<label style="display: flex; gap: 10px; align-items: center; margin-top: 14px; font-size: 14px"><input type="checkbox" checked="{{ custNews }}" onChange="{{ toggleNews }}" style="width: 18px; height: 18px; accent-color: #1F4E45">Quero receber novidades e cupons pelo WhatsApp</label>
<p style="margin: 14px 0 0; font-size: 13px; color: #1F4E45; font-weight: 600">Seus dados ficam salvos e preenchem o checkout automaticamente.</p>
</div></sc-if>
</main>
</div>
</sc-if>
</div>
</div>
</sc-if>

<sc-if value="{{ isLogin }}" hint-placeholder-val="{{ false }}">
<div style="min-height: 820px; display: flex; align-items: center; justify-content: center; padding: 40px 5%; background: #16191C">
<div class="mr-in" style="width: 100%; max-width: 420px; background: #FFFFFF; border-radius: 24px; padding: 34px; box-sizing: border-box">
<div style="display: flex; gap: 10px; align-items: center"><svg width="40" height="40" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#1F4E45"></circle><path d="M8 28c4-4 8-4 12 0s8 4 12 0 6-4 8-2" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"></path><path d="M10 20c3-3 6-3 9 0s6 3 9 0" stroke="#D8B26E" stroke-width="3" fill="none" stroke-linecap="round"></path></svg><div><div style="font-family: 'DM Serif Display', serif; font-size: 26px; line-height: 1">maré</div><div style="font-size: 12px; color: #6B6F73">Painel do lojista</div></div></div>
<h2 style="margin: 26px 0 0; font-size: 24px">Entrar no painel</h2>
<p style="margin: 6px 0 0; color: #6B6F73; font-size: 14px">Acesso de demonstração já preenchido.</p>
<label style="display: block; margin-top: 20px; font-size: 13px; font-weight: 700">E-mail<input class="mr-inp" type="email" value="{{ lEmail }}" onInput="{{ setLEmail }}" style="margin-top: 6px"></label>
<label style="display: block; margin-top: 14px; font-size: 13px; font-weight: 700">Senha<input class="mr-inp" type="password" value="{{ lPass }}" onInput="{{ setLPass }}" onKeyDown="{{ loginKey }}" style="margin-top: 6px"></label>
<sc-if value="{{ loginErr }}" hint-placeholder-val="{{ false }}"><p style="margin: 10px 0 0; color: #8F3E22; font-size: 13px">E-mail ou senha incorretos. Use admin@mare.demo e demo123.</p></sc-if>
<button type="button" onClick="{{ doLogin }}" style="margin-top: 20px; width: 100%; border: 0; border-radius: 12px; background: #B4532F; color: #FFFFFF; padding: 15px; font: 700 16px 'DM Sans', sans-serif; cursor: pointer">{{ loginBtn }}</button>
<button type="button" onClick="{{ goShop }}" style="margin-top: 10px; width: 100%; border: 0; background: none; color: #6B6F73; padding: 8px; font: 600 14px 'DM Sans', sans-serif; cursor: pointer">← Voltar para a loja</button>
<p style="margin: 16px 0 0; font-size: 12px; color: #8C9094; text-align: center">Ambiente de demonstração: nada é enviado para fora desta página.</p>
</div>
</div>
</sc-if>

<sc-if value="{{ isAdmin }}" hint-placeholder-val="{{ false }}">
<div style="display: flex; flex-wrap: wrap; min-height: 860px; background: #F3F2EF">
<aside style="flex: 1 1 220px; max-width: 260px; background: #16191C; color: #FFFFFF; padding: 22px 16px; box-sizing: border-box; display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; gap: 10px; align-items: center; padding: 0 8px 18px"><svg width="34" height="34" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#1F4E45"></circle><path d="M8 28c4-4 8-4 12 0s8 4 12 0 6-4 8-2" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"></path></svg><div><div style="font-family: 'DM Serif Display', serif; font-size: 22px; line-height: 1">maré</div><div style="font-size: 11px; color: #A3A7AB">Painel do lojista</div></div></div>
<sc-for list="{{ nav }}" as="n" hint-placeholder-count="4"><button type="button" onClick="{{ n.pick }}" style="{{ n.s }}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ n.icon }}"></path></svg><span style="flex: 1; text-align: left">{{ n.t }}</span><sc-if value="{{ n.hasBadge }}" hint-placeholder-val="{{ false }}"><span style="background: #B4532F; border-radius: 999px; padding: 1px 7px; font-size: 11px; font-weight: 700">{{ n.badge }}</span></sc-if></button></sc-for>
<div style="flex: 1"></div>
<button type="button" onClick="{{ goShop }}" style="display: flex; gap: 10px; align-items: center; background: #2A2F33; border: 0; color: #FFFFFF; border-radius: 10px; padding: 12px; font: 600 14px 'DM Sans', sans-serif; cursor: pointer">↗ Ver loja</button>
<button type="button" onClick="{{ logout }}" style="background: none; border: 0; color: #A3A7AB; padding: 10px; font: 600 14px 'DM Sans', sans-serif; cursor: pointer; text-align: left">Sair</button>
</aside>
<main style="flex: 999 1 560px; min-width: 0; padding: 28px 3%; box-sizing: border-box">
<div style="display: flex; flex-wrap: wrap; gap: 12px; justify-content: space-between; align-items: center"><div><p style="margin: 0; color: #6B6F73; font-size: 14px">Olá, Admin 👋</p><h1 style="margin: 4px 0 0; font-size: clamp(26px, 6cqw, 32px)">{{ adminTitle }}</h1></div><span style="background: #FFFFFF; border: 1px solid #DDD6CC; border-radius: 999px; padding: 8px 14px; font-size: 13px; color: #4A4F54">Hoje · dados de demonstração</span></div>

<sc-if value="{{ tabDash }}" hint-placeholder-val="{{ true }}">
<div class="mr-in">
<div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: space-between; align-items: center; margin-top: 18px">
<div style="display: inline-flex; background: #FFFFFF; border-radius: 12px; padding: 4px; gap: 2px"><sc-for list="{{ periods }}" as="p" hint-placeholder-count="3"><button type="button" onClick="{{ p.pick }}" style="{{ p.s }}">{{ p.t }}</button></sc-for></div>
<span style="display: inline-flex; gap: 8px; align-items: center; background: #FFFFFF; border-radius: 999px; padding: 8px 14px; font-size: 13px; font-weight: 700"><span class="mr-pulse" style="width: 9px; height: 9px; border-radius: 50%; background: #22C55E"></span>{{ liveNow }} pessoas na loja agora</span>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 14px; margin-top: 14px">
<sc-for list="{{ kpis }}" as="k" hint-placeholder-count="4"><div style="background: #FFFFFF; border-radius: 16px; padding: 18px"><div style="display: flex; justify-content: space-between; align-items: center; color: #6B6F73; font-size: 13px">{{ k.l }}<span style="{{ k.deltaS }}">{{ k.delta }}</span></div><div style="font-size: 28px; font-weight: 700; margin-top: 6px">{{ k.v }}</div>
<div style="display: flex; gap: 3px; align-items: flex-end; height: 28px; margin-top: 8px"><sc-for list="{{ k.spark }}" as="b" hint-placeholder-count="10"><span style="{{ b.s }}"></span></sc-for></div></div></sc-for>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 14px; margin-top: 14px">
<div style="flex: 2 1 420px; min-width: 0; background: #FFFFFF; border-radius: 16px; padding: 20px">
<div style="display: flex; justify-content: space-between; align-items: baseline; gap: 10px"><div style="font-weight: 700">Faturamento · {{ perLabel }}</div><div style="font-size: 13px; color: #6B6F73">Passe o mouse nas barras</div></div>
<div style="font-size: 30px; font-weight: 700; margin-top: 4px">{{ perTotal }}</div>
<div style="position: relative; height: 210px; display: flex; gap: 8px; align-items: flex-end; margin-top: 16px; border-bottom: 1px solid #E9E4DC">
<sc-for list="{{ chart }}" as="c" hint-placeholder-count="7"><div onMouseEnter="{{ c.enter }}" onMouseLeave="{{ c.leave }}" style="flex: 1; height: 100%; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; position: relative; cursor: default">
<sc-if value="{{ c.tip }}" hint-placeholder-val="{{ false }}"><div class="mr-in" style="position: absolute; bottom: {{ c.tipB }}px; background: #16191C; color: #FFFFFF; border-radius: 8px; padding: 6px 9px; font-size: 12px; white-space: nowrap; z-index: 2"><strong>{{ c.v }}</strong><br>{{ c.o }} pedidos</div></sc-if>
<div style="{{ c.s }}"></div></div></sc-for>
</div>
<div style="display: flex; gap: 8px; margin-top: 8px"><sc-for list="{{ chart }}" as="c" hint-placeholder-count="7"><span style="flex: 1; text-align: center; font-size: 11px; color: #6B6F73">{{ c.d }}</span></sc-for></div>
</div>
<div style="flex: 1 1 260px; min-width: 0; display: flex; flex-direction: column; gap: 14px">
<div style="background: #FFFFFF; border-radius: 16px; padding: 20px; display: flex; gap: 18px; align-items: center">
<div style="width: 110px; height: 110px; border-radius: 50%; background: {{ goalBg }}; display: flex; align-items: center; justify-content: center; flex: 0 0 auto"><div style="width: 84px; height: 84px; border-radius: 50%; background: #FFFFFF; display: flex; flex-direction: column; align-items: center; justify-content: center"><span style="font-size: 22px; font-weight: 700">{{ goalPct }}%</span><span style="font-size: 10px; color: #6B6F73">da meta</span></div></div>
<div><div style="font-weight: 700">Meta do mês</div><div style="font-size: 13px; color: #6B6F73; margin-top: 4px">{{ goalTxt }}</div><div style="font-size: 13px; color: #1F4E45; font-weight: 700; margin-top: 6px">{{ goalLeft }}</div></div>
</div>
<div style="background: #FFFFFF; border-radius: 16px; padding: 20px">
<div style="font-weight: 700">Formas de pagamento</div>
<div style="display: flex; height: 14px; border-radius: 7px; overflow: hidden; margin-top: 14px"><sc-for list="{{ payMix }}" as="m" hint-placeholder-count="3"><span style="{{ m.bar }}"></span></sc-for></div>
<div style="display: flex; flex-direction: column; gap: 8px; margin-top: 12px"><sc-for list="{{ payMix }}" as="m" hint-placeholder-count="3"><div style="display: flex; justify-content: space-between; align-items: center; font-size: 13px"><span style="display: inline-flex; gap: 8px; align-items: center"><span style="{{ m.dot }}"></span>{{ m.t }}</span><strong>{{ m.pct }}%</strong></div></sc-for></div>
</div>
</div>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 14px; margin-top: 14px">
<div style="flex: 1 1 320px; min-width: 0; background: #FFFFFF; border-radius: 16px; padding: 20px">
<div style="font-weight: 700">Funil de vendas · {{ perLabel }}</div>
<div style="display: flex; flex-direction: column; gap: 10px; margin-top: 14px"><sc-for list="{{ funnel }}" as="f" hint-placeholder-count="4"><div><div style="display: flex; justify-content: space-between; font-size: 13px"><span>{{ f.t }}</span><span><strong>{{ f.v }}</strong> <span style="color: #6B6F73">{{ f.pct }}</span></span></div><div style="height: 10px; border-radius: 5px; background: #F1EDE6; margin-top: 5px; overflow: hidden"><div style="{{ f.bar }}"></div></div></div></sc-for></div>
</div>
<div style="flex: 1 1 320px; min-width: 0; background: #FFFFFF; border-radius: 16px; padding: 20px">
<div style="display: flex; justify-content: space-between; align-items: center"><div style="font-weight: 700">Alertas</div><span style="font-size: 12px; font-weight: 700; color: #8F3E22; background: #F6E5DE; border-radius: 999px; padding: 3px 9px">{{ alertCount }}</span></div>
<div style="display: flex; flex-direction: column; gap: 10px; margin-top: 12px"><sc-for list="{{ alerts }}" as="a" hint-placeholder-count="3"><div class="mr-in" style="display: flex; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 12px; background: {{ a.bg }}"><span style="color: {{ a.c }}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ a.icon }}"></path></svg></span><span style="flex: 1; font-size: 13px; font-weight: 600">{{ a.t }}</span><button type="button" onClick="{{ a.act }}" style="border: 0; border-radius: 8px; background: #16191C; color: #FFFFFF; padding: 7px 10px; font: 700 12px 'DM Sans', sans-serif; cursor: pointer">{{ a.btn }}</button></div></sc-for>
<sc-if value="{{ noAlerts }}" hint-placeholder-val="{{ false }}"><p style="margin: 0; font-size: 13px; color: #1F4E45; font-weight: 700">✓ Tudo em ordem por aqui.</p></sc-if></div>
</div>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 14px; margin-top: 14px">
<div style="flex: 1 1 260px; min-width: 0; background: #FFFFFF; border-radius: 16px; padding: 20px"><div style="font-weight: 700">Mais vendidos</div>
<div style="display: flex; flex-direction: column; gap: 12px; margin-top: 14px"><sc-for list="{{ tops }}" as="t" hint-placeholder-count="3"><div style="display: flex; gap: 10px; align-items: center"><div style="width: 40px; height: 40px; border-radius: 10px; background: {{ t.bg }}; display: flex; align-items: center; justify-content: center"><svg width="30" height="30" viewBox="0 0 100 100" aria-hidden="true"><path d="{{ t.shape }}" fill="{{ t.color }}"></path></svg></div><div style="flex: 1; min-width: 0"><div style="font-weight: 600; font-size: 14px">{{ t.name }}</div><div style="height: 6px; border-radius: 3px; background: #F1EDE6; margin-top: 5px; overflow: hidden"><div style="{{ t.bar }}"></div></div></div><div style="font-size: 13px; color: #6B6F73">{{ t.n }} un.</div></div></sc-for></div></div>
<div style="flex: 2 1 420px; min-width: 0; background: #FFFFFF; border-radius: 16px; padding: 20px"><div style="display: flex; justify-content: space-between; align-items: center"><div style="font-weight: 700">Últimos pedidos</div><button type="button" onClick="{{ goOrders }}" style="border: 0; background: none; color: #B4532F; font: 700 14px 'DM Sans', sans-serif; cursor: pointer">Ver todos →</button></div>
<div style="display: flex; flex-direction: column; margin-top: 8px"><sc-for list="{{ recent }}" as="o" hint-placeholder-count="3"><div class="mr-row" style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center; padding: 12px 8px; border-top: 1px solid #EEEAE4"><span style="font-weight: 700; min-width: 64px">#{{ o.id }}</span><span style="flex: 1; min-width: 120px">{{ o.cliente }}</span><span style="color: #6B6F73; font-size: 13px">{{ o.pag }}</span><span style="font-weight: 700; min-width: 90px; text-align: right">{{ o.totalTxt }}</span><span style="{{ o.pill }}">{{ o.status }}</span></div></sc-for></div></div>
</div>
</div>
</sc-if>

<sc-if value="{{ tabOrders }}" hint-placeholder-val="{{ false }}">
<div class="mr-in" style="margin-top: 22px">
<div style="display: flex; gap: 8px; flex-wrap: wrap"><sc-for list="{{ oFilters }}" as="f" hint-placeholder-count="5"><button type="button" onClick="{{ f.pick }}" style="{{ f.s }}">{{ f.t }}</button></sc-for></div>
<div style="background: #FFFFFF; border-radius: 16px; margin-top: 14px; overflow-x: auto">
<sc-for list="{{ orderRows }}" as="o" hint-placeholder-count="4">
<div class="mr-row" style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center; padding: 16px 18px; border-bottom: 1px solid #EEEAE4">
<div style="min-width: 70px"><div style="font-weight: 700">#{{ o.id }}</div><div style="font-size: 12px; color: #6B6F73">{{ o.hora }}</div></div>
<div style="flex: 1; min-width: 160px"><div style="font-weight: 600">{{ o.cliente }}</div><div style="font-size: 13px; color: #6B6F73">{{ o.itensTxt }} · {{ o.bairro }}</div></div>
<div style="font-size: 13px; color: #4A4F54; min-width: 70px">{{ o.pag }}</div>
<div style="font-weight: 700; min-width: 90px">{{ o.totalTxt }}</div>
<span style="{{ o.pill }}">{{ o.status }}</span>
<sc-if value="{{ o.canNext }}" hint-placeholder-val="{{ true }}"><button type="button" onClick="{{ o.next }}" style="border: 0; border-radius: 999px; background: #16191C; color: #FFFFFF; padding: 9px 14px; font: 700 13px 'DM Sans', sans-serif; cursor: pointer">{{ o.nextTxt }}</button></sc-if>
</div>
</sc-for>
<sc-if value="{{ noOrders }}" hint-placeholder-val="{{ false }}"><p style="margin: 0; padding: 30px; text-align: center; color: #6B6F73">Nenhum pedido neste status.</p></sc-if>
</div>
</div>
</sc-if>

<sc-if value="{{ tabProducts }}" hint-placeholder-val="{{ false }}">
<div class="mr-in" style="margin-top: 22px; display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start">
<div style="flex: 2 1 460px; min-width: 0; background: #FFFFFF; border-radius: 16px; overflow: hidden">
<sc-for list="{{ prodRows }}" as="p" hint-placeholder-count="8">
<div class="mr-row" style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center; padding: 12px 16px; border-bottom: 1px solid #EEEAE4; opacity: {{ p.op }}">
<div style="width: 48px; height: 48px; border-radius: 10px; background: {{ p.bg }}; display: flex; align-items: center; justify-content: center"><svg width="36" height="36" viewBox="0 0 100 100" aria-hidden="true"><path d="{{ p.shape }}" fill="{{ p.color }}"></path></svg></div>
<div style="flex: 1; min-width: 140px"><div style="font-weight: 700">{{ p.name }}</div><div style="font-size: 13px; color: #6B6F73">{{ p.cat }} · {{ p.priceTxt }}</div></div>
<div style="display: flex; align-items: center; gap: 6px; font-size: 13px"><span style="color: #6B6F73">Estoque</span><button type="button" aria-label="Diminuir estoque" onClick="{{ p.sDec }}" style="width: 30px; height: 30px; border-radius: 8px; border: 1px solid #DDD6CC; background: #FFFFFF; cursor: pointer">−</button><span style="{{ p.stockS }}">{{ p.stock }}</span><button type="button" aria-label="Aumentar estoque" onClick="{{ p.sInc }}" style="width: 30px; height: 30px; border-radius: 8px; border: 1px solid #DDD6CC; background: #FFFFFF; cursor: pointer">+</button></div>
<button type="button" onClick="{{ p.toggle }}" aria-label="Ativar ou pausar produto" style="{{ p.tg }}"><span style="{{ p.knob }}"></span></button>
</div>
</sc-for>
</div>
<div style="flex: 1 1 260px; min-width: 0; background: #FFFFFF; border-radius: 16px; padding: 20px; display: flex; flex-direction: column; gap: 10px">
<div style="font-weight: 700; font-size: 17px">Cadastrar produto</div>
<label style="font-size: 13px; font-weight: 700">Nome<input class="mr-inp" type="text" placeholder="Ex.: Saia Plissada" value="{{ npName }}" onInput="{{ setNpName }}" style="margin-top: 6px"></label>
<label style="font-size: 13px; font-weight: 700">Preço (R$)<input class="mr-inp" type="number" min="1" placeholder="129" value="{{ npPrice }}" onInput="{{ setNpPrice }}" style="margin-top: 6px"></label>
<div style="font-size: 13px; font-weight: 700">Tipo</div>
<div style="display: flex; gap: 6px; flex-wrap: wrap"><sc-for list="{{ npTypes }}" as="t" hint-placeholder-count="6"><button type="button" onClick="{{ t.pick }}" style="{{ t.s }}">{{ t.t }}</button></sc-for></div>
<div style="font-size: 13px; font-weight: 700">Cor</div>
<div style="display: flex; gap: 8px; flex-wrap: wrap"><sc-for list="{{ npColors }}" as="c" hint-placeholder-count="6"><button type="button" aria-label="{{ c.c }}" onClick="{{ c.pick }}" style="{{ c.s }}"></button></sc-for></div>
<div style="height: 120px; border-radius: 12px; background: #F1EDE6; display: flex; align-items: center; justify-content: center"><svg width="90" height="90" viewBox="0 0 100 100" aria-hidden="true"><path d="{{ npPreview.shape }}" fill="{{ npPreview.color }}"></path></svg></div>
<sc-if value="{{ npErr }}" hint-placeholder-val="{{ false }}"><p style="margin: 0; color: #8F3E22; font-size: 13px">Informe nome e preço.</p></sc-if>
<sc-if value="{{ npOk }}" hint-placeholder-val="{{ false }}"><p class="mr-in" style="margin: 0; color: #1F4E45; font-size: 13px; font-weight: 700">Produto publicado na loja! ✓</p></sc-if>
<button type="button" onClick="{{ addProduct }}" style="border: 0; border-radius: 10px; background: #B4532F; color: #FFFFFF; padding: 13px; font: 700 15px 'DM Sans', sans-serif; cursor: pointer">Publicar na loja</button>
</div>
</div>
</sc-if>

<sc-if value="{{ tabMsgs }}" hint-placeholder-val="{{ false }}">
<div class="mr-in" style="margin-top: 22px; display: flex; flex-wrap: wrap; gap: 0; background: #FFFFFF; border-radius: 16px; overflow: hidden; min-height: 480px">
<div style="flex: 1 1 220px; max-width: 300px; border-right: 1px solid #EEEAE4">
<sc-for list="{{ convs }}" as="c" hint-placeholder-count="3"><button type="button" onClick="{{ c.pick }}" style="{{ c.s }}"><span style="width: 38px; height: 38px; border-radius: 50%; background: {{ c.av }}; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-weight: 700; flex: 0 0 auto">{{ c.ini }}</span><span style="flex: 1; min-width: 0; text-align: left"><span style="display: block; font-weight: 700">{{ c.name }}</span><span style="display: block; font-size: 12px; color: #6B6F73; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{ c.last }}</span></span><sc-if value="{{ c.unread }}" hint-placeholder-val="{{ false }}"><span style="width: 10px; height: 10px; border-radius: 50%; background: #B4532F"></span></sc-if></button></sc-for>
</div>
<div style="flex: 2 1 320px; min-width: 0; display: flex; flex-direction: column">
<div style="padding: 14px 18px; border-bottom: 1px solid #EEEAE4; font-weight: 700">{{ convName }}</div>
<div style="flex: 1; padding: 16px; display: flex; flex-direction: column; gap: 8px; background: #FAF8F5; min-height: 300px">
<sc-for list="{{ convMsgs }}" as="m" hint-placeholder-count="3"><div class="mr-in" style="{{ m.s }}">{{ m.t }}</div></sc-for>
</div>
<div style="padding: 12px; display: flex; gap: 8px; border-top: 1px solid #EEEAE4"><input class="mr-inp" type="text" aria-label="Resposta" placeholder="Responder cliente..." value="{{ replyText }}" onInput="{{ setReply }}" onKeyDown="{{ replyKey }}"><button type="button" onClick="{{ sendReply }}" style="border: 0; border-radius: 10px; background: #1F4E45; color: #FFFFFF; padding: 0 18px; font: 700 14px 'DM Sans', sans-serif; cursor: pointer">Enviar</button></div>
<p style="margin: 0; padding: 0 14px 12px; font-size: 12px; color: #6B6F73">Dica: a resposta aparece no chat da loja. Clique em “Loja” no topo para ver.</p>
</div>
</div>
</sc-if>
</main>
</div>
</sc-if>
</div>
`,
  cls: class extends DCLogic {
  constructor(p) {
    super(p);
    const SH = {
      shirt: 'M30 15 L42 10 Q50 18 58 10 L70 15 L88 30 L78 42 L70 36 L70 90 L30 90 L30 36 L22 42 L12 30 Z',
      dress: 'M40 8 L44 8 L46 20 L54 20 L56 8 L60 8 L62 30 L82 92 L18 92 L38 30 Z',
      bag: 'M18 40 L82 40 L76 90 L24 90 Z M34 40 Q34 14 50 14 Q66 14 66 40 L60 40 Q60 21 50 21 Q40 21 40 40 Z',
      shoe: 'M8 62 Q10 46 28 46 L44 38 Q58 52 80 54 Q94 56 94 70 L94 76 L8 76 Z',
      shorts: 'M20 22 L80 22 L86 82 L56 82 L50 46 L44 82 L14 82 Z',
      cap: 'M14 62 Q14 26 50 26 Q86 26 86 62 Z M50 58 L96 64 L96 72 L50 68 Z'
    };
    const DT = { shirt: 'M42 10 Q50 22 58 10', dress: 'M38 30 L62 30', bag: 'M26 56 L74 56', shoe: 'M30 62 L44 62 M10 70 L94 70', shorts: 'M20 32 L80 32', cap: 'M50 26 L50 30' };
    this.SH = SH; this.DT = DT;
    this.state = {
      view: 'shop', tab: 'dash', cat: 'Todos', sort: 0, q: '', gen: 'all', per: 1, hb: -1, inst: 3, goal: 30000,
      products: [
        { id: 1, g: 'F', r: 4.9, rn: 214, name: 'Vestido Midi Linho', cat: 'Roupas', type: 'dress', price: 229.9, old: 279.9, color: '#D8B26E', bg: '#FBF1DA', stock: 6, active: true, tag: 'Mais vendido', desc: 'Linho leve com alças finas e caimento fluido. Forro em algodão.' },
        { id: 2, g: 'U', r: 4.8, rn: 132, name: 'Camisa Linho Areia', cat: 'Roupas', type: 'shirt', price: 159.9, color: '#D8C3A5', bg: '#F5EEE4', stock: 14, active: true, tag: 'Novo', desc: 'Camisa unissex em linho, ideal para dias quentes.' },
        { id: 3, g: 'F', r: 4.7, rn: 88, name: 'Bolsa de Palha', cat: 'Acessórios', type: 'bag', price: 139.9, color: '#C9A66B', bg: '#F6EBD6', stock: 3, active: true, tag: '', desc: 'Trançada à mão, com forro interno e alça reforçada.' },
        { id: 4, g: 'U', r: 4.8, rn: 301, name: 'Tênis Casual Off', cat: 'Calçados', type: 'shoe', price: 249.9, old: 299.9, color: '#F4F1EA', bg: '#E8EEF0', stock: 9, active: true, tag: '-17%', desc: 'Couro sintético macio com palmilha anatômica.' },
        { id: 5, g: 'F', r: 4.6, rn: 57, name: 'Short Alfaiataria', cat: 'Roupas', type: 'shorts', price: 119.9, color: '#1F4E45', bg: '#E2F2EF', stock: 11, active: true, tag: '', desc: 'Cintura alta, bolsos laterais e tecido que não amassa.' },
        { id: 6, g: 'U', r: 4.7, rn: 64, name: 'Boné Maré', cat: 'Acessórios', type: 'cap', price: 79.9, color: '#264653', bg: '#E3EAEC', stock: 20, active: true, tag: '', desc: 'Aba curva e ajuste traseiro. Bordado exclusivo.' },
        { id: 7, g: 'U', r: 4.5, rn: 149, name: 'Camiseta Coral', cat: 'Roupas', type: 'shirt', price: 89.9, color: '#B4532F', bg: '#FCE8E2', stock: 2, active: true, tag: '', desc: 'Algodão peruano com toque macio e gola reforçada.' },
        { id: 8, g: 'F', r: 4.9, rn: 73, name: 'Vestido Mar Profundo', cat: 'Roupas', type: 'dress', price: 199.9, color: '#264653', bg: '#E1E8EA', stock: 7, active: true, tag: 'Novo', desc: 'Viscose com estampa lisa e amarração na cintura.' },
        { id: 9, g: 'M', r: 4.8, rn: 96, name: 'Camisa Polo Piquet', cat: 'Roupas', type: 'shirt', price: 139.9, color: '#1E3A5F', bg: '#E3E9F0', stock: 12, active: true, tag: 'Novo', desc: 'Piquet de algodão com gola estruturada e caimento regular.' },
        { id: 10, g: 'M', r: 4.7, rn: 61, name: 'Bermuda Sarja Areia', cat: 'Roupas', type: 'shorts', price: 149.9, old: 179.9, color: '#B39B78', bg: '#F1ECE3', stock: 8, active: true, tag: '-17%', desc: 'Sarja com elastano, bolsos faca e barra italiana.' },
        { id: 11, g: 'M', r: 4.9, rn: 118, name: 'Tênis Runner Grafite', cat: 'Calçados', type: 'shoe', price: 299.9, color: '#3A3F44', bg: '#E6E7E8', stock: 3, active: true, tag: 'Mais vendido', desc: 'Solado leve com amortecimento e cabedal respirável.' },
        { id: 12, g: 'F', r: 4.8, rn: 45, name: 'Saia Midi Terracota', cat: 'Roupas', type: 'dress', price: 169.9, color: '#B4532F', bg: '#F6E5DE', stock: 9, active: true, tag: '', desc: 'Saia fluida em viscose com cós de elástico embutido.' },
        { id: 13, g: 'U', r: 4.6, rn: 39, name: 'Mochila Urbana', cat: 'Acessórios', type: 'bag', price: 189.9, color: '#2A2F33', bg: '#E4E5E6', stock: 6, active: true, tag: '', desc: 'Lona impermeável, compartimento para notebook de 15”.' },
        { id: 14, g: 'M', r: 4.7, rn: 52, name: 'Camisa Linho Oliva', cat: 'Roupas', type: 'shirt', price: 179.9, color: '#5B6B4E', bg: '#E8ECE3', stock: 10, active: true, tag: '', desc: 'Linho puro com botões de coco e modelagem slim.' }
      ],
      cart: [], cartOpen: false, detail: 0, dSize: 'M', dQty: 1,
      coupon: '', couponOn: false, couponMsg: '', cName: '', cBairro: '', pay: 0, checkoutErr: false, done: null,
      orders: [
        { id: 1039, cliente: 'Pedro H.', bairro: 'Centro', itens: 1, total: 299.9, pag: 'Cartão 3x', status: 3, hora: '08:40' },
        { id: 1040, cliente: 'Juliana M.', bairro: 'Setor Bueno', itens: 2, total: 389.8, pag: 'Pix', status: 2, hora: '09:12' },
        { id: 1041, cliente: 'Rafael T.', bairro: 'Jardim Goiás', itens: 1, total: 249.9, pag: 'Cartão 2x', status: 1, hora: '10:47' },
        { id: 1042, cliente: 'Camila R.', bairro: 'Setor Marista', itens: 3, total: 448.7, pag: 'Pix', status: 0, hora: '11:30' }
      ],
      oFilter: -1, sold: { 1: 12, 4: 9, 2: 7 },
      convs: [
        { id: 'visit', name: 'Você (visitante)', av: '#B4532F', msgs: [{ f: 'bot', t: 'Oi! 👋 Sou o atendimento da Maré. Como posso ajudar?' }], unreadA: false, unreadC: 0 },
        { id: 'c1', name: 'Fernanda L.', av: '#1F4E45', msgs: [{ f: 'c', t: 'O vestido midi veste bem quem usa 40?' }], unreadA: true, unreadC: 0 },
        { id: 'c2', name: 'Bruno S.', av: '#264653', msgs: [{ f: 'c', t: 'Vocês entregam em Anápolis?' }, { f: 'a', t: 'Entregamos sim, Bruno! Prazo de 2 dias úteis.' }], unreadA: false, unreadC: 0 }
      ],
      conv: 'c1', chatOpen: false, chatText: '', replyText: '',
      lEmail: 'admin@mare.demo', lPass: 'demo123', loginErr: false, logged: false,
      npName: '', npPrice: '', npType: 'shirt', npColor: '#B4532F', npErr: false, npOk: false,
      rx: 0, ry: 0, cust: null, cuEmail: 'cliente@mare.demo', cuPass: '1234', cuErr: '', reg: false, rName: '', acc: 'orders', favs: [3]
    };
  }
  qr() {
    if (this._qr) return this._qr; let d = ''; let seed = 7;
    const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    const finder = (x, y) => { d += 'M' + x + ' ' + y + 'h7v7h-7zM' + (x + 1) + ' ' + (y + 1) + 'v5h5v-5zM' + (x + 2) + ' ' + (y + 2) + 'h3v3h-3z'; };
    finder(0, 0); finder(14, 0); finder(0, 14);
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) { if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) continue; if (rnd() > 0.52) d += 'M' + x + ' ' + y + 'h1v1h-1z'; }
    this._qr = d; return d;
  }
  updConv(id, fn) { this.setState({ convs: this.state.convs.map((c) => c.id === id ? fn(Object.assign({}, c)) : c) }); }
  sendVisitor(text) {
    const t = (text || '').trim(); if (!t) return;
    const low = t.toLowerCase();
    let bot = 'Recebemos sua mensagem! Um atendente vai responder em instantes. 😊';
    if (low.indexOf('prazo') >= 0 || low.indexOf('entrega') >= 0) bot = 'Entregamos em até 2 dias úteis na região, e o frete é grátis acima de R$ 199. 🚚';
    else if (low.indexOf('troca') >= 0) bot = 'A primeira troca é grátis em até 30 dias, direto pelo site. 💚';
    else if (low.indexOf('cupom') >= 0 || low.indexOf('desconto') >= 0) bot = 'Use o cupom MARE10 e ganhe 10% de desconto na sacola!';
    else if (low.indexOf('atendente') >= 0) bot = 'Chamei uma atendente pra você. Ela já vai responder por aqui!';
    this.updConv('visit', (c) => { c.msgs = c.msgs.concat([{ f: 'c', t: t }, { f: 'bot', t: bot }]); c.unreadA = true; return c; });
    this.setState({ chatText: '' });
  }
  addToCart(p, size, qty) {
    const cart = this.state.cart.slice(); const k = p.id + '-' + size;
    const i = cart.findIndex((c) => c.key === k);
    if (i >= 0) cart[i] = Object.assign({}, cart[i], { qty: cart[i].qty + qty }); else cart.push({ key: k, pid: p.id, size: size, qty: qty });
    const cu = this.state.cust; this.setState({ cart: cart, cartOpen: true, detail: 0, done: null, cName: this.state.cName || (cu ? cu.name : ''), cBairro: this.state.cBairro || (cu ? cu.bairro : '') });
  }
  renderVals() {
    const s = this.state; const SH = this.SH; const DT = this.DT;
    const brl = (n) => 'R$ ' + n.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    const byId = (id) => s.products.find((p) => p.id === id);
    const STATUS = ['Novo', 'Em separação', 'Enviado', 'Entregue'];
    const SC = [['#F6E5DE', '#8F3E22'], ['#FFF4D6', '#8A6D1F'], ['#E3EEF8', '#2C5D8A'], ['#E2F2EF', '#1F4E45']];
    const pill = (st) => 'font-size: 12px; font-weight: 700; padding: 5px 10px; border-radius: 999px; background: ' + SC[st][0] + '; color: ' + SC[st][1];
    const chip = (on, dark) => 'font: 600 14px "DM Sans", sans-serif; padding: 9px 16px; border-radius: 999px; cursor: pointer; border: 1.5px solid ' + (on ? '#16191C; background: #16191C; color: #FFFFFF' : '#DDD6CC; background: #FFFFFF; color: #16191C');
    const view = s.view;
    const unreadA = s.convs.filter((c) => c.unreadA).length;
    const newOrders = s.orders.filter((o) => o.status === 0).length;
    const stars = (r) => '★★★★★'.slice(0, Math.round(r)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(r));
    const decorate = (p) => Object.assign({}, p, { stars: stars(p.r || 4.5), rTxt: (p.r || 4.5).toFixed(1).replace('.', ',') + ' (' + (p.rn || 0) + ')', genTxt: { F: 'Feminino', M: 'Masculino', U: 'Unissex' }[p.g || 'U'], viewers: String(5 + (p.id * 7) % 19), shape: SH[p.type], detail: DT[p.type], priceTxt: brl(p.price), oldTxt: p.old ? brl(p.old) : '', inst: 'ou 3x de ' + brl(p.price / 3), hasTag: !!p.tag, low: p.stock > 0 && p.stock <= 3 });
    const genOk = (p) => s.gen === 'all' || p.g === s.gen || p.g === 'U';
    let list = s.products.filter((p) => p.active && genOk(p) && (s.cat === 'Todos' || p.cat === s.cat) && (!s.q || p.name.toLowerCase().indexOf(s.q.toLowerCase()) >= 0));
    if (s.sort === 1) list = list.slice().sort((a, b) => a.price - b.price);
    if (s.sort === 2) list = list.slice().sort((a, b) => b.price - a.price);
    if (s.sort === 3) list = list.slice().sort((a, b) => b.r - a.r);
    if (s.sort === 4) list = list.slice().sort((a, b) => (b.tag === 'Novo') - (a.tag === 'Novo'));
    const grid = list.map((p) => { const on = s.favs.indexOf(p.id) >= 0; return Object.assign(decorate(p), { open: () => this.setState({ detail: p.id, dSize: 'M', dQty: 1 }), quick: () => this.addToCart(p, 'M', 1),
      fav: () => { const f = this.state.favs; this.setState({ favs: f.indexOf(p.id) >= 0 ? f.filter((x) => x !== p.id) : f.concat([p.id]) }); },
      favFill: on ? '#B4532F' : 'none', favS: 'width: 44px; height: 44px; flex: 0 0 auto; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; border: 1.5px solid ' + (on ? '#B4532F; background: #F6E5DE; color: #B4532F' : '#DDD6CC; background: #FFFFFF; color: #16191C') }); });
    const dp = s.detail ? byId(s.detail) : null;
    const dt = dp ? Object.assign(decorate(dp), { stockTxt: dp.stock <= 3 ? 'Corra! Restam só ' + dp.stock + ' unidades.' : 'Em estoque · envio em 24h' }) : { shape: '', detail: '' };
    const cartItems = s.cart.map((c) => { const p = byId(c.pid); return { name: p.name, size: c.size, qty: c.qty, unit: brl(p.price), sub: brl(p.price * c.qty), shape: SH[p.type], color: p.color, bg: p.bg,
      inc: () => this.setState({ cart: this.state.cart.map((x) => x.key === c.key ? Object.assign({}, x, { qty: x.qty + 1 }) : x) }),
      dec: () => this.setState({ cart: this.state.cart.map((x) => x.key === c.key ? Object.assign({}, x, { qty: x.qty - 1 }) : x).filter((x) => x.qty > 0) }) }; });
    const sub = s.cart.reduce((t, c) => t + byId(c.pid).price * c.qty, 0);
    const disc = s.couponOn ? sub * 0.1 : 0;
    const frete = sub - disc >= 199 || sub === 0 ? 0 : 19.9;
    const pixOff = s.pay === 0 ? (sub - disc) * 0.05 : 0;
    const total = sub - disc - pixOff + frete;
    const count = s.cart.reduce((t, c) => t + c.qty, 0);
    const PAYS = ['Pix', 'Cartão de crédito', 'Boleto'];
    const visit = s.convs.find((c) => c.id === 'visit');
    const bubble = (mine, who) => 'max-width: 80%; padding: 10px 12px; border-radius: 14px; font-size: 14px; line-height: 1.45; ' + (mine ? 'align-self: flex-end; background: #1F4E45; color: #FFFFFF; border-bottom-right-radius: 4px' : 'align-self: flex-start; background: #FFFFFF; color: #16191C; border: 1px solid #E9E4DC; border-bottom-left-radius: 4px') + (who === 'bot' ? '; font-style: italic' : '');
    const myChat = visit.msgs.map((m) => ({ t: (m.f === 'a' ? 'Atendente: ' : '') + m.t, s: bubble(m.f === 'c', m.f) }));
    const cv = s.convs.find((c) => c.id === s.conv) || s.convs[0];
    const convMsgs = cv.msgs.map((m) => ({ t: (m.f === 'bot' ? '🤖 ' : '') + m.t, s: bubble(m.f !== 'c', m.f) }));
    const doLogin = () => { if (this.state.lEmail.trim() === 'admin@mare.demo' && this.state.lPass === 'demo123') this.setState({ view: 'admin', logged: true, loginErr: false }); else this.setState({ loginErr: true }); };
    const sendReply = () => { const t = this.state.replyText.trim(); if (!t) return; const id = cv.id; this.updConv(id, (c) => { c.msgs = c.msgs.concat([{ f: 'a', t: t }]); c.unreadA = false; if (id === 'visit') c.unreadC = (c.unreadC || 0) + 1; return c; }); this.setState({ replyText: '' }); };
    const salesToday = s.orders.reduce((t, o) => t + o.total, 0);
    const weekVals = [1240, 980, 1530, 1120, 1870, 2210, Math.round(salesToday)];
    const wmax = Math.max.apply(null, weekVals);

    const PER = [{ t: 'Hoje', k: ['08h', '10h', '12h', '14h', '16h', '18h', 'Agora'], v: [120, 340, 610, 280, 450, 720, 0], o: [1, 2, 4, 2, 3, 5, 0], f: [412, 96, 31, 0] }, { t: '7 dias', k: ['Qui', 'Sex', 'Sáb', 'Dom', 'Seg', 'Ter', 'Hoje'], v: [1240, 980, 1530, 1120, 1870, 2210, 0], o: [7, 5, 9, 6, 11, 13, 0], f: [3120, 640, 212, 0] }, { t: '30 dias', k: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5'], v: [5400, 6100, 4900, 7200, 0], o: [31, 36, 28, 42, 0], f: [12840, 2610, 880, 0] }][s.per];
    const todayV = Math.round(salesToday); const pv2 = PER.v.slice(); pv2[pv2.length - 1] += todayV; const po2 = PER.o.slice(); po2[po2.length - 1] += s.orders.length;
    const pmax = Math.max.apply(null, pv2); const perTotal = pv2.reduce((a, b) => a + b, 0); const perOrders = po2.reduce((a, b) => a + b, 0);
    const fun = PER.f.slice(); fun[3] = perOrders;
    const monthSales = 5400 + 6100 + 4900 + 7200 + todayV; const goalPct = Math.min(100, Math.round(monthSales / s.goal * 100));
    const payCount = { Pix: 0, 'Cartão': 0, Boleto: 0 }; s.orders.forEach((o) => { const k = o.pag.indexOf('Cart') === 0 ? 'Cartão' : (o.pag === 'Boleto' ? 'Boleto' : 'Pix'); payCount[k] += 1; });
    const pbase = { Pix: 46, 'Cartão': 41, Boleto: 13 }; const ptot = Object.keys(pbase).reduce((t, k) => t + pbase[k] + payCount[k] * 4, 0);
    const lowStock = s.products.filter((p) => p.active && p.stock <= 3);
    const spark = (seed, up) => Array.from({ length: 10 }, (_, i) => { const h = 6 + Math.round(((Math.sin(seed + i * 1.3) + 1) / 2) * 16 + (up ? i * 0.8 : 0)); return { s: 'flex: 1; height: ' + h + 'px; border-radius: 2px; background: ' + (i === 9 ? '#B4532F' : '#E9E4DC') }; });
    const delta = (v) => ({ delta: (v >= 0 ? '▲ ' : '▼ ') + Math.abs(v) + '%', deltaS: 'font-size: 12px; font-weight: 700; padding: 2px 8px; border-radius: 999px; ' + (v >= 0 ? 'background: #DCFCE7; color: #166534' : 'background: #FEE2E2; color: #991B1B') });
    const soldArr = Object.keys(s.sold).map((k) => ({ p: byId(Number(k)), n: s.sold[k] })).filter((x) => x.p).sort((a, b) => b.n - a.n).slice(0, 4);
    const ordersShown = s.orders.slice().reverse().filter((o) => s.oFilter < 0 || o.status === s.oFilter);
    const heroPs = [s.products[0], s.products[3], s.products[2]];
    const HP = ['left: 0; top: 30px; transform: translateZ(20px) rotate(-6deg)', 'left: 120px; top: 0; transform: translateZ(90px)', 'left: 230px; top: 50px; transform: translateZ(40px) rotate(6deg)'];
    const cust = s.cust;
    const myOrdersRaw = s.orders.filter((o) => o.mine).slice().reverse();
    const cuSubmit = () => { const st = this.state; if (st.reg) { if (!st.rName.trim() || st.cuEmail.indexOf('@') < 1 || st.cuPass.length < 4) { this.setState({ cuErr: 'Preencha nome, e-mail e uma senha com 4+ caracteres.' }); return; } this.setState({ cust: { name: st.rName.trim(), email: st.cuEmail.trim(), bairro: '', tel: '', news: true }, cuErr: '', acc: 'orders' }); return; }
      if (st.cuEmail.trim() === 'cliente@mare.demo' && st.cuPass === '1234') this.setState({ cust: { name: 'Ana Souza', email: 'cliente@mare.demo', bairro: 'Setor Bueno', tel: '(62) 9XXXX-XXXX', news: true }, cuErr: '', acc: 'orders', cName: st.cName || 'Ana Souza', cBairro: st.cBairro || 'Setor Bueno' }); else this.setState({ cuErr: 'E-mail ou senha incorretos. Use cliente@mare.demo e 1234.' }); };
    const setCust = (k, v) => this.setState({ cust: Object.assign({}, this.state.cust, { [k]: v }) });
    const waBase = 'https://wa.me/5562993752378?text=';
    return {
      modeBtns: [{ t: 'Loja (cliente)', icon: 'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2', v: 'shop', b: 0 }, { t: 'Painel do lojista', icon: 'M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z', v: 'admin', b: unreadA + newOrders }].map((m) => {
        const on = (m.v === 'shop' && view === 'shop') || (m.v === 'admin' && view !== 'shop');
        return { t: m.t, icon: m.icon, hasBadge: m.b > 0, badge: String(m.b), pick: () => this.setState({ view: m.v === 'shop' ? 'shop' : (this.state.logged ? 'admin' : 'login') }),
          s: 'display: inline-flex; gap: 6px; align-items: center; border: 0; border-radius: 8px; padding: 7px 12px; cursor: pointer; font: 700 13px "DM Sans", sans-serif; ' + (on ? 'background: #FFFFFF; color: #16191C' : 'background: transparent; color: #D5D7D9') }; }),
      isShop: view === 'shop', isLogin: view === 'login', isAdmin: view === 'admin', isConta: view === 'conta',
      goConta: () => this.setState({ view: 'conta', cartOpen: false }), contaLabel: cust ? 'Olá, ' + cust.name.split(' ')[0] : 'Minha conta',
      noCust: !cust, hasCust: !!cust, regMode: s.reg, authTitle: s.reg ? 'Criar conta' : 'Entrar na sua conta', authBtn: s.reg ? 'Criar minha conta' : 'Entrar',
      authSwitch: s.reg ? 'Já tenho conta · entrar' : 'Não tem conta? Cadastre-se', toggleReg: () => this.setState({ reg: !this.state.reg, cuErr: '' }),
      rName: s.rName, setRName: (e) => this.setState({ rName: e.target.value }), cuEmail: s.cuEmail, cuPass: s.cuPass,
      setCuEmail: (e) => this.setState({ cuEmail: e.target.value }), setCuPass: (e) => this.setState({ cuPass: e.target.value }),
      cuErr: !!s.cuErr, cuErrTxt: s.cuErr, cuSubmit: cuSubmit, cuKey: (e) => { if (e.key === 'Enter') cuSubmit(); },
      cuLogout: () => this.setState({ cust: null }),
      custIni: cust ? cust.name.charAt(0).toUpperCase() : '', custName: cust ? cust.name : '', custEmail: cust ? cust.email : '', custBairro: cust ? cust.bairro : '', custTel: cust ? cust.tel : '', custNews: cust ? !!cust.news : false,
      setCustName: (e) => setCust('name', e.target.value), setCustBairro: (e) => setCust('bairro', e.target.value), setCustTel: (e) => setCust('tel', e.target.value), toggleNews: () => setCust('news', !(this.state.cust && this.state.cust.news)),
      accNav: [['orders', 'Meus pedidos', myOrdersRaw.filter((o) => o.status < 3).length], ['favs', 'Favoritos', s.favs.length], ['data', 'Meus dados', 0]].map((n) => ({ t: n[1], hasBadge: n[2] > 0, badge: String(n[2]), pick: () => this.setState({ acc: n[0] }),
        s: 'display: flex; justify-content: space-between; align-items: center; border: 0; border-radius: 10px; padding: 11px 12px; cursor: pointer; font: 600 15px "DM Sans", sans-serif; text-align: left; ' + (s.acc === n[0] ? 'background: #E7EFEC; color: #1F4E45' : 'background: transparent; color: #16191C') })),
      accOrders: s.acc === 'orders', accFavs: s.acc === 'favs', accData: s.acc === 'data',
      noMyOrders: myOrdersRaw.length === 0,
      myOrders: myOrdersRaw.map((o) => ({ id: String(o.id), hora: 'Hoje, ' + o.hora, itensTxt: o.itens + (o.itens > 1 ? ' itens' : ' item'), pag: o.pag, totalTxt: brl(o.total),
        steps: ['Recebido', 'Em separação', 'Enviado', 'Entregue'].map((t, i) => ({ t: t, k: i <= o.status ? '✓' : String(i + 1),
          dot: 'width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; position: relative; z-index: 1; ' + (i <= o.status ? 'background: #1F4E45; color: #FFFFFF' : 'background: #FFFFFF; color: #8C9094; border: 2px solid #DDD6CC'),
          lab: 'font-size: 12px; font-weight: 600; text-align: center; color: ' + (i <= o.status ? '#16191C' : '#8C9094'),
          line: i === 0 ? 'display: none' : 'position: absolute; top: 14px; right: 50%; width: 100%; height: 3px; background: ' + (i <= o.status ? '#1F4E45' : '#DDD6CC') })),
        canTroca: o.status === 3 && !o.troca, trocaPedida: !!o.troca,
        troca: () => { this.setState({ orders: this.state.orders.map((x) => x.id === o.id ? Object.assign({}, x, { troca: true }) : x) }); this.updConv('visit', (c) => { c.msgs = c.msgs.concat([{ f: 'c', t: 'Olá! Quero solicitar a troca do pedido #' + o.id + '.' }]); c.unreadA = true; return c; }); },
        wa: waBase + encodeURIComponent('Olá! Quero falar sobre o pedido #' + o.id + '.') })),
      noFavs: s.favs.length === 0,
      favList: s.products.filter((p) => s.favs.indexOf(p.id) >= 0).map((p) => ({ name: p.name, priceTxt: brl(p.price), shape: SH[p.type], color: p.color, bg: p.bg, quick: () => this.addToCart(p, 'M', 1) })),
      waLoja: waBase + encodeURIComponent('Olá! Vim pelo site da Maré e quero tirar uma dúvida.'),
      dtWa: dp ? waBase + encodeURIComponent('Olá! Quero comprar: ' + dp.name + ' (tam. ' + s.dSize + ', ' + s.dQty + ' un.)') : '#',
      igFeed: s.products.slice(0, 6).map((p, i) => ({ shape: SH[p.type], color: p.color, bg: p.bg, likes: String([214, 187, 342, 129, 256, 98][i]) })),
      q: s.q, setQ: (e) => this.setState({ q: e.target.value }),
      goLogin: () => this.setState({ view: this.state.logged ? 'admin' : 'login' }), goShop: () => this.setState({ view: 'shop' }),
      openCart: () => { const c = this.state.cust; this.setState({ cartOpen: true, cName: this.state.cName || (c ? c.name : ''), cBairro: this.state.cBairro || (c ? c.bairro : '') }); }, closeCart: () => this.setState({ cartOpen: false, done: null }),
      hasCart: count > 0, cartCount: String(count),
      heroCards: heroPs.map((p, i) => ({ pos: 'position: absolute; ' + HP[i], card: 'background: #FFFFFF; border-radius: 18px; padding: 14px; width: 130px; text-align: center; box-shadow: 0 24px 40px rgba(22,25,28,.18); animation-delay: ' + i * 0.7 + 's', shape: SH[p.type], detail: DT[p.type], color: p.color, name: p.name, price: brl(p.price) })),
      heroT: 'rotateX(' + s.ry + 'deg) rotateY(' + s.rx + 'deg)',
      heroMove: (e) => { const r = e.currentTarget.getBoundingClientRect(); this.setState({ rx: ((e.clientX - r.left) / r.width - 0.5) * 28, ry: -((e.clientY - r.top) / r.height - 0.5) * 20 }); },
      heroLeave: () => this.setState({ rx: 0, ry: 0 }),
      cats: ['Todos', 'Roupas', 'Calçados', 'Acessórios'].map((c) => ({ t: c, n: String(s.products.filter((p) => p.active && genOk(p) && (c === 'Todos' || p.cat === c)).length), pick: () => this.setState({ cat: c }), s: chip(s.cat === c) })),
      sorts: [['Destaques', 0], ['Preço', -1], ['Avaliação', 3], ['Novidades', 4]].map((o) => { const isP = o[1] === -1; const on = isP ? (s.sort === 1 || s.sort === 2) : s.sort === o[1];
        return { t: o[0], hasArrow: isP, arrow: s.sort === 2 ? 'M12 5v14M6 13l6 6 6-6' : 'M12 19V5M6 11l6-6 6 6', pick: () => this.setState({ sort: isP ? (this.state.sort === 1 ? 2 : 1) : o[1] }),
          s: 'display: inline-flex; gap: 4px; align-items: center; cursor: pointer; font: ' + (on ? '700' : '500') + ' 14px "DM Sans", sans-serif; padding: 7px 12px; border-radius: 999px; border: 1px solid ' + (on ? '#16191C; background: #16191C; color: #FFFFFF' : 'transparent; background: none; color: #4A4F54') + (isP && on ? '' : '') }; }),
      gens: [['all', 'Todos', 'M4 6h16M4 12h16M4 18h16'], ['F', 'Feminino', 'M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 14v7M9 18h6'], ['M', 'Masculino', 'M10 20a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM14.5 9.5L20 4M15 4h5v5']].map((g) => ({ t: g[1], icon: g[2], pick: () => this.setState({ gen: g[0] }),
        s: 'display: inline-flex; gap: 6px; align-items: center; border: 0; border-radius: 999px; padding: 10px 18px; cursor: pointer; font: 700 14px "DM Sans", sans-serif; ' + (s.gen === g[0] ? 'background: #16191C; color: #FFFFFF' : 'background: transparent; color: #4A4F54') })),
      gridTitle: { all: 'Toda a coleção', F: 'Feminino', M: 'Masculino' }[s.gen], resultCount: String(grid.length),
      grid: grid, noResults: grid.length === 0,
      perks: [{ icon: 'M3 7h11v9H3zM14 10h4l3 3v3h-7zM7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', t: 'Frete grátis', d: 'acima de R$ 199' }, { icon: 'M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2M20 4v5h-5M4 20v-5h5', t: 'Troca grátis', d: 'em até 30 dias' }, { icon: 'M3 6h18v12H3zM3 10h18', t: '3x sem juros', d: 'ou 5% off no Pix' }, { icon: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z', t: 'Compra segura', d: 'site protegido' }],
      hasDetail: !!dp, dt: dt, closeDetail: () => this.setState({ detail: 0 }), stop: (e) => e.stopPropagation(),
      dtSizes: ['P', 'M', 'G', 'GG'].map((z) => ({ t: z, pick: () => this.setState({ dSize: z }), s: 'width: 48px; height: 44px; border-radius: 10px; cursor: pointer; font: 700 14px "DM Sans", sans-serif; border: 1.5px solid ' + (s.dSize === z ? '#16191C; background: #16191C; color: #FFFFFF' : '#DDD6CC; background: #FFFFFF; color: #16191C') })),
      dtQty: String(s.dQty), dtInc: () => this.setState({ dQty: this.state.dQty + 1 }), dtDec: () => this.setState({ dQty: Math.max(1, this.state.dQty - 1) }),
      dtAdd: () => dp && this.addToCart(dp, s.dSize, s.dQty),
      cartOpen: s.cartOpen, showDone: !!s.done, cartEmpty: !s.done && s.cart.length === 0, showCheckout: !s.done && s.cart.length > 0, cartItems: s.done ? [] : cartItems,
      lastId: s.done ? String(s.done.id) : '', lastTotal: s.done ? brl(s.done.total) : '',
      goAdminFromDone: () => this.setState({ cartOpen: false, done: null, view: this.state.logged ? 'admin' : 'login', tab: 'orders', oFilter: -1 }),
      keepShopping: () => this.setState({ cartOpen: false, done: null }),
      coupon: s.coupon, setCoupon: (e) => this.setState({ coupon: e.target.value }),
      applyCoupon: () => { const ok = this.state.coupon.trim().toUpperCase() === 'MARE10'; this.setState({ couponOn: ok, couponMsg: ok ? 'Cupom MARE10 aplicado: 10% off ✓' : 'Cupom inválido. Experimente MARE10.' }); },
      hasCouponMsg: !!s.couponMsg, couponMsg: s.couponMsg, couponMsgStyle: 'margin: 0; font-size: 13px; font-weight: 600; color: ' + (s.couponOn ? '#1F4E45' : '#8F3E22'),
      freteHint: frete === 0 ? 'Você ganhou frete grátis! 🎉' : 'Faltam ' + brl(199 - (sub - disc)) + ' para frete grátis',
      fretePct: String(Math.min(100, Math.round((sub - disc) / 199 * 100))),
      cName: s.cName, setCName: (e) => this.setState({ cName: e.target.value }), cBairro: s.cBairro, setCBairro: (e) => this.setState({ cBairro: e.target.value }),
      pays: [['Pix', '5% off', 'M12 2l10 10-10 10L2 12z'], ['Cartão', 'até 6x', 'M3 6h18v12H3zM3 10h18M7 15h4'], ['Boleto', '3 dias', 'M4 6v12M7 6v12M10 6v12M13 6v12M16 6v12M19 6v12']].map((y, i) => ({ t: y[0], sub: y[1], icon: y[2], pick: () => this.setState({ pay: i }),
        s: 'display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 12px 6px; border-radius: 12px; cursor: pointer; font: 700 13px "DM Sans", sans-serif; border: 1.5px solid ' + (s.pay === i ? '#16191C; background: #16191C; color: #FFFFFF' : '#DDD6CC; background: #FFFFFF; color: #16191C') })),
      payPix: s.pay === 0, payCard: s.pay === 1, payBoleto: s.pay === 2, qrPath: this.qr(),
      cardName: (s.cName || 'SEU NOME').toUpperCase(),
      insts: [1, 2, 3, 4, 5, 6].map((n) => ({ t: n + 'x', v: brl(total / n) + (n === 1 ? ' à vista' : ' s/ juros'), pick: () => this.setState({ inst: n }),
        s: 'display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 9px 4px; border-radius: 10px; cursor: pointer; font: 13px "DM Sans", sans-serif; border: 1.5px solid ' + (s.inst === n ? '#16191C; background: #16191C; color: #FFFFFF' : '#DDD6CC; background: #FFFFFF; color: #16191C') })),
      hasPixOff: pixOff > 0, pixOffTxt: '− ' + brl(pixOff),
      totalHint: s.pay === 1 ? s.inst + 'x de ' + brl(total / s.inst) + ' sem juros' : s.pay === 0 ? 'à vista no Pix' : 'à vista no boleto',
      subTxt: brl(sub), discTxt: disc ? '− ' + brl(disc) : 'R$ 0,00', freteTxt: frete ? brl(frete) : 'Grátis', totalTxt: brl(total),
      hasCheckoutErr: s.checkoutErr,
      checkout: () => {
        const st = this.state; if (!st.cName.trim() || !st.cBairro.trim()) { this.setState({ checkoutErr: true }); return; }
        const id = Math.max.apply(null, st.orders.map((o) => o.id)) + 1; const now = new Date();
        const order = { id: id, cliente: st.cName.trim(), bairro: st.cBairro.trim(), itens: count, total: total, pag: st.pay === 1 ? 'Cartão ' + st.inst + 'x' : PAYS[st.pay], status: 0, hora: String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0'), mine: true };
        const sold = Object.assign({}, st.sold); const products = st.products.map((p) => Object.assign({}, p));
        st.cart.forEach((c) => { sold[c.pid] = (sold[c.pid] || 0) + c.qty; const p = products.find((x) => x.id === c.pid); p.stock = Math.max(0, p.stock - c.qty); });
        this.setState({ orders: st.orders.concat([order]), cart: [], done: order, checkoutErr: false, couponOn: false, coupon: '', couponMsg: '', sold: sold, products: products });
      },
      chatOpen: s.chatOpen, toggleChat: () => { const open = !this.state.chatOpen; this.setState({ chatOpen: open }); if (open) this.updConv('visit', (c) => { c.unreadC = 0; return c; }); },
      myChat: myChat, hasUnreadC: !s.chatOpen && visit.unreadC > 0, unreadC: String(visit.unreadC || 0),
      quick: ['Qual o prazo de entrega?', 'Como funciona a troca?', 'Tem cupom?', 'Falar com atendente'].map((t) => ({ t: t, send: () => this.sendVisitor(t) })),
      chatText: s.chatText, setChatText: (e) => this.setState({ chatText: e.target.value }), sendChat: () => this.sendVisitor(this.state.chatText),
      chatKey: (e) => { if (e.key === 'Enter') this.sendVisitor(this.state.chatText); },
      lEmail: s.lEmail, lPass: s.lPass, setLEmail: (e) => this.setState({ lEmail: e.target.value }), setLPass: (e) => this.setState({ lPass: e.target.value }),
      loginErr: s.loginErr, doLogin: doLogin, loginKey: (e) => { if (e.key === 'Enter') doLogin(); }, loginBtn: 'Entrar',
      logout: () => this.setState({ view: 'login', logged: false }),
      nav: [['dash', 'Visão geral', 'M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z', 0], ['orders', 'Pedidos', 'M7 3h10v18l-5-3-5 3z', newOrders], ['products', 'Produtos', 'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2', 0], ['msgs', 'Mensagens', 'M4 5h16v11H8l-4 4z', unreadA]].map((n) => ({ t: n[1], icon: n[2], hasBadge: n[3] > 0, badge: String(n[3]), pick: () => this.setState({ tab: n[0] }),
        s: 'display: flex; gap: 10px; align-items: center; width: 100%; border: 0; border-radius: 10px; padding: 12px; cursor: pointer; font: 600 15px "DM Sans", sans-serif; ' + (s.tab === n[0] ? 'background: #B4532F; color: #FFFFFF' : 'background: transparent; color: #D5D7D9') })),
      adminTitle: { dash: 'Visão geral da loja', orders: 'Pedidos', products: 'Produtos', msgs: 'Mensagens dos clientes' }[s.tab],
      tabDash: s.tab === 'dash', tabOrders: s.tab === 'orders', tabProducts: s.tab === 'products', tabMsgs: s.tab === 'msgs',
      periods: PER && ['Hoje', '7 dias', '30 dias'].map((t, i) => ({ t: t, pick: () => this.setState({ per: i, hb: -1 }), s: 'border: 0; border-radius: 9px; padding: 8px 14px; cursor: pointer; font: 700 13px "DM Sans", sans-serif; ' + (s.per === i ? 'background: #16191C; color: #FFFFFF' : 'background: transparent; color: #4A4F54') })),
      liveNow: String(17 + s.orders.length + (s.cart.length ? 1 : 0)), perLabel: PER.t, perTotal: brl(perTotal),
      kpis: [
        Object.assign({ l: 'Faturamento', v: brl(perTotal), spark: spark(1, true) }, delta(18)),
        Object.assign({ l: 'Pedidos', v: String(perOrders), spark: spark(2, true) }, delta(12)),
        Object.assign({ l: 'Ticket médio', v: brl(perTotal / Math.max(1, perOrders)), spark: spark(3, false) }, delta(5)),
        Object.assign({ l: 'Conversão', v: (fun[3] / fun[0] * 100).toFixed(1).replace('.', ',') + '%', spark: spark(4, false) }, delta(-2))
      ],
      chart: pv2.map((v, i) => ({ d: PER.k[i], v: brl(v), o: String(po2[i]), tip: s.hb === i, tipB: Math.round(190 * v / pmax) + 8,
        enter: () => this.setState({ hb: i }), leave: () => this.setState({ hb: -1 }),
        s: 'width: 100%; max-width: 46px; border-radius: 8px 8px 0 0; transition: height .4s, background .2s; height: ' + Math.max(4, Math.round(190 * v / pmax)) + 'px; background: ' + (s.hb === i || i === pv2.length - 1 ? '#B4532F' : '#D9D3C9') })),
      goalBg: 'conic-gradient(#1F4E45 ' + goalPct * 3.6 + 'deg, #F1EDE6 0)', goalPct: String(goalPct), goalTxt: brl(monthSales) + ' de ' + brl(s.goal), goalLeft: goalPct >= 100 ? 'Meta batida! 🎉' : 'Faltam ' + brl(s.goal - monthSales),
      payMix: [['Pix', '#1F4E45'], ['Cartão', '#16191C'], ['Boleto', '#D8B26E']].map((m) => { const pct = Math.round((pbase[m[0]] + payCount[m[0]] * 4) / ptot * 100); return { t: m[0], pct: String(pct), bar: 'height: 100%; width: ' + pct + '%; background: ' + m[1], dot: 'width: 10px; height: 10px; border-radius: 3px; background: ' + m[1] }; }),
      funnel: [['Visitas', fun[0]], ['Adicionaram à sacola', fun[1]], ['Iniciaram o checkout', fun[2]], ['Compraram', fun[3]]].map((f, i) => ({ t: f[0], v: f[1].toLocaleString('pt-BR'), pct: i === 0 ? '' : (f[1] / fun[0] * 100).toFixed(1).replace('.', ',') + '%',
        bar: 'height: 100%; border-radius: 5px; width: ' + Math.max(3, Math.round(f[1] / fun[0] * 100)) + '%; background: ' + ['#16191C', '#1F4E45', '#D8B26E', '#B4532F'][i] })),
      alerts: lowStock.map((p) => ({ t: p.name + ': só ' + p.stock + ' em estoque', btn: 'Repor +10', icon: 'M12 9v4M12 17h.01M10.3 3.9L2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z', bg: '#FEF3C7', c: '#92400E',
        act: () => this.setState({ products: this.state.products.map((x) => x.id === p.id ? Object.assign({}, x, { stock: x.stock + 10 }) : x) }) }))
        .concat(newOrders ? [{ t: newOrders + ' pedido(s) aguardando separação', btn: 'Ver', icon: 'M7 3h10v18l-5-3-5 3z', bg: '#E0F2FE', c: '#075985', act: () => this.setState({ tab: 'orders', oFilter: 0 }) }] : [])
        .concat(unreadA ? [{ t: unreadA + ' conversa(s) sem resposta', btn: 'Responder', icon: 'M4 5h16v11H8l-4 4z', bg: '#F6E5DE', c: '#8F3E22', act: () => this.setState({ tab: 'msgs' }) }] : []),
      alertCount: String(lowStock.length + (newOrders ? 1 : 0) + (unreadA ? 1 : 0)), noAlerts: !lowStock.length && !newOrders && !unreadA,
      week: weekVals.map((v, i) => ({ v: 'R$' + (v / 1000).toFixed(1) + 'k', d: ['Qui', 'Sex', 'Sáb', 'Dom', 'Seg', 'Ter', 'Hoje'][i], s: 'width: 100%; max-width: 44px; border-radius: 8px 8px 0 0; height: ' + Math.max(6, Math.round(150 * v / wmax)) + 'px; background: ' + (i === 6 ? '#B4532F' : '#D9D3C9') + '; transition: height .4s' })),
      tops: soldArr.map((x) => ({ name: x.p.name, n: String(x.n), shape: SH[x.p.type], color: x.p.color, bg: x.p.bg, bar: 'height: 100%; border-radius: 3px; background: #1F4E45; width: ' + Math.round(x.n / soldArr[0].n * 100) + '%' })),
      goOrders: () => this.setState({ tab: 'orders' }),
      recent: s.orders.slice().reverse().slice(0, 4).map((o) => ({ id: String(o.id), pag: o.pag, cliente: o.cliente + (o.mine ? ' · seu pedido de teste' : ''), hora: o.hora, totalTxt: brl(o.total), status: STATUS[o.status], pill: pill(o.status) })),
      oFilters: [['Todos', -1]].concat(STATUS.map((t, i) => [t, i])).map((f) => ({ t: f[0], pick: () => this.setState({ oFilter: f[1] }), s: chip(s.oFilter === f[1]) })),
      orderRows: ordersShown.map((o) => ({ id: String(o.id), hora: o.hora, cliente: o.cliente + (o.mine ? ' · seu teste' : ''), bairro: o.bairro, itensTxt: o.itens + (o.itens > 1 ? ' itens' : ' item'), pag: o.pag, totalTxt: brl(o.total), status: STATUS[o.status], pill: pill(o.status),
        canNext: o.status < 3, nextTxt: o.status < 3 ? 'Marcar como ' + STATUS[o.status + 1].toLowerCase() : '',
        next: () => this.setState({ orders: this.state.orders.map((x) => x.id === o.id ? Object.assign({}, x, { status: Math.min(3, x.status + 1) }) : x) }) })),
      noOrders: ordersShown.length === 0,
      prodRows: s.products.map((p) => ({ name: p.name, cat: p.cat, priceTxt: brl(p.price), shape: SH[p.type], color: p.color, bg: p.bg, stock: String(p.stock), op: p.active ? '1' : '.5',
        stockS: 'min-width: 26px; text-align: center; font-weight: 700; color: ' + (p.stock <= 3 ? '#8F3E22' : '#16191C'),
        sInc: () => this.setState({ products: this.state.products.map((x) => x.id === p.id ? Object.assign({}, x, { stock: x.stock + 1 }) : x) }),
        sDec: () => this.setState({ products: this.state.products.map((x) => x.id === p.id ? Object.assign({}, x, { stock: Math.max(0, x.stock - 1) }) : x) }),
        toggle: () => this.setState({ products: this.state.products.map((x) => x.id === p.id ? Object.assign({}, x, { active: !x.active }) : x) }),
        tg: 'width: 46px; height: 26px; border-radius: 13px; border: 0; cursor: pointer; position: relative; background: ' + (p.active ? '#1F4E45' : '#C9CFD1'),
        knob: 'position: absolute; top: 3px; left: ' + (p.active ? '23px' : '3px') + '; width: 20px; height: 20px; border-radius: 50%; background: #FFFFFF; transition: left .2s' })),
      npName: s.npName, npPrice: s.npPrice, setNpName: (e) => this.setState({ npName: e.target.value, npOk: false }), setNpPrice: (e) => this.setState({ npPrice: e.target.value, npOk: false }),
      npTypes: [['shirt', 'Camiseta'], ['dress', 'Vestido'], ['shorts', 'Short'], ['shoe', 'Calçado'], ['bag', 'Bolsa'], ['cap', 'Boné']].map((t) => ({ t: t[1], pick: () => this.setState({ npType: t[0] }), s: 'font: 600 13px "DM Sans", sans-serif; padding: 7px 11px; border-radius: 999px; cursor: pointer; border: 1.5px solid ' + (s.npType === t[0] ? '#16191C; background: #16191C; color: #FFFFFF' : '#DDD6CC; background: #FFFFFF; color: #16191C') })),
      npColors: ['#B4532F', '#1F4E45', '#D8B26E', '#264653', '#D8C3A5', '#9B5DE5'].map((c) => ({ c: c, pick: () => this.setState({ npColor: c }), s: 'width: 30px; height: 30px; border-radius: 50%; cursor: pointer; background: ' + c + '; border: 3px solid ' + (s.npColor === c ? '#16191C' : '#FFFFFF') + '; box-shadow: 0 0 0 1px #DDD6CC' })),
      npPreview: { shape: SH[s.npType], color: s.npColor }, npErr: s.npErr, npOk: s.npOk,
      addProduct: () => {
        const st = this.state; const price = parseFloat(String(st.npPrice).replace(',', '.'));
        if (!st.npName.trim() || !(price > 0)) { this.setState({ npErr: true, npOk: false }); return; }
        const cat = st.npType === 'shoe' ? 'Calçados' : (st.npType === 'bag' || st.npType === 'cap') ? 'Acessórios' : 'Roupas';
        const id = Math.max.apply(null, st.products.map((p) => p.id)) + 1;
        this.setState({ products: [{ id: id, name: st.npName.trim(), cat: cat, type: st.npType, price: price, color: st.npColor, bg: '#F1EDE6', stock: 10, active: true, tag: 'Novo', desc: 'Produto recém-cadastrado pelo painel do lojista.' }].concat(st.products), npName: '', npPrice: '', npErr: false, npOk: true });
      },
      convs: s.convs.map((c) => ({ name: c.name, ini: c.name.charAt(0), av: c.av, last: c.msgs[c.msgs.length - 1].t, unread: !!c.unreadA, pick: () => { this.setState({ conv: c.id }); this.updConv(c.id, (x) => { x.unreadA = false; return x; }); },
        s: 'display: flex; gap: 10px; align-items: center; width: 100%; border: 0; border-bottom: 1px solid #EEEAE4; padding: 14px; cursor: pointer; font-family: inherit; color: #16191C; background: ' + (s.conv === c.id ? '#F5EEE9' : '#FFFFFF') })),
      convName: cv.name, convMsgs: convMsgs,
      replyText: s.replyText, setReply: (e) => this.setState({ replyText: e.target.value }), sendReply: sendReply, replyKey: (e) => { if (e.key === 'Enter') sendReply(); }
    };
  }
}
});
