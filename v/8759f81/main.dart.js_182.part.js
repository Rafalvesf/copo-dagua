((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={os:function os(d,e){this.a=d
this.b=e},cNh:function cNh(){},cNg:function cNg(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[172],B)
C=c[435]
B.os.prototype={
I(){return"PartnerRelationshipStatus."+this.b}}
var z=a.updateTypes(["D<os>(at,c)"])
B.cNh.prototype={
$2(d,e){return this.aGA(d,e)},
aGA(d,e){var x=0,w=A.n(y.e),v,u,t,s,r
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:t=y.g
s=d.G(A.cy($.cq(),new B.cNg(),y.l,t),t)
if(s==null){v=C.y3
x=1
break}t=$.O()
u=t.b
u===$&&A.b()
r=J
x=3
return A.d(u.S("bookings").aj(0,"id").V("wedding_id",s).V("partner_id",e).dt("status",["awaiting_deposit","confirmed","completed"]),$async$$2)
case 3:if(r.dM(g)){v=C.a1J
x=1
break}r=J
x=4
return A.d(t.b.S("quote_requests").aj(0,"id").V("wedding_id",s).V("partner_id",e).dt("status",["pending","viewed","proposal_sent"]),$async$$2)
case 4:if(r.dM(g)){v=C.bLH
x=1
break}v=C.y3
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.cNg.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37};(function inheritance(){var x=a.inherit
x(B.os,A.fh)
x(B.cNh,A.cI)
x(B.cNg,A.bx)})()
var y={l:A.B("ew"),e:A.B("os"),g:A.B("c?")};(function constants(){C.OU=new A.b2(D.cR,13,D.t,null,null,null)
C.y3=new B.os(0,"none")
C.bLH=new B.os(1,"requestPending")
C.a1J=new B.os(2,"booked")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_Y","aWQ",()=>D.bw.fn(0,new B.cNh(),y.e,A.B("c")))})()};
(a=>{a["Sw62c/nEDH1vIqqZqAdnnDrXEU4="]=a.current})($__dart_deferred_initializers__);