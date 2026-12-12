((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,B={
d51(d,e){return new B.aqi(d,e,null)},
Oy:function Oy(d,e){this.a=d
this.b=e},
cEX:function cEX(){},
cEW:function cEW(){},
cEY:function cEY(){},
aqi:function aqi(d,e,f){this.e=d
this.f=e
this.a=f},
b3o:function b3o(d,e,f){this.a=d
this.b=e
this.c=f},
b3n:function b3n(d){this.a=d},
Pj:function Pj(d,e,f){this.c=d
this.d=e
this.a=f},
afR:function afR(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
cdE:function cdE(d){this.a=d},
cdF:function cdF(d){this.a=d},
cdG:function cdG(d,e){this.a=d
this.b=e},
cdH:function cdH(d){this.a=d},
cdJ:function cdJ(d,e){this.a=d
this.b=e},
cdI:function cdI(d,e){this.a=d
this.b=e},
a_I(d,e){var w=0,v=A.n(x.e),u,t,s,r,q,p,o
var $async$a_I=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.alp(),$async$a_I)
case 3:t=$.P()
s=t.b
s===$&&A.b()
w=4
return A.d(s.R("bookings").al(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").V("id",d),$async$a_I)
case 4:r=g
w=5
return A.d(t.b.R("payments").al(0,"booking_id, type, status, amount, paid_at, due_at, provider").V("booking_id",d).tx(0,"created_at"),$async$a_I)
case 5:q=g
t=J.a6(r)
if(t.gY(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.i(t.gJ(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
s=J.cy(s==null?"Parceiro":s)
p=s}else{s=E.cEH(s.a(J.i(t.gJ(r),"events")))
p=s}}if(t.gY(r))o=""
else{s=x.Y.a(J.i(t.gJ(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
o=J.cy(s==null?"":s)}u=E.d_l(p,"Reserva "+(t.gY(r)?"":G.cIc(J.i(t.gJ(r),"booking_number"),o,J.i(t.gJ(r),"reference"))),r,q,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$a_I,v)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
G=c[149]
H=c[412]
B=a.updateHolder(c[71],B)
D=c[411]
E=c[132]
F=c[189]
B.Oy.prototype={
gNV(d){var w=this.b
return J.o(w==null?null:J.i(w,"status"),"open")}}
B.aqi.prototype={
b8(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.G($.d25().$1(r.e),x.v),k=l.gv(l)
if(k==null)return C.a7
w=k.b
if(k.gNV(0)){l=D.a0R.h(0,w==null?q:J.i(w,"reason"))
return r.a16("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",C.h1,D.aCr,"Em disputa")}l=w!=null
v=!1
if(l)if(J.o(J.i(w,"status"),p))v=!(!k.gNV(0)&&D.a7H.u(0,k.a))
if(v){l=$.ay
v=J.a6(w)
u=D.a0T.h(0,v.h(w,o))
if(u==null)u=n
v=A.w(v.h(w,m))
return r.a16(v==null?"":v,l,C.hJ,u)}if(!(!k.gNV(0)&&D.a7H.u(0,k.a)))return C.a7
v=x.p
u=A.a([],v)
if(l&&J.o(J.i(w,"status"),p)){l=$.ay
t=J.a6(w)
s=D.a0T.h(0,t.h(w,o))
if(s==null)s=n
t=A.w(t.h(w,m))
C.e.n(u,A.a([r.a16(t==null?"":t,l,C.hJ,s),C.ad],v))}u.push(new A.am(A.NB(D.aD9,D.cbI,new B.b3o(r,d,e),A.jw(q,q,q,q,q,q,q,q,q,C.Y,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.x(u,C.E,C.h,C.l)},
a16(d,e,f,g){var w=null,v=A.lA(22),u=A.aY(f,e,w,w,22),t=x.p,s=A.a([A.h(g,w,w,w,w,A.aI(w,w,e,w,w,w,w,w,w,w,w,14,w,w,C.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)C.e.n(s,A.a([C.av,A.h(d,w,w,w,w,F.t7,w,w)],t))
return A.y(w,A.L(A.a([u,C.ai,A.a3(A.x(s,C.G,C.h,C.l),1)],t),C.G,C.h,C.l,0,w),C.r,w,w,v,w,w,w,C.bw,w,w,w)}}
B.Pj.prototype={
P(){return new B.afR(new A.aH(C.ap,$.ab()))}}
B.afR.prototype={
m(){var w=this.e
w.a_$=$.ab()
w.X$=0
this.a7()},
R5(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$R5=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(C.f.B(m.a.a).length<10){r.p(new B.cdE(r))
w=1
break}r.p(new B.cdF(r))
t=4
p=$.P().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.aE("open_dispute",A.S(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",C.f.B(m.a.a)],x.N,o),o),$async$R5)
case 7:m=r.c
if(m!=null)A.ap(m,!1).ao(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.a9(l)
if(m instanceof A.cP){q=m
r.p(new B.cdG(r,q))}else r.p(new B.cdH(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$R5,v)},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.d8(D.a0R,n,n)
m.K(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.et(m,A.u(m).i("et<1,2>")).gW(0);v.q();){u=v.d
t=A.h(u.b,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.ay
q=s?C.t:C.y
w.push(A.rR(o,t,new A.O(!0,q,o,o,o,o,o,C.bn,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new B.cdJ(p,u),o,s,r,!1,o))}w=A.a([D.chG,C.aC,D.ceO,C.a0,A.eq(C.bm,w,C.r,C.bu,8,8),C.aE,A.cs(o,C.aa,!1,o,!0,C.x,o,A.cv(),p.e,o,o,o,o,o,2,C.PH,C.a1,!0,o,!0,o,!1,o,C.aD,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.al,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.ay,o,C.b3,o,o,o,o)],n)
v=p.r
if(v!=null)C.e.n(w,A.a([C.M,A.h(v,o,o,o,o,D.c4X,o,o)],n))
w.push(C.a0)
n=p.f?o:p.gaXF()
v=A.cc(C.a4,o,o,o,C.eG,o,C.ab,o,o,o)
w.push(new A.am(A.bE(A.h(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o),n,v),o))
return A.dW(A.x(w,C.E,C.h,C.J),C.x,o,C.NG,o,C.au)}}
var z=a.updateTypes(["D<Oy?>(at,c)","Pj(M)","D<~>()"])
B.cEX.prototype={
$2(d,e){return this.aEU(d,e)},
aEU(d,e){var w=0,v=A.n(x.q),u,t=2,s=[],r,q,p,o,n,m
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
o=J.bf(p,x.P)
o.cA(0,new B.cEW())
q=o
o=A.Y(J.i(r,"status"))
p=J.aU(q)===0?null:J.fJ(q)
u=new B.Oy(o,p)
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
B.cEW.prototype={
$2(d,e){var w="created_at"
return C.f.by(A.Y(J.i(e,w)),A.Y(J.i(d,w)))},
$S:492}
B.cEY.prototype={
$2(d,e){return null},
$S:1546}
B.b3o.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bP(null,new B.b3n(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.aj($.d25().$1(t.e))
return A.l(null,v)}})
return A.m($async$$0,v)},
$S:1}
B.b3n.prototype={
$1(d){var w=this.a
return new B.Pj(w.e,w.f,null)},
$S:z+1}
B.cdE.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
B.cdF.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
B.cdG.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
B.cdH.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
B.cdJ.prototype={
$1(d){var w=this.a
return w.p(new B.cdI(w,this.b))},
$S:10}
B.cdI.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(B.afR.prototype,"gaXF","R5",2)})();(function inheritance(){var w=a.inherit,v=a.inheritMany
w(B.Oy,A.N)
v(A.cJ,[B.cEX,B.cEW,B.cEY])
w(B.aqi,A.eQ)
v(A.bQ,[B.b3o,B.cdE,B.cdF,B.cdG,B.cdH,B.cdI])
v(A.bx,[B.b3n,B.cdJ])
w(B.Pj,A.H)
w(B.afR,A.a_)})()
A.bD(b.typeUniverse,JSON.parse('{"Pj":{"H":[],"e":[],"f":[]},"aqi":{"H":[],"e":[],"f":[]},"afR":{"a_":["Pj"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.B
return{v:w("ax<Oy?>"),w:w("ca<c,c>"),p:w("r<e>"),P:w("a4<c,@>"),e:w("lU"),N:w("c"),y:w("C"),z:w("@"),g:w("t<@>?"),Y:w("a4<@,@>?"),q:w("Oy?"),H:w("~")}})();(function constants(){D.aCr=new A.b2(57450,"HeroiconsSolid",null,!1)
D.aD9=new A.b3(H.vr,18,null,null,null,null)
D.bIl={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a0R=new A.ca(D.bIl,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bIe={refund_full:0,refund_partial:1,partner_favor:2}
D.a0T=new A.ca(D.bIe,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bIq={confirmed:0,completed:1,payment_overdue:2}
D.a7H=new A.eh(D.bIq,3,A.B("eh<c>"))
D.c4X=new A.O(!0,C.h1,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbI=new A.E("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.ceO=new A.E("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.t7,null,null,null,null,null,null,null)
D.chG=new A.E("Abrir disputa",null,C.t8,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"dWP","d25",()=>C.bz.MV(0,new B.cEX(),new B.cEY(),x.q,x.N))})()};
(a=>{a["UQmElz/WQdU5E5m0ichKZh5w5Y4="]=a.current})($__dart_deferred_initializers__);