((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
dJy(d){var x,w,v,u,t,s,r,q,p,o=null,n=J.a6(d),m=y.A,l=m.a(n.h(d,"partner_profiles")),k=m.a(n.h(d,"quote_requests")),j=l==null,i=j?o:J.i(l,"partner_profile_categories")
y.d.a(i)
x=i==null?D.ai:i
i=J.a6(x)
w=i.gY(x)?o:m.a(J.i(y.y.a(i.gJ(x)),"partner_categories"))
m=k==null
v=A.w(m?o:J.i(k,"event_date"))
i=A.X(n.h(d,"id"))
u=A.X(m?o:J.i(k,"wedding_id"))
m=A.w(j?o:J.i(l,"business_name"))
if(m==null)m="Parceiro"
j=A.w(n.h(d,"partner_id"))
t=A.w(w==null?o:J.i(w,"label_pt"))
s=A.X(n.h(d,"title"))
A.w(n.h(d,"description"))
r=A.ds(n.h(d,"price"))
q=A.ds(n.h(d,"deposit_amount"))
p=v==null?o:A.da(v)
n=A.dV(n.h(d,"deposit_refundable"))
return new B.mn(i,u,m,j,t,s,r,q,p,n!==!1)},
cOO:function cOO(){},
cON:function cON(){},
mn:function mn(d,e,f,g,h,i,j,k,l,m){var _=this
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
B=a.updateHolder(c[133],B)
C=c[191]
B.mn.prototype={}
var z=a.updateTypes(["D<t<mn>>(ar)","mn(a4<c,@>)"])
B.cOO.prototype={
$1(d){return this.aH3(d)},
aH3(d){var x=0,w=A.n(y.E),v,u,t,s
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=y.w
t=d.F(A.cB($.bc(),new B.cON(),y.e,u),u)
if(t==null){v=C.qT
x=1
break}u=$.O().b
u===$&&A.b()
s=J
x=3
return A.d(u.R("proposals").aj(0,"id, partner_id, title, description, price, deposit_amount, deposit_refundable, quote_requests(wedding_id, event_date), partner_profiles(business_name, partner_profile_categories(partner_categories(label_pt)))").V("couple_id",t).V("status","sent").cG(0,"created_at",!1),$async$$1)
case 3:v=s.dm(f,B.dN8(),y.F).bt(0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+0}
B.cON.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16};(function installTearOffs(){var x=a._static_1
x(B,"dN8","dJy",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.by,[B.cOO,B.cON])
w(B.mn,A.N)})()
var y={e:A.C("cH"),E:A.C("t<mn>"),y:A.C("a4<c,@>"),F:A.C("mn"),d:A.C("t<@>?"),A:A.C("a4<c,@>?"),w:A.C("c?")};(function constants(){var x=a.makeConstList
C.qT=x([],A.C("r<mn>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e1r","wJ",()=>A.ev(new B.cOO(),null,!1,null,null,y.E))})()};
(a=>{a["oZXqfBIO7TmQjMqlbaNus1SAl0c="]=a.current})($__dart_deferred_initializers__);