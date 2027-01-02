((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
d65(d){return typeof d=="number"?new A.aa(A.ji(C.l.G(d)*1000,0),0,!1):null},
d64(d){var x,w,v,u=J.a6(d)
A.a0(u.h(d,"id"))
x=C.l.G(A.dt(u.h(d,"amount_cents")))
w=B.d65(u.h(d,"arrival_date"))
v=B.d65(u.h(d,"created"))
u=A.y(u.h(d,"status"))
return new B.Dx(x,w,v,u==null?"pending":u)},
b1J(d){return y.i.b(d)?J.dv(d,new B.b1K(),y.w).bz(0):C.ad},
cYn(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d)
if(!J.o(j.h(d,"has_account"),!0))return D.MR
x=y.u
w=x.a(j.h(d,"requirements"))
if(w==null)w=C.jd
v=x.a(j.h(d,"bank"))
u=x.a(j.h(d,"balance"))
if(u==null)u=C.jd
x=J.o(j.h(d,"details_submitted"),!0)
t=J.o(j.h(d,"charges_enabled"),!0)
s=J.o(j.h(d,"payouts_enabled"),!0)
r=J.a6(w)
q=B.b1J(r.h(w,"currently_due"))
B.b1J(r.h(w,"eventually_due"))
p=B.b1J(r.h(w,"past_due"))
B.b1J(r.h(w,"pending_verification"))
r=A.y(r.h(w,"disabled_reason"))
o=v==null
n=A.y(o?k:J.i(v,"last4"))
A.y(o?k:J.i(v,"bank_name"))
m=J.a6(u)
l=A.az(m.h(u,"available_cents"))
o=l==null?k:C.l.G(l)
if(o==null)o=0
m=A.az(m.h(u,"pending_cents"))
m=m==null?k:C.l.G(m)
if(m==null)m=0
l=A.y(j.h(d,"payout_schedule"))
if(l==null)l="daily"
j=y.d.a(j.h(d,"payouts"))
if(j==null)j=C.ai
return new B.mL(!0,x,t,s,q,p,r,n,o,m,J.dv(j,new B.b1I(),y.v).bz(0),l)},
HT(d){return B.dHH(d)},
dHH(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$HT=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.d7(d,n,m)
if($.aVO)J.b4(s,"scope","organizer")
x=7
return A.d(o.f8("connect-account",s),$async$HT)
case 7:r=f
s=J.h2(y.B.a(r.a),n,m)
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
return A.m($async$HT,w)},
Dx:function Dx(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
mL:function mL(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
b1K:function b1K(){},
b1I:function b1I(){},
x7:function x7(d,e){this.a=d
this.b=e},
cOP:function cOP(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[120],B)
D=c[350]
B.Dx.prototype={
gaLj(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mL.prototype={
gGy(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.x7.prototype={$ibj:1}
var z=a.updateTypes(["Dx(@)","E<mL>(ar)"])
B.b1K.prototype={
$1(d){return J.cG(d)},
$S:85}
B.b1I.prototype={
$1(d){return B.d64(y.B.a(d))},
$S:z+0}
B.cOP.prototype={
$1(d){return this.aHl(d)},
aHl(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.HT(A.R(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.cYn(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.O,[B.Dx,B.mL,B.x7])
x(A.bD,[B.b1K,B.b1I,B.cOP])})()
A.bI(b.typeUniverse,JSON.parse('{"x7":{"bj":[]}}'))
var y={v:A.C("Dx"),F:A.C("mL"),i:A.C("t<@>"),y:A.C("a4<c,@>"),B:A.C("a4<@,@>"),w:A.C("c"),b:A.C("@"),d:A.C("t<@>?"),u:A.C("a4<@,@>?")};(function constants(){var x=a.makeConstList
D.bzF=x([],A.C("r<Dx>"))
D.MR=new B.mL(!1,!1,!1,!1,C.ad,C.ad,null,null,0,0,D.bzF,"manual")})();(function staticFields(){$.aVO=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e28","zp",()=>C.bw.$1$1(new B.cOP(),y.F))})()};
(a=>{a["PuRd9KLsfNbqajQXNnx18k8C9I0="]=a.current})($__dart_deferred_initializers__);