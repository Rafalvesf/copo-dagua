((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
d8S(d){var x=C.aT('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.b_(d,"\\","\\\\")
return'"'+C.b_(x,'"','\\"')+'"'},
oz:function oz(d,e){this.a=d
this.b=e},
FG:function FG(d,e,f){this.a=d
this.b=e
this.c=f},
boU:function boU(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[123],B)
A=c[231]
B.oz.prototype={
I(){return"PostgresChangeFilterType."+this.b},
gbCT(){var x,w=this
A:{if(A.a5W===w){x="in"
break A}if(A.bPJ===w){x="is"
break A}if(A.bPC===w){x="isdistinct"
break A}if(A.yi===w||A.bPz===w||A.bPD===w||A.bPE===w||A.bPF===w||A.bPG===w||A.bPH===w||A.bPI===w||A.bPA===w||A.bPB===w){x=w.b
break A}x=null}return x}}
B.FG.prototype={
k(d){var x=this,w=x.a
if(w===A.a5W)return x.b+"=in.("+C.p(y.h.a(x.c).dm(0,new B.boU(),y.g).a2(0,","))+")"
return x.b+"="+w.gbCT()+"."+B.d8S(x.c)}}
var z=a.updateTypes([])
B.boU.prototype={
$1(d){return B.d8S(d)},
$S:87};(function inheritance(){var x=a.inherit
x(B.oz,C.fi)
x(B.FG,C.N)
x(B.boU,C.bx)})()
var y={h:C.C("z<@>"),g:C.C("c")};(function constants(){A.yi=new B.oz(0,"eq")
A.bPz=new B.oz(1,"neq")
A.bPA=new B.oz(10,"match")
A.bPB=new B.oz(11,"imatch")
A.bPC=new B.oz(12,"isDistinct")
A.bPD=new B.oz(2,"lt")
A.bPE=new B.oz(3,"lte")
A.bPF=new B.oz(4,"gt")
A.bPG=new B.oz(5,"gte")
A.a5W=new B.oz(6,"inFilter")
A.bPH=new B.oz(7,"like")
A.bPI=new B.oz(8,"ilike")
A.bPJ=new B.oz(9,"isFilter")})()};
(a=>{a["+OzheIyyfpRzn9szUsgcCG5M64Y="]=a.current})($__dart_deferred_initializers__);