((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
d6D(d){return typeof d=="number"?new A.aa(A.ji(C.l.G(d)*1000,0),0,!1):null},
d6C(d){var x,w,v,u=J.a6(d)
A.Z(u.h(d,"id"))
x=C.l.G(A.dt(u.h(d,"amount_cents")))
w=B.d6D(u.h(d,"arrival_date"))
v=B.d6D(u.h(d,"created"))
u=A.y(u.h(d,"status"))
return new B.Dz(x,w,v,u==null?"pending":u)},
b1P(d){return y.i.b(d)?J.dv(d,new B.b1Q(),y.w).bz(0):C.ad},
cYV(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d)
if(!J.o(j.h(d,"has_account"),!0))return D.MR
x=y.u
w=x.a(j.h(d,"requirements"))
if(w==null)w=C.je
v=x.a(j.h(d,"bank"))
u=x.a(j.h(d,"balance"))
if(u==null)u=C.je
x=J.o(j.h(d,"details_submitted"),!0)
t=J.o(j.h(d,"charges_enabled"),!0)
s=J.o(j.h(d,"payouts_enabled"),!0)
r=J.a6(w)
q=B.b1P(r.h(w,"currently_due"))
B.b1P(r.h(w,"eventually_due"))
p=B.b1P(r.h(w,"past_due"))
B.b1P(r.h(w,"pending_verification"))
r=A.y(r.h(w,"disabled_reason"))
o=v==null
n=A.y(o?k:J.i(v,"last4"))
A.y(o?k:J.i(v,"bank_name"))
m=J.a6(u)
l=A.ay(m.h(u,"available_cents"))
o=l==null?k:C.l.G(l)
if(o==null)o=0
m=A.ay(m.h(u,"pending_cents"))
m=m==null?k:C.l.G(m)
if(m==null)m=0
l=A.y(j.h(d,"payout_schedule"))
if(l==null)l="daily"
j=y.d.a(j.h(d,"payouts"))
if(j==null)j=C.ai
return new B.mM(!0,x,t,s,q,p,r,n,o,m,J.dv(j,new B.b1O(),y.v).bz(0),l)},
HV(d){return B.dIf(d)},
dIf(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$HV=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.d7(d,n,m)
if($.aVU)J.b4(s,"scope","organizer")
x=7
return A.d(o.f8("connect-account",s),$async$HV)
case 7:r=f
s=J.h3(y.B.a(r.a),n,m)
v=s
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
s=A.a9(k)
if(s instanceof A.pr){q=s
p=q.b
s=y.B
if(s.b(p)){o=A.y(J.i(p,"error"))
if(o==null)o="unknown_error"}else o="unknown_error"
s=s.b(p)?A.y(J.i(p,"message")):null
throw A.q(new B.x7(o,s))}else throw k
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$HV,w)},
Dz:function Dz(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
mM:function mM(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
b1Q:function b1Q(){},
b1O:function b1O(){},
x7:function x7(d,e){this.a=d
this.b=e},
cPj:function cPj(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[120],B)
D=c[349]
B.Dz.prototype={
gaLr(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mM.prototype={
gGz(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.x7.prototype={$ibj:1}
var z=a.updateTypes(["Dz(@)","E<mM>(at)"])
B.b1Q.prototype={
$1(d){return J.cG(d)},
$S:86}
B.b1O.prototype={
$1(d){return B.d6C(y.B.a(d))},
$S:z+0}
B.cPj.prototype={
$1(d){return this.aHs(d)},
aHs(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.HV(A.R(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.cYV(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.P,[B.Dz,B.mM,B.x7])
x(A.bE,[B.b1Q,B.b1O,B.cPj])})()
A.bI(b.typeUniverse,JSON.parse('{"x7":{"bj":[]}}'))
var y={v:A.D("Dz"),F:A.D("mM"),i:A.D("t<@>"),y:A.D("a4<c,@>"),B:A.D("a4<@,@>"),w:A.D("c"),b:A.D("@"),d:A.D("t<@>?"),u:A.D("a4<@,@>?")};(function constants(){var x=a.makeConstList
D.bzM=x([],A.D("r<Dz>"))
D.MR=new B.mM(!1,!1,!1,!1,C.ad,C.ad,null,null,0,0,D.bzM,"manual")})();(function staticFields(){$.aVU=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e2K","zr",()=>C.bw.$1$1(new B.cPj(),y.F))})()};
(a=>{a["z4exwC3F2hj+klu219bimrC+hsM="]=a.current})($__dart_deferred_initializers__);