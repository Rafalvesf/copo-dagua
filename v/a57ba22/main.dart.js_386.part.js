((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dDf(d){return new A.Fu(d,null)},
djf(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dje(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.hQ||x===C.jK
case 1:x=d.y
return x===C.hb||x===C.dF
case 2:return d.y===C.eN}},
Hw:function Hw(d,e){this.a=d
this.b=e},
cM5:function cM5(){},
Fu:function Fu(d,e){this.d=d
this.a=e},
ah8:function ah8(){var _=this
_.d=_.w=$
_.c=_.a=null},
ciF:function ciF(d,e,f){this.a=d
this.b=e
this.c=f},
ciy:function ciy(d){this.a=d},
ciz:function ciz(d,e,f){this.a=d
this.b=e
this.c=f},
ciA:function ciA(){},
ciB:function ciB(){},
ciC:function ciC(d,e,f){this.a=d
this.b=e
this.c=f},
ciD:function ciD(){},
ciE:function ciE(){},
ciQ:function ciQ(d){this.a=d},
ciR:function ciR(d){this.a=d},
ciL:function ciL(d){this.a=d},
ciM:function ciM(d,e){this.a=d
this.b=e},
ciK:function ciK(d,e){this.a=d
this.b=e},
ciP:function ciP(){},
ciO:function ciO(d){this.a=d},
ciG:function ciG(d){this.a=d},
ciN:function ciN(d,e){this.a=d
this.b=e},
ciH:function ciH(){},
ciI:function ciI(){},
ciJ:function ciJ(){}},D,G,F
J=c[1]
B=c[0]
C=c[2]
E=c[177]
A=a.updateHolder(c[34],A)
D=c[348]
G=c[102]
F=c[96]
A.Hw.prototype={
J(){return"_BookingSegment."+this.b}}
A.Fu.prototype={
O(){return new A.ah8()}}
A.ah8.prototype={
Ub(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.J)(f),++w){v=f[w]
u.push(new G.We(v,new A.ciF(this,e,v),!0,null))}return B.h9(u,0)},
aVt(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gR(),l=m.F($.dtG(),y.w),k=l.gu(l)
if(k==null)k=C.mB
m=m.F($.nE().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.oO
w=B.a([],y.p)
for(m=J.ag(k),l=J.c1(x);m.q();){v=m.gD(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.eD(l.bS(x,new A.ciy(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new F.TB(new B.ch(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.ciz(this,d,s),C.k.aO(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.ct("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b1c(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzY()===D.Af?h.aVt(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.djf(h.gzY())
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
t=B.W(new B.a6(e,new A.ciA(),x),w)
s=B.W(new B.a6(e,new A.ciB(),x),w)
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
u.push(new F.TB(new B.ch(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.Y(l,", "),"Responder",new A.ciC(h,d,o),C.k.aO(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.ct("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.ct("Proposta enviada ("+v+")",g,B.a([h.Ub(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
j=B.W(new B.a6(e,new A.ciD(),x),w)
i=B.W(new B.a6(e,new A.ciE(),x),w)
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
if(w===$){switch(this.a.d){case"confirmados":x=D.acK
break
case"concluidos":x=D.acL
break
default:x=D.Af
break}w=this.w=x}return w},
b9i(d){return A.dje(d,this.gzY())},
t(d){var x,w,v,u,t=this,s=null,r=t.gR().F($.nE().$1(s),y.T),q=r.gu(r),p=new A.ciQ(q==null?C.oO:q),o=B.aO(d,C.aU,y.l).w,n=B.j1(C.kZ,!1,new A.ciL(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.bty[x]
v=A.djf(w)
u=w===D.Af?p.$1(w):s
m.push(new E.ic(v,t.gzY()===w,u,new A.ciM(t,w),s))}v=y.p
m=B.a([new B.d8(C.b9,s,s,n,s),C.M,D.cbD,C.V,E.F2(m,16)],v)
C.e.n(m,B.i8(r,new A.ciN(t,d),new A.ciO(t),new A.ciP(),!1,!0,!1))
return B.cq(s,C.cD,B.bu(C.an,B.a([B.d7(m,s,new B.Z(20,o.r.b+12,20,140),s,!1,!1),C.a6I],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(fv)","u(Hw)"])
A.cM5.prototype={
$1(d){return this.aGk(d)},
aGk(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").ak(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").U("status","open").BQ("requested_by_role","partner").cJ(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ag(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bd(r,B.e2(o.a(q),n,m))}v=r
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
A.ciF.prototype={
$0(){var x=this.c
return B.af(this.b).ai("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ciy.prototype={
$1(d){return d.a===this.a},
$S:32}
A.ciz.prototype={
$0(){var x=this.c
return B.af(this.b).ai("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ciA.prototype={
$1(d){return!d.ax},
$S:32}
A.ciB.prototype={
$1(d){return d.ax},
$S:32}
A.ciC.prototype={
$0(){var x=this.c
return B.af(this.b).ai("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ciD.prototype={
$1(d){return d.y===C.hb},
$S:32}
A.ciE.prototype={
$1(d){return d.y===C.dF},
$S:32}
A.ciQ.prototype={
$1(d){return J.dH(this.a,new A.ciR(d)).gA(0)},
$S:z+1}
A.ciR.prototype={
$1(d){return A.dje(d,this.a)},
$S:32}
A.ciL.prototype={
$0(){return B.hR(this.a,!1)},
$S:0}
A.ciM.prototype={
$0(){var x=this.a
return x.p(new A.ciK(x,this.b))},
$S:0}
A.ciK.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.ciP.prototype={
$0(){return D.bwH},
$S:64}
A.ciO.prototype={
$2(d,e){return B.a([new B.jl("N\xe3o foi poss\xedvel carregar.",new A.ciG(this.a),null)],y.p)},
$S:255}
A.ciG.prototype={
$0(){return this.a.gR().ah($.nE().$1(null))},
$S:0}
A.ciN.prototype={
$1(d){var x,w=null,v=this.a,u=J.c1(d),t=u.bS(d,v.gb9h()),s=B.W(t,t.$ti.i("z.E")),r=u.bS(d,new A.ciH()).gA(0),q=u.bS(d,new A.ciI()).gA(0),p=u.bS(d,new A.ciJ()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.La(new B.N(C.hW,B.ey(C.bq,B.a([new B.eE(""+q+" por responder",C.k8,w),new B.eE(""+p+" "+t,C.ed,w)],x),C.p,C.bA,8,8),w),w,"Pedidos recebidos",C.lf,w,u,""+r)],x)
C.e.n(x,v.b1c(this.b,s))
return x},
$S:1566}
A.ciH.prototype={
$1(d){return d.at},
$S:32}
A.ciI.prototype={
$1(d){return d.y===C.hQ&&!d.ax},
$S:32}
A.ciJ.prototype={
$1(d){return d.ax&&d.y===C.jK},
$S:32};(function installTearOffs(){var x=a._instance_1u
x(A.ah8.prototype,"gb9h","b9i",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Hw,B.fo)
w(B.bz,[A.cM5,A.ciy,A.ciA,A.ciB,A.ciD,A.ciE,A.ciQ,A.ciR,A.ciN,A.ciH,A.ciI,A.ciJ])
x(A.Fu,B.dJ)
x(A.ah8,B.dA)
w(B.bQ,[A.ciF,A.ciz,A.ciC,A.ciL,A.ciM,A.ciK,A.ciP,A.ciG])
x(A.ciO,B.cx)})()
B.bE(b.typeUniverse,JSON.parse('{"Fu":{"I":[],"e":[],"h":[]},"ah8":{"Y":["Fu"]}}'))
var y=(function rtii(){var x=B.D
return{T:x("av<t<fv>>"),w:x("av<t<a4<c,@>>>"),E:x("r<ic>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dL"),N:x("c"),z:x("@"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.Af=new A.Hw(0,"recebidos")
D.acK=new A.Hw(1,"confirmados")
D.acL=new A.Hw(2,"concluidos")
D.bty=x([D.Af,D.acK,D.acL],B.D("r<Hw>"))
D.bwH=x([C.a2D],y.p)
D.cbD=new B.C("Pedidos",null,C.hM,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e4G","dtG",()=>C.bp.$1$1(new A.cM5(),y.D))})()};
(a=>{a["R8SEcswWC7hsyhUWTwHCnt/dZGo="]=a.current})($__dart_deferred_initializers__);