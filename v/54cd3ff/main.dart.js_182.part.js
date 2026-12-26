((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={ou:function ou(d,e){this.a=d
this.b=e},cP_:function cP_(){},cOZ:function cOZ(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[174],B)
C=c[436]
B.ou.prototype={
I(){return"PartnerRelationshipStatus."+this.b}}
var z=a.updateTypes(["D<ou>(at,c)"])
B.cP_.prototype={
$2(d,e){return this.aGR(d,e)},
aGR(d,e){var x=0,w=A.n(y.e),v,u,t,s,r
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:t=y.g
s=d.F(A.cz($.co(),new B.cOZ(),y.l,t),t)
if(s==null){v=C.y9
x=1
break}t=$.Q()
u=t.b
u===$&&A.b()
r=J
x=3
return A.d(u.S("bookings").aj(0,"id").W("wedding_id",s).W("partner_id",e).dt("status",["awaiting_deposit","confirmed","completed"]),$async$$2)
case 3:if(r.dO(g)){v=C.a25
x=1
break}r=J
x=4
return A.d(t.b.S("quote_requests").aj(0,"id").W("wedding_id",s).W("partner_id",e).dt("status",["pending","viewed","proposal_sent"]),$async$$2)
case 4:if(r.dO(g)){v=C.bM5
x=1
break}v=C.y9
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.cOZ.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37};(function inheritance(){var x=a.inherit
x(B.ou,A.fk)
x(B.cP_,A.cC)
x(B.cOZ,A.bu)})()
var y={l:A.B("ex"),e:A.B("ou"),g:A.B("c?")};(function constants(){C.Pf=new A.b0(D.cD,13,D.t,null,null,null)
C.y9=new B.ou(0,"none")
C.bM5=new B.ou(1,"requestPending")
C.a25=new B.ou(2,"booked")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e1T","aXf",()=>D.bw.fn(0,new B.cP_(),y.e,A.B("c")))})()};
(a=>{a["uXef0kdvp16WKosGiGWX0C9R8aM="]=a.current})($__dart_deferred_initializers__);