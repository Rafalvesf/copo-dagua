((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dIl(d,e){var x,w
if(y.u.b(d))return d
x=A.d8S(y.l.a(b.G.Error),"Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+A.p(d),y.h)
if(y.k.b(d))A.ah("Attempting to box non-Dart object.")
w={}
w[$.do5()]=d
x.error=w
x.stack=e.k(0)
return x},
dvc(d){return new b.G.Promise(A.a_j(new B.b90(d)))},
b90:function b90(d){this.a=d},
b8Z:function b8Z(d){this.a=d},
b9_:function b9_(d){this.a=d},
IF:function IF(d,e){this.a=d
this.b=e},
RC:function RC(d,e){this.a=d
this.b=e},
df2(){var x=y.C
x=new B.cEF(A.F(x,y.w),A.F(x,y.h))
x.aSi()
return x},
cEF:function cEF(d,e){this.a=d
this.b=e},
cEG:function cEG(d){this.a=d},
cEH:function cEH(d){this.a=d},
cEJ:function cEJ(d){this.a=d},
cEI:function cEI(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[180],B)
C=c[406]
B.IF.prototype={
J(){return"CardPart."+this.b}}
B.RC.prototype={}
B.cEF.prototype={
aSi(){var x,w,v,u,t,s,r,q,p=b.G.tchinPay
if(p==null)return
x=$.dh5
$.dh5=x+1
for(w=this.a,v=this.b,u=x,t=0;t<3;++t){s=C.bBR[t]
r=p.createHost()
q="tchin-card-"+s.b+"-"+u
$.amG()
$.wB().BT(q,new B.cEG(r),!0)
w.j(0,s,q)
v.j(0,s,r)}},
a8M(d){var x=this.a.h(0,d)
return x==null?D.a7:A.bcn(null,D.yf,x)},
YZ(d,e){return this.bzS(d,e)},
bzS(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$YZ=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:r=b.G.tchinPay
if(r==null)throw A.q(A.aI("stripe_unavailable"))
u=v.b
t=u.h(0,C.Bv)
t.toString
s=u.h(0,C.Bw)
s.toString
u=u.h(0,C.Bx)
u.toString
x=2
return A.d(A.fE(r.mountCard(d,{number:t,expiry:s,cvc:u},A.ig(new B.cEH(e))),y.w),$async$YZ)
case 2:return A.l(null,w)}})
return A.m($async$YZ,w)},
WM(d){return this.bqv(d)},
bqv(d){var x=0,w=A.n(y.y),v,u,t,s,r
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
Zu(d,e,f){return this.bBY(d,e,f)},
bBY(d,e,f){var x=0,w=A.n(y.y),v,u,t,s,r,q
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
Pb(d,e,f){return this.bFA(d,e,f)},
bFA(d,e,f){var x=0,w=A.n(y.w),v,u=2,t=[],s,r,q,p
var $async$Pb=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:q=b.G.tchinPay
if(q==null){v=""
x=1
break}u=4
x=7
return A.d(A.fE(q.wallet(d,e,f),y.w),$async$Pb)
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
return A.m($async$Pb,w)},
Ox(d){var x=0,w=A.n(y.y),v,u,t,s
var $async$Ox=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=b.G.tchinPay
if(u==null){v=A.R(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}t=y.y
s=D.bn
x=3
return A.d(A.fE(u.payWallet(A.d1s(new B.cEJ(d))),y.w),$async$Ox)
case 3:v=t.a(s.j8(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Ox,w)},
m(){var x=b.G.tchinPay
return x==null?null:x.unmount()}}
var z=a.updateTypes([])
B.b90.prototype={
$2(d,e){this.a.cH(new B.b8Z(d),new B.b9_(e),y.q)},
$S:318}
B.b8Z.prototype={
$1(d){var x=this.a
x.call(x,d)
return d},
$S:185}
B.b9_.prototype={
$2(d,e){var x=B.dIl(d,e),w=this.a
w.call(w,x)
return x},
$S:1302}
B.cEG.prototype={
$1(d){return this.a},
$S:170}
B.cEH.prototype={
$1(d){var x=y.y.a(D.bn.j8(0,d,null)),w=J.a6(x),v=J.o(w.h(x,"complete"),!0)
w=A.y(w.h(x,"error"))
if(w==null)w=""
this.a.$1(new B.RC(v,w))},
$S:120}
B.cEJ.prototype={
$0(){return B.dvc(this.a.$0().b8(new B.cEI(),y.w))},
$S:164}
B.cEI.prototype={
$1(d){return d==null?"":d},
$S:457};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.cM,[B.b90,B.b9_])
x(A.bD,[B.b8Z,B.cEG,B.cEH,B.cEI])
w(B.IF,A.fs)
x(A.N,[B.RC,B.cEF])
w(B.cEJ,A.bZ)})()
var y=(function rtii(){var x=A.C
return{C:x("IF"),u:x("b9"),h:x("aE"),l:x("le"),k:x("a1"),y:x("a4<c,@>"),w:x("c"),b:x("@"),q:x("N?"),v:x("~")}})();(function constants(){var x=a.makeConstList
C.Bv=new B.IF(0,"number")
C.Bw=new B.IF(1,"expiry")
C.Bx=new B.IF(2,"cvc")
C.bBR=x([C.Bv,C.Bw,C.Bx],A.C("r<IF>"))})();(function staticFields(){$.dh5=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dZk","do5",()=>Symbol("jsBoxedDartObjectProperty"))})()};
(a=>{a["TCp2mN3iNUveSB0sjcOSUb69GaE="]=a.current})($__dart_deferred_initializers__);