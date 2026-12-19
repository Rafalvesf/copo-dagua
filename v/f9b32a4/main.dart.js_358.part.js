((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dzo(d){return new A.F5(d,null)},
dfw(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dfv(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.ia||x===C.jH
case 1:x=d.y
return x===C.h2||x===C.dC
case 2:return d.y===C.eT}},
H6:function H6(d,e){this.a=d
this.b=e},
cIU:function cIU(){},
F5:function F5(d,e){this.d=d
this.a=e},
agf:function agf(){var _=this
_.d=_.w=$
_.c=_.a=null},
cgZ:function cgZ(d,e,f){this.a=d
this.b=e
this.c=f},
cgS:function cgS(d){this.a=d},
cgT:function cgT(d,e,f){this.a=d
this.b=e
this.c=f},
cgU:function cgU(){},
cgV:function cgV(){},
cgW:function cgW(d,e,f){this.a=d
this.b=e
this.c=f},
cgX:function cgX(){},
cgY:function cgY(){},
ch8:function ch8(d){this.a=d},
ch9:function ch9(d){this.a=d},
ch4:function ch4(d,e){this.a=d
this.b=e},
ch3:function ch3(d,e){this.a=d
this.b=e},
ch7:function ch7(){},
ch6:function ch6(d){this.a=d},
ch_:function ch_(d){this.a=d},
ch5:function ch5(d,e){this.a=d
this.b=e},
ch0:function ch0(){},
ch1:function ch1(){},
ch2:function ch2(){}},D,F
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
P(){return new A.agf()}}
A.agf.prototype={
UY(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.I)(f),++w){v=f[w]
u.push(new F.VD(v,new A.cgZ(this,e,v),!0,null))}return B.fh(u,0)},
aV3(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gR(),l=m.F($.dpS(),y.w),k=l.gv(l)
if(k==null)k=C.ms
m=m.F($.p9().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.oD
w=B.a([],y.p)
for(m=J.ai(k),l=J.c7(x);m.q();){v=m.gD(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.eM(l.ce(x,new A.cgS(B.x(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.E7(new B.ce(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cgT(this,d,s),C.j.aM(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c3("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b0M(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzU()===D.zY?h.aV3(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dfw(h.gzU())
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
return B.a([new B.c3(x,g,B.a([B.T2(C.e4,C.eH,v,w)],u),16,g)],u)}switch(h.gzU().a){case 0:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
t=B.W(new B.a6(e,new A.cgU(),x),w)
s=B.W(new B.a6(e,new A.cgV(),x),w)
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
u.push(new B.E7(new B.ce(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a_(l,", "),"Responder",new A.cgW(h,d,o),C.j.aM(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c3("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c3("Proposta enviada ("+v+")",g,B.a([h.UY(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
j=B.W(new B.a6(e,new A.cgX(),x),w)
i=B.W(new B.a6(e,new A.cgY(),x),w)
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
if(w===$){switch(this.a.d){case"confirmados":x=D.aco
break
case"concluidos":x=D.acp
break
default:x=D.zY
break}w=this.w=x}return w},
b8R(d){return A.dfv(d,this.gzU())},
t(d){var x,w,v,u,t=this,s=null,r=t.gR().F($.p9().$1(s),y.T),q=r.gv(r),p=new A.ch8(q==null?C.oD:q),o=B.aP(d,C.b2,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.bt4[x]
v=A.dfw(w)
u=w===D.zY?p.$1(w):s
n.push(new B.f8(v,t.gzU()===w,u,new A.ch4(t,w),s))}v=y.p
n=B.a([D.bYY,E.tu(n,16)],v)
C.e.n(n,B.i7(r,new A.ch5(t,d),new A.ch6(t),new A.ch7(),!1,!0,!1))
return B.cS(s,C.d7,B.bH(C.ar,B.a([B.db(n,s,new B.Y(20,o.r.b+12,20,140),s,!1,!1),D.bQr],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(eK)","v(H6)"])
A.cIU.prototype={
$1(d){return this.aG0(d)},
aG0(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").ap(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").W("status","open").BK("requested_by_role","partner").cH(0,"created_at",!1),$async$$1)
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
v=C.ms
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
A.cgZ.prototype={
$0(){var x=this.c
return B.ac(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cgS.prototype={
$1(d){return d.a===this.a},
$S:34}
A.cgT.prototype={
$0(){var x=this.c
return B.ac(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cgU.prototype={
$1(d){return!d.ax},
$S:34}
A.cgV.prototype={
$1(d){return d.ax},
$S:34}
A.cgW.prototype={
$0(){var x=this.c
return B.ac(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cgX.prototype={
$1(d){return d.y===C.h2},
$S:34}
A.cgY.prototype={
$1(d){return d.y===C.dC},
$S:34}
A.ch8.prototype={
$1(d){return J.dW(this.a,new A.ch9(d)).gA(0)},
$S:z+1}
A.ch9.prototype={
$1(d){return A.dfv(d,this.a)},
$S:34}
A.ch4.prototype={
$0(){var x=this.a
return x.p(new A.ch3(x,this.b))},
$S:0}
A.ch3.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.ch7.prototype={
$0(){return D.bw9},
$S:70}
A.ch6.prototype={
$2(d,e){return B.a([new B.jh("N\xe3o foi poss\xedvel carregar.",new A.ch_(this.a),null)],y.p)},
$S:1541}
A.ch_.prototype={
$0(){return this.a.gR().aj($.p9().$1(null))},
$S:0}
A.ch5.prototype={
$1(d){var x,w=null,v=this.a,u=J.c7(d),t=u.ce(d,v.gb8Q()),s=B.W(t,t.$ti.i("z.E")),r=u.ce(d,new A.ch0()).gA(0),q=u.ce(d,new A.ch1()).gA(0),p=u.ce(d,new A.ch2()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.KM(new B.N(C.ik,B.ep(C.bl,B.a([new B.ei(""+q+" por responder",C.j8,w),new B.ei(""+p+" "+t,C.dF,w)],x),C.q,C.bt,8,8),w),w,"Pedidos recebidos",C.l3,w,u,""+r)],x)
C.e.n(x,v.b0M(this.b,s))
return x},
$S:1542}
A.ch0.prototype={
$1(d){return d.at},
$S:34}
A.ch1.prototype={
$1(d){return d.y===C.ia&&!d.ax},
$S:34}
A.ch2.prototype={
$1(d){return d.ax&&d.y===C.jH},
$S:34};(function installTearOffs(){var x=a._instance_1u
x(A.agf.prototype,"gb8Q","b8R",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H6,B.ft)
w(B.bE,[A.cIU,A.cgS,A.cgU,A.cgV,A.cgX,A.cgY,A.ch8,A.ch9,A.ch5,A.ch0,A.ch1,A.ch2])
x(A.F5,B.dK)
x(A.agf,B.dF)
w(B.bU,[A.cgZ,A.cgT,A.cgW,A.ch4,A.ch3,A.ch7,A.ch_])
x(A.ch6,B.cN)})()
B.bI(b.typeUniverse,JSON.parse('{"F5":{"J":[],"e":[],"f":[]},"agf":{"a1":["F5"]}}'))
var y=(function rtii(){var x=B.C
return{T:x("av<t<eK>>"),w:x("av<t<a4<c,@>>>"),E:x("r<f8>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dM"),N:x("c"),z:x("@"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.zY=new A.H6(0,"recebidos")
D.aco=new A.H6(1,"confirmados")
D.acp=new A.H6(2,"concluidos")
D.bt4=x([D.zY,D.aco,D.acp],B.C("r<H6>"))
D.bw9=x([C.a2g],y.p)
D.bMU=new B.LG(C.a2u,null)
D.bQr=new B.ez(0,null,0,0,null,null,D.bMU,null)
D.cav=new B.D("Pedidos",null,C.fZ,null,null,null,null,null,null,null)
D.adJ=new B.dn(C.bk,null,null,D.cav,null)
D.bYY=new B.bK(null,44,D.adJ,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0u","dpS",()=>C.bv.$1$1(new A.cIU(),y.D))})()};
(a=>{a["1g9Sy/lVGYdPws6k1F9TS2QTY3g="]=a.current})($__dart_deferred_initializers__);