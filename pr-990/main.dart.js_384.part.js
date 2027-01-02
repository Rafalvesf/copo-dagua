((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,M,H,N,O,I,P,Q,R,K,B={
dIV(d){var w=J.a6(d)
return new B.pW(A.a0(w.h(d,"id")),A.a0(w.h(d,"name")),A.du(w.h(d,"unit_price")),A.a0(w.h(d,"unit")))},
dJ5(d){var w=J.a6(d)
A.a0(w.h(d,"id"))
return new B.yy(A.x(w.h(d,"package_id")),A.x(w.h(d,"extra_id")),A.a0(w.h(d,"ingredient_id")),A.du(w.h(d,"qty")))},
dmB(d,e,f){var w=d/(1+e/100)
if(w<=0)return null
return(w-f)/w*100},
dJF(d,e,f){if(f>=100)return 0
return C.j.aq(d/(1-f/100)*(1+e/100)*2)/2},
aZd(d,e){var w
switch(d){case"madeira":w=e?22:12
break
case"acores":w=e?16:9
break
default:w=e?23:13
break}return w},
df1(d){var w
switch(d){case"alcohol":w="Com \xe1lcool"
break
case"soft":w="Refrigerante"
break
default:w="Outra bebida"
break}return w},
e3M(d){var w=new B.d7X(d.toLowerCase()),v=x.s
if(w.$1(A.a(["vinho","cerveja","imperial","fino","sangria","gin","vodka","whisky","rum","licor","ginja","porto","moscatel","espumante","champanhe","cocktail","caipirinha","mojito","aguardente","baga\xe7o","martini","sidra","irish"],v)))return"alcohol"
if(w.$1(A.a(["coca","cola","pepsi","sumol","fanta","sprite","7up","ice tea","iced tea","red bull","refrigerante","energ\xe9tica","t\xf3nica","schweppes","guaran\xe1"],v)))return"soft"
if(w.$1(A.a(["\xe1gua","agua","caf\xe9","cafe","ch\xe1","cha","leite","sumo","n\xe9ctar","nectar","limonada","gal\xe3o","meia de leite"],v)))return"other"
return null},
e4f(d,e){var w,v,u="madeira",t="acores",s="continente",r=A.b5("^\\s*(\\d{4})",!0,!1,!1),q=r.kB(d==null?"":d)
if(q!=null){r=q.b[1]
r.toString
w=A.ed(r,null)
if(w>=9000&&w<9500)return u
if(w>=9500&&w<=9999)return t
return s}r=e==null?"":e
v=r.toLowerCase()
if(C.f.v(v,u))return u
if(C.f.v(v,"a\xe7ores")||C.f.v(v,t)||C.f.v(v,"azores"))return t
return s},
pW:function pW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
yy:function yy(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
d7X:function d7X(d){this.a=d},
d7Y:function d7Y(d){this.a=d},
dXU(d){return A.doQ(d)},
aYe(d,e,f){return B.dYx(d,e,f)},
dYx(d,e,f){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p
var $async$aYe=A.i(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:u=3
s=A.dc(e,x.N,x.z)
J.apB(s,f)
w=6
return A.d(d.$1(s),$async$aYe)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
s=A.af(p)
w=s instanceof A.cK?7:9
break
case 7:r=s
w=r.b==="42703"||r.b==="PGRST204"?10:12
break
case 10:w=13
return A.d(d.$1(e),$async$aYe)
case 13:w=11
break
case 12:throw p
case 11:w=8
break
case 9:throw p
case 8:w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$aYe,v)},
aZI(d){var w=0,v=A.m(x.N),u,t,s,r,q,p,o
var $async$aZI=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:p=$.M()
o=p.b
o===$&&A.b()
o=o.gbe().e.a
t=(o==null?null:o.r).a
w=3
return A.d(d.jw(),$async$aZI)
case 3:s=f
o=d.b
r=C.f.v(o,".")?C.e.ga7(o.split(".")).toLowerCase():"jpg"
q=t+"/menus/"+1000*Date.now()+"."+r
w=4
return A.d(A.vl("portfolio",q,s,new A.ox("3600",!1,"image/"+(r==="jpg"?"jpeg":r))),$async$aZI)
case 4:p=p.b.ay
p===$&&A.b()
u=p.S("portfolio").tR(q)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$aZI,v)},
aZz(d){var w=0,v=A.m(x.H),u,t,s
var $async$aZz=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=$.M().b
s===$&&A.b()
u=s.gbe().e.a
t=(u==null?null:u.r).a
u=x.z
w=2
return A.d(s.S("partner_profiles").bd(0,A.U(["pricing_mode",d,"updated_at",new A.a8(Date.now(),0,!1).d5()],u,u)).V("id",t),$async$aZz)
case 2:return A.k(null,v)}})
return A.l($async$aZz,v)},
d6g(d,e){var w=0,v=A.m(x.H),u,t,s,r,q
var $async$d6g=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:q=$.M().b
q===$&&A.b()
q=q.gbe().e.a
u=(q==null?null:q.r).a
q=x.N
t=x.z
s=A.U(["average_quote_price",d,"updated_at",new A.a8(Date.now(),0,!1).d5()],q,t)
r=C.f.C(e)
w=2
return A.d(B.aYe(new B.d6h(u),s,A.U(["reference_note",r.length===0?null:r],q,t)),$async$d6g)
case 2:return A.k(null,v)}})
return A.l($async$d6g,v)},
aZ6(d){var w=0,v=A.m(x.H),u,t
var $async$aZ6=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=$.M().b
t===$&&A.b()
u=x.z
w=2
return A.d(t.S("partner_service_extras").bd(0,A.U(["archived_at",new A.a8(Date.now(),0,!1).w6().d5()],u,u)).V("id",d),$async$aZ6)
case 2:return A.k(null,v)}})
return A.l($async$aZ6,v)},
aZ7(d){var w=0,v=A.m(x.H),u,t
var $async$aZ7=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=$.M().b
t===$&&A.b()
u=x.z
w=2
return A.d(t.S("partner_service_packages").bd(0,A.U(["archived_at",new A.a8(Date.now(),0,!1).w6().d5()],u,u)).V("id",d),$async$aZ7)
case 2:return A.k(null,v)}})
return A.l($async$aZ7,v)},
RM(d,e,f,g,h,i){var w=0,v=A.m(x.N),u,t,s,r,q,p,o
var $async$RM=A.i(function(j,k){if(j===1)return A.j(k,v)
for(;;)switch(w){case 0:r=x.N
q=A.U(["name",C.f.C(g),"updated_at",new A.a8(Date.now(),0,!1).d5()],r,r)
w=e!=null?3:4
break
case 3:r=$.M().b
r===$&&A.b()
w=5
return A.d(r.S("partner_extra_groups").bd(0,q).V("id",e),$async$RM)
case 5:u=e
w=1
break
case 4:t=$.M()
s=t.b
s===$&&A.b()
s=s.S("partner_extra_groups")
r=A.dc(q,r,x.X)
t=t.b.gbe().e.a
r.k(0,"partner_id",(t==null?null:t.r).a)
r.k(0,"kind",f)
r.k(0,"base",d)
r.k(0,"parent_id",h)
r.k(0,"position",i)
p=A
o=J
w=6
return A.d(s.cG(0,r).ai(0,"id").e3(0),$async$RM)
case 6:u=p.a0(o.h(k,"id"))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$RM,v)},
DK(d,e,f){return B.e2x(d,e,f)},
e2x(d,e,f){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$DK=A.i(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:w=e!=null||f!=null?2:3
break
case 2:q=$.M().b
q===$&&A.b()
k=J
w=4
return A.d(q.S("partner_extra_placements").ai(0,"extra_id").V("group_id",d),$async$DK)
case 4:q=k.a9(h),p=x.N,o=x.z
case 5:if(!q.q()){w=6
break}s=q.gB(q)
u=8
n=$.M().b
n===$&&A.b()
w=11
return A.d(n.S("partner_extra_placements").cG(0,A.U(["extra_id",J.h(s,"extra_id"),"group_id",e,"base",f],p,o)),$async$DK)
case 11:u=1
w=10
break
case 8:u=7
l=t.pop()
n=A.af(l)
if(n instanceof A.cK){r=n
if(r.b!=="23505")throw l}else throw l
w=10
break
case 7:w=1
break
case 10:w=5
break
case 6:case 3:q=$.M().b
q===$&&A.b()
w=12
return A.d(q.S("partner_extra_groups").iq(0).V("id",d),$async$DK)
case 12:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$DK,v)},
aZx(d,e){var w=0,v=A.m(x.H),u,t,s,r,q,p,o,n
var $async$aZx=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:o=$.M()
n=o.b
n===$&&A.b()
w=3
return A.d(n.S("partner_extra_placements").iq(0).V("extra_id",d),$async$aZx)
case 3:if(e.length===0){w=1
break}o=o.b.S("partner_extra_placements")
n=A.a([],x.m)
for(t=e.length,s=x.N,r=x.aD,q=0;q<e.length;e.length===t||(0,A.G)(e),++q){p=e[q]
n.push(A.U(["extra_id",d,"base",p.b,"group_id",p.c],s,r))}w=4
return A.d(o.cG(0,n),$async$aZx)
case 4:case 1:return A.k(u,v)}})
return A.l($async$aZx,v)},
a0X(d,e,f){var w=0,v=A.m(x.H),u,t,s,r,q,p,o,n,m,l
var $async$a0X=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:m=$.M()
l=m.b
l===$&&A.b()
w=3
return A.d(l.S("partner_package_extra_links").iq(0).V("package_id",d).V("relation",e),$async$a0X)
case 3:if(f.length===0){w=1
break}m=m.b.S("partner_package_extra_links")
l=A.a([],x.d)
for(t=A.ch(f,0,x.i),s=J.a9(t.a),r=t.b,t=new A.aN(s,r,A.v(t).i("aN<1>")),q=x.N,p=x.X;t.q();){o=t.c
o=o>=0?new A.Q(r+o,s.gB(s)):A.ad(A.bk())
n=o.b
l.push(A.U(["package_id",d,"relation",e,"extra_id",n.d,"base",n.e,"group_id",n.f,"qty_mode",n.r,"open_hours",n.w,"position",o.a],q,p))}w=4
return A.d(m.cG(0,l),$async$a0X)
case 4:case 1:return A.k(u,v)}})
return A.l($async$a0X,v)},
aoz(d,e,f,g){var w=0,v=A.m(x.N),u,t,s,r,q,p,o,n
var $async$aoz=A.i(function(h,i){if(h===1)return A.j(i,v)
for(;;)switch(w){case 0:r=x.N
q=x.ax
p=A.U(["name",C.f.C(e),"unit_price",g,"unit",f,"updated_at",new A.a8(Date.now(),0,!1).d5()],r,q)
w=d!=null?3:4
break
case 3:r=$.M().b
r===$&&A.b()
w=5
return A.d(r.S("partner_ingredients").bd(0,p).V("id",d),$async$aoz)
case 5:u=d
w=1
break
case 4:t=$.M()
s=t.b
s===$&&A.b()
s=s.S("partner_ingredients")
q=A.dc(p,r,q)
t=t.b.gbe().e.a
q.k(0,"partner_id",(t==null?null:t.r).a)
o=A
n=J
w=6
return A.d(s.cG(0,q).ai(0,"id").e3(0),$async$aoz)
case 6:u=o.a0(n.h(i,"id"))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$aoz,v)},
aZk(d,e,f){var w=0,v=A.m(x.H),u,t,s,r
var $async$aZk=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:u=f==null
t=!u?"package_id":"extra_id"
s=$.M()
r=s.b
r===$&&A.b()
r=r.S("partner_item_targets").iq(0)
u=u?d:f
u.toString
w=2
return A.d(r.V(t,u),$async$aZk)
case 2:u=s.b.S("partner_item_targets")
s=s.b.gbe().e.a
w=3
return A.d(u.cG(0,A.U(["partner_id",(s==null?null:s.r).a,"package_id",f,"extra_id",d,"target_margin",e],x.N,x.X)),$async$aZk)
case 3:return A.k(null,v)}})
return A.l($async$aZk,v)},
aZl(d,e,f,g,h,i,j,k,l,m,a0,a1){var w=0,v=A.m(x.N),u,t,s,r,q,p,o,n
var $async$aZl=A.i(function(a2,a3){if(a2===1)return A.j(a3,v)
for(;;)switch(w){case 0:t=j&&e
s=j?f:null
r=x.N
q=x.z
p=A.U(["name",k,"price",m,"price_unit",a0,"includes",i,"excludes",d,"image_url",h,"is_group",j,"group_only",t,"group_price",s,"vat_rate",a1,"updated_at",new A.a8(Date.now(),0,!1).d5()],r,q)
w=g!=null?3:4
break
case 3:t=$.M().b
t===$&&A.b()
w=5
return A.d(t.S("partner_service_packages").bd(0,p).V("id",g),$async$aZl)
case 5:u=g
w=1
break
case 4:t=$.M()
s=t.b
s===$&&A.b()
s=s.S("partner_service_packages")
q=A.dc(p,r,q)
t=t.b.gbe().e.a
q.k(0,"partner_id",(t==null?null:t.r).a)
q.k(0,"description","")
q.k(0,"is_starting_price",!1)
q.k(0,"position",l)
o=A
n=J
w=6
return A.d(s.cG(0,q).ai(0,"id").e3(0),$async$aZl)
case 6:u=o.a0(n.h(a3,"id"))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$aZl,v)},
aZi(d,e,f,g,h,i,j,k){var w=0,v=A.m(x.N),u,t,s,r,q,p,o,n
var $async$aZi=A.i(function(l,m){if(l===1)return A.j(m,v)
for(;;)switch(w){case 0:r=x.N
q=x.z
p=A.U(["name",h,"price",j,"section",g,"image_url",f,"vat_rate",k,"drink_kind",d,"updated_at",new A.a8(Date.now(),0,!1).d5()],r,q)
w=e!=null?3:4
break
case 3:r=$.M().b
r===$&&A.b()
w=5
return A.d(r.S("partner_service_extras").bd(0,p).V("id",e),$async$aZi)
case 5:u=e
w=1
break
case 4:t=$.M()
s=t.b
s===$&&A.b()
s=s.S("partner_service_extras")
q=A.dc(p,r,q)
t=t.b.gbe().e.a
q.k(0,"partner_id",(t==null?null:t.r).a)
q.k(0,"position",i)
q.k(0,"details",C.ae)
q.k(0,"price_unit","total")
q.k(0,"package_ids",C.ae)
o=A
n=J
w=6
return A.d(s.cG(0,q).ai(0,"id").e3(0),$async$aZi)
case 6:u=o.a0(n.h(m,"id"))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$aZi,v)},
aoB(d,e,f){var w=0,v=A.m(x.H),u,t,s,r,q,p,o,n,m
var $async$aoB=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:n=$.M()
m=n.b
m===$&&A.b()
w=3
return A.d(m.S("partner_package_extra_links").iq(0).V("extra_id",d).V("relation",e),$async$aoB)
case 3:m=J.a6(f)
if(m.ga1(f)){w=1
break}n=n.b.S("partner_package_extra_links")
t=A.a([],x.d)
for(m=m.gW(f),s=x.N,r=x.X;m.q();){q=m.gB(m)
p=q.b
o=q.r
t.push(A.U(["package_id",p,"relation",e,"extra_id",d,"qty_mode",o,"open_hours",o==="open"?q.w:null,"position",100],s,r))}w=4
return A.d(n.cG(0,t),$async$aoB)
case 4:case 1:return A.k(u,v)}})
return A.l($async$aoB,v)},
aZ8(d,e,f){var w=0,v=A.m(x.H),u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$aZ8=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:l=f==null
k=!l?"package_id":"extra_id"
j=$.M()
i=j.b
i===$&&A.b()
i=i.S("partner_item_ingredients").iq(0)
l=l?d:f
l.toString
w=3
return A.d(i.V(k,l),$async$aZ8)
case 3:if(e.length===0){w=1
break}l=j.b.S("partner_item_ingredients")
i=A.a([],x.d)
for(t=A.ch(e,0,x.c9),s=J.a9(t.a),r=t.b,t=new A.aN(s,r,A.v(t).i("aN<1>")),q=x.N,p=x.X;t.q();){o=t.c
o=o>=0?new A.Q(r+o,s.gB(s)):A.ad(A.bk())
n=o.b
m=j.b.gbe().e.a
i.push(A.U(["partner_id",(m==null?null:m.r).a,"package_id",f,"extra_id",d,"ingredient_id",n.a,"qty",n.b,"position",o.a],q,p))}w=4
return A.d(l.cG(0,i),$async$aZ8)
case 4:case 1:return A.k(u,v)}})
return A.l($async$aZ8,v)},
yU:function yU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d0s:function d0s(){},
d6h:function d6h(d){this.a=d},
d0l:function d0l(){},
d_V:function d_V(){},
d_X:function d_X(){},
d0n:function d0n(){},
d08:function d08(){},
d09:function d09(){},
d0a:function d0a(){},
d_W:function d_W(){},
d0O:function d0O(){},
duX(d){return B.DB(C.e.bT(d,0,new B.cVO()))},
DB(d){var w=d>=0?0.000001:-0.000001
return C.j.aq(d*100+w)/100},
aY0(d,e){var w,v,u=C.j.a6(d,e)
if(C.f.v(u,".")){w=A.b5("0+$",!0,!1,!1)
w=A.aV(u,w,"")
v=A.b5("\\.$",!0,!1,!1)
w=A.aV(w,v,"")
w=A.aV(w,".",",")}else w=u
return w},
dwr(d,e){var w,v,u,t,s,r
switch(d){case"kg":return e<1?B.aY0(e*1000,0)+" g":B.aY0(e,2)+" kg"
case"l":return e<1?B.aY0(e*1000,0)+" ml":B.aY0(e,2)+" l"
default:for(w=[2,3,4,5,6,8,10],v=w.length,u=e<1,t=0;t<v;++t){s=w[t]
r=e*s
if(Math.abs(r-C.j.dq(r))<0.001&&u)return""+C.j.aq(r)+"/"+s}return B.aY0(e,2)}},
e1z(d,e){var w,v,u,t,s=C.f.C(e),r=A.aV(s.toLowerCase(),",","."),q=A.b5("^(\\d+)\\s*/\\s*(\\d+)$",!0,!1,!1).kB(r)
if(q!=null){s=q.b
w=s[2]
w.toString
v=A.iQ(w)
if(v===0)s=null
else{s=s[1]
s.toString
s=A.iQ(s)/v}return s}u=A.b5("^([\\d.]+)\\s*([a-z]*)$",!0,!1,!1).kB(r)
if(u==null)return null
s=u.b
w=s[1]
w.toString
t=A.fA(w)
if(t==null||t<=0)return null
s=s[2]
s.toString
if(d==="kg")return s==="kg"?t:t/1000
if(d==="l"){if(s==="l")s=t
else s=s==="cl"?t/100:t/1000
return s}return t},
e4a(d,e){var w
switch(d){case"kg":w=A.ar(B.DB(e),!0)+" por kg"
break
case"l":w=A.ar(B.DB(e),!0)+" por litro"
break
default:w=A.ar(B.DB(e),!0)+" cada"
break}return w},
duY(d,e,f){var w,v,u,t
if(d.length===0)return"Opcional"
w=B.duX(d)
v=B.dmB(e,f,w)
u=A.ar(B.DB(w),!0)
t=v==null?"":", "+C.j.aq(v)+" %"
return u+" por dose"+t},
djr(d,e,f,g,h,i,j){return new B.K3(f,e,h,j,g,i,d,null)},
duW(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=A.a([],x.a)
for(w=J.a9(f),v=g!=null,u=d!=null,t=J.bP(e);w.q();){s=w.gB(w)
if(!(v&&s.b===g))r=u&&s.c===d
else r=!0
if(r)for(r=t.gW(e),q=s.d,s=s.e;r.q();){p=r.gB(r)
o=p.a
if(o===q)n.push(new B.xX(o,p.b,p.c,p.d,s))}}return n},
RG(d,e,f,g,h){var w=0,v=A.m(x.H),u,t,s,r,q,p,o,n,m,l
var $async$RG=A.i(function(i,j){if(i===1)return A.j(j,v)
for(;;)switch(w){case 0:n=A.a([],x.aj)
m=x.N
l=A.P(m,m)
m=f.length,u=J.bP(e),t=0
case 2:if(!(t<f.length)){w=4
break}s=f[t]
r=s.a==null?null:A.dy(u.bI(e,new B.d19(s)))
w=r==null?5:7
break
case 5:q=s.b
p=C.f.C(q).toLowerCase()
o=l.h(0,p)
w=o==null?8:9
break
case 8:w=10
return A.d(B.aoz(null,q,s.d,s.c),$async$RG)
case 10:o=j
case 9:l.k(0,p,o)
w=6
break
case 7:o=r.a
q=s.b
w=r.b!==q||r.c!==s.c||r.d!==s.d?11:12
break
case 11:w=13
return A.d(B.aoz(o,q,s.d,s.c),$async$RG)
case 13:case 12:case 6:n.push(new A.Q(o,s.e))
case 3:f.length===m||(0,A.G)(f),++t
w=2
break
case 4:w=14
return A.d(B.aZ8(d,n,g),$async$RG)
case 14:w=15
return A.d(B.aZk(d,h,g),$async$RG)
case 15:return A.k(null,v)}})
return A.l($async$RG,v)},
xX:function xX(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cVO:function cVO(){},
as4:function as4(d,e,f){this.a=d
this.b=e
this.c=f},
K3:function K3(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aHA:function aHA(){var _=this
_.f=_.e=_.d=$
_.c=_.a=_.r=null},
bTQ:function bTQ(d,e){this.a=d
this.b=e},
bTR:function bTR(d,e,f){this.a=d
this.b=e
this.c=f},
bTS:function bTS(d,e){this.a=d
this.b=e},
bTW:function bTW(d){this.a=d},
bTV:function bTV(d){this.a=d},
bTX:function bTX(d){this.a=d},
bTU:function bTU(d){this.a=d},
bTY:function bTY(d,e){this.a=d
this.b=e},
bTT:function bTT(d,e){this.a=d
this.b=e},
bU_:function bU_(d,e){this.a=d
this.b=e},
bU0:function bU0(d,e){this.a=d
this.b=e},
bTZ:function bTZ(d,e){this.a=d
this.b=e},
bU1:function bU1(d){this.a=d},
bU2:function bU2(d,e){this.a=d
this.b=e},
PX:function PX(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aL0:function aL0(){var _=this
_.r=_.f=_.e=_.d=$
_.w=!1
_.c=_.a=null},
caG:function caG(d,e){this.a=d
this.b=e},
caF:function caF(d,e){this.a=d
this.b=e},
caH:function caH(d){this.a=d},
caE:function caE(){},
caI:function caI(d){this.a=d},
caD:function caD(d,e){this.a=d
this.b=e},
caJ:function caJ(d){this.a=d},
caC:function caC(){},
caK:function caK(d){this.a=d},
caL:function caL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
caB:function caB(d){this.a=d},
d19:function d19(d){this.a=d},
aYW(d,e,f,g){var w=x.N
return A.ag(d,!1).ev(A.nj(new B.cZJ(f,g),null,w),w)},
cZJ:function cZJ(d,e){this.a=d
this.b=e},
KG:function KG(d,e,f){this.d=d
this.e=e
this.a=f},
afv:function afv(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=$
_.Q=d
_.as=e
_.at=f
_.ax=g
_.ay=70
_.db=_.cy=_.cx=_.CW=_.ch=!1
_.d=$
_.c=_.a=null},
c00:function c00(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
c01:function c01(d){this.a=d},
c02:function c02(d,e){this.a=d
this.b=e},
c03:function c03(d,e){this.a=d
this.b=e},
c06:function c06(d,e){this.a=d
this.b=e},
c04:function c04(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c05:function c05(d,e,f){this.a=d
this.b=e
this.c=f},
c_Z:function c_Z(d,e,f){this.a=d
this.b=e
this.c=f},
c0_:function c0_(d,e){this.a=d
this.b=e},
c_X:function c_X(d){this.a=d},
c_Y:function c_Y(d){this.a=d},
c07:function c07(d){this.a=d},
c08:function c08(d){this.a=d},
c09:function c09(d){this.a=d},
c0d:function c0d(d){this.a=d},
c0c:function c0c(d,e){this.a=d
this.b=e},
c0e:function c0e(d){this.a=d},
c0b:function c0b(){},
c0f:function c0f(d){this.a=d},
c0a:function c0a(){},
c0g:function c0g(d){this.a=d},
c0h:function c0h(){},
c0i:function c0i(){},
c0j:function c0j(d){this.a=d},
Q5:function Q5(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aMd:function aMd(){this.d=$
this.c=this.a=null},
cgd:function cgd(d,e){this.a=d
this.b=e},
cgc:function cgc(d,e){this.a=d
this.b=e},
cge:function cge(d,e,f){this.a=d
this.b=e
this.c=f},
cgb:function cgb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cgf:function cgf(d,e,f){this.a=d
this.b=e
this.c=f},
cga:function cga(d,e,f){this.a=d
this.b=e
this.c=f},
cgg:function cgg(d,e,f){this.a=d
this.b=e
this.c=f},
cg9:function cg9(d,e,f){this.a=d
this.b=e
this.c=f},
cgh:function cgh(d,e){this.a=d
this.b=e},
Pp:function Pp(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aIN:function aIN(){this.d=$
this.c=this.a=null},
bWB:function bWB(d,e){this.a=d
this.b=e},
bWA:function bWA(d,e){this.a=d
this.b=e},
bWC:function bWC(d,e){this.a=d
this.b=e},
dvF(d,e,f){var w
if(e!=null)w="e:"+e
else w=d!=null?"b:"+d:"g:"+A.n(f)
return w},
cYk(d,e){var w=null,v=C.f.b5(d,2),u=C.f.aS(d,"e:")?v:w,t=C.f.aS(d,"b:")?v:w
return new A.jy("",e,u,t,C.f.aS(d,"g:")?v:w,"per_person",w)},
dvG(d,e){var w,v,u,t,s="A sec\xe7\xe3o toda"
if(e.d!=null){w=A.dy(J.dl(d.a,new B.cYl(e)))
if(w==null)return D.bWX
v=d.aMo(w.a)
u=A.aV(v.toLowerCase()," \u203a ",", ")
return new A.Q(w.c,"Dos teus extras, "+u)}v=e.e
if(v!=null)return new A.Q(A.a4h(v),s)
t=d.hJ(e.f)
if(t==null)return D.bWl
v=d.qX(new A.fY("",null,t.a))
return new A.Q(v,t.c==="part"?"A parte toda":s)},
cXZ(d,e,f,g){var w,v,u,t=A.Z(e,x.N)
if(d!=null)for(w=f.length,v=0;v<f.length;f.length===w||(0,A.G)(f),++v)t.push(B.dvG(d,f[v]).a)
if(t.length===0)return g
u=B.dfj(t)
return u[0]+C.f.b5(u,1)},
e3n(d,e,f,g,h,i,j,k){return A.bx(null,new B.d79(k,j,e,f,g,i,h),!1,d,!0,!0,null,x.Q)},
dkq(d,e,f,g,h,i,j,k){return new B.KH(k,j,e,i,d,f,h,g,null)},
cYl:function cYl(d){this.a=d},
a5r:function a5r(d,e,f){this.a=d
this.b=e
this.c=f},
d79:function d79(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
PU:function PU(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
ago:function ago(d){var _=this
_.e=_.d=$
_.f=d
_.w=_.r=!1
_.c=_.a=null},
ca6:function ca6(d,e){this.a=d
this.b=e},
cag:function cag(d){this.a=d},
caf:function caf(d){this.a=d},
cai:function cai(d,e){this.a=d
this.b=e},
cah:function cah(d){this.a=d},
cae:function cae(d,e){this.a=d
this.b=e},
cap:function cap(){},
caj:function caj(d,e){this.a=d
this.b=e},
cad:function cad(d,e){this.a=d
this.b=e},
cak:function cak(d,e,f){this.a=d
this.b=e
this.c=f},
cab:function cab(d){this.a=d},
cac:function cac(d,e){this.a=d
this.b=e},
ca7:function ca7(d,e){this.a=d
this.b=e},
cal:function cal(d){this.a=d},
caa:function caa(){},
cam:function cam(d){this.a=d},
ca9:function ca9(d){this.a=d},
can:function can(d){this.a=d},
ca8:function ca8(d){this.a=d},
cao:function cao(d,e){this.a=d
this.b=e},
KH:function KH(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aJp:function aJp(){this.d=$
this.c=this.a=null},
c0k:function c0k(d,e){this.a=d
this.b=e},
c0l:function c0l(){},
c0n:function c0n(d){this.a=d},
c0o:function c0o(d,e){this.a=d
this.b=e},
c0m:function c0m(d){this.a=d},
UO:function UO(d,e,f){this.c=d
this.d=e
this.a=f},
cZL(d,e,f){var w=0,v=A.m(x.y),u,t
var $async$cZL=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:t=x.y
w=3
return A.d(A.ag(d,!1).ev(A.nj(new B.cZM(e,f),null,t),t),$async$cZL)
case 3:u=h===!0
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$cZL,v)},
FK:function FK(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.a=g},
ah8:function ah8(d,e,f,g){var _=this
_.at=_.as=_.Q=_.z=_.y=_.x=_.w=$
_.ax=d
_.ay=e
_.ch=f
_.cx=_.CW=$
_.cy=!0
_.db=g
_.dx=75
_.go=_.fy=_.fx=_.fr=_.dy=!1
_.d=$
_.c=_.a=null},
cfw:function cfw(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cfx:function cfx(d){this.a=d},
cfu:function cfu(d,e,f){this.a=d
this.b=e
this.c=f},
cfv:function cfv(d,e,f){this.a=d
this.b=e
this.c=f},
cfr:function cfr(d,e){this.a=d
this.b=e},
cfq:function cfq(d){this.a=d},
cfp:function cfp(d){this.a=d},
cfs:function cfs(d,e){this.a=d
this.b=e},
cft:function cft(d,e){this.a=d
this.b=e},
cfn:function cfn(d,e){this.a=d
this.b=e},
cfo:function cfo(d,e){this.a=d
this.b=e},
cfl:function cfl(d){this.a=d},
cfm:function cfm(d){this.a=d},
cfA:function cfA(d){this.a=d},
cfB:function cfB(){},
cfy:function cfy(d){this.a=d},
cfz:function cfz(d){this.a=d},
cfC:function cfC(d){this.a=d},
cfD:function cfD(d){this.a=d},
cfM:function cfM(d){this.a=d},
cfL:function cfL(d,e){this.a=d
this.b=e},
cfN:function cfN(d){this.a=d},
cfK:function cfK(){},
cfO:function cfO(d){this.a=d},
cfJ:function cfJ(){},
cfP:function cfP(d){this.a=d},
cfI:function cfI(d,e){this.a=d
this.b=e},
cfQ:function cfQ(d){this.a=d},
cfR:function cfR(d){this.a=d},
cfU:function cfU(d){this.a=d},
cfF:function cfF(d,e){this.a=d
this.b=e},
cfV:function cfV(d){this.a=d},
cfE:function cfE(d){this.a=d},
cfW:function cfW(d){this.a=d},
cfS:function cfS(d){this.a=d},
cfH:function cfH(d,e){this.a=d
this.b=e},
cfT:function cfT(d){this.a=d},
cfG:function cfG(){},
aKl:function aKl(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
alO:function alO(d,e,f){this.c=d
this.d=e
this.a=f},
cZM:function cZM(d,e){this.a=d
this.b=e},
En(d,e,f,g){return new B.aro(e,g,d,f,null)},
ask(d,e){return new B.asj(d,e,null)},
IQ(d,e,f,g){var w=0,v=A.m(x.y),u
var $async$IQ=A.i(function(h,i){if(h===1)return A.j(i,v)
for(;;)switch(w){case 0:w=3
return A.d(A.bx(null,new B.cVA(g,e,f),!1,d,!0,!1,null,x.y),$async$IQ)
case 3:u=i===!0
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$IQ,v)},
dfj(d){var w,v,u,t=A.a([],x.s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,A.G)(d),++v){u=C.f.C(d[v])
if(u.length!==0)t.push(u)}w=t.length
if(w===0)return""
if(w===1)return C.e.gI(t)
return C.e.a_(C.e.cv(t,0,w-1),", ")+" e "+C.e.ga7(t)},
a0P(d){var w=C.f.C(d)
w=A.aV(w,"\u20ac","")
w=A.aV(w," ","")
return A.fA(A.aV(w,",","."))},
aYC(d){var w
if(d===C.j.dq(d))w=C.j.a6(d,0)
else{w=C.j.a6(d,2)
w=A.aV(w,".",",")}return w},
RI(d){return Math.abs(d-C.j.dq(d))<0.005?A.ar(d,!1):A.ar(d,!0)},
lb:function lb(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aro:function aro(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b3J:function b3J(){},
JE:function JE(d,e,f){this.c=d
this.d=e
this.a=f},
a2z:function a2z(d,e){this.c=d
this.a=e},
Xk:function Xk(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bDC:function bDC(d,e){this.a=d
this.b=e},
asj:function asj(d,e,f){this.c=d
this.d=e
this.a=f},
mJ:function mJ(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ng:function ng(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bhQ:function bhQ(){},
W0:function W0(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
o6:function o6(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bCI:function bCI(){},
mw:function mw(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a2V:function a2V(d,e,f){this.c=d
this.d=e
this.a=f},
cVA:function cVA(d,e,f){this.a=d
this.b=e
this.c=f},
cVy:function cVy(d){this.a=d},
cVz:function cVz(d){this.a=d},
a0Q(d){return C.f.aS(d,"b:")?new A.fY("",C.f.b5(d,2),null):new A.fY("",null,C.f.b5(d,2))},
e3u(d,e){return A.bx(null,new B.d7F(e),!1,d,!0,!0,null,x.o)},
dxI(d){return A.bx(null,new B.d7l(),!1,d,!0,!0,null,x.H)},
dxF(d,e,f){return A.bx(null,new B.d6Q(e,f),!1,d,!0,!0,null,x.H)},
d7F:function d7F(d){this.a=d},
d7l:function d7l(){},
d6Q:function d6Q(d,e){this.a=d
this.b=e},
Dq:function Dq(d,e,f){this.d=d
this.e=e
this.a=f},
akq:function akq(d,e,f){var _=this
_.w=$
_.x=d
_.y=$
_.z=e
_.Q=!1
_.at=_.as=null
_.ay=_.ax=!1
_.ch=f
_.d=$
_.c=_.a=null},
cGD:function cGD(d,e,f){this.a=d
this.b=e
this.c=f},
cGg:function cGg(d){this.a=d},
cGR:function cGR(d){this.a=d},
cGS:function cGS(d){this.a=d},
cGU:function cGU(d,e,f){this.a=d
this.b=e
this.c=f},
cGT:function cGT(d,e,f){this.a=d
this.b=e
this.c=f},
cGQ:function cGQ(d){this.a=d},
cGN:function cGN(d,e,f){this.a=d
this.b=e
this.c=f},
cGK:function cGK(d,e,f){this.a=d
this.b=e
this.c=f},
cGJ:function cGJ(d,e,f){this.a=d
this.b=e
this.c=f},
cGI:function cGI(d,e,f){this.a=d
this.b=e
this.c=f},
cGL:function cGL(d,e,f){this.a=d
this.b=e
this.c=f},
cGM:function cGM(d,e){this.a=d
this.b=e},
cGO:function cGO(d){this.a=d},
cGP:function cGP(d){this.a=d},
cGG:function cGG(d){this.a=d},
cGF:function cGF(){},
cGH:function cGH(d,e){this.a=d
this.b=e},
cGE:function cGE(d){this.a=d},
cGo:function cGo(d,e){this.a=d
this.b=e},
cGr:function cGr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cGp:function cGp(d,e,f){this.a=d
this.b=e
this.c=f},
cGq:function cGq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cGm:function cGm(d,e,f){this.a=d
this.b=e
this.c=f},
cGn:function cGn(d){this.a=d},
cGw:function cGw(d){this.a=d},
cGv:function cGv(){},
cGy:function cGy(d,e){this.a=d
this.b=e},
cGz:function cGz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cGx:function cGx(d,e){this.a=d
this.b=e},
cGA:function cGA(d,e){this.a=d
this.b=e},
cGB:function cGB(d,e,f){this.a=d
this.b=e
this.c=f},
cGC:function cGC(d,e,f){this.a=d
this.b=e
this.c=f},
cGt:function cGt(d){this.a=d},
cGu:function cGu(d,e){this.a=d
this.b=e},
cGs:function cGs(){},
cGd:function cGd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cGc:function cGc(d,e){this.a=d
this.b=e},
cGf:function cGf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cGe:function cGe(d,e,f){this.a=d
this.b=e
this.c=f},
cGk:function cGk(d,e){this.a=d
this.b=e},
cGj:function cGj(d,e){this.a=d
this.b=e},
cGl:function cGl(d,e,f){this.a=d
this.b=e
this.c=f},
cGh:function cGh(d,e,f){this.a=d
this.b=e
this.c=f},
cGi:function cGi(d){this.a=d},
cGZ:function cGZ(d,e){this.a=d
this.b=e},
cGY:function cGY(d,e,f){this.a=d
this.b=e
this.c=f},
cH_:function cH_(d,e,f){this.a=d
this.b=e
this.c=f},
cGX:function cGX(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cH0:function cH0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cH1:function cH1(d,e){this.a=d
this.b=e},
cGW:function cGW(d,e){this.a=d
this.b=e},
cGV:function cGV(){},
dL9(){return new B.Gg(null)},
dqX(d,e,f,g,h,i,j,k,l){return new B.Zr(f,h,j,i,g,k,d,e,l,null)},
e0H(d){var w,v=C.f.C(d).toLowerCase()
if(v.length===0)return!1
w=A.b5("\\d",!0,!1,!1)
if(w.b.test(v))return!1
w=A.b5("\\b(um|uma|dois|duas|tr\xeas|quatro|cinco|seis|sete|oito|nove|dez|meio|meia)\\b",!0,!1,!1)
return!(w.b.test(v)&&C.e.bM(D.bDN,C.f.gh7(v)))},
dlZ(d,e,f,g){return new B.a5H(g,e,d,f,null)},
dL3(){return new B.Mw(null)},
dL2(){return new B.Mv(null)},
Gg:function Gg(d){this.a=d},
ai8:function ai8(d){var _=this
_.w=!1
_.x=d
_.d=$
_.c=_.a=null},
cq4:function cq4(d){this.a=d},
cq5:function cq5(d){this.a=d},
cq3:function cq3(d){this.a=d},
cq_:function cq_(d,e){this.a=d
this.b=e},
cpV:function cpV(d){this.a=d},
cpU:function cpU(d){this.a=d},
cpW:function cpW(d){this.a=d},
cpT:function cpT(d,e){this.a=d
this.b=e},
cpS:function cpS(d,e){this.a=d
this.b=e},
cpY:function cpY(d,e){this.a=d
this.b=e},
cpZ:function cpZ(d,e){this.a=d
this.b=e},
cpX:function cpX(d,e){this.a=d
this.b=e},
cq2:function cq2(d,e){this.a=d
this.b=e},
cq0:function cq0(d,e){this.a=d
this.b=e},
cq1:function cq1(d,e){this.a=d
this.b=e},
cqh:function cqh(){},
cqg:function cqg(d){this.a=d},
cq6:function cq6(d){this.a=d},
cqf:function cqf(d,e){this.a=d
this.b=e},
cq7:function cq7(d){this.a=d},
cq8:function cq8(d){this.a=d},
cq9:function cq9(d){this.a=d},
cqb:function cqb(d,e,f){this.a=d
this.b=e
this.c=f},
cqc:function cqc(d,e,f){this.a=d
this.b=e
this.c=f},
cqa:function cqa(d,e,f){this.a=d
this.b=e
this.c=f},
cqd:function cqd(d,e){this.a=d
this.b=e},
cqe:function cqe(d){this.a=d},
cqi:function cqi(d,e){this.a=d
this.b=e},
aGc:function aGc(d){this.a=d},
ahf:function ahf(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ch3:function ch3(){},
Zr:function Zr(d,e,f,g,h,i,j,k,l,m){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.a=m},
cdf:function cdf(){},
adH:function adH(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aG2:function aG2(){var _=this
_.e=_.d=$
_.c=_.a=null},
bMY:function bMY(d,e){this.a=d
this.b=e},
cRS:function cRS(){},
afx:function afx(d){this.a=d},
aJI:function aJI(){var _=this
_.w=null
_.d=$
_.c=_.a=null},
c1k:function c1k(d,e){this.a=d
this.b=e},
c1l:function c1l(d){this.a=d},
c1m:function c1m(d,e){this.a=d
this.b=e},
a5H:function a5H(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.a=h},
agI:function agI(){this.d=!1
this.c=this.a=null},
cdc:function cdc(d){this.a=d},
cdd:function cdd(d){this.a=d},
cde:function cde(d){this.a=d},
Mw:function Mw(d){this.a=d},
Mv:function Mv(d){this.a=d},
bqr:function bqr(d){this.a=d},
bqo:function bqo(d,e,f){this.a=d
this.b=e
this.c=f},
bqp:function bqp(d,e,f){this.a=d
this.b=e
this.c=f},
bqq:function bqq(d){this.a=d},
FY:function FY(d,e){this.a=d
this.$ti=e}},D,F,G,S,L,E
J=c[1]
A=c[0]
C=c[2]
M=c[408]
H=c[286]
N=c[256]
O=c[259]
I=c[427]
P=c[308]
Q=c[276]
R=c[238]
K=c[119]
B=a.updateHolder(c[33],B)
D=c[426]
F=c[121]
G=c[252]
S=c[347]
L=c[176]
E=c[199]
B.pW.prototype={}
B.yy.prototype={}
B.yU.prototype={}
B.xX.prototype={}
B.as4.prototype={}
B.K3.prototype={
R(){return new B.aHA()}}
B.aHA.prototype={
gui(){var w,v=this,u=v.d
if(u===$){w=A.Z(v.a.r,x.B)
v.d!==$&&A.aQ()
v.d=w
u=w}return u},
gxo(){var w=this.e
return w===$?this.e=this.a.w:w},
grp(){var w=this.f
return w===$?this.f=this.a.e:w},
DB(d){return this.b1v(d)},
aZA(){return this.DB(null)},
b1v(d){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$DB=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.d(A.bx(null,new B.bTQ(t,d),!1,r,!0,!0,null,x.d4),$async$DB)
case 3:s=f
if(s==null){w=1
break}t.m(new B.bTR(t,s,d))
case 1:return A.k(u,v)}})
return A.l($async$DB,v)},
S6(d,e){return this.blg(0,e)},
blg(d,e){var w=0,v=A.m(x.H),u=this,t,s
var $async$S6=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:s=u.c
s.toString
t=u.gui()[e]
w=2
return A.d(B.IQ(s,"Sai do custo "+(u.a.d?"deste extra":"deste menu")+". O ingrediente fica nos outros que o usam.",G.hf,"Tirar "+t.b+"?"),$async$S6)
case 2:if(g&&u.c!=null)u.m(new B.bTS(u,e))
return A.k(null,v)}})
return A.l($async$S6,v)},
t(d){var w,v,u,t,s=this,r=null,q=s.gui(),p=B.duX(q),o=B.dmB(s.grp(),s.a.f,p),n=s.grp(),m=s.a.f,l=s.grp(),k=s.a.f,j=B.dJF(p,k,s.gxo()),i=s.a,h=i.f,g=i.d?"Custo do extra":"Custo do menu"
i=A.q1(g,i.c+". S\xf3 tu v\xeas.")
g=x.p
w=A.a([A.S(A.f(A.ar(B.DB(p),!0)+" por dose",r,r,r,r,r,P.An,r,r),1)],g)
if(o!=null&&q.length!==0){v=A.V(4)
w.push(A.t(r,A.f("Margem "+C.j.aq(o)+" %",r,r,r,r,r,Q.Ai,r,r),C.m,r,r,new A.J(C.cu,r,r,v,r,r,C.y),r,r,r,C.hF,r,r,r))}w=A.y(w,C.r,r,C.h,C.i,0,r)
n=A.f(s.grp()<=0?"Escreve o pre\xe7o para ver a margem.":"Vendes a "+B.RI(s.grp())+" ("+A.ar(B.DB(n/(1+m/100)),!0)+" sem IVA), ganhas "+A.ar(B.DB(l/(1+k/100)-p),!0)+" por dose.",r,r,r,r,r,C.bA,r,r)
m=C.j.aq(s.gxo())
l=s.gxo()>5?new B.bTW(s):r
k=s.gxo()<95?new B.bTX(s):r
m=A.a([C.dr,i,C.bd,w,C.ak,n,D.bKA,A.t(r,A.y(A.a([D.aC6,K.dcq(l,k,""+m+" %")],g),C.r,r,C.h,C.i,0,r),C.m,r,r,C.d0,r,r,r,C.bX,r,r,r)],g)
if(q.length!==0){n=A.aO(C.cu,C.K,1)
l=A.V(6)
h=A.S(A.u(A.a([A.f("Para "+C.j.aq(s.gxo())+" %, vende a "+B.RI(j),r,r,r,r,r,D.c8J,r,r),C.an,A.f("Com IVA. Ganhas "+A.ar(B.DB(j/(1+h/100)-p),!0)+" por dose.",r,r,r,r,r,C.bA,r,r)],g),C.A,r,C.h,C.i),1)
k=B.RI(j)
i=j===s.grp()?r:new B.bTY(s,j)
C.e.n(m,A.a([C.aB,A.t(r,A.y(A.a([h,C.af,new B.mJ("Usar "+k,i,!1,32,!1,r)],g),C.r,r,C.h,C.i,0,r),C.m,r,r,new A.J(C.ez,r,n,l,r,r,C.y),r,r,r,C.cI,r,r,r)],g))}m.push(D.bKv)
for(n=A.ch(q,0,x.B),l=J.a9(n.a),k=n.b,n=new A.aN(l,k,A.v(n).i("aN<1>"));n.q();){i={}
h=n.c
h=h>=0?new A.Q(k+h,l.gB(l)):A.ad(A.bk())
i.a=null
i.a=h.a
u=h.b
h=u.b
w=u.d
v=u.c
t=u.e
w=A.u(A.a([A.f(h,r,r,r,r,r,C.Q,r,r),A.f(B.e4a(w,v)+", "+B.dwr(w,t),r,r,r,r,r,C.bA,r,r)],g),C.A,r,C.h,C.i)
t=v*t
v=t>=0?0.000001:-0.000001
m.push(new F.wM(new A.ew(A.t(r,A.y(A.a([new A.b3(1,C.ad,w,r),A.f(A.ar(C.j.aq(t*100+v)/100,!0),r,r,r,r,r,C.Q,r,r),C.b1,H.lq],g),C.r,r,C.h,C.i,0,r),C.m,r,r,C.i2,r,r,r,C.bM,r,r,r),new B.bTZ(i,s),h,r),new B.bU_(i,s),new B.bU0(i,s),r))}if(q.length===0)m.push(D.bNO)
m.push(C.aB)
m.push(new A.cT(C.bb,r,r,new B.ng("+ Juntar ingrediente",new B.bU1(s),36,!1,r),r))
m.push(C.O)
m.push(A.f("Sem IVA ("+C.l.aq(s.a.f)+" %). A taxa da \xc0 Nossa! sai em cada pagamento, v\xeas nos Ganhos. Toca num ingrediente ou desliza-o para editar ou apagar; muda em todos os menus e extras que o usam.",r,r,r,r,r,C.bA,r,r))
return A.cu(r,C.cG,A.bb(C.aj,A.a([A.jw(C.dl,160,m,r,!0,!1),new A.uG(A.wo("Guardar",new B.bU2(s,d),!1),r,r)],g),C.x,C.ao,r),!0,r)}}
B.PX.prototype={
R(){return new B.aL0()}}
B.aL0.prototype={
gS5(){var w,v=this.d
if(v===$){w=this.a.c
w=w==null?null:w.b
if(w==null)w=""
v=this.d=new A.aK(new A.bO(w,C.aL,C.aE),$.ac())}return v},
grp(){var w,v,u=this,t=u.e
if(t===$){w=u.a.c
if(w==null)w=""
else{w=C.j.a6(w.c,2)
w=A.aV(w,".",",")}v=$.ac()
u.e!==$&&A.aQ()
t=u.e=new A.aK(new A.bO(w,C.aL,C.aE),v)}return t},
galD(){var w,v,u=this,t=u.f
if(t===$){w=u.a.c
w=w==null?"":B.dwr(w.d,w.e)
v=$.ac()
u.f!==$&&A.aQ()
t=u.f=new A.aK(new A.bO(w,C.aL,C.aE),v)}return t},
gJ8(){var w,v=this.r
if(v===$){w=this.a.c
v=w==null?null:w.d
v=this.r=v==null?"kg":v}return v},
p(){var w=this,v=w.gS5(),u=v.U$=$.ac()
v.X$=0
v=w.grp()
v.U$=u
v.X$=0
v=w.galD()
v.U$=u
v.X$=0
w.a8()},
gaqu(){var w,v,u=C.f.C(this.gS5().a.a).toLowerCase()
if(u.length===0)return null
for(w=J.a9(this.a.e);w.q();){v=w.gB(w)
if(v.b.toLowerCase()===u)return v}return null},
t(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.grp(),l=B.a0P(m.a.a),k=o.gJ8(),j=o.galD(),i=B.e1z(k,j.a.a)
k=l==null
w=!k&&i!=null?l*i:n
v=o.a
u=v.c
t=u!=null
u=t?u.b:"Novo ingrediente"
v=v.d
s=o.gS5()
r=o.w
q=r&&C.f.C(s.a.a).length===0?"Escreve o nome.":n
q=E.hN(!1,s,q,"Ex.: Bacalhau",n,n,n,new B.caG(o,t),n)
k=r&&k?"Escreve o pre\xe7o.":n
s=x.p
k=A.y(A.a([A.S(A.u(A.a([D.Hy,E.hN(!1,m,k,"0,00 \u20ac",C.fc,n,n,new B.caH(o),n)],s),C.B,n,C.h,C.i),1),C.a0,A.S(A.u(A.a([D.a3e,new B.Xk(D.bH3,C.e.cZ(D.Yl,o.gJ8()),new B.caI(o),52,n)],s),C.B,n,C.h,C.i),1)],s),C.A,n,C.h,C.i,0,n)
m=o.a.f?"Neste extra, por dose":"Neste menu, por dose"
if(o.gJ8()==="kg")r="Ex.: 180 g"
else r=o.gJ8()==="l"?"Ex.: 30 ml":"Ex.: 1"
p=o.w&&i==null?"Escreve quanto leva.":n
r=E.hN(!1,j,p,r,n,n,n,new B.caJ(o),n)
p=A.V(6)
m=A.a([D.bKx,q,C.aB,k,C.aB,new B.lb(m,0,8,n),r,C.R,A.t(n,A.y(A.a([D.aBX,A.f(w==null?"\u2014":A.ar(B.DB(w),!0),n,n,n,n,n,C.Q,n,n)],s),C.r,n,C.h,C.i,0,n),C.m,n,n,new A.J(C.ab,n,n,p,n,n,C.y),n,n,n,C.i7,n,n,n)],s)
k=A.a([],s)
if(t){j=o.a.f?"Tirar do extra":"Tirar do menu"
C.e.n(k,A.a([A.S(B.ask(j,new B.caK(d)),1),C.a0],s))}k.push(A.S(new B.mJ("Guardar",new B.caL(o,l,i,d),!1,52,!0,n),1))
return new B.mw(new B.o6(u,"No "+v+". O pre\xe7o muda em todos os menus e extras que o usam.",n,n,n,n),m,A.y(k,C.r,n,C.h,C.i,0,n),n,n)}}
B.KG.prototype={
R(){var w=x.x
return new B.afv(A.a([],x.D),A.a([],w),A.a([],w),A.a([],x.a))}}
B.afv.prototype={
gJH(){var w,v=this.w
if(v===$){w=this.a.d
w=w==null?null:w.c
if(w==null)w=""
v=this.w=new A.aK(new A.bO(w,C.aL,C.aE),$.ac())}return v},
gJI(){var w,v,u=this,t=u.x
if(t===$){w=u.a.d
w=w==null?"":B.aYC(w.e)
v=$.ac()
u.x!==$&&A.aQ()
t=u.x=new A.aK(new A.bO(w,C.aL,C.aE),v)}return t},
gTW(){var w,v=this.y
if(v===$){w=this.a.d
v=this.y=w==null?null:w.y}return v},
grs(){var w,v=this.z
if(v===$){w=this.a.d
v=this.z=w==null?null:w.as}return v},
aa(){var w,v=this
v.am()
w=v.a
if(w.d==null&&w.e!=null){w=w.e
w.toString
v.Q=A.a([B.a0Q(w)],x.D)}if(v.a.d!=null)A.ju(v.gb2Y(),x.H)
else v.CW=!0},
p(){var w=this.gJH(),v=$.ac()
w.U$=v
w.X$=0
w=this.gJI()
w.U$=v
w.X$=0
this.a8()},
wP(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$wP=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
l=r.gO()
w=7
return A.d(l.Y(0,$.xr().gbO(),x.A),$async$wP)
case 7:q=e
w=8
return A.d(l.Y(0,$.apt().gbO(),x.f),$async$wP)
case 8:p=e
w=9
return A.d(l.Y(0,$.J3().gbO(),x.T),$async$wP)
case 9:o=e
w=10
return A.d(l.Y(0,$.b_k().gbO(),x.M),$async$wP)
case 10:n=e
w=11
return A.d(l.Y(0,$.b_l().gbO(),x.u),$async$wP)
case 11:m=e
if(r.c==null){w=1
break}r.m(new B.c00(r,q,p,o,n,m))
t=2
w=6
break
case 4:t=3
j=s.pop()
if(r.c!=null)r.m(new B.c01(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$wP,v)},
ar7(d,e,f){var w,v,u,t,s,r=A.a([],x.s)
for(w=J.a9(d);w.q();){v=w.gB(w)
for(u=e.length,v=v.b,t=0;t<e.length;e.length===u||(0,A.G)(e),++t){s=e[t]
if(s.a===v)r.push(s.c)}}w=r.length
if(w===0)return f
return w===1?C.e.gI(r):""+w+" menus"},
ga9p(){var w=this,v=w.gO(),u=v.Y(0,$.apx(),x.g)
u=u.gu(u)
if(u==null)u="continente"
v=v.Y(0,$.xr(),x.O)
v=v.gu(v)
v=v==null?null:v.Ox(w.Q)
if(v===!0)v=w.grs()==="alcohol"||w.grs()==="soft"
else v=!1
return B.aZd(u,v)},
Vu(){var w=0,v=A.m(x.H),u=this,t,s,r
var $async$Vu=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=u.gO().Y(0,$.apx(),x.g)
r=s.gu(s)
if(r==null)r="continente"
s=u.c
s.toString
w=2
return A.d(A.bx(null,new B.c02(u,r),!1,s,!0,!0,null,x.N),$async$Vu)
case 2:t=e
if(t!=null&&u.c!=null)u.m(new B.c03(u,t))
return A.k(null,v)}})
return A.l($async$Vu,v)},
Vx(){var w=0,v=A.m(x.H),u=this,t,s
var $async$Vx=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.d(B.e3u(s,u.Q),$async$Vx)
case 2:t=e
if(t!=null&&u.c!=null)u.m(new B.c06(u,t))
return A.k(null,v)}})
return A.l($async$Vx,v)},
Lp(d){return this.biY(d)},
biY(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o,n,m
var $async$Lp=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:n=u.gO()
m=n.Y(0,$.DT(),x.W)
m=m.gu(m)
t=m==null?null:m.b
if(t==null)t=C.mQ
n=n.Y(0,$.b_j(),x.J)
s=n.gu(n)
if(s==null)s=9
if(d){n=A.a([],x.cW)
for(m=t.length,r=0;r<t.length;t.length===m||(0,A.G)(t),++r){q=t[r]
if(q.ax)n.push(q)}p=n}else p=t
n=u.c
n.toString
w=2
return A.d(A.bx(null,new B.c04(u,d,p,s),!1,n,!0,!0,null,x.t),$async$Lp)
case 2:o=f
if(o!=null&&u.c!=null)u.m(new B.c05(u,d,o))
return A.k(null,v)}})
return A.l($async$Lp,v)},
Sz(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o
var $async$Sz=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:p=t.gO().Y(0,$.J3(),x.E)
o=p.gu(p)
if(o==null)o=D.yx
s=C.f.C(t.gJH().a.a)
if(s.length===0)s="Este extra"
p=t.c
p.toString
r=x.S
w=3
return A.d(A.ag(p,!1).ev(A.nj(new B.c_Z(t,s,o),null,r),r),$async$Sz)
case 3:q=e
if(q==null||t.c==null){w=1
break}t.m(new B.c0_(t,q))
case 1:return A.k(u,v)}})
return A.l($async$Sz,v)},
aq6(){var w=this.gO()
w.a9($.aps())
w.a9($.d9C())
w.a9($.apt())
w.a9($.J3())
w.a9($.b_k())
w.a9($.b_l())},
JG(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o
var $async$JG=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:p=r.c
p.toString
w=3
return A.d(B.IQ(p,y.a,D.XL,"Apagar "+r.a.d.c+"?"),$async$JG)
case 3:if(!f||r.c==null){w=1
break}r.m(new B.c_X(r))
t=5
w=8
return A.d(B.aZ6(r.a.d.a),$async$JG)
case 8:r.aq6()
p=r.c
if(p!=null)A.ag(p,!1).ad(r.a.d.a)
t=2
w=7
break
case 5:t=4
o=s.pop()
if(r.c!=null){r.m(new B.c_Y(r))
r.c.T(x.q).f.a2(D.aaM)}w=7
break
case 4:w=2
break
case 7:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$JG,v)},
uo(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$uo=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:if(!r.CW){w=1
break}r.m(new B.c07(r))
q=B.a0P(r.gJI().a.a)
l=r.gO()
k=$.xr()
j=l.Y(0,k,x.O)
j=j.gu(j)
j=j==null?null:j.Ox(r.Q)
i=r.gJH()
h=!0
if(C.f.C(i.a.a).length!==0)if(q!=null)if(!J.df(r.Q))j=j===!0&&r.grs()==null
else j=h
else j=h
else j=h
if(j){w=1
break}r.m(new B.c08(r))
t=4
w=7
return A.d(l.Y(0,k.gbO(),x.A),$async$uo)
case 7:p=a2
k=r.a.d
k=k==null?null:k.a
i=C.f.C(i.a.a)
j=p.bDF(r.Q)
h=r.gTW()
g=r.ga9p()
f=p.Ox(r.Q)?r.grs():null
e=r.a.d
e=e==null?null:e.w
if(e==null)e=J.aZ(p.a)
w=8
return A.d(B.aZi(f,k,h,j,i,e,q,g),$async$uo)
case 8:o=a2
n=A.a([],x.D)
for(k=J.a9(r.Q);k.q();){m=k.gB(k)
J.b4(n,new A.fY(o,m.b,m.c))}w=9
return A.d(B.aZx(o,n),$async$uo)
case 9:w=10
return A.d(B.aoB(o,"includes",r.as),$async$uo)
case 10:w=11
return A.d(B.aoB(o,"group_includes",r.at),$async$uo)
case 11:w=r.ch?12:13
break
case 12:n=r.ax
k=r.ay
l=l.Y(0,$.J3(),x.E)
l=l.gu(l)
if(l==null)l=D.yx
w=14
return A.d(B.RG(o,l,n,null,k),$async$uo)
case 14:case 13:r.aq6()
n=r.c
if(n!=null)A.ag(n,!1).ad(o)
t=2
w=6
break
case 4:t=3
a0=s.pop()
if(r.c!=null){r.m(new B.c09(r))
r.c.T(x.q).f.a2(C.nn)}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$uo,v)},
t(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="Escolher",l=o.gO(),k=l.E($.xr(),x.O),j=k.gu(k)
k=l.E($.apx(),x.g)
w=k.gu(k)
if(w==null)w="continente"
l=l.E($.DT(),x.W)
l=l.gu(l)
v=l==null?n:l.b
if(v==null)v=C.mQ
l=o.gJI()
u=B.a0P(l.a.a)
t=J.df(o.Q)||j==null?m:J.db(o.Q,j.gaF1(),x.N).a_(0,", ")
k=o.a.d
s=k!=null
k=s?k.c:"Novo extra"
k=A.q1(k,s?"As mudan\xe7as aparecem logo na tua p\xe1gina.":"Aparece aos clientes depois de escolherem os menus.")
r=o.gTW()
s=o.gTW()==null?"Juntar foto":"Mudar foto"
q=o.gTW()==null?"Opcional":n
r=B.dlZ(s,new B.c0d(o),q,r)
q=o.gJH()
s=o.cy
p=s&&C.f.C(q.a.a).length===0?"D\xe1 um nome ao extra.":n
p=E.hN(!1,q,p,"Ex.: Jarro de sangria",n,n,40,new B.c0e(o),n)
s=s&&u==null?"Indica o pre\xe7o.":n
q=x.p
s=A.a([C.dr,k,C.bd,r,C.bp,D.a3d,p,C.aB,D.Hy,A.aum(C.bb,new A.H(C.on,E.hN(!1,l,s,"0 \u20ac",C.fc,n,n,new B.c0f(o),n),n),0.5),C.bp,B.En(o.gbj6(),"Sec\xe7\xe3o",!0,t)],q)
l=j==null?n:j.Ox(o.Q)
if(l===!0){if(o.grs()==null)l=m
else{l=o.grs()
l.toString
l=B.df1(l)
l=l+", IVA "+C.l.aq(B.aZd(w,o.grs()==="alcohol"||o.grs()==="soft"))+" %"}l=A.a([B.En(o.gbiW(),"Que bebida \xe9?",!1,l)],q)
if(o.cy&&o.grs()==null)l.push(D.bO3)
C.e.n(s,l)}if(o.cy&&J.df(o.Q))s.push(D.bO6)
l=o.ar7(o.as,v,"Nenhum menu")
s.push(B.En(v.length===0?n:new B.c0g(o),"Vem inclu\xeddo em",!1,l))
l=o.at
l=o.ar7(l,v,C.e.bM(v,new B.c0h())?"Nenhum":"Sem menus de grupo")
s.push(B.En(C.e.bM(v,new B.c0i())?new B.c0j(o):n,"S\xf3 nos menus de grupo",!1,l))
l=o.ax
k=u==null?0:u
s.push(B.En(o.gb1D(),"Custo (s\xf3 tu v\xeas)",!1,B.duY(l,k,o.ga9p())))
s=A.jw(C.dl,170,s,n,!0,!1)
l=o.cx?"N\xe3o deu para ler este extra. Volta e abre outra vez.":n
k=A.a([],q)
if(o.a.d!=null)C.e.n(k,A.a([A.S(B.ask("Apagar extra",o.db?n:o.gb2X(o)),1),C.af],q))
r=o.db
if(r)p="A guardar\u2026"
else p=o.a.d!=null?"Guardar":"Juntar extra"
k.push(A.S(A.wo(p,r||!o.CW?n:o.gb3_(),!1),1))
return A.cu(n,C.cG,A.bb(C.aj,A.a([s,new A.uG(A.y(k,C.r,n,C.h,C.i,0,n),l,n)],q),C.x,C.ao,n),!0,n)}}
B.Q5.prototype={
R(){return new B.aMd()}}
B.aMd.prototype={
gun(){var w,v,u,t=this,s=t.d
if(s===$){w=A.P(x.N,x.i)
for(v=J.a9(t.a.w);v.q();){u=v.gB(v)
w.k(0,u.b,u)}t.d!==$&&A.aQ()
t.d=w
s=w}return s},
Uq(d,e,f){return new A.jy(d,this.a.r?"group_includes":"includes",null,null,null,f,e)},
bcb(d){return this.Uq(d,null,"per_person")},
t(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gun(),f=g.a,e=i.a,d=e.c
e=e.d
w=x.p
v=A.a([],w)
for(u=i.a.e,t=u.length,s=0;s<u.length;u.length===t||(0,A.G)(u),++s){r=u[s]
q=r.c
p=A.f(q,h,h,h,h,h,C.Q,h,h)
if(i.a.r){o=r.ch
if(o==null)o=r.e
o=Math.abs(o-C.j.dq(o))<0.005?A.ar(o,!1):A.ar(o,!0)
o=o+" por pessoa, a partir de "+i.a.f}else{o=r.e
o=Math.abs(o-C.j.dq(o))<0.005?A.ar(o,!1):A.ar(o,!0)
n=r.y==="unit"?"por pe\xe7a":"por pessoa"
n=o+" "+n
o=n}n=r.a
q=A.a([new A.ew(A.t(h,A.y(A.a([new A.b3(1,C.ad,A.u(A.a([p,A.f(o,h,h,h,h,h,C.bA,h,h)],w),C.A,h,C.h,C.i),h),new B.JE(g.aB(0,n),!1,h)],w),C.r,h,C.h,C.i,0,h),C.m,C.u,h,h,h,h,h,C.f5,h,h,h),new B.cgd(i,r),q,h)],w)
m=g.h(0,n)
n={}
n.a=null
if(m!=null){n.a=m
p=m.r==="open"?1:0
p=A.a([C.ag,new B.Xk(D.bwl,p,new B.cge(n,i,r),44,h)],w)
o=n.a
if(o.r==="open"){o=o.w
if(o==null)o=2
if(o===C.j.dq(o))o=C.j.a6(o,0)
else{o=C.j.a6(o,1)
o=A.aV(o,".",",")}l=n.a.w
k=l==null
j=(k?2:l)>0.5?new B.cgf(n,i,r):h
n=(k?2:l)<12?new B.cgg(n,i,r):h
C.e.n(p,A.a([C.O,A.y(A.a([D.aBI,new K.aa5(o+" h",j,n,h)],w),C.r,h,C.h,C.i,0,h)],w))}else C.e.n(p,A.a([C.av,D.cpb],w))
C.e.n(q,p)}v.push(A.t(h,A.u(q,C.B,h,C.h,C.i),C.m,h,h,C.d0,h,h,h,C.ka,h,h,h))}if(f===0)g="Guardar"
else{g=f===1?"menu":"menus"
g="Guardar, "+f+" "+g}return new B.mw(new B.o6(d,e,h,h,h,h),v,new B.mJ(g,new B.cgh(i,a0),!1,52,!0,h),h,h)}}
B.Pp.prototype={
R(){return new B.aIN()}}
B.aIN.prototype={
gun(){var w=this.d
return w===$?this.d=this.a.d:w},
b2Z(d){var w=this.a
switch(d){case"alcohol":w="Vinho, cerveja, sangria, cocktails, licores, caf\xe9 com \xe1lcool. IVA a "+w.e+" %."
break
case"soft":w="Coca-Cola, Sumol, Ice Tea, 7Up, Fanta, bebidas energ\xe9ticas. IVA a "+w.e+" %."
break
default:w="\xc1gua, \xe1gua com g\xe1s, sumo natural, n\xe9ctar, caf\xe9, ch\xe1, leite. IVA a "+w.f+" %."
break}return w},
t(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.a.c
if(m.length===0)m="Esta bebida"
w=x.p
v=A.a([],w)
for(u=0;u<3;++u){t=D.XH[u]
s=B.df1(t)
r=t===C.e.ga7(D.XH)?n:C.dj
q=A.u(A.a([A.f(B.df1(t),n,n,n,n,n,C.Q,n,n),C.an,A.f(o.b2Z(t),n,n,n,n,n,C.bA,n,n)],w),C.A,n,C.h,C.i)
p=o.d
if(p===$)p=o.d=o.a.d
v.push(new A.ew(A.t(n,A.y(A.a([new A.b3(1,C.ad,q,n),C.a0,new B.a2z(p===t,n)],w),C.r,n,C.h,C.i,0,n),C.m,n,n,new A.J(C.u,n,r,n,n,n,C.y),n,n,n,C.bM,n,n,n),new B.bWB(o,t),s,n))}v.push(C.R)
v.push(A.t(n,D.cil,C.m,n,n,new A.J(C.ab,n,n,A.V(6),n,n,C.y),n,n,n,C.dE,n,n,n))
w=o.gun()==null?n:new B.bWC(o,d)
return new B.mw(new B.o6("Que bebida \xe9?",m+". Escolhe para a margem sair certa.",n,n,n,n),v,new B.mJ("Guardar",w,!1,52,!0,n),n,n)}}
B.a5r.prototype={}
B.PU.prototype={
R(){return new B.ago(new A.aK(C.ax,$.ac()))}}
B.ago.prototype={
gKz(){var w,v=this,u=v.d
if(u===$){w=A.Z(v.a.f,x.N)
v.d!==$&&A.aQ()
v.d=w
u=w}return u},
gEj(){var w,v=this,u=v.e
if(u===$){w=A.Z(v.a.r,x.i)
v.e!==$&&A.aQ()
v.e=w
u=w}return u},
p(){var w=this.f
w.U$=$.ac()
w.X$=0
this.a8()},
aVI(){var w=C.f.C(this.f.a.a)
if(w.length===0)return
this.m(new B.ca6(this,w))},
t(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
if(j.w){w=j.a
v=w.w==="excludes"?"\xe0 parte":"inclu\xeddo"
u=w.x
w=w.e
t=A.aM(x.N)
for(s=j.gEj(),r=s.length,q=0;q<s.length;s.length===r||(0,A.G)(s),++q){p=s[q]
o=p.d
n=p.e
if(o!=null)o="e:"+o
else o=n!=null?"b:"+n:"g:"+A.n(p.f)
t.D(0,o)}return B.dkq(j.a.w==="excludes",w,new B.cag(j),new B.cah(j),new B.cai(j,d),t,"O que vem "+v+" no "+u+".","Juntar ao menu")}m=new B.cap()
w=j.a
v=w.w
u=w.c
w=w.d
t=x.p
s=A.a([],t)
for(r=A.ch(j.gKz(),0,x.N),o=J.a9(r.a),n=r.b,r=new A.aN(o,n,A.v(r).i("aN<1>"));r.q();){l={}
k=r.c
k=k>=0?new A.Q(n+k,o.gB(o)):A.ad(A.bk())
l.a=null
l.a=k.a
s.push(m.$3$meta$name$onRemove("Escrito por ti",k.b,new B.caj(l,j)))}r=A.Z(j.gEj(),x.i)
o=r.length
q=0
for(;q<r.length;r.length===o||(0,A.G)(r),++q)s.push(new A.f2(new B.cak(j,r[q],m),i))
if(j.r){r=j.f
o=E.hN(!0,r,i,"Ex.: Prato do dia",i,i,i,new B.cal(j),i)
C.e.n(s,A.a([C.aB,o,C.O,new A.cT(C.bb,i,i,new B.ng("Juntar linha",C.f.C(r.a.a).length===0?i:j.gaVH(),36,!1,i),i)],t))}s.push(C.aB)
t=A.a([new B.ng("+ Juntar extra",new B.cam(j),44,!1,i),C.af],t)
if(!j.r)t.push(new B.ng("+ Escrever linha",new B.can(j),44,!1,i))
s.push(A.y(t,C.r,i,C.h,C.i,0,i))
return new B.mw(new B.o6(u,w,i,i,i,i),s,new B.mJ("Guardar",new B.cao(j,d),!1,52,!0,i),"includes-"+v,i)}}
B.KH.prototype={
R(){return new B.aJp()},
qS(d){return this.y.$1(d)}}
B.aJp.prototype={
gTX(){var w,v=this,u=v.d
if(u===$){w=A.eC(v.a.f,x.N)
v.d!==$&&A.aQ()
v.d=w
u=w}return u},
ba9(d){return this.m(new B.c0k(this,d))},
t(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="+ Novo extra",g=j.a.e.Ib(!0),f=j.gTX(),e=new A.a2(f,new B.c0l(),A.v(f).i("a2<1>")).gA(0),d=f.a
if(g.length===0){f=j.a
return new B.mw(new B.o6(f.c,f.d,f.w,i,i,i),A.a([A.t(i,D.arr,C.m,i,i,new A.J(C.ab,i,i,A.V(6),i,i,C.y),i,i,i,C.bo,i,i,i)],x.p),new B.mJ(h,j.a.x,!1,52,!0,i),i,i)}w=new B.c0n(j)
f=j.a
v=f.c
u=f.d
f=f.w
t=x.p
s=A.a([],t)
for(r=g.length,q=0;q<g.length;g.length===r||(0,A.G)(g),++q){p=g[q]
o=p.c
n=A.a([new B.lb(o,12,8,i)],t)
if(j.a.r){m=p.a
if(m!=null)m="b:"+m
else{m=p.b.a
m="g:"+m}n.push(w.$3$isSection$key$name(!0,m,o+", a sec\xe7\xe3o toda"))}for(o=p.gl3(),m=o.length,l=0;l<o.length;o.length===m||(0,A.G)(o),++l){k=o[l]
n.push(w.$4$key$name$photo$price("e:"+k.a,k.c,k.y,k.e))}C.e.n(s,n)}s.push(C.Y)
s.push(new B.ng(h,j.a.x,44,!0,i))
s.push(C.O)
s.push(D.ckS)
if(d===0)t="Guardar"
else{t="Juntar "+d
if(d===e){r=d===1?"extra":"extras"
r=t+" "+r
t=r}}return new B.mw(new B.o6(v,u,f,i,i,i),s,new B.mJ(t,new B.c0m(j),!1,52,!0,i),"extras-picker",i)}}
B.UO.prototype={
t(d){var w,v,u=null,t=this.c
if(t==null||t.length===0){t=this.d
return A.t(C.E,D.cfh,C.m,C.ab,u,u,u,t,u,u,u,u,t)}w=this.d
v=A.V(6)
return A.t(u,A.fK(t,u,C.b5,w,u,u,w),C.cd,u,u,new A.J(C.ab,u,u,v,C.dV,u,C.y),u,w,u,u,u,u,w)}}
B.FK.prototype={
R(){var w=x.x
return new B.ah8(A.a([],w),A.a([],w),A.a([],w),A.a([],x.a))}}
B.ah8.prototype={
gUD(){var w,v=this.w
if(v===$){w=this.a.d
w=w==null?null:w.c
if(w==null)w=""
v=this.w=new A.aK(new A.bO(w,C.aL,C.aE),$.ac())}return v},
gUE(){var w,v,u=this,t=u.x
if(t===$){w=u.a.d
w=w==null||w.e===0?"":B.aYC(w.e)
v=$.ac()
u.x!==$&&A.aQ()
t=u.x=new A.aK(new A.bO(w,C.aL,C.aE),v)}return t},
ga5e(){var w,v,u=this,t=u.y
if(t===$){w=u.a.d
if((w==null?null:w.ch)==null)w=""
else{w=w.ch
w.toString
w=B.aYC(w)}v=$.ac()
u.y!==$&&A.aQ()
t=u.y=new A.aK(new A.bO(w,C.aL,C.aE),v)}return t},
gawk(){var w,v=this.z
if(v===$){w=this.a.d
v=w==null?null:w.y
v=this.z=v==null?"person":v}return v},
gUC(){var w,v=this.Q
if(v===$){w=this.a.d
v=this.Q=w==null?null:w.as}return v},
gEf(){var w,v,u=this.as
if(u===$){w=A.a([],x.s)
v=this.a.d
v=v==null?null:v.w
if(v!=null)C.e.n(w,v)
this.as=w
u=w}return u},
gSU(){var w,v,u,t,s,r=this.at
if(r===$){w=A.a([],x.s)
v=this.a.d
v=v==null?null:v.x
v=(v==null?"":v).split("\n")
u=v.length
t=0
for(;t<u;++t){s=C.f.C(v[t])
if(s.length!==0)w.push(s)}this.at=w
r=w}return r},
gKp(){var w,v=this.CW
if(v===$){w=this.a.d
w=w==null?null:w.ax
v=this.CW=w===!0}return v},
gaoP(){var w,v=this.cx
if(v===$){w=this.a.d
w=w==null?null:w.ay
v=this.cx=w===!0}return v},
aa(){var w=this
w.am()
w.cy=!w.gKp()
if(w.a.d!=null)A.ju(w.gbcM(),x.H)
else w.fr=!0},
p(){var w=this,v=w.gUD(),u=v.U$=$.ac()
v.X$=0
v=w.gUE()
v.U$=u
v.X$=0
v=w.ga5e()
v.U$=u
v.X$=0
w.a8()},
A3(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$A3=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
m=r.gO()
w=7
return A.d(m.Y(0,$.apt().gbO(),x.f),$async$A3)
case 7:q=e
w=8
return A.d(m.Y(0,$.J3().gbO(),x.T),$async$A3)
case 8:p=e
w=9
return A.d(m.Y(0,$.b_k().gbO(),x.M),$async$A3)
case 9:o=e
w=10
return A.d(m.Y(0,$.b_l().gbO(),x.u),$async$A3)
case 10:n=e
if(r.c==null){w=1
break}r.m(new B.cfw(r,q,p,o,n))
t=2
w=6
break
case 4:t=3
k=s.pop()
if(r.c!=null)r.m(new B.cfx(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$A3,v)},
ga6p(){var w=B.a0P(this.gUE().a.a)
return w==null?0:w},
ga6q(){var w=this.gO().Y(0,$.apx(),x.g)
w=w.gu(w)
return B.aZd(w==null?"continente":w,!1)},
rt(d){return this.b1L(d)},
b1L(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h
var $async$rt=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:l=t.gO()
k=$.xr()
j=x.A
w=3
return A.d(l.Y(0,k.gbO(),j),$async$rt)
case 3:i=f
h=t.c
if(h==null){w=1
break}s=d?"N\xe3o inclui":"O que inclui"
r=d?t.UA()+". O cliente pode junt\xe1-lo \xe0 parte, com o pre\xe7o.":t.UA()+". Junta dos teus extras ou escreve uma linha."
q=d?t.gSU():t.gEf()
p=d?t.ay:t.ax
o=d?"excludes":"includes"
w=4
return A.d(B.e3n(h,i,q,p,t.UA(),o,r,s),$async$rt)
case 4:n=f
if(n==null||t.c==null){w=1
break}t.m(new B.cfu(t,d,n))
w=n.c?5:6
break
case 5:h=t.c
h.toString
w=7
return A.d(B.aYW(h,l,null,null),$async$rt)
case 7:m=f
h=m!=null
w=h?8:9
break
case 8:w=10
return A.d(l.Y(0,k.gbO(),j),$async$rt)
case 10:case 9:if(h&&t.c!=null)t.m(new B.cfv(t,d,m))
w=t.c!=null?11:12
break
case 11:w=13
return A.d(t.rt(d),$async$rt)
case 13:case 12:case 6:case 1:return A.k(u,v)}})
return A.l($async$rt,v)},
ul(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m
var $async$ul=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:q=t.gO()
p=$.xr()
o=x.A
w=3
return A.d(q.Y(0,p.gbO(),o),$async$ul)
case 3:n=e
m=t.c
if(m==null){w=1
break}w=4
return A.d(A.bx(null,new B.cfr(t,n),!1,m,!0,!0,null,x.cD),$async$ul)
case 4:s=e
if(s==null||t.c==null){w=1
break}w=s.v(0,"new")?5:6
break
case 5:m=t.c
m.toString
w=7
return A.d(B.aYW(m,q,null,null),$async$ul)
case 7:r=e
m=r!=null
w=m?8:9
break
case 8:w=10
return A.d(q.Y(0,p.gbO(),o),$async$ul)
case 10:case 9:if(m&&t.c!=null)t.m(new B.cfs(t,r))
w=t.c!=null?11:12
break
case 11:w=13
return A.d(t.ul(),$async$ul)
case 13:case 12:w=1
break
case 6:t.m(new B.cft(t,s))
case 1:return A.k(u,v)}})
return A.l($async$ul,v)},
UB(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$UB=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:q=t.gO().Y(0,$.J3(),x.E)
p=q.gu(q)
if(p==null)p=D.yx
q=t.c
q.toString
s=x.S
w=3
return A.d(A.ag(q,!1).ev(A.nj(new B.cfn(t,p),null,s),s),$async$UB)
case 3:r=e
if(r==null||t.c==null){w=1
break}t.m(new B.cfo(t,r))
case 1:return A.k(u,v)}})
return A.l($async$UB,v)},
UA(){var w=C.f.C(this.gUD().a.a)
if(w.length===0){w=this.a.d
w=w==null?null:w.c
if(w==null)w="Este menu"}return w},
KL(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o
var $async$KL=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:p=r.c
p.toString
w=3
return A.d(B.IQ(p,y.a,D.Yt,"Apagar o "+r.a.d.c+"?"),$async$KL)
case 3:if(!f||r.c==null){w=1
break}r.m(new B.cfl(r))
t=5
w=8
return A.d(B.aZ7(r.a.d.a),$async$KL)
case 8:r.ar3()
p=r.c
if(p!=null)A.ag(p,!1).ad(!0)
t=2
w=7
break
case 5:t=4
o=s.pop()
if(r.c!=null){r.m(new B.cfm(r))
r.c.T(x.q).f.a2(D.aaM)}w=7
break
case 4:w=2
break
case 7:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$KL,v)},
ar3(){var w=this.gO()
w.a9($.DT())
w.a9($.apt())
w.a9($.J3())
w.a9($.b_k())
w.a9($.b_l())},
oK(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$oK=A.i(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:if(!r.fr){w=1
break}r.m(new B.cfA(r))
q=r.ga6p()
o=r.gUD()
if(C.f.C(o.a.a).length===0||q<=0){w=1
break}if(r.gEf().length===0&&r.ax.length===0){w=1
break}w=C.e.bM(r.gEf(),B.e22())?3:4
break
case 3:n=r.c
n.toString
w=5
return A.d(A.hl(!0,new B.cfB(),n,x.y),$async$oK)
case 5:if(a3!==!0||r.c==null){w=1
break}case 4:n=r.c
n.toString
w=6
return A.d(L.a0z(n,q),$async$oK)
case 6:if(!a3||r.c==null){w=1
break}r.m(new B.cfC(r))
t=8
w=r.a.e?11:12
break
case 11:w=13
return A.d(B.aZz("packages"),$async$oK)
case 13:case 12:n=r.a.d
n=n==null?null:n.a
o=C.f.C(o.a.a)
m=r.gawk()
l=r.gEf()
k=r.gSU().length===0?null:C.e.a_(r.gSU(),"\n")
j=r.gUC()
i=r.gKp()
h=r.gaoP()
g=B.a0P(r.ga5e().a.a)
f=r.ga6q()
e=r.a
d=e.d
d=d==null?null:d.r
e=d==null?e.f:d
w=14
return A.d(B.aZl(k,h,g,n,j,l,i,o,e,q,m,f),$async$oK)
case 14:p=a3
w=15
return A.d(B.a0X(p,"includes",r.ax),$async$oK)
case 15:w=16
return A.d(B.a0X(p,"excludes",r.ay),$async$oK)
case 16:o=r.gKp()?r.ch:C.mR
w=17
return A.d(B.a0X(p,"group_includes",o),$async$oK)
case 17:w=r.dy?18:19
break
case 18:o=r.db
n=r.dx
m=r.gO().Y(0,$.J3(),x.E)
m=m.gu(m)
if(m==null)m=D.yx
w=20
return A.d(B.RG(null,m,o,p,n),$async$oK)
case 20:case 19:r.ar3()
w=21
return A.d(r.gO().Y(0,$.ts().gaW(),x.r).op(),$async$oK)
case 21:o=r.c
if(o==null){w=1
break}if(r.a.e)A.aa(o).yn("/partner-pricing/extras",null,x.X)
else A.ag(o,!1).ad(!0)
t=2
w=10
break
case 8:t=7
a1=s.pop()
if(r.c!=null){r.m(new B.cfD(r))
r.c.T(x.q).f.a2(C.nn)}w=10
break
case 7:w=2
break
case 10:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$oK,v)},
t(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Opcional",j="Nada ainda",i="A guardar\u2026",h=m.gO(),g=h.E($.xr(),x.O),f=g.gu(g)
h.E($.apx(),x.g)
h=h.E($.b_j(),x.J)
w=h.gu(h)
if(w==null)w=9
v=m.ga6p()
u=m.fy&&m.gEf().length===0&&m.ax.length===0
h=m.ga5e()
t=B.a0P(h.a.a)
g=A.a(["A partir de "+w],x.s)
if(t!=null)g.push(B.RI(t)+" por pessoa")
s=m.ch.length
if(s!==0){r=s===1?"extra inclu\xeddo":"extras inclu\xeddos"
g.push(""+s+" "+r)}q=C.e.a_(g,", ")
g=m.a
s=g.e
if(s)r="O teu primeiro menu"
else{r=g.d
r=r!=null?r.c:"Novo menu"}if(s)g="\xc9 o que os clientes veem e escolhem depois de reservar."
else g=g.d!=null?"As mudan\xe7as aparecem logo na tua p\xe1gina.":"Os clientes veem logo na tua p\xe1gina."
g=A.q1(r,g)
r=m.gUC()
s=m.gUC()==null?"Juntar foto":"Mudar foto"
p=m.gUC()==null?k:"Quadrada, aparece com 52 na lista"
r=B.dlZ(s,new B.cfM(m),p,r)
p=m.gUD()
s=m.fy&&C.f.C(p.a.a).length===0?"D\xe1 um nome ao menu.":l
s=E.hN(!1,p,s,"Ex.: Menu Tasca",l,l,40,new B.cfN(m),l)
p=m.gUE()
o=m.fy&&v<=0?"Escreve o pre\xe7o.":l
n=x.p
o=A.S(A.u(A.a([D.Hy,E.hN(!1,p,o,"0 \u20ac",C.fc,l,l,new B.cfO(m),l)],n),C.B,l,C.h,C.i),1)
switch(m.gawk()){case"person":p=0
break
case"unit":p=1
break
default:p=-1
break}p=A.a([C.dr,g,C.bd,r,C.bp,D.a3d,s,C.aB,A.y(A.a([o,C.a0,A.S(A.u(A.a([D.a3e,new B.Xk(D.bxc,p,new B.cfP(m),52,l)],n),C.B,l,C.h,C.i),1)],n),C.A,l,C.h,C.i,0,l),C.bp,B.En(new B.cfQ(m),"O que inclui",!0,B.cXZ(f,m.gEf(),m.ax,j))],n)
if(u)p.push(D.bNI)
p.push(B.En(new B.cfR(m),"N\xe3o inclui",!1,B.cXZ(f,m.gSU(),m.ay,k)))
if(m.a.e)C.e.n(p,A.a([C.bd,A.t(l,D.ars,C.m,l,l,new A.J(C.ez,l,A.aO(C.cu,C.K,1),A.V(6),l,l,C.y),l,l,l,C.cI,l,l,l)],n))
else{g=m.gKp()
s=m.cy
r=A.cF(d,C.dC)
r=r==null?l:r.ax
r=r===!0?C.b0:C.DH
if(!m.gKp()||!m.cy)h=G.aaq
else{o=A.t(l,A.y(A.a([D.aBJ,C.a7,new B.alO(m.gaoP(),new B.cfS(m),l)],n),C.r,l,C.h,C.i,0,l),C.m,l,l,C.d0,l,l,l,C.bM,l,l,l)
h=E.hN(!1,h,l,"Ex.: 16 \u20ac",C.fc,l,l,new B.cfT(m),D.cjK)
h=A.t(l,A.u(A.a([o,D.bKC,h,C.av,A.f(v>0?"Vazio, o grupo paga os "+B.RI(v)+" de sempre. Os grupos veem s\xf3 o pre\xe7o de grupo.":"Vazio, o grupo paga o pre\xe7o de sempre. Os grupos veem s\xf3 o pre\xe7o de grupo.",l,l,l,l,l,C.bA,l,l),C.av,B.En(m.gb1K(),"Inclui tamb\xe9m",!0,B.cXZ(f,C.ae,m.ch,j))],n),C.B,l,C.h,C.i),C.m,l,l,D.aiG,l,l,C.a5,D.auB,l,l,l)}C.e.n(p,A.a([D.bKu,new B.aKl(g,s,w,q,new B.cfU(m),new B.cfV(m),new B.cfW(d),l),A.Jd(C.cF,h,C.x,C.c1,r,l),C.Y,B.En(m.gbcL(),"Custo (s\xf3 tu v\xeas)",!0,B.duY(m.db,v,m.ga6q()))],n))}h=A.jw(C.dl,170,p,l,!0,!1)
if(m.fx)g="N\xe3o deu para ler o que o menu inclui. Volta e abre outra vez."
else g=m.a.e?"Os clientes veem logo na tua p\xe1gina":l
if(m.a.e){s=m.go
r=s?i:"Guardar menu e avan\xe7ar"
r=A.wo(r,s?l:m.gar4(),!1)
s=r}else{s=A.a([],n)
if(m.a.d!=null)C.e.n(s,A.a([A.S(B.ask("Apagar menu",m.go?l:m.gbcK(m)),1),C.af],n))
r=m.go
if(r)p=i
else p=m.a.d!=null?"Guardar":"Guardar menu"
s.push(A.S(A.wo(p,r||!m.fr?l:m.gar4(),!1),1))
s=A.y(s,C.r,l,C.h,C.i,0,l)}return A.cu(l,C.cG,A.bb(C.aj,A.a([h,new A.uG(s,g,l)],n),C.x,C.ao,l),!0,l)}}
B.aKl.prototype={
t(d){var w=this,v=null,u=x.p,t=A.a([D.cjG],u),s=w.c
if(s&&!w.d)t.push(A.f(w.f,v,v,v,v,v,C.bA,v,v))
else t.push(A.ap(A.lH(A.dd(A.a([A.dd(v,v,v,v,v,v,v,v,v,v,"Para grupos a partir de "+w.e+" pessoas, como nos "),D.c6H],x.R),v,v,v,v,v,v,v,v,C.bA,v),v,v,v,v),w.x,"Lugares"))
u=A.a([A.S(A.u(t,C.A,v,C.h,C.i),1)],u)
if(s)u.push(new B.a2V(w.d,w.w,v))
u.push(C.cb)
u.push(new B.alO(s,w.r,v))
return A.t(v,A.y(u,C.r,v,C.h,C.i,0,v),C.m,v,v,C.d0,v,v,v,C.bX,v,v,v)}}
B.alO.prototype={
t(d){var w=null
return A.abA(w,C.u,w,C.P,!1,C.a3,w,w,w,w,w,w,this.d,w,w,w,w,w,w,w,w,this.c)}}
B.lb.prototype={
t(d){var w=null
return new A.H(new A.Y(0,this.d,0,this.e),A.f(this.c.toUpperCase(),w,w,w,w,w,C.aA,w,w),w)}}
B.aro.prototype={
t(d){var w,v,u,t,s,r=this,q=null,p=r.e,o=p==null
if(o)p=new B.b3J()
w=r.c
v=r.d
u=r.f?C.ja:C.aa
t=A.f(w,q,q,q,q,q,C.Q,q,q)
s=A.S(A.f(v,q,1,C.M,q,q,M.j_,C.cL,q),1)
return A.ap(A.t(q,A.y(A.a([t,C.a0,s,C.a7,A.b_(C.eC,o?C.b9:C.a_,q,q,20)],x.p),C.r,q,C.h,C.i,0,q),C.m,q,C.co,new A.J(C.u,q,new A.dw(u,C.aa,C.ja,C.aa),q,q,q,C.y),q,q,q,C.bM,q,q,q),p,w+", "+v)}}
B.JE.prototype={
t(d){var w,v,u,t=this,s=null,r=t.c
if(r)w=C.P
else w=t.d?C.cu:C.u
v=A.V(6)
u=r||t.d?s:A.aO(C.cn,C.K,1.5)
if(r)r=C.mK
else r=t.d?A.bX(A.t(s,s,C.m,C.dN,s,s,s,2.5,s,s,s,s,12),s,s):s
return A.ei(s,r,s,C.aH,new A.J(w,s,u,v,s,s,C.y),C.c8,s,24,s,s,24)}}
B.a2z.prototype={
t(d){var w=null,v=this.c,u=v?C.P:C.u,t=v?w:A.aO(C.cn,C.K,1.5)
v=v?C.mK:w
return A.ei(w,v,w,C.aH,new A.J(u,w,t,w,w,w,C.as),C.c8,w,24,w,w,24)}}
B.Xk.prototype={
t(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=x.p,h=A.a([],i)
for(w=A.ch(k.c,0,x.N),v=J.a9(w.a),u=w.b,w=new A.aN(v,u,A.v(w).i("aN<1>")),t=k.d,s=k.f;w.q();){r={}
q=w.c
q=q>=0?new A.Q(u+q,v.gB(v)):A.ad(A.bk())
r.a=null
p=r.a=q.a
o=q.b
q=A.a([],i)
if(p>0)q.push(C.a7)
n=p===t
m=n?C.P:C.ab
l=new A.aY(6,6)
n=n?C.u:C.z
q.push(new A.b3(1,C.ad,new A.ew(A.ei(C.E,A.f(o,j,j,j,j,j,new A.N(!0,n,j,j,j,j,14,C.C,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j),j,C.aH,new A.J(m,j,j,new A.cb(l,l,l,l),j,j,C.y),C.c8,j,s,j,j,j),new B.bDC(r,k),o,j),j))
C.e.n(h,q)}return A.y(h,C.r,j,C.h,C.i,0,j)}}
B.asj.prototype={
t(d){var w=null,v=A.fj(w,w,w,w,w,w,w,w,w,C.f2,w,new A.ai(1/0,52),w,w,C.am,S.uT,w,w,A.aF(w,w,w,w,w,w,w,w,w,w,w,15,w,w,C.C,w,w,!0,w,w,w,w,w,w,w,w),w)
return new A.ao(A.fp(A.f(this.c,w,w,w,w,w,w,w,w),this.d,v),w)}}
B.mJ.prototype={
t(d){var w=this,v=null,u=w.f,t=w.r?new A.ai(1/0,u):new A.ai(0,u),s=w.e?C.f2:C.P
t=A.c9(s,v,v,C.u,t,C.c9,C.am,v,C.io,A.aF(v,v,v,v,v,v,v,v,v,v,v,u>=52?15:13,v,v,C.C,v,v,!0,v,v,v,v,v,v,v,v))
return new A.ao(A.bF(A.f(w.c,v,v,v,v,v,v,v,v),w.d,t),v)}}
B.ng.prototype={
t(d){var w,v,u,t,s,r,q=this,p=null,o=q.d,n=o==null
if(n)o=new B.bhQ()
w=q.c
v=q.e
u=q.f
t=u?1/0:p
s=A.e4(C.uR,new A.bc(n?C.cn:C.z,1.5,C.K,-1))
u=u?p:1
r=v>=44?14:13
return A.ap(A.t(p,A.bX(A.f(w,p,p,p,p,p,A.aF(p,p,n?C.a_:C.z,p,p,p,p,p,p,p,p,r,p,p,C.C,p,p,!0,p,p,p,p,p,p,p,p),p,p),p,u),C.m,p,p,new A.cB(C.u,p,p,p,s),p,v,p,C.c9,p,p,t),o,w)}}
B.W0.prototype={
t(d){var w=this,v=null,u=w.c,t=w.f?C.dj:v
return A.ap(A.t(v,A.y(A.a([D.aGL,C.a0,A.f(u,v,v,v,v,v,C.Q,v,v)],x.p),C.r,v,C.h,C.i,0,v),C.m,v,v,new A.J(C.u,v,t,v,v,v,C.y),v,v,v,new A.Y(w.e,14,0,14),v,v,v),w.d,u)}}
B.o6.prototype={
t(d){var w,v=this,u=null,t=x.p,s=A.a([],t),r=v.e
if(r!=null)C.e.n(s,A.a([A.ap(D.c1P,r,"Voltar"),C.cb],t))
s.push(A.S(A.f(v.c,u,u,u,u,u,C.aP,u,u),1))
r=v.f
if(r!=null){w=v.r
if(w==null)w=new B.bCI()
s.push(A.ap(new A.H(D.auh,A.f(r,u,u,u,u,u,C.u9,u,u),u),w,r))}s=A.a([A.y(s,C.r,u,C.h,C.i,0,u)],t)
C.e.n(s,A.a([C.ak,A.f(v.d,u,u,u,u,u,C.bA,u,u)],t))
return A.u(s,C.B,u,C.h,C.I)}}
B.mw.prototype={
t(d){var w,v=this,u=null,t=A.aE(d,C.fM,x.bN).w,s=v.f
s=s==null?u:new B.FY("menu-sheet-"+s,x.ab)
w=x.p
s=A.a([v.c,C.R,new A.cD(1,C.aQ,A.dW(A.u(v.d,C.B,u,C.h,C.I),C.x,u,s,u,u,C.aw),u)],w)
C.e.n(s,A.a([C.Y,v.e],w))
return A.bL(!0,new A.H(new A.Y(20,12,20,16+t.f.d),A.u(s,C.B,u,C.h,C.I),u),u,C.a5,!1)}}
B.a2V.prototype={
t(d){var w=this.c,v=w?"Reduzir":"Abrir"
return A.ap(A.ay(A.b_(w?N.wv:C.ll,C.z,null,null,22),44,44),this.d,v)}}
B.Dq.prototype={
R(){var w=x.N
return new B.akq(A.aM(w),A.a([new A.aK(C.ax,$.ac())],x.ad),A.aM(w))}}
B.akq.prototype={
gx3(){var w,v=this,u=v.w
if(u===$){w=A.eC(v.a.d,x.N)
v.w!==$&&A.aQ()
v.w=w
u=w}return u},
gn3(){var w,v=this,u=v.y
if(u===$){w=A.a([v.a.e],x.s)
v.y!==$&&A.aQ()
v.y=w
u=w}return u},
gWz(){return this.gn3().length===1&&this.a.e!=="pick"},
aa(){var w,v,u
this.am()
for(w=this.a.d,w=w.gW(w),v=this.ch;w.q();){u=w.gB(w)
if(C.f.aS(u,"g:"))v.D(0,C.f.b5(u,2))}},
p(){var w,v,u,t
for(w=this.z,v=w.length,u=0;u<v;++u){t=w[u]
t.U$=$.ac()
t.X$=0}this.a8()},
M4(d,e){return this.m(new B.cGD(this,e,d))},
As(d){return this.M4(d,"")},
ajK(d,e,f,g){this.as=new A.aQk([d,e,f,g])
this.As("confirm")},
aWt(d,e,f){return this.ajK(d,e,G.hf,f)},
We(){var w,v=this
if(v.gn3().length<=1){w=v.c
w.toString
A.ag(w,!1).b9()
return}v.m(new B.cGg(v))},
rJ(d){return this.bmz(d)},
bmz(d){var w=0,v=A.m(x.H),u=1,t=[],s=[],r=this,q,p,o
var $async$rJ=A.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:r.m(new B.cGR(r))
u=3
w=6
return A.d(d.$0(),$async$rJ)
case 6:q=r.gO()
q.a9($.d9B())
q.a9($.d9C())
q.a9($.aps())
s.push(5)
w=4
break
case 3:u=2
o=t.pop()
q=r.c
if(q!=null)q.T(x.q).f.a2(C.nn)
s.push(5)
w=4
break
case 2:s=[1]
case 4:u=1
if(r.c!=null)r.m(new B.cGS(r))
w=s.pop()
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$rJ,v)},
Vg(d,e){return C.f.aS(e,"b:")?d.aEU(C.f.b5(e,2)):d.aEV(C.f.b5(e,2))},
DC(d,e){var w,v,u,t,s,r,q,p,o
for(w=d.a1F(),v=w.length,u=0;u<v;++u){t=w[u]
s=t.a
if((s!=null?"b:"+s:"g:"+t.b.a)===e)return t.gl3().length
for(s=t.e,r=s.length,q=0;q<r;++q){p=s[q]
o=p.b
if("g:"+p.a.a===e)return J.aZ(o)}}return 0},
br1(d,e){return this.m(new B.cGU(this,e,d))},
br0(d,e){return this.m(new B.cGT(this,d,e))},
a7l(d){var w,v,u,t,s=this,r=null,q=s.ch,p=A.Z(q,x.N),o=p.length,n=s.x,m=0
for(;m<p.length;p.length===o||(0,A.G)(p),++m){w=p[m]
v=d.hJ(w)
if(v!=null&&v.c==="part"){u=v.d
n.D(0,u!=null?"b:"+u:"g:"+A.n(v.e))}q.L(0,w)}q=x.s
p=A.a([],q)
for(m=0;m<3;++m)p.push("b:"+C.pi[m].a)
for(o=d.gNH(),n=o.length,m=0;m<o.length;o.length===n||(0,A.G)(o),++m)p.push("g:"+o[m].a)
q=A.a([],q)
for(o=s.gx3(),n=A.dP(o,o.r,A.v(o).c),u=n.$ti.c;n.q();){t=n.d
if(t==null)t=u.a(t)
q.push(C.e.ga7(d.qX(C.f.aS(t,"b:")?new A.fY("",C.f.b5(t,2),r):new A.fY("",r,C.f.b5(t,2))).split(" \u203a ")))}n=C.e.ga7(s.gn3())
u=A.a([],x.p)
for(t=p.length,m=0;m<p.length;p.length===t||(0,A.G)(p),++m)u.push(new A.f2(new B.cGN(s,d,p[m]),r))
u.push(new B.W0("Nova sec\xe7\xe3o",new B.cGO(s),0,!1,r))
q=q.length===0?"Guardar":"Guardar, "+B.dfj(q)
p=o.a===0?r:new B.cGP(s)
return new B.mw(new B.o6("Sec\xe7\xe3o","Onde o extra aparece aos clientes. Escolhe a sec\xe7\xe3o toda ou s\xf3 uma parte. Toca na seta para ver as partes.",r,"Editar sec\xe7\xf5es",new B.cGQ(s),r),u,new B.mJ(q,p,!1,52,!0,r),n,r)},
a6x(d,e,f,g,h,i,j,k,l){var w,v,u=this,t=null,s=C.e.ga7(u.gn3()),r=u.gWz()?t:u.gM3(),q=u.z,p=C.e.ga7(q)
q=u.ay&&C.f.C(C.e.ga7(q).a.a).length===0?"Escreve o nome.":t
w=x.p
q=A.a([new B.lb(d,8,8,t),E.hN(!0,p,q,h,t,t,40,new B.cGG(u),t)],w)
if(i!=null)q.push(A.f(i,t,t,t,t,t,C.bA,t,t))
p=A.a([],w)
if(e!=null){v=f==null?"Apagar":f
C.e.n(p,A.a([A.S(B.ask(v,u.ax?t:e),1),C.a0],w))}p.push(A.S(new B.mJ(g,u.ax?t:new B.cGH(u,j),!1,52,!0,t),1))
return new B.mw(new B.o6(l,k,r,t,t,t),q,A.y(p,C.r,t,C.h,C.i,0,t),s,t)},
bdm(d,e,f,g,h,i,j){return this.a6x(d,null,null,e,f,g,h,i,j)},
bdl(d,e,f,g,h,i){return this.a6x(d,null,null,e,f,null,g,h,i)},
bdn(d,e,f,g,h,i,j,k){return this.a6x(d,e,f,g,h,null,i,j,k)},
Ar(){var w=0,v=A.m(x.H),u=this,t
var $async$Ar=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(u.gWz()){t=u.c
if(t!=null)A.ag(t,!1).b9()}else u.We()
return A.k(null,v)}})
return A.l($async$Ar,v)},
amN(d){var w,v,u,t,s,r,q,p=this,o=null,n=new B.cGo(p,d),m=C.e.ga7(p.gn3()),l=p.gM3(),k=A.a([D.bKB],x.p)
for(w=0;w<3;++w){v={}
u=C.pi[w]
v.a=v.b=null
v.b=u.a
v.a=u.b
k.push(new A.f2(new B.cGm(v,d,n),o))}for(v=d.gNH(),u=v.length,w=0;w<v.length;v.length===u||(0,A.G)(v),++w){t=v[w]
s="g:"+t.a
r=p.DC(d,s)
if(r===0)r="Ainda sem extras"
else{q=r===1?"extra":"extras"
q=""+r+" "+q
r=q}k.push(n.$4$fixed$key$meta$title(!1,s,r,t.f))}k.push(C.aB)
k.push(new B.ng("+ Nova sec\xe7\xe3o",new B.cGn(p),44,!0,o))
k.push(C.O)
k.push(D.cjb)
return new B.mw(new B.o6("Editar sec\xe7\xf5es","Desliza para a esquerda para editar ou apagar, ou toca na sec\xe7\xe3o. Entradas, Bebidas e Sobremesas ficam sempre (s\xf3 o l\xe1pis).",l,o,o,o),k,new B.mJ("Feito",l,!1,52,!0,o),m,o)},
b1T(a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=C.f.aS(a1,"b:"),g=j.Vg(a0,a1),f=a0.qX(B.a0Q(a1)),e=h?i:a0.hJ(C.f.b5(a1,2)),d=!h
if(d&&e==null)return j.amN(a0)
w=C.e.ga7(j.gn3())
v=h?f:e.f
u=h?"Fica sempre. O nome n\xe3o muda; as partes, sim.":"Muda o nome, as partes ou apaga a sec\xe7\xe3o."
t=j.gWz()?i:j.gM3()
s=x.p
r=A.a([],s)
if(d){q=j.z
p=C.e.ga7(q)
q=j.ay&&C.f.C(C.e.ga7(q).a.a).length===0?"Escreve o nome.":i
C.e.n(r,A.a([D.bKz,E.hN(!1,p,q,i,i,i,40,new B.cGw(j),i)],s))}r.push(D.bKy)
for(q=g.length,o=0;o<g.length;g.length===q||(0,A.G)(g),++o){n=g[o]
p=n.f
m=A.f(p,i,i,i,i,i,C.Q,i,i)
l=j.DC(a0,"g:"+n.a)
if(l===0)l="Ainda sem extras"
else{k=l===1?"extra":"extras"
k=""+l+" "+k
l=k}r.push(new F.wM(new A.ew(A.t(i,A.y(A.a([new A.b3(1,C.ad,A.u(A.a([m,A.f(l,i,i,i,i,i,C.bA,i,i)],s),C.A,i,C.h,C.i),i),H.lq],s),C.r,i,C.h,C.i,0,i),C.m,i,i,C.i2,i,i,i,C.bM,i,i,i),new B.cGx(j,n),p,i),new B.cGy(j,n),new B.cGz(j,a0,a1,n),i))}r.push(new B.W0("Nova parte",new B.cGA(j,a1),0,!1,i))
if(g.length===0)q="As partes arrumam a sec\xe7\xe3o (p.ex. Vinhos, Cervejas)."
else q="Desliza uma parte para a editar ou apagar. Ao apagar, os extras dela ficam em "+(h?f:e.f)+"."
r.push(A.f(q,i,i,i,i,i,C.bA,i,i))
q=A.a([],s)
if(d)C.e.n(q,A.a([A.S(B.ask("Apagar sec\xe7\xe3o",j.ax?i:new B.cGB(j,a0,e)),1),C.a0],s))
q.push(A.S(new B.mJ("Guardar",j.ax?i:new B.cGC(j,h,e),!1,52,!0,i),1))
return new B.mw(new B.o6(v,u,t,i,i,i),r,A.y(q,C.r,i,C.h,C.i,0,i),w,i)},
ajL(d,e,f,g){return this.ajK(new B.cGd(this,f,e,g),y.h,A.a([new A.Q("Extras desta parte","Ficam em "+d.qX(B.a0Q(e)))],x.L),"Apagar "+f.f+"?")},
aWv(d,e,f){return this.ajL(d,e,f,1)},
Ry(d,e){return this.aWw(d,e)},
aWw(d,e){var w=0,v=A.m(x.H),u,t=this,s
var $async$Ry=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:s=d.hJ(e)
if(s==null){w=1
break}if(t.DC(d,"g:"+e)>0){t.As("delete:"+e)
w=1
break}t.aWt(new B.cGf(t,d,e,C.f.aS(C.e.ga7(t.gn3()),"edit:")),y.h,"Apagar "+s.f+"?")
case 1:return A.k(u,v)}})
return A.l($async$Ry,v)},
DJ(d,e,f){return this.b0d(d,e,f)},
b0d(d,e,f){var w=0,v=A.m(x.H),u,t,s,r,q,p,o
var $async$DJ=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:u=d.aEV(e),t=u.length,s=f!=null,r=0
case 2:if(!(r<u.length)){w=4
break}q=u[r]
p=s&&C.f.aS(f,"g:")?C.f.b5(f,2):null
o=s&&C.f.aS(f,"b:")?C.f.b5(f,2):null
w=5
return A.d(B.DK(q.a,p,o),$async$DJ)
case 5:case 3:u.length===t||(0,A.G)(u),++r
w=2
break
case 4:u=s&&C.f.aS(f,"g:")?C.f.b5(f,2):null
w=6
return A.d(B.DK(e,u,s&&C.f.aS(f,"b:")?C.f.b5(f,2):null),$async$DJ)
case 6:return A.k(null,v)}})
return A.l($async$DJ,v)},
b0b(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=d.hJ(e),i=A.a([],x.s)
for(w=0;w<3;++w)i.push("b:"+C.pi[w].a)
for(v=d.gNH(),u=v.length,w=0;w<v.length;v.length===u||(0,A.G)(v),++w){t=v[w].a
if(t!==e)i.push("g:"+t)}v=C.e.ga7(l.gn3())
u=j==null?k:j.f
if(u==null)u="a sec\xe7\xe3o"
t=l.DC(d,"g:"+e)
if(t===0)t="Ainda sem extras"
else{s=t===1?"extra":"extras"
s=""+t+" "+s
t=s}s=l.gM3()
r=x.p
q=A.a([D.bKt],r)
for(p=i.length,w=0;w<i.length;i.length===p||(0,A.G)(i),++w){o=i[w]
n=C.f.aS(o,"b:")
m=d.qX(n?new A.fY("",C.f.b5(o,2),k):new A.fY("",k,C.f.b5(o,2)))
q.push(new A.ew(A.t(k,A.y(A.a([new A.b3(1,C.ad,A.f(d.qX(n?new A.fY("",C.f.b5(o,2),k):new A.fY("",k,C.f.b5(o,2))),k,k,k,k,k,C.Q,k,k),k),new B.a2z(l.at===o,k)],r),C.r,k,C.h,C.i,0,k),C.m,k,k,C.i2,k,k,k,C.iK,k,k,k),new B.cGk(l,o),m,k))}i=A.S(new B.ng("Manter",s,52,!0,k),1)
return new B.mw(new B.o6("Apagar "+u+"?","Tem "+t.toLowerCase()+". Escolhe para que sec\xe7\xe3o passam. N\xe3o d\xe1 para voltar atr\xe1s.",s,k,k,k),q,A.y(A.a([i,C.a0,A.S(new B.mJ("Apagar",l.at==null||l.ax?k:new B.cGl(l,d,e),!0,52,!0,k),1)],r),C.r,k,C.h,C.i,0,k),v,k)},
bnw(d){var w,v,u,t,s,r,q,p=null,o=d.a,n=o[3],m=o[1],l=this.gM3(),k=x.p,j=A.a([],k)
if(o[2].length!==0){w=A.V(6)
v=A.a([],k)
for(u=A.ch(o[2],0,x._),t=J.a9(u.a),s=u.b,u=new A.aN(t,s,A.v(u).i("aN<1>"));u.q();){r=u.c
r=r>=0?new A.Q(s+r,t.gB(t)):A.ad(A.bk())
q=r.b
r=r.a===o[2].length-1?p:D.M7
v.push(A.t(p,A.y(A.a([new A.b3(1,C.ad,A.f(q.a,p,p,p,p,p,C.cM,p,p),p),C.a0,new A.cD(1,C.aQ,A.f(q.b,p,p,p,p,p,C.bn,C.cL,p),p)],k),C.r,p,C.h,C.i,0,p),C.m,p,p,new A.J(p,p,r,p,p,p,C.y),p,p,p,C.iK,p,p,p))}j.push(A.t(p,A.u(v,C.r,p,C.h,C.i),C.m,p,p,new A.J(C.ab,p,p,w,p,p,C.y),p,p,p,C.ch,p,p,p))}w=A.S(new B.ng("Manter",l,52,!0,p),1)
return new B.mw(new B.o6(n,m,l,p,p,p),j,A.y(A.a([w,C.a0,A.S(new B.mJ("Apagar",this.ax?p:o[0],!0,52,!0,p),1)],k),C.r,p,C.h,C.i,0,p),p,p)},
t(d){var w,v,u,t,s,r=this,q="Nome da parte",p="Ex.: Vinhos",o=r.gO().E($.xr(),x.O),n=o.gu(o)
if(n==null)return D.c1K
if(!r.Q){r.Q=!0
if(C.f.aS(r.a.e,"edit:g:")){o=C.e.gI(r.z)
w=n.hJ(C.f.b5(r.a.e,7))
w=w==null?null:w.f
o.sbp(0,w==null?"":w)}}v=C.e.ga7(r.gn3())
if(v==="confirm"&&r.as!=null){o=r.as
o.toString
return r.bnw(o)}if(v==="pick")return r.a7l(n)
if(v==="editAll")return r.amN(n)
if(C.f.aS(v,"edit:"))return r.b1T(n,C.f.b5(v,5))
if(C.f.aS(v,"delete:"))return r.b0b(n,C.f.b5(v,7))
if(v==="newSection")return r.bdm("Nome da sec\xe7\xe3o","Criar sec\xe7\xe3o","Ex.: Petiscos para partilhar","Podes mudar o nome ou apagar a sec\xe7\xe3o em \xabMenus e pre\xe7os\xbb.",new B.cGZ(r,n),"Junta-se \xe0s Entradas, Bebidas e Sobremesas. Os clientes veem-na nos extras.","Nova sec\xe7\xe3o")
if(C.f.aS(v,"newPart:")){u=C.f.b5(v,8)
return r.bdl(q,"Criar parte",p,new B.cH_(r,u,n),"Dentro de "+n.qX(B.a0Q(u))+". Arruma os extras (p.ex. Vinhos, Cervejas).","Nova parte")}if(C.f.aS(v,"editPart:")){t=n.hJ(C.f.b5(v,9))
if(t==null)return r.a7l(n)
o=t.d
s=o!=null?"b:"+o:"g:"+A.n(t.e)
o=t.f
return r.bdn(q,new B.cH0(r,n,s,t),"Apagar parte","Guardar",p,new B.cH1(r,t),"Parte de "+n.qX(B.a0Q(s))+".",o)}return r.a7l(n)}}
B.Gg.prototype={
R(){return new B.ai8(A.aM(x.N))}}
B.ai8.prototype={
uP(d){return this.bt6(d)},
bt6(d){var w=0,v=A.m(x.H),u=1,t=[],s=[],r=this,q,p,o
var $async$uP=A.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:r.m(new B.cq4(r))
u=3
w=6
return A.d(d.$0(),$async$uP)
case 6:q=r.gO()
q.a9($.DT())
w=7
return A.d(q.Y(0,$.ts().gaW(),x.r).op(),$async$uP)
case 7:s.push(5)
w=4
break
case 3:u=2
o=t.pop()
q=r.c
if(q!=null)q.T(x.q).f.a2(C.nn)
s.push(5)
w=4
break
case 2:s=[1]
case 4:u=1
if(r.c!=null)r.m(new B.cq5(r))
w=s.pop()
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$uP,v)},
auM(d){return this.uP(new B.cq3(d))},
bmK(d,e){return this.uP(new B.cq_(d,e))},
DP(d,e){return this.b1P(d,e)},
b1P(d,e){var w=0,v=A.m(x.H),u=this,t
var $async$DP=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.d(B.cZL(t,d,e),$async$DP)
case 2:if(g&&u.c!=null)u.gO().a9($.DT())
return A.k(null,v)}})
return A.l($async$DP,v)},
Jg(d){return this.b0a(d)},
b0a(d){var w=0,v=A.m(x.H),u=this,t
var $async$Jg=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=4
return A.d(B.IQ(t,y.a,D.Yt,"Apagar o "+d.c+"?"),$async$Jg)
case 4:w=f?2:3
break
case 2:w=5
return A.d(u.uP(new B.cpV(d)),$async$Jg)
case 5:case 3:return A.k(null,v)}})
return A.l($async$Jg,v)},
Jp(d,e){return this.b1G(d,e)},
amO(d){return this.Jp(d,null)},
b1F(d){return this.Jp(null,d)},
b1G(d,e){var w=0,v=A.m(x.H),u=this,t
var $async$Jp=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.d(B.aYW(t,u.gO(),d,e),$async$Jp)
case 2:return A.k(null,v)}})
return A.l($async$Jp,v)},
Jf(d){return this.b09(d)},
b09(d){var w=0,v=A.m(x.H),u,t=this,s
var $async$Jf=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=3
return A.d(B.IQ(s,y.a,D.XL,"Apagar "+d.c+"?"),$async$Jf)
case 3:if(!f){w=1
break}w=4
return A.d(t.uP(new B.cpU(d)),$async$Jf)
case 4:t.gO().a9($.aps())
case 1:return A.k(u,v)}})
return A.l($async$Jf,v)},
EI(d){return this.b0c(d)},
b0c(d){var w=0,v=A.m(x.H),u,t=this,s
var $async$EI=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=d.gl3().length!==0?3:4
break
case 3:s=t.c
s.toString
w=5
return A.d(B.dxF(s,null,d.b.a),$async$EI)
case 5:w=1
break
case 4:s=t.c
s.toString
w=6
return A.d(B.IQ(s,y.h,G.hf,"Apagar "+d.c+"?"),$async$EI)
case 6:if(!f){w=1
break}w=7
return A.d(t.uP(new B.cpW(d)),$async$EI)
case 7:t.gO().a9($.d9B())
case 1:return A.k(u,v)}})
return A.l($async$EI,v)},
akw(d,e){return e>1?new B.a2V(!this.x.v(0,d),new B.cpT(this,d),null):C.ac},
aso(d){var w,v,u,t,s=this,r=null,q=B.RI(d.e),p=d.f==="person"?" p/ pessoa":""
if(d.as==null){w=s.gO()
v=$.xr()
u=x.O
t=w.Y(0,v,u)
t=t.gu(t)
if(t==null)w=r
else{w=w.Y(0,v,u)
w=t.Ox(w.gu(w).Ha(d.a))}w=w===!0}else w=!1
w=w?"Escolher o tipo de bebida":r
v=s.w?r:new B.cpX(s,d)
return new F.wM(B.dqX(!1,v,d.y,q+p,40,r,d.c,r,w),new B.cpY(s,d),new B.cpZ(s,d),r)},
bnv(d){var w,v,u,t,s,r,q,p=this,o=null,n=d.a,m=n!=null,l=m?"b:"+n:"g:"+d.b.a,k=d.gl3()
n=p.x.v(0,l)
m=m?o:new B.cq0(p,d)
w=d.c
v=k.length
u=A.S(new B.lb(w+" ("+v+")",0,0,o),1)
t=p.w?o:new B.cq1(p,l)
s=x.p
m=A.a([C.bp,new F.wM(A.t(o,A.y(A.a([u,new B.ng("+ Juntar",t,32,!1,o),p.akw(l,v)],s),C.r,o,C.h,C.i,0,o),C.m,C.u,o,o,o,o,o,o,o,o,o),new B.cq2(p,d),m,o)],s)
if(k.length===0)m.push(new A.H(C.dd,A.f("Ainda sem "+w.toLowerCase()+".",o,o,o,o,o,C.bA,o,o),o))
if(!n){n=A.a([],s)
for(w=d.d,v=w.length,r=0;r<w.length;w.length===v||(0,A.G)(w),++r)n.push(p.aso(w[r]))
for(w=d.e,v=w.length,r=0;r<w.length;w.length===v||(0,A.G)(w),++r){u=w[r]
q=u.b
t=J.a6(q)
if(t.gbG(q)){u=A.a([new A.H(D.atU,A.f(u.a.f,o,o,o,o,o,C.eu,o,o),o)],s)
for(t=t.gW(q);t.q();)u.push(p.aso(t.gB(t)))
C.e.n(n,u)}}C.e.n(m,n)}return m},
t(d){var w,v,u,t=null,s=this.gO().E($.DT(),x.W),r=$.M().b
r===$&&A.b()
r=r.gbe().e.a
r=r==null?t:r.r
w=r==null?t:r.a
v=A.ix(s,new B.cqf(this,d),new B.cqg(this),new B.cqh(),!1,!0,!1)
r=x.p
u=A.a([C.dr,D.aKd,C.bd],r)
C.e.n(u,v)
r=A.a([A.jw(C.dl,160,u,t,!0,!1)],r)
if(w!=null)r.push(new A.uG(A.wo("Ver como os clientes",new B.cqi(d,w),!0),"As mudan\xe7as aparecem logo na tua p\xe1gina",t))
return A.cu(t,C.cG,A.bb(C.aj,r,C.x,C.ao,t),!0,t)}}
B.aGc.prototype={
t(d){var w=null
return new A.H(D.au1,A.f("Quanto pode custar".toUpperCase(),w,w,w,w,w,C.Q,w,w),w)}}
B.ahf.prototype={
t(d){var w,v,u,t=null,s=this.e
if(s==null)s=new B.ch3()
w=this.d
v=w?C.P:C.ab
u=A.V(6)
return A.ap(A.t(C.E,A.f(this.c,t,t,t,t,t,A.aF(t,t,w?C.u:C.z,t,t,t,t,t,t,t,t,14,t,t,C.C,t,t,!0,t,t,t,t,t,t,t,t),t,t),C.m,t,t,new A.J(v,t,t,u,t,t,C.y),t,38,t,t,t,t,t),s,t)}}
B.Zr.prototype={
t(d){var w,v,u,t,s,r=this,q=null,p=r.y
if(p==null)p=new B.cdf()
w=r.x?q:C.dj
v=x.p
u=A.a([A.f(r.e,q,1,C.M,q,q,C.Q,q,q)],v)
t=r.f
if(t!=null&&C.f.C(t).length!==0)C.e.n(u,A.a([C.an,A.f(t,q,2,C.M,q,q,C.bA,q,q)],v))
t=r.z
if(t!=null){s=A.V(4)
C.e.n(u,A.a([C.ak,A.t(q,A.f(t,q,q,q,q,q,D.cbj,q,q),C.m,q,q,new A.J(C.l0,q,q,s,q,q,C.y),q,q,q,C.lb,q,q,q)],v))}u=A.S(A.y(A.a([new A.H(C.jm,new B.UO(r.c,r.d,q),q),C.a0,A.S(A.u(u,C.A,q,C.h,C.i),1)],v),C.A,q,C.h,C.i,0,q),1)
t=A.a([A.f(r.r,q,q,q,q,q,C.Q,q,q)],v)
s=r.w
if(s!=null)t.push(A.f(s,q,q,q,q,q,C.bA,q,q))
return A.ap(A.t(q,A.y(A.a([u,C.a7,A.u(t,C.cf,q,C.h,C.i),C.cb,C.dT],v),C.r,q,C.h,C.i,0,q),C.m,q,q,new A.J(C.u,q,w,q,q,q,C.y),q,q,q,C.bM,q,q,q),p,q)}}
B.adH.prototype={
R(){return new B.aG2()},
bFX(d,e){return this.f.$2(d,e)}}
B.aG2.prototype={
ga78(){var w,v,u=this,t=u.d
if(t===$){w=u.a.c
w=w==null?"":C.j.a6(w,0)
v=$.ac()
u.d!==$&&A.aQ()
t=u.d=new A.aK(new A.bO(w,C.aL,C.aE),v)}return t},
ga77(){var w,v=this.e
if(v===$){w=this.a.d
if(w==null)w=""
v=this.e=new A.aK(new A.bO(w,C.aL,C.aE),$.ac())}return v},
p(){var w=this.ga78(),v=$.ac()
w.U$=v
w.X$=0
w=this.ga77()
w.U$=v
w.X$=0
this.a8()},
t(d){var w=this,v=null,u=A.ct(v,C.ae,!1,v,!0,C.x,v,A.cw(),w.ga77(),v,v,v,v,v,2,D.aIg,C.a3,!0,v,!0,v,!1,v,C.aF,v,v,v,v,v,v,80,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.ar,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.aC,v,C.b2,v,v,v,v),t=A.S(A.ct(v,C.ae,!1,v,!0,C.x,v,A.cw(),w.ga78(),v,v,v,v,v,2,D.aIw,C.a3,!0,v,!0,v,!1,v,C.aF,v,v,v,v,C.fc,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.ar,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.aC,v,C.b2,v,v,v,v),1),s=x.p
return A.u(A.a([u,C.O,A.y(A.a([t,C.a0,new A.H(C.dd,new A.ao(A.bF(C.dx,w.a.e?v:new B.bMY(w,d),v),v),v)],s),C.A,v,C.h,C.i,0,v)],s),C.B,v,C.h,C.i)}}
B.afx.prototype={
R(){return new B.aJI()}}
B.aJI.prototype={
Vc(d){return this.bo6(d)},
bo6(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Vc=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=$.M()
n=o.b
n===$&&A.b()
n=n.gbe().e.a
n=n==null?null:n.r
q=n==null?null:n.a
if(q==null){w=1
break}r.m(new B.c1k(r,d))
t=4
n=x.z
w=7
return A.d(o.b.S("partner_profiles").bd(0,A.U(["final_payment_days",d],n,n)).V("id",q),$async$Vc)
case 7:t=2
w=6
break
case 4:t=3
m=s.pop()
o=r.c
if(o==null){w=1
break}o.T(x.q).f.a2(C.nn)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Vc,v)},
t(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.gO().E($.dAV(),x.n),l=m.gu(m)
if(l==null&&o.w==null)return C.ac
w=o.w
if(w==null){l.toString
w=l}m=new B.c1l(o)
v=A.V(22)
u=A.aO(C.b9,C.K,1)
t=m.$3(C.hL,"Menos um dia",w>1?w-1:n)
s=""+w
r=w===1
q=r?"dia":"dias"
q=A.ay(A.f(s+" "+q,n,n,n,n,n,C.Q,C.a4,n),n,72)
p=x.p
m=A.y(A.a([D.aBS,t,q,m.$3(C.cX,"Mais um dia",w<14?w+1:n)],p),C.r,n,C.h,C.i,0,n)
t=r?"dia (24 h)":"dias"
return A.t(n,A.u(A.a([m,C.av,A.f("O cliente paga o resto (ou o valor todo, se n\xe3o houver sinal) at\xe9 "+s+" "+t+" antes do evento \u2014 14 por defeito. O pagamento abre 6 dias antes desse prazo e, sem pagamento, a reserva \xe9 cancelada. O sinal paga-se at\xe9 30 dias antes e n\xe3o se ajusta.",n,n,n,n,n,C.c_,n,n)],p),C.B,n,C.h,C.i),C.m,n,n,new A.J(C.u,n,u,v,n,n,C.y),n,n,n,C.bo,n,n,n)}}
B.a5H.prototype={
R(){return new B.agI()},
tm(d){return this.d.$1(d)}}
B.agI.prototype={
Ld(){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$Ld=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(q.d){w=1
break}w=3
return A.d(new A.m5().pE(C.fw),$async$Ld)
case 3:p=e
if(p==null||q.c==null){w=1
break}q.m(new B.cdc(q))
t=5
w=8
return A.d(B.aZI(p),$async$Ld)
case 8:o=e
if(q.c!=null)q.a.tm(o)
r.push(7)
w=6
break
case 5:t=4
l=s.pop()
m=q.c
if(m!=null)m.T(x.q).f.a2(D.c3R)
r.push(7)
w=6
break
case 4:r=[2]
case 6:t=2
if(q.c!=null)q.m(new B.cdd(q))
w=r.pop()
break
case 7:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Ld,v)},
t(d){var w,v,u,t=this,s=null,r=t.a,q=r.c
if(t.d)w=D.alz
else w=q==null?D.aGR:A.fK(q,s,C.b5,s,s,s,s)
w=A.ap(A.t(s,w,C.m,C.ab,s,s,s,88,s,s,s,s,88),t.gbhH(),s)
v=r.f
v=A.f(v,s,s,s,s,s,C.Q,s,s)
r=r.r
u=x.p
r=A.a([v,C.an,A.f(r==null?"Opcional. Aparece ao lado do nome na tua p\xe1gina.":r,s,s,s,s,s,C.G,s,s)],u)
if(q!=null)C.e.n(r,A.a([C.av,A.ap(D.cpm,new B.cde(t),s)],u))
return A.y(A.a([w,C.dv,A.S(A.u(r,C.A,s,C.h,C.i),1)],u),C.r,s,C.h,C.i,0,s)}}
B.Mw.prototype={
t(d){return D.bKV}}
B.Mv.prototype={
b3(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=new B.bqr(d),f=e.E($.DT(),x.W)
f=f.gu(f)
w=f==null?h:f.b
if(w==null)w=C.mQ
f=e.E($.xr(),x.O)
v=f.gu(f)
u=w.length===0?h:C.e.gI(w)
f=x.p
t=A.a([C.dr,D.aKm],f)
if(u!=null){s=A.aO(C.b9,C.K,1)
r=A.V(6)
q=u.as
p=u.c
o=C.e.a_(u.w,", ")
n=B.RI(u.e)
switch(u.y){case"person":m="por pessoa"
break
case"unit":m="por pe\xe7a"
break
default:m=h
break}C.e.n(t,A.a([C.Y,A.t(h,B.dqX(!0,h,q,n,52,o,p,m,h),C.m,h,h,new A.J(h,h,s,r,h,h,C.y),h,h,h,C.dD,h,h,h),C.av,D.cfs],f))}if(v!=null)for(s=v.a1F(),r=s.length,l=0;l<s.length;s.length===r||(0,A.G)(s),++l){k=s[l]
q=k.c
p=A.a([C.hn,A.y(A.a([new A.b3(1,C.ad,new B.lb(q+" ("+k.gl3().length+")",0,0,h),h),new B.ng("+ Juntar",new B.bqo(d,e,k),32,!1,h)],f),C.r,h,C.h,C.i,0,h)],f)
if(k.gl3().length===0)p.push(A.t(h,A.f("Ainda sem "+q.toLowerCase(),h,h,h,h,h,C.bA,h,h),C.m,h,h,C.d0,h,h,h,C.bM,h,h,h))
for(q=k.gl3(),o=q.length,j=0;j<q.length;q.length===o||(0,A.G)(q),++j){i=q[j]
n=i.e
n=Math.abs(n-C.j.dq(n))<0.005?A.ar(n,!1):A.ar(n,!0)
p.push(new B.Zr(i.y,40,i.c,h,n,h,!1,new B.bqp(d,e,i),h,h))}t.push(A.u(p,C.B,h,C.h,C.i))}t.push(C.bp)
t.push(new B.ng("+ Nova sec\xe7\xe3o",new B.bqq(d),44,!0,h))
t.push(C.O)
t.push(D.acJ)
return A.cu(h,C.cG,A.bb(C.aj,A.a([A.jw(C.dl,190,t,h,!0,!1),new A.uG(A.u(A.a([A.wo("Continuar",g,!1),C.ag,A.ap(D.bPf,g,"Saltar, junto depois")],f),C.B,h,C.h,C.I),h,h)],f),C.x,C.ao,h),!0,h)}}
B.FY.prototype={}
var z=a.updateTypes(["F<~>()","Dq(L)","K3(L)","~()","F<yU>(ak)","F<r<pW>>(ak)","F<r<yy>>(ak)","T(T,xX)","PX(L)","B(pW)","KG(L)","Pp(L)","Q5(L)","PU(L)","KH(L)","FK(L)","mw(L)","F<~>(T?,c)","r<e>(yU)","pW(a4<c,@>)","yy(a4<c,@>)","fJ(a4<c,@>)","B(c)"])
B.d7X.prototype={
$1(d){return C.e.bM(d,new B.d7Y(this.a))},
$S:1440}
B.d7Y.prototype={
$1(d){var w=A.b5("(^|[^a-z\xe0-\xfa])"+d,!0,!1,!1)
return w.b.test(this.a)},
$S:7}
B.d0s.prototype={
$1(d){return this.aKm(d)},
aKm(d){var w=0,v=A.m(x.K),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$$1=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=A.of(d)
l=null
t=4
r=$.M().b
r===$&&A.b()
w=7
return A.d(r.S("partner_profiles").ai(0,"pricing_mode, average_quote_price, reference_note").V("id",m).e3(0),$async$$1)
case 7:l=f
t=2
w=6
break
case 4:t=3
k=s.pop()
w=A.af(k) instanceof A.cK?8:10
break
case 8:r=$.M().b
r===$&&A.b()
w=11
return A.d(r.S("partner_profiles").ai(0,"pricing_mode, average_quote_price").V("id",m).e3(0),$async$$1)
case 11:l=f
w=9
break
case 10:throw k
case 9:w=6
break
case 3:w=2
break
case 6:r=$.M().b
r===$&&A.b()
r=r.S("partner_service_packages").cd(0).V("partner_id",m)
w=12
return A.d(A.kj(r.jY(r.kt("archived_at","is.null")),r.$ti.c).ck(0,"position",!0),$async$$1)
case 12:p=f
r=A.a0(J.h(l,"pricing_mode"))
o=J.db(p,B.e1Z(),x.a3).bk(0)
n=A.az(J.h(l,"average_quote_price"))
if(n==null)n=null
u=new B.yU(r,o,n,A.x(J.h(l,"reference_note")))
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$1,v)},
$S:z+4}
B.d6h.prototype={
$1(d){return this.aKS(d)},
aKS(d){var w=0,v=A.m(x.H),u,t=this,s
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=$.M().b
s===$&&A.b()
w=3
return A.d(s.S("partner_profiles").bd(0,d).V("id",t.a),$async$$1)
case 3:u=f
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:1441}
B.d0l.prototype={
$1(d){return this.aKg(d)},
aKg(d){var w=0,v=A.m(x.l),u,t=2,s=[],r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=A.of(d)
t=4
q=$.M().b
q===$&&A.b()
q=q.S("partner_service_extras").cd(0).V("partner_id",o)
w=7
return A.d(A.kj(q.jY(q.kt("archived_at","is.null")),q.$ti.c).ck(0,"position",!0),$async$$1)
case 7:r=f
q=J.db(r,A.dvR(),x.bt).bk(0)
u=q
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=C.ju
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$1,v)},
$S:1442}
B.d_V.prototype={
$1(d){return this.aJY(d)},
aJY(d){var w=0,v=A.m(x.Z),u,t,s
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=$.M().b
t===$&&A.b()
s=J
w=3
return A.d(t.S("partner_extra_groups").cd(0).V("partner_id",A.of(d)).ck(0,"position",!0).ck(0,"created_at",!0),$async$$1)
case 3:u=s.db(f,A.dvO(),x.v).bk(0)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:1443}
B.d_X.prototype={
$1(d){return this.aK_(d)},
aK_(d){var w=0,v=A.m(x.o),u,t,s,r,q,p
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.d(d.E($.aps().gbO(),x.c),$async$$1)
case 3:r=f
q=J.a6(r)
if(q.ga1(r)){u=C.lx
w=1
break}t=$.M().b
t===$&&A.b()
t=t.S("partner_extra_placements").cd(0)
s=[]
for(q=q.gW(r);q.q();)s.push(q.gB(q).a)
p=J
w=4
return A.d(t.dz("extra_id",s),$async$$1)
case 4:u=p.db(f,A.dvP(),x.F).bk(0)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:1444}
B.d0n.prototype={
$1(d){return this.aKi(d)},
aKi(d){var w=0,v=A.m(x.t),u,t,s,r,q,p,o
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.d(d.E($.DT().gbO(),x.P),$async$$1)
case 3:p=f.b
if(p.length===0){u=C.mR
w=1
break}t=$.M().b
t===$&&A.b()
t=t.S("partner_package_extra_links").cd(0)
s=[]
for(r=p.length,q=0;q<p.length;p.length===r||(0,A.G)(p),++q)s.push(p[q].a)
o=J
w=4
return A.d(t.dz("package_id",s).ck(0,"position",!0),$async$$1)
case 4:u=o.db(f,A.dvQ(),x.i).bk(0)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:1445}
B.d08.prototype={
$1(d){return this.aK8(d)},
aK8(d){var w=0,v=A.m(x.k),u,t,s
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=$.M().b
t===$&&A.b()
s=J
w=3
return A.d(t.S("partner_ingredients").cd(0).V("partner_id",A.of(d)).tp(0,"name"),$async$$1)
case 3:u=s.db(f,B.e19(),x.e).bk(0)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:z+5}
B.d09.prototype={
$1(d){return this.aK9(d)},
aK9(d){var w=0,v=A.m(x.Y),u,t,s
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=$.M().b
t===$&&A.b()
s=J
w=3
return A.d(t.S("partner_item_ingredients").cd(0).V("partner_id",A.of(d)).tp(0,"position"),$async$$1)
case 3:u=s.db(f,B.e1a(),x.h).bk(0)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:z+6}
B.d0a.prototype={
$1(d){return this.aKa(d)},
aKa(d){var w=0,v=A.m(x.U),u,t,s,r,q,p,o
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:p=$.M().b
p===$&&A.b()
t=A.P(x.N,x.cb)
o=J
w=3
return A.d(p.S("partner_item_targets").cd(0).V("partner_id",A.of(d)),$async$$1)
case 3:p=o.a9(f)
case 4:if(!p.q()){w=5
break}s=p.gB(p)
r=J.a6(s)
q=r.h(s,"package_id")
t.k(0,A.a0(q==null?r.h(s,"extra_id"):q),A.du(r.h(s,"target_margin")))
w=4
break
case 5:u=t
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:1446}
B.d_W.prototype={
$1(d){return this.aJZ(d)},
aJZ(d){var w=0,v=A.m(x.w),u,t,s,r
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=A
w=3
return A.d(d.E($.aps().gbO(),x.c),$async$$1)
case 3:s=f
w=4
return A.d(d.E($.d9B().gbO(),x.G),$async$$1)
case 4:r=f
w=5
return A.d(d.E($.d9C().gbO(),x.b),$async$$1)
case 5:u=new t.nM(s,r,f)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:1447}
B.d0O.prototype={
$1(d){return this.aKx(d)},
aKx(d){var w=0,v=A.m(x.N),u,t=2,s=[],r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
q=$.M().b
q===$&&A.b()
w=7
return A.d(q.S("partner_profiles").ai(0,"postal_code, region").V("id",A.of(d)).c0(),$async$$1)
case 7:r=f
q=r
q=A.x(q==null?null:J.h(q,"postal_code"))
p=r
q=B.e4f(q,A.x(p==null?null:J.h(p,"region")))
u=q
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u="continente"
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$1,v)},
$S:1448}
B.cVO.prototype={
$2(d,e){return d+e.c*e.e},
$S:z+7}
B.bTQ.prototype={
$1(d){var w,v=this.b
v=v==null?null:this.a.gui()[v]
w=this.a.a
return new B.PX(v,w.c,w.x,w.d,null)},
$S:z+8}
B.bTR.prototype={
$0(){var w,v,u,t,s,r,q,p,o=this,n=o.b
if(n.b){n=o.c
if(n!=null)C.e.eh(o.a.gui(),n)}else{n=n.a
if(n!=null){w=o.c
v=o.a
if(w==null)v.gui().push(n)
else v.gui()[w]=n
for(w=n.a,u=w!=null,t=n.c,s=n.d,n=n.b,r=0;q=v.gui(),r<q.length;++r){p=q[r]
if(u&&p.a===w)q[r]=new B.xX(p.a,n,t,s,p.e)}}}},
$S:0}
B.bTS.prototype={
$0(){return C.e.eh(this.a.gui(),this.b)},
$S:0}
B.bTW.prototype={
$0(){var w=this.a
return w.m(new B.bTV(w))},
$S:0}
B.bTV.prototype={
$0(){var w=this.a
return w.e=w.gxo()-5},
$S:0}
B.bTX.prototype={
$0(){var w=this.a
return w.m(new B.bTU(w))},
$S:0}
B.bTU.prototype={
$0(){var w=this.a
return w.e=w.gxo()+5},
$S:0}
B.bTY.prototype={
$0(){var w=this.a
return w.m(new B.bTT(w,this.b))},
$S:0}
B.bTT.prototype={
$0(){var w=this.a
w.r=w.f=this.b},
$S:0}
B.bU_.prototype={
$0(){return this.b.DB(this.a.a)},
$S:0}
B.bU0.prototype={
$0(){return this.b.S6(0,this.a.a)},
$S:0}
B.bTZ.prototype={
$0(){return this.b.DB(this.a.a)},
$S:0}
B.bU1.prototype={
$0(){return this.a.aZA()},
$S:0}
B.bU2.prototype={
$0(){var w=this.a
return A.ag(this.b,!1).ad(new B.as4(w.gui(),w.gxo(),w.r))},
$S:0}
B.caG.prototype={
$1(d){var w=this.a
return w.m(new B.caF(w,this.b))},
$S:3}
B.caF.prototype={
$0(){var w,v,u=this.a,t=u.gaqu()
if(t!=null&&!this.b){w=u.grp()
v=C.j.a6(t.c,2)
w.sbp(0,A.aV(v,".",","))
u.r=t.d}},
$S:0}
B.caH.prototype={
$1(d){return this.a.m(new B.caE())},
$S:3}
B.caE.prototype={
$0(){},
$S:0}
B.caI.prototype={
$1(d){var w=this.a
return w.m(new B.caD(w,d))},
$S:8}
B.caD.prototype={
$0(){return this.a.r=D.Yl[this.b]},
$S:0}
B.caJ.prototype={
$1(d){return this.a.m(new B.caC())},
$S:3}
B.caC.prototype={
$0(){},
$S:0}
B.caK.prototype={
$0(){return A.ag(this.a,!1).ad(D.bWJ)},
$S:0}
B.caL.prototype={
$0(){var w,v,u,t,s=this,r=s.a
r.m(new B.caB(r))
w=r.gS5()
if(C.f.C(w.a.a).length===0||s.b==null||s.c==null)return
v=r.gaqu()
u=A.ag(s.d,!1)
t=r.a.c
t=t==null?null:t.a
if(t==null)t=v==null?null:v.a
u.ad(new A.Q(new B.xX(t,C.f.C(w.a.a),s.b,r.gJ8(),s.c),!1))},
$S:0}
B.caB.prototype={
$0(){return this.a.w=!0},
$S:0}
B.d19.prototype={
$1(d){return d.a===this.a.a},
$S:z+9}
B.cZJ.prototype={
$1(d){return new B.KG(this.a,this.b,null)},
$S:z+10}
B.c00.prototype={
$0(){var w,v,u,t,s,r,q,p,o=this,n=o.a
n.Q=o.b.Ha(n.a.d.a)
s=x.x
w=A.a([],s)
for(r=o.c,q=J.bP(r),p=q.gW(r);p.q();){v=p.gB(p)
if(v.d===n.a.d.a&&v.c==="includes")J.b4(w,v)}n.as=w
u=A.a([],s)
for(w=q.gW(r);w.q();){t=w.gB(w)
if(t.d===n.a.d.a&&t.c==="group_includes")J.b4(u,t)}n.at=u
n.ax=B.duW(n.a.d.a,o.d,o.e,null)
w=J.h(o.f,n.a.d.a)
n.ay=w==null?70:w
n.CW=!0
n.cx=!1},
$S:0}
B.c01.prototype={
$0(){return this.a.cx=!0},
$S:0}
B.c02.prototype={
$1(d){var w=this.a,v=w.gJH(),u=C.f.C(v.a.a)
w=w.grs()
if(w==null)w=B.e3M(v.a.a)
v=this.b
return new B.Pp(u,w,C.l.aq(B.aZd(v,!0)),C.l.aq(B.aZd(v,!1)),null)},
$S:z+11}
B.c03.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.c06.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.c04.prototype={
$1(d){var w=this,v=w.b,u=v?"S\xf3 nos menus de grupo":"Vem inclu\xeddo em",t=v?"Os grupos com esses menus t\xeam-no inclu\xeddo. Os outros pagam \xe0 parte. Escolhe quanto vem inclu\xeddo.":"Nesses menus n\xe3o se paga \xe0 parte. Escolhe um ou mais e quanto vem inclu\xeddo.",s=w.a
s=v?s.at:s.as
return new B.Q5(u,t,w.c,w.d,v,s,null)},
$S:z+12}
B.c05.prototype={
$0(){var w=this.a,v=this.c
if(this.b)w.at=v
else w.as=v
return v},
$S:0}
B.c_Z.prototype={
$1(d){var w,v=this.a,u=B.a0P(v.gJI().a.a)
if(u==null)u=0
w=v.ga9p()
return B.djr(this.c,!0,this.b,v.ax,u,v.ay,w)},
$S:z+2}
B.c0_.prototype={
$0(){var w=this.a,v=this.b
w.ax=v.a
w.ay=v.b
w.ch=!0
v=v.c
if(v!=null)w.gJI().sbp(0,B.aYC(v))},
$S:0}
B.c_X.prototype={
$0(){return this.a.db=!0},
$S:0}
B.c_Y.prototype={
$0(){return this.a.db=!1},
$S:0}
B.c07.prototype={
$0(){return this.a.cy=!0},
$S:0}
B.c08.prototype={
$0(){return this.a.db=!0},
$S:0}
B.c09.prototype={
$0(){return this.a.db=!1},
$S:0}
B.c0d.prototype={
$1(d){var w=this.a
return w.m(new B.c0c(w,d))},
$S:99}
B.c0c.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.c0e.prototype={
$1(d){return this.a.m(new B.c0b())},
$S:3}
B.c0b.prototype={
$0(){},
$S:0}
B.c0f.prototype={
$1(d){return this.a.m(new B.c0a())},
$S:3}
B.c0a.prototype={
$0(){},
$S:0}
B.c0g.prototype={
$0(){return this.a.Lp(!1)},
$S:0}
B.c0h.prototype={
$1(d){return d.ax},
$S:64}
B.c0i.prototype={
$1(d){return d.ax},
$S:64}
B.c0j.prototype={
$0(){return this.a.Lp(!0)},
$S:0}
B.cgd.prototype={
$0(){var w=this.a
return w.m(new B.cgc(w,this.b))},
$S:0}
B.cgc.prototype={
$0(){var w=this.a,v=w.gun(),u=this.b.a
if(v.aB(0,u))w=v.L(0,u)
else{w=w.bcb(u)
v.k(0,u,w)}return w},
$S:0}
B.cge.prototype={
$1(d){var w=this.b
return w.m(new B.cgb(this.a,w,this.c,d))},
$S:8}
B.cgb.prototype={
$0(){var w=this,v=w.b,u=v.gun(),t=w.c.a,s=w.d===1,r=s?"open":"per_person"
if(s){s=w.a.a.w
if(s==null)s=2}else s=null
r=v.Uq(t,s,r)
u.k(0,t,r)
return r},
$S:0}
B.cgf.prototype={
$0(){var w=this.b
return w.m(new B.cga(this.a,w,this.c))},
$S:0}
B.cga.prototype={
$0(){var w=this.b,v=w.gun(),u=this.c.a,t=this.a.a.w
w=w.Uq(u,(t==null?2:t)-0.5,"open")
v.k(0,u,w)
return w},
$S:0}
B.cgg.prototype={
$0(){var w=this.b
return w.m(new B.cg9(this.a,w,this.c))},
$S:0}
B.cg9.prototype={
$0(){var w=this.b,v=w.gun(),u=this.c.a,t=this.a.a.w
w=w.Uq(u,(t==null?2:t)+0.5,"open")
v.k(0,u,w)
return w},
$S:0}
B.cgh.prototype={
$0(){var w=A.ag(this.b,!1),v=this.a.gun(),u=A.v(v).i("ca<2>")
v=A.Z(new A.ca(v,u),u.i("D.E"))
return w.ad(v)},
$S:0}
B.bWB.prototype={
$0(){var w=this.a
return w.m(new B.bWA(w,this.b))},
$S:0}
B.bWA.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.bWC.prototype={
$0(){return A.ag(this.b,!1).ad(this.a.gun())},
$S:0}
B.cYl.prototype={
$1(d){return d.a===this.a.d},
$S:39}
B.d79.prototype={
$1(d){var w=this
return new B.PU(w.a,w.b,w.c,w.d,w.e,w.f,w.r,null)},
$S:z+13}
B.ca6.prototype={
$0(){var w=this.a
w.gKz().push(this.b)
w.f.ij(0,C.iY)
w.r=!1},
$S:0}
B.cag.prototype={
$0(){var w=this.a
return w.m(new B.caf(w))},
$S:0}
B.caf.prototype={
$0(){return this.a.w=!1},
$S:0}
B.cai.prototype={
$0(){var w=this.a
return A.ag(this.b,!1).ad(new B.a5r(w.gKz(),w.gEj(),!0))},
$S:0}
B.cah.prototype={
$1(d){var w=this.a
return w.m(new B.cae(w,d))},
$S:339}
B.cae.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n=x.x,m=A.a([],n)
for(w=this.a,v=w.gEj(),u=v.length,t=this.b,s=0;s<v.length;v.length===u||(0,A.G)(v),++s){r=v[s]
q=r.d
p=r.e
if(q!=null)q="e:"+q
else q=p!=null?"b:"+p:"g:"+A.n(r.f)
if(t.v(0,q))m.push(r)}u=A.aM(x.N)
for(q=m.length,s=0;s<m.length;m.length===q||(0,A.G)(m),++s){r=m[s]
p=r.d
o=r.e
if(p!=null)p="e:"+p
else p=o!=null?"b:"+o:"g:"+A.n(r.f)
u.D(0,p)}C.e.ag(v)
C.e.n(v,m)
n=A.a([],n)
for(m=t.gW(t);m.q();){t=m.gB(m)
if(!u.v(0,t))n.push(B.cYk(t,w.a.w))}C.e.n(v,n)
w.w=!1},
$S:0}
B.cap.prototype={
$5$meta$name$onRemove$photo$showPhoto(d,e,f,g,h){var w=null,v=x.p,u=A.a([],v)
if(h)C.e.n(u,A.a([new B.UO(g,40,w),C.a0],v))
v=A.a([A.f(e,w,w,w,w,w,C.Q,w,w)],v)
if(d.length!==0)v.push(A.f(d,w,w,w,w,w,C.bA,w,w))
u.push(A.S(A.u(v,C.A,w,C.h,C.i),1))
u.push(A.ap(D.c1f,f,"Tirar "+e))
return A.t(w,A.y(u,C.r,w,C.h,C.i,0,w),C.m,w,w,C.d0,w,w,w,C.bM,w,w,w)},
$3$meta$name$onRemove(d,e,f){return this.$5$meta$name$onRemove$photo$showPhoto(d,e,f,null,!1)},
$S:1450}
B.caj.prototype={
$0(){var w=this.b
return w.m(new B.cad(this.a,w))},
$S:0}
B.cad.prototype={
$0(){return C.e.eh(this.b.gKz(),this.a.a)},
$S:0}
B.cak.prototype={
$1(d){var w=this.a,v=this.b,u=B.dvG(w.a.e,v),t=v.d==null,s=t?null:A.dy(J.dl(w.a.e.a,new B.cab(v))),r=s==null?null:s.y
return this.c.$5$meta$name$onRemove$photo$showPhoto(u.b,u.a,new B.cac(w,v),r,!t)},
$S:30}
B.cab.prototype={
$1(d){return d.a===this.a.d},
$S:39}
B.cac.prototype={
$0(){var w=this.a
return w.m(new B.ca7(w,this.b))},
$S:0}
B.ca7.prototype={
$0(){return C.e.L(this.a.gEj(),this.b)},
$S:0}
B.cal.prototype={
$1(d){return this.a.m(new B.caa())},
$S:3}
B.caa.prototype={
$0(){},
$S:0}
B.cam.prototype={
$0(){var w=this.a
return w.m(new B.ca9(w))},
$S:0}
B.ca9.prototype={
$0(){return this.a.w=!0},
$S:0}
B.can.prototype={
$0(){var w=this.a
return w.m(new B.ca8(w))},
$S:0}
B.ca8.prototype={
$0(){return this.a.r=!0},
$S:0}
B.cao.prototype={
$0(){var w=this.a,v=C.f.C(w.f.a.a),u=A.ag(this.b,!1),t=A.Z(w.gKz(),x.N)
if(v.length!==0)t.push(v)
u.ad(new B.a5r(t,w.gEj(),!1))},
$S:0}
B.c0k.prototype={
$0(){var w=this.a.gTX(),v=this.b
return w.v(0,v)?w.L(0,v):w.D(0,v)},
$S:0}
B.c0l.prototype={
$1(d){return C.f.aS(d,"e:")},
$S:7}
B.c0n.prototype={
$5$isSection$key$name$photo$price(d,e,f,g,h){var w=null,v=this.a,u=x.p,t=A.a([],u)
if(!d)C.e.n(t,A.a([new B.UO(g,40,w),C.a0],u))
t.push(A.S(A.f(f,w,w,w,w,w,C.Q,w,w),1))
if(h!=null)C.e.n(t,A.a([A.f(B.RI(h),w,w,w,w,w,C.Q,w,w),C.a0],u))
t.push(new B.JE(v.gTX().v(0,e),!1,w))
return A.ap(A.t(w,A.y(t,C.r,w,C.h,C.i,0,w),C.m,w,w,C.i2,w,w,w,C.bM,w,w,w),new B.c0o(v,e),f)},
$3$isSection$key$name(d,e,f){return this.$5$isSection$key$name$photo$price(d,e,f,null,null)},
$4$key$name$photo$price(d,e,f,g){return this.$5$isSection$key$name$photo$price(!1,d,e,f,g)},
$S:1451}
B.c0o.prototype={
$0(){return this.a.ba9(this.b)},
$S:0}
B.c0m.prototype={
$0(){var w=this.a,v=w.a
v.toString
return v.qS(w.gTX())},
$S:0}
B.cfw.prototype={
$0(){var w,v,u,t,s,r,q,p,o=this,n=o.a,m=x.x,l=A.a([],m)
for(r=o.b,q=J.bP(r),p=q.gW(r);p.q();){w=p.gB(p)
if(w.b===n.a.d.a&&w.c==="includes")J.b4(l,w)}n.ax=l
v=A.a([],m)
for(l=q.gW(r);l.q();){u=l.gB(l)
if(u.b===n.a.d.a&&u.c==="excludes")J.b4(v,u)}n.ay=v
t=A.a([],m)
for(l=q.gW(r);l.q();){s=l.gB(l)
if(s.b===n.a.d.a&&s.c==="group_includes")J.b4(t,s)}n.ch=t
n.db=B.duW(null,o.c,o.d,n.a.d.a)
l=J.h(o.e,n.a.d.a)
n.dx=l==null?75:l
n.fr=!0
n.fx=!1},
$S:0}
B.cfx.prototype={
$0(){return this.a.fx=!0},
$S:0}
B.cfu.prototype={
$0(){var w=this.a,v=this.c,u=v.a
v=v.b
if(this.b){w.at=u
w.ay=v}else{w.as=u
w.ax=v}},
$S:0}
B.cfv.prototype={
$0(){var w,v=this.b,u=this.a
u=v?u.ay:u.ax
w=B.dvF(null,this.c,null)
return u.push(B.cYk(w,v?"excludes":"includes"))},
$S:0}
B.cfr.prototype={
$1(d){var w,v,u,t,s,r,q=A.aM(x.N)
for(w=this.a.ch,v=w.length,u=0;u<w.length;w.length===v||(0,A.G)(w),++u){t=w[u]
s=t.d
r=t.e
if(s!=null)s="e:"+s
else s=r!=null?"b:"+r:"g:"+A.n(t.f)
q.D(0,s)}return B.dkq(!1,this.b,null,new B.cfp(d),new B.cfq(d),q,"Escolhe dos teus extras. Os grupos t\xeam-nos inclu\xeddos no menu.","Juntar ao menu de grupo")},
$S:z+14}
B.cfq.prototype={
$0(){return A.ag(this.a,!1).ad(D.c_E)},
$S:0}
B.cfp.prototype={
$1(d){return A.ag(this.a,!1).ad(d)},
$S:339}
B.cfs.prototype={
$0(){return this.a.ch.push(B.cYk(B.dvF(null,this.b,null),"group_includes"))},
$S:0}
B.cft.prototype={
$0(){var w,v,u,t,s,r,q,p,o=A.a([],x.x)
for(w=this.a,v=w.ch,u=v.length,t=this.b,s=0;s<v.length;v.length===u||(0,A.G)(v),++s){r=v[s]
q=r.d
p=r.e
if(q!=null)q="e:"+q
else q=p!=null?"b:"+p:"g:"+A.n(r.f)
if(t.v(0,q))o.push(r)}v=A.aM(x.N)
for(u=o.length,s=0;s<o.length;o.length===u||(0,A.G)(o),++s){r=o[s]
q=r.d
p=r.e
if(q!=null)q="e:"+q
else q=p!=null?"b:"+p:"g:"+A.n(r.f)
v.D(0,q)}o=A.Z(o,x.i)
for(u=t.gW(t);u.q();){t=u.gB(u)
if(!v.v(0,t))o.push(B.cYk(t,"group_includes"))}w.ch=o},
$S:0}
B.cfn.prototype={
$1(d){var w=this.a,v=w.UA(),u=w.ga6p(),t=w.ga6q()
return B.djr(this.b,!1,v,w.db,u,w.dx,t)},
$S:z+2}
B.cfo.prototype={
$0(){var w=this.a,v=this.b
w.db=v.a
w.dx=v.b
w.dy=!0
v=v.c
if(v!=null)w.gUE().sbp(0,B.aYC(v))},
$S:0}
B.cfl.prototype={
$0(){return this.a.go=!0},
$S:0}
B.cfm.prototype={
$0(){return this.a.go=!1},
$S:0}
B.cfA.prototype={
$0(){return this.a.fy=!0},
$S:0}
B.cfB.prototype={
$1(d){var w=null
return new A.fb(D.cgM,D.ciu,A.a([new A.ao(A.cY(D.ciJ,w,w,new B.cfy(d),w,w),w),new A.ao(A.bF(C.dx,new B.cfz(d),w),w)],x.p),w)},
$S:20}
B.cfy.prototype={
$0(){return A.ag(this.a,!1).ad(!1)},
$S:0}
B.cfz.prototype={
$0(){return A.ag(this.a,!1).ad(!0)},
$S:0}
B.cfC.prototype={
$0(){return this.a.go=!0},
$S:0}
B.cfD.prototype={
$0(){return this.a.go=!1},
$S:0}
B.cfM.prototype={
$1(d){var w=this.a
return w.m(new B.cfL(w,d))},
$S:99}
B.cfL.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.cfN.prototype={
$1(d){return this.a.m(new B.cfK())},
$S:3}
B.cfK.prototype={
$0(){},
$S:0}
B.cfO.prototype={
$1(d){return this.a.m(new B.cfJ())},
$S:3}
B.cfJ.prototype={
$0(){},
$S:0}
B.cfP.prototype={
$1(d){var w=this.a
return w.m(new B.cfI(w,d))},
$S:8}
B.cfI.prototype={
$0(){var w=this.b===1?"unit":"person"
return this.a.z=w},
$S:0}
B.cfQ.prototype={
$0(){return this.a.rt(!1)},
$S:0}
B.cfR.prototype={
$0(){return this.a.rt(!0)},
$S:0}
B.cfU.prototype={
$1(d){var w=this.a
return w.m(new B.cfF(w,d))},
$S:11}
B.cfF.prototype={
$0(){var w=this.a,v=this.b
w.CW=v
if(v)w.cy=!0},
$S:0}
B.cfV.prototype={
$0(){var w=this.a
return w.m(new B.cfE(w))},
$S:0}
B.cfE.prototype={
$0(){var w=this.a
return w.cy=!w.cy},
$S:0}
B.cfW.prototype={
$0(){return A.aa(this.a).ae("/partner-availability",null,x.X)},
$S:0}
B.cfS.prototype={
$1(d){var w=this.a
return w.m(new B.cfH(w,d))},
$S:11}
B.cfH.prototype={
$0(){return this.a.cx=this.b},
$S:0}
B.cfT.prototype={
$1(d){return this.a.m(new B.cfG())},
$S:3}
B.cfG.prototype={
$0(){},
$S:0}
B.cZM.prototype={
$1(d){return new B.FK(this.a,!1,this.b,null)},
$S:z+15}
B.b3J.prototype={
$0(){},
$S:0}
B.bDC.prototype={
$0(){return this.b.e.$1(this.a.a)},
$S:0}
B.bhQ.prototype={
$0(){},
$S:0}
B.bCI.prototype={
$0(){},
$S:0}
B.cVA.prototype={
$1(d){var w,v,u,t,s,r,q=null,p=x.p,o=A.a([],p),n=this.c,m=n.length
if(m!==0){w=A.V(6)
v=A.a([],p)
for(n=A.ch(n,0,x._),u=J.a9(n.a),t=n.b,n=new A.aN(u,t,A.v(n).i("aN<1>")),--m;n.q();){s=n.c
s=s>=0?new A.Q(t+s,u.gB(u)):A.ad(A.bk())
r=s.b
s=s.a===m?q:D.M7
v.push(A.t(q,A.y(A.a([new A.b3(1,C.ad,A.f(r.a,q,q,q,q,q,C.cM,q,q),q),C.a0,new A.cD(1,C.aQ,A.f(r.b,q,q,q,q,q,C.bn,C.cL,q),q)],p),C.r,q,C.h,C.i,0,q),C.m,q,q,new A.J(q,q,s,q,q,q,C.y),q,q,q,C.iK,q,q,q))}o.push(A.t(q,A.u(v,C.r,q,C.h,C.i),C.m,q,q,new A.J(C.ab,q,q,w,q,q,C.y),q,q,q,C.ch,q,q,q))}return new B.mw(new B.o6(this.a,this.b,q,q,q,q),o,A.y(A.a([A.S(new B.ng("Manter",new B.cVy(d),52,!0,q),1),C.a0,A.S(new B.mJ("Apagar",new B.cVz(d),!0,52,!0,q),1)],p),C.r,q,C.h,C.i,0,q),q,q)},
$S:z+16}
B.cVy.prototype={
$0(){return A.ag(this.a,!1).ad(!1)},
$S:0}
B.cVz.prototype={
$0(){return A.ag(this.a,!1).ad(!0)},
$S:0}
B.d7F.prototype={
$1(d){var w,v,u,t=A.aM(x.N)
for(w=J.a9(this.a);w.q();){v=w.gB(w)
u=v.b
t.D(0,u!=null?"b:"+u:"g:"+A.n(v.c))}return new B.Dq(t,"pick",null)},
$S:z+1}
B.d7l.prototype={
$1(d){return D.cwG},
$S:z+1}
B.d6Q.prototype={
$1(d){var w=this.a
return new B.Dq(C.v,w!=null?"edit:b:"+w:"edit:g:"+A.n(this.b),null)},
$S:z+1}
B.cGD.prototype={
$0(){var w=this.a
w.z.push(new A.aK(new A.bO(this.b,C.aL,C.aE),$.ac()))
w.ay=!1
w.at=null
w.gn3().push(this.c)},
$S:0}
B.cGg.prototype={
$0(){var w,v=this.a
v.gn3().pop()
w=v.z.pop()
w.U$=$.ac()
w.X$=0
v.ay=!1},
$S:0}
B.cGR.prototype={
$0(){return this.a.ax=!0},
$S:0}
B.cGS.prototype={
$0(){return this.a.ax=!1},
$S:0}
B.cGU.prototype={
$0(){var w,v=this.a,u=v.gx3(),t=this.b
if(u.v(0,t))u.L(0,t)
else{u.D(0,t)
for(v=v.Vg(this.c,t),t=v.length,w=0;w<v.length;v.length===t||(0,A.G)(v),++w)u.L(0,"g:"+v[w].a)}},
$S:0}
B.cGT.prototype={
$0(){var w,v=this.a.gx3()
v.L(0,this.b)
w=this.c
if(v.v(0,w))v.L(0,w)
else v.D(0,w)},
$S:0}
B.cGQ.prototype={
$0(){return this.a.As("editAll")},
$S:0}
B.cGN.prototype={
$1(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="Ainda sem extras",h=this.a,g=this.b,f=this.c,e=h.Vg(g,f),d=A.a([],x.j)
for(w=e.length,v=0;v<e.length;e.length===w||(0,A.G)(e),++v){u=e[v]
if(h.gx3().v(0,"g:"+u.a))d.push(u)}t=h.x.v(0,f)
if(d.length!==0){w=A.a([],x.s)
for(s=d.length,v=0;v<d.length;d.length===s||(0,A.G)(d),++v)w.push(d[v].f)
r="S\xf3 "+B.dfj(w)+", "+d.length+" de "+e.length}else if(e.length!==0){w=A.a([],x.s)
for(s=e.length,v=0;v<e.length;e.length===s||(0,A.G)(e),++v)w.push(e[v].f)
w=C.e.a_(w,", ")
r=w}else{w=h.DC(g,f)
if(w===0)w=i
else{s=w===1?"extra":"extras"
s=""+w+" "+s
w=s}r=w}w=g.qX(B.a0Q(f))
s=A.f(g.qX(B.a0Q(f)),j,j,j,j,j,C.Q,j,j)
q=t?"Fechar as partes":"Ver as partes"
p=x.p
q=A.S(A.u(A.a([A.y(A.a([new A.cD(1,C.aQ,s,j),A.ap(new A.H(O.Ee,A.b_(t?C.ll:C.eC,C.a_,j,j,20),j),new B.cGJ(h,t,f),q)],p),C.r,j,C.h,C.i,0,j),A.f(r,j,j,j,j,j,C.bA,j,j)],p),C.A,j,C.h,C.i),1)
s=h.gx3()
w=A.a([A.ap(A.t(j,A.y(A.a([q,new B.JE(s.v(0,f),d.length!==0,j)],p),C.r,j,C.h,C.i,0,j),C.m,j,j,C.i2,j,j,j,C.bM,j,j,j),new B.cGK(h,g,f),w)],p)
if(t){d=A.a([],p)
for(q=e.length,v=0;v<e.length;e.length===q||(0,A.G)(e),++v){u=e[v]
o=u.f
n=A.f(o,j,j,j,j,j,C.Q,j,j)
m="g:"+u.a
l=h.DC(g,m)
if(l===0)l=i
else{k=l===1?"extra":"extras"
k=""+l+" "+k
l=k}d.push(new A.ew(A.t(j,A.y(A.a([new A.b3(1,C.ad,A.u(A.a([n,A.f(l,j,j,j,j,j,C.bA,j,j)],p),C.A,j,C.h,C.i),j),new B.JE(s.v(0,m),!1,j)],p),C.r,j,C.h,C.i,0,j),C.m,j,j,C.i2,j,j,j,D.aw4,j,j,j),new B.cGL(h,f,u),o,j))}d.push(new B.W0("Nova parte",new B.cGM(h,f),28,!0,j))
C.e.n(w,d)}return A.u(w,C.B,j,C.h,C.i)},
$S:1452}
B.cGK.prototype={
$0(){return this.a.br1(this.b,this.c)},
$S:0}
B.cGJ.prototype={
$0(){var w=this.a
return w.m(new B.cGI(w,this.b,this.c))},
$S:0}
B.cGI.prototype={
$0(){var w=this.c,v=this.a.x
return this.b?v.L(0,w):v.D(0,w)},
$S:0}
B.cGL.prototype={
$0(){return this.a.br0(this.b,"g:"+this.c.a)},
$S:0}
B.cGM.prototype={
$0(){return this.a.As("newPart:"+this.b)},
$S:0}
B.cGO.prototype={
$0(){return this.a.As("newSection")},
$S:0}
B.cGP.prototype={
$0(){var w,v,u,t=this.a,s=t.c
s.toString
s=A.ag(s,!1)
w=A.a([],x.D)
for(t=t.gx3(),t=A.dP(t,t.r,A.v(t).c),v=t.$ti.c;t.q();){u=t.d
if(u==null)u=v.a(u)
w.push(C.f.aS(u,"b:")?new A.fY("",C.f.b5(u,2),null):new A.fY("",null,C.f.b5(u,2)))}return s.ad(w)},
$S:0}
B.cGG.prototype={
$1(d){return this.a.m(new B.cGF())},
$S:3}
B.cGF.prototype={
$0(){},
$S:0}
B.cGH.prototype={
$0(){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=t.a
r.m(new B.cGE(r))
s=C.f.C(C.e.ga7(r.z).a.a)
if(s.length===0){w=1
break}w=3
return A.d(t.b.$1(s),$async$$0)
case 3:case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:1}
B.cGE.prototype={
$0(){return this.a.ay=!0},
$S:0}
B.cGo.prototype={
$4$fixed$key$meta$title(d,e,f,g){var w=null,v=this.a,u=d?w:new B.cGp(v,this.b,e),t=x.p
return new F.wM(A.ap(A.t(w,A.y(A.a([A.S(A.u(A.a([A.f(g,w,w,w,w,w,C.Q,w,w),A.f(f,w,w,w,w,w,C.bA,w,w)],t),C.A,w,C.h,C.i),1),H.lq],t),C.r,w,C.h,C.i,0,w),C.m,w,w,C.i2,w,w,w,C.bM,w,w,w),new B.cGq(v,e,d,g),g),new B.cGr(v,e,d,g),u,w)},
$S:1453}
B.cGr.prototype={
$0(){var w=this,v=w.c?"":w.d
return w.a.M4("edit:"+w.b,v)},
$S:0}
B.cGp.prototype={
$0(){return this.a.Ry(this.b,C.f.b5(this.c,2))},
$S:0}
B.cGq.prototype={
$0(){var w=this,v=w.c?"":w.d
return w.a.M4("edit:"+w.b,v)},
$S:0}
B.cGm.prototype={
$1(d){var w,v,u,t=this.a,s=this.b.aEU(t.b),r=t.b
t=t.a
if(s.length===0)w="Fica sempre"
else{w=A.a([],x.s)
for(v=s.length,u=0;u<s.length;s.length===v||(0,A.G)(s),++u)w.push(s[u].f)
w="Fica sempre. "+C.e.a_(w,", ")}return this.c.$4$fixed$key$meta$title(!0,"b:"+r,w,t)},
$S:30}
B.cGn.prototype={
$0(){return this.a.As("newSection")},
$S:0}
B.cGw.prototype={
$1(d){return this.a.m(new B.cGv())},
$S:3}
B.cGv.prototype={
$0(){},
$S:0}
B.cGy.prototype={
$0(){var w=this.b
return this.a.M4("editPart:"+w.a,w.f)},
$S:0}
B.cGz.prototype={
$0(){var w=this
return w.a.aWv(w.b,w.c,w.d)},
$S:0}
B.cGx.prototype={
$0(){var w=this.b
return this.a.M4("editPart:"+w.a,w.f)},
$S:0}
B.cGA.prototype={
$0(){return this.a.As("newPart:"+this.b)},
$S:0}
B.cGB.prototype={
$0(){return this.a.Ry(this.b,this.c.a)},
$S:0}
B.cGC.prototype={
$0(){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=!t.b?3:4
break
case 3:s=t.a
s.m(new B.cGt(s))
r=C.f.C(C.e.ga7(s.z).a.a)
if(r.length===0){w=1
break}q=t.c
w=r!==q.f?5:6
break
case 5:w=7
return A.d(s.rJ(new B.cGu(q,r)),$async$$0)
case 7:case 6:case 4:w=8
return A.d(t.a.Ar(),$async$$0)
case 8:case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:1}
B.cGt.prototype={
$0(){return this.a.ay=!0},
$S:0}
B.cGu.prototype={
$0(){return B.RM(null,this.a.a,"section",this.b,null,0).b6(new B.cGs(),x.H)},
$S:1}
B.cGs.prototype={
$1(d){},
$S:101}
B.cGd.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s,r
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=u.a
w=2
return A.d(r.rJ(new B.cGc(u.b,u.c)),$async$$0)
case 2:t=u.d
s=0
for(;;){if(!(s<t&&r.c!=null))break
r.We();++s}return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.cGc.prototype={
$0(){var w=this.b,v=C.f.aS(w,"g:")?C.f.b5(w,2):null
w=C.f.aS(w,"b:")?C.f.b5(w,2):null
return B.DK(this.a.a,v,w)},
$S:1}
B.cGf.prototype={
$0(){var w=0,v=A.m(x.H),u,t=this,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.d(s.rJ(new B.cGe(s,t.b,t.c)),$async$$0)
case 3:if(s.c==null){w=1
break}s.We()
w=t.d?4:5
break
case 4:w=6
return A.d(s.Ar(),$async$$0)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:1}
B.cGe.prototype={
$0(){return this.a.DJ(this.b,this.c,null)},
$S:1}
B.cGk.prototype={
$0(){var w=this.a
return w.m(new B.cGj(w,this.b))},
$S:0}
B.cGj.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.cGl.prototype={
$0(){var w=0,v=A.m(x.H),u,t=this,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.d(s.rJ(new B.cGh(s,t.b,t.c)),$async$$0)
case 3:if(s.c==null){w=1
break}if(s.gWz()||C.f.aS(s.a.e,"edit:")){s=s.c
s.toString
A.ag(s,!1).b9()}else s.m(new B.cGi(s))
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:1}
B.cGh.prototype={
$0(){var w=this.a
return w.DJ(this.b,this.c,w.at)},
$S:1}
B.cGi.prototype={
$0(){var w,v=this.a
for(;;){w=v.gn3()
if(!(w.length>1&&!C.f.aS(C.e.ga7(w),"editAll")))break
w.pop()}},
$S:0}
B.cGZ.prototype={
$1(d){return this.aI4(d)},
aI4(d){var w=0,v=A.m(x.H),u=this,t,s
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s={}
s.a=null
t=u.a
w=2
return A.d(t.rJ(new B.cGY(s,d,u.b)),$async$$1)
case 2:if(s.a!=null&&C.e.v(t.gn3(),"pick"))t.gx3().D(0,"g:"+A.n(s.a))
w=3
return A.d(t.Ar(),$async$$1)
case 3:return A.k(null,v)}})
return A.l($async$$1,v)},
$S:109}
B.cGY.prototype={
$0(){var w=0,v=A.m(x.H),u,t=this,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.d(B.RM(null,null,"section",t.b,null,t.c.gNH().length),$async$$0)
case 3:u=s.a=e
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:1}
B.cH_.prototype={
$1(d){return this.aI3(d)},
aI3(d){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:q={}
q.a=null
t=u.a
s=u.b
w=2
return A.d(t.rJ(new B.cGX(q,t,s,d,u.c)),$async$$1)
case 2:if(q.a!=null&&C.e.v(t.gn3(),"pick")){r=t.gx3()
r.L(0,s)
r.D(0,"g:"+A.n(q.a))
t.x.D(0,s)}w=3
return A.d(t.Ar(),$async$$1)
case 3:return A.k(null,v)}})
return A.l($async$$1,v)},
$S:109}
B.cGX.prototype={
$0(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.c
r=C.f.aS(s,"b:")?C.f.b5(s,2):null
q=C.f.aS(s,"g:")?C.f.b5(s,2):null
p=t.a
w=3
return A.d(B.RM(r,null,"part",t.d,q,t.b.Vg(t.e,s).length),$async$$0)
case 3:u=p.a=e
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:1}
B.cH0.prototype={
$0(){var w=0,v=A.m(x.H),u,t=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:u=t.a.ajL(t.b,t.c,t.d,2)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:1}
B.cH1.prototype={
$1(d){return this.aI2(d)},
aI2(d){var w=0,v=A.m(x.H),u=this,t
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=u.b
w=d!==t.f?2:3
break
case 2:w=4
return A.d(u.a.rJ(new B.cGW(t,d)),$async$$1)
case 4:case 3:w=5
return A.d(u.a.Ar(),$async$$1)
case 5:return A.k(null,v)}})
return A.l($async$$1,v)},
$S:109}
B.cGW.prototype={
$0(){return B.RM(null,this.a.a,"part",this.b,null,0).b6(new B.cGV(),x.H)},
$S:1}
B.cGV.prototype={
$1(d){},
$S:101}
B.cq4.prototype={
$0(){return this.a.w=!0},
$S:0}
B.cq5.prototype={
$0(){return this.a.w=!1},
$S:0}
B.cq3.prototype={
$0(){return B.aZz(this.a)},
$S:1}
B.cq_.prototype={
$0(){return B.d6g(this.a,this.b)},
$S:1}
B.cpV.prototype={
$0(){return B.aZ7(this.a.a)},
$S:1}
B.cpU.prototype={
$0(){return B.aZ6(this.a.a)},
$S:1}
B.cpW.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.a,s=t.e,r=s.length,q=0
case 2:if(!(q<s.length)){w=4
break}w=5
return A.d(B.DK(s[q].a.a,null,null),$async$$0)
case 5:case 3:s.length===r||(0,A.G)(s),++q
w=2
break
case 4:w=6
return A.d(B.DK(t.b.a,null,null),$async$$0)
case 6:return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
B.cpT.prototype={
$0(){var w=this.a
return w.m(new B.cpS(w,this.b))},
$S:0}
B.cpS.prototype={
$0(){var w=this.a.x,v=this.b
return w.v(0,v)?w.L(0,v):w.D(0,v)},
$S:0}
B.cpY.prototype={
$0(){return this.a.amO(this.b)},
$S:0}
B.cpZ.prototype={
$0(){return this.a.Jf(this.b)},
$S:0}
B.cpX.prototype={
$0(){return this.a.amO(this.b)},
$S:0}
B.cq2.prototype={
$0(){var w,v,u=this.a.c
u.toString
w=this.b
v=w.b
v=v==null?null:v.a
return B.dxF(u,w.a,v)},
$S:0}
B.cq0.prototype={
$0(){return this.a.EI(this.b)},
$S:0}
B.cq1.prototype={
$0(){return this.a.b1F(this.b)},
$S:0}
B.cqh.prototype={
$0(){return D.bxB},
$S:67}
B.cqg.prototype={
$2(d,e){return A.a([new A.jN("N\xe3o foi poss\xedvel carregar.",new B.cq6(this.a),null)],x.p)},
$S:236}
B.cq6.prototype={
$0(){return this.a.gO().a9($.DT())},
$S:0}
B.cqf.prototype={
$1(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=a1.b,g=a1.a==="packages",f=this.a,e=f.gO(),d=e.E($.xr(),x.O),a0=d.gu(d)
d=e.E($.DR(),x.V)
w=d.gu(d)
d=f.x.v(0,"menus")
v=x.p
u=A.a([],v)
t=!1
if(g)if(h.length!==0)if(w!=null){t=w.gqA()
w.gL9()
t=t!==6}if(t){t=A.aO(C.cu,C.K,1)
s=A.V(6)
C.e.n(u,A.a([A.t(i,A.y(A.a([A.t(i,D.aFV,C.m,i,i,C.nU,i,36,i,i,i,i,36),C.a0,D.aCm,C.a7,new B.mJ("Ver o que falta",new B.cq7(this.b),!1,32,!1,i)],v),C.r,i,C.h,C.i,0,i),C.m,i,i,new A.J(C.ez,i,t,s,i,i,C.y),i,i,i,C.cI,i,i,i),C.bd],v))}u.push(D.bKw)
t=f.w
s=A.S(new B.ahf("Menus e produtos",g,t?i:new B.cq8(f),i),1)
r=!g
u.push(A.y(A.a([s,C.a7,A.S(new B.ahf("Por or\xe7amento",r,t?i:new B.cq9(f),i),1)],v),C.r,i,C.h,C.i,0,i))
if(r)C.e.n(u,A.a([D.csV,D.cnN,C.Y,new B.adH(a1.c,a1.d,f.w,f.gbmJ(),i)],v))
else{t=A.a([C.cj,A.y(A.a([D.aBY,f.akw("menus",h.length)],v),C.r,i,C.h,C.i,0,i),C.ak],v)
if(!d)for(d=x.C,s=x.x,q=0;q<h.length;++q){r=h[q]
p=A.a([],s)
o=e.E($.apt(),d)
o=o.gu(o)
o=J.a9(o==null?C.mR:o)
while(o.q()){n=o.gB(o)
if(n.b===h[q].a&&n.c==="includes")p.push(n)}p=B.cXZ(a0,r.w,p,h[q].d)
o=h[q]
n=o.f?"Desde ":""
o=o.e
o=Math.abs(o-C.j.dq(o))<0.005?A.ar(o,!1):A.ar(o,!0)
switch(h[q].y){case"person":m="por pessoa"
break
case"unit":m="por pe\xe7a"
break
default:m=i
break}l=h.length
k=f.w?i:new B.cqa(f,h,q)
t.push(new F.wM(new B.Zr(r.as,52,r.c,p,n+o,m,q===l-1,k,i,i),new B.cqb(f,h,q),new B.cqc(f,h,q),i))}if(h.length<10)C.e.n(t,A.a([C.aB,new B.ng("+ Adicionar menu",f.w?i:new B.cqd(f,h),44,!0,i)],v))
t.push(C.O)
t.push(D.cj7)
if(h.length!==0){e=A.a([C.fY,D.agc,D.bNE],v)
if(a0!=null)for(d=a0.a1F(),v=d.length,j=0;j<d.length;d.length===v||(0,A.G)(d),++j)C.e.n(e,f.bnv(d[j]))
e.push(C.bp)
e.push(new B.ng("+ Nova sec\xe7\xe3o",f.w?i:new B.cqe(this.b),44,!0,i))
e.push(C.O)
e.push(D.acJ)
C.e.n(t,e)}C.e.n(u,t)}u.push(C.cj)
u.push(D.cuy)
return u},
$S:z+18}
B.cq7.prototype={
$0(){return A.aa(this.a).bK(0,"/partner-home",null)},
$S:0}
B.cq8.prototype={
$0(){return this.a.auM("packages")},
$S:0}
B.cq9.prototype={
$0(){return this.a.auM("quote_only")},
$S:0}
B.cqb.prototype={
$0(){var w=this.b
return this.a.DP(w[this.c],w.length)},
$S:0}
B.cqc.prototype={
$0(){return this.a.Jg(this.b[this.c])},
$S:0}
B.cqa.prototype={
$0(){var w=this.b
return this.a.DP(w[this.c],w.length)},
$S:0}
B.cqd.prototype={
$0(){return this.a.DP(null,this.b.length)},
$S:0}
B.cqe.prototype={
$0(){return B.dxI(this.a)},
$S:0}
B.cqi.prototype={
$0(){return A.aa(this.a).ae("/parceiro/"+this.b,null,x.X)},
$S:0}
B.ch3.prototype={
$0(){},
$S:0}
B.cdf.prototype={
$0(){},
$S:0}
B.bMY.prototype={
$0(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.a
r=C.f.C(s.ga78().a.a)
q=A.fA(A.aV(r,",","."))
p=q!=null
if(p){w=3
break}else e=p
w=4
break
case 3:p=q>0
if(p){w=5
break}else e=p
w=6
break
case 5:w=7
return A.d(L.a0z(t.b,q),$async$$0)
case 7:e=!e
case 6:case 4:if(e){w=1
break}if(s.c==null){w=1
break}r=s.a
r.toString
r.bFX(q,s.ga77().a.a)
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:1}
B.cRS.prototype={
$1(d){return this.aIa(d)},
aIa(d){var w=0,v=A.m(x.I),u,t=2,s=[],r,q,p,o,n,m
var $async$$1=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:n=$.M().b
n===$&&A.b()
p=n.gbe().e.a
p=p==null?null:p.r
r=p==null?null:p.a
if(r==null){u=null
w=1
break}t=4
w=7
return A.d(n.S("partner_profiles").ai(0,"final_payment_days").V("id",r).c0(),$async$$1)
case 7:q=f
n=q
n=A.az(n==null?null:J.h(n,"final_payment_days"))
n=n==null?null:C.j.G(n)
if(n==null)n=14
u=n
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$1,v)},
$S:1455}
B.c1k.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.c1l.prototype={
$3(d,e,f){var w=null,v=f==null,u=v?w:new B.c1m(this.a,f)
v=v?C.z.cl(0.25):C.z
return A.bf(w,!0,w,A.ap(A.t(w,A.b_(d,C.u,w,w,16),C.m,w,w,new A.J(v,w,w,w,w,w,C.as),w,36,w,w,w,w,36),u,w),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,e,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,C.a9,w)},
$S:380}
B.c1m.prototype={
$0(){return this.a.Vc(this.b)},
$S:0}
B.cdc.prototype={
$0(){return this.a.d=!0},
$S:0}
B.cdd.prototype={
$0(){return this.a.d=!1},
$S:0}
B.cde.prototype={
$0(){return this.a.a.tm(null)},
$S:0}
B.bqr.prototype={
$0(){return A.aa(this.a).yn("/partner-pricing",null,x.X)},
$S:0}
B.bqo.prototype={
$0(){var w=this.c,v=w.a
w=v!=null?"b:"+v:"g:"+w.b.a
return B.aYW(this.a,this.b,null,w)},
$S:0}
B.bqp.prototype={
$0(){return B.aYW(this.a,this.b,this.c,null)},
$S:0}
B.bqq.prototype={
$0(){return B.dxI(this.a)},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_0i,t=a._instance_2u
w(B,"e19","dIV",19)
w(B,"e1a","dJ5",20)
w(B,"e1Z","dXU",21)
var s
v(s=B.afv.prototype,"gb2Y","wP",0)
v(s,"gbiW","Vu",0)
v(s,"gbj6","Vx",0)
v(s,"gb1D","Sz",0)
u(s,"gb2X","JG",0)
v(s,"gb3_","uo",0)
v(B.ago.prototype,"gaVH","aVI",3)
v(s=B.ah8.prototype,"gbcM","A3",0)
v(s,"gb1K","ul",0)
v(s,"gbcL","UB",0)
u(s,"gbcK","KL",0)
v(s,"gar4","oK",0)
v(B.akq.prototype,"gM3","We",3)
w(B,"e22","e0H",22)
t(B.ai8.prototype,"gbmJ","bmK",17)
v(B.agI.prototype,"gbhH","Ld",0)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.R,[B.pW,B.yy,B.yU,B.xX,B.as4,B.a5r])
w(A.bo,[B.d7X,B.d7Y,B.d0s,B.d6h,B.d0l,B.d_V,B.d_X,B.d0n,B.d08,B.d09,B.d0a,B.d_W,B.d0O,B.bTQ,B.caG,B.caH,B.caI,B.caJ,B.d19,B.cZJ,B.c02,B.c04,B.c_Z,B.c0d,B.c0e,B.c0f,B.c0h,B.c0i,B.cge,B.cYl,B.d79,B.cah,B.cap,B.cak,B.cab,B.cal,B.c0l,B.c0n,B.cfr,B.cfp,B.cfn,B.cfB,B.cfM,B.cfN,B.cfO,B.cfP,B.cfU,B.cfS,B.cfT,B.cZM,B.cVA,B.d7F,B.d7l,B.d6Q,B.cGN,B.cGG,B.cGo,B.cGm,B.cGw,B.cGs,B.cGZ,B.cH_,B.cH1,B.cGV,B.cqf,B.cRS,B.c1l])
w(A.cf,[B.cVO,B.cqg])
w(A.I,[B.K3,B.PX,B.Q5,B.Pp,B.PU,B.KH,B.adH,B.a5H])
w(A.a_,[B.aHA,B.aL0,B.aMd,B.aIN,B.ago,B.aJp,B.aG2,B.agI])
w(A.bN,[B.bTR,B.bTS,B.bTW,B.bTV,B.bTX,B.bTU,B.bTY,B.bTT,B.bU_,B.bU0,B.bTZ,B.bU1,B.bU2,B.caF,B.caE,B.caD,B.caC,B.caK,B.caL,B.caB,B.c00,B.c01,B.c03,B.c06,B.c05,B.c0_,B.c_X,B.c_Y,B.c07,B.c08,B.c09,B.c0c,B.c0b,B.c0a,B.c0g,B.c0j,B.cgd,B.cgc,B.cgb,B.cgf,B.cga,B.cgg,B.cg9,B.cgh,B.bWB,B.bWA,B.bWC,B.ca6,B.cag,B.caf,B.cai,B.cae,B.caj,B.cad,B.cac,B.ca7,B.caa,B.cam,B.ca9,B.can,B.ca8,B.cao,B.c0k,B.c0o,B.c0m,B.cfw,B.cfx,B.cfu,B.cfv,B.cfq,B.cfs,B.cft,B.cfo,B.cfl,B.cfm,B.cfA,B.cfy,B.cfz,B.cfC,B.cfD,B.cfL,B.cfK,B.cfJ,B.cfI,B.cfQ,B.cfR,B.cfF,B.cfV,B.cfE,B.cfW,B.cfH,B.cfG,B.b3J,B.bDC,B.bhQ,B.bCI,B.cVy,B.cVz,B.cGD,B.cGg,B.cGR,B.cGS,B.cGU,B.cGT,B.cGQ,B.cGK,B.cGJ,B.cGI,B.cGL,B.cGM,B.cGO,B.cGP,B.cGF,B.cGH,B.cGE,B.cGr,B.cGp,B.cGq,B.cGn,B.cGv,B.cGy,B.cGz,B.cGx,B.cGA,B.cGB,B.cGC,B.cGt,B.cGu,B.cGd,B.cGc,B.cGf,B.cGe,B.cGk,B.cGj,B.cGl,B.cGh,B.cGi,B.cGY,B.cGX,B.cH0,B.cGW,B.cq4,B.cq5,B.cq3,B.cq_,B.cpV,B.cpU,B.cpW,B.cpT,B.cpS,B.cpY,B.cpZ,B.cpX,B.cq2,B.cq0,B.cq1,B.cqh,B.cq6,B.cq7,B.cq8,B.cq9,B.cqb,B.cqc,B.cqa,B.cqd,B.cqe,B.cqi,B.ch3,B.cdf,B.bMY,B.c1k,B.c1m,B.cdc,B.cdd,B.cde,B.bqr,B.bqo,B.bqp,B.bqq])
w(A.dC,[B.KG,B.FK,B.Dq,B.Gg,B.afx])
w(A.dx,[B.afv,B.ah8,B.akq,B.ai8,B.aJI])
w(A.C,[B.UO,B.aKl,B.alO,B.lb,B.aro,B.JE,B.a2z,B.Xk,B.asj,B.mJ,B.ng,B.W0,B.o6,B.mw,B.a2V,B.aGc,B.ahf,B.Zr,B.Mw])
v(B.Mv,A.eq)
v(B.FY,A.d4)})()
A.bp(b.typeUniverse,JSON.parse('{"K3":{"I":[],"e":[]},"PX":{"I":[],"e":[]},"aHA":{"a_":["K3"]},"aL0":{"a_":["PX"]},"KG":{"I":[],"e":[]},"Q5":{"I":[],"e":[]},"Pp":{"I":[],"e":[]},"afv":{"a_":["KG"]},"aMd":{"a_":["Q5"]},"aIN":{"a_":["Pp"]},"PU":{"I":[],"e":[]},"KH":{"I":[],"e":[]},"ago":{"a_":["PU"]},"aJp":{"a_":["KH"]},"UO":{"C":[],"e":[]},"FK":{"I":[],"e":[]},"ah8":{"a_":["FK"]},"aKl":{"C":[],"e":[]},"alO":{"C":[],"e":[]},"mw":{"C":[],"e":[]},"lb":{"C":[],"e":[]},"aro":{"C":[],"e":[]},"JE":{"C":[],"e":[]},"a2z":{"C":[],"e":[]},"Xk":{"C":[],"e":[]},"asj":{"C":[],"e":[]},"mJ":{"C":[],"e":[]},"ng":{"C":[],"e":[]},"W0":{"C":[],"e":[]},"o6":{"C":[],"e":[]},"a2V":{"C":[],"e":[]},"Dq":{"I":[],"e":[]},"akq":{"a_":["Dq"]},"adH":{"I":[],"e":[]},"afx":{"I":[],"e":[]},"a5H":{"I":[],"e":[]},"Gg":{"I":[],"e":[]},"ai8":{"a_":["Gg"]},"aGc":{"C":[],"e":[]},"ahf":{"C":[],"e":[]},"Zr":{"C":[],"e":[]},"aG2":{"a_":["adH"]},"aJI":{"a_":["afx"]},"agI":{"a_":["a5H"]},"Mw":{"C":[],"e":[]},"Mv":{"I":[],"e":[]},"FY":{"d4":["1"],"nh":[],"j9":[],"d4.T":"1"}}'))
var y={h:"Deixa de aparecer aos clientes. N\xe3o d\xe1 para voltar atr\xe1s.",a:"Deixa de aparecer na tua p\xe1gina e \xe0s mesas. N\xe3o d\xe1 para voltar atr\xe1s."}
var x=(function rtii(){var w=A.A
return{O:w("aq<nM>"),E:w("aq<r<pW>>"),C:w("aq<r<jy>>"),W:w("aq<yU>"),g:w("aq<c>"),J:w("aq<w>"),V:w("aq<yS?>"),n:w("aq<w?>"),B:w("xX"),S:w("as4"),v:w("ka"),w:w("nM"),F:w("fY"),A:w("F<nM>"),G:w("F<r<ka>>"),b:w("F<r<fY>>"),T:w("F<r<pW>>"),M:w("F<r<yy>>"),f:w("F<r<jy>>"),c:w("F<r<fk>>"),u:w("F<a4<c,T>>"),P:w("F<yU>"),Q:w("a5r"),e:w("pW"),h:w("yy"),a:w("o<xX>"),j:w("o<ka>"),D:w("o<fY>"),R:w("o<iI>"),d:w("o<a4<c,R?>>"),m:w("o<a4<c,c?>>"),x:w("o<jy>"),L:w("o<+(c,c)>"),aj:w("o<+(c,T)>"),cW:w("o<fJ>"),s:w("o<c>"),ad:w("o<aK>"),p:w("o<e>"),Z:w("r<ka>"),o:w("r<fY>"),k:w("r<pW>"),Y:w("r<yy>"),t:w("r<jy>"),l:w("r<fk>"),U:w("a4<c,T>"),bN:w("dr"),ax:w("R"),i:w("jy"),ab:w("FY<c>"),K:w("yU"),r:w("qa"),_:w("+(c,c)"),c9:w("+(c,T)"),d4:w("+(xX?,B)"),bt:w("fk"),a3:w("fJ"),N:w("c"),q:w("de"),y:w("B"),cb:w("T"),z:w("@"),X:w("R?"),cD:w("bY<c>?"),aD:w("c?"),I:w("w?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.agc=new A.lq("Extras",null)
D.ahn=new A.bc(C.cn,1,C.K,-1)
D.M7=new A.dw(C.aa,C.aa,D.ahn,C.aa)
D.ahu=new A.bc(C.cu,3,C.K,-1)
D.ahR=new A.dw(C.aa,C.aa,C.aa,D.ahu)
D.aiG=new A.J(null,null,D.ahR,null,null,null,C.y)
D.c1z=new A.bz(22,22,C.qW,null)
D.alz=new A.e6(C.E,null,null,D.c1z,null)
D.cfb=new A.z("Ainda sem extras",null,C.Q,null,null,null,null,null,null,null)
D.cl3=new A.z("Cria o primeiro: fica j\xe1 neste menu e nos teus extras.",null,C.bA,null,null,null,null,null,null,null)
D.bvs=w([D.cfb,C.an,D.cl3],x.p)
D.arr=new A.ff(C.aw,C.h,C.i,C.A,null,C.bV,null,0,D.bvs,null)
D.coZ=new A.z("A seguir: os extras",null,C.Q,null,null,null,null,null,null,null)
D.coR=new A.z("Entradas, bebidas e sobremesas que os clientes juntam ao menu. Mais menus juntas depois em \xabMenus e pre\xe7os\xbb.",null,C.bA,null,null,null,null,null,null,null)
D.bFK=w([D.coZ,C.ak,D.coR],x.p)
D.ars=new A.ff(C.aw,C.h,C.i,C.A,null,C.bV,null,0,D.bFK,null)
D.atU=new A.Y(0,14,0,2)
D.au1=new A.Y(0,28,0,0)
D.auh=new A.Y(12,0,0,0)
D.auB=new A.Y(16,0,0,0)
D.aw4=new A.Y(28,12,0,12)
D.cnU=new A.z("Durante",null,C.bn,null,null,null,null,null,null,null)
D.cjJ=new A.z("Depois paga-se \xe0 parte",null,C.bA,null,null,null,null,null,null,null)
D.byv=w([D.cnU,D.cjJ],x.p)
D.ar1=new A.ff(C.aw,C.h,C.i,C.A,null,C.bV,null,0,D.byv,null)
D.aBI=new A.b3(1,C.ad,D.ar1,null)
D.cmD=new A.z("S\xf3 para grupos",null,C.Q,null,null,null,null,null,null,null)
D.ck6=new A.z("Ligado, s\xf3 os grupos veem este menu. Desligado, aparece a todos e os grupos veem o pre\xe7o de grupo.",null,C.bA,null,null,null,null,null,null,null)
D.bfQ=w([D.cmD,D.ck6],x.p)
D.arf=new A.ff(C.aw,C.h,C.i,C.A,null,C.bV,null,0,D.bfQ,null)
D.aBJ=new A.b3(1,C.ad,D.arf,null)
D.chO=new A.z("Prazo para pagar o resto",null,C.Q,null,null,null,null,null,null,null)
D.aBS=new A.b3(1,C.ad,D.chO,null)
D.cfk=new A.z("Custo por dose",null,C.cM,null,null,null,null,null,null,null)
D.aBX=new A.b3(1,C.ad,D.cfk,null)
D.agg=new A.lq("Menus",null)
D.aBY=new A.b3(1,C.ad,D.agg,null)
D.ckg=new A.z("Margem",null,C.Q,null,null,null,null,null,null,null)
D.cof=new A.z("Sem IVA, sobre o pre\xe7o",null,C.bA,null,null,null,null,null,null,null)
D.bxl=w([D.ckg,D.cof],x.p)
D.ark=new A.ff(C.aw,C.h,C.i,C.A,null,C.bV,null,0,D.bxl,null)
D.aC6=new A.b3(1,C.ad,D.ark,null)
D.ceB=new A.z("Primeiro menu guardado",null,C.Q,null,null,null,null,null,null,null)
D.cem=new A.z("Falta pouco para apareceres aos clientes.",null,C.bA,null,null,null,null,null,null,null)
D.b9N=w([D.ceB,C.an,D.cem],x.p)
D.arc=new A.ff(C.aw,C.h,C.i,C.A,null,C.bV,null,0,D.b9N,null)
D.aCm=new A.b3(1,C.ad,D.arc,null)
D.aFV=new A.aU(C.cw,18,C.u,null,null,null)
D.aGL=new A.aU(C.cX,20,C.z,null,null,null)
D.aGR=new A.aU(C.iP,26,C.a_,null,null,null)
D.aIg=new A.dE(null,null,null,"Para qu\xea",null,null,null,null,null,null,"Ex.: bolo de 3 andares para 100 pessoas",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aIw=new A.dE(null,null,null,"Valor de refer\xeancia (\u20ac)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aKd=new A.jU("Menus e pre\xe7os","O que os clientes veem e escolhem depois de reservar",null)
D.aKm=new A.jU("Queres juntar extras?","Aparecem aos clientes depois de escolherem os menus. Podes saltar e juntar depois.",null)
D.bwl=w(["1 por pessoa","\xc0 discri\xe7\xe3o"],x.s)
D.bxc=w(["pessoa","pe\xe7a"],x.s)
D.bOs=new A.H(R.kb,I.Cw,null)
D.bxB=w([D.bOs],x.p)
D.XH=w(["alcohol","soft","other"],x.s)
D.bWs=new A.Q("Reservas com este extra","Ficam como est\xe3o")
D.bUD=new A.Q("Menus que o incluem","Deixam de o ter")
D.XL=w([D.bWs,D.bUD],x.L)
D.yx=w([],A.A("o<pW>"))
D.bDN=w(["hora","pessoa","unidade","minuto","dia","noite","p\xe1gina","foto","garrafa","prato","convidado"],x.s)
D.Yl=w(["kg","l","un"],x.s)
D.bV1=new A.Q("Reservas com este menu","Ficam como est\xe3o")
D.bUt=new A.Q("Extras que inclui","Ficam nos teus extras")
D.Yt=w([D.bV1,D.bUt],x.L)
D.bH3=w(["kg","litro","un."],x.s)
D.Hy=new B.lb("Pre\xe7o",0,8,null)
D.bKt=new B.lb("Os extras passam para",8,8,null)
D.bKu=new B.lb("Grupos",24,4,null)
D.bKv=new B.lb("Ingredientes",24,4,null)
D.bKw=new B.lb("Como cobras",0,8,null)
D.a3d=new B.lb("Nome",0,8,null)
D.bKx=new B.lb("Nome",8,8,null)
D.bKy=new B.lb("Partes",16,4,null)
D.a3e=new B.lb("Por",0,8,null)
D.bKz=new B.lb("Nome da sec\xe7\xe3o",8,8,null)
D.bKA=new B.lb("Margem que queres",24,4,null)
D.bKB=new B.lb("As tuas sec\xe7\xf5es",8,8,null)
D.bKC=new B.lb("Pre\xe7o para grupos (opcional)",14,8,null)
D.bKV=new B.FK(null,!0,0,null)
D.ch_=new A.z("Aparecem depois dos menus, para a mesa ou para cada um.",null,C.bA,null,null,null,null,null,null,null)
D.bNE=new A.H(C.dd,D.ch_,null)
D.clb=new A.z("Escreve pelo menos uma coisa que o menu inclui.",null,C.kI,null,null,null,null,null,null,null)
D.bNI=new A.H(C.dd,D.clb,null)
D.cjO=new A.z("Ainda sem ingredientes.",null,C.bA,null,null,null,null,null,null,null)
D.bNO=new A.H(C.bM,D.cjO,null)
D.chd=new A.z("Escolhe que bebida \xe9.",null,C.kI,null,null,null,null,null,null,null)
D.bO3=new A.H(C.dd,D.chd,null)
D.cer=new A.z("Escolhe a sec\xe7\xe3o onde aparece.",null,C.kI,null,null,null,null,null,null,null)
D.bO6=new A.H(C.dd,D.cer,null)
D.cpc=new A.z("Saltar, junto depois",null,C.qc,C.a4,null,null,null,null,null,null)
D.bPf=new A.H(C.jn,D.cpc,null)
D.bWl=new A.Q("Sec\xe7\xe3o apagada","")
D.bWJ=new A.Q(null,!0)
D.bWX=new A.Q("Extra apagado","J\xe1 n\xe3o est\xe1 nos teus extras")
D.bM9={new:0}
D.c_E=new A.e1(D.bM9,1,A.A("e1<c>"))
D.aGJ=new A.aU(C.hb,22,C.a_,null,null,null)
D.c1f=new A.bz(44,44,D.aGJ,null)
D.c1K=new A.bz(null,240,I.Cw,null)
D.afh=new A.cT(C.bb,null,null,C.ie,null)
D.c1P=new A.bz(32,44,D.afh,null)
D.cpo=new A.z("N\xe3o foi poss\xedvel apagar. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.aaM=new A.bK(D.cpo,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.x,null)
D.cmw=new A.z("N\xe3o deu para subir a foto. Tenta outra vez.",null,null,null,null,null,null,null,null,null)
D.c3R=new A.bK(D.cmw,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.x,null)
D.ccs=new A.N(!0,C.P,null,null,null,null,null,C.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c6H=new A.eD("Lugares \u203a",null,null,C.bv,null,null,null,null,null,null,D.ccs)
D.c8J=new A.N(!0,C.dN,null,null,null,null,16,C.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbj=new A.N(!0,C.i5,null,null,null,null,12,C.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7B=new A.N(!0,C.a_,null,null,null,null,12,C.bl,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfh=new A.z("Foto",null,D.c7B,null,null,null,null,null,null,null)
D.cfs=new A.z("O teu primeiro menu, j\xe1 guardado.",null,C.bA,null,null,null,null,null,null,null)
D.cgM=new A.z("Algumas linhas n\xe3o dizem quantidades",null,null,null,null,null,null,null,null,null)
D.cil=new A.z("Na d\xfavida, v\xea como est\xe1 no teu programa de fatura\xe7\xe3o: tem de ser igual.",null,C.bA,null,null,null,null,null,null,null)
D.ciu=new A.z("Os clientes escolhem melhor quando sabem quantos, quantas horas ou para quantas pessoas. Guardar mesmo assim?",null,null,null,null,null,null,null,null,null)
D.ciJ=new A.z("Corrigir",null,null,null,null,null,null,null,null,null)
D.cj7=new A.z("Cada pessoa escolhe um menu depois de reservar. Toca num menu para mudar o pre\xe7o, a foto ou o que inclui.",null,C.bA,null,null,null,null,null,null,null)
D.cjb=new A.z("Ao apagar uma sec\xe7\xe3o com extras, escolhes para que sec\xe7\xe3o eles passam.",null,C.bA,null,null,null,null,null,null,null)
D.cjG=new A.z("Menu de grupo",null,C.Q,null,null,null,null,null,null,null)
D.cjK=new A.z("por pessoa",null,C.G,null,null,null,null,null,null,null)
D.acJ=new A.z("Para o que n\xe3o \xe9 entrada, bebida nem sobremesa, com o nome que quiseres (p.ex. Petiscos para partilhar).",null,C.bA,null,null,null,null,null,null,null)
D.ckS=new A.z("O novo extra fica tamb\xe9m nos teus extras.",null,C.bA,null,null,null,null,null,null,null)
D.cnN=new A.z("Os clientes pedem-te um or\xe7amento \xe0 medida, sem menus com pre\xe7o.",null,C.bA,null,null,null,null,null,null,null)
D.cpb=new A.z("Os seguintes pagam-se \xe0 parte.",null,C.bA,null,null,null,null,null,null,null)
D.cpm=new A.z("Tirar",null,C.bn,null,null,null,null,null,null,null)
D.csV=new B.aGc(null)
D.cuy=new B.afx(null)
D.cwG=new B.Dq(C.v,"newSection",null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"efq","DT",()=>A.dM(new B.d0s(),null,!1,null,null,x.K))
w($,"efk","aps",()=>A.dM(new B.d0l(),null,!1,null,null,x.l))
w($,"ef1","d9B",()=>A.dM(new B.d_V(),null,!1,null,null,x.Z))
w($,"ef3","d9C",()=>A.dM(new B.d_X(),null,!1,null,null,x.o))
w($,"efm","apt",()=>A.dM(new B.d0n(),null,!1,null,null,x.t))
w($,"efc","J3",()=>A.dM(new B.d08(),null,!1,null,null,x.k))
w($,"efd","b_k",()=>A.dM(new B.d09(),null,!1,null,null,x.Y))
w($,"efe","b_l",()=>A.dM(new B.d0a(),null,!1,null,null,x.U))
w($,"ef2","xr",()=>A.dM(new B.d_W(),null,!1,null,null,x.w))
w($,"efD","apx",()=>A.dM(new B.d0O(),null,!1,null,null,x.N))
w($,"eaH","dAV",()=>C.bh.$1$1(new B.cRS(),x.I))})()};
(a=>{a["cqTapAzNf7pV+9U+qtHcPtaDuOY="]=a.current})($__dart_deferred_initializers__);