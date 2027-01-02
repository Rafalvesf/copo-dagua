((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,I,K,A={cTZ:function cTZ(){},cTY:function cTY(){},
dDU(){return new A.FF(null)},
FF:function FF(d){this.a=d},
aMP:function aMP(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cm5:function cm5(d){this.a=d},
cm4:function cm4(){},
clZ:function clZ(){},
cm_:function cm_(){},
cm0:function cm0(d,e){this.a=d
this.b=e},
cm3:function cm3(){},
cm2:function cm2(d){this.a=d},
clT:function clT(d){this.a=d},
cm1:function cm1(d,e,f){this.a=d
this.b=e
this.c=f},
clU:function clU(){},
clV:function clV(d){this.a=d},
clW:function clW(){},
clX:function clX(d){this.a=d},
clS:function clS(d,e){this.a=d
this.b=e},
clY:function clY(d,e,f){this.a=d
this.b=e
this.c=f}},D,E,F,L
J=c[1]
B=c[0]
C=c[2]
G=c[172]
H=c[136]
I=c[294]
K=c[267]
A=a.updateHolder(c[37],A)
D=c[354]
E=c[78]
F=c[212]
L=c[117]
A.FF.prototype={
O(){return new A.aMP(new B.aJ(C.at,$.ab()))}}
A.aMP.prototype={
af(){this.ar()
this.w.al(0,new A.cm5(this))},
m(){var x=this.w
x.a_$=$.ab()
x.X$=0
this.a9()},
t(d){var x,w,v,u=this,t=null,s=u.gR(),r=s.F($.da8(),y.J),q=u.w,p=C.f.B(q.a.a)
s=s.F($.nE().$1(t),y.T)
s=s.gu(s)
if(s==null)s=C.oQ
s=J.dy(s,new A.clZ())
x=B.W(s,s.$ti.i("z.E"))
C.e.ci(x,new A.cm_())
s=B.aO(d,C.aU,y.w).w
w=y.p
q=B.a([new G.yL(q,"Procurar conversa",!0,t),F.aaC],w)
v=x.length
if(v!==0){v=v===1?C.e.gI(x).d+" espera a proposta":""+v+" clientes esperam a proposta"
C.e.n(q,B.a([C.a_,new H.TW(v,C.e.Y(B.a([C.e.gI(x).Q.c,B.cW8(C.e.gI(x).f)],y.s),", "),new A.cm0(x,d),C.vA,t)],w))}C.e.n(q,B.i8(r,new A.cm1(u,p.toLowerCase(),d),new A.cm2(u),new A.cm3(),!1,!0,!1))
return B.cq(t,C.iU,B.bu(C.an,B.a([B.d7(q,t,new B.Z(20,s.r.b+20,20,140),t,!1,!1),D.bRo],w),C.x,C.ay,t),!0,t)}}
var z=a.updateTypes([])
A.cTZ.prototype={
$1(d){return this.aI_(d)},
aI_(d){var x=0,w=B.n(y.F),v,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:u=B.D3(d)
t=$.Q().b
t===$&&B.b()
s=J
x=3
return B.d(t.S("conversations").ak(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").U("partner_id",u).cJ(0,"last_message_at",!1),$async$$1)
case 3:v=s.dx(f,new A.cTY(),y.N).bz(0)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:1520}
A.cTY.prototype={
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
n=B.d6x(w,j)
m=B.y(x.h(d,"last_message"))
x=x.h(d,h)==null?j:B.de(B.a_(x.h(d,h)))
l=B.y(v?j:J.i(w,"owner_id"))
k=B.vk(B.y(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new B.eJ(r,s,o,n,q,p,m,x,0,l,L.cPX(k,B.cS(B.p(v==null?"":v))),C.iE)},
$S:1521}
A.cm5.prototype={
$0(){return this.a.p(new A.cm4())},
$S:0}
A.cm4.prototype={
$0(){},
$S:0}
A.clZ.prototype={
$1(d){return d.y===C.hR&&!d.ax},
$S:32}
A.cm_.prototype={
$2(d,e){return d.f.bv(0,e.f)},
$S:197}
A.cm0.prototype={
$0(){var x,w=this.a,v=this.b,u=y.X
if(w.length===1){x=C.e.gI(w)
w=C.e.gI(w)
u=B.af(v).ai("/partner-requests/"+x.a,w,u)
w=u}else w=B.af(v).ai("/partner-requests",null,u)
return w},
$S:0}
A.cm3.prototype={
$0(){return D.bBB},
$S:61}
A.cm2.prototype={
$2(d,e){return B.a([new B.jl("N\xe3o foi poss\xedvel carregar.",new A.clT(this.a),null)],y.p)},
$S:294}
A.clT.prototype={
$0(){return this.a.gR().ah($.da8())},
$S:0}
A.cm1.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=E.do9(d,new A.clU())
if(l.length===0)return D.bCo
x=this.b
w=x.length===0
if(w)v=l
else{u=B.a8(l).i("a6<1>")
v=B.W(new B.a6(l,new A.clV(x),u),u.i("z.E"))}x=B.a8(v).i("a6<1>")
t=B.W(new B.a6(v,new A.clW(),x),x.i("z.E"))
x=this.a
s=x.x?t:v
u=B.a([new B.et("Clientes",v.length,!1,!1),new B.et("Por ler",t.length,!1,!1)],y.x)
r=x.x?1:0
u=B.a([C.bd,B.tE(!1,32,0,new A.clX(x),r,u)],y.p)
if(s.length===0)u.push(new B.M(K.qL,B.f(!w?"Sem conversas para \xab"+C.f.B(x.w.a.a)+"\xbb.":"Leste tudo.",m,m,m,m,C.J,m,m),m))
for(x=this.c,q=0;q<s.length;++q){w=s[q]
r=w.b
p=E.cSb(w.w)
o=s[q]
n=o.r
if(n==null)n="Sem mensagens ainda."
u.push(new E.a6_(new B.ch(r,52,w.d,!1,!0,m),r,p,n,m,o.x,F.FU,new A.clY(x,s,q),q===s.length-1,!1,!1,m))}return u},
$S:1523}
A.clU.prototype={
$1(d){return d.y},
$S:275}
A.clV.prototype={
$1(d){return C.f.v(d.b.toLowerCase(),this.a)},
$S:164}
A.clW.prototype={
$1(d){return d.x>0},
$S:164}
A.clX.prototype={
$1(d){var x=this.a
return x.p(new A.clS(x,d))},
$S:10}
A.clS.prototype={
$0(){return this.a.x=this.b===1},
$S:0}
A.clY.prototype={
$0(){var x=this.b[this.c]
return B.af(this.a).ai("/partner-messages/"+x.a,x,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cTZ,A.cTY,A.clZ,A.cm1,A.clU,A.clV,A.clW,A.clX])
w(A.FF,B.dK)
w(A.aMP,B.dB)
x(B.bQ,[A.cm5,A.cm4,A.cm0,A.cm3,A.clT,A.clS,A.clY])
x(B.cx,[A.cm_,A.cm2])})()
B.bC(b.typeUniverse,JSON.parse('{"FF":{"I":[],"e":[],"h":[]},"aMP":{"Y":["FF"]}}'))
var y=(function rtii(){var x=B.D
return{T:x("av<t<fv>>"),J:x("av<t<eJ>>"),N:x("eJ"),x:x("r<et>"),s:x("r<c>"),p:x("r<e>"),F:x("t<eJ>"),P:x("a4<c,@>"),w:x("dM"),h:x("a4<c,@>?"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.bM3=new B.M(I.vm,C.h3,null)
D.bBB=x([D.bM3],y.p)
D.aFW=new E.a4S(C.GH,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bCo=x([D.aFW],y.p)
D.bNM=new B.M4(C.a30,null)
D.bRo=new B.eG(0,null,0,0,null,null,D.bNM,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e8v","da8",()=>B.eo(new A.cTZ(),null,!1,null,null,y.F))})()};
(a=>{a["9ze35ofHGUEmR9DhVh/XBP/6bk0="]=a.current})($__dart_deferred_initializers__);