((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
e27(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=J.a7(d),l=y.A,k=l.a(m.h(d,"partner_profiles")),j=l.a(m.h(d,"quote_requests")),i=k==null,h=i?n:J.i(k,"partner_profile_categories")
y.d.a(h)
x=h==null?D.ak:h
h=J.a7(x)
w=h.ga0(x)?n:l.a(J.i(y.y.a(h.gI(x)),"partner_categories"))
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
r=A.dt(m.h(d,"price"))
q=A.dt(m.h(d,"deposit_amount"))
p=v==null?n:A.dl(v)
o=A.dP(m.h(d,"deposit_refundable"))
m=m.h(d,"expires_at")
m=A.cw(A.o(m==null?"":m))
m=m==null?n:m.ci()
return new B.lo(h,u,l,i,t,s,r,q,p,o!==!1,m)},
d4y:function d4y(){},
d4x:function d4x(){},
lo:function lo(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
B=a.updateHolder(c[182],B)
C=c[224]
B.lo.prototype={}
var z=a.updateTypes(["E<r<lo>>(al)","lo(a2<c,@>)"])
B.d4y.prototype={
$1(d){return this.aM6(d)},
aM6(d){var x=0,w=A.n(y.E),v,u,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=y.w
t=d.E(A.cG($.bb(),new B.d4x(),y.e,u),u)
if(t==null){v=C.lx
x=1
break}u=$.Q().b
u===$&&A.b()
s=J
x=3
return A.d(u.R("proposals").ak(0,"id, partner_id, title, description, price, deposit_amount, deposit_refundable, expires_at, quote_requests(wedding_id, event_date), partner_profiles(business_name, partner_profile_categories(partner_categories(label_pt)))").T("couple_id",t).T("status","sent").cq(0,"created_at",!1),$async$$1)
case 3:v=s.d8(f,B.e5Y(),y.F).bs(0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+0}
B.d4x.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16};(function installTearOffs(){var x=a._static_1
x(B,"e5Y","e27",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bt,[B.d4y,B.d4x])
w(B.lo,A.O)})()
var y={e:A.A("cJ"),E:A.A("r<lo>"),y:A.A("a2<c,@>"),F:A.A("lo"),d:A.A("r<@>?"),A:A.A("a2<c,@>?"),w:A.A("c?")};(function constants(){var x=a.makeConstList
C.lx=x([],A.A("q<lo>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"emj","re",()=>A.e_(new B.d4y(),null,!1,null,null,y.E))})()};
(a=>{a["NvizuQ5CMYF84yz3rK65lh4D9qM="]=a.current})($__dart_deferred_initializers__);