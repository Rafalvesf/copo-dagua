((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,B={
d4D(d,e){return new B.aqc(d,e,null)},
Ov:function Ov(d,e){this.a=d
this.b=e},
cED:function cED(){},
cEC:function cEC(){},
cEE:function cEE(){},
aqc:function aqc(d,e,f){this.e=d
this.f=e
this.a=f},
b3c:function b3c(d,e,f){this.a=d
this.b=e
this.c=f},
b3b:function b3b(d){this.a=d},
Pg:function Pg(d,e,f){this.c=d
this.d=e
this.a=f},
afL:function afL(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
cdl:function cdl(d){this.a=d},
cdm:function cdm(d){this.a=d},
cdn:function cdn(d,e){this.a=d
this.b=e},
cdo:function cdo(d){this.a=d},
cdq:function cdq(d,e){this.a=d
this.b=e},
cdp:function cdp(d,e){this.a=d
this.b=e},
a_D(d,e){var w=0,v=A.n(x.e),u,t,s,r,q,p,o
var $async$a_D=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.ali(),$async$a_D)
case 3:t=$.P()
s=t.b
s===$&&A.b()
w=4
return A.d(s.R("bookings").al(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").V("id",d),$async$a_D)
case 4:r=g
w=5
return A.d(t.b.R("payments").al(0,"booking_id, type, status, amount, paid_at, due_at, provider").V("booking_id",d).tx(0,"created_at"),$async$a_D)
case 5:q=g
t=J.a6(r)
if(t.gY(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.i(t.gJ(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
s=J.cy(s==null?"Parceiro":s)
p=s}else{s=E.cEn(s.a(J.i(t.gJ(r),"events")))
p=s}}if(t.gY(r))o=""
else{s=x.Y.a(J.i(t.gJ(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
o=J.cy(s==null?"":s)}u=E.cZZ(p,"Reserva "+(t.gY(r)?"":G.cHT(J.i(t.gJ(r),"booking_number"),o,J.i(t.gJ(r),"reference"))),r,q,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$a_D,v)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
G=c[151]
H=c[419]
B=a.updateHolder(c[71],B)
D=c[418]
E=c[134]
F=c[193]
B.Ov.prototype={
gNV(d){var w=this.b
return J.o(w==null?null:J.i(w,"status"),"open")}}
B.aqc.prototype={
b9(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.G($.d1J().$1(r.e),x.v),k=l.gv(l)
if(k==null)return C.aa
w=k.b
if(k.gNV(0)){l=D.a0O.h(0,w==null?q:J.i(w,"reason"))
return r.a14("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",C.fZ,D.aCm,"Em disputa")}l=w!=null
v=!1
if(l)if(J.o(J.i(w,"status"),p))v=!(!k.gNV(0)&&D.a7E.u(0,k.a))
if(v){l=$.ay
v=J.a6(w)
u=D.a0Q.h(0,v.h(w,o))
if(u==null)u=n
v=A.x(v.h(w,m))
return r.a14(v==null?"":v,l,C.hJ,u)}if(!(!k.gNV(0)&&D.a7E.u(0,k.a)))return C.aa
v=x.p
u=A.a([],v)
if(l&&J.o(J.i(w,"status"),p)){l=$.ay
t=J.a6(w)
s=D.a0Q.h(0,t.h(w,o))
if(s==null)s=n
t=A.x(t.h(w,m))
C.e.n(u,A.a([r.a14(t==null?"":t,l,C.hJ,s),C.ad],v))}u.push(new A.am(A.Ny(D.aD4,D.cbr,new B.b3c(r,d,e),A.jw(q,q,q,q,q,q,q,q,q,C.X,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.w(u,C.E,C.h,C.l)},
a14(d,e,f,g){var w=null,v=A.lA(22),u=A.aZ(f,e,w,w,22),t=x.p,s=A.a([A.h(g,w,w,w,w,A.aH(w,w,e,w,w,w,w,w,w,w,w,14,w,w,C.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)C.e.n(s,A.a([C.av,A.h(d,w,w,w,w,F.t7,w,w)],t))
return A.z(w,A.L(A.a([u,C.aj,A.a2(A.w(s,C.G,C.h,C.l),1)],t),C.G,C.h,C.l,0,w),C.r,w,w,v,w,w,w,C.bw,w,w,w)}}
B.Pg.prototype={
P(){return new B.afL(new A.aI(C.ap,$.ab()))}}
B.afL.prototype={
m(){var w=this.e
w.a_$=$.ab()
w.X$=0
this.a7()},
R5(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$R5=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(C.f.B(m.a.a).length<10){r.p(new B.cdl(r))
w=1
break}r.p(new B.cdm(r))
t=4
p=$.P().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.aF("open_dispute",A.S(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",C.f.B(m.a.a)],x.N,o),o),$async$R5)
case 7:m=r.c
if(m!=null)A.ap(m,!1).ao(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.a9(l)
if(m instanceof A.cP){q=m
r.p(new B.cdn(r,q))}else r.p(new B.cdo(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$R5,v)},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.d7(D.a0O,n,n)
m.K(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.et(m,A.u(m).i("et<1,2>")).gW(0);v.q();){u=v.d
t=A.h(u.b,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.ay
q=s?C.t:C.y
w.push(A.rQ(o,t,new A.O(!0,q,o,o,o,o,o,C.bn,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new B.cdq(p,u),o,s,r,!1,o))}w=A.a([D.chm,C.aC,D.ceu,C.a0,A.eq(C.bm,w,C.r,C.bu,8,8),C.aE,A.cs(o,C.a9,!1,o,!0,C.x,o,A.cv(),p.e,o,o,o,o,o,2,C.PF,C.a1,!0,o,!0,o,!1,o,C.aD,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.al,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.ay,o,C.b3,o,o,o,o)],n)
v=p.r
if(v!=null)C.e.n(w,A.a([C.M,A.h(v,o,o,o,o,D.c4G,o,o)],n))
w.push(C.a0)
n=p.f?o:p.gaXB()
v=A.cc(C.a4,o,o,o,C.eG,o,C.ac,o,o,o)
w.push(new A.am(A.bE(A.h(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o),n,v),o))
return A.dW(A.w(w,C.E,C.h,C.J),C.x,o,C.NF,o,C.au)}}
var z=a.updateTypes(["D<Ov?>(at,c)","Pg(N)","D<~>()"])
B.cED.prototype={
$2(d,e){return this.aET(d,e)},
aET(d,e){var w=0,v=A.n(x.q),u,t=2,s=[],r,q,p,o,n,m
var $async$$2=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=$.P().b
p===$&&A.b()
w=7
return A.d(p.R("bookings").al(0,"status, disputes(id, status, reason, resolution, refund_amount, admin_note, created_at)").V("id",e).c8(),$async$$2)
case 7:r=g
if(r==null){u=null
w=1
break}p=x.g.a(J.i(r,"disputes"))
if(p==null)p=C.ai
o=J.bi(p,x.P)
o.cA(0,new B.cEC())
q=o
o=A.a_(J.i(r,"status"))
p=J.aT(q)===0?null:J.fJ(q)
u=new B.Ov(o,p)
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
B.cEC.prototype={
$2(d,e){var w="created_at"
return C.f.by(A.a_(J.i(e,w)),A.a_(J.i(d,w)))},
$S:476}
B.cEE.prototype={
$2(d,e){return null},
$S:1542}
B.b3c.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bP(null,new B.b3b(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.ak($.d1J().$1(t.e))
return A.l(null,v)}})
return A.m($async$$0,v)},
$S:1}
B.b3b.prototype={
$1(d){var w=this.a
return new B.Pg(w.e,w.f,null)},
$S:z+1}
B.cdl.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
B.cdm.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
B.cdn.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
B.cdo.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
B.cdq.prototype={
$1(d){var w=this.a
return w.p(new B.cdp(w,this.b))},
$S:10}
B.cdp.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(B.afL.prototype,"gaXB","R5",2)})();(function inheritance(){var w=a.inherit,v=a.inheritMany
w(B.Ov,A.M)
v(A.cL,[B.cED,B.cEC,B.cEE])
w(B.aqc,A.eP)
v(A.bQ,[B.b3c,B.cdl,B.cdm,B.cdn,B.cdo,B.cdp])
v(A.bv,[B.b3b,B.cdq])
w(B.Pg,A.H)
w(B.afL,A.Z)})()
A.bC(b.typeUniverse,JSON.parse('{"Pg":{"H":[],"e":[],"f":[]},"aqc":{"H":[],"e":[],"f":[]},"afL":{"Z":["Pg"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.B
return{v:w("ax<Ov?>"),w:w("ca<c,c>"),p:w("r<e>"),P:w("a4<c,@>"),e:w("lU"),N:w("c"),y:w("C"),z:w("@"),g:w("t<@>?"),Y:w("a4<@,@>?"),q:w("Ov?"),H:w("~")}})();(function constants(){D.aCm=new A.b2(57450,"HeroiconsSolid",null,!1)
D.aD4=new A.b3(H.vr,18,null,null,null,null)
D.bIb={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a0O=new A.ca(D.bIb,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bI4={refund_full:0,refund_partial:1,partner_favor:2}
D.a0Q=new A.ca(D.bI4,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bIg={confirmed:0,completed:1,payment_overdue:2}
D.a7E=new A.eg(D.bIg,3,A.B("eg<c>"))
D.c4G=new A.O(!0,C.fZ,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbr=new A.F("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.ceu=new A.F("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.t7,null,null,null,null,null,null,null)
D.chm=new A.F("Abrir disputa",null,C.t8,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"dWp","d1J",()=>C.bH.MV(0,new B.cED(),new B.cEE(),x.q,x.N))})()};
(a=>{a["6wLcGesNURtwvcJb/Eq7tPYyDo4="]=a.current})($__dart_deferred_initializers__);