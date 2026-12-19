((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dAa(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=J.a4(d),l=y.A,k=l.a(m.h(d,"partner_profiles")),j=l.a(m.h(d,"quote_requests")),i=k==null,h=i?n:J.h(k,"partner_profile_categories")
y.d.a(h)
x=h==null?D.ai:h
h=J.a4(x)
w=h.gZ(x)?n:l.a(J.h(y.y.a(h.gN(x)),"partner_categories"))
l=j==null
v=A.x(l?n:J.h(j,"event_date"))
h=A.Z(m.h(d,"id"))
u=A.Z(l?n:J.h(j,"wedding_id"))
l=A.x(i?n:J.h(k,"business_name"))
if(l==null)l="Parceiro"
i=A.x(m.h(d,"partner_id"))
t=A.x(w==null?n:J.h(w,"label_pt"))
s=A.Z(m.h(d,"title"))
A.x(m.h(d,"description"))
r=A.dk(m.h(d,"price"))
q=A.dk(m.h(d,"deposit_amount"))
p=v==null?n:A.d5(v)
o=A.dK(m.h(d,"deposit_refundable"))
m=m.h(d,"expires_at")
m=A.cK(A.o(m==null?"":m))
m=m==null?n:m.cQ()
return new B.lz(h,u,l,i,t,s,r,q,p,o!==!1,m)},
cIk:function cIk(){},
cIj:function cIj(){},
lz:function lz(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
B.lz.prototype={}
var z=a.updateTypes(["F<r<lz>>(aq)","lz(a5<c,@>)"])
B.cIk.prototype={
$1(d){return this.aFj(d)},
aFj(d){var x=0,w=A.m(y.E),v,u,t,s
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=y.w
t=d.F(A.cH($.b8(),new B.cIj(),y.e,u),u)
if(t==null){v=C.oj
x=1
break}u=$.P().b
u===$&&A.b()
s=J
x=3
return A.d(u.T("proposals").ao(0,"id, partner_id, title, description, price, deposit_amount, deposit_refundable, expires_at, quote_requests(wedding_id, event_date), partner_profiles(business_name, partner_profile_categories(partner_categories(label_pt)))").X("couple_id",t).X("status","sent").cF(0,"created_at",!1),$async$$1)
case 3:v=s.dp(f,B.dDL(),y.F).bt(0)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$1,w)},
$S:z+0}
B.cIj.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16};(function installTearOffs(){var x=a._static_1
x(B,"dDL","dAa",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bA,[B.cIk,B.cIj])
w(B.lz,A.O)})()
var y={e:A.A("cF"),E:A.A("r<lz>"),y:A.A("a5<c,@>"),F:A.A("lz"),d:A.A("r<@>?"),A:A.A("a5<c,@>?"),w:A.A("c?")};(function constants(){var x=a.makeConstList
C.oj=x([],A.A("q<lz>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dSd","u8",()=>A.eh(new B.cIk(),null,!1,null,null,y.E))})()};
(a=>{a["5Nn0mQgwSfE3CgGoDh79PE58Rg0="]=a.current})($__dart_deferred_initializers__);