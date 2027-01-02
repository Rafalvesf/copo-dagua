((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
dlc(d){var x=C.aX('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aT(d,"\\","\\\\")
return'"'+C.aT(x,'"','\\"')+'"'},
oX:function oX(d,e){this.a=d
this.b=e},
GJ:function GJ(d,e,f){this.a=d
this.b=e
this.c=f},
btM:function btM(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[125],B)
A=c[238]
B.oX.prototype={
J(){return"PostgresChangeFilterType."+this.b},
gbJt(){var x,w=this
A:{if(A.a7s===w){x="in"
break A}if(A.bSx===w){x="is"
break A}if(A.bSq===w){x="isdistinct"
break A}if(A.z6===w||A.bSn===w||A.bSr===w||A.bSs===w||A.bSt===w||A.bSu===w||A.bSv===w||A.bSw===w||A.bSo===w||A.bSp===w){x=w.b
break A}x=null}return x}}
B.GJ.prototype={
k(d){var x=this,w=x.a
if(w===A.a7s)return x.b+"=in.("+C.p(y.h.a(x.c).dC(0,new B.btM(),y.g).a_(0,","))+")"
return x.b+"="+w.gbJt()+"."+B.dlc(x.c)}}
var z=a.updateTypes([])
B.btM.prototype={
$1(d){return B.dlc(d)},
$S:67};(function inheritance(){var x=a.inherit
x(B.oX,C.fi)
x(B.GJ,C.O)
x(B.btM,C.bA)})()
var y={h:C.B("z<@>"),g:C.B("c")};(function constants(){A.z6=new B.oX(0,"eq")
A.bSn=new B.oX(1,"neq")
A.bSo=new B.oX(10,"match")
A.bSp=new B.oX(11,"imatch")
A.bSq=new B.oX(12,"isDistinct")
A.bSr=new B.oX(2,"lt")
A.bSs=new B.oX(3,"lte")
A.bSt=new B.oX(4,"gt")
A.bSu=new B.oX(5,"gte")
A.a7s=new B.oX(6,"inFilter")
A.bSv=new B.oX(7,"like")
A.bSw=new B.oX(8,"ilike")
A.bSx=new B.oX(9,"isFilter")})()};
(a=>{a["IDgDeQ35+XgZHETvRKOkl00/PNM="]=a.current})($__dart_deferred_initializers__);