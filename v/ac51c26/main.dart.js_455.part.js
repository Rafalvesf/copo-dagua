((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,I,K,A={cZb:function cZb(){},cZa:function cZa(){},
dK2(){return new A.Gn(null)},
Gn:function Gn(d){this.a=d},
aOP:function aOP(d){var _=this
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
G=c[181]
H=c[141]
I=c[303]
K=c[274]
A=a.updateHolder(c[37],A)
D=c[366]
E=c[80]
F=c[219]
L=c[119]
A.Gn.prototype={
O(){return new A.aOP(new B.aL(C.at,$.ab()))}}
A.aOP.prototype={
ad(){this.aq()
this.w.ak(0,new A.cqp(this))},
m(){var x=this.w
x.a0$=$.ab()
x.X$=0
this.a8()},
t(d){var x,w,v,u=this,t=null,s=u.gP(),r=s.F($.dfL(),y.J),q=u.w,p=C.f.B(q.a.a)
s=s.F($.nS().$1(t),y.T)
s=s.gu(s)
if(s==null)s=C.p5
s=J.dw(s,new A.cqi())
x=B.W(s,s.$ti.i("z.E"))
C.e.c5(x,new A.cqj())
s=B.aN(d,C.aT,y.w).w
w=y.p
q=B.a([new G.wE(q,"Procurar conversa",!0,t),F.ab9],w)
v=x.length
if(v!==0){v=v===1?C.e.gI(x).d+" espera a proposta":""+v+" clientes esperam a proposta"
C.e.n(q,B.a([C.a0,new H.UG(v,C.e.a_(B.a([C.e.gI(x).Q.c,B.d0k(C.e.gI(x).f)],y.s),", "),new A.cqk(x,d),C.vU,t)],w))}C.e.n(q,B.iv(r,new A.cql(u,p.toLowerCase(),d),new A.cqm(u),new A.cqn(),!1,!0,!1))
return B.cv(t,C.iX,B.bs(C.al,B.a([B.dc(q,t,new B.a0(20,s.r.b+20,20,140),t,!1,!1),D.bSg],w),C.x,C.au,t),!0,t)}}
var z=a.updateTypes([])
A.cZb.prototype={
$1(d){return this.aK1(d)},
aK1(d){var x=0,w=B.n(y.F),v,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:u=B.DI(d)
t=$.R().b
t===$&&B.b()
s=J
x=3
return B.d(t.S("conversations").al(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").U("partner_id",u).cP(0,"last_message_at",!1),$async$$1)
case 3:v=s.dC(f,new A.cZa(),y.N).bB(0)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:1533}
A.cZa.prototype={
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
n=B.dc0(w,j)
m=B.y(x.h(d,"last_message"))
x=x.h(d,h)==null?j:B.dg(B.a1(x.h(d,h)))
l=B.y(v?j:J.i(w,"owner_id"))
k=B.vP(B.y(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new B.eO(r,s,o,n,q,p,m,x,0,l,L.cV6(k,B.cV(B.p(v==null?"":v))),C.iG)},
$S:1534}
A.cqp.prototype={
$0(){return this.a.p(new A.cqo())},
$S:0}
A.cqo.prototype={
$0(){},
$S:0}
A.cqi.prototype={
$1(d){return d.y===C.hT&&!d.ax},
$S:33}
A.cqj.prototype={
$2(d,e){return d.f.bk(0,e.f)},
$S:170}
A.cqk.prototype={
$0(){var x,w=this.a,v=this.b,u=y.X
if(w.length===1){x=C.e.gI(w)
w=C.e.gI(w)
u=B.ad(v).ah("/partner-requests/"+x.a,w,u)
w=u}else w=B.ad(v).ah("/partner-requests",null,u)
return w},
$S:0}
A.cqn.prototype={
$0(){return D.bCk},
$S:61}
A.cqm.prototype={
$2(d,e){return B.a([new B.jR("N\xe3o foi poss\xedvel carregar.",new A.cqc(this.a),null)],y.p)},
$S:306}
A.cqc.prototype={
$0(){return this.a.gP().aj($.dfL())},
$S:0}
A.cql.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=E.du1(d,new A.cqd())
if(l.length===0)return D.bD7
x=this.b
w=x.length===0
if(w)v=l
else{u=B.a8(l).i("a5<1>")
v=B.W(new B.a5(l,new A.cqe(x),u),u.i("z.E"))}x=B.a8(v).i("a5<1>")
t=B.W(new B.a5(v,new A.cqf(),x),x.i("z.E"))
x=this.a
s=x.x?t:v
u=B.a([new B.eb("Clientes",v.length,!1,!1),new B.eb("Por ler",t.length,!1,!1)],y.x)
r=x.x?1:0
u=B.a([C.be,B.q5(!1,32,0,new A.cqg(x),r,u)],y.p)
if(s.length===0)u.push(new B.M(K.r4,B.f(!w?"Sem conversas para \xab"+C.f.B(x.w.a.a)+"\xbb.":"Leste tudo.",m,m,m,m,C.K,m,m),m))
for(x=this.c,q=0;q<s.length;++q){w=s[q]
r=w.b
p=E.cXl(w.w)
o=s[q]
n=o.r
if(n==null)n="Sem mensagens ainda."
u.push(new E.a79(new B.co(r,52,w.d,!1,!0,m),r,p,n,m,o.x,F.Gp,new A.cqh(x,s,q),q===s.length-1,!1,!1,m))}return u},
$S:1536}
A.cqd.prototype={
$1(d){return d.y},
$S:286}
A.cqe.prototype={
$1(d){return C.f.v(d.b.toLowerCase(),this.a)},
$S:211}
A.cqf.prototype={
$1(d){return d.x>0},
$S:211}
A.cqg.prototype={
$1(d){var x=this.a
return x.p(new A.cqb(x,d))},
$S:10}
A.cqb.prototype={
$0(){return this.a.x=this.b===1},
$S:0}
A.cqh.prototype={
$0(){var x=this.b[this.c]
return B.ad(this.a).ah("/partner-messages/"+x.a,x,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cZb,A.cZa,A.cqi,A.cql,A.cqd,A.cqe,A.cqf,A.cqg])
w(A.Gn,B.dD)
w(A.aOP,B.dx)
x(B.bQ,[A.cqp,A.cqo,A.cqk,A.cqn,A.cqc,A.cqb,A.cqh])
x(B.cs,[A.cqj,A.cqm])})()
B.bB(b.typeUniverse,JSON.parse('{"Gn":{"I":[],"e":[],"h":[]},"aOP":{"Y":["Gn"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("av<t<fz>>"),J:x("av<t<eO>>"),N:x("eO"),x:x("r<eb>"),s:x("r<c>"),p:x("r<e>"),F:x("t<eO>"),P:x("a3<c,@>"),w:x("dJ"),h:x("a3<c,@>?"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.bMU=new B.M(I.vG,C.h9,null)
D.bCk=x([D.bMU],y.p)
D.aGz=new E.a5S(C.Hj,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bD7=x([D.aGz],y.p)
D.bOD=new B.MR(C.a3J,null)
D.bSg=new B.ep(0,null,0,0,null,null,D.bOD,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ef8","dfL",()=>B.es(new A.cZb(),null,!1,null,null,y.F))})()};
(a=>{a["rnwGFTNjhD2z03yxJ2MdE7CVGdQ="]=a.current})($__dart_deferred_initializers__);