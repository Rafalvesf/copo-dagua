((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dyr(){return new C.Fq(null)},
Fq:function Fq(d){this.a=d},
aLD:function aLD(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cn6:function cn6(d){this.a=d},
cn4:function cn4(d){this.a=d},
cn5:function cn5(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[108]
C=a.updateHolder(c[56],C)
D=c[385]
C.Fq.prototype={
R(){var x=$.cWT()
$.dys=null
return new C.aLD(x)}}
C.aLD.prototype={
ag(){var x=this
x.av()
if(x.w==null)$.ay.k4$.push(new C.cn6(x))
else x.Iq()},
Iq(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$Iq=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.I5(q),$async$Iq)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.Dk(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jI(B.nL,null,t),$async$Iq)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.p(new C.cn4(u))
case 1:return A.l(v,w)}})
return A.m($async$Iq,w)},
Dk(d){return this.aYQ(d)},
aYQ(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$Dk=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gP()
a2.aj($.iO())
a2.a_(0,$.uF().gb0(),y.b).m3()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.Q().b
i===$&&A.b()
x=7
return A.d(i.S("payments").ap(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").W("id",a4).ck(),$async$Dk)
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
if(J.o(i==null?null:J.i(i,"type"),"deposit"))d=m>0&&n>=m?"Pagamento":"Sinal"
else d="Restante"
q=d
i=o
l=A.y(i==null?null:J.i(i,"partner_id"))
i=y.a
x=l==null?8:10
break
case 8:x=11
return A.d(a2.a_(0,$.rN().gdB(),i),$async$Dk)
case 11:x=9
break
case 10:x=12
return A.d(a2.a_(0,$.uD().$1(l).gdB(),i),$async$Dk)
case 12:case 9:k=a6
j=k.ju(m)
p=A.aM(A.jg(n,j),!0)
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
A.ad(a2).bR(0,"/pay/done",new E.a6A(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Dk,w)},
t(d){var x=null,w=this.x,v=$.aC,u=y.e
return A.kX(x,B.t,A.bG(!0,A.bV(new A.O(B.v8,w?A.w(A.a([A.b1(B.fM,v,x,x,40),B.aD,D.ccT,B.M,D.cgW,B.bo,new A.an(A.bA(D.cef,new C.cn5(d),A.c7(B.Y,x,x,x,x,x,B.ae,x,x,x)),x)],u),B.u,B.h,B.I):A.w(A.a([A.RM(x,v,x,x,x,x,x,x,x,x),B.a_,D.ca6],u),B.u,B.h,B.I),x),x,x),x,B.a0,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.cn6.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ad(x).bR(0,"/bookings",null)},
$S:4}
C.cn4.prototype={
$0(){return this.a.x=!0},
$S:0}
C.cn5.prototype={
$0(){return A.ad(this.a).bR(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Fq,A.dK)
x(C.aLD,A.dE)
x(C.cn6,A.bD)
w(A.bZ,[C.cn4,C.cn5])})()
A.bI(b.typeUniverse,JSON.parse('{"Fq":{"J":[],"e":[],"f":[]},"aLD":{"a2":["Fq"]}}'))
var y={a:A.C("E<f1>"),e:A.C("r<e>"),b:A.C("pW"),l:A.C("a4<@,@>?"),f:A.C("~")};(function constants(){D.ca6=new A.D("A confirmar o pagamento\u2026",null,B.bX,null,null,null,null,null,null,null)
D.ccT=new A.D("A confirmar o pagamento",null,B.tg,null,null,null,null,null,null,null)
D.cef=new A.D("Ver reservas",null,null,null,null,null,null,null,null,null)
D.cgW=new A.D("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.t8,B.a4,null,null,null,null,null,null)})()};
(a=>{a["ek7CbqrvaTgkPVB7z1H50H8Xzjc="]=a.current})($__dart_deferred_initializers__);