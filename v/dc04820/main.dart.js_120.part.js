((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
dbI(d){var x=C.aV('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aU(d,"\\","\\\\")
return'"'+C.aU(x,'"','\\"')+'"'},
oz:function oz(d,e){this.a=d
this.b=e},
FE:function FE(d,e,f){this.a=d
this.b=e
this.c=f},
bpU:function bpU(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[119],B)
A=c[219]
B.oz.prototype={
J(){return"PostgresChangeFilterType."+this.b},
gbEM(){var x,w=this
A:{if(A.a6p===w){x="in"
break A}if(A.bQR===w){x="is"
break A}if(A.bQK===w){x="isdistinct"
break A}if(A.yq===w||A.bQH===w||A.bQL===w||A.bQM===w||A.bQN===w||A.bQO===w||A.bQP===w||A.bQQ===w||A.bQI===w||A.bQJ===w){x=w.b
break A}x=null}return x}}
B.FE.prototype={
k(d){var x=this,w=x.a
if(w===A.a6p)return x.b+"=in.("+C.p(y.h.a(x.c).dr(0,new B.bpU(),y.g).a_(0,","))+")"
return x.b+"="+w.gbEM()+"."+B.dbI(x.c)}}
var z=a.updateTypes([])
B.bpU.prototype={
$1(d){return B.dbI(d)},
$S:93};(function inheritance(){var x=a.inherit
x(B.oz,C.ft)
x(B.FE,C.P)
x(B.bpU,C.bE)})()
var y={h:C.C("z<@>"),g:C.C("c")};(function constants(){A.yq=new B.oz(0,"eq")
A.bQH=new B.oz(1,"neq")
A.bQI=new B.oz(10,"match")
A.bQJ=new B.oz(11,"imatch")
A.bQK=new B.oz(12,"isDistinct")
A.bQL=new B.oz(2,"lt")
A.bQM=new B.oz(3,"lte")
A.bQN=new B.oz(4,"gt")
A.bQO=new B.oz(5,"gte")
A.a6p=new B.oz(6,"inFilter")
A.bQP=new B.oz(7,"like")
A.bQQ=new B.oz(8,"ilike")
A.bQR=new B.oz(9,"isFilter")})()};
(a=>{a["sTAgzTtKZ5TFFT0dwGk8zyDQOJQ="]=a.current})($__dart_deferred_initializers__);