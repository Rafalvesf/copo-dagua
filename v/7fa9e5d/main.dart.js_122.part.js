((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
d7S(d){var x=C.aU('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.C(d)))return d
x=C.aZ(d,"\\","\\\\")
return'"'+C.aZ(x,'"','\\"')+'"'},
oB:function oB(d,e){this.a=d
this.b=e},
Fw:function Fw(d,e,f){this.a=d
this.b=e
this.c=f},
bp7:function bp7(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[125],B)
A=c[240]
B.oB.prototype={
I(){return"PostgresChangeFilterType."+this.b},
gbCJ(){var x,w=this
A:{if(A.a5W===w){x="in"
break A}if(A.bPm===w){x="is"
break A}if(A.bPf===w){x="isdistinct"
break A}if(A.ya===w||A.bPc===w||A.bPg===w||A.bPh===w||A.bPi===w||A.bPj===w||A.bPk===w||A.bPl===w||A.bPd===w||A.bPe===w){x=w.b
break A}x=null}return x}}
B.Fw.prototype={
k(d){var x=this,w=x.a
if(w===A.a5W)return x.b+"=in.("+C.p(y.h.a(x.c).dq(0,new B.bp7(),y.g).a1(0,","))+")"
return x.b+"="+w.gbCJ()+"."+B.d7S(x.c)}}
var z=a.updateTypes([])
B.bp7.prototype={
$1(d){return B.d7S(d)},
$S:83};(function inheritance(){var x=a.inherit
x(B.oB,C.fj)
x(B.Fw,C.L)
x(B.bp7,C.bz)})()
var y={h:C.B("z<@>"),g:C.B("c")};(function constants(){A.ya=new B.oB(0,"eq")
A.bPc=new B.oB(1,"neq")
A.bPd=new B.oB(10,"match")
A.bPe=new B.oB(11,"imatch")
A.bPf=new B.oB(12,"isDistinct")
A.bPg=new B.oB(2,"lt")
A.bPh=new B.oB(3,"lte")
A.bPi=new B.oB(4,"gt")
A.bPj=new B.oB(5,"gte")
A.a5W=new B.oB(6,"inFilter")
A.bPk=new B.oB(7,"like")
A.bPl=new B.oB(8,"ilike")
A.bPm=new B.oB(9,"isFilter")})()};
(a=>{a["mr9IyLaon3oBEWtcVelR4QbFgUE="]=a.current})($__dart_deferred_initializers__);