((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
dfR(d){var x=C.aV('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aQ(d,"\\","\\\\")
return'"'+C.aQ(x,'"','\\"')+'"'},
oE:function oE(d,e){this.a=d
this.b=e},
G4:function G4(d,e,f){this.a=d
this.b=e
this.c=f},
bqH:function bqH(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[123],B)
A=c[233]
B.oE.prototype={
J(){return"PostgresChangeFilterType."+this.b},
gbFf(){var x,w=this
A:{if(A.a6X===w){x="in"
break A}if(A.bRE===w){x="is"
break A}if(A.bRx===w){x="isdistinct"
break A}if(A.yI===w||A.bRu===w||A.bRy===w||A.bRz===w||A.bRA===w||A.bRB===w||A.bRC===w||A.bRD===w||A.bRv===w||A.bRw===w){x=w.b
break A}x=null}return x}}
B.G4.prototype={
k(d){var x=this,w=x.a
if(w===A.a6X)return x.b+"=in.("+C.p(y.h.a(x.c).dt(0,new B.bqH(),y.g).Z(0,","))+")"
return x.b+"="+w.gbFf()+"."+B.dfR(x.c)}}
var z=a.updateTypes([])
B.bqH.prototype={
$1(d){return B.dfR(d)},
$S:92};(function inheritance(){var x=a.inherit
x(B.oE,C.fo)
x(B.G4,C.O)
x(B.bqH,C.bw)})()
var y={h:C.A("z<@>"),g:C.A("c")};(function constants(){A.yI=new B.oE(0,"eq")
A.bRu=new B.oE(1,"neq")
A.bRv=new B.oE(10,"match")
A.bRw=new B.oE(11,"imatch")
A.bRx=new B.oE(12,"isDistinct")
A.bRy=new B.oE(2,"lt")
A.bRz=new B.oE(3,"lte")
A.bRA=new B.oE(4,"gt")
A.bRB=new B.oE(5,"gte")
A.a6X=new B.oE(6,"inFilter")
A.bRC=new B.oE(7,"like")
A.bRD=new B.oE(8,"ilike")
A.bRE=new B.oE(9,"isFilter")})()};
(a=>{a["maKNJ5e/qsEp+eyKF71j7v/UO3U="]=a.current})($__dart_deferred_initializers__);