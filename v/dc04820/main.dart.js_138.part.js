((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dJJ(d,e){var x,w
if(y.u.b(d))return d
x=A.da8(y.l.a(b.G.Error),"Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+A.p(d),y.h)
if(y.k.b(d))A.ah("Attempting to box non-Dart object.")
w={}
w[$.dpr()]=d
x.error=w
x.stack=e.k(0)
return x},
dwB(d){return new b.G.Promise(A.a_n(new B.b9k(d)))},
b9k:function b9k(d){this.a=d},
b9i:function b9i(d){this.a=d},
b9j:function b9j(d){this.a=d},
IE:function IE(d,e){this.a=d
this.b=e},
Rz:function Rz(d,e){this.a=d
this.b=e},
dgi(){var x=y.C
x=new B.cFI(A.F(x,y.w),A.F(x,y.h))
x.aSt()
return x},
cFI:function cFI(d,e){this.a=d
this.b=e},
cFJ:function cFJ(d){this.a=d},
cFK:function cFK(d){this.a=d},
cFM:function cFM(d){this.a=d},
cFL:function cFL(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[179],B)
C=c[406]
B.IE.prototype={
J(){return"CardPart."+this.b}}
B.Rz.prototype={}
B.cFI.prototype={
aSt(){var x,w,v,u,t,s,r,q,p=b.G.tchinPay
if(p==null)return
x=$.dio
$.dio=x+1
for(w=this.a,v=this.b,u=x,t=0;t<3;++t){s=C.bCn[t]
r=p.createHost()
q="tchin-card-"+s.b+"-"+u
$.amT()
$.wG().BZ(q,new B.cFJ(r),!0)
w.j(0,s,q)
v.j(0,s,r)}},
a8Q(d){var x=this.a.h(0,d)
return x==null?D.a8:A.bcH(null,D.yo,x)},
Z2(d,e){return this.bA4(d,e)},
bA4(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$Z2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:r=b.G.tchinPay
if(r==null)throw A.q(A.aI("stripe_unavailable"))
u=v.b
t=u.h(0,C.BE)
t.toString
s=u.h(0,C.BF)
s.toString
u=u.h(0,C.BG)
u.toString
x=2
return A.d(A.fE(r.mountCard(d,{number:t,expiry:s,cvc:u},A.ii(new B.cFK(e))),y.w),$async$Z2)
case 2:return A.l(null,w)}})
return A.m($async$Z2,w)},
WR(d){return this.bqI(d)},
bqI(d){var x=0,w=A.n(y.y),v,u,t,s,r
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
Zy(d,e,f){return this.bCa(d,e,f)},
bCa(d,e,f){var x=0,w=A.n(y.y),v,u,t,s,r,q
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
return A.d(A.fE(u.payWallet(A.d2M(new B.cFM(d))),y.w),$async$OB)
case 3:v=t.a(s.j6(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$OB,w)},
m(){var x=b.G.tchinPay
return x==null?null:x.unmount()}}
var z=a.updateTypes([])
B.b9k.prototype={
$2(d,e){this.a.cI(new B.b9i(d),new B.b9j(e),y.q)},
$S:494}
B.b9i.prototype={
$1(d){var x=this.a
x.call(x,d)
return d},
$S:180}
B.b9j.prototype={
$2(d,e){var x=B.dJJ(d,e),w=this.a
w.call(w,x)
return x},
$S:1305}
B.cFJ.prototype={
$1(d){return this.a},
$S:194}
B.cFK.prototype={
$1(d){var x=y.y.a(D.bo.j6(0,d,null)),w=J.a7(x),v=J.o(w.h(x,"complete"),!0)
w=A.x(w.h(x,"error"))
if(w==null)w=""
this.a.$1(new B.Rz(v,w))},
$S:123}
B.cFM.prototype={
$0(){return B.dwB(this.a.$0().b8(new B.cFL(),y.w))},
$S:202}
B.cFL.prototype={
$1(d){return d==null?"":d},
$S:334};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.cN,[B.b9k,B.b9j])
x(A.bE,[B.b9i,B.cFJ,B.cFK,B.cFL])
w(B.IE,A.ft)
x(A.P,[B.Rz,B.cFI])
w(B.cFM,A.bU)})()
var y=(function rtii(){var x=A.C
return{C:x("IE"),u:x("b8"),h:x("aE"),l:x("lh"),k:x("a2"),y:x("a4<c,@>"),w:x("c"),b:x("@"),q:x("P?"),v:x("~")}})();(function constants(){var x=a.makeConstList
C.BE=new B.IE(0,"number")
C.BF=new B.IE(1,"expiry")
C.BG=new B.IE(2,"cvc")
C.bCn=x([C.BE,C.BF,C.BG],A.C("r<IE>"))})();(function staticFields(){$.dio=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_Q","dpr",()=>Symbol("jsBoxedDartObjectProperty"))})()};
(a=>{a["iz0p2GR1SkrF3SGsAwovpa4IZuc="]=a.current})($__dart_deferred_initializers__);