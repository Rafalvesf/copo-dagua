((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
a1I(d){return C.e1m(d)},
e1m(d){var x=0,w=A.n(y.B),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$a1I=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
n=$.Q().b
n===$&&A.b()
m=y.N
l=y.z
x=7
return A.d(n.aF("booking_extra_options",A.T(["p_booking_id",d],m,l),l),$async$a1I)
case 7:s=f
r=A.a([],y.t)
n=y.g.a(s)
n=J.ab(n==null?B.ak:n)
k=y.f
while(n.q()){q=n.gC(n)
J.b6(r,J.hf(k.a(q),m,l))}p=r
if(J.aT(p)===0){v=null
x=1
break}r=$.Q().b
r===$&&A.b()
x=8
return A.d(r.R("bookings").ak(0,"total_amount, deposit_amount").T("id",d).e4(0),$async$a1I)
case 8:o=f
r=A.dt(J.i(o,"total_amount"))
n=A.dt(J.i(o,"deposit_amount"))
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
return A.m($async$a1I,w)},
b_a(d,e,f){return C.dZQ(d,e,f)},
dZQ(d,e,f){var x=0,w=A.n(y.a),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b_a=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
q=$.Q().b
q===$&&A.b()
p=y.N
o=y.z
x=7
return A.d(q.aF("add_booking_extras",A.T(["p_booking_id",e,"p_extra_ids",f.bs(0)],p,o),o),$async$b_a)
case 7:s=h
r=J.hf(y.f.a(s),p,o)
o=A.dt(J.i(r,"total"))
p=A.dt(J.i(r,"deposit"))
v=new A.S(o,p)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
if(d.e!=null)d.S(y.q).f.a2(D.c3h)
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$b_a,w)},
Af:function Af(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aLO:function aLO(d){this.d=d
this.c=this.a=null},
c61:function c61(d){this.a=d},
c62:function c62(){},
c63:function c63(d,e){this.a=d
this.b=e},
c60:function c60(d,e){this.a=d
this.b=e},
c64:function c64(d){this.a=d},
c65:function c65(d,e){this.a=d
this.b=e}},D
J=c[1]
A=c[0]
B=c[2]
E=c[420]
C=a.updateHolder(c[146],C)
D=c[484]
C.Af.prototype={
P(){return new C.aLO(A.aL(y.N))}}
C.aLO.prototype={
t(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="id",f=i.a,e=f.e,d=f.d,a0=e>=d-0.005,a1=d<=0?1:e/d,a2=J.dp(f.c,new C.c61(i)).c9(0,0,new C.c62()),a3=i.a.d+a2,a4=a0?a3:A.j1(B.j.a6(a3*a1,2))
f=i.a
e=f.r
f=e==null?"Aceitaste a proposta. "+f.f+" tem extras para o teu pedido.":e
e=A.Y(22)
d=y.p
x=A.a([],d)
for(w=A.cH(i.a.c,0,y.P),v=J.ab(w.a),u=w.b,w=new A.b1(v,u,A.w(w).i("b1<1>")),t=y.g,s=i.d,r=y.j;w.q();){q={}
p=w.c
p=p>=0?new A.S(u+p,v.gC(v)):A.af(A.by())
q.a=null
o=q.a=p.b
n=J.a7(o)
m=s.v(0,n.h(o,g))
p=p.a===0?h:B.qI
n=s.v(0,n.h(o,g))?$.aJ:B.u
if(s.v(0,J.i(q.a,g)))l=h
else{k=new A.be(B.Z,1.5,B.K,-1)
l=new A.dD(k,k,k,k)}j=s.v(0,J.i(q.a,g))?E.FC:h
l=A.v(h,j,B.m,h,h,new A.N(n,h,l,h,h,h,B.ap),h,22,h,h,h,h,22)
n=A.a([A.f(A.a0(J.i(q.a,"name")),h,h,h,h,B.S,h,h)],d)
j=t.a(J.i(q.a,"details"))
if(J.dS(j==null?B.ak:j))n.push(A.f(J.m6(r.a(J.i(q.a,"details")),", "),h,h,h,h,B.J,h,h))
p=A.v(h,A.B(A.a([l,B.a5,new A.ba(1,B.ac,A.x(n,B.A,B.h,B.I),h),B.ag,A.f("+ "+A.ay(A.dt(J.i(q.a,"amount")),!1),h,h,h,h,B.S,h,h)],d),B.t,B.h,B.i,0,h),B.m,h,B.iD,p,h,h,h,h,h,h,h)
x.push(new A.k6(new A.ow(h,h,h,h,h,m,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.ae,h,h,h,h),!1,!1,h,!1,!1,new A.eW(p,new C.c63(q,i),h,h),h))}f=A.a([new A.Pa(h,"Queres juntar alguma coisa?",f,h,h),B.a1,A.v(h,A.x(x,B.t,B.h,B.i),B.m,h,h,new A.N(B.ab,h,h,e,h,h,B.y),h,h,h,B.db,h,h,h),B.a1],d)
if(!a0)f.push(A.B(A.a([D.aCb,A.f(A.ay(a3,!1),h,h,h,h,B.J,h,h)],d),B.t,B.h,B.i,0,h))
f.push(B.av)
f.push(A.B(A.a([A.U(A.f(a0?"A pagar agora":"Sinal ("+B.j.aq(a1*100)+" %) agora",h,h,h,h,B.J,h,h),1),A.f(A.ay(a4,!0),h,h,h,h,B.bY,h,h)],d),B.t,B.h,B.i,0,h))
f.push(D.afy)
f.push(B.bb)
f.push(A.B(A.a([A.U(A.aw(A.v(B.F,D.cm4,B.m,h,h,B.zZ,h,52,h,h,h,h,h),new C.c64(a5),h),1),B.a8,A.U(A.aw(A.v(B.F,A.f("Continuar "+A.ay(a4,!0),1,h,h,h,B.j0,h,h),B.m,h,h,B.q1,h,52,h,h,h,h,h),new C.c65(i,a5),h),2)],d),B.t,B.h,B.i,0,h))
return A.e8(A.x(f,B.C,B.h,B.I),B.x,h,h,B.ar,h,B.au)}}
var z=a.updateTypes([])
C.c61.prototype={
$1(d){return this.a.d.v(0,J.i(d,"id"))},
$S:41}
C.c62.prototype={
$2(d,e){return d+A.dt(J.i(e,"amount"))},
$S:177}
C.c63.prototype={
$0(){var x=this.b
return x.n(new C.c60(this.a,x))},
$S:0}
C.c60.prototype={
$0(){var x,w=this.b.d,v=this.a,u=w.v(0,J.i(v.a,"id"))
v=v.a
x=J.a7(v)
return u?w.K(0,x.h(v,"id")):w.D(0,A.a0(x.h(v,"id")))},
$S:0}
C.c64.prototype={
$0(){return A.ai(this.a,!1).ai(A.aL(y.N))},
$S:0}
C.c65.prototype={
$0(){return A.ai(this.b,!1).ai(A.eE(this.a.d,y.N))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Af,A.J)
x(C.aLO,A.a_)
x(C.c61,A.bt)
x(C.c62,A.cj)
w(A.bN,[C.c63,C.c60,C.c64,C.c65])})()
A.bw(b.typeUniverse,JSON.parse('{"Af":{"J":[],"e":[],"h":[]},"aLO":{"a_":["Af"]}}'))
var y=(function rtii(){var x=A.A
return{t:x("q<a2<c,@>>"),p:x("q<e>"),j:x("r<@>"),P:x("a2<c,@>"),f:x("a2<@,@>"),N:x("c"),q:x("dj"),z:x("@"),g:x("r<@>?"),a:x("+(V,V)?"),B:x("+(r<a2<c,@>>,V,V)?")}})();(function constants(){D.chq=new A.C("+ taxa de servi\xe7o no passo seguinte",null,B.J,null,null,null,null,null,null,null)
D.afy=new A.d3(B.e_,null,null,D.chq,null)
D.cmu=new A.C("Reserva + extras",null,B.J,null,null,null,null,null,null,null)
D.aCb=new A.ba(1,B.ac,D.cmu,null)
D.cj2=new A.C("N\xe3o foi poss\xedvel juntar os extras. Segue sem eles.",null,null,null,null,null,null,null,null,null)
D.c3h=new A.bL(D.cj2,null,null,null,null,null,null,null,null,null,null,null,null,B.X,!1,null,null,null,B.x,null)
D.cm4=new A.C("Sem extras",null,B.bX,null,null,null,null,null,null,null)})()};
(a=>{a["qxsXD6gNkX6Ssuj+/2znTzMTslY="]=a.current})($__dart_deferred_initializers__);