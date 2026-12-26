((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
d8c(d){var x=C.aU('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aZ(d,"\\","\\\\")
return'"'+C.aZ(x,'"','\\"')+'"'},
oB:function oB(d,e){this.a=d
this.b=e},
Fx:function Fx(d,e,f){this.a=d
this.b=e
this.c=f},
bp6:function bp6(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[124],B)
A=c[239]
B.oB.prototype={
I(){return"PostgresChangeFilterType."+this.b},
gbCK(){var x,w=this
A:{if(A.a6_===w){x="in"
break A}if(A.bPr===w){x="is"
break A}if(A.bPk===w){x="isdistinct"
break A}if(A.yc===w||A.bPh===w||A.bPl===w||A.bPm===w||A.bPn===w||A.bPo===w||A.bPp===w||A.bPq===w||A.bPi===w||A.bPj===w){x=w.b
break A}x=null}return x}}
B.Fx.prototype={
k(d){var x=this,w=x.a
if(w===A.a6_)return x.b+"=in.("+C.p(y.h.a(x.c).dq(0,new B.bp6(),y.g).a0(0,","))+")"
return x.b+"="+w.gbCK()+"."+B.d8c(x.c)}}
var z=a.updateTypes([])
B.bp6.prototype={
$1(d){return B.d8c(d)},
$S:88};(function inheritance(){var x=a.inherit
x(B.oB,C.fk)
x(B.Fx,C.M)
x(B.bp6,C.bt)})()
var y={h:C.B("A<@>"),g:C.B("c")};(function constants(){A.yc=new B.oB(0,"eq")
A.bPh=new B.oB(1,"neq")
A.bPi=new B.oB(10,"match")
A.bPj=new B.oB(11,"imatch")
A.bPk=new B.oB(12,"isDistinct")
A.bPl=new B.oB(2,"lt")
A.bPm=new B.oB(3,"lte")
A.bPn=new B.oB(4,"gt")
A.bPo=new B.oB(5,"gte")
A.a6_=new B.oB(6,"inFilter")
A.bPp=new B.oB(7,"like")
A.bPq=new B.oB(8,"ilike")
A.bPr=new B.oB(9,"isFilter")})()};
(a=>{a["HjkHIITLJn8ToGUS+kuM/eDfLtI="]=a.current})($__dart_deferred_initializers__);