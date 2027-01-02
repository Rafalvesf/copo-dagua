((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,I,K,A={d6y:function d6y(){},d6x:function d6x(){},
dTV(){return new A.GV(null)},
GV:function GV(d){this.a=d},
aQI:function aQI(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cvI:function cvI(d){this.a=d},
cvH:function cvH(){},
cvB:function cvB(){},
cvC:function cvC(){},
cvD:function cvD(d,e){this.a=d
this.b=e},
cvG:function cvG(){},
cvF:function cvF(d){this.a=d},
cvv:function cvv(d){this.a=d},
cvE:function cvE(d,e,f){this.a=d
this.b=e
this.c=f},
cvw:function cvw(){},
cvx:function cvx(d){this.a=d},
cvy:function cvy(){},
cvz:function cvz(d){this.a=d},
cvu:function cvu(d,e){this.a=d
this.b=e},
cvA:function cvA(d,e,f){this.a=d
this.b=e
this.c=f}},D,E,F,L
J=c[1]
B=c[0]
C=c[2]
G=c[197]
H=c[156]
I=c[333]
K=c[301]
A=a.updateHolder(c[38],A)
D=c[404]
E=c[88]
F=c[245]
L=c[133]
A.GV.prototype={
P(){return new A.aQI(new B.aO(C.ax,$.ae()))}}
A.aQI.prototype={
ac(){this.an()
this.w.al(0,new A.cvI(this))},
q(){var x=this.w
x.a_$=$.ae()
x.X$=0
this.a7()},
t(d){var x,w,v,u=this,t=null,s=u.gN(),r=s.E($.dp3(),y.J),q=u.w,p=C.f.C(q.a.a)
s=s.E($.o6().$1(t),y.T)
s=s.gu(s)
if(s==null)s=C.pv
s=J.dr(s,new A.cvB())
x=B.X(s,s.$ti.i("D.E"))
C.e.c9(x,new A.cvC())
s=B.aK(d,C.aI,y.w).w
w=y.p
q=B.a([new G.x3(q,"Procurar conversa",!0,t),F.ac5],w)
v=x.length
if(v!==0){v=v===1?C.e.gI(x).d+" espera a proposta":""+v+" clientes esperam a proposta"
C.e.n(q,B.a([C.Y,new H.Vz(v,C.e.Z(B.a([C.e.gI(x).Q.c,B.d8Z(C.e.gI(x).f)],y.s),", "),new A.cvD(x,d),C.ws,t)],w))}C.e.n(q,B.iO(r,new A.cvE(u,p.toLowerCase(),d),new A.cvF(u),new A.cvG(),!1,!0,!1))
return B.cx(t,C.je,B.bn(C.ak,B.a([B.d6(q,t,new B.Z(20,s.r.b+20,20,140),t,!1,!1),D.bUA],w),C.y,C.as,t),!0,t)}}
var z=a.updateTypes([])
A.d6y.prototype={
$1(d){return this.aMn(d)},
aMn(d){var x=0,w=B.n(y.F),v,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:u=B.oM(d)
t=$.O().b
t===$&&B.b()
s=J
x=3
return B.d(t.R("conversations").aj(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").T("partner_id",u).cs(0,"last_message_at",!1),$async$$1)
case 3:v=s.da(f,new A.d6x(),y.N).bq(0)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:1565}
A.d6x.prototype={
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
n=B.dl6(w,j)
m=B.y(x.h(d,"last_message"))
x=x.h(d,h)==null?j:B.dm(B.a1(x.h(d,h)))
l=B.y(v?j:J.i(w,"owner_id"))
k=B.wf(B.y(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new B.eN(r,s,o,n,q,p,m,x,0,l,L.d2h(k,B.co(B.o(v==null?"":v))),C.iu)},
$S:1566}
A.cvI.prototype={
$0(){return this.a.m(new A.cvH())},
$S:0}
A.cvH.prototype={
$0(){},
$S:0}
A.cvB.prototype={
$1(d){return d.y===C.hD&&!d.ax},
$S:33}
A.cvC.prototype={
$2(d,e){return d.f.bn(0,e.f)},
$S:177}
A.cvD.prototype={
$0(){var x,w=this.a,v=this.b,u=y.X
if(w.length===1){x=C.e.gI(w)
w=C.e.gI(w)
u=B.ac(v).ag("/partner-requests/"+x.a,w,u)
w=u}else w=B.ac(v).ag("/partner-requests",null,u)
return w},
$S:0}
A.cvG.prototype={
$0(){return D.bE2},
$S:61}
A.cvF.prototype={
$2(d,e){return B.a([new B.k_("N\xe3o foi poss\xedvel carregar.",new A.cvv(this.a),null)],y.p)},
$S:308}
A.cvv.prototype={
$0(){return this.a.gN().ab($.dp3())},
$S:0}
A.cvE.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=E.dDH(d,new A.cvw())
if(l.length===0)return D.bER
x=this.b
w=x.length===0
if(w)v=l
else{u=B.a8(l).i("a3<1>")
v=B.X(new B.a3(l,new A.cvx(x),u),u.i("D.E"))}x=B.a8(v).i("a3<1>")
t=B.X(new B.a3(v,new A.cvy(),x),x.i("D.E"))
x=this.a
s=x.x?t:v
u=B.a([new B.e6("Clientes",v.length,!1,!1),new B.e6("Por ler",t.length,!1,!1)],y.x)
r=x.x?1:0
u=B.a([C.bd,B.nH(!1,32,0,new A.cvz(x),r,u)],y.p)
if(s.length===0)u.push(new B.I(K.rz,B.f(!w?"Sem conversas para \xab"+C.f.C(x.w.a.a)+"\xbb.":"Leste tudo.",m,m,m,m,C.G,m,m),m))
for(x=this.c,q=0;q<s.length;++q){w=s[q]
r=w.b
p=E.d4B(w.w)
o=s[q]
n=o.r
if(n==null)n="Sem mensagens ainda."
u.push(new E.a8d(new B.cm(r,52,w.d,!1,!0,m),r,p,n,m,o.x,F.H1,new A.cvA(x,s,q),q===s.length-1,!1,!1,m))}return u},
$S:1567}
A.cvw.prototype={
$1(d){return d.y},
$S:296}
A.cvx.prototype={
$1(d){return C.f.v(d.b.toLowerCase(),this.a)},
$S:189}
A.cvy.prototype={
$1(d){return d.x>0},
$S:189}
A.cvz.prototype={
$1(d){var x=this.a
return x.m(new A.cvu(x,d))},
$S:8}
A.cvu.prototype={
$0(){return this.a.x=this.b===1},
$S:0}
A.cvA.prototype={
$0(){var x=this.b[this.c]
return B.ac(this.a).ag("/partner-messages/"+x.a,x,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bs,[A.d6y,A.d6x,A.cvB,A.cvE,A.cvw,A.cvx,A.cvy,A.cvz])
w(A.GV,B.dF)
w(A.aQI,B.dB)
x(B.bN,[A.cvI,A.cvH,A.cvD,A.cvG,A.cvv,A.cvu,A.cvA])
x(B.ci,[A.cvC,A.cvF])})()
B.bt(b.typeUniverse,JSON.parse('{"GV":{"K":[],"e":[],"h":[]},"aQI":{"a0":["GV"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("as<r<fL>>"),J:x("as<r<eN>>"),N:x("eN"),x:x("p<e6>"),s:x("p<c>"),p:x("p<e>"),F:x("r<eN>"),P:x("a2<c,@>"),w:x("dv"),h:x("a2<c,@>?"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.bOV=new B.I(I.ry,C.hv,null)
D.bE2=x([D.bOV],y.p)
D.aI1=new E.a6V(C.HU,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bER=x([D.aI1],y.p)
D.bQW=new B.Nx(C.a4A,null)
D.bUA=new B.es(0,null,0,0,null,null,D.bQW,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"epp","dp3",()=>B.dW(new A.d6y(),null,!1,null,null,y.F))})()};
(a=>{a["3PSEAFCD4D8lcCxzuUr8Wxdmv6Y="]=a.current})($__dart_deferred_initializers__);