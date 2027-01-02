((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,I,K,A={cYO:function cYO(){},cYN:function cYN(){},
dJF(){return new A.Gm(null)},
Gm:function Gm(d){this.a=d},
aOG:function aOG(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cq8:function cq8(d){this.a=d},
cq7:function cq7(){},
cq1:function cq1(){},
cq2:function cq2(){},
cq3:function cq3(d,e){this.a=d
this.b=e},
cq6:function cq6(){},
cq5:function cq5(d){this.a=d},
cpW:function cpW(d){this.a=d},
cq4:function cq4(d,e,f){this.a=d
this.b=e
this.c=f},
cpX:function cpX(){},
cpY:function cpY(d){this.a=d},
cpZ:function cpZ(){},
cq_:function cq_(d){this.a=d},
cpV:function cpV(d,e){this.a=d
this.b=e},
cq0:function cq0(d,e,f){this.a=d
this.b=e
this.c=f}},D,E,F,L
J=c[1]
B=c[0]
C=c[2]
G=c[183]
H=c[143]
I=c[305]
K=c[276]
A=a.updateHolder(c[37],A)
D=c[369]
E=c[80]
F=c[221]
L=c[121]
A.Gm.prototype={
O(){return new A.aOG(new B.aL(C.at,$.ab()))}}
A.aOG.prototype={
af(){this.aq()
this.w.ak(0,new A.cq8(this))},
m(){var x=this.w
x.a0$=$.ab()
x.X$=0
this.a8()},
t(d){var x,w,v,u=this,t=null,s=u.gP(),r=s.F($.dfo(),y.J),q=u.w,p=C.f.B(q.a.a)
s=s.F($.nS().$1(t),y.T)
s=s.gu(s)
if(s==null)s=C.p2
s=J.dw(s,new A.cq1())
x=B.W(s,s.$ti.i("z.E"))
C.e.c5(x,new A.cq2())
s=B.aN(d,C.aT,y.w).w
w=y.p
q=B.a([new G.wD(q,"Procurar conversa",!0,t),F.ab9],w)
v=x.length
if(v!==0){v=v===1?C.e.gI(x).d+" espera a proposta":""+v+" clientes esperam a proposta"
C.e.n(q,B.a([C.a0,new H.UF(v,C.e.a_(B.a([C.e.gI(x).Q.c,B.d_X(C.e.gI(x).f)],y.s),", "),new A.cq3(x,d),C.vT,t)],w))}C.e.n(q,B.iv(r,new A.cq4(u,p.toLowerCase(),d),new A.cq5(u),new A.cq6(),!1,!0,!1))
return B.cv(t,C.iX,B.bu(C.al,B.a([B.dc(q,t,new B.Z(20,s.r.b+20,20,140),t,!1,!1),D.bSg],w),C.x,C.av,t),!0,t)}}
var z=a.updateTypes([])
A.cYO.prototype={
$1(d){return this.aK_(d)},
aK_(d){var x=0,w=B.n(y.F),v,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:u=B.DH(d)
t=$.R().b
t===$&&B.b()
s=J
x=3
return B.d(t.S("conversations").an(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").U("partner_id",u).cP(0,"last_message_at",!1),$async$$1)
case 3:v=s.dC(f,new A.cYN(),y.N).bB(0)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:1533}
A.cYN.prototype={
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
n=B.dbE(w,j)
m=B.y(x.h(d,"last_message"))
x=x.h(d,h)==null?j:B.dg(B.a1(x.h(d,h)))
l=B.y(v?j:J.i(w,"owner_id"))
k=B.vP(B.y(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new B.eO(r,s,o,n,q,p,m,x,0,l,L.cUM(k,B.cV(B.p(v==null?"":v))),C.iG)},
$S:1534}
A.cq8.prototype={
$0(){return this.a.p(new A.cq7())},
$S:0}
A.cq7.prototype={
$0(){},
$S:0}
A.cq1.prototype={
$1(d){return d.y===C.hT&&!d.ax},
$S:33}
A.cq2.prototype={
$2(d,e){return d.f.bp(0,e.f)},
$S:177}
A.cq3.prototype={
$0(){var x,w=this.a,v=this.b,u=y.X
if(w.length===1){x=C.e.gI(w)
w=C.e.gI(w)
u=B.ad(v).ah("/partner-requests/"+x.a,w,u)
w=u}else w=B.ad(v).ah("/partner-requests",null,u)
return w},
$S:0}
A.cq6.prototype={
$0(){return D.bCk},
$S:61}
A.cq5.prototype={
$2(d,e){return B.a([new B.jR("N\xe3o foi poss\xedvel carregar.",new A.cpW(this.a),null)],y.p)},
$S:304}
A.cpW.prototype={
$0(){return this.a.gP().aj($.dfo())},
$S:0}
A.cq4.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=E.dtD(d,new A.cpX())
if(l.length===0)return D.bD7
x=this.b
w=x.length===0
if(w)v=l
else{u=B.a8(l).i("a5<1>")
v=B.W(new B.a5(l,new A.cpY(x),u),u.i("z.E"))}x=B.a8(v).i("a5<1>")
t=B.W(new B.a5(v,new A.cpZ(),x),x.i("z.E"))
x=this.a
s=x.x?t:v
u=B.a([new B.eb("Clientes",v.length,!1,!1),new B.eb("Por ler",t.length,!1,!1)],y.x)
r=x.x?1:0
u=B.a([C.bd,B.q4(!1,32,0,new A.cq_(x),r,u)],y.p)
if(s.length===0)u.push(new B.M(K.r2,B.f(!w?"Sem conversas para \xab"+C.f.B(x.w.a.a)+"\xbb.":"Leste tudo.",m,m,m,m,C.K,m,m),m))
for(x=this.c,q=0;q<s.length;++q){w=s[q]
r=w.b
p=E.cX0(w.w)
o=s[q]
n=o.r
if(n==null)n="Sem mensagens ainda."
u.push(new E.a77(new B.cn(r,52,w.d,!1,!0,m),r,p,n,m,o.x,F.Gp,new A.cq0(x,s,q),q===s.length-1,!1,!1,m))}return u},
$S:1536}
A.cpX.prototype={
$1(d){return d.y},
$S:284}
A.cpY.prototype={
$1(d){return C.f.v(d.b.toLowerCase(),this.a)},
$S:211}
A.cpZ.prototype={
$1(d){return d.x>0},
$S:211}
A.cq_.prototype={
$1(d){var x=this.a
return x.p(new A.cpV(x,d))},
$S:10}
A.cpV.prototype={
$0(){return this.a.x=this.b===1},
$S:0}
A.cq0.prototype={
$0(){var x=this.b[this.c]
return B.ad(this.a).ah("/partner-messages/"+x.a,x,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bA,[A.cYO,A.cYN,A.cq1,A.cq4,A.cpX,A.cpY,A.cpZ,A.cq_])
w(A.Gm,B.dD)
w(A.aOG,B.dx)
x(B.bQ,[A.cq8,A.cq7,A.cq3,A.cq6,A.cpW,A.cpV,A.cq0])
x(B.cs,[A.cq2,A.cq5])})()
B.bz(b.typeUniverse,JSON.parse('{"Gm":{"I":[],"e":[],"h":[]},"aOG":{"Y":["Gm"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("av<t<fz>>"),J:x("av<t<eO>>"),N:x("eO"),x:x("r<eb>"),s:x("r<c>"),p:x("r<e>"),F:x("t<eO>"),P:x("a3<c,@>"),w:x("dI"),h:x("a3<c,@>?"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.bMU=new B.M(I.vF,C.h8,null)
D.bCk=x([D.bMU],y.p)
D.aGz=new E.a5Q(C.Hj,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bD7=x([D.aGz],y.p)
D.bOD=new B.MR(C.a3J,null)
D.bSg=new B.ep(0,null,0,0,null,null,D.bOD,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eeK","dfo",()=>B.es(new A.cYO(),null,!1,null,null,y.F))})()};
(a=>{a["DnI2l1EYpAMgT4XQgRM77Wloxls="]=a.current})($__dart_deferred_initializers__);