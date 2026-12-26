((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
d80(d){var x=C.aT('[,()"\\\\]',!0,!1,!1)
if(!(x.b.test(d)||d!==D.f.B(d)))return d
x=C.aZ(d,"\\","\\\\")
return'"'+C.aZ(x,'"','\\"')+'"'},
oy:function oy(d,e){this.a=d
this.b=e},
Fy:function Fy(d,e,f){this.a=d
this.b=e
this.c=f},
boI:function boI(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[123],B)
A=c[230]
B.oy.prototype={
I(){return"PostgresChangeFilterType."+this.b},
gbCD(){var x,w=this
A:{if(A.a5I===w){x="in"
break A}if(A.bPr===w){x="is"
break A}if(A.bPk===w){x="isdistinct"
break A}if(A.yg===w||A.bPh===w||A.bPl===w||A.bPm===w||A.bPn===w||A.bPo===w||A.bPp===w||A.bPq===w||A.bPi===w||A.bPj===w){x=w.b
break A}x=null}return x}}
B.Fy.prototype={
k(d){var x=this,w=x.a
if(w===A.a5I)return x.b+"=in.("+C.p(y.h.a(x.c).dm(0,new B.boI(),y.g).a2(0,","))+")"
return x.b+"="+w.gbCD()+"."+B.d80(x.c)}}
var z=a.updateTypes([])
B.boI.prototype={
$1(d){return B.d80(d)},
$S:87};(function inheritance(){var x=a.inherit
x(B.oy,C.fh)
x(B.Fy,C.M)
x(B.boI,C.bx)})()
var y={h:C.B("z<@>"),g:C.B("c")};(function constants(){A.yg=new B.oy(0,"eq")
A.bPh=new B.oy(1,"neq")
A.bPi=new B.oy(10,"match")
A.bPj=new B.oy(11,"imatch")
A.bPk=new B.oy(12,"isDistinct")
A.bPl=new B.oy(2,"lt")
A.bPm=new B.oy(3,"lte")
A.bPn=new B.oy(4,"gt")
A.bPo=new B.oy(5,"gte")
A.a5I=new B.oy(6,"inFilter")
A.bPp=new B.oy(7,"like")
A.bPq=new B.oy(8,"ilike")
A.bPr=new B.oy(9,"isFilter")})()};
(a=>{a["/riL0g+JBDRW8KtDW33LWwpf28k="]=a.current})($__dart_deferred_initializers__);