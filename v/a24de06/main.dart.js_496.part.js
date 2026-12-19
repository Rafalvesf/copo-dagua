((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,C={
ZY(d){return C.dHg(d)},
dHg(d){var x=0,w=A.n(y.B),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$ZY=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
n=$.P().b
n===$&&A.b()
m=y.N
l=y.z
x=7
return A.d(n.aE("booking_extra_options",A.S(["p_booking_id",d],m,l),l),$async$ZY)
case 7:s=f
r=A.a([],y.t)
n=y.g.a(s)
n=J.al(n==null?B.ah:n)
k=y.f
while(n.q()){q=n.gD(n)
J.bf(r,J.fY(k.a(q),m,l))}p=r
if(J.aS(p)===0){v=null
x=1
break}r=$.P().b
r===$&&A.b()
x=8
return A.d(r.R("bookings").aj(0,"total_amount, deposit_amount").V("id",d).e7(0),$async$ZY)
case 8:o=f
r=A.dk(J.h(o,"total_amount"))
n=A.dk(J.h(o,"deposit_amount"))
v=new A.bV(p,r,n)
x=1
break
u=2
x=6
break
case 4:u=3
i=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$ZY,w)},
aUx(d,e,f){return C.dEN(d,e,f)},
dEN(d,e,f){var x=0,w=A.n(y.a),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aUx=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
q=$.P().b
q===$&&A.b()
p=y.N
o=y.z
x=7
return A.d(q.aE("add_booking_extras",A.S(["p_booking_id",e,"p_extra_ids",f.bv(0)],p,o),o),$async$aUx)
case 7:s=h
r=J.fY(y.f.a(s),p,o)
o=A.dk(J.h(r,"total"))
p=A.dk(J.h(r,"deposit"))
v=new A.W(o,p)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
if(d.e!=null)d.O(y.q).f.a4(D.bYq)
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aUx,w)},
yQ:function yQ(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aGP:function aGP(d){this.d=d
this.c=this.a=null},
bXM:function bXM(d){this.a=d},
bXN:function bXN(){},
bXO:function bXO(d,e){this.a=d
this.b=e},
bXL:function bXL(d,e){this.a=d
this.b=e},
bXP:function bXP(d){this.a=d},
bXQ:function bXQ(d,e){this.a=d
this.b=e}},D
J=c[1]
A=c[0]
B=c[2]
E=c[434]
F=c[340]
C=a.updateHolder(c[130],C)
D=c[435]
C.yQ.prototype={
P(){return new C.aGP(A.aO(y.N))}}
C.aGP.prototype={
t(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="id",f=i.a,e=f.e,d=f.d,a0=e>=d-0.005,a1=d<=0?1:e/d,a2=J.dM(f.c,new C.bXM(i)).cN(0,0,new C.bXN()),a3=i.a.d+a2,a4=a0?a3:A.jd(B.k.a7(a3*a1,2))
f=i.a
e=f.r
f=e==null?"Aceitaste a proposta. "+f.f+" tem extras para o teu pedido.":e
e=A.a5(22)
d=y.p
x=A.a([],d)
for(w=A.du(i.a.c,0,y.P),v=J.al(w.a),u=w.b,w=new A.bq(v,u,A.u(w).i("bq<1>")),t=y.g,s=i.d,r=y.j;w.q();){q={}
p=w.c
p=p>=0?new A.W(u+p,v.gD(v)):A.ah(A.bK())
q.a=null
o=q.a=p.b
n=J.a6(o)
m=s.u(0,n.h(o,g))
p=p.a===0?h:B.mX
n=s.u(0,n.h(o,g))?$.ay:B.t
if(s.u(0,J.h(q.a,g)))l=h
else{k=new A.ba(B.Y,1.5,B.af,-1)
l=new A.dA(k,k,k,k)}j=s.u(0,J.h(q.a,g))?E.OU:h
l=A.y(h,j,B.r,h,h,new A.R(n,h,l,h,h,h,B.aq),h,22,h,h,h,h,22)
n=A.a([A.i(A.X(J.h(q.a,"name")),h,h,h,h,B.a5,h,h)],d)
j=t.a(J.h(q.a,"details"))
if(J.dL(j==null?B.ah:j))n.push(A.i(J.lz(r.a(J.h(q.a,"details")),", "),h,h,h,h,B.L,h,h))
p=A.y(h,A.K(A.a([l,B.ai,new A.bG(1,B.ap,A.x(n,B.G,B.h,B.J),h),B.ae,A.i("+ "+A.aH(A.dk(J.h(q.a,"amount")),!1),h,h,h,h,B.a5,h,h)],d),B.u,B.h,B.l,0,h),B.r,h,B.jB,p,h,h,h,h,h,h,h)
x.push(new A.k5(new A.oI(h,h,h,h,h,m,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a6,h,h,h,h),!1,!1,h,!1,!1,new A.i_(p,new C.bXO(q,i),h,h),h))}f=A.a([new A.Nl(h,"Queres juntar alguma coisa?",f,h,h),B.a0,A.y(h,A.x(x,B.u,B.h,B.l),B.r,h,h,new A.R(B.am,h,h,e,h,h,B.z),h,h,h,B.cJ,h,h,h),B.a0],d)
if(!a0)f.push(A.K(A.a([D.ayT,A.i(A.aH(a3,!1),h,h,h,h,B.L,h,h)],d),B.u,B.h,B.l,0,h))
f.push(B.aC)
f.push(A.K(A.a([A.a1(A.i(a0?"A pagar agora":"Sinal ("+B.k.aK(a1*100)+" %) agora",h,h,h,h,B.L,h,h),1),A.i(A.aH(a4,!0),h,h,h,h,B.ca,h,h)],d),B.u,B.h,B.l,0,h))
f.push(D.acV)
f.push(B.bp)
f.push(A.K(A.a([A.a1(A.aK(A.y(B.H,D.cef,B.r,h,h,F.a7B,h,52,h,h,h,h,h),new C.bXP(a5),h),1),B.ab,A.a1(A.aK(A.y(B.H,A.i("Continuar "+A.aH(a4,!0),1,h,h,h,B.kc,h,h),B.r,h,h,B.yL,h,52,h,h,h,h,h),new C.bXQ(i,a5),h),2)],d),B.u,B.h,B.l,0,h))
return A.e_(A.x(f,B.E,B.h,B.J),B.x,h,B.ao,h,B.av)}}
var z=a.updateTypes([])
C.bXM.prototype={
$1(d){return this.a.d.u(0,J.h(d,"id"))},
$S:40}
C.bXN.prototype={
$2(d,e){return d+A.dk(J.h(e,"amount"))},
$S:164}
C.bXO.prototype={
$0(){var x=this.b
return x.p(new C.bXL(this.a,x))},
$S:0}
C.bXL.prototype={
$0(){var x,w=this.b.d,v=this.a,u=w.u(0,J.h(v.a,"id"))
v=v.a
x=J.a6(v)
return u?w.K(0,x.h(v,"id")):w.C(0,A.X(x.h(v,"id")))},
$S:0}
C.bXP.prototype={
$0(){return A.ap(this.a,!1).ap(A.aO(y.N))},
$S:0}
C.bXQ.prototype={
$0(){return A.ap(this.b,!1).ap(A.eI(this.a.d,y.N))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.yQ,A.I)
x(C.aGP,A.a2)
x(C.bXM,A.bx)
x(C.bXN,A.cJ)
w(A.bS,[C.bXO,C.bXL,C.bXP,C.bXQ])})()
A.bF(b.typeUniverse,JSON.parse('{"yQ":{"I":[],"e":[],"f":[]},"aGP":{"a2":["yQ"]}}'))
var y=(function rtii(){var x=A.C
return{t:x("r<a4<c,@>>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),N:x("c"),q:x("df"),z:x("@"),g:x("t<@>?"),a:x("+(T,T)?"),B:x("+(t<a4<c,@>>,T,T)?")}})();(function constants(){D.cae=new A.F("+ taxa de servi\xe7o no passo seguinte",null,B.L,null,null,null,null,null,null,null)
D.acV=new A.dn(B.e3,null,null,D.cae,null)
D.ceE=new A.F("Reserva + extras",null,B.L,null,null,null,null,null,null,null)
D.ayT=new A.bG(1,B.ap,D.ceE,null)
D.cbD=new A.F("N\xe3o foi poss\xedvel juntar os extras. Segue sem eles.",null,null,null,null,null,null,null,null,null)
D.bYq=new A.bJ(D.cbD,null,null,null,null,null,null,null,null,null,null,null,null,B.S,!1,null,null,null,B.x,null)
D.cef=new A.F("Sem extras",null,B.bN,null,null,null,null,null,null,null)})()};
(a=>{a["oLQC8Bptpck2rtvDS6IBaQGFj78="]=a.current})($__dart_deferred_initializers__);