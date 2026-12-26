((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={oA:function oA(d,e){this.a=d
this.b=e},cTV:function cTV(){},cTU:function cTU(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[178],B)
C=c[382]
B.oA.prototype={
J(){return"PartnerRelationshipStatus."+this.b}}
var z=a.updateTypes(["E<oA>(aq,c)"])
B.cTV.prototype={
$2(d,e){return this.aIc(d,e)},
aIc(d,e){var x=0,w=A.n(y.e),v,u,t,s,r
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:t=y.g
s=d.F(A.cI($.cD(),new B.cTU(),y.l,t),t)
if(s==null){v=C.GZ
x=1
break}t=$.Q()
u=t.b
u===$&&A.b()
r=J
x=3
return A.d(u.S("bookings").ak(0,"id").U("wedding_id",s).U("partner_id",e).dT("status",["awaiting_deposit","confirmed","completed"]),$async$$2)
case 3:if(r.dM(g)){v=C.a2G
x=1
break}r=J
x=4
return A.d(t.b.S("quote_requests").ak(0,"id").U("wedding_id",s).U("partner_id",e).dT("status",["pending","viewed","proposal_sent"]),$async$$2)
case 4:if(r.dM(g)){v=C.bNp
x=1
break}v=C.GZ
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.cTU.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:45};(function inheritance(){var x=a.inherit
x(B.oA,A.fn)
x(B.cTV,A.cy)
x(B.cTU,A.bz)})()
var y={l:A.D("eJ"),e:A.D("oA"),g:A.D("c?")};(function constants(){C.ED=new A.aY(D.cv,13,D.u,null,null,null)
C.GZ=new B.oA(0,"none")
C.bNp=new B.oA(1,"requestPending")
C.a2G=new B.oA(2,"booked")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e8b","aZ7",()=>D.bp.f2(0,new B.cTV(),y.e,A.D("c")))})()};
(a=>{a["NSRncrnpOAKqjOOUXiIhHqSEUfQ="]=a.current})($__dart_deferred_initializers__);