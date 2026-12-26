((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
dc4(d){var x=C.aV('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aU(d,"\\","\\\\")
return'"'+C.aU(x,'"','\\"')+'"'},
oA:function oA(d,e){this.a=d
this.b=e},
FI:function FI(d,e,f){this.a=d
this.b=e
this.c=f},
bq4:function bq4(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[120],B)
A=c[220]
B.oA.prototype={
J(){return"PostgresChangeFilterType."+this.b},
gbEN(){var x,w=this
A:{if(A.a6p===w){x="in"
break A}if(A.bQZ===w){x="is"
break A}if(A.bQS===w){x="isdistinct"
break A}if(A.yr===w||A.bQP===w||A.bQT===w||A.bQU===w||A.bQV===w||A.bQW===w||A.bQX===w||A.bQY===w||A.bQQ===w||A.bQR===w){x=w.b
break A}x=null}return x}}
B.FI.prototype={
k(d){var x=this,w=x.a
if(w===A.a6p)return x.b+"=in.("+C.p(y.h.a(x.c).dr(0,new B.bq4(),y.g).a0(0,","))+")"
return x.b+"="+w.gbEN()+"."+B.dc4(x.c)}}
var z=a.updateTypes([])
B.bq4.prototype={
$1(d){return B.dc4(d)},
$S:89};(function inheritance(){var x=a.inherit
x(B.oA,C.fu)
x(B.FI,C.P)
x(B.bq4,C.bF)})()
var y={h:C.C("z<@>"),g:C.C("c")};(function constants(){A.yr=new B.oA(0,"eq")
A.bQP=new B.oA(1,"neq")
A.bQQ=new B.oA(10,"match")
A.bQR=new B.oA(11,"imatch")
A.bQS=new B.oA(12,"isDistinct")
A.bQT=new B.oA(2,"lt")
A.bQU=new B.oA(3,"lte")
A.bQV=new B.oA(4,"gt")
A.bQW=new B.oA(5,"gte")
A.a6p=new B.oA(6,"inFilter")
A.bQX=new B.oA(7,"like")
A.bQY=new B.oA(8,"ilike")
A.bQZ=new B.oA(9,"isFilter")})()};
(a=>{a["I574+D8GFyT7zJVteZ5OpIGCmNE="]=a.current})($__dart_deferred_initializers__);