((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,I,K,A={cTp:function cTp(){},cTo:function cTo(){},
dDf(){return new A.FE(null)},
FE:function FE(d){this.a=d},
aMJ:function aMJ(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
clu:function clu(d){this.a=d},
clt:function clt(){},
cln:function cln(){},
clo:function clo(){},
clp:function clp(d,e){this.a=d
this.b=e},
cls:function cls(){},
clr:function clr(d){this.a=d},
clh:function clh(d){this.a=d},
clq:function clq(d,e,f){this.a=d
this.b=e
this.c=f},
cli:function cli(){},
clj:function clj(d){this.a=d},
clk:function clk(){},
cll:function cll(d){this.a=d},
clg:function clg(d,e){this.a=d
this.b=e},
clm:function clm(d,e,f){this.a=d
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
A.FE.prototype={
O(){return new A.aMJ(new B.aJ(C.at,$.ab()))}}
A.aMJ.prototype={
af(){this.ar()
this.w.am(0,new A.clu(this))},
m(){var x=this.w
x.a0$=$.ab()
x.X$=0
this.a8()},
t(d){var x,w,v,u=this,t=null,s=u.gR(),r=s.F($.d9x(),y.J),q=u.w,p=C.f.B(q.a.a)
s=s.F($.nE().$1(t),y.T)
s=s.gu(s)
if(s==null)s=C.oO
s=J.dG(s,new A.cln())
x=B.W(s,s.$ti.i("z.E"))
C.e.ci(x,new A.clo())
s=B.aO(d,C.aU,y.w).w
w=y.p
q=B.a([new G.yJ(q,"Procurar conversa",!0,t),F.aal],w)
v=x.length
if(v!==0){v=v===1?C.e.gI(x).d+" espera a proposta":""+v+" clientes esperam a proposta"
C.e.n(q,B.a([C.a_,new H.TT(v,C.e.Z(B.a([C.e.gI(x).Q.c,B.cVy(C.e.gI(x).f)],y.s),", "),new A.clp(x,d),C.vA,t)],w))}C.e.n(q,B.i8(r,new A.clq(u,p.toLowerCase(),d),new A.clr(u),new A.cls(),!1,!0,!1))
return B.cq(t,C.iU,B.bu(C.an,B.a([B.d6(q,t,new B.Z(20,s.r.b+20,20,140),t,!1,!1),D.bQU],w),C.x,C.ax,t),!0,t)}}
var z=a.updateTypes([])
A.cTp.prototype={
$1(d){return this.aHT(d)},
aHT(d){var x=0,w=B.n(y.F),v,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:u=B.D3(d)
t=$.Q().b
t===$&&B.b()
s=J
x=3
return B.d(t.S("conversations").ak(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").U("partner_id",u).cJ(0,"last_message_at",!1),$async$$1)
case 3:v=s.dx(f,new A.cTo(),y.N).bz(0)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:1517}
A.cTo.prototype={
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
n=B.d5X(w,j)
m=B.y(x.h(d,"last_message"))
x=x.h(d,h)==null?j:B.de(B.a_(x.h(d,h)))
l=B.y(v?j:J.i(w,"owner_id"))
k=B.vj(B.y(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new B.eH(r,s,o,n,q,p,m,x,0,l,L.cPn(k,B.cS(B.p(v==null?"":v))),C.iE)},
$S:1518}
A.clu.prototype={
$0(){return this.a.p(new A.clt())},
$S:0}
A.clt.prototype={
$0(){},
$S:0}
A.cln.prototype={
$1(d){return d.y===C.hR&&!d.ax},
$S:32}
A.clo.prototype={
$2(d,e){return d.f.bv(0,e.f)},
$S:188}
A.clp.prototype={
$0(){var x,w=this.a,v=this.b,u=y.X
if(w.length===1){x=C.e.gI(w)
w=C.e.gI(w)
u=B.af(v).ai("/partner-requests/"+x.a,w,u)
w=u}else w=B.af(v).ai("/partner-requests",null,u)
return w},
$S:0}
A.cls.prototype={
$0(){return D.bB9},
$S:64}
A.clr.prototype={
$2(d,e){return B.a([new B.jj("N\xe3o foi poss\xedvel carregar.",new A.clh(this.a),null)],y.p)},
$S:294}
A.clh.prototype={
$0(){return this.a.gR().ah($.d9x())},
$S:0}
A.clq.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=E.dnv(d,new A.cli())
if(l.length===0)return D.bBX
x=this.b
w=x.length===0
if(w)v=l
else{u=B.a8(l).i("a6<1>")
v=B.W(new B.a6(l,new A.clj(x),u),u.i("z.E"))}x=B.a8(v).i("a6<1>")
t=B.W(new B.a6(v,new A.clk(),x),x.i("z.E"))
x=this.a
s=x.x?t:v
u=B.a([new B.eP("Clientes",v.length),new B.eP("Por ler",t.length)],y.x)
r=x.x?1:0
r=B.a([C.bc,new B.ox(u,r,new A.cll(x),0,!1,m)],y.p)
if(s.length===0)r.push(new B.N(K.qK,B.f(!w?"Sem conversas para \xab"+C.f.B(x.w.a.a)+"\xbb.":"Leste tudo.",m,m,m,m,C.J,m,m),m))
for(x=this.c,q=0;q<s.length;++q){w=s[q]
u=w.b
p=E.cRC(w.w)
o=s[q]
n=o.r
if(n==null)n="Sem mensagens ainda."
r.push(new E.a5W(new B.cf(u,52,w.d,!1,!0,m),u,p,n,m,o.x,F.FN,new A.clm(x,s,q),q===s.length-1,!1,!1,m))}return r},
$S:1520}
A.cli.prototype={
$1(d){return d.y},
$S:275}
A.clj.prototype={
$1(d){return C.f.v(d.b.toLowerCase(),this.a)},
$S:182}
A.clk.prototype={
$1(d){return d.x>0},
$S:182}
A.cll.prototype={
$1(d){var x=this.a
return x.p(new A.clg(x,d))},
$S:11}
A.clg.prototype={
$0(){return this.a.x=this.b===1},
$S:0}
A.clm.prototype={
$0(){var x=this.b[this.c]
return B.af(this.a).ai("/partner-messages/"+x.a,x,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cTp,A.cTo,A.cln,A.clq,A.cli,A.clj,A.clk,A.cll])
w(A.FE,B.dI)
w(A.aMJ,B.dA)
x(B.bQ,[A.clu,A.clt,A.clp,A.cls,A.clh,A.clg,A.clm])
x(B.cy,[A.clo,A.clr])})()
B.bD(b.typeUniverse,JSON.parse('{"FE":{"I":[],"e":[],"h":[]},"aMJ":{"Y":["FE"]}}'))
var y=(function rtii(){var x=B.D
return{T:x("av<t<fv>>"),J:x("av<t<eH>>"),N:x("eH"),x:x("r<eP>"),s:x("r<c>"),p:x("r<e>"),F:x("t<eH>"),P:x("a4<c,@>"),w:x("dK"),h:x("a4<c,@>?"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.bLA=new B.N(I.vm,C.h3,null)
D.bB9=x([D.bLA],y.p)
D.aFt=new E.a4P(C.GB,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bBX=x([D.aFt],y.p)
D.bNh=new B.M0(C.a2L,null)
D.bQU=new B.eA(0,null,0,0,null,null,D.bNh,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e7R","d9x",()=>B.eo(new A.cTp(),null,!1,null,null,y.F))})()};
(a=>{a["4dfH/QbSlEtePJcWUz1wx16znZY="]=a.current})($__dart_deferred_initializers__);