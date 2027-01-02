((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
d7w(d){return typeof d=="number"?new A.aa(A.ji(C.l.G(d)*1000,0),0,!1):null},
d7v(d){var x,w,v,u=J.a7(d)
A.X(u.h(d,"id"))
x=C.l.G(A.dt(u.h(d,"amount_cents")))
w=B.d7w(u.h(d,"arrival_date"))
v=B.d7w(u.h(d,"created"))
u=A.x(u.h(d,"status"))
return new B.DA(x,w,v,u==null?"pending":u)},
b26(d){return y.i.b(d)?J.dv(d,new B.b27(),y.w).by(0):C.ac},
cZO(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d)
if(!J.o(j.h(d,"has_account"),!0))return D.MV
x=y.u
w=x.a(j.h(d,"requirements"))
if(w==null)w=C.jf
v=x.a(j.h(d,"bank"))
u=x.a(j.h(d,"balance"))
if(u==null)u=C.jf
x=J.o(j.h(d,"details_submitted"),!0)
t=J.o(j.h(d,"charges_enabled"),!0)
s=J.o(j.h(d,"payouts_enabled"),!0)
r=J.a7(w)
q=B.b26(r.h(w,"currently_due"))
B.b26(r.h(w,"eventually_due"))
p=B.b26(r.h(w,"past_due"))
B.b26(r.h(w,"pending_verification"))
r=A.x(r.h(w,"disabled_reason"))
o=v==null
n=A.x(o?k:J.i(v,"last4"))
A.x(o?k:J.i(v,"bank_name"))
m=J.a7(u)
l=A.ay(m.h(u,"available_cents"))
o=l==null?k:C.l.G(l)
if(o==null)o=0
m=A.ay(m.h(u,"pending_cents"))
m=m==null?k:C.l.G(m)
if(m==null)m=0
l=A.x(j.h(d,"payout_schedule"))
if(l==null)l="daily"
j=y.d.a(j.h(d,"payouts"))
if(j==null)j=C.ai
return new B.mN(!0,x,t,s,q,p,r,n,o,m,J.dv(j,new B.b25(),y.v).by(0),l)},
HT(d){return B.dJc(d)},
dJc(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$HT=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.d7(d,n,m)
if($.aWb)J.b4(s,"scope","organizer")
x=7
return A.d(o.f9("connect-account",s),$async$HT)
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
if(s instanceof A.pv){q=s
p=q.b
s=y.B
if(s.b(p)){o=A.x(J.i(p,"error"))
if(o==null)o="unknown_error"}else o="unknown_error"
s=s.b(p)?A.x(J.i(p,"message")):null
throw A.q(new B.xb(o,s))}else throw k
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$HT,w)},
DA:function DA(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
mN:function mN(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
b27:function b27(){},
b25:function b25(){},
xb:function xb(d,e){this.a=d
this.b=e},
cQa:function cQa(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[121],B)
D=c[351]
B.DA.prototype={
gaLw(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mN.prototype={
gGA(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.xb.prototype={$ibj:1}
var z=a.updateTypes(["DA(@)","E<mN>(ar)"])
B.b27.prototype={
$1(d){return J.cG(d)},
$S:89}
B.b25.prototype={
$1(d){return B.d7v(y.B.a(d))},
$S:z+0}
B.cQa.prototype={
$1(d){return this.aHx(d)},
aHx(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.HT(A.R(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.cZO(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.P,[B.DA,B.mN,B.xb])
x(A.bE,[B.b27,B.b25,B.cQa])})()
A.bI(b.typeUniverse,JSON.parse('{"xb":{"bj":[]}}'))
var y={v:A.C("DA"),F:A.C("mN"),i:A.C("t<@>"),y:A.C("a4<c,@>"),B:A.C("a4<@,@>"),w:A.C("c"),b:A.C("@"),d:A.C("t<@>?"),u:A.C("a4<@,@>?")};(function constants(){var x=a.makeConstList
D.bA7=x([],A.C("r<DA>"))
D.MV=new B.mN(!1,!1,!1,!1,C.ac,C.ac,null,null,0,0,D.bA7,"manual")})();(function staticFields(){$.aWb=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e3O","zu",()=>C.bv.$1$1(new B.cQa(),y.F))})()};
(a=>{a["gsVTi/+6MM5VGZOBWboeGFmB2lc="]=a.current})($__dart_deferred_initializers__);