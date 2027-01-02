((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,I,K,A={d6f:function d6f(){},d6e:function d6e(){},
dTG(){return new A.GX(null)},
GX:function GX(d){this.a=d},
aQB:function aQB(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cvx:function cvx(d){this.a=d},
cvw:function cvw(){},
cvq:function cvq(){},
cvr:function cvr(){},
cvs:function cvs(d,e){this.a=d
this.b=e},
cvv:function cvv(){},
cvu:function cvu(d){this.a=d},
cvk:function cvk(d){this.a=d},
cvt:function cvt(d,e,f){this.a=d
this.b=e
this.c=f},
cvl:function cvl(){},
cvm:function cvm(d){this.a=d},
cvn:function cvn(){},
cvo:function cvo(d){this.a=d},
cvj:function cvj(d,e){this.a=d
this.b=e},
cvp:function cvp(d,e,f){this.a=d
this.b=e
this.c=f}},D,E,F,L
J=c[1]
B=c[0]
C=c[2]
G=c[197]
H=c[156]
I=c[331]
K=c[299]
A=a.updateHolder(c[38],A)
D=c[403]
E=c[88]
F=c[245]
L=c[133]
A.GX.prototype={
P(){return new A.aQB(new B.aO(C.aw,$.ae()))}}
A.aQB.prototype={
ac(){this.an()
this.w.al(0,new A.cvx(this))},
q(){var x=this.w
x.a_$=$.ae()
x.X$=0
this.a8()},
t(d){var x,w,v,u=this,t=null,s=u.gN(),r=s.E($.doK(),y.J),q=u.w,p=C.f.C(q.a.a)
s=s.E($.o5().$1(t),y.T)
s=s.gu(s)
if(s==null)s=C.pt
s=J.dm(s,new A.cvq())
x=B.X(s,s.$ti.i("D.E"))
C.e.c9(x,new A.cvr())
s=B.aK(d,C.aJ,y.w).w
w=y.p
q=B.a([new G.x3(q,"Procurar conversa",!0,t),F.ac2],w)
v=x.length
if(v!==0){v=v===1?C.e.gI(x).d+" espera a proposta":""+v+" clientes esperam a proposta"
C.e.n(q,B.a([C.Z,new H.VA(v,C.e.Z(B.a([C.e.gI(x).Q.c,B.d8F(C.e.gI(x).f)],y.s),", "),new A.cvs(x,d),C.ws,t)],w))}C.e.n(q,B.iO(r,new A.cvt(u,p.toLowerCase(),d),new A.cvu(u),new A.cvv(),!1,!0,!1))
return B.cx(t,C.jc,B.bn(C.aj,B.a([B.d6(q,t,new B.Z(20,s.r.b+20,20,140),t,!1,!1),D.bUi],w),C.y,C.aq,t),!0,t)}}
var z=a.updateTypes([])
A.d6f.prototype={
$1(d){return this.aMh(d)},
aMh(d){var x=0,w=B.n(y.F),v,u,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:u=B.oK(d)
t=$.O().b
t===$&&B.b()
s=J
x=3
return B.d(t.R("conversations").aj(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").T("partner_id",u).cr(0,"last_message_at",!1),$async$$1)
case 3:v=s.da(f,new A.d6e(),y.N).bq(0)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:1567}
A.d6e.prototype={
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
n=B.dkO(w,j)
m=B.y(x.h(d,"last_message"))
x=x.h(d,h)==null?j:B.dn(B.a0(x.h(d,h)))
l=B.y(v?j:J.i(w,"owner_id"))
k=B.wf(B.y(v?j:J.i(w,"event_type")))
v=v?j:J.i(w,"wedding_date")
return new B.eO(r,s,o,n,q,p,m,x,0,l,L.d1Y(k,B.cp(B.o(v==null?"":v))),C.ir)},
$S:1568}
A.cvx.prototype={
$0(){return this.a.m(new A.cvw())},
$S:0}
A.cvw.prototype={
$0(){},
$S:0}
A.cvq.prototype={
$1(d){return d.y===C.hB&&!d.ax},
$S:33}
A.cvr.prototype={
$2(d,e){return d.f.bn(0,e.f)},
$S:177}
A.cvs.prototype={
$0(){var x,w=this.a,v=this.b,u=y.X
if(w.length===1){x=C.e.gI(w)
w=C.e.gI(w)
u=B.ac(v).af("/partner-requests/"+x.a,w,u)
w=u}else w=B.ac(v).af("/partner-requests",null,u)
return w},
$S:0}
A.cvv.prototype={
$0(){return D.bDN},
$S:67}
A.cvu.prototype={
$2(d,e){return B.a([new B.k_("N\xe3o foi poss\xedvel carregar.",new A.cvk(this.a),null)],y.p)},
$S:309}
A.cvk.prototype={
$0(){return this.a.gN().aa($.doK())},
$S:0}
A.cvt.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=E.dDp(d,new A.cvl())
if(l.length===0)return D.bEB
x=this.b
w=x.length===0
if(w)v=l
else{u=B.a8(l).i("a3<1>")
v=B.X(new B.a3(l,new A.cvm(x),u),u.i("D.E"))}x=B.a8(v).i("a3<1>")
t=B.X(new B.a3(v,new A.cvn(),x),x.i("D.E"))
x=this.a
s=x.x?t:v
u=B.a([new B.e6("Clientes",v.length,!1,!1),new B.e6("Por ler",t.length,!1,!1)],y.x)
r=x.x?1:0
u=B.a([C.bd,B.mQ(!1,32,0,new A.cvo(x),r,u)],y.p)
if(s.length===0)u.push(new B.I(K.rx,B.f(!w?"Sem conversas para \xab"+C.f.C(x.w.a.a)+"\xbb.":"Leste tudo.",m,m,m,m,C.G,m,m),m))
for(x=this.c,q=0;q<s.length;++q){w=s[q]
r=w.b
p=E.d4h(w.w)
o=s[q]
n=o.r
if(n==null)n="Sem mensagens ainda."
u.push(new E.a8c(new B.cn(r,52,w.d,!1,!0,m),r,p,n,m,o.x,F.H2,new A.cvp(x,s,q),q===s.length-1,!1,!1,m))}return u},
$S:1569}
A.cvl.prototype={
$1(d){return d.y},
$S:296}
A.cvm.prototype={
$1(d){return C.f.v(d.b.toLowerCase(),this.a)},
$S:208}
A.cvn.prototype={
$1(d){return d.x>0},
$S:208}
A.cvo.prototype={
$1(d){var x=this.a
return x.m(new A.cvj(x,d))},
$S:8}
A.cvj.prototype={
$0(){return this.a.x=this.b===1},
$S:0}
A.cvp.prototype={
$0(){var x=this.b[this.c]
return B.ac(this.a).af("/partner-messages/"+x.a,x,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bs,[A.d6f,A.d6e,A.cvq,A.cvt,A.cvl,A.cvm,A.cvn,A.cvo])
w(A.GX,B.dG)
w(A.aQB,B.dA)
x(B.bM,[A.cvx,A.cvw,A.cvs,A.cvv,A.cvk,A.cvj,A.cvp])
x(B.ci,[A.cvr,A.cvu])})()
B.bt(b.typeUniverse,JSON.parse('{"GX":{"K":[],"e":[],"h":[]},"aQB":{"a1":["GX"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("ar<q<fL>>"),J:x("ar<q<eO>>"),N:x("eO"),x:x("p<e6>"),s:x("p<c>"),p:x("p<e>"),F:x("q<eO>"),P:x("a2<c,@>"),w:x("dw"),h:x("a2<c,@>?"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.bOD=new B.I(I.rw,C.ht,null)
D.bDN=x([D.bOD],y.p)
D.aHP=new E.a6U(C.HT,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bEB=x([D.aHP],y.p)
D.bQE=new B.Nx(C.a4y,null)
D.bUi=new B.es(0,null,0,0,null,null,D.bQE,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"epc","doK",()=>B.dW(new A.d6f(),null,!1,null,null,y.F))})()};
(a=>{a["WfUvHpfgH0zbTnriNRbBuAGJ+3Q="]=a.current})($__dart_deferred_initializers__);