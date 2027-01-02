((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
dfo(d){var x=C.aV('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aR(d,"\\","\\\\")
return'"'+C.aR(x,'"','\\"')+'"'},
oF:function oF(d,e){this.a=d
this.b=e},
G2:function G2(d,e,f){this.a=d
this.b=e
this.c=f},
bqF:function bqF(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[121],B)
A=c[228]
B.oF.prototype={
J(){return"PostgresChangeFilterType."+this.b},
gbFm(){var x,w=this
A:{if(A.a6L===w){x="in"
break A}if(A.bRr===w){x="is"
break A}if(A.bRk===w){x="isdistinct"
break A}if(A.yH===w||A.bRh===w||A.bRl===w||A.bRm===w||A.bRn===w||A.bRo===w||A.bRp===w||A.bRq===w||A.bRi===w||A.bRj===w){x=w.b
break A}x=null}return x}}
B.G2.prototype={
k(d){var x=this,w=x.a
if(w===A.a6L)return x.b+"=in.("+C.p(y.h.a(x.c).ds(0,new B.bqF(),y.g).Y(0,","))+")"
return x.b+"="+w.gbFm()+"."+B.dfo(x.c)}}
var z=a.updateTypes([])
B.bqF.prototype={
$1(d){return B.dfo(d)},
$S:89};(function inheritance(){var x=a.inherit
x(B.oF,C.fo)
x(B.G2,C.P)
x(B.bqF,C.bz)})()
var y={h:C.D("z<@>"),g:C.D("c")};(function constants(){A.yH=new B.oF(0,"eq")
A.bRh=new B.oF(1,"neq")
A.bRi=new B.oF(10,"match")
A.bRj=new B.oF(11,"imatch")
A.bRk=new B.oF(12,"isDistinct")
A.bRl=new B.oF(2,"lt")
A.bRm=new B.oF(3,"lte")
A.bRn=new B.oF(4,"gt")
A.bRo=new B.oF(5,"gte")
A.a6L=new B.oF(6,"inFilter")
A.bRp=new B.oF(7,"like")
A.bRq=new B.oF(8,"ilike")
A.bRr=new B.oF(9,"isFilter")})()};
(a=>{a["ORMVEwuOvnDHg9WZB4vGTftShjk="]=a.current})($__dart_deferred_initializers__);