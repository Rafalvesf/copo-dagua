((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
dfi(d){var x=C.aV('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aQ(d,"\\","\\\\")
return'"'+C.aQ(x,'"','\\"')+'"'},
oG:function oG(d,e){this.a=d
this.b=e},
G3:function G3(d,e,f){this.a=d
this.b=e
this.c=f},
bqE:function bqE(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[120],B)
A=c[226]
B.oG.prototype={
J(){return"PostgresChangeFilterType."+this.b},
gbFk(){var x,w=this
A:{if(A.a6F===w){x="in"
break A}if(A.bRd===w){x="is"
break A}if(A.bR6===w){x="isdistinct"
break A}if(A.yI===w||A.bR3===w||A.bR7===w||A.bR8===w||A.bR9===w||A.bRa===w||A.bRb===w||A.bRc===w||A.bR4===w||A.bR5===w){x=w.b
break A}x=null}return x}}
B.G3.prototype={
k(d){var x=this,w=x.a
if(w===A.a6F)return x.b+"=in.("+C.o(y.h.a(x.c).dt(0,new B.bqE(),y.g).Y(0,","))+")"
return x.b+"="+w.gbFk()+"."+B.dfi(x.c)}}
var z=a.updateTypes([])
B.bqE.prototype={
$1(d){return B.dfi(d)},
$S:87};(function inheritance(){var x=a.inherit
x(B.oG,C.fs)
x(B.G3,C.P)
x(B.bqE,C.bA)})()
var y={h:C.D("z<@>"),g:C.D("c")};(function constants(){A.yI=new B.oG(0,"eq")
A.bR3=new B.oG(1,"neq")
A.bR4=new B.oG(10,"match")
A.bR5=new B.oG(11,"imatch")
A.bR6=new B.oG(12,"isDistinct")
A.bR7=new B.oG(2,"lt")
A.bR8=new B.oG(3,"lte")
A.bR9=new B.oG(4,"gt")
A.bRa=new B.oG(5,"gte")
A.a6F=new B.oG(6,"inFilter")
A.bRb=new B.oG(7,"like")
A.bRc=new B.oG(8,"ilike")
A.bRd=new B.oG(9,"isFilter")})()};
(a=>{a["J8SjwXXaJNZHB279ogj4HM5nnfM="]=a.current})($__dart_deferred_initializers__);