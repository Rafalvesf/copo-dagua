((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dDD(){return new C.FS(null)},
FS:function FS(d){this.a=d},
aMX:function aMX(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cqh:function cqh(d){this.a=d},
cqf:function cqf(d){this.a=d},
cqg:function cqg(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[129]
C=a.updateHolder(c[57],C)
D=c[394]
C.FS.prototype={
R(){var x=$.d0K()
$.dDE=null
return new C.aMX(x)}}
C.aMX.prototype={
af(){var x=this
x.ar()
if(x.w==null)$.aC.k4$.push(new C.cqh(x))
else x.IF()},
IF(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$IF=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.Iu(q),$async$IF)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.Dx(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jK(B.nW,null,t),$async$IF)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.p(new C.cqf(u))
case 1:return A.l(v,w)}})
return A.m($async$IF,w)},
Dx(d){return this.aZq(d)},
aZq(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$Dx=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gP()
a2.ai($.iN())
a2.a_(0,$.uS().gaZ(),y.b).m2()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.Q().b
i===$&&A.b()
x=7
return A.d(i.S("payments").aj(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").U("id",a4).cg(),$async$Dx)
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
return A.d(a2.a_(0,$.rU().gd0(),i),$async$Dx)
case 11:x=9
break
case 10:x=12
return A.d(a2.a_(0,$.uP().$1(l).gd0(),i),$async$Dx)
case 12:case 9:k=a6
j=k.jt(m)
p=A.aD(A.jg(n,j),!0)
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
A.ad(a2).bQ(0,"/pay/done",new E.a7j(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Dx,w)},
t(d){var x=null,w=this.x,v=$.aI,u=y.e
return A.kB(x,B.u,A.bL(!0,A.c2(new A.N(B.vs,w?A.w(A.a([A.b2(B.fY,v,x,x,40),B.aE,D.ceF,B.M,D.ciS,B.bg,new A.ap(A.bH(D.cg7,new C.cqg(d),A.cc(B.R,x,x,x,x,x,B.ag,x,x,x)),x)],u),B.t,B.h,B.I):A.w(A.a([A.Sk(x,v,x,x,x,x,x,x,x,x),B.a_,D.cbK],u),B.t,B.h,B.I),x),x,x),x,B.a3,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.cqh.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ad(x).bQ(0,"/bookings",null)},
$S:4}
C.cqf.prototype={
$0(){return this.a.x=!0},
$S:0}
C.cqg.prototype={
$0(){return A.ad(this.a).bQ(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.FS,A.dI)
x(C.aMX,A.dB)
x(C.cqh,A.bA)
w(A.bQ,[C.cqf,C.cqg])})()
A.bD(b.typeUniverse,JSON.parse('{"FS":{"I":[],"e":[],"h":[]},"aMX":{"Z":["FS"]}}'))
var y={a:A.D("E<er>"),e:A.D("r<e>"),b:A.D("q3"),l:A.D("a5<@,@>?"),f:A.D("~")};(function constants(){D.cbK=new A.C("A confirmar o pagamento\u2026",null,B.bW,null,null,null,null,null,null,null)
D.ceF=new A.C("A confirmar o pagamento",null,B.zQ,null,null,null,null,null,null,null)
D.cg7=new A.C("Ver reservas",null,null,null,null,null,null,null,null,null)
D.ciS=new A.C("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.tt,B.a4,null,null,null,null,null,null)})()};
(a=>{a["p//4mhvD96Bi4CLjrIWLW38kMJY="]=a.current})($__dart_deferred_initializers__);