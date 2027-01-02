((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dwq(d){return new A.F8(d,null)},
dcK(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dcJ(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.i2||x===C.jF
case 1:x=d.y
return x===C.fY||x===C.dq
case 2:return d.y===C.eO}},
H7:function H7(d,e){this.a=d
this.b=e},
cGx:function cGx(){},
F8:function F8(d,e){this.d=d
this.a=e},
afP:function afP(){var _=this
_.d=_.w=$
_.c=_.a=null},
cfp:function cfp(d,e,f){this.a=d
this.b=e
this.c=f},
cfi:function cfi(d){this.a=d},
cfj:function cfj(d,e,f){this.a=d
this.b=e
this.c=f},
cfk:function cfk(){},
cfl:function cfl(){},
cfm:function cfm(d,e,f){this.a=d
this.b=e
this.c=f},
cfn:function cfn(){},
cfo:function cfo(){},
cfz:function cfz(d){this.a=d},
cfA:function cfA(d){this.a=d},
cfv:function cfv(d,e){this.a=d
this.b=e},
cfu:function cfu(d,e){this.a=d
this.b=e},
cfy:function cfy(){},
cfx:function cfx(d){this.a=d},
cfq:function cfq(d){this.a=d},
cfw:function cfw(d,e){this.a=d
this.b=e},
cfr:function cfr(){},
cfs:function cfs(){},
cft:function cft(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[181]
A=a.updateHolder(c[33],A)
D=c[347]
F=c[103]
A.H7.prototype={
I(){return"_BookingSegment."+this.b}}
A.F8.prototype={
R(){return new A.afP()}}
A.afP.prototype={
Uk(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.H)(f),++w){v=f[w]
u.push(new F.Vt(v,new A.cfp(this,e,v),!0,null))}return B.f2(u,0)},
aTG(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gP(),l=m.F($.dn1(),y.w),k=l.gv(l)
if(k==null)k=C.mb
m=m.F($.p8().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.on
w=B.a([],y.p)
for(m=J.ak(k),l=J.c7(x);m.q();){v=m.gD(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.eV(l.cg(x,new A.cfi(B.x(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.E7(new B.cj(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cfj(this,d,s),C.j.aJ(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c_("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b_o(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzF()===D.zK?h.aTG(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dcK(h.gzF())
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
return B.a([new B.c_(x,g,B.a([B.E5(C.ec,C.eb,v,w)],u),16,g)],u)}switch(h.gzF().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
t=B.V(new B.a7(e,new A.cfk(),x),w)
s=B.V(new B.a7(e,new A.cfl(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.H)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.bb[B.ap(m)-1]+" "+B.aA(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.E7(new B.cj(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a2(l,", "),"Responder",new A.cfm(h,d,o),C.j.aJ(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c_("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c_("Proposta enviada ("+v+")",g,B.a([h.Uk(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
j=B.V(new B.a7(e,new A.cfn(),x),w)
i=B.V(new B.a7(e,new A.cfo(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c_("\xc0 espera do sinal ("+v+")",g,B.a([h.Uk(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c_("Confirmadas ("+v+")",g,B.a([h.Uk(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c_("Conclu\xeddos ("+e.length+")",g,B.a([h.Uk(0,d,e)],x),16,g)],x)}},
gzF(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.abP
break
case"concluidos":x=D.abQ
break
default:x=D.zK
break}w=this.w=x}return w},
b7r(d){return A.dcJ(d,this.gzF())},
t(d){var x,w,v,u,t=this,s=null,r=t.gP().F($.p8().$1(s),y.T),q=r.gv(r),p=new A.cfz(q==null?C.on:q),o=B.aP(d,C.b2,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.brW[x]
v=A.dcK(w)
u=w===D.zK?p.$1(w):s
n.push(new B.eF(v,t.gzF()===w,u,new A.cfv(t,w),s))}v=y.p
n=B.a([D.bXv,new E.n4(n,16,!1,s)],v)
C.e.n(n,B.hU(r,new A.cfw(t,d),new A.cfx(t),new A.cfy(),!1,!0,!1))
return B.cO(s,C.cP,B.bH(C.au,B.a([B.d6(n,s,new B.Z(20,o.r.b+12,20,140),s,!1,!1),D.bPm],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(eI)","v(H7)"])
A.cGx.prototype={
$1(d){return this.aEV(d)},
aEV(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").aj(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").V("status","open").Bl("requested_by_role","partner").cC(0,"created_at",!1),$async$$1)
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
$S:1520}
A.cfp.prototype={
$0(){var x=this.c
return B.ae(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfi.prototype={
$1(d){return d.a===this.a},
$S:36}
A.cfj.prototype={
$0(){var x=this.c
return B.ae(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfk.prototype={
$1(d){return!d.ax},
$S:36}
A.cfl.prototype={
$1(d){return d.ax},
$S:36}
A.cfm.prototype={
$0(){var x=this.c
return B.ae(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfn.prototype={
$1(d){return d.y===C.fY},
$S:36}
A.cfo.prototype={
$1(d){return d.y===C.dq},
$S:36}
A.cfz.prototype={
$1(d){return J.dN(this.a,new A.cfA(d)).gA(0)},
$S:z+1}
A.cfA.prototype={
$1(d){return A.dcJ(d,this.a)},
$S:36}
A.cfv.prototype={
$0(){var x=this.a
return x.p(new A.cfu(x,this.b))},
$S:0}
A.cfu.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cfy.prototype={
$0(){return D.bv1},
$S:74}
A.cfx.prototype={
$2(d,e){return B.a([new B.jh("N\xe3o foi poss\xedvel carregar.",new A.cfq(this.a),null)],y.p)},
$S:1521}
A.cfq.prototype={
$0(){return this.a.gP().ak($.p8().$1(null))},
$S:0}
A.cfw.prototype={
$1(d){var x,w=null,v=this.a,u=J.c7(d),t=u.cg(d,v.gb7q()),s=B.V(t,t.$ti.i("z.E")),r=u.cg(d,new A.cfr()).gA(0),q=u.cg(d,new A.cfs()).gA(0),p=u.cg(d,new A.cft()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.xM(new B.P(C.iU,B.eo(C.bk,B.a([new B.e7(""+q+" por responder",C.ik,w),new B.e7(""+p+" "+t,C.dx,w)],x),C.r,C.br,8,8),w),w,"Pedidos recebidos",C.iq,w,u,""+r)],x)
C.e.n(x,v.b_o(this.b,s))
return x},
$S:1522}
A.cfr.prototype={
$1(d){return d.at},
$S:36}
A.cfs.prototype={
$1(d){return d.y===C.i2&&!d.ax},
$S:36}
A.cft.prototype={
$1(d){return d.ax&&d.y===C.jF},
$S:36};(function installTearOffs(){var x=a._instance_1u
x(A.afP.prototype,"gb7q","b7r",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H7,B.fi)
w(B.bx,[A.cGx,A.cfi,A.cfk,A.cfl,A.cfn,A.cfo,A.cfz,A.cfA,A.cfw,A.cfr,A.cfs,A.cft])
x(A.F8,B.dF)
x(A.afP,B.dC)
w(B.bS,[A.cfp,A.cfj,A.cfm,A.cfv,A.cfu,A.cfy,A.cfq])
x(A.cfx,B.cI)})()
B.bG(b.typeUniverse,JSON.parse('{"F8":{"I":[],"e":[],"f":[]},"afP":{"a2":["F8"]}}'))
var y=(function rtii(){var x=B.C
return{T:x("ax<t<eI>>"),w:x("ax<t<a4<c,@>>>"),E:x("r<eF>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dQ"),N:x("c"),z:x("@"),X:x("N?")}})();(function constants(){var x=a.makeConstList
D.zK=new A.H7(0,"recebidos")
D.abP=new A.H7(1,"confirmados")
D.abQ=new A.H7(2,"concluidos")
D.brW=x([D.zK,D.abP,D.abQ],B.C("r<H7>"))
D.bv1=x([C.a1L],y.p)
D.bLQ=new B.Ly(C.a20,null)
D.bPm=new B.eM(0,null,0,0,null,null,D.bLQ,null)
D.c8L=new B.E("Pedidos",null,C.hw,null,null,null,null,null,null,null)
D.ad9=new B.dt(C.bl,null,null,D.c8L,null)
D.bXv=new B.bQ(null,44,D.ad9,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dYl","dn1",()=>C.bw.$1$1(new A.cGx(),y.D))})()};
(a=>{a["aM4QLoHqANuRiIIqpMoXSfP/CTU="]=a.current})($__dart_deferred_initializers__);