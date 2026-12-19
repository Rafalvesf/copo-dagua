((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dx0(d){return new A.F9(d,null)},
ddm(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
ddl(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.iI||x===C.ks
case 1:x=d.y
return x===C.hy||x===C.dU
case 2:return d.y===C.fy}},
Hb:function Hb(d,e){this.a=d
this.b=e},
cH0:function cH0(){},
F9:function F9(d,e){this.d=d
this.a=e},
ag3:function ag3(){var _=this
_.d=_.w=$
_.c=_.a=null},
cfV:function cfV(d,e,f){this.a=d
this.b=e
this.c=f},
cfO:function cfO(d){this.a=d},
cfP:function cfP(d,e,f){this.a=d
this.b=e
this.c=f},
cfQ:function cfQ(){},
cfR:function cfR(){},
cfS:function cfS(d,e,f){this.a=d
this.b=e
this.c=f},
cfT:function cfT(){},
cfU:function cfU(){},
cg4:function cg4(d){this.a=d},
cg5:function cg5(d){this.a=d},
cg0:function cg0(d,e){this.a=d
this.b=e},
cg_:function cg_(d,e){this.a=d
this.b=e},
cg3:function cg3(){},
cg2:function cg2(d){this.a=d},
cfW:function cfW(d){this.a=d},
cg1:function cg1(d,e){this.a=d
this.b=e},
cfX:function cfX(){},
cfY:function cfY(){},
cfZ:function cfZ(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[181]
A=a.updateHolder(c[33],A)
D=c[357]
F=c[104]
A.Hb.prototype={
I(){return"_BookingSegment."+this.b}}
A.F9.prototype={
P(){return new A.ag3()}}
A.ag3.prototype={
Uo(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.H)(f),++w){v=f[w]
u.push(new F.VD(v,new A.cfV(this,e,v),!0,null))}return B.eQ(u,0)},
aTP(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gS(),l=m.F($.dnz(),y.w),k=l.gv(l)
if(k==null)k=C.m6
m=m.F($.pa().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.oq
w=B.a([],y.p)
for(m=J.am(k),l=J.c7(x);m.q();){v=m.gD(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.eX(l.ce(x,new A.cfO(B.w(t==null?u.h(v,"quote_request_id"):t))))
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
break}r=B.w(u.h(v,"from_value"))
q=r==null?n:C.f.B(r)
if(q==null)q=""
v=B.w(u.h(v,"to_value"))
p=v==null?n:C.f.B(v)
if(p==null)p=""
v=s.d
u=s.as
r=s.Q
t+=": "
t=q.length===0?t+p:t+q+" \u2192 "+p
o=s.f
w.push(new B.xw(new B.cl(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cfP(this,d,s),C.j.aM(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c5("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b_z(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzH()===D.zO?h.aTP(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.ddm(h.gzH())
switch(h.gzH().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzH().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.c5(x,g,B.a([B.Ea(C.ec,C.en,v,w)],u),16,g)],u)}switch(h.gzH().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("A.E")
t=B.V(new B.a7(e,new A.cfQ(),x),w)
s=B.V(new B.a7(e,new A.cfR(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.H)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.av(m)+" "+C.b9[B.ap(m)-1]+" "+B.az(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.xw(new B.cl(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a2(l,", "),"Responder",new A.cfS(h,d,o),C.j.aM(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c5("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c5("Proposta enviada ("+v+")",g,B.a([h.Uo(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("A.E")
j=B.V(new B.a7(e,new A.cfT(),x),w)
i=B.V(new B.a7(e,new A.cfU(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c5("\xc0 espera do sinal ("+v+")",g,B.a([h.Uo(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c5("Confirmadas ("+v+")",g,B.a([h.Uo(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c5("Conclu\xeddos ("+e.length+")",g,B.a([h.Uo(0,d,e)],x),16,g)],x)}},
gzH(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.abZ
break
case"concluidos":x=D.ac_
break
default:x=D.zO
break}w=this.w=x}return w},
b7B(d){return A.ddl(d,this.gzH())},
t(d){var x,w,v,u,t=this,s=null,r=t.gS().F($.pa().$1(s),y.T),q=r.gv(r),p=new A.cg4(q==null?C.oq:q),o=B.aS(d,C.b3,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.bsG[x]
v=A.ddm(w)
u=w===D.zO?p.$1(w):s
n.push(new B.eF(v,t.gzH()===w,u,new A.cg0(t,w),s))}v=y.p
n=B.a([D.bY5,new E.n2(n,16,!1,s)],v)
C.e.n(n,B.hD(r,new A.cg1(t,d),new A.cg2(t),new A.cg3(),!1,!0,!1))
return B.cN(s,C.cQ,new B.bq(C.au,s,C.az,C.x,B.a([B.cZ(n,s,new B.a0(20,o.r.b+12,20,140),s,s,!1,!1),D.bQ9],v),s),!0,s)}}
var z=a.updateTypes(["B(eJ)","v(Hb)"])
A.cH0.prototype={
$1(d){return this.aF3(d)},
aF3(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&B.b()
x=7
return B.d(p.R("booking_change_requests").aj(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").V("status","open").Bp("requested_by_role","partner").cG(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.am(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bg(r,B.e0(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.m6
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1527}
A.cfV.prototype={
$0(){var x=this.c
return B.ae(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfO.prototype={
$1(d){return d.a===this.a},
$S:35}
A.cfP.prototype={
$0(){var x=this.c
return B.ae(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfQ.prototype={
$1(d){return!d.ax},
$S:35}
A.cfR.prototype={
$1(d){return d.ax},
$S:35}
A.cfS.prototype={
$0(){var x=this.c
return B.ae(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfT.prototype={
$1(d){return d.y===C.hy},
$S:35}
A.cfU.prototype={
$1(d){return d.y===C.dU},
$S:35}
A.cg4.prototype={
$1(d){return J.dQ(this.a,new A.cg5(d)).gA(0)},
$S:z+1}
A.cg5.prototype={
$1(d){return A.ddl(d,this.a)},
$S:35}
A.cg0.prototype={
$0(){var x=this.a
return x.p(new A.cg_(x,this.b))},
$S:0}
A.cg_.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cg3.prototype={
$0(){return D.bvQ},
$S:75}
A.cg2.prototype={
$2(d,e){return B.a([new B.jl("N\xe3o foi poss\xedvel carregar.",new A.cfW(this.a),null)],y.p)},
$S:1528}
A.cfW.prototype={
$0(){return this.a.gS().ak($.pa().$1(null))},
$S:0}
A.cg1.prototype={
$1(d){var x,w=null,v=this.a,u=J.c7(d),t=u.ce(d,v.gb7A()),s=B.V(t,t.$ti.i("A.E")),r=u.ce(d,new A.cfX()).gA(0),q=u.ce(d,new A.cfY()).gA(0),p=u.ce(d,new A.cfZ()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.xP(new B.Q(C.iX,B.eq(C.bm,B.a([new B.e_(""+q+" por responder",C.ik,w),new B.e_(""+p+" "+t,C.dg,w)],x),C.r,C.bt,8,8),w),w,"Pedidos recebidos",C.ip,w,u,""+r)],x)
C.e.n(x,v.b_z(this.b,s))
return x},
$S:1529}
A.cfX.prototype={
$1(d){return d.at},
$S:35}
A.cfY.prototype={
$1(d){return d.y===C.iI&&!d.ax},
$S:35}
A.cfZ.prototype={
$1(d){return d.ax&&d.y===C.ks},
$S:35};(function installTearOffs(){var x=a._instance_1u
x(A.ag3.prototype,"gb7A","b7B",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Hb,B.fd)
w(B.bw,[A.cH0,A.cfO,A.cfQ,A.cfR,A.cfT,A.cfU,A.cg4,A.cg5,A.cg1,A.cfX,A.cfY,A.cfZ])
x(A.F9,B.dH)
x(A.ag3,B.dC)
w(B.bR,[A.cfV,A.cfP,A.cfS,A.cg0,A.cg_,A.cg3,A.cfW])
x(A.cg2,B.cG)})()
B.bG(b.typeUniverse,JSON.parse('{"F9":{"I":[],"e":[],"f":[]},"ag3":{"a_":["F9"]}}'))
var y=(function rtii(){var x=B.C
return{T:x("ax<t<eJ>>"),w:x("ax<t<a4<c,@>>>"),E:x("r<eF>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dU"),N:x("c"),z:x("@"),X:x("M?")}})();(function constants(){var x=a.makeConstList
D.zO=new A.Hb(0,"recebidos")
D.abZ=new A.Hb(1,"confirmados")
D.ac_=new A.Hb(2,"concluidos")
D.bsG=x([D.zO,D.abZ,D.ac_],B.C("r<Hb>"))
D.bvQ=x([C.a1T],y.p)
D.bMD=new B.LE(C.a28,null)
D.bQ9=new B.eN(0,null,0,0,null,null,D.bMD,null)
D.c9f=new B.E("Pedidos",null,C.hv,null,null,null,null,null,null,null)
D.adj=new B.dn(C.bn,null,null,D.c9f,null)
D.bY5=new B.bS(null,44,D.adj,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dYT","dnz",()=>C.bu.$1$1(new A.cH0(),y.D))})()};
(a=>{a["4hhpnVZpwDuc5il1qNR9uIoShEc="]=a.current})($__dart_deferred_initializers__);