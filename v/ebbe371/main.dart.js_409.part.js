((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,B={
d5r(d,e){return new B.aql(d,e,null)},
OA:function OA(d,e){this.a=d
this.b=e},
cFi:function cFi(){},
cFh:function cFh(){},
cFj:function cFj(){},
aql:function aql(d,e,f){this.e=d
this.f=e
this.a=f},
b3u:function b3u(d,e,f){this.a=d
this.b=e
this.c=f},
b3t:function b3t(d){this.a=d},
Pl:function Pl(d,e,f){this.c=d
this.d=e
this.a=f},
afS:function afS(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
cdJ:function cdJ(d){this.a=d},
cdK:function cdK(d){this.a=d},
cdL:function cdL(d,e){this.a=d
this.b=e},
cdM:function cdM(d){this.a=d},
cdO:function cdO(d,e){this.a=d
this.b=e},
cdN:function cdN(d,e){this.a=d
this.b=e},
a_K(d,e){var w=0,v=A.n(x.e),u,t,s,r,q,p,o
var $async$a_K=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.als(),$async$a_K)
case 3:t=$.P()
s=t.b
s===$&&A.b()
w=4
return A.d(s.R("bookings").ak(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").V("id",d),$async$a_K)
case 4:r=g
w=5
return A.d(t.b.R("payments").ak(0,"booking_id, type, status, amount, paid_at, due_at, provider").V("booking_id",d).tx(0,"created_at"),$async$a_K)
case 5:q=g
t=J.a6(r)
if(t.gY(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.i(t.gJ(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
s=J.cy(s==null?"Parceiro":s)
p=s}else{s=E.cF2(s.a(J.i(t.gJ(r),"events")))
p=s}}if(t.gY(r))o=""
else{s=x.Y.a(J.i(t.gJ(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
o=J.cy(s==null?"":s)}u=E.d_K(p,"Reserva "+(t.gY(r)?"":G.cIz(J.i(t.gJ(r),"booking_number"),o,J.i(t.gJ(r),"reference"))),r,q,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$a_K,v)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
G=c[149]
H=c[413]
B=a.updateHolder(c[71],B)
D=c[412]
E=c[132]
F=c[189]
B.OA.prototype={
gNW(d){var w=this.b
return J.o(w==null?null:J.i(w,"status"),"open")}}
B.aql.prototype={
b7(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.F($.d2w().$1(r.e),x.v),k=l.gv(l)
if(k==null)return C.a7
w=k.b
if(k.gNW(0)){l=D.a0U.h(0,w==null?q:J.i(w,"reason"))
return r.a16("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",C.h4,D.aCC,"Em disputa")}l=w!=null
v=!1
if(l)if(J.o(J.i(w,"status"),p))v=!(!k.gNW(0)&&D.a7L.u(0,k.a))
if(v){l=$.ay
v=J.a6(w)
u=D.a0W.h(0,v.h(w,o))
if(u==null)u=n
v=A.w(v.h(w,m))
return r.a16(v==null?"":v,l,C.hK,u)}if(!(!k.gNW(0)&&D.a7L.u(0,k.a)))return C.a7
v=x.p
u=A.a([],v)
if(l&&J.o(J.i(w,"status"),p)){l=$.ay
t=J.a6(w)
s=D.a0W.h(0,t.h(w,o))
if(s==null)s=n
t=A.w(t.h(w,m))
C.e.n(u,A.a([r.a16(t==null?"":t,l,C.hK,s),C.ac],v))}u.push(new A.am(A.ND(D.aDl,D.cc1,new B.b3u(r,d,e),A.jR(q,q,q,q,q,q,q,q,q,C.Y,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.x(u,C.E,C.h,C.k)},
a16(d,e,f,g){var w=null,v=A.lz(22),u=A.aY(f,e,w,w,22),t=x.p,s=A.a([A.h(g,w,w,w,w,A.aH(w,w,e,w,w,w,w,w,w,w,w,14,w,w,C.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)C.e.n(s,A.a([C.aw,A.h(d,w,w,w,w,F.ze,w,w)],t))
return A.y(w,A.K(A.a([u,C.ah,A.a2(A.x(s,C.G,C.h,C.k),1)],t),C.G,C.h,C.k,0,w),C.r,w,w,v,w,w,w,C.bw,w,w,w)}}
B.Pl.prototype={
P(){return new B.afS(new A.aI(C.ap,$.aa()))}}
B.afS.prototype={
m(){var w=this.e
w.a0$=$.aa()
w.X$=0
this.a7()},
R6(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$R6=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(C.f.B(m.a.a).length<10){r.p(new B.cdJ(r))
w=1
break}r.p(new B.cdK(r))
t=4
p=$.P().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.aE("open_dispute",A.S(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",C.f.B(m.a.a)],x.N,o),o),$async$R6)
case 7:m=r.c
if(m!=null)A.ap(m,!1).ap(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.a9(l)
if(m instanceof A.cP){q=m
r.p(new B.cdL(r,q))}else r.p(new B.cdM(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$R6,v)},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.d8(D.a0U,n,n)
m.K(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.es(m,A.u(m).i("es<1,2>")).gW(0);v.q();){u=v.d
t=A.h(u.b,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.ay
q=s?C.t:C.y
w.push(A.rU(o,t,new A.O(!0,q,o,o,o,o,o,C.bl,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new B.cdO(p,u),o,s,r,!1,o))}w=A.a([D.ci_,C.aD,D.cf7,C.a_,A.eq(C.bn,w,C.r,C.bt,8,8),C.aE,A.cr(o,C.aa,!1,o,!0,C.x,o,A.cv(),p.e,o,o,o,o,o,2,C.PK,C.a1,!0,o,!0,o,!1,o,C.aC,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.al,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.ay,o,C.b4,o,o,o,o)],n)
v=p.r
if(v!=null)C.e.n(w,A.a([C.M,A.h(v,o,o,o,o,D.c5i,o,o)],n))
w.push(C.a_)
n=p.f?o:p.gaXH()
v=A.cc(C.a4,o,o,o,C.eI,o,C.ad,o,o,o)
w.push(new A.am(A.bF(A.h(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o),n,v),o))
return A.dW(A.x(w,C.E,C.h,C.J),C.x,o,C.NK,o,C.av)}}
var z=a.updateTypes(["D<OA?>(at,c)","Pl(M)","D<~>()"])
B.cFi.prototype={
$2(d,e){return this.aEV(d,e)},
aEV(d,e){var w=0,v=A.n(x.q),u,t=2,s=[],r,q,p,o,n,m
var $async$$2=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=$.P().b
p===$&&A.b()
w=7
return A.d(p.R("bookings").ak(0,"status, disputes(id, status, reason, resolution, refund_amount, admin_note, created_at)").V("id",e).c8(),$async$$2)
case 7:r=g
if(r==null){u=null
w=1
break}p=x.g.a(J.i(r,"disputes"))
if(p==null)p=C.ai
o=J.bf(p,x.P)
o.cu(0,new B.cFh())
q=o
o=A.Y(J.i(r,"status"))
p=J.aU(q)===0?null:J.fJ(q)
u=new B.OA(o,p)
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$$2,v)},
$S:z+0}
B.cFh.prototype={
$2(d,e){var w="created_at"
return C.f.by(A.Y(J.i(e,w)),A.Y(J.i(d,w)))},
$S:493}
B.cFj.prototype={
$2(d,e){return null},
$S:1545}
B.b3u.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bQ(null,new B.b3t(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.aj($.d2w().$1(t.e))
return A.l(null,v)}})
return A.m($async$$0,v)},
$S:1}
B.b3t.prototype={
$1(d){var w=this.a
return new B.Pl(w.e,w.f,null)},
$S:z+1}
B.cdJ.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
B.cdK.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
B.cdL.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
B.cdM.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
B.cdO.prototype={
$1(d){var w=this.a
return w.p(new B.cdN(w,this.b))},
$S:10}
B.cdN.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(B.afS.prototype,"gaXH","R6",2)})();(function inheritance(){var w=a.inherit,v=a.inheritMany
w(B.OA,A.N)
v(A.cJ,[B.cFi,B.cFh,B.cFj])
w(B.aql,A.eQ)
v(A.bR,[B.b3u,B.cdJ,B.cdK,B.cdL,B.cdM,B.cdN])
v(A.by,[B.b3t,B.cdO])
w(B.Pl,A.H)
w(B.afS,A.a_)})()
A.bE(b.typeUniverse,JSON.parse('{"Pl":{"H":[],"e":[],"f":[]},"aql":{"H":[],"e":[],"f":[]},"afS":{"a_":["Pl"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.C
return{v:w("ax<OA?>"),w:w("ca<c,c>"),p:w("r<e>"),P:w("a4<c,@>"),e:w("lV"),N:w("c"),y:w("B"),z:w("@"),g:w("t<@>?"),Y:w("a4<@,@>?"),q:w("OA?"),H:w("~")}})();(function constants(){D.aCC=new A.b3(57450,"HeroiconsSolid",null,!1)
D.aDl=new A.b2(H.vr,18,null,null,null,null)
D.bID={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a0U=new A.ca(D.bID,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bIw={refund_full:0,refund_partial:1,partner_favor:2}
D.a0W=new A.ca(D.bIw,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bII={confirmed:0,completed:1,payment_overdue:2}
D.a7L=new A.ei(D.bII,3,A.C("ei<c>"))
D.c5i=new A.O(!0,C.h4,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cc1=new A.E("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.cf7=new A.E("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.ze,null,null,null,null,null,null,null)
D.ci_=new A.E("Abrir disputa",null,C.ta,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"dXi","d2w",()=>C.bv.MW(0,new B.cFi(),new B.cFj(),x.q,x.N))})()};
(a=>{a["aJQgzmAlwWghALBGNMm+6waM2AU="]=a.current})($__dart_deferred_initializers__);