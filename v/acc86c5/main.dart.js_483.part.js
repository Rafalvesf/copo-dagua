((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
a_h(d){return C.dJE(d)},
dJE(d){var x=0,w=A.n(y.B),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$a_h=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
n=$.Q().b
n===$&&A.b()
m=y.N
l=y.z
x=7
return A.d(n.aF("booking_extra_options",A.R(["p_booking_id",d],m,l),l),$async$a_h)
case 7:s=f
r=A.a([],y.t)
n=y.g.a(s)
n=J.am(n==null?B.ai:n)
k=y.f
while(n.q()){q=n.gD(n)
J.bh(r,J.h2(k.a(q),m,l))}p=r
if(J.aR(p)===0){v=null
x=1
break}r=$.Q().b
r===$&&A.b()
x=8
return A.d(r.S("bookings").ap(0,"total_amount, deposit_amount").W("id",d).e8(0),$async$a_h)
case 8:o=f
r=A.ds(J.i(o,"total_amount"))
n=A.ds(J.i(o,"deposit_amount"))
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
return A.m($async$a_h,w)},
aV3(d,e,f){return C.dHc(d,e,f)},
dHc(d,e,f){var x=0,w=A.n(y.a),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aV3=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
q=$.Q().b
q===$&&A.b()
p=y.N
o=y.z
x=7
return A.d(q.aF("add_booking_extras",A.R(["p_booking_id",e,"p_extra_ids",f.by(0)],p,o),o),$async$aV3)
case 7:s=h
r=J.h2(y.f.a(s),p,o)
o=A.ds(J.i(r,"total"))
p=A.ds(J.i(r,"deposit"))
v=new A.T(o,p)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
if(d.e!=null)d.O(y.q).f.a3(D.bZU)
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aV3,w)},
yU:function yU(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aHi:function aHi(d){this.d=d
this.c=this.a=null},
bY7:function bY7(d){this.a=d},
bY8:function bY8(){},
bY9:function bY9(d,e){this.a=d
this.b=e},
bY6:function bY6(d,e){this.a=d
this.b=e},
bYa:function bYa(d){this.a=d},
bYb:function bYb(d,e){this.a=d
this.b=e}},D
J=c[1]
A=c[0]
B=c[2]
E=c[423]
C=a.updateHolder(c[129],C)
D=c[424]
C.yU.prototype={
P(){return new C.aHi(A.aN(y.N))}}
C.aHi.prototype={
t(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="id",f=i.a,e=f.e,d=f.d,a0=e>=d-0.005,a1=d<=0?1:e/d,a2=J.dY(f.c,new C.bY7(i)).cV(0,0,new C.bY8()),a3=i.a.d+a2,a4=a0?a3:A.jg(B.l.a5(a3*a1,2))
f=i.a
e=f.r
f=e==null?"Aceitaste a proposta. "+f.f+" tem extras para o teu pedido.":e
e=A.a5(22)
d=y.p
x=A.a([],d)
for(w=A.d2(i.a.c,0,y.P),v=J.am(w.a),u=w.b,w=new A.be(v,u,A.u(w).i("be<1>")),t=y.g,s=i.d,r=y.j;w.q();){q={}
p=w.c
p=p>=0?new A.T(u+p,v.gD(v)):A.ah(A.bF())
q.a=null
o=q.a=p.b
n=J.a6(o)
m=s.u(0,n.h(o,g))
p=p.a===0?h:B.nf
n=s.u(0,n.h(o,g))?$.aA:B.t
if(s.u(0,J.i(q.a,g)))l=h
else{k=new A.bb(B.Z,1.5,B.ah,-1)
l=new A.dD(k,k,k,k)}j=s.u(0,J.i(q.a,g))?E.Pq:h
l=A.x(h,j,B.r,h,h,new A.S(n,h,l,h,h,h,B.aq),h,22,h,h,h,h,22)
n=A.a([A.h(A.a_(J.i(q.a,"name")),h,h,h,h,B.a5,h,h)],d)
j=t.a(J.i(q.a,"details"))
if(J.dI(j==null?B.ai:j))n.push(A.h(J.lB(r.a(J.i(q.a,"details")),", "),h,h,h,h,B.L,h,h))
p=A.x(h,A.G(A.a([l,B.ag,new A.by(1,B.al,A.w(n,B.G,B.h,B.I),h),B.af,A.h("+ "+A.aM(A.ds(J.i(q.a,"amount")),!1),h,h,h,h,B.a5,h,h)],d),B.u,B.h,B.k,0,h),B.r,h,B.iN,p,h,h,h,h,h,h,h)
x.push(new A.kv(new A.pQ(h,h,h,h,h,m,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a9,h,h,h,h),!1,!1,h,!1,!1,new A.hA(p,new C.bY9(q,i),h,h),h))}f=A.a([new A.Nu(h,"Queres juntar alguma coisa?",f,h,h),B.a0,A.x(h,A.w(x,B.u,B.h,B.k),B.r,h,h,new A.S(B.am,h,h,e,h,h,B.z),h,h,h,B.cJ,h,h,h),B.a0],d)
if(!a0)f.push(A.G(A.a([D.azN,A.h(A.aM(a3,!1),h,h,h,h,B.L,h,h)],d),B.u,B.h,B.k,0,h))
f.push(B.aB)
f.push(A.G(A.a([A.X(A.h(a0?"A pagar agora":"Sinal ("+B.l.aH(a1*100)+" %) agora",h,h,h,h,B.L,h,h),1),A.h(A.aM(a4,!0),h,h,h,h,B.cb,h,h)],d),B.u,B.h,B.k,0,h))
f.push(D.adA)
f.push(B.bo)
f.push(A.G(A.a([A.X(A.aH(A.x(B.H,D.cg8,B.r,h,h,B.HG,h,52,h,h,h,h,h),new C.bYa(a5),h),1),B.ab,A.X(A.aH(A.x(B.H,A.h("Continuar "+A.aM(a4,!0),1,h,h,h,B.js,h,h),B.r,h,h,B.yO,h,52,h,h,h,h,h),new C.bYb(i,a5),h),2)],d),B.u,B.h,B.k,0,h))
return A.dU(A.w(f,B.E,B.h,B.I),B.x,h,B.ap,h,B.av)}}
var z=a.updateTypes([])
C.bY7.prototype={
$1(d){return this.a.d.u(0,J.i(d,"id"))},
$S:39}
C.bY8.prototype={
$2(d,e){return d+A.ds(J.i(e,"amount"))},
$S:173}
C.bY9.prototype={
$0(){var x=this.b
return x.p(new C.bY6(this.a,x))},
$S:0}
C.bY6.prototype={
$0(){var x,w=this.b.d,v=this.a,u=w.u(0,J.i(v.a,"id"))
v=v.a
x=J.a6(v)
return u?w.M(0,x.h(v,"id")):w.C(0,A.a_(x.h(v,"id")))},
$S:0}
C.bYa.prototype={
$0(){return A.ao(this.a,!1).ao(A.aN(y.N))},
$S:0}
C.bYb.prototype={
$0(){return A.ao(this.b,!1).ao(A.eG(this.a.d,y.N))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.yU,A.J)
x(C.aHi,A.a2)
x(C.bY7,A.bE)
x(C.bY8,A.cM)
w(A.bY,[C.bY9,C.bY6,C.bYa,C.bYb])})()
A.bI(b.typeUniverse,JSON.parse('{"yU":{"J":[],"e":[],"f":[]},"aHi":{"a2":["yU"]}}'))
var y=(function rtii(){var x=A.C
return{t:x("r<a4<c,@>>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),N:x("c"),q:x("dl"),z:x("@"),g:x("t<@>?"),a:x("+(W,W)?"),B:x("+(t<a4<c,@>>,W,W)?")}})();(function constants(){D.cc_=new A.D("+ taxa de servi\xe7o no passo seguinte",null,B.L,null,null,null,null,null,null,null)
D.adA=new A.dv(B.dY,null,null,D.cc_,null)
D.cgy=new A.D("Reserva + extras",null,B.L,null,null,null,null,null,null,null)
D.azN=new A.by(1,B.al,D.cgy,null)
D.cdp=new A.D("N\xe3o foi poss\xedvel juntar os extras. Segue sem eles.",null,null,null,null,null,null,null,null,null)
D.bZU=new A.bL(D.cdp,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cg8=new A.D("Sem extras",null,B.bR,null,null,null,null,null,null,null)})()};
(a=>{a["D2PLf9qyNsjquFLRSyksuWtgciI="]=a.current})($__dart_deferred_initializers__);