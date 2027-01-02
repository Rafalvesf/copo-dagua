((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dUz(d,e){var x,w
if(y.u.b(d))return d
x=A.dkb(y.l.a(b.G.Error),"Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+A.o(d),y.h)
if(y.k.b(d))A.ah("Attempting to box non-Dart object.")
w={}
w[$.dzP()]=d
x.error=w
x.stack=e.k(0)
return x},
dH7(d){return new b.G.Promise(A.a12(new B.bd9(d)))},
bd9:function bd9(d){this.a=d},
bd7:function bd7(d){this.a=d},
bd8:function bd8(d){this.a=d},
JT:function JT(d,e){this.a=d
this.b=e},
SV:function SV(d,e){this.a=d
this.b=e},
dqp(){var x=y.C
x=new B.cOB(A.H(x,y.w),A.H(x,y.h))
x.aVg()
return x},
cOB:function cOB(d,e){this.a=d
this.b=e},
cOC:function cOC(d){this.a=d},
cOD:function cOD(d){this.a=d},
cOF:function cOF(d){this.a=d},
cOE:function cOE(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[197],B)
C=c[438]
B.JT.prototype={
J(){return"CardPart."+this.b}}
B.SV.prototype={}
B.cOB.prototype={
aVg(){var x,w,v,u,t,s,r,q,p=b.G.tchinPay
if(p==null)return
x=$.dsC
$.dsC=x+1
for(w=this.a,v=this.b,u=x,t=0;t<3;++t){s=C.bE3[t]
r=p.createHost()
q="tchin-card-"+s.b+"-"+u
$.apF()
$.xA().Cx(q,new B.cOC(r),!0)
w.j(0,s,q)
v.j(0,s,r)}},
aai(d){var x=this.a.h(0,d)
return x==null?D.aa:A.bgv(null,D.z7,x)},
a_7(d,e){return this.bEO(d,e)},
bEO(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$a_7=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:r=b.G.tchinPay
if(r==null)throw A.q(A.aH("stripe_unavailable"))
u=v.b
t=u.h(0,C.Cl)
t.toString
s=u.h(0,C.Cm)
s.toString
u=u.h(0,C.Cn)
u.toString
x=2
return A.d(A.fI(r.mountCard(d,{number:t,expiry:s,cvc:u},A.id(new B.cOD(e))),y.w),$async$a_7)
case 2:return A.l(null,w)}})
return A.m($async$a_7,w)},
XS(d){return this.bvk(d)},
bvk(d){var x=0,w=A.n(y.y),v,u,t,s,r
var $async$XS=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:t=b.G.tchinPay
if(t==null){v=A.S(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=d==null?"":d
s=y.y
r=D.bm
x=3
return A.d(A.fI(t.cardMethod(u),y.w),$async$XS)
case 3:v=s.a(r.iR(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$XS,w)},
a_D(d,e,f){return this.bGY(d,e,f)},
bGY(d,e,f){var x=0,w=A.n(y.y),v,u,t,s,r,q
var $async$a_D=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:s=b.G.tchinPay
if(s==null){v=A.S(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}u=e==null?"":e
t=f==null?"":f
r=y.y
q=D.bm
x=3
return A.d(A.fI(s.payCard(d,u,t),y.w),$async$a_D)
case 3:v=r.a(q.iR(0,h,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$a_D,w)},
Qc(d,e,f){return this.bKI(d,e,f)},
bKI(d,e,f){var x=0,w=A.n(y.w),v,u=2,t=[],s,r,q,p
var $async$Qc=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:q=b.G.tchinPay
if(q==null){v=""
x=1
break}u=4
x=7
return A.d(A.fI(q.wallet(d,e,f),y.w),$async$Qc)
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
return A.m($async$Qc,w)},
Pz(d){var x=0,w=A.n(y.y),v,u,t,s
var $async$Pz=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=b.G.tchinPay
if(u==null){v=A.S(["error","Pagamento indispon\xedvel."],y.w,y.b)
x=1
break}t=y.y
s=D.bm
x=3
return A.d(A.fI(u.payWallet(A.dcw(new B.cOF(d))),y.w),$async$Pz)
case 3:v=t.a(s.iR(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Pz,w)},
m(){var x=b.G.tchinPay
return x==null?null:x.unmount()}}
var z=a.updateTypes([])
B.bd9.prototype={
$2(d,e){this.a.cN(new B.bd7(d),new B.bd8(e),y.q)},
$S:440}
B.bd7.prototype={
$1(d){var x=this.a
x.call(x,d)
return d},
$S:170}
B.bd8.prototype={
$2(d,e){var x=B.dUz(d,e),w=this.a
w.call(w,x)
return x},
$S:1307}
B.cOC.prototype={
$1(d){return this.a},
$S:173}
B.cOD.prototype={
$1(d){var x=y.y.a(D.bm.iR(0,d,null)),w=J.a7(x),v=J.p(w.h(x,"complete"),!0)
w=A.y(w.h(x,"error"))
if(w==null)w=""
this.a.$1(new B.SV(v,w))},
$S:133}
B.cOF.prototype={
$0(){return B.dH7(this.a.$0().b6(new B.cOE(),y.w))},
$S:175}
B.cOE.prototype={
$1(d){return d==null?"":d},
$S:556};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.cr,[B.bd9,B.bd8])
x(A.bz,[B.bd7,B.cOC,B.cOD,B.cOE])
w(B.JT,A.fi)
x(A.O,[B.SV,B.cOB])
w(B.cOF,A.bP)})()
var y=(function rtii(){var x=A.A
return{C:x("JT"),u:x("bc"),h:x("aF"),l:x("lA"),k:x("a2"),y:x("a3<c,@>"),w:x("c"),b:x("@"),q:x("O?"),v:x("~")}})();(function constants(){var x=a.makeConstList
C.Cl=new B.JT(0,"number")
C.Cm=new B.JT(1,"expiry")
C.Cn=new B.JT(2,"cvc")
C.bE3=x([C.Cl,C.Cm,C.Cn],A.A("r<JT>"))})();(function staticFields(){$.dsC=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ebe","dzP",()=>Symbol("jsBoxedDartObjectProperty"))})()};
(a=>{a["G7CWCGW75rhIMHOOcKJkEYrnm+g="]=a.current})($__dart_deferred_initializers__);