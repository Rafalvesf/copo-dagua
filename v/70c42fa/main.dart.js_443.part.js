((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,I,K,A={cTg:function cTg(){},cTf:function cTf(){},
dD6(){return new A.FD(null)},
FD:function FD(d){this.a=d},
aMG:function aMG(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
clp:function clp(d){this.a=d},
clo:function clo(){},
cli:function cli(){},
clj:function clj(){},
clk:function clk(d,e){this.a=d
this.b=e},
cln:function cln(){},
clm:function clm(d){this.a=d},
clc:function clc(d){this.a=d},
cll:function cll(d,e,f){this.a=d
this.b=e
this.c=f},
cld:function cld(){},
cle:function cle(d){this.a=d},
clf:function clf(){},
clg:function clg(d){this.a=d},
clb:function clb(d,e){this.a=d
this.b=e},
clh:function clh(d,e,f){this.a=d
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
D=c[352]
E=c[78]
F=c[211]
L=c[117]
A.FD.prototype={
P(){return new A.aMG(new B.aJ(C.at,$.ab()))}}
A.aMG.prototype={
af(){this.ar()
this.w.am(0,new A.clp(this))},
m(){var x=this.w
x.a0$=$.ab()
x.X$=0
this.a8()},
t(d){var x,w,v,u=this,t=null,s=u.gR(),r=s.F($.d9o(),y.J),q=u.w,p=C.f.B(q.a.a)
s=s.F($.nD().$1(t),y.T)
s=s.gu(s)
if(s==null)s=C.oO
s=J.dG(s,new A.cli())
x=B.W(s,s.$ti.i("z.E"))
C.e.ci(x,new A.clj())
s=B.aO(d,C.aU,y.w).w
w=y.p
q=B.a([new G.yI(q,"Procurar conversa",!0,t),F.aal],w)
v=x.length
if(v!==0){v=v===1?C.e.gI(x).d+" espera a proposta":""+v+" clientes esperam a proposta"
C.e.n(q,B.a([C.a_,new H.TS(v,C.e.Z(B.a([C.e.gI(x).Q.c,B.cVp(C.e.gI(x).f)],y.s),", "),new A.clk(x,d),C.vy,t)],w))}C.e.n(q,B.i8(r,new A.cll(u,p.toLowerCase(),d),new A.clm(u),new A.cln(),!1,!0,!1))
return B.cq(t,C.iU,B.bu(C.an,B.a([B.d6(q,t,new B.Z(20,s.r.b+20,20,140),t,!1,!1),D.bQS],w),C.x,C.ax,t),!0,t)}}
var z=a.updateTypes([])
A.cTg.prototype={
$1(d){return this.aHS(d)},
aHS(d){var x=0,w=B.n(y.F),v,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:u=B.D2(d)
t=$.Q().b
t===$&&B.b()
s=J
x=3
return B.d(t.S("conversations").ak(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").U("partner_id",u).cJ(0,"last_message_at",!1),$async$$1)
case 3:v=s.dw(f,new A.cTf(),y.N).bz(0)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:1517}
A.cTf.prototype={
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
n=B.d5O(w,j)
m=B.y(x.h(d,"last_message"))
x=x.h(d,h)==null?j:B.de(B.a_(x.h(d,h)))
l=B.y(v?j:J.i(w,"owner_id"))
k=B.vi(B.y(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new B.eH(r,s,o,n,q,p,m,x,0,l,L.cPe(k,B.cS(B.p(v==null?"":v))),C.iE)},
$S:1518}
A.clp.prototype={
$0(){return this.a.p(new A.clo())},
$S:0}
A.clo.prototype={
$0(){},
$S:0}
A.cli.prototype={
$1(d){return d.y===C.hR&&!d.ax},
$S:29}
A.clj.prototype={
$2(d,e){return d.f.bv(0,e.f)},
$S:188}
A.clk.prototype={
$0(){var x,w=this.a,v=this.b,u=y.X
if(w.length===1){x=C.e.gI(w)
w=C.e.gI(w)
u=B.af(v).ai("/partner-requests/"+x.a,w,u)
w=u}else w=B.af(v).ai("/partner-requests",null,u)
return w},
$S:0}
A.cln.prototype={
$0(){return D.bB7},
$S:63}
A.clm.prototype={
$2(d,e){return B.a([new B.jj("N\xe3o foi poss\xedvel carregar.",new A.clc(this.a),null)],y.p)},
$S:294}
A.clc.prototype={
$0(){return this.a.gR().ah($.d9o())},
$S:0}
A.cll.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=E.dnm(d,new A.cld())
if(l.length===0)return D.bBV
x=this.b
w=x.length===0
if(w)v=l
else{u=B.a8(l).i("a6<1>")
v=B.W(new B.a6(l,new A.cle(x),u),u.i("z.E"))}x=B.a8(v).i("a6<1>")
t=B.W(new B.a6(v,new A.clf(),x),x.i("z.E"))
x=this.a
s=x.x?t:v
u=B.a([new B.eP("Clientes",v.length),new B.eP("Por ler",t.length)],y.x)
r=x.x?1:0
r=B.a([C.bg,new B.ox(u,r,new A.clg(x),0,!1,m)],y.p)
if(s.length===0)r.push(new B.N(K.qJ,B.f(!w?"Sem conversas para \xab"+C.f.B(x.w.a.a)+"\xbb.":"Leste tudo.",m,m,m,m,C.J,m,m),m))
for(x=this.c,q=0;q<s.length;++q){w=s[q]
u=w.b
p=E.cRt(w.w)
o=s[q]
n=o.r
if(n==null)n="Sem mensagens ainda."
r.push(new E.a5U(new B.cf(u,52,w.d,!1,!0,m),u,p,n,m,o.x,F.FM,new A.clh(x,s,q),q===s.length-1,!1,!1,m))}return r},
$S:1520}
A.cld.prototype={
$1(d){return d.y},
$S:275}
A.cle.prototype={
$1(d){return C.f.v(d.b.toLowerCase(),this.a)},
$S:182}
A.clf.prototype={
$1(d){return d.x>0},
$S:182}
A.clg.prototype={
$1(d){var x=this.a
return x.p(new A.clb(x,d))},
$S:11}
A.clb.prototype={
$0(){return this.a.x=this.b===1},
$S:0}
A.clh.prototype={
$0(){var x=this.b[this.c]
return B.af(this.a).ai("/partner-messages/"+x.a,x,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cTg,A.cTf,A.cli,A.cll,A.cld,A.cle,A.clf,A.clg])
w(A.FD,B.dI)
w(A.aMG,B.dA)
x(B.bQ,[A.clp,A.clo,A.clk,A.cln,A.clc,A.clb,A.clh])
x(B.cy,[A.clj,A.clm])})()
B.bD(b.typeUniverse,JSON.parse('{"FD":{"I":[],"e":[],"h":[]},"aMG":{"Y":["FD"]}}'))
var y=(function rtii(){var x=B.D
return{T:x("av<t<fv>>"),J:x("av<t<eH>>"),N:x("eH"),x:x("r<eP>"),s:x("r<c>"),p:x("r<e>"),F:x("t<eH>"),P:x("a4<c,@>"),w:x("dK"),h:x("a4<c,@>?"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.bLy=new B.N(I.vj,C.h3,null)
D.bB7=x([D.bLy],y.p)
D.aFr=new E.a4N(C.GA,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bBV=x([D.aFr],y.p)
D.bNf=new B.M0(C.a2L,null)
D.bQS=new B.eA(0,null,0,0,null,null,D.bNf,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e7I","d9o",()=>B.en(new A.cTg(),null,!1,null,null,y.F))})()};
(a=>{a["/S+7lQigjTeGZLl7ozr6VIXxV3I="]=a.current})($__dart_deferred_initializers__);