((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,C={
a__(d){return C.dHq(d)},
dHq(d){var x=0,w=A.n(y.B),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$a__=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
n=$.P().b
n===$&&A.b()
m=y.N
l=y.z
x=7
return A.d(n.aE("booking_extra_options",A.S(["p_booking_id",d],m,l),l),$async$a__)
case 7:s=f
r=A.a([],y.t)
n=y.g.a(s)
n=J.al(n==null?B.ah:n)
k=y.f
while(n.q()){q=n.gD(n)
J.bf(r,J.fY(k.a(q),m,l))}p=r
if(J.aT(p)===0){v=null
x=1
break}r=$.P().b
r===$&&A.b()
x=8
return A.d(r.R("bookings").aj(0,"total_amount, deposit_amount").V("id",d).e7(0),$async$a__)
case 8:o=f
r=A.dl(J.h(o,"total_amount"))
n=A.dl(J.h(o,"deposit_amount"))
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
return A.m($async$a__,w)},
aUy(d,e,f){return C.dEX(d,e,f)},
dEX(d,e,f){var x=0,w=A.n(y.a),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aUy=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
q=$.P().b
q===$&&A.b()
p=y.N
o=y.z
x=7
return A.d(q.aE("add_booking_extras",A.S(["p_booking_id",e,"p_extra_ids",f.bv(0)],p,o),o),$async$aUy)
case 7:s=h
r=J.fY(y.f.a(s),p,o)
o=A.dl(J.h(r,"total"))
p=A.dl(J.h(r,"deposit"))
v=new A.W(o,p)
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
if(d.e!=null)d.O(y.q).f.a4(D.bYr)
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aUy,w)},
yR:function yR(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aGQ:function aGQ(d){this.d=d
this.c=this.a=null},
bXQ:function bXQ(d){this.a=d},
bXR:function bXR(){},
bXS:function bXS(d,e){this.a=d
this.b=e},
bXP:function bXP(d,e){this.a=d
this.b=e},
bXT:function bXT(d){this.a=d},
bXU:function bXU(d,e){this.a=d
this.b=e}},D
J=c[1]
A=c[0]
B=c[2]
E=c[434]
F=c[340]
C=a.updateHolder(c[130],C)
D=c[435]
C.yR.prototype={
P(){return new C.aGQ(A.aO(y.N))}}
C.aGQ.prototype={
t(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="id",f=i.a,e=f.e,d=f.d,a0=e>=d-0.005,a1=d<=0?1:e/d,a2=J.dN(f.c,new C.bXQ(i)).cN(0,0,new C.bXR()),a3=i.a.d+a2,a4=a0?a3:A.iA(B.k.a7(a3*a1,2))
f=i.a
e=f.r
f=e==null?"Aceitaste a proposta. "+f.f+" tem extras para o teu pedido.":e
e=A.a5(22)
d=y.p
x=A.a([],d)
for(w=A.du(i.a.c,0,y.P),v=J.al(w.a),u=w.b,w=new A.bq(v,u,A.u(w).i("bq<1>")),t=y.g,s=i.d,r=y.j;w.q();){q={}
p=w.c
p=p>=0?new A.W(u+p,v.gD(v)):A.ah(A.bK())
q.a=null
o=q.a=p.b
n=J.a6(o)
m=s.u(0,n.h(o,g))
p=p.a===0?h:B.mY
n=s.u(0,n.h(o,g))?$.ay:B.t
if(s.u(0,J.h(q.a,g)))l=h
else{k=new A.ba(B.Y,1.5,B.af,-1)
l=new A.dA(k,k,k,k)}j=s.u(0,J.h(q.a,g))?E.OV:h
l=A.y(h,j,B.r,h,h,new A.R(n,h,l,h,h,h,B.aq),h,22,h,h,h,h,22)
n=A.a([A.i(A.X(J.h(q.a,"name")),h,h,h,h,B.a5,h,h)],d)
j=t.a(J.h(q.a,"details"))
if(J.dM(j==null?B.ah:j))n.push(A.i(J.lz(r.a(J.h(q.a,"details")),", "),h,h,h,h,B.L,h,h))
p=A.y(h,A.K(A.a([l,B.ai,new A.bH(1,B.ap,A.x(n,B.G,B.h,B.J),h),B.ae,A.i("+ "+A.aH(A.dl(J.h(q.a,"amount")),!1),h,h,h,h,B.a5,h,h)],d),B.u,B.h,B.l,0,h),B.r,h,B.jB,p,h,h,h,h,h,h,h)
x.push(new A.k6(new A.oI(h,h,h,h,h,m,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a6,h,h,h,h),!1,!1,h,!1,!1,new A.i_(p,new C.bXS(q,i),h,h),h))}f=A.a([new A.Nn(h,"Queres juntar alguma coisa?",f,h,h),B.a0,A.y(h,A.x(x,B.u,B.h,B.l),B.r,h,h,new A.R(B.am,h,h,e,h,h,B.z),h,h,h,B.cJ,h,h,h),B.a0],d)
if(!a0)f.push(A.K(A.a([D.ayT,A.i(A.aH(a3,!1),h,h,h,h,B.L,h,h)],d),B.u,B.h,B.l,0,h))
f.push(B.aC)
f.push(A.K(A.a([A.a1(A.i(a0?"A pagar agora":"Sinal ("+B.k.aK(a1*100)+" %) agora",h,h,h,h,B.L,h,h),1),A.i(A.aH(a4,!0),h,h,h,h,B.ca,h,h)],d),B.u,B.h,B.l,0,h))
f.push(D.acW)
f.push(B.bp)
f.push(A.K(A.a([A.a1(A.aK(A.y(B.H,D.ceg,B.r,h,h,F.a7C,h,52,h,h,h,h,h),new C.bXT(a5),h),1),B.ab,A.a1(A.aK(A.y(B.H,A.i("Continuar "+A.aH(a4,!0),1,h,h,h,B.kc,h,h),B.r,h,h,B.yN,h,52,h,h,h,h,h),new C.bXU(i,a5),h),2)],d),B.u,B.h,B.l,0,h))
return A.e_(A.x(f,B.E,B.h,B.J),B.x,h,B.ao,h,B.av)}}
var z=a.updateTypes([])
C.bXQ.prototype={
$1(d){return this.a.d.u(0,J.h(d,"id"))},
$S:40}
C.bXR.prototype={
$2(d,e){return d+A.dl(J.h(e,"amount"))},
$S:171}
C.bXS.prototype={
$0(){var x=this.b
return x.p(new C.bXP(this.a,x))},
$S:0}
C.bXP.prototype={
$0(){var x,w=this.b.d,v=this.a,u=w.u(0,J.h(v.a,"id"))
v=v.a
x=J.a6(v)
return u?w.K(0,x.h(v,"id")):w.C(0,A.X(x.h(v,"id")))},
$S:0}
C.bXT.prototype={
$0(){return A.ap(this.a,!1).ap(A.aO(y.N))},
$S:0}
C.bXU.prototype={
$0(){return A.ap(this.b,!1).ap(A.eI(this.a.d,y.N))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.yR,A.I)
x(C.aGQ,A.a2)
x(C.bXQ,A.bx)
x(C.bXR,A.cJ)
w(A.bS,[C.bXS,C.bXP,C.bXT,C.bXU])})()
A.bF(b.typeUniverse,JSON.parse('{"yR":{"I":[],"e":[],"f":[]},"aGQ":{"a2":["yR"]}}'))
var y=(function rtii(){var x=A.B
return{t:x("r<a4<c,@>>"),p:x("r<e>"),j:x("t<@>"),P:x("a4<c,@>"),f:x("a4<@,@>"),N:x("c"),q:x("df"),z:x("@"),g:x("t<@>?"),a:x("+(T,T)?"),B:x("+(t<a4<c,@>>,T,T)?")}})();(function constants(){D.caf=new A.F("+ taxa de servi\xe7o no passo seguinte",null,B.L,null,null,null,null,null,null,null)
D.acW=new A.dp(B.e3,null,null,D.caf,null)
D.ceF=new A.F("Reserva + extras",null,B.L,null,null,null,null,null,null,null)
D.ayT=new A.bH(1,B.ap,D.ceF,null)
D.cbE=new A.F("N\xe3o foi poss\xedvel juntar os extras. Segue sem eles.",null,null,null,null,null,null,null,null,null)
D.bYr=new A.bJ(D.cbE,null,null,null,null,null,null,null,null,null,null,null,null,B.S,!1,null,null,null,B.x,null)
D.ceg=new A.F("Sem extras",null,B.bN,null,null,null,null,null,null,null)})()};
(a=>{a["iQdnWhEvcfHNIu+IbIQTchw4IsE="]=a.current})($__dart_deferred_initializers__);