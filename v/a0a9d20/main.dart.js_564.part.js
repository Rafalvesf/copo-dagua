((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dKz(){return new C.GA(null)},
GA:function GA(d){this.a=d},
aP5:function aP5(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cve:function cve(d){this.a=d},
cvc:function cvc(d){this.a=d},
cvd:function cvd(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[135]
C=a.updateHolder(c[60],C)
D=c[413]
C.GA.prototype={
O(){var x=$.d6P()
$.dKA=null
return new C.aP5(x)}}
C.aP5.prototype={
ad(){var x=this
x.aq()
if(x.w==null)$.aC.k4$.push(new C.cve(x))
else x.Jh()},
Jh(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$Jh=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.Jf(q),$async$Jh)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.DX(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jd(B.od,null,t),$async$Jh)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.p(new C.cvc(u))
case 1:return A.l(v,w)}})
return A.m($async$Jh,w)},
DX(d){return this.b0X(d)},
b0X(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$DX=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gP()
a2.ai($.iI())
a2.a1(0,$.vv().gb0(),y.b).mb()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.R().b
i===$&&A.b()
x=7
return A.d(i.S("payments").am(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").U("id",a4).cj(),$async$DX)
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
return A.d(a2.a1(0,$.to().gd6(),i),$async$DX)
case 11:x=9
break
case 10:x=12
return A.d(a2.a1(0,$.vs().$1(l).gd6(),i),$async$DX)
case 12:case 9:k=a6
j=k.jE(m)
p=A.aD(A.jo(n,j),!0)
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
A.ad(a2).bR(0,"/pay/done",new E.a8y(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$DX,w)},
t(d){var x=null,w=this.x,v=$.aJ,u=y.e
return A.jG(x,B.u,A.bL(!0,A.c7(new A.M(B.vR,w?A.x(A.a([A.b1(B.h0,v,x,x,40),B.aE,D.cgi,B.N,D.ckx,B.ba,new A.ap(A.bE(D.chM,new C.cvd(d),A.c9(B.P,x,x,x,x,x,B.ak,x,x,x)),x)],u),B.t,B.h,B.I):A.x(A.a([A.T5(x,v,x,x,x,x,x,x,x,x),B.a1,D.cdl],u),B.t,B.h,B.I),x),x,x),x,B.a4,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.cve.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ad(x).bR(0,"/bookings",null)},
$S:4}
C.cvc.prototype={
$0(){return this.a.x=!0},
$S:0}
C.cvd.prototype={
$0(){return A.ad(this.a).bR(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.GA,A.dD)
x(C.aP5,A.dy)
x(C.cve,A.by)
w(A.bP,[C.cvc,C.cvd])})()
A.bA(b.typeUniverse,JSON.parse('{"GA":{"I":[],"e":[],"h":[]},"aP5":{"Z":["GA"]}}'))
var y={a:A.A("G<ew>"),e:A.A("r<e>"),b:A.A("qs"),l:A.A("a3<@,@>?"),f:A.A("~")};(function constants(){D.cdl=new A.C("A confirmar o pagamento\u2026",null,B.bY,null,null,null,null,null,null,null)
D.cgi=new A.C("A confirmar o pagamento",null,B.Ah,null,null,null,null,null,null,null)
D.chM=new A.C("Ver reservas",null,null,null,null,null,null,null,null,null)
D.ckx=new A.C("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.tT,B.a5,null,null,null,null,null,null)})()};
(a=>{a["+ys24PzbgGhIZ3kCFRv67S5zyt4="]=a.current})($__dart_deferred_initializers__);