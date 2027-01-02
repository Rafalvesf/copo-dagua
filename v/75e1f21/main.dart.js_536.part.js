((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dwo(){return new C.Fr(null)},
Fr:function Fr(d){this.a=d},
aLc:function aLc(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
clF:function clF(d){this.a=d},
clD:function clD(d){this.a=d},
clE:function clE(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[110]
C=a.updateHolder(c[57],C)
D=c[389]
C.Fr.prototype={
P(){var x=$.cUY()
$.dwp=null
return new C.aLc(x)}}
C.aLc.prototype={
af(){var x=this
x.au()
if(x.w==null)$.aA.k4$.push(new C.clF(x))
else x.HS()},
HS(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$HS=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.HZ(q),$async$HS)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.CX(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jH(B.nu,null,t),$async$HS)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.p(new C.clD(u))
case 1:return A.l(v,w)}})
return A.m($async$HS,w)},
CX(d){return this.aXA(d)},
aXA(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$CX=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gR()
a2.ak($.iO())
a2.a_(0,$.wG().gb0(),y.b).mG()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.P().b
i===$&&A.b()
x=7
return A.d(i.S("payments").aj(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").V("id",a4).c7(),$async$CX)
case 7:o=a6
i=o
i=i==null?null:J.h(i,"partner_profiles")
h=y.l
h.a(i)
g=A.x(i==null?null:J.h(i,"business_name"))
r=g==null?r:g
i=o
i=A.aC(i==null?null:J.h(i,"amount"))
f=i==null?null:i
n=f==null?0:f
i=o
i=h.a(i==null?null:J.h(i,"bookings"))
i=A.aC(i==null?null:J.h(i,"total_amount"))
e=i==null?null:i
m=e==null?n:e
i=o
if(J.o(i==null?null:J.h(i,"type"),"deposit"))d=m>0&&n>=m?"Pagamento":"Sinal"
else d="Restante"
q=d
i=o
l=A.x(i==null?null:J.h(i,"partner_id"))
i=y.a
x=l==null?8:10
break
case 8:x=11
return A.d(a2.a_(0,$.rK().gdL(),i),$async$CX)
case 11:x=9
break
case 10:x=12
return A.d(a2.a_(0,$.uz().$1(l).gdL(),i),$async$CX)
case 12:case 9:k=a6
j=k.jI(m)
p=A.aH(A.je(n,j),!0)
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
A.ae(a2).bQ(0,"/pay/done",new E.a6h(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$CX,w)},
t(d){var x=null,w=this.x,v=$.ay,u=y.e
return A.li(x,B.t,A.bF(!0,A.bV(new A.Q(B.v1,w?A.w(A.a([A.b_(B.fI,v,x,x,40),B.aC,D.cbr,B.M,D.cfn,B.bn,new A.an(A.bC(D.ccM,new C.clE(d),A.cc(B.a2,x,x,x,x,x,B.ae,x,x,x)),x)],u),B.u,B.h,B.I):A.w(A.a([A.RC(x,v,x,x,x,x,x,x,x,x),B.a_,D.c8J],u),B.u,B.h,B.I),x),x,x),x,B.Y,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.clF.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ae(x).bQ(0,"/bookings",null)},
$S:5}
C.clD.prototype={
$0(){return this.a.x=!0},
$S:0}
C.clE.prototype={
$0(){return A.ae(this.a).bQ(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Fr,A.dF)
x(C.aLc,A.dC)
x(C.clF,A.bx)
w(A.bS,[C.clD,C.clE])})()
A.bG(b.typeUniverse,JSON.parse('{"Fr":{"I":[],"e":[],"f":[]},"aLc":{"a2":["Fr"]}}'))
var y={a:A.C("D<fl>"),e:A.C("r<e>"),b:A.C("rl"),l:A.C("a4<@,@>?"),f:A.C("~")};(function constants(){D.c8J=new A.F("A confirmar o pagamento\u2026",null,B.bW,null,null,null,null,null,null,null)
D.cbr=new A.F("A confirmar o pagamento",null,B.t4,null,null,null,null,null,null,null)
D.ccM=new A.F("Ver reservas",null,null,null,null,null,null,null,null,null)
D.cfn=new A.F("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.rY,B.a4,null,null,null,null,null,null)})()};
(a=>{a["/zfq4s+a0wnAdsIrlm9/d8Wnbm4="]=a.current})($__dart_deferred_initializers__);