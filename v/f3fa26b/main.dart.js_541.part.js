((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dE7(){return new C.FR(null)},
FR:function FR(d){this.a=d},
aN3:function aN3(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cqP:function cqP(d){this.a=d},
cqN:function cqN(d){this.a=d},
cqO:function cqO(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[130]
C=a.updateHolder(c[57],C)
D=c[398]
C.FR.prototype={
O(){var x=$.d1b()
$.dE8=null
return new C.aN3(x)}}
C.aN3.prototype={
af(){var x=this
x.ar()
if(x.w==null)$.aA.k4$.push(new C.cqP(x))
else x.IH()},
IH(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$IH=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.It(q),$async$IH)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.Dz(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jL(B.o1,null,t),$async$IH)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.p(new C.cqN(u))
case 1:return A.l(v,w)}})
return A.m($async$IH,w)},
Dz(d){return this.aZx(d)},
aZx(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$Dz=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gR()
a2.ah($.iA())
a2.a0(0,$.uU().gaZ(),y.b).m2()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.Q().b
i===$&&A.b()
x=7
return A.d(i.S("payments").ak(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").U("id",a4).cg(),$async$Dz)
case 7:o=a6
i=o
i=i==null?null:J.i(i,"partner_profiles")
h=y.l
h.a(i)
g=A.y(i==null?null:J.i(i,"business_name"))
r=g==null?r:g
i=o
i=A.aB(i==null?null:J.i(i,"amount"))
f=i==null?null:i
n=f==null?0:f
i=o
i=h.a(i==null?null:J.i(i,"bookings"))
i=A.aB(i==null?null:J.i(i,"total_amount"))
e=i==null?null:i
m=e==null?n:e
i=o
if(J.o(i==null?null:J.i(i,"type"),"deposit"))d=m>0&&n>=m?"Pagamento":"Sinal"
else d="Restante"
q=d
i=o
l=A.y(i==null?null:J.i(i,"partner_id"))
i=y.a
x=l==null?8:10
break
case 8:x=11
return A.d(a2.a0(0,$.rU().gd_(),i),$async$Dz)
case 11:x=9
break
case 10:x=12
return A.d(a2.a0(0,$.uR().$1(l).gd_(),i),$async$Dz)
case 12:case 9:k=a6
j=k.jt(m)
p=A.aD(A.ji(n,j),!0)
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
A.af(a2).bQ(0,"/pay/done",new E.a7p(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Dz,w)},
t(d){var x=null,w=this.x,v=$.aI,u=y.e
return A.kD(x,B.u,A.bJ(!0,A.c1(new A.M(B.vv,w?A.w(A.a([A.b2(B.fU,v,x,x,40),B.aE,D.cf4,B.M,D.cjh,B.bd,new A.ap(A.bG(D.cgx,new C.cqO(d),A.ca(B.R,x,x,x,x,x,B.ah,x,x,x)),x)],u),B.t,B.h,B.I):A.w(A.a([A.Sj(x,v,x,x,x,x,x,x,x,x),B.a_,D.cc9],u),B.t,B.h,B.I),x),x,x),x,B.a3,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.cqP.prototype={
$1(d){var x=this.a.c
if(x!=null)A.af(x).bQ(0,"/bookings",null)},
$S:4}
C.cqN.prototype={
$0(){return this.a.x=!0},
$S:0}
C.cqO.prototype={
$0(){return A.af(this.a).bQ(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.FR,A.dK)
x(C.aN3,A.dB)
x(C.cqP,A.bz)
w(A.bQ,[C.cqN,C.cqO])})()
A.bC(b.typeUniverse,JSON.parse('{"FR":{"I":[],"e":[],"h":[]},"aN3":{"Y":["FR"]}}'))
var y={a:A.D("E<er>"),e:A.D("r<e>"),b:A.D("q4"),l:A.D("a4<@,@>?"),f:A.D("~")};(function constants(){D.cc9=new A.C("A confirmar o pagamento\u2026",null,B.bW,null,null,null,null,null,null,null)
D.cf4=new A.C("A confirmar o pagamento",null,B.zO,null,null,null,null,null,null,null)
D.cgx=new A.C("Ver reservas",null,null,null,null,null,null,null,null,null)
D.cjh=new A.C("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.tw,B.a4,null,null,null,null,null,null)})()};
(a=>{a["RYgWPFvJ3tZWR5efkwcYlj1dkyA="]=a.current})($__dart_deferred_initializers__);