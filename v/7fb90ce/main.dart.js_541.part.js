((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dvz(){return new C.Fl(null)},
Fl:function Fl(d){this.a=d},
aKZ:function aKZ(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
ckZ:function ckZ(d){this.a=d},
ckX:function ckX(d){this.a=d},
ckY:function ckY(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[110]
C=a.updateHolder(c[57],C)
D=c[390]
C.Fl.prototype={
P(){var x=$.cUc()
$.dvA=null
return new C.aKZ(x)}}
C.aKZ.prototype={
ag(){var x=this
x.av()
if(x.w==null)$.aA.k4$.push(new C.ckZ(x))
else x.HQ()},
HQ(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$HQ=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.HV(q),$async$HQ)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.CT(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jF(B.ns,null,t),$async$HQ)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.p(new C.ckX(u))
case 1:return A.l(v,w)}})
return A.m($async$HQ,w)},
CT(d){return this.aXs(d)},
aXs(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$CT=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gS()
a2.ak($.iL())
a2.a_(0,$.wD().gb2(),y.b).mF()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.P().b
i===$&&A.b()
x=7
return A.d(i.R("payments").aj(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").V("id",a4).c6(),$async$CT)
case 7:o=a6
i=o
i=i==null?null:J.h(i,"partner_profiles")
h=y.l
h.a(i)
g=A.w(i==null?null:J.h(i,"business_name"))
r=g==null?r:g
i=o
i=A.aB(i==null?null:J.h(i,"amount"))
f=i==null?null:i
n=f==null?0:f
i=o
i=h.a(i==null?null:J.h(i,"bookings"))
i=A.aB(i==null?null:J.h(i,"total_amount"))
e=i==null?null:i
m=e==null?n:e
i=o
if(J.o(i==null?null:J.h(i,"type"),"deposit"))d=m>0&&n>=m?"Pagamento":"Sinal"
else d="Restante"
q=d
i=o
l=A.w(i==null?null:J.h(i,"partner_id"))
i=y.a
x=l==null?8:10
break
case 8:x=11
return A.d(a2.a_(0,$.rE().gdL(),i),$async$CT)
case 11:x=9
break
case 10:x=12
return A.d(a2.a_(0,$.ux().$1(l).gdL(),i),$async$CT)
case 12:case 9:k=a6
j=k.jH(m)
p=A.aH(A.jc(n,j),!0)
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
A.ae(a2).bQ(0,"/pay/done",new E.a6c(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$CT,w)},
t(d){var x=null,w=this.x,v=$.ay,u=y.e
return A.lg(x,B.t,A.bE(!0,A.bY(new A.Q(B.v_,w?A.x(A.a([A.aZ(B.fE,v,x,x,40),B.aE,D.caW,B.M,D.ceR,B.bp,new A.an(A.bC(D.ccf,new C.ckY(d),A.cb(B.a4,x,x,x,x,x,B.ad,x,x,x)),x)],u),B.u,B.h,B.J):A.x(A.a([A.Rx(x,v,x,x,x,x,x,x,x,x),B.a0,D.c8e],u),B.u,B.h,B.J),x),x,x),x,B.Z,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.ckZ.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ae(x).bQ(0,"/bookings",null)},
$S:5}
C.ckX.prototype={
$0(){return this.a.x=!0},
$S:0}
C.ckY.prototype={
$0(){return A.ae(this.a).bQ(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Fl,A.dF)
x(C.aKZ,A.dB)
x(C.ckZ,A.bx)
w(A.bS,[C.ckX,C.ckY])})()
A.bF(b.typeUniverse,JSON.parse('{"Fl":{"I":[],"e":[],"f":[]},"aKZ":{"a2":["Fl"]}}'))
var y={a:A.C("D<fm>"),e:A.C("r<e>"),b:A.C("rf"),l:A.C("a4<@,@>?"),f:A.C("~")};(function constants(){D.c8e=new A.F("A confirmar o pagamento\u2026",null,B.bW,null,null,null,null,null,null,null)
D.caW=new A.F("A confirmar o pagamento",null,B.t4,null,null,null,null,null,null,null)
D.ccf=new A.F("Ver reservas",null,null,null,null,null,null,null,null,null)
D.ceR=new A.F("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.rY,B.a3,null,null,null,null,null,null)})()};
(a=>{a["QXrgaiAunee40MGLzAjY2Xt0Eo4="]=a.current})($__dart_deferred_initializers__);