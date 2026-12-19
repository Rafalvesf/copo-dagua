((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
d8J(d){var x=C.aT('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aZ(d,"\\","\\\\")
return'"'+C.aZ(x,'"','\\"')+'"'},
oz:function oz(d,e){this.a=d
this.b=e},
FC:function FC(d,e,f){this.a=d
this.b=e
this.c=f},
bpp:function bpp(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[124],B)
A=c[236]
B.oz.prototype={
I(){return"PostgresChangeFilterType."+this.b},
gbCR(){var x,w=this
A:{if(A.a5Z===w){x="in"
break A}if(A.bQ7===w){x="is"
break A}if(A.bQ0===w){x="isdistinct"
break A}if(A.ye===w||A.bPY===w||A.bQ1===w||A.bQ2===w||A.bQ3===w||A.bQ4===w||A.bQ5===w||A.bQ6===w||A.bPZ===w||A.bQ_===w){x=w.b
break A}x=null}return x}}
B.FC.prototype={
k(d){var x=this,w=x.a
if(w===A.a5Z)return x.b+"=in.("+C.p(y.h.a(x.c).dq(0,new B.bpp(),y.g).a2(0,","))+")"
return x.b+"="+w.gbCR()+"."+B.d8J(x.c)}}
var z=a.updateTypes([])
B.bpp.prototype={
$1(d){return B.d8J(d)},
$S:87};(function inheritance(){var x=a.inherit
x(B.oz,C.fn)
x(B.FC,C.N)
x(B.bpp,C.bx)})()
var y={h:C.B("A<@>"),g:C.B("c")};(function constants(){A.ye=new B.oz(0,"eq")
A.bPY=new B.oz(1,"neq")
A.bPZ=new B.oz(10,"match")
A.bQ_=new B.oz(11,"imatch")
A.bQ0=new B.oz(12,"isDistinct")
A.bQ1=new B.oz(2,"lt")
A.bQ2=new B.oz(3,"lte")
A.bQ3=new B.oz(4,"gt")
A.bQ4=new B.oz(5,"gte")
A.a5Z=new B.oz(6,"inFilter")
A.bQ5=new B.oz(7,"like")
A.bQ6=new B.oz(8,"ilike")
A.bQ7=new B.oz(9,"isFilter")})()};
(a=>{a["wrWB6en808GJYNFM4KvGuKrxNqw="]=a.current})($__dart_deferred_initializers__);