((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={dM:function dM(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
a_q(d){return B.dLE(d)},
dLE(d){var x=0,w=A.n(y.E),v,u=2,t=[],s,r,q
var $async$a_q=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
s=$.Q().b
s===$&&A.b()
x=7
return A.d(d.$1(s.S("partner_profiles").aj(0,"id, business_name, description, cover_photo_url, service_areas, nationwide, pricing_mode, average_quote_price, featured, created_at, years_experience, max_travel_distance_km, website_url, instagram_url, partner_service_packages(price, is_starting_price), partner_profile_categories(partner_categories(label_pt, slug)), reference_note")),$async$a_q)
case 7:s=f
v=s
x=1
break
u=2
x=6
break
case 4:u=3
q=t.pop()
x=A.a9(q) instanceof A.cR?8:10
break
case 8:s=$.Q().b
s===$&&A.b()
x=11
return A.d(d.$1(s.S("partner_profiles").aj(0,"id, business_name, description, cover_photo_url, service_areas, nationwide, pricing_mode, average_quote_price, featured, created_at, years_experience, max_travel_distance_km, website_url, instagram_url, partner_service_packages(price, is_starting_price), partner_profile_categories(partner_categories(label_pt, slug))")),$async$a_q)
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
return A.m($async$a_q,w)},
d26(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="pricing_mode",e="quote_only",d=J.a6(a2),a0=y.d,a1=a0.a(d.h(a2,"partner_profile_categories"))
if(a1==null)a1=C.ai
x=y.x
w=A.a([],x)
v=A.a([],x)
for(x=J.al(a1),u=y.y,t=y.A;x.q();){s=t.a(J.i(u.a(x.gD(x)),"partner_categories"))
if(s==null)continue
r=J.a6(s)
w.push(A.Z(r.h(s,"label_pt")))
v.push(A.Z(r.h(s,"slug")))}q=a0.a(d.h(a2,"partner_service_packages"))
if(q==null)q=C.ai
p=J.o(d.h(a2,f),"packages")&&J.dJ(q)?J.du(q,new B.cID(),y.b).hI(0,new B.cIE()):g
a0=a0.a(d.h(a2,"service_areas"))
o=a0==null?g:J.bd(a0,y.w)
if(o==null)o=C.ab
a0=A.dU(d.h(a2,"nationwide"))
if(a0===!0)n="\xc2mbito nacional"
else{a0=J.a6(o)
n=a0.gY(o)?"Localiza\xe7\xe3o a combinar":a0.a2(o,", ")}a0=A.Z(d.h(a2,"id"))
x=A.Z(d.h(a2,"business_name"))
if(J.o(d.h(a2,f),e)){u=A.ay(d.h(a2,"average_quote_price"))
if(u==null)u=g}else u=g
t=A.x(d.h(a2,"description"))
if(t==null)t=""
r=A.x(d.h(a2,"cover_photo_url"))
m=A.dU(d.h(a2,"featured"))
l=A.x(d.h(a2,"created_at"))
l=A.cO(l==null?"":l)
k=A.ay(d.h(a2,"years_experience"))
k=k==null?g:C.l.G(k)
j=A.ay(d.h(a2,"max_travel_distance_km"))
j=j==null?g:C.l.G(j)
i=A.x(d.h(a2,"website_url"))
i=i==null?g:C.f.B(i)
h=A.x(d.h(a2,"instagram_url"))
h=h==null?g:C.f.B(h)
if(J.o(d.h(a2,f),e)){d=A.x(d.h(a2,"reference_note"))
d=d==null?g:C.f.B(d)}else d=g
return new B.dM(a0,x,w,v,n,p,u,t,r,m===!0,l,k,j,d,i,h)},
cID:function cID(){},
cIE:function cIE(){},
O6:function O6(d,e){this.c=d
this.a=e}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[178],B)
D=c[447]
B.dM.prototype={
gaq(d){return this.b}}
B.O6.prototype={
t(d){return A.l0(new A.O(D.au5,A.aX(C.hP,$.aA,"Verificado",null,18),null),null,"Parceiro verificado")}}
var z=a.updateTypes(["dM(a4<c,@>)"])
B.cID.prototype={
$1(d){return A.dm(J.i(y.y.a(d),"price"))},
$S:494}
B.cIE.prototype={
$2(d,e){return d<e?d:e},
$S:50};(function installTearOffs(){var x=a._static_1
x(B,"dQx","d26",0)})();(function inheritance(){var x=a.inherit
x(B.dM,A.N)
x(B.cID,A.by)
x(B.cIE,A.cD)
x(B.O6,A.H)})()
A.bF(b.typeUniverse,JSON.parse('{"O6":{"H":[],"e":[],"f":[]}}'))
var y={x:A.C("r<c>"),E:A.C("t<a4<c,@>>"),y:A.C("a4<c,@>"),w:A.C("c"),b:A.C("T"),d:A.C("t<@>?"),A:A.C("a4<c,@>?")};(function constants(){D.au5=new A.a0(2,0,0,0)})()};
(a=>{a["r2CwMJNVQsHn7tVaE2pBVaRZtPI="]=a.current})($__dart_deferred_initializers__);