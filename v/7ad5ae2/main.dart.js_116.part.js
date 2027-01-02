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
A:{if(A.a6L===w){x="in"
break A}if(A.bRk===w){x="is"
break A}if(A.bRd===w){x="isdistinct"
break A}if(A.yH===w||A.bRa===w||A.bRe===w||A.bRf===w||A.bRg===w||A.bRh===w||A.bRi===w||A.bRj===w||A.bRb===w||A.bRc===w){x=w.b
break A}x=null}return x}}
B.G2.prototype={
k(d){var x=this,w=x.a
if(w===A.a6L)return x.b+"=in.("+C.p(y.h.a(x.c).ds(0,new B.bqD(),y.g).Y(0,","))+")"
return x.b+"="+w.gbFm()+"."+B.dfk(x.c)}}
var z=a.updateTypes([])
B.bqD.prototype={
$1(d){return B.dfk(d)},
$S:88};(function inheritance(){var x=a.inherit
x(B.oG,C.fo)
x(B.G2,C.P)
x(B.bqD,C.bz)})()
var y={h:C.D("z<@>"),g:C.D("c")};(function constants(){A.yH=new B.oG(0,"eq")
A.bRa=new B.oG(1,"neq")
A.bRb=new B.oG(10,"match")
A.bRc=new B.oG(11,"imatch")
A.bRd=new B.oG(12,"isDistinct")
A.bRe=new B.oG(2,"lt")
A.bRf=new B.oG(3,"lte")
A.bRg=new B.oG(4,"gt")
A.bRh=new B.oG(5,"gte")
A.a6L=new B.oG(6,"inFilter")
A.bRi=new B.oG(7,"like")
A.bRj=new B.oG(8,"ilike")
A.bRk=new B.oG(9,"isFilter")})()};
(a=>{a["3tzgEAyLMDnbu0L+HSQ/xZKt6Vw="]=a.current})($__dart_deferred_initializers__);