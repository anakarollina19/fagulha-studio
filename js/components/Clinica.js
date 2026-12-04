DCLite.register('Clinica', {
  helmet: `
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
body{margin:0}a{color:#0F766E}a:hover{color:#115E59}
@keyframes cs-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@keyframes cs-in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes cs-pulse{0%{box-shadow:0 0 0 0 rgba(34,197,94,.55)}100%{box-shadow:0 0 0 18px rgba(34,197,94,0)}}
@keyframes cs-shine{0%,100%{opacity:.35;transform:scale(.8) rotate(0)}50%{opacity:1;transform:scale(1.1) rotate(25deg)}}
.cs-float{animation:cs-float 5s ease-in-out infinite}
.cs-in{animation:cs-in .45s ease-out both}
.cs-pulse{animation:cs-pulse 1.8s ease-out infinite}
.cs-shine{animation:cs-shine 3s ease-in-out infinite}
.cs-card{transition:transform .2s, box-shadow .2s}.cs-card:hover{transform:translateY(-4px);box-shadow:0 18px 36px rgba(15,90,78,.14)}
.cs-chip:hover{border-color:#0F766E}
</style>
`,
  tpl: `
<div style="width: 100%; container-type: inline-size; font-family: 'Plus Jakarta Sans', sans-serif; color: #12302B; background: #FFFFFF; position: relative">
<div style="background: #0B1220; color: #FFFFFF; padding: 10px 5%; display: flex; flex-wrap: wrap; gap: 10px; justify-content: space-between; align-items: center; font-family: Inter, sans-serif; font-size: 13px">
<span style="display: inline-flex; gap: 8px; align-items: center"><span style="background: #FBBF24; color: #0B1220; font-weight: 700; padding: 3px 8px; border-radius: 6px; font-size: 11px">DEMONSTRAÇÃO</span>Site + painel administrativo · nada é enviado</span>
<span style="display: inline-flex; gap: 6px; background: #1E293B; padding: 4px; border-radius: 10px"><sc-for list="{{ modeBtns }}" as="m" hint-placeholder-count="2"><button type="button" onClick="{{ m.pick }}" style="{{ m.s }}">{{ m.t }}<sc-if value="{{ m.hasBadge }}" hint-placeholder-val="{{ false }}"><span style="background: #0F766E; color: #FFFFFF; border-radius: 999px; padding: 0 6px; font-size: 11px">{{ m.badge }}</span></sc-if></button></sc-for></span>
</div>
<sc-if value="{{ showAviso }}" hint-placeholder-val="{{ false }}"><div style="background: #0F766E; color: #FFFFFF; text-align: center; font-size: 14px; font-weight: 600; padding: 10px 5%">📣 {{ aviso }}</div></sc-if>
<sc-if value="{{ isSite }}" hint-placeholder-val="{{ true }}">
<div>

<div style="background: #0B4F47; color: #CDEBE4; font-size: 13px; padding: 9px 5%">
<div style="max-width: 1180px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 8px 24px; justify-content: space-between">
<span style="display: flex; gap: 18px; flex-wrap: wrap"><span style="display: inline-flex; gap: 6px; align-items: center"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.clock }}"></path></svg>Seg a sex 8h–19h · Sáb 8h–12h</span><span style="display: inline-flex; gap: 6px; align-items: center"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.pin }}"></path></svg>[Bairro, Cidade]</span></span>
<span style="display: inline-flex; gap: 6px; align-items: center; color: #FFFFFF; font-weight: 600"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.shield }}"></path></svg>Atendemos convênios e particular</span>
</div>
</div>

<header style="padding: 16px 5%; border-bottom: 1px solid #E2EFEC; background: #FFFFFF">
<div style="max-width: 1180px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 16px; justify-content: space-between; align-items: center">
<div style="display: flex; gap: 12px; align-items: center">
<svg width="46" height="46" viewBox="0 0 48 48" role="img" aria-label="Logo Clínica Sorriso"><rect width="48" height="48" rx="14" fill="#0F766E"></rect><path d="M13 22c3 6 7 9 11 9s8-3 11-9" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round"></path><path d="M35 9l1.4 3.6L40 14l-3.6 1.4L35 19l-1.4-3.6L30 14l3.6-1.4z" fill="#7FE0C9"></path></svg>
<div><div style="font-weight: 800; font-size: 22px; line-height: 1; color: #0B4F47">Sorriso</div><div style="font-size: 10.5px; letter-spacing: .18em; color: #3B5551; margin-top: 4px; font-weight: 600">CLÍNICA ODONTOLÓGICA</div></div>
</div>
<nav style="display: flex; flex-wrap: wrap; gap: 26px; align-items: center; font-size: 15px; font-weight: 500">
<a href="#tratamentos" style="color: #3B5551; text-decoration: none">Tratamentos</a>
<a href="#resultados" style="color: #3B5551; text-decoration: none">Resultados</a>
<a href="#equipe" style="color: #3B5551; text-decoration: none">Equipe</a>
<a href="#agenda" style="display: inline-flex; gap: 8px; align-items: center; background: #0F766E; color: #FFFFFF; text-decoration: none; font-weight: 700; padding: 12px 20px; border-radius: 999px"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.cal }}"></path></svg>Agendar consulta</a>
</nav>
</div>
</header>

<section style="padding: 72px 5% 88px; background: #EAF6F3; overflow: hidden; position: relative">
<div style="position: absolute; width: 520px; height: 520px; border-radius: 50%; background: #D3EEE7; right: -160px; top: -160px"></div>
<div style="max-width: 1180px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 48px; align-items: center; position: relative">
<div style="flex: 1 1 480px; min-width: 0">
<sc-if value="{{ badgeOn }}" hint-placeholder-val="{{ true }}"><p style="margin: 0; display: inline-flex; gap: 10px; align-items: center; background: #FFFFFF; border-radius: 999px; padding: 8px 16px; font-size: 14px; font-weight: 600; color: #0B4F47"><span class="cs-pulse" style="width: 9px; height: 9px; border-radius: 50%; background: #22C55E"></span>Agenda aberta esta semana</p></sc-if>
<h1 style="margin: 22px 0 0; font-size: clamp(34px, 8cqw, 58px); line-height: 1.05; font-weight: 800; letter-spacing: -0.02em">Seu sorriso em boas mãos, <span style="color: #0F766E">sem medo de dentista</span></h1>
<p style="margin: 22px 0 0; font-size: 19px; line-height: 1.6; color: #3B5551; max-width: 520px">Atendimento humanizado, sedação consciente para quem tem medo e agendamento online em menos de 1 minuto.</p>
<div style="display: flex; flex-wrap: wrap; gap: 14px; margin-top: 32px">
<a href="#agenda" style="background: #0F766E; color: #FFFFFF; text-decoration: none; font-weight: 700; font-size: 17px; padding: 17px 28px; border-radius: 999px; box-shadow: 0 12px 24px rgba(15,118,110,.3)">Escolher meu horário</a>
<a href="#tratamentos" style="background: #FFFFFF; color: #0B4F47; text-decoration: none; font-weight: 700; font-size: 17px; padding: 17px 28px; border-radius: 999px">Ver tratamentos</a>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 22px; margin-top: 34px">
<sc-for list="{{ trust }}" as="t" hint-placeholder-count="3"><div style="display: flex; gap: 10px; align-items: center"><span style="width: 40px; height: 40px; border-radius: 12px; background: #FFFFFF; color: #0F766E; display: flex; align-items: center; justify-content: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ t.icon }}"></path></svg></span><div><div style="font-weight: 800; font-size: 15px">{{ t.a }}</div><div style="font-size: 13px; color: #3B5551">{{ t.b }}</div></div></div></sc-for>
</div>
</div>
<div style="flex: 1 1 400px; min-width: 0; height: 460px; perspective: 1000px; display: flex; align-items: center; justify-content: center" onMouseMove="{{ heroMove }}" onMouseLeave="{{ heroLeave }}">
<div style="position: relative; width: 380px; height: 420px; transform-style: preserve-3d; transition: transform .15s ease-out; transform: {{ heroT }}">
<div style="position: absolute; inset: 0; border-radius: 200px 200px 32px 32px; background: #9FD8CB; display: flex; align-items: center; justify-content: center; color: #0B4F47; font-weight: 600; transform: translateZ(-30px); overflow: hidden"><img src="img/clinic_hero.svg" alt="Ilustração de consultório odontológico" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover"></div>
<div style="position: absolute; left: 50%; top: 40px; margin-left: 120px; transform: translateZ(60px)"><svg class="cs-shine" width="44" height="44" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" fill="#FFFFFF"></path></svg></div>
<div style="position: absolute; right: -36px; top: 90px; transform: translateZ(90px)"><div class="cs-float" style="background: #FFFFFF; border-radius: 18px; padding: 14px 18px; box-shadow: 0 20px 40px rgba(15,90,78,0.2); display: flex; gap: 10px; align-items: center"><span style="color: #F59E0B"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="{{ ic.star }}"></path></svg></span><div><p style="margin: 0; font-size: 20px; font-weight: 800">[4,9]</p><p style="margin: 0; font-size: 12px; color: #3B5551">no Google</p></div></div></div>
<div style="position: absolute; left: -40px; bottom: 60px; transform: translateZ(120px)"><div class="cs-float" style="background: #0F766E; color: #FFFFFF; border-radius: 18px; padding: 14px 18px; box-shadow: 0 20px 40px rgba(15,90,78,0.35); animation-delay: 1s; display: flex; gap: 10px; align-items: center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.check }}"></path></svg><div><p style="margin: 0; font-weight: 700; font-size: 14px">Consulta confirmada</p><p style="margin: 0; font-size: 12px; opacity: .85">Qui, 14h · Avaliação</p></div></div></div>
<div style="position: absolute; right: 10px; bottom: -14px; transform: translateZ(70px)"><div class="cs-float" style="background: #FFFFFF; border-radius: 14px; padding: 10px 14px; box-shadow: 0 16px 30px rgba(15,90,78,0.2); font-size: 13px; font-weight: 700; animation-delay: 2s">Sedação para quem tem medo</div></div>
</div>
</div>
</div>
</section>

<section style="padding: 0 5%; margin-top: -36px; position: relative">
<div style="max-width: 1180px; margin: 0 auto; background: #FFFFFF; border-radius: 22px; box-shadow: 0 20px 50px rgba(15,90,78,0.12); padding: 26px 30px; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px">
<sc-for list="{{ stats }}" as="s" hint-placeholder-count="4"><div style="display: flex; gap: 14px; align-items: center"><span style="width: 50px; height: 50px; border-radius: 14px; background: #EAF6F3; color: #0F766E; display: flex; align-items: center; justify-content: center"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ s.icon }}"></path></svg></span><div><div style="font-size: 26px; font-weight: 800; color: #0B4F47">{{ s.v }}</div><div style="font-size: 14px; color: #3B5551">{{ s.l }}</div></div></div></sc-for>
</div>
</section>

<section id="tratamentos" style="padding: 88px 5%">
<div style="max-width: 1180px; margin: 0 auto">
<p style="margin: 0; color: #0F766E; font-weight: 700; letter-spacing: .1em; font-size: 13px">TRATAMENTOS</p>
<h2 style="margin: 10px 0 0; font-size: clamp(28px, 7cqw, 40px); font-weight: 800; letter-spacing: -0.01em">Clique e conheça cada tratamento</h2>
<div style="display: flex; flex-wrap: wrap; gap: 28px; margin-top: 36px; align-items: stretch">
<div style="flex: 1 1 420px; min-width: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px">
<sc-for list="{{ treats }}" as="t" hint-placeholder-count="6">
<button type="button" class="cs-card" onClick="{{ t.pick }}" style="{{ t.style }}"><span style="{{ t.iconStyle }}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ t.icon }}"></path></svg></span><span style="display: block; margin-top: 14px; font-weight: 700; font-size: 16px">{{ t.name }}</span><span style="display: block; margin-top: 4px; font-size: 13px; opacity: .75">{{ t.short }}</span></button>
</sc-for>
</div>
<div class="cs-in" style="flex: 1 1 420px; min-width: 0; background: #0B4F47; color: #FFFFFF; border-radius: 26px; padding: 34px; display: flex; flex-direction: column">
<div style="display: flex; gap: 14px; align-items: center"><span style="width: 56px; height: 56px; border-radius: 16px; background: #7FE0C9; color: #0B4F47; display: flex; align-items: center; justify-content: center"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ cur.icon }}"></path></svg></span><h3 style="margin: 0; font-size: 28px; font-weight: 800">{{ cur.name }}</h3></div>
<p style="margin: 18px 0 0; font-size: 17px; line-height: 1.65; color: #CDEBE4">{{ cur.desc }}</p>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin-top: 22px">
<div style="background: rgba(255,255,255,0.08); border-radius: 14px; padding: 14px"><div style="font-size: 12px; color: #9FD8CB">Duração</div><div style="font-weight: 700; margin-top: 4px">{{ cur.time }}</div></div>
<div style="background: rgba(255,255,255,0.08); border-radius: 14px; padding: 14px"><div style="font-size: 12px; color: #9FD8CB">Sessões</div><div style="font-weight: 700; margin-top: 4px">{{ cur.sessions }}</div></div>
<div style="background: rgba(255,255,255,0.08); border-radius: 14px; padding: 14px"><div style="font-size: 12px; color: #9FD8CB">Indicado para</div><div style="font-weight: 700; margin-top: 4px">{{ cur.who }}</div></div>
</div>
<div style="display: flex; flex-direction: column; gap: 10px; margin-top: 22px">
<sc-for list="{{ cur.benefits }}" as="b" hint-placeholder-count="3"><div style="display: flex; gap: 10px; align-items: center"><span style="color: #7FE0C9"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.check }}"></path></svg></span>{{ b.t }}</div></sc-for>
</div>
<a href="#agenda" onClick="{{ bookCur }}" style="margin-top: auto; padding-top: 26px; color: #7FE0C9; font-weight: 700; text-decoration: none">Agendar avaliação para {{ cur.name }} →</a>
</div>
</div>
</div>
</section>

<section id="agenda" style="padding: 88px 5%; background: #F4FAF8">
<div style="max-width: 980px; margin: 0 auto">
<p style="margin: 0; color: #0F766E; font-weight: 700; letter-spacing: .1em; font-size: 13px">AGENDAMENTO ONLINE</p>
<h2 style="margin: 10px 0 0; font-size: clamp(28px, 7cqw, 40px); font-weight: 800">Marque sua consulta em 4 passos</h2>
<div style="margin-top: 30px; background: #FFFFFF; border-radius: 28px; padding: 34px; box-shadow: 0 24px 60px rgba(15,90,78,0.1)">
<div style="display: flex; gap: 8px">
<sc-for list="{{ steps }}" as="st" hint-placeholder-count="4"><div style="flex: 1"><div style="{{ st.bar }}"></div><div style="{{ st.label }}">{{ st.n }}</div></div></sc-for>
</div>
<p style="margin: 28px 0 0; font-weight: 700; display: flex; gap: 8px; align-items: center"><span style="color: #0F766E"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.tooth }}"></path></svg></span>1. Tratamento</p>
<div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 12px"><sc-for list="{{ bT }}" as="o" hint-placeholder-count="6"><button type="button" class="cs-chip" onClick="{{ o.pick }}" style="{{ o.style }}">{{ o.label }}</button></sc-for></div>
<p style="margin: 24px 0 0; font-weight: 700; display: flex; gap: 8px; align-items: center"><span style="color: #0F766E"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.user }}"></path></svg></span>2. Profissional</p>
<div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 12px"><sc-for list="{{ bP }}" as="o" hint-placeholder-count="4"><button type="button" class="cs-chip" onClick="{{ o.pick }}" style="{{ o.style }}">{{ o.label }}</button></sc-for></div>
<p style="margin: 24px 0 0; font-weight: 700; display: flex; gap: 8px; align-items: center"><span style="color: #0F766E"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.cal }}"></path></svg></span>3. Dia</p>
<div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 12px"><sc-for list="{{ bD }}" as="o" hint-placeholder-count="6"><button type="button" class="cs-chip" onClick="{{ o.pick }}" style="{{ o.style }}">{{ o.label }}</button></sc-for></div>
<p style="margin: 24px 0 0; font-weight: 700; display: flex; gap: 8px; align-items: center"><span style="color: #0F766E"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.clock }}"></path></svg></span>4. Horário <span style="font-weight: 500; font-size: 13px; color: #6B7F7B">(riscados já estão ocupados)</span></p>
<div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 12px"><sc-for list="{{ bH }}" as="o" hint-placeholder-count="8"><button type="button" class="cs-chip" onClick="{{ o.pick }}" style="{{ o.style }}" disabled="{{ o.off }}">{{ o.label }}</button></sc-for></div>
<div style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-top: 24px">
<span style="font-weight: 700; margin-right: 6px">Pagamento:</span>
<sc-for list="{{ bPay }}" as="o" hint-placeholder-count="2"><button type="button" class="cs-chip" onClick="{{ o.pick }}" style="{{ o.style }}">{{ o.label }}</button></sc-for>
</div>
<sc-if value="{{ ready }}" hint-placeholder-val="{{ false }}">
<div class="cs-in" style="margin-top: 28px; background: #0B4F47; color: #FFFFFF; border-radius: 20px; padding: 24px; display: flex; flex-wrap: wrap; gap: 18px; justify-content: space-between; align-items: center">
<div style="display: flex; gap: 14px; align-items: center"><span style="width: 48px; height: 48px; border-radius: 50%; background: #7FE0C9; color: #0B4F47; display: flex; align-items: center; justify-content: center"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.check }}"></path></svg></span><div><div style="font-weight: 800; font-size: 18px">{{ summary }}</div><div style="font-size: 14px; color: #CDEBE4; margin-top: 2px">{{ summary2 }}</div></div></div>
<a href="{{ waLink }}" onClick="{{ bookIt }}" style="display: inline-flex; gap: 8px; align-items: center; background: #22C55E; color: #FFFFFF; text-decoration: none; font-weight: 800; padding: 15px 22px; border-radius: 999px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.wa }}"></path></svg>Confirmar pelo WhatsApp</a>
<sc-if value="{{ booked }}" hint-placeholder-val="{{ false }}"><span class="cs-in" style="flex-basis: 100%; font-size: 14px; color: #7FE0C9; font-weight: 700">✓ Horário registrado no painel da clínica. Clique em “Painel admin” no topo para ver.</span></sc-if>
</div>
</sc-if>
<sc-if value="{{ notReady }}" hint-placeholder-val="{{ true }}"><p style="margin: 24px 0 0; color: #6B7F7B; font-size: 14px">Faltam {{ missing }} escolhas para confirmar.</p></sc-if>
</div>
</div>
</section>

<section id="resultados" style="padding: 88px 5%">
<div style="max-width: 1000px; margin: 0 auto">
<p style="margin: 0; color: #0F766E; font-weight: 700; letter-spacing: .1em; font-size: 13px">ANTES E DEPOIS</p>
<h2 style="margin: 10px 0 0; font-size: clamp(28px, 7cqw, 40px); font-weight: 800">Arraste e veja a transformação</h2>
<div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px"><sc-for list="{{ caseTabs }}" as="c" hint-placeholder-count="3"><button type="button" class="cs-chip" onClick="{{ c.pick }}" style="{{ c.style }}">{{ c.label }}</button></sc-for></div>
<div style="position: relative; height: 420px; border-radius: 28px; overflow: hidden; margin-top: 22px; background: {{ ba.after }}">
<img src="{{ ba.imgD }}" alt="Depois: {{ ba.label }}" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover">
<div style="position: absolute; top: 0; bottom: 0; left: 0; width: {{ split }}%; overflow: hidden"><img src="{{ ba.imgA }}" alt="Antes" style="position: absolute; top: 0; left: 0; height: 100%; width: {{ invW }}%; max-width: none; object-fit: cover"></div>
<div style="position: absolute; top: 0; bottom: 0; left: {{ split }}%; width: 4px; margin-left: -2px; background: #FFFFFF"></div>
<div style="position: absolute; top: 50%; left: {{ split }}%; width: 52px; height: 52px; margin: -26px 0 0 -26px; border-radius: 50%; background: #FFFFFF; box-shadow: 0 8px 20px rgba(0,0,0,.2); display: flex; align-items: center; justify-content: center; color: #0F766E; font-weight: 800">⇆</div>
<span style="position: absolute; left: 20px; top: 20px; background: rgba(255,255,255,.9); border-radius: 999px; padding: 6px 12px; font-size: 13px; font-weight: 700">ANTES</span>
<span style="position: absolute; right: 20px; top: 20px; background: #0F766E; color: #FFFFFF; border-radius: 999px; padding: 6px 12px; font-size: 13px; font-weight: 700">DEPOIS</span>
</div>
<label style="display: block; margin-top: 16px; font-size: 14px; color: #3B5551">Arraste para comparar<input type="range" min="0" max="100" value="{{ split }}" onChange="{{ slide }}" onInput="{{ slide }}" style="display: block; width: 100%; margin-top: 8px; accent-color: #0F766E"></label>
<p style="margin: 10px 0 0; font-size: 13px; color: #6B7F7B">{{ ba.note }}</p>
</div>
</section>

<section id="equipe" style="padding: 88px 5%; background: #F4FAF8">
<div style="max-width: 1180px; margin: 0 auto">
<p style="margin: 0; color: #0F766E; font-weight: 700; letter-spacing: .1em; font-size: 13px">EQUIPE</p>
<h2 style="margin: 10px 0 0; font-size: clamp(28px, 7cqw, 40px); font-weight: 800">Especialistas que cuidam de você</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 22px; margin-top: 34px">
<sc-for list="{{ team }}" as="m" hint-placeholder-count="3">
<div class="cs-card" onMouseEnter="{{ m.enter }}" onMouseLeave="{{ m.leave }}" style="background: #FFFFFF; border-radius: 24px; overflow: hidden">
<div style="height: 230px; background: {{ m.bg }}; position: relative; display: flex; align-items: center; justify-content: center; color: #0B4F47; font-weight: 600"><img src="{{ m.img }}" alt="" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center bottom">
<sc-if value="{{ m.open }}" hint-placeholder-val="{{ false }}"><div class="cs-in" style="position: absolute; inset: 0; background: rgba(11,79,71,.94); color: #FFFFFF; padding: 24px; display: flex; flex-direction: column; justify-content: center; font-weight: 500; line-height: 1.55; font-size: 15px">{{ m.bio }}</div></sc-if>
</div>
<div style="padding: 20px 22px; display: flex; justify-content: space-between; align-items: center; gap: 12px"><div><h3 style="margin: 0; font-size: 18px">{{ m.name }}</h3><p style="margin: 4px 0 0; color: #3B5551; font-size: 14px">{{ m.role }}</p></div><span style="width: 42px; height: 42px; border-radius: 12px; background: #EAF6F3; color: #0F766E; display: flex; align-items: center; justify-content: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ m.icon }}"></path></svg></span></div>
</div>
</sc-for>
</div>
</div>
</section>

<section style="padding: 88px 5%">
<div style="max-width: 880px; margin: 0 auto; text-align: center">
<p style="margin: 0; color: #0F766E; font-weight: 700; letter-spacing: .1em; font-size: 13px">DEPOIMENTOS</p>
<div style="display: flex; gap: 4px; justify-content: center; margin-top: 18px; color: #F59E0B"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="{{ ic.star }}"></path></svg><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="{{ ic.star }}"></path></svg><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="{{ ic.star }}"></path></svg><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="{{ ic.star }}"></path></svg><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="{{ ic.star }}"></path></svg></div>
<p class="cs-in" style="margin: 20px 0 0; font-size: 26px; line-height: 1.45; font-weight: 600">“{{ quote.t }}”</p>
<p style="margin: 16px 0 0; color: #3B5551; font-weight: 600">{{ quote.n }}</p>
<div style="display: flex; gap: 14px; justify-content: center; align-items: center; margin-top: 24px">
<button type="button" aria-label="Depoimento anterior" onClick="{{ prevQ }}" style="width: 46px; height: 46px; border-radius: 50%; border: 1.5px solid #CFE3DE; background: #FFFFFF; color: #0F766E; cursor: pointer; display: flex; align-items: center; justify-content: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg></button>
<sc-for list="{{ dots }}" as="d" hint-placeholder-count="3"><span style="{{ d.s }}"></span></sc-for>
<button type="button" aria-label="Próximo depoimento" onClick="{{ nextQ }}" style="width: 46px; height: 46px; border-radius: 50%; border: 1.5px solid #CFE3DE; background: #FFFFFF; color: #0F766E; cursor: pointer; display: flex; align-items: center; justify-content: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg></button>
</div>
<p style="margin: 18px 0 0; font-size: 12px; color: #6B7F7B">Use depoimentos reais, com autorização dos pacientes.</p>
</div>
</section>

<section style="padding: 40px 5%; border-top: 1px solid #E2EFEC; border-bottom: 1px solid #E2EFEC">
<div style="max-width: 1180px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 18px 40px; align-items: center; justify-content: center; color: #6B7F7B; font-weight: 700">
<span style="color: #12302B">Convênios aceitos:</span><span>[Convênio 1]</span><span>[Convênio 2]</span><span>[Convênio 3]</span><span>[Convênio 4]</span>
</div>
</section>

<section style="padding: 88px 5%">
<div style="max-width: 880px; margin: 0 auto">
<h2 style="margin: 0; font-size: clamp(28px, 7cqw, 40px); font-weight: 800">Perguntas frequentes</h2>
<div style="display: flex; flex-direction: column; gap: 12px; margin-top: 28px">
<sc-for list="{{ faqs }}" as="f" hint-placeholder-count="4">
<div style="background: #F4FAF8; border-radius: 18px">
<button type="button" onClick="{{ f.toggle }}" style="width: 100%; text-align: left; background: none; border: 0; padding: 20px 24px; display: flex; justify-content: space-between; gap: 16px; font: 700 17px 'Plus Jakarta Sans', sans-serif; color: #12302B; cursor: pointer">{{ f.q }}<span style="color: #0F766E; font-size: 22px; line-height: 1">{{ f.icon }}</span></button>
<sc-if value="{{ f.open }}" hint-placeholder-val="{{ false }}"><p class="cs-in" style="margin: 0; padding: 0 24px 20px; color: #3B5551; line-height: 1.6">{{ f.a }}</p></sc-if>
</div>
</sc-for>
</div>
</div>
</section>

<section style="padding: 80px 5%; background: #0B4F47; color: #FFFFFF">
<div style="max-width: 1180px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 40px; align-items: center">
<div style="flex: 1 1 420px; min-width: 0">
<h2 style="margin: 0; font-size: clamp(28px, 7cqw, 38px); font-weight: 800">Venha nos visitar</h2>
<div style="display: flex; flex-direction: column; gap: 14px; margin-top: 22px; color: #CDEBE4; font-size: 17px">
<span style="display: flex; gap: 12px; align-items: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7FE0C9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.pin }}"></path></svg>[Rua, número — Bairro, Cidade]</span>
<span style="display: flex; gap: 12px; align-items: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7FE0C9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.clock }}"></path></svg>Seg a sex, 8h às 19h · Sáb, 8h às 12h</span>
<span style="display: flex; gap: 12px; align-items: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7FE0C9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.car }}"></path></svg>Estacionamento no local</span>
</div>
<a href="#agenda" style="display: inline-block; margin-top: 28px; background: #FFFFFF; color: #0B4F47; text-decoration: none; font-weight: 800; font-size: 17px; padding: 16px 26px; border-radius: 999px">Agendar agora</a>
</div>
<div style="flex: 1 1 400px; min-width: 0; height: 300px; border-radius: 24px; background: #115E59; position: relative; overflow: hidden"><img src="img/map_clinica.svg" alt="Mapa ilustrativo" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover"></div>
</div>
</section>
<section style="padding: 64px 5%; background: #FFFFFF; color: #12302B">
<div style="max-width: 1180px; margin: 0 auto">
<div style="display: flex; flex-wrap: wrap; gap: 14px; justify-content: space-between; align-items: flex-end">
<div><p style="margin: 0; color: #0F766E; font-weight: 700; letter-spacing: .14em; font-size: 12px">FORMAS DE PAGAMENTO</p><h2 style="margin: 8px 0 0; font-family: 'Plus Jakarta Sans', sans-serif; font-size: clamp(26px, 6.5cqw, 34px); font-weight: 800; line-height: 1.1">Facilidade para cuidar do seu sorriso</h2></div>
<div style="display: inline-flex; gap: 8px; align-items: center; font-size: 13px; font-weight: 700; color: #0F766E"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4"></path></svg>Pagamento seguro</div>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 12px; margin-top: 22px"><div style="display: flex; gap: 12px; align-items: center; background: #FFFFFF; border: 1px solid #CFE3DE; border-radius: 14px; padding: 14px 16px"><span style="width: 42px; height: 42px; border-radius: 12px; background: #EAF6F3; color: #0F766E; display: flex; align-items: center; justify-content: center; flex: 0 0 auto"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l10 10-10 10L2 12z"></path></svg></span><div><div style="font-weight: 700">Pix</div><div style="font-size: 13px; opacity: .7">5% de desconto à vista</div></div></div><div style="display: flex; gap: 12px; align-items: center; background: #FFFFFF; border: 1px solid #CFE3DE; border-radius: 14px; padding: 14px 16px"><span style="width: 42px; height: 42px; border-radius: 12px; background: #EAF6F3; color: #0F766E; display: flex; align-items: center; justify-content: center; flex: 0 0 auto"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18v12H3zM3 10h18M7 15h4"></path></svg></span><div><div style="font-weight: 700">Cartão de crédito</div><div style="font-size: 13px; opacity: .7">em até 10x sem juros</div></div></div><div style="display: flex; gap: 12px; align-items: center; background: #FFFFFF; border: 1px solid #CFE3DE; border-radius: 14px; padding: 14px 16px"><span style="width: 42px; height: 42px; border-radius: 12px; background: #EAF6F3; color: #0F766E; display: flex; align-items: center; justify-content: center; flex: 0 0 auto"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h18v10H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"></path></svg></span><div><div style="font-weight: 700">Cartão de débito</div><div style="font-size: 13px; opacity: .7">na recepção</div></div></div><div style="display: flex; gap: 12px; align-items: center; background: #FFFFFF; border: 1px solid #CFE3DE; border-radius: 14px; padding: 14px 16px"><span style="width: 42px; height: 42px; border-radius: 12px; background: #EAF6F3; color: #0F766E; display: flex; align-items: center; justify-content: center; flex: 0 0 auto"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"></path></svg></span><div><div style="font-weight: 700">Convênios</div><div style="font-size: 13px; opacity: .7">[Convênio 1], [Convênio 2] e outros</div></div></div><div style="display: flex; gap: 12px; align-items: center; background: #FFFFFF; border: 1px solid #CFE3DE; border-radius: 14px; padding: 14px 16px"><span style="width: 42px; height: 42px; border-radius: 12px; background: #EAF6F3; color: #0F766E; display: flex; align-items: center; justify-content: center; flex: 0 0 auto"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6v12M7 6v12M10 6v12M13 6v12M16 6v12M19 6v12"></path></svg></span><div><div style="font-weight: 700">Boleto</div><div style="font-size: 13px; opacity: .7">para tratamentos longos</div></div></div></div>
<div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-top: 16px; font-size: 13px"><span style="opacity: .7; margin-right: 4px">Bandeiras aceitas:</span><span style="border: 1px solid #CFE3DE; background: #FFFFFF; border-radius: 6px; padding: 5px 10px; font-size: 12px; font-weight: 700">Visa</span><span style="border: 1px solid #CFE3DE; background: #FFFFFF; border-radius: 6px; padding: 5px 10px; font-size: 12px; font-weight: 700">Mastercard</span><span style="border: 1px solid #CFE3DE; background: #FFFFFF; border-radius: 6px; padding: 5px 10px; font-size: 12px; font-weight: 700">Elo</span><span style="border: 1px solid #CFE3DE; background: #FFFFFF; border-radius: 6px; padding: 5px 10px; font-size: 12px; font-weight: 700">Amex</span><span style="border: 1px solid #CFE3DE; background: #FFFFFF; border-radius: 6px; padding: 5px 10px; font-size: 12px; font-weight: 700">Hipercard</span></div>
<p style="margin: 12px 0 0; font-size: 13px; opacity: .65">Valores e condições de exemplo: ajuste conforme a política da clínica.</p>
</div>
</section>
<section style="padding: 80px 5%; background: #EAF6F3; color: #12302B">
<div style="max-width: 1180px; margin: 0 auto">
<p style="margin: 0; color: #7FE0C9; font-weight: 700; letter-spacing: .14em; font-size: 12px">CONECTADO ÀS SUAS REDES</p>
<h2 style="margin: 10px 0 0; font-family: 'Plus Jakarta Sans', sans-serif; font-size: clamp(28px, 7cqw, 40px); font-weight: 800; line-height: 1.1">A Sorriso também nas redes</h2>
<p style="margin: 12px 0 0; max-width: 720px; line-height: 1.6; opacity: .85">Agendamentos que chegam pelo Instagram e pelo Facebook entram direto na agenda. Os lembretes de consulta saem automaticamente pelo WhatsApp e as avaliações do Google aparecem em destaque.</p>
<div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 24px"><a href="#" style="display: inline-flex; gap: 8px; align-items: center; background: #FFFFFF; color: #0B4F47; text-decoration: none; border-radius: 999px; padding: 11px 16px; font-weight: 600; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01"></path></svg>@clinicasorriso</a><a href="#" style="display: inline-flex; gap: 8px; align-items: center; background: #FFFFFF; color: #0B4F47; text-decoration: none; border-radius: 999px; padding: 11px 16px; font-weight: 600; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>Facebook</a><a href="#" style="display: inline-flex; gap: 8px; align-items: center; background: #FFFFFF; color: #0B4F47; text-decoration: none; border-radius: 999px; padding: 11px 16px; font-weight: 600; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3v11a4 4 0 1 1-4-4M14 3c0 3 2 5 5 5"></path></svg>TikTok</a><a href="#" style="display: inline-flex; gap: 8px; align-items: center; background: #FFFFFF; color: #0B4F47; text-decoration: none; border-radius: 999px; padding: 11px 16px; font-weight: 600; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM10 9l5 3-5 3z"></path></svg>YouTube</a><a href="#" style="display: inline-flex; gap: 8px; align-items: center; background: #FFFFFF; color: #0B4F47; text-decoration: none; border-radius: 999px; padding: 11px 16px; font-weight: 600; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"></path></svg>Google Meu Negócio</a><a href="{{ waGeneric }}" style="display: inline-flex; gap: 8px; align-items: center; background: #22C55E; color: #FFFFFF; text-decoration: none; border-radius: 999px; padding: 11px 16px; font-weight: 600; font-size: 14px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"></path></svg>WhatsApp</a></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; margin-top: 28px"><div style="border-radius: 16px; background: #FFFFFF; border: 1px solid #CFE3DE; padding: 16px; display: flex; flex-direction: column; gap: 10px"><div style="display: flex; gap: 8px; align-items: center; font-size: 13px; font-weight: 700"><span style="color: #0F766E"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01"></path></svg></span>@clinicasorriso</div><div style="aspect-ratio: 16 / 10; border-radius: 10px; background: #EAF6F3; display: flex; align-items: center; justify-content: center; color: #0F766E"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01"></path></svg></div><div style="font-size: 13px; line-height: 1.45; opacity: .85">Antes e depois do clareamento: resultado já na 1ª sessão ✨</div></div><div style="border-radius: 16px; background: #FFFFFF; border: 1px solid #CFE3DE; padding: 16px; display: flex; flex-direction: column; gap: 10px"><div style="display: flex; gap: 8px; align-items: center; font-size: 13px; font-weight: 700"><span style="color: #0F766E"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"></path></svg></span>Lembrete automático</div><div style="aspect-ratio: 16 / 10; border-radius: 10px; background: #EAF6F3; display: flex; align-items: center; justify-content: center; color: #0F766E"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"></path></svg></div><div style="font-size: 13px; line-height: 1.45; opacity: .85">Olá, Ana! Sua consulta é amanhã às 14h. Responda 1 para confirmar.</div></div><div style="border-radius: 16px; background: #FFFFFF; border: 1px solid #CFE3DE; padding: 16px; display: flex; flex-direction: column; gap: 10px"><div style="display: flex; gap: 8px; align-items: center; font-size: 13px; font-weight: 700"><span style="color: #0F766E"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"></path></svg></span>Google · 4,9 ★</div><div style="aspect-ratio: 16 / 10; border-radius: 10px; background: #EAF6F3; display: flex; align-items: center; justify-content: center; color: #0F766E"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"></path></svg></div><div style="font-size: 13px; line-height: 1.45; opacity: .85">“Atendimento humano e pontual. Recomendo!”</div></div></div>
</div>
</section>
<footer style="padding: 24px 5%; text-align: center; color: #3B5551; font-size: 14px">© Clínica Sorriso · Responsável técnico: [Nome] · CRO [nº] · Site feito por Fagulha</footer>

<a href="{{ waGeneric }}" aria-label="Falar no WhatsApp" class="cs-pulse" style="position: fixed; right: 24px; bottom: 24px; width: 62px; height: 62px; border-radius: 50%; background: #22C55E; color: #FFFFFF; display: flex; align-items: center; justify-content: center; z-index: 20"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ ic.wa }}"></path></svg></a>
</div>
</sc-if>
<sc-if value="{{ isAdmLogin }}" hint-placeholder-val="{{ false }}">
<div style="min-height: 820px; display: flex; align-items: center; justify-content: center; padding: 40px 5%; background: #0B4F47; font-family: Inter, sans-serif">
<div style="width: 100%; max-width: 420px; background: #FFFFFF; color: #0B1220; border-radius: 22px; padding: 34px; box-sizing: border-box">
<div style="font-weight: 800; font-size: 22px; color: #0F766E">Clínica Sorriso</div><div style="font-size: 13px; color: #64748B">Painel administrativo</div>
<h2 style="margin: 24px 0 0; font-size: 24px">Entrar no painel</h2>
<p style="margin: 6px 0 0; color: #64748B; font-size: 14px">Acesso de demonstração já preenchido.</p>
<label style="display: block; margin-top: 18px; font-size: 13px; font-weight: 700">E-mail<input type="email" value="{{ aEmail }}" onInput="{{ setAEmail }}" style="display: block; width: 100%; box-sizing: border-box; margin-top: 6px; border: 1.5px solid #E2E8F0; border-radius: 10px; padding: 12px 14px; font: 500 15px Inter, sans-serif"></label>
<label style="display: block; margin-top: 12px; font-size: 13px; font-weight: 700">Senha<input type="password" value="{{ aPass }}" onInput="{{ setAPass }}" onKeyDown="{{ aKey }}" style="display: block; width: 100%; box-sizing: border-box; margin-top: 6px; border: 1.5px solid #E2E8F0; border-radius: 10px; padding: 12px 14px; font: 500 15px Inter, sans-serif"></label>
<sc-if value="{{ aErr }}" hint-placeholder-val="{{ false }}"><p style="margin: 10px 0 0; color: #DC2626; font-size: 13px">E-mail ou senha incorretos. Use admin@sorriso.demo e demo123.</p></sc-if>
<button type="button" onClick="{{ aLogin }}" style="margin-top: 20px; width: 100%; border: 0; border-radius: 12px; background: #0F766E; color: #FFFFFF; padding: 15px; font: 700 16px Inter, sans-serif; cursor: pointer">Entrar</button>
<button type="button" onClick="{{ goSite }}" style="margin-top: 8px; width: 100%; border: 0; background: none; color: #64748B; padding: 8px; font: 600 14px Inter, sans-serif; cursor: pointer">← Voltar para o site</button>
</div>
</div>
</sc-if>
<sc-if value="{{ isAdm }}" hint-placeholder-val="{{ false }}">
<div style="display: flex; flex-wrap: wrap; min-height: 900px; background: #F1F5F9; font-family: Inter, sans-serif; color: #0B1220">
<aside style="flex: 1 1 220px; max-width: 260px; background: #0B4F47; color: #FFFFFF; padding: 22px 14px; box-sizing: border-box; display: flex; flex-direction: column; gap: 6px">
<div style="padding: 0 8px 18px"><div style="font-weight: 800; font-size: 20px; color: #7FE0C9">Clínica Sorriso</div><div style="font-size: 12px; opacity: .7">Painel administrativo</div></div>
<sc-for list="{{ admNav }}" as="n" hint-placeholder-count="3"><button type="button" onClick="{{ n.pick }}" style="{{ n.s }}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ n.icon }}"></path></svg><span style="flex: 1; text-align: left">{{ n.t }}</span><sc-if value="{{ n.hasBadge }}" hint-placeholder-val="{{ false }}"><span style="background: #0F766E; border-radius: 999px; padding: 1px 7px; font-size: 11px; font-weight: 700">{{ n.badge }}</span></sc-if></button></sc-for>
<div style="flex: 1"></div>
<button type="button" onClick="{{ goSite }}" style="background: rgba(255,255,255,.1); border: 0; color: #FFFFFF; border-radius: 10px; padding: 12px; font: 600 14px Inter, sans-serif; cursor: pointer; text-align: left">↗ Ver site</button>
<button type="button" onClick="{{ aLogout }}" style="background: none; border: 0; color: rgba(255,255,255,.65); padding: 10px; font: 600 14px Inter, sans-serif; cursor: pointer; text-align: left">Sair</button>
</aside>
<main style="flex: 999 1 560px; min-width: 0; padding: 28px 3%; box-sizing: border-box">
<p style="margin: 0; color: #64748B; font-size: 14px">Olá, equipe Clínica Sorriso 👋</p>
<h1 style="margin: 4px 0 0; font-size: clamp(24px, 6cqw, 30px)">{{ admTitle }}</h1>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; margin-top: 20px">
<sc-for list="{{ admKpis }}" as="k" hint-placeholder-count="4"><div style="background: #FFFFFF; border-radius: 14px; padding: 16px"><div style="font-size: 13px; color: #64748B">{{ k.l }}</div><div style="font-size: 26px; font-weight: 800; margin-top: 4px">{{ k.v }}</div><div style="font-size: 12px; color: #0F766E; margin-top: 2px">{{ k.d }}</div></div></sc-for>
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
<p style="margin: 10px 0 0; font-size: 13px; color: #64748B">Agende pela seção “Agendamento online” do site e o horário aparece aqui como “Novo”.</p>
</div></sc-if>
<sc-if value="{{ tList }}" hint-placeholder-val="{{ false }}"><div style="margin-top: 18px; background: #FFFFFF; border-radius: 14px; overflow: hidden">
<sc-for list="{{ listRows }}" as="r" hint-placeholder-count="5"><div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center; padding: 14px 18px; border-bottom: 1px solid #F1F5F9; opacity: {{ r.op }}">
<span style="width: 40px; height: 40px; border-radius: 12px; background: #EAF6F3; color: #0F766E; display: flex; align-items: center; justify-content: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ r.icon }}"></path></svg></span>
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
<button type="button" onClick="{{ goSite }}" style="border: 0; border-radius: 10px; background: #0F766E; color: #FFFFFF; padding: 13px; font: 700 15px Inter, sans-serif; cursor: pointer">Ver alterações no site →</button>
</div>
<div style="flex: 1 1 260px; min-width: 0; background: #FFFFFF; border-radius: 14px; padding: 20px">
<div style="font-weight: 800; font-size: 17px">Redes conectadas</div>
<div style="display: flex; flex-direction: column; gap: 10px; margin-top: 14px">
<sc-for list="{{ nets }}" as="n" hint-placeholder-count="5"><div style="display: flex; gap: 10px; align-items: center"><span style="width: 34px; height: 34px; border-radius: 10px; background: #EAF6F3; color: #0F766E; display: flex; align-items: center; justify-content: center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{ n.icon }}"></path></svg></span><span style="flex: 1; font-weight: 600">{{ n.t }}</span><span style="font-size: 12px; font-weight: 700; color: #16A34A">● Conectado</span></div></sc-for>
</div>
</div>
</div></sc-if>
</main>
</div>
</sc-if>
</div>
`,
  cls: class extends DCLogic {
  constructor(p) { super(p); this.state = { aview: 'site', aOk: false, aErr: false, aEmail: 'admin@sorriso.demo', aPass: 'demo123', atab: 'ops', aviso: 'Novidade: atendimento aos sábados até 12h!', avisoOn: false, opsF: -1, appts: [{ id: 1, nome: 'Ana Paula R.', trat: 'Clareamento', dia: 'Seg 08', hora: '09:00', prof: 'Dra. [Nome] · Estética', st: 1 }, { id: 2, nome: 'João M.', trat: 'Implantes', dia: 'Seg 08', hora: '10:30', prof: 'Dr. [Nome] · Implantes', st: 0 }, { id: 3, nome: 'Lia R.', trat: 'Ortodontia', dia: 'Ter 09', hora: '14:00', prof: 'Dra. [Nome] · Ortodontia', st: 1 }, { id: 4, nome: 'Carlos A.', trat: 'Avaliação geral', dia: 'Qua 10', hora: '08:00', prof: 'Sem preferência', st: 2 }], booked: false, badgeOn: true, tr: 0, t: -1, p: -1, d: -1, h: -1, pay: 0, ba: 0, split: 50, hov: -1, q: 0, faq: 0, rx: 0, ry: 0 }; }
  chip(on, off) {
    return 'font: 600 15px "Plus Jakarta Sans", sans-serif; padding: 11px 17px; border-radius: 999px; cursor: ' + (off ? 'not-allowed; text-decoration: line-through; opacity: .45' : 'pointer') + '; border: 1.5px solid ' + (on ? '#0F766E; background: #0F766E; color: #FFFFFF' : '#CFE3DE; background: #FFFFFF; color: #12302B');
  }
  chips(list, key, offs) {
    return list.map((label, i) => { const off = !!(offs && offs.indexOf(i) >= 0); return { label: label, off: off, pick: () => { if (!off) this.setState({ [key]: i }); }, style: this.chip(this.state[key] === i, off) }; });
  }
  renderVals() {
    const s = this.state;
    const ic = {
      tooth: 'M7 3C4.5 3 3 5 3 7.5c0 3 1.5 5 2 8 .4 2.6 1 5.5 2.5 5.5S9 19 10 16.5c.5-1.3 1.5-1.3 2 0 1 2.5 1.5 4.5 3 4.5s2.1-2.9 2.5-5.5c.5-3 2-5 2-8C19.5 5 18 3 15.5 3c-1.5 0-2.5.8-3.5.8S8.5 3 7 3z',
      spark: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 17l.7 1.8 1.8.7-1.8.7L19 22l-.7-1.8-1.8-.7 1.8-.7z',
      implant: 'M8 3h8l-1 4H9zM9 7h6M9.5 10h5M10 13h4M10.5 16h3M12 16v5',
      braces: 'M3 12h18M6 8.5v7M10 8.5v7M14 8.5v7M18 8.5v7',
      shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
      smile: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01',
      heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
      clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
      cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
      star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
      pin: 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
      check: 'M5 12l5 5L20 7',
      user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6',
      users: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c.5-3.5 3-5 6-5s5.5 1.5 6 5M15 15c3 0 5.5 1.5 6 5',
      award: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14L7 21l5-3 5 3-1.5-7',
      wa: 'M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z',
      car: 'M5 16h14M6 16v3M18 16v3M4 16l2-6h12l2 6zM8 13h.01M16 13h.01',
      moon: 'M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z'
    };
    const T = [
      { name: 'Clareamento', short: 'Dentes até [X] tons mais claros', icon: ic.spark, desc: 'Clareamento a laser no consultório ou com moldeiras em casa, acompanhado de perto pelo dentista para proteger o esmalte.', time: '1h', sessions: '1 a 3', who: 'Dentes amarelados', benefits: ['Resultado visível já na 1ª sessão', 'Protocolo para reduzir sensibilidade', 'Kit de manutenção para casa'] },
      { name: 'Implantes', short: 'Volte a mastigar com firmeza', icon: ic.implant, desc: 'Reposição de dentes perdidos com implantes e coroas que parecem naturais. Planejamento digital antes da cirurgia.', time: '1h a 2h', sessions: '2 a 4', who: 'Falhas dentárias', benefits: ['Planejamento com tomografia', 'Sedação disponível', 'Coroa na cor dos seus dentes'] },
      { name: 'Ortodontia', short: 'Aparelho fixo ou alinhadores', icon: ic.braces, desc: 'Correção do alinhamento com aparelho fixo, estético ou alinhadores transparentes quase invisíveis.', time: '30 min', sessions: 'Mensal', who: 'Crianças e adultos', benefits: ['Simulação digital do resultado', 'Opção transparente', 'Manutenção mensal'] },
      { name: 'Lentes de contato', short: 'Sorriso de capa de revista', icon: ic.smile, desc: 'Lâminas finíssimas de porcelana que corrigem cor, forma e pequenos espaços entre os dentes.', time: '2h', sessions: '2 a 3', who: 'Estética do sorriso', benefits: ['Ensaio do sorriso antes de fazer', 'Mínimo desgaste', 'Alta durabilidade'] },
      { name: 'Odontopediatria', short: 'Consulta leve para os pequenos', icon: ic.heart, desc: 'Atendimento lúdico e paciente para crianças, com foco em prevenção e em criar uma boa relação com o dentista.', time: '40 min', sessions: 'Semestral', who: 'Crianças', benefits: ['Sala adaptada para crianças', 'Aplicação de flúor e selantes', 'Orientação aos pais'] },
      { name: 'Prevenção', short: 'Limpeza e check-up', icon: ic.shield, desc: 'Limpeza profissional, remoção de tártaro e avaliação completa para evitar problemas antes que eles comecem.', time: '45 min', sessions: 'Semestral', who: 'Toda a família', benefits: ['Avaliação completa', 'Remoção de manchas e tártaro', 'Plano de cuidados personalizado'] }
    ];
    const cur = Object.assign({}, T[s.tr], { benefits: T[s.tr].benefits.map((t) => ({ t: t })) });
    const treats = T.map((t, i) => { const on = i === s.tr; return { name: t.name, short: t.short, icon: t.icon, pick: () => this.setState({ tr: i }),
      style: 'text-align: left; padding: 20px; border-radius: 20px; cursor: pointer; font-family: inherit; border: 1.5px solid ' + (on ? '#0F766E; background: #EAF6F3; color: #0B4F47' : '#E2EFEC; background: #FFFFFF; color: #12302B'),
      iconStyle: 'width: 48px; height: 48px; border-radius: 14px; display: flex; align-items: center; justify-content: center; ' + (on ? 'background: #0F766E; color: #FFFFFF' : 'background: #EAF6F3; color: #0F766E') }; });
    const BT = T.map((t) => t.name).concat(['Avaliação geral']);
    const BP = ['Sem preferência', 'Dra. [Nome] · Ortodontia', 'Dr. [Nome] · Implantes', 'Dra. [Nome] · Estética'];
    const BD = ['Seg 08', 'Ter 09', 'Qua 10', 'Qui 11', 'Sex 12', 'Sáb 13'];
    const BH = ['08:00', '09:00', '10:30', '11:30', '14:00', '15:30', '16:30', '18:00'];
    const busy = s.d >= 0 ? [[1, 4], [0, 5, 6], [2], [3, 7], [1, 2, 5], [4, 5, 6, 7]][s.d] : [];
    const PAY = ['Convênio', 'Particular'];
    const picks = [s.t, s.p, s.d, s.h];
    const done = picks.filter((x) => x >= 0).length;
    const stepNames = ['Tratamento', 'Profissional', 'Dia', 'Horário'];
    const steps = stepNames.map((n, i) => ({ n: n, bar: 'height: 6px; border-radius: 3px; background: ' + (picks[i] >= 0 ? '#0F766E' : '#E2EFEC'), label: 'margin-top: 8px; font-size: 13px; font-weight: 600; color: ' + (picks[i] >= 0 ? '#0F766E' : '#8AA39E') }));
    const ready = done === 4 && busy.indexOf(s.h) < 0;
    const summary = ready ? BT[s.t] + ' · ' + BD[s.d] + ' às ' + BH[s.h] : '';
    const summary2 = ready ? BP[s.p] + ' · ' + PAY[s.pay] : '';
    const BA = [
      { label: 'Clareamento', imgA: 'img/ba_clar_a.svg', imgD: 'img/ba_clar_d.svg', before: '#E8D9B5', after: '#E6F6F1', note: 'Resultado ilustrativo. Use fotos reais com autorização do paciente.' },
      { label: 'Lentes de contato', imgA: 'img/ba_lent_a.svg', imgD: 'img/ba_lent_d.svg', before: '#E5D3C3', after: '#EEF8F5', note: 'Resultado ilustrativo. Use fotos reais com autorização do paciente.' },
      { label: 'Ortodontia', imgA: 'img/ba_orto_a.svg', imgD: 'img/ba_orto_d.svg', before: '#E0D6CB', after: '#E3F3EE', note: 'Resultado ilustrativo. Use fotos reais com autorização do paciente.' }
    ];
    const teamD = [
      { name: 'Dra. [Nome]', role: 'Ortodontia · CRO [nº]', icon: ic.braces, img: 'img/team1.svg', bg: '#CFEAE3', bio: 'Especialista em ortodontia, com [X] anos de experiência em alinhadores transparentes. [Escreva a mini bio aqui.]' },
      { name: 'Dr. [Nome]', role: 'Implantodontia · CRO [nº]', icon: ic.implant, img: 'img/team2.svg', bg: '#D9EFE9', bio: 'Especialista em implantes e reabilitação oral, com planejamento digital. [Escreva a mini bio aqui.]' },
      { name: 'Dra. [Nome]', role: 'Estética e lentes · CRO [nº]', icon: ic.smile, img: 'img/team3.svg', bg: '#C4E5DC', bio: 'Dedicada à estética do sorriso: lentes, clareamento e harmonização. [Escreva a mini bio aqui.]' }
    ];
    const quotes = [
      { t: '[Depoimento real de um paciente sobre o atendimento]', n: '[Nome do paciente] · Clareamento' },
      { t: '[Depoimento real de um paciente que tinha medo de dentista]', n: '[Nome do paciente] · Implante' },
      { t: '[Depoimento real de uma mãe sobre a consulta do filho]', n: '[Nome] · Odontopediatria' }
    ];
    const faqD = [
      { q: 'Tenho muito medo de dentista. Vocês podem ajudar?', a: 'Sim. Atendemos com calma, explicamos cada etapa e oferecemos sedação consciente quando indicado.' },
      { q: 'Quais convênios vocês aceitam?', a: '[Liste aqui os convênios aceitos.] Também atendemos particular, com parcelamento.' },
      { q: 'A primeira avaliação tem custo?', a: '[Informe aqui a política da clínica para a avaliação inicial.]' },
      { q: 'Atendem urgências?', a: 'Sim, em horário comercial. Chame no WhatsApp que encaixamos você o quanto antes.' }
    ];
    const wa = (m) => 'https://wa.me/5562993752378?text=' + encodeURIComponent(m);

    const A = '#0F766E';
    const adm = s.aview;
    const pillS = (bg, fg) => 'font-size: 12px; font-weight: 700; padding: 5px 10px; border-radius: 999px; background: ' + bg + '; color: ' + fg;
    const tgS = (on) => 'width: 46px; height: 26px; flex: 0 0 auto; border-radius: 13px; border: 0; cursor: pointer; position: relative; background: ' + (on ? A : '#CBD5E1');
    const knS = (on) => 'position: absolute; top: 3px; left: ' + (on ? '23px' : '3px') + '; width: 20px; height: 20px; border-radius: 50%; background: #FFFFFF; transition: left .2s';
    const fchip = (on) => 'font: 600 13px Inter, sans-serif; padding: 8px 14px; border-radius: 999px; cursor: pointer; border: 1.5px solid ' + (on ? '#0B1220; background: #0B1220; color: #FFFFFF' : '#E2E8F0; background: #FFFFFF; color: #0B1220');
    const aLogin = () => { if (this.state.aEmail.trim() === 'admin@sorriso.demo' && this.state.aPass === 'demo123') this.setState({ aview: 'adm', aOk: true, aErr: false }); else this.setState({ aErr: true }); };
    const common = {
      isSite: adm === 'site', isAdmLogin: adm === 'login', isAdm: adm === 'adm',
      modeBtns: [['site', 'Site do cliente', 0], ['adm', 'Painel admin', s.appts.filter((x) => x.st === 0).length]].map((m) => { const on = (m[0] === 'site') === (adm === 'site'); return { t: m[1], hasBadge: m[2] > 0, badge: String(m[2]),
        pick: () => this.setState({ aview: m[0] === 'site' ? 'site' : (this.state.aOk ? 'adm' : 'login') }),
        s: 'display: inline-flex; gap: 6px; align-items: center; border: 0; border-radius: 8px; padding: 7px 12px; cursor: pointer; font: 700 13px Inter, sans-serif; ' + (on ? 'background: #FFFFFF; color: #0B1220' : 'background: transparent; color: #CBD5E1') }; }),
      showAviso: adm === 'site' && s.avisoOn && !!s.aviso.trim(), aviso: s.aviso, setAviso: (e) => this.setState({ aviso: e.target.value }),
      aEmail: s.aEmail, aPass: s.aPass, setAEmail: (e) => this.setState({ aEmail: e.target.value }), setAPass: (e) => this.setState({ aPass: e.target.value }),
      aErr: s.aErr, aLogin: aLogin, aKey: (e) => { if (e.key === 'Enter') aLogin(); }, goSite: () => this.setState({ aview: 'site' }), aLogout: () => this.setState({ aview: 'login', aOk: false }),
      tOps: s.atab === 'ops', tList: s.atab === 'list', tSite: s.atab === 'site',
      nets: [['Instagram', 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'], ['Facebook', 'M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z'], ['WhatsApp Business', 'M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z'], ['Google Meu Negócio', 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'], ['TikTok', 'M14 3v11a4 4 0 1 1-4-4M14 3c0 3 2 5 5 5']].map((n) => ({ t: n[0], icon: n[1] }))
    };

    const ST = ['Novo', 'Confirmado', 'Atendido']; const SC = [['#FEF3C7', '#92400E'], ['#E0F2FE', '#075985'], ['#DCFCE7', '#166534']];
    const bookIt = () => { if (!ready) return; const st = this.state; const id = Math.max.apply(null, st.appts.map((x) => x.id)) + 1;
      this.setState({ appts: st.appts.concat([{ id: id, nome: 'Você (pelo site)', trat: BT[st.t], dia: BD[st.d], hora: BH[st.h], prof: BP[st.p], pay: PAY[st.pay], st: 0, site: true }]), booked: true }); };
    const apShown = s.appts.slice().reverse().filter((x) => s.opsF < 0 || x.st === s.opsF);
    return {
      ...common,
      badgeOn: s.badgeOn, bookIt: bookIt, booked: s.booked,
      admNav: [['ops', 'Agenda', 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4', s.appts.filter((x) => x.st === 0).length],['list', 'Pacientes', 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6', 0],['site', 'Site e redes', 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-1-3-2 .5-1.5-1.5.5-2-3-1-1 2h-2l-1-2-3 1 .5 2L6 7.5 4 7 3 10l2 1v2l-2 1 1 3 2-.5 1.5 1.5-.5 2 3 1 1-2h2l1 2 3-1-.5-2 1.5-1.5 2 .5 1-3-2-1z', 0]].map((n) => ({ t: n[1], icon: n[2], hasBadge: n[3] > 0, badge: String(n[3]), pick: () => this.setState({ atab: n[0] }),
        s: 'display: flex; gap: 10px; align-items: center; width: 100%; border: 0; border-radius: 10px; padding: 12px; cursor: pointer; font: 600 15px Inter, sans-serif; ' + (s.atab === n[0] ? 'background: ' + A + '; color: #FFFFFF' : 'background: transparent; color: rgba(255,255,255,.75)') })),
      admTitle: { ops: 'Agenda', list: 'Pacientes', site: 'Site e redes' }[s.atab],
      admKpis: [
        { l: 'Consultas na agenda', v: String(s.appts.length), d: 'esta semana' },
        { l: 'Novos pedidos', v: String(s.appts.filter((x) => x.st === 0).length), d: 'aguardando confirmação' },
        { l: 'Confirmadas', v: String(s.appts.filter((x) => x.st === 1).length), d: 'lembrete enviado no WhatsApp' },
        { l: 'Comparecimento', v: '92%', d: 'últimos 30 dias' }
      ],
      opsFilters: [['Todos', -1]].concat(ST.map((t, i) => [t, i])).map((f) => ({ t: f[0], pick: () => this.setState({ opsF: f[1] }), s: fchip(s.opsF === f[1]) })),
      opsRows: apShown.map((x) => ({ a: x.dia + ' · ' + x.hora, b: x.nome, c: x.trat + ' · ' + x.prof + (x.pay ? ' · ' + x.pay : ''), st: ST[x.st], pill: pillS(SC[x.st][0], SC[x.st][1]),
        rowS: 'display: flex; flex-wrap: wrap; gap: 12px; align-items: center; padding: 14px 18px; border-bottom: 1px solid #F1F5F9; background: ' + (x.site ? '#F0FDFA' : '#FFFFFF'),
        wa: 'https://wa.me/5562993752378?text=' + encodeURIComponent('Olá, ' + x.nome + '! Confirmando sua consulta: ' + x.dia + ' às ' + x.hora + '.'),
        hasAct: x.st < 2, actTxt: x.st === 0 ? 'Confirmar' : 'Marcar atendido',
        act: () => this.setState({ appts: this.state.appts.map((y) => y.id === x.id ? Object.assign({}, y, { st: Math.min(2, y.st + 1) }) : y) }) })),
      noOps: apShown.length === 0,
      listRows: [['Ana Paula R.', 'Clareamento · última visita 12/11', '(62) 9XXXX-1020'], ['João M.', 'Implante · retorno em 15 dias', '(62) 9XXXX-3344'], ['Lia R.', 'Ortodontia · manutenção mensal', '(62) 9XXXX-7788'], ['Carlos A.', 'Avaliação · primeira consulta', '(62) 9XXXX-5566'], ['Marina S.', 'Prevenção · limpeza semestral', '(62) 9XXXX-9911']].map((r) => ({ a: r[0], b: r[1], c: r[2], icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6', op: '1', hasTg: false })),
      siteToggles: [['Aviso no topo do site', 'Mostra a faixa com o texto acima', 'avisoOn'], ['Selo “Agenda aberta”', 'Aparece no topo da página inicial', 'badgeOn']].map((t) => ({ t: t[0], d: t[1], flip: () => this.setState({ [t[2]]: !this.state[t[2]] }), tg: tgS(s[t[2]]), knob: knS(s[t[2]]) })),
      ic: ic,
      trust: [{ icon: ic.star, a: '[4,9] no Google', b: '[X] avaliações' }, { icon: ic.moon, a: 'Sedação', b: 'para quem tem medo' }, { icon: ic.shield, a: 'Convênios', b: 'e particular' }],
      stats: [{ icon: ic.award, v: '[X] anos', l: 'de experiência' }, { icon: ic.users, v: '[X] mil', l: 'pacientes atendidos' }, { icon: ic.user, v: '[X]', l: 'especialistas' }, { icon: ic.star, v: '[4,9]', l: 'nota no Google' }],
      treats: treats, cur: cur,
      bookCur: () => this.setState({ t: s.tr }),
      steps: steps,
      bT: this.chips(BT, 't'), bP: this.chips(BP, 'p'), bD: this.chips(BD, 'd'), bH: this.chips(BH, 'h', busy), bPay: this.chips(PAY, 'pay'),
      ready: ready, notReady: !ready, missing: String(4 - done || 1), summary: summary, summary2: summary2,
      waLink: wa('Olá! Quero agendar: ' + summary + ' (' + summary2 + ')'),
      waGeneric: wa('Olá! Vim pelo site e quero agendar uma avaliação.'),
      caseTabs: BA.map((b, i) => ({ label: b.label, pick: () => this.setState({ ba: i, split: 50 }), style: this.chip(i === s.ba) })),
      ba: BA[s.ba], split: s.split, invW: (10000 / Math.max(s.split, 1)).toFixed(2), slide: (e) => this.setState({ split: Number(e.target.value) }),
      team: teamD.map((m, i) => Object.assign({}, m, { open: s.hov === i, enter: () => this.setState({ hov: i }), leave: () => this.setState({ hov: -1 }) })),
      quote: quotes[s.q],
      dots: quotes.map((q, i) => ({ s: 'width: ' + (i === s.q ? '26px' : '9px') + '; height: 9px; border-radius: 5px; background: ' + (i === s.q ? '#0F766E' : '#CFE3DE') + '; transition: width .2s' })),
      prevQ: () => this.setState({ q: (s.q + quotes.length - 1) % quotes.length }),
      nextQ: () => this.setState({ q: (s.q + 1) % quotes.length }),
      faqs: faqD.map((f, i) => Object.assign({}, f, { open: s.faq === i, icon: s.faq === i ? '−' : '+', toggle: () => this.setState({ faq: s.faq === i ? -1 : i }) })),
      heroT: 'rotateX(' + s.ry + 'deg) rotateY(' + s.rx + 'deg)',
      heroMove: (e) => { const r = e.currentTarget.getBoundingClientRect(); this.setState({ rx: ((e.clientX - r.left) / r.width - 0.5) * 22, ry: -((e.clientY - r.top) / r.height - 0.5) * 18 }); },
      heroLeave: () => this.setState({ rx: 0, ry: 0 })
    };
  }
}
});
