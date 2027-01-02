((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dvV(){return new C.Fn(null)},
Fn:function Fn(d){this.a=d},
aL3:function aL3(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
clh:function clh(d){this.a=d},
clf:function clf(d){this.a=d},
clg:function clg(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[110]
C=a.updateHolder(c[57],C)
D=c[391]
C.Fn.prototype={
P(){var x=$.cUy()
$.dvW=null
return new C.aL3(x)}}
C.aL3.prototype={
ag(){var x=this
x.au()
if(x.w==null)$.aA.k4$.push(new C.clh(x))
else x.HR()},
HR(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$HR=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.HV(q),$async$HR)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.CV(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jH(B.nu,null,t),$async$HR)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.p(new C.clf(u))
case 1:return A.l(v,w)}})
return A.m($async$HR,w)},
CV(d){return this.aXu(d)},
aXu(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$CV=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gR()
a2.ak($.iO())
a2.a_(0,$.wD().gb2(),y.b).mG()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.O().b
i===$&&A.b()
x=7
return A.d(i.S("payments").aj(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").V("id",a4).c6(),$async$CV)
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
return A.d(a2.a_(0,$.rG().gdL(),i),$async$CV)
case 11:x=9
break
case 10:x=12
return A.d(a2.a_(0,$.uy().$1(l).gdL(),i),$async$CV)
case 12:case 9:k=a6
j=k.jI(m)
p=A.aH(A.jd(n,j),!0)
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
A.ad(a2).bQ(0,"/pay/done",new E.a6e(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$CV,w)},
t(d){var x=null,w=this.x,v=$.ay,u=y.e
return A.lh(x,B.t,A.bE(!0,A.bY(new A.Q(B.v0,w?A.x(A.a([A.b_(B.fG,v,x,x,40),B.aE,D.cb6,B.M,D.cf2,B.bp,new A.an(A.bC(D.ccr,new C.clg(d),A.cb(B.a3,x,x,x,x,x,B.ad,x,x,x)),x)],u),B.u,B.h,B.J):A.x(A.a([A.Ry(x,v,x,x,x,x,x,x,x,x),B.a_,D.c8o],u),B.u,B.h,B.J),x),x,x),x,B.Y,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.clh.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ad(x).bQ(0,"/bookings",null)},
$S:5}
C.clf.prototype={
$0(){return this.a.x=!0},
$S:0}
C.clg.prototype={
$0(){return A.ad(this.a).bQ(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Fn,A.dF)
x(C.aL3,A.dB)
x(C.clh,A.bx)
w(A.bS,[C.clf,C.clg])})()
A.bG(b.typeUniverse,JSON.parse('{"Fn":{"I":[],"e":[],"f":[]},"aL3":{"a2":["Fn"]}}'))
var y={a:A.B("D<fl>"),e:A.B("r<e>"),b:A.B("rh"),l:A.B("a4<@,@>?"),f:A.B("~")};(function constants(){D.c8o=new A.F("A confirmar o pagamento\u2026",null,B.bW,null,null,null,null,null,null,null)
D.cb6=new A.F("A confirmar o pagamento",null,B.t4,null,null,null,null,null,null,null)
D.ccr=new A.F("Ver reservas",null,null,null,null,null,null,null,null,null)
D.cf2=new A.F("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.rY,B.a4,null,null,null,null,null,null)})()};
(a=>{a["ZymaZDNC3zee6qEFGPVkgo+Cb5o="]=a.current})($__dart_deferred_initializers__);