((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={oz:function oz(d,e){this.a=d
this.b=e},cTx:function cTx(){},cTw:function cTw(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[178],B)
C=c[379]
B.oz.prototype={
J(){return"PartnerRelationshipStatus."+this.b}}
var z=a.updateTypes(["E<oz>(aq,c)"])
B.cTx.prototype={
$2(d,e){return this.aIb(d,e)},
aIb(d,e){var x=0,w=A.n(y.e),v,u,t,s,r
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:t=y.g
s=d.F(A.cC($.cD(),new B.cTw(),y.l,t),t)
if(s==null){v=C.GZ
x=1
break}t=$.Q()
u=t.b
u===$&&A.b()
r=J
x=3
return A.d(u.S("bookings").aj(0,"id").U("wedding_id",s).U("partner_id",e).dO("status",["awaiting_deposit","confirmed","completed"]),$async$$2)
case 3:if(r.dL(g)){v=C.a2B
x=1
break}r=J
x=4
return A.d(t.b.S("quote_requests").aj(0,"id").U("wedding_id",s).U("partner_id",e).dO("status",["pending","viewed","proposal_sent"]),$async$$2)
case 4:if(r.dL(g)){v=C.bNh
x=1
break}v=C.GZ
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.cTw.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:44};(function inheritance(){var x=a.inherit
x(B.oz,A.fs)
x(B.cTx,A.cA)
x(B.cTw,A.bA)})()
var y={l:A.D("eJ"),e:A.D("oz"),g:A.D("c?")};(function constants(){C.EA=new A.aY(D.cB,13,D.u,null,null,null)
C.GZ=new B.oz(0,"none")
C.bNh=new B.oz(1,"requestPending")
C.a2B=new B.oz(2,"booked")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e7L","aZ2",()=>D.bn.f2(0,new B.cTx(),y.e,A.D("c")))})()};
(a=>{a["m0/CBMOdBPiXAaQ4e3NLkswMB0A="]=a.current})($__dart_deferred_initializers__);