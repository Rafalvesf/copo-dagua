((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={ps:function ps(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},bec:function bec(){},cKR:function cKR(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[140],B)
D=c[257]
B.ps.prototype={
gAm(){var x,w=this.r
if(w==null||J.o(w.h(0,"attending"),!1))return null
x=y.d.a(w.h(0,"companions"))
return J.aT(x==null?C.ai:x)},
gav_(){var x,w,v,u=this.r
if(u==null)return null
if(J.o(u.h(0,"attending"),!1))return"Respondeu que n\xe3o vai"
x=y.d.a(u.h(0,"companions"))
if(x==null)x=C.ai
x=J.wK(x,y.B)
w=A.V(x,x.$ti.i("A.E"))
x=A.x(u.h(0,"dietary"))
v=x==null?null:C.f.B(x)
x=A.a([w.length===0?"Vai sozinho/a":"Vai com "+new A.al(w,new B.bec(),A.a8(w).i("al<1,@>")).a2(0,", ")],y.x)
if(u.h(0,"menu")!=null)x.push(A.a_(u.h(0,"menu")))
x.push(v==null||v.length===0?"sem alergias":v)
return C.e.a2(x,", ")},
gaq(d){return this.c}}
var z=a.updateTypes(["D<t<ps>>(at,c)"])
B.bec.prototype={
$1(d){return J.i(d,"name")},
$S:1376}
B.cKR.prototype={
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
for(p=J.bi(s,y.y),n=A.u(p),p=new A.ah(p,p.gA(p),n.i("ah<U.E>")),m=y.w,l=y.b,k=y.u,n=n.i("U.E");p.q();){j=p.d
q=j==null?n.a(j):j
j=q
i=J.a6(j)
h=A.a_(i.h(j,"id"))
g=A.x(i.h(j,"profile_id"))
f=A.x(i.h(j,"full_name"))
f=(f==null?null:C.f.B(f).length!==0)===!0?A.a_(i.h(j,"full_name")):"Sem nome"
e=A.x(i.h(j,"email"))
d=A.x(i.h(j,"phone"))
a0=A.d9(A.a_(i.h(j,"created_at")))
j=k.a(i.h(j,"answers"))
j=j==null?null:J.h2(j,m,l)
J.bo(r,new B.ps(h,g,f,e,d,a0,j))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
a2=t.pop()
if(A.a9(a2) instanceof A.cP){v=D.oh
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
x(B.ps,A.M)
x(B.bec,A.bv)
x(B.cKR,A.cL)})()
var y={n:A.B("r<ps>"),x:A.B("r<c>"),D:A.B("t<ps>"),y:A.B("a4<c,@>"),B:A.B("a4<@,@>"),w:A.B("c"),b:A.B("@"),d:A.B("t<@>?"),u:A.B("a4<@,@>?")};(function constants(){var x=a.makeConstList
D.oh=x([],y.n)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_3","a07",()=>C.bC.$2$1(new B.cKR(),y.D,y.w))})()};
(a=>{a["OqbNaxp92/5SwJ/rIdupKIsSFlc="]=a.current})($__dart_deferred_initializers__);