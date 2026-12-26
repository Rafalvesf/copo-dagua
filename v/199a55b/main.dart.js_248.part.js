((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dQa(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=J.a7(d),l=y.A,k=l.a(m.h(d,"partner_profiles")),j=l.a(m.h(d,"quote_requests")),i=k==null,h=i?n:J.i(k,"partner_profile_categories")
y.d.a(h)
x=h==null?D.aj:h
h=J.a7(x)
w=h.gZ(x)?n:l.a(J.i(y.y.a(h.gI(x)),"partner_categories"))
l=j==null
v=A.y(l?n:J.i(j,"event_date"))
h=A.a_(m.h(d,"id"))
u=A.a_(l?n:J.i(j,"wedding_id"))
l=A.y(i?n:J.i(k,"business_name"))
if(l==null)l="Parceiro"
i=A.y(m.h(d,"partner_id"))
t=A.y(w==null?n:J.i(w,"label_pt"))
s=A.a_(m.h(d,"title"))
A.y(m.h(d,"description"))
r=A.du(m.h(d,"price"))
q=A.du(m.h(d,"deposit_amount"))
p=v==null?n:A.d6(v)
o=A.dQ(m.h(d,"deposit_refundable"))
m=m.h(d,"expires_at")
m=A.cR(A.o(m==null?"":m))
m=m==null?n:m.cZ()
return new B.l_(h,u,l,i,t,s,r,q,p,o!==!1,m)},
cUv:function cUv(){},
cUu:function cUu(){},
l_:function l_(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
B=a.updateHolder(c[166],B)
C=c[197]
B.l_.prototype={}
var z=a.updateTypes(["E<t<l_>>(aq)","l_(a5<c,@>)"])
B.cUv.prototype={
$1(d){return this.aIm(d)},
aIm(d){var x=0,w=A.n(y.E),v,u,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=y.w
t=d.F(A.cD($.b8(),new B.cUu(),y.e,u),u)
if(t==null){v=C.l6
x=1
break}u=$.Q().b
u===$&&A.b()
s=J
x=3
return A.d(u.S("proposals").aj(0,"id, partner_id, title, description, price, deposit_amount, deposit_refundable, expires_at, quote_requests(wedding_id, event_date), partner_profiles(business_name, partner_profile_categories(partner_categories(label_pt)))").U("couple_id",t).U("status","sent").cJ(0,"created_at",!1),$async$$1)
case 3:v=s.dx(f,B.dTW(),y.F).bz(0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+0}
B.cUu.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:15};(function installTearOffs(){var x=a._static_1
x(B,"dTW","dQa",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bA,[B.cUv,B.cUu])
w(B.l_,A.P)})()
var y={e:A.D("cM"),E:A.D("t<l_>"),y:A.D("a5<c,@>"),F:A.D("l_"),d:A.D("t<@>?"),A:A.D("a5<c,@>?"),w:A.D("c?")};(function constants(){var x=a.makeConstList
C.l6=x([],A.D("r<l_>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e8A","qy",()=>A.ei(new B.cUv(),null,!1,null,null,y.E))})()};
(a=>{a["ONH5L15I4SmJ9Uw4MfaW1G8Ht0U="]=a.current})($__dart_deferred_initializers__);