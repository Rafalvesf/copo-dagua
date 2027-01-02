((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dxY(){return new C.Fq(null)},
Fq:function Fq(d){this.a=d},
aLt:function aLt(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cmK:function cmK(d){this.a=d},
cmI:function cmI(d){this.a=d},
cmJ:function cmJ(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[107]
C=a.updateHolder(c[56],C)
D=c[383]
C.Fq.prototype={
P(){var x=$.cWs()
$.dxZ=null
return new C.aLt(x)}}
C.aLt.prototype={
af(){var x=this
x.av()
if(x.w==null)$.ay.k4$.push(new C.cmK(x))
else x.In()},
In(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$In=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.I4(q),$async$In)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.Dh(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jH(B.nI,null,t),$async$In)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.p(new C.cmI(u))
case 1:return A.l(v,w)}})
return A.m($async$In,w)},
Dh(d){return this.aYQ(d)},
aYQ(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$Dh=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gR()
a2.al($.j2())
a2.a0(0,$.uD().gb2(),y.b).m4()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.Q().b
i===$&&A.b()
x=7
return A.d(i.S("payments").ap(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").W("id",a4).ck(),$async$Dh)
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
return A.d(a2.a0(0,$.wA().gdL(),i),$async$Dh)
case 11:x=9
break
case 10:x=12
return A.d(a2.a0(0,$.uA().$1(l).gdL(),i),$async$Dh)
case 12:case 9:k=a6
j=k.ku(m)
p=A.aM(A.jT(n,j),!0)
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
A.ae(a2).bR(0,"/pay/done",new E.a6y(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Dh,w)},
t(d){var x=null,w=this.x,v=$.aA,u=y.e
return A.kX(x,B.t,A.bG(!0,A.bU(new A.O(B.v8,w?A.w(A.a([A.b1(B.fJ,v,x,x,40),B.aD,D.ccJ,B.M,D.cgN,B.bo,new A.an(A.bA(D.ce5,new C.cmJ(d),A.c7(B.Y,x,x,x,x,x,B.ae,x,x,x)),x)],u),B.u,B.h,B.I):A.w(A.a([A.RJ(x,v,x,x,x,x,x,x,x,x),B.a0,D.c9X],u),B.u,B.h,B.I),x),x,x),x,B.a_,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.cmK.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ae(x).bR(0,"/bookings",null)},
$S:4}
C.cmI.prototype={
$0(){return this.a.x=!0},
$S:0}
C.cmJ.prototype={
$0(){return A.ae(this.a).bR(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Fq,A.dJ)
x(C.aLt,A.dE)
x(C.cmK,A.bE)
w(A.bY,[C.cmI,C.cmJ])})()
A.bI(b.typeUniverse,JSON.parse('{"Fq":{"J":[],"e":[],"f":[]},"aLt":{"a2":["Fq"]}}'))
var y={a:A.C("E<fl>"),e:A.C("r<e>"),b:A.C("pV"),l:A.C("a4<@,@>?"),f:A.C("~")};(function constants(){D.c9X=new A.D("A confirmar o pagamento\u2026",null,B.bX,null,null,null,null,null,null,null)
D.ccJ=new A.D("A confirmar o pagamento",null,B.tg,null,null,null,null,null,null,null)
D.ce5=new A.D("Ver reservas",null,null,null,null,null,null,null,null,null)
D.cgN=new A.D("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.t8,B.a4,null,null,null,null,null,null)})()};
(a=>{a["LerFGW0LgCm6DRR1teiDB/++aaU="]=a.current})($__dart_deferred_initializers__);