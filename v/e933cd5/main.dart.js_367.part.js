((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dwW(d){return new A.F9(d,null)},
ddi(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
ddh(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.jH||x===C.lr
case 1:x=d.y
return x===C.hy||x===C.e6
case 2:return d.y===C.h_}},
Hb:function Hb(d,e){this.a=d
this.b=e},
cGW:function cGW(){},
F9:function F9(d,e){this.d=d
this.a=e},
ag2:function ag2(){var _=this
_.d=_.w=$
_.c=_.a=null},
cfO:function cfO(d,e,f){this.a=d
this.b=e
this.c=f},
cfH:function cfH(d){this.a=d},
cfI:function cfI(d,e,f){this.a=d
this.b=e
this.c=f},
cfJ:function cfJ(){},
cfK:function cfK(){},
cfL:function cfL(d,e,f){this.a=d
this.b=e
this.c=f},
cfM:function cfM(){},
cfN:function cfN(){},
cfY:function cfY(d){this.a=d},
cfZ:function cfZ(d){this.a=d},
cfU:function cfU(d,e){this.a=d
this.b=e},
cfT:function cfT(d,e){this.a=d
this.b=e},
cfX:function cfX(){},
cfW:function cfW(d){this.a=d},
cfP:function cfP(d){this.a=d},
cfV:function cfV(d,e){this.a=d
this.b=e},
cfQ:function cfQ(){},
cfR:function cfR(){},
cfS:function cfS(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[182]
A=a.updateHolder(c[33],A)
D=c[357]
F=c[105]
A.Hb.prototype={
I(){return"_BookingSegment."+this.b}}
A.F9.prototype={
P(){return new A.ag2()}}
A.ag2.prototype={
Uo(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.I)(f),++w){v=f[w]
u.push(new F.VC(v,new A.cfO(this,e,v),!0,null))}return B.eR(u,0)},
aTQ(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gS(),l=m.F($.dnu(),y.w),k=l.gv(l)
if(k==null)k=C.m6
m=m.F($.p8().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.oq
w=B.a([],y.p)
for(m=J.am(k),l=J.c5(x);m.q();){v=m.gD(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.f3(l.ce(x,new A.cfH(B.w(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.xx(new B.cl(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cfI(this,d,s),C.j.aM(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c6("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b_A(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzH()===D.zM?h.aTQ(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.ddi(h.gzH())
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
return B.a([new B.c6(x,g,B.a([B.Ea(C.ec,C.en,v,w)],u),16,g)],u)}switch(h.gzH().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("A.E")
t=B.V(new B.a7(e,new A.cfJ(),x),w)
s=B.V(new B.a7(e,new A.cfK(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.I)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.av(m)+" "+C.b9[B.ao(m)-1]+" "+B.az(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.xx(new B.cl(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a1(l,", "),"Responder",new A.cfL(h,d,o),C.j.aM(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c6("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c6("Proposta enviada ("+v+")",g,B.a([h.Uo(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("A.E")
j=B.V(new B.a7(e,new A.cfM(),x),w)
i=B.V(new B.a7(e,new A.cfN(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c6("\xc0 espera do sinal ("+v+")",g,B.a([h.Uo(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c6("Confirmadas ("+v+")",g,B.a([h.Uo(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c6("Conclu\xeddos ("+e.length+")",g,B.a([h.Uo(0,d,e)],x),16,g)],x)}},
gzH(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.abZ
break
case"concluidos":x=D.ac_
break
default:x=D.zM
break}w=this.w=x}return w},
b7C(d){return A.ddh(d,this.gzH())},
t(d){var x,w,v,u,t=this,s=null,r=t.gS().F($.p8().$1(s),y.T),q=r.gv(r),p=new A.cfY(q==null?C.oq:q),o=B.aS(d,C.b3,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.bsF[x]
v=A.ddi(w)
u=w===D.zM?p.$1(w):s
n.push(new B.eB(v,t.gzH()===w,u,new A.cfU(t,w),s))}v=y.p
n=B.a([D.bY8,new E.n3(n,16,!1,s)],v)
C.e.n(n,B.hB(r,new A.cfV(t,d),new A.cfW(t),new A.cfX(),!1,!0,!1))
return B.cN(s,C.cQ,new B.br(C.au,s,C.az,C.x,B.a([B.d_(n,s,new B.a1(20,o.r.b+12,20,140),s,s,!1,!1),D.bQb],v),s),!0,s)}}
var z=a.updateTypes(["C(eJ)","v(Hb)"])
A.cGW.prototype={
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
$S:1524}
A.cfO.prototype={
$0(){var x=this.c
return B.ae(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfH.prototype={
$1(d){return d.a===this.a},
$S:36}
A.cfI.prototype={
$0(){var x=this.c
return B.ae(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfJ.prototype={
$1(d){return!d.ax},
$S:36}
A.cfK.prototype={
$1(d){return d.ax},
$S:36}
A.cfL.prototype={
$0(){var x=this.c
return B.ae(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfM.prototype={
$1(d){return d.y===C.hy},
$S:36}
A.cfN.prototype={
$1(d){return d.y===C.e6},
$S:36}
A.cfY.prototype={
$1(d){return J.dQ(this.a,new A.cfZ(d)).gA(0)},
$S:z+1}
A.cfZ.prototype={
$1(d){return A.ddh(d,this.a)},
$S:36}
A.cfU.prototype={
$0(){var x=this.a
return x.p(new A.cfT(x,this.b))},
$S:0}
A.cfT.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cfX.prototype={
$0(){return D.bvQ},
$S:78}
A.cfW.prototype={
$2(d,e){return B.a([new B.jm("N\xe3o foi poss\xedvel carregar.",new A.cfP(this.a),null)],y.p)},
$S:1525}
A.cfP.prototype={
$0(){return this.a.gS().ak($.p8().$1(null))},
$S:0}
A.cfV.prototype={
$1(d){var x,w=null,v=this.a,u=J.c5(d),t=u.ce(d,v.gb7B()),s=B.V(t,t.$ti.i("A.E")),r=u.ce(d,new A.cfQ()).gA(0),q=u.ce(d,new A.cfR()).gA(0),p=u.ce(d,new A.cfS()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.xQ(new B.Q(C.iV,B.eq(C.bn,B.a([new B.e_(""+q+" por responder",C.ik,w),new B.e_(""+p+" "+t,C.df,w)],x),C.r,C.bt,8,8),w),w,"Pedidos recebidos",C.io,w,u,""+r)],x)
C.e.n(x,v.b_A(this.b,s))
return x},
$S:1526}
A.cfQ.prototype={
$1(d){return d.at},
$S:36}
A.cfR.prototype={
$1(d){return d.y===C.jH&&!d.ax},
$S:36}
A.cfS.prototype={
$1(d){return d.ax&&d.y===C.lr},
$S:36};(function installTearOffs(){var x=a._instance_1u
x(A.ag2.prototype,"gb7B","b7C",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Hb,B.fm)
w(B.bw,[A.cGW,A.cfH,A.cfJ,A.cfK,A.cfM,A.cfN,A.cfY,A.cfZ,A.cfV,A.cfQ,A.cfR,A.cfS])
x(A.F9,B.dH)
x(A.ag2,B.dC)
w(B.bQ,[A.cfO,A.cfI,A.cfL,A.cfU,A.cfT,A.cfX,A.cfP])
x(A.cfW,B.cJ)})()
B.bE(b.typeUniverse,JSON.parse('{"F9":{"H":[],"e":[],"f":[]},"ag2":{"a_":["F9"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("ax<t<eJ>>"),w:x("ax<t<a4<c,@>>>"),E:x("r<eB>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dU"),N:x("c"),z:x("@"),X:x("M?")}})();(function constants(){var x=a.makeConstList
D.zM=new A.Hb(0,"recebidos")
D.abZ=new A.Hb(1,"confirmados")
D.ac_=new A.Hb(2,"concluidos")
D.bsF=x([D.zM,D.abZ,D.ac_],B.B("r<Hb>"))
D.bvQ=x([C.a1T],y.p)
D.bMF=new B.LD(C.a28,null)
D.bQb=new B.eN(0,null,0,0,null,null,D.bMF,null)
D.c9i=new B.E("Pedidos",null,C.hv,null,null,null,null,null,null,null)
D.adj=new B.dd(C.bk,null,null,D.c9i,null)
D.bY8=new B.bS(null,44,D.adj,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dYN","dnu",()=>C.bu.$1$1(new A.cGW(),y.D))})()};
(a=>{a["xEUjl8dpLoeaVy0nLm8Ma6A/Ojg="]=a.current})($__dart_deferred_initializers__);