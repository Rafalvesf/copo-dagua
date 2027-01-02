((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
a0n(d){return C.dWE(d)},
dWE(d){var x=0,w=A.m(y.B),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$a0n=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
n=$.M().b
n===$&&A.b()
m=y.N
l=y.z
x=7
return A.d(n.az("booking_extra_options",A.U(["p_booking_id",d],m,l),l),$async$a0n)
case 7:s=f
r=A.a([],y.t)
n=y.g.a(s)
n=J.a9(n==null?B.al:n)
k=y.f
while(n.q()){q=n.gB(n)
J.b4(r,J.h9(k.a(q),m,l))}p=r
if(J.aZ(p)===0){v=null
x=1
break}r=$.M().b
r===$&&A.b()
x=8
return A.d(r.S("bookings").ai(0,"total_amount, deposit_amount").V("id",d).e3(0),$async$a0n)
case 8:o=f
r=A.du(J.h(o,"total_amount"))
n=A.du(J.h(o,"deposit_amount"))
v=new A.bU(p,r,n)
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
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$a0n,w)},
aXI(d,e,f){return C.dUb(d,e,f)},
dUb(d,e,f){var x=0,w=A.m(y.a),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aXI=A.i(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
q=$.M().b
q===$&&A.b()
p=y.N
o=y.z
x=7
return A.d(q.az("add_booking_extras",A.U(["p_booking_id",e,"p_extra_ids",f.bk(0)],p,o),o),$async$aXI)
case 7:s=h
r=J.h9(y.f.a(s),p,o)
o=A.du(J.h(r,"total"))
p=A.du(J.h(r,"deposit"))
v=new A.Q(o,p)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
if(d.e!=null)d.T(y.q).f.a2(D.c34)
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$aXI,w)},
zI:function zI(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aJq:function aJq(d){this.d=d
this.c=this.a=null},
c0q:function c0q(d){this.a=d},
c0r:function c0r(){},
c0s:function c0s(d,e){this.a=d
this.b=e},
c0p:function c0p(d,e){this.a=d
this.b=e},
c0t:function c0t(d){this.a=d},
c0u:function c0u(d,e){this.a=d
this.b=e}},D
J=c[1]
A=c[0]
B=c[2]
E=c[429]
C=a.updateHolder(c[151],C)
D=c[497]
C.zI.prototype={
R(){return new C.aJq(A.aM(y.N))}}
C.aJq.prototype={
t(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="id",f=i.a,e=f.e,d=f.d,a0=e>=d-0.005,a1=d<=0?1:e/d,a2=J.dl(f.c,new C.c0q(i)).bT(0,0,new C.c0r()),a3=i.a.d+a2,a4=a0?a3:A.iQ(B.j.a6(a3*a1,2))
f=i.a
e=f.r
f=e==null?"Aceitaste a proposta. "+f.f+" tem extras para o teu pedido.":e
e=A.V(22)
d=y.p
x=A.a([],d)
for(w=A.ch(i.a.c,0,y.P),v=J.a9(w.a),u=w.b,w=new A.aN(v,u,A.v(w).i("aN<1>")),t=y.g,s=i.d,r=y.j;w.q();){q={}
p=w.c
p=p>=0?new A.Q(u+p,v.gB(v)):A.ad(A.bk())
q.a=null
o=q.a=p.b
n=J.a6(o)
m=s.v(0,n.h(o,g))
p=p.a===0?h:B.qG
n=s.v(0,n.h(o,g))?$.aJ:B.u
if(s.v(0,J.h(q.a,g)))l=h
else{k=new A.bc(B.a_,1.5,B.K,-1)
l=new A.dw(k,k,k,k)}j=s.v(0,J.h(q.a,g))?E.Fn:h
l=A.t(h,j,B.m,h,h,new A.J(n,h,l,h,h,h,B.as),h,22,h,h,h,h,22)
n=A.a([A.f(A.a0(J.h(q.a,"name")),h,h,h,h,h,B.Q,h,h)],d)
j=t.a(J.h(q.a,"details"))
if(J.eb(j==null?B.al:j))n.push(A.f(J.mX(r.a(J.h(q.a,"details")),", "),h,h,h,h,h,B.G,h,h))
p=A.t(h,A.y(A.a([l,B.a0,new A.b3(1,B.ad,A.u(n,B.A,h,B.h,B.I),h),B.af,A.f("+ "+A.ar(A.du(J.h(q.a,"amount")),!1),h,h,h,h,h,B.Q,h,h)],d),B.r,h,B.h,B.i,0,h),B.m,h,B.iB,p,h,h,h,h,h,h,h)
x.push(new A.jD(new A.o5(h,h,h,h,h,m,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a9,h,h,h,h),!1,!1,h,!1,!1,new A.ew(p,new C.c0s(q,i),h,h),h))}f=A.a([new A.O9(h,"Queres juntar alguma coisa?",f,h,h),B.Y,A.t(h,A.u(x,B.r,h,B.h,B.i),B.m,h,h,new A.J(B.ab,h,h,e,h,h,B.y),h,h,h,B.d3,h,h,h),B.Y],d)
if(!a0)f.push(A.y(A.a([D.aBR,A.f(A.ar(a3,!1),h,h,h,h,h,B.G,h,h)],d),B.r,h,B.h,B.i,0,h))
f.push(B.av)
f.push(A.y(A.a([A.S(A.f(a0?"A pagar agora":"Sinal ("+B.j.aq(a1*100)+" %) agora",h,h,h,h,h,B.G,h,h),1),A.f(A.ar(a4,!0),h,h,h,h,h,B.bZ,h,h)],d),B.r,h,B.h,B.i,0,h))
f.push(D.afi)
f.push(B.bd)
f.push(A.y(A.a([A.S(A.ap(A.t(B.E,D.cml,B.m,h,h,B.zP,h,52,h,h,h,h,h),new C.c0t(a5),h),1),B.a7,A.S(A.ap(A.t(B.E,A.f("Continuar "+A.ar(a4,!0),h,1,h,h,h,B.j1,h,h),B.m,h,h,B.pX,h,52,h,h,h,h,h),new C.c0u(i,a5),h),2)],d),B.r,h,B.h,B.i,0,h))
return A.dW(A.u(f,B.B,h,B.h,B.I),B.x,h,h,B.ar,h,B.aw)}}
var z=a.updateTypes([])
C.c0q.prototype={
$1(d){return this.a.d.v(0,J.h(d,"id"))},
$S:58}
C.c0r.prototype={
$2(d,e){return d+A.du(J.h(e,"amount"))},
$S:184}
C.c0s.prototype={
$0(){var x=this.b
return x.m(new C.c0p(this.a,x))},
$S:0}
C.c0p.prototype={
$0(){var x,w=this.b.d,v=this.a,u=w.v(0,J.h(v.a,"id"))
v=v.a
x=J.a6(v)
return u?w.L(0,x.h(v,"id")):w.D(0,A.a0(x.h(v,"id")))},
$S:0}
C.c0t.prototype={
$0(){return A.ag(this.a,!1).ad(A.aM(y.N))},
$S:0}
C.c0u.prototype={
$0(){return A.ag(this.b,!1).ad(A.eC(this.a.d,y.N))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.zI,A.I)
x(C.aJq,A.a_)
x(C.c0q,A.bo)
x(C.c0r,A.cf)
w(A.bN,[C.c0s,C.c0p,C.c0t,C.c0u])})()
A.bp(b.typeUniverse,JSON.parse('{"zI":{"I":[],"e":[]},"aJq":{"a_":["zI"]}}'))
var y=(function rtii(){var x=A.A
return{t:x("o<a4<c,@>>"),p:x("o<e>"),j:x("r<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),N:x("c"),q:x("de"),z:x("@"),g:x("r<@>?"),a:x("+(T,T)?"),B:x("+(r<a4<c,@>>,T,T)?")}})();(function constants(){D.cho=new A.z("+ taxa de servi\xe7o no passo seguinte",null,B.G,null,null,null,null,null,null,null)
D.afi=new A.cT(B.e2,null,null,D.cho,null)
D.cmO=new A.z("Reserva + extras",null,B.G,null,null,null,null,null,null,null)
D.aBR=new A.b3(1,B.ad,D.cmO,null)
D.cj8=new A.z("N\xe3o foi poss\xedvel juntar os extras. Segue sem eles.",null,null,null,null,null,null,null,null,null)
D.c34=new A.bK(D.cj8,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.x,null)
D.cml=new A.z("Sem extras",null,B.bW,null,null,null,null,null,null,null)})()};
(a=>{a["sWMJAWlSIqFIyxMMz3aC0rUXwRY="]=a.current})($__dart_deferred_initializers__);