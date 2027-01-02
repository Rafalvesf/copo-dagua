((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dXa(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=J.a7(d),l=y.A,k=l.a(m.h(d,"partner_profiles")),j=l.a(m.h(d,"quote_requests")),i=k==null,h=i?n:J.i(k,"partner_profile_categories")
y.d.a(h)
x=h==null?D.ai:h
h=J.a7(x)
w=h.ga_(x)?n:l.a(J.i(y.y.a(h.gI(x)),"partner_categories"))
l=j==null
v=A.y(l?n:J.i(j,"event_date"))
h=A.a1(m.h(d,"id"))
u=A.a1(l?n:J.i(j,"wedding_id"))
l=A.y(i?n:J.i(k,"business_name"))
if(l==null)l="Parceiro"
i=A.y(m.h(d,"partner_id"))
t=A.y(w==null?n:J.i(w,"label_pt"))
s=A.a1(m.h(d,"title"))
A.y(m.h(d,"description"))
r=A.dA(m.h(d,"price"))
q=A.dA(m.h(d,"deposit_amount"))
p=v==null?n:A.dg(v)
o=A.dU(m.h(d,"deposit_refundable"))
m=m.h(d,"expires_at")
m=A.cU(A.o(m==null?"":m))
m=m==null?n:m.cW()
return new B.lg(h,u,l,i,t,s,r,q,p,o!==!1,m)},
d_n:function d_n(){},
d_m:function d_m(){},
lg:function lg(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
B=a.updateHolder(c[173],B)
C=c[208]
B.lg.prototype={}
var z=a.updateTypes(["G<t<lg>>(aq)","lg(a3<c,@>)"])
B.d_n.prototype={
$1(d){return this.aKx(d)},
aKx(d){var x=0,w=A.n(y.E),v,u,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=y.w
t=d.F(A.cF($.b9(),new B.d_m(),y.e,u),u)
if(t==null){v=C.lk
x=1
break}u=$.R().b
u===$&&A.b()
s=J
x=3
return A.d(u.S("proposals").am(0,"id, partner_id, title, description, price, deposit_amount, deposit_refundable, expires_at, quote_requests(wedding_id, event_date), partner_profiles(business_name, partner_profile_categories(partner_categories(label_pt)))").U("couple_id",t).U("status","sent").cL(0,"created_at",!1),$async$$1)
case 3:v=s.dC(f,B.e01(),y.F).bB(0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+0}
B.d_m.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16};(function installTearOffs(){var x=a._static_1
x(B,"e01","dXa",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bz,[B.d_n,B.d_m])
w(B.lg,A.O)})()
var y={e:A.A("cH"),E:A.A("t<lg>"),y:A.A("a3<c,@>"),F:A.A("lg"),d:A.A("t<@>?"),A:A.A("a3<c,@>?"),w:A.A("c?")};(function constants(){var x=a.makeConstList
C.lk=x([],A.A("r<lg>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eg_","qZ",()=>A.es(new B.d_n(),null,!1,null,null,y.E))})()};
(a=>{a["6PinECq6zEXzJTeaPJECNlHvO9I="]=a.current})($__dart_deferred_initializers__);