((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dHS(d,e){var x,w
if(y.u.b(d))return d
x=A.d8t(y.l.a(b.G.Error),"Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+A.p(d),y.h)
if(y.k.b(d))A.ah("Attempting to box non-Dart object.")
w={}
w[$.dnF()]=d
x.error=w
x.stack=e.k(0)
return x},
duJ(d){return new b.G.Promise(A.a_g(new B.b8T(d)))},
b8T:function b8T(d){this.a=d},
b8R:function b8R(d){this.a=d},
b8S:function b8S(d){this.a=d},
IE:function IE(d,e){this.a=d
this.b=e},
Rz:function Rz(d,e){this.a=d
this.b=e},
deE(){var x=y.C
x=new B.cEh(A.F(x,y.w),A.F(x,y.h))
x.aSi()
return x},
cEh:function cEh(d,e){this.a=d
this.b=e},
cEi:function cEi(d){this.a=d},
cEj:function cEj(d){this.a=d},
cEl:function cEl(d){this.a=d},
cEk:function cEk(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[179],B)
C=c[404]
B.IE.prototype={
I(){return"CardPart."+this.b}}
B.Rz.prototype={}
B.cEh.prototype={
aSi(){var x,w,v,u,t,s,r,q,p=b.G.tchinPay
if(p==null)return
x=$.dgG
$.dgG=x+1
for(w=this.a,v=this.b,u=x,t=0;t<3;++t){s=C.bBK[t]
r=p.createHost()
q="tchin-card-"+s.b+"-"+u
$.amA()
$.wx().BR(q,new B.cEi(r),!0)
w.j(0,s,q)
v.j(0,s,r)}},
a8N(d){var x=this.a.h(0,d)
return x==null?D.aa:A.bcf(null,D.yf,x)},
YZ(d,e){return this.bzQ(d,e)},
bzQ(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$YZ=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:r=b.G.tchinPay
if(r==null)throw A.q(A.aI("stripe_unavailable"))
u=v.b
t=u.h(0,C.Bu)
t.toString
s=u.h(0,C.Bv)
s.toString
u=u.h(0,C.Bw)
u.toString
x=2
return A.d(A.fE(r.mountCard(d,{number:t,expiry:s,cvc:u},A.ig(new B.cEj(e))),y.w),$async$YZ)
case 2:return A.l(null,w)}})
return A.m($async$YZ,w)},
WM(d){return this.bqu(d)},
bqu(d){var x=0,w=A.n(y.y),v,u,t,s,r
var $async$WM=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:t=b.G.tchinPay
if(t==null){v=A.R(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=d==null?"":d
s=y.y
r=D.bn
x=3
return A.d(A.fE(t.cardMethod(u),y.w),$async$WM)
case 3:v=s.a(r.j8(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$WM,w)},
Zu(d,e,f){return this.bBW(d,e,f)},
bBW(d,e,f){var x=0,w=A.n(y.y),v,u,t,s,r,q
var $async$Zu=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:s=b.G.tchinPay
if(s==null){v=A.R(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=e==null?"":e
t=f==null?"":f
r=y.y
q=D.bn
x=3
return A.d(A.fE(s.payCard(d,u,t),y.w),$async$Zu)
case 3:v=r.a(q.j8(0,h,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Zu,w)},
Pa(d,e,f){return this.bFz(d,e,f)},
bFz(d,e,f){var x=0,w=A.n(y.w),v,u=2,t=[],s,r,q,p
var $async$Pa=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:q=b.G.tchinPay
if(q==null){v=""
x=1
break}u=4
x=7
return A.d(A.fE(q.wallet(d,e,f),y.w),$async$Pa)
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
return A.m($async$Pa,w)},
Ov(d){var x=0,w=A.n(y.y),v,u,t,s
var $async$Ov=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=b.G.tchinPay
if(u==null){v=A.R(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}t=y.y
s=D.bn
x=3
return A.d(A.fE(u.payWallet(A.d12(new B.cEl(d))),y.w),$async$Ov)
case 3:v=t.a(s.j8(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Ov,w)},
m(){var x=b.G.tchinPay
return x==null?null:x.unmount()}}
var z=a.updateTypes([])
B.b8T.prototype={
$2(d,e){this.a.cH(new B.b8R(d),new B.b8S(e),y.q)},
$S:468}
B.b8R.prototype={
$1(d){var x=this.a
x.call(x,d)
return d},
$S:186}
B.b8S.prototype={
$2(d,e){var x=B.dHS(d,e),w=this.a
w.call(w,x)
return x},
$S:1302}
B.cEi.prototype={
$1(d){return this.a},
$S:182}
B.cEj.prototype={
$1(d){var x=y.y.a(D.bn.j8(0,d,null)),w=J.a6(x),v=J.o(w.h(x,"complete"),!0)
w=A.y(w.h(x,"error"))
if(w==null)w=""
this.a.$1(new B.Rz(v,w))},
$S:119}
B.cEl.prototype={
$0(){return B.duJ(this.a.$0().b8(new B.cEk(),y.w))},
$S:196}
B.cEk.prototype={
$1(d){return d==null?"":d},
$S:410};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.cM,[B.b8T,B.b8S])
x(A.bE,[B.b8R,B.cEi,B.cEj,B.cEk])
w(B.IE,A.fs)
x(A.N,[B.Rz,B.cEh])
w(B.cEl,A.bY)})()
var y=(function rtii(){var x=A.C
return{C:x("IE"),u:x("b9"),h:x("aE"),l:x("le"),k:x("a1"),y:x("a4<c,@>"),w:x("c"),b:x("@"),q:x("N?"),v:x("~")}})();(function constants(){var x=a.makeConstList
C.Bu=new B.IE(0,"number")
C.Bv=new B.IE(1,"expiry")
C.Bw=new B.IE(2,"cvc")
C.bBK=x([C.Bu,C.Bv,C.Bw],A.C("r<IE>"))})();(function staticFields(){$.dgG=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dYS","dnF",()=>Symbol("jsBoxedDartObjectProperty"))})()};
(a=>{a["hmhs4Bes6oNmrohJ8vCHA4I5Qzk="]=a.current})($__dart_deferred_initializers__);