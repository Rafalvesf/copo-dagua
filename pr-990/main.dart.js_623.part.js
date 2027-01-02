((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dLk(){return new C.Go(null)},
Go:function Go(d){this.a=d},
aNN:function aNN(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
ctZ:function ctZ(d){this.a=d},
ctX:function ctX(d){this.a=d},
ctY:function ctY(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[148]
C=a.updateHolder(c[63],C)
D=c[447]
C.Go.prototype={
R(){var x=$.d8R()
$.dLl=null
return new C.aNN(x)}}
C.aNN.prototype={
aa(){var x=this
x.am()
if(x.w==null)$.aC.ry$.push(new C.ctZ(x))
else x.IU()},
IU(){var x=0,w=A.m(y.f),v,u=this,t,s,r,q
var $async$IU=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.IT(q),$async$IU)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.DL(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.j6(B.oj,null,t),$async$IU)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.m(new C.ctX(u))
case 1:return A.k(v,w)}})
return A.l($async$IU,w)},
DL(d){return this.b0W(d)},
b0W(a4){var x=0,w=A.m(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$DL=A.i(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gO()
a2.a9($.iw())
a2.Y(0,$.vr().gaW(),y.b).m_()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.M().b
i===$&&A.b()
x=7
return A.d(i.S("payments").ai(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").V("id",a4).c0(),$async$DL)
case 7:o=a6
i=o
i=i==null?null:J.h(i,"partner_profiles")
h=y.l
h.a(i)
g=A.x(i==null?null:J.h(i,"business_name"))
r=g==null?r:g
i=o
i=A.az(i==null?null:J.h(i,"amount"))
f=i==null?null:i
n=f==null?0:f
i=o
i=h.a(i==null?null:J.h(i,"bookings"))
i=A.az(i==null?null:J.h(i,"total_amount"))
e=i==null?null:i
m=e==null?n:e
i=o
if(J.p(i==null?null:J.h(i,"type"),"deposit"))d=m>0&&n>=m?"Pagamento":"Sinal"
else d="Restante"
q=d
i=o
l=A.x(i==null?null:J.h(i,"partner_id"))
i=y.a
x=l==null?8:10
break
case 8:x=11
return A.d(a2.Y(0,$.tp().gbO(),i),$async$DL)
case 11:x=9
break
case 10:x=12
return A.d(a2.Y(0,$.tq().$1(l).gbO(),i),$async$DL)
case 12:case 9:k=a6
j=k.jn(m)
p=A.ar(A.jn(n,j),!0)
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
A.aa(a2).bK(0,"/pay/done",new E.a7Z(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$DL,w)},
t(d){var x=null,w=this.x,v=$.aJ,u=y.e
return A.iK(x,B.u,A.bL(!0,A.bX(new A.H(B.w6,w?A.u(A.a([A.b_(B.hJ,v,x,x,40),B.aB,D.cig,B.O,D.cn5,B.bd,new A.ao(A.bF(D.cjY,new C.ctY(d),A.c9(B.P,x,x,x,x,x,B.am,x,x,x)),x)],u),B.r,x,B.h,B.I):A.u(A.a([A.JH(x,v,x,x,x,x,x,x,x,x),B.Y,D.cf4],u),B.r,x,B.h,B.I),x),x,x),x,B.a5,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.ctZ.prototype={
$1(d){var x=this.a.c
if(x!=null)A.aa(x).bK(0,"/bookings",null)},
$S:5}
C.ctX.prototype={
$0(){return this.a.x=!0},
$S:0}
C.ctY.prototype={
$0(){return A.aa(this.a).bK(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Go,A.dC)
x(C.aNN,A.dx)
x(C.ctZ,A.bo)
w(A.bN,[C.ctX,C.ctY])})()
A.bp(b.typeUniverse,JSON.parse('{"Go":{"I":[],"e":[]},"aNN":{"a_":["Go"]}}'))
var y={a:A.A("F<er>"),e:A.A("o<e>"),b:A.A("qp"),l:A.A("a4<@,@>?"),f:A.A("~")};(function constants(){D.cf4=new A.z("A confirmar o pagamento\u2026",null,B.c0,null,null,null,null,null,null,null)
D.cig=new A.z("A confirmar o pagamento",null,B.Ar,null,null,null,null,null,null,null)
D.cjY=new A.z("Ver reservas",null,null,null,null,null,null,null,null,null)
D.cn5=new A.z("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.u7,B.a4,null,null,null,null,null,null)})()};
(a=>{a["BW1MQs4i37da7t41OJKTYGFbpEY="]=a.current})($__dart_deferred_initializers__);