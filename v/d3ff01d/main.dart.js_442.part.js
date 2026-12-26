((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,I,K,A={cTl:function cTl(){},cTk:function cTk(){},
dDe(){return new A.FE(null)},
FE:function FE(d){this.a=d},
aMJ:function aMJ(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
clo:function clo(d){this.a=d},
cln:function cln(){},
clh:function clh(){},
cli:function cli(){},
clj:function clj(d,e){this.a=d
this.b=e},
clm:function clm(){},
cll:function cll(d){this.a=d},
clb:function clb(d){this.a=d},
clk:function clk(d,e,f){this.a=d
this.b=e
this.c=f},
clc:function clc(){},
cld:function cld(d){this.a=d},
cle:function cle(){},
clf:function clf(d){this.a=d},
cla:function cla(d,e){this.a=d
this.b=e},
clg:function clg(d,e,f){this.a=d
this.b=e
this.c=f}},D,E,F,L
J=c[1]
B=c[0]
C=c[2]
G=c[172]
H=c[136]
I=c[289]
K=c[264]
A=a.updateHolder(c[37],A)
D=c[350]
E=c[78]
F=c[211]
L=c[117]
A.FE.prototype={
P(){return new A.aMJ(new B.aK(C.at,$.ab()))}}
A.aMJ.prototype={
af(){this.ar()
this.w.am(0,new A.clo(this))},
n(){var x=this.w
x.a0$=$.ab()
x.X$=0
this.a8()},
t(d){var x,w,v,u=this,t=null,s=u.gR(),r=s.F($.d9t(),y.J),q=u.w,p=C.f.B(q.a.a)
s=s.F($.nD().$1(t),y.T)
s=s.gu(s)
if(s==null)s=C.oN
s=J.dG(s,new A.clh())
x=B.W(s,s.$ti.i("z.E"))
C.e.ci(x,new A.cli())
s=B.aO(d,C.aU,y.w).w
w=y.p
q=B.a([new G.yJ(q,"Procurar conversa",!0,t),F.aal],w)
v=x.length
if(v!==0){v=v===1?C.e.gI(x).d+" espera a proposta":""+v+" clientes esperam a proposta"
C.e.m(q,B.a([C.a_,new H.TW(v,C.e.Y(B.a([C.e.gI(x).Q.c,B.cVu(C.e.gI(x).f)],y.s),", "),new A.clj(x,d),C.vA,t)],w))}C.e.m(q,B.i8(r,new A.clk(u,p.toLowerCase(),d),new A.cll(u),new A.clm(),!1,!0,!1))
return B.cr(t,C.iT,B.bu(C.an,B.a([B.d6(q,t,new B.Y(20,s.r.b+20,20,140),t,!1,!1),D.bQX],w),C.x,C.ay,t),!0,t)}}
var z=a.updateTypes([])
A.cTl.prototype={
$1(d){return this.aHV(d)},
aHV(d){var x=0,w=B.n(y.F),v,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:u=B.D4(d)
t=$.Q().b
t===$&&B.b()
s=J
x=3
return B.d(t.S("conversations").ak(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").U("partner_id",u).cJ(0,"last_message_at",!1),$async$$1)
case 3:v=s.dx(f,new A.cTk(),y.N).bz(0)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:1520}
A.cTk.prototype={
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
n=B.d5T(w,j)
m=B.y(x.h(d,"last_message"))
x=x.h(d,h)==null?j:B.de(B.a_(x.h(d,h)))
l=B.y(v?j:J.i(w,"owner_id"))
k=B.vi(B.y(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new B.eG(r,s,o,n,q,p,m,x,0,l,L.cPf(k,B.cP(B.p(v==null?"":v))),C.iD)},
$S:1521}
A.clo.prototype={
$0(){return this.a.p(new A.cln())},
$S:0}
A.cln.prototype={
$0(){},
$S:0}
A.clh.prototype={
$1(d){return d.y===C.hR&&!d.ax},
$S:32}
A.cli.prototype={
$2(d,e){return d.f.bv(0,e.f)},
$S:182}
A.clj.prototype={
$0(){var x,w=this.a,v=this.b,u=y.X
if(w.length===1){x=C.e.gI(w)
w=C.e.gI(w)
u=B.af(v).ai("/partner-requests/"+x.a,w,u)
w=u}else w=B.af(v).ai("/partner-requests",null,u)
return w},
$S:0}
A.clm.prototype={
$0(){return D.bBa},
$S:62}
A.cll.prototype={
$2(d,e){return B.a([new B.jj("N\xe3o foi poss\xedvel carregar.",new A.clb(this.a),null)],y.p)},
$S:233}
A.clb.prototype={
$0(){return this.a.gR().ah($.d9t())},
$S:0}
A.clk.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=E.dns(d,new A.clc())
if(l.length===0)return D.bBY
x=this.b
w=x.length===0
if(w)v=l
else{u=B.a8(l).i("a6<1>")
v=B.W(new B.a6(l,new A.cld(x),u),u.i("z.E"))}x=B.a8(v).i("a6<1>")
t=B.W(new B.a6(v,new A.cle(),x),x.i("z.E"))
x=this.a
s=x.x?t:v
u=B.a([new B.eP("Clientes",v.length),new B.eP("Por ler",t.length)],y.x)
r=x.x?1:0
r=B.a([C.bg,new B.oy(u,r,new A.clf(x),0,!1,m)],y.p)
if(s.length===0)r.push(new B.N(K.qK,B.f(!w?"Sem conversas para \xab"+C.f.B(x.w.a.a)+"\xbb.":"Leste tudo.",m,m,m,m,C.J,m,m),m))
for(x=this.c,q=0;q<s.length;++q){w=s[q]
u=w.b
p=E.cRu(w.w)
o=s[q]
n=o.r
if(n==null)n="Sem mensagens ainda."
r.push(new E.a5W(new B.cf(u,52,w.d,!1,!0,m),u,p,n,m,o.x,F.FQ,new A.clg(x,s,q),q===s.length-1,!1,!1,m))}return r},
$S:1523}
A.clc.prototype={
$1(d){return d.y},
$S:246}
A.cld.prototype={
$1(d){return C.f.v(d.b.toLowerCase(),this.a)},
$S:199}
A.cle.prototype={
$1(d){return d.x>0},
$S:199}
A.clf.prototype={
$1(d){var x=this.a
return x.p(new A.cla(x,d))},
$S:11}
A.cla.prototype={
$0(){return this.a.x=this.b===1},
$S:0}
A.clg.prototype={
$0(){var x=this.b[this.c]
return B.af(this.a).ai("/partner-messages/"+x.a,x,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cTl,A.cTk,A.clh,A.clk,A.clc,A.cld,A.cle,A.clf])
w(A.FE,B.dI)
w(A.aMJ,B.dB)
x(B.bQ,[A.clo,A.cln,A.clj,A.clm,A.clb,A.cla,A.clg])
x(B.cy,[A.cli,A.cll])})()
B.bD(b.typeUniverse,JSON.parse('{"FE":{"I":[],"e":[],"h":[]},"aMJ":{"Z":["FE"]}}'))
var y=(function rtii(){var x=B.D
return{T:x("au<t<fv>>"),J:x("au<t<eG>>"),N:x("eG"),x:x("r<eP>"),s:x("r<c>"),p:x("r<e>"),F:x("t<eG>"),P:x("a4<c,@>"),w:x("dK"),h:x("a4<c,@>?"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.bLB=new B.N(I.vl,C.h2,null)
D.bBa=x([D.bLB],y.p)
D.aFu=new E.a4P(C.GE,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bBY=x([D.aFu],y.p)
D.bNj=new B.M2(C.a2L,null)
D.bQX=new B.eA(0,null,0,0,null,null,D.bNj,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e7S","d9t",()=>B.ee(new A.cTl(),null,!1,null,null,y.F))})()};
(a=>{a["fbLqo6DFIwaIBZT8bLfxb5X2Y8Q="]=a.current})($__dart_deferred_initializers__);