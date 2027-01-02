((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dSY(){return new C.H3(null)},
H3:function H3(d){this.a=d},
aQK:function aQK(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
czM:function czM(d){this.a=d},
czK:function czK(d){this.a=d},
czL:function czL(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[145]
C=a.updateHolder(c[62],C)
D=c[444]
C.H3.prototype={
R(){var x=$.dev()
$.dSZ=null
return new C.aQK(x)}}
C.aQK.prototype={
ad(){var x=this
x.ap()
if(x.w==null)$.aD.k4$.push(new C.czM(x))
else x.JO()},
JO(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$JO=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.JJ(q),$async$JO)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.En(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.ji(B.ov,null,t),$async$JO)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.m(new C.czK(u))
case 1:return A.l(v,w)}})
return A.m($async$JO,w)},
En(d){return this.b3u(d)},
b3u(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$En=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gN()
a2.ab($.iA())
a2.V(0,$.vQ().gaZ(),y.b).mj()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.P().b
i===$&&A.b()
x=7
return A.d(i.P("payments").aj(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").T("id",a4).c5(),$async$En)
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
if(J.q(i==null?null:J.i(i,"type"),"deposit"))d=m>0&&n>=m?"Pagamento":"Sinal"
else d="Restante"
q=d
i=o
l=A.y(i==null?null:J.i(i,"partner_id"))
i=y.a
x=l==null?8:10
break
case 8:x=11
return A.d(a2.V(0,$.tN().gbR(),i),$async$En)
case 11:x=9
break
case 10:x=12
return A.d(a2.V(0,$.tO().$1(l).gbR(),i),$async$En)
case 12:case 9:k=a6
j=k.jG(m)
p=A.au(A.ju(n,j),!0)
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
A.ac(a2).bS(0,"/pay/done",new E.a9v(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$En,w)},
t(d){var x=null,w=this.x,v=$.aK,u=y.e
return A.jc(x,B.u,A.bM(!0,A.c0(new A.I(B.wj,w?A.x(A.a([A.b3(B.he,v,x,x,40),B.aC,D.cje,B.N,D.cnS,B.bc,new A.aq(A.bE(D.ckQ,new C.czL(d),A.c9(B.P,x,x,x,x,x,B.aj,x,x,x)),x)],u),B.r,B.h,B.J):A.x(A.a([A.TT(x,v,x,x,x,x,x,x,x,x),B.Y,D.cg3],u),B.r,B.h,B.J),x),x,x),x,B.a4,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.czM.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ac(x).bS(0,"/bookings",null)},
$S:6}
C.czK.prototype={
$0(){return this.a.x=!0},
$S:0}
C.czL.prototype={
$0(){return A.ac(this.a).bS(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.H3,A.dF)
x(C.aQK,A.dB)
x(C.czM,A.bu)
w(A.bN,[C.czK,C.czL])})()
A.bw(b.typeUniverse,JSON.parse('{"H3":{"K":[],"e":[],"h":[]},"aQK":{"a0":["H3"]}}'))
var y={a:A.B("E<ew>"),e:A.B("p<e>"),b:A.B("qK"),l:A.B("a2<@,@>?"),f:A.B("~")};(function constants(){D.cg3=new A.A("A confirmar o pagamento\u2026",null,B.c2,null,null,null,null,null,null,null)
D.cje=new A.A("A confirmar o pagamento",null,B.AK,null,null,null,null,null,null,null)
D.ckQ=new A.A("Ver reservas",null,null,null,null,null,null,null,null,null)
D.cnS=new A.A("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.uk,B.a6,null,null,null,null,null,null)})()};
(a=>{a["uqF36UbpzBHAt0rXfuvQlOyN+0o="]=a.current})($__dart_deferred_initializers__);