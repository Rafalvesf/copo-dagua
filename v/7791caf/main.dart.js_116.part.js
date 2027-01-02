((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
dly(d){var x=C.aX('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aT(d,"\\","\\\\")
return'"'+C.aT(x,'"','\\"')+'"'},
oX:function oX(d,e){this.a=d
this.b=e},
GK:function GK(d,e,f){this.a=d
this.b=e
this.c=f},
btS:function btS(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[123],B)
A=c[236]
B.oX.prototype={
J(){return"PostgresChangeFilterType."+this.b},
gbJz(){var x,w=this
A:{if(A.a7s===w){x="in"
break A}if(A.bSw===w){x="is"
break A}if(A.bSp===w){x="isdistinct"
break A}if(A.z6===w||A.bSm===w||A.bSq===w||A.bSr===w||A.bSs===w||A.bSt===w||A.bSu===w||A.bSv===w||A.bSn===w||A.bSo===w){x=w.b
break A}x=null}return x}}
B.GK.prototype={
k(d){var x=this,w=x.a
if(w===A.a7s)return x.b+"=in.("+C.p(y.h.a(x.c).dC(0,new B.btS(),y.g).Z(0,","))+")"
return x.b+"="+w.gbJz()+"."+B.dly(x.c)}}
var z=a.updateTypes([])
B.btS.prototype={
$1(d){return B.dly(d)},
$S:68};(function inheritance(){var x=a.inherit
x(B.oX,C.fi)
x(B.GK,C.O)
x(B.btS,C.bz)})()
var y={h:C.B("z<@>"),g:C.B("c")};(function constants(){A.z6=new B.oX(0,"eq")
A.bSm=new B.oX(1,"neq")
A.bSn=new B.oX(10,"match")
A.bSo=new B.oX(11,"imatch")
A.bSp=new B.oX(12,"isDistinct")
A.bSq=new B.oX(2,"lt")
A.bSr=new B.oX(3,"lte")
A.bSs=new B.oX(4,"gt")
A.bSt=new B.oX(5,"gte")
A.a7s=new B.oX(6,"inFilter")
A.bSu=new B.oX(7,"like")
A.bSv=new B.oX(8,"ilike")
A.bSw=new B.oX(9,"isFilter")})()};
(a=>{a["kZaZMVJTz1Xy4zkV1AucL8cwarM="]=a.current})($__dart_deferred_initializers__);