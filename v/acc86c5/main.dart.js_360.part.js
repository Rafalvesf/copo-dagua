((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dxA(d){return new A.F5(d,null)},
ddW(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
ddV(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.i8||x===C.jE
case 1:x=d.y
return x===C.h2||x===C.dy
case 2:return d.y===C.eO}},
H7:function H7(d,e){this.a=d
this.b=e},
cHt:function cHt(){},
F5:function F5(d,e){this.d=d
this.a=e},
ag0:function ag0(){var _=this
_.d=_.w=$
_.c=_.a=null},
cfY:function cfY(d,e,f){this.a=d
this.b=e
this.c=f},
cfR:function cfR(d){this.a=d},
cfS:function cfS(d,e,f){this.a=d
this.b=e
this.c=f},
cfT:function cfT(){},
cfU:function cfU(){},
cfV:function cfV(d,e,f){this.a=d
this.b=e
this.c=f},
cfW:function cfW(){},
cfX:function cfX(){},
cg7:function cg7(d){this.a=d},
cg8:function cg8(d){this.a=d},
cg3:function cg3(d,e){this.a=d
this.b=e},
cg2:function cg2(d,e){this.a=d
this.b=e},
cg6:function cg6(){},
cg5:function cg5(d){this.a=d},
cfZ:function cfZ(d){this.a=d},
cg4:function cg4(d,e){this.a=d
this.b=e},
cg_:function cg_(){},
cg0:function cg0(){},
cg1:function cg1(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[175]
A=a.updateHolder(c[33],A)
D=c[341]
F=c[99]
A.H7.prototype={
I(){return"_BookingSegment."+this.b}}
A.F5.prototype={
P(){return new A.ag0()}}
A.ag0.prototype={
US(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.I)(f),++w){v=f[w]
u.push(new F.VA(v,new A.cfY(this,e,v),!0,null))}return B.fb(u,0)},
aUT(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gR(),l=m.G($.do9(),y.w),k=l.gv(l)
if(k==null)k=C.mm
m=m.G($.p6().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.oB
w=B.a([],y.p)
for(m=J.am(k),l=J.c9(x);m.q();){v=m.gD(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.eP(l.ce(x,new A.cfR(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.E5(new B.ce(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cfS(this,d,s),C.j.aM(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c1("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b0B(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzO()===D.zP?h.aUT(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.ddW(h.gzO())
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
return B.a([new B.c1(x,g,B.a([B.T2(C.ec,C.eE,v,w)],u),16,g)],u)}switch(h.gzO().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
t=B.V(new B.a7(e,new A.cfT(),x),w)
s=B.V(new B.a7(e,new A.cfU(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.I)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.av(m)+" "+C.b8[B.ap(m)-1]+" "+B.aD(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.E5(new B.ce(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a2(l,", "),"Responder",new A.cfV(h,d,o),C.j.aM(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c1("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c1("Proposta enviada ("+v+")",g,B.a([h.US(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
j=B.V(new B.a7(e,new A.cfW(),x),w)
i=B.V(new B.a7(e,new A.cfX(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c1("\xc0 espera do sinal ("+v+")",g,B.a([h.US(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c1("Confirmadas ("+v+")",g,B.a([h.US(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c1("Conclu\xeddos ("+e.length+")",g,B.a([h.US(0,d,e)],x),16,g)],x)}},
gzO(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.acd
break
case"concluidos":x=D.ace
break
default:x=D.zP
break}w=this.w=x}return w},
b8G(d){return A.ddV(d,this.gzO())},
t(d){var x,w,v,u,t=this,s=null,r=t.gR().G($.p6().$1(s),y.T),q=r.gv(r),p=new A.cg7(q==null?C.oB:q),o=B.aP(d,C.b3,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.bsr[x]
v=A.ddW(w)
u=w===D.zP?p.$1(w):s
n.push(new B.fc(v,t.gzO()===w,u,new A.cg3(t,w),s))}v=y.p
n=B.a([D.bYg,E.vh(n,16)],v)
C.e.n(n,B.i4(r,new A.cg4(t,d),new A.cg5(t),new A.cg6(),!1,!0,!1))
return B.cS(s,C.d3,B.bH(C.at,B.a([B.db(n,s,new B.a0(20,o.r.b+12,20,140),s,!1,!1),D.bPP],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(eJ)","v(H7)"])
A.cHt.prototype={
$1(d){return this.aFT(d)},
aFT(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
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
v=C.mm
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
A.cfY.prototype={
$0(){var x=this.c
return B.ae(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfR.prototype={
$1(d){return d.a===this.a},
$S:36}
A.cfS.prototype={
$0(){var x=this.c
return B.ae(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfT.prototype={
$1(d){return!d.ax},
$S:36}
A.cfU.prototype={
$1(d){return d.ax},
$S:36}
A.cfV.prototype={
$0(){var x=this.c
return B.ae(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfW.prototype={
$1(d){return d.y===C.h2},
$S:36}
A.cfX.prototype={
$1(d){return d.y===C.dy},
$S:36}
A.cg7.prototype={
$1(d){return J.dY(this.a,new A.cg8(d)).gA(0)},
$S:z+1}
A.cg8.prototype={
$1(d){return A.ddV(d,this.a)},
$S:36}
A.cg3.prototype={
$0(){var x=this.a
return x.p(new A.cg2(x,this.b))},
$S:0}
A.cg2.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cg6.prototype={
$0(){return D.bvx},
$S:80}
A.cg5.prototype={
$2(d,e){return B.a([new B.ji("N\xe3o foi poss\xedvel carregar.",new A.cfZ(this.a),null)],y.p)},
$S:1530}
A.cfZ.prototype={
$0(){return this.a.gR().al($.p6().$1(null))},
$S:0}
A.cg4.prototype={
$1(d){var x,w=null,v=this.a,u=J.c9(d),t=u.ce(d,v.gb8F()),s=B.V(t,t.$ti.i("z.E")),r=u.ce(d,new A.cg_()).gA(0),q=u.ce(d,new A.cg0()).gA(0),p=u.ce(d,new A.cg1()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.KM(new B.O(C.ig,B.eu(C.bl,B.a([new B.eh(""+q+" por responder",C.j5,w),new B.eh(""+p+" "+t,C.dC,w)],x),C.r,C.bt,8,8),w),w,"Pedidos recebidos",C.kX,w,u,""+r)],x)
C.e.n(x,v.b0B(this.b,s))
return x},
$S:1531}
A.cg_.prototype={
$1(d){return d.at},
$S:36}
A.cg0.prototype={
$1(d){return d.y===C.i8&&!d.ax},
$S:36}
A.cg1.prototype={
$1(d){return d.ax&&d.y===C.jE},
$S:36};(function installTearOffs(){var x=a._instance_1u
x(A.ag0.prototype,"gb8F","b8G",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H7,B.fs)
w(B.bE,[A.cHt,A.cfR,A.cfT,A.cfU,A.cfW,A.cfX,A.cg7,A.cg8,A.cg4,A.cg_,A.cg0,A.cg1])
x(A.F5,B.dJ)
x(A.ag0,B.dE)
w(B.bY,[A.cfY,A.cfS,A.cfV,A.cg3,A.cg2,A.cg6,A.cfZ])
x(A.cg5,B.cM)})()
B.bI(b.typeUniverse,JSON.parse('{"F5":{"J":[],"e":[],"f":[]},"ag0":{"a2":["F5"]}}'))
var y=(function rtii(){var x=B.C
return{T:x("ax<t<eJ>>"),w:x("ax<t<a4<c,@>>>"),E:x("r<fc>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dL"),N:x("c"),z:x("@"),X:x("N?")}})();(function constants(){var x=a.makeConstList
D.zP=new A.H7(0,"recebidos")
D.acd=new A.H7(1,"confirmados")
D.ace=new A.H7(2,"concluidos")
D.bsr=x([D.zP,D.acd,D.ace],B.C("r<H7>"))
D.bvx=x([C.a25],y.p)
D.bMh=new B.LF(C.a2j,null)
D.bPP=new B.eH(0,null,0,0,null,null,D.bMh,null)
D.c9F=new B.D("Pedidos",null,C.fZ,null,null,null,null,null,null,null)
D.ady=new B.dv(C.bj,null,null,D.c9F,null)
D.bYg=new B.bK(null,44,D.ady,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dZA","do9",()=>C.bw.$1$1(new A.cHt(),y.D))})()};
(a=>{a["gbyS33W9JmxIOi7+c22ipFnKWyQ="]=a.current})($__dart_deferred_initializers__);