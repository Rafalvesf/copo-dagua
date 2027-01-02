((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
a1Z(d){return C.e5J(d)},
e5J(d){var x=0,w=A.n(y.B),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$a1Z=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
n=$.O().b
n===$&&A.b()
m=y.N
l=y.z
x=7
return A.d(n.aD("booking_extra_options",A.U(["p_booking_id",d],m,l),l),$async$a1Z)
case 7:s=f
r=A.a([],y.t)
n=y.g.a(s)
n=J.ab(n==null?B.al:n)
k=y.f
while(n.p()){q=n.gB(n)
J.b4(r,J.hk(k.a(q),m,l))}p=r
if(J.aV(p)===0){v=null
x=1
break}r=$.O().b
r===$&&A.b()
x=8
return A.d(r.R("bookings").ak(0,"total_amount, deposit_amount").T("id",d).e8(0),$async$a1Z)
case 8:o=f
r=A.dy(J.i(o,"total_amount"))
n=A.dy(J.i(o,"deposit_amount"))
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
return A.m($async$a1Z,w)},
b03(d,e,f){return C.e3c(d,e,f)},
e3c(d,e,f){var x=0,w=A.n(y.a),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b03=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
q=$.O().b
q===$&&A.b()
p=y.N
o=y.z
x=7
return A.d(q.aD("add_booking_extras",A.U(["p_booking_id",e,"p_extra_ids",f.bq(0)],p,o),o),$async$b03)
case 7:s=h
r=J.hk(y.f.a(s),p,o)
o=A.dy(J.i(r,"total"))
p=A.dy(J.i(r,"deposit"))
v=new A.S(o,p)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
if(d.e!=null)d.S(y.q).f.a2(D.c4a)
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$b03,w)},
Aj:function Aj(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aMG:function aMG(d){this.d=d
this.c=this.a=null},
c7c:function c7c(d){this.a=d},
c7d:function c7d(){},
c7e:function c7e(d,e){this.a=d
this.b=e},
c7b:function c7b(d,e){this.a=d
this.b=e},
c7f:function c7f(d){this.a=d},
c7g:function c7g(d,e){this.a=d
this.b=e}},D
J=c[1]
A=c[0]
B=c[2]
E=c[430]
C=a.updateHolder(c[151],C)
D=c[498]
C.Aj.prototype={
P(){return new C.aMG(A.aM(y.N))}}
C.aMG.prototype={
t(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="id",f=i.a,e=f.e,d=f.d,a0=e>=d-0.005,a1=d<=0?1:e/d,a2=J.dr(f.c,new C.c7c(i)).bW(0,0,new C.c7d()),a3=i.a.d+a2,a4=a0?a3:A.j3(B.j.a7(a3*a1,2))
f=i.a
e=f.r
f=e==null?"Aceitaste a proposta. "+f.f+" tem extras para o teu pedido.":e
e=A.W(22)
d=y.p
x=A.a([],d)
for(w=A.cm(i.a.c,0,y.P),v=J.ab(w.a),u=w.b,w=new A.aQ(v,u,A.x(w).i("aQ<1>")),t=y.g,s=i.d,r=y.j;w.p();){q={}
p=w.c
p=p>=0?new A.S(u+p,v.gB(v)):A.af(A.bp())
q.a=null
o=q.a=p.b
n=J.a7(o)
m=s.v(0,n.h(o,g))
p=p.a===0?h:B.qU
n=s.v(0,n.h(o,g))?$.aL:B.u
if(s.v(0,J.i(q.a,g)))l=h
else{k=new A.bg(B.a_,1.5,B.K,-1)
l=new A.dA(k,k,k,k)}j=s.v(0,J.i(q.a,g))?E.FQ:h
l=A.v(h,j,B.m,h,h,new A.L(n,h,l,h,h,h,B.as),h,22,h,h,h,h,22)
n=A.a([A.f(A.a1(J.i(q.a,"name")),h,h,h,h,h,B.Q,h,h)],d)
j=t.a(J.i(q.a,"details"))
if(J.dP(j==null?B.al:j))n.push(A.f(J.mc(r.a(J.i(q.a,"details")),", "),h,h,h,h,h,B.G,h,h))
p=A.v(h,A.z(A.a([l,B.a0,new A.b8(1,B.ad,A.w(n,B.A,h,B.h,B.I),h),B.af,A.f("+ "+A.at(A.dy(J.i(q.a,"amount")),!1),h,h,h,h,h,B.Q,h,h)],d),B.r,h,B.h,B.i,0,h),B.m,h,B.iJ,p,h,h,h,h,h,h,h)
x.push(new A.jS(new A.nP(h,h,h,h,h,m,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a9,h,h,h,h),!1,!1,h,!1,!1,new A.eE(p,new C.c7e(q,i),h,h),h))}f=A.a([new A.Po(h,"Queres juntar alguma coisa?",f,h,h),B.Z,A.v(h,A.w(x,B.r,h,B.h,B.i),B.m,h,h,new A.L(B.ab,h,h,e,h,h,B.y),h,h,h,B.d7,h,h,h),B.Z],d)
if(!a0)f.push(A.z(A.a([D.aCO,A.f(A.at(a3,!1),h,h,h,h,h,B.G,h,h)],d),B.r,h,B.h,B.i,0,h))
f.push(B.av)
f.push(A.z(A.a([A.T(A.f(a0?"A pagar agora":"Sinal ("+B.j.aq(a1*100)+" %) agora",h,h,h,h,h,B.G,h,h),1),A.f(A.at(a4,!0),h,h,h,h,h,B.c0,h,h)],d),B.r,h,B.h,B.i,0,h))
f.push(D.ag5)
f.push(B.be)
f.push(A.z(A.a([A.T(A.ar(A.v(B.E,D.cnq,B.m,h,h,B.Ab,h,52,h,h,h,h,h),new C.c7f(a5),h),1),B.a7,A.T(A.ar(A.v(B.E,A.f("Continuar "+A.at(a4,!0),h,1,h,h,h,B.j8,h,h),B.m,h,h,B.q9,h,52,h,h,h,h,h),new C.c7g(i,a5),h),2)],d),B.r,h,B.h,B.i,0,h))
return A.e8(A.w(f,B.B,h,B.h,B.I),B.x,h,h,B.ar,h,B.aw)}}
var z=a.updateTypes([])
C.c7c.prototype={
$1(d){return this.a.d.v(0,J.i(d,"id"))},
$S:40}
C.c7d.prototype={
$2(d,e){return d+A.dy(J.i(e,"amount"))},
$S:174}
C.c7e.prototype={
$0(){var x=this.b
return x.m(new C.c7b(this.a,x))},
$S:0}
C.c7b.prototype={
$0(){var x,w=this.b.d,v=this.a,u=w.v(0,J.i(v.a,"id"))
v=v.a
x=J.a7(v)
return u?w.K(0,x.h(v,"id")):w.D(0,A.a1(x.h(v,"id")))},
$S:0}
C.c7f.prototype={
$0(){return A.ah(this.a,!1).ag(A.aM(y.N))},
$S:0}
C.c7g.prototype={
$0(){return A.ah(this.b,!1).ag(A.eJ(this.a.d,y.N))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Aj,A.K)
x(C.aMG,A.a0)
x(C.c7c,A.bt)
x(C.c7d,A.ck)
w(A.bO,[C.c7e,C.c7b,C.c7f,C.c7g])})()
A.bu(b.typeUniverse,JSON.parse('{"Aj":{"K":[],"e":[],"h":[]},"aMG":{"a0":["Aj"]}}'))
var y=(function rtii(){var x=A.B
return{t:x("p<a2<c,@>>"),p:x("p<e>"),j:x("q<@>"),P:x("a2<c,@>"),f:x("a2<@,@>"),N:x("c"),q:x("di"),z:x("@"),g:x("q<@>?"),a:x("+(V,V)?"),B:x("+(q<a2<c,@>>,V,V)?")}})();(function constants(){D.cit=new A.A("+ taxa de servi\xe7o no passo seguinte",null,B.G,null,null,null,null,null,null,null)
D.ag5=new A.cX(B.e7,null,null,D.cit,null)
D.cnT=new A.A("Reserva + extras",null,B.G,null,null,null,null,null,null,null)
D.aCO=new A.b8(1,B.ad,D.cnT,null)
D.ckd=new A.A("N\xe3o foi poss\xedvel juntar os extras. Segue sem eles.",null,null,null,null,null,null,null,null,null)
D.c4a=new A.bM(D.ckd,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.x,null)
D.cnq=new A.A("Sem extras",null,B.bY,null,null,null,null,null,null,null)})()};
(a=>{a["ksOdmJlVAu3YzVT4fdKV8azVrqo="]=a.current})($__dart_deferred_initializers__);