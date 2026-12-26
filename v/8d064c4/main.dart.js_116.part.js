((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
df3(d){var x=C.aV('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aR(d,"\\","\\\\")
return'"'+C.aR(x,'"','\\"')+'"'},
oH:function oH(d,e){this.a=d
this.b=e},
G1:function G1(d,e,f){this.a=d
this.b=e
this.c=f},
bqz:function bqz(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[121],B)
A=c[227]
B.oH.prototype={
J(){return"PostgresChangeFilterType."+this.b},
gbFl(){var x,w=this
A:{if(A.a6G===w){x="in"
break A}if(A.bRd===w){x="is"
break A}if(A.bR6===w){x="isdistinct"
break A}if(A.yJ===w||A.bR3===w||A.bR7===w||A.bR8===w||A.bR9===w||A.bRa===w||A.bRb===w||A.bRc===w||A.bR4===w||A.bR5===w){x=w.b
break A}x=null}return x}}
B.G1.prototype={
k(d){var x=this,w=x.a
if(w===A.a6G)return x.b+"=in.("+C.p(y.h.a(x.c).ds(0,new B.bqz(),y.g).Z(0,","))+")"
return x.b+"="+w.gbFl()+"."+B.df3(x.c)}}
var z=a.updateTypes([])
B.bqz.prototype={
$1(d){return B.df3(d)},
$S:88};(function inheritance(){var x=a.inherit
x(B.oH,C.fn)
x(B.G1,C.O)
x(B.bqz,C.bz)})()
var y={h:C.D("z<@>"),g:C.D("c")};(function constants(){A.yJ=new B.oH(0,"eq")
A.bR3=new B.oH(1,"neq")
A.bR4=new B.oH(10,"match")
A.bR5=new B.oH(11,"imatch")
A.bR6=new B.oH(12,"isDistinct")
A.bR7=new B.oH(2,"lt")
A.bR8=new B.oH(3,"lte")
A.bR9=new B.oH(4,"gt")
A.bRa=new B.oH(5,"gte")
A.a6G=new B.oH(6,"inFilter")
A.bRb=new B.oH(7,"like")
A.bRc=new B.oH(8,"ilike")
A.bRd=new B.oH(9,"isFilter")})()};
(a=>{a["AVXsPqVeSb/bVvoQ6B2tCRjsEyM="]=a.current})($__dart_deferred_initializers__);