((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
deJ(d){var x=C.aV('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aR(d,"\\","\\\\")
return'"'+C.aR(x,'"','\\"')+'"'},
oF:function oF(d,e){this.a=d
this.b=e},
FY:function FY(d,e,f){this.a=d
this.b=e
this.c=f},
bqw:function bqw(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[121],B)
A=c[227]
B.oF.prototype={
J(){return"PostgresChangeFilterType."+this.b},
gbFf(){var x,w=this
A:{if(A.a6A===w){x="in"
break A}if(A.bR2===w){x="is"
break A}if(A.bQW===w){x="isdistinct"
break A}if(A.yD===w||A.bQT===w||A.bQX===w||A.bQY===w||A.bQZ===w||A.bR_===w||A.bR0===w||A.bR1===w||A.bQU===w||A.bQV===w){x=w.b
break A}x=null}return x}}
B.FY.prototype={
k(d){var x=this,w=x.a
if(w===A.a6A)return x.b+"=in.("+C.o(y.h.a(x.c).dt(0,new B.bqw(),y.g).Z(0,","))+")"
return x.b+"="+w.gbFf()+"."+B.deJ(x.c)}}
var z=a.updateTypes([])
B.bqw.prototype={
$1(d){return B.deJ(d)},
$S:89};(function inheritance(){var x=a.inherit
x(B.oF,C.fs)
x(B.FY,C.P)
x(B.bqw,C.bA)})()
var y={h:C.D("z<@>"),g:C.D("c")};(function constants(){A.yD=new B.oF(0,"eq")
A.bQT=new B.oF(1,"neq")
A.bQU=new B.oF(10,"match")
A.bQV=new B.oF(11,"imatch")
A.bQW=new B.oF(12,"isDistinct")
A.bQX=new B.oF(2,"lt")
A.bQY=new B.oF(3,"lte")
A.bQZ=new B.oF(4,"gt")
A.bR_=new B.oF(5,"gte")
A.a6A=new B.oF(6,"inFilter")
A.bR0=new B.oF(7,"like")
A.bR1=new B.oF(8,"ilike")
A.bR2=new B.oF(9,"isFilter")})()};
(a=>{a["2SkgY9aEJmfUj2U/elOpJ0cTX0U="]=a.current})($__dart_deferred_initializers__);