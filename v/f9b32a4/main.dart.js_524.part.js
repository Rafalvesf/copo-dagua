((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dzM(){return new C.Fq(null)},
Fq:function Fq(d){this.a=d},
aLR:function aLR(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
co_:function co_(d){this.a=d},
cnY:function cnY(d){this.a=d},
cnZ:function cnZ(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[108]
C=a.updateHolder(c[56],C)
D=c[384]
C.Fq.prototype={
P(){var x=$.cY6()
$.dzN=null
return new C.aLR(x)}}
C.aLR.prototype={
ah(){var x=this
x.av()
if(x.w==null)$.az.k4$.push(new C.co_(x))
else x.Iu()},
Iu(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$Iu=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.I2(q),$async$Iu)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.Dp(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jI(B.nO,null,t),$async$Iu)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.p(new C.cnY(u))
case 1:return A.l(v,w)}})
return A.m($async$Iu,w)},
Dp(d){return this.aZ0(d)},
aZ0(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$Dp=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gR()
a2.aj($.iO())
a2.a0(0,$.uH().gb2(),y.b).m2()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.Q().b
i===$&&A.b()
x=7
return A.d(i.S("payments").ap(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").W("id",a4).ck(),$async$Dp)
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
return A.d(a2.a0(0,$.rO().gdB(),i),$async$Dp)
case 11:x=9
break
case 10:x=12
return A.d(a2.a0(0,$.uE().$1(l).gdB(),i),$async$Dp)
case 12:case 9:k=a6
j=k.jt(m)
p=A.aM(A.je(n,j),!0)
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
A.ac(a2).bQ(0,"/pay/done",new E.a6G(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Dp,w)},
t(d){var x=null,w=this.x,v=$.aC,u=y.e
return A.kw(x,B.t,A.bG(!0,A.c9(new A.N(B.vc,w?A.w(A.a([A.b1(B.fL,v,x,x,40),B.aB,D.cdA,B.M,D.chI,B.bn,new A.ao(A.bA(D.ceZ,new C.cnZ(d),A.c8(B.W,x,x,x,x,x,B.af,x,x,x)),x)],u),B.u,B.h,B.I):A.w(A.a([A.RJ(x,v,x,x,x,x,x,x,x,x),B.Z,D.caN],u),B.u,B.h,B.I),x),x,x),x,B.a0,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.co_.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ac(x).bQ(0,"/bookings",null)},
$S:4}
C.cnY.prototype={
$0(){return this.a.x=!0},
$S:0}
C.cnZ.prototype={
$0(){return A.ac(this.a).bQ(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Fq,A.dK)
x(C.aLR,A.dF)
x(C.co_,A.bE)
w(A.bU,[C.cnY,C.cnZ])})()
A.bI(b.typeUniverse,JSON.parse('{"Fq":{"J":[],"e":[],"f":[]},"aLR":{"a1":["Fq"]}}'))
var y={a:A.C("E<f1>"),e:A.C("r<e>"),b:A.C("pZ"),l:A.C("a4<@,@>?"),f:A.C("~")};(function constants(){D.caN=new A.D("A confirmar o pagamento\u2026",null,B.bX,null,null,null,null,null,null,null)
D.cdA=new A.D("A confirmar o pagamento",null,B.tl,null,null,null,null,null,null,null)
D.ceZ=new A.D("Ver reservas",null,null,null,null,null,null,null,null,null)
D.chI=new A.D("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.td,B.a5,null,null,null,null,null,null)})()};
(a=>{a["gyLiQB8OHOWT9eKpS33Y0hqJOrE="]=a.current})($__dart_deferred_initializers__);