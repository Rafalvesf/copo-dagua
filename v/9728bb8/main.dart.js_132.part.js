((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dTV(d,e){var x,w
if(y.u.b(d))return d
x=A.djz(y.l.a(b.G.Error),"Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+A.p(d),y.h)
if(y.k.b(d))A.ag("Attempting to box non-Dart object.")
w={}
w[$.dzb()]=d
x.error=w
x.stack=e.k(0)
return x},
dGv(d){return new b.G.Promise(A.a0Z(new B.bcY(d)))},
bcY:function bcY(d){this.a=d},
bcW:function bcW(d){this.a=d},
bcX:function bcX(d){this.a=d},
JR:function JR(d,e){this.a=d
this.b=e},
SS:function SS(d,e){this.a=d
this.b=e},
dpN(){var x=y.C
x=new B.cO3(A.H(x,y.w),A.H(x,y.h))
x.aVb()
return x},
cO3:function cO3(d,e){this.a=d
this.b=e},
cO4:function cO4(d){this.a=d},
cO5:function cO5(d){this.a=d},
cO7:function cO7(d){this.a=d},
cO6:function cO6(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[196],B)
C=c[432]
B.JR.prototype={
J(){return"CardPart."+this.b}}
B.SS.prototype={}
B.cO3.prototype={
aVb(){var x,w,v,u,t,s,r,q,p=b.G.tchinPay
if(p==null)return
x=$.ds_
$.ds_=x+1
for(w=this.a,v=this.b,u=x,t=0;t<3;++t){s=C.bDW[t]
r=p.createHost()
q="tchin-card-"+s.b+"-"+u
$.apA()
$.xw().Cv(q,new B.cO4(r),!0)
w.j(0,s,q)
v.j(0,s,r)}},
aag(d){var x=this.a.h(0,d)
return x==null?D.aa:A.bgj(null,D.z4,x)},
a_3(d,e){return this.bEC(d,e)},
bEC(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$a_3=A.j(function(f,g){if(f===1)return A.k(g,w)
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
return A.d(A.fH(r.mountCard(d,{number:t,expiry:s,cvc:u},A.id(new B.cO5(e))),y.w),$async$a_3)
case 2:return A.l(null,w)}})
return A.m($async$a_3,w)},
XO(d){return this.bv9(d)},
bv9(d){var x=0,w=A.n(y.y),v,u,t,s,r
var $async$XO=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:t=b.G.tchinPay
if(t==null){v=A.S(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=d==null?"":d
s=y.y
r=D.bm
x=3
return A.d(A.fH(t.cardMethod(u),y.w),$async$XO)
case 3:v=s.a(r.iR(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$XO,w)},
a_z(d,e,f){return this.bGM(d,e,f)},
bGM(d,e,f){var x=0,w=A.n(y.y),v,u,t,s,r,q
var $async$a_z=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:s=b.G.tchinPay
if(s==null){v=A.S(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=e==null?"":e
t=f==null?"":f
r=y.y
q=D.bm
x=3
return A.d(A.fH(s.payCard(d,u,t),y.w),$async$a_z)
case 3:v=r.a(q.iR(0,h,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$a_z,w)},
Q9(d,e,f){return this.bKu(d,e,f)},
bKu(d,e,f){var x=0,w=A.n(y.w),v,u=2,t=[],s,r,q,p
var $async$Q9=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:q=b.G.tchinPay
if(q==null){v=""
x=1
break}u=4
x=7
return A.d(A.fH(q.wallet(d,e,f),y.w),$async$Q9)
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
return A.m($async$Q9,w)},
Pw(d){var x=0,w=A.n(y.y),v,u,t,s
var $async$Pw=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=b.G.tchinPay
if(u==null){v=A.S(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}t=y.y
s=D.bm
x=3
return A.d(A.fH(u.payWallet(A.dbV(new B.cO7(d))),y.w),$async$Pw)
case 3:v=t.a(s.iR(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Pw,w)},
m(){var x=b.G.tchinPay
return x==null?null:x.unmount()}}
var z=a.updateTypes([])
B.bcY.prototype={
$2(d,e){this.a.cM(new B.bcW(d),new B.bcX(e),y.q)},
$S:332}
B.bcW.prototype={
$1(d){var x=this.a
x.call(x,d)
return d},
$S:202}
B.bcX.prototype={
$2(d,e){var x=B.dTV(d,e),w=this.a
w.call(w,x)
return x},
$S:1306}
B.cO4.prototype={
$1(d){return this.a},
$S:199}
B.cO5.prototype={
$1(d){var x=y.y.a(D.bm.iR(0,d,null)),w=J.a7(x),v=J.o(w.h(x,"complete"),!0)
w=A.y(w.h(x,"error"))
if(w==null)w=""
this.a.$1(new B.SS(v,w))},
$S:116}
B.cO7.prototype={
$0(){return B.dGv(this.a.$0().b6(new B.cO6(),y.w))},
$S:210}
B.cO6.prototype={
$1(d){return d==null?"":d},
$S:467};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.cs,[B.bcY,B.bcX])
x(A.bA,[B.bcW,B.cO4,B.cO5,B.cO6])
w(B.JR,A.fi)
x(A.O,[B.SS,B.cO3])
w(B.cO7,A.bQ)})()
var y=(function rtii(){var x=A.B
return{C:x("JR"),u:x("bb"),h:x("aF"),l:x("ly"),k:x("a2"),y:x("a3<c,@>"),w:x("c"),b:x("@"),q:x("O?"),v:x("~")}})();(function constants(){var x=a.makeConstList
C.Cj=new B.JR(0,"number")
C.Ck=new B.JR(1,"expiry")
C.Cl=new B.JR(2,"cvc")
C.bDW=x([C.Cj,C.Ck,C.Cl],A.B("r<JR>"))})();(function staticFields(){$.ds_=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eaz","dzb",()=>Symbol("jsBoxedDartObjectProperty"))})()};
(a=>{a["ZLRlQEpFnDvLeeI8NMpGEpJg1PA="]=a.current})($__dart_deferred_initializers__);