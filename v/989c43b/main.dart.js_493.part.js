((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,C={
a_c(d){return C.dHA(d)},
dHA(d){var x=0,w=A.n(y.B),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$a_c=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
n=$.P().b
n===$&&A.b()
m=y.N
l=y.z
x=7
return A.d(n.aE("booking_extra_options",A.R(["p_booking_id",d],m,l),l),$async$a_c)
case 7:s=f
r=A.a([],y.t)
n=y.g.a(s)
n=J.ao(n==null?B.ah:n)
k=y.f
while(n.q()){q=n.gD(n)
J.bo(r,J.h2(k.a(q),m,l))}p=r
if(J.aT(p)===0){v=null
x=1
break}r=$.P().b
r===$&&A.b()
x=8
return A.d(r.R("bookings").al(0,"total_amount, deposit_amount").V("id",d).e7(0),$async$a_c)
case 8:o=f
r=A.ds(J.i(o,"total_amount"))
n=A.ds(J.i(o,"deposit_amount"))
v=new A.bS(p,r,n)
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
return A.m($async$a_c,w)},
aUP(d,e,f){return C.dF6(d,e,f)},
dF6(d,e,f){var x=0,w=A.n(y.a),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aUP=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
q=$.P().b
q===$&&A.b()
p=y.N
o=y.z
x=7
return A.d(q.aE("add_booking_extras",A.R(["p_booking_id",e,"p_extra_ids",f.bs(0)],p,o),o),$async$aUP)
case 7:s=h
r=J.h2(y.f.a(s),p,o)
o=A.ds(J.i(r,"total"))
p=A.ds(J.i(r,"deposit"))
v=new A.W(o,p)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
if(d.e!=null)d.O(y.q).f.a4(D.bYt)
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aUP,w)},
yS:function yS(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aH8:function aH8(d){this.d=d
this.c=this.a=null},
bYh:function bYh(d){this.a=d},
bYi:function bYi(){},
bYj:function bYj(d,e){this.a=d
this.b=e},
bYg:function bYg(d,e){this.a=d
this.b=e},
bYk:function bYk(d){this.a=d},
bYl:function bYl(d,e){this.a=d
this.b=e}},D
J=c[1]
A=c[0]
B=c[2]
E=c[442]
F=c[347]
C=a.updateHolder(c[131],C)
D=c[443]
C.yS.prototype={
P(){return new C.aH8(A.aN(y.N))}}
C.aH8.prototype={
t(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="id",f=i.a,e=f.e,d=f.d,a0=e>=d-0.005,a1=d<=0?1:e/d,a2=J.dP(f.c,new C.bYh(i)).cR(0,0,new C.bYi()),a3=i.a.d+a2,a4=a0?a3:A.jh(B.k.a9(a3*a1,2))
f=i.a
e=f.r
f=e==null?"Aceitaste a proposta. "+f.f+" tem extras para o teu pedido.":e
e=A.a2(22)
d=y.p
x=A.a([],d)
for(w=A.ef(i.a.c,0,y.P),v=J.ao(w.a),u=w.b,w=new A.bN(v,u,A.u(w).i("bN<1>")),t=y.g,s=i.d,r=y.j;w.q();){q={}
p=w.c
p=p>=0?new A.W(u+p,v.gD(v)):A.ak(A.c_())
q.a=null
o=q.a=p.b
n=J.a6(o)
m=s.u(0,n.h(o,g))
p=p.a===0?h:B.mR
n=s.u(0,n.h(o,g))?$.ay:B.t
if(s.u(0,J.i(q.a,g)))l=h
else{k=new A.b9(B.X,1.5,B.af,-1)
l=new A.dN(k,k,k,k)}j=s.u(0,J.i(q.a,g))?E.Pb:h
l=A.z(h,j,B.r,h,h,new A.Q(n,h,l,h,h,h,B.ao),h,22,h,h,h,h,22)
n=A.a([A.h(A.Z(J.i(q.a,"name")),h,h,h,h,B.a6,h,h)],d)
j=t.a(J.i(q.a,"details"))
if(J.dM(j==null?B.ah:j))n.push(A.h(J.m2(r.a(J.i(q.a,"details")),", "),h,h,h,h,B.L,h,h))
p=A.z(h,A.L(A.a([l,B.aj,new A.bK(1,B.au,A.x(n,B.G,B.h,B.I),h),B.ac,A.h("+ "+A.aL(A.ds(J.i(q.a,"amount")),!1),h,h,h,h,B.a6,h,h)],d),B.u,B.h,B.l,0,h),B.r,h,B.jD,p,h,h,h,h,h,h,h)
x.push(new A.k8(new A.oL(h,h,h,h,h,m,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a4,h,h,h,h),!1,!1,h,!1,!1,new A.ic(p,new C.bYj(q,i),h,h),h))}f=A.a([new A.Nj(h,"Queres juntar alguma coisa?",f,h,h),B.a_,A.z(h,A.x(x,B.u,B.h,B.l),B.r,h,h,new A.Q(B.ap,h,h,e,h,h,B.z),h,h,h,B.cO,h,h,h),B.a_],d)
if(!a0)f.push(A.L(A.a([D.azp,A.h(A.aL(a3,!1),h,h,h,h,B.L,h,h)],d),B.u,B.h,B.l,0,h))
f.push(B.aA)
f.push(A.L(A.a([A.a5(A.h(a0?"A pagar agora":"Sinal ("+B.k.aP(a1*100)+" %) agora",h,h,h,h,B.L,h,h),1),A.h(A.aL(a4,!0),h,h,h,h,B.ce,h,h)],d),B.u,B.h,B.l,0,h))
f.push(D.ad8)
f.push(B.bs)
f.push(A.L(A.a([A.a5(A.aO(A.z(B.J,D.cek,B.r,h,h,F.a7T,h,52,h,h,h,h,h),new C.bYk(a5),h),1),B.ab,A.a5(A.aO(A.z(B.J,A.h("Continuar "+A.aL(a4,!0),1,h,h,h,B.mv,h,h),B.r,h,h,B.oM,h,52,h,h,h,h,h),new C.bYl(i,a5),h),2)],d),B.u,B.h,B.l,0,h))
return A.dT(A.x(f,B.E,B.h,B.I),B.y,h,B.ak,h,B.at)}}
var z=a.updateTypes([])
C.bYh.prototype={
$1(d){return this.a.d.u(0,J.i(d,"id"))},
$S:40}
C.bYi.prototype={
$2(d,e){return d+A.ds(J.i(e,"amount"))},
$S:177}
C.bYj.prototype={
$0(){var x=this.b
return x.p(new C.bYg(this.a,x))},
$S:0}
C.bYg.prototype={
$0(){var x,w=this.b.d,v=this.a,u=w.u(0,J.i(v.a,"id"))
v=v.a
x=J.a6(v)
return u?w.K(0,x.h(v,"id")):w.C(0,A.Z(x.h(v,"id")))},
$S:0}
C.bYk.prototype={
$0(){return A.an(this.a,!1).ao(A.aN(y.N))},
$S:0}
C.bYl.prototype={
$0(){return A.an(this.b,!1).ao(A.eM(this.a.d,y.N))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.yS,A.H)
x(C.aH8,A.a0)
x(C.bYh,A.bt)
x(C.bYi,A.cJ)
w(A.bU,[C.bYj,C.bYg,C.bYk,C.bYl])})()
A.bD(b.typeUniverse,JSON.parse('{"yS":{"H":[],"e":[],"f":[]},"aH8":{"a0":["yS"]}}'))
var y=(function rtii(){var x=A.B
return{t:x("r<a4<c,@>>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),N:x("c"),q:x("dk"),z:x("@"),g:x("t<@>?"),a:x("+(T,T)?"),B:x("+(t<a4<c,@>>,T,T)?")}})();(function constants(){D.cam=new A.F("+ taxa de servi\xe7o no passo seguinte",null,B.L,null,null,null,null,null,null,null)
D.ad8=new A.dc(B.dQ,null,null,D.cam,null)
D.ceJ=new A.F("Reserva + extras",null,B.L,null,null,null,null,null,null,null)
D.azp=new A.bK(1,B.au,D.ceJ,null)
D.cbM=new A.F("N\xe3o foi poss\xedvel juntar os extras. Segue sem eles.",null,null,null,null,null,null,null,null,null)
D.bYt=new A.bH(D.cbM,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.y,null)
D.cek=new A.F("Sem extras",null,B.bT,null,null,null,null,null,null,null)})()};
(a=>{a["nQzaLoU6dmUdc4BCdapSiS0lqpY="]=a.current})($__dart_deferred_initializers__);