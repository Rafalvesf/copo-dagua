((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={dD:function dD(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
YI(d){return B.dAB(d)},
dAB(d){var x=0,w=A.m(y.E),v,u=2,t=[],s,r,q
var $async$YI=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
s=$.P().b
s===$&&A.b()
x=7
return A.d(d.$1(s.T("partner_profiles").ao(0,"id, business_name, description, cover_photo_url, service_areas, nationwide, pricing_mode, average_quote_price, featured, created_at, years_experience, max_travel_distance_km, website_url, instagram_url, partner_service_packages(price, is_starting_price), partner_profile_categories(partner_categories(label_pt, slug)), reference_note")),$async$YI)
case 7:s=f
v=s
x=1
break
u=2
x=6
break
case 4:u=3
q=t.pop()
x=A.ad(q) instanceof A.cL?8:10
break
case 8:s=$.P().b
s===$&&A.b()
x=11
return A.d(d.$1(s.T("partner_profiles").ao(0,"id, business_name, description, cover_photo_url, service_areas, nationwide, pricing_mode, average_quote_price, featured, created_at, years_experience, max_travel_distance_km, website_url, instagram_url, partner_service_packages(price, is_starting_price), partner_profile_categories(partner_categories(label_pt, slug))")),$async$YI)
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
return A.l($async$YI,w)},
cUv(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="pricing_mode",e="quote_only",d=J.a4(a2),a0=y.d,a1=a0.a(d.h(a2,"partner_profile_categories"))
if(a1==null)a1=C.ai
x=y.x
w=A.a([],x)
v=A.a([],x)
for(x=J.al(a1),u=y.y,t=y.A;x.q();){s=t.a(J.h(u.a(x.gC(x)),"partner_categories"))
if(s==null)continue
r=J.a4(s)
w.push(A.Z(r.h(s,"label_pt")))
v.push(A.Z(r.h(s,"slug")))}q=a0.a(d.h(a2,"partner_service_packages"))
if(q==null)q=C.ai
p=J.n(d.h(a2,f),"packages")&&J.e3(q)?J.dp(q,new B.cAE(),y.b).hy(0,new B.cAF()):g
a0=a0.a(d.h(a2,"service_areas"))
o=a0==null?g:J.bc(a0,y.w)
if(o==null)o=C.ac
a0=A.dK(d.h(a2,"nationwide"))
if(a0===!0)n="\xc2mbito nacional"
else{a0=J.a4(o)
n=a0.gZ(o)?"Localiza\xe7\xe3o a combinar":a0.a3(o,", ")}a0=A.Z(d.h(a2,"id"))
x=A.Z(d.h(a2,"business_name"))
if(J.n(d.h(a2,f),e)){u=A.ax(d.h(a2,"average_quote_price"))
if(u==null)u=g}else u=g
t=A.x(d.h(a2,"description"))
if(t==null)t=""
r=A.x(d.h(a2,"cover_photo_url"))
m=A.dK(d.h(a2,"featured"))
l=A.x(d.h(a2,"created_at"))
l=A.cK(l==null?"":l)
k=A.ax(d.h(a2,"years_experience"))
k=k==null?g:C.l.G(k)
j=A.ax(d.h(a2,"max_travel_distance_km"))
j=j==null?g:C.l.G(j)
i=A.x(d.h(a2,"website_url"))
i=i==null?g:C.f.B(i)
h=A.x(d.h(a2,"instagram_url"))
h=h==null?g:C.f.B(h)
if(J.n(d.h(a2,f),e)){d=A.x(d.h(a2,"reference_note"))
d=d==null?g:C.f.B(d)}else d=g
return new B.dD(a0,x,w,v,n,p,u,t,r,m===!0,l,k,j,d,i,h)},
cAE:function cAE(){},
cAF:function cAF(){},
MR:function MR(d,e){this.c=d
this.a=e}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[174],B)
D=c[434]
B.dD.prototype={}
B.MR.prototype={
t(d){return A.kM(new A.N(D.ata,A.aX(C.hH,$.az,"Verificado",null,18),null),null,"Parceiro verificado")}}
var z=a.updateTypes(["dD(a5<c,@>)"])
B.cAE.prototype={
$1(d){return A.dk(J.h(y.y.a(d),"price"))},
$S:284}
B.cAF.prototype={
$2(d,e){return d<e?d:e},
$S:56};(function installTearOffs(){var x=a._static_1
x(B,"dFr","cUv",0)})();(function inheritance(){var x=a.inherit
x(B.dD,A.O)
x(B.cAE,A.bA)
x(B.cAF,A.cG)
x(B.MR,A.E)})()
A.bH(b.typeUniverse,JSON.parse('{"MR":{"E":[],"e":[]}}'))
var y={x:A.A("q<c>"),E:A.A("r<a5<c,@>>"),y:A.A("a5<c,@>"),w:A.A("c"),b:A.A("V"),d:A.A("r<@>?"),A:A.A("a5<c,@>?")};(function constants(){D.ata=new A.Y(2,0,0,0)})()};
(a=>{a["vTbm4KHEZPE3vvjY76TG+u6MuDk="]=a.current})($__dart_deferred_initializers__);