((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
a_n(d){return C.dKu(d)},
dKu(d){var x=0,w=A.n(y.B),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$a_n=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
n=$.Q().b
n===$&&A.b()
m=y.N
l=y.z
x=7
return A.d(n.aF("booking_extra_options",A.R(["p_booking_id",d],m,l),l),$async$a_n)
case 7:s=f
r=A.a([],y.t)
n=y.g.a(s)
n=J.aj(n==null?B.ai:n)
k=y.f
while(n.q()){q=n.gD(n)
J.bf(r,J.h3(k.a(q),m,l))}p=r
if(J.aS(p)===0){v=null
x=1
break}r=$.Q().b
r===$&&A.b()
x=8
return A.d(r.S("bookings").ap(0,"total_amount, deposit_amount").W("id",d).ef(0),$async$a_n)
case 8:o=f
r=A.dt(J.i(o,"total_amount"))
n=A.dt(J.i(o,"deposit_amount"))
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
return A.m($async$a_n,w)},
aVd(d,e,f){return C.dI2(d,e,f)},
dI2(d,e,f){var x=0,w=A.n(y.a),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVd=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
q=$.Q().b
q===$&&A.b()
p=y.N
o=y.z
x=7
return A.d(q.aF("add_booking_extras",A.R(["p_booking_id",e,"p_extra_ids",f.bz(0)],p,o),o),$async$aVd)
case 7:s=h
r=J.h3(y.f.a(s),p,o)
o=A.dt(J.i(r,"total"))
p=A.dt(J.i(r,"deposit"))
v=new A.T(o,p)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
if(d.e!=null)d.O(y.q).f.a3(D.c_g)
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
yY:function yY(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aHp:function aHp(d){this.d=d
this.c=this.a=null},
bYs:function bYs(d){this.a=d},
bYt:function bYt(){},
bYu:function bYu(d,e){this.a=d
this.b=e},
bYr:function bYr(d,e){this.a=d
this.b=e},
bYv:function bYv(d){this.a=d},
bYw:function bYw(d,e){this.a=d
this.b=e}},D
J=c[1]
A=c[0]
B=c[2]
E=c[423]
C=a.updateHolder(c[128],C)
D=c[424]
C.yY.prototype={
R(){return new C.aHp(A.aN(y.N))}}
C.aHp.prototype={
t(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="id",f=i.a,e=f.e,d=f.d,a0=e>=d-0.005,a1=d<=0?1:e/d,a2=J.dY(f.c,new C.bYs(i)).cV(0,0,new C.bYt()),a3=i.a.d+a2,a4=a0?a3:A.jf(B.l.a5(a3*a1,2))
f=i.a
e=f.r
f=e==null?"Aceitaste a proposta. "+f.f+" tem extras para o teu pedido.":e
e=A.a5(22)
d=y.p
x=A.a([],d)
for(w=A.cZ(i.a.c,0,y.P),v=J.aj(w.a),u=w.b,w=new A.bc(v,u,A.u(w).i("bc<1>")),t=y.g,s=i.d,r=y.j;w.q();){q={}
p=w.c
p=p>=0?new A.T(u+p,v.gD(v)):A.ah(A.bF())
q.a=null
o=q.a=p.b
n=J.a6(o)
m=s.u(0,n.h(o,g))
p=p.a===0?h:B.nh
n=s.u(0,n.h(o,g))?$.aB:B.t
if(s.u(0,J.i(q.a,g)))l=h
else{k=new A.bb(B.a0,1.5,B.ah,-1)
l=new A.dD(k,k,k,k)}j=s.u(0,J.i(q.a,g))?E.Pu:h
l=A.x(h,j,B.q,h,h,new A.S(n,h,l,h,h,h,B.aq),h,22,h,h,h,h,22)
n=A.a([A.h(A.Z(J.i(q.a,"name")),h,h,h,h,B.a3,h,h)],d)
j=t.a(J.i(q.a,"details"))
if(J.dI(j==null?B.ai:j))n.push(A.h(J.lB(r.a(J.i(q.a,"details")),", "),h,h,h,h,B.K,h,h))
p=A.x(h,A.G(A.a([l,B.af,new A.bu(1,B.aj,A.w(n,B.G,B.h,B.I),h),B.ag,A.h("+ "+A.aM(A.dt(J.i(q.a,"amount")),!1),h,h,h,h,B.a3,h,h)],d),B.u,B.h,B.k,0,h),B.q,h,B.iP,p,h,h,h,h,h,h,h)
x.push(new A.kw(new A.pR(h,h,h,h,h,m,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.ab,h,h,h,h),!1,!1,h,!1,!1,new A.hf(p,new C.bYu(q,i),h,h),h))}f=A.a([new A.Nw(h,"Queres juntar alguma coisa?",f,h,h),B.a_,A.x(h,A.w(x,B.u,B.h,B.k),B.q,h,h,new A.S(B.am,h,h,e,h,h,B.z),h,h,h,B.cJ,h,h,h),B.a_],d)
if(!a0)f.push(A.G(A.a([D.aA_,A.h(A.aM(a3,!1),h,h,h,h,B.K,h,h)],d),B.u,B.h,B.k,0,h))
f.push(B.aB)
f.push(A.G(A.a([A.Y(A.h(a0?"A pagar agora":"Sinal ("+B.l.aG(a1*100)+" %) agora",h,h,h,h,B.K,h,h),1),A.h(A.aM(a4,!0),h,h,h,h,B.c6,h,h)],d),B.u,B.h,B.k,0,h))
f.push(D.adF)
f.push(B.bn)
f.push(A.G(A.a([A.Y(A.aH(A.x(B.H,D.cgB,B.q,h,h,B.HK,h,52,h,h,h,h,h),new C.bYv(a5),h),1),B.aa,A.Y(A.aH(A.x(B.H,A.h("Continuar "+A.aM(a4,!0),1,h,h,h,B.ju,h,h),B.q,h,h,B.yO,h,52,h,h,h,h,h),new C.bYw(i,a5),h),2)],d),B.u,B.h,B.k,0,h))
return A.dV(A.w(f,B.E,B.h,B.I),B.x,h,B.ap,h,B.av)}}
var z=a.updateTypes([])
C.bYs.prototype={
$1(d){return this.a.d.u(0,J.i(d,"id"))},
$S:39}
C.bYt.prototype={
$2(d,e){return d+A.dt(J.i(e,"amount"))},
$S:170}
C.bYu.prototype={
$0(){var x=this.b
return x.p(new C.bYr(this.a,x))},
$S:0}
C.bYr.prototype={
$0(){var x,w=this.b.d,v=this.a,u=w.u(0,J.i(v.a,"id"))
v=v.a
x=J.a6(v)
return u?w.M(0,x.h(v,"id")):w.C(0,A.Z(x.h(v,"id")))},
$S:0}
C.bYv.prototype={
$0(){return A.an(this.a,!1).an(A.aN(y.N))},
$S:0}
C.bYw.prototype={
$0(){return A.an(this.b,!1).an(A.eH(this.a.d,y.N))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.yY,A.J)
x(C.aHp,A.a2)
x(C.bYs,A.bE)
x(C.bYt,A.cS)
w(A.bY,[C.bYu,C.bYr,C.bYv,C.bYw])})()
A.bI(b.typeUniverse,JSON.parse('{"yY":{"J":[],"e":[],"f":[]},"aHp":{"a2":["yY"]}}'))
var y=(function rtii(){var x=A.D
return{t:x("r<a4<c,@>>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),N:x("c"),q:x("dl"),z:x("@"),g:x("t<@>?"),a:x("+(W,W)?"),B:x("+(t<a4<c,@>>,W,W)?")}})();(function constants(){D.ccr=new A.C("+ taxa de servi\xe7o no passo seguinte",null,B.K,null,null,null,null,null,null,null)
D.adF=new A.dn(B.e6,null,null,D.ccr,null)
D.ch0=new A.C("Reserva + extras",null,B.K,null,null,null,null,null,null,null)
D.aA_=new A.bu(1,B.aj,D.ch0,null)
D.cdT=new A.C("N\xe3o foi poss\xedvel juntar os extras. Segue sem eles.",null,null,null,null,null,null,null,null,null)
D.c_g=new A.bK(D.cdT,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cgB=new A.C("Sem extras",null,B.bS,null,null,null,null,null,null,null)})()};
(a=>{a["bla1mMVqOPgVLiAu6SZTsPQAbWE="]=a.current})($__dart_deferred_initializers__);