((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dz1(d){return new A.F5(d,null)},
dfa(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
df9(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.ia||x===C.jH
case 1:x=d.y
return x===C.h1||x===C.dC
case 2:return d.y===C.eS}},
H6:function H6(d,e){this.a=d
this.b=e},
cIA:function cIA(){},
F5:function F5(d,e){this.d=d
this.a=e},
agb:function agb(){var _=this
_.d=_.w=$
_.c=_.a=null},
cgM:function cgM(d,e,f){this.a=d
this.b=e
this.c=f},
cgF:function cgF(d){this.a=d},
cgG:function cgG(d,e,f){this.a=d
this.b=e
this.c=f},
cgH:function cgH(){},
cgI:function cgI(){},
cgJ:function cgJ(d,e,f){this.a=d
this.b=e
this.c=f},
cgK:function cgK(){},
cgL:function cgL(){},
cgW:function cgW(d){this.a=d},
cgX:function cgX(d){this.a=d},
cgS:function cgS(d,e){this.a=d
this.b=e},
cgR:function cgR(d,e){this.a=d
this.b=e},
cgV:function cgV(){},
cgU:function cgU(d){this.a=d},
cgN:function cgN(d){this.a=d},
cgT:function cgT(d,e){this.a=d
this.b=e},
cgO:function cgO(){},
cgP:function cgP(){},
cgQ:function cgQ(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[176]
A=a.updateHolder(c[33],A)
D=c[342]
F=c[100]
A.H6.prototype={
J(){return"_BookingSegment."+this.b}}
A.F5.prototype={
P(){return new A.agb()}}
A.agb.prototype={
UY(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.I)(f),++w){v=f[w]
u.push(new F.VB(v,new A.cgM(this,e,v),!0,null))}return B.fg(u,0)},
aV2(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gR(),l=m.F($.dpv(),y.w),k=l.gv(l)
if(k==null)k=C.mr
m=m.F($.p9().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.oD
w=B.a([],y.p)
for(m=J.ai(k),l=J.c7(x);m.q();){v=m.gD(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.eM(l.ce(x,new A.cgF(B.x(t==null?u.h(v,"quote_request_id"):t))))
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
break}r=B.x(u.h(v,"from_value"))
q=r==null?n:C.f.B(r)
if(q==null)q=""
v=B.x(u.h(v,"to_value"))
p=v==null?n:C.f.B(v)
if(p==null)p=""
v=s.d
u=s.as
r=s.Q
t+=": "
t=q.length===0?t+p:t+q+" \u2192 "+p
o=s.f
w.push(new B.E6(new B.cd(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cgG(this,d,s),C.j.aM(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c3("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b0L(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzU()===D.zY?h.aV2(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dfa(h.gzU())
switch(h.gzU().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzU().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.c3(x,g,B.a([B.T1(C.e3,C.eG,v,w)],u),16,g)],u)}switch(h.gzU().a){case 0:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
t=B.V(new B.a6(e,new A.cgH(),x),w)
s=B.V(new B.a6(e,new A.cgI(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.I)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.b8[B.ap(m)-1]+" "+B.aB(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.E6(new B.cd(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a_(l,", "),"Responder",new A.cgJ(h,d,o),C.j.aM(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c3("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c3("Proposta enviada ("+v+")",g,B.a([h.UY(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
j=B.V(new B.a6(e,new A.cgK(),x),w)
i=B.V(new B.a6(e,new A.cgL(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c3("\xc0 espera do sinal ("+v+")",g,B.a([h.UY(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c3("Confirmadas ("+v+")",g,B.a([h.UY(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c3("Conclu\xeddos ("+e.length+")",g,B.a([h.UY(0,d,e)],x),16,g)],x)}},
gzU(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.acn
break
case"concluidos":x=D.aco
break
default:x=D.zY
break}w=this.w=x}return w},
b8Q(d){return A.df9(d,this.gzU())},
t(d){var x,w,v,u,t=this,s=null,r=t.gR().F($.p9().$1(s),y.T),q=r.gv(r),p=new A.cgW(q==null?C.oD:q),o=B.aP(d,C.b2,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.bt3[x]
v=A.dfa(w)
u=w===D.zY?p.$1(w):s
n.push(new B.f8(v,t.gzU()===w,u,new A.cgS(t,w),s))}v=y.p
n=B.a([D.bYX,E.tu(n,16)],v)
C.e.n(n,B.i7(r,new A.cgT(t,d),new A.cgU(t),new A.cgV(),!1,!0,!1))
return B.cT(s,C.d7,B.bH(C.ar,B.a([B.db(n,s,new B.a_(20,o.r.b+12,20,140),s,!1,!1),D.bQq],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(eK)","v(H6)"])
A.cIA.prototype={
$1(d){return this.aG_(d)},
aG_(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").ap(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").W("status","open").BJ("requested_by_role","partner").cH(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ai(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bf(r,B.e_(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.mr
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1540}
A.cgM.prototype={
$0(){var x=this.c
return B.ac(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cgF.prototype={
$1(d){return d.a===this.a},
$S:34}
A.cgG.prototype={
$0(){var x=this.c
return B.ac(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cgH.prototype={
$1(d){return!d.ax},
$S:34}
A.cgI.prototype={
$1(d){return d.ax},
$S:34}
A.cgJ.prototype={
$0(){var x=this.c
return B.ac(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cgK.prototype={
$1(d){return d.y===C.h1},
$S:34}
A.cgL.prototype={
$1(d){return d.y===C.dC},
$S:34}
A.cgW.prototype={
$1(d){return J.dW(this.a,new A.cgX(d)).gA(0)},
$S:z+1}
A.cgX.prototype={
$1(d){return A.df9(d,this.a)},
$S:34}
A.cgS.prototype={
$0(){var x=this.a
return x.p(new A.cgR(x,this.b))},
$S:0}
A.cgR.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cgV.prototype={
$0(){return D.bw8},
$S:73}
A.cgU.prototype={
$2(d,e){return B.a([new B.jh("N\xe3o foi poss\xedvel carregar.",new A.cgN(this.a),null)],y.p)},
$S:1541}
A.cgN.prototype={
$0(){return this.a.gR().aj($.p9().$1(null))},
$S:0}
A.cgT.prototype={
$1(d){var x,w=null,v=this.a,u=J.c7(d),t=u.ce(d,v.gb8P()),s=B.V(t,t.$ti.i("z.E")),r=u.ce(d,new A.cgO()).gA(0),q=u.ce(d,new A.cgP()).gA(0),p=u.ce(d,new A.cgQ()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.KM(new B.P(C.ik,B.ep(C.bl,B.a([new B.ei(""+q+" por responder",C.j8,w),new B.ei(""+p+" "+t,C.dF,w)],x),C.q,C.bt,8,8),w),w,"Pedidos recebidos",C.l3,w,u,""+r)],x)
C.e.n(x,v.b0L(this.b,s))
return x},
$S:1542}
A.cgO.prototype={
$1(d){return d.at},
$S:34}
A.cgP.prototype={
$1(d){return d.y===C.ia&&!d.ax},
$S:34}
A.cgQ.prototype={
$1(d){return d.ax&&d.y===C.jH},
$S:34};(function installTearOffs(){var x=a._instance_1u
x(A.agb.prototype,"gb8P","b8Q",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H6,B.ft)
w(B.bE,[A.cIA,A.cgF,A.cgH,A.cgI,A.cgK,A.cgL,A.cgW,A.cgX,A.cgT,A.cgO,A.cgP,A.cgQ])
x(A.F5,B.dJ)
x(A.agb,B.dE)
w(B.bU,[A.cgM,A.cgG,A.cgJ,A.cgS,A.cgR,A.cgV,A.cgN])
x(A.cgU,B.cN)})()
B.bI(b.typeUniverse,JSON.parse('{"F5":{"J":[],"e":[],"f":[]},"agb":{"a1":["F5"]}}'))
var y=(function rtii(){var x=B.C
return{T:x("av<t<eK>>"),w:x("av<t<a4<c,@>>>"),E:x("r<f8>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dL"),N:x("c"),z:x("@"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.zY=new A.H6(0,"recebidos")
D.acn=new A.H6(1,"confirmados")
D.aco=new A.H6(2,"concluidos")
D.bt3=x([D.zY,D.acn,D.aco],B.C("r<H6>"))
D.bw8=x([C.a2f],y.p)
D.bMT=new B.LG(C.a2t,null)
D.bQq=new B.ez(0,null,0,0,null,null,D.bMT,null)
D.cau=new B.D("Pedidos",null,C.fY,null,null,null,null,null,null,null)
D.adI=new B.dn(C.bk,null,null,D.cau,null)
D.bYX=new B.bK(null,44,D.adI,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e07","dpv",()=>C.bu.$1$1(new A.cIA(),y.D))})()};
(a=>{a["sp8ylDdhJXyx6emqbwco4Huy6O4="]=a.current})($__dart_deferred_initializers__);