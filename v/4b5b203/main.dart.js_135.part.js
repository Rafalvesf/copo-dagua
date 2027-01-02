((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
e3T(d,e){var x,w
if(y.u.b(d))return d
x=A.dtT(y.l.a(b.G.Error),"Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+A.o(d),y.h)
if(y.k.b(d))A.af("Attempting to box non-Dart object.")
w={}
w[$.dJV()]=d
x.error=w
x.stack=e.k(0)
return x},
dRg(d){return new b.G.Promise(A.a1Y(new B.bfV(d)))},
bfV:function bfV(d){this.a=d},
bfT:function bfT(d){this.a=d},
bfU:function bfU(d){this.a=d},
Ku:function Ku(d,e){this.a=d
this.b=e},
TR:function TR(d,e){this.a=d
this.b=e},
dAd(){var x=y.C
x=new B.cWQ(A.J(x,y.w),A.J(x,y.h))
x.aXX()
return x},
cWQ:function cWQ(d,e){this.a=d
this.b=e},
cWR:function cWR(d){this.a=d},
cWS:function cWS(d){this.a=d},
cWU:function cWU(d){this.a=d},
cWT:function cWT(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[213],B)
C=c[475]
B.Ku.prototype={
J(){return"CardPart."+this.b}}
B.TR.prototype={}
B.cWQ.prototype={
aXX(){var x,w,v,u,t,s,r,q,p=b.G.tchinPay
if(p==null)return
x=$.dCs
$.dCs=x+1
for(w=this.a,v=this.b,u=x,t=0;t<3;++t){s=C.bFM[t]
r=p.createHost()
q="tchin-card-"+s.b+"-"+u
$.arb()
$.xW().CZ(q,new B.cWR(r),!0)
w.j(0,s,q)
v.j(0,s,r)}},
abV(d){var x=this.a.h(0,d)
return x==null?D.ac:A.bjv(null,D.zF,x)},
a0r(d,e){return this.bJ0(d,e)},
bJ0(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$a0r=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:r=b.G.tchinPay
if(r==null)throw A.t(A.aJ("stripe_unavailable"))
u=v.b
t=u.h(0,C.CQ)
t.toString
s=u.h(0,C.CR)
s.toString
u=u.h(0,C.CS)
u.toString
x=2
return A.d(A.fW(r.mountCard(d,{number:t,expiry:s,cvc:u},A.ij(new B.cWS(e))),y.w),$async$a0r)
case 2:return A.l(null,w)}})
return A.m($async$a0r,w)},
Za(d){return this.bzo(d)},
bzo(d){var x=0,w=A.n(y.y),v,u,t,s,r
var $async$Za=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:t=b.G.tchinPay
if(t==null){v=A.U(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=d==null?"":d
s=y.y
r=D.bo
x=3
return A.d(A.fW(t.cardMethod(u),y.w),$async$Za)
case 3:v=s.a(r.iW(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Za,w)},
a0X(d,e,f){return this.bL9(d,e,f)},
bL9(d,e,f){var x=0,w=A.n(y.y),v,u,t,s,r,q
var $async$a0X=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:s=b.G.tchinPay
if(s==null){v=A.U(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=e==null?"":e
t=f==null?"":f
r=y.y
q=D.bo
x=3
return A.d(A.fW(s.payCard(d,u,t),y.w),$async$a0X)
case 3:v=r.a(q.iW(0,h,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$a0X,w)},
R2(d,e,f){return this.bOW(d,e,f)},
bOW(d,e,f){var x=0,w=A.n(y.w),v,u=2,t=[],s,r,q,p
var $async$R2=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:q=b.G.tchinPay
if(q==null){v=""
x=1
break}u=4
x=7
return A.d(A.fW(q.wallet(d,e,f),y.w),$async$R2)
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
return A.m($async$R2,w)},
Qp(d){var x=0,w=A.n(y.y),v,u,t,s
var $async$Qp=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=b.G.tchinPay
if(u==null){v=A.U(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}t=y.y
s=D.bo
x=3
return A.d(A.fW(u.payWallet(A.dlN(new B.cWU(d))),y.w),$async$Qp)
case 3:v=t.a(s.iW(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Qp,w)},
q(){var x=b.G.tchinPay
return x==null?null:x.unmount()}}
var z=a.updateTypes([])
B.bfV.prototype={
$2(d,e){this.a.cS(new B.bfT(d),new B.bfU(e),y.q)},
$S:538}
B.bfT.prototype={
$1(d){var x=this.a
x.call(x,d)
return d},
$S:189}
B.bfU.prototype={
$2(d,e){var x=B.e3T(d,e),w=this.a
w.call(w,x)
return x},
$S:1327}
B.cWR.prototype={
$1(d){return this.a},
$S:197}
B.cWS.prototype={
$1(d){var x=y.y.a(D.bo.iW(0,d,null)),w=J.a7(x),v=J.r(w.h(x,"complete"),!0)
w=A.y(w.h(x,"error"))
if(w==null)w=""
this.a.$1(new B.TR(v,w))},
$S:95}
B.cWU.prototype={
$0(){return B.dRg(this.a.$0().b4(new B.cWT(),y.w))},
$S:213}
B.cWT.prototype={
$1(d){return d==null?"":d},
$S:421};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.ck,[B.bfV,B.bfU])
x(A.bt,[B.bfT,B.cWR,B.cWS,B.cWT])
w(B.Ku,A.ff)
x(A.P,[B.TR,B.cWQ])
w(B.cWU,A.bO)})()
var y=(function rtii(){var x=A.B
return{C:x("Ku"),u:x("be"),h:x("aG"),l:x("lL"),k:x("a4"),y:x("a2<c,@>"),w:x("c"),b:x("@"),q:x("P?"),v:x("~")}})();(function constants(){var x=a.makeConstList
C.CQ=new B.Ku(0,"number")
C.CR=new B.Ku(1,"expiry")
C.CS=new B.Ku(2,"cvc")
C.bFM=x([C.CQ,C.CR,C.CS],A.B("p<Ku>"))})();(function staticFields(){$.dCs=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"elL","dJV",()=>Symbol("jsBoxedDartObjectProperty"))})()};
(a=>{a["J5MgGrb4wc4cXOQbED5U8be45E8="]=a.current})($__dart_deferred_initializers__);