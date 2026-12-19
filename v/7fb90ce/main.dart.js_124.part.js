((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
d7N(d){var x=C.aU('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aY(d,"\\","\\\\")
return'"'+C.aY(x,'"','\\"')+'"'},
oz:function oz(d,e){this.a=d
this.b=e},
Fy:function Fy(d,e,f){this.a=d
this.b=e
this.c=f},
boH:function boH(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[123],B)
A=c[229]
B.oz.prototype={
I(){return"PostgresChangeFilterType."+this.b},
gbCs(){var x,w=this
A:{if(A.a5J===w){x="in"
break A}if(A.bPe===w){x="is"
break A}if(A.bP7===w){x="isdistinct"
break A}if(A.ye===w||A.bP4===w||A.bP8===w||A.bP9===w||A.bPa===w||A.bPb===w||A.bPc===w||A.bPd===w||A.bP5===w||A.bP6===w){x=w.b
break A}x=null}return x}}
B.Fy.prototype={
k(d){var x=this,w=x.a
if(w===A.a5J)return x.b+"=in.("+C.p(y.h.a(x.c).dl(0,new B.boH(),y.g).a2(0,","))+")"
return x.b+"="+w.gbCs()+"."+B.d7N(x.c)}}
var z=a.updateTypes([])
B.boH.prototype={
$1(d){return B.d7N(d)},
$S:84};(function inheritance(){var x=a.inherit
x(B.oz,C.fi)
x(B.Fy,C.M)
x(B.boH,C.bx)})()
var y={h:C.C("A<@>"),g:C.C("c")};(function constants(){A.ye=new B.oz(0,"eq")
A.bP4=new B.oz(1,"neq")
A.bP5=new B.oz(10,"match")
A.bP6=new B.oz(11,"imatch")
A.bP7=new B.oz(12,"isDistinct")
A.bP8=new B.oz(2,"lt")
A.bP9=new B.oz(3,"lte")
A.bPa=new B.oz(4,"gt")
A.bPb=new B.oz(5,"gte")
A.a5J=new B.oz(6,"inFilter")
A.bPc=new B.oz(7,"like")
A.bPd=new B.oz(8,"ilike")
A.bPe=new B.oz(9,"isFilter")})()};
(a=>{a["iHnPSLhzOKN1DmFalDu7YZ/B5kE="]=a.current})($__dart_deferred_initializers__);