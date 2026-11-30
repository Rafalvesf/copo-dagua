((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={p4:function p4(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},b9D:function b9D(){},cDP:function cDP(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[139],B)
D=c[255]
B.p4.prototype={
gzG(){var x,w=this.r
if(w==null||J.n(w.h(0,"attending"),!1))return null
x=y.d.a(w.h(0,"companions"))
return J.aX(x==null?C.ah:x)},
gasH(){var x,w,v,u=this.r
if(u==null)return null
if(J.n(u.h(0,"attending"),!1))return"Respondeu que n\xe3o vai"
x=y.d.a(u.h(0,"companions"))
if(x==null)x=C.ah
x=J.wa(x,y.B)
w=A.W(x,x.$ti.i("A.E"))
x=A.w(u.h(0,"dietary"))
v=x==null?null:C.f.B(x)
x=A.a([w.length===0?"Vai sozinho/a":"Vai com "+new A.at(w,new B.b9D(),A.a7(w).i("at<1,@>")).a2(0,", ")],y.x)
if(u.h(0,"menu")!=null)x.push(A.Z(u.h(0,"menu")))
x.push(v==null||v.length===0?"sem alergias":v)
return C.e.a2(x,", ")}}
var z=a.updateTypes(["F<r<p4>>(ar,c)"])
B.b9D.prototype={
$1(d){return J.h(d,"name")},
$S:1301}
B.cDP.prototype={
$2(d,e){return this.aDs(d,e)},
aDs(a3,a4){var x=0,w=A.m(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$$2=A.i(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:u=4
s=null
u=8
p=$.O().b
p===$&&A.b()
x=11
return A.d(p.S("guest_join_requests").aj(0,"id, profile_id, full_name, email, phone, created_at, answers").W("wedding_id",a4).rP(0,"created_at"),$async$$2)
case 11:s=a6
u=4
x=10
break
case 8:u=7
a1=t.pop()
x=A.ad(a1) instanceof A.cK?12:14
break
case 12:p=$.O().b
p===$&&A.b()
x=15
return A.d(p.S("guest_join_requests").aj(0,"id, full_name, email, phone, created_at").W("wedding_id",a4).rP(0,"created_at"),$async$$2)
case 15:s=a6
x=13
break
case 14:throw a1
case 13:x=10
break
case 7:x=4
break
case 10:r=A.a([],y.n)
for(p=J.bg(s,y.y),n=A.t(p),p=new A.ai(p,p.gA(p),n.i("ai<U.E>")),m=y.w,l=y.b,k=y.u,n=n.i("U.E");p.t();){j=p.d
q=j==null?n.a(j):j
j=q
i=J.a4(j)
h=A.Z(i.h(j,"id"))
g=A.w(i.h(j,"profile_id"))
f=A.w(i.h(j,"full_name"))
f=(f==null?null:C.f.B(f).length!==0)===!0?A.Z(i.h(j,"full_name")):"Sem nome"
e=A.w(i.h(j,"email"))
d=A.w(i.h(j,"phone"))
a0=A.d7(A.Z(i.h(j,"created_at")))
j=k.a(i.h(j,"answers"))
j=j==null?null:J.fU(j,m,l)
J.bl(r,new B.p4(h,g,f,e,d,a0,j))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
a2=t.pop()
if(A.ad(a2) instanceof A.cK){v=D.o3
x=1
break}else throw a2
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$$2,w)},
$S:z+0};(function inheritance(){var x=a.inherit
x(B.p4,A.L)
x(B.b9D,A.br)
x(B.cDP,A.cF)})()
var y={n:A.z("q<p4>"),x:A.z("q<c>"),D:A.z("r<p4>"),y:A.z("a5<c,@>"),B:A.z("a5<@,@>"),w:A.z("c"),b:A.z("@"),d:A.z("r<@>?"),u:A.z("a5<@,@>?")};(function constants(){var x=a.makeConstList
D.o3=x([],y.n)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dP1","Zv",()=>C.bA.$2$1(new B.cDP(),y.D,y.w))})()};
(a=>{a["3nfn7JYfiOlQv0sKVLjTOOvsQes="]=a.current})($__dart_deferred_initializers__);