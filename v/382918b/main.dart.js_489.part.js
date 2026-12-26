((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
a_T(d){return C.dOz(d)},
dOz(d){var x=0,w=A.n(y.B),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$a_T=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
n=$.Q().b
n===$&&A.b()
m=y.N
l=y.z
x=7
return A.d(n.aG("booking_extra_options",A.S(["p_booking_id",d],m,l),l),$async$a_T)
case 7:s=f
r=A.a([],y.t)
n=y.g.a(s)
n=J.ag(n==null?B.aj:n)
k=y.f
while(n.q()){q=n.gD(n)
J.bc(r,J.fO(k.a(q),m,l))}p=r
if(J.aS(p)===0){v=null
x=1
break}r=$.Q().b
r===$&&A.b()
x=8
return A.d(r.S("bookings").aj(0,"total_amount, deposit_amount").U("id",d).eh(0),$async$a_T)
case 8:o=f
r=A.du(J.i(o,"total_amount"))
n=A.du(J.i(o,"deposit_amount"))
v=new A.bT(p,r,n)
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
return A.m($async$a_T,w)},
aWv(d,e,f){return C.dM2(d,e,f)},
dM2(d,e,f){var x=0,w=A.n(y.a),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aWv=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
q=$.Q().b
q===$&&A.b()
p=y.N
o=y.z
x=7
return A.d(q.aG("add_booking_extras",A.S(["p_booking_id",e,"p_extra_ids",f.bz(0)],p,o),o),$async$aWv)
case 7:s=h
r=J.fO(y.f.a(s),p,o)
o=A.du(J.i(r,"total"))
p=A.du(J.i(r,"deposit"))
v=new A.T(o,p)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
if(d.e!=null)d.O(y.q).f.a3(D.c06)
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aWv,w)},
zb:function zb(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aIr:function aIr(d){this.d=d
this.c=this.a=null},
bZy:function bZy(d){this.a=d},
bZz:function bZz(){},
bZA:function bZA(d,e){this.a=d
this.b=e},
bZx:function bZx(d,e){this.a=d
this.b=e},
bZB:function bZB(d){this.a=d},
bZC:function bZC(d,e){this.a=d
this.b=e}},D
J=c[1]
A=c[0]
B=c[2]
E=c[379]
C=a.updateHolder(c[133],C)
D=c[438]
C.zb.prototype={
P(){return new C.aIr(A.aN(y.N))}}
C.aIr.prototype={
t(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="id",f=i.a,e=f.e,d=f.d,a0=e>=d-0.005,a1=d<=0?1:e/d,a2=J.dR(f.c,new C.bZy(i)).cg(0,0,new C.bZz()),a3=i.a.d+a2,a4=a0?a3:A.jg(B.l.a5(a3*a1,2))
f=i.a
e=f.r
f=e==null?"Aceitaste a proposta. "+f.f+" tem extras para o teu pedido.":e
e=A.a4(22)
d=y.p
x=A.a([],d)
for(w=A.cZ(i.a.c,0,y.P),v=J.ag(w.a),u=w.b,w=new A.b9(v,u,A.v(w).i("b9<1>")),t=y.g,s=i.d,r=y.j;w.q();){q={}
p=w.c
p=p>=0?new A.T(u+p,v.gD(v)):A.ai(A.bF())
q.a=null
o=q.a=p.b
n=J.a7(o)
m=s.v(0,n.h(o,g))
p=p.a===0?h:B.pY
n=s.v(0,n.h(o,g))?$.aI:B.u
if(s.v(0,J.i(q.a,g)))l=h
else{k=new A.be(B.a_,1.5,B.ai,-1)
l=new A.dM(k,k,k,k)}j=s.v(0,J.i(q.a,g))?E.EA:h
l=A.x(h,j,B.q,h,h,new A.R(n,h,l,h,h,h,B.ar),h,22,h,h,h,h,22)
n=A.a([A.f(A.a_(J.i(q.a,"name")),h,h,h,h,B.a3,h,h)],d)
j=t.a(J.i(q.a,"details"))
if(J.dL(j==null?B.aj:j))n.push(A.f(J.lL(r.a(J.i(q.a,"details")),", "),h,h,h,h,B.J,h,h))
p=A.x(h,A.G(A.a([l,B.a6,new A.bt(1,B.ak,A.w(n,B.G,B.h,B.I),h),B.af,A.f("+ "+A.aD(A.du(J.i(q.a,"amount")),!1),h,h,h,h,B.a3,h,h)],d),B.t,B.h,B.j,0,h),B.q,h,B.iY,p,h,h,h,h,h,h,h)
x.push(new A.k9(new A.oO(h,h,h,h,h,m,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a9,h,h,h,h),!1,!1,h,!1,!1,new A.fF(p,new C.bZA(q,i),h,h),h))}f=A.a([new A.NI(h,"Queres juntar alguma coisa?",f,h,h),B.Z,A.x(h,A.w(x,B.t,B.h,B.j),B.q,h,h,new A.R(B.ah,h,h,e,h,h,B.z),h,h,h,B.cW,h,h,h),B.Z],d)
if(!a0)f.push(A.G(A.a([D.aAm,A.f(A.aD(a3,!1),h,h,h,h,B.J,h,h)],d),B.t,B.h,B.j,0,h))
f.push(B.ax)
f.push(A.G(A.a([A.W(A.f(a0?"A pagar agora":"Sinal ("+B.l.aC(a1*100)+" %) agora",h,h,h,h,B.J,h,h),1),A.f(A.aD(a4,!0),h,h,h,h,B.bY,h,h)],d),B.t,B.h,B.j,0,h))
f.push(D.adX)
f.push(B.bk)
f.push(A.G(A.a([A.W(A.az(A.x(B.H,D.chT,B.q,h,h,B.tb,h,52,h,h,h,h,h),new C.bZB(a5),h),1),B.aa,A.W(A.az(A.x(B.H,A.f("Continuar "+A.aD(a4,!0),1,h,h,h,B.jA,h,h),B.q,h,h,B.pi,h,52,h,h,h,h,h),new C.bZC(i,a5),h),2)],d),B.t,B.h,B.j,0,h))
return A.dX(A.w(f,B.C,B.h,B.I),B.x,h,B.aq,h,B.aw)}}
var z=a.updateTypes([])
C.bZy.prototype={
$1(d){return this.a.d.v(0,J.i(d,"id"))},
$S:40}
C.bZz.prototype={
$2(d,e){return d+A.du(J.i(e,"amount"))},
$S:183}
C.bZA.prototype={
$0(){var x=this.b
return x.p(new C.bZx(this.a,x))},
$S:0}
C.bZx.prototype={
$0(){var x,w=this.b.d,v=this.a,u=w.v(0,J.i(v.a,"id"))
v=v.a
x=J.a7(v)
return u?w.M(0,x.h(v,"id")):w.C(0,A.a_(x.h(v,"id")))},
$S:0}
C.bZB.prototype={
$0(){return A.ao(this.a,!1).an(A.aN(y.N))},
$S:0}
C.bZC.prototype={
$0(){return A.ao(this.b,!1).an(A.eE(this.a.d,y.N))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.zb,A.I)
x(C.aIr,A.Z)
x(C.bZy,A.bA)
x(C.bZz,A.cz)
w(A.bQ,[C.bZA,C.bZx,C.bZB,C.bZC])})()
A.bD(b.typeUniverse,JSON.parse('{"zb":{"I":[],"e":[],"h":[]},"aIr":{"Z":["zb"]}}'))
var y=(function rtii(){var x=A.C
return{t:x("r<a5<c,@>>"),p:x("r<e>"),j:x("t<@>"),P:x("a5<c,@>"),f:x("a5<@,@>"),N:x("c"),q:x("dj"),z:x("@"),g:x("t<@>?"),a:x("+(U,U)?"),B:x("+(t<a5<c,@>>,U,U)?")}})();(function constants(){D.cdC=new A.D("+ taxa de servi\xe7o no passo seguinte",null,B.J,null,null,null,null,null,null,null)
D.adX=new A.df(B.ee,null,null,D.cdC,null)
D.cii=new A.D("Reserva + extras",null,B.J,null,null,null,null,null,null,null)
D.aAm=new A.bt(1,B.ak,D.cii,null)
D.cf9=new A.D("N\xe3o foi poss\xedvel juntar os extras. Segue sem eles.",null,null,null,null,null,null,null,null,null)
D.c06=new A.bJ(D.cf9,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.chT=new A.D("Sem extras",null,B.bT,null,null,null,null,null,null,null)})()};
(a=>{a["Uk2ag8GP18skWQmll3lZAjFW9L0="]=a.current})($__dart_deferred_initializers__);