((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dKg(){return new C.Gz(null)},
Gz:function Gz(d){this.a=d},
aP3:function aP3(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cva:function cva(d){this.a=d},
cv8:function cv8(d){this.a=d},
cv9:function cv9(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[135]
C=a.updateHolder(c[59],C)
D=c[409]
C.Gz.prototype={
O(){var x=$.d6w()
$.dKh=null
return new C.aP3(x)}}
C.aP3.prototype={
ad(){var x=this
x.aq()
if(x.w==null)$.aC.k4$.push(new C.cva(x))
else x.Je()},
Je(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$Je=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.Jf(q),$async$Je)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.DX(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jd(B.ob,null,t),$async$Je)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.p(new C.cv8(u))
case 1:return A.l(v,w)}})
return A.m($async$Je,w)},
DX(d){return this.b0V(d)},
b0V(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$DX=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gP()
a2.aj($.iJ())
a2.a1(0,$.vo().gb0(),y.b).mb()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.R().b
i===$&&A.b()
x=7
return A.d(i.S("payments").al(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").U("id",a4).cj(),$async$DX)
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
return A.d(a2.a1(0,$.to().gd5(),i),$async$DX)
case 11:x=9
break
case 10:x=12
return A.d(a2.a1(0,$.vk().$1(l).gd5(),i),$async$DX)
case 12:case 9:k=a6
j=k.jE(m)
p=A.aD(A.jo(n,j),!0)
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
A.ad(a2).bR(0,"/pay/done",new E.a8x(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$DX,w)},
t(d){var x=null,w=this.x,v=$.aJ,u=y.e
return A.k2(x,B.u,A.bK(!0,A.c7(new A.M(B.vO,w?A.w(A.a([A.b1(B.h_,v,x,x,40),B.aE,D.cg5,B.N,D.cki,B.be,new A.ap(A.bG(D.chy,new C.cv9(d),A.cc(B.P,x,x,x,x,x,B.ai,x,x,x)),x)],u),B.t,B.h,B.I):A.w(A.a([A.T3(x,v,x,x,x,x,x,x,x,x),B.a0,D.cda],u),B.t,B.h,B.I),x),x,x),x,B.a4,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.cva.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ad(x).bR(0,"/bookings",null)},
$S:4}
C.cv8.prototype={
$0(){return this.a.x=!0},
$S:0}
C.cv9.prototype={
$0(){return A.ad(this.a).bR(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Gz,A.dD)
x(C.aP3,A.dx)
x(C.cva,A.bz)
w(A.bQ,[C.cv8,C.cv9])})()
A.bB(b.typeUniverse,JSON.parse('{"Gz":{"I":[],"e":[],"h":[]},"aP3":{"Y":["Gz"]}}'))
var y={a:A.B("F<ew>"),e:A.B("r<e>"),b:A.B("qs"),l:A.B("a3<@,@>?"),f:A.B("~")};(function constants(){D.cda=new A.D("A confirmar o pagamento\u2026",null,B.bX,null,null,null,null,null,null,null)
D.cg5=new A.D("A confirmar o pagamento",null,B.Af,null,null,null,null,null,null,null)
D.chy=new A.D("Ver reservas",null,null,null,null,null,null,null,null,null)
D.cki=new A.D("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.tQ,B.a5,null,null,null,null,null,null)})()};
(a=>{a["lEzXIavAc3rI3xqHccjHkun9SkM="]=a.current})($__dart_deferred_initializers__);