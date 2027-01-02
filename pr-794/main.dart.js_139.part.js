((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dxD(d,e){var x,w
if(y.u.b(d))return d
x=A.d0t(y.l.a(b.G.Error),"Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+A.o(d),y.h)
if(y.k.b(d))A.ai("Attempting to box non-Dart object.")
w={}
w[$.deE()]=d
x.error=w
x.stack=e.j(0)
return x},
dln(d){return new b.G.Promise(A.aju(new B.b4L(d)))},
b4L:function b4L(d){this.a=d},
b4J:function b4J(d){this.a=d},
b4K:function b4K(d){this.a=d},
HI:function HI(d,e){this.a=d
this.b=e},
Qd:function Qd(d,e){this.a=d
this.b=e},
d67(){var x=y.C
x=new B.cx9(A.L(x,y.w),A.L(x,y.h))
x.aPq()
return x},
cx9:function cx9(d,e){this.a=d
this.b=e},
cxa:function cxa(d){this.a=d},
cxb:function cxb(d){this.a=d},
cxd:function cxd(d){this.a=d},
cxc:function cxc(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[179],B)
C=c[404]
B.HI.prototype={
K(){return"CardPart."+this.b}}
B.Qd.prototype={}
B.cx9.prototype={
aPq(){var x,w,v,u,t,s,r,q,p=b.G.tchinPay
if(p==null)return
x=$.d88
$.d88=x+1
for(w=this.a,v=this.b,u=x,t=0;t<3;++t){s=C.bAN[t]
r=p.createHost()
q="tchin-card-"+s.b+"-"+u
$.akJ()
$.vZ().B7(q,new B.cxa(r),!0)
w.k(0,s,q)
v.k(0,s,r)}},
a77(d){var x=this.a.h(0,d)
return x==null?D.aa:A.b84(null,D.xT,x)},
XH(d,e){return this.bvy(d,e)},
bvy(d,e){var x=0,w=A.m(y.v),v=this,u,t,s,r
var $async$XH=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:r=b.G.tchinPay
if(r==null)throw A.p(A.aJ("stripe_unavailable"))
u=v.b
t=u.h(0,C.B7)
t.toString
s=u.h(0,C.B8)
s.toString
u=u.h(0,C.B9)
u.toString
x=2
return A.d(A.fA(r.mountCard(d,{number:t,expiry:s,cvc:u},A.ie(new B.cxb(e))),y.w),$async$XH)
case 2:return A.k(null,w)}})
return A.l($async$XH,w)},
VA(d){return this.bmo(d)},
bmo(d){var x=0,w=A.m(y.y),v,u,t,s,r
var $async$VA=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:t=b.G.tchinPay
if(t==null){v=A.T(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=d==null?"":d
s=y.y
r=D.bq
x=3
return A.d(A.fA(t.cardMethod(u),y.w),$async$VA)
case 3:v=s.a(r.jp(0,f,null))
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$VA,w)},
Yb(d,e,f){return this.bxE(d,e,f)},
bxE(d,e,f){var x=0,w=A.m(y.y),v,u,t,s,r,q
var $async$Yb=A.i(function(g,h){if(g===1)return A.j(h,w)
for(;;)switch(x){case 0:s=b.G.tchinPay
if(s==null){v=A.T(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=e==null?"":e
t=f==null?"":f
r=y.y
q=D.bq
x=3
return A.d(A.fA(s.payCard(d,u,t),y.w),$async$Yb)
case 3:v=r.a(q.jp(0,h,null))
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$Yb,w)},
O7(d,e,f){return this.bB2(d,e,f)},
bB2(d,e,f){var x=0,w=A.m(y.w),v,u=2,t=[],s,r,q,p
var $async$O7=A.i(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:q=b.G.tchinPay
if(q==null){v=""
x=1
break}u=4
x=7
return A.d(A.fA(q.wallet(d,e,f),y.w),$async$O7)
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
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$O7,w)},
Ns(d){var x=0,w=A.m(y.y),v,u,t,s
var $async$Ns=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=b.G.tchinPay
if(u==null){v=A.T(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}t=y.y
s=D.bq
x=3
return A.d(A.fA(u.payWallet(A.cUf(new B.cxd(d))),y.w),$async$Ns)
case 3:v=t.a(s.jp(0,f,null))
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$Ns,w)},
m(){var x=b.G.tchinPay
return x==null?null:x.unmount()}}
var z=a.updateTypes([])
B.b4L.prototype={
$2(d,e){this.a.cM(new B.b4J(d),new B.b4K(e),y.q)},
$S:309}
B.b4J.prototype={
$1(d){var x=this.a
x.call(x,d)
return d},
$S:258}
B.b4K.prototype={
$2(d,e){var x=B.dxD(d,e),w=this.a
w.call(w,x)
return x},
$S:1227}
B.cxa.prototype={
$1(d){return this.a},
$S:177}
B.cxb.prototype={
$1(d){var x=y.y.a(D.bq.jp(0,d,null)),w=J.a4(x),v=J.n(w.h(x,"complete"),!0)
w=A.x(w.h(x,"error"))
if(w==null)w=""
this.a.$1(new B.Qd(v,w))},
$S:109}
B.cxd.prototype={
$0(){return B.dln(this.a.$0().bc(new B.cxc(),y.w))},
$S:190}
B.cxc.prototype={
$1(d){return d==null?"":d},
$S:444};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.cG,[B.b4L,B.b4K])
x(A.bA,[B.b4J,B.cxa,B.cxb,B.cxc])
w(B.HI,A.fj)
x(A.O,[B.Qd,B.cx9])
w(B.cxd,A.bW)})()
var y=(function rtii(){var x=A.A
return{C:x("HI"),u:x("bP"),h:x("aP"),l:x("l_"),k:x("R"),y:x("a5<c,@>"),w:x("c"),b:x("@"),q:x("O?"),v:x("~")}})();(function constants(){var x=a.makeConstList
C.B7=new B.HI(0,"number")
C.B8=new B.HI(1,"expiry")
C.B9=new B.HI(2,"cvc")
C.bAN=x([C.B7,C.B8,C.B9],A.A("q<HI>"))})();(function staticFields(){$.d88=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dNV","deE",()=>Symbol("jsBoxedDartObjectProperty"))})()};
(a=>{a["3fx6pWk+o6ETQ6aBIFFjNnRZm4c="]=a.current})($__dart_deferred_initializers__);