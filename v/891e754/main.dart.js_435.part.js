((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,I,K,A={cTy:function cTy(){},cTx:function cTx(){},
dDp(){return new A.FF(null)},
FF:function FF(d){this.a=d},
aMI:function aMI(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
clx:function clx(d){this.a=d},
clw:function clw(){},
clq:function clq(){},
clr:function clr(){},
cls:function cls(d,e){this.a=d
this.b=e},
clv:function clv(){},
clu:function clu(d){this.a=d},
clk:function clk(d){this.a=d},
clt:function clt(d,e,f){this.a=d
this.b=e
this.c=f},
cll:function cll(){},
clm:function clm(d){this.a=d},
cln:function cln(){},
clo:function clo(d){this.a=d},
clj:function clj(d,e){this.a=d
this.b=e},
clp:function clp(d,e,f){this.a=d
this.b=e
this.c=f}},D,E,F,L
J=c[1]
B=c[0]
C=c[2]
G=c[171]
H=c[135]
I=c[288]
K=c[263]
A=a.updateHolder(c[37],A)
D=c[349]
E=c[78]
F=c[210]
L=c[116]
A.FF.prototype={
R(){return new A.aMI(new B.aJ(C.at,$.ac()))}}
A.aMI.prototype={
af(){this.ar()
this.w.am(0,new A.clx(this))},
m(){var x=this.w
x.a0$=$.ac()
x.X$=0
this.a8()},
t(d){var x,w,v,u=this,t=null,s=u.gP(),r=s.F($.d9F(),y.J),q=u.w,p=C.f.B(q.a.a)
s=s.F($.nD().$1(t),y.T)
s=s.gu(s)
if(s==null)s=C.oN
s=J.dM(s,new A.clq())
x=B.W(s,s.$ti.i("z.E"))
C.e.c5(x,new A.clr())
s=B.aP(d,C.aU,y.w).w
w=y.p
q=B.a([new G.yI(q,"Procurar conversa",!0,t),F.aak],w)
v=x.length
if(v!==0){v=v===1?C.e.gI(x).d+" espera a proposta":""+v+" clientes esperam a proposta"
C.e.n(q,B.a([C.a_,new H.TW(v,C.e.Y(B.a([C.e.gI(x).Q.c,B.aY3(C.e.gI(x).f)],y.s),", "),new A.cls(x,d),C.vA,t)],w))}C.e.n(q,B.i9(r,new A.clt(u,p.toLowerCase(),d),new A.clu(u),new A.clv(),!1,!0,!1))
return B.cs(t,C.iU,B.bv(C.an,B.a([B.d7(q,t,new B.Y(20,s.r.b+20,20,140),t,!1,!1),D.bQX],w),C.x,C.ax,t),!0,t)}}
var z=a.updateTypes([])
A.cTy.prototype={
$1(d){return this.aHT(d)},
aHT(d){var x=0,w=B.n(y.F),v,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:u=B.D4(d)
t=$.Q().b
t===$&&B.b()
s=J
x=3
return B.d(t.S("conversations").aj(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").U("partner_id",u).cJ(0,"last_message_at",!1),$async$$1)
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
n=B.d64(w,j)
m=B.y(x.h(d,"last_message"))
x=x.h(d,h)==null?j:B.d6(B.a_(x.h(d,h)))
l=B.y(v?j:J.i(w,"owner_id"))
k=B.vi(B.y(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new B.eH(r,s,o,n,q,p,m,x,0,l,L.cPu(k,B.cR(B.o(v==null?"":v))),C.iF)},
$S:1522}
A.clx.prototype={
$0(){return this.a.p(new A.clw())},
$S:0}
A.clw.prototype={
$0(){},
$S:0}
A.clq.prototype={
$1(d){return d.y===C.fM&&!d.ax},
$S:27}
A.clr.prototype={
$2(d,e){return d.f.bp(0,e.f)},
$S:105}
A.cls.prototype={
$0(){var x,w=this.a,v=this.b,u=y.X
if(w.length===1){x=C.e.gI(w)
w=C.e.gI(w)
u=B.ad(v).ag("/partner-requests/"+x.a,w,u)
w=u}else w=B.ad(v).ag("/partner-requests",null,u)
return w},
$S:0}
A.clv.prototype={
$0(){return D.bBc},
$S:65}
A.clu.prototype={
$2(d,e){return B.a([new B.jj("N\xe3o foi poss\xedvel carregar.",new A.clk(this.a),null)],y.p)},
$S:294}
A.clk.prototype={
$0(){return this.a.gP().ai($.d9F())},
$S:0}
A.clt.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=E.dnE(d,new A.cll())
if(l.length===0)return D.bC_
x=this.b
w=x.length===0
if(w)v=l
else{u=B.a8(l).i("a6<1>")
v=B.W(new B.a6(l,new A.clm(x),u),u.i("z.E"))}x=B.a8(v).i("a6<1>")
t=B.W(new B.a6(v,new A.cln(),x),x.i("z.E"))
x=this.a
s=x.x?t:v
u=B.a([new B.ey("Clientes",v.length),new B.ey("Por ler",t.length)],y.x)
r=x.x?1:0
r=B.a([C.b9,new B.nW(u,r,new A.clo(x),0,!1,m)],y.p)
if(s.length===0)r.push(new B.N(K.qI,B.f(!w?"Sem conversas para \xab"+C.f.B(x.w.a.a)+"\xbb.":"Leste tudo.",m,m,m,m,C.J,m,m),m))
for(x=this.c,q=0;q<s.length;++q){w=s[q]
u=w.b
p=E.cRJ(w.w)
o=s[q]
n=o.r
if(n==null)n="Sem mensagens ainda."
r.push(new E.a5V(new B.ce(u,52,w.d,!1,!0,m),u,p,n,m,o.x,F.FL,new A.clp(x,s,q),q===s.length-1,!1,!1,m))}return r},
$S:1524}
A.cll.prototype={
$1(d){return d.y},
$S:279}
A.clm.prototype={
$1(d){return C.f.v(d.b.toLowerCase(),this.a)},
$S:173}
A.cln.prototype={
$1(d){return d.x>0},
$S:173}
A.clo.prototype={
$1(d){var x=this.a
return x.p(new A.clj(x,d))},
$S:11}
A.clj.prototype={
$0(){return this.a.x=this.b===1},
$S:0}
A.clp.prototype={
$0(){var x=this.b[this.c]
return B.ad(this.a).ag("/partner-messages/"+x.a,x,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bA,[A.cTy,A.cTx,A.clq,A.clt,A.cll,A.clm,A.cln,A.clo])
w(A.FF,B.dH)
w(A.aMI,B.dB)
x(B.bQ,[A.clx,A.clw,A.cls,A.clv,A.clk,A.clj,A.clp])
x(B.cC,[A.clr,A.clu])})()
B.bD(b.typeUniverse,JSON.parse('{"FF":{"I":[],"e":[],"h":[]},"aMI":{"Z":["FF"]}}'))
var y=(function rtii(){var x=B.D
return{T:x("au<t<fv>>"),J:x("au<t<eH>>"),N:x("eH"),x:x("r<ey>"),s:x("r<c>"),p:x("r<e>"),F:x("t<eH>"),P:x("a5<c,@>"),w:x("dJ"),h:x("a5<c,@>?"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.bLD=new B.N(I.vk,C.h7,null)
D.bBc=x([D.bLD],y.p)
D.aFx=new E.a4O(C.GB,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bC_=x([D.aFx],y.p)
D.bNj=new B.M3(C.a2L,null)
D.bQX=new B.eB(0,null,0,0,null,null,D.bNj,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e83","d9F",()=>B.ej(new A.cTy(),null,!1,null,null,y.F))})()};
(a=>{a["znqyagGkYZGMGuCmkEbwzk56cjo="]=a.current})($__dart_deferred_initializers__);