((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={dI:function dI(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
a_h(d){return C.dIL(d)},
dIL(d){var x=0,w=A.n(y.E),v,u=2,t=[],s,r,q
var $async$a_h=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
s=$.P().b
s===$&&A.b()
x=7
return A.d(d.$1(s.R("partner_profiles").al(0,"id, business_name, description, cover_photo_url, service_areas, nationwide, pricing_mode, average_quote_price, featured, created_at, years_experience, max_travel_distance_km, website_url, instagram_url, partner_service_packages(price, is_starting_price), partner_profile_categories(partner_categories(label_pt, slug)), reference_note")),$async$a_h)
case 7:s=f
v=s
x=1
break
u=2
x=6
break
case 4:u=3
q=t.pop()
x=A.a9(q) instanceof A.cP?8:10
break
case 8:s=$.P().b
s===$&&A.b()
x=11
return A.d(d.$1(s.R("partner_profiles").al(0,"id, business_name, description, cover_photo_url, service_areas, nationwide, pricing_mode, average_quote_price, featured, created_at, years_experience, max_travel_distance_km, website_url, instagram_url, partner_service_packages(price, is_starting_price), partner_profile_categories(partner_categories(label_pt, slug))")),$async$a_h)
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
return A.m($async$a_h,w)},
d_n(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="pricing_mode",e="quote_only",d=J.a6(a2),a0=y.d,a1=a0.a(d.h(a2,"partner_profile_categories"))
if(a1==null)a1=B.ah
x=y.x
w=A.a([],x)
v=A.a([],x)
for(x=J.ao(a1),u=y.y,t=y.A;x.q();){s=t.a(J.i(u.a(x.gD(x)),"partner_categories"))
if(s==null)continue
r=J.a6(s)
w.push(A.Z(r.h(s,"label_pt")))
v.push(A.Z(r.h(s,"slug")))}q=a0.a(d.h(a2,"partner_service_packages"))
if(q==null)q=B.ah
p=J.o(d.h(a2,f),"packages")&&J.dM(q)?J.dn(q,new C.cGb(),y.b).hA(0,new C.cGc()):g
a0=a0.a(d.h(a2,"service_areas"))
o=a0==null?g:J.bj(a0,y.w)
if(o==null)o=B.a8
a0=A.dU(d.h(a2,"nationwide"))
if(a0===!0)n="\xc2mbito nacional"
else{a0=J.a6(o)
n=a0.gY(o)?"Localiza\xe7\xe3o a combinar":a0.a0(o,", ")}a0=A.Z(d.h(a2,"id"))
x=A.Z(d.h(a2,"business_name"))
if(J.o(d.h(a2,f),e)){u=A.aF(d.h(a2,"average_quote_price"))
if(u==null)u=g}else u=g
t=A.w(d.h(a2,"description"))
if(t==null)t=""
r=A.w(d.h(a2,"cover_photo_url"))
m=A.dU(d.h(a2,"featured"))
l=A.w(d.h(a2,"created_at"))
l=A.cV(l==null?"":l)
k=A.aF(d.h(a2,"years_experience"))
k=k==null?g:B.k.F(k)
j=A.aF(d.h(a2,"max_travel_distance_km"))
j=j==null?g:B.k.F(j)
i=A.w(d.h(a2,"website_url"))
i=i==null?g:B.f.B(i)
h=A.w(d.h(a2,"instagram_url"))
h=h==null?g:B.f.B(h)
if(J.o(d.h(a2,f),e)){d=A.w(d.h(a2,"reference_note"))
d=d==null?g:B.f.B(d)}else d=g
return new C.dI(a0,x,w,v,n,p,u,t,r,m===!0,l,k,j,d,i,h)},
cGb:function cGb(){},
cGc:function cGc(){},
a3f:function a3f(d,e,f){this.c=d
this.d=e
this.a=f},
NU:function NU(d,e){this.c=d
this.a=e},
dfR(d,e,f){var x,w,v,u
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
C=a.updateHolder(c[176],C)
D=c[397]
C.dI.prototype={
gar(d){return this.b}}
C.a3f.prototype={
t(d){var x,w,v,u,t,s,r=null,q=this.c
if(q.length===0||this.d.length===0)return B.a9
x=A.dh(q,0,A.eq(3,"count",y.e),A.a8(q).c).bs(0)
q=x.length
w=y.u
v=A.a([],w)
for(u=0;u<x.length;++u){t=new A.b9(B.t,2,B.af,-1)
s=x[u]
v.push(new A.eV(u*17,r,r,r,r,r,A.z(r,new A.ci(s.b,20,s.c,!1,!0,r),B.r,r,r,new A.Q(r,r,new A.dN(t,t,t,t),r,r,r,B.ao),r,r,r,r,r,r,r),r))}return A.L(A.a([A.aG(new A.bx(B.av,r,B.aB,B.y,v,r),24,24+(q-1)*17),B.ab,A.a5(A.h(this.d,1,B.a1,r,r,B.e1,r,r),1)],w),B.u,B.h,B.l,0,r)}}
C.NU.prototype={
t(d){return A.kB(new A.S(D.atM,A.b_(B.hH,$.ay,"Verificado",null,18),null),null,"Parceiro verificado")}}
var z=a.updateTypes(["dI(a4<c,@>)"])
C.cGb.prototype={
$1(d){return A.ds(J.i(y.y.a(d),"price"))},
$S:406}
C.cGc.prototype={
$2(d,e){return d<e?d:e},
$S:41};(function installTearOffs(){var x=a._static_1
x(C,"dNx","d_n",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.dI,A.M)
x(C.cGb,A.bt)
x(C.cGc,A.cJ)
w(A.G,[C.a3f,C.NU])})()
A.bD(b.typeUniverse,JSON.parse('{"a3f":{"G":[],"e":[],"f":[]},"NU":{"G":[],"e":[],"f":[]}}'))
var y={x:A.B("r<c>"),u:A.B("r<e>"),E:A.B("t<a4<c,@>>"),y:A.B("a4<c,@>"),w:A.B("c"),b:A.B("T"),e:A.B("v"),d:A.B("t<@>?"),A:A.B("a4<c,@>?")};(function constants(){D.atM=new A.a3(2,0,0,0)
D.Pa=new A.b7(B.ib,20,B.t,null,null,null)})()};
(a=>{a["RTyeXAs0hzdFl8ZCsp0XQMtFXt8="]=a.current})($__dart_deferred_initializers__);