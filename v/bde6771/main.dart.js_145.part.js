((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dGT(d,e){var x,w
if(y.u.b(d))return d
x=A.d7x(y.l.a(b.G.Error),"Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+A.p(d),y.h)
if(y.k.b(d))A.aj("Attempting to box non-Dart object.")
w={}
w[$.dmI()]=d
x.error=w
x.stack=e.k(0)
return x},
dtO(d){return new b.G.Promise(A.a_l(new B.b9_(d)))},
b9_:function b9_(d){this.a=d},
b8Y:function b8Y(d){this.a=d},
b8Z:function b8Z(d){this.a=d},
IH:function IH(d,e){this.a=d
this.b=e},
Rw:function Rw(d,e){this.a=d
this.b=e},
ddI(){var x=y.C
x=new B.cDu(A.F(x,y.w),A.F(x,y.h))
x.aRg()
return x},
cDu:function cDu(d,e){this.a=d
this.b=e},
cDv:function cDv(d){this.a=d},
cDw:function cDw(d){this.a=d},
cDy:function cDy(d){this.a=d},
cDx:function cDx(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[179],B)
C=c[422]
B.IH.prototype={
I(){return"CardPart."+this.b}}
B.Rw.prototype={}
B.cDu.prototype={
aRg(){var x,w,v,u,t,s,r,q,p=b.G.tchinPay
if(p==null)return
x=$.dfL
$.dfL=x+1
for(w=this.a,v=this.b,u=x,t=0;t<3;++t){s=C.bBZ[t]
r=p.createHost()
q="tchin-card-"+s.b+"-"+u
$.amz()
$.wD().BE(q,new B.cDv(r),!0)
w.j(0,s,q)
v.j(0,s,r)}},
a88(d){var x=this.a.h(0,d)
return x==null?D.a7:A.bcm(null,D.yc,x)},
Yr(d,e){return this.byh(d,e)},
byh(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$Yr=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:r=b.G.tchinPay
if(r==null)throw A.q(A.aJ("stripe_unavailable"))
u=v.b
t=u.h(0,C.Bq)
t.toString
s=u.h(0,C.Br)
s.toString
u=u.h(0,C.Bs)
u.toString
x=2
return A.d(A.fG(r.mountCard(d,{number:t,expiry:s,cvc:u},A.ij(new B.cDw(e))),y.w),$async$Yr)
case 2:return A.l(null,w)}})
return A.m($async$Yr,w)},
Wg(d){return this.bp1(d)},
bp1(d){var x=0,w=A.n(y.y),v,u,t,s,r
var $async$Wg=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:t=b.G.tchinPay
if(t==null){v=A.S(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=d==null?"":d
s=y.y
r=D.br
x=3
return A.d(A.fG(t.cardMethod(u),y.w),$async$Wg)
case 3:v=s.a(r.j7(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Wg,w)},
Z0(d,e,f){return this.bAh(d,e,f)},
bAh(d,e,f){var x=0,w=A.n(y.y),v,u,t,s,r,q
var $async$Z0=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:s=b.G.tchinPay
if(s==null){v=A.S(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=e==null?"":e
t=f==null?"":f
r=y.y
q=D.br
x=3
return A.d(A.fG(s.payCard(d,u,t),y.w),$async$Z0)
case 3:v=r.a(q.j7(0,h,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Z0,w)},
OJ(d,e,f){return this.bDV(d,e,f)},
bDV(d,e,f){var x=0,w=A.n(y.w),v,u=2,t=[],s,r,q,p
var $async$OJ=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:q=b.G.tchinPay
if(q==null){v=""
x=1
break}u=4
x=7
return A.d(A.fG(q.wallet(d,e,f),y.w),$async$OJ)
case 7:s=h
v=s
x=1
break
u=2
x=6
break
case 4:u=3
p=t.pop()
v=""
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$OJ,w)},
O2(d){var x=0,w=A.n(y.y),v,u,t,s
var $async$O2=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=b.G.tchinPay
if(u==null){v=A.S(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}t=y.y
s=D.br
x=3
return A.d(A.fG(u.payWallet(A.d04(new B.cDy(d))),y.w),$async$O2)
case 3:v=t.a(s.j7(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$O2,w)},
m(){var x=b.G.tchinPay
return x==null?null:x.unmount()}}
var z=a.updateTypes([])
B.b9_.prototype={
$2(d,e){this.a.cI(new B.b8Y(d),new B.b8Z(e),y.q)},
$S:313}
B.b8Y.prototype={
$1(d){var x=this.a
x.call(x,d)
return d},
$S:170}
B.b8Z.prototype={
$2(d,e){var x=B.dGT(d,e),w=this.a
w.call(w,x)
return x},
$S:1287}
B.cDv.prototype={
$1(d){return this.a},
$S:192}
B.cDw.prototype={
$1(d){var x=y.y.a(D.br.j7(0,d,null)),w=J.a6(x),v=J.o(w.h(x,"complete"),!0)
w=A.w(w.h(x,"error"))
if(w==null)w=""
this.a.$1(new B.Rw(v,w))},
$S:114}
B.cDy.prototype={
$0(){return B.dtO(this.a.$0().b6(new B.cDx(),y.w))},
$S:179}
B.cDx.prototype={
$1(d){return d==null?"":d},
$S:452};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.cJ,[B.b9_,B.b8Z])
x(A.by,[B.b8Y,B.cDv,B.cDw,B.cDx])
w(B.IH,A.fm)
x(A.N,[B.Rw,B.cDu])
w(B.cDy,A.bR)})()
var y=(function rtii(){var x=A.C
return{C:x("IH"),u:x("b7"),h:x("aC"),l:x("lf"),k:x("a1"),y:x("a4<c,@>"),w:x("c"),b:x("@"),q:x("N?"),v:x("~")}})();(function constants(){var x=a.makeConstList
C.Bq=new B.IH(0,"number")
C.Br=new B.IH(1,"expiry")
C.Bs=new B.IH(2,"cvc")
C.bBZ=x([C.Bq,C.Br,C.Bs],A.C("r<IH>"))})();(function staticFields(){$.dfL=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dXN","dmI",()=>Symbol("jsBoxedDartObjectProperty"))})()};
(a=>{a["EuvMFtMx8NUHfEyBUyVTphKXu+g="]=a.current})($__dart_deferred_initializers__);