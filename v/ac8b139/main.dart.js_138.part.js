((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dKb(d,e){var x,w
if(y.u.b(d))return d
x=A.daw(y.l.a(b.G.Error),"Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+A.p(d),y.h)
if(y.k.b(d))A.ah("Attempting to box non-Dart object.")
w={}
w[$.dpS()]=d
x.error=w
x.stack=e.k(0)
return x},
dx3(d){return new b.G.Promise(A.a_t(new B.b9w(d)))},
b9w:function b9w(d){this.a=d},
b9u:function b9u(d){this.a=d},
b9v:function b9v(d){this.a=d},
II:function II(d,e){this.a=d
this.b=e},
RD:function RD(d,e){this.a=d
this.b=e},
dgG(){var x=y.C
x=new B.cFX(A.F(x,y.w),A.F(x,y.h))
x.aSu()
return x},
cFX:function cFX(d,e){this.a=d
this.b=e},
cFY:function cFY(d){this.a=d},
cFZ:function cFZ(d){this.a=d},
cG0:function cG0(d){this.a=d},
cG_:function cG_(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[180],B)
C=c[407]
B.II.prototype={
J(){return"CardPart."+this.b}}
B.RD.prototype={}
B.cFX.prototype={
aSu(){var x,w,v,u,t,s,r,q,p=b.G.tchinPay
if(p==null)return
x=$.diO
$.diO=x+1
for(w=this.a,v=this.b,u=x,t=0;t<3;++t){s=C.bCr[t]
r=p.createHost()
q="tchin-card-"+s.b+"-"+u
$.an4()
$.wH().C_(q,new B.cFY(r),!0)
w.j(0,s,q)
v.j(0,s,r)}},
a8Q(d){var x=this.a.h(0,d)
return x==null?D.a9:A.bcT(null,D.yn,x)},
Z2(d,e){return this.bA5(d,e)},
bA5(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$Z2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:r=b.G.tchinPay
if(r==null)throw A.q(A.aI("stripe_unavailable"))
u=v.b
t=u.h(0,C.BD)
t.toString
s=u.h(0,C.BE)
s.toString
u=u.h(0,C.BF)
u.toString
x=2
return A.d(A.fE(r.mountCard(d,{number:t,expiry:s,cvc:u},A.i3(new B.cFZ(e))),y.w),$async$Z2)
case 2:return A.l(null,w)}})
return A.m($async$Z2,w)},
WR(d){return this.bqJ(d)},
bqJ(d){var x=0,w=A.n(y.y),v,u,t,s,r
var $async$WR=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:t=b.G.tchinPay
if(t==null){v=A.R(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=d==null?"":d
s=y.y
r=D.bl
x=3
return A.d(A.fE(t.cardMethod(u),y.w),$async$WR)
case 3:v=s.a(r.iJ(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$WR,w)},
Zy(d,e,f){return this.bCb(d,e,f)},
bCb(d,e,f){var x=0,w=A.n(y.y),v,u,t,s,r,q
var $async$Zy=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:s=b.G.tchinPay
if(s==null){v=A.R(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=e==null?"":e
t=f==null?"":f
r=y.y
q=D.bl
x=3
return A.d(A.fE(s.payCard(d,u,t),y.w),$async$Zy)
case 3:v=r.a(q.iJ(0,h,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Zy,w)},
Pg(d,e,f){return this.bFN(d,e,f)},
bFN(d,e,f){var x=0,w=A.n(y.w),v,u=2,t=[],s,r,q,p
var $async$Pg=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:q=b.G.tchinPay
if(q==null){v=""
x=1
break}u=4
x=7
return A.d(A.fE(q.wallet(d,e,f),y.w),$async$Pg)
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
return A.m($async$Pg,w)},
OB(d){var x=0,w=A.n(y.y),v,u,t,s
var $async$OB=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=b.G.tchinPay
if(u==null){v=A.R(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}t=y.y
s=D.bl
x=3
return A.d(A.fE(u.payWallet(A.d35(new B.cG0(d))),y.w),$async$OB)
case 3:v=t.a(s.iJ(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$OB,w)},
m(){var x=b.G.tchinPay
return x==null?null:x.unmount()}}
var z=a.updateTypes([])
B.b9w.prototype={
$2(d,e){this.a.cI(new B.b9u(d),new B.b9v(e),y.q)},
$S:320}
B.b9u.prototype={
$1(d){var x=this.a
x.call(x,d)
return d},
$S:194}
B.b9v.prototype={
$2(d,e){var x=B.dKb(d,e),w=this.a
w.call(w,x)
return x},
$S:1307}
B.cFY.prototype={
$1(d){return this.a},
$S:192}
B.cFZ.prototype={
$1(d){var x=y.y.a(D.bl.iJ(0,d,null)),w=J.a7(x),v=J.o(w.h(x,"complete"),!0)
w=A.x(w.h(x,"error"))
if(w==null)w=""
this.a.$1(new B.RD(v,w))},
$S:117}
B.cG0.prototype={
$0(){return B.dx3(this.a.$0().b8(new B.cG_(),y.w))},
$S:201}
B.cG_.prototype={
$1(d){return d==null?"":d},
$S:462};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.cN,[B.b9w,B.b9v])
x(A.bF,[B.b9u,B.cFY,B.cFZ,B.cG_])
w(B.II,A.fu)
x(A.P,[B.RD,B.cFX])
w(B.cG0,A.bU)})()
var y=(function rtii(){var x=A.C
return{C:x("II"),u:x("b9"),h:x("aE"),l:x("li"),k:x("a2"),y:x("a4<c,@>"),w:x("c"),b:x("@"),q:x("P?"),v:x("~")}})();(function constants(){var x=a.makeConstList
C.BD=new B.II(0,"number")
C.BE=new B.II(1,"expiry")
C.BF=new B.II(2,"cvc")
C.bCr=x([C.BD,C.BE,C.BF],A.C("r<II>"))})();(function staticFields(){$.diO=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0n","dpS",()=>Symbol("jsBoxedDartObjectProperty"))})()};
(a=>{a["RNat/iKZHZAjYgYG16nBXUNmUaE="]=a.current})($__dart_deferred_initializers__);