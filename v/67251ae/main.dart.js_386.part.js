((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dDb(d){return new A.Fu(d,null)},
djc(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
djb(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.hQ||x===C.jK
case 1:x=d.y
return x===C.hb||x===C.dF
case 2:return d.y===C.eN}},
Hv:function Hv(d,e){this.a=d
this.b=e},
cM3:function cM3(){},
Fu:function Fu(d,e){this.d=d
this.a=e},
ah6:function ah6(){var _=this
_.d=_.w=$
_.c=_.a=null},
ciD:function ciD(d,e,f){this.a=d
this.b=e
this.c=f},
ciw:function ciw(d){this.a=d},
cix:function cix(d,e,f){this.a=d
this.b=e
this.c=f},
ciy:function ciy(){},
ciz:function ciz(){},
ciA:function ciA(d,e,f){this.a=d
this.b=e
this.c=f},
ciB:function ciB(){},
ciC:function ciC(){},
ciO:function ciO(d){this.a=d},
ciP:function ciP(d){this.a=d},
ciJ:function ciJ(d){this.a=d},
ciK:function ciK(d,e){this.a=d
this.b=e},
ciI:function ciI(d,e){this.a=d
this.b=e},
ciN:function ciN(){},
ciM:function ciM(d){this.a=d},
ciE:function ciE(d){this.a=d},
ciL:function ciL(d,e){this.a=d
this.b=e},
ciF:function ciF(){},
ciG:function ciG(){},
ciH:function ciH(){}},D,G,F
J=c[1]
B=c[0]
C=c[2]
E=c[177]
A=a.updateHolder(c[34],A)
D=c[348]
G=c[102]
F=c[96]
A.Hv.prototype={
J(){return"_BookingSegment."+this.b}}
A.Fu.prototype={
O(){return new A.ah6()}}
A.ah6.prototype={
Ub(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.J)(f),++w){v=f[w]
u.push(new G.We(v,new A.ciD(this,e,v),!0,null))}return B.h9(u,0)},
aVs(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gR(),l=m.F($.dtD(),y.w),k=l.gu(l)
if(k==null)k=C.mB
m=m.F($.nE().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.oO
w=B.a([],y.p)
for(m=J.ag(k),l=J.c1(x);m.q();){v=m.gD(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.eD(l.bS(x,new A.ciw(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new F.TB(new B.ch(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cix(this,d,s),C.k.aO(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.ct("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b1b(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzY()===D.Af?h.aVs(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.djc(h.gzY())
switch(h.gzY().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzY().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.ct(x,g,B.a([B.TA(C.eE,C.eo,v,w)],u),16,g)],u)}switch(h.gzY().a){case 0:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
t=B.W(new B.a6(e,new A.ciy(),x),w)
s=B.W(new B.a6(e,new A.ciz(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.J)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.aX[B.aj(m)-1]+" "+B.az(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new F.TB(new B.ch(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.Y(l,", "),"Responder",new A.ciA(h,d,o),C.k.aO(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.ct("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.ct("Proposta enviada ("+v+")",g,B.a([h.Ub(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
j=B.W(new B.a6(e,new A.ciB(),x),w)
i=B.W(new B.a6(e,new A.ciC(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.ct("\xc0 espera do sinal ("+v+")",g,B.a([h.Ub(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.ct("Confirmadas ("+v+")",g,B.a([h.Ub(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.ct("Conclu\xeddos ("+e.length+")",g,B.a([h.Ub(0,d,e)],x),16,g)],x)}},
gzY(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.acJ
break
case"concluidos":x=D.acK
break
default:x=D.Af
break}w=this.w=x}return w},
b9h(d){return A.djb(d,this.gzY())},
t(d){var x,w,v,u,t=this,s=null,r=t.gR().F($.nE().$1(s),y.T),q=r.gu(r),p=new A.ciO(q==null?C.oO:q),o=B.aO(d,C.aU,y.l).w,n=B.j1(C.kZ,!1,new A.ciJ(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.btv[x]
v=A.djc(w)
u=w===D.Af?p.$1(w):s
m.push(new E.ic(v,t.gzY()===w,u,new A.ciK(t,w),s))}v=y.p
m=B.a([new B.d8(C.b9,s,s,n,s),C.M,D.cbB,C.V,E.F2(m,16)],v)
C.e.n(m,B.i8(r,new A.ciL(t,d),new A.ciM(t),new A.ciN(),!1,!0,!1))
return B.cq(s,C.cD,B.bu(C.an,B.a([B.d7(m,s,new B.Z(20,o.r.b+12,20,140),s,!1,!1),C.a6H],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(fv)","u(Hv)"])
A.cM3.prototype={
$1(d){return this.aGj(d)},
aGj(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").ak(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").U("status","open").BQ("requested_by_role","partner").cJ(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ag(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bd(r,B.e1(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.mB
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1565}
A.ciD.prototype={
$0(){var x=this.c
return B.af(this.b).ai("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ciw.prototype={
$1(d){return d.a===this.a},
$S:32}
A.cix.prototype={
$0(){var x=this.c
return B.af(this.b).ai("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ciy.prototype={
$1(d){return!d.ax},
$S:32}
A.ciz.prototype={
$1(d){return d.ax},
$S:32}
A.ciA.prototype={
$0(){var x=this.c
return B.af(this.b).ai("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ciB.prototype={
$1(d){return d.y===C.hb},
$S:32}
A.ciC.prototype={
$1(d){return d.y===C.dF},
$S:32}
A.ciO.prototype={
$1(d){return J.dH(this.a,new A.ciP(d)).gA(0)},
$S:z+1}
A.ciP.prototype={
$1(d){return A.djb(d,this.a)},
$S:32}
A.ciJ.prototype={
$0(){return B.hR(this.a,!1)},
$S:0}
A.ciK.prototype={
$0(){var x=this.a
return x.p(new A.ciI(x,this.b))},
$S:0}
A.ciI.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.ciN.prototype={
$0(){return D.bwD},
$S:64}
A.ciM.prototype={
$2(d,e){return B.a([new B.jl("N\xe3o foi poss\xedvel carregar.",new A.ciE(this.a),null)],y.p)},
$S:285}
A.ciE.prototype={
$0(){return this.a.gR().ah($.nE().$1(null))},
$S:0}
A.ciL.prototype={
$1(d){var x,w=null,v=this.a,u=J.c1(d),t=u.bS(d,v.gb9g()),s=B.W(t,t.$ti.i("z.E")),r=u.bS(d,new A.ciF()).gA(0),q=u.bS(d,new A.ciG()).gA(0),p=u.bS(d,new A.ciH()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.L9(new B.N(C.hV,B.ey(C.bq,B.a([new B.eE(""+q+" por responder",C.k8,w),new B.eE(""+p+" "+t,C.ec,w)],x),C.p,C.bz,8,8),w),w,"Pedidos recebidos",C.lf,w,u,""+r)],x)
C.e.n(x,v.b1b(this.b,s))
return x},
$S:1566}
A.ciF.prototype={
$1(d){return d.at},
$S:32}
A.ciG.prototype={
$1(d){return d.y===C.hQ&&!d.ax},
$S:32}
A.ciH.prototype={
$1(d){return d.ax&&d.y===C.jK},
$S:32};(function installTearOffs(){var x=a._instance_1u
x(A.ah6.prototype,"gb9g","b9h",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Hv,B.fo)
w(B.bz,[A.cM3,A.ciw,A.ciy,A.ciz,A.ciB,A.ciC,A.ciO,A.ciP,A.ciL,A.ciF,A.ciG,A.ciH])
x(A.Fu,B.dJ)
x(A.ah6,B.dA)
w(B.bQ,[A.ciD,A.cix,A.ciA,A.ciJ,A.ciK,A.ciI,A.ciN,A.ciE])
x(A.ciM,B.cx)})()
B.bD(b.typeUniverse,JSON.parse('{"Fu":{"I":[],"e":[],"h":[]},"ah6":{"Y":["Fu"]}}'))
var y=(function rtii(){var x=B.D
return{T:x("av<t<fv>>"),w:x("av<t<a4<c,@>>>"),E:x("r<ic>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dL"),N:x("c"),z:x("@"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.Af=new A.Hv(0,"recebidos")
D.acJ=new A.Hv(1,"confirmados")
D.acK=new A.Hv(2,"concluidos")
D.btv=x([D.Af,D.acJ,D.acK],B.D("r<Hv>"))
D.bwD=x([C.a2C],y.p)
D.cbB=new B.C("Pedidos",null,C.hM,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e4C","dtD",()=>C.bp.$1$1(new A.cM3(),y.D))})()};
(a=>{a["pKDUmhn9jCjE0CocKxi5EYr13w0="]=a.current})($__dart_deferred_initializers__);