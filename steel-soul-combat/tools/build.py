"""Builds index.html (English) and one folder per language.  Run: python3 tools/build.py
Texts: tools/texts.py. Shared community texts: ../kit/community.json."""
import html, json, os, sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0,os.path.join(ROOT,'tools'))
from texts import *
V=18  # raise when images, css, js or data change
SITE="https://the-steel-soul.github.io/steel-soul-combat/"
com=json.load(open(os.path.join(ROOT,'..','kit','community.json'),encoding='utf-8'))
for k,c in dict(com_title='community_title',com_text='community_text',made='made_by_a_brazilian',com_patreon='support_patreon',com_discord='discord_soon',com_all='all_mods').items(): T[k]=[com[c][l] for l in L]
D=json.loads(open(os.path.join(ROOT,'data.js'),encoding='utf-8').read()[9:].rstrip().rstrip(';'))
FLAG='<svg width="30" height="21" viewBox="0 0 30 21" aria-hidden="true"><path fill="#009b3a" d="M0 0h30v21H0z"/><path fill="#fedf00" d="M15 2l12 8.5-12 8.5L3 10.5z"/><circle cx="15" cy="10.5" r="4.6" fill="#002776"/><path d="M10.7 9.6c3-.6 6.3.4 8.5 2.7" fill="none" stroke="#fff" stroke-width=".9"/></svg>'
PAT='https://www.patreon.com/the_steel_soul'; HOME='https://the-steel-soul.github.io/'
BEN=dict(blade="Bladesmith's Forge",axe="Axesmith's Forge",heavy="Heavy Weapons Forge",pole="Polearm Workbench",fist="Brawler's Workbench")
MOVES=(('royal_sword','The Last Standing','r1'),('royal_axe','Berserker','r2'),('royal_spear',"Ocean's Wrath",'r3'),('royal_shield_gauntlets','Thunderclap','r4'),('royal_mace','Endfall','r5'))
EL=(('g1','blaze_powder fire magma'),('g2','blue_ice snowball'),('g3','wind'),('g4','echo'),('g5','potato eye puffer'),('g6','pearl chorus'),('g7','copper'))
BAR=dict(sentinel=('ancient_guardian',1000,'#5fe8e0'),viking=('harold',600,'#ff9a7a'),drowned=('drowned_king',700,'#ffd83a'),brute=('brutus',800,'#ffb04a'),ender=('elder_enderman',950,'#d9a0ff'))
BO=(('sentinel','v1',5,'royal_sword','The Last Standing'),('viking','v2',3.5,'royal_axe','Berserker'),('drowned','v3',3,'royal_spear',"Ocean's Wrath"),('brute','v4',3,'royal_shield_gauntlets','Thunderclap'),('ender','v5',4,'royal_mace','Endfall'))
WE=(('w_sword','royal_sword','r1l'),('w_axe','royal_axe','r2l'),('w_spear','royal_spear','r3l'),('w_gaunt','royal_shield_gauntlets','r4l'),('w_mace','royal_mace','r5l'))
def page(l):
    i=L.index(l); b='' if l=='en' else '../'; url=SITE+('' if l=='en' else l+'/'); im='pt' if l=='pt' else 'en'
    t=lambda k: html.escape(T[k][i]); w=lambda k: html.escape(A[k][i])
    src=lambda n: f'{b}assets/img/{n}.png?v={V}'
    ico=lambda k: f'<i class="ic" style="--n:{D["icon"].index(k)}"></i>'
    alt=''.join(f'<link rel="alternate" hreflang="{HTML[x]}" href="{SITE}{"" if x=="en" else x+"/"}">' for x in L)+f'<link rel="alternate" hreflang="x-default" href="{SITE}">'
    lay=''.join(f'<li class="card"><p class="ics">{"".join(map(ico,ic.split())) if ic else "".join(f"""<i class="seal" style="--n:{n}"></i>""" for n in (0,2,10))}</p><h3>{n}. {t(k)}</h3><p>{t(k+"d")}</p></li>' for n,(k,ic) in enumerate((('l1','iron stick leather'),('l2','quartz diamond redstone'),('l3','potato blaze_powder wind'),('l4','')),1))
    tab=''.join(f'<button type="button" class="btn alt sm{" on" if n==0 else ""}" aria-pressed="{"true" if n==0 else "false"}" data-shot="{s}">{w(d) if isinstance(d,str) else html.escape(d[i])}</button>' for n,(s,d) in enumerate(SCR))
    bens=''.join(f'<figure class="card"><img src="{src("bench-"+k)}" alt="" loading="lazy"><h3>{html.escape(n)}</h3><p>{", ".join(w(x) for x in D["bens"][k])}</p></figure>' for k,n in BEN.items())
    seals=''.join(f'<li><i class="seal" style="--n:{n}"></i><div><b>{s}</b><small class="k-{k}">{t("t_"+k)}{f" · {c} s" if c else ""}</small><span>{html.escape(d[i])}</span></div></li>' for n,(s,k,c,d) in enumerate(S))
    els=''.join(f'<li class="card"><p class="ics">{"".join(map(ico,ic.split()))}</p><h3>{t(k)}</h3><p>{t(k+"d")}</p></li>' for k,ic in EL)
    mv=lambda n: f'<div class="move" tabindex="0">'+''.join(f'<img src="{src(f"move-{n}-{k}")}" width="448" height="336" alt="{k}/4" loading="lazy">' for k in(1,2,3,4))+'</div>'
    roy=''.join(f'<article><h3>{html.escape(n)} <small>{html.escape(a)}</small></h3><p class="lead2">{t(k)}</p>{mv(n)}</article>'.replace(f'<h3>{html.escape(n)} ',f'<h3>{w(n)} ') for n,a,k in MOVES)
    def view(i_,L_,boss):
        tb=''.join(f'<button type="button" class="btn alt sm{" on" if n==0 else ""}" aria-pressed="{"true" if n==0 else "false"}" data-model="{x[0]}">{t(x[1]) if boss else w(x[1])}</button>' for n,x in enumerate(L_))
        inf=''.join((f'<div data-info="{x[0]}"{" hidden" if n else ""}><div class="bbar" data-bar="{BAR[x[0]][0]}" data-hp="{BAR[x[0]][1]}" data-src="{b}assets/img/bar-{BAR[x[0]][0]}.png?v={V}"><h3>{t(x[1])}</h3><canvas width="928" height="124" role="img" aria-label="{t("q_hp")}"></canvas><p class="btt" style="color:{BAR[x[0]][2]}">{t(x[1]+"t")}</p><label><span>{t("q_hp")}</span><input type="range" min="0" max="100" value="82"><output></output></label><p class="note">{t("q_bar")}</p></div><p class="big3">{str(x[2]).replace(".","," if l in ("pt","es","de","fr") else ".")} {t("q_h")} · {w(x[3])}</p><p>{t(x[1]+"d")}</p><p class="p2t"><b>{t("q_p2")}:</b> {t(x[1]+"p")}</p></div>' if boss else f'<div data-info="{x[0]}"{" hidden" if n else ""}><h3>{w(x[1])}</h3><p>{t(x[2])}</p></div>') for n,x in enumerate(L_))
        md=''.join(f'<button type="button" class="btn alt sm" data-mode="{k}"{h_}>{tx}</button>' for k,tx,h_ in (('intro',t('q_intro'),''),('idle',t('q_idle'),''),('walk',t('q_walk'),''),('a1',t('q_a1'),''),('a2',t('q_a2'),''),('throw',t('q_throw'),' hidden'),('hunt',t('q_hunt'),' hidden'),('huntp',t('q_huntp'),' hidden'),('power','The Last Standing',''),('phase',t('q_phase'),''),('death',t('q_death'),''))) if boss else ''
        pw=html.escape(json.dumps({x[0]:x[4] for x in L_})) if boss else ''
        return f'<div class="view3" id="{i_}" data-lang="{l}" data-power="{pw}"><div class="tabs">{tb}</div><div class="v3"><canvas aria-label="3D" role="img"></canvas><div class="v3i">{inf}<div class="tabs modes">{md}</div>'+(f'<h4 class="nh">{t("q_new")}</h4><div class="tabs modes new3"></div><button type="button" class="btn alt sm snd" aria-pressed="false" data-p2="1">{t("q_p2")}</button> <button type="button" class="btn alt sm on snd" aria-pressed="true" data-sound="1">{t("q_sound")}</button>' if boss else '')+f'</div></div></div>'
    dodge=''.join(f'<tr><td>{w(k)}</td><td><strong>{v}%</strong></td></tr>' for k,v in(('knuckles',12),('dual_katars',12),('dual_tonfas',10),('combat_gauntlets',8)))
    dc=lambda v: str(v).replace('.',',') if l in('pt','es','de','fr') else str(v)
    G3=('tower','kite','round'); SG=D['sg']
    man=''.join(f'<button type="button" class="cel" data-pick="{k}"><canvas data-man="{k}" width="16" height="16"></canvas>{t("g_"+k)}</button>' for k in G3)
    sgt='<table class="sgt"><thead><tr><td></td>'+''.join(f'<th scope="col">{t("g_"+k)}</th>' for k in G3)+'</tr></thead><tbody>'+''.join(f'<tr><th scope="row">{t(n)}</th>'+''.join(f'<td>{"+" if j==6 and SG[k][j]>0 else ""}{dc(SG[k][j])}{"%" if j>2 else ""}</td>' for k in G3)+'</tr>' for n,j in(('s_dmg',0),('s_spd',1),('s_blk',4),('s_dod',5),('s_wlk',6)))+'</tbody></table>'
    ELS=(('nenhum','mv_n'),('fogo','g1'),('gelo','g2'),('vento','g3'),('eco','g4'),('veneno','g5'),('vazio','g6'),('raio','g7'))
    mvs=f'''<div class="view3" id="moves3"><div class="tabs"><button type="button" class="btn alt sm" data-g="weapons">{t("n_arms")}</button><button type="button" class="btn alt sm" data-g="seals">{t("n_seal")}</button><button type="button" class="btn alt sm" data-g="royal">{t("n_royal")}</button></div><div class="v3"><canvas aria-label="3D" role="img"></canvas><div class="v3i"><div class="pick"><button type="button" class="btn alt sm" data-step="-1" aria-label="{t("mv_p")}">&lt;</button><label><span class="sr">{t("n_mv")}</span><select></select></label><button type="button" class="btn alt sm" data-step="1" aria-label="{t("mv_x")}">&gt;</button></div><h3></h3><p class="mvd"></p><div class="tabs modes sty3" hidden>{"".join(f"""<button type="button" class="btn alt sm{" on" if k=="kite" else ""}" aria-pressed="{"true" if k=="kite" else "false"}" data-sg="{k}">{t("g_"+k)}</button>""" for k in("tower","kite","round"))}</div><div class="tabs modes els2">{"".join(f"""<button type="button" class="btn alt sm{" on" if n==0 else ""}" aria-pressed="{"true" if n==0 else "false"}" data-el="{e}">{t(k)}</button>""" for n,(e,k) in enumerate(ELS))}</div></div></div></div>'''
    txt=json.dumps(dict(arms={k:v[i] for k,v in A.items()},mat={k:v[i] for k,v in MAT.items()},part={k:T['p_'+k][i] for k in'HDCSWF'},fam=[T['f_'+k][i] for k in('blade','axe','heavy','pole','fist','royal')],s=[T[k][i] for k in('s_dmg','s_spd','s_rch','s_pen','s_blk','s_dod','s_wlk')],sty=dict(t=T['g_t0'][i],tower=T['g_tower'][i],kite=T['g_kite'][i],round=T['g_round'][i]),iron=T['s_iron'][i],royal=T['s_royal'][i],seals=[[a,d[i]] for a,_,_,d in S],roy=[[a,T[k][i]] for _,a,k in MOVES],comma=l in('pt','es','de','fr')),ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
    return f'''<!DOCTYPE html>
<html lang="{HTML[l]}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{t("title")}</title>
<meta name="description" content="{t("desc")}">
<meta property="og:title" content="Steel Soul Combat"><meta property="og:description" content="{t("lead")}"><meta property="og:image" content="{SITE}assets/og.jpg"><meta property="og:type" content="website"><meta property="og:url" content="{url}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{b}assets/favicon.png"><link rel="canonical" href="{url}">{alt}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Jersey+10&family=Rubik:wght@400;500;700&family=Noto+Sans+Devanagari:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{b}style.css"><link rel="stylesheet" href="{b}site.css?v={V}">
<script src="https://the-steel-soul.github.io/kit/more.js" defer></script>
</head>
<body>
<nav class="top" aria-label="Steel Soul Combat"><div class="wrap top-in">
<div class="menu"><a href="#build">{t("n_build")}</a><a href="#weapons">{t("n_arms")}</a><a href="#fists">{t("n_fist")}</a><a href="#benches">{t("n_bench")}</a><a href="#seals">{t("n_seal")}</a><a href="#moves">{t("n_mv")}</a><a href="#royal">{t("n_royal")}</a><a href="#bosses">{t("n_boss")}</a><a href="#support">{t("n_sup")}</a></div>
<span class="br-top">{FLAG}<span>{t("made")}</span></span>
<label class="lang"><span class="sr">{t("lang")}</span><select id="langSel">{"".join(f'<option value="{x}"{" selected" if x==l else ""}>{NAME[x]}</option>' for x in L)}</select></label>
</div></nav>
<main id="top">
<header class="capa"><div class="wrap"><h1><img src="{b}assets/logo.webp" width="900" height="582" alt="The Steel Soul Combat"></h1><p class="sub">{t("lead")}</p><p><span class="dev">{t("dev")}</span></p><p class="ver">{t("first")}: Minecraft 1.21.1, NeoForge<br>{t("plan")}: 1.20.1, 26.2, 26.3, 26.4, Fabric, Forge</p>
<div class="row"><a class="btn" href="#build">{t("b_t")}</a><a class="btn alt" href="{PAT}" target="_blank" rel="noopener">{t("com_patreon")}</a></div></div></header>
<div class="topo"><div class="wrap"><dl class="stats"><div><dt>32</dt><dd>{t("st_a")}</dd></div><div><dt>5</dt><dd>{t("st_b")}</dd></div><div><dt>23</dt><dd>{t("st_c")}</dd></div><div><dt>5</dt><dd>{t("st_d")}</dd></div></dl></div></div>
<section id="how" class="sec"><div class="wrap"><h2>{t("how")}</h2><ol class="steps">{lay}</ol></div></section>
<section id="build" class="sec dark"><div class="wrap"><h2>{t("b_t")}</h2><p class="lead2">{t("b_d")}</p>
<div class="forge"><div class="gui"><canvas id="big" class="cel" width="16" height="16" aria-hidden="true"></canvas><div id="hand"><span>{t("in_hand")}</span><canvas id="held" aria-hidden="true"></canvas></div><div class="pick"><label><span class="sr">{t("b_w")}</span><select id="arm"></select></label><button type="button" class="btn sm" id="rnd">{t("b_r")}</button></div><dl id="stats"></dl><p class="note" id="statNote"></p></div><div id="parts"></div></div></div></section>
<section id="weapons" class="sec"><div class="wrap"><h2>{t("a_t")}</h2><p class="lead2">{t("a_d")}</p><div class="mats" id="metal"></div><div id="fams"></div><figure class="cmp"><img src="{src("compare")}" width="928" height="236" alt="" loading="lazy"><figcaption class="note">{t("a_c")}</figcaption></figure></div></section>
<section id="fists" class="sec dark"><div class="wrap"><h2>{t("z_t")}</h2><p class="lead2">{t("z_d")}</p><div class="two">
<div class="card"><h3>{t("z_s")}</h3><div class="man">{man}</div><p>{t("z_sd")}</p>{sgt}<p class="note">{t("z_sn")}</p></div>
<div class="card"><h3>{t("z_h")}</h3><table class="dodge"><tbody>{dodge}</tbody></table><p class="note">{t("z_n")}</p><h4>{t("z_b")}</h4><p>{t("z_bd")}</p></div></div></div></section>
<section id="benches" class="sec"><div class="wrap"><h2>{t("w_t")}</h2><p class="lead2">{t("w_d")}</p><div class="bens">{bens}</div>
<h3 class="mt">{t("w_s")}</h3><div class="tabs">{tab}</div><div class="shot"><img id="shot" data-lang="{im}" src="{src("screen-espada-"+im)}" width="648" height="492" alt="{w("longsword")}" loading="lazy"></div></div></section>
<section id="seals" class="sec dark"><div class="wrap"><h2>{t("e_t")}</h2><p class="lead2">{t("e_d")}</p><ul class="seals">{seals}</ul>
<h3 class="mt">{t("g_t")}</h3><p class="lead2">{t("g_d")}</p><ul class="steps els">{els}</ul></div></section>
<section id="moves" class="sec"><div class="wrap"><h2>{t("mv_t")}</h2><p class="lead2">{t("mv_d")}</p>{mvs}</div></section>
<section id="hud" class="sec dark"><div class="wrap"><h2>{t("h_t")}</h2><p class="lead2">{t("h_d")}</p><div class="huds"><img src="{src("hud-"+im)}" width="900" height="504" alt="HUD" loading="lazy"><div><img src="{src("wheel-"+im)}" width="720" height="570" alt="" loading="lazy"><p><kbd>B</kbd> {t("k_b")}</p><p><kbd>N</kbd> {t("k_n")}</p></div></div></div></section>
<section id="royal" class="sec"><div class="wrap"><h2>{t("r_t")}</h2><p class="lead2">{t("r_d")} {t("r_v")}.</p>{view("arms",WE,0)}{roy}</div></section>
<section id="bosses" class="sec dark"><div class="wrap"><h2>{t("q_t")}</h2><p class="lead2">{t("q_d")}</p>{view("boss",BO,1)}
<figure class="cmp"><img src="{src("bosses-line")}" width="1623" height="405" alt="" loading="lazy"><figcaption class="note">{t("q_line")}</figcaption></figure></div></section>
<section id="support" class="sec community"><div class="wrap com-in"><p class="br">{FLAG}<span>{t("made")}</span></p><h2>{t("com_title")}</h2><p class="lead2">{t("com_text")}</p>
<div class="row center"><a class="btn gold" href="{PAT}" target="_blank" rel="noopener">{t("com_patreon")}</a><span class="btn alt disabled" aria-disabled="true">{t("com_discord")}</span><a class="btn alt" href="{HOME}{'' if l=='en' else l+'/'}">{t("com_all")}</a></div></div></section>
</main>
<footer><div class="wrap"><p class="br">{FLAG}<span>{t("foot")}</span></p><small>{t("disc")}</small></div></footer>
<script>window.SITE_BASE='{b}';window.TX={txt}</script><script src="{b}data.js?v={V}"></script><script src="{b}app.js?v={V}"></script><script src="{b}view3.js?v={V}"></script><script src="{b}bar.js?v={V}"></script>
</body>
</html>
'''
if __name__=='__main__':
    for l in L:
        d=ROOT if l=='en' else os.path.join(ROOT,l); os.makedirs(d,exist_ok=True); open(os.path.join(d,'index.html'),'w',encoding='utf-8').write(page(l)); print('wrote',l)
