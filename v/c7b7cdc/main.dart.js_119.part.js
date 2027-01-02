((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
dvf(d){var x=C.aW('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.C(d)))return d
x=C.aN(d,"\\","\\\\")
return'"'+C.aN(x,'"','\\"')+'"'},
pk:function pk(d,e){this.a=d
this.b=e},
Hj:function Hj(d,e,f){this.a=d
this.b=e
this.c=f},
bx1:function bx1(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[137],B)
A=c[262]
B.pk.prototype={
J(){return"PostgresChangeFilterType."+this.b},
gbNI(){var x,w=this
A:{if(A.a8l===w){x="in"
break A}if(A.bUR===w){x="is"
break A}if(A.bUK===w){x="isdistinct"
break A}if(A.zF===w||A.bUH===w||A.bUL===w||A.bUM===w||A.bUN===w||A.bUO===w||A.bUP===w||A.bUQ===w||A.bUI===w||A.bUJ===w){x=w.b
break A}x=null}return x}}
B.Hj.prototype={
k(d){var x=this,w=x.a
if(w===A.a8l)return x.b+"=in.("+C.o(y.h.a(x.c).dH(0,new B.bx1(),y.g).Z(0,","))+")"
return x.b+"="+w.gbNI()+"."+B.dvf(x.c)}}
var z=a.updateTypes([])
B.bx1.prototype={
$1(d){return B.dvf(d)},
$S:71};(function inheritance(){var x=a.inherit
x(B.pk,C.fe)
x(B.Hj,C.P)
x(B.bx1,C.bs)})()
var y={h:C.B("D<@>"),g:C.B("c")};(function constants(){A.zF=new B.pk(0,"eq")
A.bUH=new B.pk(1,"neq")
A.bUI=new B.pk(10,"match")
A.bUJ=new B.pk(11,"imatch")
A.bUK=new B.pk(12,"isDistinct")
A.bUL=new B.pk(2,"lt")
A.bUM=new B.pk(3,"lte")
A.bUN=new B.pk(4,"gt")
A.bUO=new B.pk(5,"gte")
A.a8l=new B.pk(6,"inFilter")
A.bUP=new B.pk(7,"like")
A.bUQ=new B.pk(8,"ilike")
A.bUR=new B.pk(9,"isFilter")})()};
(a=>{a["rW4uvfti2MqdxZJIT8VSJcCMJb8="]=a.current})($__dart_deferred_initializers__);