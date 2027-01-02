((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
e3a(d,e){var x,w
if(y.u.b(d))return d
x=A.dta(y.l.a(b.G.Error),"Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+A.o(d),y.h)
if(y.k.b(d))A.af("Attempting to box non-Dart object.")
w={}
w[$.dJc()]=d
x.error=w
x.stack=e.k(0)
return x},
dQy(d){return new b.G.Promise(A.a1W(new B.bfG(d)))},
bfG:function bfG(d){this.a=d},
bfE:function bfE(d){this.a=d},
bfF:function bfF(d){this.a=d},
Kr:function Kr(d,e){this.a=d
this.b=e},
TP:function TP(d,e){this.a=d
this.b=e},
dzv(){var x=y.C
x=new B.cWd(A.J(x,y.w),A.J(x,y.h))
x.aXM()
return x},
cWd:function cWd(d,e){this.a=d
this.b=e},
cWe:function cWe(d){this.a=d},
cWf:function cWf(d){this.a=d},
cWh:function cWh(d){this.a=d},
cWg:function cWg(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[213],B)
C=c[474]
B.Kr.prototype={
J(){return"CardPart."+this.b}}
B.TP.prototype={}
B.cWd.prototype={
aXM(){var x,w,v,u,t,s,r,q,p=b.G.tchinPay
if(p==null)return
x=$.dBK
$.dBK=x+1
for(w=this.a,v=this.b,u=x,t=0;t<3;++t){s=C.bFo[t]
r=p.createHost()
q="tchin-card-"+s.b+"-"+u
$.ar2()
$.xV().CX(q,new B.cWe(r),!0)
w.j(0,s,q)
v.j(0,s,r)}},
abN(d){var x=this.a.h(0,d)
return x==null?D.ac:A.bjg(null,D.zz,x)},
a0l(d,e){return this.bIE(d,e)},
bIE(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$a0l=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:r=b.G.tchinPay
if(r==null)throw A.t(A.aI("stripe_unavailable"))
u=v.b
t=u.h(0,C.CM)
t.toString
s=u.h(0,C.CN)
s.toString
u=u.h(0,C.CO)
u.toString
x=2
return A.d(A.fU(r.mountCard(d,{number:t,expiry:s,cvc:u},A.ij(new B.cWf(e))),y.w),$async$a0l)
case 2:return A.l(null,w)}})
return A.m($async$a0l,w)},
Z5(d){return this.bz2(d)},
bz2(d){var x=0,w=A.n(y.y),v,u,t,s,r
var $async$Z5=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:t=b.G.tchinPay
if(t==null){v=A.U(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=d==null?"":d
s=y.y
r=D.bo
x=3
return A.d(A.fU(t.cardMethod(u),y.w),$async$Z5)
case 3:v=s.a(r.iV(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Z5,w)},
a0R(d,e,f){return this.bKN(d,e,f)},
bKN(d,e,f){var x=0,w=A.n(y.y),v,u,t,s,r,q
var $async$a0R=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:s=b.G.tchinPay
if(s==null){v=A.U(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=e==null?"":e
t=f==null?"":f
r=y.y
q=D.bo
x=3
return A.d(A.fU(s.payCard(d,u,t),y.w),$async$a0R)
case 3:v=r.a(q.iV(0,h,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$a0R,w)},
R_(d,e,f){return this.bOz(d,e,f)},
bOz(d,e,f){var x=0,w=A.n(y.w),v,u=2,t=[],s,r,q,p
var $async$R_=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:q=b.G.tchinPay
if(q==null){v=""
x=1
break}u=4
x=7
return A.d(A.fU(q.wallet(d,e,f),y.w),$async$R_)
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
return A.m($async$R_,w)},
Qn(d){var x=0,w=A.n(y.y),v,u,t,s
var $async$Qn=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=b.G.tchinPay
if(u==null){v=A.U(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}t=y.y
s=D.bo
x=3
return A.d(A.fU(u.payWallet(A.dla(new B.cWh(d))),y.w),$async$Qn)
case 3:v=t.a(s.iV(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Qn,w)},
q(){var x=b.G.tchinPay
return x==null?null:x.unmount()}}
var z=a.updateTypes([])
B.bfG.prototype={
$2(d,e){this.a.cR(new B.bfE(d),new B.bfF(e),y.q)},
$S:437}
B.bfE.prototype={
$1(d){var x=this.a
x.call(x,d)
return d},
$S:195}
B.bfF.prototype={
$2(d,e){var x=B.e3a(d,e),w=this.a
w.call(w,x)
return x},
$S:1325}
B.cWe.prototype={
$1(d){return this.a},
$S:213}
B.cWf.prototype={
$1(d){var x=y.y.a(D.bo.iV(0,d,null)),w=J.a7(x),v=J.r(w.h(x,"complete"),!0)
w=A.y(w.h(x,"error"))
if(w==null)w=""
this.a.$1(new B.TP(v,w))},
$S:92}
B.cWh.prototype={
$0(){return B.dQy(this.a.$0().b4(new B.cWg(),y.w))},
$S:178}
B.cWg.prototype={
$1(d){return d==null?"":d},
$S:421};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.cj,[B.bfG,B.bfF])
x(A.bs,[B.bfE,B.cWe,B.cWf,B.cWg])
w(B.Kr,A.ff)
x(A.P,[B.TP,B.cWd])
w(B.cWh,A.bM)})()
var y=(function rtii(){var x=A.B
return{C:x("Kr"),u:x("bd"),h:x("aF"),l:x("lJ"),k:x("a4"),y:x("a2<c,@>"),w:x("c"),b:x("@"),q:x("P?"),v:x("~")}})();(function constants(){var x=a.makeConstList
C.CM=new B.Kr(0,"number")
C.CN=new B.Kr(1,"expiry")
C.CO=new B.Kr(2,"cvc")
C.bFo=x([C.CM,C.CN,C.CO],A.B("p<Kr>"))})();(function staticFields(){$.dBK=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"el1","dJc",()=>Symbol("jsBoxedDartObjectProperty"))})()};
(a=>{a["B4J24mrvcn5JCbeuG1u8dHDN1uM="]=a.current})($__dart_deferred_initializers__);