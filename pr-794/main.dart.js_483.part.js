((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
YD(d){return C.dzo(d)},
dzo(d){var x=0,w=A.m(y.B),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$YD=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
n=$.P().b
n===$&&A.b()
m=y.N
l=y.z
x=7
return A.d(n.aB("booking_extra_options",A.T(["p_booking_id",d],m,l),l),$async$YD)
case 7:s=f
r=A.a([],y.t)
n=y.g.a(s)
n=J.al(n==null?B.ai:n)
k=y.f
while(n.q()){q=n.gC(n)
J.bf(r,J.fU(k.a(q),m,l))}p=r
if(J.aW(p)===0){v=null
x=1
break}r=$.P().b
r===$&&A.b()
x=8
return A.d(r.T("bookings").ao(0,"total_amount, deposit_amount").X("id",d).eb(0),$async$YD)
case 8:o=f
r=A.dk(J.h(o,"total_amount"))
n=A.dk(J.h(o,"deposit_amount"))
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
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$YD,w)},
aRG(d,e,f){return C.dx0(d,e,f)},
dx0(d,e,f){var x=0,w=A.m(y.a),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aRG=A.i(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
q=$.P().b
q===$&&A.b()
p=y.N
o=y.z
x=7
return A.d(q.aB("add_booking_extras",A.T(["p_booking_id",e,"p_extra_ids",f.bt(0)],p,o),o),$async$aRG)
case 7:s=h
r=J.fU(y.f.a(s),p,o)
o=A.dk(J.h(r,"total"))
p=A.dk(J.h(r,"deposit"))
v=new A.S(o,p)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
if(d.e!=null)d.P(y.q).f.a2(D.bYP)
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$aRG,w)},
yd:function yd(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aE0:function aE0(d){this.d=d
this.c=this.a=null},
bRh:function bRh(d){this.a=d},
bRi:function bRi(){},
bRj:function bRj(d,e){this.a=d
this.b=e},
bRg:function bRg(d,e){this.a=d
this.b=e},
bRk:function bRk(d){this.a=d},
bRl:function bRl(d,e){this.a=d
this.b=e}},D
J=c[1]
A=c[0]
B=c[2]
E=c[423]
C=a.updateHolder(c[129],C)
D=c[424]
C.yd.prototype={
R(){return new C.aE0(A.aL(y.N))}}
C.aE0.prototype={
t(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="id",f=i.a,e=f.e,d=f.d,a0=e>=d-0.005,a1=d<=0?1:e/d,a2=J.dR(f.c,new C.bRh(i)).d4(0,0,new C.bRi()),a3=i.a.d+a2,a4=a0?a3:A.j1(B.l.a5(a3*a1,2))
f=i.a
e=f.r
f=e==null?"Aceitaste a proposta. "+f.f+" tem extras para o teu pedido.":e
e=A.a3(22)
d=y.p
x=A.a([],d)
for(w=A.d0(i.a.c,0,y.P),v=J.al(w.a),u=w.b,w=new A.b9(v,u,A.t(w).i("b9<1>")),t=y.g,s=i.d,r=y.j;w.q();){q={}
p=w.c
p=p>=0?new A.S(u+p,v.gC(v)):A.ai(A.bD())
q.a=null
o=q.a=p.b
n=J.a4(o)
m=s.v(0,n.h(o,g))
p=p.a===0?h:B.n4
n=s.v(0,n.h(o,g))?$.az:B.t
if(s.v(0,J.h(q.a,g)))l=h
else{k=new A.b7(B.Z,1.5,B.ah,-1)
l=new A.dw(k,k,k,k)}j=s.v(0,J.h(q.a,g))?E.OO:h
l=A.w(h,j,B.r,h,h,new A.Q(n,h,l,h,h,h,B.aq),h,22,h,h,h,h,22)
n=A.a([A.f(A.Z(J.h(q.a,"name")),h,h,h,h,B.a5,h,h)],d)
j=t.a(J.h(q.a,"details"))
if(J.e3(j==null?B.ai:j))n.push(A.f(J.md(r.a(J.h(q.a,"details")),", "),h,h,h,h,B.L,h,h))
p=A.w(h,A.D(A.a([l,B.ag,new A.bt(1,B.al,A.v(n,B.G,B.h,B.I),h),B.af,A.f("+ "+A.aK(A.dk(J.h(q.a,"amount")),!1),h,h,h,h,B.a5,h,h)],d),B.u,B.h,B.k,0,h),B.r,h,B.iG,p,h,h,h,h,h,h,h)
x.push(new A.kg(new A.qS(h,h,h,h,h,m,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a9,h,h,h,h),!1,!1,h,!1,!1,new A.ho(p,new C.bRj(q,i),h,h),h))}f=A.a([new A.Mg(h,"Queres juntar alguma coisa?",f,h,h),B.a0,A.w(h,A.v(x,B.u,B.h,B.k),B.r,h,h,new A.Q(B.am,h,h,e,h,h,B.z),h,h,h,B.cE,h,h,h),B.a0],d)
if(!a0)f.push(A.D(A.a([D.ayR,A.f(A.aK(a3,!1),h,h,h,h,B.L,h,h)],d),B.u,B.h,B.k,0,h))
f.push(B.aB)
f.push(A.D(A.a([A.W(A.f(a0?"A pagar agora":"Sinal ("+B.l.aF(a1*100)+" %) agora",h,h,h,h,B.L,h,h),1),A.f(A.aK(a4,!0),h,h,h,h,B.c9,h,h)],d),B.u,B.h,B.k,0,h))
f.push(D.acN)
f.push(B.bm)
f.push(A.D(A.a([A.W(A.aF(A.w(B.H,D.cf2,B.r,h,h,B.H8,h,52,h,h,h,h,h),new C.bRk(a5),h),1),B.ab,A.W(A.aF(A.w(B.H,A.f("Continuar "+A.aK(a4,!0),1,h,h,h,B.jk,h,h),B.r,h,h,B.yr,h,52,h,h,h,h,h),new C.bRl(i,a5),h),2)],d),B.u,B.h,B.k,0,h))
return A.dM(A.v(f,B.E,B.h,B.I),B.x,h,B.ap,h,B.av)}}
var z=a.updateTypes([])
C.bRh.prototype={
$1(d){return this.a.d.v(0,J.h(d,"id"))},
$S:55}
C.bRi.prototype={
$2(d,e){return d+A.dk(J.h(e,"amount"))},
$S:162}
C.bRj.prototype={
$0(){var x=this.b
return x.n(new C.bRg(this.a,x))},
$S:0}
C.bRg.prototype={
$0(){var x,w=this.b.d,v=this.a,u=w.v(0,J.h(v.a,"id"))
v=v.a
x=J.a4(v)
return u?w.M(0,x.h(v,"id")):w.D(0,A.Z(x.h(v,"id")))},
$S:0}
C.bRk.prototype={
$0(){return A.am(this.a,!1).an(A.aL(y.N))},
$S:0}
C.bRl.prototype={
$0(){return A.am(this.b,!1).an(A.eA(this.a.d,y.N))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.yd,A.G)
x(C.aE0,A.a0)
x(C.bRh,A.bA)
x(C.bRi,A.cG)
w(A.bW,[C.bRj,C.bRg,C.bRk,C.bRl])})()
A.bH(b.typeUniverse,JSON.parse('{"yd":{"G":[],"e":[]},"aE0":{"a0":["yd"]}}'))
var y=(function rtii(){var x=A.A
return{t:x("q<a5<c,@>>"),p:x("q<e>"),j:x("r<@>"),P:x("a5<c,@>"),f:x("a5<@,@>"),N:x("c"),q:x("dh"),z:x("@"),g:x("r<@>?"),a:x("+(V,V)?"),B:x("+(r<a5<c,@>>,V,V)?")}})();(function constants(){D.caU=new A.B("+ taxa de servi\xe7o no passo seguinte",null,B.L,null,null,null,null,null,null,null)
D.acN=new A.dm(B.dS,null,null,D.caU,null)
D.cfs=new A.B("Reserva + extras",null,B.L,null,null,null,null,null,null,null)
D.ayR=new A.bt(1,B.al,D.cfs,null)
D.ccj=new A.B("N\xe3o foi poss\xedvel juntar os extras. Segue sem eles.",null,null,null,null,null,null,null,null,null)
D.bYP=new A.bK(D.ccj,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.cf2=new A.B("Sem extras",null,B.bP,null,null,null,null,null,null,null)})()};
(a=>{a["armz3IkvCrUvUVuyzKQuojpELXk="]=a.current})($__dart_deferred_initializers__);