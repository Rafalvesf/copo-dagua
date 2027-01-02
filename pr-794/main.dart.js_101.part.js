((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cZ_(d){return typeof d=="number"?new A.aa(A.kY(C.l.G(d)*1000,0),0,!1):null},
cYZ(d){var x,w,v,u=J.a4(d)
A.Z(u.h(d,"id"))
x=C.l.G(A.dk(u.h(d,"amount_cents")))
w=B.cZ_(u.h(d,"arrival_date"))
v=B.cZ_(u.h(d,"created"))
u=A.x(u.h(d,"status"))
return new B.CM(x,w,v,u==null?"pending":u)},
aYY(d){return y.i.b(d)?J.dp(d,new B.aYZ(),y.w).bt(0):C.ac},
cQE(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a4(d)
if(!J.n(j.h(d,"has_account"),!0))return D.Me
x=y.u
w=x.a(j.h(d,"requirements"))
if(w==null)w=C.ot
v=x.a(j.h(d,"bank"))
u=x.a(j.h(d,"balance"))
if(u==null)u=C.ot
x=J.n(j.h(d,"details_submitted"),!0)
t=J.n(j.h(d,"charges_enabled"),!0)
s=J.n(j.h(d,"payouts_enabled"),!0)
r=J.a4(w)
q=B.aYY(r.h(w,"currently_due"))
B.aYY(r.h(w,"eventually_due"))
p=B.aYY(r.h(w,"past_due"))
B.aYY(r.h(w,"pending_verification"))
r=A.x(r.h(w,"disabled_reason"))
o=v==null
n=A.x(o?k:J.h(v,"last4"))
A.x(o?k:J.h(v,"bank_name"))
m=J.a4(u)
l=A.ax(m.h(u,"available_cents"))
o=l==null?k:C.l.G(l)
if(o==null)o=0
m=A.ax(m.h(u,"pending_cents"))
m=m==null?k:C.l.G(m)
if(m==null)m=0
l=A.x(j.h(d,"payout_schedule"))
if(l==null)l="daily"
j=y.d.a(j.h(d,"payouts"))
if(j==null)j=C.ai
return new B.mk(!0,x,t,s,q,p,r,n,o,m,J.dp(j,new B.aYX(),y.v).bt(0),l)},
H0(d){return B.dxd(d)},
dxd(d){var x=0,w=A.m(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$H0=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.d9(d,n,m)
if($.aSk)J.be(s,"scope","organizer")
x=7
return A.d(o.eY("connect-account",s),$async$H0)
case 7:r=f
s=J.fU(y.B.a(r.a),n,m)
v=s
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
s=A.ad(k)
if(s instanceof A.p3){q=s
p=q.b
s=y.B
if(s.b(p)){o=A.x(J.h(p,"error"))
if(o==null)o="unknown_error"}else o="unknown_error"
s=s.b(p)?A.x(J.h(p,"message")):null
throw A.p(new B.wu(o,s))}else throw k
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$H0,w)},
CM:function CM(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
mk:function mk(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.r=i
_.x=j
_.y=k
_.Q=l
_.as=m
_.at=n
_.ax=o},
aYZ:function aYZ(){},
aYX:function aYX(){},
wu:function wu(d,e){this.a=d
this.b=e},
cHl:function cHl(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[121],B)
D=c[350]
B.CM.prototype={
gaIz(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mk.prototype={
gFC(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.wu.prototype={$ibk:1}
var z=a.updateTypes(["CM(@)","F<mk>(aq)"])
B.aYZ.prototype={
$1(d){return J.cX(d)},
$S:82}
B.aYX.prototype={
$1(d){return B.cYZ(y.B.a(d))},
$S:z+0}
B.cHl.prototype={
$1(d){return this.aEQ(d)},
aEQ(d){var x=0,w=A.m(y.F),v,u
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.H0(A.T(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.cQE(f)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.O,[B.CM,B.mk,B.wu])
x(A.bA,[B.aYZ,B.aYX,B.cHl])})()
A.bH(b.typeUniverse,JSON.parse('{"wu":{"bk":[]}}'))
var y={v:A.A("CM"),F:A.A("mk"),i:A.A("r<@>"),y:A.A("a5<c,@>"),B:A.A("a5<@,@>"),w:A.A("c"),b:A.A("@"),d:A.A("r<@>?"),u:A.A("a5<@,@>?")};(function constants(){var x=a.makeConstList
D.byx=x([],A.A("q<CM>"))
D.Me=new B.mk(!1,!1,!1,!1,C.ac,C.ac,null,null,0,0,D.byx,"manual")})();(function staticFields(){$.aSk=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dRF","yI",()=>C.bv.$1$1(new B.cHl(),y.F))})()};
(a=>{a["JvWKcq+egBPhk4oasFrddDdQshk="]=a.current})($__dart_deferred_initializers__);