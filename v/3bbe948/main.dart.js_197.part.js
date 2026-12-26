((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={dH:function dH(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
a_f(d){return B.dKe(d)},
dKe(d){var x=0,w=A.n(y.E),v,u=2,t=[],s,r,q
var $async$a_f=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
s=$.Q().b
s===$&&A.b()
x=7
return A.d(d.$1(s.S("partner_profiles").aj(0,"id, business_name, description, cover_photo_url, service_areas, nationwide, pricing_mode, average_quote_price, featured, created_at, years_experience, max_travel_distance_km, website_url, instagram_url, partner_service_packages(price, is_starting_price), partner_profile_categories(partner_categories(label_pt, slug)), reference_note")),$async$a_f)
case 7:s=f
v=s
x=1
break
u=2
x=6
break
case 4:u=3
q=t.pop()
x=A.a9(q) instanceof A.cQ?8:10
break
case 8:s=$.Q().b
s===$&&A.b()
x=11
return A.d(d.$1(s.S("partner_profiles").aj(0,"id, business_name, description, cover_photo_url, service_areas, nationwide, pricing_mode, average_quote_price, featured, created_at, years_experience, max_travel_distance_km, website_url, instagram_url, partner_service_packages(price, is_starting_price), partner_profile_categories(partner_categories(label_pt, slug))")),$async$a_f)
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
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$a_f,w)},
d0H(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="pricing_mode",e="quote_only",d=J.a6(a2),a0=y.d,a1=a0.a(d.h(a2,"partner_profile_categories"))
if(a1==null)a1=C.ai
x=y.x
w=A.a([],x)
v=A.a([],x)
for(x=J.ak(a1),u=y.y,t=y.A;x.q();){s=t.a(J.i(u.a(x.gD(x)),"partner_categories"))
if(s==null)continue
r=J.a6(s)
w.push(A.X(r.h(s,"label_pt")))
v.push(A.X(r.h(s,"slug")))}q=a0.a(d.h(a2,"partner_service_packages"))
if(q==null)q=C.ai
p=J.o(d.h(a2,f),"packages")&&J.dM(q)?J.ds(q,new B.cHi(),y.b).ic(0,new B.cHj()):g
a0=a0.a(d.h(a2,"service_areas"))
o=a0==null?g:J.bc(a0,y.w)
if(o==null)o=C.ab
a0=A.dT(d.h(a2,"nationwide"))
if(a0===!0)n="\xc2mbito nacional"
else{a0=J.a6(o)
n=a0.gY(o)?"Localiza\xe7\xe3o a combinar":a0.a2(o,", ")}a0=A.X(d.h(a2,"id"))
x=A.X(d.h(a2,"business_name"))
if(J.o(d.h(a2,f),e)){u=A.aC(d.h(a2,"average_quote_price"))
if(u==null)u=g}else u=g
t=A.x(d.h(a2,"description"))
if(t==null)t=""
r=A.x(d.h(a2,"cover_photo_url"))
m=A.dT(d.h(a2,"featured"))
l=A.x(d.h(a2,"created_at"))
l=A.cM(l==null?"":l)
k=A.aC(d.h(a2,"years_experience"))
k=k==null?g:C.l.G(k)
j=A.aC(d.h(a2,"max_travel_distance_km"))
j=j==null?g:C.l.G(j)
i=A.x(d.h(a2,"website_url"))
i=i==null?g:C.f.B(i)
h=A.x(d.h(a2,"instagram_url"))
h=h==null?g:C.f.B(h)
if(J.o(d.h(a2,f),e)){d=A.x(d.h(a2,"reference_note"))
d=d==null?g:C.f.B(d)}else d=g
return new B.dH(a0,x,w,v,n,p,u,t,r,m===!0,l,k,j,d,i,h)},
cHi:function cHi(){},
cHj:function cHj(){},
O_:function O_(d,e){this.c=d
this.a=e}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[177],B)
D=c[444]
B.dH.prototype={
gan(d){return this.b}}
B.O_.prototype={
t(d){return A.kY(new A.O(D.atG,A.aX(C.hK,$.ay,"Verificado",null,18),null),null,"Parceiro verificado")}}
var z=a.updateTypes(["dH(a4<c,@>)"])
B.cHi.prototype={
$1(d){return A.dq(J.i(y.y.a(d),"price"))},
$S:399}
B.cHj.prototype={
$2(d,e){return d<e?d:e},
$S:48};(function installTearOffs(){var x=a._static_1
x(B,"dP7","d0H",0)})();(function inheritance(){var x=a.inherit
x(B.dH,A.N)
x(B.cHi,A.bx)
x(B.cHj,A.cG)
x(B.O_,A.G)})()
A.bH(b.typeUniverse,JSON.parse('{"O_":{"G":[],"e":[],"f":[]}}'))
var y={x:A.B("r<c>"),E:A.B("t<a4<c,@>>"),y:A.B("a4<c,@>"),w:A.B("c"),b:A.B("T"),d:A.B("t<@>?"),A:A.B("a4<c,@>?")};(function constants(){D.atG=new A.a_(2,0,0,0)})()};
(a=>{a["DxOv2Oasf2JCaY57Zw0hmxykSfA="]=a.current})($__dart_deferred_initializers__);