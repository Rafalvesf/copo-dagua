((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
dfl(d){var x=C.aV('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aR(d,"\\","\\\\")
return'"'+C.aR(x,'"','\\"')+'"'},
oG:function oG(d,e){this.a=d
this.b=e},
G2:function G2(d,e,f){this.a=d
this.b=e
this.c=f},
bqE:function bqE(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[121],B)
A=c[228]
B.oG.prototype={
J(){return"PostgresChangeFilterType."+this.b},
gbFm(){var x,w=this
A:{if(A.a6L===w){x="in"
break A}if(A.bRr===w){x="is"
break A}if(A.bRk===w){x="isdistinct"
break A}if(A.yH===w||A.bRh===w||A.bRl===w||A.bRm===w||A.bRn===w||A.bRo===w||A.bRp===w||A.bRq===w||A.bRi===w||A.bRj===w){x=w.b
break A}x=null}return x}}
B.G2.prototype={
k(d){var x=this,w=x.a
if(w===A.a6L)return x.b+"=in.("+C.p(y.h.a(x.c).ds(0,new B.bqE(),y.g).Y(0,","))+")"
return x.b+"="+w.gbFm()+"."+B.dfl(x.c)}}
var z=a.updateTypes([])
B.bqE.prototype={
$1(d){return B.dfl(d)},
$S:89};(function inheritance(){var x=a.inherit
x(B.oG,C.fo)
x(B.G2,C.P)
x(B.bqE,C.bz)})()
var y={h:C.D("z<@>"),g:C.D("c")};(function constants(){A.yH=new B.oG(0,"eq")
A.bRh=new B.oG(1,"neq")
A.bRi=new B.oG(10,"match")
A.bRj=new B.oG(11,"imatch")
A.bRk=new B.oG(12,"isDistinct")
A.bRl=new B.oG(2,"lt")
A.bRm=new B.oG(3,"lte")
A.bRn=new B.oG(4,"gt")
A.bRo=new B.oG(5,"gte")
A.a6L=new B.oG(6,"inFilter")
A.bRp=new B.oG(7,"like")
A.bRq=new B.oG(8,"ilike")
A.bRr=new B.oG(9,"isFilter")})()};
(a=>{a["7zihcnWnLbWwM/q7OLL0tMODhI4="]=a.current})($__dart_deferred_initializers__);