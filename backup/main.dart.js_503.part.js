((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,I,K,A={d6P:function d6P(){},d6O:function d6O(){},
dUm(){return new A.GY(null)},
GY:function GY(d){this.a=d},
aQJ:function aQJ(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cvZ:function cvZ(d){this.a=d},
cvY:function cvY(){},
cvS:function cvS(){},
cvT:function cvT(){},
cvU:function cvU(d,e){this.a=d
this.b=e},
cvX:function cvX(){},
cvW:function cvW(d){this.a=d},
cvM:function cvM(d){this.a=d},
cvV:function cvV(d,e,f){this.a=d
this.b=e
this.c=f},
cvN:function cvN(){},
cvO:function cvO(d){this.a=d},
cvP:function cvP(){},
cvQ:function cvQ(d){this.a=d},
cvL:function cvL(d,e){this.a=d
this.b=e},
cvR:function cvR(d,e,f){this.a=d
this.b=e
this.c=f}},D,E,F,L
J=c[1]
B=c[0]
C=c[2]
G=c[198]
H=c[156]
I=c[331]
K=c[299]
A=a.updateHolder(c[38],A)
D=c[403]
E=c[88]
F=c[245]
L=c[133]
A.GY.prototype={
P(){return new A.aQJ(new B.aO(C.ax,$.ae()))}}
A.aQJ.prototype={
ac(){this.an()
this.w.aj(0,new A.cvZ(this))},
q(){var x=this.w
x.a0$=$.ae()
x.W$=0
this.a8()},
t(d){var x,w,v,u=this,t=null,s=u.gN(),r=s.E($.dpk(),y.J),q=u.w,p=C.f.C(q.a.a)
s=s.E($.o5().$1(t),y.T)
s=s.gu(s)
if(s==null)s=C.ps
s=J.dq(s,new A.cvS())
x=B.X(s,s.$ti.i("D.E"))
C.e.c9(x,new A.cvT())
s=B.aE(d,C.aH,y.w).w
w=y.p
q=B.a([new G.x6(q,"Procurar conversa",!0,t),F.ac7],w)
v=x.length
if(v!==0){v=v===1?C.e.gI(x).d+" espera a proposta":""+v+" clientes esperam a proposta"
C.e.n(q,B.a([C.Y,new H.VA(v,C.e.Z(B.a([C.e.gI(x).Q.c,B.d9e(C.e.gI(x).f)],y.s),", "),new A.cvU(x,d),C.wx,t)],w))}C.e.n(q,B.iO(r,new A.cvV(u,p.toLowerCase(),d),new A.cvW(u),new A.cvX(),!1,!0,!1))
return B.cx(t,C.jd,B.bi(C.aj,B.a([B.d6(q,t,new B.Z(20,s.r.b+20,20,140),t,!1,!1),D.bUx],w),C.y,C.ao,t),!0,t)}}
var z=a.updateTypes([])
A.d6P.prototype={
$1(d){return this.aMr(d)},
aMr(d){var x=0,w=B.n(y.F),v,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:u=B.oK(d)
t=$.O().b
t===$&&B.b()
s=J
x=3
return B.d(t.R("conversations").ak(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").T("partner_id",u).cr(0,"last_message_at",!1),$async$$1)
case 3:v=s.db(f,new A.d6O(),y.N).bq(0)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:1572}
A.d6O.prototype={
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
n=B.dln(w,j)
m=B.y(x.h(d,"last_message"))
x=x.h(d,h)==null?j:B.dr(B.a1(x.h(d,h)))
l=B.y(v?j:J.i(w,"owner_id"))
k=B.wi(B.y(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new B.eS(r,s,o,n,q,p,m,x,0,l,L.d2x(k,B.cq(B.o(v==null?"":v))),C.is)},
$S:1573}
A.cvZ.prototype={
$0(){return this.a.m(new A.cvY())},
$S:0}
A.cvY.prototype={
$0(){},
$S:0}
A.cvS.prototype={
$1(d){return d.y===C.hC&&!d.ax},
$S:33}
A.cvT.prototype={
$2(d,e){return d.f.bn(0,e.f)},
$S:205}
A.cvU.prototype={
$0(){var x,w=this.a,v=this.b,u=y.X
if(w.length===1){x=C.e.gI(w)
w=C.e.gI(w)
u=B.ac(v).ah("/partner-requests/"+x.a,w,u)
w=u}else w=B.ac(v).ah("/partner-requests",null,u)
return w},
$S:0}
A.cvX.prototype={
$0(){return D.bE5},
$S:66}
A.cvW.prototype={
$2(d,e){return B.a([new B.k0("N\xe3o foi poss\xedvel carregar.",new A.cvM(this.a),null)],y.p)},
$S:234}
A.cvM.prototype={
$0(){return this.a.gN().aa($.dpk())},
$S:0}
A.cvV.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=E.dE6(d,new A.cvN())
if(l.length===0)return D.bEU
x=this.b
w=x.length===0
if(w)v=l
else{u=B.a8(l).i("a3<1>")
v=B.X(new B.a3(l,new A.cvO(x),u),u.i("D.E"))}x=B.a8(v).i("a3<1>")
t=B.X(new B.a3(v,new A.cvP(),x),x.i("D.E"))
x=this.a
s=x.x?t:v
u=B.a([new B.e7("Clientes",v.length,!1,!1),new B.e7("Por ler",t.length,!1,!1)],y.x)
r=x.x?1:0
u=B.a([C.be,B.mn(!1,32,0,new A.cvQ(x),r,u)],y.p)
if(s.length===0)u.push(new B.I(K.ry,B.f(!w?"Sem conversas para \xab"+C.f.C(x.w.a.a)+"\xbb.":"Leste tudo.",m,m,m,m,m,C.G,m,m),m))
for(x=this.c,q=0;q<s.length;++q){w=s[q]
r=w.b
p=E.d4R(w.w)
o=s[q]
n=o.r
if(n==null)n="Sem mensagens ainda."
u.push(new E.a8d(new B.co(r,52,w.d,!1,!0,m),r,p,n,m,o.x,F.H6,new A.cvR(x,s,q),q===s.length-1,!1,!1,m))}return u},
$S:1574}
A.cvN.prototype={
$1(d){return d.y},
$S:227}
A.cvO.prototype={
$1(d){return C.f.v(d.b.toLowerCase(),this.a)},
$S:194}
A.cvP.prototype={
$1(d){return d.x>0},
$S:194}
A.cvQ.prototype={
$1(d){var x=this.a
return x.m(new A.cvL(x,d))},
$S:8}
A.cvL.prototype={
$0(){return this.a.x=this.b===1},
$S:0}
A.cvR.prototype={
$0(){var x=this.b[this.c]
return B.ac(this.a).ah("/partner-messages/"+x.a,x,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bs,[A.d6P,A.d6O,A.cvS,A.cvV,A.cvN,A.cvO,A.cvP,A.cvQ])
w(A.GY,B.dH)
w(A.aQJ,B.dB)
x(B.bO,[A.cvZ,A.cvY,A.cvU,A.cvX,A.cvM,A.cvL,A.cvR])
x(B.ck,[A.cvT,A.cvW])})()
B.bt(b.typeUniverse,JSON.parse('{"GY":{"K":[],"e":[],"h":[]},"aQJ":{"a0":["GY"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("as<q<fN>>"),J:x("as<q<eS>>"),N:x("eS"),x:x("p<e7>"),s:x("p<c>"),p:x("p<e>"),F:x("q<eS>"),P:x("a2<c,@>"),w:x("dx"),h:x("a2<c,@>?"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.bOW=new B.I(I.rx,C.hu,null)
D.bE5=x([D.bOW],y.p)
D.aI3=new E.a6V(C.HX,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bEU=x([D.aI3],y.p)
D.bQT=new B.Nz(C.a4D,null)
D.bUx=new B.em(0,null,0,0,null,null,D.bQT,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"epT","dpk",()=>B.dY(new A.d6P(),null,!1,null,null,y.F))})()};
(a=>{a["2OGjjOUku+akCRNbiYPxy+BtG94="]=a.current})($__dart_deferred_initializers__);