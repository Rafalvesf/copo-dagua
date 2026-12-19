((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,B={
d4H(d,e){return new B.aqe(d,e,null)},
Ov:function Ov(d,e){this.a=d
this.b=e},
cEH:function cEH(){},
cEG:function cEG(){},
cEI:function cEI(){},
aqe:function aqe(d,e,f){this.e=d
this.f=e
this.a=f},
b3e:function b3e(d,e,f){this.a=d
this.b=e
this.c=f},
b3d:function b3d(d){this.a=d},
Pg:function Pg(d,e,f){this.c=d
this.d=e
this.a=f},
afN:function afN(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
cdp:function cdp(d){this.a=d},
cdq:function cdq(d){this.a=d},
cdr:function cdr(d,e){this.a=d
this.b=e},
cds:function cds(d){this.a=d},
cdu:function cdu(d,e){this.a=d
this.b=e},
cdt:function cdt(d,e){this.a=d
this.b=e},
a_E(d,e){var w=0,v=A.n(x.e),u,t,s,r,q,p,o
var $async$a_E=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.alk(),$async$a_E)
case 3:t=$.P()
s=t.b
s===$&&A.b()
w=4
return A.d(s.R("bookings").al(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").V("id",d),$async$a_E)
case 4:r=g
w=5
return A.d(t.b.R("payments").al(0,"booking_id, type, status, amount, paid_at, due_at, provider").V("booking_id",d).tx(0,"created_at"),$async$a_E)
case 5:q=g
t=J.a6(r)
if(t.gY(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.i(t.gJ(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
s=J.cy(s==null?"Parceiro":s)
p=s}else{s=E.cEr(s.a(J.i(t.gJ(r),"events")))
p=s}}if(t.gY(r))o=""
else{s=x.Y.a(J.i(t.gJ(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
o=J.cy(s==null?"":s)}u=E.d_2(p,"Reserva "+(t.gY(r)?"":G.cHX(J.i(t.gJ(r),"booking_number"),o,J.i(t.gJ(r),"reference"))),r,q,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$a_E,v)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
G=c[150]
H=c[415]
B=a.updateHolder(c[71],B)
D=c[414]
E=c[133]
F=c[192]
B.Ov.prototype={
gNV(d){var w=this.b
return J.o(w==null?null:J.i(w,"status"),"open")}}
B.aqe.prototype={
b9(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.G($.d1N().$1(r.e),x.v),k=l.gv(l)
if(k==null)return C.a9
w=k.b
if(k.gNV(0)){l=D.a0L.h(0,w==null?q:J.i(w,"reason"))
return r.a14("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",C.fZ,D.aCj,"Em disputa")}l=w!=null
v=!1
if(l)if(J.o(J.i(w,"status"),p))v=!(!k.gNV(0)&&D.a7B.u(0,k.a))
if(v){l=$.ay
v=J.a6(w)
u=D.a0N.h(0,v.h(w,o))
if(u==null)u=n
v=A.w(v.h(w,m))
return r.a14(v==null?"":v,l,C.hJ,u)}if(!(!k.gNV(0)&&D.a7B.u(0,k.a)))return C.a9
v=x.p
u=A.a([],v)
if(l&&J.o(J.i(w,"status"),p)){l=$.ay
t=J.a6(w)
s=D.a0N.h(0,t.h(w,o))
if(s==null)s=n
t=A.w(t.h(w,m))
C.e.n(u,A.a([r.a14(t==null?"":t,l,C.hJ,s),C.ac],v))}u.push(new A.am(A.Ny(D.aD1,D.cbh,new B.b3e(r,d,e),A.jw(q,q,q,q,q,q,q,q,q,C.X,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.x(u,C.E,C.h,C.l)},
a14(d,e,f,g){var w=null,v=A.lA(22),u=A.aY(f,e,w,w,22),t=x.p,s=A.a([A.h(g,w,w,w,w,A.aH(w,w,e,w,w,w,w,w,w,w,w,14,w,w,C.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)C.e.n(s,A.a([C.ar,A.h(d,w,w,w,w,F.ta,w,w)],t))
return A.y(w,A.L(A.a([u,C.aj,A.a3(A.x(s,C.G,C.h,C.l),1)],t),C.G,C.h,C.l,0,w),C.r,w,w,v,w,w,w,C.bv,w,w,w)}}
B.Pg.prototype={
P(){return new B.afN(new A.aI(C.ao,$.ab()))}}
B.afN.prototype={
m(){var w=this.e
w.a_$=$.ab()
w.X$=0
this.a7()},
R5(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$R5=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(C.f.B(m.a.a).length<10){r.p(new B.cdp(r))
w=1
break}r.p(new B.cdq(r))
t=4
p=$.P().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.aF("open_dispute",A.S(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",C.f.B(m.a.a)],x.N,o),o),$async$R5)
case 7:m=r.c
if(m!=null)A.ao(m,!1).ao(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.a9(l)
if(m instanceof A.cP){q=m
r.p(new B.cdr(r,q))}else r.p(new B.cds(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$R5,v)},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.d8(D.a0L,n,n)
m.K(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.et(m,A.u(m).i("et<1,2>")).gW(0);v.q();){u=v.d
t=A.h(u.b,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.ay
q=s?C.t:C.x
w.push(A.rQ(o,t,new A.O(!0,q,o,o,o,o,o,C.bm,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new B.cdu(p,u),o,s,r,!1,o))}w=A.a([D.chc,C.aB,D.cek,C.a0,A.ek(C.bk,w,C.r,C.bp,8,8),C.aD,A.cs(o,C.a8,!1,o,!0,C.y,o,A.cv(),p.e,o,o,o,o,o,2,C.PD,C.a1,!0,o,!0,o,!1,o,C.aC,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.ak,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.ax,o,C.b2,o,o,o,o)],n)
v=p.r
if(v!=null)C.e.n(w,A.a([C.M,A.h(v,o,o,o,o,D.c4x,o,o)],n))
w.push(C.a0)
n=p.f?o:p.gaXC()
v=A.cc(C.x,o,o,o,C.eG,o,C.aa,o,o,o)
w.push(new A.am(A.bE(A.h(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o),n,v),o))
return A.dW(A.x(w,C.E,C.h,C.J),C.y,o,C.NE,o,C.au)}}
var z=a.updateTypes(["D<Ov?>(at,c)","Pg(N)","D<~>()"])
B.cEH.prototype={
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
if(p==null)p=C.ah
o=J.bi(p,x.P)
o.cA(0,new B.cEG())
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
B.cEG.prototype={
$2(d,e){var w="created_at"
return C.f.by(A.a_(J.i(e,w)),A.a_(J.i(d,w)))},
$S:476}
B.cEI.prototype={
$2(d,e){return null},
$S:1542}
B.b3e.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bP(null,new B.b3d(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.ak($.d1N().$1(t.e))
return A.l(null,v)}})
return A.m($async$$0,v)},
$S:1}
B.b3d.prototype={
$1(d){var w=this.a
return new B.Pg(w.e,w.f,null)},
$S:z+1}
B.cdp.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
B.cdq.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
B.cdr.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
B.cds.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
B.cdu.prototype={
$1(d){var w=this.a
return w.p(new B.cdt(w,this.b))},
$S:10}
B.cdt.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(B.afN.prototype,"gaXC","R5",2)})();(function inheritance(){var w=a.inherit,v=a.inheritMany
w(B.Ov,A.M)
v(A.cL,[B.cEH,B.cEG,B.cEI])
w(B.aqe,A.eQ)
v(A.bU,[B.b3e,B.cdp,B.cdq,B.cdr,B.cds,B.cdt])
v(A.bv,[B.b3d,B.cdu])
w(B.Pg,A.H)
w(B.afN,A.Z)})()
A.bD(b.typeUniverse,JSON.parse('{"Pg":{"H":[],"e":[],"f":[]},"aqe":{"H":[],"e":[],"f":[]},"afN":{"Z":["Pg"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.B
return{v:w("ax<Ov?>"),w:w("ca<c,c>"),p:w("r<e>"),P:w("a4<c,@>"),e:w("lU"),N:w("c"),y:w("C"),z:w("@"),g:w("t<@>?"),Y:w("a4<@,@>?"),q:w("Ov?"),H:w("~")}})();(function constants(){D.aCj=new A.b2(57450,"HeroiconsSolid",null,!1)
D.aD1=new A.b3(H.vs,18,null,null,null,null)
D.bI3={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a0L=new A.ca(D.bI3,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bHX={refund_full:0,refund_partial:1,partner_favor:2}
D.a0N=new A.ca(D.bHX,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bI8={confirmed:0,completed:1,payment_overdue:2}
D.a7B=new A.eg(D.bI8,3,A.B("eg<c>"))
D.c4x=new A.O(!0,C.fZ,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbh=new A.F("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.cek=new A.F("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.ta,null,null,null,null,null,null,null)
D.chc=new A.F("Abrir disputa",null,C.tb,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"dWs","d1N",()=>C.bH.MV(0,new B.cEH(),new B.cEI(),x.q,x.N))})()};
(a=>{a["Pv6rQjQV7EPfB/YzJbR5h6+Fe/I="]=a.current})($__dart_deferred_initializers__);