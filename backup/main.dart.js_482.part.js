((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
a_l(d){return C.dL5(d)},
dL5(d){var x=0,w=A.n(y.B),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$a_l=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
n=$.Q().b
n===$&&A.b()
m=y.N
l=y.z
x=7
return A.d(n.aF("booking_extra_options",A.R(["p_booking_id",d],m,l),l),$async$a_l)
case 7:s=f
r=A.a([],y.t)
n=y.g.a(s)
n=J.ai(n==null?B.ai:n)
k=y.f
while(n.q()){q=n.gD(n)
J.bf(r,J.h3(k.a(q),m,l))}p=r
if(J.aU(p)===0){v=null
x=1
break}r=$.Q().b
r===$&&A.b()
x=8
return A.d(r.S("bookings").ap(0,"total_amount, deposit_amount").W("id",d).eh(0),$async$a_l)
case 8:o=f
r=A.dt(J.i(o,"total_amount"))
n=A.dt(J.i(o,"deposit_amount"))
v=new A.bW(p,r,n)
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
return A.m($async$a_l,w)},
aVq(d,e,f){return C.dID(d,e,f)},
dID(d,e,f){var x=0,w=A.n(y.a),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVq=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
q=$.Q().b
q===$&&A.b()
p=y.N
o=y.z
x=7
return A.d(q.aF("add_booking_extras",A.R(["p_booking_id",e,"p_extra_ids",f.by(0)],p,o),o),$async$aVq)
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
if(d.e!=null)d.O(y.q).f.a3(D.c_B)
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aVq,w)},
z_:function z_(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aHB:function aHB(d){this.d=d
this.c=this.a=null},
bYF:function bYF(d){this.a=d},
bYG:function bYG(){},
bYH:function bYH(d,e){this.a=d
this.b=e},
bYE:function bYE(d,e){this.a=d
this.b=e},
bYI:function bYI(d){this.a=d},
bYJ:function bYJ(d,e){this.a=d
this.b=e}},D
J=c[1]
A=c[0]
B=c[2]
E=c[426]
C=a.updateHolder(c[129],C)
D=c[427]
C.z_.prototype={
P(){return new C.aHB(A.aN(y.N))}}
C.aHB.prototype={
t(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="id",f=i.a,e=f.e,d=f.d,a0=e>=d-0.005,a1=d<=0?1:e/d,a2=J.dW(f.c,new C.bYF(i)).cV(0,0,new C.bYG()),a3=i.a.d+a2,a4=a0?a3:A.jf(B.l.a5(a3*a1,2))
f=i.a
e=f.r
f=e==null?"Aceitaste a proposta. "+f.f+" tem extras para o teu pedido.":e
e=A.a5(22)
d=y.p
x=A.a([],d)
for(w=A.cZ(i.a.c,0,y.P),v=J.ai(w.a),u=w.b,w=new A.bb(v,u,A.u(w).i("bb<1>")),t=y.g,s=i.d,r=y.j;w.q();){q={}
p=w.c
p=p>=0?new A.T(u+p,v.gD(v)):A.ah(A.bF())
q.a=null
o=q.a=p.b
n=J.a7(o)
m=s.u(0,n.h(o,g))
p=p.a===0?h:B.nj
n=s.u(0,n.h(o,g))?$.aC:B.t
if(s.u(0,J.i(q.a,g)))l=h
else{k=new A.bc(B.Z,1.5,B.ah,-1)
l=new A.dD(k,k,k,k)}j=s.u(0,J.i(q.a,g))?E.Py:h
l=A.y(h,j,B.q,h,h,new A.S(n,h,l,h,h,h,B.aq),h,22,h,h,h,h,22)
n=A.a([A.h(A.X(J.i(q.a,"name")),h,h,h,h,B.a3,h,h)],d)
j=t.a(J.i(q.a,"details"))
if(J.dI(j==null?B.ai:j))n.push(A.h(J.lC(r.a(J.i(q.a,"details")),", "),h,h,h,h,B.K,h,h))
p=A.y(h,A.H(A.a([l,B.ae,new A.bw(1,B.ak,A.w(n,B.G,B.h,B.I),h),B.ag,A.h("+ "+A.aM(A.dt(J.i(q.a,"amount")),!1),h,h,h,h,B.a3,h,h)],d),B.u,B.h,B.k,0,h),B.q,h,B.iO,p,h,h,h,h,h,h,h)
x.push(new A.kx(new A.pU(h,h,h,h,h,m,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a8,h,h,h,h),!1,!1,h,!1,!1,new A.hs(p,new C.bYH(q,i),h,h),h))}f=A.a([new A.Nu(h,"Queres juntar alguma coisa?",f,h,h),B.a0,A.y(h,A.w(x,B.u,B.h,B.k),B.q,h,h,new A.S(B.am,h,h,e,h,h,B.z),h,h,h,B.cJ,h,h,h),B.a0],d)
if(!a0)f.push(A.H(A.a([D.aAe,A.h(A.aM(a3,!1),h,h,h,h,B.K,h,h)],d),B.u,B.h,B.k,0,h))
f.push(B.aC)
f.push(A.H(A.a([A.Y(A.h(a0?"A pagar agora":"Sinal ("+B.l.aG(a1*100)+" %) agora",h,h,h,h,B.K,h,h),1),A.h(A.aM(a4,!0),h,h,h,h,B.c6,h,h)],d),B.u,B.h,B.k,0,h))
f.push(D.adK)
f.push(B.bn)
f.push(A.H(A.a([A.Y(A.aF(A.y(B.H,D.ch_,B.q,h,h,B.HM,h,52,h,h,h,h,h),new C.bYI(a5),h),1),B.a9,A.Y(A.aF(A.y(B.H,A.h("Continuar "+A.aM(a4,!0),1,h,h,h,B.jv,h,h),B.q,h,h,B.yU,h,52,h,h,h,h,h),new C.bYJ(i,a5),h),2)],d),B.u,B.h,B.k,0,h))
return A.dV(A.w(f,B.E,B.h,B.I),B.x,h,B.ap,h,B.av)}}
var z=a.updateTypes([])
C.bYF.prototype={
$1(d){return this.a.d.u(0,J.i(d,"id"))},
$S:40}
C.bYG.prototype={
$2(d,e){return d+A.dt(J.i(e,"amount"))},
$S:196}
C.bYH.prototype={
$0(){var x=this.b
return x.p(new C.bYE(this.a,x))},
$S:0}
C.bYE.prototype={
$0(){var x,w=this.b.d,v=this.a,u=w.u(0,J.i(v.a,"id"))
v=v.a
x=J.a7(v)
return u?w.M(0,x.h(v,"id")):w.C(0,A.X(x.h(v,"id")))},
$S:0}
C.bYI.prototype={
$0(){return A.an(this.a,!1).an(A.aN(y.N))},
$S:0}
C.bYJ.prototype={
$0(){return A.an(this.b,!1).an(A.eI(this.a.d,y.N))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.z_,A.J)
x(C.aHB,A.a1)
x(C.bYF,A.bE)
x(C.bYG,A.cN)
w(A.bU,[C.bYH,C.bYE,C.bYI,C.bYJ])})()
A.bI(b.typeUniverse,JSON.parse('{"z_":{"J":[],"e":[],"f":[]},"aHB":{"a1":["z_"]}}'))
var y=(function rtii(){var x=A.C
return{t:x("r<a4<c,@>>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),N:x("c"),q:x("dl"),z:x("@"),g:x("t<@>?"),a:x("+(W,W)?"),B:x("+(t<a4<c,@>>,W,W)?")}})();(function constants(){D.ccP=new A.D("+ taxa de servi\xe7o no passo seguinte",null,B.K,null,null,null,null,null,null,null)
D.adK=new A.dn(B.e6,null,null,D.ccP,null)
D.chq=new A.D("Reserva + extras",null,B.K,null,null,null,null,null,null,null)
D.aAe=new A.bw(1,B.ak,D.chq,null)
D.ceh=new A.D("N\xe3o foi poss\xedvel juntar os extras. Segue sem eles.",null,null,null,null,null,null,null,null,null)
D.c_B=new A.bL(D.ceh,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.ch_=new A.D("Sem extras",null,B.bU,null,null,null,null,null,null,null)})()};
(a=>{a["Mwcik3AeDc29aoXyLY/qJ1pKYuI="]=a.current})($__dart_deferred_initializers__);