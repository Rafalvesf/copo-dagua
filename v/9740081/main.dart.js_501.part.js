((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,I,K,A={d5F:function d5F(){},d5E:function d5E(){},
dSK(){return new A.GS(null)},
GS:function GS(d){this.a=d},
aQu:function aQu(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cv_:function cv_(d){this.a=d},
cuZ:function cuZ(){},
cuT:function cuT(){},
cuU:function cuU(){},
cuV:function cuV(d,e){this.a=d
this.b=e},
cuY:function cuY(){},
cuX:function cuX(d){this.a=d},
cuN:function cuN(d){this.a=d},
cuW:function cuW(d,e,f){this.a=d
this.b=e
this.c=f},
cuO:function cuO(){},
cuP:function cuP(d){this.a=d},
cuQ:function cuQ(){},
cuR:function cuR(d){this.a=d},
cuM:function cuM(d,e){this.a=d
this.b=e},
cuS:function cuS(d,e,f){this.a=d
this.b=e
this.c=f}},D,E,F,L
J=c[1]
B=c[0]
C=c[2]
G=c[194]
H=c[153]
I=c[330]
K=c[298]
A=a.updateHolder(c[37],A)
D=c[399]
E=c[87]
F=c[242]
L=c[130]
A.GS.prototype={
R(){return new A.aQu(new B.aP(C.ax,$.ad()))}}
A.aQu.prototype={
ad(){this.ap()
this.w.am(0,new A.cv_(this))},
q(){var x=this.w
x.a_$=$.ad()
x.X$=0
this.a7()},
t(d){var x,w,v,u=this,t=null,s=u.gN(),r=s.E($.dnW(),y.J),q=u.w,p=C.f.C(q.a.a)
s=s.E($.o6().$1(t),y.T)
s=s.gu(s)
if(s==null)s=C.pt
s=J.dq(s,new A.cuT())
x=B.W(s,s.$ti.i("D.E"))
C.e.c9(x,new A.cuU())
s=B.aL(d,C.aI,y.w).w
w=y.p
q=B.a([new G.x3(q,"Procurar conversa",!0,t),F.abZ],w)
v=x.length
if(v!==0){v=v===1?C.e.gI(x).d+" espera a proposta":""+v+" clientes esperam a proposta"
C.e.n(q,B.a([C.Y,new H.Vv(v,C.e.Z(B.a([C.e.gI(x).Q.c,B.d85(C.e.gI(x).f)],y.s),", "),new A.cuV(x,d),C.wo,t)],w))}C.e.n(q,B.iO(r,new A.cuW(u,p.toLowerCase(),d),new A.cuX(u),new A.cuY(),!1,!0,!1))
return B.cw(t,C.jc,B.bp(C.ak,B.a([B.d5(q,t,new B.a_(20,s.r.b+20,20,140),t,!1,!1),D.bUs],w),C.y,C.at,t),!0,t)}}
var z=a.updateTypes([])
A.d5F.prototype={
$1(d){return this.aM6(d)},
aM6(d){var x=0,w=B.n(y.F),v,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:u=B.oM(d)
t=$.P().b
t===$&&B.b()
s=J
x=3
return B.d(t.P("conversations").aj(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").T("partner_id",u).cr(0,"last_message_at",!1),$async$$1)
case 3:v=s.da(f,new A.d5E(),y.N).bs(0)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:1564}
A.d5E.prototype={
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
n=B.dk0(w,j)
m=B.y(x.h(d,"last_message"))
x=x.h(d,h)==null?j:B.dm(B.a1(x.h(d,h)))
l=B.y(v?j:J.i(w,"owner_id"))
k=B.wf(B.y(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new B.eN(r,s,o,n,q,p,m,x,0,l,L.d1q(k,B.cq(B.o(v==null?"":v))),C.is)},
$S:1565}
A.cv_.prototype={
$0(){return this.a.m(new A.cuZ())},
$S:0}
A.cuZ.prototype={
$0(){},
$S:0}
A.cuT.prototype={
$1(d){return d.y===C.hy&&!d.ax},
$S:33}
A.cuU.prototype={
$2(d,e){return d.f.bn(0,e.f)},
$S:179}
A.cuV.prototype={
$0(){var x,w=this.a,v=this.b,u=y.X
if(w.length===1){x=C.e.gI(w)
w=C.e.gI(w)
u=B.ac(v).ag("/partner-requests/"+x.a,w,u)
w=u}else w=B.ac(v).ag("/partner-requests",null,u)
return w},
$S:0}
A.cuY.prototype={
$0(){return D.bDW},
$S:67}
A.cuX.prototype={
$2(d,e){return B.a([new B.jX("N\xe3o foi poss\xedvel carregar.",new A.cuN(this.a),null)],y.p)},
$S:219}
A.cuN.prototype={
$0(){return this.a.gN().ab($.dnW())},
$S:0}
A.cuW.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=E.dCw(d,new A.cuO())
if(l.length===0)return D.bEK
x=this.b
w=x.length===0
if(w)v=l
else{u=B.a8(l).i("a3<1>")
v=B.W(new B.a3(l,new A.cuP(x),u),u.i("D.E"))}x=B.a8(v).i("a3<1>")
t=B.W(new B.a3(v,new A.cuQ(),x),x.i("D.E"))
x=this.a
s=x.x?t:v
u=B.a([new B.e6("Clientes",v.length,!1,!1),new B.e6("Por ler",t.length,!1,!1)],y.x)
r=x.x?1:0
u=B.a([C.bc,B.nG(!1,32,0,new A.cuR(x),r,u)],y.p)
if(s.length===0)u.push(new B.I(K.ry,B.f(!w?"Sem conversas para \xab"+C.f.C(x.w.a.a)+"\xbb.":"Leste tudo.",m,m,m,m,C.H,m,m),m))
for(x=this.c,q=0;q<s.length;++q){w=s[q]
r=w.b
p=E.d3I(w.w)
o=s[q]
n=o.r
if(n==null)n="Sem mensagens ainda."
u.push(new E.a87(new B.cp(r,52,w.d,!1,!0,m),r,p,n,m,o.x,F.H_,new A.cuS(x,s,q),q===s.length-1,!1,!1,m))}return u},
$S:1566}
A.cuO.prototype={
$1(d){return d.y},
$S:268}
A.cuP.prototype={
$1(d){return C.f.v(d.b.toLowerCase(),this.a)},
$S:181}
A.cuQ.prototype={
$1(d){return d.x>0},
$S:181}
A.cuR.prototype={
$1(d){var x=this.a
return x.m(new A.cuM(x,d))},
$S:8}
A.cuM.prototype={
$0(){return this.a.x=this.b===1},
$S:0}
A.cuS.prototype={
$0(){var x=this.b[this.c]
return B.ac(this.a).ag("/partner-messages/"+x.a,x,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bu,[A.d5F,A.d5E,A.cuT,A.cuW,A.cuO,A.cuP,A.cuQ,A.cuR])
w(A.GS,B.dF)
w(A.aQu,B.dB)
x(B.bN,[A.cv_,A.cuZ,A.cuV,A.cuY,A.cuN,A.cuM,A.cuS])
x(B.cj,[A.cuU,A.cuX])})()
B.bw(b.typeUniverse,JSON.parse('{"GS":{"K":[],"e":[],"h":[]},"aQu":{"a0":["GS"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("ar<r<fK>>"),J:x("ar<r<eN>>"),N:x("eN"),x:x("p<e6>"),s:x("p<c>"),p:x("p<e>"),F:x("r<eN>"),P:x("a2<c,@>"),w:x("dx"),h:x("a2<c,@>?"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.bOO=new B.I(I.rx,C.hr,null)
D.bDW=x([D.bOO],y.p)
D.aHY=new E.a6P(C.HS,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bEK=x([D.aHY],y.p)
D.bQO=new B.Nt(C.a4u,null)
D.bUs=new B.er(0,null,0,0,null,null,D.bQO,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eo9","dnW",()=>B.dW(new A.d5F(),null,!1,null,null,y.F))})()};
(a=>{a["m8dYhD1H5ftLQVzh6QIxfZa+P+o="]=a.current})($__dart_deferred_initializers__);