((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dPK(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=J.a7(d),l=y.A,k=l.a(m.h(d,"partner_profiles")),j=l.a(m.h(d,"quote_requests")),i=k==null,h=i?n:J.i(k,"partner_profile_categories")
y.d.a(h)
x=h==null?D.aj:h
h=J.a7(x)
w=h.gY(x)?n:l.a(J.i(y.y.a(h.gI(x)),"partner_categories"))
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
p=v==null?n:A.de(v)
o=A.dQ(m.h(d,"deposit_refundable"))
m=m.h(d,"expires_at")
m=A.cS(A.p(m==null?"":m))
m=m==null?n:m.d2()
return new B.l0(h,u,l,i,t,s,r,q,p,o!==!1,m)},
cU5:function cU5(){},
cU4:function cU4(){},
l0:function l0(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
B.l0.prototype={}
var z=a.updateTypes(["E<t<l0>>(aq)","l0(a4<c,@>)"])
B.cU5.prototype={
$1(d){return this.aIl(d)},
aIl(d){var x=0,w=A.n(y.E),v,u,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=y.w
t=d.F(A.cI($.ba(),new B.cU4(),y.e,u),u)
if(t==null){v=C.l6
x=1
break}u=$.Q().b
u===$&&A.b()
s=J
x=3
return A.d(u.S("proposals").ak(0,"id, partner_id, title, description, price, deposit_amount, deposit_refundable, expires_at, quote_requests(wedding_id, event_date), partner_profiles(business_name, partner_profile_categories(partner_categories(label_pt)))").U("couple_id",t).U("status","sent").cJ(0,"created_at",!1),$async$$1)
case 3:v=s.dw(f,B.dTx(),y.F).bz(0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+0}
B.cU4.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16};(function installTearOffs(){var x=a._static_1
x(B,"dTx","dPK",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bz,[B.cU5,B.cU4])
w(B.l0,A.O)})()
var y={e:A.D("cE"),E:A.D("t<l0>"),y:A.D("a4<c,@>"),F:A.D("l0"),d:A.D("t<@>?"),A:A.D("a4<c,@>?"),w:A.D("c?")};(function constants(){var x=a.makeConstList
C.l6=x([],A.D("r<l0>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e89","qy",()=>A.en(new B.cU5(),null,!1,null,null,y.E))})()};
(a=>{a["trCGQZDBaK8Vl4qTSrAb6W099X0="]=a.current})($__dart_deferred_initializers__);