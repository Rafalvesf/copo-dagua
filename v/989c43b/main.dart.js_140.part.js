((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dFN(d,e){var x,w
if(y.u.b(d))return d
x=A.d6B(y.l.a(b.G.Error),"Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+A.p(d),y.h)
if(y.k.b(d))A.ak("Attempting to box non-Dart object.")
w={}
w[$.dlJ()]=d
x.error=w
x.stack=e.k(0)
return x},
dsL(d){return new b.G.Promise(A.a_b(new B.b8D(d)))},
b8D:function b8D(d){this.a=d},
b8B:function b8B(d){this.a=d},
b8C:function b8C(d){this.a=d},
Iw:function Iw(d,e){this.a=d
this.b=e},
Rp:function Rp(d,e){this.a=d
this.b=e},
dcJ(){var x=y.C
x=new B.cCJ(A.E(x,y.w),A.E(x,y.h))
x.aRa()
return x},
cCJ:function cCJ(d,e){this.a=d
this.b=e},
cCK:function cCK(d){this.a=d},
cCL:function cCL(d){this.a=d},
cCN:function cCN(d){this.a=d},
cCM:function cCM(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[180],B)
C=c[421]
B.Iw.prototype={
I(){return"CardPart."+this.b}}
B.Rp.prototype={}
B.cCJ.prototype={
aRa(){var x,w,v,u,t,s,r,q,p=b.G.tchinPay
if(p==null)return
x=$.deM
$.deM=x+1
for(w=this.a,v=this.b,u=x,t=0;t<3;++t){s=C.bB6[t]
r=p.createHost()
q="tchin-card-"+s.b+"-"+u
$.amp()
$.wD().BF(q,new B.cCK(r),!0)
w.j(0,s,q)
v.j(0,s,r)}},
a85(d){var x=this.a.h(0,d)
return x==null?D.a9:A.bc_(null,D.y8,x)},
Yp(d,e){return this.by6(d,e)},
by6(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$Yp=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:r=b.G.tchinPay
if(r==null)throw A.q(A.aJ("stripe_unavailable"))
u=v.b
t=u.h(0,C.Bi)
t.toString
s=u.h(0,C.Bj)
s.toString
u=u.h(0,C.Bk)
u.toString
x=2
return A.d(A.fF(r.mountCard(d,{number:t,expiry:s,cvc:u},A.ih(new B.cCL(e))),y.w),$async$Yp)
case 2:return A.l(null,w)}})
return A.m($async$Yp,w)},
Wb(d){return this.boU(d)},
boU(d){var x=0,w=A.n(y.y),v,u,t,s,r
var $async$Wb=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:t=b.G.tchinPay
if(t==null){v=A.R(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=d==null?"":d
s=y.y
r=D.bo
x=3
return A.d(A.fF(t.cardMethod(u),y.w),$async$Wb)
case 3:v=s.a(r.j8(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Wb,w)},
YZ(d,e,f){return this.bA6(d,e,f)},
bA6(d,e,f){var x=0,w=A.n(y.y),v,u,t,s,r,q
var $async$YZ=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:s=b.G.tchinPay
if(s==null){v=A.R(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=e==null?"":e
t=f==null?"":f
r=y.y
q=D.bo
x=3
return A.d(A.fF(s.payCard(d,u,t),y.w),$async$YZ)
case 3:v=r.a(q.j8(0,h,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$YZ,w)},
OH(d,e,f){return this.bDK(d,e,f)},
bDK(d,e,f){var x=0,w=A.n(y.w),v,u=2,t=[],s,r,q,p
var $async$OH=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:q=b.G.tchinPay
if(q==null){v=""
x=1
break}u=4
x=7
return A.d(A.fF(q.wallet(d,e,f),y.w),$async$OH)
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
return A.m($async$OH,w)},
O0(d){var x=0,w=A.n(y.y),v,u,t,s
var $async$O0=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=b.G.tchinPay
if(u==null){v=A.R(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}t=y.y
s=D.bo
x=3
return A.d(A.fF(u.payWallet(A.d_6(new B.cCN(d))),y.w),$async$O0)
case 3:v=t.a(s.j8(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$O0,w)},
m(){var x=b.G.tchinPay
return x==null?null:x.unmount()}}
var z=a.updateTypes([])
B.b8D.prototype={
$2(d,e){this.a.cG(new B.b8B(d),new B.b8C(e),y.q)},
$S:488}
B.b8B.prototype={
$1(d){var x=this.a
x.call(x,d)
return d},
$S:170}
B.b8C.prototype={
$2(d,e){var x=B.dFN(d,e),w=this.a
w.call(w,x)
return x},
$S:1280}
B.cCK.prototype={
$1(d){return this.a},
$S:173}
B.cCL.prototype={
$1(d){var x=y.y.a(D.bo.j8(0,d,null)),w=J.a6(x),v=J.o(w.h(x,"complete"),!0)
w=A.w(w.h(x,"error"))
if(w==null)w=""
this.a.$1(new B.Rp(v,w))},
$S:111}
B.cCN.prototype={
$0(){return B.dsL(this.a.$0().b6(new B.cCM(),y.w))},
$S:192}
B.cCM.prototype={
$1(d){return d==null?"":d},
$S:474};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.cJ,[B.b8D,B.b8C])
x(A.bt,[B.b8B,B.cCK,B.cCL,B.cCM])
w(B.Iw,A.fk)
x(A.M,[B.Rp,B.cCJ])
w(B.cCN,A.bU)})()
var y=(function rtii(){var x=A.B
return{C:x("Iw"),u:x("b7"),h:x("aB"),l:x("lg"),k:x("a_"),y:x("a4<c,@>"),w:x("c"),b:x("@"),q:x("M?"),v:x("~")}})();(function constants(){var x=a.makeConstList
C.Bi=new B.Iw(0,"number")
C.Bj=new B.Iw(1,"expiry")
C.Bk=new B.Iw(2,"cvc")
C.bB6=x([C.Bi,C.Bj,C.Bk],A.B("r<Iw>"))})();(function staticFields(){$.deM=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dWD","dlJ",()=>Symbol("jsBoxedDartObjectProperty"))})()};
(a=>{a["aYI+wtP29zisLkYIRaJbPiqoSY8="]=a.current})($__dart_deferred_initializers__);