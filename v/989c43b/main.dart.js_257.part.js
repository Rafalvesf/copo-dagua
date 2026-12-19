((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={pu:function pu(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},be7:function be7(){},cKG:function cKG(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[138],B)
D=c[255]
B.pu.prototype={
gAn(){var x,w=this.r
if(w==null||J.o(w.h(0,"attending"),!1))return null
x=y.d.a(w.h(0,"companions"))
return J.aT(x==null?C.ah:x)},
gav_(){var x,w,v,u=this.r
if(u==null)return null
if(J.o(u.h(0,"attending"),!1))return"Respondeu que n\xe3o vai"
x=y.d.a(u.h(0,"companions"))
if(x==null)x=C.ah
x=J.wN(x,y.B)
w=A.U(x,x.$ti.i("A.E"))
x=A.w(u.h(0,"dietary"))
v=x==null?null:C.f.B(x)
x=A.a([w.length===0?"Vai sozinho/a":"Vai com "+new A.al(w,new B.be7(),A.a8(w).i("al<1,@>")).a0(0,", ")],y.x)
if(u.h(0,"menu")!=null)x.push(A.Z(u.h(0,"menu")))
x.push(v==null||v.length===0?"sem alergias":v)
return C.e.a0(x,", ")},
gar(d){return this.c}}
var z=a.updateTypes(["D<t<pu>>(at,c)"])
B.be7.prototype={
$1(d){return J.i(d,"name")},
$S:1374}
B.cKG.prototype={
$2(d,e){return this.aFZ(d,e)},
aFZ(a3,a4){var x=0,w=A.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$$2=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:u=4
s=null
u=8
p=$.P().b
p===$&&A.b()
x=11
return A.d(p.R("guest_join_requests").al(0,"id, profile_id, full_name, email, phone, created_at, answers").V("wedding_id",a4).tx(0,"created_at"),$async$$2)
case 11:s=a6
u=4
x=10
break
case 8:u=7
a1=t.pop()
x=A.a9(a1) instanceof A.cP?12:14
break
case 12:p=$.P().b
p===$&&A.b()
x=15
return A.d(p.R("guest_join_requests").al(0,"id, full_name, email, phone, created_at").V("wedding_id",a4).tx(0,"created_at"),$async$$2)
case 15:s=a6
x=13
break
case 14:throw a1
case 13:x=10
break
case 7:x=4
break
case 10:r=A.a([],y.n)
for(p=J.bj(s,y.y),n=A.u(p),p=new A.aj(p,p.gA(p),n.i("aj<V.E>")),m=y.w,l=y.b,k=y.u,n=n.i("V.E");p.q();){j=p.d
q=j==null?n.a(j):j
j=q
i=J.a6(j)
h=A.Z(i.h(j,"id"))
g=A.w(i.h(j,"profile_id"))
f=A.w(i.h(j,"full_name"))
f=(f==null?null:C.f.B(f).length!==0)===!0?A.Z(i.h(j,"full_name")):"Sem nome"
e=A.w(i.h(j,"email"))
d=A.w(i.h(j,"phone"))
a0=A.d9(A.Z(i.h(j,"created_at")))
j=k.a(i.h(j,"answers"))
j=j==null?null:J.h2(j,m,l)
J.bo(r,new B.pu(h,g,f,e,d,a0,j))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
a2=t.pop()
if(A.a9(a2) instanceof A.cP){v=D.of
x=1
break}else throw a2
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$2,w)},
$S:z+0};(function inheritance(){var x=a.inherit
x(B.pu,A.M)
x(B.be7,A.bt)
x(B.cKG,A.cJ)})()
var y={n:A.B("r<pu>"),x:A.B("r<c>"),D:A.B("t<pu>"),y:A.B("a4<c,@>"),B:A.B("a4<@,@>"),w:A.B("c"),b:A.B("@"),d:A.B("t<@>?"),u:A.B("a4<@,@>?")};(function constants(){var x=a.makeConstList
D.of=x([],y.n)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dZN","a02",()=>C.bA.$2$1(new B.cKG(),y.D,y.w))})()};
(a=>{a["/ppihFtHORaQUykafTOxPALD4t4="]=a.current})($__dart_deferred_initializers__);