((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
d8l(d){var x=C.aU('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aY(d,"\\","\\\\")
return'"'+C.aY(x,'"','\\"')+'"'},
oy:function oy(d,e){this.a=d
this.b=e},
FA:function FA(d,e,f){this.a=d
this.b=e
this.c=f},
bpd:function bpd(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[126],B)
A=c[240]
B.oy.prototype={
I(){return"PostgresChangeFilterType."+this.b},
gbCL(){var x,w=this
A:{if(A.a5W===w){x="in"
break A}if(A.bPX===w){x="is"
break A}if(A.bPQ===w){x="isdistinct"
break A}if(A.ye===w||A.bPN===w||A.bPR===w||A.bPS===w||A.bPT===w||A.bPU===w||A.bPV===w||A.bPW===w||A.bPO===w||A.bPP===w){x=w.b
break A}x=null}return x}}
B.FA.prototype={
k(d){var x=this,w=x.a
if(w===A.a5W)return x.b+"=in.("+C.p(y.h.a(x.c).dq(0,new B.bpd(),y.g).a2(0,","))+")"
return x.b+"="+w.gbCL()+"."+B.d8l(x.c)}}
var z=a.updateTypes([])
B.bpd.prototype={
$1(d){return B.d8l(d)},
$S:85};(function inheritance(){var x=a.inherit
x(B.oy,C.fm)
x(B.FA,C.M)
x(B.bpd,C.bv)})()
var y={h:C.B("A<@>"),g:C.B("c")};(function constants(){A.ye=new B.oy(0,"eq")
A.bPN=new B.oy(1,"neq")
A.bPO=new B.oy(10,"match")
A.bPP=new B.oy(11,"imatch")
A.bPQ=new B.oy(12,"isDistinct")
A.bPR=new B.oy(2,"lt")
A.bPS=new B.oy(3,"lte")
A.bPT=new B.oy(4,"gt")
A.bPU=new B.oy(5,"gte")
A.a5W=new B.oy(6,"inFilter")
A.bPV=new B.oy(7,"like")
A.bPW=new B.oy(8,"ilike")
A.bPX=new B.oy(9,"isFilter")})()};
(a=>{a["kLKUzvFPcaAAEF0crOujqHnm9kU="]=a.current})($__dart_deferred_initializers__);