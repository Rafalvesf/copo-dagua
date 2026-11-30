((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,B={
d4k(d,e){return new B.aq7(d,e,null)},
Op:function Op(d,e){this.a=d
this.b=e},
cEo:function cEo(){},
cEn:function cEn(){},
cEp:function cEp(){},
aq7:function aq7(d,e,f){this.e=d
this.f=e
this.a=f},
b32:function b32(d,e,f){this.a=d
this.b=e
this.c=f},
b31:function b31(d){this.a=d},
Pa:function Pa(d,e,f){this.c=d
this.d=e
this.a=f},
afG:function afG(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
cdd:function cdd(d){this.a=d},
cde:function cde(d){this.a=d},
cdf:function cdf(d,e){this.a=d
this.b=e},
cdg:function cdg(d){this.a=d},
cdi:function cdi(d,e){this.a=d
this.b=e},
cdh:function cdh(d,e){this.a=d
this.b=e},
a_x(d,e){var w=0,v=A.n(x.e),u,t,s,r,q,p,o
var $async$a_x=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.ald(),$async$a_x)
case 3:t=$.P()
s=t.b
s===$&&A.b()
w=4
return A.d(s.R("bookings").al(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").V("id",d),$async$a_x)
case 4:r=g
w=5
return A.d(t.b.R("payments").al(0,"booking_id, type, status, amount, paid_at, due_at, provider").V("booking_id",d).tx(0,"created_at"),$async$a_x)
case 5:q=g
t=J.a6(r)
if(t.gY(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.i(t.gJ(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
s=J.cy(s==null?"Parceiro":s)
p=s}else{s=E.cE8(s.a(J.i(t.gJ(r),"events")))
p=s}}if(t.gY(r))o=""
else{s=x.Y.a(J.i(t.gJ(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
o=J.cy(s==null?"":s)}u=E.cZF(p,"Reserva "+(t.gY(r)?"":G.cHE(J.i(t.gJ(r),"booking_number"),o,J.i(t.gJ(r),"reference"))),r,q,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$a_x,v)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
G=c[149]
H=c[413]
B=a.updateHolder(c[71],B)
D=c[412]
E=c[132]
F=c[191]
B.Op.prototype={
gNU(d){var w=this.b
return J.o(w==null?null:J.i(w,"status"),"open")}}
B.aq7.prototype={
b8(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.G($.d1p().$1(r.e),x.v),k=l.gv(l)
if(k==null)return C.a9
w=k.b
if(k.gNU(0)){l=D.a0P.h(0,w==null?q:J.i(w,"reason"))
return r.a13("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",C.fY,D.aC9,"Em disputa")}l=w!=null
v=!1
if(l)if(J.o(J.i(w,"status"),p))v=!(!k.gNU(0)&&D.a7G.u(0,k.a))
if(v){l=$.ay
v=J.a6(w)
u=D.a0R.h(0,v.h(w,o))
if(u==null)u=n
v=A.w(v.h(w,m))
return r.a13(v==null?"":v,l,C.hH,u)}if(!(!k.gNU(0)&&D.a7G.u(0,k.a)))return C.a9
v=x.p
u=A.a([],v)
if(l&&J.o(J.i(w,"status"),p)){l=$.ay
t=J.a6(w)
s=D.a0R.h(0,t.h(w,o))
if(s==null)s=n
t=A.w(t.h(w,m))
C.e.n(u,A.a([r.a13(t==null?"":t,l,C.hH,s),C.ad],v))}u.push(new A.am(A.Gt(D.aCN,D.caQ,new B.b32(r,d,e),A.jw(q,q,q,q,q,q,q,q,q,C.X,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.x(u,C.E,C.h,C.l)},
a13(d,e,f,g){var w=null,v=A.lB(22),u=A.b_(f,e,w,w,22),t=x.p,s=A.a([A.h(g,w,w,w,w,A.aH(w,w,e,w,w,w,w,w,w,w,w,14,w,w,C.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)C.e.n(s,A.a([C.ar,A.h(d,w,w,w,w,F.t6,w,w)],t))
return A.A(w,A.M(A.a([u,C.aj,A.a5(A.x(s,C.G,C.h,C.l),1)],t),C.G,C.h,C.l,0,w),C.r,w,w,v,w,w,w,C.bu,w,w,w)}}
B.Pa.prototype={
P(){return new B.afG(new A.aI(C.an,$.aa()))}}
B.afG.prototype={
m(){var w=this.e
w.a_$=$.aa()
w.X$=0
this.a7()},
R4(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$R4=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(C.f.C(m.a.a).length<10){r.p(new B.cdd(r))
w=1
break}r.p(new B.cde(r))
t=4
p=$.P().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.aF("open_dispute",A.R(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",C.f.C(m.a.a)],x.N,o),o),$async$R4)
case 7:m=r.c
if(m!=null)A.an(m,!1).ao(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.a9(l)
if(m instanceof A.cQ){q=m
r.p(new B.cdf(r,q))}else r.p(new B.cdg(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$R4,v)},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.d7(D.a0P,n,n)
m.K(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.eq(m,A.u(m).i("eq<1,2>")).gW(0);v.q();){u=v.d
t=A.h(u.b,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.ay
q=s?C.t:C.x
w.push(A.rP(o,t,new A.O(!0,q,o,o,o,o,o,C.bm,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new B.cdi(p,u),o,s,r,!1,o))}w=A.a([D.cgK,C.aD,D.cdR,C.a0,A.em(C.bl,w,C.r,C.bq,8,8),C.aA,A.cs(o,C.a7,!1,o,!0,C.y,o,A.cv(),p.e,o,o,o,o,o,2,C.PI,C.a_,!0,o,!0,o,!1,o,C.aC,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.ak,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.ax,o,C.b2,o,o,o,o)],n)
v=p.r
if(v!=null)C.e.n(w,A.a([C.M,A.h(v,o,o,o,o,D.c43,o,o)],n))
w.push(C.a0)
n=p.f?o:p.gaXB()
v=A.cd(C.x,o,o,o,C.eE,o,C.aa,o,o,o)
w.push(new A.am(A.bE(A.h(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o),n,v),o))
return A.dT(A.x(w,C.E,C.h,C.I),C.y,o,C.NK,o,C.au)}}
var z=a.updateTypes(["D<Op?>(at,c)","Pa(N)","D<~>()"])
B.cEo.prototype={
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
o=J.bk(p,x.P)
o.cI(0,new B.cEn())
q=o
o=A.Z(J.i(r,"status"))
p=J.aT(q)===0?null:J.fG(q)
u=new B.Op(o,p)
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
B.cEn.prototype={
$2(d,e){var w="created_at"
return C.f.bD(A.Z(J.i(e,w)),A.Z(J.i(d,w)))},
$S:425}
B.cEp.prototype={
$2(d,e){return null},
$S:1539}
B.b32.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bO(null,new B.b31(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.ak($.d1p().$1(t.e))
return A.l(null,v)}})
return A.m($async$$0,v)},
$S:1}
B.b31.prototype={
$1(d){var w=this.a
return new B.Pa(w.e,w.f,null)},
$S:z+1}
B.cdd.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
B.cde.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
B.cdf.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
B.cdg.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
B.cdi.prototype={
$1(d){var w=this.a
return w.p(new B.cdh(w,this.b))},
$S:10}
B.cdh.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(B.afG.prototype,"gaXB","R4",2)})();(function inheritance(){var w=a.inherit,v=a.inheritMany
w(B.Op,A.L)
v(A.cJ,[B.cEo,B.cEn,B.cEp])
w(B.aq7,A.eK)
v(A.bT,[B.b32,B.cdd,B.cde,B.cdf,B.cdg,B.cdh])
v(A.bt,[B.b31,B.cdi])
w(B.Pa,A.H)
w(B.afG,A.a0)})()
A.bD(b.typeUniverse,JSON.parse('{"Pa":{"H":[],"e":[],"f":[]},"aq7":{"H":[],"e":[],"f":[]},"afG":{"a0":["Pa"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.B
return{v:w("ax<Op?>"),w:w("ca<c,c>"),p:w("r<e>"),P:w("a3<c,@>"),e:w("lU"),N:w("c"),y:w("C"),z:w("@"),g:w("t<@>?"),Y:w("a3<@,@>?"),q:w("Op?"),H:w("~")}})();(function constants(){D.aC9=new A.b2(57450,"HeroiconsSolid",null,!1)
D.aCN=new A.b8(H.vo,18,null,null,null,null)
D.bHE={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a0P=new A.ca(D.bHE,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bHx={refund_full:0,refund_partial:1,partner_favor:2}
D.a0R=new A.ca(D.bHx,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bHJ={confirmed:0,completed:1,payment_overdue:2}
D.a7G=new A.ee(D.bHJ,3,A.B("ee<c>"))
D.c43=new A.O(!0,C.fY,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.caQ=new A.F("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.cdR=new A.F("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.t6,null,null,null,null,null,null,null)
D.cgK=new A.F("Abrir disputa",null,C.t7,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"dVZ","d1p",()=>C.bG.MV(0,new B.cEo(),new B.cEp(),x.q,x.N))})()};
(a=>{a["WEiO+fNrE85mlM9bPhdOT5siQZE="]=a.current})($__dart_deferred_initializers__);