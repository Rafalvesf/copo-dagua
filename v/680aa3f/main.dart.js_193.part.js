((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={pd:function pd(d,e){this.a=d
this.b=e},d7f:function d7f(){},d7e:function d7e(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[201],B)
C=c[432]
B.pd.prototype={
J(){return"PartnerRelationshipStatus."+this.b}}
var z=a.updateTypes(["F<pd>(al,c)"])
B.d7f.prototype={
$2(d,e){return this.aMS(d,e)},
aMS(d,e){var x=0,w=A.n(y.e),v,u,t,s,r
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:t=y.g
s=d.E(A.cI($.cG(),new B.d7e(),y.l,t),t)
if(s==null){v=C.Ii
x=1
break}t=$.O()
u=t.b
u===$&&A.b()
r=J
x=3
return A.d(u.R("bookings").aj(0,"id").T("wedding_id",s).T("partner_id",e).dG("status",["awaiting_deposit","confirmed","completed"]),$async$$2)
case 3:if(r.dV(g)){v=C.a4u
x=1
break}r=J
x=4
return A.d(t.b.R("quote_requests").aj(0,"id").T("wedding_id",s).T("partner_id",e).dG("status",["pending","viewed","proposal_sent"]),$async$$2)
case 4:if(r.dV(g)){v=C.bR3
x=1
break}v=C.Ii
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.d7e.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:48};(function inheritance(){var x=a.inherit
x(B.pd,A.fe)
x(B.d7f,A.ci)
x(B.d7e,A.bs)})()
var y={l:A.B("eU"),e:A.B("pd"),g:A.B("c?")};(function constants(){C.FN=new A.b0(D.cy,13,D.u,null,null,null)
C.Ii=new B.pd(0,"none")
C.bR3=new B.pd(1,"requestPending")
C.a4u=new B.pd(2,"booked")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"epY","aro",()=>D.bk.ev(0,new B.d7f(),y.e,A.B("c")))})()};
(a=>{a["msrRRD0k/5CBNuQtlHXD9My41HA="]=a.current})($__dart_deferred_initializers__);