<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>能源魔方 · 设备信息一码直达</title>
<style>
  :root{
    --bg:#04070e;
    --cyan:#22d3ee;
    --blue:#4f7cff;
    --text:#e6f1ff;
    --muted:#8ea3bf;
  }
  *{margin:0;padding:0;box-sizing:border-box;}
  html,body{height:100%;}
  body{
    font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei","Segoe UI",sans-serif;
    background:var(--bg);
    color:var(--text);
    overflow-x:hidden;
    -webkit-font-smoothing:antialiased;
  }

  /* ========== 背景层 ========== */
  .bg{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden;}
  .bg-svg{position:absolute;inset:0;width:100%;height:100%;}
  .bg-grid{
    position:absolute;inset:0;
    background-image:
      linear-gradient(rgba(34,211,238,.07) 1px, transparent 1px),
      linear-gradient(90deg, rgba(34,211,238,.07) 1px, transparent 1px);
    background-size:56px 56px;
    mask-image:radial-gradient(ellipse 80% 60% at 50% 40%, #000 25%, transparent 100%);
    -webkit-mask-image:radial-gradient(ellipse 80% 60% at 50% 40%, #000 25%, transparent 100%);
  }
  .bg-glow{
    position:absolute;left:50%;top:34%;width:1200px;height:1200px;
    transform:translate(-50%,-50%);
    background:radial-gradient(circle, rgba(34,211,238,.16) 0%, rgba(79,124,255,.10) 35%, transparent 70%);
    animation:breathe 8s ease-in-out infinite;
  }
  @keyframes breathe{0%,100%{opacity:.7;}50%{opacity:1;}}
  .scanline{
    position:absolute;left:0;right:0;height:140px;top:-140px;
    background:linear-gradient(180deg, transparent, rgba(34,211,238,.07), transparent);
    animation:scan 9s linear infinite;
  }
  @keyframes scan{0%{top:-160px;}100%{top:100%;}}
  .bg-vignette{
    position:absolute;inset:0;
    background:radial-gradient(ellipse at 50% 45%, transparent 25%, rgba(4,7,14,.72) 78%, #04070e 100%);
  }

  /* ========== 页面层 ========== */
  .page{position:relative;z-index:1;min-height:100vh;display:flex;flex-direction:column;}

  .topbar{
    display:flex;align-items:center;justify-content:space-between;
    padding:22px clamp(20px,5vw,56px);
  }
  .brand{display:flex;align-items:center;gap:12px;font-weight:700;letter-spacing:.05em;}
  .brand svg{width:32px;height:32px;filter:drop-shadow(0 0 10px rgba(34,211,238,.5));}
  .brand span{font-size:16px;}

  .status{
    display:flex;align-items:center;gap:8px;
    font-size:12px;color:var(--muted);
    border:1px solid rgba(34,211,238,.25);
    padding:6px 14px;border-radius:999px;
    background:rgba(34,211,238,.05);
    letter-spacing:.08em;
  }
  .dot{
    width:6px;height:6px;border-radius:50%;
    background:var(--cyan);
    box-shadow:0 0 8px var(--cyan);
    animation:pulse 2s ease-in-out infinite;
  }
  @keyframes pulse{0%,100%{opacity:1;}50%{opacity:.25;}}

  .hero{
    flex:1;
    display:flex;flex-direction:column;align-items:center;justify-content:center;
    text-align:center;
    padding:40px clamp(20px,5vw,56px) 80px;
  }

  .badge{
    display:inline-flex;align-items:center;gap:8px;
    padding:8px 18px;border-radius:999px;
    font-size:13px;color:#9fe8ff;letter-spacing:.1em;
    border:1px solid rgba(34,211,238,.3);
    background:rgba(34,211,238,.07);
    backdrop-filter:blur(8px);
    -webkit-backdrop-filter:blur(8px);
    margin-bottom:30px;
  }

  .hero h1{
    font-size:clamp(44px,10vw,108px);
    font-weight:800;
    letter-spacing:.08em;
    line-height:1.08;
    background:linear-gradient(180deg,#ffffff 8%, #8be9ff 55%, #4f7cff 100%);
    -webkit-background-clip:text;background-clip:text;
    color:transparent;
    filter:drop-shadow(0 0 34px rgba(34,211,238,.35));
  }

  .en{
    margin-top:16px;
    font-size:clamp(11px,2vw,14px);
    letter-spacing:.55em;
    color:rgba(142,163,191,.75);
    text-transform:uppercase;
  }

  .desc{
    margin-top:28px;
    max-width:560px;
    font-size:clamp(14px,2.2vw,17px);
    color:var(--muted);
    line-height:1.85;
  }

  .actions{
    display:flex;gap:16px;margin-top:46px;
    flex-wrap:wrap;justify-content:center;
  }
  .btn{
    display:inline-flex;align-items:center;justify-content:center;
    min-width:172px;padding:16px 34px;
    font-size:15px;font-weight:600;letter-spacing:.08em;
    border-radius:12px;text-decoration:none;cursor:pointer;
    transition:all .25s ease;
    -webkit-tap-highlight-color:transparent;
  }
  .btn-primary{
    color:#04121a;
    background:linear-gradient(135deg,#7ef0ff,#22d3ee 45%,#4f7cff);
    box-shadow:0 0 0 1px rgba(126,240,255,.55), 0 8px 30px rgba(34,211,238,.35);
  }
  .btn-primary:hover{
    transform:translateY(-2px);
    box-shadow:0 0 0 1px rgba(126,240,255,.9), 0 14px 40px rgba(34,211,238,.5);
  }
  .btn-ghost{
    color:#bfe9ff;
    border:1px solid rgba(34,211,238,.35);
    background:rgba(34,211,238,.06);
    backdrop-filter:blur(6px);
    -webkit-backdrop-filter:blur(6px);
  }
  .btn-ghost:hover{
    transform:translateY(-2px);
    border-color:rgba(34,211,238,.8);
    background:rgba(34,211,238,.14);
  }

  .foot{
    padding:22px clamp(20px,5vw,56px);
    text-align:center;
    font-size:12px;
    color:rgba(142,163,191,.6);
    letter-spacing:.06em;
  }

  @media (max-width:560px){
    .status{display:none;}
    .actions{width:100%;flex-direction:column;}
    .btn{width:100%;}
    .hero{padding-bottom:56px;}
  }
</style>
</head>
<body>

  <!-- 背景 -->
  <div class="bg" aria-hidden="true">
    <svg class="bg-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id="panelFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#22d3ee" stop-opacity=".16"/>
          <stop offset="100%" stop-color="#22d3ee" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="cabFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4f7cff" stop-opacity=".22"/>
          <stop offset="100%" stop-color="#4f7cff" stop-opacity=".02"/>
        </linearGradient>
      </defs>

      <!-- 输电铁塔 -->
      <g stroke="#22d3ee" stroke-opacity=".30" stroke-width="2" fill="none" stroke-linejoin="round">
        <path d="M250 880 L330 300 L410 880"/>
        <path d="M298 880 L330 640 L362 880"/>
        <path d="M286 640 L374 640"/>
        <path d="M272 740 L388 740"/>
        <path d="M300 520 L360 520"/>
        <path d="M286 640 L374 740 M374 640 L286 740" stroke-opacity=".18"/>
        <path d="M300 520 L360 640 M360 520 L300 640" stroke-opacity=".18"/>
        <path d="M258 360 L402 360"/>
        <path d="M276 440 L384 440"/>
        <path d="M250 880 L410 880"/>
      </g>

      <!-- 风机（远景） -->
      <g transform="translate(880 250)" stroke="#22d3ee" stroke-opacity=".20" stroke-width="2.5" stroke-linecap="round" fill="none">
        <path d="M0 0 V360"/>
        <path d="M0 0 L0 -100"/>
        <path d="M0 0 L87 50"/>
        <path d="M0 0 L-87 50"/>
        <circle cx="0" cy="0" r="5" fill="#22d3ee" fill-opacity=".25" stroke="none"/>
      </g>

      <!-- 光伏阵列 -->
      <g transform="translate(560 690) skewX(-22)" fill="url(#panelFill)" stroke="#22d3ee" stroke-opacity=".26" stroke-width="1.6">
        <rect x="0" y="0" width="200" height="72" rx="4"/>
        <rect x="0" y="86" width="200" height="72" rx="4"/>
        <path d="M50 0 V72 M100 0 V72 M150 0 V72 M0 36 H200" stroke-opacity=".14"/>
        <path d="M50 86 V158 M100 86 V158 M150 86 V158 M0 122 H200" stroke-opacity=".14"/>
      </g>

      <!-- 储能柜阵列 -->
      <g transform="translate(1080 600)">
        <g fill="url(#cabFill)" stroke="#22d3ee" stroke-opacity=".28" stroke-width="1.6">
          <rect x="0" y="0" width="110" height="250" rx="8"/>
          <rect x="130" y="0" width="110" height="250" rx="8"/>
          <rect x="260" y="0" width="110" height="250" rx="8"/>
        </g>
        <g fill="#22d3ee" fill-opacity=".8">
          <circle cx="24" cy="28" r="4"/>
          <circle cx="154" cy="28" r="4"/>
          <circle cx="284" cy="28" r="4"/>
        </g>
        <g stroke="#22d3ee" stroke-opacity=".14" stroke-width="1">
          <path d="M0 70 H110 M0 150 H110 M0 200 H110"/>
          <path d="M130 70 H240 M130 150 H240 M130 200 H240"/>
          <path d="M260 70 H370 M260 150 H370 M260 200 H370"/>
        </g>
      </g>
    </svg>

    <div class="bg-grid"></div>
    <div class="bg-glow"></div>
    <div class="scanline"></div>
    <div class="bg-vignette"></div>
  </div>

  <!-- 页面 -->
  <div class="page">
    <header class="topbar">
      <div class="brand">
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <polygon points="32,6 58,20 32,34 6,20" fill="#22d3ee" fill-opacity=".9"/>
          <polygon points="6,20 32,34 32,58 6,44" fill="#22d3ee" fill-opacity=".45"/>
          <polygon points="58,20 32,34 32,58 58,44" fill="#4f7cff" fill-opacity=".62"/>
        </svg>
        <span>能源魔方</span>
      </div>
      <div class="status"><i class="dot"></i>设备信息平台</div>
    </header>

    <main class="hero">
      <div class="badge">扫码即见 · 设备全生命周期信息</div>
      <h1>能源魔方</h1>
      <p class="en">Energy Cube</p>
      <p class="desc">扫描设备二维码，即可查看出厂时间、设备型号、规格参数等完整信息。</p>

      <div class="actions">
        <a class="btn btn-primary" href="#">项目介绍</a>
        <a class="btn btn-ghost" href="#">加入我们</a>
      </div>
    </main>

    <footer class="foot">© 2026 能源魔方 · 设备信息一码直达</footer>
  </div>

  <script>
    // 暂时阻止 # 链接跳转，后续接入真实页面时删掉即可
    document.querySelectorAll('a[href="#"]').forEach(a => {
      a.addEventListener('click', e => e.preventDefault());
    });
  </script>

</body>
</html>
