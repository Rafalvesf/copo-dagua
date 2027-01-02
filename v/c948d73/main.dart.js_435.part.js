((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,I,K,A={cT_:function cT_(){},cSZ:function cSZ(){},
dCN(){return new A.Fy(null)},
Fy:function Fy(d){this.a=d},
aMA:function aMA(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
ckY:function ckY(d){this.a=d},
ckX:function ckX(){},
ckR:function ckR(){},
ckS:function ckS(){},
ckT:function ckT(d,e){this.a=d
this.b=e},
ckW:function ckW(){},
ckV:function ckV(d){this.a=d},
ckL:function ckL(d){this.a=d},
ckU:function ckU(d,e,f){this.a=d
this.b=e
this.c=f},
ckM:function ckM(){},
ckN:function ckN(d){this.a=d},
ckO:function ckO(){},
ckP:function ckP(d){this.a=d},
ckK:function ckK(d,e){this.a=d
this.b=e},
ckQ:function ckQ(d,e,f){this.a=d
this.b=e
this.c=f}},D,E,F,L
J=c[1]
B=c[0]
C=c[2]
G=c[172]
H=c[136]
I=c[289]
K=c[264]
A=a.updateHolder(c[37],A)
D=c[350]
E=c[78]
F=c[211]
L=c[117]
A.Fy.prototype={
R(){return new A.aMA(new B.aM(C.av,$.ac()))}}
A.aMA.prototype={
af(){this.ar()
this.w.am(0,new A.ckY(this))},
m(){var x=this.w
x.a0$=$.ac()
x.X$=0
this.a8()},
t(d){var x,w,v,u=this,t=null,s=u.gP(),r=s.F($.d93(),y.J),q=u.w,p=C.f.B(q.a.a)
s=s.F($.nD().$1(t),y.T)
s=s.gu(s)
if(s==null)s=C.oM
s=J.dM(s,new A.ckR())
x=B.V(s,s.$ti.i("z.E"))
C.e.c5(x,new A.ckS())
s=B.aO(d,C.aU,y.w).w
w=y.p
q=B.a([new G.yE(q,"Procurar conversa",!0,t),F.aaf],w)
v=x.length
if(v!==0){v=v===1?C.e.gI(x).d+" espera a proposta":""+v+" clientes esperam a proposta"
C.e.n(q,B.a([C.a_,new H.TR(v,C.e.Z(B.a([C.e.gI(x).Q.c,B.aXU(C.e.gI(x).f)],y.s),", "),new A.ckT(x,d),C.vw,t)],w))}C.e.n(q,B.i8(r,new A.ckU(u,p.toLowerCase(),d),new A.ckV(u),new A.ckW(),!1,!0,!1))
return B.cE(t,C.iU,B.bz(C.ao,B.a([B.d7(q,t,new B.Y(20,s.r.b+20,20,140),t,!1,!1),D.bQM],w),C.x,C.ay,t),!0,t)}}
var z=a.updateTypes([])
A.cT_.prototype={
$1(d){return this.aHS(d)},
aHS(d){var x=0,w=B.n(y.F),v,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:u=B.D1(d)
t=$.Q().b
t===$&&B.b()
s=J
x=3
return B.d(t.S("conversations").aj(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").U("partner_id",u).cJ(0,"last_message_at",!1),$async$$1)
case 3:v=s.dx(f,new A.cSZ(),y.N).bz(0)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:1519}
A.cSZ.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="wedding_id",h="last_message_at"
y.P.a(d)
x=J.a7(d)
w=y.h.a(x.h(d,"events"))
v=w==null
u=B.y(v?j:J.i(w,"partner_name_1"))
t=B.y(v?j:J.i(w,"partner_name_2"))
if(u==null||u.length===0)s="Cliente"
else s=t==null||t.length===0?u:u+" & "+t
r=B.a_(x.h(d,"id"))
q=B.a_(x.h(d,i))
p=B.a_(x.h(d,"partner_id"))
o=B.a_(x.h(d,i))
n=B.d5t(w,j)
m=B.y(x.h(d,"last_message"))
x=x.h(d,h)==null?j:B.d6(B.a_(x.h(d,h)))
l=B.y(v?j:J.i(w,"owner_id"))
k=B.vi(B.y(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new B.eG(r,s,o,n,q,p,m,x,0,l,L.cOW(k,B.cR(B.o(v==null?"":v))),C.iD)},
$S:1520}
A.ckY.prototype={
$0(){return this.a.p(new A.ckX())},
$S:0}
A.ckX.prototype={
$0(){},
$S:0}
A.ckR.prototype={
$1(d){return d.y===C.fL&&!d.ax},
$S:28}
A.ckS.prototype={
$2(d,e){return d.f.bp(0,e.f)},
$S:114}
A.ckT.prototype={
$0(){var x,w=this.a,v=this.b,u=y.X
if(w.length===1){x=C.e.gI(w)
w=C.e.gI(w)
u=B.ad(v).ag("/partner-requests/"+x.a,w,u)
w=u}else w=B.ad(v).ag("/partner-requests",null,u)
return w},
$S:0}
A.ckW.prototype={
$0(){return D.bB2},
$S:59}
A.ckV.prototype={
$2(d,e){return B.a([new B.jj("N\xe3o foi poss\xedvel carregar.",new A.ckL(this.a),null)],y.p)},
$S:283}
A.ckL.prototype={
$0(){return this.a.gP().ai($.d93())},
$S:0}
A.ckU.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=E.dn2(d,new A.ckM())
if(l.length===0)return D.bBQ
x=this.b
w=x.length===0
if(w)v=l
else{u=B.a8(l).i("a6<1>")
v=B.V(new B.a6(l,new A.ckN(x),u),u.i("z.E"))}x=B.a8(v).i("a6<1>")
t=B.V(new B.a6(v,new A.ckO(),x),x.i("z.E"))
x=this.a
s=x.x?t:v
u=B.a([new B.ey("Clientes",v.length),new B.ey("Por ler",t.length)],y.x)
r=x.x?1:0
r=B.a([C.bk,new B.nW(u,r,new A.ckP(x),0,!1,m)],y.p)
if(s.length===0)r.push(new B.N(K.qH,B.f(!w?"Sem conversas para \xab"+C.f.B(x.w.a.a)+"\xbb.":"Leste tudo.",m,m,m,m,C.J,m,m),m))
for(x=this.c,q=0;q<s.length;++q){w=s[q]
u=w.b
p=E.cRa(w.w)
o=s[q]
n=o.r
if(n==null)n="Sem mensagens ainda."
r.push(new E.a5R(new B.cd(u,52,w.d,!1,!0,m),u,p,n,m,o.x,F.FL,new A.ckQ(x,s,q),q===s.length-1,!1,!1,m))}return r},
$S:1522}
A.ckM.prototype={
$1(d){return d.y},
$S:281}
A.ckN.prototype={
$1(d){return C.f.v(d.b.toLowerCase(),this.a)},
$S:165}
A.ckO.prototype={
$1(d){return d.x>0},
$S:165}
A.ckP.prototype={
$1(d){var x=this.a
return x.p(new A.ckK(x,d))},
$S:11}
A.ckK.prototype={
$0(){return this.a.x=this.b===1},
$S:0}
A.ckQ.prototype={
$0(){var x=this.b[this.c]
return B.ad(this.a).ag("/partner-messages/"+x.a,x,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bA,[A.cT_,A.cSZ,A.ckR,A.ckU,A.ckM,A.ckN,A.ckO,A.ckP])
w(A.Fy,B.dI)
w(A.aMA,B.dB)
x(B.bQ,[A.ckY,A.ckX,A.ckT,A.ckW,A.ckL,A.ckK,A.ckQ])
x(B.cA,[A.ckS,A.ckV])})()
B.bC(b.typeUniverse,JSON.parse('{"Fy":{"I":[],"e":[],"h":[]},"aMA":{"Z":["Fy"]}}'))
var y=(function rtii(){var x=B.C
return{T:x("au<t<fv>>"),J:x("au<t<eG>>"),N:x("eG"),x:x("r<ey>"),s:x("r<c>"),p:x("r<e>"),F:x("t<eG>"),P:x("a5<c,@>"),w:x("dE"),h:x("a5<c,@>?"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.bLs=new B.N(I.vh,C.h4,null)
D.bB2=x([D.bLs],y.p)
D.aFq=new E.a4L(C.GC,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bBQ=x([D.aFq],y.p)
D.bN8=new B.LZ(C.a2G,null)
D.bQM=new B.eB(0,null,0,0,null,null,D.bN8,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e7o","d93",()=>B.ei(new A.cT_(),null,!1,null,null,y.F))})()};
(a=>{a["GdJ+J9yiKXPMwsLBvgoDBXZZnSc="]=a.current})($__dart_deferred_initializers__);