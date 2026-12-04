DCLite.register('Celular', {
  helmet: `
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
<style>
body{margin:0}
.ph-screen{scrollbar-width:none}.ph-screen::-webkit-scrollbar{display:none}
@keyframes ph-hint{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}
.ph-hint{animation:ph-hint 1.6s ease-in-out infinite}
</style>
`,
  tpl: `
<div style="width: 2000px; height: 1220px; box-sizing: border-box; padding: 70px 80px; background: #0B1220; font-family: Inter, sans-serif; color: #FFFFFF; display: flex; flex-direction: column; gap: 48px">
<div style="display: flex; justify-content: space-between; align-items: flex-end; gap: 24px">
<div>
<p style="margin: 0; color: #FF9A4D; font-weight: 600; font-size: 15px; letter-spacing: .1em">FAGULHA · VERSÃO CELULAR</p>
<h1 style="margin: 10px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: 52px; line-height: 1.05">Perfeito no celular, onde seu cliente está</h1>
</div>
<p class="ph-hint" style="margin: 0; color: #94A3B8; font-size: 16px">Role dentro de cada tela e toque nos botões ↓</p>
</div>
<div style="display: flex; gap: 60px; align-items: flex-start">

<div style="display: flex; flex-direction: column; gap: 18px; align-items: center">
<div style="width: 418px; height: 860px; box-sizing: border-box; padding: 14px; border-radius: 58px; background: #1F2937; box-shadow: 0 0 0 2px #374151, 0 40px 80px rgba(0,0,0,.5); position: relative">
<div style="position: absolute; top: 26px; left: 50%; margin-left: -55px; width: 110px; height: 30px; border-radius: 16px; background: #000000; z-index: 5"></div>
<div class="ph-screen" style="width: 390px; height: 832px; border-radius: 44px; overflow-y: auto; overflow-x: hidden; background: #FFFFFF; transform: translateZ(0)"><dc-import name="Main" hint-size="390px,6000px"></dc-import></div>
</div>
<p style="margin: 0; font-weight: 700; font-size: 18px">Fagulha <span style="color: #94A3B8; font-weight: 500">· seu site</span></p>
</div>

<div style="display: flex; flex-direction: column; gap: 18px; align-items: center">
<div style="width: 418px; height: 860px; box-sizing: border-box; padding: 14px; border-radius: 58px; background: #1F2937; box-shadow: 0 0 0 2px #374151, 0 40px 80px rgba(0,0,0,.5); position: relative">
<div style="position: absolute; top: 26px; left: 50%; margin-left: -55px; width: 110px; height: 30px; border-radius: 16px; background: #000000; z-index: 5"></div>
<div class="ph-screen" style="width: 390px; height: 832px; border-radius: 44px; overflow-y: auto; overflow-x: hidden; background: #FFFFFF; transform: translateZ(0)"><dc-import name="Clinica" hint-size="390px,7000px"></dc-import></div>
</div>
<p style="margin: 0; font-weight: 700; font-size: 18px">Clínica Sorriso <span style="color: #94A3B8; font-weight: 500">· agenda online</span></p>
</div>

<div style="display: flex; flex-direction: column; gap: 18px; align-items: center">
<div style="width: 418px; height: 860px; box-sizing: border-box; padding: 14px; border-radius: 58px; background: #1F2937; box-shadow: 0 0 0 2px #374151, 0 40px 80px rgba(0,0,0,.5); position: relative">
<div style="position: absolute; top: 26px; left: 50%; margin-left: -55px; width: 110px; height: 30px; border-radius: 16px; background: #000000; z-index: 5"></div>
<div class="ph-screen" style="width: 390px; height: 832px; border-radius: 44px; overflow-y: auto; overflow-x: hidden; background: #1C120C; transform: translateZ(0)"><dc-import name="Restaurante" hint-size="390px,6000px"></dc-import></div>
</div>
<p style="margin: 0; font-weight: 700; font-size: 18px">Brasa &amp; Lenha <span style="color: #94A3B8; font-weight: 500">· pedido online</span></p>
</div>

<div style="display: flex; flex-direction: column; gap: 18px; align-items: center">
<div style="width: 418px; height: 860px; box-sizing: border-box; padding: 14px; border-radius: 58px; background: #1F2937; box-shadow: 0 0 0 2px #374151, 0 40px 80px rgba(0,0,0,.5); position: relative">
<div style="position: absolute; top: 26px; left: 50%; margin-left: -55px; width: 110px; height: 30px; border-radius: 16px; background: #000000; z-index: 5"></div>
<div class="ph-screen" style="width: 390px; height: 832px; border-radius: 44px; overflow-y: auto; overflow-x: hidden; background: #FBFAF7; transform: translateZ(0)"><dc-import name="Advocacia" hint-size="390px,6000px"></dc-import></div>
</div>
<p style="margin: 0; font-weight: 700; font-size: 18px">Moraes Advocacia <span style="color: #94A3B8; font-weight: 500">· triagem de casos</span></p>
</div>

</div>
</div>
`,
  cls: class extends DCLogic {
  renderVals() { return {}; }
}
});
