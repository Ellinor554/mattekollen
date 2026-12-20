"""Regressionstest för hela sidan. Körs: python3 e2e.py <bas-url> <utmapp>"""
from playwright.sync_api import sync_playwright
import sys,json,os
base,out=sys.argv[1],sys.argv[2];os.makedirs(out,exist_ok=True)
R=[];errs=[]
def ok(name,cond,extra=''):R.append((name,bool(cond),extra));
def answer_for(t):
    ty=t['type']
    if ty=='num':
        v=t['ans'];s=('%g'%round(v,3)).replace('.',',');return s
    if ty=='point':return f"({t['ans'][0]}, {t['ans'][1]})"
    if ty=='text':return t['ans'][0]
    return t['ans']
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':1360,'height':950});pg=ctx.new_page()
    pg.on('pageerror',lambda e:errs.append('pageerror: '+str(e)));pg.on('console',lambda m:m.type=='error' and 'favicon' not in m.text and errs.append('console: '+m.text))
    pg.on('dialog',lambda d:d.accept())
    pg.goto(base+'index.html');pg.wait_for_timeout(500)
    link=pg.query_selector('a[href*="kapitel.html?k=algebra"]');ok('startsida: länk till algebra',link)
    pg.screenshot(path=out+'/01-start.png',full_page=True)
    link.click();pg.wait_for_selector('.topic-btn[data-id]');ok('kapitel laddas',pg.url.endswith('k=algebra'))
    ids=pg.eval_on_selector_all('.topic-btn[data-id]','els=>els.map(e=>e.dataset.id)')
    topics=[i for i in ids if i not in('progress','prov')];ok('sju områden i menyn',len(topics)==7,str(topics))
    for tid in topics:
        pg.click(f'.topic-btn[data-id="{tid}"]');pg.wait_for_selector('#q')
        nl=len(pg.query_selector_all('.lvl'))
        for lvl in range(1,max(nl,1)+1):
            if nl: pg.click(f'.lvl[data-l="{lvl}"]')
            good=0
            for k in range(4):
                t=pg.evaluate('__app.task()');pg.fill('#ans',answer_for(t));pg.click('#checkBtn')
                if 'ok' in (pg.get_attribute('#fb','class') or ''):good+=1
                pg.click('#nextBtn')
            ok(f'{tid} nivå {lvl}: rätt svar godkänns',good==4,f'{good}/4')
            # fel svar ska underkännas
            t=pg.evaluate('__app.task()');pg.fill('#ans','999999' if t['type']!='text' else 'zz');pg.click('#checkBtn')
            ok(f'{tid} nivå {lvl}: fel svar underkänns','bad' in (pg.get_attribute('#fb','class') or '') or 'info' in (pg.get_attribute('#fb','class') or ''))
            pg.click('#helpBtn');pg.click('#stepAll') if pg.query_selector('#stepAll') else None
            ok(f'{tid} nivå {lvl}: förklaring visas',len(pg.query_selector_all('ol.steps li'))>=2)
        if tid=='ekv':
            pg.click('.lvl[data-l="1"]');pg.click('#helpBtn')
            if pg.query_selector('#stepAll'):pg.click('#stepAll')
            ok('ekvationer: balansvåg i förklaringen',pg.query_selector('.vis-bal'))
            pg.screenshot(path=out+'/03-ekv-forklaring.png',full_page=True)
            pg.click('.switch');ok('visuellt stöd kan slås av',pg.evaluate("document.body.classList.contains('novis')"))
            pg.click('.switch')
    # uppflyttning
    pg.click('.topic-btn[data-id="forenk"]')
    for k in range(5):
        t=pg.evaluate('__app.task()');pg.fill('#ans',answer_for(t));pg.click('#checkBtn');pg.click('#nextBtn')
    ok('uppflyttning till nivå 2 efter 5 rätt',pg.evaluate('__app.level()')==2)
    pg.screenshot(path=out+'/02-kapitel.png',full_page=True)
    # förhör
    pg.click('#mQuiz');pg.wait_for_selector('#qa')
    for k in range(20):
        t=pg.evaluate('__app.quiz().tasks[__app.quiz().i]');pg.fill('#qa',answer_for(t));pg.click('#qNext')
    ok('förhör: 20/20 och godkänt','20' in pg.inner_text('.score') and 'Godkänt' in pg.inner_text('.pass-badge'))
    pg.screenshot(path=out+'/04-forhor.png');pg.click('#closeR')
    # prov
    pg.click('.topic-btn[data-id="prov"]');pg.click('#startProv');pg.wait_for_selector('#qa')
    for k in range(20):
        t=pg.evaluate('__app.quiz().tasks[__app.quiz().i]');pg.fill('#qa',answer_for(t) if k%2==0 else '1');pg.click('#qNext')
        if pg.query_selector('#qWarn') and pg.inner_text('#qWarn'):pg.click('#qNext')
    ok('provläge: resultat visas',pg.query_selector('.score'));pg.click('#closeR')
    # sidopanel
    pg.click('#sbToggle');pg.reload();pg.wait_for_selector('.topic-btn');ok('sidopanelen förblir ihopfälld',pg.evaluate("document.body.classList.contains('sb-collapsed')"))
    pg.click('#sbToggle')
    # framsteg
    pg.goto(base+'framsteg.html');pg.wait_for_selector('#pName');pg.fill('#pName','Testelev')
    txt=pg.inner_text('body').lower();ok('framsteg: förhör syns','förhör' in txt and 'förenkling' in txt);ok('framsteg: prov syns','prov' in txt)
    pg.screenshot(path=out+'/05-framsteg.png',full_page=True)
    pg.emulate_media(media='print');pg.pdf(path=out+'/framsteg.pdf',format='A4',print_background=True);pg.emulate_media(media='screen')
    ok('framsteg: PDF skapas',os.path.getsize(out+'/framsteg.pdf')>5000)
    pg.reload();ok('framsteg: namnet sparas',pg.input_value('#pName')=='Testelev')
    # mobil
    m=b.new_context(viewport={'width':390,'height':844}).new_page();m.goto(base+'index.html');m.wait_for_timeout(400);m.screenshot(path=out+'/06-mobil-start.png',full_page=True)
    m.goto(base+'kapitel.html?k=algebra');m.wait_for_selector('.topic-btn');m.click('.topic-btn[data-id="ekv"]');m.screenshot(path=out+'/07-mobil-kapitel.png',full_page=True)
    ok('mobil: ingen vågrät scroll',m.evaluate('document.documentElement.scrollWidth<=window.innerWidth+1'))
ok('inga JavaScript-fel',not errs,'; '.join(errs[:3]))
fails=[r for r in R if not r[1]]
for n,c,e in R:
    if not c:print('FEL:',n,e)
print(f'{len(R)-len(fails)} av {len(R)} kontroller godkända')
