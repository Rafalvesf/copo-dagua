((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={or:function or(d,e){this.a=d
this.b=e},cNG:function cNG(){},cNF:function cNF(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[171],B)
C=c[433]
B.or.prototype={
I(){return"PartnerRelationshipStatus."+this.b}}
var z=a.updateTypes(["D<or>(at,c)"])
B.cNG.prototype={
$2(d,e){return this.aGH(d,e)},
aGH(d,e){var x=0,w=A.n(y.e),v,u,t,s,r
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:t=y.g
s=d.G(A.cy($.cp(),new B.cNF(),y.l,t),t)
if(s==null){v=C.y2
x=1
break}t=$.P()
u=t.b
u===$&&A.b()
r=J
x=3
return A.d(u.S("bookings").aj(0,"id").V("wedding_id",s).V("partner_id",e).dt("status",["awaiting_deposit","confirmed","completed"]),$async$$2)
case 3:if(r.dM(g)){v=C.a1R
x=1
break}r=J
x=4
return A.d(t.b.S("quote_requests").aj(0,"id").V("wedding_id",s).V("partner_id",e).dt("status",["pending","viewed","proposal_sent"]),$async$$2)
case 4:if(r.dM(g)){v=C.bLR
x=1
break}v=C.y2
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.cNF.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37};(function inheritance(){var x=a.inherit
x(B.or,A.fi)
x(B.cNG,A.cI)
x(B.cNF,A.bx)})()
var y={l:A.C("ew"),e:A.C("or"),g:A.C("c?")};(function constants(){C.P0=new A.b2(D.cD,13,D.t,null,null,null)
C.y2=new B.or(0,"none")
C.bLR=new B.or(1,"requestPending")
C.a1R=new B.or(2,"booked")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0s","aX0",()=>D.bw.fn(0,new B.cNG(),y.e,A.C("c")))})()};
(a=>{a["sEued90RAi4tLX6RoWgfnjUIMwM="]=a.current})($__dart_deferred_initializers__);