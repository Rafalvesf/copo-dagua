((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dyt(d){var x,w,v,u,t,s,r,q,p,o=null,n=J.a4(d),m=y.A,l=m.a(n.h(d,"partner_profiles")),k=m.a(n.h(d,"quote_requests")),j=l==null,i=j?o:J.h(l,"partner_profile_categories")
y.d.a(i)
x=i==null?D.ah:i
i=J.a4(x)
w=i.gZ(x)?o:m.a(J.h(y.y.a(i.gM(x)),"partner_categories"))
m=k==null
v=A.w(m?o:J.h(k,"event_date"))
i=A.Z(n.h(d,"id"))
u=A.Z(m?o:J.h(k,"wedding_id"))
m=A.w(j?o:J.h(l,"business_name"))
if(m==null)m="Parceiro"
j=A.w(n.h(d,"partner_id"))
t=A.w(w==null?o:J.h(w,"label_pt"))
s=A.Z(n.h(d,"title"))
A.w(n.h(d,"description"))
r=A.dk(n.h(d,"price"))
q=A.dk(n.h(d,"deposit_amount"))
p=v==null?o:A.d7(v)
n=A.dK(n.h(d,"deposit_refundable"))
return new B.jB(i,u,m,j,t,s,r,q,p,n!==!1)},
cGS:function cGS(){},
cGR:function cGR(){},
jB:function jB(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.w=j
_.x=k
_.y=l
_.z=m}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[134],B)
C=c[206]
B.jB.prototype={}
var z=a.updateTypes(["F<r<jB>>(ar)","jB(a5<c,@>)"])
B.cGS.prototype={
$1(d){return this.aEr(d)},
aEr(d){var x=0,w=A.m(y.E),v,u,t,s
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=y.w
t=d.F(A.cw($.b6(),new B.cGR(),y.e,u),u)
if(t==null){v=C.qy
x=1
break}u=$.O().b
u===$&&A.b()
s=J
x=3
return A.d(u.S("proposals").aj(0,"id, partner_id, title, description, price, deposit_amount, deposit_refundable, quote_requests(wedding_id, event_date), partner_profiles(business_name, partner_profile_categories(partner_categories(label_pt)))").W("couple_id",t).W("status","sent").cD(0,"created_at",!1),$async$$1)
case 3:v=s.dm(f,B.dC0(),y.F).bq(0)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$1,w)},
$S:z+0}
B.cGR.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16};(function installTearOffs(){var x=a._static_1
x(B,"dC0","dyt",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.br,[B.cGS,B.cGR])
w(B.jB,A.L)})()
var y={e:A.z("cD"),E:A.z("r<jB>"),y:A.z("a5<c,@>"),F:A.z("jB"),d:A.z("r<@>?"),A:A.z("a5<c,@>?"),w:A.z("c?")};(function constants(){var x=a.makeConstList
C.qy=x([],A.z("q<jB>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dQl","w6",()=>A.ep(new B.cGS(),null,!1,null,null,y.E))})()};
(a=>{a["GSRB+yjjQG+liiu4/zlAZ91eHOs="]=a.current})($__dart_deferred_initializers__);