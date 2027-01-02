((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,I,K,A={cZq:function cZq(){},cZp:function cZp(){},
dKh(){return new A.Go(null)},
Go:function Go(d){this.a=d},
aOR:function aOR(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cqp:function cqp(d){this.a=d},
cqo:function cqo(){},
cqi:function cqi(){},
cqj:function cqj(){},
cqk:function cqk(d,e){this.a=d
this.b=e},
cqn:function cqn(){},
cqm:function cqm(d){this.a=d},
cqc:function cqc(d){this.a=d},
cql:function cql(d,e,f){this.a=d
this.b=e
this.c=f},
cqd:function cqd(){},
cqe:function cqe(d){this.a=d},
cqf:function cqf(){},
cqg:function cqg(d){this.a=d},
cqb:function cqb(d,e){this.a=d
this.b=e},
cqh:function cqh(d,e,f){this.a=d
this.b=e
this.c=f}},D,E,F,L
J=c[1]
B=c[0]
C=c[2]
G=c[183]
H=c[143]
I=c[307]
K=c[278]
A=a.updateHolder(c[37],A)
D=c[371]
E=c[81]
F=c[223]
L=c[120]
A.Go.prototype={
O(){return new A.aOR(new B.aK(C.at,$.ab()))}}
A.aOR.prototype={
ad(){this.aq()
this.w.ak(0,new A.cqp(this))},
m(){var x=this.w
x.a0$=$.ab()
x.X$=0
this.a8()},
t(d){var x,w,v,u=this,t=null,s=u.gP(),r=s.F($.dg_(),y.J),q=u.w,p=C.f.B(q.a.a)
s=s.F($.nS().$1(t),y.T)
s=s.gu(s)
if(s==null)s=C.p7
s=J.dx(s,new A.cqi())
x=B.W(s,s.$ti.i("z.E"))
C.e.c5(x,new A.cqj())
s=B.aN(d,C.aR,y.w).w
w=y.p
q=B.a([new G.wH(q,"Procurar conversa",!0,t),F.abf],w)
v=x.length
if(v!==0){v=v===1?C.e.gI(x).d+" espera a proposta":""+v+" clientes esperam a proposta"
C.e.n(q,B.a([C.a1,new H.UH(v,C.e.Y(B.a([C.e.gI(x).Q.c,B.d0z(C.e.gI(x).f)],y.s),", "),new A.cqk(x,d),C.vW,t)],w))}C.e.n(q,B.iJ(r,new A.cql(u,p.toLowerCase(),d),new A.cqm(u),new A.cqn(),!1,!0,!1))
return B.cw(t,C.iZ,B.br(C.al,B.a([B.d9(q,t,new B.a_(20,s.r.b+20,20,140),t,!1,!1),D.bSn],w),C.x,C.au,t),!0,t)}}
var z=a.updateTypes([])
A.cZq.prototype={
$1(d){return this.aK3(d)},
aK3(d){var x=0,w=B.n(y.F),v,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:u=B.DJ(d)
t=$.R().b
t===$&&B.b()
s=J
x=3
return B.d(t.S("conversations").am(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").U("partner_id",u).cL(0,"last_message_at",!1),$async$$1)
case 3:v=s.dC(f,new A.cZp(),y.N).bB(0)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:1533}
A.cZp.prototype={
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
n=B.dcf(w,j)
m=B.y(x.h(d,"last_message"))
x=x.h(d,h)==null?j:B.dg(B.a1(x.h(d,h)))
l=B.y(v?j:J.i(w,"owner_id"))
k=B.vU(B.y(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new B.eO(r,s,o,n,q,p,m,x,0,l,L.cVk(k,B.cU(B.o(v==null?"":v))),C.iI)},
$S:1534}
A.cqp.prototype={
$0(){return this.a.p(new A.cqo())},
$S:0}
A.cqo.prototype={
$0(){},
$S:0}
A.cqi.prototype={
$1(d){return d.y===C.hW&&!d.ax},
$S:33}
A.cqj.prototype={
$2(d,e){return d.f.bk(0,e.f)},
$S:207}
A.cqk.prototype={
$0(){var x,w=this.a,v=this.b,u=y.X
if(w.length===1){x=C.e.gI(w)
w=C.e.gI(w)
u=B.ad(v).ai("/partner-requests/"+x.a,w,u)
w=u}else w=B.ad(v).ai("/partner-requests",null,u)
return w},
$S:0}
A.cqn.prototype={
$0(){return D.bCs},
$S:63}
A.cqm.prototype={
$2(d,e){return B.a([new B.jS("N\xe3o foi poss\xedvel carregar.",new A.cqc(this.a),null)],y.p)},
$S:308}
A.cqc.prototype={
$0(){return this.a.gP().ah($.dg_())},
$S:0}
A.cql.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=E.duf(d,new A.cqd())
if(l.length===0)return D.bDf
x=this.b
w=x.length===0
if(w)v=l
else{u=B.a8(l).i("a4<1>")
v=B.W(new B.a4(l,new A.cqe(x),u),u.i("z.E"))}x=B.a8(v).i("a4<1>")
t=B.W(new B.a4(v,new A.cqf(),x),x.i("z.E"))
x=this.a
s=x.x?t:v
u=B.a([new B.eb("Clientes",v.length,!1,!1),new B.eb("Por ler",t.length,!1,!1)],y.x)
r=x.x?1:0
u=B.a([C.bc,B.q6(!1,32,0,new A.cqg(x),r,u)],y.p)
if(s.length===0)u.push(new B.M(K.r6,B.f(!w?"Sem conversas para \xab"+C.f.B(x.w.a.a)+"\xbb.":"Leste tudo.",m,m,m,m,C.J,m,m),m))
for(x=this.c,q=0;q<s.length;++q){w=s[q]
r=w.b
p=E.cXz(w.w)
o=s[q]
n=o.r
if(n==null)n="Sem mensagens ainda."
u.push(new E.a7a(new B.cn(r,52,w.d,!1,!0,m),r,p,n,m,o.x,F.Gt,new A.cqh(x,s,q),q===s.length-1,!1,!1,m))}return u},
$S:1536}
A.cqd.prototype={
$1(d){return d.y},
$S:291}
A.cqe.prototype={
$1(d){return C.f.v(d.b.toLowerCase(),this.a)},
$S:193}
A.cqf.prototype={
$1(d){return d.x>0},
$S:193}
A.cqg.prototype={
$1(d){var x=this.a
return x.p(new A.cqb(x,d))},
$S:10}
A.cqb.prototype={
$0(){return this.a.x=this.b===1},
$S:0}
A.cqh.prototype={
$0(){var x=this.b[this.c]
return B.ad(this.a).ai("/partner-messages/"+x.a,x,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cZq,A.cZp,A.cqi,A.cql,A.cqd,A.cqe,A.cqf,A.cqg])
w(A.Go,B.dD)
w(A.aOR,B.dy)
x(B.bP,[A.cqp,A.cqo,A.cqk,A.cqn,A.cqc,A.cqb,A.cqh])
x(B.cr,[A.cqj,A.cqm])})()
B.bx(b.typeUniverse,JSON.parse('{"Go":{"I":[],"e":[],"h":[]},"aOR":{"Y":["Go"]}}'))
var y=(function rtii(){var x=B.A
return{T:x("au<t<fA>>"),J:x("au<t<eO>>"),N:x("eO"),x:x("r<eb>"),s:x("r<c>"),p:x("r<e>"),F:x("t<eO>"),P:x("a3<c,@>"),w:x("dJ"),h:x("a3<c,@>?"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.bN0=new B.M(I.vI,C.ha,null)
D.bCs=x([D.bN0],y.p)
D.aGF=new E.a5U(C.Hn,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bDf=x([D.aGF],y.p)
D.bOK=new B.MT(C.a3Q,null)
D.bSn=new B.ej(0,null,0,0,null,null,D.bOK,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"efq","dg_",()=>B.es(new A.cZq(),null,!1,null,null,y.F))})()};
(a=>{a["6D7wlSiR/kiuXfIh8NiJiEjVUXk="]=a.current})($__dart_deferred_initializers__);