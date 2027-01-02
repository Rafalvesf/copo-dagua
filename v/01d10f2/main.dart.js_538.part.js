((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dwP(){return new C.Ft(null)},
Ft:function Ft(d){this.a=d},
aLe:function aLe(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cm2:function cm2(d){this.a=d},
cm0:function cm0(d){this.a=d},
cm1:function cm1(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[110]
C=a.updateHolder(c[57],C)
D=c[387]
C.Ft.prototype={
R(){var x=$.cVl()
$.dwQ=null
return new C.aLe(x)}}
C.aLe.prototype={
ag(){var x=this
x.aq()
if(x.w==null)$.az.k4$.push(new C.cm2(x))
else x.HT()},
HT(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$HT=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.I1(q),$async$HT)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.CX(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jI(B.nv,null,t),$async$HT)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.p(new C.cm0(u))
case 1:return A.l(v,w)}})
return A.m($async$HT,w)},
CX(d){return this.aXD(d)},
aXD(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$CX=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gP()
a2.ak($.iO())
a2.a_(0,$.wH().gb0(),y.b).mG()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.Q().b
i===$&&A.b()
x=7
return A.d(i.S("payments").aj(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").V("id",a4).cb(),$async$CX)
case 7:o=a6
i=o
i=i==null?null:J.i(i,"partner_profiles")
h=y.l
h.a(i)
g=A.x(i==null?null:J.i(i,"business_name"))
r=g==null?r:g
i=o
i=A.aC(i==null?null:J.i(i,"amount"))
f=i==null?null:i
n=f==null?0:f
i=o
i=h.a(i==null?null:J.i(i,"bookings"))
i=A.aC(i==null?null:J.i(i,"total_amount"))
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
return A.d(a2.a_(0,$.rJ().gdL(),i),$async$CX)
case 11:x=9
break
case 10:x=12
return A.d(a2.a_(0,$.uz().$1(l).gdL(),i),$async$CX)
case 12:case 9:k=a6
j=k.jI(m)
p=A.aI(A.je(n,j),!0)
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
A.ae(a2).bQ(0,"/pay/done",new E.a6l(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$CX,w)},
t(d){var x=null,w=this.x,v=$.ay,u=y.e
return A.li(x,B.t,A.bF(!0,A.bV(new A.P(B.v3,w?A.w(A.a([A.aZ(B.fJ,v,x,x,40),B.aC,D.cbM,B.M,D.cfI,B.bn,new A.an(A.bD(D.cd6,new C.cm1(d),A.cc(B.a2,x,x,x,x,x,B.af,x,x,x)),x)],u),B.u,B.h,B.I):A.w(A.a([A.RF(x,v,x,x,x,x,x,x,x,x),B.Z,D.c92],u),B.u,B.h,B.I),x),x,x),x,B.Y,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.cm2.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ae(x).bQ(0,"/bookings",null)},
$S:4}
C.cm0.prototype={
$0(){return this.a.x=!0},
$S:0}
C.cm1.prototype={
$0(){return A.ae(this.a).bQ(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Ft,A.dF)
x(C.aLe,A.dC)
x(C.cm2,A.bx)
w(A.bS,[C.cm0,C.cm1])})()
A.bG(b.typeUniverse,JSON.parse('{"Ft":{"I":[],"e":[],"f":[]},"aLe":{"a2":["Ft"]}}'))
var y={a:A.C("D<fl>"),e:A.C("r<e>"),b:A.C("rk"),l:A.C("a4<@,@>?"),f:A.C("~")};(function constants(){D.c92=new A.E("A confirmar o pagamento\u2026",null,B.bW,null,null,null,null,null,null,null)
D.cbM=new A.E("A confirmar o pagamento",null,B.t5,null,null,null,null,null,null,null)
D.cd6=new A.E("Ver reservas",null,null,null,null,null,null,null,null,null)
D.cfI=new A.E("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.rZ,B.a4,null,null,null,null,null,null)})()};
(a=>{a["aoJsP21QnEXtBeSJBjdfhujI2+g="]=a.current})($__dart_deferred_initializers__);