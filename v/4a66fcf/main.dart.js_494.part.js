((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
a_a(d){return C.dJ2(d)},
dJ2(d){var x=0,w=A.n(y.B),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$a_a=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
n=$.Q().b
n===$&&A.b()
m=y.N
l=y.z
x=7
return A.d(n.aE("booking_extra_options",A.R(["p_booking_id",d],m,l),l),$async$a_a)
case 7:s=f
r=A.a([],y.t)
n=y.g.a(s)
n=J.ak(n==null?B.ai:n)
k=y.f
while(n.q()){q=n.gD(n)
J.bf(r,J.h_(k.a(q),m,l))}p=r
if(J.aS(p)===0){v=null
x=1
break}r=$.Q().b
r===$&&A.b()
x=8
return A.d(r.S("bookings").aj(0,"total_amount, deposit_amount").W("id",d).e6(0),$async$a_a)
case 8:o=f
r=A.dq(J.i(o,"total_amount"))
n=A.dq(J.i(o,"deposit_amount"))
v=new A.bX(p,r,n)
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
return A.m($async$a_a,w)},
aUX(d,e,f){return C.dGB(d,e,f)},
dGB(d,e,f){var x=0,w=A.n(y.a),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aUX=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
q=$.Q().b
q===$&&A.b()
p=y.N
o=y.z
x=7
return A.d(q.aE("add_booking_extras",A.R(["p_booking_id",e,"p_extra_ids",f.bw(0)],p,o),o),$async$aUX)
case 7:s=h
r=J.h_(y.f.a(s),p,o)
o=A.dq(J.i(r,"total"))
p=A.dq(J.i(r,"deposit"))
v=new A.V(o,p)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
if(d.e!=null)d.O(y.q).f.a3(D.bZd)
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aUX,w)},
yU:function yU(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aHe:function aHe(d){this.d=d
this.c=this.a=null},
bYw:function bYw(d){this.a=d},
bYx:function bYx(){},
bYy:function bYy(d,e){this.a=d
this.b=e},
bYv:function bYv(d,e){this.a=d
this.b=e},
bYz:function bYz(d){this.a=d},
bYA:function bYA(d,e){this.a=d
this.b=e}},D
J=c[1]
A=c[0]
B=c[2]
E=c[433]
C=a.updateHolder(c[132],C)
D=c[434]
C.yU.prototype={
R(){return new C.aHe(A.aO(y.N))}}
C.aHe.prototype={
t(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="id",f=i.a,e=f.e,d=f.d,a0=e>=d-0.005,a1=d<=0?1:e/d,a2=J.dN(f.c,new C.bYw(i)).cu(0,0,new C.bYx()),a3=i.a.d+a2,a4=a0?a3:A.jg(B.l.a7(a3*a1,2))
f=i.a
e=f.r
f=e==null?"Aceitaste a proposta. "+f.f+" tem extras para o teu pedido.":e
e=A.a5(22)
d=y.p
x=A.a([],d)
for(w=A.db(i.a.c,0,y.P),v=J.ak(w.a),u=w.b,w=new A.bh(v,u,A.u(w).i("bh<1>")),t=y.g,s=i.d,r=y.j;w.q();){q={}
p=w.c
p=p>=0?new A.V(u+p,v.gD(v)):A.ag(A.bI())
q.a=null
o=q.a=p.b
n=J.a6(o)
m=s.u(0,n.h(o,g))
p=p.a===0?h:B.n0
n=s.u(0,n.h(o,g))?$.ay:B.t
if(s.u(0,J.i(q.a,g)))l=h
else{k=new A.ba(B.a_,1.5,B.ah,-1)
l=new A.dB(k,k,k,k)}j=s.u(0,J.i(q.a,g))?E.P9:h
l=A.y(h,j,B.r,h,h,new A.S(n,h,l,h,h,h,B.aq),h,22,h,h,h,h,22)
n=A.a([A.h(A.X(J.i(q.a,"name")),h,h,h,h,B.a5,h,h)],d)
j=t.a(J.i(q.a,"details"))
if(J.dM(j==null?B.ai:j))n.push(A.h(J.lA(r.a(J.i(q.a,"details")),", "),h,h,h,h,B.L,h,h))
p=A.y(h,A.J(A.a([l,B.af,new A.bC(1,B.an,A.w(n,B.G,B.h,B.I),h),B.ae,A.h("+ "+A.aI(A.dq(J.i(q.a,"amount")),!1),h,h,h,h,B.a5,h,h)],d),B.u,B.h,B.k,0,h),B.r,h,B.iM,p,h,h,h,h,h,h,h)
x.push(new A.k8(new A.oI(h,h,h,h,h,m,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a6,h,h,h,h),!1,!1,h,!1,!1,new A.hO(p,new C.bYy(q,i),h,h),h))}f=A.a([new A.Nq(h,"Queres juntar alguma coisa?",f,h,h),B.Z,A.y(h,A.w(x,B.u,B.h,B.k),B.r,h,h,new A.S(B.al,h,h,e,h,h,B.z),h,h,h,B.cI,h,h,h),B.Z],d)
if(!a0)f.push(A.J(A.a([D.azl,A.h(A.aI(a3,!1),h,h,h,h,B.L,h,h)],d),B.u,B.h,B.k,0,h))
f.push(B.aD)
f.push(A.J(A.a([A.Z(A.h(a0?"A pagar agora":"Sinal ("+B.l.aL(a1*100)+" %) agora",h,h,h,h,B.L,h,h),1),A.h(A.aI(a4,!0),h,h,h,h,B.cc,h,h)],d),B.u,B.h,B.k,0,h))
f.push(D.adf)
f.push(B.bn)
f.push(A.J(A.a([A.Z(A.aH(A.y(B.H,D.cfd,B.r,h,h,B.Ht,h,52,h,h,h,h,h),new C.bYz(a5),h),1),B.ac,A.Z(A.aH(A.y(B.H,A.h("Continuar "+A.aI(a4,!0),1,h,h,h,B.jv,h,h),B.r,h,h,B.yT,h,52,h,h,h,h,h),new C.bYA(i,a5),h),2)],d),B.u,B.h,B.k,0,h))
return A.dZ(A.w(f,B.E,B.h,B.I),B.x,h,B.ap,h,B.aw)}}
var z=a.updateTypes([])
C.bYw.prototype={
$1(d){return this.a.d.u(0,J.i(d,"id"))},
$S:40}
C.bYx.prototype={
$2(d,e){return d+A.dq(J.i(e,"amount"))},
$S:190}
C.bYy.prototype={
$0(){var x=this.b
return x.p(new C.bYv(this.a,x))},
$S:0}
C.bYv.prototype={
$0(){var x,w=this.b.d,v=this.a,u=w.u(0,J.i(v.a,"id"))
v=v.a
x=J.a6(v)
return u?w.K(0,x.h(v,"id")):w.C(0,A.X(x.h(v,"id")))},
$S:0}
C.bYz.prototype={
$0(){return A.ao(this.a,!1).ao(A.aO(y.N))},
$S:0}
C.bYA.prototype={
$0(){return A.ao(this.b,!1).ao(A.eG(this.a.d,y.N))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.yU,A.I)
x(C.aHe,A.a2)
x(C.bYw,A.bx)
x(C.bYx,A.cG)
w(A.bS,[C.bYy,C.bYv,C.bYz,C.bYA])})()
A.bH(b.typeUniverse,JSON.parse('{"yU":{"I":[],"e":[],"f":[]},"aHe":{"a2":["yU"]}}'))
var y=(function rtii(){var x=A.B
return{t:x("r<a4<c,@>>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),N:x("c"),q:x("dk"),z:x("@"),g:x("t<@>?"),a:x("+(T,T)?"),B:x("+(t<a4<c,@>>,T,T)?")}})();(function constants(){D.cbd=new A.F("+ taxa de servi\xe7o no passo seguinte",null,B.L,null,null,null,null,null,null,null)
D.adf=new A.dt(B.e4,null,null,D.cbd,null)
D.cfC=new A.F("Reserva + extras",null,B.L,null,null,null,null,null,null,null)
D.azl=new A.bC(1,B.an,D.cfC,null)
D.ccB=new A.F("N\xe3o foi poss\xedvel juntar os extras. Segue sem eles.",null,null,null,null,null,null,null,null,null)
D.bZd=new A.bK(D.ccB,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cfd=new A.F("Sem extras",null,B.bO,null,null,null,null,null,null,null)})()};
(a=>{a["3Vl1QV+Y52uOpm6rmTFKzdRe4GA="]=a.current})($__dart_deferred_initializers__);