((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
e3L(d,e){var x,w
if(y.u.b(d))return d
x=A.dtL(y.l.a(b.G.Error),"Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+A.o(d),y.h)
if(y.k.b(d))A.af("Attempting to box non-Dart object.")
w={}
w[$.dJO()]=d
x.error=w
x.stack=e.k(0)
return x},
dR8(d){return new b.G.Promise(A.a1X(new B.bfR(d)))},
bfR:function bfR(d){this.a=d},
bfP:function bfP(d){this.a=d},
bfQ:function bfQ(d){this.a=d},
Kr:function Kr(d,e){this.a=d
this.b=e},
TP:function TP(d,e){this.a=d
this.b=e},
dA6(){var x=y.C
x=new B.cWI(A.J(x,y.w),A.J(x,y.h))
x.aXX()
return x},
cWI:function cWI(d,e){this.a=d
this.b=e},
cWJ:function cWJ(d){this.a=d},
cWK:function cWK(d){this.a=d},
cWM:function cWM(d){this.a=d},
cWL:function cWL(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[213],B)
C=c[475]
B.Kr.prototype={
J(){return"CardPart."+this.b}}
B.TP.prototype={}
B.cWI.prototype={
aXX(){var x,w,v,u,t,s,r,q,p=b.G.tchinPay
if(p==null)return
x=$.dCl
$.dCl=x+1
for(w=this.a,v=this.b,u=x,t=0;t<3;++t){s=C.bFH[t]
r=p.createHost()
q="tchin-card-"+s.b+"-"+u
$.ar7()
$.xW().CZ(q,new B.cWJ(r),!0)
w.j(0,s,q)
v.j(0,s,r)}},
abW(d){var x=this.a.h(0,d)
return x==null?D.ac:A.bjr(null,D.zE,x)},
a0q(d,e){return this.bJ0(d,e)},
bJ0(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$a0q=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:r=b.G.tchinPay
if(r==null)throw A.t(A.aJ("stripe_unavailable"))
u=v.b
t=u.h(0,C.CP)
t.toString
s=u.h(0,C.CQ)
s.toString
u=u.h(0,C.CR)
u.toString
x=2
return A.d(A.fW(r.mountCard(d,{number:t,expiry:s,cvc:u},A.ij(new B.cWK(e))),y.w),$async$a0q)
case 2:return A.l(null,w)}})
return A.m($async$a0q,w)},
Z9(d){return this.bzp(d)},
bzp(d){var x=0,w=A.n(y.y),v,u,t,s,r
var $async$Z9=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:t=b.G.tchinPay
if(t==null){v=A.U(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=d==null?"":d
s=y.y
r=D.bo
x=3
return A.d(A.fW(t.cardMethod(u),y.w),$async$Z9)
case 3:v=s.a(r.iV(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Z9,w)},
a0W(d,e,f){return this.bL9(d,e,f)},
bL9(d,e,f){var x=0,w=A.n(y.y),v,u,t,s,r,q
var $async$a0W=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:s=b.G.tchinPay
if(s==null){v=A.U(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=e==null?"":e
t=f==null?"":f
r=y.y
q=D.bo
x=3
return A.d(A.fW(s.payCard(d,u,t),y.w),$async$a0W)
case 3:v=r.a(q.iV(0,h,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$a0W,w)},
R3(d,e,f){return this.bOW(d,e,f)},
bOW(d,e,f){var x=0,w=A.n(y.w),v,u=2,t=[],s,r,q,p
var $async$R3=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:q=b.G.tchinPay
if(q==null){v=""
x=1
break}u=4
x=7
return A.d(A.fW(q.wallet(d,e,f),y.w),$async$R3)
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
return A.m($async$R3,w)},
Qq(d){var x=0,w=A.n(y.y),v,u,t,s
var $async$Qq=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=b.G.tchinPay
if(u==null){v=A.U(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}t=y.y
s=D.bo
x=3
return A.d(A.fW(u.payWallet(A.dlF(new B.cWM(d))),y.w),$async$Qq)
case 3:v=t.a(s.iV(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Qq,w)},
q(){var x=b.G.tchinPay
return x==null?null:x.unmount()}}
var z=a.updateTypes([])
B.bfR.prototype={
$2(d,e){this.a.cS(new B.bfP(d),new B.bfQ(e),y.q)},
$S:539}
B.bfP.prototype={
$1(d){var x=this.a
x.call(x,d)
return d},
$S:171}
B.bfQ.prototype={
$2(d,e){var x=B.e3L(d,e),w=this.a
w.call(w,x)
return x},
$S:1328}
B.cWJ.prototype={
$1(d){return this.a},
$S:179}
B.cWK.prototype={
$1(d){var x=y.y.a(D.bo.iV(0,d,null)),w=J.a7(x),v=J.r(w.h(x,"complete"),!0)
w=A.y(w.h(x,"error"))
if(w==null)w=""
this.a.$1(new B.TP(v,w))},
$S:100}
B.cWM.prototype={
$0(){return B.dR8(this.a.$0().b4(new B.cWL(),y.w))},
$S:201}
B.cWL.prototype={
$1(d){return d==null?"":d},
$S:422};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.ck,[B.bfR,B.bfQ])
x(A.bs,[B.bfP,B.cWJ,B.cWK,B.cWL])
w(B.Kr,A.ff)
x(A.P,[B.TP,B.cWI])
w(B.cWM,A.bO)})()
var y=(function rtii(){var x=A.B
return{C:x("Kr"),u:x("bd"),h:x("aG"),l:x("lK"),k:x("a4"),y:x("a2<c,@>"),w:x("c"),b:x("@"),q:x("P?"),v:x("~")}})();(function constants(){var x=a.makeConstList
C.CP=new B.Kr(0,"number")
C.CQ=new B.Kr(1,"expiry")
C.CR=new B.Kr(2,"cvc")
C.bFH=x([C.CP,C.CQ,C.CR],A.B("p<Kr>"))})();(function staticFields(){$.dCl=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"elC","dJO",()=>Symbol("jsBoxedDartObjectProperty"))})()};
(a=>{a["TGNBVeJaBvGF2ojXd6F6K2kSYso="]=a.current})($__dart_deferred_initializers__);