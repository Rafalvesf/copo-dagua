# Aponta textos colados a linhas, caixas ou bordas nos mockups (.dc.html).
# Uso: na pasta dos mockups, python3 verificar_margens.py [ficheiros...]  (precisa do playwright)
import asyncio,glob,json,os,sys
from playwright.async_api import async_playwright
JS=r'''()=>{const pg=document.querySelector('.pg');if(!pg)return [];const R=pg.getBoundingClientRect();
const boxes=[];for(const e of pg.querySelectorAll('*')){const cs=getComputedStyle(e);const r=e.getBoundingClientRect();if(r.width<2||r.height<1)continue;
const bg=cs.backgroundColor!=='rgba(0, 0, 0, 0)'&&cs.backgroundColor!=='transparent';
const bt=parseFloat(cs.borderTopWidth)>0&&cs.borderTopStyle!=='none',bb=parseFloat(cs.borderBottomWidth)>0&&cs.borderBottomStyle!=='none';
if(bg||bt||bb)boxes.push({e,r,bg,bt,bb});}
const out=[];const w=document.createTreeWalker(pg,NodeFilter.SHOW_TEXT);let n;
while(n=w.nextNode()){const t=n.textContent.trim();if(!t)continue;const rg=document.createRange();rg.selectNodeContents(n);const rs=[...rg.getClientRects()].filter(b=>b.width>1);if(!rs.length)continue;
const tr={top:Math.min(...rs.map(b=>b.top)),bottom:Math.max(...rs.map(b=>b.bottom)),left:Math.min(...rs.map(b=>b.left)),right:Math.max(...rs.map(b=>b.right))};
if(tr.top>R.bottom)continue;
for(const B of boxes){const r=B.r;const inside=B.e.contains(n);
 if(inside){ if(r.height<34||r.width<70) continue; if(!B.bg && !(B.bt&&B.bb)) continue;
   const d=Math.min(tr.left-r.left,r.right-tr.right,tr.top-r.top,r.bottom-tr.bottom); if(d<6) out.push({t:t.slice(0,30),why:'dentro',d:Math.round(d)}); }
 else { if(tr.right<=r.left||tr.left>=r.right)continue;
   // line above text
   const edgesAbove=[]; if(B.bb)edgesAbove.push(r.bottom); if(B.bg)edgesAbove.push(r.bottom);
   for(const y of edgesAbove){const g=tr.top-y; if(g>=-1&&g<4) out.push({t:t.slice(0,30),why:'colado por baixo de linha/caixa',d:Math.round(g)});}
   const edgesBelow=[]; if(B.bt)edgesBelow.push(r.top); if(B.bg)edgesBelow.push(r.top);
   for(const y of edgesBelow){const g=y-tr.bottom; if(g>=-1&&g<4) out.push({t:t.slice(0,30),why:'colado por cima de linha/caixa',d:Math.round(g)});}
 }}}
const seen=new Set();return out.filter(o=>{const k=o.t+o.why;if(seen.has(k))return false;seen.add(k);return true})}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':2400,'height':1600})
        for f in sorted(glob.glob('*.dc.html')) if len(sys.argv)<2 else sys.argv[1:]:
            if f=='MapaLigacoes.dc.html':continue
            await pg.goto('file://'+os.path.abspath(f)); res=await pg.evaluate(JS)
            if res: print(f, json.dumps(res[:10],ensure_ascii=False))
        await b.close()
asyncio.run(main())
