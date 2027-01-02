((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dx_(d){return new A.F8(d,null)},
ddj(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
ddi(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.i3||x===C.jH
case 1:x=d.y
return x===C.h0||x===C.dq
case 2:return d.y===C.eP}},
H8:function H8(d,e){this.a=d
this.b=e},
cGX:function cGX(){},
F8:function F8(d,e){this.d=d
this.a=e},
afS:function afS(){var _=this
_.d=_.w=$
_.c=_.a=null},
cfP:function cfP(d,e,f){this.a=d
this.b=e
this.c=f},
cfI:function cfI(d){this.a=d},
cfJ:function cfJ(d,e,f){this.a=d
this.b=e
this.c=f},
cfK:function cfK(){},
cfL:function cfL(){},
cfM:function cfM(d,e,f){this.a=d
this.b=e
this.c=f},
cfN:function cfN(){},
cfO:function cfO(){},
cfZ:function cfZ(d){this.a=d},
cg_:function cg_(d){this.a=d},
cfV:function cfV(d,e){this.a=d
this.b=e},
cfU:function cfU(d,e){this.a=d
this.b=e},
cfY:function cfY(){},
cfX:function cfX(d){this.a=d},
cfQ:function cfQ(d){this.a=d},
cfW:function cfW(d,e){this.a=d
this.b=e},
cfR:function cfR(){},
cfS:function cfS(){},
cfT:function cfT(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[182]
A=a.updateHolder(c[33],A)
D=c[349]
F=c[103]
A.H8.prototype={
I(){return"_BookingSegment."+this.b}}
A.F8.prototype={
R(){return new A.afS()}}
A.afS.prototype={
Uk(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.H)(f),++w){v=f[w]
u.push(new F.Vu(v,new A.cfP(this,e,v),!0,null))}return B.f9(u,0)},
aTG(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gP(),l=m.F($.dnA(),y.w),k=l.gv(l)
if(k==null)k=C.mb
m=m.F($.p8().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.oq
w=B.a([],y.p)
for(m=J.ak(k),l=J.c6(x);m.q();){v=m.gD(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.eW(l.ce(x,new A.cfI(B.x(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.E8(new B.cg(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cfJ(this,d,s),C.j.aK(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.bU("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b_n(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzF()===D.zN?h.aTG(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.ddj(h.gzF())
switch(h.gzF().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzF().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.bU(x,g,B.a([B.E6(C.ec,C.eb,v,w)],u),16,g)],u)}switch(h.gzF().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
t=B.W(new B.a7(e,new A.cfK(),x),w)
s=B.W(new B.a7(e,new A.cfL(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.H)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.av(m)+" "+C.b9[B.ap(m)-1]+" "+B.aA(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.E8(new B.cg(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a2(l,", "),"Responder",new A.cfM(h,d,o),C.j.aK(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.bU("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.bU("Proposta enviada ("+v+")",g,B.a([h.Uk(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
j=B.W(new B.a7(e,new A.cfN(),x),w)
i=B.W(new B.a7(e,new A.cfO(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.bU("\xc0 espera do sinal ("+v+")",g,B.a([h.Uk(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.bU("Confirmadas ("+v+")",g,B.a([h.Uk(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.bU("Conclu\xeddos ("+e.length+")",g,B.a([h.Uk(0,d,e)],x),16,g)],x)}},
gzF(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.abT
break
case"concluidos":x=D.abU
break
default:x=D.zN
break}w=this.w=x}return w},
b7q(d){return A.ddi(d,this.gzF())},
t(d){var x,w,v,u,t=this,s=null,r=t.gP().F($.p8().$1(s),y.T),q=r.gv(r),p=new A.cfZ(q==null?C.oq:q),o=B.aP(d,C.b2,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.brZ[x]
v=A.ddj(w)
u=w===D.zN?p.$1(w):s
n.push(new B.eF(v,t.gzF()===w,u,new A.cfV(t,w),s))}v=y.p
n=B.a([D.bXB,new E.n4(n,16,!1,s)],v)
C.e.n(n,B.hU(r,new A.cfW(t,d),new A.cfX(t),new A.cfY(),!1,!0,!1))
return B.cO(s,C.cO,B.bG(C.as,B.a([B.d7(n,s,new B.a_(20,o.r.b+12,20,140),s,!1,!1),D.bPo],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["C(eJ)","v(H8)"])
A.cGX.prototype={
$1(d){return this.aEV(d)},
aEV(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").aj(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").W("status","open").Bl("requested_by_role","partner").cC(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ak(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bf(r,B.dY(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.mb
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1524}
A.cfP.prototype={
$0(){var x=this.c
return B.ae(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfI.prototype={
$1(d){return d.a===this.a},
$S:34}
A.cfJ.prototype={
$0(){var x=this.c
return B.ae(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfK.prototype={
$1(d){return!d.ax},
$S:34}
A.cfL.prototype={
$1(d){return d.ax},
$S:34}
A.cfM.prototype={
$0(){var x=this.c
return B.ae(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfN.prototype={
$1(d){return d.y===C.h0},
$S:34}
A.cfO.prototype={
$1(d){return d.y===C.dq},
$S:34}
A.cfZ.prototype={
$1(d){return J.dN(this.a,new A.cg_(d)).gA(0)},
$S:z+1}
A.cg_.prototype={
$1(d){return A.ddi(d,this.a)},
$S:34}
A.cfV.prototype={
$0(){var x=this.a
return x.p(new A.cfU(x,this.b))},
$S:0}
A.cfU.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cfY.prototype={
$0(){return D.bv4},
$S:81}
A.cfX.prototype={
$2(d,e){return B.a([new B.ji("N\xe3o foi poss\xedvel carregar.",new A.cfQ(this.a),null)],y.p)},
$S:1525}
A.cfQ.prototype={
$0(){return this.a.gP().ak($.p8().$1(null))},
$S:0}
A.cfW.prototype={
$1(d){var x,w=null,v=this.a,u=J.c6(d),t=u.ce(d,v.gb7p()),s=B.W(t,t.$ti.i("z.E")),r=u.ce(d,new A.cfR()).gA(0),q=u.ce(d,new A.cfS()).gA(0),p=u.ce(d,new A.cfT()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.xM(new B.O(C.iX,B.eo(C.bk,B.a([new B.e7(""+q+" por responder",C.io,w),new B.e7(""+p+" "+t,C.dx,w)],x),C.r,C.br,8,8),w),w,"Pedidos recebidos",C.it,w,u,""+r)],x)
C.e.n(x,v.b_n(this.b,s))
return x},
$S:1526}
A.cfR.prototype={
$1(d){return d.at},
$S:34}
A.cfS.prototype={
$1(d){return d.y===C.i3&&!d.ax},
$S:34}
A.cfT.prototype={
$1(d){return d.ax&&d.y===C.jH},
$S:34};(function installTearOffs(){var x=a._instance_1u
x(A.afS.prototype,"gb7p","b7q",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H8,B.fj)
w(B.bx,[A.cGX,A.cfI,A.cfK,A.cfL,A.cfN,A.cfO,A.cfZ,A.cg_,A.cfW,A.cfR,A.cfS,A.cfT])
x(A.F8,B.dF)
x(A.afS,B.dC)
w(B.bS,[A.cfP,A.cfJ,A.cfM,A.cfV,A.cfU,A.cfY,A.cfQ])
x(A.cfX,B.cG)})()
B.bH(b.typeUniverse,JSON.parse('{"F8":{"I":[],"e":[],"f":[]},"afS":{"a2":["F8"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("ax<t<eJ>>"),w:x("ax<t<a4<c,@>>>"),E:x("r<eF>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dQ"),N:x("c"),z:x("@"),X:x("N?")}})();(function constants(){var x=a.makeConstList
D.zN=new A.H8(0,"recebidos")
D.abT=new A.H8(1,"confirmados")
D.abU=new A.H8(2,"concluidos")
D.brZ=x([D.zN,D.abT,D.abU],B.B("r<H8>"))
D.bv4=x([C.a1O],y.p)
D.bLS=new B.LA(C.a23,null)
D.bPo=new B.eH(0,null,0,0,null,null,D.bLS,null)
D.c8U=new B.F("Pedidos",null,C.hx,null,null,null,null,null,null,null)
D.add=new B.dt(C.bl,null,null,D.c8U,null)
D.bXB=new B.bP(null,44,D.add,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dYV","dnA",()=>C.bw.$1$1(new A.cGX(),y.D))})()};
(a=>{a["va+qs1HdXuCxcRorZlhHIREHpps="]=a.current})($__dart_deferred_initializers__);