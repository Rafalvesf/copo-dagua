((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
a1U(d){return C.e3W(d)},
e3W(d){var x=0,w=A.n(y.B),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$a1U=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
n=$.P().b
n===$&&A.b()
m=y.N
l=y.z
x=7
return A.d(n.aF("booking_extra_options",A.U(["p_booking_id",d],m,l),l),$async$a1U)
case 7:s=f
r=A.a([],y.t)
n=y.g.a(s)
n=J.ab(n==null?B.al:n)
k=y.f
while(n.p()){q=n.gB(n)
J.b6(r,J.hj(k.a(q),m,l))}p=r
if(J.aW(p)===0){v=null
x=1
break}r=$.P().b
r===$&&A.b()
x=8
return A.d(r.P("bookings").aj(0,"total_amount, deposit_amount").T("id",d).e6(0),$async$a1U)
case 8:o=f
r=A.du(J.i(o,"total_amount"))
n=A.du(J.i(o,"deposit_amount"))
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
return A.m($async$a1U,w)},
b_L(d,e,f){return C.e1p(d,e,f)},
e1p(d,e,f){var x=0,w=A.n(y.a),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b_L=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
q=$.P().b
q===$&&A.b()
p=y.N
o=y.z
x=7
return A.d(q.aF("add_booking_extras",A.U(["p_booking_id",e,"p_extra_ids",f.bs(0)],p,o),o),$async$b_L)
case 7:s=h
r=J.hj(y.f.a(s),p,o)
o=A.du(J.i(r,"total"))
p=A.du(J.i(r,"deposit"))
v=new A.S(o,p)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
if(d.e!=null)d.S(y.q).f.a2(D.c41)
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$b_L,w)},
Ai:function Ai(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aMk:function aMk(d){this.d=d
this.c=this.a=null},
c6H:function c6H(d){this.a=d},
c6I:function c6I(){},
c6J:function c6J(d,e){this.a=d
this.b=e},
c6G:function c6G(d,e){this.a=d
this.b=e},
c6K:function c6K(d){this.a=d},
c6L:function c6L(d,e){this.a=d
this.b=e}},D
J=c[1]
A=c[0]
B=c[2]
E=c[427]
C=a.updateHolder(c[148],C)
D=c[493]
C.Ai.prototype={
R(){return new C.aMk(A.aM(y.N))}}
C.aMk.prototype={
t(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="id",f=i.a,e=f.e,d=f.d,a0=e>=d-0.005,a1=d<=0?1:e/d,a2=J.dq(f.c,new C.c6H(i)).bW(0,0,new C.c6I()),a3=i.a.d+a2,a4=a0?a3:A.j1(B.j.a6(a3*a1,2))
f=i.a
e=f.r
f=e==null?"Aceitaste a proposta. "+f.f+" tem extras para o teu pedido.":e
e=A.X(22)
d=y.p
x=A.a([],d)
for(w=A.cm(i.a.c,0,y.P),v=J.ab(w.a),u=w.b,w=new A.aS(v,u,A.w(w).i("aS<1>")),t=y.g,s=i.d,r=y.j;w.p();){q={}
p=w.c
p=p>=0?new A.S(u+p,v.gB(v)):A.af(A.bo())
q.a=null
o=q.a=p.b
n=J.a7(o)
m=s.v(0,n.h(o,g))
p=p.a===0?h:B.qR
n=s.v(0,n.h(o,g))?$.aK:B.u
if(s.v(0,J.i(q.a,g)))l=h
else{k=new A.bf(B.a_,1.5,B.K,-1)
l=new A.dA(k,k,k,k)}j=s.v(0,J.i(q.a,g))?E.FL:h
l=A.v(h,j,B.m,h,h,new A.L(n,h,l,h,h,h,B.aq),h,22,h,h,h,h,22)
n=A.a([A.f(A.a1(J.i(q.a,"name")),h,h,h,h,B.Q,h,h)],d)
j=t.a(J.i(q.a,"details"))
if(J.dV(j==null?B.al:j))n.push(A.f(J.mG(r.a(J.i(q.a,"details")),", "),h,h,h,h,B.H,h,h))
p=A.v(h,A.z(A.a([l,B.a3,new A.b8(1,B.ac,A.x(n,B.A,B.h,B.J),h),B.af,A.f("+ "+A.au(A.du(J.i(q.a,"amount")),!1),h,h,h,h,B.Q,h,h)],d),B.r,B.h,B.i,0,h),B.m,h,B.iJ,p,h,h,h,h,h,h,h)
x.push(new A.jN(new A.nP(h,h,h,h,h,m,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.aa,h,h,h,h),!1,!1,h,!1,!1,new A.eO(p,new C.c6J(q,i),h,h),h))}f=A.a([new A.Pg(h,"Queres juntar alguma coisa?",f,h,h),B.Y,A.v(h,A.x(x,B.r,B.h,B.i),B.m,h,h,new A.L(B.ab,h,h,e,h,h,B.x),h,h,h,B.d5,h,h,h),B.Y],d)
if(!a0)f.push(A.z(A.a([D.aCA,A.f(A.au(a3,!1),h,h,h,h,B.H,h,h)],d),B.r,B.h,B.i,0,h))
f.push(B.av)
f.push(A.z(A.a([A.T(A.f(a0?"A pagar agora":"Sinal ("+B.j.aq(a1*100)+" %) agora",h,h,h,h,B.H,h,h),1),A.f(A.au(a4,!0),h,h,h,h,B.c0,h,h)],d),B.r,B.h,B.i,0,h))
f.push(D.afS)
f.push(B.bc)
f.push(A.z(A.a([A.T(A.at(A.v(B.E,D.cna,B.m,h,h,B.A5,h,52,h,h,h,h,h),new C.c6K(a5),h),1),B.a7,A.T(A.at(A.v(B.E,A.f("Continuar "+A.au(a4,!0),1,h,h,h,B.j6,h,h),B.m,h,h,B.q8,h,52,h,h,h,h,h),new C.c6L(i,a5),h),2)],d),B.r,B.h,B.i,0,h))
return A.eb(A.x(f,B.C,B.h,B.J),B.y,h,h,B.ar,h,B.aw)}}
var z=a.updateTypes([])
C.c6H.prototype={
$1(d){return this.a.d.v(0,J.i(d,"id"))},
$S:40}
C.c6I.prototype={
$2(d,e){return d+A.du(J.i(e,"amount"))},
$S:174}
C.c6J.prototype={
$0(){var x=this.b
return x.m(new C.c6G(this.a,x))},
$S:0}
C.c6G.prototype={
$0(){var x,w=this.b.d,v=this.a,u=w.v(0,J.i(v.a,"id"))
v=v.a
x=J.a7(v)
return u?w.K(0,x.h(v,"id")):w.D(0,A.a1(x.h(v,"id")))},
$S:0}
C.c6K.prototype={
$0(){return A.ai(this.a,!1).af(A.aM(y.N))},
$S:0}
C.c6L.prototype={
$0(){return A.ai(this.b,!1).af(A.eF(this.a.d,y.N))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Ai,A.K)
x(C.aMk,A.a0)
x(C.c6H,A.bu)
x(C.c6I,A.cj)
w(A.bN,[C.c6J,C.c6G,C.c6K,C.c6L])})()
A.bw(b.typeUniverse,JSON.parse('{"Ai":{"K":[],"e":[],"h":[]},"aMk":{"a0":["Ai"]}}'))
var y=(function rtii(){var x=A.B
return{t:x("p<a2<c,@>>"),p:x("p<e>"),j:x("r<@>"),P:x("a2<c,@>"),f:x("a2<@,@>"),N:x("c"),q:x("dk"),z:x("@"),g:x("r<@>?"),a:x("+(V,V)?"),B:x("+(r<a2<c,@>>,V,V)?")}})();(function constants(){D.cim=new A.A("+ taxa de servi\xe7o no passo seguinte",null,B.H,null,null,null,null,null,null,null)
D.afS=new A.d0(B.dS,null,null,D.cim,null)
D.cnB=new A.A("Reserva + extras",null,B.H,null,null,null,null,null,null,null)
D.aCA=new A.b8(1,B.ac,D.cnB,null)
D.ck2=new A.A("N\xe3o foi poss\xedvel juntar os extras. Segue sem eles.",null,null,null,null,null,null,null,null,null)
D.c41=new A.bL(D.ck2,null,null,null,null,null,null,null,null,null,null,null,null,B.X,!1,null,null,null,B.y,null)
D.cna=new A.A("Sem extras",null,B.bY,null,null,null,null,null,null,null)})()};
(a=>{a["212mqD44Bw9zabFO+MeJBGNkNi8="]=a.current})($__dart_deferred_initializers__);