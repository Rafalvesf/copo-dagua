((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,I,K,A={cTv:function cTv(){},cTu:function cTu(){},
dDn(){return new A.FF(null)},
FF:function FF(d){this.a=d},
aMJ:function aMJ(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
clA:function clA(d){this.a=d},
clz:function clz(){},
clt:function clt(){},
clu:function clu(){},
clv:function clv(d,e){this.a=d
this.b=e},
cly:function cly(){},
clx:function clx(d){this.a=d},
cln:function cln(d){this.a=d},
clw:function clw(d,e,f){this.a=d
this.b=e
this.c=f},
clo:function clo(){},
clp:function clp(d){this.a=d},
clq:function clq(){},
clr:function clr(d){this.a=d},
clm:function clm(d,e){this.a=d
this.b=e},
cls:function cls(d,e,f){this.a=d
this.b=e
this.c=f}},D,E,F,L
J=c[1]
B=c[0]
C=c[2]
G=c[172]
H=c[136]
I=c[291]
K=c[266]
A=a.updateHolder(c[37],A)
D=c[351]
E=c[78]
F=c[211]
L=c[117]
A.FF.prototype={
O(){return new A.aMJ(new B.aJ(C.at,$.ab()))}}
A.aMJ.prototype={
af(){this.ar()
this.w.al(0,new A.clA(this))},
m(){var x=this.w
x.a_$=$.ab()
x.X$=0
this.a9()},
t(d){var x,w,v,u=this,t=null,s=u.gR(),r=s.F($.d9D(),y.J),q=u.w,p=C.f.B(q.a.a)
s=s.F($.nE().$1(t),y.T)
s=s.gu(s)
if(s==null)s=C.oO
s=J.dH(s,new A.clt())
x=B.W(s,s.$ti.i("z.E"))
C.e.ci(x,new A.clu())
s=B.aO(d,C.aU,y.w).w
w=y.p
q=B.a([new G.yJ(q,"Procurar conversa",!0,t),F.aam],w)
v=x.length
if(v!==0){v=v===1?C.e.gI(x).d+" espera a proposta":""+v+" clientes esperam a proposta"
C.e.n(q,B.a([C.a_,new H.TU(v,C.e.Y(B.a([C.e.gI(x).Q.c,B.cVE(C.e.gI(x).f)],y.s),", "),new A.clv(x,d),C.vy,t)],w))}C.e.n(q,B.i8(r,new A.clw(u,p.toLowerCase(),d),new A.clx(u),new A.cly(),!1,!0,!1))
return B.cq(t,C.iT,B.bu(C.an,B.a([B.d7(q,t,new B.Z(20,s.r.b+20,20,140),t,!1,!1),D.bQZ],w),C.x,C.ay,t),!0,t)}}
var z=a.updateTypes([])
A.cTv.prototype={
$1(d){return this.aHS(d)},
aHS(d){var x=0,w=B.n(y.F),v,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:u=B.D3(d)
t=$.Q().b
t===$&&B.b()
s=J
x=3
return B.d(t.S("conversations").ak(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").U("partner_id",u).cJ(0,"last_message_at",!1),$async$$1)
case 3:v=s.dx(f,new A.cTu(),y.N).bz(0)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:1520}
A.cTu.prototype={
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
n=B.d62(w,j)
m=B.y(x.h(d,"last_message"))
x=x.h(d,h)==null?j:B.de(B.a_(x.h(d,h)))
l=B.y(v?j:J.i(w,"owner_id"))
k=B.vj(B.y(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new B.eI(r,s,o,n,q,p,m,x,0,l,L.cPt(k,B.cS(B.p(v==null?"":v))),C.iD)},
$S:1521}
A.clA.prototype={
$0(){return this.a.p(new A.clz())},
$S:0}
A.clz.prototype={
$0(){},
$S:0}
A.clt.prototype={
$1(d){return d.y===C.hQ&&!d.ax},
$S:32}
A.clu.prototype={
$2(d,e){return d.f.bv(0,e.f)},
$S:197}
A.clv.prototype={
$0(){var x,w=this.a,v=this.b,u=y.X
if(w.length===1){x=C.e.gI(w)
w=C.e.gI(w)
u=B.af(v).ai("/partner-requests/"+x.a,w,u)
w=u}else w=B.af(v).ai("/partner-requests",null,u)
return w},
$S:0}
A.cly.prototype={
$0(){return D.bBd},
$S:61}
A.clx.prototype={
$2(d,e){return B.a([new B.jl("N\xe3o foi poss\xedvel carregar.",new A.cln(this.a),null)],y.p)},
$S:294}
A.cln.prototype={
$0(){return this.a.gR().ah($.d9D())},
$S:0}
A.clw.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=E.dnD(d,new A.clo())
if(l.length===0)return D.bC0
x=this.b
w=x.length===0
if(w)v=l
else{u=B.a8(l).i("a6<1>")
v=B.W(new B.a6(l,new A.clp(x),u),u.i("z.E"))}x=B.a8(v).i("a6<1>")
t=B.W(new B.a6(v,new A.clq(),x),x.i("z.E"))
x=this.a
s=x.x?t:v
u=B.a([new B.ev("Clientes",v.length),new B.ev("Por ler",t.length)],y.x)
r=x.x?1:0
r=B.a([C.bd,new B.nX(u,r,new A.clr(x),0,!1,m)],y.p)
if(s.length===0)r.push(new B.N(K.qK,B.f(!w?"Sem conversas para \xab"+C.f.B(x.w.a.a)+"\xbb.":"Leste tudo.",m,m,m,m,C.J,m,m),m))
for(x=this.c,q=0;q<s.length;++q){w=s[q]
u=w.b
p=E.cRI(w.w)
o=s[q]
n=o.r
if(n==null)n="Sem mensagens ainda."
r.push(new E.a5Y(new B.ch(u,52,w.d,!1,!0,m),u,p,n,m,o.x,F.FN,new A.cls(x,s,q),q===s.length-1,!1,!1,m))}return r},
$S:1523}
A.clo.prototype={
$1(d){return d.y},
$S:275}
A.clp.prototype={
$1(d){return C.f.v(d.b.toLowerCase(),this.a)},
$S:164}
A.clq.prototype={
$1(d){return d.x>0},
$S:164}
A.clr.prototype={
$1(d){var x=this.a
return x.p(new A.clm(x,d))},
$S:10}
A.clm.prototype={
$0(){return this.a.x=this.b===1},
$S:0}
A.cls.prototype={
$0(){var x=this.b[this.c]
return B.af(this.a).ai("/partner-messages/"+x.a,x,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cTv,A.cTu,A.clt,A.clw,A.clo,A.clp,A.clq,A.clr])
w(A.FF,B.dJ)
w(A.aMJ,B.dA)
x(B.bQ,[A.clA,A.clz,A.clv,A.cly,A.cln,A.clm,A.cls])
x(B.cy,[A.clu,A.clx])})()
B.bD(b.typeUniverse,JSON.parse('{"FF":{"I":[],"e":[],"h":[]},"aMJ":{"Y":["FF"]}}'))
var y=(function rtii(){var x=B.D
return{T:x("av<t<fv>>"),J:x("av<t<eI>>"),N:x("eI"),x:x("r<ev>"),s:x("r<c>"),p:x("r<e>"),F:x("t<eI>"),P:x("a4<c,@>"),w:x("dL"),h:x("a4<c,@>?"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.bLF=new B.N(I.vk,C.h3,null)
D.bBd=x([D.bLF],y.p)
D.aFx=new E.a4R(C.GC,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bC0=x([D.aFx],y.p)
D.bNm=new B.M1(C.a2M,null)
D.bQZ=new B.eG(0,null,0,0,null,null,D.bNm,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e7Z","d9D",()=>B.eo(new A.cTv(),null,!1,null,null,y.F))})()};
(a=>{a["XwBj9JwrX2lwxHBcXfXeIuZmIZw="]=a.current})($__dart_deferred_initializers__);