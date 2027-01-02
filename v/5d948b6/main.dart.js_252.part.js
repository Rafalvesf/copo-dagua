((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={pD:function pD(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},bg6:function bg6(){},cRr:function cRr(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[144],B)
D=c[254]
B.pD.prototype={
gAE(){var x,w=this.r
if(w==null||J.o(w.h(0,"attending"),!1))return null
x=y.d.a(w.h(0,"companions"))
return J.aS(x==null?C.aj:x)},
gawk(){var x,w,v,u=this.r
if(u==null)return null
if(J.o(u.h(0,"attending"),!1))return"Respondeu que n\xe3o vai"
x=y.d.a(u.h(0,"companions"))
if(x==null)x=C.aj
x=J.x6(x,y.B)
w=A.W(x,x.$ti.i("z.E"))
x=A.y(u.h(0,"dietary"))
v=x==null?null:C.f.B(x)
x=A.a([w.length===0?"Vai sozinho/a":"Vai com "+new A.ao(w,new B.bg6(),A.a8(w).i("ao<1,@>")).Z(0,", ")],y.x)
if(u.h(0,"menu")!=null)x.push(A.a_(u.h(0,"menu")))
x.push(v==null||v.length===0?"sem alergias":v)
return C.e.Z(x,", ")},
gaq(d){return this.c}}
var z=a.updateTypes(["E<t<pD>>(aq,c)"])
B.bg6.prototype={
$1(d){return J.i(d,"name")},
$S:1441}
B.cRr.prototype={
$2(d,e){return this.aHj(d,e)},
aHj(a3,a4){var x=0,w=A.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$$2=A.j(function(a5,a6){if(a5===1){t.push(a6)
x=u}for(;;)switch(x){case 0:u=4
s=null
u=8
p=$.Q().b
p===$&&A.b()
x=11
return A.d(p.S("guest_join_requests").ak(0,"id, profile_id, full_name, email, phone, created_at, answers").U("wedding_id",a4).BW(0,"created_at"),$async$$2)
case 11:s=a6
u=4
x=10
break
case 8:u=7
a1=t.pop()
x=A.a9(a1) instanceof A.cI?12:14
break
case 12:p=$.Q().b
p===$&&A.b()
x=15
return A.d(p.S("guest_join_requests").ak(0,"id, full_name, email, phone, created_at").U("wedding_id",a4).BW(0,"created_at"),$async$$2)
case 15:s=a6
x=13
break
case 14:throw a1
case 13:x=10
break
case 7:x=4
break
case 10:r=A.a([],y.n)
for(p=J.bg(s,y.y),n=A.v(p),p=new A.ab(p,p.gA(p),n.i("ab<X.E>")),m=y.w,l=y.b,k=y.u,n=n.i("X.E");p.q();){j=p.d
q=j==null?n.a(j):j
j=q
i=J.a7(j)
h=A.a_(i.h(j,"id"))
g=A.y(i.h(j,"profile_id"))
f=A.y(i.h(j,"full_name"))
f=(f==null?null:C.f.B(f).length!==0)===!0?A.a_(i.h(j,"full_name")):"Sem nome"
e=A.y(i.h(j,"email"))
d=A.y(i.h(j,"phone"))
a0=A.de(A.a_(i.h(j,"created_at")))
j=k.a(i.h(j,"answers"))
j=j==null?null:J.h_(j,m,l)
J.bd(r,new B.pD(h,g,f,e,d,a0,j))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
a2=t.pop()
if(A.a9(a2) instanceof A.cI){v=D.li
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
x(B.pD,A.O)
x(B.bg6,A.bw)
x(B.cRr,A.cq)})()
var y={n:A.A("r<pD>"),x:A.A("r<c>"),D:A.A("t<pD>"),y:A.A("a4<c,@>"),B:A.A("a4<@,@>"),w:A.A("c"),b:A.A("@"),d:A.A("t<@>?"),u:A.A("a4<@,@>?")};(function constants(){var x=a.makeConstList
D.li=x([],y.n)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e7B","Rp",()=>C.bB.$2$1(new B.cRr(),y.D,y.w))})()};
(a=>{a["Qpj6CBrdwMJcfcykizdv6baI3m8="]=a.current})($__dart_deferred_initializers__);