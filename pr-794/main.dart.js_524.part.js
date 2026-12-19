((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dor(){return new C.EC(null)},
EC:function EC(d){this.a=d},
aIa:function aIa(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cfI:function cfI(d){this.a=d},
cfG:function cfG(d){this.a=d},
cfH:function cfH(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[107]
C=a.updateHolder(c[56],C)
D=c[383]
C.EC.prototype={
R(){var x=$.cP8()
$.dos=null
return new C.aIa(x)}}
C.aIa.prototype={
ad(){var x=this
x.aq()
if(x.w==null)$.ay.ry$.push(new C.cfI(x))
else x.Hs()},
Hs(){var x=0,w=A.m(y.f),v,u=this,t,s,r,q
var $async$Hs=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.H9(q),$async$Hs)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.Cw(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jr(B.nt,null,t),$async$Hs)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.n(new C.cfG(u))
case 1:return A.k(v,w)}})
return A.l($async$Hs,w)},
Cw(d){return this.aVT(d)},
aVT(a4){var x=0,w=A.m(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$Cw=A.i(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gS()
a2.aj($.iM())
a2.a0(0,$.u9().gaY(),y.b).lJ()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.P().b
i===$&&A.b()
x=7
return A.d(i.T("payments").ao(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").X("id",a4).cd(),$async$Cw)
case 7:o=a6
i=o
i=i==null?null:J.h(i,"partner_profiles")
h=y.l
h.a(i)
g=A.x(i==null?null:J.h(i,"business_name"))
r=g==null?r:g
i=o
i=A.ax(i==null?null:J.h(i,"amount"))
f=i==null?null:i
n=f==null?0:f
i=o
i=h.a(i==null?null:J.h(i,"bookings"))
i=A.ax(i==null?null:J.h(i,"total_amount"))
e=i==null?null:i
m=e==null?n:e
i=o
if(J.n(i==null?null:J.h(i,"type"),"deposit"))d=m>0&&n>=m?"Pagamento":"Sinal"
else d="Restante"
q=d
i=o
l=A.x(i==null?null:J.h(i,"partner_id"))
i=y.a
x=l==null?8:10
break
case 8:x=11
return A.d(a2.a0(0,$.w1().gdF(),i),$async$Cw)
case 11:x=9
break
case 10:x=12
return A.d(a2.a0(0,$.u6().$1(l).gdF(),i),$async$Cw)
case 12:case 9:k=a6
j=k.kc(m)
p=A.aK(A.jG(n,j),!0)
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
A.ab(a2).bN(0,"/pay/done",new E.a4S(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Cw,w)},
t(d){var x=null,w=this.x,v=$.az,u=y.e
return A.kI(x,B.t,A.bE(!0,A.bS(new A.N(B.uN,w?A.v(A.a([A.aX(B.fD,v,x,x,40),B.aD,D.cbD,B.M,D.cfH,B.bm,new A.ak(A.bx(D.cd_,new C.cfH(d),A.c5(B.Y,x,x,x,x,x,B.ae,x,x,x)),x)],u),B.u,B.h,B.I):A.v(A.a([A.Qn(x,v,x,x,x,x,x,x,x,x),B.a0,D.c8R],u),B.u,B.h,B.I),x),x,x),x,B.a_,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.cfI.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ab(x).bN(0,"/bookings",null)},
$S:4}
C.cfG.prototype={
$0(){return this.a.x=!0},
$S:0}
C.cfH.prototype={
$0(){return A.ab(this.a).bN(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.EC,A.dA)
x(C.aIa,A.dx)
x(C.cfI,A.bA)
w(A.bW,[C.cfG,C.cfH])})()
A.bH(b.typeUniverse,JSON.parse('{"EC":{"G":[],"e":[]},"aIa":{"a0":["EC"]}}'))
var y={a:A.A("F<fd>"),e:A.A("q<e>"),b:A.A("py"),l:A.A("a5<@,@>?"),f:A.A("~")};(function constants(){D.c8R=new A.B("A confirmar o pagamento\u2026",null,B.bV,null,null,null,null,null,null,null)
D.cbD=new A.B("A confirmar o pagamento",null,B.t0,null,null,null,null,null,null,null)
D.cd_=new A.B("Ver reservas",null,null,null,null,null,null,null,null,null)
D.cfH=new A.B("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.rT,B.a4,null,null,null,null,null,null)})()};
(a=>{a["mEARAdWoacifmqvl3qz04QIY3fQ="]=a.current})($__dart_deferred_initializers__);