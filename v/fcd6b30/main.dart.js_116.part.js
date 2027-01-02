((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
dfb(d){var x=C.aV('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aR(d,"\\","\\\\")
return'"'+C.aR(x,'"','\\"')+'"'},
oG:function oG(d,e){this.a=d
this.b=e},
G1:function G1(d,e,f){this.a=d
this.b=e
this.c=f},
bqz:function bqz(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[121],B)
A=c[228]
B.oG.prototype={
J(){return"PostgresChangeFilterType."+this.b},
gbFl(){var x,w=this
A:{if(A.a6G===w){x="in"
break A}if(A.bRa===w){x="is"
break A}if(A.bR3===w){x="isdistinct"
break A}if(A.yI===w||A.bR0===w||A.bR4===w||A.bR5===w||A.bR6===w||A.bR7===w||A.bR8===w||A.bR9===w||A.bR1===w||A.bR2===w){x=w.b
break A}x=null}return x}}
B.G1.prototype={
k(d){var x=this,w=x.a
if(w===A.a6G)return x.b+"=in.("+C.p(y.h.a(x.c).ds(0,new B.bqz(),y.g).Z(0,","))+")"
return x.b+"="+w.gbFl()+"."+B.dfb(x.c)}}
var z=a.updateTypes([])
B.bqz.prototype={
$1(d){return B.dfb(d)},
$S:88};(function inheritance(){var x=a.inherit
x(B.oG,C.fn)
x(B.G1,C.O)
x(B.bqz,C.bz)})()
var y={h:C.D("z<@>"),g:C.D("c")};(function constants(){A.yI=new B.oG(0,"eq")
A.bR0=new B.oG(1,"neq")
A.bR1=new B.oG(10,"match")
A.bR2=new B.oG(11,"imatch")
A.bR3=new B.oG(12,"isDistinct")
A.bR4=new B.oG(2,"lt")
A.bR5=new B.oG(3,"lte")
A.bR6=new B.oG(4,"gt")
A.bR7=new B.oG(5,"gte")
A.a6G=new B.oG(6,"inFilter")
A.bR8=new B.oG(7,"like")
A.bR9=new B.oG(8,"ilike")
A.bRa=new B.oG(9,"isFilter")})()};
(a=>{a["gb50Avg8XisPbRIgbVS9n0m8rgU="]=a.current})($__dart_deferred_initializers__);