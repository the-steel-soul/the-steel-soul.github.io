"""Builds index.html (English) and one folder per language.  Run: python3 tools/build.py
Texts: tools/texts.py. Item names: tools/items.json (official Minecraft names). Shared community texts: ../kit/community.json."""
import html, json, os, sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0,os.path.join(ROOT,'tools'))
from texts import *
SITE="https://the-steel-soul.github.io/spawner-tweaks/"
com=json.load(open(os.path.join(ROOT,'..','kit','community.json'),encoding='utf-8'))
for k,c in dict(com_title='community_title',com_text='community_text',made='made_by_a_brazilian',com_patreon='support_patreon',com_discord='discord_soon',com_all='all_mods').items(): T[k]=[com[c][l] for l in L]
items=json.load(open(os.path.join(ROOT,'tools','items.json'),encoding='utf-8'))
FLAG='<svg width="30" height="21" viewBox="0 0 30 21" aria-hidden="true"><path fill="#009b3a" d="M0 0h30v21H0z"/><path fill="#fedf00" d="M15 2l12 8.5-12 8.5L3 10.5z"/><circle cx="15" cy="10.5" r="4.6" fill="#002776"/><path d="M10.7 9.6c3-.6 6.3.4 8.5 2.7" fill="none" stroke="#fff" stroke-width=".9"/></svg>'
PAT='https://www.patreon.com/the_steel_soul'; HOME='https://the-steel-soul.github.io/'
DISCS='13 cat blocks chirp far mall mellohi stal strad ward 11 wait otherside 5 pigstep relic creator creator_music_box precipice tears lava_chicken bounce flurry'.split()
def board(l,b='',img=None):
    i=L.index(l); t=lambda k: html.escape(T[k][i] if k in T else items[l][k]); src=img or (lambda n:f'{b}assets/img/{n}.png'); o=''
    o+=f'<div class="sbar"><label>{t("vol")} <input id="vol" type="range" min="0" max="100" value="80"></label><span class="note" style="margin:0">{t("mute")}</span></div>'
    for g,rows in SND:
        o+=f'<h3 class="mt-s">{t(g)}</h3><div class="board">'
        for sid,ic,n,key in rows:
            ex=t('vars') if n>1 else t('loop') if sid=='spawner_idle' else ''
            o+=f'<button type="button" class="snd" aria-pressed="false" data-id="{sid}" data-n="{n}"{" data-loop=1" if sid=="spawner_idle" else ""}><img src="{src(ic)}" alt=""><span>{t(key or "s_"+sid)}{f"<small>{ex}</small>" if ex else ""}</span><i></i></button>'
        o+='</div>'
    o+=f'<div class="card dd"><h3>{t("dd")}</h3><p>{t("dd_d")}</p><div class="ddrow"><button type="button" class="btn" id="ddplay" data-play="{t("play")}" data-stop="{t("stop")}">{t("play")}</button><input id="discs" type="range" min="0" max="23" value="0" aria-label="{t("discs")}"><output id="noise" data-t="{t("noise")}"></output></div><div class="dslots" aria-hidden="true">'
    return o+''.join(f'<img src="{src("music_disc_"+d)}" alt="">' for d in DISCS)+'</div></div>'
