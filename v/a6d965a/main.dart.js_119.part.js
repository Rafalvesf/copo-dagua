((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
duS(d){var x=C.aW('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.C(d)))return d
x=C.aN(d,"\\","\\\\")
return'"'+C.aN(x,'"','\\"')+'"'},
pj:function pj(d,e){this.a=d
this.b=e},
Hj:function Hj(d,e,f){this.a=d
this.b=e
this.c=f},
bwN:function bwN(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[137],B)
A=c[262]
B.pj.prototype={
J(){return"PostgresChangeFilterType."+this.b},
gbND(){var x,w=this
A:{if(A.a8k===w){x="in"
break A}if(A.bUy===w){x="is"
break A}if(A.bUr===w){x="isdistinct"
break A}if(A.zB===w||A.bUo===w||A.bUs===w||A.bUt===w||A.bUu===w||A.bUv===w||A.bUw===w||A.bUx===w||A.bUp===w||A.bUq===w){x=w.b
break A}x=null}return x}}
B.Hj.prototype={
k(d){var x=this,w=x.a
if(w===A.a8k)return x.b+"=in.("+C.o(y.h.a(x.c).dG(0,new B.bwN(),y.g).Z(0,","))+")"
return x.b+"="+w.gbND()+"."+B.duS(x.c)}}
var z=a.updateTypes([])
B.bwN.prototype={
$1(d){return B.duS(d)},
$S:70};(function inheritance(){var x=a.inherit
x(B.pj,C.ff)
x(B.Hj,C.P)
x(B.bwN,C.bs)})()
var y={h:C.B("D<@>"),g:C.B("c")};(function constants(){A.zB=new B.pj(0,"eq")
A.bUo=new B.pj(1,"neq")
A.bUp=new B.pj(10,"match")
A.bUq=new B.pj(11,"imatch")
A.bUr=new B.pj(12,"isDistinct")
A.bUs=new B.pj(2,"lt")
A.bUt=new B.pj(3,"lte")
A.bUu=new B.pj(4,"gt")
A.bUv=new B.pj(5,"gte")
A.a8k=new B.pj(6,"inFilter")
A.bUw=new B.pj(7,"like")
A.bUx=new B.pj(8,"ilike")
A.bUy=new B.pj(9,"isFilter")})()};
(a=>{a["xlIRv7kh8ZsFTlg+3UIUZ9Hux3I="]=a.current})($__dart_deferred_initializers__);