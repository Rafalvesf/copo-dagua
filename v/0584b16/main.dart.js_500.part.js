((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,C={
a_m(d){return C.dJ2(d)},
dJ2(d){var x=0,w=A.n(y.B),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$a_m=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
n=$.O().b
n===$&&A.b()
m=y.N
l=y.z
x=7
return A.d(n.aE("booking_extra_options",A.S(["p_booking_id",d],m,l),l),$async$a_m)
case 7:s=f
r=A.a([],y.t)
n=y.g.a(s)
n=J.am(n==null?B.ai:n)
k=y.f
while(n.q()){q=n.gD(n)
J.bg(r,J.h1(k.a(q),m,l))}p=r
if(J.aT(p)===0){v=null
x=1
break}r=$.O().b
r===$&&A.b()
x=8
return A.d(r.R("bookings").aj(0,"total_amount, deposit_amount").V("id",d).e8(0),$async$a_m)
case 8:o=f
r=A.ds(J.i(o,"total_amount"))
n=A.ds(J.i(o,"deposit_amount"))
v=new A.bY(p,r,n)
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
return A.m($async$a_m,w)},
aVd(d,e,f){return C.dGz(d,e,f)},
dGz(d,e,f){var x=0,w=A.n(y.a),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVd=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
q=$.O().b
q===$&&A.b()
p=y.N
o=y.z
x=7
return A.d(q.aE("add_booking_extras",A.S(["p_booking_id",e,"p_extra_ids",f.bt(0)],p,o),o),$async$aVd)
case 7:s=h
r=J.h1(y.f.a(s),p,o)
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
if(d.e!=null)d.O(y.q).f.a3(D.bZG)
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aVd,w)},
yX:function yX(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aHp:function aHp(d){this.d=d
this.c=this.a=null},
bYV:function bYV(d){this.a=d},
bYW:function bYW(){},
bYX:function bYX(d,e){this.a=d
this.b=e},
bYU:function bYU(d,e){this.a=d
this.b=e},
bYY:function bYY(d){this.a=d},
bYZ:function bYZ(d,e){this.a=d
this.b=e}},D
J=c[1]
A=c[0]
B=c[2]
E=c[441]
F=c[348]
C=a.updateHolder(c[131],C)
D=c[442]
C.yX.prototype={
P(){return new C.aHp(A.aN(y.N))}}
C.aHp.prototype={
t(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="id",f=i.a,e=f.e,d=f.d,a0=e>=d-0.005,a1=d<=0?1:e/d,a2=J.dQ(f.c,new C.bYV(i)).cP(0,0,new C.bYW()),a3=i.a.d+a2,a4=a0?a3:A.ji(B.l.a9(a3*a1,2))
f=i.a
e=f.r
f=e==null?"Aceitaste a proposta. "+f.f+" tem extras para o teu pedido.":e
e=A.a5(22)
d=y.p
x=A.a([],d)
for(w=A.dx(i.a.c,0,y.P),v=J.am(w.a),u=w.b,w=new A.bs(v,u,A.u(w).i("bs<1>")),t=y.g,s=i.d,r=y.j;w.q();){q={}
p=w.c
p=p>=0?new A.W(u+p,v.gD(v)):A.ai(A.bK())
q.a=null
o=q.a=p.b
n=J.a6(o)
m=s.u(0,n.h(o,g))
p=p.a===0?h:B.n0
n=s.u(0,n.h(o,g))?$.ay:B.t
if(s.u(0,J.i(q.a,g)))l=h
else{k=new A.ba(B.Y,1.5,B.ag,-1)
l=new A.du(k,k,k,k)}j=s.u(0,J.i(q.a,g))?E.Pc:h
l=A.y(h,j,B.r,h,h,new A.R(n,h,l,h,h,h,B.ar),h,22,h,h,h,h,22)
n=A.a([A.h(A.X(J.i(q.a,"name")),h,h,h,h,B.a6,h,h)],d)
j=t.a(J.i(q.a,"details"))
if(J.dP(j==null?B.ai:j))n.push(A.h(J.lC(r.a(J.i(q.a,"details")),", "),h,h,h,h,B.L,h,h))
p=A.y(h,A.J(A.a([l,B.ah,new A.bH(1,B.ap,A.x(n,B.G,B.h,B.I),h),B.af,A.h("+ "+A.aH(A.ds(J.i(q.a,"amount")),!1),h,h,h,h,B.a6,h,h)],d),B.u,B.h,B.k,0,h),B.r,h,B.jH,p,h,h,h,h,h,h,h)
x.push(new A.k8(new A.oL(h,h,h,h,h,m,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a5,h,h,h,h),!1,!1,h,!1,!1,new A.i1(p,new C.bYX(q,i),h,h),h))}f=A.a([new A.Nt(h,"Queres juntar alguma coisa?",f,h,h),B.a_,A.y(h,A.x(x,B.u,B.h,B.k),B.r,h,h,new A.R(B.an,h,h,e,h,h,B.z),h,h,h,B.cM,h,h,h),B.a_],d)
if(!a0)f.push(A.J(A.a([D.azR,A.h(A.aH(a3,!1),h,h,h,h,B.L,h,h)],d),B.u,B.h,B.k,0,h))
f.push(B.aD)
f.push(A.J(A.a([A.a2(A.h(a0?"A pagar agora":"Sinal ("+B.l.aK(a1*100)+" %) agora",h,h,h,h,B.L,h,h),1),A.h(A.aH(a4,!0),h,h,h,h,B.cd,h,h)],d),B.u,B.h,B.k,0,h))
f.push(D.adl)
f.push(B.br)
f.push(A.J(A.a([A.a2(A.aM(A.y(B.H,D.cfC,B.r,h,h,F.a7Y,h,52,h,h,h,h,h),new C.bYY(a5),h),1),B.ab,A.a2(A.aM(A.y(B.H,A.h("Continuar "+A.aH(a4,!0),1,h,h,h,B.kj,h,h),B.r,h,h,B.yQ,h,52,h,h,h,h,h),new C.bYZ(i,a5),h),2)],d),B.u,B.h,B.k,0,h))
return A.dX(A.x(f,B.E,B.h,B.I),B.x,h,B.al,h,B.av)}}
var z=a.updateTypes([])
C.bYV.prototype={
$1(d){return this.a.d.u(0,J.i(d,"id"))},
$S:40}
C.bYW.prototype={
$2(d,e){return d+A.ds(J.i(e,"amount"))},
$S:173}
C.bYX.prototype={
$0(){var x=this.b
return x.p(new C.bYU(this.a,x))},
$S:0}
C.bYU.prototype={
$0(){var x,w=this.b.d,v=this.a,u=w.u(0,J.i(v.a,"id"))
v=v.a
x=J.a6(v)
return u?w.K(0,x.h(v,"id")):w.C(0,A.X(x.h(v,"id")))},
$S:0}
C.bYY.prototype={
$0(){return A.ao(this.a,!1).ap(A.aN(y.N))},
$S:0}
C.bYZ.prototype={
$0(){return A.ao(this.b,!1).ap(A.eL(this.a.d,y.N))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.yX,A.I)
x(C.aHp,A.a_)
x(C.bYV,A.bw)
x(C.bYW,A.cG)
w(A.bR,[C.bYX,C.bYU,C.bYY,C.bYZ])})()
A.bG(b.typeUniverse,JSON.parse('{"yX":{"I":[],"e":[],"f":[]},"aHp":{"a_":["yX"]}}'))
var y=(function rtii(){var x=A.C
return{t:x("r<a4<c,@>>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),N:x("c"),q:x("di"),z:x("@"),g:x("t<@>?"),a:x("+(T,T)?"),B:x("+(t<a4<c,@>>,T,T)?")}})();(function constants(){D.cby=new A.E("+ taxa de servi\xe7o no passo seguinte",null,B.L,null,null,null,null,null,null,null)
D.adl=new A.dn(B.e4,null,null,D.cby,null)
D.cg0=new A.E("Reserva + extras",null,B.L,null,null,null,null,null,null,null)
D.azR=new A.bH(1,B.ap,D.cg0,null)
D.ccY=new A.E("N\xe3o foi poss\xedvel juntar os extras. Segue sem eles.",null,null,null,null,null,null,null,null,null)
D.bZG=new A.bJ(D.ccY,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cfC=new A.E("Sem extras",null,B.bM,null,null,null,null,null,null,null)})()};
(a=>{a["0cepek5dCLZjZ8pVjoQT0w+eCj8="]=a.current})($__dart_deferred_initializers__);