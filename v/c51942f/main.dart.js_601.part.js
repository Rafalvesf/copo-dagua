((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dQq(){return new C.H0(null)},
H0:function H0(d){this.a=d},
aQc:function aQc(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cyL:function cyL(d){this.a=d},
cyJ:function cyJ(d){this.a=d},
cyK:function cyK(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[143]
C=a.updateHolder(c[61],C)
D=c[436]
C.H0.prototype={
P(){var x=$.dc3()
$.dQr=null
return new C.aQc(x)}}
C.aQc.prototype={
ae(){var x=this
x.ap()
if(x.w==null)$.aD.k4$.push(new C.cyL(x))
else x.JD()},
JD(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$JD=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.JD(q),$async$JD)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.Ed(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jg(B.on,null,t),$async$JD)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.n(new C.cyJ(u))
case 1:return A.l(v,w)}})
return A.m($async$JD,w)},
Ed(d){return this.b2I(d)},
b2I(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$Ed=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gO()
a2.ac($.iM())
a2.X(0,$.vN().gb0(),y.b).mi()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.Q().b
i===$&&A.b()
x=7
return A.d(i.R("payments").ak(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").T("id",a4).c6(),$async$Ed)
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
if(J.p(i==null?null:J.i(i,"type"),"deposit"))d=m>0&&n>=m?"Pagamento":"Sinal"
else d="Restante"
q=d
i=o
l=A.y(i==null?null:J.i(i,"partner_id"))
i=y.a
x=l==null?8:10
break
case 8:x=11
return A.d(a2.X(0,$.tH().gbT(),i),$async$Ed)
case 11:x=9
break
case 10:x=12
return A.d(a2.X(0,$.vK().$1(l).gbT(),i),$async$Ed)
case 12:case 9:k=a6
j=k.jG(m)
p=A.ay(A.js(n,j),!0)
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
A.ac(a2).bR(0,"/pay/done",new E.a9k(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Ed,w)},
t(d){var x=null,w=this.x,v=$.aJ,u=y.e
return A.jJ(x,B.u,A.bM(!0,A.c3(new A.M(B.wa,w?A.x(A.a([A.b2(B.h8,v,x,x,40),B.aB,D.cif,B.N,D.cmL,B.bb,new A.aq(A.bE(D.cjQ,new C.cyK(d),A.c8(B.P,x,x,x,x,x,B.aj,x,x,x)),x)],u),B.t,B.h,B.I):A.x(A.a([A.TI(x,v,x,x,x,x,x,x,x,x),B.a1,D.cfa],u),B.t,B.h,B.I),x),x,x),x,B.a3,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.cyL.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ac(x).bR(0,"/bookings",null)},
$S:6}
C.cyJ.prototype={
$0(){return this.a.x=!0},
$S:0}
C.cyK.prototype={
$0(){return A.ac(this.a).bR(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.H0,A.dH)
x(C.aQc,A.dE)
x(C.cyL,A.bt)
w(A.bN,[C.cyJ,C.cyK])})()
A.bw(b.typeUniverse,JSON.parse('{"H0":{"J":[],"e":[],"h":[]},"aQc":{"a_":["H0"]}}'))
var y={a:A.A("E<ex>"),e:A.A("q<e>"),b:A.A("qH"),l:A.A("a2<@,@>?"),f:A.A("~")};(function constants(){D.cfa=new A.C("A confirmar o pagamento\u2026",null,B.c0,null,null,null,null,null,null,null)
D.cif=new A.C("A confirmar o pagamento",null,B.AB,null,null,null,null,null,null,null)
D.cjQ=new A.C("Ver reservas",null,null,null,null,null,null,null,null,null)
D.cmL=new A.C("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.u9,B.a6,null,null,null,null,null,null)})()};
(a=>{a["vVeJzWVCiFBJ/JycBqyA/YSTxpk="]=a.current})($__dart_deferred_initializers__);