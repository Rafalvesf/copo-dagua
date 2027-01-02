((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,I,K,A={cTy:function cTy(){},cTx:function cTx(){},
dDs(){return new A.FF(null)},
FF:function FF(d){this.a=d},
aMM:function aMM(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
clD:function clD(d){this.a=d},
clC:function clC(){},
clw:function clw(){},
clx:function clx(){},
cly:function cly(d,e){this.a=d
this.b=e},
clB:function clB(){},
clA:function clA(d){this.a=d},
clq:function clq(d){this.a=d},
clz:function clz(d,e,f){this.a=d
this.b=e
this.c=f},
clr:function clr(){},
cls:function cls(d){this.a=d},
clt:function clt(){},
clu:function clu(d){this.a=d},
clp:function clp(d,e){this.a=d
this.b=e},
clv:function clv(d,e,f){this.a=d
this.b=e
this.c=f}},D,E,F,L
J=c[1]
B=c[0]
C=c[2]
G=c[172]
H=c[136]
I=c[292]
K=c[266]
A=a.updateHolder(c[37],A)
D=c[352]
E=c[78]
F=c[211]
L=c[117]
A.FF.prototype={
O(){return new A.aMM(new B.aJ(C.at,$.ab()))}}
A.aMM.prototype={
af(){this.ar()
this.w.al(0,new A.clD(this))},
m(){var x=this.w
x.a_$=$.ab()
x.X$=0
this.a9()},
t(d){var x,w,v,u=this,t=null,s=u.gR(),r=s.F($.d9H(),y.J),q=u.w,p=C.f.B(q.a.a)
s=s.F($.nE().$1(t),y.T)
s=s.gu(s)
if(s==null)s=C.oO
s=J.dH(s,new A.clw())
x=B.W(s,s.$ti.i("z.E"))
C.e.ci(x,new A.clx())
s=B.aO(d,C.aU,y.w).w
w=y.p
q=B.a([new G.yJ(q,"Procurar conversa",!0,t),F.aar],w)
v=x.length
if(v!==0){v=v===1?C.e.gI(x).d+" espera a proposta":""+v+" clientes esperam a proposta"
C.e.n(q,B.a([C.a_,new H.TU(v,C.e.Y(B.a([C.e.gI(x).Q.c,B.cVI(C.e.gI(x).f)],y.s),", "),new A.cly(x,d),C.vA,t)],w))}C.e.n(q,B.i8(r,new A.clz(u,p.toLowerCase(),d),new A.clA(u),new A.clB(),!1,!0,!1))
return B.cq(t,C.iU,B.bu(C.an,B.a([B.d7(q,t,new B.Z(20,s.r.b+20,20,140),t,!1,!1),D.bRa],w),C.x,C.ay,t),!0,t)}}
var z=a.updateTypes([])
A.cTy.prototype={
$1(d){return this.aHT(d)},
aHT(d){var x=0,w=B.n(y.F),v,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:u=B.D3(d)
t=$.Q().b
t===$&&B.b()
s=J
x=3
return B.d(t.S("conversations").ak(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").U("partner_id",u).cJ(0,"last_message_at",!1),$async$$1)
case 3:v=s.dx(f,new A.cTx(),y.N).bz(0)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:1521}
A.cTx.prototype={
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
n=B.d66(w,j)
m=B.y(x.h(d,"last_message"))
x=x.h(d,h)==null?j:B.de(B.a_(x.h(d,h)))
l=B.y(v?j:J.i(w,"owner_id"))
k=B.vi(B.y(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new B.eI(r,s,o,n,q,p,m,x,0,l,L.cPw(k,B.cS(B.p(v==null?"":v))),C.iE)},
$S:1522}
A.clD.prototype={
$0(){return this.a.p(new A.clC())},
$S:0}
A.clC.prototype={
$0(){},
$S:0}
A.clw.prototype={
$1(d){return d.y===C.hQ&&!d.ax},
$S:32}
A.clx.prototype={
$2(d,e){return d.f.bv(0,e.f)},
$S:192}
A.cly.prototype={
$0(){var x,w=this.a,v=this.b,u=y.X
if(w.length===1){x=C.e.gI(w)
w=C.e.gI(w)
u=B.af(v).ai("/partner-requests/"+x.a,w,u)
w=u}else w=B.af(v).ai("/partner-requests",null,u)
return w},
$S:0}
A.clB.prototype={
$0(){return D.bBo},
$S:64}
A.clA.prototype={
$2(d,e){return B.a([new B.jl("N\xe3o foi poss\xedvel carregar.",new A.clq(this.a),null)],y.p)},
$S:255}
A.clq.prototype={
$0(){return this.a.gR().ah($.d9H())},
$S:0}
A.clz.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=E.dnH(d,new A.clr())
if(l.length===0)return D.bCb
x=this.b
w=x.length===0
if(w)v=l
else{u=B.a8(l).i("a6<1>")
v=B.W(new B.a6(l,new A.cls(x),u),u.i("z.E"))}x=B.a8(v).i("a6<1>")
t=B.W(new B.a6(v,new A.clt(),x),x.i("z.E"))
x=this.a
s=x.x?t:v
u=B.a([new B.ev("Clientes",v.length,!1,!1),new B.ev("Por ler",t.length,!1,!1)],y.x)
r=x.x?1:0
u=B.a([C.bd,B.vA(!1,32,0,new A.clu(x),r,u)],y.p)
if(s.length===0)u.push(new B.N(K.qL,B.f(!w?"Sem conversas para \xab"+C.f.B(x.w.a.a)+"\xbb.":"Leste tudo.",m,m,m,m,C.J,m,m),m))
for(x=this.c,q=0;q<s.length;++q){w=s[q]
r=w.b
p=E.cRL(w.w)
o=s[q]
n=o.r
if(n==null)n="Sem mensagens ainda."
u.push(new E.a5Z(new B.ch(r,52,w.d,!1,!0,m),r,p,n,m,o.x,F.FO,new A.clv(x,s,q),q===s.length-1,!1,!1,m))}return u},
$S:1524}
A.clr.prototype={
$1(d){return d.y},
$S:280}
A.cls.prototype={
$1(d){return C.f.v(d.b.toLowerCase(),this.a)},
$S:161}
A.clt.prototype={
$1(d){return d.x>0},
$S:161}
A.clu.prototype={
$1(d){var x=this.a
return x.p(new A.clp(x,d))},
$S:10}
A.clp.prototype={
$0(){return this.a.x=this.b===1},
$S:0}
A.clv.prototype={
$0(){var x=this.b[this.c]
return B.af(this.a).ai("/partner-messages/"+x.a,x,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cTy,A.cTx,A.clw,A.clz,A.clr,A.cls,A.clt,A.clu])
w(A.FF,B.dJ)
w(A.aMM,B.dA)
x(B.bQ,[A.clD,A.clC,A.cly,A.clB,A.clq,A.clp,A.clv])
x(B.cx,[A.clx,A.clA])})()
B.bE(b.typeUniverse,JSON.parse('{"FF":{"I":[],"e":[],"h":[]},"aMM":{"Y":["FF"]}}'))
var y=(function rtii(){var x=B.D
return{T:x("av<t<fv>>"),J:x("av<t<eI>>"),N:x("eI"),x:x("r<ev>"),s:x("r<c>"),p:x("r<e>"),F:x("t<eI>"),P:x("a4<c,@>"),w:x("dL"),h:x("a4<c,@>?"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.bLR=new B.N(I.vm,C.h3,null)
D.bBo=x([D.bLR],y.p)
D.aFG=new E.a4R(C.GD,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bCb=x([D.aFG],y.p)
D.bNy=new B.M2(C.a2Q,null)
D.bRa=new B.eG(0,null,0,0,null,null,D.bNy,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e83","d9H",()=>B.eo(new A.cTy(),null,!1,null,null,y.F))})()};
(a=>{a["Xt3nfKbnTrW0c0fCMD2XKYrnLxo="]=a.current})($__dart_deferred_initializers__);