def page(l):
    i=L.index(l); b='' if l=='en' else '../'; url=SITE+('' if l=='en' else l+'/')
    t=lambda k: html.escape(T[k][i] if k in T else items[l][k])
    alt=''.join(f'<link rel="alternate" hreflang="{HTML[x]}" href="{SITE}{"" if x=="en" else x+"/"}">' for x in L)+f'<link rel="alternate" hreflang="x-default" href="{SITE}">'
    ups=''
    for g,ic,rows in UP:
        ups+=f'<div class="card"><h3>{g}</h3>'
        for k,icn,lab,item,n,a,z in rows:
            ups+=f'<div class="up"><span class="cel"><img src="{b}assets/img/{icn}.png" alt=""></span><div><b>{lab}</b><span>{t("u_"+k)}</span><small>{t(item)} · '+(t('once') if n==1 else f'×{n}' if item in('discs','heads') else f'{n} {t("trim")}')+f'</small></div><em>{a+" → "+z if a else ""}</em></div>'
        ups+='</div>'
    steps=''.join(f'<li class="card"><img src="{b}assets/img/{ic}.png" alt=""><h3>{n}. {t(k)}</h3><p>{t(k+"d")}</p></li>' for n,(k,ic) in enumerate((('h1','spawner'),('h2','netherite_upgrade'),('h3','netherite_pickaxe'),('h4','trim_rib')),1))
    tabs=''.join(f'<button type="button" class="btn alt sm{" on" if n==0 else ""}" aria-pressed="{"true" if n==0 else "false"}" data-shot="{s}">{c}</button>' for n,(s,c) in enumerate(SCR))
    fl=''.join(f'<i style="left:{x}%;top:{y}%;animation-delay:-{d}s"></i>' for x,y,d in((30,48,0),(52,38,.5),(44,60,.9),(62,56,1.3),(22,62,1.6)))
    return f'''<!DOCTYPE html>
<html lang="{HTML[l]}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{t("title")}</title>
<meta name="description" content="{t("desc")}">
<meta property="og:title" content="Spawner Tweaks"><meta property="og:description" content="{t("lead")}"><meta property="og:image" content="{SITE}assets/og.jpg"><meta property="og:type" content="website"><meta property="og:url" content="{url}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{b}assets/favicon.png"><link rel="canonical" href="{url}">{alt}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Jersey+10&family=Rubik:wght@400;500;700&family=Noto+Sans+Devanagari:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{b}style.css"><link rel="stylesheet" href="{b}site.css">
<script src="https://the-steel-soul.github.io/kit/more.js" defer></script>
</head>
<body>
<nav class="top" aria-label="Spawner Tweaks"><div class="wrap top-in">
<div class="menu"><a href="#sounds">{t("n_snd")}</a><a href="#how">{t("n_how")}</a><a href="#upgrades">{t("n_up")}</a><a href="#screens">{t("n_scr")}</a><a href="#support">{t("n_sup")}</a></div>
<span class="br-top">{FLAG}<span>{t("made")}</span></span>
<label class="lang"><span class="sr">{t("lang")}</span><select id="langSel">{"".join(f'<option value="{x}"{" selected" if x==l else ""}>{NAME[x]}</option>' for x in L)}</select></label>
</div></nav>
<main id="top">
<header class="capa"><div class="wrap"><h1>Spawner Tweaks</h1><p class="sub">{t("lead")}</p><p><span class="dev">{t("dev")}</span></p>
<div class="row"><a class="btn" href="#sounds">{t("hear")}</a><a class="btn alt" href="{PAT}" target="_blank" rel="noopener">{t("com_patreon")}</a></div>
<div class="cage" aria-hidden="true"><img src="{b}assets/img/spawner-big.png" alt="">{fl}</div></div></header>
<div class="topo"><div class="wrap"><dl class="stats"><div><dt>15</dt><dd>{t("st_up")}</dd></div><div><dt>0</dt><dd>{t("st_new")}</dd></div><div><dt>19</dt><dd>{t("st_snd")}</dd></div></dl></div></div>
<section id="sounds" class="sec"><div class="wrap"><h2>{t("n_snd")}</h2><p class="lead2">{t("snd_d")}</p>{board(l,b)}</div></section>
<section id="how" class="sec dark"><div class="wrap"><h2>{t("n_how")}</h2><ol class="steps">{steps}</ol></div></section>
<section id="upgrades" class="sec"><div class="wrap"><h2>{t("n_up")}</h2><p class="lead2">{t("up_d")}</p><div class="ups">{ups}</div></div></section>
<section id="screens" class="sec dark"><div class="wrap"><h2>{t("n_scr")}</h2><p class="lead2">{t("scr_d")}</p><div class="tabs">{tabs}</div><div class="shot"><img id="shot" src="{b}assets/img/screen-spawning.png" width="1280" height="1056" alt="Speed" loading="lazy"></div></div></section>
<section id="support" class="sec community"><div class="wrap com-in"><p class="br">{FLAG}<span>{t("made")}</span></p><h2>{t("com_title")}</h2><p class="lead2">{t("com_text")}</p>
<div class="row center"><a class="btn gold" href="{PAT}" target="_blank" rel="noopener">{t("com_patreon")}</a><span class="btn alt disabled" aria-disabled="true">{t("com_discord")}</span><a class="btn alt" href="{HOME}{'' if l=='en' else l+'/'}">{t("com_all")}</a></div></div></section>
</main>
<footer><div class="wrap"><p class="br">{FLAG}<span>{t("foot")}</span></p><small>{t("disc")}</small></div></footer>
<script>window.SITE_BASE='{b}'</script><script src="{b}app.js"></script>
</body>
</html>
'''
if __name__=='__main__':
    for l in L:
        d=ROOT if l=='en' else os.path.join(ROOT,l); os.makedirs(d,exist_ok=True); open(os.path.join(d,'index.html'),'w',encoding='utf-8').write(page(l)); print('wrote',l)
