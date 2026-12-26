((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,C={
a_a(d){return C.dHg(d)},
dHg(d){var x=0,w=A.n(y.B),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$a_a=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
n=$.P().b
n===$&&A.b()
m=y.N
l=y.z
x=7
return A.d(n.aF("booking_extra_options",A.R(["p_booking_id",d],m,l),l),$async$a_a)
case 7:s=f
r=A.a([],y.t)
n=y.g.a(s)
n=J.ao(n==null?B.ah:n)
k=y.f
while(n.q()){q=n.gE(n)
J.bo(r,J.h2(k.a(q),m,l))}p=r
if(J.aS(p)===0){v=null
x=1
break}r=$.P().b
r===$&&A.b()
x=8
return A.d(r.R("bookings").al(0,"total_amount, deposit_amount").V("id",d).e7(0),$async$a_a)
case 8:o=f
r=A.dr(J.i(o,"total_amount"))
n=A.dr(J.i(o,"deposit_amount"))
v=new A.bP(p,r,n)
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
aUG(d,e,f){return C.dEN(d,e,f)},
dEN(d,e,f){var x=0,w=A.n(y.a),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aUG=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
q=$.P().b
q===$&&A.b()
p=y.N
o=y.z
x=7
return A.d(q.aF("add_booking_extras",A.R(["p_booking_id",e,"p_extra_ids",f.bx(0)],p,o),o),$async$aUG)
case 7:s=h
r=J.h2(y.f.a(s),p,o)
o=A.dr(J.i(r,"total"))
p=A.dr(J.i(r,"deposit"))
v=new A.Y(o,p)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
if(d.e!=null)d.O(y.q).f.a4(D.bYv)
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aUG,w)},
yP:function yP(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aH_:function aH_(d){this.d=d
this.c=this.a=null},
bY4:function bY4(d){this.a=d},
bY5:function bY5(){},
bY6:function bY6(d,e){this.a=d
this.b=e},
bY3:function bY3(d,e){this.a=d
this.b=e},
bY7:function bY7(d){this.a=d},
bY8:function bY8(d,e){this.a=d
this.b=e}},D
J=c[1]
A=c[0]
B=c[2]
E=c[425]
F=c[334]
C=a.updateHolder(c[129],C)
D=c[426]
C.yP.prototype={
P(){return new C.aH_(A.aN(y.N))}}
C.aH_.prototype={
t(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="id",f=i.a,e=f.e,d=f.d,a0=e>=d-0.005,a1=d<=0?1:e/d,a2=J.dP(f.c,new C.bY4(i)).cR(0,0,new C.bY5()),a3=i.a.d+a2,a4=a0?a3:A.jf(B.k.a9(a3*a1,2))
f=i.a
e=f.r
f=e==null?"Aceitaste a proposta. "+f.f+" tem extras para o teu pedido.":e
e=A.a2(22)
d=y.p
x=A.a([],d)
for(w=A.en(i.a.c,0,y.P),v=J.ao(w.a),u=w.b,w=new A.bV(v,u,A.u(w).i("bV<1>")),t=y.g,s=i.d,r=y.j;w.q();){q={}
p=w.c
p=p>=0?new A.Y(u+p,v.gE(v)):A.al(A.c0())
q.a=null
o=q.a=p.b
n=J.a6(o)
m=s.u(0,n.h(o,g))
p=p.a===0?h:B.mO
n=s.u(0,n.h(o,g))?$.ax:B.t
if(s.u(0,J.i(q.a,g)))l=h
else{k=new A.b9(B.X,1.5,B.ae,-1)
l=new A.dM(k,k,k,k)}j=s.u(0,J.i(q.a,g))?E.P5:h
l=A.A(h,j,B.r,h,h,new A.Q(n,h,l,h,h,h,B.ap),h,22,h,h,h,h,22)
n=A.a([A.h(A.Z(J.i(q.a,"name")),h,h,h,h,B.ab,h,h)],d)
j=t.a(J.i(q.a,"details"))
if(J.dL(j==null?B.ah:j))n.push(A.h(J.m2(r.a(J.i(q.a,"details")),", "),h,h,h,h,B.L,h,h))
p=A.A(h,A.N(A.a([l,B.aj,new A.bI(1,B.at,A.x(n,B.G,B.h,B.I),h),B.af,A.h("+ "+A.aL(A.dr(J.i(q.a,"amount")),!1),h,h,h,h,B.ab,h,h)],d),B.u,B.h,B.l,0,h),B.r,h,B.jD,p,h,h,h,h,h,h,h)
x.push(new A.k8(new A.oM(h,h,h,h,h,m,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a4,h,h,h,h),!1,!1,h,!1,!1,new A.iF(p,new C.bY6(q,i),h,h),h))}f=A.a([new A.Ne(h,"Queres juntar alguma coisa?",f,h,h),B.a0,A.A(h,A.x(x,B.u,B.h,B.l),B.r,h,h,new A.Q(B.aq,h,h,e,h,h,B.z),h,h,h,B.cO,h,h,h),B.a0],d)
if(!a0)f.push(A.N(A.a([D.azs,A.h(A.aL(a3,!1),h,h,h,h,B.L,h,h)],d),B.u,B.h,B.l,0,h))
f.push(B.aC)
f.push(A.N(A.a([A.a4(A.h(a0?"A pagar agora":"Sinal ("+B.k.aP(a1*100)+" %) agora",h,h,h,h,B.L,h,h),1),A.h(A.aL(a4,!0),h,h,h,h,B.cb,h,h)],d),B.u,B.h,B.l,0,h))
f.push(D.ad7)
f.push(B.br)
f.push(A.N(A.a([A.a4(A.aO(A.A(B.J,D.cem,B.r,h,h,F.a7P,h,52,h,h,h,h,h),new C.bY7(a5),h),1),B.a9,A.a4(A.aO(A.A(B.J,A.h("Continuar "+A.aL(a4,!0),1,h,h,h,B.mt,h,h),B.r,h,h,B.oJ,h,52,h,h,h,h,h),new C.bY8(i,a5),h),2)],d),B.u,B.h,B.l,0,h))
return A.dU(A.x(f,B.E,B.h,B.I),B.y,h,B.ak,h,B.au)}}
var z=a.updateTypes([])
C.bY4.prototype={
$1(d){return this.a.d.u(0,J.i(d,"id"))},
$S:41}
C.bY5.prototype={
$2(d,e){return d+A.dr(J.i(e,"amount"))},
$S:168}
C.bY6.prototype={
$0(){var x=this.b
return x.p(new C.bY3(this.a,x))},
$S:0}
C.bY3.prototype={
$0(){var x,w=this.b.d,v=this.a,u=w.u(0,J.i(v.a,"id"))
v=v.a
x=J.a6(v)
return u?w.K(0,x.h(v,"id")):w.B(0,A.Z(x.h(v,"id")))},
$S:0}
C.bY7.prototype={
$0(){return A.an(this.a,!1).ao(A.aN(y.N))},
$S:0}
C.bY8.prototype={
$0(){return A.an(this.b,!1).ao(A.eM(this.a.d,y.N))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.yP,A.G)
x(C.aH_,A.a0)
x(C.bY4,A.bC)
x(C.bY5,A.cM)
w(A.bX,[C.bY6,C.bY3,C.bY7,C.bY8])})()
A.bE(b.typeUniverse,JSON.parse('{"yP":{"G":[],"e":[],"f":[]},"aH_":{"a0":["yP"]}}'))
var y=(function rtii(){var x=A.C
return{t:x("r<a5<c,@>>"),p:x("r<e>"),j:x("t<@>"),P:x("a5<c,@>"),f:x("a5<@,@>"),N:x("c"),q:x("dq"),z:x("@"),g:x("t<@>?"),a:x("+(T,T)?"),B:x("+(t<a5<c,@>>,T,T)?")}})();(function constants(){D.cap=new A.F("+ taxa de servi\xe7o no passo seguinte",null,B.L,null,null,null,null,null,null,null)
D.ad7=new A.da(B.dE,null,null,D.cap,null)
D.ceM=new A.F("Reserva + extras",null,B.L,null,null,null,null,null,null,null)
D.azs=new A.bI(1,B.at,D.ceM,null)
D.cbO=new A.F("N\xe3o foi poss\xedvel juntar os extras. Segue sem eles.",null,null,null,null,null,null,null,null,null)
D.bYv=new A.bH(D.cbO,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.cem=new A.F("Sem extras",null,B.bU,null,null,null,null,null,null,null)})()};
(a=>{a["MMSwAs5nx7rYkslKR5IBdqJbq5E="]=a.current})($__dart_deferred_initializers__);