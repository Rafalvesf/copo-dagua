((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
ddK(d){var x=C.aV('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aS(d,"\\","\\\\")
return'"'+C.aS(x,'"','\\"')+'"'},
oG:function oG(d,e){this.a=d
this.b=e},
FP:function FP(d,e,f){this.a=d
this.b=e
this.c=f},
bq5:function bq5(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[125],B)
A=c[230]
B.oG.prototype={
J(){return"PostgresChangeFilterType."+this.b},
gbEU(){var x,w=this
A:{if(A.a6t===w){x="in"
break A}if(A.bRc===w){x="is"
break A}if(A.bR5===w){x="isdistinct"
break A}if(A.yx===w||A.bR2===w||A.bR6===w||A.bR7===w||A.bR8===w||A.bR9===w||A.bRa===w||A.bRb===w||A.bR3===w||A.bR4===w){x=w.b
break A}x=null}return x}}
B.FP.prototype={
k(d){var x=this,w=x.a
if(w===A.a6t)return x.b+"=in.("+C.o(y.h.a(x.c).ds(0,new B.bq5(),y.g).Z(0,","))+")"
return x.b+"="+w.gbEU()+"."+B.ddK(x.c)}}
var z=a.updateTypes([])
B.bq5.prototype={
$1(d){return B.ddK(d)},
$S:85};(function inheritance(){var x=a.inherit
x(B.oG,C.fm)
x(B.FP,C.O)
x(B.bq5,C.bx)})()
var y={h:C.A("z<@>"),g:C.A("c")};(function constants(){A.yx=new B.oG(0,"eq")
A.bR2=new B.oG(1,"neq")
A.bR3=new B.oG(10,"match")
A.bR4=new B.oG(11,"imatch")
A.bR5=new B.oG(12,"isDistinct")
A.bR6=new B.oG(2,"lt")
A.bR7=new B.oG(3,"lte")
A.bR8=new B.oG(4,"gt")
A.bR9=new B.oG(5,"gte")
A.a6t=new B.oG(6,"inFilter")
A.bRa=new B.oG(7,"like")
A.bRb=new B.oG(8,"ilike")
A.bRc=new B.oG(9,"isFilter")})()};
(a=>{a["3HcU5I5SVweAhEBkyL0UmHsgwK4="]=a.current})($__dart_deferred_initializers__);