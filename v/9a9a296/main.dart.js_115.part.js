((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
dfk(d){var x=C.aV('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aR(d,"\\","\\\\")
return'"'+C.aR(x,'"','\\"')+'"'},
oG:function oG(d,e){this.a=d
this.b=e},
G2:function G2(d,e,f){this.a=d
this.b=e
this.c=f},
bqD:function bqD(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[121],B)
A=c[228]
B.oG.prototype={
J(){return"PostgresChangeFilterType."+this.b},
gbFm(){var x,w=this
A:{if(A.a6H===w){x="in"
break A}if(A.bRf===w){x="is"
break A}if(A.bR8===w){x="isdistinct"
break A}if(A.yG===w||A.bR5===w||A.bR9===w||A.bRa===w||A.bRb===w||A.bRc===w||A.bRd===w||A.bRe===w||A.bR6===w||A.bR7===w){x=w.b
break A}x=null}return x}}
B.G2.prototype={
k(d){var x=this,w=x.a
if(w===A.a6H)return x.b+"=in.("+C.p(y.h.a(x.c).ds(0,new B.bqD(),y.g).Y(0,","))+")"
return x.b+"="+w.gbFm()+"."+B.dfk(x.c)}}
var z=a.updateTypes([])
B.bqD.prototype={
$1(d){return B.dfk(d)},
$S:88};(function inheritance(){var x=a.inherit
x(B.oG,C.fo)
x(B.G2,C.P)
x(B.bqD,C.bz)})()
var y={h:C.D("z<@>"),g:C.D("c")};(function constants(){A.yG=new B.oG(0,"eq")
A.bR5=new B.oG(1,"neq")
A.bR6=new B.oG(10,"match")
A.bR7=new B.oG(11,"imatch")
A.bR8=new B.oG(12,"isDistinct")
A.bR9=new B.oG(2,"lt")
A.bRa=new B.oG(3,"lte")
A.bRb=new B.oG(4,"gt")
A.bRc=new B.oG(5,"gte")
A.a6H=new B.oG(6,"inFilter")
A.bRd=new B.oG(7,"like")
A.bRe=new B.oG(8,"ilike")
A.bRf=new B.oG(9,"isFilter")})()};
(a=>{a["gzH1h2rfS9gft0rWdGx5s7b+/xg="]=a.current})($__dart_deferred_initializers__);