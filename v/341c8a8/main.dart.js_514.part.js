((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dvM(){return new C.Fi(null)},
Fi:function Fi(d){this.a=d},
aLd:function aLd(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
clC:function clC(d){this.a=d},
clA:function clA(d){this.a=d},
clB:function clB(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
E=c[110]
C=a.updateHolder(c[57],C)
D=c[380]
C.Fi.prototype={
P(){var x=$.cUp()
$.dvN=null
return new C.aLd(x)}}
C.aLd.prototype={
ae(){var x=this
x.aq()
if(x.w==null)$.aA.k4$.push(new C.clC(x))
else x.HX()},
HX(){var x=0,w=A.n(y.f),v,u=this,t,s,r,q
var $async$HX=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:q=u.w
q.toString
t=y.f
s=0
case 3:if(!(s<8&&u.c!=null)){x=4
break}x=5
return A.d(A.HR(q),$async$HX)
case 5:r=e.a
if(u.c==null){x=1
break}if(r==="paid"){v=u.D0(q)
x=1
break}if(r==="awaiting_multibanco"||r==="processing"){x=4
break}x=6
return A.d(A.jI(B.nk,null,t),$async$HX)
case 6:++s
x=3
break
case 4:if(u.c!=null)u.p(new C.clA(u))
case 1:return A.l(v,w)}})
return A.m($async$HX,w)},
D0(d){return this.aXG(d)},
aXG(a4){var x=0,w=A.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$D0=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:a2=s.gS()
a2.ak($.iy())
a2.a0(0,$.zh().gb1(),y.b).nA()
r="Parceiro"
q="Pagamento"
p=""
u=4
i=$.P().b
i===$&&A.b()
x=7
return A.d(i.R("payments").al(0,"type, amount, partner_id, bookings(total_amount), partner_profiles(business_name)").V("id",a4).c8(),$async$D0)
case 7:o=a6
i=o
i=i==null?null:J.i(i,"partner_profiles")
h=y.l
h.a(i)
g=A.w(i==null?null:J.i(i,"business_name"))
r=g==null?r:g
i=o
i=A.aF(i==null?null:J.i(i,"amount"))
f=i==null?null:i
n=f==null?0:f
i=o
i=h.a(i==null?null:J.i(i,"bookings"))
i=A.aF(i==null?null:J.i(i,"total_amount"))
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
return A.d(a2.a0(0,$.uF().gdO(),i),$async$D0)
case 11:x=9
break
case 10:x=12
return A.d(a2.a0(0,$.wF().$1(l).gdO(),i),$async$D0)
case 12:case 9:k=a6
j=k.k6(m)
p=A.aL(A.je(n,j),!0)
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
A.ae(a2).bQ(0,"/pay/done",new E.a6s(i,h,a1,null,null,null,"Ver reservas","/bookings","Voltar ao in\xedcio","/"))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$D0,w)},
t(d){var x=null,w=this.x,v=$.ax,u=y.e
return A.lp(x,B.t,A.bF(!0,A.bZ(new A.S(B.uY,w?A.x(A.a([A.b1(B.fh,v,x,x,40),B.aA,D.cb9,B.M,D.cf0,B.br,new A.am(A.bD(D.cct,new C.clB(d),A.cd(B.x,x,x,x,x,x,B.aa,x,x,x)),x)],u),B.u,B.h,B.I):A.x(A.a([A.Rw(x,v,x,x,x,x,x,x,x,x),B.a0,D.c8r],u),B.u,B.h,B.I),x),x,x),x,B.Y,!0),x,!1,x,x)}}
var z=a.updateTypes([])
C.clC.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ae(x).bQ(0,"/bookings",null)},
$S:5}
C.clA.prototype={
$0(){return this.a.x=!0},
$S:0}
C.clB.prototype={
$0(){return A.ae(this.a).bQ(0,"/bookings",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Fi,A.dE)
x(C.aLd,A.dz)
x(C.clC,A.bC)
w(A.bX,[C.clA,C.clB])})()
A.bE(b.typeUniverse,JSON.parse('{"Fi":{"G":[],"e":[],"f":[]},"aLd":{"a0":["Fi"]}}'))
var y={a:A.C("D<fn>"),e:A.C("r<e>"),b:A.C("u0"),l:A.C("a5<@,@>?"),f:A.C("~")};(function constants(){D.c8r=new A.F("A confirmar o pagamento\u2026",null,B.cf,null,null,null,null,null,null,null)
D.cb9=new A.F("A confirmar o pagamento",null,B.t7,null,null,null,null,null,null,null)
D.cct=new A.F("Ver reservas",null,null,null,null,null,null,null,null,null)
D.cf0=new A.F("Ainda n\xe3o recebemos a confirma\xe7\xe3o. Assim que chegar, a reserva atualiza sozinha.",null,B.t_,B.a3,null,null,null,null,null,null)})()};
(a=>{a["VY3ieB2Wztszm9/8O6BduaVihm4="]=a.current})($__dart_deferred_initializers__);