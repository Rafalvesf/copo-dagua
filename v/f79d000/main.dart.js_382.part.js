((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dDc(d){return new A.Fu(d,null)},
dja(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dj9(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.fM||x===C.im
case 1:x=d.y
return x===C.ft||x===C.d6
case 2:return d.y===C.ej}},
Hx:function Hx(d,e){this.a=d
this.b=e},
cM2:function cM2(){},
Fu:function Fu(d,e){this.d=d
this.a=e},
ah2:function ah2(){var _=this
_.d=_.w=$
_.c=_.a=null},
ciA:function ciA(d,e,f){this.a=d
this.b=e
this.c=f},
cit:function cit(d){this.a=d},
ciu:function ciu(d,e,f){this.a=d
this.b=e
this.c=f},
civ:function civ(){},
ciw:function ciw(){},
cix:function cix(d,e,f){this.a=d
this.b=e
this.c=f},
ciy:function ciy(){},
ciz:function ciz(){},
ciL:function ciL(d){this.a=d},
ciM:function ciM(d){this.a=d},
ciG:function ciG(d){this.a=d},
ciH:function ciH(d,e){this.a=d
this.b=e},
ciF:function ciF(d,e){this.a=d
this.b=e},
ciK:function ciK(){},
ciJ:function ciJ(d){this.a=d},
ciB:function ciB(d){this.a=d},
ciI:function ciI(d,e){this.a=d
this.b=e},
ciC:function ciC(){},
ciD:function ciD(){},
ciE:function ciE(){}},D,G,F
J=c[1]
B=c[0]
C=c[2]
E=c[176]
A=a.updateHolder(c[34],A)
D=c[345]
G=c[102]
F=c[96]
A.Hx.prototype={
J(){return"_BookingSegment."+this.b}}
A.Fu.prototype={
R(){return new A.ah2()}}
A.ah2.prototype={
Ua(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.J)(f),++w){v=f[w]
u.push(new G.Wf(v,new A.ciA(this,e,v),!0,null))}return B.ha(u,0)},
aVt(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gP(),l=m.F($.dtD(),y.w),k=l.gu(l)
if(k==null)k=C.mz
m=m.F($.nD().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.oO
w=B.a([],y.p)
for(m=J.ag(k),l=J.c0(x);m.q();){v=m.gD(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.eL(l.bP(x,new A.cit(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new F.TE(new B.ce(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.ciu(this,d,s),C.k.aM(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.cu("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b1c(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzY()===D.Aj?h.aVt(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dja(h.gzY())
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
return B.a([new B.cu(x,g,B.a([B.TD(C.eF,C.en,v,w)],u),16,g)],u)}switch(h.gzY().a){case 0:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
t=B.W(new B.a6(e,new A.civ(),x),w)
s=B.W(new B.a6(e,new A.ciw(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.J)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.b0[B.ak(m)-1]+" "+B.aA(m)],q)
k=o.CW
if(k!=null)l.push(B.o(k)+" pessoas")
u.push(new F.TE(new B.ce(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.Y(l,", "),"Responder",new A.cix(h,d,o),C.k.aM(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.cu("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.cu("Proposta enviada ("+v+")",g,B.a([h.Ua(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
j=B.W(new B.a6(e,new A.ciy(),x),w)
i=B.W(new B.a6(e,new A.ciz(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.cu("\xc0 espera do sinal ("+v+")",g,B.a([h.Ua(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.cu("Confirmadas ("+v+")",g,B.a([h.Ua(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.cu("Conclu\xeddos ("+e.length+")",g,B.a([h.Ua(0,d,e)],x),16,g)],x)}},
gzY(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.acG
break
case"concluidos":x=D.acH
break
default:x=D.Aj
break}w=this.w=x}return w},
b9i(d){return A.dj9(d,this.gzY())},
t(d){var x,w,v,u,t=this,s=null,r=t.gP().F($.nD().$1(s),y.T),q=r.gu(r),p=new A.ciL(q==null?C.oO:q),o=B.aO(d,C.aU,y.l).w,n=B.j0(C.k2,!1,new A.ciG(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.btk[x]
v=A.dja(w)
u=w===D.Aj?p.$1(w):s
m.push(new E.id(v,t.gzY()===w,u,new A.ciH(t,w),s))}v=y.p
m=B.a([new B.da(C.b9,s,s,n,s),C.M,D.cbr,C.V,E.F2(m,16)],v)
C.e.n(m,B.i9(r,new A.ciI(t,d),new A.ciJ(t),new A.ciK(),!1,!0,!1))
return B.cC(s,C.cT,B.bx(C.ao,B.a([B.d7(m,s,new B.Y(20,o.r.b+12,20,140),s,!1,!1),C.a6C],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(fv)","u(Hx)"])
A.cM2.prototype={
$1(d){return this.aGi(d)},
aGi(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").aj(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").U("status","open").BO("requested_by_role","partner").cJ(0,"created_at",!1),$async$$1)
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
v=C.mz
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
A.ciA.prototype={
$0(){var x=this.c
return B.ad(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cit.prototype={
$1(d){return d.a===this.a},
$S:27}
A.ciu.prototype={
$0(){var x=this.c
return B.ad(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.civ.prototype={
$1(d){return!d.ax},
$S:27}
A.ciw.prototype={
$1(d){return d.ax},
$S:27}
A.cix.prototype={
$0(){var x=this.c
return B.ad(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ciy.prototype={
$1(d){return d.y===C.ft},
$S:27}
A.ciz.prototype={
$1(d){return d.y===C.d6},
$S:27}
A.ciL.prototype={
$1(d){return J.dM(this.a,new A.ciM(d)).gA(0)},
$S:z+1}
A.ciM.prototype={
$1(d){return A.dj9(d,this.a)},
$S:27}
A.ciG.prototype={
$0(){return B.hQ(this.a,!1)},
$S:0}
A.ciH.prototype={
$0(){var x=this.a
return x.p(new A.ciF(x,this.b))},
$S:0}
A.ciF.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.ciK.prototype={
$0(){return D.bwr},
$S:65}
A.ciJ.prototype={
$2(d,e){return B.a([new B.jj("N\xe3o foi poss\xedvel carregar.",new A.ciB(this.a),null)],y.p)},
$S:294}
A.ciB.prototype={
$0(){return this.a.gP().ai($.nD().$1(null))},
$S:0}
A.ciI.prototype={
$1(d){var x,w=null,v=this.a,u=J.c0(d),t=u.bP(d,v.gb9h()),s=B.W(t,t.$ti.i("z.E")),r=u.bP(d,new A.ciC()).gA(0),q=u.bP(d,new A.ciD()).gA(0),p=u.bP(d,new A.ciE()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.Lc(new B.N(C.iw,B.ex(C.bq,B.a([new B.eE(""+q+" por responder",C.k8,w),new B.eE(""+p+" "+t,C.eb,w)],x),C.p,C.bA,8,8),w),w,"Pedidos recebidos",C.lb,w,u,""+r)],x)
C.e.n(x,v.b1c(this.b,s))
return x},
$S:1565}
A.ciC.prototype={
$1(d){return d.at},
$S:27}
A.ciD.prototype={
$1(d){return d.y===C.fM&&!d.ax},
$S:27}
A.ciE.prototype={
$1(d){return d.ax&&d.y===C.im},
$S:27};(function installTearOffs(){var x=a._instance_1u
x(A.ah2.prototype,"gb9h","b9i",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Hx,B.fs)
w(B.bA,[A.cM2,A.cit,A.civ,A.ciw,A.ciy,A.ciz,A.ciL,A.ciM,A.ciI,A.ciC,A.ciD,A.ciE])
x(A.Fu,B.dI)
x(A.ah2,B.dB)
w(B.bQ,[A.ciA,A.ciu,A.cix,A.ciG,A.ciH,A.ciF,A.ciK,A.ciB])
x(A.ciJ,B.cB)})()
B.bD(b.typeUniverse,JSON.parse('{"Fu":{"I":[],"e":[],"h":[]},"ah2":{"Z":["Fu"]}}'))
var y=(function rtii(){var x=B.D
return{T:x("au<t<fv>>"),w:x("au<t<a5<c,@>>>"),E:x("r<id>"),t:x("r<a5<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a5<c,@>>"),f:x("a5<@,@>"),l:x("dE"),N:x("c"),z:x("@"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.Aj=new A.Hx(0,"recebidos")
D.acG=new A.Hx(1,"confirmados")
D.acH=new A.Hx(2,"concluidos")
D.btk=x([D.Aj,D.acG,D.acH],B.D("r<Hx>"))
D.bwr=x([C.a2x],y.p)
D.cbr=new B.C("Pedidos",null,C.hO,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e4E","dtD",()=>C.bn.$1$1(new A.cM2(),y.D))})()};
(a=>{a["9hoUBbu6iijMJmT2aAEoHcr3V+E="]=a.current})($__dart_deferred_initializers__);