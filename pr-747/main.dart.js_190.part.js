((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={dx:function dx(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.at=o
_.ax=p
_.ay=q
_.ch=r
_.CW=s},
YH(d){return B.dyU(d)},
dyU(d){var x=0,w=A.m(y.E),v,u=2,t=[],s,r,q
var $async$YH=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
s=$.O().b
s===$&&A.b()
x=7
return A.d(d.$1(s.S("partner_profiles").aj(0,"id, business_name, description, cover_photo_url, service_areas, nationwide, pricing_mode, average_quote_price, featured, created_at, years_experience, max_travel_distance_km, website_url, instagram_url, partner_service_packages(price, is_starting_price), partner_profile_categories(partner_categories(label_pt, slug)), reference_note")),$async$YH)
case 7:s=f
v=s
x=1
break
u=2
x=6
break
case 4:u=3
q=t.pop()
x=A.ad(q) instanceof A.cK?8:10
break
case 8:s=$.O().b
s===$&&A.b()
x=11
return A.d(d.$1(s.S("partner_profiles").aj(0,"id, business_name, description, cover_photo_url, service_areas, nationwide, pricing_mode, average_quote_price, featured, created_at, years_experience, max_travel_distance_km, website_url, instagram_url, partner_service_packages(price, is_starting_price), partner_profile_categories(partner_categories(label_pt, slug))")),$async$YH)
case 11:v=f
x=1
break
x=9
break
case 10:throw q
case 9:x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$YH,w)},
cSX(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="pricing_mode",e="quote_only",d=J.a4(a2),a0=y.d,a1=a0.a(d.h(a2,"partner_profile_categories"))
if(a1==null)a1=C.ah
x=y.x
w=A.a([],x)
v=A.a([],x)
for(x=J.an(a1),u=y.y,t=y.A;x.t();){s=t.a(J.h(u.a(x.gD(x)),"partner_categories"))
if(s==null)continue
r=J.a4(s)
w.push(A.Z(r.h(s,"label_pt")))
v.push(A.Z(r.h(s,"slug")))}q=a0.a(d.h(a2,"partner_service_packages"))
if(q==null)q=C.ah
p=J.n(d.h(a2,f),"packages")&&J.e9(q)?J.dm(q,new B.czj(),y.b).hq(0,new B.czk()):g
a0=a0.a(d.h(a2,"service_areas"))
o=a0==null?g:J.bg(a0,y.w)
if(o==null)o=C.a8
a0=A.dK(d.h(a2,"nationwide"))
if(a0===!0)n="\xc2mbito nacional"
else{a0=J.a4(o)
n=a0.gZ(o)?"Localiza\xe7\xe3o a combinar":a0.a2(o,", ")}a0=A.Z(d.h(a2,"id"))
x=A.Z(d.h(a2,"business_name"))
if(J.n(d.h(a2,f),e)){u=A.aD(d.h(a2,"average_quote_price"))
if(u==null)u=g}else u=g
t=A.w(d.h(a2,"description"))
if(t==null)t=""
r=A.w(d.h(a2,"cover_photo_url"))
m=A.dK(d.h(a2,"featured"))
l=A.w(d.h(a2,"created_at"))
l=A.cT(l==null?"":l)
k=A.aD(d.h(a2,"years_experience"))
k=k==null?g:C.l.G(k)
j=A.aD(d.h(a2,"max_travel_distance_km"))
j=j==null?g:C.l.G(j)
i=A.w(d.h(a2,"website_url"))
i=i==null?g:C.f.B(i)
h=A.w(d.h(a2,"instagram_url"))
h=h==null?g:C.f.B(h)
if(J.n(d.h(a2,f),e)){d=A.w(d.h(a2,"reference_note"))
d=d==null?g:C.f.B(d)}else d=g
return new B.dx(a0,x,w,v,n,p,u,t,r,m===!0,l,k,j,d,i,h)},
czj:function czj(){},
czk:function czk(){},
MM:function MM(d,e){this.c=d
this.a=e}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[178],B)
D=c[456]
B.dx.prototype={}
B.MM.prototype={
q(d){return A.kK(new A.P(D.asX,A.aT(C.hB,$.ax,"Verificado",null,18),null),null,"Parceiro verificado")}}
var z=a.updateTypes(["dx(a5<c,@>)"])
B.czj.prototype={
$1(d){return A.dk(J.h(y.y.a(d),"price"))},
$S:284}
B.czk.prototype={
$2(d,e){return d<e?d:e},
$S:41};(function installTearOffs(){var x=a._static_1
x(B,"dDF","cSX",0)})();(function inheritance(){var x=a.inherit
x(B.dx,A.L)
x(B.czj,A.br)
x(B.czk,A.cF)
x(B.MM,A.D)})()
A.bz(b.typeUniverse,JSON.parse('{"MM":{"D":[],"e":[]}}'))
var y={x:A.z("q<c>"),E:A.z("r<a5<c,@>>"),y:A.z("a5<c,@>"),w:A.z("c"),b:A.z("S"),d:A.z("r<@>?"),A:A.z("a5<c,@>?")};(function constants(){D.asX=new A.a_(2,0,0,0)})()};
(a=>{a["+egPSjH1CTVH+JXe3WKiDufPqNg="]=a.current})($__dart_deferred_initializers__);