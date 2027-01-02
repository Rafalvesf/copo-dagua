((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,I,K,A={cZu:function cZu(){},cZt:function cZt(){},
dKl(){return new A.Go(null)},
Go:function Go(d){this.a=d},
aOR:function aOR(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cqt:function cqt(d){this.a=d},
cqs:function cqs(){},
cqm:function cqm(){},
cqn:function cqn(){},
cqo:function cqo(d,e){this.a=d
this.b=e},
cqr:function cqr(){},
cqq:function cqq(d){this.a=d},
cqg:function cqg(d){this.a=d},
cqp:function cqp(d,e,f){this.a=d
this.b=e
this.c=f},
cqh:function cqh(){},
cqi:function cqi(d){this.a=d},
cqj:function cqj(){},
cqk:function cqk(d){this.a=d},
cqf:function cqf(d,e){this.a=d
this.b=e},
cql:function cql(d,e,f){this.a=d
this.b=e
this.c=f}},D,E,F,L
J=c[1]
B=c[0]
C=c[2]
G=c[183]
H=c[142]
I=c[306]
K=c[277]
A=a.updateHolder(c[37],A)
D=c[370]
E=c[81]
F=c[223]
L=c[120]
A.Go.prototype={
O(){return new A.aOR(new B.aK(C.at,$.ab()))}}
A.aOR.prototype={
ad(){this.aq()
this.w.ak(0,new A.cqt(this))},
m(){var x=this.w
x.a0$=$.ab()
x.X$=0
this.a8()},
t(d){var x,w,v,u=this,t=null,s=u.gP(),r=s.F($.dg4(),y.J),q=u.w,p=C.f.B(q.a.a)
s=s.F($.nS().$1(t),y.T)
s=s.gu(s)
if(s==null)s=C.p7
s=J.dx(s,new A.cqm())
x=B.W(s,s.$ti.i("z.E"))
C.e.c5(x,new A.cqn())
s=B.aN(d,C.aO,y.w).w
w=y.p
q=B.a([new G.wI(q,"Procurar conversa",!0,t),F.abj],w)
v=x.length
if(v!==0){v=v===1?C.e.gI(x).d+" espera a proposta":""+v+" clientes esperam a proposta"
C.e.n(q,B.a([C.a1,new H.UI(v,C.e.Y(B.a([C.e.gI(x).Q.c,B.d0D(C.e.gI(x).f)],y.s),", "),new A.cqo(x,d),C.vX,t)],w))}C.e.n(q,B.iJ(r,new A.cqp(u,p.toLowerCase(),d),new A.cqq(u),new A.cqr(),!1,!0,!1))
return B.cw(t,C.iZ,B.br(C.al,B.a([B.d9(q,t,new B.a_(20,s.r.b+20,20,140),t,!1,!1),D.bSo],w),C.x,C.au,t),!0,t)}}
var z=a.updateTypes([])
A.cZu.prototype={
$1(d){return this.aK3(d)},
aK3(d){var x=0,w=B.n(y.F),v,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:u=B.DI(d)
t=$.R().b
t===$&&B.b()
s=J
x=3
return B.d(t.S("conversations").am(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").U("partner_id",u).cL(0,"last_message_at",!1),$async$$1)
case 3:v=s.dC(f,new A.cZt(),y.N).bB(0)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:1535}
A.cZt.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="wedding_id",h="last_message_at"
y.P.a(d)
x=J.a7(d)
w=y.h.a(x.h(d,"events"))
v=w==null
u=B.y(v?j:J.i(w,"partner_name_1"))
t=B.y(v?j:J.i(w,"partner_name_2"))
if(u==null||u.length===0)s="Cliente"
else s=t==null||t.length===0?u:u+" & "+t
r=B.a1(x.h(d,"id"))
q=B.a1(x.h(d,i))
p=B.a1(x.h(d,"partner_id"))
o=B.a1(x.h(d,i))
n=B.dck(w,j)
m=B.y(x.h(d,"last_message"))
x=x.h(d,h)==null?j:B.dg(B.a1(x.h(d,h)))
l=B.y(v?j:J.i(w,"owner_id"))
k=B.vV(B.y(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new B.eO(r,s,o,n,q,p,m,x,0,l,L.cVo(k,B.cU(B.o(v==null?"":v))),C.iI)},
$S:1536}
A.cqt.prototype={
$0(){return this.a.p(new A.cqs())},
$S:0}
A.cqs.prototype={
$0(){},
$S:0}
A.cqm.prototype={
$1(d){return d.y===C.hY&&!d.ax},
$S:33}
A.cqn.prototype={
$2(d,e){return d.f.bk(0,e.f)},
$S:205}
A.cqo.prototype={
$0(){var x,w=this.a,v=this.b,u=y.X
if(w.length===1){x=C.e.gI(w)
w=C.e.gI(w)
u=B.ad(v).ah("/partner-requests/"+x.a,w,u)
w=u}else w=B.ad(v).ah("/partner-requests",null,u)
return w},
$S:0}
A.cqr.prototype={
$0(){return D.bCu},
$S:61}
A.cqq.prototype={
$2(d,e){return B.a([new B.jS("N\xe3o foi poss\xedvel carregar.",new A.cqg(this.a),null)],y.p)},
$S:306}
A.cqg.prototype={
$0(){return this.a.gP().ai($.dg4())},
$S:0}
A.cqp.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=E.duk(d,new A.cqh())
if(l.length===0)return D.bDh
x=this.b
w=x.length===0
if(w)v=l
else{u=B.a8(l).i("a4<1>")
v=B.W(new B.a4(l,new A.cqi(x),u),u.i("z.E"))}x=B.a8(v).i("a4<1>")
t=B.W(new B.a4(v,new A.cqj(),x),x.i("z.E"))
x=this.a
s=x.x?t:v
u=B.a([new B.e3("Clientes",v.length,!1,!1),new B.e3("Por ler",t.length,!1,!1)],y.x)
r=x.x?1:0
u=B.a([C.ba,B.oS(!1,32,0,new A.cqk(x),r,u)],y.p)
if(s.length===0)u.push(new B.M(K.r8,B.f(!w?"Sem conversas para \xab"+C.f.B(x.w.a.a)+"\xbb.":"Leste tudo.",m,m,m,m,C.J,m,m),m))
for(x=this.c,q=0;q<s.length;++q){w=s[q]
r=w.b
p=E.cXD(w.w)
o=s[q]
n=o.r
if(n==null)n="Sem mensagens ainda."
u.push(new E.a7a(new B.cm(r,52,w.d,!1,!0,m),r,p,n,m,o.x,F.Gs,new A.cql(x,s,q),q===s.length-1,!1,!1,m))}return u},
$S:1538}
A.cqh.prototype={
$1(d){return d.y},
$S:286}
A.cqi.prototype={
$1(d){return C.f.v(d.b.toLowerCase(),this.a)},
$S:204}
A.cqj.prototype={
$1(d){return d.x>0},
$S:204}
A.cqk.prototype={
$1(d){var x=this.a
return x.p(new A.cqf(x,d))},
$S:10}
A.cqf.prototype={
$0(){return this.a.x=this.b===1},
$S:0}
A.cql.prototype={
$0(){var x=this.b[this.c]
return B.ad(this.a).ah("/partner-messages/"+x.a,x,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.by,[A.cZu,A.cZt,A.cqm,A.cqp,A.cqh,A.cqi,A.cqj,A.cqk])
w(A.Go,B.dD)
w(A.aOR,B.dy)
x(B.bP,[A.cqt,A.cqs,A.cqo,A.cqr,A.cqg,A.cqf,A.cql])
x(B.cr,[A.cqn,A.cqq])})()
B.bA(b.typeUniverse,JSON.parse('{"Go":{"I":[],"e":[],"h":[]},"aOR":{"Z":["Go"]}}'))
var y=(function rtii(){var x=B.A
return{T:x("au<t<fB>>"),J:x("au<t<eO>>"),N:x("eO"),x:x("r<e3>"),s:x("r<c>"),p:x("r<e>"),F:x("t<eO>"),P:x("a3<c,@>"),w:x("dF"),h:x("a3<c,@>?"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.bN2=new B.M(I.vJ,C.hb,null)
D.bCu=x([D.bN2],y.p)
D.aGI=new E.a5U(C.Hm,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bDh=x([D.aGI],y.p)
D.bOM=new B.MT(C.a3R,null)
D.bSo=new B.ep(0,null,0,0,null,null,D.bOM,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"efu","dg4",()=>B.es(new A.cZu(),null,!1,null,null,y.F))})()};
(a=>{a["5eRSA9Dp7RHuHyS94cBeSrYFVAI="]=a.current})($__dart_deferred_initializers__);