((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
dfi(d){var x=C.aV('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aQ(d,"\\","\\\\")
return'"'+C.aQ(x,'"','\\"')+'"'},
oF:function oF(d,e){this.a=d
this.b=e},
G3:function G3(d,e,f){this.a=d
this.b=e
this.c=f},
bqE:function bqE(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[120],B)
A=c[226]
B.oF.prototype={
J(){return"PostgresChangeFilterType."+this.b},
gbFk(){var x,w=this
A:{if(A.a6F===w){x="in"
break A}if(A.bRc===w){x="is"
break A}if(A.bR5===w){x="isdistinct"
break A}if(A.yI===w||A.bR2===w||A.bR6===w||A.bR7===w||A.bR8===w||A.bR9===w||A.bRa===w||A.bRb===w||A.bR3===w||A.bR4===w){x=w.b
break A}x=null}return x}}
B.G3.prototype={
k(d){var x=this,w=x.a
if(w===A.a6F)return x.b+"=in.("+C.o(y.h.a(x.c).dt(0,new B.bqE(),y.g).Y(0,","))+")"
return x.b+"="+w.gbFk()+"."+B.dfi(x.c)}}
var z=a.updateTypes([])
B.bqE.prototype={
$1(d){return B.dfi(d)},
$S:87};(function inheritance(){var x=a.inherit
x(B.oF,C.fs)
x(B.G3,C.P)
x(B.bqE,C.bA)})()
var y={h:C.D("z<@>"),g:C.D("c")};(function constants(){A.yI=new B.oF(0,"eq")
A.bR2=new B.oF(1,"neq")
A.bR3=new B.oF(10,"match")
A.bR4=new B.oF(11,"imatch")
A.bR5=new B.oF(12,"isDistinct")
A.bR6=new B.oF(2,"lt")
A.bR7=new B.oF(3,"lte")
A.bR8=new B.oF(4,"gt")
A.bR9=new B.oF(5,"gte")
A.a6F=new B.oF(6,"inFilter")
A.bRa=new B.oF(7,"like")
A.bRb=new B.oF(8,"ilike")
A.bRc=new B.oF(9,"isFilter")})()};
(a=>{a["dl7fd9OjyYi7oVN5JkuS0wg5KgM="]=a.current})($__dart_deferred_initializers__);