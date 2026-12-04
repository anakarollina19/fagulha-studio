DCLite.register('Main', {
  helmet: `
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
<style>
body{margin:0;background:#0C0B0A}
a{color:#F4EFE6}a:hover{color:#FF6B2C}
@keyframes fg-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@keyframes fg-marq{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes fg-pop{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes fg-grow{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@keyframes fg-pulse{0%{box-shadow:0 0 0 0 rgba(74,222,128,.55)}100%{box-shadow:0 0 0 9px rgba(74,222,128,0)}}
@keyframes fg-orbit{from{transform:rotate(0)}to{transform:rotate(360deg)}}
.fg-float{animation:fg-float 7s ease-in-out infinite}.fg-float2{animation:fg-float 8s ease-in-out infinite 1s}
.fg-marq{animation:fg-marq 38s linear infinite}.fg-pop{animation:fg-pop .45s ease-out both}.fg-bar{transform-origin:bottom;animation:fg-grow .7s cubic-bezier(.2,.8,.2,1) both}
.fg-pulse{animation:fg-pulse 1.8s ease-out infinite}.fg-orbit{animation:fg-orbit 60s linear infinite}
.fg-link{transition:color .2s}.fg-link:hover{color:#FF6B2C}
.fg-btn{transition:transform .2s, box-shadow .2s}.fg-btn:hover{transform:translateY(-2px);box-shadow:0 14px 34px rgba(255,107,44,.28)}
.fg-ghost{transition:background .2s, border-color .2s}.fg-ghost:hover{background:rgba(244,239,230,.06);border-color:rgba(244,239,230,.4)}
.fg-case{transition:transform .25s, box-shadow .25s}
.fg-screen{scrollbar-width:none}.fg-screen::-webkit-scrollbar{display:none}
.fg-in{width:100%;box-sizing:border-box;border:1px solid rgba(244,239,230,.18);background:rgba(244,239,230,.04);color:#F4EFE6;border-radius:12px;padding:15px 16px;font:500 17px 'Inter Tight',sans-serif;outline:none}.fg-in:focus{border-color:#FF6B2C}
.fg-sw{transition:transform .15s}.fg-sw:hover{transform:scale(1.12)}
</style>
`,
  tpl: `
<div style="width: 100%; container-type: inline-size; font-family: 'Inter Tight', system-ui, sans-serif; color: #F4EFE6; background: #0C0B0A; position: relative">

<header style="position: sticky; top: 0; z-index: 20; padding: 18px 5%; background: rgba(12,11,10,.82); backdrop-filter: blur(14px); border-bottom: 1px solid rgba(244,239,230,.08)">
<div style="max-width: 1240px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 16px; align-items: center; justify-content: space-between">
<a href="#topo" style="display: flex; gap: 10px; align-items: center; text-decoration: none; color: #F4EFE6">
<svg width="30" height="30" viewBox="0 0 32 32" role="img" aria-label="Fagulha"><circle cx="16" cy="16" r="15" fill="none" stroke="rgba(244,239,230,.25)"></circle><path d="M16 5l2.6 8.4L27 16l-8.4 2.6L16 27l-2.6-8.4L5 16l8.4-2.6z" fill="#FF6B2C"></path></svg>
<span style="font-family: 'Instrument Serif', serif; font-size: 28px; line-height: 1; letter-spacing: -0.01em">fagulha</span>
</a>
<nav style="display: flex; flex-wrap: wrap; gap: 28px; align-items: center; font-size: 15px">
<a class="fg-link" href="#trabalhos" style="color: #CFC8BC; text-decoration: none">Trabalhos</a>
<a class="fg-link" href="#monte" style="color: #CFC8BC; text-decoration: none">Experimente</a>
<a class="fg-link" href="#processo" style="color: #CFC8BC; text-decoration: none">Processo</a>
<a class="fg-link" href="#investimento" style="color: #CFC8BC; text-decoration: none">Investimento</a>
<a href="{{ wa }}" class="fg-ghost" style="display: inline-flex; gap: 10px; align-items: center; color: #F4EFE6; text-decoration: none; border: 1px solid rgba(244,239,230,.2); border-radius: 999px; padding: 10px 16px; font-weight: 600"><span class="fg-pulse" style="width: 8px; height: 8px; border-radius: 50%; background: #4ADE80"></span>Fale com a gente</a>
</nav>
</div>
</header>

<section id="topo" style="padding: 90px 5% 70px; position: relative; overflow: hidden">
<div class="fg-orbit" style="position: absolute; width: 1100px; height: 1100px; right: -380px; top: -300px; border-radius: 50%; border: 1px solid rgba(244,239,230,.05)"></div>
<div style="position: absolute; width: 620px; height: 620px; right: -120px; top: 40px; border-radius: 50%; background: radial-gradient(circle, rgba(255,107,44,.16), rgba(255,107,44,0) 65%)"></div>
<div style="max-width: 1240px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 32px; align-items: center; position: relative">
<div style="flex: 1 1 420px; min-width: 0">
<p style="margin: 0; display: inline-flex; gap: 10px; align-items: center; font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .14em; color: #A39E95">ESTÚDIO DE SITES · ATENDIMENTO EM TODO O BRASIL</p>
<h1 style="margin: 22px 0 0; font-family: 'Instrument Serif', serif; font-weight: 400; font-size: clamp(50px, 8.2cqw, 108px); line-height: .95; letter-spacing: -0.02em">Sites que <em style="color: #FF6B2C">acendem</em><br>negócios.</h1>
<p style="margin: 28px 0 0; font-size: 20px; line-height: 1.6; color: #CFC8BC; max-width: 520px">Criamos sites sob medida, interativos e rápidos, que colocam sua empresa no Google e transformam visitas em clientes. Você vê o seu antes de pagar qualquer coisa.</p>
<div style="display: flex; flex-wrap: wrap; gap: 14px; align-items: center; margin-top: 38px">
<a href="#monte" class="fg-btn" style="display: inline-flex; gap: 10px; align-items: center; background: #F4EFE6; color: #0C0B0A; text-decoration: none; font-weight: 700; font-size: 17px; padding: 18px 28px; border-radius: 999px">Ver meu site em 10 segundos <span style="color: #FF6B2C">→</span></a>
<a href="#trabalhos" class="fg-link" style="color: #F4EFE6; text-decoration: none; font-weight: 600; font-size: 16px; padding: 18px 8px; border-bottom: 1px solid rgba(244,239,230,.25)">Conhecer trabalhos</a>
</div>
</div>
<div style="flex: 1 1 380px; min-width: 0; height: 520px; perspective: 1300px; display: flex; align-items: center; justify-content: center" onMouseMove="{{ heroMove }}" onMouseLeave="{{ heroLeave }}">
<div style="position: relative; width: 460px; max-width: 100%; height: 460px; transform-style: preserve-3d; transition: transform .2s ease-out; transform: {{ heroT }}">
<div style="position: absolute; left: 0; top: 70px; width: 300px; transform: translateZ(-60px) rotate(-8deg)"><div style="border-radius: 16px; overflow: hidden; background: #13213A; box-shadow: 0 40px 80px rgba(0,0,0,.6); border: 1px solid rgba(255,255,255,.08)"><div style="padding: 10px 14px; background: #0E1830; display: flex; gap: 5px"><span style="width: 7px; height: 7px; border-radius: 50%; background: #3B4D70"></span><span style="width: 7px; height: 7px; border-radius: 50%; background: #3B4D70"></span><span style="width: 7px; height: 7px; border-radius: 50%; background: #3B4D70"></span></div><div style="padding: 22px"><div style="font-family: 'Instrument Serif', serif; font-size: 24px; color: #D9C08C">Moraes</div><div style="height: 8px; width: 70%; background: #2F4570; border-radius: 4px; margin-top: 14px"></div><div style="height: 8px; width: 50%; background: #2F4570; border-radius: 4px; margin-top: 8px"></div><div style="display: inline-block; margin-top: 16px; background: #D9C08C; width: 90px; height: 26px"></div></div></div></div>
<div style="position: absolute; right: 0; top: 20px; width: 290px; transform: translateZ(10px) rotate(6deg)"><div style="border-radius: 16px; overflow: hidden; background: #FAF8F5; box-shadow: 0 40px 80px rgba(0,0,0,.6)"><div style="padding: 10px 14px; background: #EFE9E1; display: flex; gap: 5px"><span style="width: 7px; height: 7px; border-radius: 50%; background: #D5CCBF"></span><span style="width: 7px; height: 7px; border-radius: 50%; background: #D5CCBF"></span><span style="width: 7px; height: 7px; border-radius: 50%; background: #D5CCBF"></span></div><div style="padding: 20px"><div style="font-family: 'Instrument Serif', serif; font-size: 24px; color: #16191C">maré</div><div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-top: 14px"><div style="height: 70px; border-radius: 8px; background: #F6E5DE"></div><div style="height: 70px; border-radius: 8px; background: #E3E9F0"></div><div style="height: 70px; border-radius: 8px; background: #E8ECE3"></div></div><div style="margin-top: 12px; height: 26px; width: 110px; border-radius: 999px; background: #16191C"></div></div></div></div>
<div style="position: absolute; left: 70px; bottom: 10px; width: 320px; transform: translateZ(90px)"><div class="fg-float" style="border-radius: 18px; overflow: hidden; background: #FFFFFF; box-shadow: 0 50px 90px rgba(0,0,0,.65)"><div style="padding: 10px 14px; background: #EAF6F3; display: flex; gap: 5px; align-items: center"><span style="width: 7px; height: 7px; border-radius: 50%; background: #9FD8CB"></span><span style="width: 7px; height: 7px; border-radius: 50%; background: #9FD8CB"></span><span style="width: 7px; height: 7px; border-radius: 50%; background: #9FD8CB"></span><span style="margin-left: 8px; font-size: 10px; color: #3B5551">clinicasorriso.com.br</span></div><div style="padding: 20px; color: #12302B"><div style="font-weight: 800; font-size: 13px; color: #0F766E">Sorriso</div><div style="font-weight: 800; font-size: 20px; line-height: 1.15; margin-top: 8px">Seu sorriso em boas mãos</div><div style="display: flex; gap: 6px; margin-top: 12px"><span style="font-size: 10px; font-weight: 700; padding: 6px 10px; border-radius: 999px; background: #0F766E; color: #FFFFFF">Agendar</span><span style="font-size: 10px; font-weight: 700; padding: 6px 10px; border-radius: 999px; background: #EAF6F3; color: #0F766E">Seg 14:00</span></div></div></div></div>
<div style="position: absolute; right: 10px; bottom: 90px; transform: translateZ(140px)"><div class="fg-float2" style="display: flex; gap: 10px; align-items: center; background: #161412; border: 1px solid rgba(244,239,230,.12); color: #F4EFE6; border-radius: 14px; padding: 12px 14px; box-shadow: 0 20px 40px rgba(0,0,0,.5)"><span class="fg-pulse" style="width: 9px; height: 9px; border-radius: 50%; background: #4ADE80"></span><div><div style="font-size: 13px; font-weight: 700">Novo cliente</div><div style="font-size: 12px; color: #A39E95">veio pelo Google · agora</div></div></div></div>
</div>
</div>
</div>
<div style="max-width: 1240px; margin: 64px auto 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); border-top: 1px solid rgba(244,239,230,.1); position: relative">
<sc-for list="{{ heroStats }}" as="h" hint-placeholder-count="4"><div style="padding: 26px 20px 0 0"><div style="font-family: 'Instrument Serif', serif; font-size: 46px; line-height: 1">{{ h.v }}</div><div style="margin-top: 8px; font-size: 14px; color: #A39E95">{{ h.l }}</div></div></sc-for>
</div>
</section>

<div style="border-top: 1px solid rgba(244,239,230,.08); border-bottom: 1px solid rgba(244,239,230,.08); overflow: hidden; padding: 20px 0; background: #100F0D">
<div class="fg-marq" style="display: flex; gap: 48px; width: max-content; font-family: 'Instrument Serif', serif; font-size: 30px; color: #6E685F; white-space: nowrap">
<sc-for list="{{ marquee }}" as="m" hint-placeholder-count="14"><span style="display: inline-flex; gap: 48px; align-items: center">{{ m.t }}<span style="color: #FF6B2C; font-size: 18px">✦</span></span></sc-for>
</div>
</div>

<section style="padding: 110px 5%; background: #F4EFE6; color: #0C0B0A">
<div style="max-width: 1240px; margin: 0 auto">
<p style="margin: 0; font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .14em; color: #8A8378">01 — MANIFESTO</p>
<p style="margin: 22px 0 0; font-family: 'Instrument Serif', serif; font-size: clamp(34px, 7cqw, 64px); line-height: 1.08; letter-spacing: -0.01em; max-width: 1050px">Seu cliente decide em segundos se confia em você. A gente faz esses segundos <em style="color: #C2410C">trabalharem a seu favor</em>.</p>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 0; margin-top: 70px; border-top: 1px solid rgba(12,11,10,.15)">
<sc-for list="{{ principles }}" as="p" hint-placeholder-count="3"><div style="padding: 28px 28px 0 0"><div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #C2410C">{{ p.k }}</div><h3 style="margin: 12px 0 0; font-size: 22px; font-weight: 700; letter-spacing: -0.01em">{{ p.t }}</h3><p style="margin: 10px 0 0; color: #4F4A43; line-height: 1.65">{{ p.d }}</p></div></sc-for>
</div>
</div>
</section>

<section id="monte" style="padding: 110px 5%; position: relative; overflow: hidden">
<div style="position: absolute; width: 700px; height: 700px; left: -260px; bottom: -300px; border-radius: 50%; background: radial-gradient(circle, rgba(255,107,44,.12), rgba(255,107,44,0) 65%)"></div>
<div style="max-width: 1240px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 56px; align-items: center; position: relative">
<div style="flex: 1 1 400px; min-width: 0">
<p style="margin: 0; font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .14em; color: #A39E95">02 — EXPERIMENTE AO VIVO</p>
<h2 style="margin: 16px 0 0; font-family: 'Instrument Serif', serif; font-weight: 400; font-size: clamp(38px, 8cqw, 60px); line-height: 1.02">Veja o <em style="color: #FF6B2C">seu</em> site antes de pagar.</h2>
<p style="margin: 16px 0 0; color: #CFC8BC; font-size: 18px; line-height: 1.6">Digite o nome do seu negócio e escolha o segmento, a cor e os recursos. Clique nas páginas dentro da prévia.</p>
<label style="display: block; margin-top: 30px; font-size: 13px; color: #A39E95; font-family: 'JetBrains Mono', monospace; letter-spacing: .08em">NOME DO NEGÓCIO
<input class="fg-in" type="text" maxlength="28" placeholder="Ex.: Studio Bella" value="{{ bizName }}" onInput="{{ setName }}" style="margin-top: 10px"></label>
<p style="margin: 24px 0 10px; font-size: 13px; color: #A39E95; font-family: 'JetBrains Mono', monospace; letter-spacing: .08em">SEGMENTO</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px"><sc-for list="{{ cfgSectors }}" as="o" hint-placeholder-count="7"><button type="button" onClick="{{ o.pick }}" style="{{ o.s }}"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ o.icon }}"></path></svg>{{ o.label }}</button></sc-for></div>
<p style="margin: 24px 0 10px; font-size: 13px; color: #A39E95; font-family: 'JetBrains Mono', monospace; letter-spacing: .08em">COR E TEMA</p>
<div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center"><sc-for list="{{ cfgColors }}" as="c" hint-placeholder-count="8"><button type="button" class="fg-sw" aria-label="{{ c.name }}" onClick="{{ c.pick }}" style="{{ c.s }}"></button></sc-for><span style="width: 1px; height: 26px; background: rgba(244,239,230,.15); margin: 0 6px"></span><sc-for list="{{ cfgThemes }}" as="t" hint-placeholder-count="2"><button type="button" onClick="{{ t.pick }}" style="{{ t.s }}">{{ t.label }}</button></sc-for></div>
<p style="margin: 24px 0 10px; font-size: 13px; color: #A39E95; font-family: 'JetBrains Mono', monospace; letter-spacing: .08em">RECURSOS</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px"><sc-for list="{{ cfgExtras }}" as="x" hint-placeholder-count="4"><button type="button" onClick="{{ x.pick }}" style="{{ x.s }}"><span style="{{ x.box }}">{{ x.mark }}</span>{{ x.label }}</button></sc-for></div>
<a href="{{ cfgWa }}" class="fg-btn" style="display: inline-flex; gap: 10px; align-items: center; margin-top: 34px; background: #FF6B2C; color: #0C0B0A; text-decoration: none; font-weight: 700; font-size: 17px; padding: 18px 28px; border-radius: 999px">Quero esse site para {{ cfgShort }} →</a>
<p style="margin: 12px 0 0; color: #8A8378; font-size: 13px">A prévia completa é gratuita. Você só investe se aprovar.</p>
</div>
<div style="flex: 1 1 540px; min-width: 0; height: 580px; perspective: 1400px; display: flex; align-items: center; justify-content: center" onMouseMove="{{ cfgMove }}" onMouseLeave="{{ cfgLeave }}">
<div style="position: relative; width: 580px; max-width: 100%; height: 440px; transform-style: preserve-3d; transition: transform .2s ease-out; transform: {{ cfgT }}">
<div style="position: absolute; left: 0; top: 20px; width: 530px; max-width: 92%">
<div style="background: #1C1A17; border-radius: 18px 18px 0 0; padding: 12px 12px 0; box-shadow: 0 60px 100px rgba(0,0,0,.6); border: 1px solid rgba(244,239,230,.08)">
<div style="height: 310px; border-radius: 8px 8px 0 0; overflow: hidden; background: {{ pv.bg }}; color: {{ pv.fg }}; font-family: 'Inter Tight', sans-serif; transition: background .3s; display: flex; flex-direction: column; position: relative">
<div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; border-bottom: 1px solid {{ pv.line }}; flex: 0 0 auto">
<span style="display: flex; gap: 8px; align-items: center; font-weight: 800; font-size: 13px"><span style="width: 22px; height: 22px; border-radius: 7px; background: {{ pv.c }}; color: #FFFFFF; display: flex; align-items: center; justify-content: center"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ pv.icon }}"></path></svg></span>{{ pv.name }}</span>
<span style="display: flex; gap: 2px"><sc-for list="{{ pvTabs }}" as="t" hint-placeholder-count="4"><button type="button" onClick="{{ t.pick }}" style="{{ t.s }}">{{ t.t }}</button></sc-for></span>
</div>
<div class="fg-screen" style="flex: 1; overflow-y: auto">
<sc-if value="{{ pvHome }}" hint-placeholder-val="{{ true }}"><div class="fg-pop">
<sc-if value="{{ L0 }}" hint-placeholder-val="{{ true }}"><div>
<div style="padding: 16px; display: flex; gap: 14px; align-items: center">
<div style="flex: 1.2"><span style="display: inline-flex; gap: 5px; align-items: center; font-size: 8.5px; font-weight: 700; padding: 4px 8px; border-radius: 999px; background: {{ pv.soft }}; color: {{ pv.c }}"><span style="width: 5px; height: 5px; border-radius: 50%; background: #22C55E"></span>Agenda aberta esta semana</span>
<p style="margin: 8px 0 0; font-size: 19px; line-height: 1.1; font-weight: 800; letter-spacing: -0.01em">{{ pv.head }}</p>
<p style="margin: 6px 0 0; font-size: 9.5px; line-height: 1.5; opacity: .7">{{ pv.sub }}</p>
<p style="margin: 10px 0 5px; font-size: 8.5px; font-weight: 700; opacity: .6">PRÓXIMOS HORÁRIOS</p>
<div style="display: flex; gap: 5px"><span style="font-size: 8.5px; font-weight: 700; padding: 5px 7px; border-radius: 999px; background: {{ pv.c }}; color: #FFFFFF">Seg · 09:00</span><span style="font-size: 8.5px; font-weight: 700; padding: 5px 7px; border-radius: 999px; border: 1px solid {{ pv.line }}">Ter · 14:30</span><span style="font-size: 8.5px; font-weight: 700; padding: 5px 7px; border-radius: 999px; border: 1px solid {{ pv.line }}">Qua · 10:00</span></div>
<span style="display: inline-block; margin-top: 10px; background: {{ pv.c }}; color: #FFFFFF; font-size: 9.5px; font-weight: 700; padding: 8px 14px; border-radius: 999px">{{ pv.cta }}</span></div>
<div style="width: 140px; height: 176px; border-radius: 80px 80px 14px 14px; overflow: hidden; flex: 0 0 auto; background: {{ pv.soft }}"><img src="img/clinic_hero.svg" alt="" style="width: 100%; height: 100%; object-fit: cover"></div>
</div>
<div style="padding: 0 16px 16px"><p style="margin: 0 0 8px; font-size: 11px; font-weight: 800">Nossa equipe</p><div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px">
<div style="display: flex; gap: 6px; align-items: center"><img src="img/team1.svg" alt="" style="width: 30px; height: 30px; border-radius: 50%; object-fit: cover; object-position: bottom"><div style="font-size: 8.5px"><b>Dra. Ana</b><br><span style="opacity: .6">Ortodontia</span></div></div>
<div style="display: flex; gap: 6px; align-items: center"><img src="img/team2.svg" alt="" style="width: 30px; height: 30px; border-radius: 50%; object-fit: cover; object-position: bottom"><div style="font-size: 8.5px"><b>Dr. Paulo</b><br><span style="opacity: .6">Implantes</span></div></div>
<div style="display: flex; gap: 6px; align-items: center"><img src="img/team3.svg" alt="" style="width: 30px; height: 30px; border-radius: 50%; object-fit: cover; object-position: bottom"><div style="font-size: 8.5px"><b>Dra. Lia</b><br><span style="opacity: .6">Estética</span></div></div>
</div></div></div></sc-if>
<sc-if value="{{ L1 }}" hint-placeholder-val="{{ false }}"><div style="text-align: center; padding: 16px 16px 14px">
<p style="margin: 0; font-size: 8px; letter-spacing: .25em; font-weight: 700; color: {{ pv.c }}">COZINHA NA BRASA · DESDE 2009</p>
<p style="margin: 6px 0 0; font-family: 'Instrument Serif', serif; font-size: 26px; line-height: 1">{{ pv.head }}</p>
<div style="width: 96px; height: 96px; margin: 10px auto 0; border-radius: 50%; padding: 5px; border: 1px dashed {{ pv.c }}"><img src="img/hero_plate.svg" alt="" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover"></div>
<div style="display: flex; gap: 6px; justify-content: center; margin-top: 10px"><span style="font-size: 9.5px; font-weight: 700; padding: 7px 12px; border-radius: 4px; background: {{ pv.c }}; color: #FFFFFF">Pedir agora</span><span style="font-size: 9.5px; font-weight: 700; padding: 7px 12px; border-radius: 4px; border: 1px solid {{ pv.line }}">Reservar mesa</span></div>
<div style="text-align: left; margin-top: 14px; display: flex; flex-direction: column; gap: 7px">
<p style="margin: 0; font-family: 'Instrument Serif', serif; font-size: 16px">Destaques da casa</p>
<div style="display: flex; gap: 8px; align-items: center"><img src="img/pic.svg" alt="" style="width: 40px; height: 28px; border-radius: 4px; object-fit: cover"><span style="font-size: 10px; font-weight: 700">Picanha na brasa</span><span style="flex: 1; border-bottom: 1px dotted {{ pv.line }}; margin: 0 4px"></span><span style="font-size: 10px; font-weight: 700; color: {{ pv.c }}">R$ 89</span></div>
<div style="display: flex; gap: 8px; align-items: center"><img src="img/cos.svg" alt="" style="width: 40px; height: 28px; border-radius: 4px; object-fit: cover"><span style="font-size: 10px; font-weight: 700">Costela no bafo</span><span style="flex: 1; border-bottom: 1px dotted {{ pv.line }}; margin: 0 4px"></span><span style="font-size: 10px; font-weight: 700; color: {{ pv.c }}">R$ 79</span></div>
<div style="display: flex; gap: 8px; align-items: center"><img src="img/pud.svg" alt="" style="width: 40px; height: 28px; border-radius: 4px; object-fit: cover"><span style="font-size: 10px; font-weight: 700">Pudim da família</span><span style="flex: 1; border-bottom: 1px dotted {{ pv.line }}; margin: 0 4px"></span><span style="font-size: 10px; font-weight: 700; color: {{ pv.c }}">R$ 16</span></div>
</div></div></sc-if>
<sc-if value="{{ L2 }}" hint-placeholder-val="{{ false }}"><div style="padding: 18px 16px 16px">
<div style="text-align: center"><p style="margin: 0; font-size: 8px; letter-spacing: .3em; opacity: .6">STUDIO DE BELEZA</p><p style="margin: 6px 0 0; font-family: 'Instrument Serif', serif; font-style: italic; font-size: 27px; line-height: 1">{{ pv.head }}</p></div>
<div style="display: flex; gap: 8px; justify-content: center; align-items: flex-end; margin-top: 12px"><div style="width: 70px; height: 86px; border-radius: 40px 40px 6px 6px; background: linear-gradient(160deg, {{ pv.soft }}, {{ pv.c }})"></div><div style="width: 86px; height: 108px; border-radius: 50px 50px 6px 6px; background: linear-gradient(200deg, {{ pv.c }}, {{ pv.soft }}); display: flex; align-items: center; justify-content: center; color: #FFFFFF; font-family: 'Instrument Serif', serif; font-style: italic; font-size: 14px">{{ pv.name }}</div><div style="width: 70px; height: 86px; border-radius: 40px 40px 6px 6px; background: linear-gradient(160deg, {{ pv.c }}, {{ pv.soft }}); opacity: .7"></div></div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px 16px; margin-top: 14px"><sc-for list="{{ pv.services }}" as="v" hint-placeholder-count="4"><div style="display: flex; justify-content: space-between; font-size: 9.5px; border-bottom: 1px solid {{ pv.line }}; padding-bottom: 4px"><span style="font-family: 'Instrument Serif', serif; font-size: 12px">{{ v.n }}</span><span style="font-weight: 700; color: {{ pv.c }}">{{ v.p }}</span></div></sc-for></div>
<div style="text-align: center; margin-top: 12px"><span style="display: inline-block; font-size: 9.5px; letter-spacing: .12em; font-weight: 700; padding: 8px 16px; border-radius: 999px; border: 1px solid {{ pv.c }}; color: {{ pv.c }}">RESERVAR HORÁRIO</span></div>
</div></sc-if>
<sc-if value="{{ L3 }}" hint-placeholder-val="{{ false }}"><div>
<div style="background: {{ pv.c }}; color: #FFFFFF; text-align: center; font-size: 8.5px; font-weight: 700; padding: 5px">Frete grátis acima de R$ 199 · Cupom BEMVINDO10</div>
<div style="display: flex; gap: 10px; padding: 10px 14px 0"><div style="flex: 1; border-radius: 10px; background: {{ pv.soft }}; padding: 12px; display: flex; flex-direction: column; justify-content: center"><p style="margin: 0; font-size: 8px; letter-spacing: .15em; font-weight: 700; color: {{ pv.c }}">NOVA COLEÇÃO</p><p style="margin: 4px 0 0; font-size: 16px; font-weight: 800; line-height: 1.1">{{ pv.head }}</p><span style="align-self: flex-start; margin-top: 8px; font-size: 9px; font-weight: 700; padding: 6px 10px; border-radius: 999px; background: {{ pv.fg }}; color: {{ pv.bg }}">Comprar agora</span></div></div>
<div style="display: flex; gap: 5px; padding: 10px 14px 0"><span style="font-size: 8.5px; font-weight: 700; padding: 4px 9px; border-radius: 999px; background: {{ pv.fg }}; color: {{ pv.bg }}">Tudo</span><span style="font-size: 8.5px; padding: 4px 9px; border-radius: 999px; border: 1px solid {{ pv.line }}">Feminino</span><span style="font-size: 8.5px; padding: 4px 9px; border-radius: 999px; border: 1px solid {{ pv.line }}">Masculino</span><span style="font-size: 8.5px; padding: 4px 9px; border-radius: 999px; border: 1px solid {{ pv.line }}">Acessórios</span></div>
<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 7px; padding: 10px 14px 14px"><div style="border-radius: 8px; overflow: hidden; border: 1px solid {{ pv.line }}"><div style="height: 62px; background: #FCE8E2; display: flex; align-items: center; justify-content: center"><svg width="44" height="44" viewBox="0 0 100 100" aria-hidden="true"><path d="M30 15 L42 10 Q50 18 58 10 L70 15 L88 30 L78 42 L70 36 L70 90 L30 90 L30 36 L22 42 L12 30 Z" fill="#E76F51"></path></svg></div><div style="padding: 5px 6px"><div style="font-size: 8.5px; font-weight: 600">Camiseta</div><div style="font-size: 9px; font-weight: 800; color: {{ pv.c }}">R$ 89</div></div></div><div style="border-radius: 8px; overflow: hidden; border: 1px solid {{ pv.line }}"><div style="height: 62px; background: #E2F2EF; display: flex; align-items: center; justify-content: center"><svg width="44" height="44" viewBox="0 0 100 100" aria-hidden="true"><path d="M40 8 L44 8 L46 20 L54 20 L56 8 L60 8 L62 30 L82 92 L18 92 L38 30 Z" fill="#2A9D8F"></path></svg></div><div style="padding: 5px 6px"><div style="font-size: 8.5px; font-weight: 600">Vestido</div><div style="font-size: 9px; font-weight: 800; color: {{ pv.c }}">R$ 199</div></div></div><div style="border-radius: 8px; overflow: hidden; border: 1px solid {{ pv.line }}"><div style="height: 62px; background: #E6E7E8; display: flex; align-items: center; justify-content: center"><svg width="44" height="44" viewBox="0 0 100 100" aria-hidden="true"><path d="M8 62 Q10 46 28 46 L44 38 Q58 52 80 54 Q94 56 94 70 L94 76 L8 76 Z" fill="#3A3F44"></path></svg></div><div style="padding: 5px 6px"><div style="font-size: 8.5px; font-weight: 600">Tênis</div><div style="font-size: 9px; font-weight: 800; color: {{ pv.c }}">R$ 249</div></div></div><div style="border-radius: 8px; overflow: hidden; border: 1px solid {{ pv.line }}"><div style="height: 62px; background: #F6EBD6; display: flex; align-items: center; justify-content: center"><svg width="44" height="44" viewBox="0 0 100 100" aria-hidden="true"><path d="M18 40 L82 40 L76 90 L24 90 Z M34 40 Q34 14 50 14 Q66 14 66 40 L60 40 Q60 21 50 21 Q40 21 40 40 Z" fill="#C9A66B"></path></svg></div><div style="padding: 5px 6px"><div style="font-size: 8.5px; font-weight: 600">Bolsa</div><div style="font-size: 9px; font-weight: 800; color: {{ pv.c }}">R$ 139</div></div></div></div>
</div></sc-if>
<sc-if value="{{ L4 }}" hint-placeholder-val="{{ false }}"><div style="padding: 16px">
<div style="display: flex; gap: 14px; align-items: center">
<div style="flex: 1"><p style="margin: 0; font-size: 8px; letter-spacing: .25em; font-weight: 700; color: {{ pv.c }}">OAB/UF · DESDE 2010</p><div style="width: 30px; height: 1px; background: {{ pv.c }}; margin-top: 8px"></div><p style="margin: 8px 0 0; font-family: 'Instrument Serif', serif; font-size: 24px; line-height: 1.02">{{ pv.head }}</p><p style="margin: 6px 0 0; font-size: 9.5px; line-height: 1.5; opacity: .7">{{ pv.sub }}</p><span style="display: inline-block; margin-top: 10px; font-size: 9.5px; font-weight: 700; padding: 8px 14px; background: {{ pv.c }}; color: #FFFFFF">Agendar consulta</span></div>
<div style="width: 120px; height: 150px; flex: 0 0 auto; position: relative; overflow: hidden"><img src="img/lawyer.svg" alt="" style="width: 100%; height: 100%; object-fit: cover"><div style="position: absolute; inset: 6px; border: 1px solid rgba(217,192,140,.7)"></div></div>
</div>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0; margin-top: 14px; border-top: 1px solid {{ pv.line }}"><sc-for list="{{ pv.areas }}" as="a" hint-placeholder-count="3"><div style="padding: 8px 8px 0 0"><div style="font-family: 'Instrument Serif', serif; font-size: 18px; color: {{ pv.c }}">{{ a.k }}</div><div style="font-size: 9.5px; font-weight: 700">{{ a.t }}</div><div style="font-size: 8.5px; opacity: .6">{{ a.d }}</div></div></sc-for></div>
</div></sc-if>
<sc-if value="{{ L5 }}" hint-placeholder-val="{{ false }}"><div style="padding: 16px">
<p style="margin: 0; font-size: 26px; line-height: .95; font-weight: 800; font-style: italic; text-transform: uppercase; letter-spacing: -0.02em">Seu melhor<br><span style="color: {{ pv.c }}">resultado</span> começa hoje</p>
<div style="display: flex; gap: 8px; margin-top: 10px"><span style="font-size: 9.5px; font-weight: 800; text-transform: uppercase; padding: 8px 12px; background: {{ pv.c }}; color: #0C0B0A; transform: skewX(-8deg)">Aula grátis</span><span style="font-size: 9.5px; font-weight: 800; text-transform: uppercase; padding: 8px 12px; border: 1px solid {{ pv.line }}; transform: skewX(-8deg)">Ver planos</span></div>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; margin-top: 12px"><sc-for list="{{ pv.stats }}" as="f" hint-placeholder-count="3"><div><div style="font-size: 20px; font-weight: 800; font-style: italic; color: {{ pv.c }}">{{ f.v }}</div><div style="font-size: 8px; text-transform: uppercase; letter-spacing: .1em; opacity: .7">{{ f.l }}</div></div></sc-for></div>
<p style="margin: 12px 0 6px; font-size: 9px; font-weight: 800; letter-spacing: .15em">AULAS DE HOJE</p>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px"><div style="border-top: 3px solid {{ pv.c }}; background: {{ pv.soft }}; padding: 7px"><div style="font-size: 12px; font-weight: 800">07:00</div><div style="font-size: 9px; text-transform: uppercase">Funcional</div></div><div style="border-top: 3px solid {{ pv.c }}; background: {{ pv.soft }}; padding: 7px"><div style="font-size: 12px; font-weight: 800">18:30</div><div style="font-size: 9px; text-transform: uppercase">Spinning</div></div><div style="border-top: 3px solid {{ pv.c }}; background: {{ pv.soft }}; padding: 7px"><div style="font-size: 12px; font-weight: 800">19:30</div><div style="font-size: 9px; text-transform: uppercase">HIIT</div></div></div>
</div></sc-if>
<sc-if value="{{ L6 }}" hint-placeholder-val="{{ false }}"><div>
<div style="height: 8px; background: repeating-linear-gradient(-45deg, {{ pv.c }} 0 10px, {{ pv.fg }} 10px 20px)"></div>
<div style="padding: 14px 16px; display: flex; gap: 14px">
<div style="flex: 1.1"><p style="margin: 0; font-size: 19px; line-height: 1.08; font-weight: 800">{{ pv.head }}</p>
<div style="display: flex; flex-direction: column; gap: 4px; margin-top: 8px; font-size: 9.5px"><span><b style="color: {{ pv.c }}">✓</b> Orçamento grátis em até 24h</span><span><b style="color: {{ pv.c }}">✓</b> Profissionais com garantia</span><span><b style="color: {{ pv.c }}">✓</b> Atendimento no mesmo dia</span></div>
<div style="display: flex; gap: 8px; margin-top: 10px"><span style="width: 30px; height: 30px; border-radius: 8px; background: {{ pv.soft }}; color: {{ pv.c }}; display: flex; align-items: center; justify-content: center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z"></path></svg></span><span style="width: 30px; height: 30px; border-radius: 8px; background: {{ pv.soft }}; color: {{ pv.c }}; display: flex; align-items: center; justify-content: center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h12v5H4zM16 6h3v6h-7v3M11 15h2v6h-2z"></path></svg></span><span style="width: 30px; height: 30px; border-radius: 8px; background: {{ pv.soft }}; color: {{ pv.c }}; display: flex; align-items: center; justify-content: center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 6a4 4 0 0 0-5 5L3 17l4 4 6-6a4 4 0 0 0 5-5l-2 2-3-1-1-3z"></path></svg></span></div></div>
<div style="flex: 1; border: 1px solid {{ pv.line }}; border-radius: 10px; padding: 10px; display: flex; flex-direction: column; gap: 6px"><p style="margin: 0; font-size: 10.5px; font-weight: 800">Orçamento rápido</p><span style="font-size: 9px; border: 1px solid {{ pv.line }}; border-radius: 6px; padding: 6px 7px; opacity: .8">Serviço: Elétrica ▾</span><span style="font-size: 9px; border: 1px solid {{ pv.line }}; border-radius: 6px; padding: 6px 7px; opacity: .6">Seu bairro</span><span style="font-size: 9.5px; font-weight: 800; text-align: center; padding: 7px; border-radius: 6px; background: {{ pv.c }}; color: #FFFFFF">Receber orçamento</span></div>
</div>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; padding: 0 16px 14px"><sc-for list="{{ pv.stats }}" as="f" hint-placeholder-count="3"><div style="background: {{ pv.soft }}; border-radius: 8px; padding: 8px"><div style="font-size: 15px; font-weight: 800; color: {{ pv.c }}">{{ f.v }}</div><div style="font-size: 8.5px; opacity: .7">{{ f.l }}</div></div></sc-for></div>
</div></sc-if>
</div></sc-if>
<sc-if value="{{ pvServ }}" hint-placeholder-val="{{ false }}"><div class="fg-pop" style="padding: 14px 16px; display: flex; flex-direction: column; gap: 8px"><p style="margin: 0; font-size: 16px; font-weight: 800; font-family: {{ pv.hf }}">{{ pv.servTitle }}</p>
<sc-for list="{{ pv.services }}" as="v" hint-placeholder-count="4"><div style="display: flex; gap: 10px; align-items: center; border: 1px solid {{ pv.line }}; border-radius: 9px; padding: 8px 10px"><span style="width: 26px; height: 26px; border-radius: 7px; background: {{ pv.soft }}; color: {{ pv.c }}; display: flex; align-items: center; justify-content: center; flex: 0 0 auto"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ pv.icon }}"></path></svg></span><span style="flex: 1"><span style="display: block; font-size: 10.5px; font-weight: 700">{{ v.n }}</span><span style="display: block; font-size: 8.5px; opacity: .65">{{ v.d }}</span></span><span style="font-size: 10px; font-weight: 700; color: {{ pv.c }}">{{ v.p }}</span></div></sc-for></div></sc-if>
<sc-if value="{{ pvDepo }}" hint-placeholder-val="{{ false }}"><div class="fg-pop" style="padding: 14px 16px; display: flex; flex-direction: column; gap: 8px"><p style="margin: 0; font-size: 16px; font-weight: 800; font-family: {{ pv.hf }}">O que dizem os clientes</p>
<sc-for list="{{ pv.depos }}" as="d" hint-placeholder-count="2"><div style="border-radius: 10px; padding: 10px 12px; background: {{ pv.soft }}"><div style="color: #F59E0B; font-size: 10px">★★★★★</div><p style="margin: 4px 0 0; font-size: 10px; line-height: 1.45">“{{ d.t }}”</p><p style="margin: 4px 0 0; font-size: 9px; font-weight: 700; opacity: .7">{{ d.n }}</p></div></sc-for>
<p style="margin: 0; font-size: 8.5px; opacity: .55">Depoimentos de exemplo. No seu site entram avaliações reais.</p></div></sc-if>
<sc-if value="{{ pvCont }}" hint-placeholder-val="{{ false }}"><div class="fg-pop" style="padding: 14px 16px; display: flex; flex-direction: column; gap: 9px; font-size: 10px"><p style="margin: 0; font-size: 16px; font-weight: 800; font-family: {{ pv.hf }}">Fale com a gente</p>
<div style="display: flex; gap: 10px"><div style="flex: 1; display: flex; flex-direction: column; gap: 6px"><span>📍 Rua das Flores, 120 · Centro</span><span>🕘 {{ pv.hours }}</span><span>📞 (62) 9XXXX-XXXX</span><span style="margin-top: 4px; background: #22C55E; color: #FFFFFF; font-weight: 700; padding: 8px 10px; border-radius: 7px; text-align: center">Chamar no WhatsApp</span></div><div style="flex: 1; border-radius: 10px; background: {{ pv.soft }}; display: flex; align-items: center; justify-content: center; color: {{ pv.c }}; font-weight: 700">Mapa</div></div>
<sc-if value="{{ pvSocial }}" hint-placeholder-val="{{ true }}"><div style="display: flex; gap: 8px; align-items: center; border-top: 1px solid {{ pv.line }}; padding-top: 8px"><span style="font-weight: 700">Siga nas redes</span><span style="display: flex; gap: 6px"><span style="width: 20px; height: 20px; border-radius: 6px; background: {{ pv.c }}"></span><span style="width: 20px; height: 20px; border-radius: 6px; background: {{ pv.c }}"></span><span style="width: 20px; height: 20px; border-radius: 6px; background: {{ pv.c }}"></span><span style="width: 20px; height: 20px; border-radius: 6px; background: #22C55E"></span></span></div></sc-if></div></sc-if>
<sc-if value="{{ pvAdm }}" hint-placeholder-val="{{ false }}"><div class="fg-pop" style="display: flex; min-height: 100%"><div style="width: 70px; background: #0C0B0A; padding: 10px 6px; display: flex; flex-direction: column; gap: 6px"><span style="height: 8px; border-radius: 3px; background: {{ pv.c }}"></span><span style="height: 6px; border-radius: 3px; background: #2A2723"></span><span style="height: 6px; border-radius: 3px; background: #2A2723"></span><span style="height: 6px; border-radius: 3px; background: #2A2723"></span></div>
<div style="flex: 1; padding: 12px; display: flex; flex-direction: column; gap: 8px; background: {{ pv.admBg }}"><p style="margin: 0; font-size: 12px; font-weight: 800">Painel · {{ pv.name }}</p>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px"><sc-for list="{{ pv.kpis }}" as="k" hint-placeholder-count="3"><div style="background: {{ pv.bg }}; border: 1px solid {{ pv.line }}; border-radius: 8px; padding: 7px"><div style="font-size: 8px; opacity: .65">{{ k.l }}</div><div style="font-size: 14px; font-weight: 800; color: {{ pv.c }}">{{ k.v }}</div></div></sc-for></div>
<sc-for list="{{ pv.rows }}" as="r" hint-placeholder-count="3"><div style="display: flex; justify-content: space-between; align-items: center; background: {{ pv.bg }}; border: 1px solid {{ pv.line }}; border-radius: 7px; padding: 6px 8px; font-size: 9px"><span style="font-weight: 700">{{ r.a }}</span><span style="opacity: .7">{{ r.b }}</span><span style="font-weight: 700; color: {{ pv.c }}">{{ r.c }}</span></div></sc-for></div></div></sc-if>
</div>
<sc-if value="{{ pvChat }}" hint-placeholder-val="{{ false }}"><span style="position: absolute; right: 10px; bottom: 10px; width: 30px; height: 30px; border-radius: 50%; background: {{ pv.c }}; color: #FFFFFF; display: flex; align-items: center; justify-content: center; box-shadow: 0 6px 14px rgba(0,0,0,.25)"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H8l-4 4z"></path></svg></span></sc-if>
</div>
</div>
<div style="height: 16px; margin: 0 -26px; background: #2A2723; border-radius: 0 0 14px 14px; box-shadow: 0 30px 40px rgba(0,0,0,.45)"></div>
</div>
<div style="position: absolute; right: -10px; top: 80px; transform: translateZ(110px)"><div style="width: 150px; height: 300px; box-sizing: border-box; padding: 8px; border-radius: 26px; background: #1C1A17; box-shadow: 0 30px 60px rgba(0,0,0,.6); border: 1px solid rgba(244,239,230,.1)"><div style="height: 100%; border-radius: 19px; overflow: hidden; background: {{ pv.bg }}; color: {{ pv.fg }}; padding: 18px 10px 10px; box-sizing: border-box; display: flex; flex-direction: column; gap: 7px; font-family: 'Inter Tight', sans-serif">
<span style="display: flex; gap: 5px; align-items: center; font-weight: 800; font-size: 9px"><span style="width: 14px; height: 14px; border-radius: 4px; background: {{ pv.c }}"></span>{{ pv.name }}</span><p style="margin: 6px 0 0; font-size: 13px; line-height: 1.1; font-weight: 800; font-family: {{ pv.hf }}; {{ pv.phHeadS }}">{{ pv.head }}</p>
<div style="flex: 1; border-radius: {{ pv.phR }}; background: {{ pv.soft }}; display: flex; align-items: center; justify-content: center; color: {{ pv.c }}; overflow: hidden">
<sc-if value="{{ pv.hasImg }}" hint-placeholder-val="{{ false }}"><img src="{{ pv.phImg }}" alt="" style="width: 100%; height: 100%; object-fit: cover"></sc-if>
<sc-if value="{{ pv.noImg }}" hint-placeholder-val="{{ true }}"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ pv.icon }}"></path></svg></sc-if>
</div>
<span style="background: {{ pv.c }}; color: {{ pv.ctaFg }}; font-size: 9px; font-weight: 700; padding: 8px; border-radius: {{ pv.btnR }}; text-align: center; {{ pv.phHeadS }}">{{ pv.cta }}</span></div></div></div>
<div style="position: absolute; left: -20px; bottom: 6px; transform: translateZ(160px)"><div class="fg-float" style="background: #F4EFE6; color: #0C0B0A; border-radius: 14px; padding: 12px 16px; box-shadow: 0 20px 40px rgba(0,0,0,.4); display: flex; gap: 10px; align-items: center; font-weight: 700; font-size: 14px"><span style="width: 28px; height: 28px; border-radius: 50%; background: #DCFCE7; color: #16A34A; display: flex; align-items: center; justify-content: center">✓</span>Pronto para o Google</div></div>
</div>
</div>
</div>
</section>

<section id="trabalhos" style="padding: 110px 5%; background: #F4EFE6; color: #0C0B0A">
<div style="max-width: 1240px; margin: 0 auto">
<div style="display: flex; flex-wrap: wrap; gap: 20px; justify-content: space-between; align-items: flex-end">
<div><p style="margin: 0; font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .14em; color: #8A8378">03 — TRABALHOS</p><h2 style="margin: 16px 0 0; font-family: 'Instrument Serif', serif; font-weight: 400; font-size: clamp(38px, 8cqw, 64px); line-height: 1">Cada site, uma <em style="color: #C2410C">identidade</em>.</h2></div>
<p style="margin: 0; max-width: 380px; color: #4F4A43; line-height: 1.6">Nada de modelo pronto. Cada projeto tem marca, cores, funções e um painel próprio. Clique para abrir e usar.</p>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; margin-top: 48px; perspective: 1200px">
<sc-for list="{{ cases }}" as="c" hint-placeholder-count="4">
<a href="{{ c.href }}" class="fg-case" onMouseMove="{{ c.move }}" onMouseLeave="{{ c.leave }}" style="display: block; text-decoration: none; color: #0C0B0A; border-radius: 22px; overflow: hidden; background: #FFFFFF; transform-style: preserve-3d; transform: {{ c.t }}; box-shadow: {{ c.sh }}">
<div style="height: 260px; background: {{ c.bg }}; position: relative; overflow: hidden; display: flex; align-items: flex-end; padding: 22px; box-sizing: border-box">
<div style="position: absolute; right: -30px; top: 26px; width: 70%; height: 180px; border-radius: 12px; background: {{ c.panel }}; box-shadow: 0 20px 40px rgba(0,0,0,.25); transform: rotate(-4deg)"><div style="height: 18px; border-bottom: 1px solid rgba(0,0,0,.08)"></div><div style="padding: 14px"><div style="height: 10px; width: 60%; border-radius: 4px; background: {{ c.fg }}; opacity: .8"></div><div style="height: 7px; width: 80%; border-radius: 4px; background: {{ c.fg }}; opacity: .25; margin-top: 10px"></div><div style="height: 7px; width: 50%; border-radius: 4px; background: {{ c.fg }}; opacity: .25; margin-top: 6px"></div><div style="height: 22px; width: 70px; border-radius: 999px; background: {{ c.fg }}; margin-top: 14px"></div></div></div>
<span style="position: relative; font-family: 'Instrument Serif', serif; font-size: 34px; line-height: 1; color: {{ c.fg }}">{{ c.name }}</span>
</div>
<div style="padding: 20px 22px 22px">
<div style="display: flex; justify-content: space-between; gap: 10px; align-items: baseline"><h3 style="margin: 0; font-size: 18px; font-weight: 700">{{ c.kind }}</h3><span style="font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8A8378">{{ c.num }}</span></div>
<p style="margin: 8px 0 0; color: #4F4A43; line-height: 1.55; font-size: 15px">{{ c.desc }}</p>
<div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 14px"><sc-for list="{{ c.tags }}" as="t" hint-placeholder-count="3"><span style="font-size: 12px; font-weight: 600; padding: 5px 10px; border-radius: 999px; background: #F4EFE6; color: #4F4A43">{{ t.t }}</span></sc-for></div>
<p style="margin: 16px 0 0; font-weight: 700; color: #C2410C">Abrir projeto ↗</p>
</div>
</a>
</sc-for>
</div>
</div>
</section>

<section id="celular" style="padding: 110px 5%; overflow: hidden">
<div style="max-width: 1240px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 64px; align-items: center">
<div style="flex: 1 1 420px; min-width: 0">
<p style="margin: 0; font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .14em; color: #A39E95">04 — NA PALMA DA MÃO</p>
<h2 style="margin: 16px 0 0; font-family: 'Instrument Serif', serif; font-weight: 400; font-size: clamp(38px, 8cqw, 60px); line-height: 1.02">Pensado primeiro para o <em style="color: #FF6B2C">celular</em>.</h2>
<p style="margin: 16px 0 0; color: #CFC8BC; font-size: 18px; line-height: 1.6">É lá que seus clientes estão. Escolha um projeto e use de verdade: role, agende, monte um pedido.</p>
<div style="display: flex; flex-direction: column; gap: 10px; margin-top: 30px"><sc-for list="{{ phTabs }}" as="t" hint-placeholder-count="4"><button type="button" onClick="{{ t.pick }}" style="{{ t.style }}"><span style="{{ t.dot }}"></span><span style="flex: 1; text-align: left"><span style="display: block; font-weight: 700; font-size: 16px">{{ t.name }}</span><span style="display: block; font-size: 14px; opacity: .7; margin-top: 2px">{{ t.what }}</span></span><span style="font-family: 'JetBrains Mono', monospace; font-size: 12px; opacity: .6">{{ t.k }}</span></button></sc-for></div>
</div>
<div style="flex: 0 1 418px; min-width: 0; display: flex; justify-content: center; position: relative">
<div style="position: absolute; width: 460px; height: 460px; border-radius: 50%; background: radial-gradient(circle, rgba(255,107,44,.2), rgba(255,107,44,0) 65%); top: 200px"></div>
<div class="fg-float" style="width: 100%; max-width: 418px; height: 860px; box-sizing: border-box; padding: 14px; border-radius: 58px; background: #1C1A17; box-shadow: 0 0 0 1px rgba(244,239,230,.12), 0 60px 100px rgba(0,0,0,.6); position: relative; animation-duration: 9s">
<div style="position: absolute; top: 26px; left: 50%; margin-left: -55px; width: 110px; height: 30px; border-radius: 16px; background: #000000; z-index: 5"></div>
<div class="fg-screen" style="width: 100%; height: 832px; border-radius: 44px; overflow-y: auto; overflow-x: hidden; background: #FFFFFF; transform: translateZ(0)">
<sc-if value="{{ ph0 }}" hint-placeholder-val="{{ true }}"><dc-import name="Clinica" hint-size="100%,7000px"></dc-import></sc-if>
<sc-if value="{{ ph1 }}" hint-placeholder-val="{{ false }}"><dc-import name="Restaurante" hint-size="100%,6000px"></dc-import></sc-if>
<sc-if value="{{ ph2 }}" hint-placeholder-val="{{ false }}"><dc-import name="Advocacia" hint-size="100%,6000px"></dc-import></sc-if>
<sc-if value="{{ ph3 }}" hint-placeholder-val="{{ false }}"><dc-import name="Loja" hint-size="100%,4000px"></dc-import></sc-if>
</div>
</div>
</div>
</div>
</section>

<section id="resultados" style="padding: 110px 5%; background: #161412; border-top: 1px solid rgba(244,239,230,.06); border-bottom: 1px solid rgba(244,239,230,.06)">
<div style="max-width: 1240px; margin: 0 auto">
<div style="display: flex; flex-wrap: wrap; gap: 20px; justify-content: space-between; align-items: flex-end">
<div><p style="margin: 0; font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .14em; color: #A39E95">05 — RESULTADO À VISTA</p><h2 style="margin: 16px 0 0; font-family: 'Instrument Serif', serif; font-weight: 400; font-size: clamp(36px, 7.5cqw, 56px); line-height: 1.02; max-width: 720px">Você acompanha cada cliente que o site traz.</h2></div>
<span style="font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .08em; color: #FBBF24; border: 1px solid rgba(251,191,36,.35); border-radius: 999px; padding: 7px 12px">EXEMPLO DE PAINEL · DADOS ILUSTRATIVOS</span>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 34px"><sc-for list="{{ tabs }}" as="t" hint-placeholder-count="3"><button type="button" onClick="{{ t.pick }}" style="{{ t.style }}">{{ t.label }}</button></sc-for></div>
<div style="display: flex; flex-wrap: wrap; gap: 20px; margin-top: 24px">
<div style="flex: 1 1 300px; min-width: 0; display: flex; flex-direction: column; gap: 1px; background: rgba(244,239,230,.08); border-radius: 18px; overflow: hidden">
<sc-for list="{{ metrics }}" as="m" hint-placeholder-count="3"><div class="fg-pop" style="background: #161412; padding: 24px"><div style="font-family: 'Instrument Serif', serif; font-size: 48px; line-height: 1; color: #FF6B2C">{{ m.v }}</div><div style="margin-top: 8px; color: #CFC8BC">{{ m.l }}</div></div></sc-for>
</div>
<div style="flex: 2 1 480px; min-width: 0; border: 1px solid rgba(244,239,230,.08); border-radius: 18px; padding: 28px; box-sizing: border-box">
<div style="display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap"><span style="font-weight: 600">Contatos pelo WhatsApp por mês · {{ tabName }}</span><span style="display: inline-flex; gap: 14px; font-size: 13px; color: #A39E95"><span><span style="display: inline-block; width: 10px; height: 10px; border-radius: 3px; background: #4A453E; margin-right: 6px"></span>antes</span><span><span style="display: inline-block; width: 10px; height: 10px; border-radius: 3px; background: #FF6B2C; margin-right: 6px"></span>com o site</span></span></div>
<div style="height: 250px; display: flex; gap: 16px; align-items: flex-end; margin-top: 26px; border-bottom: 1px solid rgba(244,239,230,.12)"><sc-for list="{{ bars }}" as="b" hint-placeholder-count="6"><div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px"><span style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #CFC8BC">{{ b.n }}</span><div class="fg-bar" style="width: 100%; max-width: 56px; border-radius: 6px 6px 0 0; height: {{ b.h }}px; background: {{ b.c }}"></div></div></sc-for></div>
<div style="display: flex; gap: 16px; margin-top: 10px"><sc-for list="{{ bars }}" as="b" hint-placeholder-count="6"><span style="flex: 1; text-align: center; font-size: 12px; color: #8A8378">{{ b.m }}</span></sc-for></div>
</div>
</div>
</div>
</section>

<section id="processo" style="padding: 110px 5%">
<div style="max-width: 1240px; margin: 0 auto">
<p style="margin: 0; font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .14em; color: #A39E95">06 — PROCESSO</p>
<h2 style="margin: 16px 0 0; font-family: 'Instrument Serif', serif; font-weight: 400; font-size: clamp(38px, 8cqw, 60px); line-height: 1.02">Simples do começo ao <em style="color: #FF6B2C">ar</em>.</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 0; margin-top: 56px">
<sc-for list="{{ steps }}" as="p" hint-placeholder-count="4"><div style="border-top: 1px solid rgba(244,239,230,.14); padding: 26px 28px 0 0; position: relative"><span style="position: absolute; top: -5px; left: 0; width: 9px; height: 9px; border-radius: 50%; background: {{ p.dot }}"></span><div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #FF6B2C">{{ p.k }}</div><h3 style="margin: 12px 0 0; font-size: 22px; font-weight: 700">{{ p.t }}</h3><p style="margin: 10px 0 0; color: #A39E95; line-height: 1.6">{{ p.d }}</p></div></sc-for>
</div>
</div>
</section>

<section id="investimento" style="padding: 110px 5%; background: #F4EFE6; color: #0C0B0A">
<div style="max-width: 1240px; margin: 0 auto">
<div style="display: flex; flex-wrap: wrap; gap: 20px; justify-content: space-between; align-items: flex-end">
<div><p style="margin: 0; font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .14em; color: #8A8378">07 — INVESTIMENTO</p><h2 style="margin: 16px 0 0; font-family: 'Instrument Serif', serif; font-weight: 400; font-size: clamp(38px, 8cqw, 60px); line-height: 1.02">Comece sem <em style="color: #C2410C">risco</em>.</h2></div>
<p style="margin: 0; max-width: 380px; color: #4F4A43; line-height: 1.6">Cada negócio é único, então cada proposta também. O primeiro passo é sempre gratuito.</p>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; margin-top: 48px">
<div style="background: #0C0B0A; color: #F4EFE6; border-radius: 22px; padding: 34px; display: flex; flex-direction: column; gap: 16px; position: relative; overflow: hidden">
<div style="position: absolute; right: -60px; top: -60px; width: 220px; height: 220px; border-radius: 50%; background: radial-gradient(circle, rgba(255,107,44,.35), rgba(255,107,44,0) 70%)"></div>
<span style="align-self: flex-start; font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .1em; color: #0C0B0A; background: #FF6B2C; border-radius: 999px; padding: 6px 12px; position: relative">GRATUITO</span>
<h3 style="margin: 0; font-family: 'Instrument Serif', serif; font-weight: 400; font-size: 38px; line-height: 1; position: relative">Prévia do seu site</h3>
<p style="margin: 0; color: #CFC8BC; line-height: 1.65; position: relative">Montamos a página inicial do seu site com a sua marca. Gostou, seguimos. Não gostou, você não paga nada.</p>
<a href="{{ wa }}" class="fg-btn" style="margin-top: auto; text-align: center; background: #F4EFE6; color: #0C0B0A; text-decoration: none; font-weight: 700; padding: 15px; border-radius: 999px; position: relative">Pedir minha prévia</a>
</div>
<div style="background: #FFFFFF; border-radius: 22px; padding: 34px; display: flex; flex-direction: column; gap: 16px; border: 1px solid rgba(12,11,10,.08)">
<span style="align-self: flex-start; font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .1em; color: #8A8378; border: 1px solid rgba(12,11,10,.15); border-radius: 999px; padding: 6px 12px">SOB MEDIDA</span>
<h3 style="margin: 0; font-family: 'Instrument Serif', serif; font-weight: 400; font-size: 38px; line-height: 1">Site completo</h3>
<p style="margin: 0; color: #4F4A43; line-height: 1.65">Da página única ao site com agendamento, cardápio, loja e painel administrativo. Você escolhe as funções.</p>
<a href="{{ wa }}" class="fg-ghost" style="margin-top: auto; text-align: center; border: 1px solid rgba(12,11,10,.25); color: #0C0B0A; text-decoration: none; font-weight: 700; padding: 15px; border-radius: 999px">Pedir proposta</a>
</div>
<div style="background: #FFFFFF; border-radius: 22px; padding: 34px; display: flex; flex-direction: column; gap: 16px; border: 1px solid rgba(12,11,10,.08)">
<span style="align-self: flex-start; font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .1em; color: #8A8378; border: 1px solid rgba(12,11,10,.15); border-radius: 999px; padding: 6px 12px">MENSAL</span>
<h3 style="margin: 0; font-family: 'Instrument Serif', serif; font-weight: 400; font-size: 38px; line-height: 1">Manutenção personalizada</h3>
<p style="margin: 0; color: #4F4A43; line-height: 1.65">Atualizações, segurança, backup e o relatório de resultados todo mês. Você foca no seu negócio.</p>
<a href="{{ wa }}" class="fg-ghost" style="margin-top: auto; text-align: center; border: 1px solid rgba(12,11,10,.25); color: #0C0B0A; text-decoration: none; font-weight: 700; padding: 15px; border-radius: 999px">Saber mais</a>
</div>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 12px 28px; align-items: center; margin-top: 28px; padding: 22px 26px; border-radius: 18px; border: 1px solid rgba(12,11,10,.1)">
<span style="font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .1em; color: #8A8378">FORMAS DE PAGAMENTO</span>
<sc-for list="{{ payments }}" as="p" hint-placeholder-count="4"><span style="display: inline-flex; gap: 8px; align-items: center; font-weight: 600"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C2410C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ p.icon }}"></path></svg>{{ p.t }}<span style="color: #8A8378; font-weight: 500">{{ p.d }}</span></span></sc-for>
</div>
</div>
</section>

<section style="padding: 110px 5%">
<div style="max-width: 1240px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 56px">
<div style="flex: 1 1 380px; min-width: 0">
<p style="margin: 0; font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .14em; color: #A39E95">08 — COMPROMISSOS</p>
<h2 style="margin: 16px 0 0; font-family: 'Instrument Serif', serif; font-weight: 400; font-size: clamp(36px, 7.5cqw, 52px); line-height: 1.04">O que você pode esperar de nós.</h2>
<div style="margin-top: 34px; width: 150px; height: 150px; border-radius: 50%; border: 1px solid rgba(244,239,230,.2); display: flex; align-items: center; justify-content: center; position: relative">
<div class="fg-orbit" style="position: absolute; inset: 8px; border-radius: 50%; border: 1px dashed rgba(255,107,44,.5)"></div>
<div style="text-align: center"><div style="font-family: 'Instrument Serif', serif; font-size: 34px; line-height: 1">100%</div><div style="font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: .1em; color: #A39E95; margin-top: 4px">SEM RISCO</div></div>
</div>
</div>
<div style="flex: 2 1 520px; min-width: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1px; background: rgba(244,239,230,.08); border-radius: 20px; overflow: hidden">
<sc-for list="{{ promises }}" as="p" hint-placeholder-count="6"><div style="background: #0C0B0A; padding: 26px"><span style="color: #FF6B2C"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ p.icon }}"></path></svg></span><h3 style="margin: 14px 0 0; font-size: 18px; font-weight: 700">{{ p.t }}</h3><p style="margin: 8px 0 0; color: #A39E95; line-height: 1.6; font-size: 15px">{{ p.d }}</p></div></sc-for>
</div>
</div>
</section>

<section style="padding: 0 5% 110px">
<div style="max-width: 900px; margin: 0 auto">
<p style="margin: 0; font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: .14em; color: #A39E95">09 — PERGUNTAS</p>
<div style="margin-top: 24px; border-top: 1px solid rgba(244,239,230,.12)">
<sc-for list="{{ faqs }}" as="f" hint-placeholder-count="5"><div style="border-bottom: 1px solid rgba(244,239,230,.12)">
<button type="button" onClick="{{ f.toggle }}" style="width: 100%; text-align: left; background: none; border: 0; padding: 26px 0; display: flex; justify-content: space-between; gap: 16px; align-items: center; font-family: 'Instrument Serif', serif; font-size: 28px; color: #F4EFE6; cursor: pointer">{{ f.q }}<span style="{{ f.iconS }}">+</span></button>
<sc-if value="{{ f.open }}" hint-placeholder-val="{{ false }}"><p class="fg-pop" style="margin: 0; padding: 0 0 26px; color: #CFC8BC; line-height: 1.7; font-size: 17px; max-width: 720px">{{ f.a }}</p></sc-if>
</div></sc-for>
</div>
</div>
</section>

<section style="padding: 120px 5%; background: #F4EFE6; color: #0C0B0A; position: relative; overflow: hidden">
<div style="position: absolute; width: 900px; height: 900px; left: 50%; top: 50%; margin: -450px 0 0 -450px; border-radius: 50%; border: 1px solid rgba(12,11,10,.06)"></div>
<div style="max-width: 1100px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 48px; align-items: center; position: relative">
<div style="flex: 1 1 480px; min-width: 0">
<h2 style="margin: 0; font-family: 'Instrument Serif', serif; font-weight: 400; font-size: clamp(48px, 10cqw, 96px); line-height: .95; letter-spacing: -0.02em">Vamos acender o seu <em style="color: #C2410C">negócio?</em></h2>
<p style="margin: 22px 0 0; font-size: 19px; line-height: 1.6; color: #4F4A43; max-width: 480px">Conte um pouco sobre a sua empresa. Em até 24 horas úteis você recebe a ideia da sua prévia.</p>
</div>
<div style="flex: 1 1 360px; min-width: 0; background: #0C0B0A; color: #F4EFE6; border-radius: 24px; padding: 30px; box-sizing: border-box">
<div style="display: flex; gap: 14px; align-items: center"><span style="width: 52px; height: 52px; border-radius: 50%; background: #1C1A17; display: flex; align-items: center; justify-content: center"><svg width="24" height="24" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 5l2.6 8.4L27 16l-8.4 2.6L16 27l-2.6-8.4L5 16l8.4-2.6z" fill="#FF6B2C"></path></svg></span><div><div style="font-weight: 700; font-size: 17px">Equipe Fagulha</div><div style="display: inline-flex; gap: 6px; align-items: center; font-size: 13px; color: #A39E95"><span class="fg-pulse" style="width: 7px; height: 7px; border-radius: 50%; background: #4ADE80"></span>Atendimento pelo WhatsApp</div></div></div>
<p style="margin: 22px 0 10px; font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: .1em; color: #A39E95">SOBRE O QUE QUER CONVERSAR?</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px"><sc-for list="{{ topics }}" as="t" hint-placeholder-count="4"><button type="button" onClick="{{ t.pick }}" style="{{ t.s }}">{{ t.t }}</button></sc-for></div>
<a href="{{ waTopic }}" class="fg-btn" style="display: flex; gap: 10px; justify-content: center; align-items: center; margin-top: 22px; background: #FF6B2C; color: #0C0B0A; text-decoration: none; font-weight: 700; padding: 16px; border-radius: 999px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"></path></svg>Iniciar conversa</a>
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; margin-top: 16px; font-size: 13px; color: #A39E95"><span>(62) 99375-2378</span><span>[seu@email.com]</span><span>@[seuinstagram]</span></div>
</div>
</div>
</section>

<footer style="padding: 40px 5% 30px; border-top: 1px solid rgba(244,239,230,.08)">
<div style="max-width: 1240px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 20px; justify-content: space-between; align-items: flex-end">
<div><div style="font-family: 'Instrument Serif', serif; font-size: 64px; line-height: .9; color: #2A2723">fagulha</div><div style="margin-top: 10px; font-size: 13px; color: #8A8378">© 2026 Fagulha · Sites que acendem negócios</div></div>
<div style="display: flex; flex-wrap: wrap; gap: 24px; font-size: 14px"><a class="fg-link" href="#trabalhos" style="color: #A39E95; text-decoration: none">Trabalhos</a><a class="fg-link" href="#monte" style="color: #A39E95; text-decoration: none">Experimente</a><a class="fg-link" href="#investimento" style="color: #A39E95; text-decoration: none">Investimento</a><a class="fg-link" href="#" style="color: #A39E95; text-decoration: none">Instagram</a></div>
</div>
</footer>

<a href="{{ wa }}" aria-label="Conversar pelo WhatsApp" class="fg-ghost" style="position: fixed; right: 22px; bottom: 22px; z-index: 30; display: inline-flex; gap: 10px; align-items: center; background: rgba(22,20,18,.92); backdrop-filter: blur(10px); color: #F4EFE6; text-decoration: none; border: 1px solid rgba(244,239,230,.16); border-radius: 999px; padding: 11px 16px 11px 12px; font-weight: 600; font-size: 14px; box-shadow: 0 14px 30px rgba(0,0,0,.4)"><span style="width: 30px; height: 30px; border-radius: 50%; background: #22C55E; color: #FFFFFF; display: flex; align-items: center; justify-content: center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"></path></svg></span>Conversar</a>
</div>
`,
  cls: class extends DCLogic {
  constructor(p) { super(p); this.state = { tab: 0, rx: 0, ry: 0, hov: -1, hx: 0, hy: 0, faq: 0, ph: 0, biz: '', sec: 0, col: 1, theme: 0, cx: 0, cy: 0, pvPage: 0, ex: [true, true, true, true], topic: 0 }; }
  renderVals() {
    const s = this.state;
    const EMB = '#FF6B2C';
    const waTo = (m) => 'https://wa.me/5562993752378?text=' + encodeURIComponent(m);
    const wa = waTo('Olá! Vim pelo site da Fagulha e quero conversar sobre um site.');
    const data = [
      { label: 'Clínica odontológica', metrics: [{ v: '+180%', l: 'cliques no WhatsApp' }, { v: '1º lugar', l: 'no Google para “dentista + bairro”' }, { v: '42', l: 'novos pacientes no mês' }], before: [9, 11, 10], after: [26, 34, 42] },
      { label: 'Restaurante', metrics: [{ v: '+65%', l: 'pedidos diretos, sem app' }, { v: '3.200', l: 'visitas ao cardápio no mês' }, { v: '120', l: 'pedidos pelo site no mês' }], before: [40, 45, 42], after: [70, 96, 120] },
      { label: 'Advocacia', metrics: [{ v: '+3x', l: 'contatos qualificados' }, { v: '58%', l: 'chegam pela busca no Google' }, { v: '24', l: 'consultas agendadas no mês' }], before: [6, 7, 8], after: [14, 19, 24] }
    ];
    const cur = data[s.tab];
    const vals = cur.before.concat(cur.after);
    const max = Math.max.apply(null, vals);
    const months = ['Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    const bars = vals.map((n, i) => ({ n: n, m: months[i], h: Math.round(210 * n / max), c: i < 3 ? '#4A453E' : EMB }));
    const tabs = data.map((d, i) => ({ label: d.label, pick: () => this.setState({ tab: i }),
      style: "font: 600 15px 'Inter Tight', sans-serif; padding: 11px 18px; border-radius: 999px; cursor: pointer; border: 1px solid " + (i === s.tab ? '#F4EFE6; background: #F4EFE6; color: #0C0B0A' : 'rgba(244,239,230,.2); background: transparent; color: #F4EFE6') }));
    const caseData = [
      { name: 'Sorriso', kind: 'Clínica odontológica', desc: 'Agenda online com horários livres, antes e depois interativo e painel da agenda.', href: 'Clinica.dc.html', bg: '#CFEAE3', panel: '#FFFFFF', fg: '#0B4F47', tags: ['Agendamento', 'Painel', 'Redes'] },
      { name: 'Brasa & Lenha', kind: 'Restaurante', desc: 'Cardápio com ponto da carne, entrega ou retirada e pedidos chegando no painel.', href: 'Restaurante.dc.html', bg: '#2A1A12', panel: '#3A2418', fg: '#F5C26B', tags: ['Pedido online', 'Cardápio', 'Painel'] },
      { name: 'maré', kind: 'Loja online', desc: 'Vitrine, sacola, Pix e cartão, área do cliente e painel do lojista com métricas.', href: 'Loja.dc.html', bg: '#EFE9E1', panel: '#FFFFFF', fg: '#16191C', tags: ['E-commerce', 'Área do cliente', 'Painel'] },
      { name: 'Moraes', kind: 'Escritório de advocacia', desc: 'Triagem do caso em 3 passos, conteúdo jurídico e gestão de contatos.', href: 'Advocacia.dc.html', bg: '#13213A', panel: '#1E3052', fg: '#D9C08C', tags: ['Triagem', 'Conteúdo', 'Painel'] }
    ];
    const cases = caseData.map((c, i) => {
      const on = s.hov === i;
      return Object.assign({}, c, { num: '0' + (i + 1) + ' / 04', tags: c.tags.map((t) => ({ t: t })),
        t: on ? 'rotateX(' + s.hy + 'deg) rotateY(' + s.hx + 'deg) translateZ(18px)' : 'none',
        sh: on ? '0 40px 70px rgba(12,11,10,.22)' : '0 1px 0 rgba(12,11,10,.06)',
        move: (e) => { const r = e.currentTarget.getBoundingClientRect(); this.setState({ hov: i, hx: ((e.clientX - r.left) / r.width - 0.5) * 12, hy: -((e.clientY - r.top) / r.height - 0.5) * 12 }); },
        leave: () => this.setState({ hov: -1 }) });
    });
    const faqData = [
      { q: 'Como funciona a prévia gratuita?', a: 'Montamos a página inicial do seu site com a sua marca e as suas cores. Você avalia com calma e só contrata se gostar.' },
      { q: 'Preciso entender de tecnologia?', a: 'Não. Você nos manda as informações e as fotos, e cuidamos de tudo: domínio, publicação, Google e redes.' },
      { q: 'Já tenho Instagram. Preciso de site?', a: 'O Instagram é ótimo para engajar, mas não aparece bem no Google e não é seu. O site é o seu endereço próprio e trabalha 24 horas por você.' },
      { q: 'Consigo atualizar o site sozinho?', a: 'Sim. Os projetos podem vir com painel administrativo. E, se preferir, a manutenção personalizada cuida de tudo para você.' },
      { q: 'Quais as formas de pagamento?', a: 'Pix, cartão de crédito em até 12x e boleto. As condições ficam claras na proposta, antes de começar.' }
    ];
    const faqs = faqData.map((f, i) => Object.assign({}, f, { open: s.faq === i, toggle: () => this.setState({ faq: s.faq === i ? -1 : i }),
      iconS: 'flex: 0 0 auto; width: 40px; height: 40px; border-radius: 50%; border: 1px solid rgba(244,239,230,.2); display: flex; align-items: center; justify-content: center; font-family: \'Inter Tight\', sans-serif; font-size: 22px; transition: transform .25s; transform: rotate(' + (s.faq === i ? 45 : 0) + 'deg); color: ' + (s.faq === i ? EMB : '#F4EFE6') }));
    const SEC = [
      { label: 'Saúde', icon: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z', kicker: 'CUIDADO DE VERDADE', head: 'Atendimento que você sente desde o primeiro contato', sub: 'Agende sua consulta online em poucos cliques.', cta: 'Agendar consulta', feats: ['Agenda online', 'Especialistas', 'Convênios'] },
      { label: 'Restaurante', icon: 'M4 10h16M6 10a6 6 0 0 0 12 0M9 6c0-1 1-1.5 1-3M14 6c0-1 1-1.5 1-3', kicker: 'FEITO NA HORA', head: 'O sabor que você ama, direto na sua mesa', sub: 'Peça pelo site e receba sem taxa de aplicativo.', cta: 'Ver cardápio', feats: ['Cardápio online', 'Delivery', 'Reservas'] },
      { label: 'Beleza', icon: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z', kicker: 'REALCE SUA BELEZA', head: 'Seu momento de cuidado começa aqui', sub: 'Escolha o serviço e reserve seu horário.', cta: 'Reservar horário', feats: ['Serviços', 'Galeria', 'Horários'] },
      { label: 'Loja', icon: 'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2', kicker: 'NOVIDADES TODA SEMANA', head: 'Produtos que você procura, a um toque', sub: 'Veja o catálogo e compre pelo WhatsApp.', cta: 'Ver produtos', feats: ['Catálogo', 'Ofertas', 'Entrega'] },
      { label: 'Advocacia', icon: 'M12 3v18M6 21h12M4 7h16M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z', kicker: 'ORIENTAÇÃO JURÍDICA', head: 'Clareza e segurança em cada decisão', sub: 'Conte seu caso e receba orientação.', cta: 'Falar com advogado', feats: ['Áreas', 'Triagem', 'Online'] },
      { label: 'Academia', icon: 'M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12', kicker: 'BORA TREINAR', head: 'Seu melhor resultado começa hoje', sub: 'Conheça os planos e agende uma aula grátis.', cta: 'Aula grátis', feats: ['Planos', 'Horários', 'Professores'] },
      { label: 'Serviços', icon: 'M14 6a4 4 0 0 0-5 5L3 17l4 4 6-6a4 4 0 0 0 5-5l-2 2-3-1-1-3z', kicker: 'ATENDIMENTO RÁPIDO', head: 'Resolvemos com qualidade e no prazo', sub: 'Peça seu orçamento sem compromisso.', cta: 'Pedir orçamento', feats: ['Serviços', 'Trabalhos', 'Orçamento'] }
    ];
    const MORE = [
      { servTitle: 'Especialidades', services: [['Consulta de avaliação', 'Primeira conversa completa', 'R$ 150'], ['Exames e check-up', 'Resultado em 24h', 'R$ 90'], ['Retorno', 'Em até 30 dias', 'Grátis'], ['Teleconsulta', 'Atendimento online', 'R$ 120']], depos: [['Fui muito bem atendida, explicaram tudo com calma.', 'Mariana S.'], ['Agendei pelo site em 1 minuto. Prático demais!', 'Carlos A.']], stats: [['+2 mil', 'pacientes'], ['4,9 ★', 'no Google'], ['12', 'especialistas']], hours: 'Seg a sex, 8h às 19h', kpis: [['Agendamentos', '14'], ['Confirmados', '11'], ['Novos pacientes', '5']], rows: [['09:00 · Ana P.', 'Avaliação', 'Confirmado'], ['10:30 · João M.', 'Retorno', 'Novo'], ['14:00 · Lia R.', 'Exames', 'Confirmado']] },
      { servTitle: 'Cardápio em destaque', services: [['Prato executivo', 'Arroz, feijão, salada e carne', 'R$ 32'], ['Parmegiana da casa', 'Serve 2 pessoas', 'R$ 79'], ['Porção de fritas', 'Crocante, 500 g', 'R$ 28'], ['Sobremesa do dia', 'Pergunte ao garçom', 'R$ 16']], depos: [['Comida caseira de verdade e entrega rapidinha.', 'Patrícia L.'], ['Pedi pelo site, sem taxa de app. Virei cliente!', 'Rodrigo F.']], stats: [['40 min', 'entrega média'], ['4,8 ★', 'no Google'], ['0%', 'taxa de app']], hours: 'Ter a dom, 11h às 23h', kpis: [['Pedidos hoje', '38'], ['Faturamento', 'R$ 2,1k'], ['Tempo médio', '32 min']], rows: [['#204 · Bia', '2 itens', 'Em preparo'], ['#205 · Leo', 'Combo', 'Saiu p/ entrega'], ['#206 · Duda', '3 itens', 'Novo']] },
      { servTitle: 'Serviços', services: [['Corte e escova', 'Com lavagem e finalização', 'R$ 90'], ['Coloração', 'Produtos profissionais', 'R$ 180'], ['Manicure e pedicure', 'Esmaltação em gel opcional', 'R$ 60'], ['Limpeza de pele', 'Duração de 1h', 'R$ 140']], depos: [['Amei o resultado e ainda reservei pelo celular.', 'Camila B.'], ['Ambiente lindo e atendimento impecável.', 'Renata O.']], stats: [['+800', 'clientes'], ['5,0 ★', 'no Google'], ['7 dias', 'por semana']], hours: 'Seg a sáb, 9h às 20h', kpis: [['Horários hoje', '22'], ['Ocupação', '86%'], ['Novas clientes', '6']], rows: [['10:00 · Júlia', 'Corte', 'Confirmado'], ['11:30 · Sara', 'Coloração', 'Novo'], ['15:00 · Nina', 'Manicure', 'Confirmado']] },
      { servTitle: 'Produtos em destaque', services: [['Camiseta básica', 'Algodão, 5 cores', 'R$ 59'], ['Calça jeans', 'Modelagem reta', 'R$ 149'], ['Tênis casual', 'Do 34 ao 44', 'R$ 219'], ['Kit presente', 'Embalado na hora', 'R$ 99']], depos: [['Chegou em 2 dias e bem embalado. Recomendo!', 'Fernanda M.'], ['Comprei pelo WhatsApp direto do catálogo.', 'Diego S.']], stats: [['+3 mil', 'vendas'], ['4,9 ★', 'avaliação'], ['2 dias', 'entrega']], hours: 'Seg a sáb, 9h às 19h', kpis: [['Vendas hoje', 'R$ 3,4k'], ['Pedidos', '27'], ['Estoque baixo', '3']], rows: [['#1043 · Ana', 'R$ 189', 'Pago'], ['#1044 · Gui', 'R$ 249', 'Enviado'], ['#1045 · Mel', 'R$ 98', 'Novo']] },
      { servTitle: 'Áreas de atuação', services: [['Direito de Família', 'Divórcio, guarda, pensão', 'Consulta'], ['Direito Trabalhista', 'Rescisão e horas extras', 'Consulta'], ['Direito do Consumidor', 'Cobranças e contratos', 'Consulta'], ['Atendimento online', 'Para todo o Brasil', 'Vídeo']], depos: [['Explicaram meu caso de forma simples e clara.', 'Roberta N.'], ['Atendimento online rápido e muito atencioso.', 'Marcelo V.']], stats: [['15 anos', 'de atuação'], ['3', 'áreas'], ['Online', 'todo o Brasil']], hours: 'Seg a sex, 9h às 18h', kpis: [['Novos casos', '9'], ['Consultas', '6'], ['Em andamento', '42']], rows: [['Família · Ana', 'Divórcio', 'Novo'], ['Trabalho · Rui', 'Rescisão', 'Agendado'], ['Consumidor · Bea', 'Cobrança', 'Em análise']] },
      { servTitle: 'Planos e modalidades', services: [['Plano mensal', 'Musculação livre', 'R$ 99'], ['Plano trimestral', 'Musculação + aulas', 'R$ 249'], ['Funcional', 'Turmas de 45 min', 'R$ 129'], ['Personal', 'Treino individual', 'Consulte']], depos: [['Perdi 8 kg em 4 meses com o acompanhamento.', 'Tiago R.'], ['Fiz a aula grátis pelo site e fechei o plano.', 'Larissa C.']], stats: [['+600', 'alunos'], ['6h–23h', 'aberta'], ['20', 'aulas/semana']], hours: 'Seg a sex, 6h às 23h', kpis: [['Check-ins hoje', '186'], ['Aulas grátis', '7'], ['Novas matrículas', '4']], rows: [['Pedro L.', 'Aula grátis', 'Agendada'], ['Carla F.', 'Trimestral', 'Matriculada'], ['Igor T.', 'Mensal', 'Renovou']] },
      { servTitle: 'Serviços', services: [['Instalação elétrica', 'Residencial e comercial', 'Orçamento'], ['Manutenção', 'Atendimento no mesmo dia', 'R$ 120'], ['Pequenas reformas', 'Pintura e reparos', 'Orçamento'], ['Visita técnica', 'Avaliação no local', 'R$ 60']], depos: [['Chegaram no horário e deixaram tudo limpo.', 'Helena P.'], ['Pedi orçamento pelo site e resolveram no mesmo dia.', 'André K.']], stats: [['+1.200', 'serviços'], ['4,9 ★', 'no Google'], ['24h', 'resposta']], hours: 'Seg a sáb, 8h às 18h', kpis: [['Orçamentos', '11'], ['Serviços hoje', '5'], ['Aprovados', '73%']], rows: [['Casa · Rita', 'Elétrica', 'Novo'], ['Loja · Beto', 'Manutenção', 'Agendado'], ['Apto · Gil', 'Pintura', 'Aprovado']] }
    ];
    const COL = [['Brasa', '#E8590C', '#FFEDE3'], ['Verde-água', '#0F766E', '#D5F2EC'], ['Marinho', '#1E3A8A', '#E0E7FF'], ['Rosé', '#BE185D', '#FCE7F3'], ['Grafite', '#27272A', '#ECECEC'], ['Lima', '#84CC16', '#ECFCCB'], ['Âmbar', '#D97706', '#FEF3C7'], ['Dourado', '#A68A4C', '#F3EBDD']];
    const TH = [
      { hf: "'Inter Tight', sans-serif", light: ['#FFFFFF', '#0F2A26'], dark: ['#0B1F1C', '#E6F4F1'], img: 'img/clinic_hero.svg', r: '60px 60px 8px 8px', btn: '999px', headS: '' },
      { hf: "'Instrument Serif', serif", light: ['#F7F0E6', '#2A1A12'], dark: ['#1C120C', '#F7EDE2'], img: 'img/hero_plate.svg', r: '50%', btn: '4px', headS: 'font-weight: 400; font-size: 15px' },
      { hf: "'Instrument Serif', serif", light: ['#FBF3F0', '#3A2228'], dark: ['#1E1416', '#F8E8EA'], img: '', r: '50px 50px 8px 8px', btn: '999px', headS: 'font-weight: 400; font-style: italic; font-size: 15px' },
      { hf: "'Inter Tight', sans-serif", light: ['#FAF8F5', '#16191C'], dark: ['#141414', '#F2F2F2'], img: '', r: '10px', btn: '999px', headS: '' },
      { hf: "'Instrument Serif', serif", light: ['#F5F2EA', '#13213A'], dark: ['#13213A', '#F1EEE6'], img: 'img/lawyer.svg', r: '0', btn: '0', headS: 'font-weight: 400; font-size: 15px' },
      { hf: "'Inter Tight', sans-serif", light: ['#F2F2F0', '#0E0E0E'], dark: ['#0E0E0E', '#F5F5F5'], img: '', r: '0', btn: '0', headS: 'font-style: italic; text-transform: uppercase' },
      { hf: "'Inter Tight', sans-serif", light: ['#F7F7F4', '#15171A'], dark: ['#15171A', '#F4F4F2'], img: '', r: '10px', btn: '6px', headS: '' }
    ];
    const SDEF = [1, 0, 3, 4, 7, 5, 6];
    const sec = SEC[s.sec]; const col = COL[s.col]; const dark = s.theme === 1; const th = TH[s.sec];
    const shown = (s.biz || '').trim() || 'Seu Negócio';
    const mo = MORE[s.sec]; const ex = s.ex;
    const EXL = ['Painel administrativo', 'Redes sociais', 'Chat de atendimento', 'Agendamento / pedidos'];
    const pv = { name: shown, icon: sec.icon, kicker: sec.kicker, head: sec.head, sub: sec.sub, cta: sec.cta, c: col[1],
      soft: dark ? 'rgba(255,255,255,0.08)' : col[2], bg: (dark ? th.dark : th.light)[0], fg: (dark ? th.dark : th.light)[1], line: dark ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.1)', admBg: dark ? 'rgba(255,255,255,.04)' : 'rgba(0,0,0,.03)',
      hf: th.hf, hasImg: !!th.img, noImg: !th.img, phImg: th.img, phR: th.r, btnR: th.btn, phHeadS: th.headS, ctaFg: s.sec === 5 ? '#0C0B0A' : '#FFFFFF',
      areas: [['I', 'Família', 'Divórcio e guarda'], ['II', 'Trabalho', 'Rescisão e direitos'], ['III', 'Consumidor', 'Contratos e cobranças']].map((x) => ({ k: x[0], t: x[1], d: x[2] })),
      stats: mo.stats.map((x) => ({ v: x[0], l: x[1] })), servTitle: mo.servTitle, services: mo.services.map((x) => ({ n: x[0], d: x[1], p: x[2] })),
      depos: mo.depos.map((x) => ({ t: x[0], n: x[1] })), hours: mo.hours, kpis: mo.kpis.map((x) => ({ l: x[0], v: x[1] })), rows: mo.rows.map((x) => ({ a: x[0], b: x[1], c: x[2] })),
      badges: sec.feats.concat(EXL.filter((l, i) => ex[i])).map((t) => ({ t: t })) };
    const pages = ['Início', 'Serviços', 'Depoimentos', 'Contato'].concat(ex[0] ? ['Painel'] : []);
    const pg = s.pvPage < pages.length ? s.pvPage : 0;
    const chipS = (on) => "display: inline-flex; gap: 7px; align-items: center; font: 600 14px 'Inter Tight', sans-serif; padding: 10px 14px; border-radius: 999px; cursor: pointer; border: 1px solid " + (on ? '#F4EFE6; background: #F4EFE6; color: #0C0B0A' : 'rgba(244,239,230,.18); background: transparent; color: #E8E2D8');
    const PH = [{ name: 'Clínica Sorriso', what: 'Agende uma consulta em 4 passos', c: '#0F766E' }, { name: 'Brasa & Lenha', what: 'Monte um pedido e escolha o ponto da carne', c: '#E2572B' }, { name: 'Moraes Advocacia', what: 'Faça a triagem do seu caso', c: '#D9C08C' }, { name: 'Maré · loja online', what: 'Compre, pague com Pix e veja no painel', c: '#B4532F' }];
    const phTabs = PH.map((p, i) => ({ name: p.name, what: p.what, k: '0' + (i + 1), pick: () => this.setState({ ph: i }),
      style: "display: flex; gap: 14px; align-items: center; width: 100%; padding: 16px 18px; border-radius: 16px; cursor: pointer; font-family: 'Inter Tight', sans-serif; border: 1px solid " + (s.ph === i ? '#F4EFE6; background: #F4EFE6; color: #0C0B0A' : 'rgba(244,239,230,.12); background: rgba(244,239,230,.02); color: #F4EFE6'),
      dot: 'width: 12px; height: 12px; border-radius: 50%; flex: 0 0 auto; background: ' + p.c }));
    const TOP = ['Quero uma prévia', 'Site novo', 'Loja online', 'Reformular meu site'];
    return {
      heroStats: [['0', 'para ver a prévia do seu site'], ['100%', 'adaptado ao celular'], ['1', 'site único, feito só para você'], ['24h', 'por dia trazendo clientes']].map((x) => ({ v: x[0], l: x[1] })),
      marquee: ['Clínicas', 'Restaurantes', 'Lojas online', 'Advocacia', 'Salões de beleza', 'Academias', 'Prestadores de serviço'].concat(['Clínicas', 'Restaurantes', 'Lojas online', 'Advocacia', 'Salões de beleza', 'Academias', 'Prestadores de serviço']).map((t) => ({ t: t })),
      principles: [['/ 01', 'Feito para converter', 'Cada página é desenhada para levar o visitante a uma ação: agendar, pedir, comprar ou chamar.'], ['/ 02', 'Único como a sua marca', 'Nada de modelo genérico. Identidade, cores e funções pensadas para o seu negócio.'], ['/ 03', 'Você no controle', 'Painel para acompanhar resultados e atualizar o site, sem depender de ninguém.']].map((x) => ({ k: x[0], t: x[1], d: x[2] })),
      steps: [['01', 'Conversa', 'Entendemos o seu negócio, o seu público e o que você quer alcançar.'], ['02', 'Prévia gratuita', 'Você recebe a página inicial pronta, com a sua marca, para avaliar.'], ['03', 'Ajustes e aprovação', 'Refinamos cada detalhe até ficar exatamente como você imaginou.'], ['04', 'No ar', 'Publicamos, configuramos o Google e acompanhamos os resultados.']].map((x, i) => ({ k: x[0], t: x[1], d: x[2], dot: i === 3 ? EMB : '#F4EFE6' })),
      payments: [['Pix', 'à vista', 'M12 2l10 10-10 10L2 12z'], ['Cartão', 'em até 12x', 'M3 6h18v12H3zM3 10h18M7 15h4'], ['Boleto', 'à vista ou parcelado', 'M4 6v12M7 6v12M10 6v12M13 6v12M16 6v12M19 6v12'], ['Garantia', 'só paga se aprovar a prévia', 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z']].map((x) => ({ t: x[0], d: x[1], icon: x[2] })),
      promises: [
        ['Prévia antes do pagamento', 'Você vê o resultado antes de decidir. Sem surpresa.', 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'],
        ['Proposta clara e por escrito', 'Escopo, prazo e valores definidos antes de começar.', 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6'],
        ['O site é seu', 'Domínio e conteúdo ficam no seu nome.', 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4'],
        ['Atendimento humano', 'Você fala direto com quem faz o seu site.', 'M4 5h16v11H8l-4 4z'],
        ['Rápido e seguro', 'Certificado de segurança e carregamento rápido no celular.', 'M13 2L4 14h7l-1 8 9-12h-7z'],
        ['Acompanhamento', 'Relatório de resultados para você ver o retorno.', 'M3 17l6-6 4 4 8-8M15 7h6v6']
      ].map((x) => ({ t: x[0], d: x[1], icon: x[2] })),
      topics: TOP.map((t, i) => ({ t: t, pick: () => this.setState({ topic: i }), s: "font: 600 13px 'Inter Tight', sans-serif; padding: 9px 13px; border-radius: 999px; cursor: pointer; border: 1px solid " + (s.topic === i ? '#FF6B2C; background: rgba(255,107,44,.14); color: #FFB48F' : 'rgba(244,239,230,.18); background: transparent; color: #E8E2D8') })),
      waTopic: waTo('Olá! Vim pelo site da Fagulha. Assunto: ' + TOP[s.topic] + '.'),
      bizName: s.biz, pv: pv, cfgShort: shown,
      pvTabs: pages.map((t, i) => ({ t: t, pick: () => this.setState({ pvPage: i }), s: "border: 0; cursor: pointer; font: 600 9.5px 'Inter Tight', sans-serif; padding: 5px 7px; border-radius: 6px; background: " + (i === pg ? pv.c : 'transparent') + '; color: ' + (i === pg ? '#FFFFFF' : pv.fg) + (i === 4 ? '; outline: 1px dashed ' + pv.c : '') })),
      L0: s.sec === 0, L1: s.sec === 1, L2: s.sec === 2, L3: s.sec === 3, L4: s.sec === 4, L5: s.sec === 5, L6: s.sec === 6,
      pvHome: pg === 0, pvServ: pg === 1, pvDepo: pg === 2, pvCont: pg === 3, pvAdm: pg === 4, pvSocial: !!ex[1], pvChat: !!ex[2],
      cfgExtras: EXL.map((l, i) => ({ label: l, mark: ex[i] ? '✓' : '', pick: () => { const n = this.state.ex.slice(); n[i] = !n[i]; this.setState({ ex: n }); },
        s: "display: inline-flex; gap: 8px; align-items: center; font: 600 14px 'Inter Tight', sans-serif; padding: 9px 13px; border-radius: 12px; cursor: pointer; border: 1px solid " + (ex[i] ? 'rgba(255,107,44,.6); background: rgba(255,107,44,.1); color: #F4EFE6' : 'rgba(244,239,230,.16); background: transparent; color: #A39E95'),
        box: 'width: 18px; height: 18px; border-radius: 5px; display: inline-flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 800; ' + (ex[i] ? 'background: #FF6B2C; color: #0C0B0A' : 'border: 1px solid rgba(244,239,230,.3)') })),
      setName: (e) => this.setState({ biz: e.target.value }),
      cfgSectors: SEC.map((x, i) => ({ label: x.label, icon: x.icon, pick: () => this.setState({ sec: i, col: SDEF[i], pvPage: 0 }), s: chipS(i === s.sec) })),
      cfgColors: COL.map((c, i) => ({ name: c[0], pick: () => this.setState({ col: i }),
        s: 'width: 32px; height: 32px; border-radius: 50%; cursor: pointer; background: ' + c[1] + '; border: 3px solid ' + (i === s.col ? '#F4EFE6' : '#0C0B0A') + '; box-shadow: 0 0 0 1px rgba(244,239,230,.2)' })),
      cfgThemes: ['Claro', 'Escuro'].map((l, i) => ({ label: l, pick: () => this.setState({ theme: i }), s: "font: 600 13px 'Inter Tight', sans-serif; padding: 8px 13px; border-radius: 999px; cursor: pointer; border: 1px solid " + (i === s.theme ? '#F4EFE6; background: #F4EFE6; color: #0C0B0A' : 'rgba(244,239,230,.18); background: transparent; color: #E8E2D8') })),
      cfgT: 'rotateY(' + (-16 + s.cx) + 'deg) rotateX(' + (6 + s.cy) + 'deg)',
      cfgMove: (e) => { const r = e.currentTarget.getBoundingClientRect(); this.setState({ cx: ((e.clientX - r.left) / r.width - 0.5) * 30, cy: -((e.clientY - r.top) / r.height - 0.5) * 16 }); },
      cfgLeave: () => this.setState({ cx: 0, cy: 0 }),
      cfgWa: waTo('Olá! Montei uma prévia no site da Fagulha e quero um site assim:\nNegócio: ' + shown + '\nSegmento: ' + sec.label + '\nCor: ' + col[0] + ' · Tema ' + (dark ? 'escuro' : 'claro') + '\nRecursos: ' + (EXL.filter((l, i) => ex[i]).join(', ') || 'básico')),
      phTabs: phTabs, ph0: s.ph === 0, ph1: s.ph === 1, ph2: s.ph === 2, ph3: s.ph === 3,
      wa: wa, tabs: tabs, metrics: cur.metrics, bars: bars, tabName: cur.label, cases: cases, faqs: faqs,
      heroT: 'rotateX(' + s.ry + 'deg) rotateY(' + s.rx + 'deg)',
      heroMove: (e) => { const r = e.currentTarget.getBoundingClientRect(); this.setState({ rx: ((e.clientX - r.left) / r.width - 0.5) * 22, ry: -((e.clientY - r.top) / r.height - 0.5) * 16 }); },
      heroLeave: () => this.setState({ rx: 0, ry: 0 })
    };
  }
}
});
