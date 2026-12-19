((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={or:function or(d,e){this.a=d
this.b=e},cNq:function cNq(){},cNp:function cNp(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[172],B)
C=c[434]
B.or.prototype={
I(){return"PartnerRelationshipStatus."+this.b}}
var z=a.updateTypes(["D<or>(at,c)"])
B.cNq.prototype={
$2(d,e){return this.aGB(d,e)},
aGB(d,e){var x=0,w=A.n(y.e),v,u,t,s,r
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:t=y.g
s=d.G(A.cy($.cq(),new B.cNp(),y.l,t),t)
if(s==null){v=C.y2
x=1
break}t=$.P()
u=t.b
u===$&&A.b()
r=J
x=3
return A.d(u.S("bookings").aj(0,"id").V("wedding_id",s).V("partner_id",e).dt("status",["awaiting_deposit","confirmed","completed"]),$async$$2)
case 3:if(r.dM(g)){v=C.a1P
x=1
break}r=J
x=4
return A.d(t.b.S("quote_requests").aj(0,"id").V("wedding_id",s).V("partner_id",e).dt("status",["pending","viewed","proposal_sent"]),$async$$2)
case 4:if(r.dM(g)){v=C.bLM
x=1
break}v=C.y2
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.cNp.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37};(function inheritance(){var x=a.inherit
x(B.or,A.fi)
x(B.cNq,A.cI)
x(B.cNp,A.bx)})()
var y={l:A.B("ew"),e:A.B("or"),g:A.B("c?")};(function constants(){C.OY=new A.b2(D.cR,13,D.t,null,null,null)
C.y2=new B.or(0,"none")
C.bLM=new B.or(1,"requestPending")
C.a1P=new B.or(2,"booked")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e09","aWW",()=>D.bw.fn(0,new B.cNq(),y.e,A.B("c")))})()};
(a=>{a["0HzF6ow2T+0lXmFbZ80yDbLsxRI="]=a.current})($__dart_deferred_initializers__);