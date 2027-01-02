((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dE5(){return new C.FT(null)},
FT:function FT(d){this.a=d},
aMZ:function aMZ(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cqL:function cqL(d){this.a=d},
cqJ:function cqJ(d){this.a=d},
cqK:function cqK(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[133]
C=a.updateHolder(c[58],C)
D=c[404]
C.FT.prototype={
P(){var x=$.d19()
$.dE6=null
return new C.aMZ(x)}}
C.aMZ.prototype={
af(){var x=this
x.au()
if(x.w==null)$.aC.k4$.push(new C.cqL(x))
else x.IE()},
IE(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$IE=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.Iw(q),$async$IE)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.Dx(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jL(B.o2,null,t),$async$IE)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.p(new C.cqJ(u))
case 1:return A.l(v,w)}})
return A.m($async$IE,w)},
Dx(d){return this.aZn(d)},
aZn(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$Dx=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gO()
a2.ai($.iA())
a2.a_(0,$.uV().gaZ(),y.b).m2()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.Q().b
i===$&&A.b()
x=7
return A.d(i.S("payments").ak(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").U("id",a4).cg(),$async$Dx)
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
return A.d(a2.a_(0,$.rV().gd_(),i),$async$Dx)
case 11:x=9
break
case 10:x=12
return A.d(a2.a_(0,$.uR().$1(l).gd_(),i),$async$Dx)
case 12:case 9:k=a6
j=k.jq(m)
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
A.ad(a2).bP(0,"/pay/done",new E.a7k(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Dx,w)},
t(d){var x=null,w=this.x,v=$.aI,u=y.e
return A.ka(x,B.u,A.bK(!0,A.c2(new A.M(B.vv,w?A.w(A.a([A.b2(B.fW,v,x,x,40),B.aE,D.cf2,B.M,D.cjf,B.bd,new A.ap(A.bE(D.cgv,new C.cqK(d),A.c9(B.R,x,x,x,x,x,B.ah,x,x,x)),x)],u),B.t,B.h,B.I):A.w(A.a([A.Sk(x,v,x,x,x,x,x,x,x,x),B.a_,D.cc7],u),B.t,B.h,B.I),x),x,x),x,B.a3,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.cqL.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ad(x).bP(0,"/bookings",null)},
$S:4}
C.cqJ.prototype={
$0(){return this.a.x=!0},
$S:0}
C.cqK.prototype={
$0(){return A.ad(this.a).bP(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.FT,A.dE)
x(C.aMZ,A.dy)
x(C.cqL,A.bw)
w(A.bP,[C.cqJ,C.cqK])})()
A.bz(b.typeUniverse,JSON.parse('{"FT":{"I":[],"e":[],"h":[]},"aMZ":{"Y":["FT"]}}'))
var y={a:A.A("E<es>"),e:A.A("r<e>"),b:A.A("q2"),l:A.A("a4<@,@>?"),f:A.A("~")};(function constants(){D.cc7=new A.D("A confirmar o pagamento\u2026",null,B.bV,null,null,null,null,null,null,null)
D.cf2=new A.D("A confirmar o pagamento",null,B.zN,null,null,null,null,null,null,null)
D.cgv=new A.D("Ver reservas",null,null,null,null,null,null,null,null,null)
D.cjf=new A.D("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.tA,B.a4,null,null,null,null,null,null)})()};
(a=>{a["35fRPIyWfRh+/rp+zw7MQPdTVxc="]=a.current})($__dart_deferred_initializers__);