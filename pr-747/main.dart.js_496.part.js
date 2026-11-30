((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,C={
YC(d){return C.dxI(d)},
dxI(d){var x=0,w=A.m(y.B),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$YC=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
n=$.O().b
n===$&&A.b()
m=y.N
l=y.z
x=7
return A.d(n.aB("booking_extra_options",A.T(["p_booking_id",d],m,l),l),$async$YC)
case 7:s=f
r=A.a([],y.t)
n=y.g.a(s)
n=J.an(n==null?B.ah:n)
k=y.f
while(n.t()){q=n.gD(n)
J.bl(r,J.fU(k.a(q),m,l))}p=r
if(J.aX(p)===0){v=null
x=1
break}r=$.O().b
r===$&&A.b()
x=8
return A.d(r.S("bookings").aj(0,"total_amount, deposit_amount").W("id",d).e2(0),$async$YC)
case 8:o=f
r=A.dk(J.h(o,"total_amount"))
n=A.dk(J.h(o,"deposit_amount"))
v=new A.bQ(p,r,n)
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
return A.l($async$YC,w)},
aRy(d,e,f){return C.dvi(d,e,f)},
dvi(d,e,f){var x=0,w=A.m(y.a),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aRy=A.i(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
q=$.O().b
q===$&&A.b()
p=y.N
o=y.z
x=7
return A.d(q.aB("add_booking_extras",A.T(["p_booking_id",e,"p_extra_ids",f.bq(0)],p,o),o),$async$aRy)
case 7:s=h
r=J.fU(y.f.a(s),p,o)
o=A.dk(J.h(r,"total"))
p=A.dk(J.h(r,"deposit"))
v=new A.Y(o,p)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
if(d.e!=null)d.P(y.q).f.a4(D.bXM)
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$aRy,w)},
y8:function y8(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aDU:function aDU(d){this.d=d
this.c=this.a=null},
bRy:function bRy(d){this.a=d},
bRz:function bRz(){},
bRA:function bRA(d,e){this.a=d
this.b=e},
bRx:function bRx(d,e){this.a=d
this.b=e},
bRB:function bRB(d){this.a=d},
bRC:function bRC(d,e){this.a=d
this.b=e}},D
J=c[1]
A=c[0]
B=c[2]
E=c[443]
F=c[350]
C=a.updateHolder(c[132],C)
D=c[444]
C.y8.prototype={
R(){return new C.aDU(A.aL(y.N))}}
C.aDU.prototype={
q(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="id",f=i.a,e=f.e,d=f.d,a0=e>=d-0.005,a1=d<=0?1:e/d,a2=J.dG(f.c,new C.bRy(i)).d0(0,0,new C.bRz()),a3=i.a.d+a2,a4=a0?a3:A.j2(B.l.a7(a3*a1,2))
f=i.a
e=f.r
f=e==null?"Aceitaste a proposta. "+f.f+" tem extras para o teu pedido.":e
e=A.a2(22)
d=y.p
x=A.a([],d)
for(w=A.dY(i.a.c,0,y.P),v=J.an(w.a),u=w.b,w=new A.bI(v,u,A.t(w).i("bI<1>")),t=y.g,s=i.d,r=y.j;w.t();){q={}
p=w.c
p=p>=0?new A.Y(u+p,v.gD(v)):A.ak(A.bT())
q.a=null
o=q.a=p.b
n=J.a4(o)
m=s.u(0,n.h(o,g))
p=p.a===0?h:B.mL
n=s.u(0,n.h(o,g))?$.ax:B.t
if(s.u(0,J.h(q.a,g)))l=h
else{k=new A.b5(B.X,1.5,B.ae,-1)
l=new A.dr(k,k,k,k)}j=s.u(0,J.h(q.a,g))?E.Oq:h
l=A.x(h,j,B.r,h,h,new A.Q(n,h,l,h,h,h,B.aq),h,22,h,h,h,h,22)
n=A.a([A.f(A.Z(J.h(q.a,"name")),h,h,h,h,B.a5,h,h)],d)
j=t.a(J.h(q.a,"details"))
if(J.e9(j==null?B.ah:j))n.push(A.f(J.n2(r.a(J.h(q.a,"details")),", "),h,h,h,h,B.L,h,h))
p=A.x(h,A.I(A.a([l,B.aj,new A.bH(1,B.at,A.v(n,B.G,B.h,B.J),h),B.af,A.f("+ "+A.aJ(A.dk(J.h(q.a,"amount")),!1),h,h,h,h,B.a5,h,h)],d),B.u,B.h,B.k,0,h),B.r,h,B.jt,p,h,h,h,h,h,h,h)
x.push(new A.jU(new A.pt(h,h,h,h,h,m,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a4,h,h,h,h),!1,!1,h,!1,!1,new A.i1(p,new C.bRA(q,i),h,h),h))}f=A.a([new A.Mb(h,"Queres juntar alguma coisa?",f,h,h),B.a0,A.x(h,A.v(x,B.u,B.h,B.k),B.r,h,h,new A.Q(B.an,h,h,e,h,h,B.z),h,h,h,B.cI,h,h,h),B.a0],d)
if(!a0)f.push(A.I(A.a([D.ayD,A.f(A.aJ(a3,!1),h,h,h,h,B.L,h,h)],d),B.u,B.h,B.k,0,h))
f.push(B.aB)
f.push(A.I(A.a([A.a1(A.f(a0?"A pagar agora":"Sinal ("+B.l.aK(a1*100)+" %) agora",h,h,h,h,B.L,h,h),1),A.f(A.aJ(a4,!0),h,h,h,h,B.cd,h,h)],d),B.u,B.h,B.k,0,h))
f.push(D.acj)
f.push(B.br)
f.push(A.I(A.a([A.a1(A.aK(A.x(B.H,D.cdD,B.r,h,h,F.a72,h,52,h,h,h,h,h),new C.bRB(a5),h),1),B.ab,A.a1(A.aK(A.x(B.H,A.f("Continuar "+A.aJ(a4,!0),1,h,h,h,B.kV,h,h),B.r,h,h,B.oB,h,52,h,h,h,h,h),new C.bRC(i,a5),h),2)],d),B.u,B.h,B.k,0,h))
return A.dO(A.v(f,B.E,B.h,B.J),B.y,h,B.ak,h,B.au)}}
var z=a.updateTypes([])
C.bRy.prototype={
$1(d){return this.a.d.u(0,J.h(d,"id"))},
$S:61}
C.bRz.prototype={
$2(d,e){return d+A.dk(J.h(e,"amount"))},
$S:177}
C.bRA.prototype={
$0(){var x=this.b
return x.n(new C.bRx(this.a,x))},
$S:0}
C.bRx.prototype={
$0(){var x,w=this.b.d,v=this.a,u=w.u(0,J.h(v.a,"id"))
v=v.a
x=J.a4(v)
return u?w.K(0,x.h(v,"id")):w.E(0,A.Z(x.h(v,"id")))},
$S:0}
C.bRB.prototype={
$0(){return A.al(this.a,!1).an(A.aL(y.N))},
$S:0}
C.bRC.prototype={
$0(){return A.al(this.b,!1).an(A.eG(this.a.d,y.N))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.y8,A.E)
x(C.aDU,A.X)
x(C.bRy,A.br)
x(C.bRz,A.cF)
w(A.bR,[C.bRA,C.bRx,C.bRB,C.bRC])})()
A.bz(b.typeUniverse,JSON.parse('{"y8":{"E":[],"e":[]},"aDU":{"X":["y8"]}}'))
var y=(function rtii(){var x=A.z
return{t:x("q<a5<c,@>>"),p:x("q<e>"),j:x("r<@>"),P:x("a5<c,@>"),f:x("a5<@,@>"),N:x("c"),q:x("dj"),z:x("@"),g:x("r<@>?"),a:x("+(S,S)?"),B:x("+(r<a5<c,@>>,S,S)?")}})();(function constants(){D.c9D=new A.C("+ taxa de servi\xe7o no passo seguinte",null,B.L,null,null,null,null,null,null,null)
D.acj=new A.da(B.dN,null,null,D.c9D,null)
D.ce1=new A.C("Reserva + extras",null,B.L,null,null,null,null,null,null,null)
D.ayD=new A.bH(1,B.at,D.ce1,null)
D.cb3=new A.C("N\xe3o foi poss\xedvel juntar os extras. Segue sem eles.",null,null,null,null,null,null,null,null,null)
D.bXM=new A.bG(D.cb3,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.y,null)
D.cdD=new A.C("Sem extras",null,B.bR,null,null,null,null,null,null,null)})()};
(a=>{a["OMhclRwYi7o6KxY1hfUCsLkM8KM="]=a.current})($__dart_deferred_initializers__);