((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={os:function os(d,e){this.a=d
this.b=e},cNo:function cNo(){},cNn:function cNn(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[172],B)
C=c[435]
B.os.prototype={
I(){return"PartnerRelationshipStatus."+this.b}}
var z=a.updateTypes(["D<os>(at,c)"])
B.cNo.prototype={
$2(d,e){return this.aGB(d,e)},
aGB(d,e){var x=0,w=A.n(y.e),v,u,t,s,r
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:t=y.g
s=d.G(A.cy($.cq(),new B.cNn(),y.l,t),t)
if(s==null){v=C.y3
x=1
break}t=$.P()
u=t.b
u===$&&A.b()
r=J
x=3
return A.d(u.S("bookings").aj(0,"id").V("wedding_id",s).V("partner_id",e).dt("status",["awaiting_deposit","confirmed","completed"]),$async$$2)
case 3:if(r.dM(g)){v=C.a1M
x=1
break}r=J
x=4
return A.d(t.b.S("quote_requests").aj(0,"id").V("wedding_id",s).V("partner_id",e).dt("status",["pending","viewed","proposal_sent"]),$async$$2)
case 4:if(r.dM(g)){v=C.bLL
x=1
break}v=C.y3
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.cNn.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37};(function inheritance(){var x=a.inherit
x(B.os,A.fi)
x(B.cNo,A.cI)
x(B.cNn,A.bx)})()
var y={l:A.B("ew"),e:A.B("os"),g:A.B("c?")};(function constants(){C.OW=new A.b2(D.cR,13,D.t,null,null,null)
C.y3=new B.os(0,"none")
C.bLL=new B.os(1,"requestPending")
C.a1M=new B.os(2,"booked")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e06","aWU",()=>D.bw.fn(0,new B.cNo(),y.e,A.B("c")))})()};
(a=>{a["AAiB+U1fFBUv1Gxwtr3c1XEZl4M="]=a.current})($__dart_deferred_initializers__);