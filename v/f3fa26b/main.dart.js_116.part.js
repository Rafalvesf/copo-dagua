((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
dfQ(d){var x=C.aV('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aR(d,"\\","\\\\")
return'"'+C.aR(x,'"','\\"')+'"'},
oF:function oF(d,e){this.a=d
this.b=e},
G2:function G2(d,e,f){this.a=d
this.b=e
this.c=f},
bqL:function bqL(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[121],B)
A=c[229]
B.oF.prototype={
J(){return"PostgresChangeFilterType."+this.b},
gbFt(){var x,w=this
A:{if(A.a6W===w){x="in"
break A}if(A.bRF===w){x="is"
break A}if(A.bRy===w){x="isdistinct"
break A}if(A.yJ===w||A.bRv===w||A.bRz===w||A.bRA===w||A.bRB===w||A.bRC===w||A.bRD===w||A.bRE===w||A.bRw===w||A.bRx===w){x=w.b
break A}x=null}return x}}
B.G2.prototype={
k(d){var x=this,w=x.a
if(w===A.a6W)return x.b+"=in.("+C.p(y.h.a(x.c).dt(0,new B.bqL(),y.g).Y(0,","))+")"
return x.b+"="+w.gbFt()+"."+B.dfQ(x.c)}}
var z=a.updateTypes([])
B.bqL.prototype={
$1(d){return B.dfQ(d)},
$S:89};(function inheritance(){var x=a.inherit
x(B.oF,C.fo)
x(B.G2,C.P)
x(B.bqL,C.bz)})()
var y={h:C.D("z<@>"),g:C.D("c")};(function constants(){A.yJ=new B.oF(0,"eq")
A.bRv=new B.oF(1,"neq")
A.bRw=new B.oF(10,"match")
A.bRx=new B.oF(11,"imatch")
A.bRy=new B.oF(12,"isDistinct")
A.bRz=new B.oF(2,"lt")
A.bRA=new B.oF(3,"lte")
A.bRB=new B.oF(4,"gt")
A.bRC=new B.oF(5,"gte")
A.a6W=new B.oF(6,"inFilter")
A.bRD=new B.oF(7,"like")
A.bRE=new B.oF(8,"ilike")
A.bRF=new B.oF(9,"isFilter")})()};
(a=>{a["zF5qX9JaqIaqb8rY2XBGk1g4S+I="]=a.current})($__dart_deferred_initializers__);