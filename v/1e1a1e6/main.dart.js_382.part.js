((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dCA(d){return new A.Fp(d,null)},
dix(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
diw(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.fL||x===C.ik
case 1:x=d.y
return x===C.ft||x===C.d5
case 2:return d.y===C.eh}},
Hq:function Hq(d,e){this.a=d
this.b=e},
cLq:function cLq(){},
Fp:function Fp(d,e){this.d=d
this.a=e},
ah_:function ah_(){var _=this
_.d=_.w=$
_.c=_.a=null},
cip:function cip(d,e,f){this.a=d
this.b=e
this.c=f},
cii:function cii(d){this.a=d},
cij:function cij(d,e,f){this.a=d
this.b=e
this.c=f},
cik:function cik(){},
cil:function cil(){},
cim:function cim(d,e,f){this.a=d
this.b=e
this.c=f},
cin:function cin(){},
cio:function cio(){},
ciA:function ciA(d){this.a=d},
ciB:function ciB(d){this.a=d},
civ:function civ(d){this.a=d},
ciw:function ciw(d,e){this.a=d
this.b=e},
ciu:function ciu(d,e){this.a=d
this.b=e},
ciz:function ciz(){},
ciy:function ciy(d){this.a=d},
ciq:function ciq(d){this.a=d},
cix:function cix(d,e){this.a=d
this.b=e},
cir:function cir(){},
cis:function cis(){},
cit:function cit(){}},D,G,F
J=c[1]
B=c[0]
C=c[2]
E=c[177]
A=a.updateHolder(c[34],A)
D=c[346]
G=c[103]
F=c[97]
A.Hq.prototype={
J(){return"_BookingSegment."+this.b}}
A.Fp.prototype={
R(){return new A.ah_()}}
A.ah_.prototype={
U7(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.J)(f),++w){v=f[w]
u.push(new G.W9(v,new A.cip(this,e,v),!0,null))}return B.ha(u,0)},
aVs(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gP(),l=m.F($.dt0(),y.w),k=l.gu(l)
if(k==null)k=C.mx
m=m.F($.nD().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.oM
w=B.a([],y.p)
for(m=J.ag(k),l=J.c0(x);m.q();){v=m.gD(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.eK(l.bP(x,new A.cii(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
q=r==null?n:C.f.B(r)
if(q==null)q=""
v=B.y(u.h(v,"to_value"))
p=v==null?n:C.f.B(v)
if(p==null)p=""
v=s.d
u=s.as
r=s.Q
t+=": "
t=q.length===0?t+p:t+q+" \u2192 "+p
o=s.f
w.push(new F.Ty(new B.cd(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cij(this,d,s),C.k.aM(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.ct("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b1a(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzX()===D.Ag?h.aVs(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dix(h.gzX())
switch(h.gzX().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzX().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.ct(x,g,B.a([B.Tx(C.eD,C.em,v,w)],u),16,g)],u)}switch(h.gzX().a){case 0:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
t=B.V(new B.a6(e,new A.cik(),x),w)
s=B.V(new B.a6(e,new A.cil(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.J)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.b_[B.ak(m)-1]+" "+B.aA(m)],q)
k=o.CW
if(k!=null)l.push(B.o(k)+" pessoas")
u.push(new F.Ty(new B.cd(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.Z(l,", "),"Responder",new A.cim(h,d,o),C.k.aM(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.ct("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.ct("Proposta enviada ("+v+")",g,B.a([h.U7(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
j=B.V(new B.a6(e,new A.cin(),x),w)
i=B.V(new B.a6(e,new A.cio(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.ct("\xc0 espera do sinal ("+v+")",g,B.a([h.U7(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.ct("Confirmadas ("+v+")",g,B.a([h.U7(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.ct("Conclu\xeddos ("+e.length+")",g,B.a([h.U7(0,d,e)],x),16,g)],x)}},
gzX(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.acB
break
case"concluidos":x=D.acC
break
default:x=D.Ag
break}w=this.w=x}return w},
b9g(d){return A.diw(d,this.gzX())},
t(d){var x,w,v,u,t=this,s=null,r=t.gP().F($.nD().$1(s),y.T),q=r.gu(r),p=new A.ciA(q==null?C.oM:q),o=B.aO(d,C.aU,y.l).w,n=B.j_(C.k1,!1,new A.civ(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.btb[x]
v=A.dix(w)
u=w===D.Ag?p.$1(w):s
m.push(new E.id(v,t.gzX()===w,u,new A.ciw(t,w),s))}v=y.p
m=B.a([new B.df(C.bc,s,s,n,s),C.M,D.cbe,C.V,E.EY(m,16)],v)
C.e.n(m,B.i8(r,new A.cix(t,d),new A.ciy(t),new A.ciz(),!1,!0,!1))
return B.cE(s,C.dd,B.bz(C.ao,B.a([B.d7(m,s,new B.Y(20,o.r.b+12,20,140),s,!1,!1),C.a6x],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(fv)","u(Hq)"])
A.cLq.prototype={
$1(d){return this.aGh(d)},
aGh(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").aj(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").U("status","open").BN("requested_by_role","partner").cJ(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ag(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bc(r,B.e2(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.mx
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1562}
A.cip.prototype={
$0(){var x=this.c
return B.ad(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cii.prototype={
$1(d){return d.a===this.a},
$S:28}
A.cij.prototype={
$0(){var x=this.c
return B.ad(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cik.prototype={
$1(d){return!d.ax},
$S:28}
A.cil.prototype={
$1(d){return d.ax},
$S:28}
A.cim.prototype={
$0(){var x=this.c
return B.ad(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cin.prototype={
$1(d){return d.y===C.ft},
$S:28}
A.cio.prototype={
$1(d){return d.y===C.d5},
$S:28}
A.ciA.prototype={
$1(d){return J.dR(this.a,new A.ciB(d)).gA(0)},
$S:z+1}
A.ciB.prototype={
$1(d){return A.diw(d,this.a)},
$S:28}
A.civ.prototype={
$0(){return B.hP(this.a,!1)},
$S:0}
A.ciw.prototype={
$0(){var x=this.a
return x.p(new A.ciu(x,this.b))},
$S:0}
A.ciu.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.ciz.prototype={
$0(){return D.bwi},
$S:59}
A.ciy.prototype={
$2(d,e){return B.a([new B.jj("N\xe3o foi poss\xedvel carregar.",new A.ciq(this.a),null)],y.p)},
$S:283}
A.ciq.prototype={
$0(){return this.a.gP().ai($.nD().$1(null))},
$S:0}
A.cix.prototype={
$1(d){var x,w=null,v=this.a,u=J.c0(d),t=u.bP(d,v.gb9f()),s=B.V(t,t.$ti.i("z.E")),r=u.bP(d,new A.cir()).gA(0),q=u.bP(d,new A.cis()).gA(0),p=u.bP(d,new A.cit()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.L6(new B.N(C.iu,B.ex(C.bq,B.a([new B.eE(""+q+" por responder",C.k7,w),new B.eE(""+p+" "+t,C.e9,w)],x),C.p,C.bA,8,8),w),w,"Pedidos recebidos",C.la,w,u,""+r)],x)
C.e.n(x,v.b1a(this.b,s))
return x},
$S:1563}
A.cir.prototype={
$1(d){return d.at},
$S:28}
A.cis.prototype={
$1(d){return d.y===C.fL&&!d.ax},
$S:28}
A.cit.prototype={
$1(d){return d.ax&&d.y===C.ik},
$S:28};(function installTearOffs(){var x=a._instance_1u
x(A.ah_.prototype,"gb9f","b9g",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Hq,B.fs)
w(B.bA,[A.cLq,A.cii,A.cik,A.cil,A.cin,A.cio,A.ciA,A.ciB,A.cix,A.cir,A.cis,A.cit])
x(A.Fp,B.dI)
x(A.ah_,B.dB)
w(B.bQ,[A.cip,A.cij,A.cim,A.civ,A.ciw,A.ciu,A.ciz,A.ciq])
x(A.ciy,B.cA)})()
B.bC(b.typeUniverse,JSON.parse('{"Fp":{"I":[],"e":[],"h":[]},"ah_":{"Z":["Fp"]}}'))
var y=(function rtii(){var x=B.C
return{T:x("au<t<fv>>"),w:x("au<t<a5<c,@>>>"),E:x("r<id>"),t:x("r<a5<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a5<c,@>>"),f:x("a5<@,@>"),l:x("dE"),N:x("c"),z:x("@"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.Ag=new A.Hq(0,"recebidos")
D.acB=new A.Hq(1,"confirmados")
D.acC=new A.Hq(2,"concluidos")
D.btb=x([D.Ag,D.acB,D.acC],B.C("r<Hq>"))
D.bwi=x([C.a2s],y.p)
D.cbe=new B.D("Pedidos",null,C.hN,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e3X","dt0",()=>C.bn.$1$1(new A.cLq(),y.D))})()};
(a=>{a["Y6Z314y9luoDPu9f9jsHGQTVxjk="]=a.current})($__dart_deferred_initializers__);