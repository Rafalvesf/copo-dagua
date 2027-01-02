((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dxt(d){return new A.F4(d,null)},
ddN(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
ddM(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.i8||x===C.jE
case 1:x=d.y
return x===C.h2||x===C.dy
case 2:return d.y===C.eO}},
H6:function H6(d,e){this.a=d
this.b=e},
cHm:function cHm(){},
F4:function F4(d,e){this.d=d
this.a=e},
ag0:function ag0(){var _=this
_.d=_.w=$
_.c=_.a=null},
cfR:function cfR(d,e,f){this.a=d
this.b=e
this.c=f},
cfK:function cfK(d){this.a=d},
cfL:function cfL(d,e,f){this.a=d
this.b=e
this.c=f},
cfM:function cfM(){},
cfN:function cfN(){},
cfO:function cfO(d,e,f){this.a=d
this.b=e
this.c=f},
cfP:function cfP(){},
cfQ:function cfQ(){},
cg0:function cg0(d){this.a=d},
cg1:function cg1(d){this.a=d},
cfX:function cfX(d,e){this.a=d
this.b=e},
cfW:function cfW(d,e){this.a=d
this.b=e},
cg_:function cg_(){},
cfZ:function cfZ(d){this.a=d},
cfS:function cfS(d){this.a=d},
cfY:function cfY(d,e){this.a=d
this.b=e},
cfT:function cfT(){},
cfU:function cfU(){},
cfV:function cfV(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[175]
A=a.updateHolder(c[33],A)
D=c[341]
F=c[99]
A.H6.prototype={
I(){return"_BookingSegment."+this.b}}
A.F4.prototype={
P(){return new A.ag0()}}
A.ag0.prototype={
US(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.I)(f),++w){v=f[w]
u.push(new F.VA(v,new A.cfR(this,e,v),!0,null))}return B.fc(u,0)},
aUR(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gR(),l=m.G($.do1(),y.w),k=l.gv(l)
if(k==null)k=C.ml
m=m.G($.p6().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.oB
w=B.a([],y.p)
for(m=J.am(k),l=J.c9(x);m.q();){v=m.gD(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.eP(l.ce(x,new A.cfK(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.E4(new B.ce(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cfL(this,d,s),C.j.aM(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c3("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b0z(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzO()===D.zP?h.aUR(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.ddN(h.gzO())
switch(h.gzO().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzO().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.c3(x,g,B.a([B.T2(C.ec,C.eE,v,w)],u),16,g)],u)}switch(h.gzO().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
t=B.V(new B.a7(e,new A.cfM(),x),w)
s=B.V(new B.a7(e,new A.cfN(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.I)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.ba[B.ap(m)-1]+" "+B.aD(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.E4(new B.ce(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a2(l,", "),"Responder",new A.cfO(h,d,o),C.j.aM(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c3("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c3("Proposta enviada ("+v+")",g,B.a([h.US(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
j=B.V(new B.a7(e,new A.cfP(),x),w)
i=B.V(new B.a7(e,new A.cfQ(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c3("\xc0 espera do sinal ("+v+")",g,B.a([h.US(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c3("Confirmadas ("+v+")",g,B.a([h.US(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c3("Conclu\xeddos ("+e.length+")",g,B.a([h.US(0,d,e)],x),16,g)],x)}},
gzO(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.acd
break
case"concluidos":x=D.ace
break
default:x=D.zP
break}w=this.w=x}return w},
b8E(d){return A.ddM(d,this.gzO())},
t(d){var x,w,v,u,t=this,s=null,r=t.gR().G($.p6().$1(s),y.T),q=r.gv(r),p=new A.cg0(q==null?C.oB:q),o=B.aP(d,C.b3,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.bsr[x]
v=A.ddN(w)
u=w===D.zP?p.$1(w):s
n.push(new B.fd(v,t.gzO()===w,u,new A.cfX(t,w),s))}v=y.p
n=B.a([D.bYg,E.vi(n,16)],v)
C.e.n(n,B.i4(r,new A.cfY(t,d),new A.cfZ(t),new A.cg_(),!1,!0,!1))
return B.cS(s,C.d3,B.bH(C.at,B.a([B.db(n,s,new B.a0(20,o.r.b+12,20,140),s,!1,!1),D.bPP],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(eJ)","v(H6)"])
A.cHm.prototype={
$1(d){return this.aFR(d)},
aFR(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").ap(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").W("status","open").BB("requested_by_role","partner").cO(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.am(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bh(r,B.dZ(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.ml
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1529}
A.cfR.prototype={
$0(){var x=this.c
return B.ae(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfK.prototype={
$1(d){return d.a===this.a},
$S:36}
A.cfL.prototype={
$0(){var x=this.c
return B.ae(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfM.prototype={
$1(d){return!d.ax},
$S:36}
A.cfN.prototype={
$1(d){return d.ax},
$S:36}
A.cfO.prototype={
$0(){var x=this.c
return B.ae(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfP.prototype={
$1(d){return d.y===C.h2},
$S:36}
A.cfQ.prototype={
$1(d){return d.y===C.dy},
$S:36}
A.cg0.prototype={
$1(d){return J.dY(this.a,new A.cg1(d)).gA(0)},
$S:z+1}
A.cg1.prototype={
$1(d){return A.ddM(d,this.a)},
$S:36}
A.cfX.prototype={
$0(){var x=this.a
return x.p(new A.cfW(x,this.b))},
$S:0}
A.cfW.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cg_.prototype={
$0(){return D.bvx},
$S:80}
A.cfZ.prototype={
$2(d,e){return B.a([new B.jj("N\xe3o foi poss\xedvel carregar.",new A.cfS(this.a),null)],y.p)},
$S:1530}
A.cfS.prototype={
$0(){return this.a.gR().al($.p6().$1(null))},
$S:0}
A.cfY.prototype={
$1(d){var x,w=null,v=this.a,u=J.c9(d),t=u.ce(d,v.gb8D()),s=B.V(t,t.$ti.i("z.E")),r=u.ce(d,new A.cfT()).gA(0),q=u.ce(d,new A.cfU()).gA(0),p=u.ce(d,new A.cfV()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.KL(new B.P(C.ig,B.eu(C.bl,B.a([new B.eh(""+q+" por responder",C.j5,w),new B.eh(""+p+" "+t,C.dC,w)],x),C.r,C.bt,8,8),w),w,"Pedidos recebidos",C.kW,w,u,""+r)],x)
C.e.n(x,v.b0z(this.b,s))
return x},
$S:1531}
A.cfT.prototype={
$1(d){return d.at},
$S:36}
A.cfU.prototype={
$1(d){return d.y===C.i8&&!d.ax},
$S:36}
A.cfV.prototype={
$1(d){return d.ax&&d.y===C.jE},
$S:36};(function installTearOffs(){var x=a._instance_1u
x(A.ag0.prototype,"gb8D","b8E",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H6,B.fs)
w(B.bE,[A.cHm,A.cfK,A.cfM,A.cfN,A.cfP,A.cfQ,A.cg0,A.cg1,A.cfY,A.cfT,A.cfU,A.cfV])
x(A.F4,B.dJ)
x(A.ag0,B.dE)
w(B.bY,[A.cfR,A.cfL,A.cfO,A.cfX,A.cfW,A.cg_,A.cfS])
x(A.cfZ,B.cM)})()
B.bI(b.typeUniverse,JSON.parse('{"F4":{"J":[],"e":[],"f":[]},"ag0":{"a2":["F4"]}}'))
var y=(function rtii(){var x=B.C
return{T:x("ax<t<eJ>>"),w:x("ax<t<a4<c,@>>>"),E:x("r<fd>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dL"),N:x("c"),z:x("@"),X:x("N?")}})();(function constants(){var x=a.makeConstList
D.zP=new A.H6(0,"recebidos")
D.acd=new A.H6(1,"confirmados")
D.ace=new A.H6(2,"concluidos")
D.bsr=x([D.zP,D.acd,D.ace],B.C("r<H6>"))
D.bvx=x([C.a25],y.p)
D.bMh=new B.LE(C.a2j,null)
D.bPP=new B.eH(0,null,0,0,null,null,D.bMh,null)
D.c9E=new B.D("Pedidos",null,C.fZ,null,null,null,null,null,null,null)
D.ady=new B.dv(C.bj,null,null,D.c9E,null)
D.bYg=new B.bK(null,44,D.ady,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dZt","do1",()=>C.bw.$1$1(new A.cHm(),y.D))})()};
(a=>{a["lfO2rOJ0n+mfRLPbAK7v0MlbaZ4="]=a.current})($__dart_deferred_initializers__);