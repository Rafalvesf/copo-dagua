((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dDa(d){return new A.Fu(d,null)},
djb(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dja(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.hQ||x===C.jK
case 1:x=d.y
return x===C.hb||x===C.dF
case 2:return d.y===C.eL}},
Hv:function Hv(d,e){this.a=d
this.b=e},
cM2:function cM2(){},
Fu:function Fu(d,e){this.d=d
this.a=e},
ah6:function ah6(){var _=this
_.d=_.w=$
_.c=_.a=null},
ciC:function ciC(d,e,f){this.a=d
this.b=e
this.c=f},
civ:function civ(d){this.a=d},
ciw:function ciw(d,e,f){this.a=d
this.b=e
this.c=f},
cix:function cix(){},
ciy:function ciy(){},
ciz:function ciz(d,e,f){this.a=d
this.b=e
this.c=f},
ciA:function ciA(){},
ciB:function ciB(){},
ciN:function ciN(d){this.a=d},
ciO:function ciO(d){this.a=d},
ciI:function ciI(d){this.a=d},
ciJ:function ciJ(d,e){this.a=d
this.b=e},
ciH:function ciH(d,e){this.a=d
this.b=e},
ciM:function ciM(){},
ciL:function ciL(d){this.a=d},
ciD:function ciD(d){this.a=d},
ciK:function ciK(d,e){this.a=d
this.b=e},
ciE:function ciE(){},
ciF:function ciF(){},
ciG:function ciG(){}},D,G,F
J=c[1]
B=c[0]
C=c[2]
E=c[177]
A=a.updateHolder(c[34],A)
D=c[347]
G=c[102]
F=c[96]
A.Hv.prototype={
J(){return"_BookingSegment."+this.b}}
A.Fu.prototype={
O(){return new A.ah6()}}
A.ah6.prototype={
Ub(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.J)(f),++w){v=f[w]
u.push(new G.We(v,new A.ciC(this,e,v),!0,null))}return B.h9(u,0)},
aVs(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gR(),l=m.F($.dtC(),y.w),k=l.gu(l)
if(k==null)k=C.mA
m=m.F($.nE().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.oO
w=B.a([],y.p)
for(m=J.ag(k),l=J.c1(x);m.q();){v=m.gD(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.eD(l.bS(x,new A.civ(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new F.TB(new B.ch(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.ciw(this,d,s),C.k.aO(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.cu("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b1b(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzY()===D.Ag?h.aVs(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.djb(h.gzY())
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
return B.a([new B.cu(x,g,B.a([B.TA(C.eD,C.en,v,w)],u),16,g)],u)}switch(h.gzY().a){case 0:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
t=B.W(new B.a6(e,new A.cix(),x),w)
s=B.W(new B.a6(e,new A.ciy(),x),w)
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
u.push(new F.TB(new B.ch(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.Y(l,", "),"Responder",new A.ciz(h,d,o),C.k.aO(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.cu("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.cu("Proposta enviada ("+v+")",g,B.a([h.Ub(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
j=B.W(new B.a6(e,new A.ciA(),x),w)
i=B.W(new B.a6(e,new A.ciB(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.cu("\xc0 espera do sinal ("+v+")",g,B.a([h.Ub(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.cu("Confirmadas ("+v+")",g,B.a([h.Ub(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.cu("Conclu\xeddos ("+e.length+")",g,B.a([h.Ub(0,d,e)],x),16,g)],x)}},
gzY(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.acI
break
case"concluidos":x=D.acJ
break
default:x=D.Ag
break}w=this.w=x}return w},
b9h(d){return A.dja(d,this.gzY())},
t(d){var x,w,v,u,t=this,s=null,r=t.gR().F($.nE().$1(s),y.T),q=r.gu(r),p=new A.ciN(q==null?C.oO:q),o=B.aO(d,C.aU,y.l).w,n=B.j1(C.l_,!1,new A.ciI(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.bts[x]
v=A.djb(w)
u=w===D.Ag?p.$1(w):s
m.push(new E.ic(v,t.gzY()===w,u,new A.ciJ(t,w),s))}v=y.p
m=B.a([new B.d8(C.b9,s,s,n,s),C.M,D.cby,C.V,E.F2(m,16)],v)
C.e.n(m,B.i8(r,new A.ciK(t,d),new A.ciL(t),new A.ciM(),!1,!0,!1))
return B.cq(s,C.cD,B.bu(C.an,B.a([B.d7(m,s,new B.Z(20,o.r.b+12,20,140),s,!1,!1),C.a6H],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(fv)","u(Hv)"])
A.cM2.prototype={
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
v=C.mA
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1564}
A.ciC.prototype={
$0(){var x=this.c
return B.af(this.b).ai("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.civ.prototype={
$1(d){return d.a===this.a},
$S:32}
A.ciw.prototype={
$0(){var x=this.c
return B.af(this.b).ai("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cix.prototype={
$1(d){return!d.ax},
$S:32}
A.ciy.prototype={
$1(d){return d.ax},
$S:32}
A.ciz.prototype={
$0(){var x=this.c
return B.af(this.b).ai("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ciA.prototype={
$1(d){return d.y===C.hb},
$S:32}
A.ciB.prototype={
$1(d){return d.y===C.dF},
$S:32}
A.ciN.prototype={
$1(d){return J.dH(this.a,new A.ciO(d)).gA(0)},
$S:z+1}
A.ciO.prototype={
$1(d){return A.dja(d,this.a)},
$S:32}
A.ciI.prototype={
$0(){return B.hR(this.a,!1)},
$S:0}
A.ciJ.prototype={
$0(){var x=this.a
return x.p(new A.ciH(x,this.b))},
$S:0}
A.ciH.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.ciM.prototype={
$0(){return D.bwA},
$S:61}
A.ciL.prototype={
$2(d,e){return B.a([new B.jl("N\xe3o foi poss\xedvel carregar.",new A.ciD(this.a),null)],y.p)},
$S:294}
A.ciD.prototype={
$0(){return this.a.gR().ah($.nE().$1(null))},
$S:0}
A.ciK.prototype={
$1(d){var x,w=null,v=this.a,u=J.c1(d),t=u.bS(d,v.gb9g()),s=B.W(t,t.$ti.i("z.E")),r=u.bS(d,new A.ciE()).gA(0),q=u.bS(d,new A.ciF()).gA(0),p=u.bS(d,new A.ciG()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.L9(new B.N(C.hV,B.ey(C.bq,B.a([new B.eE(""+q+" por responder",C.k8,w),new B.eE(""+p+" "+t,C.ec,w)],x),C.p,C.bz,8,8),w),w,"Pedidos recebidos",C.lg,w,u,""+r)],x)
C.e.n(x,v.b1b(this.b,s))
return x},
$S:1565}
A.ciE.prototype={
$1(d){return d.at},
$S:32}
A.ciF.prototype={
$1(d){return d.y===C.hQ&&!d.ax},
$S:32}
A.ciG.prototype={
$1(d){return d.ax&&d.y===C.jK},
$S:32};(function installTearOffs(){var x=a._instance_1u
x(A.ah6.prototype,"gb9g","b9h",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Hv,B.fo)
w(B.bz,[A.cM2,A.civ,A.cix,A.ciy,A.ciA,A.ciB,A.ciN,A.ciO,A.ciK,A.ciE,A.ciF,A.ciG])
x(A.Fu,B.dJ)
x(A.ah6,B.dA)
w(B.bQ,[A.ciC,A.ciw,A.ciz,A.ciI,A.ciJ,A.ciH,A.ciM,A.ciD])
x(A.ciL,B.cy)})()
B.bD(b.typeUniverse,JSON.parse('{"Fu":{"I":[],"e":[],"h":[]},"ah6":{"Y":["Fu"]}}'))
var y=(function rtii(){var x=B.D
return{T:x("av<t<fv>>"),w:x("av<t<a4<c,@>>>"),E:x("r<ic>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dL"),N:x("c"),z:x("@"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.Ag=new A.Hv(0,"recebidos")
D.acI=new A.Hv(1,"confirmados")
D.acJ=new A.Hv(2,"concluidos")
D.bts=x([D.Ag,D.acI,D.acJ],B.D("r<Hv>"))
D.bwA=x([C.a2C],y.p)
D.cby=new B.C("Pedidos",null,C.hM,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e4B","dtC",()=>C.bp.$1$1(new A.cM2(),y.D))})()};
(a=>{a["BmWuVQoM1SPpICf6t9DPYfz3FBI="]=a.current})($__dart_deferred_initializers__);