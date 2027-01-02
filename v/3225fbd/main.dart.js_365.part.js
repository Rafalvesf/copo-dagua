((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dyo(d){return new A.Fb(d,null)},
deH(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
deG(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.i7||x===C.jH
case 1:x=d.y
return x===C.h3||x===C.dx
case 2:return d.y===C.eR}},
Hd:function Hd(d,e){this.a=d
this.b=e},
cIh:function cIh(){},
Fb:function Fb(d,e){this.d=d
this.a=e},
ag5:function ag5(){var _=this
_.d=_.w=$
_.c=_.a=null},
cgK:function cgK(d,e,f){this.a=d
this.b=e
this.c=f},
cgD:function cgD(d){this.a=d},
cgE:function cgE(d,e,f){this.a=d
this.b=e
this.c=f},
cgF:function cgF(){},
cgG:function cgG(){},
cgH:function cgH(d,e,f){this.a=d
this.b=e
this.c=f},
cgI:function cgI(){},
cgJ:function cgJ(){},
cgU:function cgU(d){this.a=d},
cgV:function cgV(d){this.a=d},
cgQ:function cgQ(d,e){this.a=d
this.b=e},
cgP:function cgP(d,e){this.a=d
this.b=e},
cgT:function cgT(){},
cgS:function cgS(d){this.a=d},
cgL:function cgL(d){this.a=d},
cgR:function cgR(d,e){this.a=d
this.b=e},
cgM:function cgM(){},
cgN:function cgN(){},
cgO:function cgO(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[183]
A=a.updateHolder(c[33],A)
D=c[351]
F=c[102]
A.Hd.prototype={
I(){return"_BookingSegment."+this.b}}
A.Fb.prototype={
R(){return new A.ag5()}}
A.ag5.prototype={
UW(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.G)(f),++w){v=f[w]
u.push(new F.VC(v,new A.cgK(this,e,v),!0,null))}return B.fa(u,0)},
aUV(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gP(),l=m.F($.doY(),y.w),k=l.gv(l)
if(k==null)k=C.mk
m=m.F($.pb().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.oz
w=B.a([],y.p)
for(m=J.al(k),l=J.c7(x);m.q();){v=m.gD(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.eQ(l.cg(x,new A.cgD(B.x(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.Eb(new B.cd(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cgE(this,d,s),C.j.aM(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.bU("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b0E(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzP()===D.zS?h.aUV(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.deH(h.gzP())
switch(h.gzP().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzP().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.bU(x,g,B.a([B.E9(C.ef,C.ee,v,w)],u),16,g)],u)}switch(h.gzP().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
t=B.W(new B.a7(e,new A.cgF(),x),w)
s=B.W(new B.a7(e,new A.cgG(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.G)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.av(m)+" "+C.b9[B.ap(m)-1]+" "+B.aB(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.Eb(new B.cd(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a2(l,", "),"Responder",new A.cgH(h,d,o),C.j.aM(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.bU("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.bU("Proposta enviada ("+v+")",g,B.a([h.UW(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
j=B.W(new B.a7(e,new A.cgI(),x),w)
i=B.W(new B.a7(e,new A.cgJ(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.bU("\xc0 espera do sinal ("+v+")",g,B.a([h.UW(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.bU("Confirmadas ("+v+")",g,B.a([h.UW(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.bU("Conclu\xeddos ("+e.length+")",g,B.a([h.UW(0,d,e)],x),16,g)],x)}},
gzP(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.acf
break
case"concluidos":x=D.acg
break
default:x=D.zS
break}w=this.w=x}return w},
b8J(d){return A.deG(d,this.gzP())},
t(d){var x,w,v,u,t=this,s=null,r=t.gP().F($.pb().$1(s),y.T),q=r.gv(r),p=new A.cgU(q==null?C.oz:q),o=B.aP(d,C.b3,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.bsy[x]
v=A.deH(w)
u=w===D.zS?p.$1(w):s
n.push(new B.eG(v,t.gzP()===w,u,new A.cgQ(t,w),s))}v=y.p
n=B.a([D.bYu,new E.n6(n,16,!1,s)],v)
C.e.n(n,B.hV(r,new A.cgR(t,d),new A.cgS(t),new A.cgT(),!1,!0,!1))
return B.cQ(s,C.cP,B.bH(C.at,B.a([B.d8(n,s,new B.a0(20,o.r.b+12,20,140),s,!1,!1),D.bQ0],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(eK)","v(Hd)"])
A.cIh.prototype={
$1(d){return this.aFV(d)},
aFV(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").aj(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").W("status","open").BC("requested_by_role","partner").cI(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.al(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bg(r,B.dZ(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.mk
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1533}
A.cgK.prototype={
$0(){var x=this.c
return B.ad(this.b).ae("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cgD.prototype={
$1(d){return d.a===this.a},
$S:37}
A.cgE.prototype={
$0(){var x=this.c
return B.ad(this.b).ae("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cgF.prototype={
$1(d){return!d.ax},
$S:37}
A.cgG.prototype={
$1(d){return d.ax},
$S:37}
A.cgH.prototype={
$0(){var x=this.c
return B.ad(this.b).ae("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cgI.prototype={
$1(d){return d.y===C.h3},
$S:37}
A.cgJ.prototype={
$1(d){return d.y===C.dx},
$S:37}
A.cgU.prototype={
$1(d){return J.dQ(this.a,new A.cgV(d)).gA(0)},
$S:z+1}
A.cgV.prototype={
$1(d){return A.deG(d,this.a)},
$S:37}
A.cgQ.prototype={
$0(){var x=this.a
return x.p(new A.cgP(x,this.b))},
$S:0}
A.cgP.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cgT.prototype={
$0(){return D.bvE},
$S:77}
A.cgS.prototype={
$2(d,e){return B.a([new B.jk("N\xe3o foi poss\xedvel carregar.",new A.cgL(this.a),null)],y.p)},
$S:1534}
A.cgL.prototype={
$0(){return this.a.gP().ak($.pb().$1(null))},
$S:0}
A.cgR.prototype={
$1(d){var x,w=null,v=this.a,u=J.c7(d),t=u.cg(d,v.gb8I()),s=B.W(t,t.$ti.i("z.E")),r=u.cg(d,new A.cgM()).gA(0),q=u.cg(d,new A.cgN()).gA(0),p=u.cg(d,new A.cgO()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.xQ(new B.O(C.ie,B.ek(C.bj,B.a([new B.e7(""+q+" por responder",C.ip,w),new B.e7(""+p+" "+t,C.dD,w)],x),C.r,C.bq,8,8),w),w,"Pedidos recebidos",C.iu,w,u,""+r)],x)
C.e.n(x,v.b0E(this.b,s))
return x},
$S:1535}
A.cgM.prototype={
$1(d){return d.at},
$S:37}
A.cgN.prototype={
$1(d){return d.y===C.i7&&!d.ax},
$S:37}
A.cgO.prototype={
$1(d){return d.ax&&d.y===C.jH},
$S:37};(function installTearOffs(){var x=a._instance_1u
x(A.ag5.prototype,"gb8I","b8J",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Hd,B.fm)
w(B.by,[A.cIh,A.cgD,A.cgF,A.cgG,A.cgI,A.cgJ,A.cgU,A.cgV,A.cgR,A.cgM,A.cgN,A.cgO])
x(A.Fb,B.dF)
x(A.ag5,B.dx)
w(B.bS,[A.cgK,A.cgE,A.cgH,A.cgQ,A.cgP,A.cgT,A.cgL])
x(A.cgS,B.cD)})()
B.bF(b.typeUniverse,JSON.parse('{"Fb":{"J":[],"e":[],"f":[]},"ag5":{"a2":["Fb"]}}'))
var y=(function rtii(){var x=B.C
return{T:x("ax<t<eK>>"),w:x("ax<t<a4<c,@>>>"),E:x("r<eG>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dL"),N:x("c"),z:x("@"),X:x("N?")}})();(function constants(){var x=a.makeConstList
D.zS=new A.Hd(0,"recebidos")
D.acf=new A.Hd(1,"confirmados")
D.acg=new A.Hd(2,"concluidos")
D.bsy=x([D.zS,D.acf,D.acg],B.C("r<Hd>"))
D.bvE=x([C.a28],y.p)
D.bMt=new B.LH(C.a2o,null)
D.bQ0=new B.eI(0,null,0,0,null,null,D.bMt,null)
D.c9V=new B.E("Pedidos",null,C.h0,null,null,null,null,null,null,null)
D.adB=new B.dv(C.bl,null,null,D.c9V,null)
D.bYu=new B.bK(null,44,D.adB,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_k","doY",()=>C.bw.$1$1(new A.cIh(),y.D))})()};
(a=>{a["3dO9k2RBMzRiOokwqd5y7nS4ETI="]=a.current})($__dart_deferred_initializers__);