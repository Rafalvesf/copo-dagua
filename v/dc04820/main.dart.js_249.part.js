((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dMh(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=J.a7(d),l=y.A,k=l.a(m.h(d,"partner_profiles")),j=l.a(m.h(d,"quote_requests")),i=k==null,h=i?n:J.i(k,"partner_profile_categories")
y.d.a(h)
x=h==null?D.ai:h
h=J.a7(x)
w=h.gY(x)?n:l.a(J.i(y.y.a(h.gI(x)),"partner_categories"))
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
r=A.dt(m.h(d,"price"))
q=A.dt(m.h(d,"deposit_amount"))
p=v==null?n:A.da(v)
o=A.dP(m.h(d,"deposit_refundable"))
m=m.h(d,"expires_at")
m=A.cQ(A.p(m==null?"":m))
m=m==null?n:m.cY()
return new B.kV(h,u,l,i,t,s,r,q,p,o!==!1,m)},
cRc:function cRc(){},
cRb:function cRb(){},
kV:function kV(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
B=a.updateHolder(c[159],B)
C=c[190]
B.kV.prototype={}
var z=a.updateTypes(["E<t<kV>>(ar)","kV(a4<c,@>)"])
B.cRc.prototype={
$1(d){return this.aI0(d)},
aI0(d){var x=0,w=A.n(y.E),v,u,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=y.w
t=d.F(A.cK($.be(),new B.cRb(),y.e,u),u)
if(t==null){v=C.l0
x=1
break}u=$.Q().b
u===$&&A.b()
s=J
x=3
return A.d(u.S("proposals").ap(0,"id, partner_id, title, description, price, deposit_amount, deposit_refundable, expires_at, quote_requests(wedding_id, event_date), partner_profiles(business_name, partner_profile_categories(partner_categories(label_pt)))").W("couple_id",t).W("status","sent").cH(0,"created_at",!1),$async$$1)
case 3:v=s.dv(f,B.dPZ(),y.F).by(0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+0}
B.cRb.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16};(function installTearOffs(){var x=a._static_1
x(B,"dPZ","dMh",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bE,[B.cRc,B.cRb])
w(B.kV,A.P)})()
var y={e:A.C("cH"),E:A.C("t<kV>"),y:A.C("a4<c,@>"),F:A.C("kV"),d:A.C("t<@>?"),A:A.C("a4<c,@>?"),w:A.C("c?")};(function constants(){var x=a.makeConstList
C.l0=x([],A.C("r<kV>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e4q","qq",()=>A.eh(new B.cRc(),null,!1,null,null,y.E))})()};
(a=>{a["2UihllT302RkI2phrl5r34Tq9fc="]=a.current})($__dart_deferred_initializers__);