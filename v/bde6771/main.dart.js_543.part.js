((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dx0(){return new C.Fr(null)},
Fr:function Fr(d){this.a=d},
aLx:function aLx(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cmj:function cmj(d){this.a=d},
cmh:function cmh(d){this.a=d},
cmi:function cmi(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[111]
C=a.updateHolder(c[57],C)
D=c[395]
C.Fr.prototype={
P(){var x=$.cVu()
$.dx1=null
return new C.aLx(x)}}
C.aLx.prototype={
ae(){var x=this
x.ar()
if(x.w==null)$.aA.k4$.push(new C.cmj(x))
else x.HV()},
HV(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$HV=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.I3(q),$async$HV)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.CZ(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jH(B.nv,null,t),$async$HV)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.p(new C.cmh(u))
case 1:return A.l(v,w)}})
return A.m($async$HV,w)},
CZ(d){return this.aXO(d)},
aXO(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$CZ=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gS()
a2.aj($.iO())
a2.a_(0,$.wK().gb1(),y.b).mM()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.P().b
i===$&&A.b()
x=7
return A.d(i.R("payments").ak(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").V("id",a4).c8(),$async$CZ)
case 7:o=a6
i=o
i=i==null?null:J.i(i,"partner_profiles")
h=y.l
h.a(i)
g=A.w(i==null?null:J.i(i,"business_name"))
r=g==null?r:g
i=o
i=A.aD(i==null?null:J.i(i,"amount"))
f=i==null?null:i
n=f==null?0:f
i=o
i=h.a(i==null?null:J.i(i,"bookings"))
i=A.aD(i==null?null:J.i(i,"total_amount"))
e=i==null?null:i
m=e==null?n:e
i=o
if(J.o(i==null?null:J.i(i,"type"),"deposit"))d=m>0&&n>=m?"Pagamento":"Sinal"
else d="Restante"
q=d
i=o
l=A.w(i==null?null:J.i(i,"partner_id"))
i=y.a
x=l==null?8:10
break
case 8:x=11
return A.d(a2.a_(0,$.rK().gdP(),i),$async$CZ)
case 11:x=9
break
case 10:x=12
return A.d(a2.a_(0,$.uG().$1(l).gdP(),i),$async$CZ)
case 12:case 9:k=a6
j=k.jK(m)
p=A.aK(A.jh(n,j),!0)
u=2
x=6
break
case 4:u=3
a3=t.pop()
x=6
break
case 3:x=2
break
case 6:a2=s.c
if(a2==null){x=1
break}i=r
h=q
a1=p
A.ae(a2).bQ(0,"/pay/done",new E.a6C(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$CZ,w)},
t(d){var x=null,w=this.x,v=$.ay,u=y.e
return A.lm(x,B.t,A.bG(!0,A.bX(new A.Q(B.v2,w?A.x(A.a([A.aY(B.fi,v,x,x,40),B.aE,D.cca,B.M,D.cg6,B.bq,new A.am(A.bF(D.cdw,new C.cmi(d),A.cc(B.a4,x,x,x,x,x,B.ad,x,x,x)),x)],u),B.u,B.h,B.J):A.x(A.a([A.RG(x,v,x,x,x,x,x,x,x,x),B.a_,D.c9r],u),B.u,B.h,B.J),x),x,x),x,B.Z,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.cmj.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ae(x).bQ(0,"/bookings",null)},
$S:5}
C.cmh.prototype={
$0(){return this.a.x=!0},
$S:0}
C.cmi.prototype={
$0(){return A.ae(this.a).bQ(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Fr,A.dH)
x(C.aLx,A.dB)
x(C.cmj,A.by)
w(A.bR,[C.cmh,C.cmi])})()
A.bE(b.typeUniverse,JSON.parse('{"Fr":{"H":[],"e":[],"f":[]},"aLx":{"a_":["Fr"]}}'))
var y={a:A.C("D<fr>"),e:A.C("r<e>"),b:A.C("u3"),l:A.C("a4<@,@>?"),f:A.C("~")};(function constants(){D.c9r=new A.E("A confirmar o pagamento\u2026",null,B.c_,null,null,null,null,null,null,null)
D.cca=new A.E("A confirmar o pagamento",null,B.ta,null,null,null,null,null,null,null)
D.cdw=new A.E("Ver reservas",null,null,null,null,null,null,null,null,null)
D.cg6=new A.E("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.t3,B.a3,null,null,null,null,null,null)})()};
(a=>{a["61GjtksyEqohRwk2UNsV1JMnkY8="]=a.current})($__dart_deferred_initializers__);