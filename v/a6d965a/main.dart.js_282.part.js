((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
e5P(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=J.a7(d),l=y.A,k=l.a(m.h(d,"partner_profiles")),j=l.a(m.h(d,"quote_requests")),i=k==null,h=i?n:J.i(k,"partner_profile_categories")
y.d.a(h)
x=h==null?D.ak:h
h=J.a7(x)
w=h.ga1(x)?n:l.a(J.i(y.y.a(h.gI(x)),"partner_categories"))
l=j==null
v=A.y(l?n:J.i(j,"event_date"))
h=A.a0(m.h(d,"id"))
u=A.a0(l?n:J.i(j,"wedding_id"))
l=A.y(i?n:J.i(k,"business_name"))
if(l==null)l="Parceiro"
i=A.y(m.h(d,"partner_id"))
t=A.y(w==null?n:J.i(w,"label_pt"))
s=A.a0(m.h(d,"title"))
A.y(m.h(d,"description"))
r=A.dx(m.h(d,"price"))
q=A.dx(m.h(d,"deposit_amount"))
p=v==null?n:A.dp(v)
o=A.dL(m.h(d,"deposit_refundable"))
m=m.h(d,"expires_at")
m=A.cp(A.o(m==null?"":m))
m=m==null?n:m.c6()
return new B.mu(h,u,l,i,t,s,r,q,p,o!==!1,m)},
d7E:function d7E(){},
d7D:function d7D(){},
mu:function mu(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.w=j
_.x=k
_.y=l
_.z=m
_.Q=n}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[187],B)
C=c[230]
B.mu.prototype={}
var z=a.updateTypes(["E<q<mu>>(al)","mu(a2<c,@>)"])
B.d7E.prototype={
$1(d){return this.aN2(d)},
aN2(d){var x=0,w=A.n(y.E),v,u,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=y.w
t=d.E(A.cE($.bb(),new B.d7D(),y.e,u),u)
if(t==null){v=C.lE
x=1
break}u=$.O().b
u===$&&A.b()
s=J
x=3
return A.d(u.R("proposals").aj(0,"id, partner_id, title, description, price, deposit_amount, deposit_refundable, expires_at, quote_requests(wedding_id, event_date), partner_profiles(business_name, partner_profile_categories(partner_categories(label_pt)))").T("couple_id",t).T("status","sent").cr(0,"created_at",!1),$async$$1)
case 3:v=s.da(f,B.e9F(),y.F).bq(0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+0}
B.d7D.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16};(function installTearOffs(){var x=a._static_1
x(B,"e9F","e5P",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bs,[B.d7E,B.d7D])
w(B.mu,A.P)})()
var y={e:A.B("cI"),E:A.B("q<mu>"),y:A.B("a2<c,@>"),F:A.B("mu"),d:A.B("q<@>?"),A:A.B("a2<c,@>?"),w:A.B("c?")};(function constants(){var x=a.makeConstList
C.lE=x([],A.B("p<mu>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eq8","tT",()=>A.dW(new B.d7E(),null,!1,null,null,y.E))})()};
(a=>{a["gcaX+7x4HNwLHjOxYlsNhQgiHas="]=a.current})($__dart_deferred_initializers__);