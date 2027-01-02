((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={qm:function qm(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},blB:function blB(){},d4g:function d4g(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[161],B)
D=c[283]
B.qm.prototype={
gBz(){var x,w=this.r
if(w==null||J.r(w.h(0,"attending"),!1))return null
x=y.d.a(w.h(0,"companions"))
return J.aV(x==null?C.al:x)},
gaAj(){var x,w,v,u=this.r
if(u==null)return null
if(J.r(u.h(0,"attending"),!1))return"Respondeu que n\xe3o vai"
x=y.d.a(u.h(0,"companions"))
if(x==null)x=C.al
x=J.y2(x,y.B)
w=A.X(x,x.$ti.i("D.E"))
x=A.y(u.h(0,"dietary"))
v=x==null?null:C.f.C(x)
x=A.a([w.length===0?"Vai sozinho/a":"Vai com "+new A.am(w,new B.blB(),A.a8(w).i("am<1,@>")).Z(0,", ")],y.x)
if(u.h(0,"menu")!=null)x.push(A.a1(u.h(0,"menu")))
x.push(v==null||v.length===0?"sem alergias":v)
return C.e.Z(x,", ")},
gau(d){return this.c}}
var z=a.updateTypes(["E<q<qm>>(al,c)"])
B.blB.prototype={
$1(d){return J.i(d,"name")},
$S:1477}
B.d4g.prototype={
$2(d,e){return this.aLL(d,e)},
aLL(a3,a4){var x=0,w=A.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$$2=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:u=4
s=null
u=8
p=$.O().b
p===$&&A.b()
x=11
return A.d(p.R("guest_join_requests").ak(0,"id, profile_id, full_name, email, phone, created_at, answers").T("wedding_id",a4).u6(0,"created_at"),$async$$2)
case 11:s=a6
u=4
x=10
break
case 8:u=7
a1=t.pop()
x=A.aa(a1) instanceof A.cP?12:14
break
case 12:p=$.O().b
p===$&&A.b()
x=15
return A.d(p.R("guest_join_requests").ak(0,"id, full_name, email, phone, created_at").T("wedding_id",a4).u6(0,"created_at"),$async$$2)
case 15:s=a6
x=13
break
case 14:throw a1
case 13:x=10
break
case 7:x=4
break
case 10:r=A.a([],y.n)
for(p=J.bc(s,y.y),n=A.x(p),p=new A.ad(p,p.gA(p),n.i("ad<Y.E>")),m=y.w,l=y.b,k=y.u,n=n.i("Y.E");p.p();){j=p.d
q=j==null?n.a(j):j
j=q
i=J.a7(j)
h=A.a1(i.h(j,"id"))
g=A.y(i.h(j,"profile_id"))
f=A.y(i.h(j,"full_name"))
f=(f==null?null:C.f.C(f).length!==0)===!0?A.a1(i.h(j,"full_name")):"Sem nome"
e=A.y(i.h(j,"email"))
d=A.y(i.h(j,"phone"))
a0=A.ds(A.a1(i.h(j,"created_at")))
j=k.a(i.h(j,"answers"))
j=j==null?null:J.hk(j,m,l)
J.b4(r,new B.qm(h,g,f,e,d,a0,j))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
a2=t.pop()
if(A.aa(a2) instanceof A.cP){v=D.lL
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
x(B.qm,A.P)
x(B.blB,A.bt)
x(B.d4g,A.ck)})()
var y={n:A.B("p<qm>"),x:A.B("p<c>"),D:A.B("q<qm>"),y:A.B("a2<c,@>"),B:A.B("a2<@,@>"),w:A.B("c"),b:A.B("@"),d:A.B("q<@>?"),u:A.B("a2<@,@>?")};(function constants(){var x=a.makeConstList
D.lL=x([],y.n)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ep3","a2V",()=>C.by.$2$1(new B.d4g(),y.D,y.w))})()};
(a=>{a["Uc+qw8r7dUqQRDRO64xdycD23Gk="]=a.current})($__dart_deferred_initializers__);