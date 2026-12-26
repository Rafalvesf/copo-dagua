((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dBZ(){return new C.FB(null)},
FB:function FB(d){this.a=d},
aMr:function aMr(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
coX:function coX(d){this.a=d},
coV:function coV(d){this.a=d},
coW:function coW(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[112]
C=a.updateHolder(c[57],C)
D=c[400]
C.FB.prototype={
P(){var x=$.d_7()
$.dC_=null
return new C.aMr(x)}}
C.aMr.prototype={
af(){var x=this
x.ar()
if(x.w==null)$.ay.k4$.push(new C.coX(x))
else x.Iy()},
Iy(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$Iy=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.Id(q),$async$Iy)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.Ds(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jL(B.nU,null,t),$async$Iy)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.p(new C.coV(u))
case 1:return A.l(v,w)}})
return A.m($async$Iy,w)},
Ds(d){return this.aZ9(d)},
aZ9(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$Ds=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gR()
a2.ai($.iP())
a2.a_(0,$.uL().gb1(),y.b).m2()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.Q().b
i===$&&A.b()
x=7
return A.d(i.S("payments").ak(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").U("id",a4).cj(),$async$Ds)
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
return A.d(a2.a_(0,$.rQ().gdE(),i),$async$Ds)
case 11:x=9
break
case 10:x=12
return A.d(a2.a_(0,$.uI().$1(l).gdE(),i),$async$Ds)
case 12:case 9:k=a6
j=k.jt(m)
p=A.aI(A.jh(n,j),!0)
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
A.af(a2).bR(0,"/pay/done",new E.a6Z(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Ds,w)},
t(d){var x=null,w=this.x,v=$.aH,u=y.e
return A.kB(x,B.t,A.bI(!0,A.c7(new A.N(B.vn,w?A.w(A.a([A.b2(B.fT,v,x,x,40),B.aD,D.cdE,B.M,D.chP,B.bl,new A.ap(A.bH(D.cf3,new C.coW(d),A.ce(B.S,x,x,x,x,x,B.ag,x,x,x)),x)],u),B.u,B.h,B.I):A.w(A.a([A.S0(x,v,x,x,x,x,x,x,x,x),B.Z,D.caR],u),B.u,B.h,B.I),x),x,x),x,B.a0,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.coX.prototype={
$1(d){var x=this.a.c
if(x!=null)A.af(x).bR(0,"/bookings",null)},
$S:4}
C.coV.prototype={
$0(){return this.a.x=!0},
$S:0}
C.coW.prototype={
$0(){return A.af(this.a).bR(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.FB,A.dG)
x(C.aMr,A.dz)
x(C.coX,A.by)
w(A.bR,[C.coV,C.coW])})()
A.bB(b.typeUniverse,JSON.parse('{"FB":{"I":[],"e":[],"f":[]},"aMr":{"Z":["FB"]}}'))
var y={a:A.B("E<eV>"),e:A.B("r<e>"),b:A.B("q_"),l:A.B("a4<@,@>?"),f:A.B("~")};(function constants(){D.caR=new A.D("A confirmar o pagamento\u2026",null,B.bY,null,null,null,null,null,null,null)
D.cdE=new A.D("A confirmar o pagamento",null,B.aba,null,null,null,null,null,null,null)
D.cf3=new A.D("Ver reservas",null,null,null,null,null,null,null,null,null)
D.chP=new A.D("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.to,B.a4,null,null,null,null,null,null)})()};
(a=>{a["nqDbn9RBQcN1WcuVxFCXN7trJw8="]=a.current})($__dart_deferred_initializers__);