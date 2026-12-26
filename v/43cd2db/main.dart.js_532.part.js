((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dD2(){return new C.FM(null)},
FM:function FM(d){this.a=d},
aMQ:function aMQ(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cpJ:function cpJ(d){this.a=d},
cpH:function cpH(d){this.a=d},
cpI:function cpI(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[130]
C=a.updateHolder(c[57],C)
D=c[394]
C.FM.prototype={
P(){var x=$.d09()
$.dD3=null
return new C.aMQ(x)}}
C.aMQ.prototype={
af(){var x=this
x.ar()
if(x.w==null)$.aC.k4$.push(new C.cpJ(x))
else x.IE()},
IE(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$IE=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.Ip(q),$async$IE)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.Dv(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jK(B.nU,null,t),$async$IE)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.p(new C.cpH(u))
case 1:return A.l(v,w)}})
return A.m($async$IE,w)},
Dv(d){return this.aZp(d)},
aZp(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$Dv=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gR()
a2.ai($.iM())
a2.a_(0,$.uS().gb1(),y.b).m2()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.Q().b
i===$&&A.b()
x=7
return A.d(i.S("payments").aj(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").U("id",a4).cg(),$async$Dv)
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
return A.d(a2.a_(0,$.rU().gd0(),i),$async$Dv)
case 11:x=9
break
case 10:x=12
return A.d(a2.a_(0,$.uO().$1(l).gd0(),i),$async$Dv)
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
A.ad(a2).bR(0,"/pay/done",new E.a7f(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Dv,w)},
t(d){var x=null,w=this.x,v=$.aI,u=y.e
return A.kA(x,B.u,A.bK(!0,A.c2(new A.N(B.vo,w?A.w(A.a([A.b2(B.fW,v,x,x,40),B.aE,D.ces,B.M,D.ciE,B.bk,new A.ap(A.bH(D.cfU,new C.cpI(d),A.cc(B.R,x,x,x,x,x,B.ag,x,x,x)),x)],u),B.t,B.h,B.I):A.w(A.a([A.Sd(x,v,x,x,x,x,x,x,x,x),B.a_,D.cby],u),B.t,B.h,B.I),x),x,x),x,B.a2,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.cpJ.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ad(x).bR(0,"/bookings",null)},
$S:4}
C.cpH.prototype={
$0(){return this.a.x=!0},
$S:0}
C.cpI.prototype={
$0(){return A.ad(this.a).bR(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.FM,A.dI)
x(C.aMQ,A.dB)
x(C.cpJ,A.bA)
w(A.bQ,[C.cpH,C.cpI])})()
A.bC(b.typeUniverse,JSON.parse('{"FM":{"I":[],"e":[],"h":[]},"aMQ":{"Z":["FM"]}}'))
var y={a:A.D("E<er>"),e:A.D("r<e>"),b:A.D("q3"),l:A.D("a5<@,@>?"),f:A.D("~")};(function constants(){D.cby=new A.C("A confirmar o pagamento\u2026",null,B.bW,null,null,null,null,null,null,null)
D.ces=new A.C("A confirmar o pagamento",null,B.zN,null,null,null,null,null,null,null)
D.cfU=new A.C("Ver reservas",null,null,null,null,null,null,null,null,null)
D.ciE=new A.C("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.tr,B.a4,null,null,null,null,null,null)})()};
(a=>{a["yFzzvrkBtWmYB43B3w9aqAzow1g="]=a.current})($__dart_deferred_initializers__);