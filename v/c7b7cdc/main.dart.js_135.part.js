((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
e3y(d,e){var x,w
if(y.u.b(d))return d
x=A.dtA(y.l.a(b.G.Error),"Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+A.o(d),y.h)
if(y.k.b(d))A.af("Attempting to box non-Dart object.")
w={}
w[$.dJC()]=d
x.error=w
x.stack=e.k(0)
return x},
dQX(d){return new b.G.Promise(A.a2_(new B.bfW(d)))},
bfW:function bfW(d){this.a=d},
bfU:function bfU(d){this.a=d},
bfV:function bfV(d){this.a=d},
Kr:function Kr(d,e){this.a=d
this.b=e},
TQ:function TQ(d,e){this.a=d
this.b=e},
dzX(){var x=y.C
x=new B.cWB(A.J(x,y.w),A.J(x,y.h))
x.aXS()
return x},
cWB:function cWB(d,e){this.a=d
this.b=e},
cWC:function cWC(d){this.a=d},
cWD:function cWD(d){this.a=d},
cWF:function cWF(d){this.a=d},
cWE:function cWE(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[213],B)
C=c[474]
B.Kr.prototype={
J(){return"CardPart."+this.b}}
B.TQ.prototype={}
B.cWB.prototype={
aXS(){var x,w,v,u,t,s,r,q,p=b.G.tchinPay
if(p==null)return
x=$.dCa
$.dCa=x+1
for(w=this.a,v=this.b,u=x,t=0;t<3;++t){s=C.bFG[t]
r=p.createHost()
q="tchin-card-"+s.b+"-"+u
$.arb()
$.xV().CX(q,new B.cWC(r),!0)
w.j(0,s,q)
v.j(0,s,r)}},
abS(d){var x=this.a.h(0,d)
return x==null?D.ae:A.bjw(null,D.zD,x)},
a0r(d,e){return this.bIN(d,e)},
bIN(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$a0r=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:r=b.G.tchinPay
if(r==null)throw A.t(A.aI("stripe_unavailable"))
u=v.b
t=u.h(0,C.CR)
t.toString
s=u.h(0,C.CS)
s.toString
u=u.h(0,C.CT)
u.toString
x=2
return A.d(A.fU(r.mountCard(d,{number:t,expiry:s,cvc:u},A.ii(new B.cWD(e))),y.w),$async$a0r)
case 2:return A.l(null,w)}})
return A.m($async$a0r,w)},
Zb(d){return this.bzd(d)},
bzd(d){var x=0,w=A.n(y.y),v,u,t,s,r
var $async$Zb=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:t=b.G.tchinPay
if(t==null){v=A.U(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=d==null?"":d
s=y.y
r=D.bo
x=3
return A.d(A.fU(t.cardMethod(u),y.w),$async$Zb)
case 3:v=s.a(r.iV(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Zb,w)},
a0X(d,e,f){return this.bKX(d,e,f)},
bKX(d,e,f){var x=0,w=A.n(y.y),v,u,t,s,r,q
var $async$a0X=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:s=b.G.tchinPay
if(s==null){v=A.U(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=e==null?"":e
t=f==null?"":f
r=y.y
q=D.bo
x=3
return A.d(A.fU(s.payCard(d,u,t),y.w),$async$a0X)
case 3:v=r.a(q.iV(0,h,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$a0X,w)},
R4(d,e,f){return this.bOJ(d,e,f)},
bOJ(d,e,f){var x=0,w=A.n(y.w),v,u=2,t=[],s,r,q,p
var $async$R4=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:q=b.G.tchinPay
if(q==null){v=""
x=1
break}u=4
x=7
return A.d(A.fU(q.wallet(d,e,f),y.w),$async$R4)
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
return A.m($async$R4,w)},
Qs(d){var x=0,w=A.n(y.y),v,u,t,s
var $async$Qs=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=b.G.tchinPay
if(u==null){v=A.U(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}t=y.y
s=D.bo
x=3
return A.d(A.fU(u.payWallet(A.dlC(new B.cWF(d))),y.w),$async$Qs)
case 3:v=t.a(s.iV(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Qs,w)},
q(){var x=b.G.tchinPay
return x==null?null:x.unmount()}}
var z=a.updateTypes([])
B.bfW.prototype={
$2(d,e){this.a.cR(new B.bfU(d),new B.bfV(e),y.q)},
$S:472}
B.bfU.prototype={
$1(d){var x=this.a
x.call(x,d)
return d},
$S:171}
B.bfV.prototype={
$2(d,e){var x=B.e3y(d,e),w=this.a
w.call(w,x)
return x},
$S:1324}
B.cWC.prototype={
$1(d){return this.a},
$S:174}
B.cWD.prototype={
$1(d){var x=y.y.a(D.bo.iV(0,d,null)),w=J.a7(x),v=J.r(w.h(x,"complete"),!0)
w=A.y(w.h(x,"error"))
if(w==null)w=""
this.a.$1(new B.TQ(v,w))},
$S:101}
B.cWF.prototype={
$0(){return B.dQX(this.a.$0().b4(new B.cWE(),y.w))},
$S:175}
B.cWE.prototype={
$1(d){return d==null?"":d},
$S:421};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.ci,[B.bfW,B.bfV])
x(A.bs,[B.bfU,B.cWC,B.cWD,B.cWE])
w(B.Kr,A.fe)
x(A.P,[B.TQ,B.cWB])
w(B.cWF,A.bN)})()
var y=(function rtii(){var x=A.B
return{C:x("Kr"),u:x("bf"),h:x("aF"),l:x("lL"),k:x("a4"),y:x("a2<c,@>"),w:x("c"),b:x("@"),q:x("P?"),v:x("~")}})();(function constants(){var x=a.makeConstList
C.CR=new B.Kr(0,"number")
C.CS=new B.Kr(1,"expiry")
C.CT=new B.Kr(2,"cvc")
C.bFG=x([C.CR,C.CS,C.CT],A.B("p<Kr>"))})();(function staticFields(){$.dCa=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"elp","dJC",()=>Symbol("jsBoxedDartObjectProperty"))})()};
(a=>{a["i2Me6pRWu1Pz3DbMxZb3/MQzaec="]=a.current})($__dart_deferred_initializers__);