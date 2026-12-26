((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
ddI(d){var x=C.aV('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aR(d,"\\","\\\\")
return'"'+C.aR(x,'"','\\"')+'"'},
oE:function oE(d,e){this.a=d
this.b=e},
FO:function FO(d,e,f){this.a=d
this.b=e
this.c=f},
bq4:function bq4(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[123],B)
A=c[229]
B.oE.prototype={
J(){return"PostgresChangeFilterType."+this.b},
gbEU(){var x,w=this
A:{if(A.a6r===w){x="in"
break A}if(A.bQH===w){x="is"
break A}if(A.bQA===w){x="isdistinct"
break A}if(A.yA===w||A.bQx===w||A.bQB===w||A.bQC===w||A.bQD===w||A.bQE===w||A.bQF===w||A.bQG===w||A.bQy===w||A.bQz===w){x=w.b
break A}x=null}return x}}
B.FO.prototype={
k(d){var x=this,w=x.a
if(w===A.a6r)return x.b+"=in.("+C.o(y.h.a(x.c).ds(0,new B.bq4(),y.g).Z(0,","))+")"
return x.b+"="+w.gbEU()+"."+B.ddI(x.c)}}
var z=a.updateTypes([])
B.bq4.prototype={
$1(d){return B.ddI(d)},
$S:95};(function inheritance(){var x=a.inherit
x(B.oE,C.fn)
x(B.FO,C.O)
x(B.bq4,C.by)})()
var y={h:C.B("z<@>"),g:C.B("c")};(function constants(){A.yA=new B.oE(0,"eq")
A.bQx=new B.oE(1,"neq")
A.bQy=new B.oE(10,"match")
A.bQz=new B.oE(11,"imatch")
A.bQA=new B.oE(12,"isDistinct")
A.bQB=new B.oE(2,"lt")
A.bQC=new B.oE(3,"lte")
A.bQD=new B.oE(4,"gt")
A.bQE=new B.oE(5,"gte")
A.a6r=new B.oE(6,"inFilter")
A.bQF=new B.oE(7,"like")
A.bQG=new B.oE(8,"ilike")
A.bQH=new B.oE(9,"isFilter")})()};
(a=>{a["30Wr1WY+6Fcsh4cA1k0Bbxw5luw="]=a.current})($__dart_deferred_initializers__);