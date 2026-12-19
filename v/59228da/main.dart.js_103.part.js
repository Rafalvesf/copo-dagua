((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
d4x(d){return typeof d=="number"?new A.aa(A.jl(C.k.F(d)*1000,0),0,!1):null},
d4w(d){var x,w,v,u=J.a6(d)
A.Y(u.h(d,"id"))
x=C.k.F(A.ds(u.h(d,"amount_cents")))
w=B.d4x(u.h(d,"arrival_date"))
v=B.d4x(u.h(d,"created"))
u=A.w(u.h(d,"status"))
return new B.Dt(x,w,v,u==null?"pending":u)},
b1z(d){return y.i.b(d)?J.dn(d,new B.b1A(),y.w).bs(0):C.aa},
cWK(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d)
if(!J.o(j.h(d,"has_account"),!0))return D.Mw
x=y.u
w=x.a(j.h(d,"requirements"))
if(w==null)w=C.k3
v=x.a(j.h(d,"bank"))
u=x.a(j.h(d,"balance"))
if(u==null)u=C.k3
x=J.o(j.h(d,"details_submitted"),!0)
t=J.o(j.h(d,"charges_enabled"),!0)
s=J.o(j.h(d,"payouts_enabled"),!0)
r=J.a6(w)
q=B.b1z(r.h(w,"currently_due"))
B.b1z(r.h(w,"eventually_due"))
p=B.b1z(r.h(w,"past_due"))
B.b1z(r.h(w,"pending_verification"))
r=A.w(r.h(w,"disabled_reason"))
o=v==null
n=A.w(o?k:J.i(v,"last4"))
A.w(o?k:J.i(v,"bank_name"))
m=J.a6(u)
l=A.aE(m.h(u,"available_cents"))
o=l==null?k:C.k.F(l)
if(o==null)o=0
m=A.aE(m.h(u,"pending_cents"))
m=m==null?k:C.k.F(m)
if(m==null)m=0
l=A.w(j.h(d,"payout_schedule"))
if(l==null)l="daily"
j=y.d.a(j.h(d,"payouts"))
if(j==null)j=C.ah
return new B.mK(!0,x,t,s,q,p,r,n,o,m,J.dn(j,new B.b1y(),y.v).bs(0),l)},
HR(d){return B.dFX(d)},
dFX(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$HR=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.d8(d,n,m)
if($.aVD)J.b6(s,"scope","organizer")
x=7
return A.d(o.f3("connect-account",s),$async$HR)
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
if(s instanceof A.pq){q=s
p=q.b
s=y.B
if(s.b(p)){o=A.w(J.i(p,"error"))
if(o==null)o="unknown_error"}else o="unknown_error"
s=s.b(p)?A.w(J.i(p,"message")):null
throw A.q(new B.x7(o,s))}else throw k
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$HR,w)},
Dt:function Dt(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
mK:function mK(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
b1A:function b1A(){},
b1y:function b1y(){},
x7:function x7(d,e){this.a=d
this.b=e},
cNk:function cNk(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[126],B)
D=c[364]
B.Dt.prototype={
gPH(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mK.prototype={
gG5(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.x7.prototype={$ibh:1}
var z=a.updateTypes(["Dt(@)","D<mK>(at)"])
B.b1A.prototype={
$1(d){return J.cy(d)},
$S:87}
B.b1y.prototype={
$1(d){return B.d4w(y.B.a(d))},
$S:z+0}
B.cNk.prototype={
$1(d){return this.aGx(d)},
aGx(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.HR(A.S(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.cWK(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.N,[B.Dt,B.mK,B.x7])
x(A.bx,[B.b1A,B.b1y,B.cNk])})()
A.bD(b.typeUniverse,JSON.parse('{"x7":{"bh":[]}}'))
var y={v:A.B("Dt"),F:A.B("mK"),i:A.B("t<@>"),y:A.B("a4<c,@>"),B:A.B("a4<@,@>"),w:A.B("c"),b:A.B("@"),d:A.B("t<@>?"),u:A.B("a4<@,@>?")};(function constants(){var x=a.makeConstList
D.bzn=x([],A.B("r<Dt>"))
D.Mw=new B.mK(!1,!1,!1,!1,C.aa,C.aa,null,null,0,0,D.bzn,"manual")})();(function staticFields(){$.aVD=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0g","zh",()=>C.bz.$1$1(new B.cNk(),y.F))})()};
(a=>{a["9IsYQ55CFNzfSLckoqIVmnxybFk="]=a.current})($__dart_deferred_initializers__);