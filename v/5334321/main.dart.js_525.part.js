((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dAh(){return new C.Fv(null)},
Fv:function Fv(d){this.a=d},
aM1:function aM1(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cog:function cog(d){this.a=d},
coe:function coe(d){this.a=d},
cof:function cof(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[108]
C=a.updateHolder(c[56],C)
D=c[385]
C.Fv.prototype={
P(){var x=$.cYs()
$.dAi=null
return new C.aM1(x)}}
C.aM1.prototype={
af(){var x=this
x.ar()
if(x.w==null)$.ay.k4$.push(new C.cog(x))
else x.Iu()},
Iu(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$Iu=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.I7(q),$async$Iu)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.Dq(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jJ(B.nP,null,t),$async$Iu)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.p(new C.coe(u))
case 1:return A.l(v,w)}})
return A.m($async$Iu,w)},
Dq(d){return this.aZ1(d)},
aZ1(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$Dq=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gR()
a2.aj($.iO())
a2.Z(0,$.uI().gb0(),y.b).m2()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.Q().b
i===$&&A.b()
x=7
return A.d(i.S("payments").ap(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").W("id",a4).ck(),$async$Dq)
case 7:o=a6
i=o
i=i==null?null:J.i(i,"partner_profiles")
h=y.l
h.a(i)
g=A.x(i==null?null:J.i(i,"business_name"))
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
if(J.o(i==null?null:J.i(i,"type"),"deposit"))d=m>0&&n>=m?"Pagamento":"Sinal"
else d="Restante"
q=d
i=o
l=A.x(i==null?null:J.i(i,"partner_id"))
i=y.a
x=l==null?8:10
break
case 8:x=11
return A.d(a2.Z(0,$.rP().gdB(),i),$async$Dq)
case 11:x=9
break
case 10:x=12
return A.d(a2.Z(0,$.uF().$1(l).gdB(),i),$async$Dq)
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
A.ac(a2).bQ(0,"/pay/done",new E.a6Q(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Dq,w)},
t(d){var x=null,w=this.x,v=$.aC,u=y.e
return A.kw(x,B.t,A.bG(!0,A.cc(new A.N(B.vd,w?A.w(A.a([A.b1(B.fM,v,x,x,40),B.aB,D.cdJ,B.M,D.chR,B.bo,new A.ao(A.bB(D.cf7,new C.cof(d),A.c8(B.W,x,x,x,x,x,B.af,x,x,x)),x)],u),B.u,B.h,B.I):A.w(A.a([A.RN(x,v,x,x,x,x,x,x,x,x),B.Z,D.caW],u),B.u,B.h,B.I),x),x,x),x,B.a0,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.cog.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ac(x).bQ(0,"/bookings",null)},
$S:4}
C.coe.prototype={
$0(){return this.a.x=!0},
$S:0}
C.cof.prototype={
$0(){return A.ac(this.a).bQ(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Fv,A.dK)
x(C.aM1,A.dF)
x(C.cog,A.bF)
w(A.bU,[C.coe,C.cof])})()
A.bI(b.typeUniverse,JSON.parse('{"Fv":{"J":[],"e":[],"f":[]},"aM1":{"a1":["Fv"]}}'))
var y={a:A.C("E<f1>"),e:A.C("r<e>"),b:A.C("q_"),l:A.C("a4<@,@>?"),f:A.C("~")};(function constants(){D.caW=new A.D("A confirmar o pagamento\u2026",null,B.bX,null,null,null,null,null,null,null)
D.cdJ=new A.D("A confirmar o pagamento",null,B.tn,null,null,null,null,null,null,null)
D.cf7=new A.D("Ver reservas",null,null,null,null,null,null,null,null,null)
D.chR=new A.D("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.tf,B.a4,null,null,null,null,null,null)})()};
(a=>{a["TkPp6Rsih1f1Z9inyCAVKcMm0vw="]=a.current})($__dart_deferred_initializers__);