((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dTT(){return new C.H8(null)},
H8:function H8(d){this.a=d},
aQQ:function aQQ(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cAh:function cAh(d){this.a=d},
cAf:function cAf(d){this.a=d},
cAg:function cAg(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[148]
C=a.updateHolder(c[63],C)
D=c[447]
C.H8.prototype={
P(){var x=$.dfg()
$.dTU=null
return new C.aQQ(x)}}
C.aQQ.prototype={
ac(){var x=this
x.an()
if(x.w==null)$.aD.k4$.push(new C.cAh(x))
else x.JO()},
JO(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$JO=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.JM(q),$async$JO)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.Ep(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jh(B.ox,null,t),$async$JO)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.m(new C.cAf(u))
case 1:return A.l(v,w)}})
return A.m($async$JO,w)},
Ep(d){return this.b3F(d)},
b3F(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$Ep=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gN()
a2.aa($.iN())
a2.X(0,$.vR().gaZ(),y.b).mj()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.O().b
i===$&&A.b()
x=7
return A.d(i.R("payments").aj(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").T("id",a4).c5(),$async$Ep)
case 7:o=a6
i=o
i=i==null?null:J.i(i,"partner_profiles")
h=y.l
h.a(i)
g=A.y(i==null?null:J.i(i,"business_name"))
r=g==null?r:g
i=o
i=A.az(i==null?null:J.i(i,"amount"))
f=i==null?null:i
n=f==null?0:f
i=o
i=h.a(i==null?null:J.i(i,"bookings"))
i=A.az(i==null?null:J.i(i,"total_amount"))
e=i==null?null:i
m=e==null?n:e
i=o
if(J.r(i==null?null:J.i(i,"type"),"deposit"))d=m>0&&n>=m?"Pagamento":"Sinal"
else d="Restante"
q=d
i=o
l=A.y(i==null?null:J.i(i,"partner_id"))
i=y.a
x=l==null?8:10
break
case 8:x=11
return A.d(a2.X(0,$.tO().gbS(),i),$async$Ep)
case 11:x=9
break
case 10:x=12
return A.d(a2.X(0,$.tP().$1(l).gbS(),i),$async$Ep)
case 12:case 9:k=a6
j=k.jG(m)
p=A.at(A.jw(n,j),!0)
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
A.ac(a2).bO(0,"/pay/done",new E.a9B(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Ep,w)},
t(d){var x=null,w=this.x,v=$.aL,u=y.e
return A.iY(x,B.u,A.bN(!0,A.bY(new A.I(B.wn,w?A.x(A.a([A.b3(B.hP,v,x,x,40),B.aB,D.cj2,B.O,D.cnR,B.bd,new A.aq(A.bG(D.ckK,new C.cAg(d),A.ca(B.P,x,x,x,x,x,B.al,x,x,x)),x)],u),B.r,B.h,B.I):A.x(A.a([A.KB(x,v,x,x,x,x,x,x,x,x),B.Z,D.cfT],u),B.r,B.h,B.I),x),x,x),x,B.a4,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.cAh.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ac(x).bO(0,"/bookings",null)},
$S:5}
C.cAf.prototype={
$0(){return this.a.x=!0},
$S:0}
C.cAg.prototype={
$0(){return A.ac(this.a).bO(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.H8,A.dG)
x(C.aQQ,A.dA)
x(C.cAh,A.bs)
w(A.bM,[C.cAf,C.cAg])})()
A.bt(b.typeUniverse,JSON.parse('{"H8":{"K":[],"e":[],"h":[]},"aQQ":{"a1":["H8"]}}'))
var y={a:A.B("E<ew>"),e:A.B("p<e>"),b:A.B("qM"),l:A.B("a2<@,@>?"),f:A.B("~")};(function constants(){D.cfT=new A.A("A confirmar o pagamento\u2026",null,B.c2,null,null,null,null,null,null,null)
D.cj2=new A.A("A confirmar o pagamento",null,B.AK,null,null,null,null,null,null,null)
D.ckK=new A.A("Ver reservas",null,null,null,null,null,null,null,null,null)
D.cnR=new A.A("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.un,B.a5,null,null,null,null,null,null)})()};
(a=>{a["sBAQWAU/sBxU0CuNmEu6mgscdRQ="]=a.current})($__dart_deferred_initializers__);