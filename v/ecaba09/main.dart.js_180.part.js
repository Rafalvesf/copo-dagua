((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={ot:function ot(d,e){this.a=d
this.b=e},cPz:function cPz(){},cPy:function cPy(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[171],B)
C=c[426]
B.ot.prototype={
J(){return"PartnerRelationshipStatus."+this.b}}
var z=a.updateTypes(["E<ot>(at,c)"])
B.cPz.prototype={
$2(d,e){return this.aHG(d,e)},
aHG(d,e){var x=0,w=A.n(y.e),v,u,t,s,r
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:t=y.g
s=d.G(A.cO($.cz(),new B.cPy(),y.l,t),t)
if(s==null){v=C.y4
x=1
break}t=$.Q()
u=t.b
u===$&&A.b()
r=J
x=3
return A.d(u.S("bookings").ap(0,"id").W("wedding_id",s).W("partner_id",e).dS("status",["awaiting_deposit","confirmed","completed"]),$async$$2)
case 3:if(r.dI(g)){v=C.a2j
x=1
break}r=J
x=4
return A.d(t.b.S("quote_requests").ap(0,"id").W("wedding_id",s).W("partner_id",e).dS("status",["pending","viewed","proposal_sent"]),$async$$2)
case 4:if(r.dI(g)){v=C.bMw
x=1
break}v=C.y4
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.cPy.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:40};(function inheritance(){var x=a.inherit
x(B.ot,A.fs)
x(B.cPz,A.cM)
x(B.cPy,A.bD)})()
var y={l:A.C("eE"),e:A.C("ot"),g:A.C("c?")};(function constants(){C.Pu=new A.b0(D.cE,13,D.t,null,null,null)
C.y4=new B.ot(0,"none")
C.bMw=new B.ot(1,"requestPending")
C.a2j=new B.ot(2,"booked")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e2B","aXy",()=>D.bw.fg(0,new B.cPz(),y.e,A.C("c")))})()};
(a=>{a["0gUbBQJ0c4e9J54WrkqX/y4eRpk="]=a.current})($__dart_deferred_initializers__);