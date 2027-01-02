((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,I,K,A={cTV:function cTV(){},cTU:function cTU(){},
dDS(){return new A.FH(null)},
FH:function FH(d){this.a=d},
aMK:function aMK(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cm0:function cm0(d){this.a=d},
cm_:function cm_(){},
clU:function clU(){},
clV:function clV(){},
clW:function clW(d,e){this.a=d
this.b=e},
clZ:function clZ(){},
clY:function clY(d){this.a=d},
clO:function clO(d){this.a=d},
clX:function clX(d,e,f){this.a=d
this.b=e
this.c=f},
clP:function clP(){},
clQ:function clQ(d){this.a=d},
clR:function clR(){},
clS:function clS(d){this.a=d},
clN:function clN(d,e){this.a=d
this.b=e},
clT:function clT(d,e,f){this.a=d
this.b=e
this.c=f}},D,E,F,L
J=c[1]
B=c[0]
C=c[2]
G=c[175]
H=c[139]
I=c[299]
K=c[271]
A=a.updateHolder(c[37],A)
D=c[361]
E=c[79]
F=c[216]
L=c[119]
A.FH.prototype={
P(){return new A.aMK(new B.aJ(C.at,$.ac()))}}
A.aMK.prototype={
af(){this.au()
this.w.am(0,new A.cm0(this))},
n(){var x=this.w
x.a0$=$.ac()
x.X$=0
this.a8()},
t(d){var x,w,v,u=this,t=null,s=u.gO(),r=s.F($.da8(),y.J),q=u.w,p=C.f.B(q.a.a)
s=s.F($.nE().$1(t),y.T)
s=s.gu(s)
if(s==null)s=C.oS
s=J.ds(s,new A.clU())
x=B.W(s,s.$ti.i("z.E"))
C.e.cd(x,new A.clV())
s=B.aO(d,C.aV,y.w).w
w=y.p
q=B.a([new G.yL(q,"Procurar conversa",!0,t),F.aaC],w)
v=x.length
if(v!==0){v=v===1?C.e.gI(x).d+" espera a proposta":""+v+" clientes esperam a proposta"
C.e.m(q,B.a([C.a_,new H.TX(v,C.e.Z(B.a([C.e.gI(x).Q.c,B.cW4(C.e.gI(x).f)],y.s),", "),new A.clW(x,d),C.vA,t)],w))}C.e.m(q,B.im(r,new A.clX(u,p.toLowerCase(),d),new A.clY(u),new A.clZ(),!1,!0,!1))
return B.cr(t,C.iT,B.bu(C.an,B.a([B.db(q,t,new B.Z(20,s.r.b+20,20,140),t,!1,!1),D.bRn],w),C.x,C.ay,t),!0,t)}}
var z=a.updateTypes([])
A.cTV.prototype={
$1(d){return this.aHU(d)},
aHU(d){var x=0,w=B.n(y.F),v,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:u=B.D3(d)
t=$.Q().b
t===$&&B.b()
s=J
x=3
return B.d(t.S("conversations").ak(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").U("partner_id",u).cJ(0,"last_message_at",!1),$async$$1)
case 3:v=s.dx(f,new A.cTU(),y.N).bz(0)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:1516}
A.cTU.prototype={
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
n=B.d6w(w,j)
m=B.y(x.h(d,"last_message"))
x=x.h(d,h)==null?j:B.de(B.a_(x.h(d,h)))
l=B.y(v?j:J.i(w,"owner_id"))
k=B.vl(B.y(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new B.eK(r,s,o,n,q,p,m,x,0,l,L.cPT(k,B.cS(B.p(v==null?"":v))),C.iD)},
$S:1517}
A.cm0.prototype={
$0(){return this.a.p(new A.cm_())},
$S:0}
A.cm_.prototype={
$0(){},
$S:0}
A.clU.prototype={
$1(d){return d.y===C.hR&&!d.ax},
$S:30}
A.clV.prototype={
$2(d,e){return d.f.bt(0,e.f)},
$S:191}
A.clW.prototype={
$0(){var x,w=this.a,v=this.b,u=y.X
if(w.length===1){x=C.e.gI(w)
w=C.e.gI(w)
u=B.ad(v).ag("/partner-requests/"+x.a,w,u)
w=u}else w=B.ad(v).ag("/partner-requests",null,u)
return w},
$S:0}
A.clZ.prototype={
$0(){return D.bBz},
$S:65}
A.clY.prototype={
$2(d,e){return B.a([new B.jH("N\xe3o foi poss\xedvel carregar.",new A.clO(this.a),null)],y.p)},
$S:295}
A.clO.prototype={
$0(){return this.a.gO().ai($.da8())},
$S:0}
A.clX.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=E.do8(d,new A.clP())
if(l.length===0)return D.bCm
x=this.b
w=x.length===0
if(w)v=l
else{u=B.a8(l).i("a6<1>")
v=B.W(new B.a6(l,new A.clQ(x),u),u.i("z.E"))}x=B.a8(v).i("a6<1>")
t=B.W(new B.a6(v,new A.clR(),x),x.i("z.E"))
x=this.a
s=x.x?t:v
u=B.a([new B.ef("Clientes",v.length,!1,!1),new B.ef("Por ler",t.length,!1,!1)],y.x)
r=x.x?1:0
u=B.a([C.bd,B.r1(!1,32,0,new A.clS(x),r,u)],y.p)
if(s.length===0)u.push(new B.M(K.qO,B.f(!w?"Sem conversas para \xab"+C.f.B(x.w.a.a)+"\xbb.":"Leste tudo.",m,m,m,m,C.J,m,m),m))
for(x=this.c,q=0;q<s.length;++q){w=s[q]
r=w.b
p=E.cS7(w.w)
o=s[q]
n=o.r
if(n==null)n="Sem mensagens ainda."
u.push(new E.a5X(new B.cj(r,52,w.d,!1,!0,m),r,p,n,m,o.x,F.FW,new A.clT(x,s,q),q===s.length-1,!1,!1,m))}return u},
$S:1519}
A.clP.prototype={
$1(d){return d.y},
$S:275}
A.clQ.prototype={
$1(d){return C.f.v(d.b.toLowerCase(),this.a)},
$S:194}
A.clR.prototype={
$1(d){return d.x>0},
$S:194}
A.clS.prototype={
$1(d){var x=this.a
return x.p(new A.clN(x,d))},
$S:10}
A.clN.prototype={
$0(){return this.a.x=this.b===1},
$S:0}
A.clT.prototype={
$0(){var x=this.b[this.c]
return B.ad(this.a).ag("/partner-messages/"+x.a,x,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bw,[A.cTV,A.cTU,A.clU,A.clX,A.clP,A.clQ,A.clR,A.clS])
w(A.FH,B.dE)
w(A.aMK,B.dy)
x(B.bP,[A.cm0,A.cm_,A.clW,A.clZ,A.clO,A.clN,A.clT])
x(B.cq,[A.clV,A.clY])})()
B.bz(b.typeUniverse,JSON.parse('{"FH":{"I":[],"e":[],"h":[]},"aMK":{"Y":["FH"]}}'))
var y=(function rtii(){var x=B.A
return{T:x("au<t<fv>>"),J:x("au<t<eK>>"),N:x("eK"),x:x("r<ef>"),s:x("r<c>"),p:x("r<e>"),F:x("t<eK>"),P:x("a4<c,@>"),w:x("dN"),h:x("a4<c,@>?"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.bM1=new B.M(I.vm,C.h5,null)
D.bBz=x([D.bM1],y.p)
D.aFU=new E.a4P(C.GJ,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bCm=x([D.aFU],y.p)
D.bNL=new B.M6(C.a31,null)
D.bRn=new B.eH(0,null,0,0,null,null,D.bNL,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e8t","da8",()=>B.ep(new A.cTV(),null,!1,null,null,y.F))})()};
(a=>{a["d1q3YL4M/oAZ9siw1V6v6A8m+3k="]=a.current})($__dart_deferred_initializers__);