((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,B={
d4t(d,e){return new B.aqb(d,e,null)},
Oq:function Oq(d,e){this.a=d
this.b=e},
cEv:function cEv(){},
cEu:function cEu(){},
cEw:function cEw(){},
aqb:function aqb(d,e,f){this.e=d
this.f=e
this.a=f},
b37:function b37(d,e,f){this.a=d
this.b=e
this.c=f},
b36:function b36(d){this.a=d},
Pa:function Pa(d,e,f){this.c=d
this.d=e
this.a=f},
afI:function afI(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
cdj:function cdj(d){this.a=d},
cdk:function cdk(d){this.a=d},
cdl:function cdl(d,e){this.a=d
this.b=e},
cdm:function cdm(d){this.a=d},
cdo:function cdo(d,e){this.a=d
this.b=e},
cdn:function cdn(d,e){this.a=d
this.b=e},
a_y(d,e){var w=0,v=A.n(x.e),u,t,s,r,q,p,o
var $async$a_y=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.alg(),$async$a_y)
case 3:t=$.P()
s=t.b
s===$&&A.b()
w=4
return A.d(s.R("bookings").al(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").V("id",d),$async$a_y)
case 4:r=g
w=5
return A.d(t.b.R("payments").al(0,"booking_id, type, status, amount, paid_at, due_at, provider").V("booking_id",d).tx(0,"created_at"),$async$a_y)
case 5:q=g
t=J.a6(r)
if(t.gY(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.i(t.gJ(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
s=J.cy(s==null?"Parceiro":s)
p=s}else{s=E.cEf(s.a(J.i(t.gJ(r),"events")))
p=s}}if(t.gY(r))o=""
else{s=x.Y.a(J.i(t.gJ(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
o=J.cy(s==null?"":s)}u=E.cZO(p,"Reserva "+(t.gY(r)?"":G.cHL(J.i(t.gJ(r),"booking_number"),o,J.i(t.gJ(r),"reference"))),r,q,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$a_y,v)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
G=c[149]
H=c[413]
B=a.updateHolder(c[71],B)
D=c[412]
E=c[132]
F=c[191]
B.Oq.prototype={
gNU(d){var w=this.b
return J.o(w==null?null:J.i(w,"status"),"open")}}
B.aqb.prototype={
b7(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.G($.d1y().$1(r.e),x.v),k=l.gv(l)
if(k==null)return C.a9
w=k.b
if(k.gNU(0)){l=D.a0S.h(0,w==null?q:J.i(w,"reason"))
return r.a13("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",C.fY,D.aC9,"Em disputa")}l=w!=null
v=!1
if(l)if(J.o(J.i(w,"status"),p))v=!(!k.gNU(0)&&D.a7I.u(0,k.a))
if(v){l=$.ay
v=J.a6(w)
u=D.a0U.h(0,v.h(w,o))
if(u==null)u=n
v=A.w(v.h(w,m))
return r.a13(v==null?"":v,l,C.hH,u)}if(!(!k.gNU(0)&&D.a7I.u(0,k.a)))return C.a9
v=x.p
u=A.a([],v)
if(l&&J.o(J.i(w,"status"),p)){l=$.ay
t=J.a6(w)
s=D.a0U.h(0,t.h(w,o))
if(s==null)s=n
t=A.w(t.h(w,m))
C.e.n(u,A.a([r.a13(t==null?"":t,l,C.hH,s),C.ad],v))}u.push(new A.am(A.Gs(D.aCN,D.caW,new B.b37(r,d,e),A.jw(q,q,q,q,q,q,q,q,q,C.X,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.x(u,C.E,C.h,C.l)},
a13(d,e,f,g){var w=null,v=A.lB(22),u=A.aY(f,e,w,w,22),t=x.p,s=A.a([A.h(g,w,w,w,w,A.aG(w,w,e,w,w,w,w,w,w,w,w,14,w,w,C.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)C.e.n(s,A.a([C.ar,A.h(d,w,w,w,w,F.t8,w,w)],t))
return A.y(w,A.L(A.a([u,C.aj,A.a5(A.x(s,C.G,C.h,C.l),1)],t),C.G,C.h,C.l,0,w),C.r,w,w,v,w,w,w,C.bu,w,w,w)}}
B.Pa.prototype={
P(){return new B.afI(new A.aI(C.an,$.ab()))}}
B.afI.prototype={
m(){var w=this.e
w.a_$=$.ab()
w.X$=0
this.a7()},
R4(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$R4=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(C.f.B(m.a.a).length<10){r.p(new B.cdj(r))
w=1
break}r.p(new B.cdk(r))
t=4
p=$.P().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.aE("open_dispute",A.R(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",C.f.B(m.a.a)],x.N,o),o),$async$R4)
case 7:m=r.c
if(m!=null)A.an(m,!1).ao(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.a9(l)
if(m instanceof A.cP){q=m
r.p(new B.cdl(r,q))}else r.p(new B.cdm(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$R4,v)},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.d7(D.a0S,n,n)
m.K(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.et(m,A.u(m).i("et<1,2>")).gW(0);v.q();){u=v.d
t=A.h(u.b,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.ay
q=s?C.t:C.x
w.push(A.rR(o,t,new A.O(!0,q,o,o,o,o,o,C.bm,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new B.cdo(p,u),o,s,r,!1,o))}w=A.a([D.cgQ,C.aA,D.cdX,C.a_,A.ei(C.bk,w,C.r,C.bp,8,8),C.aD,A.cs(o,C.a8,!1,o,!0,C.y,o,A.cv(),p.e,o,o,o,o,o,2,C.PK,C.a0,!0,o,!0,o,!1,o,C.aC,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.ak,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.ax,o,C.b2,o,o,o,o)],n)
v=p.r
if(v!=null)C.e.n(w,A.a([C.M,A.h(v,o,o,o,o,D.c49,o,o)],n))
w.push(C.a_)
n=p.f?o:p.gaXC()
v=A.cd(C.x,o,o,o,C.eF,o,C.aa,o,o,o)
w.push(new A.am(A.bE(A.h(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o),n,v),o))
return A.dT(A.x(w,C.E,C.h,C.I),C.y,o,C.NM,o,C.at)}}
var z=a.updateTypes(["D<Oq?>(at,c)","Pa(N)","D<~>()"])
B.cEv.prototype={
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
o=J.bj(p,x.P)
o.cI(0,new B.cEu())
q=o
o=A.Z(J.i(r,"status"))
p=J.aT(q)===0?null:J.fG(q)
u=new B.Oq(o,p)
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
B.cEu.prototype={
$2(d,e){var w="created_at"
return C.f.bA(A.Z(J.i(e,w)),A.Z(J.i(d,w)))},
$S:425}
B.cEw.prototype={
$2(d,e){return null},
$S:1539}
B.b37.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bP(null,new B.b36(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.ak($.d1y().$1(t.e))
return A.l(null,v)}})
return A.m($async$$0,v)},
$S:1}
B.b36.prototype={
$1(d){var w=this.a
return new B.Pa(w.e,w.f,null)},
$S:z+1}
B.cdj.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
B.cdk.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
B.cdl.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
B.cdm.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
B.cdo.prototype={
$1(d){var w=this.a
return w.p(new B.cdn(w,this.b))},
$S:10}
B.cdn.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(B.afI.prototype,"gaXC","R4",2)})();(function inheritance(){var w=a.inherit,v=a.inheritMany
w(B.Oq,A.M)
v(A.cJ,[B.cEv,B.cEu,B.cEw])
w(B.aqb,A.eK)
v(A.bU,[B.b37,B.cdj,B.cdk,B.cdl,B.cdm,B.cdn])
v(A.bt,[B.b36,B.cdo])
w(B.Pa,A.H)
w(B.afI,A.a0)})()
A.bD(b.typeUniverse,JSON.parse('{"Pa":{"H":[],"e":[],"f":[]},"aqb":{"H":[],"e":[],"f":[]},"afI":{"a0":["Pa"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.B
return{v:w("ax<Oq?>"),w:w("ca<c,c>"),p:w("r<e>"),P:w("a4<c,@>"),e:w("lU"),N:w("c"),y:w("C"),z:w("@"),g:w("t<@>?"),Y:w("a4<@,@>?"),q:w("Oq?"),H:w("~")}})();(function constants(){D.aC9=new A.b2(57450,"HeroiconsSolid",null,!1)
D.aCN=new A.b6(H.vq,18,null,null,null,null)
D.bHK={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a0S=new A.ca(D.bHK,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bHD={refund_full:0,refund_partial:1,partner_favor:2}
D.a0U=new A.ca(D.bHD,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bHP={confirmed:0,completed:1,payment_overdue:2}
D.a7I=new A.ee(D.bHP,3,A.B("ee<c>"))
D.c49=new A.O(!0,C.fY,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.caW=new A.F("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.cdX=new A.F("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.t8,null,null,null,null,null,null,null)
D.cgQ=new A.F("Abrir disputa",null,C.t9,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"dW8","d1y",()=>C.bF.MV(0,new B.cEv(),new B.cEw(),x.q,x.N))})()};
(a=>{a["QM1FTjeTuysWBER+SCG20SeH3LY="]=a.current})($__dart_deferred_initializers__);