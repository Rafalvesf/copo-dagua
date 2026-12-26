((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dJf(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=J.a6(d),l=y.A,k=l.a(m.h(d,"partner_profiles")),j=l.a(m.h(d,"quote_requests")),i=k==null,h=i?n:J.i(k,"partner_profile_categories")
y.d.a(h)
x=h==null?D.ai:h
h=J.a6(x)
w=h.gY(x)?n:l.a(J.i(y.y.a(h.gJ(x)),"partner_categories"))
l=j==null
v=A.x(l?n:J.i(j,"event_date"))
h=A.X(m.h(d,"id"))
u=A.X(l?n:J.i(j,"wedding_id"))
l=A.x(i?n:J.i(k,"business_name"))
if(l==null)l="Parceiro"
i=A.x(m.h(d,"partner_id"))
t=A.x(w==null?n:J.i(w,"label_pt"))
s=A.X(m.h(d,"title"))
A.x(m.h(d,"description"))
r=A.dq(m.h(d,"price"))
q=A.dq(m.h(d,"deposit_amount"))
p=v==null?n:A.d9(v)
o=A.dT(m.h(d,"deposit_refundable"))
m=m.h(d,"expires_at")
m=A.cM(A.p(m==null?"":m))
m=m==null?n:m.cW()
return new B.mm(h,u,l,i,t,s,r,q,p,o!==!1,m)},
cOx:function cOx(){},
cOw:function cOw(){},
mm:function mm(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
B=a.updateHolder(c[133],B)
C=c[192]
B.mm.prototype={}
var z=a.updateTypes(["D<t<mm>>(at)","mm(a4<c,@>)"])
B.cOx.prototype={
$1(d){return this.aGT(d)},
aGT(d){var x=0,w=A.n(y.E),v,u,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=y.w
t=d.F(A.cy($.bc(),new B.cOw(),y.e,u),u)
if(t==null){v=C.oi
x=1
break}u=$.Q().b
u===$&&A.b()
s=J
x=3
return A.d(u.S("proposals").aj(0,"id, partner_id, title, description, price, deposit_amount, deposit_refundable, expires_at, quote_requests(wedding_id, event_date), partner_profiles(business_name, partner_profile_categories(partner_categories(label_pt)))").V("couple_id",t).V("status","sent").cC(0,"created_at",!1),$async$$1)
case 3:v=s.ds(f,B.dMS(),y.F).bw(0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+0}
B.cOw.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16};(function installTearOffs(){var x=a._static_1
x(B,"dMS","dJf",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bx,[B.cOx,B.cOw])
w(B.mm,A.N)})()
var y={e:A.C("cH"),E:A.C("t<mm>"),y:A.C("a4<c,@>"),F:A.C("mm"),d:A.C("t<@>?"),A:A.C("a4<c,@>?"),w:A.C("c?")};(function constants(){var x=a.makeConstList
C.oi=x([],A.C("r<mm>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e19","uB",()=>A.et(new B.cOx(),null,!1,null,null,y.E))})()};
(a=>{a["WOUdIxyd7pg3yeM6XTeomNotQcA="]=a.current})($__dart_deferred_initializers__);