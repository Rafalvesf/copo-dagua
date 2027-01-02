((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,I,K,A={d6X:function d6X(){},d6W:function d6W(){},
dUu(){return new A.GZ(null)},
GZ:function GZ(d){this.a=d},
aQO:function aQO(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cw4:function cw4(d){this.a=d},
cw3:function cw3(){},
cvY:function cvY(){},
cvZ:function cvZ(){},
cw_:function cw_(d,e){this.a=d
this.b=e},
cw2:function cw2(){},
cw1:function cw1(d){this.a=d},
cvS:function cvS(d){this.a=d},
cw0:function cw0(d,e,f){this.a=d
this.b=e
this.c=f},
cvT:function cvT(){},
cvU:function cvU(d){this.a=d},
cvV:function cvV(){},
cvW:function cvW(d){this.a=d},
cvR:function cvR(d,e){this.a=d
this.b=e},
cvX:function cvX(d,e,f){this.a=d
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
A.GZ.prototype={
P(){return new A.aQO(new B.aO(C.ax,$.ae()))}}
A.aQO.prototype={
ac(){this.an()
this.w.aj(0,new A.cw4(this))},
q(){var x=this.w
x.a0$=$.ae()
x.W$=0
this.a8()},
t(d){var x,w,v,u=this,t=null,s=u.gN(),r=s.E($.dps(),y.J),q=u.w,p=C.f.C(q.a.a)
s=s.E($.o5().$1(t),y.T)
s=s.gu(s)
if(s==null)s=C.pu
s=J.dr(s,new A.cvY())
x=B.X(s,s.$ti.i("D.E"))
C.e.c9(x,new A.cvZ())
s=B.aF(d,C.aI,y.w).w
w=y.p
q=B.a([new G.x6(q,"Procurar conversa",!0,t),F.acb],w)
v=x.length
if(v!==0){v=v===1?C.e.gI(x).d+" espera a proposta":""+v+" clientes esperam a proposta"
C.e.n(q,B.a([C.Z,new H.VC(v,C.e.Z(B.a([C.e.gI(x).Q.c,B.d9m(C.e.gI(x).f)],y.s),", "),new A.cw_(x,d),C.wy,t)],w))}C.e.n(q,B.iO(r,new A.cw0(u,p.toLowerCase(),d),new A.cw1(u),new A.cw2(),!1,!0,!1))
return B.cx(t,C.je,B.bf(C.aj,B.a([B.d5(q,t,new B.Z(20,s.r.b+20,20,140),t,!1,!1),D.bUC],w),C.x,C.ao,t),!0,t)}}
var z=a.updateTypes([])
A.d6X.prototype={
$1(d){return this.aMq(d)},
aMq(d){var x=0,w=B.n(y.F),v,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:u=B.oK(d)
t=$.O().b
t===$&&B.b()
s=J
x=3
return B.d(t.R("conversations").ak(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").T("partner_id",u).cs(0,"last_message_at",!1),$async$$1)
case 3:v=s.dc(f,new A.d6W(),y.N).bq(0)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:1571}
A.d6W.prototype={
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
n=B.dlv(w,j)
m=B.y(x.h(d,"last_message"))
x=x.h(d,h)==null?j:B.ds(B.a1(x.h(d,h)))
l=B.y(v?j:J.i(w,"owner_id"))
k=B.wi(B.y(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new B.eT(r,s,o,n,q,p,m,x,0,l,L.d2F(k,B.cq(B.o(v==null?"":v))),C.it)},
$S:1572}
A.cw4.prototype={
$0(){return this.a.m(new A.cw3())},
$S:0}
A.cw3.prototype={
$0(){},
$S:0}
A.cvY.prototype={
$1(d){return d.y===C.hC&&!d.ax},
$S:33}
A.cvZ.prototype={
$2(d,e){return d.f.bn(0,e.f)},
$S:181}
A.cw_.prototype={
$0(){var x,w=this.a,v=this.b,u=y.X
if(w.length===1){x=C.e.gI(w)
w=C.e.gI(w)
u=B.ac(v).ah("/partner-requests/"+x.a,w,u)
w=u}else w=B.ac(v).ah("/partner-requests",null,u)
return w},
$S:0}
A.cw2.prototype={
$0(){return D.bEa},
$S:64}
A.cw1.prototype={
$2(d,e){return B.a([new B.k1("N\xe3o foi poss\xedvel carregar.",new A.cvS(this.a),null)],y.p)},
$S:266}
A.cvS.prototype={
$0(){return this.a.gN().aa($.dps())},
$S:0}
A.cw0.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=E.dEd(d,new A.cvT())
if(l.length===0)return D.bEZ
x=this.b
w=x.length===0
if(w)v=l
else{u=B.a8(l).i("a3<1>")
v=B.X(new B.a3(l,new A.cvU(x),u),u.i("D.E"))}x=B.a8(v).i("a3<1>")
t=B.X(new B.a3(v,new A.cvV(),x),x.i("D.E"))
x=this.a
s=x.x?t:v
u=B.a([new B.e7("Clientes",v.length,!1,!1),new B.e7("Por ler",t.length,!1,!1)],y.x)
r=x.x?1:0
u=B.a([C.be,B.mq(!1,32,0,new A.cvW(x),r,u)],y.p)
if(s.length===0)u.push(new B.I(K.rz,B.f(!w?"Sem conversas para \xab"+C.f.C(x.w.a.a)+"\xbb.":"Leste tudo.",m,m,m,m,m,C.G,m,m),m))
for(x=this.c,q=0;q<s.length;++q){w=s[q]
r=w.b
p=E.d4Z(w.w)
o=s[q]
n=o.r
if(n==null)n="Sem mensagens ainda."
u.push(new E.a8g(new B.co(r,52,w.d,!1,!0,m),r,p,n,m,o.x,F.H8,new A.cvX(x,s,q),q===s.length-1,!1,!1,m))}return u},
$S:1573}
A.cvT.prototype={
$1(d){return d.y},
$S:254}
A.cvU.prototype={
$1(d){return C.f.v(d.b.toLowerCase(),this.a)},
$S:180}
A.cvV.prototype={
$1(d){return d.x>0},
$S:180}
A.cvW.prototype={
$1(d){var x=this.a
return x.m(new A.cvR(x,d))},
$S:8}
A.cvR.prototype={
$0(){return this.a.x=this.b===1},
$S:0}
A.cvX.prototype={
$0(){var x=this.b[this.c]
return B.ac(this.a).ah("/partner-messages/"+x.a,x,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bt,[A.d6X,A.d6W,A.cvY,A.cw0,A.cvT,A.cvU,A.cvV,A.cvW])
w(A.GZ,B.dH)
w(A.aQO,B.dB)
x(B.bO,[A.cw4,A.cw3,A.cw_,A.cw2,A.cvS,A.cvR,A.cvX])
x(B.ck,[A.cvZ,A.cw1])})()
B.bu(b.typeUniverse,JSON.parse('{"GZ":{"K":[],"e":[],"h":[]},"aQO":{"a0":["GZ"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("as<q<fN>>"),J:x("as<q<eT>>"),N:x("eT"),x:x("p<e7>"),s:x("p<c>"),p:x("p<e>"),F:x("q<eT>"),P:x("a2<c,@>"),w:x("dx"),h:x("a2<c,@>?"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.bP0=new B.I(I.ry,C.hu,null)
D.bEa=x([D.bP0],y.p)
D.aI8=new E.a6Y(C.HZ,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bEZ=x([D.aI8],y.p)
D.bQY=new B.NB(C.a4H,null)
D.bUC=new B.em(0,null,0,0,null,null,D.bQY,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eq1","dps",()=>B.dY(new A.d6X(),null,!1,null,null,y.F))})()};
(a=>{a["7LPfiSRlZ/bl68GR+hg6AtvuFUY="]=a.current})($__dart_deferred_initializers__);