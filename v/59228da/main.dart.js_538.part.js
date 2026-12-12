((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dwz(){return new C.Fp(null)},
Fp:function Fp(d){this.a=d},
aLr:function aLr(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
cm4:function cm4(d){this.a=d},
cm2:function cm2(d){this.a=d},
cm3:function cm3(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[111]
C=a.updateHolder(c[57],C)
D=c[394]
C.Fp.prototype={
P(){var x=$.cV4()
$.dwA=null
return new C.aLr(x)}}
C.aLr.prototype={
ae(){var x=this
x.ar()
if(x.w==null)$.aB.k4$.push(new C.cm4(x))
else x.HV()},
HV(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$HV=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.I_(q),$async$HV)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.D_(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jI(B.nr,null,t),$async$HV)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.p(new C.cm2(u))
case 1:return A.l(v,w)}})
return A.m($async$HV,w)},
D_(d){return this.aXM(d)},
aXM(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$D_=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gS()
a2.aj($.iC())
a2.a0(0,$.zj().gb2(),y.b).nA()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.P().b
i===$&&A.b()
x=7
return A.d(i.R("payments").al(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").V("id",a4).c8(),$async$D_)
case 7:o=a6
i=o
i=i==null?null:J.i(i,"partner_profiles")
h=y.l
h.a(i)
g=A.w(i==null?null:J.i(i,"business_name"))
r=g==null?r:g
i=o
i=A.aE(i==null?null:J.i(i,"amount"))
f=i==null?null:i
n=f==null?0:f
i=o
i=h.a(i==null?null:J.i(i,"bookings"))
i=A.aE(i==null?null:J.i(i,"total_amount"))
e=i==null?null:i
m=e==null?n:e
i=o
if(J.o(i==null?null:J.i(i,"type"),"deposit"))d=m>0&&n>=m?"Pagamento":"Sinal"
else d="Restante"
q=d
i=o
l=A.w(i==null?null:J.i(i,"partner_id"))
i=y.a
x=l==null?8:10
break
case 8:x=11
return A.d(a2.a0(0,$.uE().gdO(),i),$async$D_)
case 11:x=9
break
case 10:x=12
return A.d(a2.a0(0,$.wF().$1(l).gdO(),i),$async$D_)
case 12:case 9:k=a6
j=k.k6(m)
p=A.aL(A.jg(n,j),!0)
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
A.ae(a2).bQ(0,"/pay/done",new E.a6A(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$D_,w)},
t(d){var x=null,w=this.x,v=$.ay,u=y.e
return A.ln(x,B.t,A.bF(!0,A.bY(new A.Q(B.v2,w?A.x(A.a([A.aY(B.fk,v,x,x,40),B.aE,D.cbR,B.M,D.cfN,B.br,new A.am(A.bE(D.cdc,new C.cm3(d),A.cc(B.a4,x,x,x,x,x,B.ab,x,x,x)),x)],u),B.u,B.h,B.J):A.x(A.a([A.RE(x,v,x,x,x,x,x,x,x,x),B.a0,D.c96],u),B.u,B.h,B.J),x),x,x),x,B.Z,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.cm4.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ae(x).bQ(0,"/bookings",null)},
$S:5}
C.cm2.prototype={
$0(){return this.a.x=!0},
$S:0}
C.cm3.prototype={
$0(){return A.ae(this.a).bQ(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Fp,A.dG)
x(C.aLr,A.dB)
x(C.cm4,A.bx)
w(A.bQ,[C.cm2,C.cm3])})()
A.bD(b.typeUniverse,JSON.parse('{"Fp":{"H":[],"e":[],"f":[]},"aLr":{"a_":["Fp"]}}'))
var y={a:A.B("D<fr>"),e:A.B("r<e>"),b:A.B("u1"),l:A.B("a4<@,@>?"),f:A.B("~")};(function constants(){D.c96=new A.E("A confirmar o pagamento\u2026",null,B.c1,null,null,null,null,null,null,null)
D.cbR=new A.E("A confirmar o pagamento",null,B.t8,null,null,null,null,null,null,null)
D.cdc=new A.E("Ver reservas",null,null,null,null,null,null,null,null,null)
D.cfN=new A.E("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.t0,B.a3,null,null,null,null,null,null)})()};
(a=>{a["YEmUF7nbn4dZOGc7iMHP9MxSlbQ="]=a.current})($__dart_deferred_initializers__);