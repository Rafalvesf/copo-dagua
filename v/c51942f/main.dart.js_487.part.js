((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,I,K,A={d3j:function d3j(){},d3i:function d3i(){},
dQc(){return new A.GP(null)},
GP:function GP(d){this.a=d},
aPY:function aPY(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
ctZ:function ctZ(d){this.a=d},
ctY:function ctY(){},
ctS:function ctS(){},
ctT:function ctT(){},
ctU:function ctU(d,e){this.a=d
this.b=e},
ctX:function ctX(){},
ctW:function ctW(d){this.a=d},
ctM:function ctM(d){this.a=d},
ctV:function ctV(d,e,f){this.a=d
this.b=e
this.c=f},
ctN:function ctN(){},
ctO:function ctO(d){this.a=d},
ctP:function ctP(){},
ctQ:function ctQ(d){this.a=d},
ctL:function ctL(d,e){this.a=d
this.b=e},
ctR:function ctR(d,e,f){this.a=d
this.b=e
this.c=f}},D,E,F,L
J=c[1]
B=c[0]
C=c[2]
G=c[192]
H=c[151]
I=c[325]
K=c[295]
A=a.updateHolder(c[37],A)
D=c[392]
E=c[86]
F=c[239]
L=c[128]
A.GP.prototype={
P(){return new A.aPY(new B.aP(C.aw,$.ad()))}}
A.aPY.prototype={
ae(){this.ap()
this.w.am(0,new A.ctZ(this))},
p(){var x=this.w
x.a_$=$.ad()
x.W$=0
this.a7()},
t(d){var x,w,v,u=this,t=null,s=u.gO(),r=s.E($.dlt(),y.J),q=u.w,p=C.f.B(q.a.a)
s=s.E($.o2().$1(t),y.T)
s=s.gu(s)
if(s==null)s=C.pn
s=J.dp(s,new A.ctS())
x=B.W(s,s.$ti.i("D.E"))
C.e.c7(x,new A.ctT())
s=B.aN(d,C.aO,y.w).w
w=y.p
q=B.a([new G.wZ(q,"Procurar conversa",!0,t),F.abM],w)
v=x.length
if(v!==0){v=v===1?C.e.gI(x).d+" espera a proposta":""+v+" clientes esperam a proposta"
C.e.m(q,B.a([C.a1,new H.Vk(v,C.e.Z(B.a([C.e.gI(x).Q.c,B.d5K(C.e.gI(x).f)],y.s),", "),new A.ctU(x,d),C.wf,t)],w))}C.e.m(q,B.iN(r,new A.ctV(u,p.toLowerCase(),d),new A.ctW(u),new A.ctX(),!1,!0,!1))
return B.cu(t,C.j6,B.bo(C.al,B.a([B.db(q,t,new B.a1(20,s.r.b+20,20,140),t,!1,!1),D.bTM],w),C.x,C.at,t),!0,t)}}
var z=a.updateTypes([])
A.d3j.prototype={
$1(d){return this.aLq(d)},
aLq(d){var x=0,w=B.n(y.F),v,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:u=B.pM(d)
t=$.Q().b
t===$&&B.b()
s=J
x=3
return B.d(t.R("conversations").ak(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").T("partner_id",u).cq(0,"last_message_at",!1),$async$$1)
case 3:v=s.d8(f,new A.d3i(),y.N).bs(0)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:1563}
A.d3i.prototype={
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
n=B.dhA(w,j)
m=B.y(x.h(d,"last_message"))
x=x.h(d,h)==null?j:B.dl(B.a0(x.h(d,h)))
l=B.y(v?j:J.i(w,"owner_id"))
k=B.wc(B.y(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new B.eL(r,s,o,n,q,p,m,x,0,l,L.d_4(k,B.cw(B.o(v==null?"":v))),C.im)},
$S:1564}
A.ctZ.prototype={
$0(){return this.a.n(new A.ctY())},
$S:0}
A.ctY.prototype={
$0(){},
$S:0}
A.ctS.prototype={
$1(d){return d.y===C.ht&&!d.ax},
$S:33}
A.ctT.prototype={
$2(d,e){return d.f.bn(0,e.f)},
$S:210}
A.ctU.prototype={
$0(){var x,w=this.a,v=this.b,u=y.X
if(w.length===1){x=C.e.gI(w)
w=C.e.gI(w)
u=B.ac(v).ah("/partner-requests/"+x.a,w,u)
w=u}else w=B.ac(v).ah("/partner-requests",null,u)
return w},
$S:0}
A.ctX.prototype={
$0(){return D.bDt},
$S:64}
A.ctW.prototype={
$2(d,e){return B.a([new B.jV("N\xe3o foi poss\xedvel carregar.",new A.ctM(this.a),null)],y.p)},
$S:302}
A.ctM.prototype={
$0(){return this.a.gO().ac($.dlt())},
$S:0}
A.ctV.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=E.dzY(d,new A.ctN())
if(l.length===0)return D.bEg
x=this.b
w=x.length===0
if(w)v=l
else{u=B.a8(l).i("a3<1>")
v=B.W(new B.a3(l,new A.ctO(x),u),u.i("D.E"))}x=B.a8(v).i("a3<1>")
t=B.W(new B.a3(v,new A.ctP(),x),x.i("D.E"))
x=this.a
s=x.x?t:v
u=B.a([new B.e6("Clientes",v.length,!1,!1),new B.e6("Por ler",t.length,!1,!1)],y.x)
r=x.x?1:0
u=B.a([C.bb,B.p3(!1,32,0,new A.ctQ(x),r,u)],y.p)
if(s.length===0)u.push(new B.M(K.rp,B.f(!w?"Sem conversas para \xab"+C.f.B(x.w.a.a)+"\xbb.":"Leste tudo.",m,m,m,m,C.J,m,m),m))
for(x=this.c,q=0;q<s.length;++q){w=s[q]
r=w.b
p=E.d1m(w.w)
o=s[q]
n=o.r
if(n==null)n="Sem mensagens ainda."
u.push(new E.a7X(new B.co(r,52,w.d,!1,!0,m),r,p,n,m,o.x,F.GQ,new A.ctR(x,s,q),q===s.length-1,!1,!1,m))}return u},
$S:1565}
A.ctN.prototype={
$1(d){return d.y},
$S:287}
A.ctO.prototype={
$1(d){return C.f.v(d.b.toLowerCase(),this.a)},
$S:183}
A.ctP.prototype={
$1(d){return d.x>0},
$S:183}
A.ctQ.prototype={
$1(d){var x=this.a
return x.n(new A.ctL(x,d))},
$S:9}
A.ctL.prototype={
$0(){return this.a.x=this.b===1},
$S:0}
A.ctR.prototype={
$0(){var x=this.b[this.c]
return B.ac(this.a).ah("/partner-messages/"+x.a,x,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bt,[A.d3j,A.d3i,A.ctS,A.ctV,A.ctN,A.ctO,A.ctP,A.ctQ])
w(A.GP,B.dH)
w(A.aPY,B.dE)
x(B.bN,[A.ctZ,A.ctY,A.ctU,A.ctX,A.ctM,A.ctL,A.ctR])
x(B.cj,[A.ctT,A.ctW])})()
B.bw(b.typeUniverse,JSON.parse('{"GP":{"J":[],"e":[],"h":[]},"aPY":{"a_":["GP"]}}'))
var y=(function rtii(){var x=B.A
return{T:x("ar<r<fH>>"),J:x("ar<r<eL>>"),N:x("eL"),x:x("q<e6>"),s:x("q<c>"),p:x("q<e>"),F:x("r<eL>"),P:x("a2<c,@>"),w:x("dz"),h:x("a2<c,@>?"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.bOj=new B.M(I.ro,C.hl,null)
D.bDt=x([D.bOj],y.p)
D.aHy=new E.a6E(C.HJ,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bEg=x([D.aHy],y.p)
D.bQ7=new B.Nm(C.a4f,null)
D.bTM=new B.er(0,null,0,0,null,null,D.bQ7,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"elx","dlt",()=>B.e_(new A.d3j(),null,!1,null,null,y.F))})()};
(a=>{a["RZIRbWsmPZryDh3Gh3UdAbQrMYo="]=a.current})($__dart_deferred_initializers__);