((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
d98(d){var x=C.aT('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aZ(d,"\\","\\\\")
return'"'+C.aZ(x,'"','\\"')+'"'},
oA:function oA(d,e){this.a=d
this.b=e},
FE:function FE(d,e,f){this.a=d
this.b=e
this.c=f},
bpw:function bpw(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[124],B)
A=c[236]
B.oA.prototype={
I(){return"PostgresChangeFilterType."+this.b},
gbCV(){var x,w=this
A:{if(A.a62===w){x="in"
break A}if(A.bQr===w){x="is"
break A}if(A.bQk===w){x="isdistinct"
break A}if(A.ye===w||A.bQh===w||A.bQl===w||A.bQm===w||A.bQn===w||A.bQo===w||A.bQp===w||A.bQq===w||A.bQi===w||A.bQj===w){x=w.b
break A}x=null}return x}}
B.FE.prototype={
k(d){var x=this,w=x.a
if(w===A.a62)return x.b+"=in.("+C.p(y.h.a(x.c).dr(0,new B.bpw(),y.g).a2(0,","))+")"
return x.b+"="+w.gbCV()+"."+B.d98(x.c)}}
var z=a.updateTypes([])
B.bpw.prototype={
$1(d){return B.d98(d)},
$S:87};(function inheritance(){var x=a.inherit
x(B.oA,C.fm)
x(B.FE,C.N)
x(B.bpw,C.by)})()
var y={h:C.C("A<@>"),g:C.C("c")};(function constants(){A.ye=new B.oA(0,"eq")
A.bQh=new B.oA(1,"neq")
A.bQi=new B.oA(10,"match")
A.bQj=new B.oA(11,"imatch")
A.bQk=new B.oA(12,"isDistinct")
A.bQl=new B.oA(2,"lt")
A.bQm=new B.oA(3,"lte")
A.bQn=new B.oA(4,"gt")
A.bQo=new B.oA(5,"gte")
A.a62=new B.oA(6,"inFilter")
A.bQp=new B.oA(7,"like")
A.bQq=new B.oA(8,"ilike")
A.bQr=new B.oA(9,"isFilter")})()};
(a=>{a["Z/h/Il7MF5NW3lm4iO2vnTxudpA="]=a.current})($__dart_deferred_initializers__);