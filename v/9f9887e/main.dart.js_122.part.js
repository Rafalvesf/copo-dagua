((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
d7W(d){var x=C.aU('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.C(d)))return d
x=C.aY(d,"\\","\\\\")
return'"'+C.aY(x,'"','\\"')+'"'},
oB:function oB(d,e){this.a=d
this.b=e},
Fw:function Fw(d,e,f){this.a=d
this.b=e
this.c=f},
bp9:function bp9(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[125],B)
A=c[241]
B.oB.prototype={
I(){return"PostgresChangeFilterType."+this.b},
gbCJ(){var x,w=this
A:{if(A.a5W===w){x="in"
break A}if(A.bPG===w){x="is"
break A}if(A.bPz===w){x="isdistinct"
break A}if(A.y7===w||A.bPw===w||A.bPA===w||A.bPB===w||A.bPC===w||A.bPD===w||A.bPE===w||A.bPF===w||A.bPx===w||A.bPy===w){x=w.b
break A}x=null}return x}}
B.Fw.prototype={
k(d){var x=this,w=x.a
if(w===A.a5W)return x.b+"=in.("+C.p(y.h.a(x.c).dq(0,new B.bp9(),y.g).a0(0,","))+")"
return x.b+"="+w.gbCJ()+"."+B.d7W(x.c)}}
var z=a.updateTypes([])
B.bp9.prototype={
$1(d){return B.d7W(d)},
$S:83};(function inheritance(){var x=a.inherit
x(B.oB,C.fj)
x(B.Fw,C.L)
x(B.bp9,C.bv)})()
var y={h:C.A("y<@>"),g:C.A("c")};(function constants(){A.y7=new B.oB(0,"eq")
A.bPw=new B.oB(1,"neq")
A.bPx=new B.oB(10,"match")
A.bPy=new B.oB(11,"imatch")
A.bPz=new B.oB(12,"isDistinct")
A.bPA=new B.oB(2,"lt")
A.bPB=new B.oB(3,"lte")
A.bPC=new B.oB(4,"gt")
A.bPD=new B.oB(5,"gte")
A.a5W=new B.oB(6,"inFilter")
A.bPE=new B.oB(7,"like")
A.bPF=new B.oB(8,"ilike")
A.bPG=new B.oB(9,"isFilter")})()};
(a=>{a["ROb5QdiHWezOkllgKCmQoHaf538="]=a.current})($__dart_deferred_initializers__);