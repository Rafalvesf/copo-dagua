((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dyM(){return new C.Fw(null)},
Fw:function Fw(d){this.a=d},
aLI:function aLI(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cnw:function cnw(d){this.a=d},
cnu:function cnu(d){this.a=d},
cnv:function cnv(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[109]
C=a.updateHolder(c[57],C)
D=c[392]
C.Fw.prototype={
R(){var x=$.cXh()
$.dyN=null
return new C.aLI(x)}}
C.aLI.prototype={
ag(){var x=this
x.av()
if(x.w==null)$.az.k4$.push(new C.cnw(x))
else x.In()},
In(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$In=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.I9(q),$async$In)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.Dj(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jK(B.nG,null,t),$async$In)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.p(new C.cnu(u))
case 1:return A.l(v,w)}})
return A.m($async$In,w)},
Dj(d){return this.aYS(d)},
aYS(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$Dj=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gP()
a2.ak($.iO())
a2.Z(0,$.wI().gb_(),y.b).mJ()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.Q().b
i===$&&A.b()
x=7
return A.d(i.S("payments").aj(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").W("id",a4).cf(),$async$Dj)
case 7:o=a6
i=o
i=i==null?null:J.i(i,"partner_profiles")
h=y.l
h.a(i)
g=A.x(i==null?null:J.i(i,"business_name"))
r=g==null?r:g
i=o
i=A.ay(i==null?null:J.i(i,"amount"))
f=i==null?null:i
n=f==null?0:f
i=o
i=h.a(i==null?null:J.i(i,"bookings"))
i=A.ay(i==null?null:J.i(i,"total_amount"))
e=i==null?null:i
m=e==null?n:e
i=o
if(J.o(i==null?null:J.i(i,"type"),"deposit"))d=m>0&&n>=m?"Pagamento":"Sinal"
else d="Restante"
q=d
i=o
l=A.x(i==null?null:J.i(i,"partner_id"))
i=y.a
x=l==null?8:10
break
case 8:x=11
return A.d(a2.Z(0,$.rP().gdM(),i),$async$Dj)
case 11:x=9
break
case 10:x=12
return A.d(a2.Z(0,$.uF().$1(l).gdM(),i),$async$Dj)
case 12:case 9:k=a6
j=k.jJ(m)
p=A.aI(A.jh(n,j),!0)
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
A.ad(a2).bR(0,"/pay/done",new E.a6C(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Dj,w)},
t(d){var x=null,w=this.x,v=$.aA,u=y.e
return A.kX(x,B.t,A.bG(!0,A.bW(new A.O(B.va,w?A.w(A.a([A.aX(B.fM,v,x,x,40),B.aD,D.ccY,B.M,D.cgY,B.bn,new A.an(A.bD(D.cek,new C.cnv(d),A.c8(B.a0,x,x,x,x,x,B.af,x,x,x)),x)],u),B.u,B.h,B.I):A.w(A.a([A.RN(x,v,x,x,x,x,x,x,x,x),B.a_,D.cac],u),B.u,B.h,B.I),x),x,x),x,B.Z,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.cnw.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ad(x).bR(0,"/bookings",null)},
$S:4}
C.cnu.prototype={
$0(){return this.a.x=!0},
$S:0}
C.cnv.prototype={
$0(){return A.ad(this.a).bR(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Fw,A.dF)
x(C.aLI,A.dx)
x(C.cnw,A.by)
w(A.bS,[C.cnu,C.cnv])})()
A.bF(b.typeUniverse,JSON.parse('{"Fw":{"J":[],"e":[],"f":[]},"aLI":{"a2":["Fw"]}}'))
var y={a:A.C("D<fe>"),e:A.C("r<e>"),b:A.C("rq"),l:A.C("a4<@,@>?"),f:A.C("~")};(function constants(){D.cac=new A.E("A confirmar o pagamento\u2026",null,B.bX,null,null,null,null,null,null,null)
D.ccY=new A.E("A confirmar o pagamento",null,B.th,null,null,null,null,null,null,null)
D.cek=new A.E("Ver reservas",null,null,null,null,null,null,null,null,null)
D.cgY=new A.E("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.ta,B.a5,null,null,null,null,null,null)})()};
(a=>{a["uggfrDi129iZJwdAY7v3iUOmPc4="]=a.current})($__dart_deferred_initializers__);