((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dSx(d){return new A.GJ(d,null)},
dxQ(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dxP(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.hy||x===C.k4
case 1:x=d.y
return x===C.hz||x===C.e6
case 2:return d.y===C.f3}},
II:function II(d,e){this.a=d
this.b=e},
cYT:function cYT(){},
GJ:function GJ(d,e){this.d=d
this.a=e},
ajF:function ajF(){var _=this
_.d=_.w=$
_.c=_.a=null},
csk:function csk(d,e,f){this.a=d
this.b=e
this.c=f},
csd:function csd(d){this.a=d},
cse:function cse(d,e,f){this.a=d
this.b=e
this.c=f},
csf:function csf(){},
csg:function csg(){},
csh:function csh(d,e,f){this.a=d
this.b=e
this.c=f},
csi:function csi(){},
csj:function csj(){},
csv:function csv(d){this.a=d},
csw:function csw(d){this.a=d},
csq:function csq(d){this.a=d},
csr:function csr(d,e){this.a=d
this.b=e},
csp:function csp(d,e){this.a=d
this.b=e},
csu:function csu(){},
cst:function cst(d){this.a=d},
csl:function csl(d){this.a=d},
css:function css(d,e){this.a=d
this.b=e},
csm:function csm(){},
csn:function csn(){},
cso:function cso(){}},D,G,F
J=c[1]
B=c[0]
C=c[2]
E=c[196]
A=a.updateHolder(c[34],A)
D=c[395]
G=c[111]
F=c[104]
A.II.prototype={
J(){return"_BookingSegment."+this.b}}
A.GJ.prototype={
R(){return new A.ajF()}}
A.ajF.prototype={
VW(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.G)(f),++w){v=f[w]
u.push(new G.XV(v,new A.csk(this,e,v),!0,null))}return B.hq(u,0)},
b_m(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gN(),l=m.E($.dIJ(),y.w),k=l.gu(l)
if(k==null)k=C.n4
m=m.E($.o6().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.pt
w=B.a([],y.p)
for(m=J.ab(k),l=J.bP(x);m.p();){v=m.gB(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.dK(l.bK(x,new A.csd(B.y(t==null?u.h(v,"quote_request_id"):t))))
if(s==null)continue
switch(u.h(v,"kind")){case"people":t="Pessoas"
break
case"time":t="Hora"
break
case"scope":t="O que inclui"
break
case"date":t="Outro dia"
break
default:t="Outra coisa"
break}r=B.y(u.h(v,"from_value"))
q=r==null?n:C.f.C(r)
if(q==null)q=""
v=B.y(u.h(v,"to_value"))
p=v==null?n:C.f.C(v)
if(p==null)p=""
v=s.d
u=s.as
r=s.Q
t+=": "
t=q.length===0?t+p:t+q+" \u2192 "+p
o=s.f
w.push(new F.Ve(new B.cp(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cse(this,d,s),C.k.aQ(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.cN("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b6A(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gAI()===D.Bd?h.b_m(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dxQ(h.gAI())
switch(h.gAI().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gAI().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.cN(x,g,B.a([B.Vd(C.ef,C.eD,v,w)],u),16,g)],u)}switch(h.gAI().a){case 0:x=B.a8(e).i("a3<1>")
w=x.i("D.E")
t=B.W(new B.a3(e,new A.csf(),x),w)
s=B.W(new B.a3(e,new A.csg(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.G)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.as(m)+" "+C.aJ[B.ag(m)-1]+" "+B.aA(m)],q)
k=o.CW
if(k!=null)l.push(B.o(k)+" pessoas")
u.push(new F.Ve(new B.cp(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.Z(l,", "),"Responder",new A.csh(h,d,o),C.k.aQ(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.cN("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.cN("Proposta enviada ("+v+")",g,B.a([h.VW(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a3<1>")
w=x.i("D.E")
j=B.W(new B.a3(e,new A.csi(),x),w)
i=B.W(new B.a3(e,new A.csj(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.cN("\xc0 espera do sinal ("+v+")",g,B.a([h.VW(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.cN("Confirmadas ("+v+")",g,B.a([h.VW(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.cN("Conclu\xeddos ("+e.length+")",g,B.a([h.VW(0,d,e)],x),16,g)],x)}},
gAI(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.aem
break
case"concluidos":x=D.aen
break
default:x=D.Bd
break}w=this.w=x}return w},
bf8(d){return A.dxP(d,this.gAI())},
t(d){var x,w,v,u,t=this,s=null,r=t.gN().E($.o6().$1(s),y.T),q=r.gu(r),p=new A.csv(q==null?C.pt:q),o=B.aL(d,C.aI,y.l).w,n=B.iZ(C.lo,!1,new A.csq(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.bvV[x]
v=A.dxQ(w)
u=w===D.Bd?p.$1(w):s
m.push(new E.ip(v,t.gAI()===w,u,new A.csr(t,w),s))}v=y.p
m=B.a([new B.d0(C.b6,s,s,n,s),C.N,D.cfI,C.R,E.Ge(m,16)],v)
C.e.n(m,B.iO(r,new A.css(t,d),new A.cst(t),new A.csu(),!1,!0,!1))
return B.cw(s,C.cG,B.bp(C.ak,B.a([B.d5(m,s,new B.a_(20,o.r.b+12,20,140),s,!1,!1),C.a8c],v),C.y,C.at,s),!0,s)}}
var z=a.updateTypes(["C(fK)","u(II)"])
A.cYT.prototype={
$1(d){return this.aKw(d)},
aKw(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.P("booking_change_requests").aj(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").T("status","open").CE("requested_by_role","partner").cr(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ab(s),o=y.f,n=y.N,m=y.z;p.p();){q=p.gB(p)
J.b6(r,B.ea(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.n4
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1612}
A.csk.prototype={
$0(){var x=this.c
return B.ac(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.csd.prototype={
$1(d){return d.a===this.a},
$S:33}
A.cse.prototype={
$0(){var x=this.c
return B.ac(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.csf.prototype={
$1(d){return!d.ax},
$S:33}
A.csg.prototype={
$1(d){return d.ax},
$S:33}
A.csh.prototype={
$0(){var x=this.c
return B.ac(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.csi.prototype={
$1(d){return d.y===C.hz},
$S:33}
A.csj.prototype={
$1(d){return d.y===C.e6},
$S:33}
A.csv.prototype={
$1(d){return J.dq(this.a,new A.csw(d)).gA(0)},
$S:z+1}
A.csw.prototype={
$1(d){return A.dxP(d,this.a)},
$S:33}
A.csq.prototype={
$0(){return B.i2(this.a,!1)},
$S:0}
A.csr.prototype={
$0(){var x=this.a
return x.m(new A.csp(x,this.b))},
$S:0}
A.csp.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.csu.prototype={
$0(){return D.bz8},
$S:67}
A.cst.prototype={
$2(d,e){return B.a([new B.jX("N\xe3o foi poss\xedvel carregar.",new A.csl(this.a),null)],y.p)},
$S:219}
A.csl.prototype={
$0(){return this.a.gN().ab($.o6().$1(null))},
$S:0}
A.css.prototype={
$1(d){var x,w=null,v=this.a,u=J.bP(d),t=u.bK(d,v.gbf7()),s=B.W(t,t.$ti.i("D.E")),r=u.bK(d,new A.csm()).gA(0),q=u.bK(d,new A.csn()).gA(0),p=u.bK(d,new A.cso()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.W8(new B.I(C.f9,B.eD(C.br,B.a([new B.eX(""+q+" por responder",C.mV,w),new B.eX(""+p+" "+t,C.er,w)],x),C.m,C.bE,8,8),w),w,"Pedidos recebidos",C.n2,w,u,""+r)],x)
C.e.n(x,v.b6A(this.b,s))
return x},
$S:1613}
A.csm.prototype={
$1(d){return d.at},
$S:33}
A.csn.prototype={
$1(d){return d.y===C.hy&&!d.ax},
$S:33}
A.cso.prototype={
$1(d){return d.ax&&d.y===C.k4},
$S:33};(function installTearOffs(){var x=a._instance_1u
x(A.ajF.prototype,"gbf7","bf8",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.II,B.fd)
w(B.bu,[A.cYT,A.csd,A.csf,A.csg,A.csi,A.csj,A.csv,A.csw,A.css,A.csm,A.csn,A.cso])
x(A.GJ,B.dF)
x(A.ajF,B.dB)
w(B.bN,[A.csk,A.cse,A.csh,A.csq,A.csr,A.csp,A.csu,A.csl])
x(A.cst,B.cj)})()
B.bw(b.typeUniverse,JSON.parse('{"GJ":{"K":[],"e":[],"h":[]},"ajF":{"a0":["GJ"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("ar<r<fK>>"),w:x("ar<r<a2<c,@>>>"),E:x("p<ip>"),t:x("p<a2<c,@>>"),s:x("p<c>"),p:x("p<e>"),D:x("r<a2<c,@>>"),f:x("a2<@,@>"),l:x("dx"),N:x("c"),z:x("@"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.Bd=new A.II(0,"recebidos")
D.aem=new A.II(1,"confirmados")
D.aen=new A.II(2,"concluidos")
D.bvV=x([D.Bd,D.aem,D.aen],B.B("p<II>"))
D.bz8=x([C.a4h],y.p)
D.cfI=new B.A("Pedidos",null,C.fL,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ekG","dIJ",()=>C.bl.$1$1(new A.cYT(),y.D))})()};
(a=>{a["BryqowSAVXihv4kMGA3upj5HUfs="]=a.current})($__dart_deferred_initializers__);