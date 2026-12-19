((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
d7N(d){var x=C.aU('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aY(d,"\\","\\\\")
return'"'+C.aY(x,'"','\\"')+'"'},
oz:function oz(d,e){this.a=d
this.b=e},
Fx:function Fx(d,e,f){this.a=d
this.b=e
this.c=f},
boG:function boG(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[123],B)
A=c[229]
B.oz.prototype={
I(){return"PostgresChangeFilterType."+this.b},
gbCy(){var x,w=this
A:{if(A.a5I===w){x="in"
break A}if(A.bPq===w){x="is"
break A}if(A.bPj===w){x="isdistinct"
break A}if(A.yf===w||A.bPg===w||A.bPk===w||A.bPl===w||A.bPm===w||A.bPn===w||A.bPo===w||A.bPp===w||A.bPh===w||A.bPi===w){x=w.b
break A}x=null}return x}}
B.Fx.prototype={
k(d){var x=this,w=x.a
if(w===A.a5I)return x.b+"=in.("+C.p(y.h.a(x.c).dm(0,new B.boG(),y.g).a2(0,","))+")"
return x.b+"="+w.gbCy()+"."+B.d7N(x.c)}}
var z=a.updateTypes([])
B.boG.prototype={
$1(d){return B.d7N(d)},
$S:90};(function inheritance(){var x=a.inherit
x(B.oz,C.fi)
x(B.Fx,C.M)
x(B.boG,C.bx)})()
var y={h:C.C("A<@>"),g:C.C("c")};(function constants(){A.yf=new B.oz(0,"eq")
A.bPg=new B.oz(1,"neq")
A.bPh=new B.oz(10,"match")
A.bPi=new B.oz(11,"imatch")
A.bPj=new B.oz(12,"isDistinct")
A.bPk=new B.oz(2,"lt")
A.bPl=new B.oz(3,"lte")
A.bPm=new B.oz(4,"gt")
A.bPn=new B.oz(5,"gte")
A.a5I=new B.oz(6,"inFilter")
A.bPo=new B.oz(7,"like")
A.bPp=new B.oz(8,"ilike")
A.bPq=new B.oz(9,"isFilter")})()};
(a=>{a["L17bVQsptmfX9ClngtBIX0zNslg="]=a.current})($__dart_deferred_initializers__);