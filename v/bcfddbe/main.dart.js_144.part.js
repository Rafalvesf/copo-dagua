((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dFO(d,e){var x,w
if(y.u.b(d))return d
x=A.d6w(y.l.a(b.G.Error),"Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+A.p(d),y.h)
if(y.k.b(d))A.ah("Attempting to box non-Dart object.")
w={}
w[$.dlE()]=d
x.error=w
x.stack=e.k(0)
return x},
dsH(d){return new b.G.Promise(A.ZZ(new B.b8m(d)))},
b8m:function b8m(d){this.a=d},
b8k:function b8k(d){this.a=d},
b8l:function b8l(d){this.a=d},
Iw:function Iw(d,e){this.a=d
this.b=e},
Rn:function Rn(d,e){this.a=d
this.b=e},
dcD(){var x=y.C
x=new B.cCw(A.E(x,y.w),A.E(x,y.h))
x.aQX()
return x},
cCw:function cCw(d,e){this.a=d
this.b=e},
cCx:function cCx(d){this.a=d},
cCy:function cCy(d){this.a=d},
cCA:function cCA(d){this.a=d},
cCz:function cCz(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[178],B)
C=c[415]
B.Iw.prototype={
I(){return"CardPart."+this.b}}
B.Rn.prototype={}
B.cCw.prototype={
aQX(){var x,w,v,u,t,s,r,q,p=b.G.tchinPay
if(p==null)return
x=$.deF
$.deF=x+1
for(w=this.a,v=this.b,u=x,t=0;t<3;++t){s=C.bB1[t]
r=p.createHost()
q="tchin-card-"+s.b+"-"+u
$.am9()
$.ww().Bz(q,new B.cCx(r),!0)
w.j(0,s,q)
v.j(0,s,r)}},
a7U(d){var x=this.a.h(0,d)
return x==null?D.a9:A.bbJ(null,D.yd,x)},
Yg(d,e){return this.bxU(d,e)},
bxU(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$Yg=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:r=b.G.tchinPay
if(r==null)throw A.q(A.aI("stripe_unavailable"))
u=v.b
t=u.h(0,C.Bk)
t.toString
s=u.h(0,C.Bl)
s.toString
u=u.h(0,C.Bm)
u.toString
x=2
return A.d(A.fC(r.mountCard(d,{number:t,expiry:s,cvc:u},A.ig(new B.cCy(e))),y.w),$async$Yg)
case 2:return A.l(null,w)}})
return A.m($async$Yg,w)},
W5(d){return this.boG(d)},
boG(d){var x=0,w=A.n(y.y),v,u,t,s,r
var $async$W5=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:t=b.G.tchinPay
if(t==null){v=A.S(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=d==null?"":d
s=y.y
r=D.bn
x=3
return A.d(A.fC(t.cardMethod(u),y.w),$async$W5)
case 3:v=s.a(r.j6(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$W5,w)},
YP(d,e,f){return this.bzV(d,e,f)},
bzV(d,e,f){var x=0,w=A.n(y.y),v,u,t,s,r,q
var $async$YP=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:s=b.G.tchinPay
if(s==null){v=A.S(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=e==null?"":e
t=f==null?"":f
r=y.y
q=D.bn
x=3
return A.d(A.fC(s.payCard(d,u,t),y.w),$async$YP)
case 3:v=r.a(q.j6(0,h,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$YP,w)},
OB(d,e,f){return this.bDy(d,e,f)},
bDy(d,e,f){var x=0,w=A.n(y.w),v,u=2,t=[],s,r,q,p
var $async$OB=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:q=b.G.tchinPay
if(q==null){v=""
x=1
break}u=4
x=7
return A.d(A.fC(q.wallet(d,e,f),y.w),$async$OB)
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
return A.m($async$OB,w)},
NV(d){var x=0,w=A.n(y.y),v,u,t,s
var $async$NV=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=b.G.tchinPay
if(u==null){v=A.S(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}t=y.y
s=D.bn
x=3
return A.d(A.fC(u.payWallet(A.d_2(new B.cCA(d))),y.w),$async$NV)
case 3:v=t.a(s.j6(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$NV,w)},
m(){var x=b.G.tchinPay
return x==null?null:x.unmount()}}
var z=a.updateTypes([])
B.b8m.prototype={
$2(d,e){this.a.cC(new B.b8k(d),new B.b8l(e),y.q)},
$S:314}
B.b8k.prototype={
$1(d){var x=this.a
x.call(x,d)
return d},
$S:182}
B.b8l.prototype={
$2(d,e){var x=B.dFO(d,e),w=this.a
w.call(w,x)
return x},
$S:1290}
B.cCx.prototype={
$1(d){return this.a},
$S:186}
B.cCy.prototype={
$1(d){var x=y.y.a(D.bn.j6(0,d,null)),w=J.a6(x),v=J.o(w.h(x,"complete"),!0)
w=A.w(w.h(x,"error"))
if(w==null)w=""
this.a.$1(new B.Rn(v,w))},
$S:119}
B.cCA.prototype={
$0(){return B.dsH(this.a.$0().b6(new B.cCz(),y.w))},
$S:193}
B.cCz.prototype={
$1(d){return d==null?"":d},
$S:454};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.cJ,[B.b8m,B.b8l])
x(A.bx,[B.b8k,B.cCx,B.cCy,B.cCz])
w(B.Iw,A.fi)
x(A.M,[B.Rn,B.cCw])
w(B.cCA,A.bS)})()
var y=(function rtii(){var x=A.C
return{C:x("Iw"),u:x("b7"),h:x("aC"),l:x("lb"),k:x("a_"),y:x("a4<c,@>"),w:x("c"),b:x("@"),q:x("M?"),v:x("~")}})();(function constants(){var x=a.makeConstList
C.Bk=new B.Iw(0,"number")
C.Bl=new B.Iw(1,"expiry")
C.Bm=new B.Iw(2,"cvc")
C.bB1=x([C.Bk,C.Bl,C.Bm],A.C("r<Iw>"))})();(function staticFields(){$.deF=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dWJ","dlE",()=>Symbol("jsBoxedDartObjectProperty"))})()};
(a=>{a["I8axewROVpp8sSUEB66vugHOuK0="]=a.current})($__dart_deferred_initializers__);