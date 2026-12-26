((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
deW(d){var x=C.aV('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aR(d,"\\","\\\\")
return'"'+C.aR(x,'"','\\"')+'"'},
oG:function oG(d,e){this.a=d
this.b=e},
G0:function G0(d,e,f){this.a=d
this.b=e
this.c=f},
bqv:function bqv(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[121],B)
A=c[228]
B.oG.prototype={
J(){return"PostgresChangeFilterType."+this.b},
gbFi(){var x,w=this
A:{if(A.a6F===w){x="in"
break A}if(A.bR8===w){x="is"
break A}if(A.bR1===w){x="isdistinct"
break A}if(A.yG===w||A.bQZ===w||A.bR2===w||A.bR3===w||A.bR4===w||A.bR5===w||A.bR6===w||A.bR7===w||A.bR_===w||A.bR0===w){x=w.b
break A}x=null}return x}}
B.G0.prototype={
k(d){var x=this,w=x.a
if(w===A.a6F)return x.b+"=in.("+C.p(y.h.a(x.c).ds(0,new B.bqv(),y.g).Z(0,","))+")"
return x.b+"="+w.gbFi()+"."+B.deW(x.c)}}
var z=a.updateTypes([])
B.bqv.prototype={
$1(d){return B.deW(d)},
$S:88};(function inheritance(){var x=a.inherit
x(B.oG,C.fn)
x(B.G0,C.O)
x(B.bqv,C.bz)})()
var y={h:C.D("z<@>"),g:C.D("c")};(function constants(){A.yG=new B.oG(0,"eq")
A.bQZ=new B.oG(1,"neq")
A.bR_=new B.oG(10,"match")
A.bR0=new B.oG(11,"imatch")
A.bR1=new B.oG(12,"isDistinct")
A.bR2=new B.oG(2,"lt")
A.bR3=new B.oG(3,"lte")
A.bR4=new B.oG(4,"gt")
A.bR5=new B.oG(5,"gte")
A.a6F=new B.oG(6,"inFilter")
A.bR6=new B.oG(7,"like")
A.bR7=new B.oG(8,"ilike")
A.bR8=new B.oG(9,"isFilter")})()};
(a=>{a["8bE+nblxhgaIl3TPbTNIMATN7CU="]=a.current})($__dart_deferred_initializers__);