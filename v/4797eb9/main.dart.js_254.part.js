((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dIc(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=J.a6(d),l=y.A,k=l.a(m.h(d,"partner_profiles")),j=l.a(m.h(d,"quote_requests")),i=k==null,h=i?n:J.h(k,"partner_profile_categories")
y.d.a(h)
x=h==null?D.ah:h
h=J.a6(x)
w=h.gY(x)?n:l.a(J.h(y.y.a(h.gJ(x)),"partner_categories"))
l=j==null
v=A.w(l?n:J.h(j,"event_date"))
h=A.X(m.h(d,"id"))
u=A.X(l?n:J.h(j,"wedding_id"))
l=A.w(i?n:J.h(k,"business_name"))
if(l==null)l="Parceiro"
i=A.w(m.h(d,"partner_id"))
t=A.w(w==null?n:J.h(w,"label_pt"))
s=A.X(m.h(d,"title"))
A.w(m.h(d,"description"))
r=A.dl(m.h(d,"price"))
q=A.dl(m.h(d,"deposit_amount"))
p=v==null?n:A.d8(v)
o=A.dT(m.h(d,"deposit_refundable"))
m=m.h(d,"expires_at")
m=A.cM(A.p(m==null?"":m))
m=m==null?n:m.cW()
return new B.mj(h,u,l,i,t,s,r,q,p,o!==!1,m)},
cNB:function cNB(){},
cNA:function cNA(){},
mj:function mj(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
B=a.updateHolder(c[132],B)
C=c[190]
B.mj.prototype={}
var z=a.updateTypes(["D<t<mj>>(at)","mj(a4<c,@>)"])
B.cNB.prototype={
$1(d){return this.aGH(d)},
aGH(d){var x=0,w=A.n(y.E),v,u,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=y.w
t=d.G(A.cx($.bc(),new B.cNA(),y.e,u),u)
if(t==null){v=C.qL
x=1
break}u=$.P().b
u===$&&A.b()
s=J
x=3
return A.d(u.R("proposals").aj(0,"id, partner_id, title, description, price, deposit_amount, deposit_refundable, expires_at, quote_requests(wedding_id, event_date), partner_profiles(business_name, partner_profile_categories(partner_categories(label_pt)))").V("couple_id",t).V("status","sent").cB(0,"created_at",!1),$async$$1)
case 3:v=s.dn(f,B.dLP(),y.F).bv(0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+0}
B.cNA.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16};(function installTearOffs(){var x=a._static_1
x(B,"dLP","dIc",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bx,[B.cNB,B.cNA])
w(B.mj,A.M)})()
var y={e:A.C("cH"),E:A.C("t<mj>"),y:A.C("a4<c,@>"),F:A.C("mj"),d:A.C("t<@>?"),A:A.C("a4<c,@>?"),w:A.C("c?")};(function constants(){var x=a.makeConstList
C.qL=x([],A.C("r<mj>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e06","wC",()=>A.eu(new B.cNB(),null,!1,null,null,y.E))})()};
(a=>{a["kWeBvQGqzo4f52iT1UFfJ8vbzSE="]=a.current})($__dart_deferred_initializers__);