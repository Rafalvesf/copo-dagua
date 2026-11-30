((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
d89(d){var x=C.aU('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.C(d)))return d
x=C.aY(d,"\\","\\\\")
return'"'+C.aY(x,'"','\\"')+'"'},
oA:function oA(d,e){this.a=d
this.b=e},
Fx:function Fx(d,e,f){this.a=d
this.b=e
this.c=f},
bpi:function bpi(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[125],B)
A=c[241]
B.oA.prototype={
I(){return"PostgresChangeFilterType."+this.b},
gbCQ(){var x,w=this
A:{if(A.a5W===w){x="in"
break A}if(A.bPE===w){x="is"
break A}if(A.bPx===w){x="isdistinct"
break A}if(A.y9===w||A.bPu===w||A.bPy===w||A.bPz===w||A.bPA===w||A.bPB===w||A.bPC===w||A.bPD===w||A.bPv===w||A.bPw===w){x=w.b
break A}x=null}return x}}
B.Fx.prototype={
k(d){var x=this,w=x.a
if(w===A.a5W)return x.b+"=in.("+C.p(y.h.a(x.c).dq(0,new B.bpi(),y.g).a1(0,","))+")"
return x.b+"="+w.gbCQ()+"."+B.d89(x.c)}}
var z=a.updateTypes([])
B.bpi.prototype={
$1(d){return B.d89(d)},
$S:86};(function inheritance(){var x=a.inherit
x(B.oA,C.fk)
x(B.Fx,C.L)
x(B.bpi,C.bv)})()
var y={h:C.A("y<@>"),g:C.A("c")};(function constants(){A.y9=new B.oA(0,"eq")
A.bPu=new B.oA(1,"neq")
A.bPv=new B.oA(10,"match")
A.bPw=new B.oA(11,"imatch")
A.bPx=new B.oA(12,"isDistinct")
A.bPy=new B.oA(2,"lt")
A.bPz=new B.oA(3,"lte")
A.bPA=new B.oA(4,"gt")
A.bPB=new B.oA(5,"gte")
A.a5W=new B.oA(6,"inFilter")
A.bPC=new B.oA(7,"like")
A.bPD=new B.oA(8,"ilike")
A.bPE=new B.oA(9,"isFilter")})()};
(a=>{a["raMlB2yAMmvjT6ovPdgSczJ6RiY="]=a.current})($__dart_deferred_initializers__);