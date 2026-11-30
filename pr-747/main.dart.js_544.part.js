((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dmO(){return new C.Ey(null)},
Ey:function Ey(d){this.a=d},
aI2:function aI2(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
ceU:function ceU(d){this.a=d},
ceS:function ceS(d){this.a=d},
ceT:function ceT(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[112]
C=a.updateHolder(c[57],C)
D=c[397]
C.Ey.prototype={
R(){var x=$.cNA()
$.dmP=null
return new C.aI2(x)}}
C.aI2.prototype={
ab(){var x=this
x.ap()
if(x.w==null)$.aA.ry$.push(new C.ceU(x))
else x.GZ()},
GZ(){var x=0,w=A.m(y.f),v,u=this,t,s,r,q
var $async$GZ=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.H1(q),$async$GZ)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.Cf(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jr(B.nb,null,t),$async$GZ)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.n(new C.ceS(u))
case 1:return A.k(v,w)}})
return A.l($async$GZ,w)},
Cf(d){return this.aUL(d)},
aUL(a4){var x=0,w=A.m(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$Cf=A.i(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gT()
a2.ai($.ii())
a2.a0(0,$.yC().gaY(),y.b).nd()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.O().b
i===$&&A.b()
x=7
return A.d(i.S("payments").aj(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").W("id",a4).c4(),$async$Cf)
case 7:o=a6
i=o
i=i==null?null:J.h(i,"partner_profiles")
h=y.l
h.a(i)
g=A.w(i==null?null:J.h(i,"business_name"))
r=g==null?r:g
i=o
i=A.aD(i==null?null:J.h(i,"amount"))
f=i==null?null:i
n=f==null?0:f
i=o
i=h.a(i==null?null:J.h(i,"bookings"))
i=A.aD(i==null?null:J.h(i,"total_amount"))
e=i==null?null:i
m=e==null?n:e
i=o
if(J.n(i==null?null:J.h(i,"type"),"deposit"))d=m>0&&n>=m?"Pagamento":"Sinal"
else d="Restante"
q=d
i=o
l=A.w(i==null?null:J.h(i,"partner_id"))
i=y.a
x=l==null?8:10
break
case 8:x=11
return A.d(a2.a0(0,$.ua().gdI(),i),$async$Cf)
case 11:x=9
break
case 10:x=12
return A.d(a2.a0(0,$.w4().$1(l).gdI(),i),$async$Cf)
case 12:case 9:k=a6
j=k.jJ(m)
p=A.aJ(A.j1(n,j),!0)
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
A.ab(a2).bM(0,"/pay/done",new E.a4P(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Cf,w)},
q(d){var x=null,w=this.x,v=$.ax,u=y.e
return A.l8(x,B.t,A.bE(!0,A.bW(new A.P(B.uI,w?A.v(A.a([A.aT(B.fd,v,x,x,40),B.aD,D.cal,B.M,D.cee,B.br,new A.aj(A.bB(D.cbH,new C.ceT(d),A.c7(B.x,x,x,x,x,x,B.aa,x,x,x)),x)],u),B.u,B.h,B.J):A.v(A.a([A.Qg(x,v,x,x,x,x,x,x,x,x),B.a0,D.c7C],u),B.u,B.h,B.J),x),x,x),x,B.Z,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.ceU.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ab(x).bM(0,"/bookings",null)},
$S:5}
C.ceS.prototype={
$0(){return this.a.x=!0},
$S:0}
C.ceT.prototype={
$0(){return A.ab(this.a).bM(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Ey,A.dE)
x(C.aI2,A.du)
x(C.ceU,A.br)
w(A.bR,[C.ceS,C.ceT])})()
A.bz(b.typeUniverse,JSON.parse('{"Ey":{"E":[],"e":[]},"aI2":{"X":["Ey"]}}'))
var y={a:A.z("F<fi>"),e:A.z("q<e>"),b:A.z("ty"),l:A.z("a5<@,@>?"),f:A.z("~")};(function constants(){D.c7C=new A.C("A confirmar o pagamento\u2026",null,B.c_,null,null,null,null,null,null,null)
D.cal=new A.C("A confirmar o pagamento",null,B.rV,null,null,null,null,null,null,null)
D.cbH=new A.C("Ver reservas",null,null,null,null,null,null,null,null,null)
D.cee=new A.C("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.rN,B.a3,null,null,null,null,null,null)})()};
(a=>{a["+lWU1egPPfyxLuql7bJ/7bzfxpE="]=a.current})($__dart_deferred_initializers__);