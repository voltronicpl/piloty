/*!
 * Piloty – uniwersalny pilot TV + amplituner dla Home Assistant
 * https://github.com/voltronicpl/piloty
 * MIT License
 */
(() => {
const VERSION = '1.4.2';
const STRUCT = "\n\n\nbutton{font-family:inherit;color:inherit;border:none;cursor:pointer;transition:transform .08s,box-shadow .12s}\n.scr{width:390px;height:844px;box-sizing:border-box;padding:52px 16px 22px;display:flex;flex-direction:column;gap:12px;position:relative;overflow:hidden}\n.hd{display:flex;align-items:center;gap:8px}.ttl{font-size:24px;font-weight:800;flex:1}\n.hi{width:44px;height:44px;border-radius:14px;display:flex;align-items:center;justify-content:center}\n.card{display:flex;flex-direction:column;gap:8px;padding:10px;border-radius:20px}\n.devs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.dev{display:flex;align-items:center;gap:8px}\n.di{width:36px;height:36px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:rgba(128,128,128,.14)}\n.np{display:flex;align-items:center;gap:8px;padding-top:8px;border-top:1px solid rgba(128,128,128,.25)}\n.npt{display:flex;flex-direction:column;flex:1;gap:1px}.npk{font-size:10px;font-weight:800;opacity:.65;letter-spacing:.06em;text-transform:uppercase}\n.nb{width:32px;height:32px;border-radius:10px;font-size:12px}\n.thumb{width:64px;height:44px;border-radius:10px;background:linear-gradient(160deg,#3d6f9e,#a9c9e8 55%,#24405e);flex:none}\n.ci{display:flex;flex-direction:column;gap:3px;flex:1}.nm{font-size:15px;font-weight:800}.st{font-size:12px;display:flex;align-items:center;gap:6px}.dot{width:8px;height:8px;border-radius:4px}\n.ampi{font-size:12px;font-weight:800;padding:6px 10px;border-radius:12px}\n.tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:4px;border-radius:16px}\n.tab{height:40px;border-radius:12px;font-size:13px;font-weight:800;position:relative;overflow:hidden}\n.lbl{font-size:13px;font-weight:800;margin-bottom:-4px}\n.apps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px}\n.app{height:54px;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:0 2px;font-size:10px;white-space:nowrap;font-weight:800;position:relative;overflow:hidden}\n.badge{width:22px;height:22px;border-radius:7px;flex:none;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:800;color:#fff}\n.mid{display:flex;align-items:center;justify-content:space-between}\n.rock{width:62px;height:190px;border-radius:24px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:6px 0;box-sizing:border-box;position:relative;overflow:hidden}\n.rk{width:52px;height:56px;border-radius:18px;background:transparent;font-size:26px;font-weight:700}\n.vl{font-size:10px;font-weight:800;text-align:center;line-height:1.4}\n.dpad{width:196px;height:196px;border-radius:98px;position:relative;isolation:isolate}\n.dk{position:absolute;width:48px;height:48px;background:transparent;display:flex;align-items:center;justify-content:center;border-radius:24px;z-index:2}\n.u{left:74px;top:6px}.dn{left:74px;bottom:6px}.l{left:6px;top:74px}.r{right:6px;top:74px}\n.ok{position:absolute;left:56px;top:56px;width:84px;height:84px;border-radius:42px;font-size:20px;font-weight:800;z-index:2}\n.side{display:flex;flex-direction:column;gap:10px}\n.sk{width:58px;height:56px;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:9px;font-weight:800;position:relative;overflow:hidden}\n.media{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}\n.mk{height:48px;border-radius:16px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden}\n.big{height:60px;border-radius:22px;display:flex;align-items:center;justify-content:center;gap:12px;font-size:17px;font-weight:800;margin-top:auto;position:relative;overflow:hidden}\n\n.uni{display:flex;flex-direction:column;gap:12px;flex:1;min-height:0}\n.pan{display:flex;flex-direction:column;gap:10px;flex:1;min-height:0;overflow-y:auto;padding:4px 6px 10px;margin:0 -6px}\n.g3,.g4,.g5{display:grid;gap:8px}.g3{grid-template-columns:repeat(3,minmax(0,1fr))}.g4{grid-template-columns:repeat(4,minmax(0,1fr))}.g5{grid-template-columns:repeat(5,minmax(0,1fr))}\n.pan .mk{height:44px;font-size:11px;font-weight:800;gap:6px;flex:none}\n.pan .lbl{margin:4px 0 -2px}\n.pan .rock{height:176px;flex:none}\n.pan .mid{flex:none}\n.mk.on{outline:2px solid currentColor;outline-offset:1px}\n.mk.dg{font-size:17px;height:48px}\n.mk.big2{font-size:24px;height:50px}\n.mk.pwr{color:#e5484d}\n.mk.rec{color:#e5484d}\n.cdot{width:22px;height:14px;border-radius:5px;box-shadow:0 1px 3px rgba(0,0,0,.3)}\n.vread{display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:800}\n.pan .sk span{font-size:9px;line-height:1.1;text-align:center}\n";
const THEMES = {
 "cream": "\n.scr{background:linear-gradient(180deg,#f1ece5 0%,#e9e2d8 100%);color:#2b2420;font-family:Nunito,system-ui,sans-serif}\n.ttl{font-size:26px;color:#2b2420}\n.hi{background:transparent;box-shadow:none;color:#3a312b}\n.card,.app,.rock,.sk,.mk{background:linear-gradient(180deg,#fbf9f6 0%,#f3eee8 100%);border:1px solid rgba(255,255,255,.9);box-shadow:0 6px 14px rgba(120,95,70,.16),0 1px 2px rgba(120,95,70,.12),inset 0 -2px 3px rgba(150,125,100,.08)}\n.card{border-radius:24px}\n.app{border-radius:999px;justify-content:center;padding:0 8px}\n.rock{border-radius:999px}\n.sk{border-radius:16px}\n.mk{border-radius:999px}\n.tabs{background:#e6dfd5;box-shadow:inset 0 1px 3px rgba(120,95,70,.18)}\n.tab{border-radius:999px;background:linear-gradient(180deg,#fbf9f6,#f1ebe4);color:#3a312b;box-shadow:0 2px 5px rgba(120,95,70,.14)}\n.tab.on{background:linear-gradient(180deg,#8d6446,#6e4a30);color:#fff;box-shadow:0 4px 10px rgba(110,74,48,.35)}\n.ampi{background:#efe8df;color:#6e4a30;border-radius:999px}\n.di{background:#efe8df;color:#3a312b}\n.dot{box-shadow:0 0 0 2px rgba(47,184,106,.2)}\n.app.on{background:linear-gradient(180deg,#f3ece4,#ebe3d9);box-shadow:inset 0 2px 5px rgba(120,95,70,.22);outline:2px solid #8d6446;outline-offset:1px}\n.badge{border-radius:6px}\n.dpad{background:radial-gradient(circle at 50% 35%,#fdfcfa 0%,#f4efe9 60%,#ebe4db 100%);box-shadow:0 12px 26px rgba(120,95,70,.2),0 2px 4px rgba(120,95,70,.12),inset 0 -3px 6px rgba(150,125,100,.1)}\n.dk{color:#3a312b}\n.dk svg{stroke-width:2}\n.ok{left:62px;top:62px;width:72px;height:72px;background:linear-gradient(180deg,#fdfcfa,#f0eae2);border:1px solid rgba(255,255,255,.9);box-shadow:0 4px 10px rgba(120,95,70,.22),0 0 0 6px rgba(235,228,219,.6);color:#2b2420;font-size:19px}\n.rk{color:#3a312b;font-weight:600}\n.sk.on{color:#b3261e}\n.big{border-radius:999px;color:#fff;background:linear-gradient(180deg,#8d6446 0%,#6e4a30 100%);box-shadow:0 10px 22px rgba(110,74,48,.35),0 2px 0 #573a25;font-weight:700}\n.hi:active{transform:scale(.9)}\n.app:active,.sk:active,.mk:active,.tab:active,.card:active{transform:scale(.96);box-shadow:inset 0 3px 7px rgba(120,95,70,.26)}\n.rk:active,.dk:active{transform:scale(.88);background:rgba(120,95,70,.08)}\n.ok:active{transform:scale(.94);box-shadow:inset 0 3px 8px rgba(120,95,70,.3),0 0 0 6px rgba(235,228,219,.6)}\n.big:active{transform:translateY(2px);box-shadow:0 3px 8px rgba(110,74,48,.3),inset 0 3px 8px rgba(0,0,0,.25)}\n",
 "neon": "\n.scr{background:radial-gradient(90% 45% at 50% 48%,rgba(30,110,255,.22),rgba(30,110,255,0) 70%),repeating-linear-gradient(45deg,rgba(255,255,255,.012) 0 2px,rgba(0,0,0,.03) 2px 4px),linear-gradient(180deg,#0b0f18,#04060b);color:#d6e6ff;font-family:Nunito,system-ui,sans-serif}\n@keyframes glow{0%,100%{box-shadow:0 0 0 1px rgba(60,150,255,.35),0 0 8px rgba(40,130,255,.35),inset 0 0 6px rgba(40,130,255,.12),inset 0 1px 0 rgba(255,255,255,.08)}50%{box-shadow:0 0 0 1px rgba(90,170,255,.9),0 0 20px rgba(40,130,255,.85),inset 0 0 14px rgba(40,130,255,.35),inset 0 1px 0 rgba(255,255,255,.12)}}\n@keyframes ring{0%,100%{box-shadow:0 0 18px rgba(40,130,255,.45),inset 0 0 22px rgba(40,130,255,.2)}50%{box-shadow:0 0 42px rgba(40,140,255,.95),inset 0 0 34px rgba(40,140,255,.45)}}\n@keyframes okp{0%,100%{transform:scale(1);text-shadow:0 0 6px #3a9bff}50%{transform:scale(1.05);text-shadow:0 0 18px #7cc0ff}}\n@keyframes nu{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}\n@keyframes nd{0%,100%{transform:translateY(0)}50%{transform:translateY(4px)}}\n@keyframes nl{0%,100%{transform:translateX(0)}50%{transform:translateX(-4px)}}\n@keyframes nr{0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}}\n@keyframes flow{0%{background-position:0% 50%}100%{background-position:200% 50%}}\n.hi,.card,.app,.rock,.sk,.mk,.tabs{background:linear-gradient(180deg,#141c2c 0%,#0b111d 60%,#070b14 100%);border:1px solid rgba(70,150,255,.4);animation:glow 11.2s ease-in-out infinite}\n.sk:nth-child(2){animation-delay:1.6s}.sk:nth-child(3){animation-delay:3.2s}.mk:nth-child(2){animation-delay:2s}.mk:nth-child(3){animation-delay:4s}\n.tabs{animation:none;box-shadow:inset 0 2px 8px rgba(0,0,0,.6)}\n.tab{background:transparent;color:#7f97bb}\n.tab.on{color:#fff;background:linear-gradient(180deg,#123a7a,#0a2350);border:1px solid #3a9bff;box-shadow:0 0 14px rgba(58,155,255,.7),inset 0 0 10px rgba(58,155,255,.4);text-shadow:0 0 8px #7cc0ff}\n.ampi{background:rgba(58,155,255,.12);color:#8ec8ff;border:1px solid rgba(58,155,255,.45)}\n.app.on{border-color:#7cc0ff;background:linear-gradient(180deg,#123060,#0a1a36)}\n.dpad{background:radial-gradient(circle at 50% 40%,#16203a,#080c16 70%);border:2px solid #2f8cff;animation:ring 12s ease-in-out infinite}\n.dpad::before{content:'';position:absolute;inset:44px;border-radius:50%;border:1px solid rgba(58,155,255,.5);background:#060911;z-index:1}\n.dk{color:#4aa3ff;filter:drop-shadow(0 0 6px #2f8cff)}\n.u svg{animation:nu 6.4s ease-in-out infinite}.dn svg{animation:nd 6.4s ease-in-out infinite}.l svg{animation:nl 6.4s ease-in-out infinite 1.6s}.r svg{animation:nr 6.4s ease-in-out infinite 1.6s}\n.ok{background:radial-gradient(circle at 50% 35%,#1b3b78,#08142c);border:2px solid #3a9bff;color:#d8ecff;box-shadow:0 0 22px rgba(58,155,255,.7),inset 0 0 16px rgba(58,155,255,.45);animation:okp 8.8s ease-in-out infinite}\n.rk{color:#8ec8ff}\n.sk.on{color:#ff6b8a;border-color:#ff6b8a}\n.big{color:#cfe6ff;border:2px solid #3a9bff;background:linear-gradient(90deg,#071430,#0f3a85,#071430,#0f3a85,#071430);background-size:200% 100%;animation:flow 16s linear infinite;box-shadow:0 0 26px rgba(58,155,255,.65),inset 0 0 18px rgba(58,155,255,.35);text-shadow:0 0 10px #5aaeff}\n.hi:active,.app:active,.sk:active,.mk:active,.tab:active{transform:scale(.94);animation:none;box-shadow:0 0 30px #3a9bff,inset 0 0 22px rgba(58,155,255,.7)}\n.rk:active,.dk:active{transform:scale(.85);filter:drop-shadow(0 0 14px #7cc0ff)}\n.ok:active{transform:scale(.92);animation:none;box-shadow:0 0 44px #5aaeff,inset 0 0 30px rgba(90,174,255,.9)}\n.big:active{transform:scale(.97);box-shadow:0 0 44px #5aaeff,inset 0 0 30px rgba(90,174,255,.7)}\n\n.app,.mk,.rock,.tab,.big{border-radius:999px}\n.app{border-radius:16px}\n.sk{border-radius:16px}\n.card{border-radius:22px;background:linear-gradient(180deg,#121a2b,#070b14);border:1px solid rgba(90,170,255,.55)}\n.scr::after{content:'';position:absolute;left:187px;bottom:8px;width:16px;height:6px;border-radius:3px;background:#3a9bff;box-shadow:0 0 12px #3a9bff,0 0 26px #3a9bff;animation:okp 8s ease-in-out infinite}\n.tab{border:1px solid rgba(70,150,255,.25)}\n.hi{border-radius:12px}\n\n@keyframes a_wob{0%,100%{transform:rotate(0)}25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}\n@keyframes a_pul{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}\n@keyframes a_bnc{0%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}50%{transform:translateY(0)}65%{transform:translateY(-2px)}}\n@keyframes a_spin{to{transform:rotate(360deg)}}\n@keyframes a_flip{0%,100%{transform:rotateY(0)}50%{transform:rotateY(180deg)}}\n@keyframes a_shk{0%,100%{transform:translateX(0)}20%{transform:translateX(-2px)}40%{transform:translateX(2px)}60%{transform:translateX(-2px)}80%{transform:translateX(2px)}}\n@keyframes a_hb{0%,100%{transform:scale(1)}14%{transform:scale(1.2)}28%{transform:scale(1)}42%{transform:scale(1.2)}70%{transform:scale(1)}}\n@keyframes a_flt{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(4deg)}}\n@keyframes a_zoom{0%,80%,100%{transform:scale(1)}90%{transform:scale(1.3) rotate(-8deg)}}\n@keyframes a_eq{0%,100%{transform:scaleY(1)}25%{transform:scaleY(.6)}50%{transform:scaleY(1.25)}75%{transform:scaleY(.8)}}\n@keyframes a_l{0%,100%{transform:translateX(0)}50%{transform:translateX(-5px)}}\n@keyframes a_r{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}\n@keyframes a_up{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}\n@keyframes a_dn{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}\n@keyframes a_back{0%,60%,100%{transform:rotate(0)}75%{transform:rotate(-35deg)}}\n@keyframes a_wave{0%,100%{opacity:1}50%{opacity:.35}}\n@keyframes a_blink{0%,90%,100%{opacity:1}95%{opacity:.2}}\n@keyframes a_pw{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.15);opacity:.75}}\n@keyframes a_tilt{0%,100%{transform:perspective(200px) rotateX(0)}50%{transform:perspective(200px) rotateX(18deg)}}\n.badge,.sk svg,.mk svg,.hi svg,.big svg,.di svg{display:inline-flex}\n.app:nth-child(1) .badge{animation:a_wob 9.6s ease-in-out infinite}\n.app:nth-child(2) .badge{animation:a_hb 8.8s ease-in-out infinite}\n.app:nth-child(3) .badge{animation:a_pul 7.2s ease-in-out infinite}\n.app:nth-child(4) .badge{animation:a_flip 13.6s ease-in-out infinite}\n.app:nth-child(5) .badge{animation:a_bnc 6.4s ease-in-out infinite}\n.app:nth-child(6) .badge{animation:a_spin 16s linear infinite}\n.app:nth-child(7) .badge{animation:a_shk 10.4s ease-in-out infinite}\n.app:nth-child(8) .badge{animation:a_zoom 12s ease-in-out infinite}\n.app:nth-child(9) .badge{animation:a_eq 3.6s ease-in-out infinite;transform-origin:bottom}\n.app:nth-child(10) .badge{animation:a_flt 11.2s ease-in-out infinite}\n.hi:nth-child(2) svg{animation:a_wave 6.4s ease-in-out infinite}\n.hi:nth-child(3) svg{animation:a_spin 24s linear infinite}\n.devs .dev:nth-child(1) .di svg{animation:a_blink 16s linear infinite}\n.devs .dev:nth-child(2) .di svg{animation:a_eq 4.8s ease-in-out infinite}\n.rock .rk:first-child{animation:a_up 7.2s ease-in-out infinite}\n.rock .rk:last-child{animation:a_dn 7.2s ease-in-out infinite 3.6s}\n.side .sk:nth-child(1) svg{animation:a_back 10.4s ease-in-out infinite}\n.side .sk:nth-child(2) svg{animation:a_bnc 8.8s ease-in-out infinite 1.6s}\n.side .sk:nth-child(3) svg{animation:a_shk 11.2s ease-in-out infinite 4s}\n.media .mk:nth-child(1) svg{animation:a_l 5.6s ease-in-out infinite}\n.media .mk:nth-child(2) svg{animation:a_hb 8s ease-in-out infinite}\n.media .mk:nth-child(3) svg{animation:a_r 5.6s ease-in-out infinite}\n.big svg{animation:a_pw 8s ease-in-out infinite}\n.tab.on{animation:a_tilt 12s ease-in-out infinite}\n.app:active .badge,.sk:active svg,.mk:active svg,.rk:active{animation-play-state:paused}\n.dk.u svg{animation:a_up 6.4s ease-in-out infinite}.dk.dn svg{animation:a_dn 6.4s ease-in-out infinite}.dk.l svg{animation:a_l 6.4s ease-in-out infinite 1.6s}.dk.r svg{animation:a_r 6.4s ease-in-out infinite 1.6s}\n@keyframes a_grow{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}\n@keyframes a_shrink{0%,100%{transform:scale(1)}50%{transform:scale(.65)}}\n.rock .rk:first-child{animation:a_grow 6.4s ease-in-out infinite}\n.rock .rk:last-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}\n.g3 .mk.big2:last-child{animation:a_grow 6.4s ease-in-out infinite}\n.g3 .mk.big2:first-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}\n",
 "arctic": "\n.scr{background:radial-gradient(100% 50% at 50% 0%,#ffffff,rgba(255,255,255,0) 70%),radial-gradient(80% 40% at 50% 100%,#c9d6df,rgba(201,214,223,0) 70%),linear-gradient(180deg,#eef2f5,#dbe3e9);color:#26323b;font-family:Nunito,system-ui,sans-serif}\n@keyframes spin{to{transform:rotate(360deg)}}\n@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}\n@keyframes halo{0%,100%{box-shadow:0 0 0 3px rgba(17,197,217,.35),0 0 18px rgba(17,197,217,.45),inset 0 -4px 8px rgba(0,40,60,.35)}50%{box-shadow:0 0 0 6px rgba(17,197,217,.15),0 0 34px rgba(17,197,217,.8),inset 0 -4px 8px rgba(0,40,60,.35)}}\n@keyframes scan{0%{left:-40%}100%{left:120%}}\n.hi,.card,.app,.rock,.sk,.mk{background:linear-gradient(180deg,#ffffff 0%,#f1f5f8 55%,#e1e8ee 100%);border:1px solid #ffffff;box-shadow:0 8px 18px rgba(60,90,110,.22),0 2px 0 #c6d2db,inset 0 1px 0 #ffffff,inset 0 -2px 4px rgba(90,120,140,.12)}\n.app{animation:bob 12s ease-in-out infinite}\n.sk:nth-child(1){animation:bob 12s ease-in-out infinite}.sk:nth-child(2){animation:bob 12s ease-in-out infinite 2s}.sk:nth-child(3){animation:bob 12s ease-in-out infinite 4s}\n.tabs{background:linear-gradient(180deg,#dde5eb,#eef2f5);box-shadow:inset 0 2px 6px rgba(60,90,110,.25)}\n.tab{background:transparent;color:#5d6d79}\n.tab.on{color:#fff;background:linear-gradient(180deg,#3fe0ef,#0fa9c2);box-shadow:0 0 16px rgba(17,197,217,.6),inset 0 1px 0 rgba(255,255,255,.6);text-shadow:0 1px 2px rgba(0,60,80,.4)}\n.ampi{background:#e3f8fb;color:#0a8aa0;border:1px solid #9ee6ef}\n.di{background:linear-gradient(180deg,#e6fbfd,#c8eef4);color:#0a8aa0}\n.app.on{border-color:#11c5d9;box-shadow:0 0 0 2px #11c5d9,0 0 18px rgba(17,197,217,.55),inset 0 1px 0 #fff}\n.dpad{background:radial-gradient(circle at 50% 30%,#ffffff,#e8eef2 60%,#d3dde4);box-shadow:0 14px 30px rgba(60,90,110,.3),inset 0 2px 0 #fff}\n.dpad::before{content:'';position:absolute;inset:-6px;border-radius:50%;background:conic-gradient(from 0deg,rgba(17,197,217,0) 0deg,rgba(17,197,217,0) 200deg,#11c5d9 300deg,#a8f6ff 340deg,rgba(17,197,217,0) 360deg);z-index:-1;animation:spin 10.4s linear infinite;filter:blur(1.5px)}\n.dpad::after{content:'';position:absolute;inset:46px;border-radius:50%;box-shadow:0 0 0 3px rgba(17,197,217,.5),0 0 18px rgba(17,197,217,.5);z-index:1}\n.dk{color:#3f5361}\n.ok{background:radial-gradient(circle at 50% 30%,#3a4a56,#16212a);border:none;color:#bff6ff;animation:halo 9.6s ease-in-out infinite}\n.rk{color:#26323b}\n.sk.on{color:#e0445a}\n.big{color:#e9fdff;border:none;background:linear-gradient(180deg,#2c3b47,#121b22);box-shadow:0 0 0 2px #11c5d9,0 0 22px rgba(17,197,217,.6),0 10px 20px rgba(0,0,0,.3);}\n.big::after{content:'';position:absolute;top:0;width:35%;height:100%;background:linear-gradient(100deg,rgba(17,197,217,0),rgba(17,197,217,.45),rgba(17,197,217,0));animation:scan 11.2s ease-in-out infinite}\n.hi:active,.app:active,.sk:active,.mk:active,.tab:active{transform:translateY(2px) scale(.96);animation:none;box-shadow:inset 0 3px 8px rgba(60,90,110,.3),0 0 0 2px #11c5d9}\n.rk:active,.dk:active{transform:scale(.86);color:#11c5d9}\n.ok:active{transform:scale(.92);animation:none;box-shadow:0 0 0 8px rgba(17,197,217,.4),0 0 40px #11c5d9,inset 0 4px 10px rgba(0,0,0,.5)}\n.big:active{transform:translateY(2px);box-shadow:0 0 0 3px #11c5d9,0 0 34px #11c5d9,inset 0 4px 12px rgba(0,0,0,.5)}\n\n.app,.mk,.rock,.tab,.big{border-radius:999px}\n.app{border-radius:18px}\n.sk{border-radius:16px}\n.card{border-radius:22px}\n.tab{background:linear-gradient(180deg,#ffffff,#eef2f5);box-shadow:0 2px 5px rgba(60,90,110,.18)}\n.tab.on{background:linear-gradient(180deg,#3fe0ef,#0fa9c2)}\n.big{background:linear-gradient(180deg,#1f4f5a,#0d2a31);color:#c9fbff}\n.dpad{border:5px solid #e9f7fa;box-shadow:0 0 0 3px rgba(17,197,217,.75),0 0 26px rgba(17,197,217,.65),0 14px 30px rgba(60,90,110,.3)}\n.ok{border:3px solid #11c5d9}\n\n@keyframes a_wob{0%,100%{transform:rotate(0)}25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}\n@keyframes a_pul{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}\n@keyframes a_bnc{0%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}50%{transform:translateY(0)}65%{transform:translateY(-2px)}}\n@keyframes a_spin{to{transform:rotate(360deg)}}\n@keyframes a_flip{0%,100%{transform:rotateY(0)}50%{transform:rotateY(180deg)}}\n@keyframes a_shk{0%,100%{transform:translateX(0)}20%{transform:translateX(-2px)}40%{transform:translateX(2px)}60%{transform:translateX(-2px)}80%{transform:translateX(2px)}}\n@keyframes a_hb{0%,100%{transform:scale(1)}14%{transform:scale(1.2)}28%{transform:scale(1)}42%{transform:scale(1.2)}70%{transform:scale(1)}}\n@keyframes a_flt{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(4deg)}}\n@keyframes a_zoom{0%,80%,100%{transform:scale(1)}90%{transform:scale(1.3) rotate(-8deg)}}\n@keyframes a_eq{0%,100%{transform:scaleY(1)}25%{transform:scaleY(.6)}50%{transform:scaleY(1.25)}75%{transform:scaleY(.8)}}\n@keyframes a_l{0%,100%{transform:translateX(0)}50%{transform:translateX(-5px)}}\n@keyframes a_r{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}\n@keyframes a_up{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}\n@keyframes a_dn{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}\n@keyframes a_back{0%,60%,100%{transform:rotate(0)}75%{transform:rotate(-35deg)}}\n@keyframes a_wave{0%,100%{opacity:1}50%{opacity:.35}}\n@keyframes a_blink{0%,90%,100%{opacity:1}95%{opacity:.2}}\n@keyframes a_pw{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.15);opacity:.75}}\n@keyframes a_tilt{0%,100%{transform:perspective(200px) rotateX(0)}50%{transform:perspective(200px) rotateX(18deg)}}\n.badge,.sk svg,.mk svg,.hi svg,.big svg,.di svg{display:inline-flex}\n.app:nth-child(1) .badge{animation:a_wob 9.6s ease-in-out infinite}\n.app:nth-child(2) .badge{animation:a_hb 8.8s ease-in-out infinite}\n.app:nth-child(3) .badge{animation:a_pul 7.2s ease-in-out infinite}\n.app:nth-child(4) .badge{animation:a_flip 13.6s ease-in-out infinite}\n.app:nth-child(5) .badge{animation:a_bnc 6.4s ease-in-out infinite}\n.app:nth-child(6) .badge{animation:a_spin 16s linear infinite}\n.app:nth-child(7) .badge{animation:a_shk 10.4s ease-in-out infinite}\n.app:nth-child(8) .badge{animation:a_zoom 12s ease-in-out infinite}\n.app:nth-child(9) .badge{animation:a_eq 3.6s ease-in-out infinite;transform-origin:bottom}\n.app:nth-child(10) .badge{animation:a_flt 11.2s ease-in-out infinite}\n.hi:nth-child(2) svg{animation:a_wave 6.4s ease-in-out infinite}\n.hi:nth-child(3) svg{animation:a_spin 24s linear infinite}\n.devs .dev:nth-child(1) .di svg{animation:a_blink 16s linear infinite}\n.devs .dev:nth-child(2) .di svg{animation:a_eq 4.8s ease-in-out infinite}\n.rock .rk:first-child{animation:a_up 7.2s ease-in-out infinite}\n.rock .rk:last-child{animation:a_dn 7.2s ease-in-out infinite 3.6s}\n.side .sk:nth-child(1) svg{animation:a_back 10.4s ease-in-out infinite}\n.side .sk:nth-child(2) svg{animation:a_bnc 8.8s ease-in-out infinite 1.6s}\n.side .sk:nth-child(3) svg{animation:a_shk 11.2s ease-in-out infinite 4s}\n.media .mk:nth-child(1) svg{animation:a_l 5.6s ease-in-out infinite}\n.media .mk:nth-child(2) svg{animation:a_hb 8s ease-in-out infinite}\n.media .mk:nth-child(3) svg{animation:a_r 5.6s ease-in-out infinite}\n.big svg{animation:a_pw 8s ease-in-out infinite}\n.tab.on{animation:a_tilt 12s ease-in-out infinite}\n.app:active .badge,.sk:active svg,.mk:active svg,.rk:active{animation-play-state:paused}\n.dk.u svg{animation:a_up 6.4s ease-in-out infinite}.dk.dn svg{animation:a_dn 6.4s ease-in-out infinite}.dk.l svg{animation:a_l 6.4s ease-in-out infinite 1.6s}.dk.r svg{animation:a_r 6.4s ease-in-out infinite 1.6s}\n@keyframes a_grow{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}\n@keyframes a_shrink{0%,100%{transform:scale(1)}50%{transform:scale(.65)}}\n.rock .rk:first-child{animation:a_grow 6.4s ease-in-out infinite}\n.rock .rk:last-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}\n.g3 .mk.big2:last-child{animation:a_grow 6.4s ease-in-out infinite}\n.g3 .mk.big2:first-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}\n",
 "chrome": "\n.scr{background:linear-gradient(115deg,rgba(255,255,255,0) 35%,rgba(255,255,255,.08) 45%,rgba(255,255,255,0) 55%),radial-gradient(80% 40% at 50% 110%,rgba(255,255,255,.12),rgba(255,255,255,0) 70%),linear-gradient(180deg,#141416,#000000);color:#e7e7ea;font-family:Nunito,system-ui,sans-serif}\n@keyframes sheen{0%{left:-70%}55%,100%{left:130%}}\n@keyframes rot{to{transform:rotate(360deg)}}\n@keyframes gl{0%,100%{box-shadow:0 0 0 2px #9a9aa0,0 8px 18px rgba(0,0,0,.8),inset 0 2px 3px rgba(255,255,255,.35)}50%{box-shadow:0 0 0 2px #e8e8ee,0 0 22px rgba(255,255,255,.35),inset 0 2px 3px rgba(255,255,255,.5)}}\n.hi,.card,.app,.rock,.sk,.mk{background:linear-gradient(180deg,#3a3a40 0%,#1a1a1d 48%,#0c0c0e 52%,#1d1d21 100%);border:1px solid #5e5e66;box-shadow:0 8px 18px rgba(0,0,0,.75),inset 0 1px 0 rgba(255,255,255,.28),inset 0 -1px 0 rgba(255,255,255,.06)}\n.app::after,.sk::after,.mk::after,.big::after,.tab.on::after,.rock::after,.hi::after{content:'';position:absolute;top:-10%;left:-70%;width:45%;height:120%;background:linear-gradient(100deg,rgba(255,255,255,0),rgba(255,255,255,.38),rgba(255,255,255,0));animation:sheen 16s ease-in-out infinite;pointer-events:none}\n.hi{position:relative;overflow:hidden}\n.app:nth-child(2)::after{animation-delay:1s}.app:nth-child(3)::after{animation-delay:2s}.app:nth-child(4)::after{animation-delay:3s}.app:nth-child(5)::after{animation-delay:4s}.app:nth-child(6)::after{animation-delay:5s}.app:nth-child(7)::after{animation-delay:6s}.app:nth-child(8)::after{animation-delay:7s}\n.sk:nth-child(2)::after{animation-delay:2.4s}.sk:nth-child(3)::after{animation-delay:4.8s}.mk:nth-child(2)::after{animation-delay:2s}.mk:nth-child(3)::after{animation-delay:4s}.big::after{animation-delay:8s}\n.tabs{background:#08080a;border:1px solid #333;box-shadow:inset 0 2px 6px rgba(0,0,0,.9)}\n.tab{background:transparent;color:#8d8d94}\n.tab.on{color:#111;background:linear-gradient(180deg,#f5f5f7 0%,#b9b9c0 48%,#8f8f97 52%,#d8d8de 100%);box-shadow:0 4px 12px rgba(0,0,0,.6),inset 0 1px 0 #fff}\n.ampi{background:linear-gradient(180deg,#26262b,#111113);color:#d8d8de;border:1px solid #55555c}\n.di{background:linear-gradient(180deg,#e0e0e6,#8a8a92);color:#111}\n.app.on{border-color:#e8e8ee;animation:gl 9.6s ease-in-out infinite}\n.dpad{background:radial-gradient(circle at 50% 30%,#2b2b30,#09090b 70%);border:none}\n.dpad::before{content:'';position:absolute;inset:-5px;border-radius:50%;background:conic-gradient(#f2f2f5,#5c5c63,#e0e0e6,#3d3d43,#f7f7fa,#6a6a72,#f2f2f5);z-index:-1;animation:rot 36s linear infinite}\n.dpad::after{content:'';position:absolute;inset:44px;border-radius:50%;background:conic-gradient(#cfcfd6,#55555c,#e6e6ec,#45454b,#cfcfd6);z-index:1;animation:rot 24s linear infinite reverse}\n.dk{color:#d8d8de}\n.ok{background:radial-gradient(circle at 40% 30%,#4a4a52,#0b0b0d 70%);border:none;color:#f2f2f5;box-shadow:inset 0 2px 3px rgba(255,255,255,.3),inset 0 -6px 10px rgba(0,0,0,.8);z-index:3}\n.ok{left:62px;top:62px;width:72px;height:72px}\n.rk{color:#ececf0}\n.sk.on{color:#ff5f6d}\n.big{color:#f2f2f5;background:linear-gradient(180deg,#3a3a40 0%,#18181b 48%,#09090b 52%,#1f1f23 100%);border:1px solid #8a8a92;box-shadow:0 0 0 2px #2a2a2f,0 12px 26px rgba(0,0,0,.8),inset 0 1px 0 rgba(255,255,255,.35)}\n.hi:active,.app:active,.sk:active,.mk:active,.tab:active{transform:scale(.95);box-shadow:inset 0 4px 10px rgba(0,0,0,.9),0 0 0 1px #e8e8ee,0 0 16px rgba(255,255,255,.3)}\n.rk:active,.dk:active{transform:scale(.86);color:#fff;filter:drop-shadow(0 0 8px #fff)}\n.ok:active{transform:scale(.92);box-shadow:inset 0 6px 14px rgba(0,0,0,.95),0 0 22px rgba(255,255,255,.4)}\n.big:active{transform:translateY(2px);box-shadow:inset 0 5px 14px rgba(0,0,0,.95),0 0 20px rgba(255,255,255,.3)}\n\n.apps{gap:8px}\n.app{height:58px;border-radius:16px}\n.app .badge{width:26px;height:26px;border-radius:8px;font-size:11px}\n.app.on{transform:scale(1.04);box-shadow:0 0 0 2px #f0f0f4,0 0 26px rgba(255,255,255,.45),inset 0 1px 0 rgba(255,255,255,.4)}\n.mk,.rock,.big{border-radius:999px}\n.tab{border-radius:12px}\n.card{border-radius:20px}\n\n@keyframes a_wob{0%,100%{transform:rotate(0)}25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}\n@keyframes a_pul{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}\n@keyframes a_bnc{0%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}50%{transform:translateY(0)}65%{transform:translateY(-2px)}}\n@keyframes a_spin{to{transform:rotate(360deg)}}\n@keyframes a_flip{0%,100%{transform:rotateY(0)}50%{transform:rotateY(180deg)}}\n@keyframes a_shk{0%,100%{transform:translateX(0)}20%{transform:translateX(-2px)}40%{transform:translateX(2px)}60%{transform:translateX(-2px)}80%{transform:translateX(2px)}}\n@keyframes a_hb{0%,100%{transform:scale(1)}14%{transform:scale(1.2)}28%{transform:scale(1)}42%{transform:scale(1.2)}70%{transform:scale(1)}}\n@keyframes a_flt{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(4deg)}}\n@keyframes a_zoom{0%,80%,100%{transform:scale(1)}90%{transform:scale(1.3) rotate(-8deg)}}\n@keyframes a_eq{0%,100%{transform:scaleY(1)}25%{transform:scaleY(.6)}50%{transform:scaleY(1.25)}75%{transform:scaleY(.8)}}\n@keyframes a_l{0%,100%{transform:translateX(0)}50%{transform:translateX(-5px)}}\n@keyframes a_r{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}\n@keyframes a_up{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}\n@keyframes a_dn{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}\n@keyframes a_back{0%,60%,100%{transform:rotate(0)}75%{transform:rotate(-35deg)}}\n@keyframes a_wave{0%,100%{opacity:1}50%{opacity:.35}}\n@keyframes a_blink{0%,90%,100%{opacity:1}95%{opacity:.2}}\n@keyframes a_pw{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.15);opacity:.75}}\n@keyframes a_tilt{0%,100%{transform:perspective(200px) rotateX(0)}50%{transform:perspective(200px) rotateX(18deg)}}\n.badge,.sk svg,.mk svg,.hi svg,.big svg,.di svg{display:inline-flex}\n.app:nth-child(1) .badge{animation:a_wob 9.6s ease-in-out infinite}\n.app:nth-child(2) .badge{animation:a_hb 8.8s ease-in-out infinite}\n.app:nth-child(3) .badge{animation:a_pul 7.2s ease-in-out infinite}\n.app:nth-child(4) .badge{animation:a_flip 13.6s ease-in-out infinite}\n.app:nth-child(5) .badge{animation:a_bnc 6.4s ease-in-out infinite}\n.app:nth-child(6) .badge{animation:a_spin 16s linear infinite}\n.app:nth-child(7) .badge{animation:a_shk 10.4s ease-in-out infinite}\n.app:nth-child(8) .badge{animation:a_zoom 12s ease-in-out infinite}\n.app:nth-child(9) .badge{animation:a_eq 3.6s ease-in-out infinite;transform-origin:bottom}\n.app:nth-child(10) .badge{animation:a_flt 11.2s ease-in-out infinite}\n.hi:nth-child(2) svg{animation:a_wave 6.4s ease-in-out infinite}\n.hi:nth-child(3) svg{animation:a_spin 24s linear infinite}\n.devs .dev:nth-child(1) .di svg{animation:a_blink 16s linear infinite}\n.devs .dev:nth-child(2) .di svg{animation:a_eq 4.8s ease-in-out infinite}\n.rock .rk:first-child{animation:a_up 7.2s ease-in-out infinite}\n.rock .rk:last-child{animation:a_dn 7.2s ease-in-out infinite 3.6s}\n.side .sk:nth-child(1) svg{animation:a_back 10.4s ease-in-out infinite}\n.side .sk:nth-child(2) svg{animation:a_bnc 8.8s ease-in-out infinite 1.6s}\n.side .sk:nth-child(3) svg{animation:a_shk 11.2s ease-in-out infinite 4s}\n.media .mk:nth-child(1) svg{animation:a_l 5.6s ease-in-out infinite}\n.media .mk:nth-child(2) svg{animation:a_hb 8s ease-in-out infinite}\n.media .mk:nth-child(3) svg{animation:a_r 5.6s ease-in-out infinite}\n.big svg{animation:a_pw 8s ease-in-out infinite}\n.tab.on{animation:a_tilt 12s ease-in-out infinite}\n.app:active .badge,.sk:active svg,.mk:active svg,.rk:active{animation-play-state:paused}\n.dk.u svg{animation:a_up 6.4s ease-in-out infinite}.dk.dn svg{animation:a_dn 6.4s ease-in-out infinite}.dk.l svg{animation:a_l 6.4s ease-in-out infinite 1.6s}.dk.r svg{animation:a_r 6.4s ease-in-out infinite 1.6s}\n@keyframes a_grow{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}\n@keyframes a_shrink{0%,100%{transform:scale(1)}50%{transform:scale(.65)}}\n.rock .rk:first-child{animation:a_grow 6.4s ease-in-out infinite}\n.rock .rk:last-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}\n.g3 .mk.big2:last-child{animation:a_grow 6.4s ease-in-out infinite}\n.g3 .mk.big2:first-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}\n",
 "steam": "\n.scr{background:linear-gradient(90deg,rgba(0,0,0,.45) 0 1px,transparent 1px) 0 0/97px 100%,linear-gradient(0deg,rgba(0,0,0,.45) 0 1px,transparent 1px) 0 0/100% 120px,linear-gradient(90deg,rgba(255,255,255,.05) 0 1px,transparent 1px) 1px 0/97px 100%,radial-gradient(60% 30% at 50% 52%,rgba(255,170,60,.10),rgba(255,170,60,0) 70%),linear-gradient(160deg,#3a3d42 0%,#23262a 40%,#16181b 100%);color:#e9e4da;font-family:Nunito,system-ui,sans-serif}\n.scr::before{content:'';position:absolute;inset:6px;border-radius:38px;border:2px solid #4a4d53;box-shadow:inset 0 0 0 1px #0d0e10,inset 0 0 40px rgba(0,0,0,.6);pointer-events:none}\n@keyframes rot{to{transform:rotate(360deg)}}\n@keyframes rotr{to{transform:rotate(-360deg)}}\n@keyframes core{0%,100%{box-shadow:0 0 0 3px #f2a33a,0 0 14px rgba(242,163,58,.55),inset 0 0 10px rgba(242,163,58,.25)}50%{box-shadow:0 0 0 3px #ffc46b,0 0 28px rgba(255,180,80,.95),inset 0 0 16px rgba(255,180,80,.45)}}\n@keyframes edge{0%,100%{box-shadow:0 0 0 1px #000,0 6px 14px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.14),inset 0 -2px 0 rgba(242,163,58,.25)}50%{box-shadow:0 0 0 1px #000,0 6px 14px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.2),inset 0 -2px 0 rgba(255,190,90,.8)}}\n@keyframes glow{0%,100%{box-shadow:0 0 0 2px #e39a32,0 0 14px rgba(242,163,58,.45),inset 0 1px 0 rgba(255,255,255,.12)}50%{box-shadow:0 0 0 2px #ffc46b,0 0 30px rgba(255,180,80,.85),inset 0 1px 0 rgba(255,255,255,.2)}}\n.hi,.card,.app,.rock,.sk,.mk{background:linear-gradient(180deg,#45484e 0%,#2c2f34 45%,#1d1f23 100%);border:1px solid #5a5d63;animation:edge 12.8s ease-in-out infinite}\n.app:nth-child(2n){animation-delay:2.4s}.app:nth-child(3n){animation-delay:4.8s}.sk:nth-child(2){animation-delay:3.2s}.sk:nth-child(3){animation-delay:6.4s}.mk:nth-child(2){animation-delay:2.8s}.mk:nth-child(3){animation-delay:5.6s}\n.hi{border-radius:12px}\n.card{border-radius:18px;animation:none;box-shadow:0 0 0 1px #000,0 8px 18px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.12)}\n.app,.mk{border-radius:12px}\n.rock{border-radius:20px}\n.sk{border-radius:14px}\n.tabs{background:#141518;border:1px solid #3c3f44;box-shadow:inset 0 2px 6px rgba(0,0,0,.8);border-radius:14px}\n.tab{border-radius:10px;background:linear-gradient(180deg,#3a3d42,#24262a);color:#c9c4ba;box-shadow:inset 0 1px 0 rgba(255,255,255,.1)}\n.tab.on{color:#1c1206;background:linear-gradient(180deg,#ffd27a 0%,#f2a33a 50%,#b8701b 100%);box-shadow:0 0 14px rgba(242,163,58,.55),inset 0 1px 0 #fff0c8}\n.ampi{background:#16171a;color:#f2b456;border:1px solid #5a4a2e;border-radius:8px}\n.di{background:linear-gradient(180deg,#4a4d53,#2a2c30);color:#f2b456;border:1px solid #5a5d63}\n.app.on{border-color:#f2a33a;animation:none;box-shadow:0 0 0 1px #f2a33a,0 0 16px rgba(242,163,58,.6),inset 0 1px 0 rgba(255,255,255,.15)}\n.dpad{background:radial-gradient(circle at 50% 40%,#2f3237,#121315 72%);border:none;box-shadow:0 0 0 4px #1a1b1e,0 10px 26px rgba(0,0,0,.7)}\n.dpad::before{content:'';position:absolute;inset:-12px;border-radius:50%;background:repeating-conic-gradient(#7d8188 0deg 5deg,#3a3d42 5deg 10deg,#5b5f66 10deg 15deg,#26282c 15deg 30deg);-webkit-mask:radial-gradient(circle,transparent 103px,#000 104px);mask:radial-gradient(circle,transparent 103px,#000 104px);z-index:-1;animation:rot 80s linear infinite;box-shadow:0 0 0 2px #0c0d0f}\n.dpad::after{content:'';position:absolute;inset:40px;border-radius:50%;border:2px solid #2a1a08;background:radial-gradient(circle,#16171a 60%,#0d0e10);z-index:1;animation:core 10.4s ease-in-out infinite}\n.dk{color:#f2b456;filter:drop-shadow(0 0 4px rgba(242,163,58,.6))}\n.ok{left:58px;top:58px;width:80px;height:80px;background:radial-gradient(circle at 50% 35%,#3a3d42,#141518 75%);border:2px solid #6a6d73;color:#ffffff;font-size:21px;text-shadow:0 0 6px rgba(255,255,255,.4);box-shadow:inset 0 2px 0 rgba(255,255,255,.15),inset 0 -6px 10px rgba(0,0,0,.7);z-index:3}\n.ok::before{content:'';position:absolute;inset:-7px;border-radius:50%;border:2px dashed rgba(242,163,58,.7);animation:rotr 40s linear infinite}\n.rk{color:#f0ebe1}\n.sk.on{color:#ff6b4a}\n.big{border-radius:16px;color:#f2b456;background:linear-gradient(180deg,#2c2e33,#16171a);border:none;animation:glow 12s ease-in-out infinite;text-shadow:0 0 10px rgba(242,163,58,.7)}\n.big svg{filter:drop-shadow(0 0 6px #f2a33a)}\n.hi:active,.app:active,.sk:active,.mk:active,.tab:active{transform:translateY(2px) scale(.95);animation:none;box-shadow:0 0 0 1px #f2a33a,inset 0 4px 10px rgba(0,0,0,.85),0 0 16px rgba(242,163,58,.6)}\n.rk:active,.dk:active{transform:scale(.85);color:#fff;filter:drop-shadow(0 0 10px #ffb84a)}\n.ok:active{transform:scale(.92);box-shadow:0 0 30px rgba(255,180,80,.9),inset 0 6px 14px rgba(0,0,0,.8)}\n.big:active{transform:translateY(2px);animation:none;box-shadow:0 0 0 2px #ffc46b,0 0 40px rgba(255,180,80,.95),inset 0 4px 12px rgba(0,0,0,.7)}\n\n.tex{position:absolute;left:0;top:0;pointer-events:none;mix-blend-mode:overlay;opacity:.55}\n.rv{position:absolute;width:10px;height:10px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#d8dbe0,#6b6f76 55%,#2a2c30);box-shadow:0 1px 2px rgba(0,0,0,.8),inset 0 0 0 1px rgba(0,0,0,.4);pointer-events:none}\n.rv::after{content:'';position:absolute;left:2px;right:2px;top:4px;height:2px;background:#2a2c30;transform:rotate(35deg)}\n.hd,.card,.tabs,.lbl,.apps,.mid,.media,.big{position:relative;z-index:1}\n.app::before,.sk::before,.mk::before,.rock::before,.tab::before,.hi::before{content:'';position:absolute;left:6%;right:6%;top:1px;height:42%;border-radius:inherit;background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,0));pointer-events:none}\n.big::before{content:'';position:absolute;left:4%;right:4%;top:2px;height:40%;border-radius:14px;background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,0));pointer-events:none}\n.card::after{content:'';position:absolute;inset:0;border-radius:inherit;background:linear-gradient(115deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.07) 45%,rgba(255,255,255,0) 60%);pointer-events:none}\n.ok{background:radial-gradient(circle at 38% 28%,#5a5e65 0%,#2a2c31 40%,#0f1012 80%)}\n.dpad{box-shadow:0 0 0 4px #1a1b1e,0 0 0 6px #4c4f55,0 14px 30px rgba(0,0,0,.8),inset 0 2px 1px rgba(255,255,255,.12)}\n.di{box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 2px 4px rgba(0,0,0,.6)}\n\n@keyframes a_wob{0%,100%{transform:rotate(0)}25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}\n@keyframes a_pul{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}\n@keyframes a_bnc{0%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}50%{transform:translateY(0)}65%{transform:translateY(-2px)}}\n@keyframes a_spin{to{transform:rotate(360deg)}}\n@keyframes a_flip{0%,100%{transform:rotateY(0)}50%{transform:rotateY(180deg)}}\n@keyframes a_shk{0%,100%{transform:translateX(0)}20%{transform:translateX(-2px)}40%{transform:translateX(2px)}60%{transform:translateX(-2px)}80%{transform:translateX(2px)}}\n@keyframes a_hb{0%,100%{transform:scale(1)}14%{transform:scale(1.2)}28%{transform:scale(1)}42%{transform:scale(1.2)}70%{transform:scale(1)}}\n@keyframes a_flt{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(4deg)}}\n@keyframes a_zoom{0%,80%,100%{transform:scale(1)}90%{transform:scale(1.3) rotate(-8deg)}}\n@keyframes a_eq{0%,100%{transform:scaleY(1)}25%{transform:scaleY(.6)}50%{transform:scaleY(1.25)}75%{transform:scaleY(.8)}}\n@keyframes a_l{0%,100%{transform:translateX(0)}50%{transform:translateX(-5px)}}\n@keyframes a_r{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}\n@keyframes a_up{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}\n@keyframes a_dn{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}\n@keyframes a_back{0%,60%,100%{transform:rotate(0)}75%{transform:rotate(-35deg)}}\n@keyframes a_wave{0%,100%{opacity:1}50%{opacity:.35}}\n@keyframes a_blink{0%,90%,100%{opacity:1}95%{opacity:.2}}\n@keyframes a_pw{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.15);opacity:.75}}\n@keyframes a_tilt{0%,100%{transform:perspective(200px) rotateX(0)}50%{transform:perspective(200px) rotateX(18deg)}}\n.badge,.sk svg,.mk svg,.hi svg,.big svg,.di svg{display:inline-flex}\n.app:nth-child(1) .badge{animation:a_wob 9.6s ease-in-out infinite}\n.app:nth-child(2) .badge{animation:a_hb 8.8s ease-in-out infinite}\n.app:nth-child(3) .badge{animation:a_pul 7.2s ease-in-out infinite}\n.app:nth-child(4) .badge{animation:a_flip 13.6s ease-in-out infinite}\n.app:nth-child(5) .badge{animation:a_bnc 6.4s ease-in-out infinite}\n.app:nth-child(6) .badge{animation:a_spin 16s linear infinite}\n.app:nth-child(7) .badge{animation:a_shk 10.4s ease-in-out infinite}\n.app:nth-child(8) .badge{animation:a_zoom 12s ease-in-out infinite}\n.app:nth-child(9) .badge{animation:a_eq 3.6s ease-in-out infinite;transform-origin:bottom}\n.app:nth-child(10) .badge{animation:a_flt 11.2s ease-in-out infinite}\n.hi:nth-child(2) svg{animation:a_wave 6.4s ease-in-out infinite}\n.hi:nth-child(3) svg{animation:a_spin 24s linear infinite}\n.devs .dev:nth-child(1) .di svg{animation:a_blink 16s linear infinite}\n.devs .dev:nth-child(2) .di svg{animation:a_eq 4.8s ease-in-out infinite}\n.rock .rk:first-child{animation:a_up 7.2s ease-in-out infinite}\n.rock .rk:last-child{animation:a_dn 7.2s ease-in-out infinite 3.6s}\n.side .sk:nth-child(1) svg{animation:a_back 10.4s ease-in-out infinite}\n.side .sk:nth-child(2) svg{animation:a_bnc 8.8s ease-in-out infinite 1.6s}\n.side .sk:nth-child(3) svg{animation:a_shk 11.2s ease-in-out infinite 4s}\n.media .mk:nth-child(1) svg{animation:a_l 5.6s ease-in-out infinite}\n.media .mk:nth-child(2) svg{animation:a_hb 8s ease-in-out infinite}\n.media .mk:nth-child(3) svg{animation:a_r 5.6s ease-in-out infinite}\n.big svg{animation:a_pw 8s ease-in-out infinite}\n.tab.on{animation:a_tilt 12s ease-in-out infinite}\n.app:active .badge,.sk:active svg,.mk:active svg,.rk:active{animation-play-state:paused}\n.dk.u svg{animation:a_up 6.4s ease-in-out infinite}.dk.dn svg{animation:a_dn 6.4s ease-in-out infinite}.dk.l svg{animation:a_l 6.4s ease-in-out infinite 1.6s}.dk.r svg{animation:a_r 6.4s ease-in-out infinite 1.6s}\n@keyframes a_grow{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}\n@keyframes a_shrink{0%,100%{transform:scale(1)}50%{transform:scale(.65)}}\n.rock .rk:first-child{animation:a_grow 6.4s ease-in-out infinite}\n.rock .rk:last-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}\n.g3 .mk.big2:last-child{animation:a_grow 6.4s ease-in-out infinite}\n.g3 .mk.big2:first-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}\n",
 "wood": "\n.scr{background:repeating-linear-gradient(92deg,rgba(0,0,0,.05) 0 2px,rgba(255,255,255,.03) 2px 5px,rgba(0,0,0,.04) 5px 9px),radial-gradient(120% 40% at 30% 20%,rgba(255,200,140,.18),rgba(255,200,140,0) 70%),linear-gradient(170deg,#6b4226 0%,#4a2c17 55%,#331d0e 100%);color:#f6e7d2;font-family:Nunito,system-ui,sans-serif}\n@keyframes wglow{0%,100%{box-shadow:0 0 0 2px #c9a24a,0 0 10px rgba(255,200,90,.25),inset 0 1px 0 rgba(255,240,200,.5)}50%{box-shadow:0 0 0 2px #e8c46a,0 0 22px rgba(255,200,90,.6),inset 0 1px 0 rgba(255,240,200,.6)}}\n.hi,.card,.app,.rock,.sk,.mk{background:linear-gradient(180deg,#f3e6cf 0%,#e2cfae 55%,#cdb48b 100%);color:#3a2412;border:1px solid #a9874e;box-shadow:0 6px 12px rgba(20,8,0,.45),inset 0 1px 0 rgba(255,255,255,.7),inset 0 -2px 3px rgba(120,80,30,.3)}\n.hi{background:transparent;border:none;box-shadow:none;color:#f6e7d2}\n.card{background:linear-gradient(180deg,#3d2412,#2a180b);color:#f6e7d2;border:2px solid #b8913f}\n.di{background:linear-gradient(180deg,#e8c46a,#a8812f);color:#2a180b}\n.ampi{background:#2a180b;color:#e8c46a;border:1px solid #8a6a2f}\n.tabs{background:#2a180b;border:1px solid #6b4a24;box-shadow:inset 0 2px 6px rgba(0,0,0,.6)}\n.tab{background:transparent;color:#d9c3a1}\n.tab.on{color:#2a180b;background:linear-gradient(180deg,#f2d27a,#c9a24a 55%,#9a7428);box-shadow:0 3px 8px rgba(0,0,0,.45),inset 0 1px 0 #fff3c8}\n.app.on{outline:2px solid #e8c46a;outline-offset:1px}\n.dpad{background:radial-gradient(circle at 40% 30%,#f6ead6,#d9c29b 60%,#b89a68);border:6px solid #b8913f;box-shadow:0 0 0 2px #5a3a1a,0 12px 24px rgba(0,0,0,.5),inset 0 2px 0 rgba(255,255,255,.6)}\n.dk{color:#3a2412}\n.ok{background:radial-gradient(circle at 40% 30%,#f2d27a,#b8913f 60%,#7d5a1d);border:none;color:#2a180b;box-shadow:0 5px 10px rgba(0,0,0,.45),inset 0 2px 0 rgba(255,255,255,.6),inset 0 -3px 6px rgba(0,0,0,.25)}\n.rk{color:#3a2412}\n.sk.on{color:#b3261e}\n.big{color:#2a180b;border:none;background:linear-gradient(180deg,#f2d27a,#c9a24a 55%,#8f6a22);animation:wglow 8s ease-in-out infinite}\n.hi:active,.app:active,.sk:active,.mk:active,.tab:active{transform:translateY(2px) scale(.96);box-shadow:inset 0 3px 8px rgba(80,40,0,.45)}\n.rk:active,.dk:active{transform:scale(.86);background:rgba(120,80,30,.15)}\n.ok:active{transform:scale(.93);box-shadow:inset 0 4px 10px rgba(0,0,0,.5)}\n.big:active{transform:translateY(2px);animation:none;box-shadow:inset 0 4px 10px rgba(0,0,0,.45)}\n@keyframes a_wob{0%,100%{transform:rotate(0)}25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}\n@keyframes a_pul{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}\n@keyframes a_bnc{0%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}50%{transform:translateY(0)}65%{transform:translateY(-2px)}}\n@keyframes a_spin{to{transform:rotate(360deg)}}\n@keyframes a_flip{0%,100%{transform:rotateY(0)}50%{transform:rotateY(180deg)}}\n@keyframes a_shk{0%,100%{transform:translateX(0)}20%{transform:translateX(-2px)}40%{transform:translateX(2px)}60%{transform:translateX(-2px)}80%{transform:translateX(2px)}}\n@keyframes a_hb{0%,100%{transform:scale(1)}14%{transform:scale(1.2)}28%{transform:scale(1)}42%{transform:scale(1.2)}70%{transform:scale(1)}}\n@keyframes a_flt{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(4deg)}}\n@keyframes a_zoom{0%,80%,100%{transform:scale(1)}90%{transform:scale(1.3) rotate(-8deg)}}\n@keyframes a_eq{0%,100%{transform:scaleY(1)}25%{transform:scaleY(.6)}50%{transform:scaleY(1.25)}75%{transform:scaleY(.8)}}\n@keyframes a_l{0%,100%{transform:translateX(0)}50%{transform:translateX(-5px)}}\n@keyframes a_r{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}\n@keyframes a_up{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}\n@keyframes a_dn{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}\n@keyframes a_back{0%,60%,100%{transform:rotate(0)}75%{transform:rotate(-35deg)}}\n@keyframes a_wave{0%,100%{opacity:1}50%{opacity:.35}}\n@keyframes a_blink{0%,90%,100%{opacity:1}95%{opacity:.2}}\n@keyframes a_pw{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.15);opacity:.75}}\n@keyframes a_tilt{0%,100%{transform:perspective(200px) rotateX(0)}50%{transform:perspective(200px) rotateX(18deg)}}\n.badge,.sk svg,.mk svg,.hi svg,.big svg,.di svg{display:inline-flex}\n.app:nth-child(1) .badge{animation:a_wob 9.6s ease-in-out infinite}\n.app:nth-child(2) .badge{animation:a_hb 8.8s ease-in-out infinite}\n.app:nth-child(3) .badge{animation:a_pul 7.2s ease-in-out infinite}\n.app:nth-child(4) .badge{animation:a_flip 13.6s ease-in-out infinite}\n.app:nth-child(5) .badge{animation:a_bnc 6.4s ease-in-out infinite}\n.app:nth-child(6) .badge{animation:a_spin 16s linear infinite}\n.app:nth-child(7) .badge{animation:a_shk 10.4s ease-in-out infinite}\n.app:nth-child(8) .badge{animation:a_zoom 12s ease-in-out infinite}\n.app:nth-child(9) .badge{animation:a_eq 3.6s ease-in-out infinite;transform-origin:bottom}\n.app:nth-child(10) .badge{animation:a_flt 11.2s ease-in-out infinite}\n.hi:nth-child(2) svg{animation:a_wave 6.4s ease-in-out infinite}\n.hi:nth-child(3) svg{animation:a_spin 24s linear infinite}\n.devs .dev:nth-child(1) .di svg{animation:a_blink 16s linear infinite}\n.devs .dev:nth-child(2) .di svg{animation:a_eq 4.8s ease-in-out infinite}\n.rock .rk:first-child{animation:a_up 7.2s ease-in-out infinite}\n.rock .rk:last-child{animation:a_dn 7.2s ease-in-out infinite 3.6s}\n.side .sk:nth-child(1) svg{animation:a_back 10.4s ease-in-out infinite}\n.side .sk:nth-child(2) svg{animation:a_bnc 8.8s ease-in-out infinite 1.6s}\n.side .sk:nth-child(3) svg{animation:a_shk 11.2s ease-in-out infinite 4s}\n.media .mk:nth-child(1) svg{animation:a_l 5.6s ease-in-out infinite}\n.media .mk:nth-child(2) svg{animation:a_hb 8s ease-in-out infinite}\n.media .mk:nth-child(3) svg{animation:a_r 5.6s ease-in-out infinite}\n.big svg{animation:a_pw 8s ease-in-out infinite}\n.tab.on{animation:a_tilt 12s ease-in-out infinite}\n.app:active .badge,.sk:active svg,.mk:active svg,.rk:active{animation-play-state:paused}\n.dk.u svg{animation:a_up 6.4s ease-in-out infinite}.dk.dn svg{animation:a_dn 6.4s ease-in-out infinite}.dk.l svg{animation:a_l 6.4s ease-in-out infinite 1.6s}.dk.r svg{animation:a_r 6.4s ease-in-out infinite 1.6s}\n@keyframes a_grow{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}@keyframes a_shrink{0%,100%{transform:scale(1)}50%{transform:scale(.65)}}.rock .rk:first-child{animation:a_grow 6.4s ease-in-out infinite}.rock .rk:last-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}.g3 .mk.big2:last-child{animation:a_grow 6.4s ease-in-out infinite}.g3 .mk.big2:first-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}\n",
 "synth": "\n.scr{background:linear-gradient(180deg,rgba(0,0,0,0) 62%,rgba(255,60,200,.25) 62.3%,rgba(0,0,0,0) 63%),repeating-linear-gradient(90deg,rgba(255,80,220,.18) 0 1px,transparent 1px 38px),radial-gradient(60% 22% at 50% 62%,rgba(255,140,60,.55),rgba(255,60,160,.2) 55%,rgba(0,0,0,0) 75%),linear-gradient(180deg,#14002e 0%,#2a0750 45%,#3d0a5c 62%,#12001f 100%);color:#ffe6ff;font-family:Nunito,system-ui,sans-serif}\n@keyframes sgrid{to{background-position:0 0,38px 0,0 0,0 0}}\n@keyframes shue{0%,100%{filter:hue-rotate(0)}50%{filter:hue-rotate(40deg)}}\n@keyframes sglow{0%,100%{box-shadow:0 0 0 1px #ff4fd8,0 0 10px rgba(255,79,216,.45),inset 0 0 8px rgba(255,79,216,.2)}50%{box-shadow:0 0 0 1px #4ff3ff,0 0 20px rgba(79,243,255,.6),inset 0 0 12px rgba(79,243,255,.3)}}\n.scr{animation:sgrid 24s linear infinite}\n.hi,.card,.app,.rock,.sk,.mk{background:linear-gradient(180deg,rgba(60,10,100,.85),rgba(20,0,40,.9));border:none;color:#ffe6ff;animation:sglow 12s ease-in-out infinite}\n.app:nth-child(odd),.sk:nth-child(2),.mk:nth-child(2){animation-delay:6s}\n.hi{background:transparent;animation:none}\n.card{animation:none;box-shadow:0 0 0 1px #ff4fd8,0 0 24px rgba(255,79,216,.35)}\n.ttl{background:linear-gradient(90deg,#ff4fd8,#ffb84f);-webkit-background-clip:text;background-clip:text;color:transparent}\n.di{background:linear-gradient(135deg,#ff4fd8,#7b4fff);color:#fff}\n.ampi{background:rgba(79,243,255,.12);color:#4ff3ff;border:1px solid rgba(79,243,255,.5)}\n.tabs{background:rgba(10,0,25,.8);box-shadow:inset 0 0 0 1px rgba(255,79,216,.4)}\n.tab{background:transparent;color:#c9a6e8}\n.tab.on{color:#14002e;background:linear-gradient(90deg,#ff4fd8,#ffb84f);box-shadow:0 0 16px rgba(255,79,216,.6)}\n.app.on{box-shadow:0 0 0 2px #ffb84f,0 0 22px rgba(255,184,79,.7)!important;animation:none}\n.dpad{background:radial-gradient(circle at 50% 40%,#2c0a50,#0e001c 70%);border:2px solid #ff4fd8;box-shadow:0 0 30px rgba(255,79,216,.45),inset 0 0 26px rgba(79,243,255,.2);animation:shue 16s ease-in-out infinite}\n.dk{color:#4ff3ff;filter:drop-shadow(0 0 6px #4ff3ff)}\n.ok{background:linear-gradient(135deg,#ff4fd8,#ff8a4f);border:none;color:#14002e;box-shadow:0 0 24px rgba(255,79,216,.7)}\n.rk{color:#ffe6ff}\n.sk.on{color:#ffb84f}\n.big{color:#14002e;border:none;background:linear-gradient(90deg,#ff4fd8,#ffb84f,#4ff3ff,#ff4fd8);background-size:300% 100%;animation:sbg 16s linear infinite;box-shadow:0 0 26px rgba(255,79,216,.6)}\n@keyframes sbg{to{background-position:300% 0}}\n.hi:active,.app:active,.sk:active,.mk:active,.tab:active{transform:scale(.94);animation:none;box-shadow:0 0 0 2px #4ff3ff,0 0 30px #4ff3ff,inset 0 0 18px rgba(79,243,255,.5)}\n.rk:active,.dk:active{transform:scale(.85);filter:drop-shadow(0 0 12px #ff4fd8)}\n.ok:active{transform:scale(.92);box-shadow:0 0 44px #ff4fd8,inset 0 4px 12px rgba(0,0,0,.4)}\n.big:active{transform:scale(.97);box-shadow:0 0 44px #ff4fd8}\n\n@keyframes a_wob{0%,100%{transform:rotate(0)}25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}\n@keyframes a_pul{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}\n@keyframes a_bnc{0%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}50%{transform:translateY(0)}65%{transform:translateY(-2px)}}\n@keyframes a_spin{to{transform:rotate(360deg)}}\n@keyframes a_flip{0%,100%{transform:rotateY(0)}50%{transform:rotateY(180deg)}}\n@keyframes a_shk{0%,100%{transform:translateX(0)}20%{transform:translateX(-2px)}40%{transform:translateX(2px)}60%{transform:translateX(-2px)}80%{transform:translateX(2px)}}\n@keyframes a_hb{0%,100%{transform:scale(1)}14%{transform:scale(1.2)}28%{transform:scale(1)}42%{transform:scale(1.2)}70%{transform:scale(1)}}\n@keyframes a_flt{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(4deg)}}\n@keyframes a_zoom{0%,80%,100%{transform:scale(1)}90%{transform:scale(1.3) rotate(-8deg)}}\n@keyframes a_eq{0%,100%{transform:scaleY(1)}25%{transform:scaleY(.6)}50%{transform:scaleY(1.25)}75%{transform:scaleY(.8)}}\n@keyframes a_l{0%,100%{transform:translateX(0)}50%{transform:translateX(-5px)}}\n@keyframes a_r{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}\n@keyframes a_up{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}\n@keyframes a_dn{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}\n@keyframes a_back{0%,60%,100%{transform:rotate(0)}75%{transform:rotate(-35deg)}}\n@keyframes a_wave{0%,100%{opacity:1}50%{opacity:.35}}\n@keyframes a_blink{0%,90%,100%{opacity:1}95%{opacity:.2}}\n@keyframes a_pw{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.15);opacity:.75}}\n@keyframes a_tilt{0%,100%{transform:perspective(200px) rotateX(0)}50%{transform:perspective(200px) rotateX(18deg)}}\n.badge,.sk svg,.mk svg,.hi svg,.big svg,.di svg{display:inline-flex}\n.app:nth-child(1) .badge{animation:a_wob 9.6s ease-in-out infinite}\n.app:nth-child(2) .badge{animation:a_hb 8.8s ease-in-out infinite}\n.app:nth-child(3) .badge{animation:a_pul 7.2s ease-in-out infinite}\n.app:nth-child(4) .badge{animation:a_flip 13.6s ease-in-out infinite}\n.app:nth-child(5) .badge{animation:a_bnc 6.4s ease-in-out infinite}\n.app:nth-child(6) .badge{animation:a_spin 16s linear infinite}\n.app:nth-child(7) .badge{animation:a_shk 10.4s ease-in-out infinite}\n.app:nth-child(8) .badge{animation:a_zoom 12s ease-in-out infinite}\n.app:nth-child(9) .badge{animation:a_eq 3.6s ease-in-out infinite;transform-origin:bottom}\n.app:nth-child(10) .badge{animation:a_flt 11.2s ease-in-out infinite}\n.hi:nth-child(2) svg{animation:a_wave 6.4s ease-in-out infinite}\n.hi:nth-child(3) svg{animation:a_spin 24s linear infinite}\n.devs .dev:nth-child(1) .di svg{animation:a_blink 16s linear infinite}\n.devs .dev:nth-child(2) .di svg{animation:a_eq 4.8s ease-in-out infinite}\n.rock .rk:first-child{animation:a_up 7.2s ease-in-out infinite}\n.rock .rk:last-child{animation:a_dn 7.2s ease-in-out infinite 3.6s}\n.side .sk:nth-child(1) svg{animation:a_back 10.4s ease-in-out infinite}\n.side .sk:nth-child(2) svg{animation:a_bnc 8.8s ease-in-out infinite 1.6s}\n.side .sk:nth-child(3) svg{animation:a_shk 11.2s ease-in-out infinite 4s}\n.media .mk:nth-child(1) svg{animation:a_l 5.6s ease-in-out infinite}\n.media .mk:nth-child(2) svg{animation:a_hb 8s ease-in-out infinite}\n.media .mk:nth-child(3) svg{animation:a_r 5.6s ease-in-out infinite}\n.big svg{animation:a_pw 8s ease-in-out infinite}\n.tab.on{animation:a_tilt 12s ease-in-out infinite}\n.app:active .badge,.sk:active svg,.mk:active svg,.rk:active{animation-play-state:paused}\n.dk.u svg{animation:a_up 6.4s ease-in-out infinite}.dk.dn svg{animation:a_dn 6.4s ease-in-out infinite}.dk.l svg{animation:a_l 6.4s ease-in-out infinite 1.6s}.dk.r svg{animation:a_r 6.4s ease-in-out infinite 1.6s}\n@keyframes a_grow{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}@keyframes a_shrink{0%,100%{transform:scale(1)}50%{transform:scale(.65)}}.rock .rk:first-child{animation:a_grow 6.4s ease-in-out infinite}.rock .rk:last-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}.g3 .mk.big2:last-child{animation:a_grow 6.4s ease-in-out infinite}.g3 .mk.big2:first-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}\n",
 "graphite": "\n.scr{background:linear-gradient(180deg,#1f2124,#151619);color:#eceef1;font-family:Nunito,system-ui,sans-serif}\n@keyframes gdot{0%,100%{opacity:.35;transform:scale(.8)}50%{opacity:1;transform:scale(1.2)}}\n.hi,.card,.app,.rock,.sk,.mk{background:#26282c;border:1px solid #2f3237;box-shadow:0 1px 0 rgba(255,255,255,.04) inset,0 6px 14px rgba(0,0,0,.35);color:#eceef1}\n.hi{background:transparent;border:none;box-shadow:none}\n.card{background:#202226}\n.di{background:#2f3237;color:#ff7a2f}\n.ampi{background:#2f3237;color:#ff9b5c}\n.dot{animation:gdot 6s ease-in-out infinite}\n.tabs{background:#1a1b1e;border:1px solid #2a2c30}\n.tab{background:transparent;color:#8e939b}\n.tab.on{color:#fff;background:#ff7a2f;box-shadow:0 6px 16px rgba(255,122,47,.35)}\n.app.on{border-color:#ff7a2f;box-shadow:0 0 0 1px #ff7a2f,0 8px 20px rgba(255,122,47,.25)}\n.dpad{background:#26282c;border:1px solid #2f3237;box-shadow:0 14px 30px rgba(0,0,0,.45)}\n.dpad::before{content:'';position:absolute;inset:50px;border-radius:50%;background:#1d1f22;z-index:1}\n.dk{color:#c9ccd1}\n.ok{left:60px;top:60px;width:76px;height:76px;background:#ff7a2f;border:none;color:#fff;box-shadow:0 8px 22px rgba(255,122,47,.45)}\n.rk{color:#eceef1}\n.sk.on{color:#ff7a2f}\n.big{color:#fff;border:none;background:#ff7a2f;box-shadow:0 10px 24px rgba(255,122,47,.35)}\n.hi:active,.app:active,.sk:active,.mk:active,.tab:active{transform:scale(.95);background:#303338}\n.rk:active,.dk:active{transform:scale(.86);color:#ff7a2f}\n.ok:active{transform:scale(.93);background:#e86a22}\n.big:active{transform:scale(.98);background:#e86a22}\n@keyframes a_wob{0%,100%{transform:rotate(0)}25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}\n@keyframes a_pul{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}\n@keyframes a_bnc{0%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}50%{transform:translateY(0)}65%{transform:translateY(-2px)}}\n@keyframes a_spin{to{transform:rotate(360deg)}}\n@keyframes a_flip{0%,100%{transform:rotateY(0)}50%{transform:rotateY(180deg)}}\n@keyframes a_shk{0%,100%{transform:translateX(0)}20%{transform:translateX(-2px)}40%{transform:translateX(2px)}60%{transform:translateX(-2px)}80%{transform:translateX(2px)}}\n@keyframes a_hb{0%,100%{transform:scale(1)}14%{transform:scale(1.2)}28%{transform:scale(1)}42%{transform:scale(1.2)}70%{transform:scale(1)}}\n@keyframes a_flt{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(4deg)}}\n@keyframes a_zoom{0%,80%,100%{transform:scale(1)}90%{transform:scale(1.3) rotate(-8deg)}}\n@keyframes a_eq{0%,100%{transform:scaleY(1)}25%{transform:scaleY(.6)}50%{transform:scaleY(1.25)}75%{transform:scaleY(.8)}}\n@keyframes a_l{0%,100%{transform:translateX(0)}50%{transform:translateX(-5px)}}\n@keyframes a_r{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}\n@keyframes a_up{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}\n@keyframes a_dn{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}\n@keyframes a_back{0%,60%,100%{transform:rotate(0)}75%{transform:rotate(-35deg)}}\n@keyframes a_wave{0%,100%{opacity:1}50%{opacity:.35}}\n@keyframes a_blink{0%,90%,100%{opacity:1}95%{opacity:.2}}\n@keyframes a_pw{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.15);opacity:.75}}\n@keyframes a_tilt{0%,100%{transform:perspective(200px) rotateX(0)}50%{transform:perspective(200px) rotateX(18deg)}}\n.badge,.sk svg,.mk svg,.hi svg,.big svg,.di svg{display:inline-flex}\n.app:nth-child(1) .badge{animation:a_wob 9.6s ease-in-out infinite}\n.app:nth-child(2) .badge{animation:a_hb 8.8s ease-in-out infinite}\n.app:nth-child(3) .badge{animation:a_pul 7.2s ease-in-out infinite}\n.app:nth-child(4) .badge{animation:a_flip 13.6s ease-in-out infinite}\n.app:nth-child(5) .badge{animation:a_bnc 6.4s ease-in-out infinite}\n.app:nth-child(6) .badge{animation:a_spin 16s linear infinite}\n.app:nth-child(7) .badge{animation:a_shk 10.4s ease-in-out infinite}\n.app:nth-child(8) .badge{animation:a_zoom 12s ease-in-out infinite}\n.app:nth-child(9) .badge{animation:a_eq 3.6s ease-in-out infinite;transform-origin:bottom}\n.app:nth-child(10) .badge{animation:a_flt 11.2s ease-in-out infinite}\n.hi:nth-child(2) svg{animation:a_wave 6.4s ease-in-out infinite}\n.hi:nth-child(3) svg{animation:a_spin 24s linear infinite}\n.devs .dev:nth-child(1) .di svg{animation:a_blink 16s linear infinite}\n.devs .dev:nth-child(2) .di svg{animation:a_eq 4.8s ease-in-out infinite}\n.rock .rk:first-child{animation:a_up 7.2s ease-in-out infinite}\n.rock .rk:last-child{animation:a_dn 7.2s ease-in-out infinite 3.6s}\n.side .sk:nth-child(1) svg{animation:a_back 10.4s ease-in-out infinite}\n.side .sk:nth-child(2) svg{animation:a_bnc 8.8s ease-in-out infinite 1.6s}\n.side .sk:nth-child(3) svg{animation:a_shk 11.2s ease-in-out infinite 4s}\n.media .mk:nth-child(1) svg{animation:a_l 5.6s ease-in-out infinite}\n.media .mk:nth-child(2) svg{animation:a_hb 8s ease-in-out infinite}\n.media .mk:nth-child(3) svg{animation:a_r 5.6s ease-in-out infinite}\n.big svg{animation:a_pw 8s ease-in-out infinite}\n.tab.on{animation:a_tilt 12s ease-in-out infinite}\n.app:active .badge,.sk:active svg,.mk:active svg,.rk:active{animation-play-state:paused}\n.dk.u svg{animation:a_up 6.4s ease-in-out infinite}.dk.dn svg{animation:a_dn 6.4s ease-in-out infinite}.dk.l svg{animation:a_l 6.4s ease-in-out infinite 1.6s}.dk.r svg{animation:a_r 6.4s ease-in-out infinite 1.6s}\n@keyframes a_grow{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}@keyframes a_shrink{0%,100%{transform:scale(1)}50%{transform:scale(.65)}}.rock .rk:first-child{animation:a_grow 6.4s ease-in-out infinite}.rock .rk:last-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}.g3 .mk.big2:last-child{animation:a_grow 6.4s ease-in-out infinite}.g3 .mk.big2:first-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}\n",
 "holo": "\n.scr{background:radial-gradient(500px 420px at 30% 18%,rgba(31,125,255,.22),transparent 60%),radial-gradient(420px 380px at 95% 8%,rgba(63,216,255,.14),transparent 60%),linear-gradient(180deg,#06112a,#030814);color:#eaf4ff;font-family:'Saira Semi Condensed','Rajdhani','Roboto Condensed','Arial Narrow',system-ui,sans-serif;box-shadow:0 0 0 1px rgba(63,216,255,.25),inset 0 0 40px rgba(31,125,255,.25)}\n.scr::before{content:'';position:absolute;inset:0;pointer-events:none;opacity:.45;background-image:linear-gradient(rgba(63,216,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(63,216,255,.05) 1px,transparent 1px);background-size:28px 28px}\n@keyframes hscan{0%{transform:translateY(-100%)}100%{transform:translateY(900%)}}\n@keyframes hbr{0%,100%{opacity:.55;filter:drop-shadow(0 0 3px #3fd8ff)}50%{opacity:1;filter:drop-shadow(0 0 8px #3fd8ff)}}\n@keyframes hring{to{transform:rotate(360deg)}}\n@keyframes hflick{0%,96%,100%{opacity:1}97%{opacity:.55}98%{opacity:1}99%{opacity:.7}}\n.scr::after{content:'';position:absolute;left:0;right:0;top:0;height:12%;pointer-events:none;background:linear-gradient(180deg,rgba(63,216,255,0),rgba(63,216,255,.07),rgba(63,216,255,0));animation:hscan 18s linear infinite}\n.hd,.card,.tabs,.lbl,.apps,.mid,.media,.big,.uni,.pan{position:relative;z-index:1}\n.ttl{font-weight:700;letter-spacing:.5px;text-shadow:0 0 12px rgba(63,216,255,.45)}\n.hi{background:transparent;border:none;box-shadow:none;color:#3fd8ff}\n.hi svg{filter:drop-shadow(0 0 5px rgba(63,216,255,.7))}\n.card,.app,.rock,.sk,.mk{background:linear-gradient(180deg,rgba(10,26,56,.78),rgba(7,18,40,.86));border:none;color:#eaf4ff;box-shadow:0 0 0 1px rgba(80,190,255,.55),0 0 12px rgba(31,140,255,.3),inset 0 0 22px rgba(31,125,255,.16)}\n.card{border-radius:12px;background:linear-gradient(90deg,transparent 22px,rgba(130,225,255,.95) 22px,rgba(130,225,255,.95) 90px,transparent 90px) top/100% 2px no-repeat,linear-gradient(90deg,transparent calc(100% - 140px),rgba(80,190,255,.55) calc(100% - 140px),rgba(80,190,255,.55) calc(100% - 26px),transparent calc(100% - 26px)) bottom/100% 2px no-repeat,linear-gradient(180deg,rgba(10,26,56,.72),rgba(7,18,40,.82));animation:hflick 14s linear infinite}\n.card::before,.card::after,.rock::before,.rock::after,.big::before,.big::after{content:'';position:absolute;width:18px;height:18px;pointer-events:none;border-color:#3fd8ff;border-style:solid;filter:drop-shadow(0 0 4px #3fd8ff);animation:hbr 8s ease-in-out infinite}\n.card::before,.rock::before,.big::before{top:-1px;left:-1px;border-width:2.5px 0 0 2.5px;border-top-left-radius:12px}\n.card::after,.rock::after,.big::after{bottom:-1px;right:-1px;border-width:0 2.5px 2.5px 0;border-bottom-right-radius:12px}\n.app,.mk,.sk{border-radius:10px}\n.rock{border-radius:14px}\n.di{background:rgba(6,16,36,.85);color:#3fd8ff;box-shadow:0 0 0 1px rgba(64,170,255,.42),inset 0 0 14px rgba(31,125,255,.12)}\n.di svg{filter:drop-shadow(0 0 5px rgba(63,216,255,.8))}\n.st{color:#8aa3c4}\n.npk{color:#3fd8ff;opacity:1}\n.np{border-top:1px solid rgba(64,170,255,.35)}\n.ampi{background:rgba(6,16,36,.85);color:#3fd8ff;border-radius:8px;box-shadow:0 0 0 1px rgba(64,170,255,.42)}\n.lbl{color:#3fd8ff;text-transform:uppercase;letter-spacing:.12em;font-size:11px}\n.tabs{background:rgba(6,16,36,.8);border-radius:12px;box-shadow:0 0 0 1px rgba(64,170,255,.42),inset 0 0 20px rgba(31,125,255,.15)}\n.tab{border-radius:9px;background:transparent;color:#8aa3c4;letter-spacing:.3px}\n.tab.on{color:#eaf4ff;background:linear-gradient(180deg,#2a8bff,#0b52d0);box-shadow:0 0 0 1px rgba(90,205,255,.85),0 0 16px rgba(31,125,255,.6)}\n.app.on{box-shadow:0 0 0 1.5px rgba(90,205,255,.95),0 0 20px rgba(63,216,255,.55),inset 0 0 18px rgba(63,216,255,.25)}\n.dpad{background:radial-gradient(circle at 50% 45%,rgba(16,40,84,.9),rgba(4,16,31,.95) 70%);box-shadow:0 0 0 1px rgba(80,190,255,.6),0 0 22px rgba(31,140,255,.35),inset 0 0 30px rgba(31,125,255,.25)}\n.dpad::before{content:'';position:absolute;inset:-8px;border-radius:50%;border:2px dashed rgba(63,216,255,.55);z-index:-1;animation:hring 40s linear infinite}\n.dpad::after{content:'';position:absolute;inset:46px;border-radius:50%;box-shadow:0 0 0 1px rgba(90,205,255,.6),0 0 14px rgba(63,216,255,.4);z-index:1}\n.dk{color:#3fd8ff;filter:drop-shadow(0 0 6px rgba(63,216,255,.8))}\n.ok{background:radial-gradient(circle at 50% 35%,#2a8bff,#0b52d0 70%);border:none;color:#eaf4ff;letter-spacing:.5px;box-shadow:0 0 0 1px rgba(130,225,255,.9),0 0 22px rgba(31,125,255,.7),inset 0 0 14px rgba(255,255,255,.18)}\n.rk{color:#eaf4ff}\n.vl{color:#8aa3c4}\n.sk.on{color:#ff5a6e}\n.mk.pwr,.mk.rec{color:#ff5a6e}\n.big{color:#eaf4ff;border:none;border-radius:12px;background:linear-gradient(180deg,rgba(42,139,255,.55),rgba(11,82,208,.55));box-shadow:0 0 0 1px rgba(90,205,255,.85),0 0 18px rgba(31,125,255,.55),inset 0 0 20px rgba(63,216,255,.25);text-shadow:0 0 8px rgba(63,216,255,.7)}\n.mk.on{outline:none;box-shadow:0 0 0 1.5px #3fd8ff,0 0 16px rgba(63,216,255,.5),inset 0 0 14px rgba(63,216,255,.2)}\n.hi:active,.app:active,.sk:active,.mk:active,.tab:active{transform:scale(.95);box-shadow:0 0 0 1.5px #3fd8ff,0 0 26px rgba(63,216,255,.8),inset 0 0 22px rgba(63,216,255,.45)}\n.rk:active,.dk:active{transform:scale(.86);color:#fff;filter:drop-shadow(0 0 12px #3fd8ff)}\n.ok:active{transform:scale(.92);box-shadow:0 0 0 2px #82e1ff,0 0 40px rgba(63,216,255,.9),inset 0 4px 10px rgba(0,0,0,.4)}\n.big:active{transform:scale(.98);box-shadow:0 0 0 2px #82e1ff,0 0 34px rgba(63,216,255,.85),inset 0 0 26px rgba(63,216,255,.5)}\n@keyframes a_wob{0%,100%{transform:rotate(0)}25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}\n@keyframes a_pul{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}\n@keyframes a_bnc{0%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}50%{transform:translateY(0)}65%{transform:translateY(-2px)}}\n@keyframes a_spin{to{transform:rotate(360deg)}}\n@keyframes a_flip{0%,100%{transform:rotateY(0)}50%{transform:rotateY(180deg)}}\n@keyframes a_shk{0%,100%{transform:translateX(0)}20%{transform:translateX(-2px)}40%{transform:translateX(2px)}60%{transform:translateX(-2px)}80%{transform:translateX(2px)}}\n@keyframes a_hb{0%,100%{transform:scale(1)}14%{transform:scale(1.2)}28%{transform:scale(1)}42%{transform:scale(1.2)}70%{transform:scale(1)}}\n@keyframes a_flt{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(4deg)}}\n@keyframes a_zoom{0%,80%,100%{transform:scale(1)}90%{transform:scale(1.3) rotate(-8deg)}}\n@keyframes a_eq{0%,100%{transform:scaleY(1)}25%{transform:scaleY(.6)}50%{transform:scaleY(1.25)}75%{transform:scaleY(.8)}}\n@keyframes a_l{0%,100%{transform:translateX(0)}50%{transform:translateX(-5px)}}\n@keyframes a_r{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}\n@keyframes a_up{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}\n@keyframes a_dn{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}\n@keyframes a_back{0%,60%,100%{transform:rotate(0)}75%{transform:rotate(-35deg)}}\n@keyframes a_wave{0%,100%{opacity:1}50%{opacity:.35}}\n@keyframes a_blink{0%,90%,100%{opacity:1}95%{opacity:.2}}\n@keyframes a_pw{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.15);opacity:.75}}\n@keyframes a_tilt{0%,100%{transform:perspective(200px) rotateX(0)}50%{transform:perspective(200px) rotateX(18deg)}}\n.badge,.sk svg,.mk svg,.hi svg,.big svg,.di svg{display:inline-flex}\n.app:nth-child(1) .badge{animation:a_wob 9.6s ease-in-out infinite}\n.app:nth-child(2) .badge{animation:a_hb 8.8s ease-in-out infinite}\n.app:nth-child(3) .badge{animation:a_pul 7.2s ease-in-out infinite}\n.app:nth-child(4) .badge{animation:a_flip 13.6s ease-in-out infinite}\n.app:nth-child(5) .badge{animation:a_bnc 6.4s ease-in-out infinite}\n.app:nth-child(6) .badge{animation:a_spin 16s linear infinite}\n.app:nth-child(7) .badge{animation:a_shk 10.4s ease-in-out infinite}\n.app:nth-child(8) .badge{animation:a_zoom 12s ease-in-out infinite}\n.app:nth-child(9) .badge{animation:a_eq 3.6s ease-in-out infinite;transform-origin:bottom}\n.app:nth-child(10) .badge{animation:a_flt 11.2s ease-in-out infinite}\n.hi:nth-child(2) svg{animation:a_wave 6.4s ease-in-out infinite}\n.hi:nth-child(3) svg{animation:a_spin 24s linear infinite}\n.devs .dev:nth-child(1) .di svg{animation:a_blink 16s linear infinite}\n.devs .dev:nth-child(2) .di svg{animation:a_eq 4.8s ease-in-out infinite}\n.rock .rk:first-child{animation:a_up 7.2s ease-in-out infinite}\n.rock .rk:last-child{animation:a_dn 7.2s ease-in-out infinite 3.6s}\n.side .sk:nth-child(1) svg{animation:a_back 10.4s ease-in-out infinite}\n.side .sk:nth-child(2) svg{animation:a_bnc 8.8s ease-in-out infinite 1.6s}\n.side .sk:nth-child(3) svg{animation:a_shk 11.2s ease-in-out infinite 4s}\n.media .mk:nth-child(1) svg{animation:a_l 5.6s ease-in-out infinite}\n.media .mk:nth-child(2) svg{animation:a_hb 8s ease-in-out infinite}\n.media .mk:nth-child(3) svg{animation:a_r 5.6s ease-in-out infinite}\n.big svg{animation:a_pw 8s ease-in-out infinite}\n.tab.on{animation:a_tilt 12s ease-in-out infinite}\n.app:active .badge,.sk:active svg,.mk:active svg,.rk:active{animation-play-state:paused}\n.dk.u svg{animation:a_up 6.4s ease-in-out infinite}.dk.dn svg{animation:a_dn 6.4s ease-in-out infinite}.dk.l svg{animation:a_l 6.4s ease-in-out infinite 1.6s}.dk.r svg{animation:a_r 6.4s ease-in-out infinite 1.6s}\n@keyframes a_grow{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}@keyframes a_shrink{0%,100%{transform:scale(1)}50%{transform:scale(.65)}}.rock .rk:first-child{animation:a_grow 6.4s ease-in-out infinite}.rock .rk:last-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}.g3 .mk.big2:last-child{animation:a_grow 6.4s ease-in-out infinite}.g3 .mk.big2:first-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}\n",
 "car": "\n.scr{background:repeating-linear-gradient(45deg,#141416 0 4px,#1b1b1e 4px 8px),#121214;color:#f2f2f2;font-family:'Saira Semi Condensed',Nunito,system-ui,sans-serif}\n.scr::before{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(70% 30% at 50% 50%,rgba(255,40,40,.16),rgba(255,40,40,0) 70%),linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,0) 30%)}\n@keyframes cneedle{0%,100%{transform:rotate(-120deg)}50%{transform:rotate(60deg)}}\n@keyframes crev{0%,100%{box-shadow:0 0 0 2px #2a2a2e,0 0 10px rgba(255,40,40,.3)}50%{box-shadow:0 0 0 2px #ff2a2a,0 0 26px rgba(255,40,40,.75)}}\n@keyframes cled{0%,100%{opacity:.35}50%{opacity:1}}\n.hd,.card,.tabs,.lbl,.apps,.mid,.media,.big,.uni,.pan{position:relative;z-index:1}\n.ttl{font-style:italic;font-weight:800;letter-spacing:.04em;text-transform:uppercase}\n.hi{background:transparent;border:none;box-shadow:none;color:#ff3b3b}\n.card,.app,.rock,.sk,.mk{background:linear-gradient(180deg,#2b2b30 0%,#18181b 100%);border:1px solid #3a3a40;color:#f2f2f2;box-shadow:0 6px 14px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.12),inset 0 -2px 0 rgba(255,42,42,.35)}\n.card{border-radius:14px;border-left:3px solid #ff2a2a}\n.app,.mk,.sk{border-radius:10px}\n.di{background:#0f0f11;color:#ff3b3b;box-shadow:inset 0 0 0 1px #3a3a40}\n.ampi{background:#0f0f11;color:#ffb020;border:1px solid #3a3a40;font-family:'Courier New',monospace}\n.lbl{color:#ff3b3b;text-transform:uppercase;letter-spacing:.14em;font-size:11px;font-style:italic}\n.tabs{background:#0f0f11;border:1px solid #2e2e33;border-radius:10px}\n.tab{border-radius:7px;background:transparent;color:#9a9aa2;font-style:italic;text-transform:uppercase;letter-spacing:.06em;font-size:12px}\n.tab.on{color:#fff;background:linear-gradient(180deg,#ff3b3b,#b30f0f);box-shadow:0 0 14px rgba(255,40,40,.55)}\n.app.on{border-color:#ff2a2a;box-shadow:0 0 0 1px #ff2a2a,0 0 16px rgba(255,40,40,.5)}\n.dpad{background:radial-gradient(circle at 50% 45%,#232327,#0b0b0d 70%);border:4px solid #3a3a40;box-shadow:0 0 0 2px #0b0b0d,0 0 0 5px #8a8a92,0 12px 26px rgba(0,0,0,.8)}\n.dpad::before{content:'';position:absolute;inset:10px;border-radius:50%;background:repeating-conic-gradient(from -135deg,#e8e8e8 0 1.2deg,transparent 1.2deg 13.5deg);-webkit-mask:radial-gradient(circle,transparent 76px,#000 77px,#000 86px,transparent 87px);mask:radial-gradient(circle,transparent 76px,#000 77px,#000 86px,transparent 87px);z-index:1;opacity:.75}\n.dpad::after{content:'';position:absolute;left:96px;top:24px;width:4px;height:74px;border-radius:2px;background:linear-gradient(180deg,#ff2a2a,#ff6a3a);transform-origin:50% 100%;box-shadow:0 0 8px #ff2a2a;z-index:1;animation:cneedle 24s ease-in-out infinite}\n.dk{color:#f2f2f2}\n.ok{background:radial-gradient(circle at 40% 30%,#3a3a40,#0b0b0d 70%);border:2px solid #ff2a2a;color:#fff;font-style:italic;box-shadow:0 0 14px rgba(255,40,40,.5)}\n.rk{color:#f2f2f2}\n.vl{color:#ffb020;font-family:'Courier New',monospace}\n.sk.on{color:#ff3b3b}\n.big{color:#fff;border:none;border-radius:999px;background:radial-gradient(circle at 50% 30%,#3a3a40,#0f0f11 70%);text-transform:uppercase;font-style:italic;letter-spacing:.06em;animation:crev 12s ease-in-out infinite}\n.big svg{color:#ff3b3b}\n.dot{animation:cled 8s ease-in-out infinite}\n.hi:active,.app:active,.sk:active,.mk:active,.tab:active{transform:scale(.95);box-shadow:inset 0 3px 8px rgba(0,0,0,.9),0 0 0 1px #ff2a2a,0 0 16px rgba(255,40,40,.5)}\n.rk:active,.dk:active{transform:scale(.86);color:#ff3b3b}\n.ok:active{transform:scale(.92);box-shadow:0 0 34px #ff2a2a,inset 0 4px 10px rgba(0,0,0,.7)}\n.big:active{transform:scale(.97);animation:none;box-shadow:0 0 0 2px #ff2a2a,0 0 34px rgba(255,40,40,.8)}\n@keyframes a_wob{0%,100%{transform:rotate(0)}25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}\n@keyframes a_pul{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}\n@keyframes a_bnc{0%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}50%{transform:translateY(0)}65%{transform:translateY(-2px)}}\n@keyframes a_spin{to{transform:rotate(360deg)}}\n@keyframes a_flip{0%,100%{transform:rotateY(0)}50%{transform:rotateY(180deg)}}\n@keyframes a_shk{0%,100%{transform:translateX(0)}20%{transform:translateX(-2px)}40%{transform:translateX(2px)}60%{transform:translateX(-2px)}80%{transform:translateX(2px)}}\n@keyframes a_hb{0%,100%{transform:scale(1)}14%{transform:scale(1.2)}28%{transform:scale(1)}42%{transform:scale(1.2)}70%{transform:scale(1)}}\n@keyframes a_flt{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(4deg)}}\n@keyframes a_zoom{0%,80%,100%{transform:scale(1)}90%{transform:scale(1.3) rotate(-8deg)}}\n@keyframes a_eq{0%,100%{transform:scaleY(1)}25%{transform:scaleY(.6)}50%{transform:scaleY(1.25)}75%{transform:scaleY(.8)}}\n@keyframes a_l{0%,100%{transform:translateX(0)}50%{transform:translateX(-5px)}}\n@keyframes a_r{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}\n@keyframes a_up{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}\n@keyframes a_dn{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}\n@keyframes a_back{0%,60%,100%{transform:rotate(0)}75%{transform:rotate(-35deg)}}\n@keyframes a_wave{0%,100%{opacity:1}50%{opacity:.35}}\n@keyframes a_blink{0%,90%,100%{opacity:1}95%{opacity:.2}}\n@keyframes a_pw{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.15);opacity:.75}}\n@keyframes a_tilt{0%,100%{transform:perspective(200px) rotateX(0)}50%{transform:perspective(200px) rotateX(18deg)}}\n.badge,.sk svg,.mk svg,.hi svg,.big svg,.di svg{display:inline-flex}\n.app:nth-child(1) .badge{animation:a_wob 9.6s ease-in-out infinite}\n.app:nth-child(2) .badge{animation:a_hb 8.8s ease-in-out infinite}\n.app:nth-child(3) .badge{animation:a_pul 7.2s ease-in-out infinite}\n.app:nth-child(4) .badge{animation:a_flip 13.6s ease-in-out infinite}\n.app:nth-child(5) .badge{animation:a_bnc 6.4s ease-in-out infinite}\n.app:nth-child(6) .badge{animation:a_spin 16s linear infinite}\n.app:nth-child(7) .badge{animation:a_shk 10.4s ease-in-out infinite}\n.app:nth-child(8) .badge{animation:a_zoom 12s ease-in-out infinite}\n.app:nth-child(9) .badge{animation:a_eq 3.6s ease-in-out infinite;transform-origin:bottom}\n.app:nth-child(10) .badge{animation:a_flt 11.2s ease-in-out infinite}\n.hi:nth-child(2) svg{animation:a_wave 6.4s ease-in-out infinite}\n.hi:nth-child(3) svg{animation:a_spin 24s linear infinite}\n.devs .dev:nth-child(1) .di svg{animation:a_blink 16s linear infinite}\n.devs .dev:nth-child(2) .di svg{animation:a_eq 4.8s ease-in-out infinite}\n.rock .rk:first-child{animation:a_up 7.2s ease-in-out infinite}\n.rock .rk:last-child{animation:a_dn 7.2s ease-in-out infinite 3.6s}\n.side .sk:nth-child(1) svg{animation:a_back 10.4s ease-in-out infinite}\n.side .sk:nth-child(2) svg{animation:a_bnc 8.8s ease-in-out infinite 1.6s}\n.side .sk:nth-child(3) svg{animation:a_shk 11.2s ease-in-out infinite 4s}\n.media .mk:nth-child(1) svg{animation:a_l 5.6s ease-in-out infinite}\n.media .mk:nth-child(2) svg{animation:a_hb 8s ease-in-out infinite}\n.media .mk:nth-child(3) svg{animation:a_r 5.6s ease-in-out infinite}\n.big svg{animation:a_pw 8s ease-in-out infinite}\n.tab.on{animation:a_tilt 12s ease-in-out infinite}\n.app:active .badge,.sk:active svg,.mk:active svg,.rk:active{animation-play-state:paused}\n.dk.u svg{animation:a_up 6.4s ease-in-out infinite}.dk.dn svg{animation:a_dn 6.4s ease-in-out infinite}.dk.l svg{animation:a_l 6.4s ease-in-out infinite 1.6s}.dk.r svg{animation:a_r 6.4s ease-in-out infinite 1.6s}\n@keyframes a_grow{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}@keyframes a_shrink{0%,100%{transform:scale(1)}50%{transform:scale(.65)}}.rock .rk:first-child{animation:a_grow 6.4s ease-in-out infinite}.rock .rk:last-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}.g3 .mk.big2:last-child{animation:a_grow 6.4s ease-in-out infinite}.g3 .mk.big2:first-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}\n",
 "forest": "\n.scr{background:radial-gradient(60% 25% at 20% 10%,rgba(255,230,150,.22),rgba(255,230,150,0) 70%),radial-gradient(80% 40% at 80% 100%,rgba(20,60,30,.9),rgba(20,60,30,0) 70%),linear-gradient(180deg,#2f4a2c 0%,#1e3320 55%,#132317 100%);color:#eef3e2;font-family:Nunito,system-ui,sans-serif}\n.scr::before{content:'';position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(circle at 12% 30%,#f6f19a 0 1.6px,transparent 2.4px),radial-gradient(circle at 78% 22%,#f6f19a 0 1.4px,transparent 2.2px),radial-gradient(circle at 34% 64%,#f6f19a 0 1.6px,transparent 2.4px),radial-gradient(circle at 88% 70%,#f6f19a 0 1.4px,transparent 2.2px),radial-gradient(circle at 55% 88%,#f6f19a 0 1.6px,transparent 2.4px),radial-gradient(circle at 6% 82%,#f6f19a 0 1.4px,transparent 2.2px);filter:drop-shadow(0 0 4px #f6f19a);animation:ffly 28s ease-in-out infinite}\n@keyframes ffly{0%,100%{transform:translate(0,0);opacity:.4}25%{transform:translate(8px,-14px);opacity:1}50%{transform:translate(-6px,-6px);opacity:.6}75%{transform:translate(5px,10px);opacity:1}}\n@keyframes leaf{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}\n@keyframes moss{0%,100%{box-shadow:0 0 0 2px #7fae4a,0 0 10px rgba(160,220,90,.25),inset 0 1px 0 rgba(255,255,255,.3)}50%{box-shadow:0 0 0 2px #a6d36a,0 0 22px rgba(160,220,90,.55),inset 0 1px 0 rgba(255,255,255,.4)}}\n.hd,.card,.tabs,.lbl,.apps,.mid,.media,.big,.uni,.pan{position:relative;z-index:1}\n.hi{background:transparent;border:none;box-shadow:none;color:#cfe3a8}\n.card,.app,.rock,.sk,.mk{background:repeating-linear-gradient(88deg,rgba(0,0,0,.06) 0 3px,rgba(255,255,255,.03) 3px 7px),linear-gradient(180deg,#7a5434 0%,#5c3c22 100%);border:1px solid #3a2414;color:#f6eedc;box-shadow:0 6px 12px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,220,170,.25),inset 0 -3px 0 rgba(120,170,60,.55)}\n.card{border-radius:20px;background:linear-gradient(180deg,rgba(30,50,30,.85),rgba(18,32,20,.9));border:1px solid #5d8a3a}\n.app,.mk{border-radius:16px}\n.sk{border-radius:18px}\n.rock{border-radius:30px}\n.di{background:linear-gradient(180deg,#8fbf55,#5d8a3a);color:#132317}\n.ampi{background:rgba(143,191,85,.18);color:#cfe3a8;border:1px solid #5d8a3a}\n.lbl{color:#cfe3a8}\n.tabs{background:rgba(10,20,12,.6);border:1px solid #3d5c2c;border-radius:18px}\n.tab{border-radius:14px;background:transparent;color:#b8c9a0}\n.tab.on{color:#132317;background:linear-gradient(180deg,#b6dc7a,#7fae4a);box-shadow:0 4px 10px rgba(0,0,0,.35)}\n.app.on{outline:2px solid #b6dc7a;outline-offset:1px}\n.dpad{background:radial-gradient(circle at 50% 50%,#c49a6c 0 16%,#a77b4f 17% 19%,#c9a274 20% 30%,#9e7248 31% 33%,#c49a6c 34% 46%,#93683f 47% 49%,#b78c5e 50% 64%,#8a5f37 65% 67%,#a77b4f 68% 100%);border:6px solid #4a2f19;box-shadow:0 0 0 3px #7fae4a,0 12px 26px rgba(0,0,0,.55)}\n.dk{color:#2a1a0c}\n.ok{background:radial-gradient(circle at 40% 30%,#b6dc7a,#5d8a3a 70%);border:none;color:#132317;box-shadow:0 4px 10px rgba(0,0,0,.4),inset 0 2px 0 rgba(255,255,255,.35)}\n.badge{animation:leaf 12s ease-in-out infinite}\n.rk{color:#f6eedc}\n.sk.on{color:#ffb38a}\n.big{color:#132317;border:none;border-radius:999px;background:linear-gradient(180deg,#b6dc7a,#6f9d3e);animation:moss 12s ease-in-out infinite}\n.hi:active,.app:active,.sk:active,.mk:active,.tab:active{transform:translateY(2px) scale(.96);box-shadow:inset 0 3px 8px rgba(0,0,0,.5)}\n.rk:active,.dk:active{transform:scale(.86);color:#b6dc7a}\n.ok:active{transform:scale(.93);box-shadow:inset 0 4px 10px rgba(0,0,0,.45)}\n.big:active{transform:translateY(2px);animation:none;box-shadow:inset 0 4px 10px rgba(0,0,0,.4)}\n@keyframes a_wob{0%,100%{transform:rotate(0)}25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}\n@keyframes a_pul{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}\n@keyframes a_bnc{0%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}50%{transform:translateY(0)}65%{transform:translateY(-2px)}}\n@keyframes a_spin{to{transform:rotate(360deg)}}\n@keyframes a_flip{0%,100%{transform:rotateY(0)}50%{transform:rotateY(180deg)}}\n@keyframes a_shk{0%,100%{transform:translateX(0)}20%{transform:translateX(-2px)}40%{transform:translateX(2px)}60%{transform:translateX(-2px)}80%{transform:translateX(2px)}}\n@keyframes a_hb{0%,100%{transform:scale(1)}14%{transform:scale(1.2)}28%{transform:scale(1)}42%{transform:scale(1.2)}70%{transform:scale(1)}}\n@keyframes a_flt{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(4deg)}}\n@keyframes a_zoom{0%,80%,100%{transform:scale(1)}90%{transform:scale(1.3) rotate(-8deg)}}\n@keyframes a_eq{0%,100%{transform:scaleY(1)}25%{transform:scaleY(.6)}50%{transform:scaleY(1.25)}75%{transform:scaleY(.8)}}\n@keyframes a_l{0%,100%{transform:translateX(0)}50%{transform:translateX(-5px)}}\n@keyframes a_r{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}\n@keyframes a_up{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}\n@keyframes a_dn{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}\n@keyframes a_back{0%,60%,100%{transform:rotate(0)}75%{transform:rotate(-35deg)}}\n@keyframes a_wave{0%,100%{opacity:1}50%{opacity:.35}}\n@keyframes a_blink{0%,90%,100%{opacity:1}95%{opacity:.2}}\n@keyframes a_pw{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.15);opacity:.75}}\n@keyframes a_tilt{0%,100%{transform:perspective(200px) rotateX(0)}50%{transform:perspective(200px) rotateX(18deg)}}\n.badge,.sk svg,.mk svg,.hi svg,.big svg,.di svg{display:inline-flex}\n.app:nth-child(1) .badge{animation:a_wob 9.6s ease-in-out infinite}\n.app:nth-child(2) .badge{animation:a_hb 8.8s ease-in-out infinite}\n.app:nth-child(3) .badge{animation:a_pul 7.2s ease-in-out infinite}\n.app:nth-child(4) .badge{animation:a_flip 13.6s ease-in-out infinite}\n.app:nth-child(5) .badge{animation:a_bnc 6.4s ease-in-out infinite}\n.app:nth-child(6) .badge{animation:a_spin 16s linear infinite}\n.app:nth-child(7) .badge{animation:a_shk 10.4s ease-in-out infinite}\n.app:nth-child(8) .badge{animation:a_zoom 12s ease-in-out infinite}\n.app:nth-child(9) .badge{animation:a_eq 3.6s ease-in-out infinite;transform-origin:bottom}\n.app:nth-child(10) .badge{animation:a_flt 11.2s ease-in-out infinite}\n.hi:nth-child(2) svg{animation:a_wave 6.4s ease-in-out infinite}\n.hi:nth-child(3) svg{animation:a_spin 24s linear infinite}\n.devs .dev:nth-child(1) .di svg{animation:a_blink 16s linear infinite}\n.devs .dev:nth-child(2) .di svg{animation:a_eq 4.8s ease-in-out infinite}\n.rock .rk:first-child{animation:a_up 7.2s ease-in-out infinite}\n.rock .rk:last-child{animation:a_dn 7.2s ease-in-out infinite 3.6s}\n.side .sk:nth-child(1) svg{animation:a_back 10.4s ease-in-out infinite}\n.side .sk:nth-child(2) svg{animation:a_bnc 8.8s ease-in-out infinite 1.6s}\n.side .sk:nth-child(3) svg{animation:a_shk 11.2s ease-in-out infinite 4s}\n.media .mk:nth-child(1) svg{animation:a_l 5.6s ease-in-out infinite}\n.media .mk:nth-child(2) svg{animation:a_hb 8s ease-in-out infinite}\n.media .mk:nth-child(3) svg{animation:a_r 5.6s ease-in-out infinite}\n.big svg{animation:a_pw 8s ease-in-out infinite}\n.tab.on{animation:a_tilt 12s ease-in-out infinite}\n.app:active .badge,.sk:active svg,.mk:active svg,.rk:active{animation-play-state:paused}\n.dk.u svg{animation:a_up 6.4s ease-in-out infinite}.dk.dn svg{animation:a_dn 6.4s ease-in-out infinite}.dk.l svg{animation:a_l 6.4s ease-in-out infinite 1.6s}.dk.r svg{animation:a_r 6.4s ease-in-out infinite 1.6s}\n@keyframes a_grow{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}@keyframes a_shrink{0%,100%{transform:scale(1)}50%{transform:scale(.65)}}.rock .rk:first-child{animation:a_grow 6.4s ease-in-out infinite}.rock .rk:last-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}.g3 .mk.big2:last-child{animation:a_grow 6.4s ease-in-out infinite}.g3 .mk.big2:first-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}\n",
 "ocean": "\n.scr{background:radial-gradient(70% 30% at 50% 0%,rgba(140,230,255,.35),rgba(140,230,255,0) 70%),linear-gradient(180deg,#0a6d8f 0%,#06486a 40%,#032c45 75%,#011a2b 100%);color:#e8fbff;font-family:Nunito,system-ui,sans-serif}\n.scr::before{content:'';position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(circle at 15% 90%,rgba(255,255,255,.55) 0 3px,transparent 4px),radial-gradient(circle at 40% 95%,rgba(255,255,255,.45) 0 2px,transparent 3px),radial-gradient(circle at 70% 92%,rgba(255,255,255,.5) 0 4px,transparent 5px),radial-gradient(circle at 88% 97%,rgba(255,255,255,.4) 0 2px,transparent 3px),radial-gradient(circle at 28% 99%,rgba(255,255,255,.4) 0 3px,transparent 4px);animation:bub 40s linear infinite}\n.scr::after{content:'';position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(100deg,rgba(255,255,255,0) 0 40px,rgba(255,255,255,.05) 40px 46px,rgba(255,255,255,0) 46px 90px);animation:caust 30s ease-in-out infinite}\n@keyframes bub{0%{transform:translateY(0);opacity:0}10%{opacity:1}100%{transform:translateY(-900px);opacity:0}}\n@keyframes caust{0%,100%{transform:translateX(0) skewX(0)}50%{transform:translateX(30px) skewX(6deg)}}\n@keyframes wave{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}\n.hd,.card,.tabs,.lbl,.apps,.mid,.media,.big,.uni,.pan{position:relative;z-index:1}\n.hi{background:transparent;border:none;box-shadow:none;color:#bff3ff}\n.card,.app,.rock,.sk,.mk{background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,.06));border:1px solid rgba(190,245,255,.45);color:#e8fbff;box-shadow:0 8px 18px rgba(0,20,40,.35),inset 0 1px 0 rgba(255,255,255,.45);backdrop-filter:blur(6px)}\n.app{animation:wave 12s ease-in-out infinite}\n.app:nth-child(even){animation-delay:6s}\n.card{border-radius:22px}\n.app,.mk{border-radius:16px}\n.sk{border-radius:18px}\n.rock{border-radius:999px}\n.di{background:rgba(255,255,255,.2);color:#e8fbff}\n.ampi{background:rgba(255,255,255,.18);color:#e8fbff}\n.tabs{background:rgba(0,30,50,.35);border-radius:999px}\n.tab{border-radius:999px;background:transparent;color:#bfe6f2}\n.tab.on{color:#03324c;background:linear-gradient(180deg,#e9fdff,#9fe6f6);box-shadow:0 4px 14px rgba(0,30,60,.35)}\n.app.on{box-shadow:0 0 0 2px #e9fdff,0 0 18px rgba(190,245,255,.6)}\n.dpad{background:radial-gradient(circle at 50% 30%,rgba(255,255,255,.35),rgba(255,255,255,.08) 60%);border:1px solid rgba(190,245,255,.55);box-shadow:0 14px 30px rgba(0,20,40,.4),inset 0 2px 0 rgba(255,255,255,.5)}\n.dk{color:#ffffff}\n.ok{background:radial-gradient(circle at 40% 30%,#ffffff,#9fe6f6 60%,#4fb9d6);border:none;color:#03324c;box-shadow:0 6px 16px rgba(0,30,60,.4)}\n.rk{color:#ffffff}\n.sk.on{color:#ff8a7a}\n.big{color:#03324c;border:none;border-radius:999px;background:linear-gradient(180deg,#e9fdff,#7fd6ec)}\n.hi:active,.app:active,.sk:active,.mk:active,.tab:active{transform:scale(.95);background:rgba(255,255,255,.3)}\n.rk:active,.dk:active{transform:scale(.86)}\n.ok:active,.big:active{transform:scale(.95);box-shadow:inset 0 4px 10px rgba(0,30,60,.4)}\n@keyframes a_wob{0%,100%{transform:rotate(0)}25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}\n@keyframes a_pul{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}\n@keyframes a_bnc{0%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}50%{transform:translateY(0)}65%{transform:translateY(-2px)}}\n@keyframes a_spin{to{transform:rotate(360deg)}}\n@keyframes a_flip{0%,100%{transform:rotateY(0)}50%{transform:rotateY(180deg)}}\n@keyframes a_shk{0%,100%{transform:translateX(0)}20%{transform:translateX(-2px)}40%{transform:translateX(2px)}60%{transform:translateX(-2px)}80%{transform:translateX(2px)}}\n@keyframes a_hb{0%,100%{transform:scale(1)}14%{transform:scale(1.2)}28%{transform:scale(1)}42%{transform:scale(1.2)}70%{transform:scale(1)}}\n@keyframes a_flt{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(4deg)}}\n@keyframes a_zoom{0%,80%,100%{transform:scale(1)}90%{transform:scale(1.3) rotate(-8deg)}}\n@keyframes a_eq{0%,100%{transform:scaleY(1)}25%{transform:scaleY(.6)}50%{transform:scaleY(1.25)}75%{transform:scaleY(.8)}}\n@keyframes a_l{0%,100%{transform:translateX(0)}50%{transform:translateX(-5px)}}\n@keyframes a_r{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}\n@keyframes a_up{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}\n@keyframes a_dn{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}\n@keyframes a_back{0%,60%,100%{transform:rotate(0)}75%{transform:rotate(-35deg)}}\n@keyframes a_wave{0%,100%{opacity:1}50%{opacity:.35}}\n@keyframes a_blink{0%,90%,100%{opacity:1}95%{opacity:.2}}\n@keyframes a_pw{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.15);opacity:.75}}\n@keyframes a_tilt{0%,100%{transform:perspective(200px) rotateX(0)}50%{transform:perspective(200px) rotateX(18deg)}}\n.badge,.sk svg,.mk svg,.hi svg,.big svg,.di svg{display:inline-flex}\n.app:nth-child(1) .badge{animation:a_wob 9.6s ease-in-out infinite}\n.app:nth-child(2) .badge{animation:a_hb 8.8s ease-in-out infinite}\n.app:nth-child(3) .badge{animation:a_pul 7.2s ease-in-out infinite}\n.app:nth-child(4) .badge{animation:a_flip 13.6s ease-in-out infinite}\n.app:nth-child(5) .badge{animation:a_bnc 6.4s ease-in-out infinite}\n.app:nth-child(6) .badge{animation:a_spin 16s linear infinite}\n.app:nth-child(7) .badge{animation:a_shk 10.4s ease-in-out infinite}\n.app:nth-child(8) .badge{animation:a_zoom 12s ease-in-out infinite}\n.app:nth-child(9) .badge{animation:a_eq 3.6s ease-in-out infinite;transform-origin:bottom}\n.app:nth-child(10) .badge{animation:a_flt 11.2s ease-in-out infinite}\n.hi:nth-child(2) svg{animation:a_wave 6.4s ease-in-out infinite}\n.hi:nth-child(3) svg{animation:a_spin 24s linear infinite}\n.devs .dev:nth-child(1) .di svg{animation:a_blink 16s linear infinite}\n.devs .dev:nth-child(2) .di svg{animation:a_eq 4.8s ease-in-out infinite}\n.rock .rk:first-child{animation:a_up 7.2s ease-in-out infinite}\n.rock .rk:last-child{animation:a_dn 7.2s ease-in-out infinite 3.6s}\n.side .sk:nth-child(1) svg{animation:a_back 10.4s ease-in-out infinite}\n.side .sk:nth-child(2) svg{animation:a_bnc 8.8s ease-in-out infinite 1.6s}\n.side .sk:nth-child(3) svg{animation:a_shk 11.2s ease-in-out infinite 4s}\n.media .mk:nth-child(1) svg{animation:a_l 5.6s ease-in-out infinite}\n.media .mk:nth-child(2) svg{animation:a_hb 8s ease-in-out infinite}\n.media .mk:nth-child(3) svg{animation:a_r 5.6s ease-in-out infinite}\n.big svg{animation:a_pw 8s ease-in-out infinite}\n.tab.on{animation:a_tilt 12s ease-in-out infinite}\n.app:active .badge,.sk:active svg,.mk:active svg,.rk:active{animation-play-state:paused}\n.dk.u svg{animation:a_up 6.4s ease-in-out infinite}.dk.dn svg{animation:a_dn 6.4s ease-in-out infinite}.dk.l svg{animation:a_l 6.4s ease-in-out infinite 1.6s}.dk.r svg{animation:a_r 6.4s ease-in-out infinite 1.6s}\n@keyframes a_grow{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}@keyframes a_shrink{0%,100%{transform:scale(1)}50%{transform:scale(.65)}}.rock .rk:first-child{animation:a_grow 6.4s ease-in-out infinite}.rock .rk:last-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}.g3 .mk.big2:last-child{animation:a_grow 6.4s ease-in-out infinite}.g3 .mk.big2:first-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}\n",
 "space": "\n.scr{background:radial-gradient(50% 30% at 80% 20%,rgba(160,80,255,.35),rgba(160,80,255,0) 70%),radial-gradient(60% 30% at 15% 70%,rgba(40,140,255,.3),rgba(40,140,255,0) 70%),radial-gradient(40% 20% at 60% 90%,rgba(255,80,160,.25),rgba(255,80,160,0) 70%),#05030f;color:#efeaff;font-family:Nunito,system-ui,sans-serif}\n.scr::before{content:'';position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(1px 1px at 10% 15%,#fff,transparent),radial-gradient(1px 1px at 30% 40%,#fff,transparent),radial-gradient(1.5px 1.5px at 70% 10%,#fff,transparent),radial-gradient(1px 1px at 85% 55%,#fff,transparent),radial-gradient(1.5px 1.5px at 50% 70%,#fff,transparent),radial-gradient(1px 1px at 20% 85%,#fff,transparent),radial-gradient(1px 1px at 92% 88%,#fff,transparent),radial-gradient(1px 1px at 60% 30%,#fff,transparent),radial-gradient(1.5px 1.5px at 5% 50%,#fff,transparent),radial-gradient(1px 1px at 40% 95%,#fff,transparent);animation:twk 12s ease-in-out infinite}\n@keyframes twk{0%,100%{opacity:.5}50%{opacity:1}}\n@keyframes orbit{to{transform:rotate(360deg)}}\n@keyframes neb{0%,100%{box-shadow:0 0 0 1px rgba(180,140,255,.5),0 0 16px rgba(140,90,255,.35)}50%{box-shadow:0 0 0 1px rgba(120,200,255,.7),0 0 30px rgba(80,170,255,.55)}}\n.hd,.card,.tabs,.lbl,.apps,.mid,.media,.big,.uni,.pan{position:relative;z-index:1}\n.hi{background:transparent;border:none;box-shadow:none;color:#c9b8ff}\n.card,.app,.rock,.sk,.mk{background:linear-gradient(160deg,rgba(60,40,120,.55),rgba(15,10,40,.75));border:1px solid rgba(180,150,255,.35);color:#efeaff;box-shadow:0 8px 20px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.15)}\n.card{border-radius:20px;animation:neb 20s ease-in-out infinite}\n.app,.mk{border-radius:14px}\n.sk{border-radius:16px}\n.rock{border-radius:999px}\n.di{background:linear-gradient(135deg,#7b4fff,#2a8bff);color:#fff}\n.ampi{background:rgba(123,79,255,.2);color:#d6c8ff}\n.tabs{background:rgba(10,6,30,.7);border:1px solid rgba(180,150,255,.25);border-radius:16px}\n.tab{border-radius:12px;background:transparent;color:#a99bd6}\n.tab.on{color:#fff;background:linear-gradient(135deg,#7b4fff,#2a8bff);box-shadow:0 0 18px rgba(123,79,255,.6)}\n.app.on{box-shadow:0 0 0 2px #b9a6ff,0 0 20px rgba(150,110,255,.6)}\n.dpad{background:radial-gradient(circle at 40% 35%,#3a2a7a,#120a2e 65%,#05030f);border:none;box-shadow:0 0 0 1px rgba(180,150,255,.5),0 0 30px rgba(123,79,255,.4)}\n.dpad::before{content:'';position:absolute;inset:-10px;border-radius:50%;border:1px solid rgba(180,150,255,.35);z-index:-1}\n.dpad::after{content:'';position:absolute;left:50%;top:-14px;width:9px;height:9px;margin-left:-4.5px;border-radius:50%;background:#ffd36a;box-shadow:0 0 10px #ffd36a;transform-origin:4.5px 112px;animation:orbit 30s linear infinite;z-index:1}\n.dk{color:#d6c8ff}\n.ok{background:radial-gradient(circle at 35% 30%,#ffe9a8,#ffb84f 45%,#d0601a);border:none;color:#2a1000;box-shadow:0 0 26px rgba(255,180,80,.6)}\n.rk{color:#efeaff}\n.sk.on{color:#ff8ab5}\n.big{color:#fff;border:none;border-radius:999px;background:linear-gradient(90deg,#7b4fff,#2a8bff,#ff4fa0,#7b4fff);background-size:300% 100%;animation:sbg2 30s linear infinite;box-shadow:0 0 22px rgba(123,79,255,.5)}\n@keyframes sbg2{to{background-position:300% 0}}\n.hi:active,.app:active,.sk:active,.mk:active,.tab:active{transform:scale(.95);box-shadow:0 0 0 2px #b9a6ff,0 0 26px rgba(150,110,255,.8)}\n.rk:active,.dk:active{transform:scale(.86);color:#fff}\n.ok:active{transform:scale(.92);box-shadow:0 0 44px #ffb84f}\n.big:active{transform:scale(.97);animation:none}\n@keyframes a_wob{0%,100%{transform:rotate(0)}25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}\n@keyframes a_pul{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}\n@keyframes a_bnc{0%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}50%{transform:translateY(0)}65%{transform:translateY(-2px)}}\n@keyframes a_spin{to{transform:rotate(360deg)}}\n@keyframes a_flip{0%,100%{transform:rotateY(0)}50%{transform:rotateY(180deg)}}\n@keyframes a_shk{0%,100%{transform:translateX(0)}20%{transform:translateX(-2px)}40%{transform:translateX(2px)}60%{transform:translateX(-2px)}80%{transform:translateX(2px)}}\n@keyframes a_hb{0%,100%{transform:scale(1)}14%{transform:scale(1.2)}28%{transform:scale(1)}42%{transform:scale(1.2)}70%{transform:scale(1)}}\n@keyframes a_flt{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(4deg)}}\n@keyframes a_zoom{0%,80%,100%{transform:scale(1)}90%{transform:scale(1.3) rotate(-8deg)}}\n@keyframes a_eq{0%,100%{transform:scaleY(1)}25%{transform:scaleY(.6)}50%{transform:scaleY(1.25)}75%{transform:scaleY(.8)}}\n@keyframes a_l{0%,100%{transform:translateX(0)}50%{transform:translateX(-5px)}}\n@keyframes a_r{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}\n@keyframes a_up{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}\n@keyframes a_dn{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}\n@keyframes a_back{0%,60%,100%{transform:rotate(0)}75%{transform:rotate(-35deg)}}\n@keyframes a_wave{0%,100%{opacity:1}50%{opacity:.35}}\n@keyframes a_blink{0%,90%,100%{opacity:1}95%{opacity:.2}}\n@keyframes a_pw{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.15);opacity:.75}}\n@keyframes a_tilt{0%,100%{transform:perspective(200px) rotateX(0)}50%{transform:perspective(200px) rotateX(18deg)}}\n.badge,.sk svg,.mk svg,.hi svg,.big svg,.di svg{display:inline-flex}\n.app:nth-child(1) .badge{animation:a_wob 9.6s ease-in-out infinite}\n.app:nth-child(2) .badge{animation:a_hb 8.8s ease-in-out infinite}\n.app:nth-child(3) .badge{animation:a_pul 7.2s ease-in-out infinite}\n.app:nth-child(4) .badge{animation:a_flip 13.6s ease-in-out infinite}\n.app:nth-child(5) .badge{animation:a_bnc 6.4s ease-in-out infinite}\n.app:nth-child(6) .badge{animation:a_spin 16s linear infinite}\n.app:nth-child(7) .badge{animation:a_shk 10.4s ease-in-out infinite}\n.app:nth-child(8) .badge{animation:a_zoom 12s ease-in-out infinite}\n.app:nth-child(9) .badge{animation:a_eq 3.6s ease-in-out infinite;transform-origin:bottom}\n.app:nth-child(10) .badge{animation:a_flt 11.2s ease-in-out infinite}\n.hi:nth-child(2) svg{animation:a_wave 6.4s ease-in-out infinite}\n.hi:nth-child(3) svg{animation:a_spin 24s linear infinite}\n.devs .dev:nth-child(1) .di svg{animation:a_blink 16s linear infinite}\n.devs .dev:nth-child(2) .di svg{animation:a_eq 4.8s ease-in-out infinite}\n.rock .rk:first-child{animation:a_up 7.2s ease-in-out infinite}\n.rock .rk:last-child{animation:a_dn 7.2s ease-in-out infinite 3.6s}\n.side .sk:nth-child(1) svg{animation:a_back 10.4s ease-in-out infinite}\n.side .sk:nth-child(2) svg{animation:a_bnc 8.8s ease-in-out infinite 1.6s}\n.side .sk:nth-child(3) svg{animation:a_shk 11.2s ease-in-out infinite 4s}\n.media .mk:nth-child(1) svg{animation:a_l 5.6s ease-in-out infinite}\n.media .mk:nth-child(2) svg{animation:a_hb 8s ease-in-out infinite}\n.media .mk:nth-child(3) svg{animation:a_r 5.6s ease-in-out infinite}\n.big svg{animation:a_pw 8s ease-in-out infinite}\n.tab.on{animation:a_tilt 12s ease-in-out infinite}\n.app:active .badge,.sk:active svg,.mk:active svg,.rk:active{animation-play-state:paused}\n.dk.u svg{animation:a_up 6.4s ease-in-out infinite}.dk.dn svg{animation:a_dn 6.4s ease-in-out infinite}.dk.l svg{animation:a_l 6.4s ease-in-out infinite 1.6s}.dk.r svg{animation:a_r 6.4s ease-in-out infinite 1.6s}\n@keyframes a_grow{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}@keyframes a_shrink{0%,100%{transform:scale(1)}50%{transform:scale(.65)}}.rock .rk:first-child{animation:a_grow 6.4s ease-in-out infinite}.rock .rk:last-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}.g3 .mk.big2:last-child{animation:a_grow 6.4s ease-in-out infinite}.g3 .mk.big2:first-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}\n",
 "scifi": "\n.scr{background:radial-gradient(70% 40% at 85% 5%,rgba(0,255,200,.28),rgba(0,255,200,0) 70%),radial-gradient(70% 45% at 0% 100%,rgba(140,60,255,.45),rgba(140,60,255,0) 70%),linear-gradient(160deg,#071a2e 0%,#1a0b3d 50%,#04101c 100%);color:#e6fffb;font-family:'Saira Semi Condensed',Nunito,system-ui,sans-serif}\n.scr::before{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(1px 1px at 12% 20%,#fff,transparent),radial-gradient(1px 1px at 40% 8%,#fff,transparent),radial-gradient(1.5px 1.5px at 78% 32%,#fff,transparent),radial-gradient(1px 1px at 22% 62%,#fff,transparent),radial-gradient(1px 1px at 90% 72%,#fff,transparent),radial-gradient(1.5px 1.5px at 55% 88%,#fff,transparent),conic-gradient(from 0deg at 85% 5%,rgba(0,255,200,0) 0deg,rgba(0,255,200,.08) 20deg,rgba(0,255,200,0) 40deg);animation:sfrot 60s linear infinite}\n@keyframes sfrot{0%,100%{opacity:.6}50%{opacity:1}}\n@keyframes sfring{to{transform:rotate(360deg)}}\n@keyframes sfp{0%,100%{box-shadow:0 0 0 1px rgba(0,255,200,.45),0 0 12px rgba(0,255,200,.25),inset 0 0 14px rgba(140,60,255,.2)}50%{box-shadow:0 0 0 1px rgba(170,110,255,.8),0 0 22px rgba(170,110,255,.5),inset 0 0 18px rgba(0,255,200,.25)}}\n.hd,.card,.tabs,.lbl,.apps,.mid,.media,.big,.uni,.pan,.topw,.bodyw{position:relative;z-index:1}\n.ttl{letter-spacing:.06em;text-transform:uppercase;background:linear-gradient(90deg,#00ffc8,#b98aff);-webkit-background-clip:text;background-clip:text;color:transparent}\n.hi{background:transparent;border:none;box-shadow:none;color:#00ffc8}\n.card,.app,.rock,.sk,.mk{background:linear-gradient(160deg,rgba(0,255,200,.10),rgba(120,60,255,.12) 60%,rgba(4,16,28,.6));border:none;color:#e6fffb;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);animation:sfp 16s ease-in-out infinite}\n.card{clip-path:polygon(16px 0,100% 0,100% calc(100% - 16px),calc(100% - 16px) 100%,0 100%,0 16px);animation:none;box-shadow:0 0 0 1px rgba(0,255,200,.5),inset 0 0 24px rgba(140,60,255,.25)}\n.app:nth-child(even),.sk:nth-child(2),.mk:nth-child(2n){animation-delay:8s}\n.rock{clip-path:none;border-radius:16px}\n.di{background:linear-gradient(135deg,#00ffc8,#8a4bff);color:#04101c}\n.ampi{background:rgba(0,255,200,.12);color:#00ffc8;border:1px solid rgba(0,255,200,.45);border-radius:4px}\n.lbl{color:#00ffc8;text-transform:uppercase;letter-spacing:.16em;font-size:11px}\n.tabs{background:rgba(4,16,28,.7);border:1px solid rgba(0,255,200,.3);border-radius:6px}\n.tab{border-radius:4px;background:transparent;color:#9ab8c8;text-transform:uppercase;letter-spacing:.08em;font-size:12px}\n.tab.on{color:#04101c;background:linear-gradient(90deg,#00ffc8,#b98aff);box-shadow:0 0 16px rgba(0,255,200,.5)}\n.app.on{box-shadow:0 0 0 2px #00ffc8,0 0 22px rgba(0,255,200,.6)!important;animation:none}\n.dpad{background:radial-gradient(circle at 50% 50%,rgba(20,40,70,.9),rgba(4,10,20,.95) 70%);border:none;box-shadow:0 0 0 1px rgba(0,255,200,.6),0 0 30px rgba(0,255,200,.25),inset 0 0 30px rgba(140,60,255,.3)}\n.dpad::before{content:'';position:absolute;inset:-10px;border-radius:50%;background:conic-gradient(#00ffc8 0 40deg,transparent 40deg 90deg,#b98aff 90deg 130deg,transparent 130deg 180deg,#00ffc8 180deg 220deg,transparent 220deg 270deg,#b98aff 270deg 310deg,transparent 310deg);-webkit-mask:radial-gradient(circle,transparent 104px,#000 105px,#000 108px,transparent 109px);mask:radial-gradient(circle,transparent 104px,#000 105px,#000 108px,transparent 109px);z-index:-1;animation:sfring 40s linear infinite}\n.dk{color:#00ffc8;filter:drop-shadow(0 0 6px #00ffc8)}\n.ok{background:radial-gradient(circle at 50% 35%,#b98aff,#5a24d6 70%);border:2px solid #00ffc8;color:#fff;letter-spacing:.06em;box-shadow:0 0 24px rgba(140,60,255,.7)}\n.rk{color:#e6fffb}\n.sk.on{color:#ff6b9a}\n.big{color:#04101c;border:none;border-radius:6px;background:linear-gradient(90deg,#00ffc8,#b98aff,#00ffc8);background-size:200% 100%;animation:sfbg 20s linear infinite;text-transform:uppercase;letter-spacing:.08em;box-shadow:0 0 24px rgba(0,255,200,.45)}\n@keyframes sfbg{to{background-position:200% 0}}\n.qp{border-radius:6px;background:linear-gradient(90deg,#00ffc8,#00b38c);color:#04101c}\n.qp.on{background:linear-gradient(90deg,#ff4f8a,#b98aff);color:#fff}\n.hi:active,.app:active,.sk:active,.mk:active,.tab:active{transform:scale(.95);animation:none;box-shadow:0 0 0 2px #00ffc8,0 0 30px #00ffc8,inset 0 0 20px rgba(0,255,200,.5)}\n.rk:active,.dk:active{transform:scale(.86);color:#fff}\n.ok:active{transform:scale(.92);box-shadow:0 0 44px #b98aff}\n.big:active{transform:scale(.97)}\n@keyframes a_wob{0%,100%{transform:rotate(0)}25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}\n@keyframes a_pul{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}\n@keyframes a_bnc{0%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}50%{transform:translateY(0)}65%{transform:translateY(-2px)}}\n@keyframes a_spin{to{transform:rotate(360deg)}}\n@keyframes a_flip{0%,100%{transform:rotateY(0)}50%{transform:rotateY(180deg)}}\n@keyframes a_shk{0%,100%{transform:translateX(0)}20%{transform:translateX(-2px)}40%{transform:translateX(2px)}60%{transform:translateX(-2px)}80%{transform:translateX(2px)}}\n@keyframes a_hb{0%,100%{transform:scale(1)}14%{transform:scale(1.2)}28%{transform:scale(1)}42%{transform:scale(1.2)}70%{transform:scale(1)}}\n@keyframes a_flt{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(4deg)}}\n@keyframes a_zoom{0%,80%,100%{transform:scale(1)}90%{transform:scale(1.3) rotate(-8deg)}}\n@keyframes a_eq{0%,100%{transform:scaleY(1)}25%{transform:scaleY(.6)}50%{transform:scaleY(1.25)}75%{transform:scaleY(.8)}}\n@keyframes a_l{0%,100%{transform:translateX(0)}50%{transform:translateX(-5px)}}\n@keyframes a_r{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}\n@keyframes a_up{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}\n@keyframes a_dn{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}\n@keyframes a_back{0%,60%,100%{transform:rotate(0)}75%{transform:rotate(-35deg)}}\n@keyframes a_wave{0%,100%{opacity:1}50%{opacity:.35}}\n@keyframes a_blink{0%,90%,100%{opacity:1}95%{opacity:.2}}\n@keyframes a_pw{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.15);opacity:.75}}\n@keyframes a_tilt{0%,100%{transform:perspective(200px) rotateX(0)}50%{transform:perspective(200px) rotateX(18deg)}}\n.badge,.sk svg,.mk svg,.hi svg,.big svg,.di svg{display:inline-flex}\n.app:nth-child(1) .badge{animation:a_wob 9.6s ease-in-out infinite}\n.app:nth-child(2) .badge{animation:a_hb 8.8s ease-in-out infinite}\n.app:nth-child(3) .badge{animation:a_pul 7.2s ease-in-out infinite}\n.app:nth-child(4) .badge{animation:a_flip 13.6s ease-in-out infinite}\n.app:nth-child(5) .badge{animation:a_bnc 6.4s ease-in-out infinite}\n.app:nth-child(6) .badge{animation:a_spin 16s linear infinite}\n.app:nth-child(7) .badge{animation:a_shk 10.4s ease-in-out infinite}\n.app:nth-child(8) .badge{animation:a_zoom 12s ease-in-out infinite}\n.app:nth-child(9) .badge{animation:a_eq 3.6s ease-in-out infinite;transform-origin:bottom}\n.app:nth-child(10) .badge{animation:a_flt 11.2s ease-in-out infinite}\n.hi:nth-child(2) svg{animation:a_wave 6.4s ease-in-out infinite}\n.hi:nth-child(3) svg{animation:a_spin 24s linear infinite}\n.devs .dev:nth-child(1) .di svg{animation:a_blink 16s linear infinite}\n.devs .dev:nth-child(2) .di svg{animation:a_eq 4.8s ease-in-out infinite}\n.rock .rk:first-child{animation:a_up 7.2s ease-in-out infinite}\n.rock .rk:last-child{animation:a_dn 7.2s ease-in-out infinite 3.6s}\n.side .sk:nth-child(1) svg{animation:a_back 10.4s ease-in-out infinite}\n.side .sk:nth-child(2) svg{animation:a_bnc 8.8s ease-in-out infinite 1.6s}\n.side .sk:nth-child(3) svg{animation:a_shk 11.2s ease-in-out infinite 4s}\n.media .mk:nth-child(1) svg{animation:a_l 5.6s ease-in-out infinite}\n.media .mk:nth-child(2) svg{animation:a_hb 8s ease-in-out infinite}\n.media .mk:nth-child(3) svg{animation:a_r 5.6s ease-in-out infinite}\n.big svg{animation:a_pw 8s ease-in-out infinite}\n.tab.on{animation:a_tilt 12s ease-in-out infinite}\n.app:active .badge,.sk:active svg,.mk:active svg,.rk:active{animation-play-state:paused}\n.dk.u svg{animation:a_up 6.4s ease-in-out infinite}.dk.dn svg{animation:a_dn 6.4s ease-in-out infinite}.dk.l svg{animation:a_l 6.4s ease-in-out infinite 1.6s}.dk.r svg{animation:a_r 6.4s ease-in-out infinite 1.6s}\n@keyframes a_grow{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}@keyframes a_shrink{0%,100%{transform:scale(1)}50%{transform:scale(.65)}}.rock .rk:first-child{animation:a_grow 6.4s ease-in-out infinite}.rock .rk:last-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}.g3 .mk.big2:last-child{animation:a_grow 6.4s ease-in-out infinite}.g3 .mk.big2:first-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}\n",
 "robot": "\n.scr{background:radial-gradient(80% 40% at 50% 0%,rgba(255,255,255,.35),rgba(255,255,255,0) 70%),linear-gradient(165deg,#c9d3df 0%,#8b9bb0 45%,#46566b 75%,#2a3442 100%);color:#10161f;font-family:'Saira Semi Condensed',Nunito,system-ui,sans-serif}\n.scr::before{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,rgba(0,0,0,.12) 0 1px,transparent 1px) 0 0/48px 100%,linear-gradient(0deg,rgba(0,0,0,.12) 0 1px,transparent 1px) 0 0/100% 48px,radial-gradient(circle at 24px 24px,rgba(0,0,0,.25) 0 2px,transparent 3px) 0 0/48px 48px;opacity:.6}\n@keyframes rbeye{0%,44%,56%,100%{transform:scaleY(1)}50%{transform:scaleY(.08)}}\n@keyframes rbscan{0%,100%{transform:translateX(-28px)}50%{transform:translateX(28px)}}\n@keyframes rbled{0%,100%{box-shadow:0 0 0 2px #2a3442,0 0 0 transparent,inset 0 1px 0 rgba(255,255,255,.6)}50%{box-shadow:0 0 0 2px #ff8a1f,0 0 16px rgba(255,138,31,.6),inset 0 1px 0 rgba(255,255,255,.6)}}\n.hd,.card,.tabs,.lbl,.apps,.mid,.media,.big,.uni,.pan,.topw,.bodyw{position:relative;z-index:1}\n.ttl{color:#10161f;letter-spacing:.04em;text-shadow:0 1px 0 rgba(255,255,255,.6)}\n.hi{background:transparent;border:none;box-shadow:none;color:#10161f}\n.card,.app,.rock,.sk,.mk{background:linear-gradient(180deg,#eef2f6 0%,#c3ccd8 55%,#a2adbc 100%);border:1px solid #5f6d80;color:#10161f;box-shadow:0 6px 0 #4a576a,0 10px 16px rgba(0,0,0,.35),inset 0 1px 0 #fff,inset 0 -2px 0 rgba(0,0,0,.15)}\n.card{border-radius:18px;background:linear-gradient(180deg,#1b2430,#0e141c);color:#d8f3ff;border:2px solid #5f6d80;box-shadow:0 0 0 3px #c3ccd8,0 10px 20px rgba(0,0,0,.4),inset 0 0 22px rgba(0,190,255,.15)}\n.card .st{color:#8fb2c4}\n.app,.mk{border-radius:12px}\n.sk{border-radius:14px}\n.rock{border-radius:999px}\n.di{background:#0e141c;color:#3fd2ff;box-shadow:inset 0 0 0 1px #3fd2ff,0 0 10px rgba(63,210,255,.4)}\n.ampi{background:#0e141c;color:#3fd2ff;border:1px solid #3fd2ff;font-family:'Courier New',monospace}\n.lbl{color:#10161f;text-transform:uppercase;letter-spacing:.14em;font-size:11px}\n.tabs{background:#2a3442;border:2px solid #1b2430;border-radius:14px;box-shadow:inset 0 2px 6px rgba(0,0,0,.6)}\n.tab{border-radius:10px;background:transparent;color:#b7c4d3}\n.tab.on{color:#10161f;background:linear-gradient(180deg,#ffb55a,#ff8a1f);box-shadow:0 3px 0 #b35a0a,0 0 14px rgba(255,138,31,.55)}\n.app.on{animation:rbled 8s ease-in-out infinite}\n.dpad{background:radial-gradient(circle at 50% 35%,#eef2f6,#a2adbc 70%,#6b788b);border:6px solid #2a3442;box-shadow:0 0 0 3px #c3ccd8,0 14px 26px rgba(0,0,0,.45)}\n.dpad::before{content:'';position:absolute;inset:40px;border-radius:50%;background:#0e141c;box-shadow:inset 0 0 18px rgba(0,190,255,.35);z-index:1}\n.dpad::after{content:'';position:absolute;left:76px;top:94px;width:44px;height:8px;border-radius:4px;background:#3fd2ff;box-shadow:0 0 12px #3fd2ff,0 0 24px #3fd2ff;z-index:3;pointer-events:none;animation:rbscan 12s ease-in-out infinite}\n.dk{color:#10161f}\n.ok{background:transparent;border:none;color:transparent;box-shadow:none;z-index:4}\n.ok:active{background:radial-gradient(circle,rgba(63,210,255,.4),transparent 70%)}\n.di svg{animation:rbeye 10s ease-in-out infinite}\n.rk{color:#10161f}\n.vl{color:#2a3442}\n.sk.on{color:#d1301c}\n.big{color:#10161f;border:none;border-radius:14px;background:linear-gradient(180deg,#ffb55a,#ff8a1f);box-shadow:0 6px 0 #b35a0a,0 10px 18px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.6);font-weight:800;letter-spacing:.06em;text-transform:uppercase}\n.qp{border-radius:10px;background:linear-gradient(180deg,#5ee28f,#1f9d55);box-shadow:0 3px 0 #136536}\n.qp.on{background:linear-gradient(180deg,#ff6b55,#d1301c);box-shadow:0 3px 0 #7d1c10}\n.hi:active,.app:active,.sk:active,.mk:active,.tab:active{transform:translateY(5px);box-shadow:0 1px 0 #4a576a,inset 0 2px 6px rgba(0,0,0,.3)}\n.rk:active,.dk:active{transform:scale(.86)}\n.big:active{transform:translateY(5px);box-shadow:0 1px 0 #b35a0a,inset 0 3px 8px rgba(0,0,0,.3)}\n@keyframes a_wob{0%,100%{transform:rotate(0)}25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}\n@keyframes a_pul{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}\n@keyframes a_bnc{0%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}50%{transform:translateY(0)}65%{transform:translateY(-2px)}}\n@keyframes a_spin{to{transform:rotate(360deg)}}\n@keyframes a_flip{0%,100%{transform:rotateY(0)}50%{transform:rotateY(180deg)}}\n@keyframes a_shk{0%,100%{transform:translateX(0)}20%{transform:translateX(-2px)}40%{transform:translateX(2px)}60%{transform:translateX(-2px)}80%{transform:translateX(2px)}}\n@keyframes a_hb{0%,100%{transform:scale(1)}14%{transform:scale(1.2)}28%{transform:scale(1)}42%{transform:scale(1.2)}70%{transform:scale(1)}}\n@keyframes a_flt{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(4deg)}}\n@keyframes a_zoom{0%,80%,100%{transform:scale(1)}90%{transform:scale(1.3) rotate(-8deg)}}\n@keyframes a_eq{0%,100%{transform:scaleY(1)}25%{transform:scaleY(.6)}50%{transform:scaleY(1.25)}75%{transform:scaleY(.8)}}\n@keyframes a_l{0%,100%{transform:translateX(0)}50%{transform:translateX(-5px)}}\n@keyframes a_r{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}\n@keyframes a_up{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}\n@keyframes a_dn{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}\n@keyframes a_back{0%,60%,100%{transform:rotate(0)}75%{transform:rotate(-35deg)}}\n@keyframes a_wave{0%,100%{opacity:1}50%{opacity:.35}}\n@keyframes a_blink{0%,90%,100%{opacity:1}95%{opacity:.2}}\n@keyframes a_pw{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.15);opacity:.75}}\n@keyframes a_tilt{0%,100%{transform:perspective(200px) rotateX(0)}50%{transform:perspective(200px) rotateX(18deg)}}\n.badge,.sk svg,.mk svg,.hi svg,.big svg,.di svg{display:inline-flex}\n.app:nth-child(1) .badge{animation:a_wob 9.6s ease-in-out infinite}\n.app:nth-child(2) .badge{animation:a_hb 8.8s ease-in-out infinite}\n.app:nth-child(3) .badge{animation:a_pul 7.2s ease-in-out infinite}\n.app:nth-child(4) .badge{animation:a_flip 13.6s ease-in-out infinite}\n.app:nth-child(5) .badge{animation:a_bnc 6.4s ease-in-out infinite}\n.app:nth-child(6) .badge{animation:a_spin 16s linear infinite}\n.app:nth-child(7) .badge{animation:a_shk 10.4s ease-in-out infinite}\n.app:nth-child(8) .badge{animation:a_zoom 12s ease-in-out infinite}\n.app:nth-child(9) .badge{animation:a_eq 3.6s ease-in-out infinite;transform-origin:bottom}\n.app:nth-child(10) .badge{animation:a_flt 11.2s ease-in-out infinite}\n.hi:nth-child(2) svg{animation:a_wave 6.4s ease-in-out infinite}\n.hi:nth-child(3) svg{animation:a_spin 24s linear infinite}\n.devs .dev:nth-child(1) .di svg{animation:a_blink 16s linear infinite}\n.devs .dev:nth-child(2) .di svg{animation:a_eq 4.8s ease-in-out infinite}\n.rock .rk:first-child{animation:a_up 7.2s ease-in-out infinite}\n.rock .rk:last-child{animation:a_dn 7.2s ease-in-out infinite 3.6s}\n.side .sk:nth-child(1) svg{animation:a_back 10.4s ease-in-out infinite}\n.side .sk:nth-child(2) svg{animation:a_bnc 8.8s ease-in-out infinite 1.6s}\n.side .sk:nth-child(3) svg{animation:a_shk 11.2s ease-in-out infinite 4s}\n.media .mk:nth-child(1) svg{animation:a_l 5.6s ease-in-out infinite}\n.media .mk:nth-child(2) svg{animation:a_hb 8s ease-in-out infinite}\n.media .mk:nth-child(3) svg{animation:a_r 5.6s ease-in-out infinite}\n.big svg{animation:a_pw 8s ease-in-out infinite}\n.tab.on{animation:a_tilt 12s ease-in-out infinite}\n.app:active .badge,.sk:active svg,.mk:active svg,.rk:active{animation-play-state:paused}\n.dk.u svg{animation:a_up 6.4s ease-in-out infinite}.dk.dn svg{animation:a_dn 6.4s ease-in-out infinite}.dk.l svg{animation:a_l 6.4s ease-in-out infinite 1.6s}.dk.r svg{animation:a_r 6.4s ease-in-out infinite 1.6s}\n@keyframes a_grow{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}@keyframes a_shrink{0%,100%{transform:scale(1)}50%{transform:scale(.65)}}.rock .rk:first-child{animation:a_grow 6.4s ease-in-out infinite}.rock .rk:last-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}.g3 .mk.big2:last-child{animation:a_grow 6.4s ease-in-out infinite}.g3 .mk.big2:first-child{animation:a_shrink 6.4s ease-in-out infinite 3.2s}\n"
};
const THEME_LIST = [["cream", "Krem"], ["neon", "Niebieski neon"], ["arctic", "Arctic"], ["chrome", "Czarny chrom"], ["steam", "Mechaniczny"], ["wood", "Drewno i mosiądz"], ["synth", "Synthwave"], ["graphite", "Grafit minimal"], ["holo", "Hologram"], ["car", "Samochodowy"], ["forest", "Leśny"], ["ocean", "Ocean"], ["space", "Kosmos"], ["scifi", "Sci-Fi"], ["robot", "Robot"]];
const LS_KEY = 'piloty-card-theme';
const LINKS_KEY = 'piloty-links';
const pickDefaultSource = (list) => list.find((x) => /^pc$/i.test(x)) || list.find((x) => /^hdmi ?1$/i.test(x)) || list.find((x) => /blu|bd/i.test(x)) || list.find((x) => /hdmi/i.test(x));
const UD_KEY = 'piloty-card';

const mk = (pkg) => `market://launch?id=${pkg}`;
const DEFAULT_APPS = [
  { name: 'Apple TV', short: 'tv', color: '#1c1c1e', app_id: 'com.apple.atve.androidtv.appletv', activity: 'https://tv.apple.com' },
  { name: 'Netflix', short: 'N', color: '#e50914', app_id: 'com.netflix.ninja', activity: 'https://www.netflix.com/title' },
  { name: 'YouTube', short: '▶', color: '#ff0033', app_id: 'com.google.android.youtube.tv', activity: 'https://www.youtube.com' },
  { name: 'Prime', short: 'pv', color: '#1a98ff', app_id: 'com.amazon.amazonvideo.livingroom', activity: 'https://app.primevideo.com' },
  { name: 'Player', short: 'P', color: '#7b2ff7', app_id: 'pl.tvn.player.tv', activity: mk('pl.tvn.player.tv') },
  { name: 'HBO Max', short: 'H', color: '#5b2bdb', app_id: 'com.wbd.stream', activity: 'https://play.hbomax.com' },
  { name: 'Polsat Go', short: 'PG', color: '#e2001a', app_id: 'pl.cyfrowypolsat.cpgo', activity: 'https://polsatboxgo.pl/wideo' },
  { name: 'Disney+', short: 'D+', color: '#0b3d91', app_id: 'com.disney.disneyplus', activity: 'https://www.disneyplus.com/home' },
  { name: 'Spotify', short: '♫', color: '#1db954', app_id: 'com.spotify.tv.android', activity: 'spotify://' },
  { name: 'HDMI 1', short: '⇥', color: '#5a6270', command: 'TV_INPUT_HDMI_1' }
];

const OFF = ['off', 'unavailable', 'unknown', 'standby'];

/* Szuka TV (Android TV Remote) i amplitunera (YNCA) wśród encji HA. */
const detect = (st) => {
  const ids = Object.keys(st || {});
  const out = {};
  const mps = ids.filter((e) => e.indexOf('media_player.') === 0);
  const tvs = mps.filter((e) => (st[e].attributes || {}).device_class === 'tv');
  for (const p of tvs) {
    const r = `remote.${p.split('.')[1]}`;
    if (st[r]) { out.tv_remote = r; out.tv_player = p; break; }
  }
  if (!out.tv_remote) {
    const r = ids.find((e) => e.indexOf('remote.') === 0 && /tv|google|android/i.test(e) && !/ampl|yamaha|rx_v|ynca/i.test(e));
    if (r) { out.tv_remote = r; const p = `media_player.${r.split('.')[1]}`; if (st[p]) out.tv_player = p; }
  }
  const amps = mps.filter((e) => (st[e].attributes || {}).device_class === 'receiver');
  const amp = amps.find((e) => ((st[e].attributes || {}).source_list || []).length) || amps[0];
  if (amp) {
    out.amp = amp;
    const o = amp.split('.')[1];
    if (st[`remote.${o}`]) out.amp_remote = `remote.${o}`;
    else { const r = ids.find((e) => e.indexOf(`remote.${o}`) === 0); if (r) out.amp_remote = r; }
    const v = ids.find((e) => e.indexOf(`number.${o}`) === 0 && /volume/i.test(e));
    if (v) out.amp_volume_db = v;
  }
  return out;
};
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const SV = (d, w = 20) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const SF = (d) => `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${d}</svg>`;
const I = {
  back: SV('<path d="M9 14L4 9l5-5"></path><path d="M4 9h11a5 5 0 010 10h-3"></path>'),
  home: SV('<path d="M3 11l9-7 9 7"></path><path d="M5 10v10h14V10"></path>'),
  mute: SV('<path d="M11 5L6 9H3v6h3l5 4V5z"></path><path d="M22 9l-6 6M16 9l6 6"></path>'),
  power: SV('<path d="M12 3v9"></path><path d="M6.3 7.3a8 8 0 1011.4 0"></path>', 22),
  cast: SV('<path d="M3 8V6a2 2 0 012-2h14a2 2 0 012 2v12a2 2 0 01-2 2h-6"></path><path d="M3 12a8 8 0 018 8M3 16a4 4 0 014 4"></path>'),
  gear: SV('<circle cx="12" cy="12" r="3"></circle><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"></path>'),
  close: SV('<path d="M6 6l12 12M18 6L6 18"></path>'),
  kb: SV('<rect x="2" y="6" width="20" height="12" rx="2"></rect><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"></path>'),
  tv: SV('<rect x="2" y="4" width="20" height="13" rx="2"></rect><path d="M8 21h8M12 17v4"></path>'),
  amp: SV('<rect x="2" y="7" width="20" height="10" rx="2"></rect><circle cx="17" cy="12" r="2.5"></circle><path d="M5 11h5M5 13.5h3"></path>'),
  rew: SF('<path d="M11 6L3 12l8 6V6zm10 0l-8 6 8 6V6z"></path>'),
  ff: SF('<path d="M13 6l8 6-8 6V6zM3 6l8 6-8 6V6z"></path>'),
  pp: SF('<path d="M5 5l8 7-8 7V5zm10 0h2.5v14H15zm4 0h2.5v14H19z"></path>'),
  stop: SF('<rect x="6" y="6" width="12" height="12" rx="1.5"></rect>'),
  rec: SF('<circle cx="12" cy="12" r="6"></circle>'),
  prev: SF('<path d="M6 5h2v14H6zM20 5l-10 7 10 7V5z"></path>'),
  next: SF('<path d="M16 5h2v14h-2zM4 5l10 7-10 7V5z"></path>')
};
const arrow = (p) => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="${p}"></path></svg>`;

const EXTRA = `
:host{display:block}
.scr{width:100%;max-width:440px;height:auto;min-height:0;margin:0 auto;padding:18px 14px;border-radius:30px}
.uni,.pan{flex:none;overflow:visible;margin:0;padding:0}
.big{margin-top:4px}
.tex{width:100%;height:100%}
.topw{display:flex;flex-direction:column;gap:12px;position:relative;z-index:6}
.bodyw{display:flex;flex-direction:column;gap:12px;position:relative;z-index:1}
.ov .scr.inmod{height:100vh;height:100dvh;max-height:100dvh;min-height:0;overflow:hidden}
.ov .scr.inmod .bodyw{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;margin:0 -10px;padding:2px 10px 24px}
.ov{overflow:hidden}
@media (min-width:700px){.ov .scr.inmod{height:92vh;max-height:92vh}}
.tile{cursor:pointer}
.kbb{width:100%;gap:8px}
.kbp{display:flex;flex-direction:column;gap:8px}
.kbin{width:100%;box-sizing:border-box;height:48px;border-radius:14px;border:2px solid currentColor;padding:0 14px;font:700 16px/1 inherit;font-family:inherit;background:rgba(255,255,255,.92);color:#111}
.kbr{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.kbr .mk{height:44px;font-size:12px;font-weight:800}
button{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.qsp{flex:1}
.ttl{flex:none!important}
.qp{display:flex;align-items:center;gap:6px;height:38px;padding:0 14px;border-radius:999px;font:800 12px/1 inherit;font-family:inherit;color:#fff;background:linear-gradient(180deg,#3fb56d,#23894b);box-shadow:0 4px 12px rgba(35,137,75,.45),inset 0 1px 0 rgba(255,255,255,.35);transition:transform .08s}
.qp svg{width:16px;height:16px}
.qp.on{background:linear-gradient(180deg,#ff5d5d,#c62828);box-shadow:0 4px 12px rgba(198,40,40,.45),inset 0 1px 0 rgba(255,255,255,.35)}
.qp:active{transform:scale(.92)}
.tile .scr{padding:14px;gap:10px}
.tile .card{cursor:pointer}
.ov{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center;overflow-y:auto;-webkit-overflow-scrolling:touch}
.ov .scr{border-radius:30px 30px 0 0;max-width:460px;min-height:92vh;padding-bottom:28px}
@media (min-width:700px){.ov{align-items:center;padding:24px}.ov .scr{border-radius:30px;min-height:0}}
.x{width:44px;height:44px;border-radius:14px;display:flex;align-items:center;justify-content:center}
.tm{position:absolute;right:12px;top:62px;z-index:30;width:260px;background:#ffffff;color:#1d1d1f;border-radius:18px;padding:12px;box-shadow:0 14px 40px rgba(0,0,0,.45);display:flex;flex-direction:column;gap:6px;font-family:Nunito,system-ui,sans-serif}
.tm h4{margin:2px 4px 4px;font-size:13px;font-weight:800;color:#555}
.tr{display:flex;align-items:center;gap:6px}
.tr span{flex:1;font-size:14px;font-weight:700}
.tb{all:unset;cursor:pointer;font-size:11px;font-weight:800;padding:8px 9px;border-radius:9px;background:#f0f0f3;color:#333}
.tb.on{background:#1d1d1f;color:#fff}
.tclr{all:unset;cursor:pointer;text-align:center;font-size:12px;font-weight:700;padding:9px;border-radius:10px;background:#f6e9e9;color:#a1262a;margin-top:4px}
.tinfo{font-size:11px;color:#777;margin:2px 4px}
.mk small{font-size:9px;opacity:.75;font-weight:700}
.pan .mk{line-height:1.1;text-align:center}
.err{position:relative;z-index:5;background:#fff1f1;color:#9b1c1c;border:1px solid #f3b4b4;border-radius:12px;padding:10px 12px;font:600 12px/1.45 Nunito,system-ui,sans-serif;word-break:break-word}
.err small{font-weight:600;color:#7a3a3a}
`;

const loadFont = () => {
  if (document.getElementById('piloty-font')) return;
  const l = document.createElement('link');
  l.id = 'piloty-font';
  l.rel = 'stylesheet';
  l.href = 'https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800&family=Saira+Semi+Condensed:wght@500;600;700&display=swap';
  document.head.appendChild(l);
};

class PilotyCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._tab = 'uni';
    this._open = false;
    this._menu = false;
    this._key = '';
    this.shadowRoot.addEventListener('click', (e) => {
      const b = e.target.closest('[data-a]');
      if (!b) return;
      e.stopPropagation();
      if (this._held) { this._held = false; return; }
      this._act(b.dataset.a, b.dataset.v);
    });
    // Przytrzymanie: głośność, kanały i strzałki powtarzają się same.
    const REPEAT = (a, v) => a === 'volup' || a === 'voldown'
      || (a === 'tv' && /^(CHANNEL_UP|CHANNEL_DOWN|DPAD_UP|DPAD_DOWN|DPAD_LEFT|DPAD_RIGHT|MEDIA_REWIND|MEDIA_FAST_FORWARD)$/.test(v || ''))
      || (a === 'ampr' && /^(up|down|left|right)$/.test(v || ''));
    const stop = () => { clearTimeout(this._holdT); clearInterval(this._holdI); this._holdT = null; this._holdI = null; };
    this.shadowRoot.addEventListener('pointerdown', (e) => {
      const b = e.target.closest('[data-a]');
      if (!b || !REPEAT(b.dataset.a, b.dataset.v)) return;
      const a = b.dataset.a; const v = b.dataset.v;
      stop();
      this._held = false;
      this._holdT = setTimeout(() => {
        this._held = true;
        this._act(a, v);
        this._holdI = setInterval(() => this._act(a, v), 220);
      }, 400);
    });
    ['pointerup', 'pointercancel'].forEach((ev) => window.addEventListener(ev, stop));
    this.shadowRoot.addEventListener('input', (e) => { if (e.target.classList && e.target.classList.contains('kbin')) this._kbText = e.target.value; });
    this.shadowRoot.addEventListener('keydown', (e) => {
      if (e.target.classList && e.target.classList.contains('kbin') && e.key === 'Enter') { e.preventDefault(); this._act('kbenter'); }
    });
    this.shadowRoot.addEventListener('contextmenu', (e) => { if (e.target.closest('[data-a]')) e.preventDefault(); });
  }

  static getStubConfig(hass) {
    const d = hass ? detect(hass.states) : {};
    return Object.assign({ mode: 'tile', room: 'Salon' }, d);
  }

  setConfig(config) {
    this._cfg = Object.assign({}, config || {});
    this._c = Object.assign({ room: 'Salon', mode: 'tile', amp_source: 'HDMI1', theme: 'cream' }, this._cfg);
    this._apps = Array.isArray(this._cfg.apps) && this._cfg.apps.length ? this._cfg.apps : DEFAULT_APPS;
    this._key = '';
    if (this._hass) { this._resolveCfg(); this._render(true); }
  }

  getCardSize() { return this._c && this._c.mode === 'card' ? 14 : 3; }

  set hass(h) {
    const first = !this._hass;
    this._hass = h;
    this._resolveCfg();
    if (first) {
      loadFont(); this._loadTheme(); this._loadLinks();
      window.addEventListener('piloty-links-changed', (e) => { this._links = (e.detail || {}); });
    }
    this._render(false);
  }

  _resolveCfg() {
    const st = this._hass.states;
    const d = detect(st);
    const c = Object.assign({ room: 'Salon', mode: 'tile', amp_source: 'HDMI1', theme: 'cream' }, this._cfg);
    ['tv_remote', 'tv_player', 'amp', 'amp_remote', 'amp_volume_db'].forEach((k) => {
      if ((!c[k] || !st[c[k]]) && d[k]) c[k] = d[k];
    });
    if (c.amp && st[c.amp] && !this._cfg.amp_source) {
      const list = st[c.amp].attributes.source_list || [];
      if (!list.includes(c.amp_source)) {
        const hit = pickDefaultSource(list);
        if (hit) c.amp_source = hit;
      }
    }
    this._c = c;
  }

  /* ---------- motyw: konto + urządzenie ---------- */
  async _loadTheme() {
    try { this._devTheme = localStorage.getItem(LS_KEY); } catch (e) { this._devTheme = null; }
    try {
      const r = await this._hass.callWS({ type: 'frontend/get_user_data', key: UD_KEY });
      this._userTheme = r && r.value && r.value.theme ? r.value.theme : null;
    } catch (e) { this._userTheme = null; }
    this._render(true);
  }

  _theme() {
    const t = this._devTheme || this._userTheme || this._c.theme || 'cream';
    return THEMES[t] ? t : 'cream';
  }

  async _setTheme(t, deviceOnly) {
    if (deviceOnly) {
      try { localStorage.setItem(LS_KEY, t); } catch (e) { /* brak dostępu */ }
      this._devTheme = t;
    } else {
      this._userTheme = t;
      try { localStorage.removeItem(LS_KEY); } catch (e) { /* brak dostępu */ }
      this._devTheme = null;
      try { await this._hass.callWS({ type: 'frontend/set_user_data', key: UD_KEY, value: { theme: t } }); } catch (e) { /* zapis się nie udał */ }
    }
    this._menu = false;
    this._render(true);
  }

  _clearDevice() {
    try { localStorage.removeItem(LS_KEY); } catch (e) { /* brak dostępu */ }
    this._devTheme = null;
    this._menu = false;
    this._render(true);
  }

  /* ---------- stan urządzeń ---------- */
  _st(id) { return id && this._hass ? this._hass.states[id] : undefined; }

  _model() {
    const c = this._c;
    const tvp = this._st(c.tv_player);
    const tvr = this._st(c.tv_remote);
    const amp = this._st(c.amp);
    const tvOn = !!(tvr ? !OFF.includes(tvr.state) : (tvp && !OFF.includes(tvp.state)));
    const ampOn = !!(amp && !OFF.includes(amp.state));
    const a = (amp && amp.attributes) || {};
    const appId = tvp && tvp.attributes ? (tvp.attributes.app_id || '') : '';
    const appName = tvp && tvp.attributes ? (tvp.attributes.app_name || '') : '';
    let cur = -1;
    this._apps.forEach((ap, i) => {
      const ovA = ((this._links || {})[ap.name] || {}).activity;
      const id = (ovA && ovA.indexOf(':') < 0 ? ovA : '') || ap.app_id || (ap.activity && ap.activity.indexOf(':') < 0 ? ap.activity : '');
      if (cur < 0 && id && appId && (id === appId || appId.indexOf(id) === 0)) cur = i;
    });
    if (cur < 0 && appName) cur = this._apps.findIndex((ap) => ap.name.toLowerCase() === appName.toLowerCase());
    const muted = !!a.is_volume_muted;
    const db = this._st(c.amp_volume_db);
    let vol = '';
    if (db && !OFF.includes(db.state)) vol = `${Number(db.state).toFixed(1).replace('.', ',')} dB`;
    else if (typeof a.volume_level === 'number') vol = `${Math.round(a.volume_level * 100)}%`;
    const ampObj = (c.amp || '.').split('.')[1];
    let scenes = c.amp_scenes;
    if (!Array.isArray(scenes)) {
      scenes = Object.keys(this._hass.states).filter((e) => e.indexOf(`button.${ampObj}_`) === 0);
    }
    const ampFriendly = (a.friendly_name || '').trim();
    const sceneList = scenes.map((e) => {
      const s = this._st(e);
      let n = (s && s.attributes.friendly_name) || e;
      if (ampFriendly && n.indexOf(ampFriendly) === 0) n = n.slice(ampFriendly.length).trim();
      return { id: e, name: n };
    });
    const band = this._st(this._ent('amp_tuner_band', 'select', 'band'));
    const sleep = this._st(this._ent('amp_sleep', 'select', 'sleep'));
    return {
      tvOn, ampOn, cur,
      nowName: cur >= 0 ? this._apps[cur].name : (appName || (tvOn ? '—' : 'Wyłączony')),
      src: a.source || '—',
      sources: (a.source_list && a.source_list.length) ? a.source_list : (c.amp_sources || ['HDMI1', 'HDMI2', 'HDMI3', 'HDMI4', 'AV1', 'AV2', 'AV3', 'AV4', 'AV5', 'AV6', 'AUDIO', 'V-AUX', 'USB', 'NET RADIO', 'TUNER']),
      modes: a.sound_mode_list || [],
      mode: a.sound_mode || '',
      muted,
      vol: muted ? 'Wyciszony' : (vol || '—'),
      volShort: muted ? 'MUTE' : (vol || ''),
      scenes: sceneList,
      bands: band && band.attributes.options ? band.attributes.options : [],
      band: band ? band.state : '',
      hasPreset: !!this._ent('amp_tuner_preset', ['number', 'select'], 'preset'),
      sleep: sleep ? sleep.state : '',
      enh: (this._st(this._ent('amp_enhancer', 'switch', 'enhancer')) || {}).state === 'on',
      direct: (this._st(this._ent('amp_direct', 'switch', 'direct')) || {}).state === 'on'
    };
  }

  /* ---------- akcje ---------- */
  _call(domain, service, data) {
    const t0 = Date.now();
    return this._hass.callService(domain, service, data).then((r) => {
      this._dbg(() => `${domain}.${service} ${this._dbgData(data)} OK ${Date.now() - t0} ms`);
      return r;
    }, (e) => {
      this._dbg(() => `${domain}.${service} ${this._dbgData(data)} BŁĄD ${Date.now() - t0} ms: ${(e && e.message) || e}`, true);
      // eslint-disable-next-line no-console
      console.warn('Piloty:', domain, service, this._dbgData(data), e);
      this._error(`${domain}.${service} (${data.entity_id || ''}): ${(e && e.message) || e}`);
    });
  }

  /* Diagnostyka (opcja debug): jedyny strażnik logów – konsola i, gdy book, Dziennik HA. */
  _dbg(msg, book) {
    if (!this._c.debug) return;
    let s;
    try { s = typeof msg === 'function' ? msg() : msg; } catch (e) { s = `(błąd logu: ${e})`; }
    const d = new Date();
    const p = (n, l = 2) => String(n).padStart(l, '0');
    // eslint-disable-next-line no-console
    console.info(`Piloty ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}.${p(d.getMilliseconds(), 3)} ${s}`);
    if (!book) return;
    const data = { name: 'Piloty', message: s };
    if (this._c.tv_remote) data.entity_id = this._c.tv_remote;
    // Błąd Dziennika nie może przerwać sterowania ani pokazać baneru; false = bez powiadomienia HA o błędzie.
    // eslint-disable-next-line no-console
    Promise.resolve().then(() => this._hass.callService('logbook', 'log', data, undefined, false)).catch((e) => console.warn('Piloty: logbook.log', e));
  }

  /* Dane usługi do logu; tekst z klawiatury (text:...) maskowany. */
  _dbgData(data) {
    return JSON.stringify(data, (k, v) => (k === 'command' && typeof v === 'string' && v.indexOf('text:') === 0 ? 'text:***' : v));
  }

  _tvSnap() {
    const f = (id) => { const s = this._st(id); return `${id || '(brak)'}=${s ? `${s.state} (zm. ${s.last_changed})` : 'brak encji'}`; };
    return `${f(this._c.tv_remote)}, ${f(this._c.tv_player)}`;
  }

  _error(msg) {
    this._err = msg;
    this._render(true);
    clearTimeout(this._errT);
    this._errT = setTimeout(() => { this._err = ''; this._render(true); }, 10000);
  }

  _ent(key, domains, word) {
    if (this._c[key]) return this._c[key];
    const obj = (this._c.amp || '.').split('.')[1];
    if (!obj) return '';
    const ds = Array.isArray(domains) ? domains : [domains];
    return Object.keys(this._hass.states).find((e) => ds.some((d) => e.indexOf(`${d}.${obj}`) === 0) && e.indexOf(word) > 0) || '';
  }

  _need(key, domains, word, label) {
    const e = this._ent(key, domains, word);
    if (!e) this._error(`Nie znalazłem encji „${label}” amplitunera – dodaj ${key} w konfiguracji karty`);
    return e;
  }

  _missing() {
    const c = this._c;
    const miss = ['tv_remote', 'amp', 'tv_player', 'amp_remote', 'amp_volume_db']
      .filter((k) => c[k] && !this._hass.states[c[k]])
      .map((k) => `${k}: ${c[k]}`);
    if (!c.tv_remote) miss.unshift('tv_remote: (nie znaleziono telewizora z Android TV Remote)');
    if (!c.amp) miss.unshift('amp: (nie znaleziono amplitunera z YNCA)');
    return miss;
  }

  _banner() {
    const miss = this._missing();
    let h = '';
    if (miss.length) h += `<div class="err">Nie znaleziono encji w HA:<br>${miss.map(esc).join('<br>')}<br><small>Sprawdź ID w Ustawienia → Encje i popraw konfigurację karty.</small></div>`;
    if (this._err) h += `<div class="err">Błąd: ${esc(this._err)}</div>`;
    return h;
  }

  _tv(cmd) { return this._call('remote', 'send_command', { entity_id: this._c.tv_remote, command: cmd }); }

  _ampr(cmd) {
    if (!this._c.amp_remote) { this._error('Brak amp_remote w konfiguracji karty – dodaj encję remote.* amplitunera z YNCA'); return Promise.resolve(); }
    return this._call('remote', 'send_command', { entity_id: this._c.amp_remote, command: cmd });
  }

  async _loadLinks() {
    try {
      const r = await this._hass.callWS({ type: 'frontend/get_user_data', key: LINKS_KEY });
      this._links = (r && r.value) || {};
    } catch (e) { this._links = {}; }
  }

  async _ampToSource(key) {
    const l = (this._links || {})[key] || {};
    const src = l.source === undefined ? this._c.amp_source : l.source;
    const m = this._model();
    if (l.amp_on === false && !src) return;
    if (!m.ampOn && l.amp_on !== false) await this._call('media_player', 'turn_on', { entity_id: this._c.amp });
    if (src) await this._call('media_player', 'select_source', { entity_id: this._c.amp, source: src });
    if (l.mode) await this._call('media_player', 'select_sound_mode', { entity_id: this._c.amp, sound_mode: l.mode });
    if (l.scene) await this._call('button', 'press', { entity_id: l.scene });
  }

  /* Budzi TV: turn_on, czeka aż wstanie (do ~3 s), w razie czego ponawia. */
  async _tvWake() {
    const c = this._c;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const t0 = Date.now();
    for (let i = 0; i < 2; i++) {
      await this._call('remote', 'turn_on', { entity_id: c.tv_remote });
      for (let t = 0; t < 6; t++) {
        await wait(500);
        const on = this._model().tvOn;
        this._dbg(() => `wake: próba ${i + 1}/2, krok ${t + 1}/6, tvOn=${on}, ${this._tvSnap()}`);
        if (on) { this._dbg(() => `wake: TV wstał po ${Date.now() - t0} ms (próba ${i + 1}/2)`, true); await wait(1500); return; }
      }
    }
    this._dbg(() => `wake: TV nie wstał po 2 próbach (${Date.now() - t0} ms), ${this._tvSnap()}`, true);
  }

  _haptic() {
    this.dispatchEvent(new CustomEvent('haptic', { detail: 'light', bubbles: true, composed: true }));
  }

  async _act(a, v) {
    const c = this._c;
    const amp = { entity_id: c.amp };
    this._haptic();
    switch (a) {
      case 'noop': return;
      case 'open': this._open = true; this._render(true); return;
      case 'close': this._open = false; this._menu = false; this._render(true); return;
      case 'tab': this._tab = v; this._render(true); return;
      case 'menu': this._menu = !this._menu; this._render(true); return;
      case 'theme': this._setTheme(v, false); return;
      case 'themedev': this._setTheme(v, true); return;
      case 'cleardev': this._clearDevice(); return;
      case 'more': {
        const id = v === 'amp' ? c.amp : (c.tv_player || c.tv_remote);
        this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true }));
        return;
      }
      case 'app': {
        const ap = this._apps[Number(v)];
        if (!ap) return;
        this._dbg(() => `akcja app „${ap.name}”: tvOn=${this._model().tvOn}, ${this._tvSnap()}`, true);
        const ov = ((this._links || {})[ap.name] || {}).activity;
        const actRaw = ov || ap.activity;
        if (actRaw) {
          const act = actRaw.indexOf(':') < 0 ? `market://launch?id=${actRaw}` : actRaw;
          if (!this._model().tvOn) await this._tvWake();
          await this._call('remote', 'turn_on', { entity_id: c.tv_remote, activity: act });
        }
        else if (ap.command) await this._tv(ap.command);
        if (ap.amp_source !== false) await this._ampToSource(ap.name);
        return;
      }
      case 'tv': this._tv(v); return;
      case 'kb': this._kb = !this._kb; this._render(true); if (this._kb) setTimeout(() => { const i = this.shadowRoot.querySelector('.kbin'); if (i) i.focus(); }, 30); return;
      case 'kbsend': {
        const i = this.shadowRoot.querySelector('.kbin');
        const txt = (i ? i.value : this._kbText) || '';
        if (txt) await this._tv(`text:${txt}`);
        this._kbText = ''; if (i) { i.value = ''; i.focus(); }
        return;
      }
      case 'kbenter': {
        const i = this.shadowRoot.querySelector('.kbin');
        const txt = (i ? i.value : this._kbText) || '';
        if (txt) await this._tv(`text:${txt}`);
        this._kbText = ''; if (i) i.value = '';
        await this._tv('ENTER');
        return;
      }
      case 'ampr': this._ampr(v); return;
      case 'src': this._call('media_player', 'select_source', Object.assign({ source: v }, amp)); return;
      case 'mode': this._call('media_player', 'select_sound_mode', Object.assign({ sound_mode: v }, amp)); return;
      case 'scene': this._call('button', 'press', { entity_id: v }); return;
      case 'band': {
        const e = this._need('amp_tuner_band', 'select', 'band', 'pasmo tunera');
        if (e) this._call('select', 'select_option', { entity_id: e, option: v });
        return;
      }
      case 'preset': {
        const e = this._need('amp_tuner_preset', ['number', 'select'], 'preset', 'preset tunera');
        if (!e) return;
        const d = e.split('.')[0];
        if (d === 'select') { this._call('select', v === 'up' ? 'select_next' : 'select_previous', { entity_id: e }); return; }
        this._call('number', v === 'up' ? 'increment' : 'decrement', { entity_id: e });
        return;
      }
      case 'tuning': {
        const bandE = this._st(this._ent('amp_tuner_band', 'select', 'band'));
        const am = bandE && /am/i.test(bandE.state);
        const e = am ? this._ent('amp_tuner_am', 'number', 'am_freq') : this._ent('amp_tuner_fm', 'number', 'fm_freq');
        if (!e) { this._error('Nie znalazłem encji częstotliwości tunera – dodaj amp_tuner_fm / amp_tuner_am w konfiguracji'); return; }
        this._call('number', v === 'up' ? 'increment' : 'decrement', { entity_id: e });
        return;
      }
      case 'memory': this._ampr('memory'); return;
      case 'sleep': {
        const e = this._need('amp_sleep', 'select', 'sleep', 'sleep');
        if (e) this._call('select', 'select_next', { entity_id: e, cycle: true });
        return;
      }
      case 'dsp': {
        const groups = {
          movie: ['Standard', 'Spectacle', 'Sci-Fi', 'Adventure', 'Drama', 'Mono Movie'],
          music: ['Hall in Munich', 'Hall in Vienna', 'Chamber', 'Cellar Club', 'The Roxy Theatre', 'The Bottom Line'],
          surdec: ['Surround Decoder'],
          straight: ['Straight']
        };
        const md = this._model();
        const list = (groups[v] || []).filter((x) => md.modes.includes(x));
        if (!list.length) { this._error('Amplituner nie ma takiego trybu dźwięku'); return; }
        const next = list[(list.indexOf(md.mode) + 1) % list.length];
        this._call('media_player', 'select_sound_mode', Object.assign({ sound_mode: next }, amp));
        return;
      }
      case 'swt': {
        const e = v === 'enh' ? this._need('amp_enhancer', 'switch', 'enhancer', 'Enhancer') : this._need('amp_direct', 'switch', 'direct', 'Direct');
        if (e) this._call('switch', 'toggle', { entity_id: e });
        return;
      }
      case 'allmodes': this._allModes = !this._allModes; this._render(true); return;
      case 'volup': this._call('media_player', 'volume_up', amp); return;
      case 'voldown': this._call('media_player', 'volume_down', amp); return;
      case 'mute': this._call('media_player', 'volume_mute', Object.assign({ is_volume_muted: !this._model().muted }, amp)); return;
      case 'ampmedia': this._call('media_player', v, amp); return;
      case 'tvpower': {
        const m = this._model();
        this._dbg(() => `akcja tvpower: tvOn=${m.tvOn} -> remote.${m.tvOn ? 'turn_off' : 'turn_on'}, ${this._tvSnap()}`, true);
        this._call('remote', m.tvOn ? 'turn_off' : 'turn_on', { entity_id: c.tv_remote });
        if (c.debug) setTimeout(() => this._dbg(() => `tvpower: po 3 s tvOn=${this._model().tvOn}, ${this._tvSnap()}`, true), 3000);
        return;
      }
      case 'amppower': this._call('media_player', 'toggle', amp); return;
      case 'power': {
        const m = this._model();
        this._dbg(() => `akcja power: tvOn=${m.tvOn} -> ${m.tvOn ? 'wyłącz wszystko' : 'włącz wszystko'}, ${this._tvSnap()}`, true);
        if (m.tvOn) {
          this._call('remote', 'turn_off', { entity_id: c.tv_remote });
          this._call('media_player', 'turn_off', amp);
          if (c.debug) setTimeout(() => this._dbg(() => `power: po 3 s tvOn=${this._model().tvOn}, ${this._tvSnap()}`, true), 3000);
        } else {
          // Najpierw TV, po 1 s amplituner na PC.
          await this._tvWake();
          await this._ampToSource('__power');
        }
        return;
      }
      default:
    }
  }

  /* ---------- widok ---------- */
  _btn(cls, act, val, inner, label) {
    return `<button class="${cls}" data-a="${act}"${val !== undefined ? ` data-v="${esc(val)}"` : ''}${label ? ` aria-label="${esc(label)}"` : ''}>${inner}</button>`;
  }

  _dpad(act, map, okLabel) {
    const b = (cls, cmd, lab, p) => this._btn(`dk ${cls}`, act, cmd, arrow(p), lab);
    return `<div class="dpad">${b('u', map.up, 'Góra', 'M6 15l6-6 6 6')}${b('dn', map.down, 'Dół', 'M6 9l6 6 6-6')}${b('l', map.left, 'Lewo', 'M15 6l-6 6 6 6')}${b('r', map.right, 'Prawo', 'M9 6l6 6-6 6')}${this._btn('ok', act, map.ok, esc(okLabel || 'OK'))}</div>`;
  }

  _status(m, inModal) {
    const dot = (on) => `<span class="dot" style="background: ${on ? '#2fb86a' : '#999999'}"></span>`;
    const ap = m.cur >= 0 ? this._apps[m.cur] : null;
    return `<div class="card">
<div class="devs">
<div class="dev"${inModal ? ' data-a="more" data-v="tv"' : ''}><span class="di">${I.tv}</span><span class="ci"><span class="nm">Telewizor</span><span class="st">${dot(m.tvOn)}${m.tvOn ? 'Włączony' : 'Wyłączony'}</span></span></div>
<div class="dev"${inModal ? ' data-a="more" data-v="amp"' : ''}><span class="di">${I.amp}</span><span class="ci"><span class="nm">Amplituner</span><span class="st">${dot(m.ampOn)}${m.ampOn ? 'Włączony' : 'Wyłączony'}</span></span></div>
</div>
<div class="np"${inModal ? '' : ' data-a="open"'}><span class="badge nb" style="background: ${ap ? esc(ap.color) : '#888888'}">${ap ? esc(ap.short) : '•'}</span><span class="npt"><span class="npk">Teraz leci</span><span class="nm">${esc(m.nowName)}</span></span><span class="ampi">${esc(m.src)}</span><span class="ampi">${esc(m.vol)}</span></div>
</div>`;
  }

  _uni(m) {
    const apps = this._apps.map((ap, i) => `<button class="app${m.cur === i ? ' on' : ''}" data-a="app" data-v="${i}" aria-label="${esc(ap.name)}"><span class="badge" style="background: ${esc(ap.color || '#555')}">${esc(ap.short || ap.name.slice(0, 2))}</span><span>${esc(ap.name)}</span></button>`).join('');
    return `<div class="uni">
<span class="lbl">Źródło</span>
<div class="apps">${apps}</div>
<div class="mid">
<div class="rock">${this._btn('rk', 'volup', undefined, '+', 'Głośniej')}<span class="vl">Głośność<br>${esc(m.volShort)}</span>${this._btn('rk', 'voldown', undefined, '−', 'Ciszej')}</div>
${this._dpad('tv', { up: 'DPAD_UP', down: 'DPAD_DOWN', left: 'DPAD_LEFT', right: 'DPAD_RIGHT', ok: 'DPAD_CENTER' })}
<div class="side">${this._btn('sk', 'tv', 'BACK', I.back, 'Wstecz')}${this._btn('sk', 'tv', 'HOME', I.home, 'Home')}${this._btn(`sk${m.muted ? ' on' : ''}`, 'mute', undefined, `${I.mute}<span>Wycisz</span>`)}</div>
</div>
<div class="media">${this._btn('mk', 'tv', 'MEDIA_REWIND', I.rew, 'Przewiń wstecz')}${this._btn('mk', 'tv', 'MEDIA_PLAY_PAUSE', I.pp, 'Play pauza')}${this._btn('mk', 'tv', 'MEDIA_FAST_FORWARD', I.ff, 'Do przodu')}</div>
${this._btn('mk kbb', 'kb', undefined, `${I.kb}<span>Klawiatura</span>`, 'Klawiatura')}
${this._btn('big', 'power', undefined, `${I.power}<span>${m.tvOn ? 'Wyłącz wszystko' : 'Włącz wszystko'}</span>`)}
</div>`;
  }

  _tvPanel(m) {
    const k = (cmd, inner, lab, cls = '') => this._btn(`mk${cls}`, 'tv', cmd, inner, lab);
    const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => k(d, d, d, ' dg')).join('')
      + k('BACK', '⌫', 'Wstecz', ' dg') + k('0', '0', '0', ' dg') + k('DPAD_CENTER', 'OK', 'OK', ' dg');
    const color = (cmd, c, n) => k(cmd, `<span class="cdot" style="background: ${c}"></span>`, n);
    return `<div class="pan">
<span class="lbl">Telewizor</span>
<div class="g4">${this._btn('mk pwr', 'tvpower', undefined, `${I.power}<span>Power</span>`)}${k('TV_INPUT', 'Źródło')}${k('INFO', 'Info')}${k('SETTINGS', 'Ustaw.')}</div>
<div class="g4">${k('ESCAPE', 'Exit')}${k('TV', 'TV')}${k('MENU', 'Menu')}${k('GUIDE', 'Guide')}</div>
<div class="mid">
<div class="rock">${this._btn('rk', 'tv', 'CHANNEL_UP', '+', 'Kanał w górę')}<span class="vl">Kanał</span>${this._btn('rk', 'tv', 'CHANNEL_DOWN', '−', 'Kanał w dół')}</div>
${this._dpad('tv', { up: 'DPAD_UP', down: 'DPAD_DOWN', left: 'DPAD_LEFT', right: 'DPAD_RIGHT', ok: 'DPAD_CENTER' })}
<div class="side">${this._btn('sk', 'tv', 'BACK', I.back, 'Wstecz')}${this._btn('sk', 'tv', 'HOME', I.home, 'Home')}${this._btn(`sk${m.muted ? ' on' : ''}`, 'mute', undefined, `${I.mute}<span>Wycisz</span>`)}</div>
</div>
<span class="lbl">Odtwarzanie</span>
<div class="g5">${k('MEDIA_REWIND', I.rew, 'Przewiń wstecz')}${k('MEDIA_PLAY_PAUSE', I.pp, 'Play pauza')}${k('MEDIA_FAST_FORWARD', I.ff, 'Do przodu')}${k('MEDIA_STOP', I.stop, 'Stop')}${k('MEDIA_RECORD', I.rec, 'Nagrywaj', ' rec')}</div>
<div class="g3">${k('CAPTIONS', 'Napisy')}${k('MEDIA_AUDIO_TRACK', 'Audio')}${k('TV_TELETEXT', 'Teletekst')}</div>
<div class="g4">${color('PROG_RED', '#e5484d', 'Czerwony')}${color('PROG_GREEN', '#30a46c', 'Zielony')}${color('PROG_YELLOW', '#f5d90a', 'Żółty')}${color('PROG_BLUE', '#3e63dd', 'Niebieski')}</div>
${this._btn('mk kbb', 'kb', undefined, `${I.kb}<span>Klawiatura</span>`, 'Klawiatura')}
<span class="lbl">Cyfry</span>
<div class="g3">${digits}</div>
</div>`;
  }

  _ampPanel(m) {
    const c = this._c;
    const ar = (cmd, inner, lab) => this._btn('sk', 'ampr', cmd, inner, lab);
    let h = `<div class="pan">
<span class="lbl">Amplituner</span>
<div class="g4">${this._btn('mk pwr', 'amppower', undefined, `${I.power}<span>Power</span>`)}${this._btn(`mk${m.muted ? ' on' : ''}`, 'mute', undefined, `${I.mute}<span>Mute</span>`)}${this._btn(`mk${m.sleep && !/off|wył/i.test(m.sleep) ? ' on' : ''}`, 'sleep', undefined, `Sleep${m.sleep ? `<br><small>${esc(m.sleep)}</small>` : ''}`)}${this._btn('mk', 'more', 'amp', 'Więcej')}</div>
<div class="g3">${this._btn('mk big2', 'voldown', undefined, '−', 'Ciszej')}<span class="vread">${esc(m.vol)}</span>${this._btn('mk big2', 'volup', undefined, '+', 'Głośniej')}</div>`;
    if (m.sources.length) h += `<span class="lbl">Wejście</span><div class="g4">${m.sources.map((s) => this._btn(`mk${s === m.src ? ' on' : ''}`, 'src', s, esc(s))).join('')}</div>`;
    if (m.scenes.length) h += `<span class="lbl">Sceny</span><div class="g4">${m.scenes.map((s) => this._btn('mk', 'scene', s.id, esc(s.name))).join('')}</div>`;
    {
      const inG = (g) => g.includes(m.mode);
      const mv = ['Standard', 'Spectacle', 'Sci-Fi', 'Adventure', 'Drama', 'Mono Movie'];
      const mu = ['Hall in Munich', 'Hall in Vienna', 'Chamber', 'Cellar Club', 'The Roxy Theatre', 'The Bottom Line'];
      h += `<span class="lbl">Tryb dźwięku${m.mode ? ` · ${esc(m.mode)}` : ''}</span><div class="g3">`
        + this._btn(`mk${inG(mv) ? ' on' : ''}`, 'dsp', 'movie', 'Movie')
        + this._btn(`mk${inG(mu) ? ' on' : ''}`, 'dsp', 'music', 'Music')
        + this._btn(`mk${m.mode === 'Surround Decoder' ? ' on' : ''}`, 'dsp', 'surdec', 'Sur.Decode')
        + this._btn(`mk${m.mode === 'Straight' ? ' on' : ''}`, 'dsp', 'straight', 'Straight')
        + this._btn(`mk${m.enh ? ' on' : ''}`, 'swt', 'enh', 'Enhancer')
        + this._btn(`mk${m.direct ? ' on' : ''}`, 'swt', 'direct', 'Direct')
        + '</div>';
    }
    {
      h += `<span class="lbl">Menu</span><div class="mid">
<div class="side">${ar('on_screen', '<span>SETUP</span>', 'Setup')}${ar('option', '<span>OPTION</span>', 'Option')}${ar('display', '<span>DISPLAY</span>', 'Display')}</div>
${this._dpad('ampr', { up: 'up', down: 'down', left: 'left', right: 'right', ok: 'enter' })}
<div class="side">${ar('return', I.back, 'Return')}${ar('top_menu', '<span>TOP<br>MENU</span>', 'Top menu')}${ar('popup_menu', '<span>POP-UP</span>', 'Pop-up menu')}</div>
</div>`;
    }
    {
      const bands = m.bands.length ? m.bands : ['FM', 'AM'];
      h += `<span class="lbl">Tuner${m.band ? ` · ${esc(m.band)}` : ''}</span><div class="g4">`;
      h += bands.map((b) => this._btn(`mk${b === m.band ? ' on' : ''}`, 'band', b, esc(b))).join('');
      h += this._btn('mk', 'preset', 'down', 'Preset −') + this._btn('mk', 'preset', 'up', 'Preset +');
      h += this._btn('mk', 'tuning', 'down', 'Tuning −') + this._btn('mk', 'tuning', 'up', 'Tuning +');
      h += this._btn('mk', 'memory', undefined, 'Memory') + this._btn('mk', 'ampr', 'info', 'Info');
      h += '</div>';
    }
    h += `<span class="lbl">Odtwarzanie</span><div class="g3">${this._btn('mk', 'ampmedia', 'media_previous_track', I.prev, 'Poprzedni')}${this._btn('mk', 'ampr', 'rewind', I.rew, 'Przewiń wstecz')}${this._btn('mk', 'ampmedia', 'media_play_pause', I.pp, 'Play pauza')}${this._btn('mk', 'ampr', 'fast_forward', I.ff, 'Do przodu')}${this._btn('mk', 'ampmedia', 'media_next_track', I.next, 'Następny')}${this._btn('mk', 'ampmedia', 'media_stop', I.stop, 'Stop')}</div>`;
    {
      const want = this._c.amp_modes || ['Standard', 'Spectacle', 'Sci-Fi', 'Adventure', 'Drama', 'Mono Movie', 'Hall in Munich', 'Hall in Vienna', 'Chamber', 'Cellar Club', 'The Roxy Theatre', 'The Bottom Line', '2ch Stereo', '5ch Stereo', '7ch Stereo', 'Sports', 'Action Game', 'Surround Decoder', 'Straight', 'Enhanced'];
      const list = m.modes.length ? want.filter((x) => m.modes.includes(x)) : want;
      h += `<span class="lbl">Tryby DSP</span><div class="g4">${list.map((x) => this._btn(`mk${x === m.mode ? ' on' : ''}`, 'mode', x, esc(x))).join('')}</div>`;
    }
    h += `</div>`;
    return h;
  }

  _menuHtml(theme) {
    if (!this._menu) return '';
    const rows = THEME_LIST.map(([id, n]) => `<div class="tr"><span>${n}</span><button class="tb${this._userTheme === id ? ' on' : ''}" data-a="theme" data-v="${id}">Konto</button><button class="tb${this._devTheme === id ? ' on' : ''}" data-a="themedev" data-v="${id}">To urządzenie</button></div>`).join('');
    return `<div class="tm" data-a="noop"><h4>Szata pilota</h4>${rows}<div class="tinfo">Teraz: ${esc((THEME_LIST.find((t) => t[0] === theme) || [0, theme])[1])}${this._devTheme ? ' (to urządzenie)' : ''}</div>${this._devTheme ? '<button class="tclr" data-a="cleardev">Wyczyść dla tego urządzenia</button>' : ''}</div>`;
  }

  _extras(theme) {
    if (theme !== 'steam') return '';
    return `<svg class="tex" aria-hidden="true"><filter id="mt"><feTurbulence type="fractalNoise" baseFrequency="0.9 0.04" numOctaves="3" seed="4"></feTurbulence><feColorMatrix values="0 0 0 0 0.6  0 0 0 0 0.6  0 0 0 0 0.62  0 0 0 0.55 0"></feColorMatrix></filter><filter id="sc"><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="4" seed="9"></feTurbulence><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.9 -0.35"></feColorMatrix></filter><rect width="100%" height="100%" filter="url(#mt)"></rect><rect width="100%" height="100%" filter="url(#sc)"></rect></svg>
<span class="rv" style="left: 20px; top: 20px"></span><span class="rv" style="right: 20px; top: 20px"></span><span class="rv" style="left: 20px; bottom: 20px"></span><span class="rv" style="right: 20px; bottom: 20px"></span>`;
  }

  _remote(m, theme, inModal) {
    const tabs = [['uni', 'Uniwersalny'], ['tv', 'Telewizor'], ['amp', 'Amplituner']]
      .map(([id, l]) => this._btn(`tab${this._tab === id ? ' on' : ''}`, 'tab', id, l)).join('');
    let body = '';
    if (this._tab === 'tv') body = this._tvPanel(m);
    else if (this._tab === 'amp') body = this._ampPanel(m);
    else body = this._uni(m);
    return `<div class="scr${inModal ? ' inmod' : ' incard'}">${this._extras(theme)}
<div class="topw">
<div class="hd"><span class="ttl">${esc(this._c.room)}</span>${this._btn('hi', 'more', 'tv', I.cast, 'Telewizor – szczegóły')}${this._btn('hi', 'menu', undefined, I.gear, 'Szata pilota')}${inModal ? this._btn('hi x', 'close', undefined, I.close, 'Zamknij') : ''}</div>
${this._menuHtml(theme)}
${this._banner()}
${this._status(m, true)}
<div class="tabs">${tabs}</div>
${this._kb ? `<div class="kbp"><input class="kbin" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Wpisz tekst, np. tytuł filmu" value="${esc(this._kbText || '')}"><div class="kbr">${this._btn('mk', 'tv', 'DEL', '⌫', 'Usuń znak na TV')}${this._btn('mk', 'kbsend', undefined, 'Wyślij')}${this._btn('mk', 'kbenter', undefined, 'Szukaj ⏎')}${this._btn('mk', 'kb', undefined, I.close, 'Zamknij klawiaturę')}</div></div>` : ''}
</div>
<div class="bodyw">${body}</div>
</div>`;
  }

  _tile(m, theme) {
    const on = m.tvOn;
    return `<div class="tile" data-a="open"><div class="scr">${this._extras(theme)}
<div class="hd"><span class="ttl">${esc(this._c.room)}</span><span class="qsp"></span>${this._btn(`qp${on ? ' on' : ''}`, 'power', undefined, `${I.power}<span>${on ? 'Wyłącz' : 'Włącz'}</span>`, on ? 'Wyłącz TV i amplituner' : 'Włącz TV i amplituner')}<span class="qsp"></span>${this._btn('hi', 'menu', undefined, I.gear, 'Szata pilota')}</div>
${this._menuHtml(theme)}
${this._banner()}
${this._status(m, false)}
${this._btn('big', 'open', undefined, '<span>Otwórz pilota</span>')}
</div></div>`;
  }

  _render(force) {
    if (!this._hass || !this._c) return;
    const theme = this._theme();
    const m = this._model();
    const key = JSON.stringify([theme, this._tab, this._open, this._menu, this._kb, this._allModes, this._userTheme, this._devTheme, this._err, this._missing(), m]);
    if (!force && key === this._key) return;
    this._key = key;
    const css = `<style>${STRUCT}\n${THEMES[theme]}\n${EXTRA}</style>`;
    let html;
    if (this._c.mode === 'card') html = this._remote(m, theme, false);
    else html = this._tile(m, theme) + (this._open ? `<div class="ov">${this._remote(m, theme, true)}</div>` : '');
    const hadFocus = this._kb && this.shadowRoot.activeElement && this.shadowRoot.activeElement.classList.contains('kbin');
    this.shadowRoot.innerHTML = css + html;
    if (hadFocus) { const i = this.shadowRoot.querySelector('.kbin'); if (i) { i.focus(); const n = i.value.length; i.setSelectionRange(n, n); } }
    const ov = this.shadowRoot.querySelector('.ov');
    if (ov) ov.addEventListener('click', (e) => { if (e.target === ov) this._act('close'); });
  }
}

/* ---------- karta powiązań: co ma się dziać na amplitunerze po kliknięciu w uniwersalnym ---------- */
class PilotyLinksCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._links = null;
    this._dirty = false;
    this._saved = '';
    this.shadowRoot.addEventListener('change', (e) => {
      const el = e.target.closest('[data-k]');
      if (!el) return;
      const k = el.dataset.k; const f = el.dataset.f;
      const cur = Object.assign({}, this._links[k] || {});
      if (f === 'amp_on') cur.amp_on = el.checked; else if (f === 'activity') { if (el.value.trim()) cur.activity = el.value.trim(); else delete cur.activity; } else cur[f] = el.value === '__keep' ? '' : el.value;
      if (f === 'source' && el.value === '__def') delete cur.source;
      this._links[k] = cur;
      this._dirty = true; this._saved = '';
      this._render();
    });
    this.shadowRoot.addEventListener('click', (e) => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      if (b.dataset.act === 'save') this._save();
      if (b.dataset.act === 'grab') {
        const st = this._hass.states;
        const tv = (this._cfg.tv_player && st[this._cfg.tv_player]) ? this._cfg.tv_player : detect(st).tv_player;
        const id = tv && st[tv] ? (st[tv].attributes || {}).app_id : '';
        if (!id) { this._saved = 'Najpierw otwórz tę apkę na telewizorze (TV musi być włączony)'; this._render(); return; }
        const k = b.dataset.k;
        this._links[k] = Object.assign({}, this._links[k] || {}, { activity: id });
        this._dirty = true; this._saved = `${k}: pobrano ${id} – kliknij Zapisz`; this._render();
      }
      if (b.dataset.act === 'reset') { this._links = {}; this._dirty = true; this._saved = ''; this._render(); }
      if (b.dataset.act === 'all') {
        const v = this.shadowRoot.querySelector('#allsrc').value;
        this._keys().forEach(([k]) => { this._links[k] = Object.assign({}, this._links[k] || {}, { source: v === '__keep' ? '' : v }); });
        this._dirty = true; this._saved = ''; this._render();
      }
    });
  }

  static getStubConfig(hass) { return hass ? { amp: detect(hass.states).amp } : {}; }

  setConfig(c) { this._cfg = Object.assign({}, c || {}); if (this._hass) this._render(); }

  getCardSize() { return 8; }

  set hass(h) {
    const first = !this._hass;
    this._hass = h;
    if (first) this._load();
  }

  _amp() {
    const st = this._hass.states;
    const a = this._cfg.amp && st[this._cfg.amp] ? this._cfg.amp : detect(st).amp;
    this._ampId = a || '';
    return a ? st[a] : null;
  }

  _keys() {
    const apps = Array.isArray(this._cfg.apps) && this._cfg.apps.length ? this._cfg.apps : DEFAULT_APPS;
    return [['__power', 'Włącz wszystko (Power)']].concat(apps.filter((a) => a.amp_source !== false).map((a) => [a.name, a.name]));
  }

  async _load() {
    try {
      const r = await this._hass.callWS({ type: 'frontend/get_user_data', key: LINKS_KEY });
      this._links = (r && r.value) || {};
    } catch (e) { this._links = {}; }
    this._render();
  }

  async _save() {
    try {
      await this._hass.callWS({ type: 'frontend/set_user_data', key: LINKS_KEY, value: this._links });
      window.dispatchEvent(new CustomEvent('piloty-links-changed', { detail: this._links }));
      this._dirty = false; this._saved = 'Zapisano ✓';
    } catch (e) { this._saved = `Błąd zapisu: ${(e && e.message) || e}`; }
    this._render();
  }

  _render() {
    if (!this._hass || this._links === null) return;
    const amp = this._amp();
    const a = (amp && amp.attributes) || {};
    const sources = a.source_list || [];
    const modes = a.sound_mode_list || [];
    const ampObj = this._ampId ? this._ampId.split('.')[1] : '';
    const scenes = Object.keys(this._hass.states).filter((e) => ampObj && e.indexOf(`button.${ampObj}_`) === 0)
      .map((e) => [e, ((this._hass.states[e].attributes || {}).friendly_name || e).replace((a.friendly_name || '').trim(), '').trim()]);
    const def = pickDefaultSource(sources) || 'HDMI1';
    const opt = (v, l, sel) => `<option value="${esc(v)}"${sel ? ' selected' : ''}>${esc(l)}</option>`;
    const apps = Array.isArray(this._cfg.apps) && this._cfg.apps.length ? this._cfg.apps : DEFAULT_APPS;
    const rows = this._keys().map(([k, label]) => {
      const l = this._links[k] || {};
      const ap = apps.find((x) => x.name === k);
      const actRow = ap && ap.activity ? `<label class="wide"><span>Apka na TV (pakiet lub link) – domyślnie ${esc(ap.activity)}</span><div class="inl"><input data-k="${esc(k)}" data-f="activity" value="${esc(l.activity || '')}" placeholder="${esc(ap.activity)}"><button data-act="grab" data-k="${esc(k)}">Weź z TV</button></div></label>` : '';
      const srcSel = l.source === undefined ? '__def' : (l.source === '' ? '__keep' : l.source);
      const srcO = opt('__def', `Domyślnie (${def})`, srcSel === '__def') + opt('__keep', 'Nie zmieniaj wejścia', srcSel === '__keep') + sources.map((x) => opt(x, x, srcSel === x)).join('');
      const modeO = opt('__keep', 'Nie zmieniaj', !l.mode) + modes.map((x) => opt(x, x, l.mode === x)).join('');
      const sceneO = opt('__keep', 'Brak', !l.scene) + scenes.map(([e, n]) => opt(e, n, l.scene === e)).join('');
      return `<div class="row"><div class="nm">${esc(label)}</div>${actRow}
<label><span>Wejście</span><select data-k="${esc(k)}" data-f="source">${srcO}</select></label>
<label><span>Tryb dźwięku</span><select data-k="${esc(k)}" data-f="mode">${modeO}</select></label>
${scenes.length ? `<label><span>Scena</span><select data-k="${esc(k)}" data-f="scene">${sceneO}</select></label>` : ''}
<label class="ck"><input type="checkbox" data-k="${esc(k)}" data-f="amp_on"${l.amp_on === false ? '' : ' checked'}><span>Włącz amplituner</span></label></div>`;
    }).join('');
    this.shadowRoot.innerHTML = `<style>
:host{display:block}
ha-card,.c{display:block;padding:16px;border-radius:var(--ha-card-border-radius,16px);background:var(--ha-card-background,var(--card-background-color,#fff));color:var(--primary-text-color,#222);font-family:var(--paper-font-body1_-_font-family,system-ui,sans-serif)}
h3{margin:0 0 4px;font-size:18px}
p{margin:0 0 12px;font-size:13px;color:var(--secondary-text-color,#666)}
.row{border:1px solid var(--divider-color,#ddd);border-radius:12px;padding:10px 12px;margin-bottom:10px;display:grid;grid-template-columns:1fr 1fr;gap:8px 10px}
.nm{grid-column:1/-1;font-weight:700;font-size:15px}
label{display:flex;flex-direction:column;gap:3px;font-size:11px;color:var(--secondary-text-color,#666);min-width:0}
label.ck{flex-direction:row;align-items:center;gap:8px;font-size:13px;color:var(--primary-text-color,#222)}
select{width:100%;min-width:0;padding:8px;border-radius:8px;border:1px solid var(--divider-color,#ccc);background:var(--secondary-background-color,#f5f5f5);color:var(--primary-text-color,#222);font-size:14px}
input[type=checkbox]{width:20px;height:20px}
label.wide{grid-column:1/-1}
.inl{display:flex;gap:6px}
.inl input{flex:1;min-width:0;padding:8px;border-radius:8px;border:1px solid var(--divider-color,#ccc);background:var(--secondary-background-color,#f5f5f5);color:var(--primary-text-color,#222);font-size:14px}
.inl button{padding:8px 10px;white-space:nowrap}
.bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:4px 0 14px}
button{border:none;border-radius:10px;padding:10px 14px;font-weight:700;font-size:14px;cursor:pointer;background:var(--secondary-background-color,#eee);color:var(--primary-text-color,#222)}
button.pr{background:var(--primary-color,#03a9f4);color:var(--text-primary-color,#fff)}
.msg{font-size:13px;font-weight:700;color:var(--success-color,#2e7d32)}
.warn{padding:10px;border-radius:10px;background:#fff3e0;color:#8a4b00;font-size:13px;margin-bottom:10px}
</style><div class="c"><h3>Piloty – powiązania</h3><p>Co ma się automatycznie stać na amplitunerze po kliknięciu przycisku w pilocie uniwersalnym. Jak apka się nie odpala: otwórz ją ręcznie na TV i kliknij „Weź z TV”. Zapisuje się na Twoim koncie HA.</p>
${amp ? '' : '<div class="warn">Nie znalazłem amplitunera z YNCA – dodaj w konfiguracji tej karty <b>amp: media_player.twoj_amplituner</b>.</div>'}
<div class="bar"><select id="allsrc">${opt('__keep', 'Nie zmieniaj wejścia', false)}${sources.map((x) => opt(x, x, x === def)).join('')}</select><button data-act="all">Ustaw dla wszystkich</button></div>
${rows}
<div class="bar"><button class="pr" data-act="save">${this._dirty ? 'Zapisz zmiany' : 'Zapisz'}</button><button data-act="reset">Przywróć domyślne</button><span class="msg">${esc(this._saved)}</span></div></div>`;
  }
}

if (!customElements.get('piloty-card')) customElements.define('piloty-card', PilotyCard);
if (!customElements.get('piloty-links-card')) customElements.define('piloty-links-card', PilotyLinksCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === 'piloty-card')) {
  window.customCards.push({ type: 'piloty-card', name: 'Piloty', description: 'Uniwersalny pilot TV + amplituner z 15 szatami graficznymi', preview: false });
}
if (!window.customCards.some((c) => c.type === 'piloty-links-card')) {
  window.customCards.push({ type: 'piloty-links-card', name: 'Piloty – powiązania', description: 'Ustaw, co włącza się na amplitunerze po kliknięciu apki lub Power w pilocie uniwersalnym', preview: false });
}
// eslint-disable-next-line no-console
console.info(`%c PILOTY %c ${VERSION} `, 'background:#6e4a30;color:#fff;border-radius:4px 0 0 4px;padding:2px 6px', 'background:#efe8df;color:#6e4a30;border-radius:0 4px 4px 0;padding:2px 6px');
})();
