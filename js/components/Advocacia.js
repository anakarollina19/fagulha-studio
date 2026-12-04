DCLite.register('Advocacia', {
  helmet: `
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
body{margin:0}a{color:#13213A}a:hover{color:#0A1426}
@keyframes ma-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes ma-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes ma-line{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.ma-float{animation:ma-float 5.5s ease-in-out infinite}
.ma-in{animation:ma-in .45s ease-out both}
.ma-line{transform-origin:left;animation:ma-line 1.2s ease-out both}
.ma-card{transition:transform .2s, box-shadow .2s}.ma-card:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgba(19,33,58,.12)}
</style>
`,
  tpl: `
<div style="width: 100%; container-type: inline-size; font-family: Inter, sans-serif; color: #13213A; background: #FBFAF7">
<div style="background: #0B1220; color: #FFFFFF; padding: 10px 5%; display: flex; flex-wrap: wrap; gap: 10px; justify-content: space-between; align-items: center; font-family: Inter, sans-serif; font-size: 13px">
<span style="display: inline-flex; gap: 8px; align-items: center"><span style="background: #FBBF24; color: #0B1220; font-weight: 700; padding: 3px 8px; border-radius: 6px; font-size: 11px">DEMONSTRAÇÃO</span>Site + painel administrativo · nada é enviado</span>
<span style="display: inline-flex; gap: 6px; background: #1E293B; padding: 4px; border-radius: 10px"><sc-for list="{{ modeBtns }}" as="m" hint-placeholder-count="2"><button type="button" onClick="{{ m.pick }}" style="{{ m.s }}">{{ m.t }}<sc-if value="{{ m.hasBadge }}" hint-placeholder-val="{{ false }}"><span style="background: #13213A; color: #FFFFFF; border-radius: 999px; padding: 0 6px; font-size: 11px">{{ m.badge }}</span></sc-if></button></sc-for></span>
</div>
<sc-if value="{{ showAviso }}" hint-placeholder-val="{{ false }}"><div style="background: #13213A; color: #FFFFFF; text-align: center; font-size: 14px; font-weight: 600; padding: 10px 5%">📣 {{ aviso }}</div></sc-if>
<sc-if value="{{ isSite }}" hint-placeholder-val="{{ true }}">
<div>
<header style="padding: 18px 5%; background: #13213A">
<div style="max-width: 1180px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 16px; justify-content: space-between; align-items: center">
<div style="display: flex; gap: 14px; align-items: center">
<svg width="48" height="48" viewBox="0 0 48 48" role="img" aria-label="Logo Moraes Advocacia"><rect x="1" y="1" width="46" height="46" fill="none" stroke="#D9C08C" stroke-width="1.5"></rect><rect x="5" y="5" width="38" height="38" fill="none" stroke="#D9C08C" stroke-width="0.6"></rect><text x="24" y="33" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="27" font-weight="700" fill="#D9C08C">M</text></svg>
<div><div style="font-family: 'Cormorant Garamond', serif; font-weight: 700; font-size: 26px; line-height: 1; color: #FFFFFF">Moraes</div><div style="font-size: 10.5px; letter-spacing: .3em; color: #D9C08C; margin-top: 5px; font-weight: 600">ADVOCACIA</div></div>
</div>
<nav style="display: flex; flex-wrap: wrap; gap: 26px; align-items: center; font-size: 15px">
<a href="#areas" style="color: #D5DCE8; text-decoration: none">Áreas</a>
<a href="#caso" style="color: #D5DCE8; text-decoration: none">Entenda seu caso</a>
<a href="#direitos" style="color: #D5DCE8; text-decoration: none">Seus direitos</a>
<a href="#caso" style="border: 1.5px solid #D9C08C; color: #D9C08C; text-decoration: none; font-weight: 600; padding: 11px 20px">Fale conosco</a>
</nav>
</div>
</header>

<section style="padding: 90px 5%; background: #13213A; overflow: hidden; position: relative">
<svg width="520" height="520" viewBox="0 0 24 24" fill="none" stroke="#1E3052" stroke-width="0.4" aria-hidden="true" style="position: absolute; right: -80px; bottom: -120px"><path d="{{ ic.scale }}"></path></svg>
<div style="max-width: 1180px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 48px; align-items: center; position: relative">
<div style="flex: 1 1 520px; min-width: 0">
<p style="margin: 0; color: #D9C08C; font-size: 13px; letter-spacing: .25em; font-weight: 600">OAB/[UF] [nº] · DESDE [ANO]</p>
<div class="ma-line" style="width: 80px; height: 2px; background: #D9C08C; margin-top: 18px"></div>
<h1 style="margin: 22px 0 0; font-family: 'Cormorant Garamond', serif; font-size: clamp(34px, 8cqw, 66px); line-height: 1.02; font-weight: 700; color: #FFFFFF">Orientação jurídica clara, <span style="font-style: italic; color: #D9C08C">com atenção a cada caso.</span></h1>
<p style="margin: 22px 0 0; font-size: 19px; line-height: 1.65; color: #C3CCDB; max-width: 560px">Direito de Família, Trabalhista e Civil. Entenda seu caso em poucos cliques e chegue à primeira conversa já preparado.</p>
<div style="display: flex; flex-wrap: wrap; gap: 14px; margin-top: 32px">
<a href="#caso" style="background: #D9C08C; color: #13213A; text-decoration: none; font-weight: 700; font-size: 17px; padding: 16px 28px">Entender meu caso</a>
<a href="#direitos" style="border: 1.5px solid #3B5078; color: #FFFFFF; text-decoration: none; font-weight: 600; font-size: 17px; padding: 16px 28px">Conhecer meus direitos</a>
</div>
</div>
<div style="flex: 1 1 360px; min-width: 0; height: 420px; perspective: 1000px; display: flex; align-items: center; justify-content: center" onMouseMove="{{ heroMove }}" onMouseLeave="{{ heroLeave }}">
<div style="position: relative; width: 320px; height: 380px; transform-style: preserve-3d; transition: transform .15s ease-out; transform: {{ heroT }}">
<div style="position: absolute; inset: 0; background: #1E3052; border: 1px solid #2F4570; overflow: hidden; transform: translateZ(-30px)"><img src="img/lawyer.svg" alt="Ilustração de advogado" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover"></div>
<div style="position: absolute; inset: 14px; border: 1px solid rgba(217,192,140,.5); transform: translateZ(10px)"></div>
<div style="position: absolute; right: -44px; top: 40px; transform: translateZ(80px)"><div class="ma-float" style="background: #FBFAF7; padding: 16px 20px; box-shadow: 0 20px 40px rgba(0,0,0,0.4)"><p style="margin: 0; font-family: 'Cormorant Garamond', serif; font-size: 32px; font-weight: 700">[X] anos</p><p style="margin: 0; font-size: 13px; color: #4A5568">de atuação</p></div></div>
<div style="position: absolute; left: -44px; bottom: 40px; transform: translateZ(110px)"><div class="ma-float" style="background: #D9C08C; color: #13213A; padding: 14px 18px; box-shadow: 0 20px 40px rgba(0,0,0,0.4); animation-delay: 1s; font-weight: 700; display: flex; gap: 8px; align-items: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.video }}"></path></svg>Atendimento online</div></div>
</div>
</div>
</div>
</section>

<section id="areas" style="padding: 88px 5%">
<div style="max-width: 1180px; margin: 0 auto">
<p style="margin: 0; color: #8A6D2F; font-weight: 700; letter-spacing: .2em; font-size: 12px">ÁREAS DE ATUAÇÃO</p>
<h2 style="margin: 10px 0 0; font-family: 'Cormorant Garamond', serif; font-size: clamp(28px, 7cqw, 46px); font-weight: 700">Como podemos ajudar</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 22px; margin-top: 36px">
<sc-for list="{{ areaCards }}" as="a" hint-placeholder-count="3">
<div class="ma-card" style="background: #FFFFFF; border: 1px solid #E5E1D8; padding: 32px">
<span style="width: 56px; height: 56px; border: 1px solid #D9C08C; color: #8A6D2F; display: flex; align-items: center; justify-content: center"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ a.icon }}"></path></svg></span>
<h3 style="margin: 20px 0 0; font-family: 'Cormorant Garamond', serif; font-size: 28px; font-weight: 700">{{ a.label }}</h3>
<p style="margin: 8px 0 0; color: #4A5568; line-height: 1.6">{{ a.long }}</p>
<div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 16px"><sc-for list="{{ a.tags }}" as="t" hint-placeholder-count="3"><span style="font-size: 12px; font-weight: 600; padding: 5px 10px; background: #F1EEE6; color: #4A5568">{{ t.t }}</span></sc-for></div>
</div>
</sc-for>
</div>
</div>
</section>

<section id="caso" style="padding: 88px 5%; background: #F1EEE6">
<div style="max-width: 960px; margin: 0 auto">
<p style="margin: 0; color: #8A6D2F; font-weight: 700; letter-spacing: .2em; font-size: 12px">ENTENDA SEU CASO</p>
<h2 style="margin: 10px 0 0; font-family: 'Cormorant Garamond', serif; font-size: clamp(28px, 7cqw, 46px); font-weight: 700">Três passos para chegar preparado</h2>
<div style="background: #FFFFFF; border: 1px solid #E5E1D8; padding: 34px; margin-top: 30px">
<div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap">
<sc-for list="{{ steps }}" as="st" hint-placeholder-count="3"><div style="display: flex; gap: 10px; align-items: center"><span style="{{ st.dot }}">{{ st.k }}</span><span style="{{ st.lab }}">{{ st.n }}</span><span style="width: 36px; height: 1px; background: #D5CFC0"></span></div></sc-for>
</div>
<p style="margin: 28px 0 0; font-weight: 700">Qual área?</p>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; margin-top: 12px">
<sc-for list="{{ areas }}" as="a" hint-placeholder-count="3"><button type="button" onClick="{{ a.pick }}" style="{{ a.style }}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ a.icon }}"></path></svg><span><span style="display: block; font-family: 'Cormorant Garamond', serif; font-size: 22px; font-weight: 700">{{ a.label }}</span><span style="display: block; font-size: 13px; opacity: .8">{{ a.hint }}</span></span></button></sc-for>
</div>
<sc-if value="{{ hasArea }}" hint-placeholder-val="{{ false }}">
<div class="ma-in">
<p style="margin: 24px 0 0; font-weight: 700">O que mais parece com a sua situação?</p>
<div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 12px"><sc-for list="{{ subs }}" as="o" hint-placeholder-count="3"><button type="button" onClick="{{ o.pick }}" style="{{ o.style }}">{{ o.label }}</button></sc-for></div>
</div>
</sc-if>
<sc-if value="{{ hasSub }}" hint-placeholder-val="{{ false }}">
<div class="ma-in">
<p style="margin: 24px 0 0; font-weight: 700">Como prefere ser atendido?</p>
<div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 12px"><sc-for list="{{ modes }}" as="o" hint-placeholder-count="2"><button type="button" onClick="{{ o.pick }}" style="{{ o.style }}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ o.icon }}"></path></svg>{{ o.label }}</button></sc-for></div>
<div style="margin-top: 26px; border-left: 3px solid #D9C08C; background: #FBFAF7; padding: 24px 26px">
<h3 style="margin: 0; font-family: 'Cormorant Garamond', serif; font-size: 26px; font-weight: 700">{{ subName }}: o que separar</h3>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 10px; margin-top: 14px">
<sc-for list="{{ docs }}" as="d" hint-placeholder-count="3"><div style="display: flex; gap: 10px; align-items: center; color: #4A5568"><span style="color: #8A6D2F"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.file }}"></path></svg></span>{{ d.t }}</div></sc-for>
</div>
<p style="margin: 16px 0 0; font-size: 14px; color: #6B7280">Cada caso tem particularidades. A análise é feita na conversa com o advogado.</p>
<a href="{{ waLink }}" onClick="{{ sendLead }}" style="display: inline-flex; gap: 8px; align-items: center; margin-top: 18px; background: #13213A; color: #D9C08C; text-decoration: none; font-weight: 700; padding: 15px 24px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.wa }}"></path></svg>Falar com o escritório sobre isso</a>
<sc-if value="{{ leadSent }}" hint-placeholder-val="{{ false }}"><p class="ma-in" style="margin: 12px 0 0; font-size: 14px; font-weight: 700; color: #8A6D2F">✓ Caso registrado no painel do escritório. Veja em “Painel admin”.</p></sc-if>
</div>
</div>
</sc-if>
</div>
</div>
</section>

<section style="padding: 88px 5%">
<div style="max-width: 1180px; margin: 0 auto">
<p style="margin: 0; color: #8A6D2F; font-weight: 700; letter-spacing: .2em; font-size: 12px">COMO FUNCIONA</p>
<h2 style="margin: 10px 0 0; font-family: 'Cormorant Garamond', serif; font-size: clamp(28px, 7cqw, 46px); font-weight: 700">Do primeiro contato à solução</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 28px; margin-top: 40px">
<sc-for list="{{ flow }}" as="f" hint-placeholder-count="4"><div style="border-top: 2px solid #D9C08C; padding-top: 20px"><div style="display: flex; justify-content: space-between; align-items: center"><span style="font-family: 'Cormorant Garamond', serif; font-size: 40px; font-weight: 700; color: #D9C08C">{{ f.k }}</span><span style="color: #13213A"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ f.icon }}"></path></svg></span></div><h3 style="margin: 8px 0 0; font-size: 19px">{{ f.t }}</h3><p style="margin: 8px 0 0; color: #4A5568; line-height: 1.6">{{ f.d }}</p></div></sc-for>
</div>
</div>
</section>

<section id="direitos" style="padding: 88px 5%; background: #13213A; color: #FFFFFF">
<div style="max-width: 1180px; margin: 0 auto">
<p style="margin: 0; color: #D9C08C; font-weight: 700; letter-spacing: .2em; font-size: 12px">SEUS DIREITOS</p>
<h2 style="margin: 10px 0 0; font-family: 'Cormorant Garamond', serif; font-size: clamp(28px, 7cqw, 46px); font-weight: 700">Conteúdo para você entender antes de decidir</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin-top: 36px">
<sc-for list="{{ posts }}" as="p" hint-placeholder-count="3">
<div style="background: #1A2B4A; border: 1px solid #2F4570; padding: 28px">
<div style="display: flex; gap: 10px; align-items: center; color: #D9C08C; font-size: 12px; font-weight: 700; letter-spacing: .12em"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.book }}"></path></svg>{{ p.cat }} · {{ p.min }}</div>
<h3 style="margin: 14px 0 0; font-family: 'Cormorant Garamond', serif; font-size: 26px; font-weight: 700; line-height: 1.15">{{ p.t }}</h3>
<sc-if value="{{ p.open }}" hint-placeholder-val="{{ false }}"><p class="ma-in" style="margin: 12px 0 0; color: #C3CCDB; line-height: 1.6">{{ p.d }}</p></sc-if>
<button type="button" onClick="{{ p.toggle }}" style="margin-top: 16px; background: none; border: 0; padding: 0; color: #D9C08C; font: 700 15px Inter, sans-serif; cursor: pointer">{{ p.cta }}</button>
</div>
</sc-for>
</div>
</div>
</section>

<section style="padding: 88px 5%">
<div style="max-width: 860px; margin: 0 auto">
<h2 style="margin: 0; font-family: 'Cormorant Garamond', serif; font-size: clamp(28px, 7cqw, 46px); font-weight: 700">Perguntas frequentes</h2>
<div style="display: flex; flex-direction: column; gap: 10px; margin-top: 28px">
<sc-for list="{{ faqs }}" as="f" hint-placeholder-count="3">
<div style="background: #FFFFFF; border: 1px solid #E5E1D8">
<button type="button" onClick="{{ f.toggle }}" style="width: 100%; text-align: left; background: none; border: 0; padding: 20px 22px; display: flex; justify-content: space-between; gap: 16px; font: 600 17px Inter, sans-serif; color: #13213A; cursor: pointer">{{ f.q }}<span style="color: #8A6D2F">{{ f.icon }}</span></button>
<sc-if value="{{ f.open }}" hint-placeholder-val="{{ false }}"><p class="ma-in" style="margin: 0; padding: 0 22px 20px; color: #4A5568; line-height: 1.6">{{ f.a }}</p></sc-if>
</div>
</sc-for>
</div>
</div>
</section>

<section style="padding: 72px 5%; background: #F1EEE6">
<div style="max-width: 1180px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 32px; justify-content: space-between; align-items: center">
<div style="display: flex; flex-direction: column; gap: 12px; color: #4A5568; font-size: 17px">
<span style="display: flex; gap: 12px; align-items: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8A6D2F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.pin }}"></path></svg>[Rua, número, sala — Bairro, Cidade]</span>
<span style="display: flex; gap: 12px; align-items: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8A6D2F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.clock }}"></path></svg>Seg a sex, 9h às 18h · Online em todo o Brasil</span>
</div>
<a href="#caso" style="background: #13213A; color: #D9C08C; text-decoration: none; font-weight: 700; font-size: 17px; padding: 16px 28px">Agendar atendimento</a>
</div>
</section>
<section style="padding: 64px 5%; background: #FBFAF7; color: #13213A">
<div style="max-width: 1180px; margin: 0 auto">
<div style="display: flex; flex-wrap: wrap; gap: 14px; justify-content: space-between; align-items: flex-end">
<div><p style="margin: 0; color: #8A6D2F; font-weight: 700; letter-spacing: .14em; font-size: 12px">FORMAS DE PAGAMENTO</p><h2 style="margin: 8px 0 0; font-family: 'Cormorant Garamond', serif; font-size: clamp(26px, 6.5cqw, 34px); font-weight: 800; line-height: 1.1">Honorários com transparência e facilidade</h2></div>
<div style="display: inline-flex; gap: 8px; align-items: center; font-size: 13px; font-weight: 700; color: #8A6D2F"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4"></path></svg>Pagamento seguro</div>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 12px; margin-top: 22px"><div style="display: flex; gap: 12px; align-items: center; background: #FFFFFF; border: 1px solid #E5E1D8; border-radius: 14px; padding: 14px 16px"><span style="width: 42px; height: 42px; border-radius: 12px; background: #F1EEE6; color: #8A6D2F; display: flex; align-items: center; justify-content: center; flex: 0 0 auto"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l10 10-10 10L2 12z"></path></svg></span><div><div style="font-weight: 700">Pix</div><div style="font-size: 13px; opacity: .7">à vista</div></div></div><div style="display: flex; gap: 12px; align-items: center; background: #FFFFFF; border: 1px solid #E5E1D8; border-radius: 14px; padding: 14px 16px"><span style="width: 42px; height: 42px; border-radius: 12px; background: #F1EEE6; color: #8A6D2F; display: flex; align-items: center; justify-content: center; flex: 0 0 auto"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18v12H3zM3 10h18M7 15h4"></path></svg></span><div><div style="font-weight: 700">Cartão de crédito</div><div style="font-size: 13px; opacity: .7">em até 12x</div></div></div><div style="display: flex; gap: 12px; align-items: center; background: #FFFFFF; border: 1px solid #E5E1D8; border-radius: 14px; padding: 14px 16px"><span style="width: 42px; height: 42px; border-radius: 12px; background: #F1EEE6; color: #8A6D2F; display: flex; align-items: center; justify-content: center; flex: 0 0 auto"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6v12M7 6v12M10 6v12M13 6v12M16 6v12M19 6v12"></path></svg></span><div><div style="font-weight: 700">Boleto</div><div style="font-size: 13px; opacity: .7">parcelado mensalmente</div></div></div><div style="display: flex; gap: 12px; align-items: center; background: #FFFFFF; border: 1px solid #E5E1D8; border-radius: 14px; padding: 14px 16px"><span style="width: 42px; height: 42px; border-radius: 12px; background: #F1EEE6; color: #8A6D2F; display: flex; align-items: center; justify-content: center; flex: 0 0 auto"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"></path></svg></span><div><div style="font-weight: 700">Transferência</div><div style="font-size: 13px; opacity: .7">TED ou depósito</div></div></div></div>
<div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-top: 16px; font-size: 13px"><span style="opacity: .7; margin-right: 4px">Bandeiras aceitas:</span><span style="border: 1px solid #E5E1D8; background: #FFFFFF; border-radius: 6px; padding: 5px 10px; font-size: 12px; font-weight: 700">Visa</span><span style="border: 1px solid #E5E1D8; background: #FFFFFF; border-radius: 6px; padding: 5px 10px; font-size: 12px; font-weight: 700">Mastercard</span><span style="border: 1px solid #E5E1D8; background: #FFFFFF; border-radius: 6px; padding: 5px 10px; font-size: 12px; font-weight: 700">Elo</span><span style="border: 1px solid #E5E1D8; background: #FFFFFF; border-radius: 6px; padding: 5px 10px; font-size: 12px; font-weight: 700">Amex</span><span style="border: 1px solid #E5E1D8; background: #FFFFFF; border-radius: 6px; padding: 5px 10px; font-size: 12px; font-weight: 700">Hipercard</span></div>
<p style="margin: 12px 0 0; font-size: 13px; opacity: .65">Os honorários seguem a tabela da OAB/[UF] e são combinados por escrito antes do início do trabalho.</p>
</div>
</section>
<section style="padding: 80px 5%; background: #F1EEE6; color: #13213A">
<div style="max-width: 1180px; margin: 0 auto">
<p style="margin: 0; color: #D9C08C; font-weight: 700; letter-spacing: .14em; font-size: 12px">CONECTADO ÀS SUAS REDES</p>
<h2 style="margin: 10px 0 0; font-family: 'Cormorant Garamond', serif; font-size: clamp(28px, 7cqw, 40px); font-weight: 800; line-height: 1.1">Conteúdo que gera confiança nas redes</h2>
<p style="margin: 12px 0 0; max-width: 720px; line-height: 1.6; opacity: .85">Os artigos do site viram posts no Instagram e no LinkedIn. Os contatos que chegam pelo Facebook e pelo WhatsApp entram na triagem, e a nota do Google aparece no site. Tudo dentro das regras de publicidade da OAB.</p>
<div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 24px"><a href="#" style="display: inline-flex; gap: 8px; align-items: center; background: #FFFFFF; color: #13213A; text-decoration: none; border-radius: 999px; padding: 11px 16px; font-weight: 600; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01"></path></svg>@moraesadvocacia</a><a href="#" style="display: inline-flex; gap: 8px; align-items: center; background: #FFFFFF; color: #13213A; text-decoration: none; border-radius: 999px; padding: 11px 16px; font-weight: 600; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>Facebook</a><a href="#" style="display: inline-flex; gap: 8px; align-items: center; background: #FFFFFF; color: #13213A; text-decoration: none; border-radius: 999px; padding: 11px 16px; font-weight: 600; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3v11a4 4 0 1 1-4-4M14 3c0 3 2 5 5 5"></path></svg>TikTok</a><a href="#" style="display: inline-flex; gap: 8px; align-items: center; background: #FFFFFF; color: #13213A; text-decoration: none; border-radius: 999px; padding: 11px 16px; font-weight: 600; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM10 9l5 3-5 3z"></path></svg>YouTube</a><a href="#" style="display: inline-flex; gap: 8px; align-items: center; background: #FFFFFF; color: #13213A; text-decoration: none; border-radius: 999px; padding: 11px 16px; font-weight: 600; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"></path></svg>Google Meu Negócio</a><a href="{{ waGeneric }}" style="display: inline-flex; gap: 8px; align-items: center; background: #22C55E; color: #FFFFFF; text-decoration: none; border-radius: 999px; padding: 11px 16px; font-weight: 600; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"></path></svg>WhatsApp</a></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; margin-top: 28px"><div style="border-radius: 16px; background: #FFFFFF; border: 1px solid #E5E1D8; padding: 16px; display: flex; flex-direction: column; gap: 10px"><div style="display: flex; gap: 8px; align-items: center; font-size: 13px; font-weight: 700"><span style="color: #13213A"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01"></path></svg></span>@moraesadvocacia</div><div style="aspect-ratio: 16 / 10; border-radius: 10px; background: #F1EEE6; display: flex; align-items: center; justify-content: center; color: #13213A"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01"></path></svg></div><div style="font-size: 13px; line-height: 1.45; opacity: .85">Divórcio em cartório: quando é possível? Leia o resumo no site.</div></div><div style="border-radius: 16px; background: #FFFFFF; border: 1px solid #E5E1D8; padding: 16px; display: flex; flex-direction: column; gap: 10px"><div style="display: flex; gap: 8px; align-items: center; font-size: 13px; font-weight: 700"><span style="color: #13213A"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"></path></svg></span>Triagem pelo WhatsApp</div><div style="aspect-ratio: 16 / 10; border-radius: 10px; background: #F1EEE6; display: flex; align-items: center; justify-content: center; color: #13213A"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"></path></svg></div><div style="font-size: 13px; line-height: 1.45; opacity: .85">Área: Família · Situação: Pensão · Atendimento online</div></div><div style="border-radius: 16px; background: #FFFFFF; border: 1px solid #E5E1D8; padding: 16px; display: flex; flex-direction: column; gap: 10px"><div style="display: flex; gap: 8px; align-items: center; font-size: 13px; font-weight: 700"><span style="color: #13213A"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"></path></svg></span>Google · 4,9 ★</div><div style="aspect-ratio: 16 / 10; border-radius: 10px; background: #F1EEE6; display: flex; align-items: center; justify-content: center; color: #13213A"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"></path></svg></div><div style="font-size: 13px; line-height: 1.45; opacity: .85">“Explicaram tudo com clareza e paciência.”</div></div></div>
</div>
</section>
<a href="{{ waGeneric }}" aria-label="Falar no WhatsApp" style="position: fixed; right: 22px; bottom: 22px; width: 62px; height: 62px; border-radius: 50%; background: #22C55E; color: #FFFFFF; z-index: 30; box-shadow: 0 14px 30px rgba(34,197,94,.45); display: flex; align-items: center; justify-content: center"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"></path></svg></a>
<footer style="padding: 24px 5%; text-align: center; color: #4A5568; font-size: 14px">© Moraes Advocacia · OAB/[UF] [nº] · Site feito por Fagulha</footer>
</div>
</sc-if>
<sc-if value="{{ isAdmLogin }}" hint-placeholder-val="{{ false }}">
<div style="min-height: 820px; display: flex; align-items: center; justify-content: center; padding: 40px 5%; background: #13213A; font-family: Inter, sans-serif">
<div style="width: 100%; max-width: 420px; background: #FFFFFF; color: #0B1220; border-radius: 22px; padding: 34px; box-sizing: border-box">
<div style="font-weight: 800; font-size: 22px; color: #13213A">Moraes Advocacia</div><div style="font-size: 13px; color: #64748B">Painel administrativo</div>
<h2 style="margin: 24px 0 0; font-size: 24px">Entrar no painel</h2>
<p style="margin: 6px 0 0; color: #64748B; font-size: 14px">Acesso de demonstração já preenchido.</p>
<label style="display: block; margin-top: 18px; font-size: 13px; font-weight: 700">E-mail<input type="email" value="{{ aEmail }}" onInput="{{ setAEmail }}" style="display: block; width: 100%; box-sizing: border-box; margin-top: 6px; border: 1.5px solid #E2E8F0; border-radius: 10px; padding: 12px 14px; font: 500 15px Inter, sans-serif"></label>
<label style="display: block; margin-top: 12px; font-size: 13px; font-weight: 700">Senha<input type="password" value="{{ aPass }}" onInput="{{ setAPass }}" onKeyDown="{{ aKey }}" style="display: block; width: 100%; box-sizing: border-box; margin-top: 6px; border: 1.5px solid #E2E8F0; border-radius: 10px; padding: 12px 14px; font: 500 15px Inter, sans-serif"></label>
<sc-if value="{{ aErr }}" hint-placeholder-val="{{ false }}"><p style="margin: 10px 0 0; color: #DC2626; font-size: 13px">E-mail ou senha incorretos. Use admin@moraes.demo e demo123.</p></sc-if>
<button type="button" onClick="{{ aLogin }}" style="margin-top: 20px; width: 100%; border: 0; border-radius: 12px; background: #13213A; color: #FFFFFF; padding: 15px; font: 700 16px Inter, sans-serif; cursor: pointer">Entrar</button>
<button type="button" onClick="{{ goSite }}" style="margin-top: 8px; width: 100%; border: 0; background: none; color: #64748B; padding: 8px; font: 600 14px Inter, sans-serif; cursor: pointer">← Voltar para o site</button>
</div>
</div>
</sc-if>
<sc-if value="{{ isAdm }}" hint-placeholder-val="{{ false }}">
<div style="display: flex; flex-wrap: wrap; min-height: 900px; background: #F1F5F9; font-family: Inter, sans-serif; color: #0B1220">
<aside style="flex: 1 1 220px; max-width: 260px; background: #13213A; color: #FFFFFF; padding: 22px 14px; box-sizing: border-box; display: flex; flex-direction: column; gap: 6px">
<div style="padding: 0 8px 18px"><div style="font-weight: 800; font-size: 20px; color: #D9C08C">Moraes Advocacia</div><div style="font-size: 12px; opacity: .7">Painel administrativo</div></div>
<sc-for list="{{ admNav }}" as="n" hint-placeholder-count="3"><button type="button" onClick="{{ n.pick }}" style="{{ n.s }}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ n.icon }}"></path></svg><span style="flex: 1; text-align: left">{{ n.t }}</span><sc-if value="{{ n.hasBadge }}" hint-placeholder-val="{{ false }}"><span style="background: #13213A; border-radius: 999px; padding: 1px 7px; font-size: 11px; font-weight: 700">{{ n.badge }}</span></sc-if></button></sc-for>
<div style="flex: 1"></div>
<button type="button" onClick="{{ goSite }}" style="background: rgba(255,255,255,.1); border: 0; color: #FFFFFF; border-radius: 10px; padding: 12px; font: 600 14px Inter, sans-serif; cursor: pointer; text-align: left">↗ Ver site</button>
<button type="button" onClick="{{ aLogout }}" style="background: none; border: 0; color: rgba(255,255,255,.65); padding: 10px; font: 600 14px Inter, sans-serif; cursor: pointer; text-align: left">Sair</button>
</aside>
<main style="flex: 999 1 560px; min-width: 0; padding: 28px 3%; box-sizing: border-box">
<p style="margin: 0; color: #64748B; font-size: 14px">Olá, equipe Moraes Advocacia 👋</p>
<h1 style="margin: 4px 0 0; font-size: clamp(24px, 6cqw, 30px)">{{ admTitle }}</h1>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; margin-top: 20px">
<sc-for list="{{ admKpis }}" as="k" hint-placeholder-count="4"><div style="background: #FFFFFF; border-radius: 14px; padding: 16px"><div style="font-size: 13px; color: #64748B">{{ k.l }}</div><div style="font-size: 26px; font-weight: 800; margin-top: 4px">{{ k.v }}</div><div style="font-size: 12px; color: #13213A; margin-top: 2px">{{ k.d }}</div></div></sc-for>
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
<p style="margin: 10px 0 0; font-size: 13px; color: #64748B">Faça a triagem em “Entenda seu caso” e clique em “Falar com o escritório”: o caso aparece aqui como “Novo”.</p>
</div></sc-if>
<sc-if value="{{ tList }}" hint-placeholder-val="{{ false }}"><div style="margin-top: 18px; background: #FFFFFF; border-radius: 14px; overflow: hidden">
<sc-for list="{{ listRows }}" as="r" hint-placeholder-count="5"><div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center; padding: 14px 18px; border-bottom: 1px solid #F1F5F9; opacity: {{ r.op }}">
<span style="width: 40px; height: 40px; border-radius: 12px; background: #F1EEE6; color: #13213A; display: flex; align-items: center; justify-content: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ r.icon }}"></path></svg></span>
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
<button type="button" onClick="{{ goSite }}" style="border: 0; border-radius: 10px; background: #13213A; color: #FFFFFF; padding: 13px; font: 700 15px Inter, sans-serif; cursor: pointer">Ver alterações no site →</button>
</div>
<div style="flex: 1 1 260px; min-width: 0; background: #FFFFFF; border-radius: 14px; padding: 20px">
<div style="font-weight: 800; font-size: 17px">Redes conectadas</div>
<div style="display: flex; flex-direction: column; gap: 10px; margin-top: 14px">
<sc-for list="{{ nets }}" as="n" hint-placeholder-count="5"><div style="display: flex; gap: 10px; align-items: center"><span style="width: 34px; height: 34px; border-radius: 10px; background: #F1EEE6; color: #13213A; display: flex; align-items: center; justify-content: center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ n.icon }}"></path></svg></span><span style="flex: 1; font-weight: 600">{{ n.t }}</span><span style="font-size: 12px; font-weight: 700; color: #16A34A">● Conectado</span></div></sc-for>
</div>
</div>
</div></sc-if>
</main>
</div>
</sc-if>
</div>
`,
  cls: class extends DCLogic {
  constructor(p) { super(p); this.state = { aview: 'site', aOk: false, aErr: false, aEmail: 'admin@moraes.demo', aPass: 'demo123', atab: 'ops', aviso: 'Atendimento online para todo o Brasil.', avisoOn: false, opsF: -1, leads: [{ id: 1, nome: 'Roberta N.', area: 'Família', sit: 'Divórcio', modo: 'Online (vídeo)', st: 2 }, { id: 2, nome: 'Marcelo V.', area: 'Trabalho', sit: 'Demissão', modo: 'Presencial', st: 1 }, { id: 3, nome: 'Bea S.', area: 'Civil e consumidor', sit: 'Cobrança indevida', modo: 'Online (vídeo)', st: 0 }], leadSent: false, hidePost: {}, a: -1, s: -1, m: 1, post: -1, faq: -1, rx: 0, ry: 0 }; }
  renderVals() {
    const st = this.state; const s = st;
    const ic = {
      scale: 'M12 3v18M6 21h12M4 7h16M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z',
      users: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c.5-3.5 3-5 6-5s5.5 1.5 6 5M15 15c3 0 5.5 1.5 6 5',
      brief: 'M4 8h16v12H4zM9 8V5h6v3M4 13h16',
      file: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',
      video: 'M3 7h12v10H3zM15 11l6-4v10l-6-4',
      building: 'M4 21V5l8-3 8 3v16M9 21v-5h6v5M8 9h.01M12 9h.01M16 9h.01M8 13h.01M12 13h.01M16 13h.01',
      book: 'M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2zM4 19V5',
      wa: 'M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z',
      pin: 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
      clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
      chat: 'M4 5h16v11H8l-4 4z',
      search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5',
      check: 'M5 12l5 5L20 7'
    };
    const data = [
      { label: 'Família', hint: 'Divórcio, guarda, pensão', icon: ic.users, long: 'Divórcio consensual ou litigioso, guarda, pensão alimentícia, inventário e partilha.', tags: ['Divórcio', 'Guarda', 'Pensão', 'Inventário'], subs: [
        { n: 'Divórcio', d: ['Certidão de casamento', 'Documentos pessoais do casal', 'Lista de bens em comum', 'Comprovante de renda'] },
        { n: 'Pensão alimentícia', d: ['Certidão de nascimento dos filhos', 'Comprovantes de despesas', 'Informações sobre a renda da outra parte'] },
        { n: 'Guarda dos filhos', d: ['Certidão de nascimento', 'Rotina atual da criança', 'Comprovante de residência'] } ] },
      { label: 'Trabalho', hint: 'Demissão, horas extras', icon: ic.brief, long: 'Orientação para empregados e empresas: rescisão, horas extras, assédio e acidentes de trabalho.', tags: ['Rescisão', 'Horas extras', 'Acidente', 'Empresas'], subs: [
        { n: 'Demissão', d: ['Carteira de trabalho', 'Termo de rescisão', 'Últimos contracheques', 'Extrato do FGTS'] },
        { n: 'Horas extras', d: ['Contracheques', 'Registros ou anotações de horário', 'Mensagens com o empregador'] },
        { n: 'Acidente de trabalho', d: ['CAT, se houver', 'Atestados e laudos médicos', 'Carteira de trabalho'] } ] },
      { label: 'Civil e consumidor', hint: 'Contratos, cobranças', icon: ic.building, long: 'Contratos, cobranças indevidas, problemas com produtos e serviços, e indenizações.', tags: ['Contratos', 'Consumidor', 'Indenização', 'Imóveis'], subs: [
        { n: 'Cobrança indevida', d: ['Faturas e cobranças', 'Protocolos de atendimento', 'Contrato do serviço'] },
        { n: 'Problema com contrato', d: ['Contrato assinado', 'Comprovantes de pagamento', 'Conversas e e-mails'] },
        { n: 'Produto com defeito', d: ['Nota fiscal', 'Fotos do defeito', 'Protocolos com a loja'] } ] }
    ];
    const area = st.a >= 0 ? data[st.a] : null;
    const sub = area && st.s >= 0 ? area.subs[st.s] : null;
    const pill = (on) => 'display: inline-flex; gap: 8px; align-items: center; font: 600 15px Inter, sans-serif; padding: 12px 18px; cursor: pointer; border: 1.5px solid ' + (on ? '#13213A; background: #13213A; color: #D9C08C' : '#D5CFC0; background: #FFFFFF; color: #13213A');
    const doneN = (area ? 1 : 0) + (sub ? 1 : 0) + (sub ? 1 : 0);
    const steps = ['Área', 'Situação', 'Atendimento'].map((n, i) => ({ n: n, k: String(i + 1),
      dot: 'width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px; ' + (i < doneN ? 'background: #13213A; color: #D9C08C' : 'border: 1.5px solid #D5CFC0; color: #6B7280'),
      lab: 'font-weight: 600; font-size: 14px; color: ' + (i < doneN ? '#13213A' : '#6B7280') }));
    const MODES = [{ label: 'Presencial', icon: ic.building }, { label: 'Online (vídeo)', icon: ic.video }];
    const posts = [
      { cat: 'FAMÍLIA', min: '4 min', t: 'Divórcio em cartório: quando é possível?', d: 'Quando há acordo entre o casal e não há filhos menores ou incapazes, o divórcio pode ser feito em cartório, com a presença de advogado. [Revise e complete este texto.]' },
      { cat: 'TRABALHO', min: '5 min', t: 'Fui demitido: o que preciso conferir na rescisão?', d: 'Confira saldo de salário, férias, 13º proporcional, aviso prévio e FGTS. Guarde o termo de rescisão e os contracheques. [Revise e complete este texto.]' },
      { cat: 'CONSUMIDOR', min: '3 min', t: 'Cobrança indevida: como agir?', d: 'Registre protocolos, guarde as faturas e tente resolver com a empresa. Se não resolver, procure orientação jurídica. [Revise e complete este texto.]' }
    ];
    const faqData = [
      { q: 'A primeira conversa tem custo?', a: '[Explique aqui a política do escritório para a primeira consulta.]' },
      { q: 'Vocês atendem online?', a: 'Sim. Atendemos por videochamada em todo o Brasil, além do atendimento presencial.' },
      { q: 'Quanto tempo demora um processo?', a: 'Depende do tipo de caso e da Justiça responsável. Explicamos as etapas e prazos estimados já na primeira conversa.' }
    ];

    const A = '#13213A';
    const adm = s.aview;
    const pillS = (bg, fg) => 'font-size: 12px; font-weight: 700; padding: 5px 10px; border-radius: 999px; background: ' + bg + '; color: ' + fg;
    const tgS = (on) => 'width: 46px; height: 26px; flex: 0 0 auto; border-radius: 13px; border: 0; cursor: pointer; position: relative; background: ' + (on ? A : '#CBD5E1');
    const knS = (on) => 'position: absolute; top: 3px; left: ' + (on ? '23px' : '3px') + '; width: 20px; height: 20px; border-radius: 50%; background: #FFFFFF; transition: left .2s';
    const fchip = (on) => 'font: 600 13px Inter, sans-serif; padding: 8px 14px; border-radius: 999px; cursor: pointer; border: 1.5px solid ' + (on ? '#0B1220; background: #0B1220; color: #FFFFFF' : '#E2E8F0; background: #FFFFFF; color: #0B1220');
    const aLogin = () => { if (this.state.aEmail.trim() === 'admin@moraes.demo' && this.state.aPass === 'demo123') this.setState({ aview: 'adm', aOk: true, aErr: false }); else this.setState({ aErr: true }); };
    const common = {
      isSite: adm === 'site', isAdmLogin: adm === 'login', isAdm: adm === 'adm',
      modeBtns: [['site', 'Site do cliente', 0], ['adm', 'Painel admin', s.leads.filter((x) => x.st === 0).length]].map((m) => { const on = (m[0] === 'site') === (adm === 'site'); return { t: m[1], hasBadge: m[2] > 0, badge: String(m[2]),
        pick: () => this.setState({ aview: m[0] === 'site' ? 'site' : (this.state.aOk ? 'adm' : 'login') }),
        s: 'display: inline-flex; gap: 6px; align-items: center; border: 0; border-radius: 8px; padding: 7px 12px; cursor: pointer; font: 700 13px Inter, sans-serif; ' + (on ? 'background: #FFFFFF; color: #0B1220' : 'background: transparent; color: #CBD5E1') }; }),
      showAviso: adm === 'site' && s.avisoOn && !!s.aviso.trim(), aviso: s.aviso, setAviso: (e) => this.setState({ aviso: e.target.value }),
      aEmail: s.aEmail, aPass: s.aPass, setAEmail: (e) => this.setState({ aEmail: e.target.value }), setAPass: (e) => this.setState({ aPass: e.target.value }),
      aErr: s.aErr, aLogin: aLogin, aKey: (e) => { if (e.key === 'Enter') aLogin(); }, goSite: () => this.setState({ aview: 'site' }), aLogout: () => this.setState({ aview: 'login', aOk: false }),
      tOps: s.atab === 'ops', tList: s.atab === 'list', tSite: s.atab === 'site',
      nets: [['Instagram', 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'], ['Facebook', 'M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z'], ['WhatsApp Business', 'M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z'], ['Google Meu Negócio', 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'], ['TikTok', 'M14 3v11a4 4 0 1 1-4-4M14 3c0 3 2 5 5 5']].map((n) => ({ t: n[0], icon: n[1] }))
    };

    const LS = ['Novo', 'Contatado', 'Consulta marcada', 'Contratado']; const LC = [['#FEF3C7', '#92400E'], ['#E0F2FE', '#075985'], ['#EDE9FE', '#5B21B6'], ['#DCFCE7', '#166534']];
    const sendLead = () => { if (!sub) return; const x = this.state; const id = Math.max.apply(null, x.leads.map((l) => l.id)) + 1;
      this.setState({ leads: x.leads.concat([{ id: id, nome: 'Você (pelo site)', area: area.label, sit: sub.n, modo: MODES[x.m].label, st: 0, site: true }]), leadSent: true }); };
    const ldShown = s.leads.slice().reverse().filter((x) => s.opsF < 0 || x.st === s.opsF);
    return {
      ...common,
      sendLead: sendLead, leadSent: s.leadSent, waGeneric: 'https://wa.me/5562993752378?text=' + encodeURIComponent('Olá! Vim pelo site da Moraes Advocacia e gostaria de orientação.'),
      admNav: [['ops', 'Casos recebidos', 'M4 8h16v12H4zM9 8V5h6v3M4 13h16', s.leads.filter((x) => x.st === 0).length],['list', 'Conteúdo do site', 'M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2zM4 19V5', 0],['site', 'Site e redes', 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-1-3-2 .5-1.5-1.5.5-2-3-1-1 2h-2l-1-2-3 1 .5 2L6 7.5 4 7 3 10l2 1v2l-2 1 1 3 2-.5 1.5 1.5-.5 2 3 1 1-2h2l1 2 3-1-.5-2 1.5-1.5 2 .5 1-3-2-1z', 0]].map((n) => ({ t: n[1], icon: n[2], hasBadge: n[3] > 0, badge: String(n[3]), pick: () => this.setState({ atab: n[0] }),
        s: 'display: flex; gap: 10px; align-items: center; width: 100%; border: 0; border-radius: 10px; padding: 12px; cursor: pointer; font: 600 15px Inter, sans-serif; ' + (s.atab === n[0] ? 'background: ' + A + '; color: #FFFFFF' : 'background: transparent; color: rgba(255,255,255,.75)') })),
      admTitle: { ops: 'Casos recebidos', list: 'Conteúdo do site', site: 'Site e redes' }[s.atab],
      admKpis: [
        { l: 'Casos recebidos', v: String(s.leads.length), d: 'este mês' },
        { l: 'Novos', v: String(s.leads.filter((x) => x.st === 0).length), d: 'aguardando contato' },
        { l: 'Consultas marcadas', v: String(s.leads.filter((x) => x.st === 2).length), d: 'próximos 7 dias' },
        { l: 'Origem principal', v: 'Google', d: '58% dos contatos' }
      ],
      opsFilters: [['Todos', -1]].concat(LS.map((t, i) => [t, i])).map((f) => ({ t: f[0], pick: () => this.setState({ opsF: f[1] }), s: fchip(s.opsF === f[1]) })),
      opsRows: ldShown.map((x) => ({ a: x.area, b: x.nome, c: x.sit + ' · atendimento ' + x.modo.toLowerCase(), st: LS[x.st], pill: pillS(LC[x.st][0], LC[x.st][1]),
        rowS: 'display: flex; flex-wrap: wrap; gap: 12px; align-items: center; padding: 14px 18px; border-bottom: 1px solid #F1F5F9; background: ' + (x.site ? '#FFFBEB' : '#FFFFFF'),
        wa: 'https://wa.me/5562993752378?text=' + encodeURIComponent('Olá, ' + x.nome + '! Recebemos seu contato sobre ' + x.sit.toLowerCase() + '.'),
        hasAct: x.st < 3, actTxt: x.st < 3 ? LS[x.st + 1] : '',
        act: () => this.setState({ leads: this.state.leads.map((y) => y.id === x.id ? Object.assign({}, y, { st: Math.min(3, y.st + 1) }) : y) }) })),
      noOps: ldShown.length === 0,
      listRows: ['Divórcio em cartório: quando é possível?', 'Fui demitido: o que preciso conferir na rescisão?', 'Cobrança indevida: como agir?'].map((t, i) => { const on = !s.hidePost[i]; return { a: t, b: ['Família', 'Trabalho', 'Consumidor'][i] + ' · seção “Seus direitos”', c: ['1.204', '986', '742'][i] + ' leituras', icon: 'M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2zM4 19V5', op: on ? '1' : '.55', hasTg: true, tgLabel: on ? 'Publicado' : 'Rascunho',
        flip: () => { const h = Object.assign({}, this.state.hidePost); h[i] = !h[i]; this.setState({ hidePost: h }); }, tg: tgS(on), knob: knS(on) }; }),
      siteToggles: [['Aviso no topo do site', 'Mostra a faixa com o texto acima', 'avisoOn']].map((t) => ({ t: t[0], d: t[1], flip: () => this.setState({ [t[2]]: !this.state[t[2]] }), tg: tgS(s[t[2]]), knob: knS(s[t[2]]) })),
      ic: ic,
      areaCards: data.map((a) => ({ label: a.label, icon: a.icon, long: a.long, tags: a.tags.map((t) => ({ t: t })) })),
      areas: data.map((a, i) => ({ label: a.label, hint: a.hint, icon: a.icon, pick: () => this.setState({ a: i, s: -1 }),
        style: 'display: flex; gap: 14px; align-items: center; text-align: left; padding: 18px 20px; cursor: pointer; font-family: Inter, sans-serif; color: ' + (i === st.a ? '#FFFFFF; background: #13213A; border: 1.5px solid #13213A' : '#13213A; background: #FBFAF7; border: 1.5px solid #E5E1D8') })),
      subs: area ? area.subs.map((s, i) => ({ label: s.n, pick: () => this.setState({ s: i }), style: pill(i === st.s) })) : [],
      modes: MODES.map((m, i) => ({ label: m.label, icon: m.icon, pick: () => this.setState({ m: i }), style: pill(i === st.m) })),
      steps: steps, hasArea: !!area, hasSub: !!sub,
      subName: sub ? sub.n : '', docs: sub ? sub.d.map((t) => ({ t: t })) : [],
      waLink: 'https://wa.me/5562993752378?text=' + encodeURIComponent('Olá! Gostaria de orientação sobre ' + (sub ? sub.n : 'meu caso') + ' (atendimento ' + MODES[st.m].label.toLowerCase() + ').'),
      flow: [
        { k: '01', icon: ic.chat, t: 'Primeiro contato', d: 'Você conta seu caso pelo WhatsApp ou pelo site.' },
        { k: '02', icon: ic.search, t: 'Análise', d: 'Avaliamos os documentos e explicamos as opções.' },
        { k: '03', icon: ic.file, t: 'Estratégia', d: 'Definimos juntos o melhor caminho, com clareza de etapas.' },
        { k: '04', icon: ic.check, t: 'Acompanhamento', d: 'Você recebe atualizações em cada fase do processo.' }
      ],
      posts: posts.filter((p, i) => !st.hidePost[i]).map((p, i) => Object.assign({}, p, { open: st.post === i, cta: st.post === i ? 'Fechar' : 'Ler resumo →', toggle: () => this.setState({ post: st.post === i ? -1 : i }) })),
      faqs: faqData.map((f, i) => Object.assign({}, f, { open: st.faq === i, icon: st.faq === i ? '−' : '+', toggle: () => this.setState({ faq: st.faq === i ? -1 : i }) })),
      heroT: 'rotateX(' + st.ry + 'deg) rotateY(' + st.rx + 'deg)',
      heroMove: (e) => { const r = e.currentTarget.getBoundingClientRect(); this.setState({ rx: ((e.clientX - r.left) / r.width - 0.5) * 20, ry: -((e.clientY - r.top) / r.height - 0.5) * 16 }); },
      heroLeave: () => this.setState({ rx: 0, ry: 0 })
    };
  }
}
});
