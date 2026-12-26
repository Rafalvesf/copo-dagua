((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dOu(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=J.a7(d),l=y.A,k=l.a(m.h(d,"partner_profiles")),j=l.a(m.h(d,"quote_requests")),i=k==null,h=i?n:J.i(k,"partner_profile_categories")
y.d.a(h)
x=h==null?D.aj:h
h=J.a7(x)
w=h.gY(x)?n:l.a(J.i(y.y.a(h.gI(x)),"partner_categories"))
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
r=A.du(m.h(d,"price"))
q=A.du(m.h(d,"deposit_amount"))
p=v==null?n:A.d6(v)
o=A.dP(m.h(d,"deposit_refundable"))
m=m.h(d,"expires_at")
m=A.cQ(A.o(m==null?"":m))
m=m==null?n:m.cY()
return new B.kZ(h,u,l,i,t,s,r,q,p,o!==!1,m)},
cT5:function cT5(){},
cT4:function cT4(){},
kZ:function kZ(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
B=a.updateHolder(c[167],B)
C=c[200]
B.kZ.prototype={}
var z=a.updateTypes(["E<t<kZ>>(aq)","kZ(a4<c,@>)"])
B.cT5.prototype={
$1(d){return this.aI9(d)},
aI9(d){var x=0,w=A.n(y.E),v,u,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=y.w
t=d.F(A.cG($.bc(),new B.cT4(),y.e,u),u)
if(t==null){v=C.l5
x=1
break}u=$.Q().b
u===$&&A.b()
s=J
x=3
return A.d(u.S("proposals").ak(0,"id, partner_id, title, description, price, deposit_amount, deposit_refundable, expires_at, quote_requests(wedding_id, event_date), partner_profiles(business_name, partner_profile_categories(partner_categories(label_pt)))").U("couple_id",t).U("status","sent").cI(0,"created_at",!1),$async$$1)
case 3:v=s.dw(f,B.dSe(),y.F).bz(0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+0}
B.cT4.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16};(function installTearOffs(){var x=a._static_1
x(B,"dSe","dOu",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bx,[B.cT5,B.cT4])
w(B.kZ,A.O)})()
var y={e:A.A("cD"),E:A.A("t<kZ>"),y:A.A("a4<c,@>"),F:A.A("kZ"),d:A.A("t<@>?"),A:A.A("a4<c,@>?"),w:A.A("c?")};(function constants(){var x=a.makeConstList
C.l5=x([],A.A("r<kZ>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e6O","qu",()=>A.ep(new B.cT5(),null,!1,null,null,y.E))})()};
(a=>{a["X5C/4dBSdLXnrXSkK7v6tMC4pAI="]=a.current})($__dart_deferred_initializers__);