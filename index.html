<!doctype html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0e2341">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<title>RépartiPol · Pilotage opérationnel</title>
<script src="https://cdn.tailwindcss.com"></script>
<script>tailwind.config={theme:{extend:{colors:{navy:'#0e2341',brand:'#1f5eff',canvas:'#f4f7fb',ink:'#13243d'},fontFamily:{sans:['DM Sans','sans-serif'],display:['Manrope','sans-serif']}}}};</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap" rel="stylesheet">
<script src="https://unpkg.com/lucide@0.468.0/dist/umd/lucide.js"></script>
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js" integrity="sha512-GsLlZN/3F2ErC5ifS5QtgpiJtWd43JWSuIgh7mbzZ8zBps+dvLusV+eNQATqgA/HdeKFVgA5v3S/cIrLF7QnIg==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
<style>
:root{--navy:#0e2341;--ink:#13243d;--muted:#728198;--canvas:#f4f7fb;--blue:#1f5eff;--line:#e6edf5;--amber:#d88918;--red:#d84e62;--bottom-nav-height:74px}*{box-sizing:border-box}body{margin:0;background:var(--canvas);color:var(--ink);font-family:'DM Sans',sans-serif}button,input,select{font:inherit}button{cursor:pointer;border:0;background:transparent}.app{display:flex;min-height:100vh;width:100%}

.drawer{position:fixed;inset:0;z-index:45;background:#09182e75;visibility:hidden;opacity:0;pointer-events:none;transition:opacity .35s ease, visibility .35s ease}.drawer.open{visibility:visible;opacity:1;pointer-events:auto}.drawer>aside{position:absolute;top:0;bottom:0;width:min(360px,92vw);background:#fff;transition:transform .4s cubic-bezier(.22,1,.36,1)}.drawer:not(.notif-drawer)>aside{right:0;transform:translateX(100%)}.drawer:not(.notif-drawer).open>aside{transform:none}.drawer.notif-drawer>aside{left:0;transform:translateX(-100%)}.drawer.notif-drawer.open>aside{transform:none}.drawer>aside .drawer-header{display:flex;justify-content:space-between;align-items:center;padding:18px 20px;border-bottom:1px solid var(--line)}.drawer>aside .drawer-header h2{margin:0;font-family:'Manrope',sans-serif;font-size:20px;display:flex;align-items:center;gap:10px}

.modal{position:fixed;inset:0;z-index:50;background:#09182e75;display:grid;padding:0;opacity:0;pointer-events:none;transition:opacity .3s ease}.modal.open{opacity:1;pointer-events:auto}.modal>section{width:100%;max-height:100vh;overflow-y:auto;background:#fff;transition:transform .35s cubic-bezier(.22,1,.36,1)}
@media(max-width:900px){.modal{align-items:end;padding-bottom:var(--bottom-nav-height)}.modal>section{border-radius:20px 20px 0 0;transform:translateY(30px)}.modal.open>section{transform:translateY(0)}}
@media(min-width:901px){.modal{place-items:center;padding:20px}.modal>section{max-width:600px;border-radius:20px;transform:scale(.95);box-shadow:0 20px 60px rgba(0,0,0,.2)}.modal.open>section{transform:scale(1)}}

.toast{position:fixed;right:18px;top:18px;z-index:80;padding:12px 16px;border-radius:12px;background:#edfbf5;color:#167052;box-shadow:0 12px 28px #10233f24;font-size:12px;font-weight:700;transform:translateY(-20px);opacity:0;transition:all .4s cubic-bezier(.22,1,.36,1)}.toast.show{transform:translateY(0);opacity:1}.toast.error{background:#fff1f3;color:#bd3d52}.toast.info{background:#eef4ff;color:#2a5cc8}.toast.long{font-size:14px;padding:16px 20px;background:#f0f7ff;color:#1f5eff;border:1px solid #dbeafe}

@media(max-width:900px){.sidebar{display:none}.desktop{display:none!important}.mobile{display:flex!important}.workspace{padding-bottom:calc(var(--bottom-nav-height) + 16px)!important}.mobile-nav{display:flex!important}}@media(min-width:901px){.mobile-nav{display:none!important}.mobile{display:none!important}}

.sidebar{width:260px;background:var(--navy);min-height:100vh;padding:24px 16px;color:#ccdbe8;position:sticky;top:0;flex:none}.mark{width:40px;height:40px;border-radius:12px;background:#3a7bff;color:#fff;display:grid;place-items:center;font-weight:800}.side-label{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:#7b99b7;margin:24px 0 8px 8px}.user{margin-top:32px;padding:12px;border-top:1px solid rgba(255,255,255,.08);display:flex;gap:10px;align-items:center}.user .avatar{width:36px;height:36px;border-radius:50%;background:#dbeafe;color:#1d4ed8;display:grid;place-items:center;font-weight:700}.user small{color:#8fa5c4;font-size:11px}.main{flex:1;min-width:0}.workspace{padding:16px 16px 100px}.kicker{font-size:11px;text-transform:uppercase;letter-spacing:.1em;color:#8f9eb0;font-weight:700}.title{font-family:'Manrope',sans-serif;font-size:24px;font-weight:800;letter-spacing:-.03em;margin:4px 0 2px}.subtitle{color:var(--muted);font-size:13px}.primary{background:var(--blue);color:#fff;padding:12px;border-radius:12px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px;width:100%;transition:transform .15s, box-shadow .15s}.primary:hover{transform:translateY(-1px);box-shadow:0 4px 12px rgba(31,94,255,.3)}.secondary{background:#eef2f6;color:var(--ink);padding:12px;border-radius:12px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px;width:100%;transition:background .2s}.secondary:hover{background:#e2e8f0}.text{color:var(--blue);font-weight:600}.icon{width:40px;height:40px;border-radius:10px;border:1px solid var(--line);display:grid;place-items:center;background:#fff;position:relative;transition:border-color .2s, box-shadow .2s}.icon:hover{border-color:var(--blue);box-shadow:0 2px 8px rgba(0,0,0,.05)}.icon svg{display:block;margin:auto}.hero-grid{display:grid;grid-template-columns:1fr;gap:18px;margin-bottom:22px}@media(min-width:600px){.hero-grid{grid-template-columns:1.3fr .7fr}}.hero{background:linear-gradient(135deg,#102a4f,#1f4b7a);border-radius:18px;padding:24px;color:#fff;position:relative;overflow:hidden;animation:heroFade .6s ease}.hero small{color:#b2cef0;font-weight:600;display:flex;align-items:center;gap:8px}.hero h2{font-size:20px;font-family:'Manrope',sans-serif;margin:12px 0 8px}.hero p{color:#d1e2f7;max-width:420px}.hero button{margin-top:18px;background:rgba(255,255,255,.12);color:#fff;padding:10px 18px;border-radius:12px;border:1px solid rgba(255,255,255,.2);display:inline-flex;align-items:center;gap:8px;font-weight:600;transition:background .2s}.hero button:hover{background:rgba(255,255,255,.2)}.coverage{background:#fff;border:1px solid var(--line);border-radius:18px;padding:20px;transition:box-shadow .2s}.coverage:hover{box-shadow:0 4px 12px rgba(0,0,0,.04)}.coverage .topline{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#596c86;font-weight:600}.coverage .topline .pill{padding:4px 10px;border-radius:99px;font-size:10px;font-weight:700}.coverage .pill.warn{background:#fff4dd;color:var(--amber)}.coverage .pill.good{background:#e7f8f1;color:#128060}.coverage strong{font-size:34px;font-weight:800;display:block;margin:8px 0 2px}.coverage p{font-size:12px;color:var(--muted);margin:0}.coverage .progress{height:6px;background:#ecf1f5;border-radius:99px;margin-top:12px;overflow:hidden}.coverage .progress span{display:block;height:100%;background:var(--amber);border-radius:inherit;transition:width .8s ease}.coverage .foot{display:flex;justify-content:space-between;font-size:11px;color:#8f9eb0;margin-top:12px}.stats{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-bottom:22px}@media(min-width:600px){.stats{grid-template-columns:repeat(4,1fr)}}.stat{background:#fff;border:1px solid var(--line);border-radius:16px;padding:14px 16px;cursor:pointer;transition:transform .2s, box-shadow .2s}.stat:hover{transform:translateY(-3px);box-shadow:0 6px 16px rgba(0,0,0,.06)}.stat span{font-size:10px;font-weight:700;color:#6f829a;text-transform:uppercase;letter-spacing:.04em}.stat strong{font-size:26px;font-weight:800;display:block;margin:4px 0 2px}.stat small{font-size:11px;color:var(--muted)}.stat.bg-blue{background:#e0f2fe}.stat.bg-green{background:#dcfce7}.stat.bg-yellow{background:#fef9c3}.stat.bg-rose{background:#fce4ec}.columns{display:grid;grid-template-columns:1fr;gap:18px}@media(min-width:700px){.columns{grid-template-columns:1.15fr .85fr}}.panel{background:#fff;border:1px solid var(--line);border-radius:16px;overflow:hidden;transition:box-shadow .2s}.panel:hover{box-shadow:0 2px 12px rgba(0,0,0,.03)}.panel-head{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;border-bottom:1px solid var(--line)}.panel-head h3{font-size:14px;font-weight:700;margin:0}.panel-head p{margin:2px 0 0;font-size:11px;color:var(--muted)}.activity{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid #f0f3f7;cursor:pointer;transition:background .15s}.activity:hover{background:#f8fafc}.activity:last-child{border-bottom:0}.activity-ico{width:30px;height:30px;border-radius:8px;background:#eef4ff;color:var(--blue);display:grid;place-items:center;flex:none}.activity-main{flex:1;min-width:0}.activity-main b{display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.activity-main span{font-size:11px;color:var(--muted)}.activity time{font-size:11px;color:var(--muted)}.pill{display:inline-block;padding:2px 10px;border-radius:99px;font-size:10px;font-weight:700}.pill.good{background:#e7f8f1;color:#128060}.pill.warning{background:#fff4dd;color:var(--amber)}.pill.danger{background:#fce4ec;color:#d84e62}.pill.inactive{background:#e5e7eb;color:#6b7280}.toolbar{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;flex-wrap:wrap}.search{position:relative;flex:1;max-width:340px;min-width:160px}.search svg{position:absolute;left:10px;top:11px;color:#8f9eb0}.search input{width:100%;padding:10px 12px 10px 36px;border:1px solid var(--line);border-radius:12px;background:#fff;outline:0;font-size:14px;transition:border-color .2s, box-shadow .2s}.search input:focus{border-color:var(--blue);box-shadow:0 0 0 3px #eef4ff}.count{font-size:12px;color:var(--muted)}.table-wrap{overflow:auto}.table{width:100%;border-collapse:collapse;font-size:13px}.table th{background:#f9fafc;color:#7b8ba0;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;padding:10px 12px;text-align:left;border-bottom:1px solid var(--line)}.table td{padding:10px 12px;border-bottom:1px solid #f0f3f7}.mobile-list{display:block}@media(min-width:700px){.mobile-list{display:none}.table-wrap{display:block}}@media(max-width:699px){.table-wrap{display:none}}.mobile-list article{background:#fff;border:1px solid var(--line);border-radius:14px;margin-bottom:10px;padding:14px 16px;position:relative;transition:border-color .2s}.mobile-list article:hover{border-color:var(--blue)}.mobile-list article .top-row{display:flex;justify-content:space-between;align-items:center}.mobile-list article .top-row .name{font-weight:600;font-size:14px}.mobile-list article .top-row .status{font-size:11px}.mobile-list article .details{font-size:12px;color:var(--muted);margin-top:4px}.mobile-list article .actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;align-items:center;border-top:1px solid #f0f3f7;padding-top:10px}.mobile-list article .actions button{background:transparent;border:none;padding:6px 8px;border-radius:8px;display:inline-flex;align-items:center;gap:4px;font-size:12px;transition:background .15s}.mobile-list article .actions button:hover{background:#f1f5f9}.mobile-list article .actions .status-trigger{color:#8b5cf6;cursor:pointer}.mobile-list article .actions .status-trigger svg{width:18px;height:18px}.mobile-list article .actions .status-select-wrapper{position:relative;display:inline-block}.mobile-list article .actions .status-select-wrapper select{position:absolute;top:0;left:0;width:100%;height:100%;opacity:0;cursor:pointer}.designation{border-radius:16px;overflow:hidden}.designation-row{display:flex;flex-wrap:wrap;padding:14px 16px;border-bottom:1px solid #f0f3f7;gap:10px;align-items:center}.designation-row:last-child{border-bottom:0}.designation-row b{min-width:120px;font-weight:600;font-size:14px}.designation-row .type{font-size:11px;color:var(--muted);background:#eef2f6;padding:2px 10px;border-radius:99px;margin-left:8px}.designation-row select{padding:8px 12px;border:1px solid var(--line);border-radius:12px;background:#fff;min-width:160px;flex:1;transition:border-color .2s}.designation-row select:focus{border-color:var(--blue);outline:0}.designation-row .warning-note{width:100%;font-size:11px;color:#a16b1a;background:#fff4dd;padding:8px 12px;border-radius:8px;display:flex;align-items:center;gap:8px;margin-top:4px}.designation .footer{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;border-top:1px solid var(--line)}.designation .footer span{font-size:12px;color:var(--muted)}.form-grid{display:grid;grid-template-columns:1fr;gap:14px}@media(min-width:600px){.form-grid{grid-template-columns:1fr 1fr}}.field{display:block;font-size:12px;font-weight:600;color:#3a4a5e}.field input,.field select{width:100%;padding:10px 12px;border:1px solid var(--line);border-radius:12px;background:#fff;margin-top:4px;font-size:13px;transition:border-color .2s}.field input:focus,.field select:focus{outline:0;border-color:var(--blue);box-shadow:0 0 0 3px #eef4ff}.form-actions{display:flex;justify-content:flex-end;gap:10px;margin-top:20px;padding-top:16px;border-top:1px solid var(--line)}.history-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px}.mobile-nav{position:fixed;bottom:8px;left:8px;right:8px;z-index:40;background:rgba(14,35,65,.95);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-radius:18px;height:64px;display:flex;justify-content:space-around;align-items:center;padding:4px;box-shadow:0 8px 28px rgba(0,0,0,.25)}.mobile-nav button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:9px;padding:4px 10px;border-radius:12px;height:48px;min-width:52px;color:#a9bad4;transition:.15s}.mobile-nav button.active{background:#fff;color:var(--navy);font-weight:700}
.install-banner{position:fixed;bottom:80px;left:50%;transform:translateX(-50%);z-index:40;background:#fff;padding:14px 20px;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.15);display:none;align-items:center;gap:16px;max-width:440px;width:90%;border:1px solid var(--line);animation:bannerSlide .4s ease}.install-banner.show{display:flex}.install-banner p{margin:0;font-size:13px;flex:1}.install-banner .btn{font-size:12px;padding:8px 14px}
.designation-agent-row{display:flex;gap:10px;align-items:center;margin-top:6px}
.designation-agent-row select{flex:1}
.designation-agent-row button{color:var(--muted);padding:4px 8px;border-radius:8px;background:#eef2f6;transition:background .15s}
.designation-agent-row button:hover{background:#dce1e8}.designation-add-btn{display:inline-flex;align-items:center;gap:7px;margin-top:15px;padding:9px 13px;border:1px dashed #a9c1f5;border-radius:10px;background:#f5f8ff;color:var(--blue);font-size:12px;font-weight:700;transition:background .15s,border-color .15s,transform .15s}.designation-add-btn:hover{background:#eaf0ff;border-color:var(--blue);transform:translateY(-1px)}.history-detail{margin-bottom:18px}.history-detail-head{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:16px 18px;border-bottom:1px solid var(--line)}.history-detail-head h2{margin:0;font-family:'Manrope',sans-serif;font-size:20px}.history-detail-head p{margin:4px 0 0;color:var(--muted);font-size:12px}.history-detail-list{padding:4px 16px}.history-detail-row{display:flex;justify-content:space-between;gap:16px;padding:12px 0;border-bottom:1px solid #f0f3f7;font-size:13px}.history-detail-row:last-child{border-bottom:0}.history-detail-row span:last-child{color:var(--muted);text-align:right}@media(max-width:600px){.history-detail-head{flex-direction:column}.history-detail-row{align-items:flex-start;flex-direction:column;gap:4px}.history-detail-row span:last-child{text-align:left}}
.station-tabs{display:flex;gap:6px;flex-wrap:nowrap;margin-bottom:16px;border-bottom:1px solid var(--line);padding-bottom:12px;overflow-x:auto;white-space:nowrap;scrollbar-width:none}.station-tabs::-webkit-scrollbar{display:none}.station-tabs button{padding:6px 14px;border-radius:30px;font-weight:600;font-size:12px;background:transparent;color:var(--muted);transition:all .2s;border:1px solid transparent;flex-shrink:0}.station-tabs button:hover{background:#eef4ff;color:var(--blue)}.station-tabs button.active{background:var(--blue);color:#fff;border-color:var(--blue)}
.card-station{cursor:pointer;transition:transform .2s, border-color .2s, box-shadow .2s;border:2px solid transparent;border-radius:16px;padding:16px;background:#fff;border:1px solid var(--line)}.card-station:hover{border-color:var(--blue);transform:translateY(-2px);box-shadow:0 6px 16px rgba(0,0,0,.05)}.card-station.inactive{opacity:0.5;cursor:default}.card-station.inactive:hover{border-color:transparent;transform:none;box-shadow:none}.card-station .badge{background:var(--blue);color:#fff;padding:2px 12px;border-radius:99px;font-size:11px;font-weight:700}
.alert-item{padding:12px 16px;border-bottom:1px solid #f0f3f7;display:flex;gap:12px;align-items:center;cursor:pointer;transition:background .15s}.alert-item:hover{background:#f8fafc}.alert-item:last-child{border-bottom:0}.alert-item .alert-icon{width:32px;height:32px;border-radius:8px;display:grid;place-items:center;flex:none}.alert-item .alert-icon.warning{background:#fff4dd;color:var(--amber)}.alert-item .alert-icon.danger{background:#fce4ec;color:var(--red)}.alert-item .alert-content{flex:1}.alert-item .alert-content b{display:block;font-size:13px}.alert-item .alert-content span{font-size:11px;color:var(--muted)}
.notif-drawer .drawer>aside .drawer-header{margin-bottom:0}.notif-drawer .drawer>aside .notif-empty{color:var(--muted);padding:30px 20px;text-align:center;font-size:14px}
.station-detail-header{display:flex;flex-direction:column;gap:12px;margin-bottom:20px}.station-detail-header .top{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap}.station-detail-header .top .back-btn{padding:6px 12px;border-radius:10px;background:#eef2f6;display:flex;align-items:center;gap:6px;font-size:13px;font-weight:600;transition:background .2s}.station-detail-header .top .back-btn:hover{background:#e2e8f0}.station-detail-header .title-block h1{font-size:22px;margin:0}.station-detail-header .title-block p{margin:2px 0 0;font-size:13px;color:var(--muted)}.station-detail-header .add-btn{width:100%}.agent-card{border:1px solid var(--line);border-radius:14px;padding:14px 16px;margin-bottom:10px;background:#fff;transition:border-color .2s, box-shadow .2s}.agent-card:hover{border-color:var(--blue);box-shadow:0 2px 8px rgba(0,0,0,.03)}.agent-card .top-row{display:flex;justify-content:space-between;align-items:center}.agent-card .top-row .name{font-weight:700;font-size:15px}.agent-card .top-row .status-pill{font-size:11px}.agent-card .details-row{display:flex;gap:12px;font-size:12px;color:var(--muted);margin-top:4px;flex-wrap:wrap}.agent-card .actions-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;border-top:1px solid #f0f3f7;padding-top:10px;align-items:center;justify-content:space-between}.agent-card .actions-row .left-actions{display:flex;gap:6px;flex-wrap:wrap}.agent-card .actions-row .status-selector{display:flex;align-items:center;gap:4px;cursor:pointer;color:#8b5cf6;font-size:13px;font-weight:500;padding:4px 10px;border-radius:8px;background:#f3f0ff;border:1px solid #e9dfff;transition:background .2s}.agent-card .actions-row .status-selector:hover{background:#ede7ff}.agent-card .actions-row .status-selector svg{width:18px;height:18px}
@keyframes heroFade{0%{opacity:0;transform:translateY(10px)}100%{opacity:1;transform:translateY(0)}}
@keyframes bannerSlide{0%{transform:translateX(-50%) translateY(20px);opacity:0}100%{transform:translateX(-50%) translateY(0);opacity:1}}
.export-text-page{font-family:'DM Sans',sans-serif;padding:20px;max-width:700px;margin:0 auto}.export-text-page .pos-title{font-weight:700;font-size:18px;margin-top:20px;margin-bottom:8px;border-bottom:2px solid var(--line);padding-bottom:6px}.export-text-page .agent-item{font-size:15px;padding:4px 0 4px 20px;color:var(--ink)}.export-text-page .share-btn{display:flex;align-items:center;justify-content:center;gap:10px;background:#25D366;color:#fff;border:none;border-radius:12px;padding:14px;font-size:16px;font-weight:600;width:100%;margin-top:30px;transition:transform .15s, box-shadow .15s;cursor:pointer}.export-text-page .share-btn:hover{transform:scale(1.02);box-shadow:0 6px 20px rgba(37,211,102,.4)}
.date-header{display:flex;flex-direction:column;gap:8px;margin-bottom:12px}.date-header .date-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.date-header .date-row .date-text{font-size:16px;font-weight:600;color:var(--ink)}.date-header .date-row .edit-btn{display:flex;align-items:center;gap:6px;padding:4px 12px;border-radius:30px;background:#eef4ff;color:var(--blue);font-size:13px;font-weight:600;border:1px solid #dbeafe;transition:background .2s}.date-header .date-row .edit-btn:hover{background:#dce6f5}.date-header .date-row .edit-btn svg{width:18px;height:18px}
.tag{display:inline-flex;align-items:center;gap:6px;background:#eef4ff;color:var(--blue);padding:4px 12px;border-radius:20px;font-size:13px;font-weight:500;margin:3px;border:1px solid #dbeafe}.tag .remove{background:#fee2e2;border:1px solid #fca5a5;color:#dc2626;cursor:pointer;padding:2px 6px;display:flex;align-items:center;font-weight:700;font-size:18px;border-radius:50%;transition:transform .15s, background .15s;line-height:1;width:26px;height:26px;justify-content:center}.tag .remove:hover{transform:scale(1.2);background:#fecaca}
.service-order-item{background:#fef3c7;border-left:4px solid var(--amber);padding:8px 12px;margin-bottom:6px;border-radius:6px;display:flex;align-items:center;gap:8px}.service-order-item strong{color:#92400e;flex:1}.service-order-item .remove{background:#fee2e2;border:1px solid #fca5a5;color:#dc2626;cursor:pointer;padding:2px 6px;display:flex;align-items:center;font-weight:700;font-size:18px;border-radius:50%;transition:transform .15s, background .15s;line-height:1;width:26px;height:26px;justify-content:center}.service-order-item .remove:hover{transform:scale(1.2);background:#fecaca}
.access-denied{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 20px;text-align:center;min-height:300px}.access-denied .icon{width:72px;height:72px;color:#d84e62;margin-bottom:16px}.access-denied h2{font-size:22px;font-weight:700;color:#13243d;margin-bottom:8px}.access-denied p{color:#728198;max-width:400px;margin-bottom:20px}
</style>
</head>
<body><div id="app"></div><div id="toast"></div>
<div class="install-banner" id="installBanner"><p>📲 Installez RépartiPol pour un accès rapide et hors ligne.</p><button class="primary btn" id="installBtn">Installer</button><button class="secondary btn" id="installDismiss">Plus tard</button></div>
<script>
(function(){
"use strict";

// ==================== SESSION ====================
let currentUser = null;
try {
  const u = localStorage.getItem('repartipol-user');
  if(u) currentUser = JSON.parse(u);
} catch(e){}

const USERS = [
  { login: 'admin', password: 'administrateur', role: 'admin' },
  { login: 'user', password: 'utilisateur', role: 'user' }
];

function login(login, password){
  const user = USERS.find(u => u.login === login && u.password === password);
  if(user){
    currentUser = user;
    localStorage.setItem('repartipol-user', JSON.stringify(user));
    render();
    return true;
  }
  return false;
}
function logout(){
  currentUser = null;
  localStorage.removeItem('repartipol-user');
  render();
}
function isAdmin(){ return currentUser && currentUser.role === 'admin'; }
function isLoggedIn(){ return currentUser !== null; }

// ==================== DONNÉES INITIALES ====================
const STATIONS = [];
const PERSONNEL_DATA = [];
const POSITIONS_DATA = [];
const SEED_DESIGNATIONS = [];
const SEED_REPOS = [];
const SEED_SERVICES_ORDRE = [];
const SEED_PERMISSIONS = [];

// ==================== CHARGEMENT / SAUVEGARDE ====================
function load(){
  const defaultData = {
    stations: STATIONS,
    personnel: PERSONNEL_DATA,
    positions: POSITIONS_DATA,
    designations: SEED_DESIGNATIONS,
    repos: SEED_REPOS,
    servicesOrdre: SEED_SERVICES_ORDRE,
    permissions: SEED_PERMISSIONS,
    account: { firstName: 'Administrateur', lastName: '', email: 'admin@repartipol.local' }
  };
  try {
    const raw = localStorage.getItem('repartipol-html');
    if(!raw) return defaultData;
    const parsed = JSON.parse(raw);
    if(!parsed || !Array.isArray(parsed.stations) || !Array.isArray(parsed.personnel) ||
       !Array.isArray(parsed.positions) || !Array.isArray(parsed.designations)) {
      console.warn('Données corrompues, réinitialisation.');
      localStorage.removeItem('repartipol-html');
      return defaultData;
    }
    parsed.personnel = parsed.personnel.map(p => ({
      ...p,
      status: p.status || 'disponible',
      miseDisposition: p.miseDisposition || '',
      ppPositionId: p.ppPositionId || null,
      permissionDebut: p.permissionDebut || null,
      permissionFin: p.permissionFin || null,
      createdAt: p.createdAt || new Date().toISOString()
    }));
    parsed.repos = parsed.repos || [];
    parsed.servicesOrdre = parsed.servicesOrdre || [];
    parsed.permissions = parsed.permissions || [];
    parsed.account = parsed.account || defaultData.account;
    return parsed;
  } catch(e) {
    console.error('Erreur chargement:', e);
    localStorage.removeItem('repartipol-html');
    return defaultData;
  }
}

function save(){
  try {
    localStorage.setItem('repartipol-html', JSON.stringify(S));
  } catch(e) {
    console.error('Erreur sauvegarde:', e);
  }
}

let S = load();

// ==================== ÉTAT GLOBAL ====================
let page = 'dashboard';
let menu = false;
let modal = '';
let historyAgentId = null;
let editId = null;
let search = '';
let openId = null;
let dashSearch = '';
let selectedStationId = S.stations.length ? S.stations[0].id : null;
let pendingDesignations = {};
let activeStationId = S.stations.length ? S.stations[0].id : null;
let selectedStationForPersonnel = null;
let notifDrawer = false;
let exportTextData = '';
let editingDate = null;
let currentDesignationDate = null;

window.search = search;
window.openId = openId;
window.dashSearch = dashSearch;

function refreshPendingForDate(date){
  pendingDesignations = {};
  const des = S.designations.filter(d => d.date === date);
  des.forEach(d => {
    if(!pendingDesignations[d.positionId]) pendingDesignations[d.positionId] = [];
    pendingDesignations[d.positionId].push(d.personnelId);
  });
  S.personnel.forEach(p => {
    if(p.status === 'PP' && p.ppPositionId) {
      const posId = p.ppPositionId;
      if(!pendingDesignations[posId]) pendingDesignations[posId] = [];
      if(!pendingDesignations[posId].includes(p.id)) {
        pendingDesignations[posId].push(p.id);
      }
    }
  });
  currentDesignationDate = date;
}
refreshPendingForDate(todayStr());

// ==================== FONCTIONS UTILITAIRES ====================
function esc(v){ return String(v??'').replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c])); }
function I(n,s=18){ return `<i data-lucide="${n}" width="${s}" height="${s}"></i>`; }
function A(id){ return S.personnel.find(x=>x.id==id); }
function P(id){ return S.positions.find(x=>x.id==id); }
function St(id){ return S.stations.find(x=>x.id==id); }
function fmt(x){ return new Date(x+'T12:00:00').toLocaleDateString('fr-FR',{day:'2-digit',month:'short'}); }
function fmtFull(x){ return new Date(x+'T12:00:00').toLocaleDateString('fr-FR',{day:'2-digit',month:'long',year:'numeric'}); }
function todayStr(){ return new Date().toISOString().slice(0,10); }
function ymd(d){ return d.toISOString().slice(0,10); }
function isTomorrow(dateStr){
  const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
  return dateStr === tomorrow.toISOString().slice(0,10);
}

function statusLabel(s){
  const map = {
    'disponible': 'Disponible',
    'congé': 'Congé',
    'malade': 'Malade',
    'permissionnaire': 'Permissionnaire',
    'déposer': 'Déposer',
    'service d\'ordre': 'Service d\'ordre',
    'AD': 'AD',
    'PP': 'PP',
    'désactivé': 'Désactivé'
  };
  return map[s] || s;
}
function statusPill(s){
  const color = s==='disponible' ? 'good' : s==='désactivé' ? 'inactive' : s==='PP' ? 'warning' : s==='déposer'||s==='malade'||s==='congé'||s==='permissionnaire' ? 'danger' : 'warning';
  return `<span class="pill ${color}">${statusLabel(s)}</span>`;
}

function isElementAvailableForDesignation(agent, dateStr){
  if(!agent) return false;
  if(agent.status === 'désactivé' || agent.status === 'congé' || agent.status === 'malade' || agent.status === 'permissionnaire' || agent.status === 'déposer') return false;
  if(agent.permissionDebut && agent.permissionFin){
    const d = new Date(dateStr);
    const deb = new Date(agent.permissionDebut);
    const fin = new Date(agent.permissionFin);
    if(d >= deb && d <= fin) return false;
  }
  const reposToday = S.repos.some(r => r.personnelId === agent.id && r.date === dateStr);
  if(reposToday) return false;
  if(agent.status === 'AD') return false;
  return true;
}

function isBlocked(agentId, positionId, dateStr){
  const agent = A(agentId);
  if(agent && agent.status === 'PP' && agent.ppPositionId === positionId) return false;
  let d = new Date(dateStr);
  for(let i=1; i<=3; i++){
    let d2 = new Date(d); d2.setDate(d2.getDate() - i);
    let day = d2.toISOString().slice(0,10);
    let found = S.designations.some(x => x.positionId===positionId && x.personnelId===agentId && x.date===day);
    if(!found) return false;
  }
  return true;
}

function isStale(agentId, positionId, dateStr){
  const agent = A(agentId);
  if(agent && agent.status === 'PP' && agent.ppPositionId === positionId) return false;
  let ds = S.designations.filter(d => d.personnelId===agentId && d.positionId===positionId);
  ds.sort((a,b)=>b.date.localeCompare(a.date));
  const last = ds.length ? ds[0].date : null;
  if(!last) return true;
  let diff = Math.floor((new Date(dateStr) - new Date(last)) / 86400000);
  return diff >= 5;
}

// ==================== NAVIGATION ====================
function go(nextPage){
  page = nextPage;
  menu = false;
  modal = '';
  editId = null;
  search = '';
  openId = null;
  historyAgentId = null;
  if(page !== 'personnel') selectedStationForPersonnel = null;
  if(page !== 'exportTexte') exportTextData = '';
  if(page !== 'designation' && page !== 'exportTexte' && page !== 'permissions') {
    editingDate = null;
    refreshPendingForDate(todayStr());
  }
  render();
}

function closeMenu(){ menu = false; render(); }
function closeModal(){ modal = ''; editId = null; render(); }
function toggleNotifDrawer(){ notifDrawer = !notifDrawer; render(); }
function closeNotifDrawer(){ notifDrawer = false; render(); }
function clearAllNotifications(){ notifDrawer = false; go('alertes'); toast('Notifications marquées comme lues'); }

// ==================== EXPOSITION GLOBALE ====================
window.go = go;
window.openModal = openModal;
window.removeItem = removeItem;
window.toast = toast;
window.showInstallBanner = showInstallBanner;
window.saveAccount = saveAccount;
window.changePassword = changePassword;
window.resetToday = resetToday;
window.saveDesignations = saveDesignations;
window.setDesignation = setDesignation;
window.saveModal = saveModal;
window.render = render;
window.toggleMenu = function(){ menu = !menu; render(); };
window.closeMenu = closeMenu;
window.closeModal = closeModal;
window.addAgentToPosition = addAgentToPosition;
window.removeAgentFromPosition = removeAgentFromPosition;
window.showAgentHistory = showAgentHistory;
window.exportPDF = exportPDF;
window.showAgentHistoryFromDesignation = showAgentHistoryFromDesignation;
window.selectStation = function(id){ selectedStationId = id; render(); };
window.setActiveStation = function(id){ activeStationId = id; render(); };
window.showStationPersonnel = function(id){ selectedStationForPersonnel = id; render(); };
window.backToStationList = function(){ selectedStationForPersonnel = null; render(); };
window.changeAgentStatus = changeAgentStatus;
window.toggleNotifDrawer = toggleNotifDrawer;
window.closeNotifDrawer = closeNotifDrawer;
window.clearAllNotifications = clearAllNotifications;
window.toggleDisableAgent = toggleDisableAgent;
window.exportAgentsPDF = exportAgentsPDF;
window.shareWhatsApp = shareWhatsApp;
window.openDatePicker = openDatePicker;
window.resetToToday = resetToToday;
window.login = login;
window.logout = logout;
window.isAdmin = isAdmin;
window.openReposModal = openReposModal;
window.openServiceOrdreModal = openServiceOrdreModal;
window.openPermissionsHistory = openPermissionsHistory;
window.addRepos = addRepos;
window.removeRepos = removeRepos;
window.saveRepos = saveRepos;
window.addServiceOrdre = addServiceOrdre;
window.removeServiceOrdre = removeServiceOrdre;
window.saveServiceOrdre = saveServiceOrdre;

// ==================== RENDU ====================
function render(){
  if(!isLoggedIn()){
    document.getElementById('app').innerHTML = loginPage();
    return;
  }
  try {
    document.getElementById('app').innerHTML = shell();
    if(typeof lucide !== 'undefined' && lucide.createIcons) lucide.createIcons();
    if(page === 'designation') applyPendingSelections();
    handleInstallBanner();
    document.querySelectorAll('.toast').forEach(el => {
      if(el.textContent) el.classList.add('show');
    });
  } catch(e) {
    console.error('Erreur dans render:', e);
    document.getElementById('app').innerHTML = `<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#f4f7fb;font-family:Arial,sans-serif;">
      <div style="max-width:520px;width:100%;background:white;padding:30px;border-radius:18px;box-shadow:0 15px 40px rgba(0,0,0,.08);">
        <h1 style="margin-top:0;color:#0e2341;">RépartiPol</h1>
        <p style="color:#d84e62;font-weight:700;">Une erreur empêche l'application de démarrer.</p>
        <pre style="background:#f8fafc;padding:15px;border-radius:10px;overflow:auto;font-size:12px;white-space:pre-wrap;">${esc(e?.stack || e?.message || e)}</pre>
        <button onclick="localStorage.removeItem('repartipol-html');location.reload()" style="margin-top:15px;background:#1f5eff;color:white;padding:11px 18px;border-radius:10px;font-weight:700;">Réinitialiser les données</button>
      </div>
    </div>`;
  }
}

function loginPage(){
  return `<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;background:#f4f7fb;padding:20px;font-family:'DM Sans',sans-serif;">
    <div style="max-width:400px;width:100%;background:#fff;border-radius:24px;padding:30px;box-shadow:0 20px 60px rgba(0,0,0,.08);">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:24px;">
        <span style="width:48px;height:48px;border-radius:14px;background:#3a7bff;color:#fff;display:grid;place-items:center;font-weight:800;font-size:22px;">RP</span>
        <div><b style="font-size:22px;font-family:'Manrope',sans-serif;">RépartiPol</b><div style="font-size:13px;color:#728198;">Organisation opérationnelle</div></div>
      </div>
      <form onsubmit="event.preventDefault();login(document.getElementById('loginInput').value, document.getElementById('passwordInput').value) || toast('Identifiants incorrects','error');">
        <div style="margin-bottom:16px;">
          <label style="font-weight:600;font-size:14px;color:#3a4a5e;">Identifiant</label>
          <input id="loginInput" type="text" value="admin" style="width:100%;padding:12px;border:1px solid #e6edf5;border-radius:12px;margin-top:4px;font-size:14px;">
        </div>
        <div style="margin-bottom:20px;">
          <label style="font-weight:600;font-size:14px;color:#3a4a5e;">Mot de passe</label>
          <input id="passwordInput" type="password" value="administrateur" style="width:100%;padding:12px;border:1px solid #e6edf5;border-radius:12px;margin-top:4px;font-size:14px;">
        </div>
        <button type="submit" style="width:100%;padding:14px;background:#1f5eff;color:#fff;border:none;border-radius:12px;font-weight:700;font-size:16px;cursor:pointer;transition:transform .15s,box-shadow .15s;" onmouseover="this.style.transform='translateY(-1px)';this.style.boxShadow='0 4px 12px rgba(31,94,255,.3)'" onmouseout="this.style.transform='';this.style.boxShadow=''">Se connecter</button>
      </form>
      <div style="margin-top:16px;font-size:12px;color:#728198;text-align:center;">admin / administrateur · user / utilisateur</div>
    </div>
  </div>`;
}

function shell(){
  return `<div class="app">
    <aside class="sidebar">
      <div class="flex items-center gap-3 px-2 pb-6 border-b border-white/10">
        <span class="mark">RP</span>
        <div><b class="block text-white font-display text-lg">RépartiPol</b><small>Organisation opérationnelle</small></div>
      </div>
      <div class="side-label">Pilotage</div>
      ${navItem('dashboard','Vue d’ensemble','layout-grid')}
      ${navItem('designation','Désignations','calendar-days')}
      <div class="side-label">Ressources</div>
      ${navItem('personnel','Personnel','users')}
      ${navItem('positions','Positions','map-pin')}
      ${navItem('commissariats','Commissariats','building-2')}
      <div class="side-label">Suivi</div>
      ${navItem('alertes','Alertes','alert-triangle')}
      ${navItem('historique','Historique','history')}
      ${navItem('parametres','Paramètres','settings-2')}
      <div class="user"><span class="avatar">${S.account.firstName[0]}</span><div><b>${esc(S.account.firstName)} ${esc(S.account.lastName)}</b><small>${isAdmin() ? 'Admin' : 'Utilisateur'} · <a href="#" onclick="logout();return false;" style="color:#8fa5c4;text-decoration:underline;">Déconnexion</a></small></div></div>
      <div style="margin-top:12px;border-top:1px solid rgba(255,255,255,.08);padding-top:12px;">
        <button onclick="logout()" style="width:100%;padding:8px;background:rgba(255,255,255,.1);color:#fff;border-radius:8px;display:flex;align-items:center;gap:8px;font-size:13px;transition:background .2s;" onmouseover="this.style.background='rgba(255,255,255,.2)'" onmouseout="this.style.background='rgba(255,255,255,.1)'">${I('log-out',16)} Déconnexion</button>
      </div>
    </aside>
    <main class="main">
      ${topbar()}
      <div class="workspace p-4 lg:p-9">${view()}</div>
      ${mobileNav()}
    </main>
    ${drawer()}
    ${modalView()}
    ${notifDrawerView()}
  </div>`;
}

function navItem(p,label,icon){
  let active = page===p ? 'bg-white text-navy font-bold' : 'text-slate-300';
  return `<button class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left ${active}" onclick="go('${p}')">${I(icon,18)}<span class="flex-1">${label}</span>${page===p?I('chevron-right',15):''}</button>`;
}

function topbar(){
  let labels = {dashboard:'Vue d’ensemble',designation:'Désignations',personnel:'Personnel',positions:'Positions',commissariats:'Commissariats',alertes:'Alertes',historique:'Historique',parametres:'Paramètres',exportTexte:'Export Texte',permissions:'Historique Permissions'};
  let label = labels[page] || 'Vue d’ensemble';
  let alertCount = getAlerts().length;
  
  let stationSelect = `<select onchange="setActiveStation(parseInt(this.value))" class="bg-transparent border border-slate-300 rounded-lg px-2 py-1 text-sm font-medium">
    ${S.stations.map(st => `<option value="${st.id}" ${st.id===activeStationId?'selected':''}>${esc(st.name)}</option>`).join('')}
  </select>`;

  return `<header class="h-[72px] lg:h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-9 sticky top-0 z-20">
    <div class="mobile flex items-center gap-2">
      <span class="w-9 h-9 rounded-xl bg-blue-50 text-navy grid place-items-center font-extrabold">RP</span>
      <div><b class="font-display">RépartiPol</b><small class="block text-[10px] text-slate-400">${label}</small></div>
    </div>
    <div class="desktop flex items-center gap-4">
      <div><small class="block text-[10px] uppercase tracking-[.16em] font-bold text-slate-400">Unité active</small>${stationSelect}</div>
      <span class="text-xs text-slate-500"><i class="inline-block w-2 h-2 mr-2 rounded-full bg-emerald-400"></i>Données locales</span>
    </div>
    <div class="flex items-center gap-3">
      <span class="desktop text-xs text-slate-500"><i class="inline-block w-2 h-2 mr-2 rounded-full bg-emerald-400"></i>Données locales</span>
      <button class="icon" onclick="toggleNotifDrawer()">${I('bell',18)}${alertCount?`<b class="text-[9px] text-white bg-brand rounded-full px-1 absolute -mt-7 ml-5">${alertCount}</b>`:''}</button>
      <button class="icon mobile" onclick="toggleMenu()">${I('menu',20)}</button>
    </div>
  </header>`;
}

function mobileNav(){
  let items = [
    ['dashboard','Accueil','layout-grid'],
    ['designation','Service','calendar-days'],
    ['personnel','Agents','users'],
    ['commissariats','Commissariats','building-2']
  ];
  return `<nav class="mobile-nav hidden fixed bottom-2 left-2 right-2 h-16 z-30 rounded-2xl bg-navy/95 text-white justify-around p-1 shadow-xl">
    ${items.map(([p,label,icon]) => `<button class="${page===p?'active':''}" onclick="go('${p}')">${I(icon,19)}<span>${label}</span></button>`).join('')}
    <button class="${page==='parametres'?'active':''}" onclick="go('parametres')">${I('settings-2',19)}<span>Paramètres</span></button>
  </nav>`;
}

function drawer(){
  if(!menu) return '';
  return `<div class="drawer open" onclick="if(event.target===this){closeMenu()}">
    <aside>
      <div class="drawer-header">
        <h2>${I('menu',22)} Menu</h2>
        <button class="icon" onclick="closeMenu()" aria-label="Fermer le menu">${I('x',18)}</button>
      </div>
      <div class="p-4 space-y-1">
        ${[['dashboard','Vue d’ensemble','layout-grid'],['designation','Désignations','calendar-days'],['personnel','Personnel','users'],['positions','Positions','map-pin'],['commissariats','Commissariats','building-2'],['alertes','Alertes','alert-triangle'],['historique','Historique','history'],['parametres','Paramètres','settings-2']].map(([p,label,icon]) =>
          `<button class="w-full flex gap-3 items-center p-3 rounded-xl ${page===p?'bg-blue-50 text-brand':''}" onclick="go('${p}')">${I(icon,18)}<span>${label}</span></button>`
        ).join('')}
        <button class="w-full flex gap-3 items-center p-3 rounded-xl text-red-600 hover:bg-red-50" onclick="logout()">${I('log-out',18)} Déconnexion</button>
      </div>
      <div class="border-t pt-4 px-4">
        <button class="w-full p-3 flex gap-3" onclick="showInstallBanner()">${I('download',17)}Installer l’application</button>
      </div>
    </aside>
  </div>`;
}

// ==================== NOTIFICATIONS ====================
function notifDrawerView(){
  if(!notifDrawer) return '';
  const alerts = getAlerts();
  return `<div class="drawer open notif-drawer" onclick="if(event.target===this){closeNotifDrawer()}">
    <aside>
      <div class="drawer-header">
        <h2>${I('bell',20)} Notifications</h2>
        <div class="flex gap-2">
          ${alerts.length ? `<button class="secondary text-sm" onclick="clearAllNotifications()" style="padding:6px 12px;width:auto;">Effacer tout</button>` : ''}
          <button class="icon" onclick="closeNotifDrawer()" aria-label="Fermer">${I('x',18)}</button>
        </div>
      </div>
      <div class="p-2">
        ${alerts.length ? alerts.map(a => `
          <div class="alert-item" onclick="closeNotifDrawer();go('alertes')">
            <div class="alert-icon ${a.type}">${I(a.icon,16)}</div>
            <div class="alert-content">
              <b>${esc(a.title)}</b>
              <span>${esc(a.message)}</span>
            </div>
          </div>
        `).join('') : `<div class="notif-empty">Aucune notification</div>`}
      </div>
    </aside>
  </div>`;
}

// ==================== ALERTES ====================
function getAlerts(){
  const today = todayStr();
  const alerts = [];
  S.positions.forEach(p => {
    const hasDesignation = S.designations.some(d => d.positionId === p.id && d.date === today);
    if(!hasDesignation){
      const station = St(p.stationId);
      alerts.push({
        type: 'warning',
        icon: 'alert-triangle',
        title: `Position non couverte : ${p.nom}`,
        message: `Aucun élément désigné aujourd'hui pour ${station?station.name:'unité inconnue'}`
      });
    }
  });
  S.personnel.forEach(agent => {
    if(agent.status !== 'disponible') return;
    const last = S.designations.filter(d => d.personnelId === agent.id).sort((a,b)=>b.date.localeCompare(a.date))[0];
    if(last){
      const diff = Math.floor((new Date(today) - new Date(last.date)) / 86400000);
      if(diff >= 5){
        const pos = P(last.positionId);
        alerts.push({
          type: 'danger',
          icon: 'clock',
          title: `Élément ${agent.prenom} ${agent.nom} en alerte`,
          message: `Dernière désignation le ${fmt(last.date)} sur ${pos?pos.nom:'position inconnue'}`
        });
      }
    }
  });
  return alerts;
}

// ==================== VUES ====================
function view(){
  if(page==='dashboard') return dashboardView();
  if(page==='designation') return designationView();
  if(page==='personnel') return personnelView();
  if(page==='positions') return positionsView();
  if(page==='commissariats') return commissariatsView();
  if(page==='alertes') return alertesView();
  if(page==='historique') return historyView();
  if(page==='parametres') return settingsView();
  if(page==='exportTexte') return exportTextView();
  if(page==='permissions') return permissionsHistoryView();
  return '';
}

// ==================== DASHBOARD ====================
function dashboardView(){
  let today = todayStr();
  let al = getAlerts();
  let assignedToday = S.designations.filter(d => d.date===today).length;
  let rate = S.positions.length ? Math.round(assignedToday / S.positions.length * 100) : 0;
  let filteredStations = S.stations.filter(s => s.name.toLowerCase().includes(dashSearch.toLowerCase()) || s.chief.toLowerCase().includes(dashSearch.toLowerCase()));
  let filteredPersonnel = S.personnel.filter(p => (p.prenom+' '+p.nom).toLowerCase().includes(dashSearch.toLowerCase()) || p.grade?.toLowerCase().includes(dashSearch.toLowerCase()));
  return `<section>
    <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
      <div><small class="kicker">${today?fmt(today):'Aujourd\'hui'}</small><h1 class="title">Bonjour, Administrateur</h1><p class="subtitle">Préparez le service du jour avec une vue claire de vos équipes.</p></div>
      <div class="desktop flex gap-2 flex-wrap">
        <button class="secondary" onclick="go('commissariats')">${I('building-2',17)}Gérer les commissariats</button>
        <button class="primary" onclick="go('designation')">${I('plus',17)}Nouvelle désignation</button>
        <button class="secondary" onclick="exportPDF()">${I('file-text',17)}Exporter en PDF</button>
      </div>
    </div>
    <div class="toolbar">
      <label class="search">${I('search',17)}<input value="${esc(dashSearch)}" oninput="dashSearch=this.value;render()" placeholder="Rechercher un élément ou un commissariat…"></label>
    </div>
    <div class="hero-grid">
      <div class="hero"><small>${I('activity',14)} Centre de coordination</small><h2>Un service mieux réparti, une présence mieux pilotée.</h2><p>Centralisez les équipes, les positions et les responsables depuis un seul espace.</p><button onclick="go('designation')">Préparer le service ${I('arrow-right',16)}</button></div>
      <div class="coverage"><div class="topline"><span>Couverture des positions</span><span class="pill warn">${I('triangle-alert',13)}${al.length} alerte(s)</span></div><strong>${rate}%</strong><p>des positions ont une désignation pour aujourd’hui</p><div class="progress"><span style="width:${rate}%"></span></div><div class="foot"><span>Dernière mise à jour</span><b>${new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}</b></div></div>
    </div>
    <div class="stats">
      <div class="stat bg-blue"><span>Éléments actifs</span><strong>${S.personnel.length}</strong><small>Effectif disponible</small></div>
      <div class="stat bg-green"><span>Positions</span><strong>${S.positions.length}</strong><small>Points de présence</small></div>
      <div class="stat bg-yellow"><span>Désignés aujourd’hui</span><strong>${assignedToday}</strong><small>Service en cours</small></div>
      <div class="stat bg-rose" onclick="go('alertes')"><span>Alertes actives</span><strong>${al.length}</strong><small>${al.length} élément(s) à traiter</small></div>
    </div>
    <div class="columns">
      <div class="panel"><div class="panel-head"><div><h3>Dernières désignations</h3><p>Les affectations récentes</p></div><button class="text" onclick="go('historique')">Voir l’historique</button></div>
        ${S.designations.slice().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,4).map(x => `<div class="activity" onclick="showAgentHistoryFromDesignation(${x.personnelId})"><span class="activity-ico">${I('arrow-right',15)}</span><div class="activity-main"><b>${esc(P(x.positionId)?.nom||'Position supprimée')}</b><span>${esc(A(x.personnelId)?.prenom||'')} ${esc(A(x.personnelId)?.nom||'')}</span></div><time>${fmt(x.date)}</time></div>`).join('')}
      </div>
      <div class="panel"><div class="panel-head"><div><h3>Commissariats</h3><p>Responsables enregistrés</p></div><button class="text" onclick="go('commissariats')">Voir tout</button></div>
        ${filteredStations.length ? filteredStations.map(x => `<div class="activity"><span class="activity-ico">${I('building-2',15)}</span><div class="activity-main"><b>${esc(x.name)}</b><span>${esc(x.chief)}</span></div><span class="pill good">Actif</span></div>`).join('') : '<div class="activity"><span class="text-slate-400">Aucun commissariat trouvé</span></div>'}
      </div>
    </div>
    <div class="panel mt-6"><div class="panel-head"><div><h3>Éléments correspondants</h3></div></div>
      ${filteredPersonnel.length ? filteredPersonnel.map(p => `<div class="activity"><span class="activity-ico">${I('user',15)}</span><div class="activity-main"><b>${esc(p.prenom)} ${esc(p.nom)}</b><span>${esc(p.grade||'')}</span></div>${statusPill(p.status)}</div>`).join('') : '<div class="activity"><span class="text-slate-400">Aucun élément trouvé</span></div>'}
    </div>
  </section>`;
}

// ==================== ALERTES VIEW ====================
function alertesView(){
  const alerts = getAlerts();
  return `<section>
    <div class="flex items-center justify-between mb-6">
      <div><small class="kicker">Suivi</small><h1 class="title">Alertes</h1><p class="subtitle">Liste des positions non couvertes et éléments en alerte</p></div>
      <button class="secondary" onclick="go('dashboard')" style="width:auto;padding:8px 16px;">${I('arrow-left',16)}Retour</button>
    </div>
    <div class="panel">
      ${alerts.length ? alerts.map(a => `
        <div class="alert-item">
          <div class="alert-icon ${a.type}">${I(a.icon,16)}</div>
          <div class="alert-content">
            <b>${esc(a.title)}</b>
            <span>${esc(a.message)}</span>
          </div>
        </div>
      `).join('') : `<div class="alert-item"><div class="alert-content"><b>Aucune alerte</b><span>Tout est en ordre</span></div></div>`}
    </div>
  </section>`;
}

// ==================== PERSONNEL ====================
function personnelView(){
  if(selectedStationForPersonnel !== null){
    return stationPersonnelDetail(selectedStationForPersonnel);
  }
  if(!S.stations.length) return `<section><p class="text-slate-500">Aucune unité créée.</p></section>`;
  const canEdit = isAdmin();
  return `<section>
    <div class="flex items-center justify-between mb-6">
      <div><small class="kicker">Ressources humaines</small><h1 class="title">Personnel</h1><p class="subtitle">Sélectionnez une unité pour voir ses éléments</p></div>
      <button class="secondary" onclick="exportAgentsPDF()" style="width:auto;padding:8px 16px;">${I('file-text',17)}Exporter</button>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      ${S.stations.map(st => {
        const agents = S.personnel.filter(p => p.stationId === st.id);
        const isActive = st.id === activeStationId;
        const cardClass = `card-station ${isActive ? 'border-brand' : 'inactive'}`;
        return `<div class="${cardClass}" onclick="${isActive ? `showStationPersonnel(${st.id})` : ''}" style="${!isActive ? 'opacity:0.6;cursor:default;' : ''}">
          <div class="flex justify-between items-start">
            <div><h3 class="font-bold text-lg">${esc(st.name)}</h3><p class="text-sm text-slate-500">${esc(st.chief)}</p></div>
            <span class="badge">${agents.length}</span>
          </div>
          <div class="mt-3 text-sm text-slate-500">
            ${isActive ? '<span class="text-green-600 font-medium">● Unité active</span>' : '<span class="text-slate-400">● Lecture seule</span>'}
          </div>
          <div class="mt-2 flex flex-wrap gap-1">
            ${agents.slice(0,5).map(a => `<span class="pill ${a.status==='disponible'?'good':a.status==='désactivé'?'inactive':'warning'}">${esc(a.prenom)} ${esc(a.nom)}</span>`).join('')}
            ${agents.length > 5 ? `<span class="pill">+${agents.length-5}</span>` : ''}
          </div>
          <div class="mt-3 text-xs text-slate-400 flex justify-between">
            <span>${agents.filter(a=>a.status==='disponible').length} disponibles</span>
            ${isActive ? (canEdit ? `<span class="text-brand">Cliquez pour gérer</span>` : `<span class="text-slate-400">Lecture seule</span>`) : ''}
          </div>
        </div>`;
      }).join('')}
    </div>
  </section>`;
}

// ==================== STATION PERSONNEL DETAIL ====================
function stationPersonnelDetail(stationId){
  const st = St(stationId);
  if(!st) return '<p>Unité introuvable</p>';
  const agents = S.personnel.filter(p => p.stationId === stationId);
  const isActive = stationId === activeStationId;
  const canModify = isActive && isAdmin(); // pour les boutons édition et désactivation
  const canChangeStatus = isActive; // le user peut changer le statut

  let agentCards = agents.map(a => {
    let statusOptions = ['disponible','congé','malade','permissionnaire','déposer','service d\'ordre','AD','PP','désactivé'].map(s => 
      `<option value="${s}" ${a.status===s?'selected':''}>${statusLabel(s)}</option>`
    ).join('');
    return `<div class="agent-card">
      <div class="top-row">
        <span class="name">${esc(a.prenom)} ${esc(a.nom)}</span>
        ${statusPill(a.status)}
      </div>
      <div class="details-row">
        <span>${esc(a.grade||'')}</span>
        <span>${esc(a.matricule||'')}</span>
        ${a.status === 'AD' ? `<span>📍 ${esc(a.miseDisposition||'DDPR')}</span>` : ''}
        ${a.status === 'PP' && a.ppPositionId ? `<span>🔒 ${esc(P(a.ppPositionId)?.nom||'Poste supprimé')}</span>` : ''}
        ${a.permissionDebut && a.permissionFin ? `<span>📅 ${fmt(a.permissionDebut)} → ${fmt(a.permissionFin)}</span>` : ''}
      </div>
      <div class="actions-row">
        <div class="left-actions">
          ${canModify ? `<button onclick="openModal('personnel',${a.id})" style="color:#2563eb" title="Modifier">${I('pencil',18)}</button>` : ''}
          ${canModify ? `<button onclick="toggleDisableAgent(${a.id})" style="color:#dc2626" title="${a.status==='désactivé'?'Réactiver':'Désactiver'}">${I(a.status==='désactivé'?'check-circle':'user-x',18)}</button>` : ''}
        </div>
        ${canChangeStatus ? `
          <select class="status-selector" onchange="changeAgentStatus(${a.id}, this.value)" style="padding:4px 10px;border-radius:8px;border:1px solid #e9dfff;background:#f3f0ff;color:#8b5cf6;font-size:13px;font-weight:500;cursor:pointer;outline:none;">
            ${statusOptions}
          </select>
        ` : `<span class="text-xs text-slate-400">Lecture seule</span>`}
      </div>
    </div>`;
  }).join('');

  return `<section>
    <div class="station-detail-header">
      <div class="top">
        <button class="back-btn" onclick="backToStationList()">${I('arrow-left',16)}Retour</button>
        ${canModify ? `<button class="primary" onclick="openModal('personnel')" style="width:auto;padding:8px 16px;">${I('plus',17)}Ajouter</button>` : ''}
      </div>
      <div class="title-block">
        <h1>${esc(st.name)}</h1>
        <p>${agents.length} élément(s) · ${agents.filter(a=>a.status==='disponible').length} disponible(s)</p>
      </div>
      ${canModify ? `<button class="primary" onclick="openModal('personnel')">${I('plus',17)}Ajouter un élément</button>` : ''}
    </div>
    <div class="agent-list">
      ${agentCards}
    </div>
  </section>`;
}

// ==================== POSITIONS ====================
function positionsView(){
  if(!S.stations.length) return `<section><p class="text-slate-500">Créez d'abord un commissariat.</p></section>`;
  if(selectedStationId === null || !St(selectedStationId)) {
    selectedStationId = S.stations[0].id;
  }
  let station = St(selectedStationId);
  if(!station) return '<p>Chargement…</p>';
  let stationPositions = S.positions.filter(p => p.stationId === selectedStationId);
  const canEdit = selectedStationId === activeStationId && isAdmin();
  let rows = stationPositions.map(x => {
    let st = St(x.stationId);
    return `<tr><td>${esc(x.nom)}</td><td>${esc(x.type)}</td><td>${st?esc(st.name):'—'}</td><td>${canEdit ? `<button onclick="openModal('position',${x.id})">${I('pencil',15)}</button> <button onclick="removeItem('position',${x.id})">${I('trash-2',15)}</button>` : '<span class="text-slate-400 text-xs">Lecture seule</span>'}</td></tr>`;
  }).join('');

  let mobileList = stationPositions.map(x => {
    let st = St(x.stationId);
    return `<article>
      <div class="top-row">
        <span class="name">${esc(x.nom)}</span>
        <span class="pill good">${esc(x.type)}</span>
      </div>
      <div class="details">${st?esc(st.name):'—'}</div>
      <div class="actions">
        ${canEdit ? `<button onclick="openModal('position',${x.id})" style="color:#2563eb">${I('pencil',16)}</button>` : ''}
        ${canEdit ? `<button onclick="removeItem('position',${x.id})" style="color:#dc2626">${I('trash-2',16)}</button>` : ''}
        ${!canEdit ? '<span class="text-slate-400 text-xs">Lecture seule</span>' : ''}
      </div>
    </article>`;
  }).join('');

  let tabs = S.stations.map(st => `<button class="${st.id===selectedStationId?'active':''}" onclick="selectStation(${st.id})">${esc(st.name)}</button>`);

  return `<section>
    <div class="flex justify-between items-center mb-6">
      <div><small class="kicker">Territoire</small><h1 class="title">Positions</h1><p class="subtitle">Points de présence de l’unité sélectionnée</p></div>
      ${canEdit ? `<button class="primary" onclick="openModal('position')" style="width:auto;padding:8px 16px;">${I('plus',17)}Ajouter</button>` : ''}
    </div>
    <div class="station-tabs">${tabs.join('')}</div>
    <div class="panel">
      <div class="table-wrap"><table class="table"><thead><tr><th>Position</th><th>Type</th><th>Commissariat</th><th>Actions</th></tr></thead><tbody>${rows}</tbody></table></div>
      <div class="mobile-list">${mobileList}</div>
    </div>
  </section>`;
}

// ==================== COMMISSARIATS ====================
function commissariatsView(){
  const canEdit = isAdmin();
  let stationCards = S.stations.map(st => {
    const agentCount = S.personnel.filter(p => p.stationId === st.id).length;
    return `<div class="agent-card">
      <div class="top-row">
        <span class="name">${esc(st.name)}</span>
        <span class="pill good">${agentCount} éléments</span>
      </div>
      <div class="details-row" style="display:flex;gap:12px;font-size:12px;color:var(--muted);margin-top:4px;flex-wrap:wrap;align-items:center;">
        <span style="display:flex;align-items:center;gap:4px;">${I('user',14)} Cre : ${esc(st.chief)}</span>
        ${st.deputy ? `<span style="display:flex;align-items:center;gap:4px;">${I('user',14)} Cre A : ${esc(st.deputy)}</span>` : ''}
      </div>
      <div class="actions-row">
        <div class="left-actions">
          ${canEdit ? `<button onclick="openModal('station',${st.id})" style="color:#2563eb" title="Modifier">${I('pencil',18)}</button>` : ''}
          ${canEdit ? `<button onclick="removeItem('station',${st.id})" style="color:#dc2626" title="Supprimer">${I('trash-2',18)}</button>` : ''}
        </div>
        <span class="text-xs text-slate-400">${st.id===activeStationId ? 'Unité active' : ''}</span>
      </div>
    </div>`;
  }).join('');

  let tableRows = S.stations.map(x => `<tr><td>${esc(x.name)}</td><td>${esc(x.chief)}</td><td>${x.deputy?esc(x.deputy):'<span class="text-slate-400">—</span>'}</td><td>${canEdit ? `<button onclick="openModal('station',${x.id})">${I('pencil',15)}</button> <button onclick="removeItem('station',${x.id})">${I('trash-2',15)}</button>` : '<span class="text-slate-400 text-xs">Lecture seule</span>'}</td></tr>`).join('');

  return `<section>
    <div class="flex justify-between items-center mb-6">
      <div><small class="kicker">Réseau administratif</small><h1 class="title">Commissariats</h1><p class="subtitle">Gérez les unités</p></div>
      ${canEdit ? `<button class="primary" onclick="openModal('station')" style="width:auto;padding:8px 16px;">${I('plus',17)}Ajouter</button>` : ''}
    </div>
    <div class="mobile-list">${stationCards}</div>
    <div class="table-wrap"><div class="panel"><table class="table"><thead><tr><th>Commissariat</th><th>Commissaire</th><th>Adjoint</th><th>Actions</th></tr></thead><tbody>${tableRows}</tbody></table></div></div>
  </section>`;
}

// ==================== DÉSIGNATIONS ====================
function designationView(){
  if(!S.stations.length) return `<section><p class="text-slate-500">Créez d'abord un commissariat et des positions.</p></section>`;
  if(selectedStationId === null || !St(selectedStationId)) {
    selectedStationId = S.stations[0].id;
  }
  let today = todayStr();
  let displayDate = editingDate || today;
  let station = St(selectedStationId);
  if(!station) return '<p>Chargement…</p>';
  
  if(displayDate !== currentDesignationDate) {
    refreshPendingForDate(displayDate);
  }
  
  let stationPositions = S.positions.filter(p => p.stationId === selectedStationId);
  let stationAgents = S.personnel.filter(a => a.stationId === selectedStationId && isElementAvailableForDesignation(a, displayDate));
  let usedAgents = new Set();
  Object.entries(pendingDesignations).forEach(([posId, list]) => {
    if(parseInt(posId) !== 0 && Array.isArray(list)) {
      list.forEach(id => usedAgents.add(id));
    }
  });

  let tabs = S.stations.map(st => `<button class="${st.id===selectedStationId?'active':''}" onclick="selectStation(${st.id})">${esc(st.name)}</button>`);

  let dateDisplay = fmtFull(displayDate);
  let isToday = displayDate === today;
  let header = `<div class="date-header">
    <div class="date-row">
      <span class="date-text">${dateDisplay}</span>
      ${isToday ? `<button class="edit-btn" onclick="openDatePicker()">${I('calendar',16)} Éditer</button>` : `<button class="edit-btn" onclick="resetToToday()">${I('calendar',16)} Aujourd'hui</button>`}
    </div>
    ${isToday ? '<p class="subtitle">Service du jour</p>' : '<p class="subtitle">Service du lendemain (édition)</p>'}
  </div>`;

  const reposToday = S.repos.filter(r => r.date === displayDate && S.personnel.some(p => p.id === r.personnelId && p.stationId === selectedStationId));
  const reposNames = reposToday.map(r => A(r.personnelId)).filter(Boolean).map(a => `${a.prenom} ${a.nom}`).join(', ');

  const servicesOrdreToday = S.servicesOrdre.filter(s => s.date === displayDate && S.personnel.some(p => p.id === s.personnelId && p.stationId === selectedStationId));
  
  let positionsHtml = stationPositions.map(p => {
    let currentList = pendingDesignations[p.id] || [];
    if(!Array.isArray(currentList) || currentList.length === 0) {
      currentList = [0];
      pendingDesignations[p.id] = currentList;
    }
    let eligible = stationAgents.filter(a => {
      const inRepos = S.repos.some(r => r.personnelId === a.id && r.date === displayDate);
      const inServiceOrdre = S.servicesOrdre.some(s => s.personnelId === a.id && s.date === displayDate);
      if(inRepos) return false;
      if(inServiceOrdre) return false;
      if(usedAgents.has(a.id) && !currentList.includes(a.id)) return false;
      if(isBlocked(a.id, p.id, displayDate)) return false;
      return true;
    });
    let warned = stationAgents.filter(a => isStale(a.id, p.id, displayDate) && !S.repos.some(r => r.personnelId === a.id && r.date === displayDate));
    let selects = currentList.map((agentId, idx) => {
      let sel = `<div class="designation-agent-row" data-pos="${p.id}" data-idx="${idx}">
        <select class="w-full" onchange="setDesignation(${p.id}, this.value, ${idx})">
          <option value="">Sélectionner un élément</option>
          ${eligible.map(a => `<option value="${a.id}" ${a.id===agentId?'selected':''}>${isStale(a.id, p.id, displayDate)?'⚠️ ':''}${esc(a.prenom)} ${esc(a.nom)}${a.grade?' · '+esc(a.grade):''}</option>`).join('')}
        </select>
        <button onclick="removeAgentFromPosition(${p.id}, ${idx})" title="Retirer cet élément">${I('x',14)}</button>
      </div>`;
      return sel;
    }).join('');
    let addBtn = currentList.length < 15 ? `<button class="designation-add-btn" onclick="addAgentToPosition(${p.id})">${I('plus',15)}<span>Ajouter un élément</span></button>` : '';
    let warnNote = warned.length ? `<div class="warning-note">${I('triangle-alert',14)}<span>${warned.map(a=>esc(a.prenom+' '+a.nom)).join(', ')} n’ont pas été désignés ici depuis 5 jours.</span></div>` : '';
    return `<div class="designation-row">
      <div class="w-full"><b>${esc(p.nom)}</b><span class="type">${esc(p.type)}</span>
        ${selects}
        ${addBtn}
        ${warnNote}
      </div>
    </div>`;
  }).join('');

  return `<section>
    <div class="flex justify-between items-start flex-wrap gap-2 mb-4">
      <div>
        <small class="kicker">Planification du service</small>
        <h1 class="title">Désignations</h1>
        ${header}
        <p class="text-sm text-slate-500 mt-1">3 jours consécutifs bloquent un élément pour le même poste à moins que son statut ne soit "PP" pour ce même poste. 5 jours sans affectation recommande une priorité.</p>
      </div>
    </div>
    <div class="station-tabs">${tabs.join('')}</div>
    <div class="panel designation">
      <div class="panel-head"><div><h3>${esc(station.name)} · ${stationPositions.length} positions</h3><p>Seuls les éléments disponibles apparaissent.</p></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="secondary" onclick="resetToday()" style="width:auto;padding:6px 14px;">Réinitialiser</button>
          <button class="primary" onclick="openReposModal()" style="width:auto;padding:6px 14px;background:#10b981;">${I('bed',16)} Repos</button>
        </div>
      </div>
      ${reposToday.length ? `<div style="padding:8px 16px;background:#ecfdf5;border-bottom:1px solid #d1fae5;font-size:13px;color:#065f46;"><strong>Repos du jour :</strong> ${esc(reposNames)}</div>` : ''}
      ${positionsHtml}
      <div class="footer" style="flex-wrap:wrap;gap:10px;flex-direction:column;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;width:100%;">
          <button class="secondary" onclick="openServiceOrdreModal()" style="flex:1;min-width:120px;background:#f59e0b;color:#fff;">${I('shield',16)} Sv. d'ordre</button>
          <button class="secondary" onclick="openPermissionsHistory()" style="flex:1;min-width:120px;background:#ef4444;color:#fff;">${I('clock',16)} Permissions</button>
        </div>
        <button class="primary" onclick="saveDesignations()" style="width:100%;">${I('check',17)} Enregistrer</button>
      </div>
    </div>
    ${servicesOrdreToday.length ? `<div style="margin-top:12px;padding:12px 16px;background:#fffbeb;border:1px solid #fcd34d;border-radius:12px;">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;"><span style="color:#92400e;">${I('shield',18)}</span><strong style="color:#92400e;font-size:15px;">Service d'ordre</strong></div>
      ${servicesOrdreToday.map(s => { const a = A(s.personnelId); return `<div class="service-order-item"><strong>${a?esc(a.prenom+' '+a.nom):'Élément supprimé'}</strong> — ${esc(s.lieu)} <button class="remove" onclick="window.removeServiceOrdre(${s.personnelId})" title="Retirer du service d'ordre">${I('x',14)}</button></div>`; }).join('')}
    </div>` : ''}
  </section>`;
}

// ==================== GESTION DATE ====================
function openDatePicker(){
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().slice(0,10);
  
  Swal.fire({
    title: 'Planifier pour le lendemain',
    html: `
      <label style="display:block;font-weight:600;margin-bottom:8px;">Choisissez la date (seul le lendemain est autorisé)</label>
      <input type="date" id="futureDate" value="${tomorrowStr}" min="${tomorrowStr}" max="${tomorrowStr}" style="width:100%;padding:10px;border-radius:8px;border:1px solid #ddd;">
      <p style="font-size:12px;color:#728198;margin-top:8px;">Seule la date du lendemain est sélectionnable.</p>
    `,
    confirmButtonText: 'Planifier',
    cancelButtonText: 'Annuler',
    showCancelButton: true,
    preConfirm: () => {
      const val = document.getElementById('futureDate').value;
      if(!val) { toast('Veuillez choisir une date.','error'); return false; }
      if(val !== tomorrowStr) { toast('Seule la date du lendemain est autorisée.','error'); return false; }
      return val;
    }
  }).then(result => {
    if(result.isConfirmed){
      editingDate = result.value;
      refreshPendingForDate(editingDate);
      render();
    }
  });
}

function resetToToday(){
  editingDate = null;
  refreshPendingForDate(todayStr());
  render();
}

// ==================== REPOS ====================
function openReposModal(){
  const today = editingDate || todayStr();
  const station = St(activeStationId);
  if(!station) return toast('Aucune unité active.','error');
  const available = S.personnel.filter(p => p.stationId === activeStationId && (p.status === 'disponible' || p.status === 'AD'));
  const alreadyRepos = S.repos.filter(r => r.date === today).map(r => r.personnelId);
  const selected = alreadyRepos;
  
  let html = `<div style="margin-bottom:12px;"><label style="font-weight:600;">Éléments disponibles (${available.length})</label><select id="reposSelect" style="width:100%;padding:8px;border-radius:8px;border:1px solid #ddd;margin-top:4px;"><option value="">Choisir...</option>`;
  available.forEach(a => {
    if(!selected.includes(a.id)){
      html += `<option value="${a.id}">${esc(a.prenom)} ${esc(a.nom)} (${statusLabel(a.status)})</option>`;
    }
  });
  html += `</select></div><div id="reposTags" style="display:flex;flex-wrap:wrap;gap:4px;padding:8px 0;">`;
  selected.forEach(id => {
    const a = A(id);
    if(a) html += `<span class="tag">${esc(a.prenom)} ${esc(a.nom)} <button class="remove" onclick="window.removeRepos(${id})">${I('x',14)}</button></span>`;
  });
  html += `</div>`;
  
  Swal.fire({
    title: 'Repos du jour',
    html: html,
    confirmButtonText: 'Enregistrer',
    cancelButtonText: 'Annuler',
    showCancelButton: true,
    didOpen: () => {
      document.getElementById('reposSelect').addEventListener('change', function(){
        const val = parseInt(this.value);
        if(val){
          window.addRepos(val);
          this.value = '';
        }
      });
    },
    preConfirm: () => {
      window.saveRepos();
    }
  });
}

function addRepos(personnelId){
  const today = editingDate || todayStr();
  if(!S.repos.some(r => r.personnelId === personnelId && r.date === today)){
    S.repos.push({ id: Date.now()+Math.random(), personnelId, date: today });
    save();
    openReposModal();
  }
}
function removeRepos(personnelId){
  const today = editingDate || todayStr();
  S.repos = S.repos.filter(r => !(r.personnelId === personnelId && r.date === today));
  save();
  openReposModal();
}
function saveRepos(){
  toast('Repos enregistrés');
  refreshPendingForDate(editingDate || todayStr());
  render();
}

// ==================== SERVICE D'ORDRE ====================
let currentServiceLieu = 'Non spécifié';

function openServiceOrdreModal(){
  const today = editingDate || todayStr();
  const station = St(activeStationId);
  if(!station) return toast('Aucune unité active.','error');
  
  const existing = S.servicesOrdre.filter(s => s.date === today);
  if(existing.length > 0) {
    currentServiceLieu = existing[0].lieu || 'Non spécifié';
  } else {
    currentServiceLieu = 'Non spécifié';
  }
  
  const designatedIds = new Set();
  Object.entries(pendingDesignations).forEach(([posId, list]) => {
    if(parseInt(posId) !== 0 && Array.isArray(list)) {
      list.forEach(id => designatedIds.add(id));
    }
  });
  const eligible = S.personnel.filter(p => 
    p.stationId === activeStationId && 
    designatedIds.has(p.id) && 
    p.status !== 'PP' && 
    p.status !== 'AD' &&
    !S.repos.some(r => r.personnelId === p.id && r.date === today)
  );
  const alreadyService = S.servicesOrdre.filter(s => s.date === today).map(s => s.personnelId);
  
  let html = `<div style="margin-bottom:12px;"><label style="font-weight:600;">Éléments désignés (hors PP et AD)</label><select id="serviceSelect" style="width:100%;padding:8px;border-radius:8px;border:1px solid #ddd;margin-top:4px;"><option value="">Choisir...</option>`;
  eligible.forEach(a => {
    if(!alreadyService.includes(a.id)){
      html += `<option value="${a.id}">${esc(a.prenom)} ${esc(a.nom)} (${statusLabel(a.status)})</option>`;
    }
  });
  html += `</select></div><div style="margin-bottom:12px;"><label style="font-weight:600;">Lieu du service d'ordre (commun)</label><input id="serviceLieu" type="text" value="${esc(currentServiceLieu)}" placeholder="Ex: Stade, Palais..." style="width:100%;padding:8px;border-radius:8px;border:1px solid #ddd;margin-top:4px;"></div><div id="serviceTags" style="display:flex;flex-wrap:wrap;gap:4px;padding:8px 0;">`;
  alreadyService.forEach(id => {
    const a = A(id);
    if(a) {
      const service = S.servicesOrdre.find(s => s.personnelId === id && s.date === today);
      const lieu = service ? service.lieu : 'Non spécifié';
      html += `<span class="tag">${esc(a.prenom)} ${esc(a.nom)} (${esc(lieu)}) <button class="remove" onclick="window.removeServiceOrdre(${id})">${I('x',14)}</button></span>`;
    }
  });
  html += `</div>`;
  
  Swal.fire({
    title: 'Service d\'ordre',
    html: html,
    confirmButtonText: 'Enregistrer',
    cancelButtonText: 'Fermer',
    showCancelButton: true,
    didOpen: () => {
      document.getElementById('serviceSelect').addEventListener('change', function(){
        const val = parseInt(this.value);
        if(val){
          const lieu = document.getElementById('serviceLieu').value.trim() || 'Non spécifié';
          window.addServiceOrdre(val, lieu);
          this.value = '';
        }
      });
      document.getElementById('serviceLieu').addEventListener('input', function(){
        const newLieu = this.value.trim() || 'Non spécifié';
        currentServiceLieu = newLieu;
        const today2 = editingDate || todayStr();
        S.servicesOrdre.forEach(s => {
          if(s.date === today2) {
            s.lieu = newLieu;
          }
        });
        save();
        const tagsContainer = document.getElementById('serviceTags');
        if(tagsContainer) {
          const alreadyService2 = S.servicesOrdre.filter(s => s.date === today2).map(s => s.personnelId);
          let newHtml = '';
          alreadyService2.forEach(id => {
            const a = A(id);
            if(a) {
              const service = S.servicesOrdre.find(s => s.personnelId === id && s.date === today2);
              const lieu = service ? service.lieu : 'Non spécifié';
              newHtml += `<span class="tag">${esc(a.prenom)} ${esc(a.nom)} (${esc(lieu)}) <button class="remove" onclick="window.removeServiceOrdre(${id})">${I('x',14)}</button></span>`;
            }
          });
          tagsContainer.innerHTML = newHtml;
        }
      });
    },
    preConfirm: () => {
      window.saveServiceOrdre();
    }
  });
}

function addServiceOrdre(personnelId, lieu){
  const today = editingDate || todayStr();
  if(!S.servicesOrdre.some(s => s.personnelId === personnelId && s.date === today)){
    S.servicesOrdre.push({ id: Date.now()+Math.random(), personnelId, date: today, lieu: lieu || currentServiceLieu || 'Non spécifié' });
    save();
    openServiceOrdreModal();
  }
}
function removeServiceOrdre(personnelId){
  const today = editingDate || todayStr();
  S.servicesOrdre = S.servicesOrdre.filter(s => !(s.personnelId === personnelId && s.date === today));
  save();
  openServiceOrdreModal();
}
function saveServiceOrdre(){
  toast('Service d\'ordre enregistré');
  render();
}

// ==================== PERMISSIONS ====================
function openPermissionsHistory(){
  go('permissions');
}

function permissionsHistoryView(){
  const perms = S.permissions.slice().sort((a,b) => b.id - a.id);
  return `<section>
    <div class="flex items-center justify-between mb-6">
      <div><small class="kicker">Gestion</small><h1 class="title">Historique des permissions</h1><p class="subtitle">Toutes les permissions enregistrées</p></div>
      <button class="secondary" onclick="go('designation')" style="width:auto;padding:8px 16px;">${I('arrow-left',16)}Retour</button>
    </div>
    <div class="panel">
      ${perms.length ? perms.map(p => {
        const a = A(p.personnelId);
        return `<div class="activity"><span class="activity-ico">${I('calendar',15)}</span><div class="activity-main"><b>${a?esc(a.prenom+' '+a.nom):'Élément supprimé'}</b><span>${fmt(p.debut)} → ${fmt(p.fin)} (${p.type})</span></div><time>${fmt(p.dateEnregistrement)}</time></div>`;
      }).join('') : '<div class="activity"><span class="text-slate-400">Aucune permission enregistrée.</span></div>'}
    </div>
  </section>`;
}

// ==================== FONCTIONS DÉSIGNATIONS ====================
function addAgentToPosition(positionId){
  if(!pendingDesignations[positionId]) pendingDesignations[positionId] = [];
  if(!Array.isArray(pendingDesignations[positionId])) pendingDesignations[positionId] = [];
  if(pendingDesignations[positionId].length < 15){
    pendingDesignations[positionId].push(0);
    render();
  } else {
    toast('Maximum 15 éléments par position.','error');
  }
}
function removeAgentFromPosition(positionId, idx){
  const list = pendingDesignations[positionId];
  if(!Array.isArray(list)) return;
  const agentId = list[idx];
  if(agentId) {
    const agent = A(agentId);
    if(agent && agent.status === 'PP' && agent.ppPositionId === positionId) {
      toast('Cet élément est en PP et ne peut être retiré de son poste de punition.','info');
      return;
    }
  }
  if(list && list.length > 1){
    list.splice(idx, 1);
    render();
  } else {
    delete pendingDesignations[positionId];
    render();
  }
}
function setDesignation(positionId, personnelId, idx){
  if(!pendingDesignations[positionId]) pendingDesignations[positionId] = [];
  if(!Array.isArray(pendingDesignations[positionId])) pendingDesignations[positionId] = [];
  let used = new Set();
  Object.entries(pendingDesignations).forEach(([pos, list]) => {
    if(parseInt(pos) !== positionId && Array.isArray(list)) {
      list.forEach(id => used.add(id));
    }
  });
  let currentList = pendingDesignations[positionId] || [];
  let otherAgents = currentList.filter((id, i) => i !== idx && id !== 0);
  if(personnelId && (used.has(parseInt(personnelId)) || otherAgents.includes(parseInt(personnelId)))){
    toast('Cet élément est déjà affecté ailleurs aujourd\'hui.','error');
    render();
    return;
  }
  if(personnelId){
    pendingDesignations[positionId][idx] = parseInt(personnelId);
  } else {
    pendingDesignations[positionId].splice(idx, 1);
    if(pendingDesignations[positionId].length === 0) delete pendingDesignations[positionId];
  }
  render();
}
function saveDesignations(){
  let targetDate = editingDate || todayStr();
  S.designations = S.designations.filter(d => d.date !== targetDate);
  Object.entries(pendingDesignations).forEach(([posId, list]) => {
    if(Array.isArray(list)) {
      list.forEach(agentId => {
        if(agentId !== 0){
          S.designations.push({ id: Date.now()+Math.random(), date: targetDate, positionId: parseInt(posId), personnelId: parseInt(agentId) });
        }
      });
    }
  });
  save();
  toast('Désignations enregistrées');
  editingDate = null;
  refreshPendingForDate(todayStr());
  render();
  Swal.fire({
    title: 'Désignations enregistrées',
    text: 'Souhaitez-vous exporter le service ?',
    icon: 'success',
    showCancelButton: true,
    confirmButtonText: 'Exporter PDF',
    cancelButtonText: 'Exporter Texte',
    showDenyButton: true,
    denyButtonText: 'Non merci'
  }).then(result => {
    if(result.isConfirmed){
      exportPDF();
    } else if(result.dismiss === Swal.DismissReason.cancel){
      generateExportText(targetDate);
    }
  });
}
function generateExportText(date){
  const des = S.designations.filter(d => d.date === date);
  const repos = S.repos.filter(r => r.date === date);
  const services = S.servicesOrdre.filter(s => s.date === date);
  let text = `*Service du ${fmtFull(date)}*\n\n*Désignations du jour*\n\n`;
  if(des.length){
    const map = {};
    des.forEach(d => {
      const pos = P(d.positionId);
      if(!pos) return;
      const agent = A(d.personnelId);
      if(!agent) return;
      const key = pos.nom;
      if(!map[key]) map[key] = [];
      map[key].push({ grade: agent.grade || '', nom: agent.nom, prenom: agent.prenom });
    });
    const sortedKeys = Object.keys(map).sort();
    sortedKeys.forEach(key => {
      text += `*${key}*\n`;
      map[key].forEach(a => {
        text += `${a.grade} ${a.prenom} ${a.nom}\n`;
      });
      text += '\n';
    });
  } else {
    text += 'Aucune désignation pour cette date.\n\n';
  }
  text += `*Service d'ordre*\n`;
  if(services.length){
    services.forEach(s => {
      const agent = A(s.personnelId);
      if(agent) text += `${agent.grade} ${agent.prenom} ${agent.nom} — ${s.lieu}\n`;
    });
  } else {
    text += 'RAS\n';
  }
  text += '\n*Repos*\n';
  if(repos.length){
    repos.forEach(r => {
      const agent = A(r.personnelId);
      if(agent) text += `${agent.grade} ${agent.prenom} ${agent.nom}\n`;
    });
  } else {
    text += 'RAS\n';
  }
  exportTextData = text.trim();
  page = 'exportTexte';
  render();
}

function exportTextView(){
  if(!exportTextData) {
    return `<section><p class="text-slate-500">Aucune donnée à afficher.</p></section>`;
  }
  const lines = exportTextData.split('\n');
  let html = '';
  let currentPos = '';
  lines.forEach(line => {
    if(line.startsWith('*') && line.endsWith('*')){
      const posName = line.slice(1, -1);
      html += `<div class="pos-title">${esc(posName)}</div>`;
    } else if(line.trim()){
      html += `<div class="agent-item">${esc(line)}</div>`;
    }
  });
  return `<section class="export-text-page">
    <h1 class="title">Service du ${fmtFull(todayStr())}</h1>
    <p class="subtitle">Désignations du jour</p>
    <div style="margin-top:20px;">${html}</div>
    <button class="share-btn" onclick="shareWhatsApp()">${I('send',20)} Partager via WhatsApp</button>
  </section>`;
}

function shareWhatsApp(){
  if(!exportTextData){
    toast('Aucun texte à partager.','error');
    return;
  }
  navigator.clipboard.writeText(exportTextData).then(() => {
    toastLong('✅ Texte copié ! Veuillez ouvrir WhatsApp pour coller la désignation dans la conversation de votre choix.');
  }).catch(() => {
    const textarea = document.createElement('textarea');
    textarea.value = exportTextData;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    toastLong('✅ Texte copié ! Veuillez ouvrir WhatsApp pour coller la désignation dans la conversation de votre choix.');
  });
}

function toastLong(msg){
  let el = document.createElement('div');
  el.className = 'toast long';
  el.textContent = msg;
  document.getElementById('toast').append(el);
  setTimeout(() => {
    el.classList.add('show');
    setTimeout(() => el.remove(), 6000);
  }, 10);
}

function resetToday(){
  Swal.fire({
    title: 'Réinitialiser le service du jour ?',
    text: 'Les désignations du jour seront retirées.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Réinitialiser',
    cancelButtonText: 'Annuler',
    confirmButtonColor: '#d84e62'
  }).then(r => {
    if(r.isConfirmed){
      let today = todayStr();
      S.designations = S.designations.filter(d => d.date !== today);
      pendingDesignations = {};
      save();
      toast('Service réinitialisé','info');
      render();
    }
  });
}
function applyPendingSelections(){}

// ==================== HISTORIQUE (avec services d'ordre et permissions) ====================
function historyView(){
  const designations = S.designations.filter(d => d && d.date && Number.isFinite(Number(d.personnelId)) && Number.isFinite(Number(d.positionId)));
  let agentHistory = {};
  designations.forEach(d => {
    const agentId = Number(d.personnelId);
    if(!agentHistory[agentId]) agentHistory[agentId] = [];
    agentHistory[agentId].push({ type: 'designation', data: d });
  });
  // Ajouter les services d'ordre
  S.servicesOrdre.forEach(s => {
    if(s && s.personnelId && s.date) {
      const agentId = Number(s.personnelId);
      if(!agentHistory[agentId]) agentHistory[agentId] = [];
      agentHistory[agentId].push({ type: 'serviceOrdre', data: s });
    }
  });
  // Ajouter les permissions
  S.permissions.forEach(p => {
    if(p && p.personnelId && p.debut) {
      const agentId = Number(p.personnelId);
      if(!agentHistory[agentId]) agentHistory[agentId] = [];
      agentHistory[agentId].push({ type: 'permission', data: p });
    }
  });

  let entries = Object.entries(agentHistory);
  const selectedAgent = historyAgentId != null ? A(historyAgentId) : null;
  const selectedEvents = selectedAgent ? agentHistory[Number(historyAgentId)] || [] : [];
  // Trier les événements par date décroissante
  selectedEvents.sort((a,b) => {
    const dateA = a.type === 'designation' ? a.data.date : (a.type === 'serviceOrdre' ? a.data.date : a.data.debut);
    const dateB = b.type === 'designation' ? b.data.date : (b.type === 'serviceOrdre' ? b.data.date : b.data.debut);
    return dateB.localeCompare(dateA);
  });

  const detail = selectedAgent ? `<div class="panel history-detail" id="history-detail">
      <div class="history-detail-head"><div><small class="kicker">Historique détaillé</small><h2>${esc(selectedAgent.prenom)} ${esc(selectedAgent.nom)}${selectedAgent.status === 'PP' ? ' <strong>(PP)</strong>' : ''}</h2><p>${selectedEvents.length} événement(s) enregistré(s)</p></div><button class="secondary" onclick="showAgentHistory(null)" style="width:auto;padding:8px 16px;">${I('arrow-left',16)}Retour</button></div>
      <div class="history-detail-list">
        ${selectedEvents.length ? selectedEvents.map(ev => {
          let dateStr, label, extra = '';
          if(ev.type === 'designation') {
            const d = ev.data;
            const pos = P(d.positionId);
            dateStr = fmt(d.date);
            label = `Désignation · ${pos?esc(pos.nom):'Position supprimée'}`;
          } else if(ev.type === 'serviceOrdre') {
            const s = ev.data;
            dateStr = fmt(s.date);
            label = `Service d'ordre · ${esc(s.lieu)}`;
          } else if(ev.type === 'permission') {
            const p = ev.data;
            dateStr = fmt(p.debut) + (p.fin !== p.debut ? ` → ${fmt(p.fin)}` : '');
            label = `Permission (${p.type})`;
          }
          return `<div class="history-detail-row"><span><b>${dateStr}</b></span><span>${label}</span></div>`;
        }).join('') : '<p class="text-slate-400">Aucun événement pour cet élément.</p>'}
      </div>
    </div>` : '';

  if(entries.length === 0){
    return `<section><div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6"><div><small class="kicker">Suivi des services</small><h1 class="title">Historique</h1><p class="subtitle">Les désignations, services d'ordre et permissions apparaîtront ici.</p></div></div><div class="panel p-6"><p class="text-slate-500">Aucun événement enregistré.</p></div></section>`;
  }
  return `<section><div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6"><div><small class="kicker">Suivi des services</small><h1 class="title">Historique</h1><p class="subtitle">Consultez les affectations de chaque élément sur une page dédiée.</p></div></div>
    ${detail}<div class="panel">
      <div class="panel-head"><div><h3>Éléments suivis</h3><p>Cliquez sur une ligne pour ouvrir l’historique détaillé.</p></div><span class="count">${entries.length} élément(s)</span></div>
      <div class="table-wrap"><table class="table"><thead><tr><th>Élément</th><th>Nombre d'événements</th><th>Dernier événement</th></tr></thead><tbody>
        ${entries.map(([agentId, events]) => { const agent = A(Number(agentId)); if(!agent) return ''; const last = events.sort((a,b) => {
          const dateA = a.type === 'designation' ? a.data.date : (a.type === 'serviceOrdre' ? a.data.date : a.data.debut);
          const dateB = b.type === 'designation' ? b.data.date : (b.type === 'serviceOrdre' ? b.data.date : b.data.debut);
          return dateB.localeCompare(dateA);
        })[0];
        let lastLabel = '';
        if(last) {
          if(last.type === 'designation') lastLabel = `Désignation · ${fmt(last.data.date)}`;
          else if(last.type === 'serviceOrdre') lastLabel = `Service d'ordre · ${fmt(last.data.date)}`;
          else if(last.type === 'permission') lastLabel = `Permission · ${fmt(last.data.debut)}`;
        }
        return `<tr class="clickable-history" data-agent="${agentId}" onclick="showAgentHistory(${Number(agentId)})" style="cursor:pointer"><td><b>${esc(agent.prenom)} ${esc(agent.nom)}${agent.status === 'PP' ? ' <strong>(PP)</strong>' : ''}</b></td><td>${events.length}</td><td>${lastLabel || '—'}</td></tr>`;
        }).join('')}
      </tbody></table></div>
      <div class="mobile-list">${entries.map(([agentId, events]) => { const agent = A(Number(agentId)); if(!agent) return ''; const last = events.sort((a,b) => {
          const dateA = a.type === 'designation' ? a.data.date : (a.type === 'serviceOrdre' ? a.data.date : a.data.debut);
          const dateB = b.type === 'designation' ? b.data.date : (b.type === 'serviceOrdre' ? b.data.date : b.data.debut);
          return dateB.localeCompare(dateA);
        })[0];
        let lastLabel = '';
        if(last) {
          if(last.type === 'designation') lastLabel = `Désignation · ${fmt(last.data.date)}`;
          else if(last.type === 'serviceOrdre') lastLabel = `Service d'ordre · ${fmt(last.data.date)}`;
          else if(last.type === 'permission') lastLabel = `Permission · ${fmt(last.data.debut)}`;
        }
        return `<article class="card p-4" onclick="showAgentHistory(${Number(agentId)})"><b>${esc(agent.prenom)} ${esc(agent.nom)}${agent.status === 'PP' ? ' <strong>(PP)</strong>' : ''}</b><span class="block text-xs text-slate-500 mt-1">${events.length} événement(s) · dernier : ${lastLabel || '—'}</span></article>`;
      }).join('')}</div>
    </div></section>`;
}
function showAgentHistory(agentId){
  historyAgentId = agentId == null ? null : Number(agentId);
  page = 'historique';
  menu = false;
  modal = '';
  editId = null;
  search = '';
  openId = null;
  render();
  setTimeout(() => {
    const el = document.getElementById('history-detail');
    if(el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}
function showAgentHistoryFromDesignation(personnelId){
  showAgentHistory(personnelId);
}

// ==================== PARAMÈTRES ====================
function settingsView(){
  return `<section><h1 class="title">Paramètres</h1><p class="subtitle mb-6">Gérez les informations du compte et la sécurité.</p>
    <div class="max-w-3xl space-y-4">
      <div class="panel p-5"><h3 class="font-bold">Gestion du compte</h3>
        <div class="form-grid mt-5">
          <label class="field"><span>Prénom *</span><input id="first" value="${esc(S.account.firstName)}"></label>
          <label class="field"><span>Nom</span><input id="last" value="${esc(S.account.lastName)}"></label>
          <label class="field" style="grid-column:1/-1"><span>Adresse e-mail *</span><input id="email" value="${esc(S.account.email)}"></label>
        </div>
        <div class="form-actions"><button class="primary" onclick="saveAccount()">Enregistrer</button></div>
      </div>
      <div class="panel p-5"><h3 class="font-bold">Modifier le mot de passe</h3>
        <div class="form-grid mt-5">
          <label class="field"><span>Mot de passe actuel</span><input id="pw1" type="password"></label>
          <label class="field"><span>Nouveau mot de passe</span><input id="pw2" type="password"></label>
          <label class="field"><span>Confirmation</span><input id="pw3" type="password"></label>
        </div>
        <div class="form-actions"><button class="secondary" onclick="changePassword()">Mettre à jour</button></div>
      </div>
    </div>
  </section>`;
}
function saveAccount(){
  let f = document.getElementById('first').value.trim();
  let e = document.getElementById('email').value.trim();
  if(!f || !e) return toast('Prénom et e-mail obligatoires.','error');
  S.account.firstName = f;
  S.account.lastName = document.getElementById('last').value.trim();
  S.account.email = e;
  save();
  toast('Compte mis à jour');
  render();
}
function changePassword(){
  let a = document.getElementById('pw1').value;
  let b = document.getElementById('pw2').value;
  let c = document.getElementById('pw3').value;
  if(!a || b.length<8 || b!==c) return toast('Vérifiez les champs du mot de passe.','error');
  localStorage.setItem('repartipol-pw', b);
  toast('Mot de passe modifié');
  document.getElementById('pw1').value = '';
  document.getElementById('pw2').value = '';
  document.getElementById('pw3').value = '';
}

// ==================== MODALES ====================
function modalView(){
  if(!modal) return '';
  let type = modal;
  let title = type==='personnel' ? (editId?'Modifier l’élément':'Ajouter un élément')
            : type==='position' ? (editId?'Modifier la position':'Ajouter une position')
            : (editId?'Modifier le commissariat':'Ajouter un commissariat');
  let x = editId ? (type==='personnel'?A(editId) : type==='position'?P(editId) : S.stations.find(s=>s.id==editId)) : {};
  let body = '';
  if(type==='personnel'){
    let statusOptions = ['disponible','congé','malade','permissionnaire','déposer','service d\'ordre','AD','PP','désactivé'].map(s => `<option value="${s}" ${x.status===s?'selected':''}>${statusLabel(s)}</option>`).join('');
    let miseDispoField = x.status === 'AD' ? `<label class="field"><span>Mise à disposition (lieu)</span><input id="f-mise" value="${esc(x.miseDisposition||'DDPR')}" placeholder="DDPR"></label>` : '';
    let ppField = x.status === 'PP' ? `<label class="field"><span>Poste de punition</span><select id="f-ppPosition">
      <option value="">Sélectionner un poste</option>
      ${S.positions.filter(p => p.stationId === x.stationId).map(p => `<option value="${p.id}" ${x.ppPositionId===p.id?'selected':''}>${esc(p.nom)}</option>`).join('')}
    </select></label>` : '';
    body = `<div class="form-grid">
      <label class="field"><span>Nom *</span><input id="f-nom" value="${esc(x.nom||'')}" placeholder="Ex. KOUASSI"></label>
      <label class="field"><span>Prénom *</span><input id="f-prenom" value="${esc(x.prenom||'')}" placeholder="Ex. Jean"></label>
      <label class="field"><span>Matricule</span><input id="f-matricule" value="${esc(x.matricule||'')}" placeholder="Optionnel"></label>
      <label class="field"><span>Grade</span><input id="f-grade" value="${esc(x.grade||'')}" placeholder="Ex. Inspecteur"></label>
      <label class="field"><span>Statut</span><select id="f-status" onchange="document.getElementById('f-mise-container').style.display = this.value==='AD'?'block':'none'; document.getElementById('f-pp-container').style.display = this.value==='PP'?'block':'none';">${statusOptions}</select></label>
      <div id="f-mise-container" style="${x.status==='AD'?'display:block':'display:none'};grid-column:1/-1">${miseDispoField}</div>
      <div id="f-pp-container" style="${x.status==='PP'?'display:block':'display:none'};grid-column:1/-1">${ppField}</div>
      <label class="field" style="grid-column:1/-1"><span>Commissariat</span><select id="f-stationId">
        ${S.stations.map(st => `<option value="${st.id}" ${x.stationId===st.id?'selected':''}>${esc(st.name)}</option>`).join('')}
      </select></label>
    </div>`;
  } else if(type==='position'){
    body = `<div class="form-grid">
      <label class="field" style="grid-column:1/-1"><span>Nom de la position *</span><input id="f-nom" value="${esc(x.nom||'')}" placeholder="Ex. Carrefour Liberté"></label>
      <label class="field"><span>Type</span><select id="f-type"><option value="Carrefour" ${x.type==='Carrefour'?'selected':''}>Carrefour</option><option value="Poste" ${x.type==='Poste'?'selected':''}>Poste</option><option value="Patrouille" ${x.type==='Patrouille'?'selected':''}>Patrouille</option><option value="Guérite" ${x.type==='Guérite'?'selected':''}>Guérite</option><option value="Service d'ordre" ${x.type==="Service d'ordre"?'selected':''}>Service d'ordre</option></select></label>
      <label class="field"><span>Commissariat</span><select id="f-stationId">
        ${S.stations.map(st => `<option value="${st.id}" ${x.stationId===st.id?'selected':''}>${esc(st.name)}</option>`).join('')}
      </select></label>
    </div>`;
  } else {
    body = `<div class="form-grid">
      <label class="field" style="grid-column:1/-1"><span>Nom du commissariat *</span><input id="f-name" value="${esc(x.name||'')}" placeholder="Ex. Commissariat Central"></label>
      <label class="field"><span>Commissaire *</span><input id="f-chief" value="${esc(x.chief||'')}" placeholder="Ex. Col. Jean KOUASSI"></label>
      <label class="field"><span>Commissaire adjoint</span><input id="f-deputy" value="${esc(x.deputy||'')}" placeholder="Optionnel"></label>
    </div>`;
  }
  let isOpen = modal ? 'open' : '';
  return `<div class="modal ${isOpen}" onclick="if(event.target===this){closeModal()}"><section class="bottom-sheet">
    <div class="flex justify-between p-5 border-b"><div><small class="kicker">RépartiPol</small><h2 class="text-xl font-bold font-display">${title}</h2><p class="text-xs text-slate-500 mt-1">${type==='personnel'?'Matricule optionnel. Nom, prénom et commissariat obligatoires.':type==='position'?'Associez une position à un commissariat.':'Commissaire obligatoire, adjoint optionnel.'}</p></div><button class="icon" onclick="closeModal()" aria-label="Fermer">${I('x',18)}</button></div>
    <div class="p-5">${body}<div class="form-actions"><button class="secondary" onclick="closeModal()" style="width:auto;padding:8px 16px;">Annuler</button><button class="primary" onclick="saveModal('${type}')" style="width:auto;padding:8px 16px;">Enregistrer</button></div></div>
  </section></div>`;
}

function openModal(type, id=null){
  if(!isAdmin()) return toast('Vous n\'avez pas les droits pour modifier les ressources.','error');
  if(type === 'personnel' || type === 'position'){
    let item = id ? (type==='personnel'?A(id):P(id)) : null;
    let stationId = item ? item.stationId : (type==='personnel'?parseInt(document.getElementById('f-stationId')?.value) || activeStationId : activeStationId);
    if(stationId !== activeStationId){
      toast('Vous ne pouvez modifier que les éléments de votre unité active.','error');
      return;
    }
  }
  modal = type;
  editId = id;
  render();
}

function saveModal(type){
  if(!isAdmin()) return toast('Vous n\'avez pas les droits.','error');
  let v = k => document.getElementById('f-'+k)?.value.trim() || '';
  let item;
  if(type==='personnel'){
    let nom = v('nom'), prenom = v('prenom'), stationId = parseInt(document.getElementById('f-stationId').value);
    if(!nom || !prenom || !stationId) return toast('Nom, prénom et commissariat obligatoires.','error');
    if(stationId !== activeStationId) return toast('Vous ne pouvez ajouter que dans votre unité active.','error');
    let dup = S.personnel.some(x => x.nom.toLowerCase()===nom.toLowerCase() && x.prenom.toLowerCase()===prenom.toLowerCase() && x.id !== (editId||0));
    if(dup) return toast('Cet élément existe déjà.','error');
    let status = document.getElementById('f-status').value;
    let miseDisposition = status === 'AD' ? (v('mise') || 'DDPR') : '';
    let ppPositionId = status === 'PP' ? parseInt(document.getElementById('f-ppPosition').value) || null : null;
    let permissionDebut = null, permissionFin = null;
    if(status === 'permissionnaire'){
      // géré via un autre flow, on laisse null
    }
    item = { id: editId || Date.now(), stationId, nom, prenom, matricule: v('matricule'), grade: v('grade'), status, miseDisposition, ppPositionId, permissionDebut, permissionFin, createdAt: new Date().toISOString() };
    S.personnel = editId ? S.personnel.map(x=>x.id==editId?item:x) : [...S.personnel, item];
  }
  if(type==='position'){
    let nom = v('nom'), stationId = parseInt(document.getElementById('f-stationId').value);
    if(!nom || !stationId) return toast('Nom et commissariat obligatoires.','error');
    if(stationId !== activeStationId) return toast('Vous ne pouvez ajouter que dans votre unité active.','error');
    let dup = S.positions.some(x => x.nom.toLowerCase()===nom.toLowerCase() && x.id !== (editId||0));
    if(dup) return toast('Cette position existe déjà.','error');
    let typeVal = document.getElementById('f-type').value;
    item = { id: editId || Date.now(), stationId, nom, type: typeVal };
    S.positions = editId ? S.positions.map(x=>x.id==editId?item:x) : [...S.positions, item];
  }
  if(type==='station'){
    let name = v('name'), chief = v('chief');
    if(!name || !chief) return toast('Nom et commissaire obligatoires.','error');
    let dup = S.stations.some(x => x.name.toLowerCase()===name.toLowerCase() && x.id !== (editId||0));
    if(dup) return toast('Ce commissariat existe déjà.','error');
    item = { id: editId || Date.now(), name, chief, deputy: v('deputy') };
    S.stations = editId ? S.stations.map(x=>x.id==editId?item:x) : [...S.stations, item];
    if(S.stations.length === 1) {
      activeStationId = item.id;
      selectedStationId = item.id;
    }
  }
  save();
  modal = '';
  toast('Enregistrement effectué');
  render();
}

function removeItem(type,id){
  if(!isAdmin()) return toast('Vous n\'avez pas les droits.','error');
  let item = type==='personnel'?A(id):type==='position'?P(id):null;
  if(item && item.stationId && item.stationId !== activeStationId){
    toast('Vous ne pouvez supprimer que dans votre unité active.','error');
    return;
  }
  Swal.fire({
    title: 'Confirmer la suppression ?',
    text: 'Cette action ne peut pas être annulée.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Supprimer',
    cancelButtonText: 'Annuler',
    confirmButtonColor: '#d84e62'
  }).then(r => {
    if(!r.isConfirmed) return;
    if(type==='personnel') S.personnel = S.personnel.filter(x=>x.id!=id);
    if(type==='position') S.positions = S.positions.filter(x=>x.id!=id);
    if(type==='station') S.stations = S.stations.filter(x=>x.id!=id);
    save();
    toast('Élément supprimé');
    render();
  });
}

// ==================== FONCTIONS STATUT ====================
function changeAgentStatus(agentId, newStatus){
  // le user peut changer le statut
  let agent = A(agentId);
  if(!agent) return toast('Élément introuvable','error');
  if(agent.stationId !== activeStationId) return toast('Vous ne pouvez modifier que les éléments de votre unité active.','error');
  
  if(newStatus === 'permissionnaire'){
    Swal.fire({
      title: 'Permission',
      html: `
        <div style="text-align:left;">
          <label style="display:block;font-weight:600;margin-bottom:4px;">Type</label>
          <select id="permType" style="width:100%;padding:8px;border-radius:8px;border:1px solid #ddd;margin-bottom:12px;">
            <option value="24h">24h</option>
            <option value="plus">Plus de 24h</option>
          </select>
          <div id="permDateContainer">
            <label style="display:block;font-weight:600;margin-bottom:4px;">Date (pour 24h)</label>
            <input type="date" id="permDate" value="${todayStr()}" style="width:100%;padding:8px;border-radius:8px;border:1px solid #ddd;">
          </div>
          <div id="permRangeContainer" style="display:none;">
            <label style="display:block;font-weight:600;margin-bottom:4px;">Début</label>
            <input type="date" id="permDebut" value="${todayStr()}" style="width:100%;padding:8px;border-radius:8px;border:1px solid #ddd;margin-bottom:8px;">
            <label style="display:block;font-weight:600;margin-bottom:4px;">Fin</label>
            <input type="date" id="permFin" value="${todayStr()}" style="width:100%;padding:8px;border-radius:8px;border:1px solid #ddd;">
          </div>
        </div>
      `,
      confirmButtonText: 'Valider',
      cancelButtonText: 'Annuler',
      showCancelButton: true,
      didOpen: () => {
        const typeSelect = document.getElementById('permType');
        const dateContainer = document.getElementById('permDateContainer');
        const rangeContainer = document.getElementById('permRangeContainer');
        typeSelect.addEventListener('change', function(){
          if(this.value === '24h'){
            dateContainer.style.display = 'block';
            rangeContainer.style.display = 'none';
          } else {
            dateContainer.style.display = 'none';
            rangeContainer.style.display = 'block';
          }
        });
      },
      preConfirm: () => {
        const type = document.getElementById('permType').value;
        let debut, fin;
        if(type === '24h'){
          debut = fin = document.getElementById('permDate').value;
          if(!debut) { toast('Veuillez choisir une date.','error'); return false; }
        } else {
          debut = document.getElementById('permDebut').value;
          fin = document.getElementById('permFin').value;
          if(!debut || !fin) { toast('Veuillez remplir les dates de début et fin.','error'); return false; }
          if(new Date(debut) > new Date(fin)) { toast('La date de début doit être antérieure à la date de fin.','error'); return false; }
        }
        if(new Date(debut) < new Date(todayStr())) { toast('La date ne peut être antérieure à aujourd\'hui.','error'); return false; }
        return { debut, fin, type };
      }
    }).then(result => {
      if(result.isConfirmed){
        const { debut, fin, type } = result.value;
        agent.status = 'permissionnaire';
        agent.permissionDebut = debut;
        agent.permissionFin = fin;
        S.permissions.push({ id: Date.now()+Math.random(), personnelId: agent.id, debut, fin, type, dateEnregistrement: todayStr() });
        save();
        toast('Permission enregistrée');
        refreshPendingForDate(editingDate || todayStr());
        render();
      }
    });
    return;
  }
  
  if(newStatus === 'AD'){
    Swal.fire({
      title: 'Mise à disposition (AD)',
      html: `
        <div style="text-align:left;">
          <label style="display:block;font-weight:600;margin-bottom:4px;">Lieu de mise à disposition</label>
          <input id="adLieu" type="text" value="${agent.miseDisposition || 'DDPR'}" placeholder="Ex: Commissariat de ..." style="width:100%;padding:8px;border-radius:8px;border:1px solid #ddd;margin-top:4px;">
        </div>
      `,
      confirmButtonText: 'Valider',
      cancelButtonText: 'Annuler',
      showCancelButton: true,
      preConfirm: () => {
        const lieu = document.getElementById('adLieu').value.trim() || 'DDPR';
        return lieu;
      }
    }).then(result => {
      if(result.isConfirmed){
        agent.status = 'AD';
        agent.miseDisposition = result.value;
        agent.ppPositionId = null;
        agent.permissionDebut = null;
        agent.permissionFin = null;
        save();
        toast('Statut AD enregistré');
        refreshPendingForDate(editingDate || todayStr());
        render();
      } else {
        render();
      }
    });
    return;
  }
  
  agent.status = newStatus;
  if(newStatus !== 'AD') agent.miseDisposition = '';
  if(newStatus === 'PP') {
    const positions = S.positions.filter(p => p.stationId === agent.stationId);
    if(positions.length === 0) {
      toast('Aucune position disponible pour ce commissariat.','error');
      agent.status = 'disponible';
      save();
      render();
      return;
    }
    const options = positions.map(p => `<option value="${p.id}">${esc(p.nom)}</option>`).join('');
    Swal.fire({
      title: 'Poste de punition',
      html: `<select id="ppSelect" style="width:100%;padding:8px;border-radius:8px;border:1px solid #ddd;"><option value="">Choisir...</option>${options}</select>`,
      confirmButtonText: 'Valider',
      cancelButtonText: 'Annuler',
      showCancelButton: true,
      preConfirm: () => {
        const val = document.getElementById('ppSelect').value;
        if(!val) { toast('Veuillez sélectionner un poste.','error'); return false; }
        return parseInt(val);
      }
    }).then(result => {
      if(result.isConfirmed){
        agent.ppPositionId = result.value;
        save();
        toast('Statut PP enregistré');
        refreshPendingForDate(editingDate || todayStr());
        render();
      } else {
        agent.status = 'disponible';
        agent.ppPositionId = null;
        save();
        render();
      }
    });
  } else {
    agent.ppPositionId = null;
    agent.permissionDebut = null;
    agent.permissionFin = null;
    save();
    toast('Statut mis à jour');
    refreshPendingForDate(editingDate || todayStr());
    render();
  }
}

function toggleDisableAgent(agentId){
  if(!isAdmin()) return toast('Vous n\'avez pas les droits.','error');
  let agent = A(agentId);
  if(!agent) return toast('Élément introuvable','error');
  if(agent.stationId !== activeStationId) return toast('Vous ne pouvez modifier que les éléments de votre unité active.','error');
  agent.status = agent.status === 'désactivé' ? 'disponible' : 'désactivé';
  if(agent.status === 'désactivé') { agent.miseDisposition = ''; agent.ppPositionId = null; agent.permissionDebut = null; agent.permissionFin = null; }
  save();
  toast(agent.status === 'désactivé' ? 'Élément désactivé' : 'Élément réactivé');
  refreshPendingForDate(editingDate || todayStr());
  render();
}

// ==================== EXPORT AGENTS PDF ====================
function exportAgentsPDF(){
  if(!isAdmin()) return toast('Vous n\'avez pas les droits.','error');
  if(!activeStationId) return toast('Aucune unité active.','error');
  const station = St(activeStationId);
  if(!station) return toast('Unité introuvable.','error');
  const agents = S.personnel.filter(p => p.stationId === activeStationId);
  if(!agents.length) return toast('Aucun élément dans cette unité.','info');

  Swal.fire({
    title: 'Exporter les éléments',
    html: `
      <div style="text-align:left">
        <label style="display:block;margin-bottom:8px;font-weight:600">Période</label>
        <select id="periodSelect" style="width:100%;padding:8px;border-radius:8px;border:1px solid #ddd;margin-bottom:12px">
          <option value="all">Toutes</option>
          <option value="week">Semaine</option>
          <option value="month">Mois</option>
          <option value="year">Année</option>
        </select>
        <label style="display:block;margin-bottom:8px;font-weight:600">Format</label>
        <select id="formatSelect" style="width:100%;padding:8px;border-radius:8px;border:1px solid #ddd">
          <option value="pdf">PDF</option>
        </select>
      </div>
    `,
    confirmButtonText: 'Exporter',
    cancelButtonText: 'Annuler',
    showCancelButton: true,
    preConfirm: () => {
      const period = document.getElementById('periodSelect').value;
      const format = document.getElementById('formatSelect').value;
      return { period, format };
    }
  }).then(result => {
    if(result.isConfirmed){
      const { period, format } = result.value;
      let filtered = agents;
      const now = new Date();
      if(period === 'week'){
        const weekAgo = new Date(now); weekAgo.setDate(now.getDate() - 7);
        filtered = agents.filter(a => new Date(a.createdAt) >= weekAgo);
      } else if(period === 'month'){
        const monthAgo = new Date(now); monthAgo.setMonth(now.getMonth() - 1);
        filtered = agents.filter(a => new Date(a.createdAt) >= monthAgo);
      } else if(period === 'year'){
        const yearAgo = new Date(now); yearAgo.setFullYear(now.getFullYear() - 1);
        filtered = agents.filter(a => new Date(a.createdAt) >= yearAgo);
      }
      if(!filtered.length){
        toast('Aucun élément pour cette période.','info');
        return;
      }
      const htmlContent = `
        <div style="font-family:'DM Sans',sans-serif;padding:20px;">
          <h1 style="color:#0e2341;">${esc(station.name)}</h1>
          <h2 style="color:#1f5eff;">Liste des éléments (${filtered.length})</h2>
          <p>Période : ${period === 'all' ? 'Toutes' : period === 'week' ? 'Semaine' : period === 'month' ? 'Mois' : 'Année'}</p>
          <hr style="border:1px solid #e6edf5;margin:20px 0;">
          <table style="width:100%;border-collapse:collapse;font-size:13px;">
            <thead><tr style="background:#f9fafc;"><th>Nom</th><th>Prénom</th><th>Grade</th><th>Matricule</th><th>Statut</th></tr></thead>
            <tbody>
              ${filtered.map(a => `<tr><td>${esc(a.nom)}</td><td>${esc(a.prenom)}</td><td>${esc(a.grade)}</td><td>${esc(a.matricule||'')}</td><td>${statusLabel(a.status)}</td></tr>`).join('')}
            </tbody>
          </table>
          <p style="color:#728198;font-size:12px;margin-top:20px;">Généré le ${new Date().toLocaleString('fr-FR')}</p>
        </div>
      `;
      const element = document.createElement('div');
      element.innerHTML = htmlContent;
      document.body.appendChild(element);
      html2pdf().set({
        margin: 1,
        filename: `elements_${station.name}_${period}.pdf`,
        html2canvas: { scale: 2, letterRendering: true, useCORS: true, logging: false },
        jsPDF: { unit: 'cm', format: 'a4', orientation: 'portrait' }
      }).from(element).save().then(() => {
        element.remove();
        toast('Export PDF réussi !');
      }).catch(err => {
        console.error(err);
        toast('Erreur export.','error');
        element.remove();
      });
    }
  });
}

// ==================== EXPORT PDF ====================
function exportPDF(){
  Swal.fire({
    title: 'Exporter en PDF',
    html: `
      <div style="text-align:left">
        <label style="display:block;margin-bottom:8px;font-weight:600">Période</label>
        <select id="pdfPeriod" style="width:100%;padding:8px;border-radius:8px;border:1px solid #ddd;margin-bottom:12px">
          <option value="daily">Journalier</option>
          <option value="weekly">Hebdomadaire</option>
          <option value="monthly">Mensuel</option>
          <option value="quarterly">Trimestriel</option>
          <option value="yearly">Annuel</option>
        </select>
        <div id="dateContainer">
          <label style="display:block;margin-bottom:8px;font-weight:600">Date (pour journalier)</label>
          <input type="date" id="pdfDate" value="${todayStr()}" style="width:100%;padding:8px;border-radius:8px;border:1px solid #ddd">
        </div>
      </div>
    `,
    confirmButtonText: 'Exporter',
    cancelButtonText: 'Annuler',
    showCancelButton: true,
    didOpen: () => {
      const periodSelect = document.getElementById('pdfPeriod');
      const dateContainer = document.getElementById('dateContainer');
      periodSelect.addEventListener('change', function(){
        dateContainer.style.display = this.value === 'daily' ? 'block' : 'none';
      });
    },
    preConfirm: () => {
      let period = document.getElementById('pdfPeriod').value;
      let date = document.getElementById('pdfDate').value;
      if(period === 'daily' && !date) return { period, date: todayStr() };
      return { period, date };
    }
  }).then(result => {
    if(result.isConfirmed){
      let { period, date } = result.value;
      generatePDF(period, date);
    }
  });
}

function generatePDF(period, date){
  let title = '';
  let today = new Date();
  let startDate, endDate;
  switch(period){
    case 'daily':
      startDate = endDate = date;
      title = `Désignations du ${fmt(date)}`;
      break;
    case 'weekly':
      startDate = new Date(today); startDate.setDate(today.getDate() - 6);
      endDate = today;
      title = 'Désignations de la semaine';
      break;
    case 'monthly':
      startDate = new Date(today.getFullYear(), today.getMonth(), 1);
      endDate = today;
      title = 'Désignations du mois';
      break;
    case 'quarterly':
      let quarter = Math.floor(today.getMonth() / 3);
      startDate = new Date(today.getFullYear(), quarter*3, 1);
      endDate = today;
      title = 'Désignations du trimestre';
      break;
    case 'yearly':
      startDate = new Date(today.getFullYear(), 0, 1);
      endDate = today;
      title = 'Désignations de l\'année';
      break;
  }
  let filtered = S.designations.filter(d => {
    let dDate = new Date(d.date);
    return dDate >= startDate && dDate <= endDate;
  });
  let htmlContent = `
    <div style="font-family: 'DM Sans', sans-serif; padding: 20px; max-width: 1000px; margin: 0 auto;">
      <h1 style="font-size: 24px; color: #0e2341;">RépartiPol</h1>
      <h2 style="font-size: 18px; color: #1f5eff; margin-top: 0;">${title}</h2>
      <p style="color: #728198;">Généré le ${new Date().toLocaleString('fr-FR')}</p>
      <hr style="border: 1px solid #e6edf5; margin: 20px 0;">
      <table style="width:100%; border-collapse: collapse; font-size: 13px;">
        <thead>
          <tr style="background: #f9fafc; border-bottom: 2px solid #e6edf5;">
            <th style="padding: 10px; text-align: left;">Date</th>
            <th style="padding: 10px; text-align: left;">Position</th>
            <th style="padding: 10px; text-align: left;">Élément</th>
            <th style="padding: 10px; text-align: left;">Commissariat</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.length ? filtered.sort((a,b)=>b.date.localeCompare(a.date)).map(d => {
            let pos = P(d.positionId);
            let agent = A(d.personnelId);
            let st = pos ? St(pos.stationId) : null;
            return `<tr style="border-bottom: 1px solid #f0f3f7;">
              <td style="padding: 8px 10px;">${fmt(d.date)}</td>
              <td style="padding: 8px 10px;">${pos?esc(pos.nom):'Position supprimée'}</td>
              <td style="padding: 8px 10px;">${agent?esc(agent.prenom+' '+agent.nom):'Élément supprimé'}</td>
              <td style="padding: 8px 10px;">${st?esc(st.name):'—'}</td>
            </tr>`;
          }).join('') : '<tr><td colspan="4" style="padding: 20px; text-align: center; color: #728198;">Aucune désignation pour cette période</td></tr>'}
        </tbody>
      </table>
      <hr style="border: 1px solid #e6edf5; margin: 20px 0;">
      <p style="color: #728198; font-size: 12px;">Total : ${filtered.length} désignation(s)</p>
    </div>
  `;
  let element = document.createElement('div');
  element.innerHTML = htmlContent;
  document.body.appendChild(element);
  html2pdf().set({
    margin:       1,
    filename:     `${title.replace(/ /g, '_')}.pdf`,
    html2canvas:  { scale: 2, letterRendering: true, useCORS: true, logging: false },
    jsPDF:        { unit: 'cm', format: 'a4', orientation: 'portrait' }
  }).from(element).save().then(() => {
    element.remove();
    toast('PDF exporté avec succès !');
  }).catch(err => {
    console.error(err);
    toast('Erreur lors de l\'export.','error');
    element.remove();
  });
}

// ==================== TOAST ====================
function toast(msg, type=''){
  let el = document.createElement('div');
  el.className = 'toast ' + (type||'');
  el.textContent = msg;
  document.getElementById('toast').append(el);
  setTimeout(() => {
    el.classList.add('show');
    setTimeout(() => el.remove(), 3000);
  }, 10);
}

// ==================== PWA ====================
let installPrompt = null;
let installDismissed = localStorage.getItem('installDismissed') === 'true';

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  installPrompt = e;
  if(!installDismissed && !window.matchMedia('(display-mode: standalone)').matches){
    document.getElementById('installBanner').classList.add('show');
  }
});

function handleInstallBanner(){
  if(window.matchMedia('(display-mode: standalone)').matches || installDismissed){
    document.getElementById('installBanner').classList.remove('show');
  } else if(installPrompt){
    document.getElementById('installBanner').classList.add('show');
  }
}

document.getElementById('installBtn').addEventListener('click', function(){
  if(installPrompt){
    installPrompt.prompt();
    installPrompt.userChoice.then(choice => {
      if(choice.outcome === 'accepted'){
        toast('Application installée !');
        installDismissed = true;
        localStorage.setItem('installDismissed','true');
        document.getElementById('installBanner').classList.remove('show');
      } else {
        toast('Installation refusée.','info');
      }
      installPrompt = null;
    });
  } else {
    toast('Sur iPhone, utilisez Partager puis Ajouter à l’écran d’accueil.','info');
  }
});

document.getElementById('installDismiss').addEventListener('click', function(){
  installDismissed = true;
  localStorage.setItem('installDismissed','true');
  document.getElementById('installBanner').classList.remove('show');
});

function showInstallBanner(){
  if(installPrompt){
    document.getElementById('installBanner').classList.add('show');
  } else {
    toast('Sur iPhone, utilisez Partager puis Ajouter à l’écran d’accueil.','info');
  }
}
window.showInstallBanner = showInstallBanner;

if('serviceWorker' in navigator && window.location.protocol !== 'file:'){
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { scope: '/' })
      .then(reg => console.log('Service Worker enregistré:', reg.scope))
      .catch(err => console.error('Erreur SW:', err));
  });
}

(function(){
  const m = {
    name: 'RépartiPol',
    short_name: 'RépartiPol',
    start_url: '.',
    display: 'standalone',
    background_color: '#f4f7fb',
    theme_color: '#0e2341',
    icons: [
      { src: "data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#0e2341"/><path d="M24 8l-6 3.3v4.6c0 4 2.6 7.8 6 9.2 3.4-1.4 6-5.2 6-9.2v-4.6L24 8z" fill="#fff" opacity=".9"/><path d="M19.5 22.5l3 3 4.5-4.5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'), sizes:"192x192", type:"image/svg+xml" }
    ]
  };
  const link = document.createElement('link');
  link.rel = 'manifest';
  link.href = 'data:application/json,' + encodeURIComponent(JSON.stringify(m));
  document.head.appendChild(link);
})();

try {
  render();
} catch(error) {
  console.error('Erreur critique RépartiPol :', error);
  document.getElementById('app').innerHTML = `<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#f4f7fb;font-family:Arial,sans-serif;">
    <div style="max-width:520px;width:100%;background:white;padding:30px;border-radius:18px;box-shadow:0 15px 40px rgba(0,0,0,.08);">
      <h1 style="margin-top:0;color:#0e2341;">RépartiPol</h1>
      <p style="color:#d84e62;font-weight:700;">Une erreur empêche l'application de démarrer.</p>
      <pre style="background:#f8fafc;padding:15px;border-radius:10px;overflow:auto;font-size:12px;white-space:pre-wrap;">${esc(error?.stack || error?.message || error)}</pre>
      <button onclick="localStorage.removeItem('repartipol-html');location.reload()" style="margin-top:15px;background:#1f5eff;color:white;padding:11px 18px;border-radius:10px;font-weight:700;">Réinitialiser les données</button>
    </div>
  </div>`;
}
})();
</script>
</body>
</html>