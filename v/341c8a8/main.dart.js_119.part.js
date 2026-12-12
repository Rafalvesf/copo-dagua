((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
d82(d){var x=C.aU('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.C(d)))return d
x=C.aZ(d,"\\","\\\\")
return'"'+C.aZ(x,'"','\\"')+'"'},
oB:function oB(d,e){this.a=d
this.b=e},
Fv:function Fv(d,e,f){this.a=d
this.b=e
this.c=f},
bpa:function bpa(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[123],B)
A=c[231]
B.oB.prototype={
I(){return"PostgresChangeFilterType."+this.b},
gbCH(){var x,w=this
A:{if(A.a5W===w){x="in"
break A}if(A.bPt===w){x="is"
break A}if(A.bPm===w){x="isdistinct"
break A}if(A.y8===w||A.bPj===w||A.bPn===w||A.bPo===w||A.bPp===w||A.bPq===w||A.bPr===w||A.bPs===w||A.bPk===w||A.bPl===w){x=w.b
break A}x=null}return x}}
B.Fv.prototype={
k(d){var x=this,w=x.a
if(w===A.a5W)return x.b+"=in.("+C.p(y.h.a(x.c).dq(0,new B.bpa(),y.g).a1(0,","))+")"
return x.b+"="+w.gbCH()+"."+B.d82(x.c)}}
var z=a.updateTypes([])
B.bpa.prototype={
$1(d){return B.d82(d)},
$S:82};(function inheritance(){var x=a.inherit
x(B.oB,C.fj)
x(B.Fv,C.M)
x(B.bpa,C.bC)})()
var y={h:C.C("z<@>"),g:C.C("c")};(function constants(){A.y8=new B.oB(0,"eq")
A.bPj=new B.oB(1,"neq")
A.bPk=new B.oB(10,"match")
A.bPl=new B.oB(11,"imatch")
A.bPm=new B.oB(12,"isDistinct")
A.bPn=new B.oB(2,"lt")
A.bPo=new B.oB(3,"lte")
A.bPp=new B.oB(4,"gt")
A.bPq=new B.oB(5,"gte")
A.a5W=new B.oB(6,"inFilter")
A.bPr=new B.oB(7,"like")
A.bPs=new B.oB(8,"ilike")
A.bPt=new B.oB(9,"isFilter")})()};
(a=>{a["CD3Uz0sBT+TNJodXPsvXEUHdFBI="]=a.current})($__dart_deferred_initializers__);