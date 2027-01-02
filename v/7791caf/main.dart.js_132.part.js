((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dUg(d,e){var x,w
if(y.u.b(d))return d
x=A.djV(y.l.a(b.G.Error),"Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+A.p(d),y.h)
if(y.k.b(d))A.ag("Attempting to box non-Dart object.")
w={}
w[$.dzx()]=d
x.error=w
x.stack=e.k(0)
return x},
dGR(d){return new b.G.Promise(A.a10(new B.bd4(d)))},
bd4:function bd4(d){this.a=d},
bd2:function bd2(d){this.a=d},
bd3:function bd3(d){this.a=d},
JS:function JS(d,e){this.a=d
this.b=e},
ST:function ST(d,e){this.a=d
this.b=e},
dq8(){var x=y.C
x=new B.cOm(A.H(x,y.w),A.H(x,y.h))
x.aVe()
return x},
cOm:function cOm(d,e){this.a=d
this.b=e},
cOn:function cOn(d){this.a=d},
cOo:function cOo(d){this.a=d},
cOq:function cOq(d){this.a=d},
cOp:function cOp(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[194],B)
C=c[429]
B.JS.prototype={
J(){return"CardPart."+this.b}}
B.ST.prototype={}
B.cOm.prototype={
aVe(){var x,w,v,u,t,s,r,q,p=b.G.tchinPay
if(p==null)return
x=$.dsl
$.dsl=x+1
for(w=this.a,v=this.b,u=x,t=0;t<3;++t){s=C.bDV[t]
r=p.createHost()
q="tchin-card-"+s.b+"-"+u
$.apF()
$.xy().Cx(q,new B.cOn(r),!0)
w.j(0,s,q)
v.j(0,s,r)}},
aai(d){var x=this.a.h(0,d)
return x==null?D.aa:A.bgq(null,D.z4,x)},
a_5(d,e){return this.bEI(d,e)},
bEI(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$a_5=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:r=b.G.tchinPay
if(r==null)throw A.q(A.aH("stripe_unavailable"))
u=v.b
t=u.h(0,C.Cj)
t.toString
s=u.h(0,C.Ck)
s.toString
u=u.h(0,C.Cl)
u.toString
x=2
return A.d(A.fH(r.mountCard(d,{number:t,expiry:s,cvc:u},A.id(new B.cOo(e))),y.w),$async$a_5)
case 2:return A.l(null,w)}})
return A.m($async$a_5,w)},
XQ(d){return this.bve(d)},
bve(d){var x=0,w=A.n(y.y),v,u,t,s,r
var $async$XQ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:t=b.G.tchinPay
if(t==null){v=A.S(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=d==null?"":d
s=y.y
r=D.bm
x=3
return A.d(A.fH(t.cardMethod(u),y.w),$async$XQ)
case 3:v=s.a(r.iR(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$XQ,w)},
a_B(d,e,f){return this.bGS(d,e,f)},
bGS(d,e,f){var x=0,w=A.n(y.y),v,u,t,s,r,q
var $async$a_B=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:s=b.G.tchinPay
if(s==null){v=A.S(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=e==null?"":e
t=f==null?"":f
r=y.y
q=D.bm
x=3
return A.d(A.fH(s.payCard(d,u,t),y.w),$async$a_B)
case 3:v=r.a(q.iR(0,h,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$a_B,w)},
Qb(d,e,f){return this.bKA(d,e,f)},
bKA(d,e,f){var x=0,w=A.n(y.w),v,u=2,t=[],s,r,q,p
var $async$Qb=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:q=b.G.tchinPay
if(q==null){v=""
x=1
break}u=4
x=7
return A.d(A.fH(q.wallet(d,e,f),y.w),$async$Qb)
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
return A.m($async$Qb,w)},
Py(d){var x=0,w=A.n(y.y),v,u,t,s
var $async$Py=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=b.G.tchinPay
if(u==null){v=A.S(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}t=y.y
s=D.bm
x=3
return A.d(A.fH(u.payWallet(A.dcf(new B.cOq(d))),y.w),$async$Py)
case 3:v=t.a(s.iR(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Py,w)},
m(){var x=b.G.tchinPay
return x==null?null:x.unmount()}}
var z=a.updateTypes([])
B.bd4.prototype={
$2(d,e){this.a.cM(new B.bd2(d),new B.bd3(e),y.q)},
$S:331}
B.bd2.prototype={
$1(d){var x=this.a
x.call(x,d)
return d},
$S:191}
B.bd3.prototype={
$2(d,e){var x=B.dUg(d,e),w=this.a
w.call(w,x)
return x},
$S:1306}
B.cOn.prototype={
$1(d){return this.a},
$S:180}
B.cOo.prototype={
$1(d){var x=y.y.a(D.bm.iR(0,d,null)),w=J.a7(x),v=J.o(w.h(x,"complete"),!0)
w=A.y(w.h(x,"error"))
if(w==null)w=""
this.a.$1(new B.ST(v,w))},
$S:123}
B.cOq.prototype={
$0(){return B.dGR(this.a.$0().b6(new B.cOp(),y.w))},
$S:201}
B.cOp.prototype={
$1(d){return d==null?"":d},
$S:467};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.cs,[B.bd4,B.bd3])
x(A.bz,[B.bd2,B.cOn,B.cOo,B.cOp])
w(B.JS,A.fi)
x(A.O,[B.ST,B.cOm])
w(B.cOq,A.bQ)})()
var y=(function rtii(){var x=A.B
return{C:x("JS"),u:x("bb"),h:x("aF"),l:x("ly"),k:x("a2"),y:x("a3<c,@>"),w:x("c"),b:x("@"),q:x("O?"),v:x("~")}})();(function constants(){var x=a.makeConstList
C.Cj=new B.JS(0,"number")
C.Ck=new B.JS(1,"expiry")
C.Cl=new B.JS(2,"cvc")
C.bDV=x([C.Cj,C.Ck,C.Cl],A.B("r<JS>"))})();(function staticFields(){$.dsl=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eaV","dzx",()=>Symbol("jsBoxedDartObjectProperty"))})()};
(a=>{a["tamEAi/RJXc/m7NRKZhq3/ceESY="]=a.current})($__dart_deferred_initializers__);