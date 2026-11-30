((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,B={
cXT(d,e){return new B.aod(d,e,null)},
Ni:function Ni(d,e){this.a=d
this.b=e},
cxE:function cxE(){},
cxD:function cxD(){},
cxF:function cxF(){},
aod:function aod(d,e,f){this.e=d
this.f=e
this.a=f},
b_j:function b_j(d,e,f){this.a=d
this.b=e
this.c=f},
b_i:function b_i(d){this.a=d},
O4:function O4(d,e,f){this.c=d
this.d=e
this.a=f},
adV:function adV(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
c6u:function c6u(d){this.a=d},
c6v:function c6v(d){this.a=d},
c6w:function c6w(d,e){this.a=d
this.b=e},
c6x:function c6x(d){this.a=d},
c6z:function c6z(d,e){this.a=d
this.b=e},
c6y:function c6y(d,e){this.a=d
this.b=e},
Z0(d,e){var w=0,v=A.m(x.e),u,t,s,r,q,p,o
var $async$Z0=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.ajs(),$async$Z0)
case 3:t=$.O()
s=t.b
s===$&&A.b()
w=4
return A.d(s.S("bookings").aj(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").W("id",d),$async$Z0)
case 4:r=g
w=5
return A.d(t.b.S("payments").aj(0,"booking_id, type, status, amount, paid_at, due_at, provider").W("booking_id",d).rP(0,"created_at"),$async$Z0)
case 5:q=g
t=J.a4(r)
if(t.gZ(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.h(t.gM(r),"partner_profiles"))
s=s==null?null:J.h(s,"business_name")
s=J.cS(s==null?"Parceiro":s)
p=s}else{s=E.cxo(s.a(J.h(t.gM(r),"events")))
p=s}}if(t.gZ(r))o=""
else{s=x.Y.a(J.h(t.gM(r),"partner_profiles"))
s=s==null?null:J.h(s,"business_name")
o=J.cS(s==null?"":s)}u=E.cSr(p,"Reserva "+(t.gZ(r)?"":G.cAT(J.h(t.gM(r),"booking_number"),o,J.h(t.gM(r),"reference"))),r,q,e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Z0,v)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
G=c[150]
H=c[415]
B=a.updateHolder(c[71],B)
D=c[414]
E=c[133]
F=c[192]
B.Ni.prototype={
gMS(d){var w=this.b
return J.n(w==null?null:J.h(w,"status"),"open")}}
B.aod.prototype={
b2(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.F($.cV1().$1(r.e),x.v),k=l.gv(l)
if(k==null)return C.a9
w=k.b
if(k.gMS(0)){l=D.a07.h(0,w==null?q:J.h(w,"reason"))
return r.a_F("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",C.fT,D.aBm,"Em disputa")}l=w!=null
v=!1
if(l)if(J.n(J.h(w,"status"),p))v=!(!k.gMS(0)&&D.a6S.u(0,k.a))
if(v){l=$.ax
v=J.a4(w)
u=D.a09.h(0,v.h(w,o))
if(u==null)u=n
v=A.w(v.h(w,m))
return r.a_F(v==null?"":v,l,C.hB,u)}if(!(!k.gMS(0)&&D.a6S.u(0,k.a)))return C.a9
v=x.p
u=A.a([],v)
if(l&&J.n(J.h(w,"status"),p)){l=$.ax
t=J.a4(w)
s=D.a09.h(0,t.h(w,o))
if(s==null)s=n
t=A.w(t.h(w,m))
C.e.p(u,A.a([r.a_F(t==null?"":t,l,C.hB,s),C.ac],v))}u.push(new A.aj(A.Ml(D.aC4,D.cac,new B.b_j(r,d,e),A.jf(q,q,q,q,q,q,q,q,q,C.X,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.v(u,C.E,C.h,C.k)},
a_F(d,e,f,g){var w=null,v=A.lj(22),u=A.aT(f,e,w,w,22),t=x.p,s=A.a([A.f(g,w,w,w,w,A.aF(w,w,e,w,w,w,w,w,w,w,w,14,w,w,C.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)C.e.p(s,A.a([C.ar,A.f(d,w,w,w,w,F.rU,w,w)],t))
return A.x(w,A.I(A.a([u,C.aj,A.a1(A.v(s,C.G,C.h,C.k),1)],t),C.G,C.h,C.k,0,w),C.r,w,w,v,w,w,w,C.bu,w,w,w)}}
B.O4.prototype={
R(){return new B.adV(new A.aG(C.ao,$.a8()))}}
B.adV.prototype={
m(){var w=this.e
w.U$=$.a8()
w.Y$=0
this.a6()},
PZ(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$PZ=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(C.f.B(m.a.a).length<10){r.n(new B.c6u(r))
w=1
break}r.n(new B.c6v(r))
t=4
p=$.O().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.aB("open_dispute",A.T(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",C.f.B(m.a.a)],x.N,o),o),$async$PZ)
case 7:m=r.c
if(m!=null)A.al(m,!1).an(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.ad(l)
if(m instanceof A.cK){q=m
r.n(new B.c6w(r,q))}else r.n(new B.c6x(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$PZ,v)},
q(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.d8(D.a07,n,n)
m.K(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.eF(m,A.t(m).i("eF<1,2>")).gX(0);v.t();){u=v.d
t=A.f(u.b,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.ax
q=s?C.t:C.x
w.push(A.rp(o,t,new A.N(!0,q,o,o,o,o,o,C.bl,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new B.c6z(p,u),o,s,r,!1,o))}w=A.a([D.cg7,C.aB,D.cdf,C.a0,A.e6(C.bj,w,C.r,C.bn,8,8),C.aD,A.cn(o,C.a8,!1,o,!0,C.y,o,A.cs(),p.e,o,o,o,o,o,2,C.P0,C.a1,!0,o,!0,o,!1,o,C.aC,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.ak,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.ax,o,C.b0,o,o,o,o)],n)
v=p.r
if(v!=null)C.e.p(w,A.a([C.M,A.f(v,o,o,o,o,D.c3s,o,o)],n))
w.push(C.a0)
n=p.f?o:p.gaUE()
v=A.c7(C.x,o,o,o,C.eA,o,C.aa,o,o,o)
w.push(new A.aj(A.bB(A.f(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o),n,v),o))
return A.dO(A.v(w,C.E,C.h,C.J),C.y,o,C.N3,o,C.au)}}
var z=a.updateTypes(["F<Ni?>(ar,c)","O4(K)","F<~>()"])
B.cxE.prototype={
$2(d,e){return this.aCm(d,e)},
aCm(d,e){var w=0,v=A.m(x.q),u,t=2,s=[],r,q,p,o,n,m
var $async$$2=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=$.O().b
p===$&&A.b()
w=7
return A.d(p.S("bookings").aj(0,"status, disputes(id, status, reason, resolution, refund_amount, admin_note, created_at)").W("id",e).c4(),$async$$2)
case 7:r=g
if(r==null){u=null
w=1
break}p=x.g.a(J.h(r,"disputes"))
if(p==null)p=C.ah
o=J.bg(p,x.P)
o.ct(0,new B.cxD())
q=o
o=A.Z(J.h(r,"status"))
p=J.aX(q)===0?null:J.fE(q)
u=new B.Ni(o,p)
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$2,v)},
$S:z+0}
B.cxD.prototype={
$2(d,e){var w="created_at"
return C.f.bu(A.Z(J.h(e,w)),A.Z(J.h(d,w)))},
$S:467}
B.cxF.prototype={
$2(d,e){return null},
$S:1467}
B.b_j.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bO(null,new B.b_i(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.ai($.cV1().$1(t.e))
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.b_i.prototype={
$1(d){var w=this.a
return new B.O4(w.e,w.f,null)},
$S:z+1}
B.c6u.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
B.c6v.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
B.c6w.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
B.c6x.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
B.c6z.prototype={
$1(d){var w=this.a
return w.n(new B.c6y(w,this.b))},
$S:10}
B.c6y.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(B.adV.prototype,"gaUE","PZ",2)})();(function inheritance(){var w=a.inherit,v=a.inheritMany
w(B.Ni,A.L)
v(A.cF,[B.cxE,B.cxD,B.cxF])
w(B.aod,A.eD)
v(A.bR,[B.b_j,B.c6u,B.c6v,B.c6w,B.c6x,B.c6y])
v(A.br,[B.b_i,B.c6z])
w(B.O4,A.E)
w(B.adV,A.X)})()
A.bz(b.typeUniverse,JSON.parse('{"O4":{"E":[],"e":[]},"aod":{"E":[],"e":[]},"adV":{"X":["O4"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.z
return{v:w("aw<Ni?>"),w:w("cb<c,c>"),p:w("q<e>"),P:w("a5<c,@>"),e:w("lB"),N:w("c"),y:w("B"),z:w("@"),g:w("r<@>?"),Y:w("a5<@,@>?"),q:w("Ni?"),H:w("~")}})();(function constants(){D.aBm=new A.aW(57450,"HeroiconsSolid",null,!1)
D.aC4=new A.aY(H.v6,18,null,null,null,null)
D.bH3={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a07=new A.cb(D.bH3,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bGX={refund_full:0,refund_partial:1,partner_favor:2}
D.a09=new A.cb(D.bGX,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bH8={confirmed:0,completed:1,payment_overdue:2}
D.a6S=new A.ec(D.bH8,3,A.z("ec<c>"))
D.c3s=new A.N(!0,C.fT,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cac=new A.C("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.cdf=new A.C("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.rU,null,null,null,null,null,null,null)
D.cg7=new A.C("Abrir disputa",null,C.rV,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"dLK","cV1",()=>C.bG.LO(0,new B.cxE(),new B.cxF(),x.q,x.N))})()};
(a=>{a["RR3PHS4iq9STlaSSn9p1OT0mpQ0="]=a.current})($__dart_deferred_initializers__);