((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,I,K,A={d6K:function d6K(){},d6J:function d6J(){},
dUa(){return new A.GX(null)},
GX:function GX(d){this.a=d},
aQO:function aQO(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cvT:function cvT(d){this.a=d},
cvS:function cvS(){},
cvM:function cvM(){},
cvN:function cvN(){},
cvO:function cvO(d,e){this.a=d
this.b=e},
cvR:function cvR(){},
cvQ:function cvQ(d){this.a=d},
cvG:function cvG(d){this.a=d},
cvP:function cvP(d,e,f){this.a=d
this.b=e
this.c=f},
cvH:function cvH(){},
cvI:function cvI(d){this.a=d},
cvJ:function cvJ(){},
cvK:function cvK(d){this.a=d},
cvF:function cvF(d,e){this.a=d
this.b=e},
cvL:function cvL(d,e,f){this.a=d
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
A.GX.prototype={
P(){return new A.aQO(new B.aO(C.ax,$.ae()))}}
A.aQO.prototype={
ac(){this.an()
this.w.al(0,new A.cvT(this))},
q(){var x=this.w
x.a_$=$.ae()
x.X$=0
this.a7()},
t(d){var x,w,v,u=this,t=null,s=u.gN(),r=s.E($.dph(),y.J),q=u.w,p=C.f.C(q.a.a)
s=s.E($.o6().$1(t),y.T)
s=s.gu(s)
if(s==null)s=C.pw
s=J.dm(s,new A.cvM())
x=B.X(s,s.$ti.i("D.E"))
C.e.c9(x,new A.cvN())
s=B.aK(d,C.aI,y.w).w
w=y.p
q=B.a([new G.x3(q,"Procurar conversa",!0,t),F.ac5],w)
v=x.length
if(v!==0){v=v===1?C.e.gI(x).d+" espera a proposta":""+v+" clientes esperam a proposta"
C.e.n(q,B.a([C.Y,new H.VC(v,C.e.Z(B.a([C.e.gI(x).Q.c,B.d9a(C.e.gI(x).f)],y.s),", "),new A.cvO(x,d),C.wt,t)],w))}C.e.n(q,B.iO(r,new A.cvP(u,p.toLowerCase(),d),new A.cvQ(u),new A.cvR(),!1,!0,!1))
return B.cx(t,C.je,B.bn(C.ak,B.a([B.d6(q,t,new B.Z(20,s.r.b+20,20,140),t,!1,!1),D.bUB],w),C.y,C.as,t),!0,t)}}
var z=a.updateTypes([])
A.d6K.prototype={
$1(d){return this.aMo(d)},
aMo(d){var x=0,w=B.n(y.F),v,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:u=B.oM(d)
t=$.O().b
t===$&&B.b()
s=J
x=3
return B.d(t.R("conversations").aj(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").T("partner_id",u).cs(0,"last_message_at",!1),$async$$1)
case 3:v=s.da(f,new A.d6J(),y.N).bq(0)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:1566}
A.d6J.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="wedding_id",h="last_message_at"
y.P.a(d)
x=J.a7(d)
w=y.h.a(x.h(d,"events"))
v=w==null
u=B.y(v?j:J.i(w,"partner_name_1"))
t=B.y(v?j:J.i(w,"partner_name_2"))
if(u==null||u.length===0)s="Cliente"
else s=t==null||t.length===0?u:u+" & "+t
r=B.a0(x.h(d,"id"))
q=B.a0(x.h(d,i))
p=B.a0(x.h(d,"partner_id"))
o=B.a0(x.h(d,i))
n=B.dlk(w,j)
m=B.y(x.h(d,"last_message"))
x=x.h(d,h)==null?j:B.dn(B.a0(x.h(d,h)))
l=B.y(v?j:J.i(w,"owner_id"))
k=B.wf(B.y(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new B.eO(r,s,o,n,q,p,m,x,0,l,L.d2s(k,B.co(B.o(v==null?"":v))),C.iu)},
$S:1567}
A.cvT.prototype={
$0(){return this.a.m(new A.cvS())},
$S:0}
A.cvS.prototype={
$0(){},
$S:0}
A.cvM.prototype={
$1(d){return d.y===C.hD&&!d.ax},
$S:33}
A.cvN.prototype={
$2(d,e){return d.f.bn(0,e.f)},
$S:177}
A.cvO.prototype={
$0(){var x,w=this.a,v=this.b,u=y.X
if(w.length===1){x=C.e.gI(w)
w=C.e.gI(w)
u=B.ac(v).ag("/partner-requests/"+x.a,w,u)
w=u}else w=B.ac(v).ag("/partner-requests",null,u)
return w},
$S:0}
A.cvR.prototype={
$0(){return D.bE3},
$S:61}
A.cvQ.prototype={
$2(d,e){return B.a([new B.k0("N\xe3o foi poss\xedvel carregar.",new A.cvG(this.a),null)],y.p)},
$S:308}
A.cvG.prototype={
$0(){return this.a.gN().ab($.dph())},
$S:0}
A.cvP.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=E.dDW(d,new A.cvH())
if(l.length===0)return D.bES
x=this.b
w=x.length===0
if(w)v=l
else{u=B.a8(l).i("a3<1>")
v=B.X(new B.a3(l,new A.cvI(x),u),u.i("D.E"))}x=B.a8(v).i("a3<1>")
t=B.X(new B.a3(v,new A.cvJ(),x),x.i("D.E"))
x=this.a
s=x.x?t:v
u=B.a([new B.e6("Clientes",v.length,!1,!1),new B.e6("Por ler",t.length,!1,!1)],y.x)
r=x.x?1:0
u=B.a([C.bd,B.nH(!1,32,0,new A.cvK(x),r,u)],y.p)
if(s.length===0)u.push(new B.I(K.rz,B.f(!w?"Sem conversas para \xab"+C.f.C(x.w.a.a)+"\xbb.":"Leste tudo.",m,m,m,m,C.G,m,m),m))
for(x=this.c,q=0;q<s.length;++q){w=s[q]
r=w.b
p=E.d4M(w.w)
o=s[q]
n=o.r
if(n==null)n="Sem mensagens ainda."
u.push(new E.a8f(new B.cm(r,52,w.d,!1,!0,m),r,p,n,m,o.x,F.H4,new A.cvL(x,s,q),q===s.length-1,!1,!1,m))}return u},
$S:1568}
A.cvH.prototype={
$1(d){return d.y},
$S:296}
A.cvI.prototype={
$1(d){return C.f.v(d.b.toLowerCase(),this.a)},
$S:189}
A.cvJ.prototype={
$1(d){return d.x>0},
$S:189}
A.cvK.prototype={
$1(d){var x=this.a
return x.m(new A.cvF(x,d))},
$S:8}
A.cvF.prototype={
$0(){return this.a.x=this.b===1},
$S:0}
A.cvL.prototype={
$0(){var x=this.b[this.c]
return B.ac(this.a).ag("/partner-messages/"+x.a,x,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bs,[A.d6K,A.d6J,A.cvM,A.cvP,A.cvH,A.cvI,A.cvJ,A.cvK])
w(A.GX,B.dG)
w(A.aQO,B.dB)
x(B.bN,[A.cvT,A.cvS,A.cvO,A.cvR,A.cvG,A.cvF,A.cvL])
x(B.ci,[A.cvN,A.cvQ])})()
B.bt(b.typeUniverse,JSON.parse('{"GX":{"K":[],"e":[],"h":[]},"aQO":{"a1":["GX"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("as<q<fL>>"),J:x("as<q<eO>>"),N:x("eO"),x:x("p<e6>"),s:x("p<c>"),p:x("p<e>"),F:x("q<eO>"),P:x("a2<c,@>"),w:x("dv"),h:x("a2<c,@>?"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.bOW=new B.I(I.ry,C.hv,null)
D.bE3=x([D.bOW],y.p)
D.aI2=new E.a6X(C.HW,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bES=x([D.aI2],y.p)
D.bQX=new B.Ny(C.a4A,null)
D.bUB=new B.es(0,null,0,0,null,null,D.bQX,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"epG","dph",()=>B.dW(new A.d6K(),null,!1,null,null,y.F))})()};
(a=>{a["K2gmHZe7mtEoA4duH3Wt937DFzg="]=a.current})($__dart_deferred_initializers__);