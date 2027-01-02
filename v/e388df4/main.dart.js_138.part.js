((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dJi(d,e){var x,w
if(y.u.b(d))return d
x=A.d9I(y.l.a(b.G.Error),"Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+A.p(d),y.h)
if(y.k.b(d))A.ah("Attempting to box non-Dart object.")
w={}
w[$.dp0()]=d
x.error=w
x.stack=e.k(0)
return x},
dwa(d){return new b.G.Promise(A.a_k(new B.b9d(d)))},
b9d:function b9d(d){this.a=d},
b9b:function b9b(d){this.a=d},
b9c:function b9c(d){this.a=d},
IE:function IE(d,e){this.a=d
this.b=e},
Ry:function Ry(d,e){this.a=d
this.b=e},
dfT(){var x=y.C
x=new B.cFl(A.F(x,y.w),A.F(x,y.h))
x.aSs()
return x},
cFl:function cFl(d,e){this.a=d
this.b=e},
cFm:function cFm(d){this.a=d},
cFn:function cFn(d){this.a=d},
cFp:function cFp(d){this.a=d},
cFo:function cFo(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[179],B)
C=c[406]
B.IE.prototype={
J(){return"CardPart."+this.b}}
B.Ry.prototype={}
B.cFl.prototype={
aSs(){var x,w,v,u,t,s,r,q,p=b.G.tchinPay
if(p==null)return
x=$.di_
$.di_=x+1
for(w=this.a,v=this.b,u=x,t=0;t<3;++t){s=C.bCm[t]
r=p.createHost()
q="tchin-card-"+s.b+"-"+u
$.amO()
$.wG().BY(q,new B.cFm(r),!0)
w.j(0,s,q)
v.j(0,s,r)}},
a8Q(d){var x=this.a.h(0,d)
return x==null?D.a7:A.bcA(null,D.yl,x)},
Z2(d,e){return this.bA3(d,e)},
bA3(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$Z2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:r=b.G.tchinPay
if(r==null)throw A.q(A.aI("stripe_unavailable"))
u=v.b
t=u.h(0,C.BB)
t.toString
s=u.h(0,C.BC)
s.toString
u=u.h(0,C.BD)
u.toString
x=2
return A.d(A.fE(r.mountCard(d,{number:t,expiry:s,cvc:u},A.ii(new B.cFn(e))),y.w),$async$Z2)
case 2:return A.l(null,w)}})
return A.m($async$Z2,w)},
WR(d){return this.bqH(d)},
bqH(d){var x=0,w=A.n(y.y),v,u,t,s,r
var $async$WR=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:t=b.G.tchinPay
if(t==null){v=A.R(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=d==null?"":d
s=y.y
r=D.bo
x=3
return A.d(A.fE(t.cardMethod(u),y.w),$async$WR)
case 3:v=s.a(r.j6(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$WR,w)},
Zy(d,e,f){return this.bC9(d,e,f)},
bC9(d,e,f){var x=0,w=A.n(y.y),v,u,t,s,r,q
var $async$Zy=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:s=b.G.tchinPay
if(s==null){v=A.R(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=e==null?"":e
t=f==null?"":f
r=y.y
q=D.bo
x=3
return A.d(A.fE(s.payCard(d,u,t),y.w),$async$Zy)
case 3:v=r.a(q.j6(0,h,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Zy,w)},
Pg(d,e,f){return this.bFM(d,e,f)},
bFM(d,e,f){var x=0,w=A.n(y.w),v,u=2,t=[],s,r,q,p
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
s=D.bo
x=3
return A.d(A.fE(u.payWallet(A.d2l(new B.cFp(d))),y.w),$async$OB)
case 3:v=t.a(s.j6(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$OB,w)},
m(){var x=b.G.tchinPay
return x==null?null:x.unmount()}}
var z=a.updateTypes([])
B.b9d.prototype={
$2(d,e){this.a.cI(new B.b9b(d),new B.b9c(e),y.q)},
$S:488}
B.b9b.prototype={
$1(d){var x=this.a
x.call(x,d)
return d},
$S:170}
B.b9c.prototype={
$2(d,e){var x=B.dJi(d,e),w=this.a
w.call(w,x)
return x},
$S:1305}
B.cFm.prototype={
$1(d){return this.a},
$S:200}
B.cFn.prototype={
$1(d){var x=y.y.a(D.bo.j6(0,d,null)),w=J.a7(x),v=J.o(w.h(x,"complete"),!0)
w=A.x(w.h(x,"error"))
if(w==null)w=""
this.a.$1(new B.Ry(v,w))},
$S:126}
B.cFp.prototype={
$0(){return B.dwa(this.a.$0().b8(new B.cFo(),y.w))},
$S:183}
B.cFo.prototype={
$1(d){return d==null?"":d},
$S:351};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.cN,[B.b9d,B.b9c])
x(A.bE,[B.b9b,B.cFm,B.cFn,B.cFo])
w(B.IE,A.ft)
x(A.O,[B.Ry,B.cFl])
w(B.cFp,A.bU)})()
var y=(function rtii(){var x=A.C
return{C:x("IE"),u:x("b8"),h:x("aE"),l:x("lg"),k:x("a2"),y:x("a4<c,@>"),w:x("c"),b:x("@"),q:x("O?"),v:x("~")}})();(function constants(){var x=a.makeConstList
C.BB=new B.IE(0,"number")
C.BC=new B.IE(1,"expiry")
C.BD=new B.IE(2,"cvc")
C.bCm=x([C.BB,C.BC,C.BD],A.C("r<IE>"))})();(function staticFields(){$.di_=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_p","dp0",()=>Symbol("jsBoxedDartObjectProperty"))})()};
(a=>{a["bCE6qJI+IH9Lq91RisFrThG3ghs="]=a.current})($__dart_deferred_initializers__);