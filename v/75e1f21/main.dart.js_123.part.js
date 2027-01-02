((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
d8u(d){var x=C.aT('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aZ(d,"\\","\\\\")
return'"'+C.aZ(x,'"','\\"')+'"'},
oz:function oz(d,e){this.a=d
this.b=e},
FE:function FE(d,e,f){this.a=d
this.b=e
this.c=f},
boR:function boR(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[123],B)
A=c[231]
B.oz.prototype={
I(){return"PostgresChangeFilterType."+this.b},
gbCR(){var x,w=this
A:{if(A.a5Q===w){x="in"
break A}if(A.bPz===w){x="is"
break A}if(A.bPs===w){x="isdistinct"
break A}if(A.yg===w||A.bPp===w||A.bPt===w||A.bPu===w||A.bPv===w||A.bPw===w||A.bPx===w||A.bPy===w||A.bPq===w||A.bPr===w){x=w.b
break A}x=null}return x}}
B.FE.prototype={
k(d){var x=this,w=x.a
if(w===A.a5Q)return x.b+"=in.("+C.p(y.h.a(x.c).dm(0,new B.boR(),y.g).a2(0,","))+")"
return x.b+"="+w.gbCR()+"."+B.d8u(x.c)}}
var z=a.updateTypes([])
B.boR.prototype={
$1(d){return B.d8u(d)},
$S:87};(function inheritance(){var x=a.inherit
x(B.oz,C.fi)
x(B.FE,C.N)
x(B.boR,C.bx)})()
var y={h:C.C("z<@>"),g:C.C("c")};(function constants(){A.yg=new B.oz(0,"eq")
A.bPp=new B.oz(1,"neq")
A.bPq=new B.oz(10,"match")
A.bPr=new B.oz(11,"imatch")
A.bPs=new B.oz(12,"isDistinct")
A.bPt=new B.oz(2,"lt")
A.bPu=new B.oz(3,"lte")
A.bPv=new B.oz(4,"gt")
A.bPw=new B.oz(5,"gte")
A.a5Q=new B.oz(6,"inFilter")
A.bPx=new B.oz(7,"like")
A.bPy=new B.oz(8,"ilike")
A.bPz=new B.oz(9,"isFilter")})()};
(a=>{a["CRA+EwcNpUjVfkFR9wvuJON9KfA="]=a.current})($__dart_deferred_initializers__);