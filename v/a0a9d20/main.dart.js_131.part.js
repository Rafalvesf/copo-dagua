((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dUD(d,e){var x,w
if(y.u.b(d))return d
x=A.dkg(y.l.a(b.G.Error),"Wrapped Dart error thrown from converted Future. See 'error'and 'stack' properties.\n"+A.o(d),y.h)
if(y.k.b(d))A.ah("Attempting to box non-Dart object.")
w={}
w[$.dzU()]=d
x.error=w
x.stack=e.k(0)
return x},
dHb(d){return new b.G.Promise(A.a12(new B.bda(d)))},
bda:function bda(d){this.a=d},
bd8:function bd8(d){this.a=d},
bd9:function bd9(d){this.a=d},
JS:function JS(d,e){this.a=d
this.b=e},
SV:function SV(d,e){this.a=d
this.b=e},
dqu(){var x=y.C
x=new B.cOF(A.H(x,y.w),A.H(x,y.h))
x.aVg()
return x},
cOF:function cOF(d,e){this.a=d
this.b=e},
cOG:function cOG(d){this.a=d},
cOH:function cOH(d){this.a=d},
cOJ:function cOJ(d){this.a=d},
cOI:function cOI(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[197],B)
C=c[437]
B.JS.prototype={
J(){return"CardPart."+this.b}}
B.SV.prototype={}
B.cOF.prototype={
aVg(){var x,w,v,u,t,s,r,q,p=b.G.tchinPay
if(p==null)return
x=$.dsH
$.dsH=x+1
for(w=this.a,v=this.b,u=x,t=0;t<3;++t){s=C.bE5[t]
r=p.createHost()
q="tchin-card-"+s.b+"-"+u
$.apF()
$.xB().Cx(q,new B.cOG(r),!0)
w.j(0,s,q)
v.j(0,s,r)}},
aai(d){var x=this.a.h(0,d)
return x==null?D.aa:A.bgw(null,D.z7,x)},
a_7(d,e){return this.bEO(d,e)},
bEO(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$a_7=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:r=b.G.tchinPay
if(r==null)throw A.q(A.aH("stripe_unavailable"))
u=v.b
t=u.h(0,C.Ck)
t.toString
s=u.h(0,C.Cl)
s.toString
u=u.h(0,C.Cm)
u.toString
x=2
return A.d(A.fJ(r.mountCard(d,{number:t,expiry:s,cvc:u},A.id(new B.cOH(e))),y.w),$async$a_7)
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
return A.d(A.fJ(t.cardMethod(u),y.w),$async$XS)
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
return A.d(A.fJ(s.payCard(d,u,t),y.w),$async$a_D)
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
return A.d(A.fJ(q.wallet(d,e,f),y.w),$async$Qc)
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
return A.d(A.fJ(u.payWallet(A.dcB(new B.cOJ(d))),y.w),$async$Pz)
case 3:v=t.a(s.iR(0,f,null))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Pz,w)},
m(){var x=b.G.tchinPay
return x==null?null:x.unmount()}}
var z=a.updateTypes([])
B.bda.prototype={
$2(d,e){this.a.cN(new B.bd8(d),new B.bd9(e),y.q)},
$S:331}
B.bd8.prototype={
$1(d){var x=this.a
x.call(x,d)
return d},
$S:210}
B.bd9.prototype={
$2(d,e){var x=B.dUD(d,e),w=this.a
w.call(w,x)
return x},
$S:1308}
B.cOG.prototype={
$1(d){return this.a},
$S:189}
B.cOH.prototype={
$1(d){var x=y.y.a(D.bm.iR(0,d,null)),w=J.a7(x),v=J.p(w.h(x,"complete"),!0)
w=A.y(w.h(x,"error"))
if(w==null)w=""
this.a.$1(new B.SV(v,w))},
$S:117}
B.cOJ.prototype={
$0(){return B.dHb(this.a.$0().b6(new B.cOI(),y.w))},
$S:180}
B.cOI.prototype={
$1(d){return d==null?"":d},
$S:466};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.cr,[B.bda,B.bd9])
x(A.by,[B.bd8,B.cOG,B.cOH,B.cOI])
w(B.JS,A.fi)
x(A.O,[B.SV,B.cOF])
w(B.cOJ,A.bP)})()
var y=(function rtii(){var x=A.A
return{C:x("JS"),u:x("bc"),h:x("aF"),l:x("lA"),k:x("a2"),y:x("a3<c,@>"),w:x("c"),b:x("@"),q:x("O?"),v:x("~")}})();(function constants(){var x=a.makeConstList
C.Ck=new B.JS(0,"number")
C.Cl=new B.JS(1,"expiry")
C.Cm=new B.JS(2,"cvc")
C.bE5=x([C.Ck,C.Cl,C.Cm],A.A("r<JS>"))})();(function staticFields(){$.dsH=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ebi","dzU",()=>Symbol("jsBoxedDartObjectProperty"))})()};
(a=>{a["KfOuDgo8HeEv0Ue6pU4+uFA7YqI="]=a.current})($__dart_deferred_initializers__);