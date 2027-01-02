((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,I,K,A={d_T:function d_T(){},d_S:function d_S(){},
dL6(){return new A.Gc(null)},
Gc:function Gc(d){this.a=d},
aNx:function aNx(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cpc:function cpc(d){this.a=d},
cpb:function cpb(){},
cp5:function cp5(){},
cp6:function cp6(){},
cp7:function cp7(d,e){this.a=d
this.b=e},
cpa:function cpa(){},
cp9:function cp9(d){this.a=d},
cp_:function cp_(d){this.a=d},
cp8:function cp8(d,e,f){this.a=d
this.b=e
this.c=f},
cp0:function cp0(){},
cp1:function cp1(d){this.a=d},
cp2:function cp2(){},
cp3:function cp3(d){this.a=d},
coZ:function coZ(d,e){this.a=d
this.b=e},
cp4:function cp4(d,e,f){this.a=d
this.b=e
this.c=f}},D,E,F,L
J=c[1]
B=c[0]
C=c[2]
G=c[198]
H=c[156]
I=c[330]
K=c[299]
A=a.updateHolder(c[38],A)
D=c[402]
E=c[88]
F=c[245]
L=c[133]
A.Gc.prototype={
R(){return new A.aNx(new B.aK(C.ax,$.ac()))}}
A.aNx.prototype={
aa(){this.am()
this.w.ah(0,new A.cpc(this))},
p(){var x=this.w
x.U$=$.ac()
x.X$=0
this.a8()},
t(d){var x,w,v,u=this,t=null,s=u.gO(),r=s.E($.dhK(),y.J),q=u.w,p=C.f.C(q.a.a)
s=s.E($.nG().$1(t),y.T)
s=s.gu(s)
if(s==null)s=C.pf
s=J.dl(s,new A.cp5())
x=B.Z(s,s.$ti.i("D.E"))
C.e.c3(x,new A.cp6())
s=B.aE(d,C.aI,y.w).w
w=y.p
q=B.a([new G.wC(q,"Procurar conversa",!0,t),F.abr],w)
v=x.length
if(v!==0){v=v===1?C.e.gI(x).d+" espera a proposta":""+v+" clientes esperam a proposta"
C.e.n(q,B.a([C.Y,new H.Ul(v,C.e.a_(B.a([C.e.gI(x).Q.c,B.d2i(C.e.gI(x).f)],y.s),", "),new A.cp7(x,d),C.wc,t)],w))}C.e.n(q,B.ix(r,new A.cp8(u,p.toLowerCase(),d),new A.cp9(u),new A.cpa(),!1,!0,!1))
return B.cu(t,C.j7,B.bb(C.aj,B.a([B.d3(q,t,new B.Y(20,s.r.b+20,20,140),t,!1,!1),D.bTx],w),C.x,C.ao,t),!0,t)}}
var z=a.updateTypes([])
A.d_T.prototype={
$1(d){return this.aJW(d)},
aJW(d){var x=0,w=B.m(y.F),v,u,t,s
var $async$$1=B.i(function(e,f){if(e===1)return B.j(f,w)
for(;;)switch(x){case 0:u=B.of(d)
t=$.M().b
t===$&&B.b()
s=J
x=3
return B.d(t.S("conversations").ai(0,"id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)").V("partner_id",u).ck(0,"last_message_at",!1),$async$$1)
case 3:v=s.db(f,new A.d_S(),y.N).bk(0)
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$$1,w)},
$S:1496}
A.d_S.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="wedding_id",h="last_message_at"
y.P.a(d)
x=J.a6(d)
w=y.h.a(x.h(d,"events"))
v=w==null
u=B.x(v?j:J.h(w,"partner_name_1"))
t=B.x(v?j:J.h(w,"partner_name_2"))
if(u==null||u.length===0)s="Cliente"
else s=t==null||t.length===0?u:u+" & "+t
r=B.a0(x.h(d,"id"))
q=B.a0(x.h(d,i))
p=B.a0(x.h(d,"partner_id"))
o=B.a0(x.h(d,i))
n=B.ddX(w,j)
m=B.x(x.h(d,"last_message"))
x=x.h(d,h)==null?j:B.dm(B.a0(x.h(d,h)))
l=B.x(v?j:J.h(w,"owner_id"))
k=B.vQ(B.x(v?j:J.h(w,"event_type")))
v=v?j:J.h(w,"wedding_date")
return new B.eH(r,s,o,n,q,p,m,x,0,l,L.cWG(k,B.co(B.n(v==null?"":v))),C.ik)},
$S:1497}
A.cpc.prototype={
$0(){return this.a.m(new A.cpb())},
$S:0}
A.cpb.prototype={
$0(){},
$S:0}
A.cp5.prototype={
$1(d){return d.y===C.hw&&!d.ax},
$S:32}
A.cp6.prototype={
$2(d,e){return d.f.bj(0,e.f)},
$S:201}
A.cp7.prototype={
$0(){var x,w=this.a,v=this.b,u=y.X
if(w.length===1){x=C.e.gI(w)
w=C.e.gI(w)
u=B.aa(v).ae("/partner-requests/"+x.a,w,u)
w=u}else w=B.aa(v).ae("/partner-requests",null,u)
return w},
$S:0}
A.cpa.prototype={
$0(){return D.bDc},
$S:67}
A.cp9.prototype={
$2(d,e){return B.a([new B.jN("N\xe3o foi poss\xedvel carregar.",new A.cp_(this.a),null)],y.p)},
$S:236}
A.cp_.prototype={
$0(){return this.a.gO().a9($.dhK())},
$S:0}
A.cp8.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=E.dvM(d,new A.cp0())
if(l.length===0)return D.bE0
x=this.b
w=x.length===0
if(w)v=l
else{u=B.a7(l).i("a2<1>")
v=B.Z(new B.a2(l,new A.cp1(x),u),u.i("D.E"))}x=B.a7(v).i("a2<1>")
t=B.Z(new B.a2(v,new A.cp2(),x),x.i("D.E"))
x=this.a
s=x.x?t:v
u=B.a([new B.dV("Clientes",v.length,!1,!1),new B.dV("Por ler",t.length,!1,!1)],y.x)
r=x.x?1:0
u=B.a([C.bd,B.m6(!1,32,0,new A.cp3(x),r,u)],y.p)
if(s.length===0)u.push(new B.H(K.rj,B.f(!w?"Sem conversas para \xab"+C.f.C(x.w.a.a)+"\xbb.":"Leste tudo.",m,m,m,m,m,C.G,m,m),m))
for(x=this.c,q=0;q<s.length;++q){w=s[q]
r=w.b
p=E.cYV(w.w)
o=s[q]
n=o.r
if(n==null)n="Sem mensagens ainda."
u.push(new E.a6E(new B.cm(r,52,w.d,!1,!0,m),r,p,n,m,o.x,F.GC,new A.cp4(x,s,q),q===s.length-1,!1,!1,m))}return u},
$S:1498}
A.cp0.prototype={
$1(d){return d.y},
$S:245}
A.cp1.prototype={
$1(d){return C.f.v(d.b.toLowerCase(),this.a)},
$S:177}
A.cp2.prototype={
$1(d){return d.x>0},
$S:177}
A.cp3.prototype={
$1(d){var x=this.a
return x.m(new A.coZ(x,d))},
$S:8}
A.coZ.prototype={
$0(){return this.a.x=this.b===1},
$S:0}
A.cp4.prototype={
$0(){var x=this.b[this.c]
return B.aa(this.a).ae("/partner-messages/"+x.a,x,y.X)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bo,[A.d_T,A.d_S,A.cp5,A.cp8,A.cp0,A.cp1,A.cp2,A.cp3])
w(A.Gc,B.dC)
w(A.aNx,B.dx)
x(B.bN,[A.cpc,A.cpb,A.cp7,A.cpa,A.cp_,A.coZ,A.cp4])
x(B.cf,[A.cp6,A.cp9])})()
B.bp(b.typeUniverse,JSON.parse('{"Gc":{"I":[],"e":[]},"aNx":{"a_":["Gc"]}}'))
var y=(function rtii(){var x=B.A
return{T:x("aq<r<fF>>"),J:x("aq<r<eH>>"),N:x("eH"),x:x("o<dV>"),s:x("o<c>"),p:x("o<e>"),F:x("r<eH>"),P:x("a4<c,@>"),w:x("dr"),h:x("a4<c,@>?"),X:x("R?")}})();(function constants(){var x=a.makeConstList
D.bNW=new B.H(I.ri,C.ho,null)
D.bDc=x([D.bNW],y.p)
D.aHa=new E.a5i(C.Hv,"Ainda sem conversas","Quando um cliente te pedir um or\xe7amento, a conversa aparece aqui.",null,null,180,!1,null)
D.bE0=x([D.aHa],y.p)
D.bPT=new B.Ms(C.a40,null)
D.bTx=new B.ee(0,null,0,0,null,null,D.bPT,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ef_","dhK",()=>B.dM(new A.d_T(),null,!1,null,null,y.F))})()};
(a=>{a["W0OhKidoaCO7BC1fV8ln2lApK1o="]=a.current})($__dart_deferred_initializers__);