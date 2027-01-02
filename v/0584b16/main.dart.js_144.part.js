((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dHf(d,e){var x,w
if(y.u.b(d))return d
x=A.d7U(y.l.a(b.G.Error),"Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+A.p(d),y.h)
if(y.k.b(d))A.ai("Attempting to box non-Dart object.")
w={}
w[$.dn4()]=d
x.error=w
x.stack=e.k(0)
return x},
dua(d){return new b.G.Promise(A.a_l(new B.b94(d)))},
b94:function b94(d){this.a=d},
b92:function b92(d){this.a=d},
b93:function b93(d){this.a=d},
IJ:function IJ(d,e){this.a=d
this.b=e},
Rw:function Rw(d,e){this.a=d
this.b=e},
de3(){var x=y.C
x=new B.cDN(A.F(x,y.w),A.F(x,y.h))
x.aRh()
return x},
cDN:function cDN(d,e){this.a=d
this.b=e},
cDO:function cDO(d){this.a=d},
cDP:function cDP(d){this.a=d},
cDR:function cDR(d){this.a=d},
cDQ:function cDQ(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[180],B)
C=c[422]
B.IJ.prototype={
I(){return"CardPart."+this.b}}
B.Rw.prototype={}
B.cDN.prototype={
aRh(){var x,w,v,u,t,s,r,q,p=b.G.tchinPay
if(p==null)return
x=$.dg6
$.dg6=x+1
for(w=this.a,v=this.b,u=x,t=0;t<3;++t){s=C.bC4[t]
r=p.createHost()
q="tchin-card-"+s.b+"-"+u
$.amB()
$.wD().BE(q,new B.cDO(r),!0)
w.j(0,s,q)
v.j(0,s,r)}},
a88(d){var x=this.a.h(0,d)
return x==null?D.a7:A.bcr(null,D.yi,x)},
Yr(d,e){return this.byk(d,e)},
byk(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$Yr=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:r=b.G.tchinPay
if(r==null)throw A.q(A.aK("stripe_unavailable"))
u=v.b
t=u.h(0,C.Bv)
t.toString
s=u.h(0,C.Bw)
s.toString
u=u.h(0,C.Bx)
u.toString
x=2
return A.d(A.fG(r.mountCard(d,{number:t,expiry:s,cvc:u},A.ij(new B.cDP(e))),y.w),$async$Yr)
case 2:return A.l(null,w)}})
return A.m($async$Yr,w)},
Wg(d){return this.bp4(d)},
bp4(d){var x=0,w=A.n(y.y),v,u,t,s,r
var $async$Wg=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:t=b.G.tchinPay
if(t==null){v=A.S(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=d==null?"":d
s=y.y
r=D.bq
x=3
return A.d(A.fG(t.cardMethod(u),y.w),$async$Wg)
case 3:v=s.a(r.j7(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Wg,w)},
Z0(d,e,f){return this.bAk(d,e,f)},
bAk(d,e,f){var x=0,w=A.n(y.y),v,u,t,s,r,q
var $async$Z0=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:s=b.G.tchinPay
if(s==null){v=A.S(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=e==null?"":e
t=f==null?"":f
r=y.y
q=D.bq
x=3
return A.d(A.fG(s.payCard(d,u,t),y.w),$async$Z0)
case 3:v=r.a(q.j7(0,h,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Z0,w)},
OI(d,e,f){return this.bDY(d,e,f)},
bDY(d,e,f){var x=0,w=A.n(y.w),v,u=2,t=[],s,r,q,p
var $async$OI=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:q=b.G.tchinPay
if(q==null){v=""
x=1
break}u=4
x=7
return A.d(A.fG(q.wallet(d,e,f),y.w),$async$OI)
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
return A.m($async$OI,w)},
O1(d){var x=0,w=A.n(y.y),v,u,t,s
var $async$O1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=b.G.tchinPay
if(u==null){v=A.S(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}t=y.y
s=D.bq
x=3
return A.d(A.fG(u.payWallet(A.d0p(new B.cDR(d))),y.w),$async$O1)
case 3:v=t.a(s.j7(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$O1,w)},
m(){var x=b.G.tchinPay
return x==null?null:x.unmount()}}
var z=a.updateTypes([])
B.b94.prototype={
$2(d,e){this.a.cI(new B.b92(d),new B.b93(e),y.q)},
$S:511}
B.b92.prototype={
$1(d){var x=this.a
x.call(x,d)
return d},
$S:174}
B.b93.prototype={
$2(d,e){var x=B.dHf(d,e),w=this.a
w.call(w,x)
return x},
$S:1289}
B.cDO.prototype={
$1(d){return this.a},
$S:165}
B.cDP.prototype={
$1(d){var x=y.y.a(D.bq.j7(0,d,null)),w=J.a6(x),v=J.o(w.h(x,"complete"),!0)
w=A.w(w.h(x,"error"))
if(w==null)w=""
this.a.$1(new B.Rw(v,w))},
$S:114}
B.cDR.prototype={
$0(){return B.dua(this.a.$0().b6(new B.cDQ(),y.w))},
$S:177}
B.cDQ.prototype={
$1(d){return d==null?"":d},
$S:404};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.cG,[B.b94,B.b93])
x(A.bw,[B.b92,B.cDO,B.cDP,B.cDQ])
w(B.IJ,A.fd)
x(A.M,[B.Rw,B.cDN])
w(B.cDR,A.bR)})()
var y=(function rtii(){var x=A.C
return{C:x("IJ"),u:x("b7"),h:x("aD"),l:x("lf"),k:x("a1"),y:x("a4<c,@>"),w:x("c"),b:x("@"),q:x("M?"),v:x("~")}})();(function constants(){var x=a.makeConstList
C.Bv=new B.IJ(0,"number")
C.Bw=new B.IJ(1,"expiry")
C.Bx=new B.IJ(2,"cvc")
C.bC4=x([C.Bv,C.Bw,C.Bx],A.C("r<IJ>"))})();(function staticFields(){$.dg6=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dYa","dn4",()=>Symbol("jsBoxedDartObjectProperty"))})()};
(a=>{a["AebQ0YjYwvn+Hf8jSz9PH+YW22U="]=a.current})($__dart_deferred_initializers__);