((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dGq(d,e){var x,w
if(y.u.b(d))return d
x=A.d77(y.l.a(b.G.Error),"Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+A.p(d),y.h)
if(y.k.b(d))A.ak("Attempting to box non-Dart object.")
w={}
w[$.dmi()]=d
x.error=w
x.stack=e.k(0)
return x},
dtm(d){return new b.G.Promise(A.a_j(new B.b8U(d)))},
b8U:function b8U(d){this.a=d},
b8S:function b8S(d){this.a=d},
b8T:function b8T(d){this.a=d},
ID:function ID(d,e){this.a=d
this.b=e},
Ru:function Ru(d,e){this.a=d
this.b=e},
ddi(){var x=y.C
x=new B.cD8(A.F(x,y.w),A.F(x,y.h))
x.aRe()
return x},
cD8:function cD8(d,e){this.a=d
this.b=e},
cD9:function cD9(d){this.a=d},
cDa:function cDa(d){this.a=d},
cDc:function cDc(d){this.a=d},
cDb:function cDb(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[179],B)
C=c[421]
B.ID.prototype={
I(){return"CardPart."+this.b}}
B.Ru.prototype={}
B.cD8.prototype={
aRe(){var x,w,v,u,t,s,r,q,p=b.G.tchinPay
if(p==null)return
x=$.dfl
$.dfl=x+1
for(w=this.a,v=this.b,u=x,t=0;t<3;++t){s=C.bBI[t]
r=p.createHost()
q="tchin-card-"+s.b+"-"+u
$.amw()
$.wB().BE(q,new B.cD9(r),!0)
w.j(0,s,q)
v.j(0,s,r)}},
a88(d){var x=this.a.h(0,d)
return x==null?D.a7:A.bcg(null,D.yc,x)},
Ys(d,e){return this.byd(d,e)},
byd(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$Ys=A.j(function(f,g){if(f===1)return A.k(g,w)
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
return A.d(A.fG(r.mountCard(d,{number:t,expiry:s,cvc:u},A.ii(new B.cDa(e))),y.w),$async$Ys)
case 2:return A.l(null,w)}})
return A.m($async$Ys,w)},
Wf(d){return this.bp_(d)},
bp_(d){var x=0,w=A.n(y.y),v,u,t,s,r
var $async$Wf=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:t=b.G.tchinPay
if(t==null){v=A.S(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=d==null?"":d
s=y.y
r=D.bq
x=3
return A.d(A.fG(t.cardMethod(u),y.w),$async$Wf)
case 3:v=s.a(r.j7(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Wf,w)},
Z1(d,e,f){return this.bAd(d,e,f)},
bAd(d,e,f){var x=0,w=A.n(y.y),v,u,t,s,r,q
var $async$Z1=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:s=b.G.tchinPay
if(s==null){v=A.S(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=e==null?"":e
t=f==null?"":f
r=y.y
q=D.bq
x=3
return A.d(A.fG(s.payCard(d,u,t),y.w),$async$Z1)
case 3:v=r.a(q.j7(0,h,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Z1,w)},
OI(d,e,f){return this.bDR(d,e,f)},
bDR(d,e,f){var x=0,w=A.n(y.w),v,u=2,t=[],s,r,q,p
var $async$OI=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:q=b.G.tchinPay
if(q==null){v=""
x=1
break}u=4
x=7
return A.d(A.fG(q.wallet(d,e,f),y.w),$async$OI)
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
return A.m($async$OI,w)},
O1(d){var x=0,w=A.n(y.y),v,u,t,s
var $async$O1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=b.G.tchinPay
if(u==null){v=A.S(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}t=y.y
s=D.bq
x=3
return A.d(A.fG(u.payWallet(A.d_E(new B.cDc(d))),y.w),$async$O1)
case 3:v=t.a(s.j7(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$O1,w)},
m(){var x=b.G.tchinPay
return x==null?null:x.unmount()}}
var z=a.updateTypes([])
B.b8U.prototype={
$2(d,e){this.a.cH(new B.b8S(d),new B.b8T(e),y.q)},
$S:313}
B.b8S.prototype={
$1(d){var x=this.a
x.call(x,d)
return d},
$S:167}
B.b8T.prototype={
$2(d,e){var x=B.dGq(d,e),w=this.a
w.call(w,x)
return x},
$S:1287}
B.cD9.prototype={
$1(d){return this.a},
$S:175}
B.cDa.prototype={
$1(d){var x=y.y.a(D.bq.j7(0,d,null)),w=J.a6(x),v=J.o(w.h(x,"complete"),!0)
w=A.w(w.h(x,"error"))
if(w==null)w=""
this.a.$1(new B.Ru(v,w))},
$S:110}
B.cDc.prototype={
$0(){return B.dtm(this.a.$0().b6(new B.cDb(),y.w))},
$S:186}
B.cDb.prototype={
$1(d){return d==null?"":d},
$S:450};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.cJ,[B.b8U,B.b8T])
x(A.bx,[B.b8S,B.cD9,B.cDa,B.cDb])
w(B.ID,A.fn)
x(A.N,[B.Ru,B.cD8])
w(B.cDc,A.bQ)})()
var y=(function rtii(){var x=A.B
return{C:x("ID"),u:x("b7"),h:x("aC"),l:x("lg"),k:x("a0"),y:x("a4<c,@>"),w:x("c"),b:x("@"),q:x("N?"),v:x("~")}})();(function constants(){var x=a.makeConstList
C.Bq=new B.ID(0,"number")
C.Br=new B.ID(1,"expiry")
C.Bs=new B.ID(2,"cvc")
C.bBI=x([C.Bq,C.Br,C.Bs],A.B("r<ID>"))})();(function staticFields(){$.dfl=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dXj","dmi",()=>Symbol("jsBoxedDartObjectProperty"))})()};
(a=>{a["pC3QttPxqwjrkg9kAzrFkbqaGRQ="]=a.current})($__dart_deferred_initializers__);