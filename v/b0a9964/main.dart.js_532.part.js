((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dCS(){return new C.FJ(null)},
FJ:function FJ(d){this.a=d},
aMN:function aMN(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cpF:function cpF(d){this.a=d},
cpD:function cpD(d){this.a=d},
cpE:function cpE(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[130]
C=a.updateHolder(c[57],C)
D=c[394]
C.FJ.prototype={
P(){var x=$.d02()
$.dCT=null
return new C.aMN(x)}}
C.aMN.prototype={
af(){var x=this
x.ar()
if(x.w==null)$.aC.k4$.push(new C.cpF(x))
else x.ID()},
ID(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$ID=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.Im(q),$async$ID)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.Dt(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jK(B.nT,null,t),$async$ID)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.p(new C.cpD(u))
case 1:return A.l(v,w)}})
return A.m($async$ID,w)},
Dt(d){return this.aZn(d)},
aZn(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$Dt=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gR()
a2.ai($.iL())
a2.a_(0,$.uR().gb1(),y.b).m2()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.Q().b
i===$&&A.b()
x=7
return A.d(i.S("payments").aj(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").U("id",a4).ci(),$async$Dt)
case 7:o=a6
i=o
i=i==null?null:J.i(i,"partner_profiles")
h=y.l
h.a(i)
g=A.y(i==null?null:J.i(i,"business_name"))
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
if(J.p(i==null?null:J.i(i,"type"),"deposit"))d=m>0&&n>=m?"Pagamento":"Sinal"
else d="Restante"
q=d
i=o
l=A.y(i==null?null:J.i(i,"partner_id"))
i=y.a
x=l==null?8:10
break
case 8:x=11
return A.d(a2.a_(0,$.rT().gde(),i),$async$Dt)
case 11:x=9
break
case 10:x=12
return A.d(a2.a_(0,$.uN().$1(l).gde(),i),$async$Dt)
case 12:case 9:k=a6
j=k.jt(m)
p=A.aE(A.jg(n,j),!0)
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
A.ad(a2).bR(0,"/pay/done",new E.a7d(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Dt,w)},
t(d){var x=null,w=this.x,v=$.aI,u=y.e
return A.kA(x,B.u,A.bK(!0,A.c2(new A.N(B.vo,w?A.w(A.a([A.b2(B.fV,v,x,x,40),B.aE,D.cep,B.M,D.ciA,B.bk,new A.ap(A.bH(D.cfQ,new C.cpE(d),A.cc(B.R,x,x,x,x,x,B.ag,x,x,x)),x)],u),B.t,B.h,B.I):A.w(A.a([A.Sb(x,v,x,x,x,x,x,x,x,x),B.a_,D.cbv],u),B.t,B.h,B.I),x),x,x),x,B.a2,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.cpF.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ad(x).bR(0,"/bookings",null)},
$S:4}
C.cpD.prototype={
$0(){return this.a.x=!0},
$S:0}
C.cpE.prototype={
$0(){return A.ad(this.a).bR(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.FJ,A.dI)
x(C.aMN,A.dB)
x(C.cpF,A.bA)
w(A.bQ,[C.cpD,C.cpE])})()
A.bC(b.typeUniverse,JSON.parse('{"FJ":{"I":[],"e":[],"h":[]},"aMN":{"Z":["FJ"]}}'))
var y={a:A.C("E<fd>"),e:A.C("r<e>"),b:A.C("q3"),l:A.C("a5<@,@>?"),f:A.C("~")};(function constants(){D.cbv=new A.D("A confirmar o pagamento\u2026",null,B.bW,null,null,null,null,null,null,null)
D.cep=new A.D("A confirmar o pagamento",null,B.zN,null,null,null,null,null,null,null)
D.cfQ=new A.D("Ver reservas",null,null,null,null,null,null,null,null,null)
D.ciA=new A.D("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.tr,B.a4,null,null,null,null,null,null)})()};
(a=>{a["/+0VXiXbBkQSiHBPH92ywIpxAAA="]=a.current})($__dart_deferred_initializers__);