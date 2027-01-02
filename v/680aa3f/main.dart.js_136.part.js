((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
e3l(d,e){var x,w
if(y.u.b(d))return d
x=A.dtn(y.l.a(b.G.Error),"Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+A.o(d),y.h)
if(y.k.b(d))A.af("Attempting to box non-Dart object.")
w={}
w[$.dJq()]=d
x.error=w
x.stack=e.k(0)
return x},
dQK(d){return new b.G.Promise(A.a1Y(new B.bfT(d)))},
bfT:function bfT(d){this.a=d},
bfR:function bfR(d){this.a=d},
bfS:function bfS(d){this.a=d},
Kq:function Kq(d,e){this.a=d
this.b=e},
TN:function TN(d,e){this.a=d
this.b=e},
dzL(){var x=y.C
x=new B.cWr(A.J(x,y.w),A.J(x,y.h))
x.aXR()
return x},
cWr:function cWr(d,e){this.a=d
this.b=e},
cWs:function cWs(d){this.a=d},
cWt:function cWt(d){this.a=d},
cWv:function cWv(d){this.a=d},
cWu:function cWu(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[213],B)
C=c[475]
B.Kq.prototype={
J(){return"CardPart."+this.b}}
B.TN.prototype={}
B.cWr.prototype={
aXR(){var x,w,v,u,t,s,r,q,p=b.G.tchinPay
if(p==null)return
x=$.dBZ
$.dBZ=x+1
for(w=this.a,v=this.b,u=x,t=0;t<3;++t){s=C.bFF[t]
r=p.createHost()
q="tchin-card-"+s.b+"-"+u
$.ar8()
$.xV().CX(q,new B.cWs(r),!0)
w.j(0,s,q)
v.j(0,s,r)}},
abS(d){var x=this.a.h(0,d)
return x==null?D.ae:A.bjr(null,D.zC,x)},
a0r(d,e){return this.bIM(d,e)},
bIM(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$a0r=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:r=b.G.tchinPay
if(r==null)throw A.t(A.aI("stripe_unavailable"))
u=v.b
t=u.h(0,C.CQ)
t.toString
s=u.h(0,C.CR)
s.toString
u=u.h(0,C.CS)
u.toString
x=2
return A.d(A.fU(r.mountCard(d,{number:t,expiry:s,cvc:u},A.ii(new B.cWt(e))),y.w),$async$a0r)
case 2:return A.l(null,w)}})
return A.m($async$a0r,w)},
Zb(d){return this.bzc(d)},
bzc(d){var x=0,w=A.n(y.y),v,u,t,s,r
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
a0X(d,e,f){return this.bKW(d,e,f)},
bKW(d,e,f){var x=0,w=A.n(y.y),v,u,t,s,r,q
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
R4(d,e,f){return this.bOI(d,e,f)},
bOI(d,e,f){var x=0,w=A.n(y.w),v,u=2,t=[],s,r,q,p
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
return A.d(A.fU(u.payWallet(A.dlq(new B.cWv(d))),y.w),$async$Qs)
case 3:v=t.a(s.iV(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Qs,w)},
q(){var x=b.G.tchinPay
return x==null?null:x.unmount()}}
var z=a.updateTypes([])
B.bfT.prototype={
$2(d,e){this.a.cR(new B.bfR(d),new B.bfS(e),y.q)},
$S:472}
B.bfR.prototype={
$1(d){var x=this.a
x.call(x,d)
return d},
$S:171}
B.bfS.prototype={
$2(d,e){var x=B.e3l(d,e),w=this.a
w.call(w,x)
return x},
$S:1323}
B.cWs.prototype={
$1(d){return this.a},
$S:174}
B.cWt.prototype={
$1(d){var x=y.y.a(D.bo.iV(0,d,null)),w=J.a7(x),v=J.q(w.h(x,"complete"),!0)
w=A.y(w.h(x,"error"))
if(w==null)w=""
this.a.$1(new B.TN(v,w))},
$S:101}
B.cWv.prototype={
$0(){return B.dQK(this.a.$0().b4(new B.cWu(),y.w))},
$S:175}
B.cWu.prototype={
$1(d){return d==null?"":d},
$S:421};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.ci,[B.bfT,B.bfS])
x(A.bs,[B.bfR,B.cWs,B.cWt,B.cWu])
w(B.Kq,A.fe)
x(A.P,[B.TN,B.cWr])
w(B.cWv,A.bN)})()
var y=(function rtii(){var x=A.B
return{C:x("Kq"),u:x("bf"),h:x("aF"),l:x("lL"),k:x("a4"),y:x("a2<c,@>"),w:x("c"),b:x("@"),q:x("P?"),v:x("~")}})();(function constants(){var x=a.makeConstList
C.CQ=new B.Kq(0,"number")
C.CR=new B.Kq(1,"expiry")
C.CS=new B.Kq(2,"cvc")
C.bFF=x([C.CQ,C.CR,C.CS],A.B("p<Kq>"))})();(function staticFields(){$.dBZ=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"elc","dJq",()=>Symbol("jsBoxedDartObjectProperty"))})()};
(a=>{a["ngJF8fTYgftRJCo6wMv21tmSX9I="]=a.current})($__dart_deferred_initializers__);