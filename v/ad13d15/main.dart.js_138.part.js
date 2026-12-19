((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dIS(d,e){var x,w
if(y.u.b(d))return d
x=A.d9o(y.l.a(b.G.Error),"Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+A.p(d),y.h)
if(y.k.b(d))A.ah("Attempting to box non-Dart object.")
w={}
w[$.doB()]=d
x.error=w
x.stack=e.k(0)
return x},
dvJ(d){return new b.G.Promise(A.a_j(new B.b94(d)))},
b94:function b94(d){this.a=d},
b92:function b92(d){this.a=d},
b93:function b93(d){this.a=d},
ID:function ID(d,e){this.a=d
this.b=e},
Rx:function Rx(d,e){this.a=d
this.b=e},
dfy(){var x=y.C
x=new B.cF5(A.F(x,y.w),A.F(x,y.h))
x.aSq()
return x},
cF5:function cF5(d,e){this.a=d
this.b=e},
cF6:function cF6(d){this.a=d},
cF7:function cF7(d){this.a=d},
cF9:function cF9(d){this.a=d},
cF8:function cF8(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[179],B)
C=c[405]
B.ID.prototype={
J(){return"CardPart."+this.b}}
B.Rx.prototype={}
B.cF5.prototype={
aSq(){var x,w,v,u,t,s,r,q,p=b.G.tchinPay
if(p==null)return
x=$.dhC
$.dhC=x+1
for(w=this.a,v=this.b,u=x,t=0;t<3;++t){s=C.bC4[t]
r=p.createHost()
q="tchin-card-"+s.b+"-"+u
$.amK()
$.wE().BY(q,new B.cF6(r),!0)
w.j(0,s,q)
v.j(0,s,r)}},
a8Q(d){var x=this.a.h(0,d)
return x==null?D.a7:A.bcr(null,D.yf,x)},
Z2(d,e){return this.bA1(d,e)},
bA1(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$Z2=A.j(function(f,g){if(f===1)return A.k(g,w)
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
return A.d(A.fE(r.mountCard(d,{number:t,expiry:s,cvc:u},A.ii(new B.cF7(e))),y.w),$async$Z2)
case 2:return A.l(null,w)}})
return A.m($async$Z2,w)},
WR(d){return this.bqF(d)},
bqF(d){var x=0,w=A.n(y.y),v,u,t,s,r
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
Zy(d,e,f){return this.bC7(d,e,f)},
bC7(d,e,f){var x=0,w=A.n(y.y),v,u,t,s,r,q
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
Pg(d,e,f){return this.bFK(d,e,f)},
bFK(d,e,f){var x=0,w=A.n(y.w),v,u=2,t=[],s,r,q,p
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
return A.d(A.fE(u.payWallet(A.d22(new B.cF9(d))),y.w),$async$OB)
case 3:v=t.a(s.j6(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$OB,w)},
m(){var x=b.G.tchinPay
return x==null?null:x.unmount()}}
var z=a.updateTypes([])
B.b94.prototype={
$2(d,e){this.a.cH(new B.b92(d),new B.b93(e),y.q)},
$S:319}
B.b92.prototype={
$1(d){var x=this.a
x.call(x,d)
return d},
$S:189}
B.b93.prototype={
$2(d,e){var x=B.dIS(d,e),w=this.a
w.call(w,x)
return x},
$S:1305}
B.cF6.prototype={
$1(d){return this.a},
$S:169}
B.cF7.prototype={
$1(d){var x=y.y.a(D.bo.j6(0,d,null)),w=J.a6(x),v=J.o(w.h(x,"complete"),!0)
w=A.y(w.h(x,"error"))
if(w==null)w=""
this.a.$1(new B.Rx(v,w))},
$S:124}
B.cF9.prototype={
$0(){return B.dvJ(this.a.$0().b8(new B.cF8(),y.w))},
$S:167}
B.cF8.prototype={
$1(d){return d==null?"":d},
$S:461};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.cS,[B.b94,B.b93])
x(A.bF,[B.b92,B.cF6,B.cF7,B.cF8])
w(B.ID,A.ft)
x(A.P,[B.Rx,B.cF5])
w(B.cF9,A.bY)})()
var y=(function rtii(){var x=A.D
return{C:x("ID"),u:x("b8"),h:x("aE"),l:x("lf"),k:x("a1"),y:x("a4<c,@>"),w:x("c"),b:x("@"),q:x("P?"),v:x("~")}})();(function constants(){var x=a.makeConstList
C.Bv=new B.ID(0,"number")
C.Bw=new B.ID(1,"expiry")
C.Bx=new B.ID(2,"cvc")
C.bC4=x([C.Bv,C.Bw,C.Bx],A.D("r<ID>"))})();(function staticFields(){$.dhC=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dZW","doB",()=>Symbol("jsBoxedDartObjectProperty"))})()};
(a=>{a["1IGfW1oMQ8OlX49xwKEy7Cv6IQQ="]=a.current})($__dart_deferred_initializers__);