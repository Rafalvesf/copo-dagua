((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={dH:function dH(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.ay=q},
a_f(d){return C.dIr(d)},
dIr(d){var x=0,w=A.n(y.E),v,u=2,t=[],s,r,q
var $async$a_f=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
s=$.P().b
s===$&&A.b()
x=7
return A.d(d.$1(s.R("partner_profiles").al(0,"id, business_name, description, cover_photo_url, service_areas, nationwide, pricing_mode, average_quote_price, featured, created_at, years_experience, max_travel_distance_km, partner_service_packages(price, is_starting_price), partner_profile_categories(partner_categories(label_pt, slug)), reference_note")),$async$a_f)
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
case 8:s=$.P().b
s===$&&A.b()
x=11
return A.d(d.$1(s.R("partner_profiles").al(0,"id, business_name, description, cover_photo_url, service_areas, nationwide, pricing_mode, average_quote_price, featured, created_at, years_experience, max_travel_distance_km, partner_service_packages(price, is_starting_price), partner_profile_categories(partner_categories(label_pt, slug))")),$async$a_f)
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
d_5(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="pricing_mode",g="quote_only",f=J.a6(a0),e=y.d,d=e.a(f.h(a0,"partner_profile_categories"))
if(d==null)d=B.ah
x=y.x
w=A.a([],x)
v=A.a([],x)
for(x=J.ao(d),u=y.y,t=y.A;x.q();){s=t.a(J.i(u.a(x.gE(x)),"partner_categories"))
if(s==null)continue
r=J.a6(s)
w.push(A.Z(r.h(s,"label_pt")))
v.push(A.Z(r.h(s,"slug")))}q=e.a(f.h(a0,"partner_service_packages"))
if(q==null)q=B.ah
p=J.o(f.h(a0,h),"packages")&&J.dL(q)?J.dl(q,new C.cFW(),y.b).hA(0,new C.cFX()):i
e=e.a(f.h(a0,"service_areas"))
o=e==null?i:J.bk(e,y.w)
if(o==null)o=B.a7
e=A.dT(f.h(a0,"nationwide"))
if(e===!0)n="\xc2mbito nacional"
else{e=J.a6(o)
n=e.gY(o)?"Localiza\xe7\xe3o a combinar":e.a1(o,", ")}e=A.Z(f.h(a0,"id"))
x=A.Z(f.h(a0,"business_name"))
if(J.o(f.h(a0,h),g)){u=A.aF(f.h(a0,"average_quote_price"))
if(u==null)u=i}else u=i
t=A.w(f.h(a0,"description"))
if(t==null)t=""
r=A.w(f.h(a0,"cover_photo_url"))
m=A.dT(f.h(a0,"featured"))
l=A.w(f.h(a0,"created_at"))
l=A.cV(l==null?"":l)
k=A.aF(f.h(a0,"years_experience"))
k=k==null?i:B.k.G(k)
j=A.aF(f.h(a0,"max_travel_distance_km"))
j=j==null?i:B.k.G(j)
if(J.o(f.h(a0,h),g)){f=A.w(f.h(a0,"reference_note"))
f=f==null?i:B.f.C(f)}else f=i
return new C.dH(e,x,w,v,n,p,u,t,r,m===!0,l,k,j,f)},
cFW:function cFW(){},
cFX:function cFX(){},
a3d:function a3d(d,e,f){this.c=d
this.d=e
this.a=f},
NP:function NP(d,e){this.c=d
this.a=e},
dfx(d,e,f){var x,w,v,u
if(d.length===0)return""
x=B.e.gJ(B.e.gJ(d).b.split(" "))
w=e-1
v=f?"Seguida":"Seguido"
if(w<=0)return v+" por "+x+"."
u=w===1?"mais 1":"outros "+w
return v+" por "+x+", e por "+u+"."}},D
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[171],C)
D=c[382]
C.dH.prototype={
gau(d){return this.b}}
C.a3d.prototype={
t(d){var x,w,v,u,t,s,r=null,q=this.c
if(q.length===0||this.d.length===0)return B.a8
x=A.dv(q,0,A.eu(3,"count",y.e),A.a8(q).c).bx(0)
q=x.length
w=y.u
v=A.a([],w)
for(u=0;u<x.length;++u){t=new A.b9(B.t,2,B.ae,-1)
s=x[u]
v.push(new A.eV(u*17,r,r,r,r,r,A.A(r,new A.cg(s.b,20,s.c,!1,!0,r),B.r,r,r,new A.Q(r,r,new A.dM(t,t,t,t),r,r,r,B.ap),r,r,r,r,r,r,r),r))}return A.N(A.a([A.aG(new A.bA(B.av,r,B.aD,B.y,v,r),24,24+(q-1)*17),B.a9,A.a4(A.h(this.d,1,B.a1,r,r,B.dQ,r,r),1)],w),B.u,B.h,B.l,0,r)}}
C.NP.prototype={
t(d){return A.kC(new A.S(D.atN,A.b1(B.hF,$.ax,"Verificado",null,18),null),null,"Parceiro verificado")}}
var z=a.updateTypes(["dH(a5<c,@>)"])
C.cFW.prototype={
$1(d){return A.dr(J.i(y.y.a(d),"price"))},
$S:431}
C.cFX.prototype={
$2(d,e){return d<e?d:e},
$S:43};(function installTearOffs(){var x=a._static_1
x(C,"dNd","d_5",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.dH,A.M)
x(C.cFW,A.bC)
x(C.cFX,A.cM)
w(A.H,[C.a3d,C.NP])})()
A.bE(b.typeUniverse,JSON.parse('{"a3d":{"H":[],"e":[],"f":[]},"NP":{"H":[],"e":[],"f":[]}}'))
var y={x:A.C("r<c>"),u:A.C("r<e>"),E:A.C("t<a5<c,@>>"),y:A.C("a5<c,@>"),w:A.C("c"),b:A.C("T"),e:A.C("v"),d:A.C("t<@>?"),A:A.C("a5<c,@>?")};(function constants(){D.atN=new A.a3(2,0,0,0)
D.P4=new A.b8(B.id,20,B.t,null,null,null)})()};
(a=>{a["fidMFE7JZhuSjncd+jmOHT6w5tU="]=a.current})($__dart_deferred_initializers__);