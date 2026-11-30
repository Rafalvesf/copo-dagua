((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,B={
d4j(d,e){return new B.aq6(d,e,null)},
Ol:function Ol(d,e){this.a=d
this.b=e},
cEn:function cEn(){},
cEm:function cEm(){},
cEo:function cEo(){},
aq6:function aq6(d,e,f){this.e=d
this.f=e
this.a=f},
b33:function b33(d,e,f){this.a=d
this.b=e
this.c=f},
b32:function b32(d){this.a=d},
P7:function P7(d,e,f){this.c=d
this.d=e
this.a=f},
afG:function afG(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
cdc:function cdc(d){this.a=d},
cdd:function cdd(d){this.a=d},
cde:function cde(d,e){this.a=d
this.b=e},
cdf:function cdf(d){this.a=d},
cdh:function cdh(d,e){this.a=d
this.b=e},
cdg:function cdg(d,e){this.a=d
this.b=e},
a_w(d,e){var w=0,v=A.n(x.e),u,t,s,r,q,p,o
var $async$a_w=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.alc(),$async$a_w)
case 3:t=$.P()
s=t.b
s===$&&A.b()
w=4
return A.d(s.R("bookings").al(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").V("id",d),$async$a_w)
case 4:r=g
w=5
return A.d(t.b.R("payments").al(0,"booking_id, type, status, amount, paid_at, due_at, provider").V("booking_id",d).tx(0,"created_at"),$async$a_w)
case 5:q=g
t=J.a6(r)
if(t.gY(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.i(t.gJ(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
s=J.cy(s==null?"Parceiro":s)
p=s}else{s=E.cE7(s.a(J.i(t.gJ(r),"events")))
p=s}}if(t.gY(r))o=""
else{s=x.Y.a(J.i(t.gJ(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
o=J.cy(s==null?"":s)}u=E.cZF(p,"Reserva "+(t.gY(r)?"":G.cHD(J.i(t.gJ(r),"booking_number"),o,J.i(t.gJ(r),"reference"))),r,q,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$a_w,v)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
G=c[145]
H=c[398]
B=a.updateHolder(c[71],B)
D=c[397]
E=c[130]
F=c[184]
B.Ol.prototype={
gNS(d){var w=this.b
return J.o(w==null?null:J.i(w,"status"),"open")}}
B.aq6.prototype={
b7(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.F($.d1p().$1(r.e),x.v),k=l.gv(l)
if(k==null)return C.a8
w=k.b
if(k.gNS(0)){l=D.a0N.h(0,w==null?q:J.i(w,"reason"))
return r.a11("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",C.fY,D.aCd,"Em disputa")}l=w!=null
v=!1
if(l)if(J.o(J.i(w,"status"),p))v=!(!k.gNS(0)&&D.a7E.u(0,k.a))
if(v){l=$.ax
v=J.a6(w)
u=D.a0P.h(0,v.h(w,o))
if(u==null)u=n
v=A.w(v.h(w,m))
return r.a11(v==null?"":v,l,C.hG,u)}if(!(!k.gNS(0)&&D.a7E.u(0,k.a)))return C.a8
v=x.p
u=A.a([],v)
if(l&&J.o(J.i(w,"status"),p)){l=$.ax
t=J.a6(w)
s=D.a0P.h(0,t.h(w,o))
if(s==null)s=n
t=A.w(t.h(w,m))
C.e.n(u,A.a([r.a11(t==null?"":t,l,C.hG,s),C.ac],v))}u.push(new A.am(A.Gr(D.aCR,D.cb0,new B.b33(r,d,e),A.jw(q,q,q,q,q,q,q,q,q,C.X,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.x(u,C.E,C.h,C.l)},
a11(d,e,f,g){var w=null,v=A.l9(22),u=A.b1(f,e,w,w,22),t=x.p,s=A.a([A.h(g,w,w,w,w,A.aH(w,w,e,w,w,w,w,w,w,w,w,14,w,w,C.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)C.e.n(s,A.a([C.an,A.h(d,w,w,w,w,F.t6,w,w)],t))
return A.A(w,A.N(A.a([u,C.aj,A.a4(A.x(s,C.G,C.h,C.l),1)],t),C.G,C.h,C.l,0,w),C.r,w,w,v,w,w,w,C.bu,w,w,w)}}
B.P7.prototype={
P(){return new B.afG(new A.aI(C.ao,$.ab()))}}
B.afG.prototype={
m(){var w=this.e
w.a_$=$.ab()
w.X$=0
this.a7()},
R2(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$R2=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(C.f.C(m.a.a).length<10){r.p(new B.cdc(r))
w=1
break}r.p(new B.cdd(r))
t=4
p=$.P().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.aF("open_dispute",A.R(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",C.f.C(m.a.a)],x.N,o),o),$async$R2)
case 7:m=r.c
if(m!=null)A.an(m,!1).ao(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.a9(l)
if(m instanceof A.cQ){q=m
r.p(new B.cde(r,q))}else r.p(new B.cdf(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$R2,v)},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.d7(D.a0N,n,n)
m.K(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.eq(m,A.u(m).i("eq<1,2>")).gW(0);v.q();){u=v.d
t=A.h(u.b,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.ax
q=s?C.t:C.x
w.push(A.rP(o,t,new A.O(!0,q,o,o,o,o,o,C.bi,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new B.cdh(p,u),o,s,r,!1,o))}w=A.a([D.cgW,C.aD,D.ce0,C.a0,A.em(C.bl,w,C.r,C.bq,8,8),C.aA,A.cs(o,C.a7,!1,o,!0,C.y,o,A.cv(),p.e,o,o,o,o,o,2,C.PF,C.a_,!0,o,!0,o,!1,o,C.aC,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.ak,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.ax,o,C.b2,o,o,o,o)],n)
v=p.r
if(v!=null)C.e.n(w,A.a([C.M,A.h(v,o,o,o,o,D.c4f,o,o)],n))
w.push(C.a0)
n=p.f?o:p.gaXz()
v=A.cd(C.x,o,o,o,C.eD,o,C.aa,o,o,o)
w.push(new A.am(A.bD(A.h(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o),n,v),o))
return A.dU(A.x(w,C.E,C.h,C.I),C.y,o,C.NH,o,C.au)}}
var z=a.updateTypes(["D<Ol?>(at,c)","P7(L)","D<~>()"])
B.cEn.prototype={
$2(d,e){return this.aER(d,e)},
aER(d,e){var w=0,v=A.n(x.q),u,t=2,s=[],r,q,p,o,n,m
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
o.cu(0,new B.cEm())
q=o
o=A.Z(J.i(r,"status"))
p=J.aS(q)===0?null:J.fG(q)
u=new B.Ol(o,p)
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
B.cEm.prototype={
$2(d,e){var w="created_at"
return C.f.bA(A.Z(J.i(e,w)),A.Z(J.i(d,w)))},
$S:410}
B.cEo.prototype={
$2(d,e){return null},
$S:1554}
B.b33.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bR(null,new B.b32(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.ak($.d1p().$1(t.e))
return A.l(null,v)}})
return A.m($async$$0,v)},
$S:1}
B.b32.prototype={
$1(d){var w=this.a
return new B.P7(w.e,w.f,null)},
$S:z+1}
B.cdc.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
B.cdd.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
B.cde.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
B.cdf.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
B.cdh.prototype={
$1(d){var w=this.a
return w.p(new B.cdg(w,this.b))},
$S:10}
B.cdg.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(B.afG.prototype,"gaXz","R2",2)})();(function inheritance(){var w=a.inherit,v=a.inheritMany
w(B.Ol,A.M)
v(A.cM,[B.cEn,B.cEm,B.cEo])
w(B.aq6,A.eD)
v(A.bX,[B.b33,B.cdc,B.cdd,B.cde,B.cdf,B.cdg])
v(A.bC,[B.b32,B.cdh])
w(B.P7,A.G)
w(B.afG,A.a0)})()
A.bE(b.typeUniverse,JSON.parse('{"P7":{"G":[],"e":[],"f":[]},"aq6":{"G":[],"e":[],"f":[]},"afG":{"a0":["P7"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.C
return{v:w("ay<Ol?>"),w:w("c9<c,c>"),p:w("r<e>"),P:w("a5<c,@>"),e:w("lU"),N:w("c"),y:w("B"),z:w("@"),g:w("t<@>?"),Y:w("a5<@,@>?"),q:w("Ol?"),H:w("~")}})();(function constants(){D.aCd=new A.b2(57450,"HeroiconsSolid",null,!1)
D.aCR=new A.b8(H.vn,18,null,null,null,null)
D.bHN={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a0N=new A.c9(D.bHN,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bHG={refund_full:0,refund_partial:1,partner_favor:2}
D.a0P=new A.c9(D.bHG,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bHS={confirmed:0,completed:1,payment_overdue:2}
D.a7E=new A.ee(D.bHS,3,A.C("ee<c>"))
D.c4f=new A.O(!0,C.fY,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cb0=new A.F("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.ce0=new A.F("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.t6,null,null,null,null,null,null,null)
D.cgW=new A.F("Abrir disputa",null,C.t7,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"dVX","d1p",()=>C.bG.MT(0,new B.cEn(),new B.cEo(),x.q,x.N))})()};
(a=>{a["vxW6ZxwjbrIipQ+XrLpJqmtOnUI="]=a.current})($__dart_deferred_initializers__);