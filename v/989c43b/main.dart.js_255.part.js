((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dIk(d){var x,w,v,u,t,s,r,q,p,o=null,n=J.a6(d),m=y.A,l=m.a(n.h(d,"partner_profiles")),k=m.a(n.h(d,"quote_requests")),j=l==null,i=j?o:J.i(l,"partner_profile_categories")
y.d.a(i)
x=i==null?D.ah:i
i=J.a6(x)
w=i.gY(x)?o:m.a(J.i(y.y.a(i.gJ(x)),"partner_categories"))
m=k==null
v=A.w(m?o:J.i(k,"event_date"))
i=A.Z(n.h(d,"id"))
u=A.Z(m?o:J.i(k,"wedding_id"))
m=A.w(j?o:J.i(l,"business_name"))
if(m==null)m="Parceiro"
j=A.w(n.h(d,"partner_id"))
t=A.w(w==null?o:J.i(w,"label_pt"))
s=A.Z(n.h(d,"title"))
A.w(n.h(d,"description"))
r=A.ds(n.h(d,"price"))
q=A.ds(n.h(d,"deposit_amount"))
p=v==null?o:A.d9(v)
n=A.dU(n.h(d,"deposit_refundable"))
return new B.jR(i,u,m,j,t,s,r,q,p,n!==!1)},
cNN:function cNN(){},
cNM:function cNM(){},
jR:function jR(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.w=j
_.x=k
_.y=l
_.z=m}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[133],B)
C=c[205]
B.jR.prototype={}
var z=a.updateTypes(["D<t<jR>>(at)","jR(a4<c,@>)"])
B.cNN.prototype={
$1(d){return this.aGY(d)},
aGY(d){var x=0,w=A.n(y.E),v,u,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=y.w
t=d.G(A.cB($.bc(),new B.cNM(),y.e,u),u)
if(t==null){v=C.qN
x=1
break}u=$.P().b
u===$&&A.b()
s=J
x=3
return A.d(u.R("proposals").al(0,"id, partner_id, title, description, price, deposit_amount, deposit_refundable, quote_requests(wedding_id, event_date), partner_profiles(business_name, partner_profile_categories(partner_categories(label_pt)))").V("couple_id",t).V("status","sent").cL(0,"created_at",!1),$async$$1)
case 3:v=s.dn(f,B.dLU(),y.F).bs(0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+0}
B.cNM.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:17};(function installTearOffs(){var x=a._static_1
x(B,"dLU","dIk",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bt,[B.cNN,B.cNM])
w(B.jR,A.M)})()
var y={e:A.B("cH"),E:A.B("t<jR>"),y:A.B("a4<c,@>"),F:A.B("jR"),d:A.B("t<@>?"),A:A.B("a4<c,@>?"),w:A.B("c?")};(function constants(){var x=a.makeConstList
C.qN=x([],A.B("r<jR>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e06","wJ",()=>A.ez(new B.cNN(),null,!1,null,null,y.E))})()};
(a=>{a["NJDBFxNe5m/sdK/tpHgmm16O7OI="]=a.current})($__dart_deferred_initializers__);