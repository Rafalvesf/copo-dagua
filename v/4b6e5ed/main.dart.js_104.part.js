((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
d3K(d){return typeof d=="number"?new A.aa(A.jj(C.k.F(d)*1000,0),0,!1):null},
d3J(d){var x,w,v,u=J.a6(d)
A.a0(u.h(d,"id"))
x=C.k.F(A.ds(u.h(d,"amount_cents")))
w=B.d3K(u.h(d,"arrival_date"))
v=B.d3K(u.h(d,"created"))
u=A.w(u.h(d,"status"))
return new B.Dp(x,w,v,u==null?"pending":u)},
b1e(d){return y.i.b(d)?J.dm(d,new B.b1f(),y.w).bx(0):C.a7},
cW2(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d)
if(!J.o(j.h(d,"has_account"),!0))return D.Mo
x=y.u
w=x.a(j.h(d,"requirements"))
if(w==null)w=C.k4
v=x.a(j.h(d,"bank"))
u=x.a(j.h(d,"balance"))
if(u==null)u=C.k4
x=J.o(j.h(d,"details_submitted"),!0)
t=J.o(j.h(d,"charges_enabled"),!0)
s=J.o(j.h(d,"payouts_enabled"),!0)
r=J.a6(w)
q=B.b1e(r.h(w,"currently_due"))
B.b1e(r.h(w,"eventually_due"))
p=B.b1e(r.h(w,"past_due"))
B.b1e(r.h(w,"pending_verification"))
r=A.w(r.h(w,"disabled_reason"))
o=v==null
n=A.w(o?k:J.i(v,"last4"))
A.w(o?k:J.i(v,"bank_name"))
m=J.a6(u)
l=A.aF(m.h(u,"available_cents"))
o=l==null?k:C.k.F(l)
if(o==null)o=0
m=A.aF(m.h(u,"pending_cents"))
m=m==null?k:C.k.F(m)
if(m==null)m=0
l=A.w(j.h(d,"payout_schedule"))
if(l==null)l="daily"
j=y.d.a(j.h(d,"payouts"))
if(j==null)j=C.ai
return new B.mJ(!0,x,t,s,q,p,r,n,o,m,J.dm(j,new B.b1d(),y.v).bx(0),l)},
HM(d){return B.dF3(d)},
dF3(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$HM=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.d7(d,n,m)
if($.aVk)J.b3(s,"scope","organizer")
x=7
return A.d(o.f2("connect-account",s),$async$HM)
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
return A.m($async$HM,w)},
Dp:function Dp(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
mJ:function mJ(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
b1f:function b1f(){},
b1d:function b1d(){},
x7:function x7(d,e){this.a=d
this.b=e},
cMH:function cMH(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[126],B)
D=c[362]
B.Dp.prototype={
gPF(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mJ.prototype={
gG7(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.x7.prototype={$ibf:1}
var z=a.updateTypes(["Dp(@)","D<mJ>(at)"])
B.b1f.prototype={
$1(d){return J.cx(d)},
$S:83}
B.b1d.prototype={
$1(d){return B.d3J(y.B.a(d))},
$S:z+0}
B.cMH.prototype={
$1(d){return this.aGt(d)},
aGt(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.HM(A.R(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.cW2(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.L,[B.Dp,B.mJ,B.x7])
x(A.bv,[B.b1f,B.b1d,B.cMH])})()
A.bq(b.typeUniverse,JSON.parse('{"x7":{"bf":[]}}'))
var y={v:A.A("Dp"),F:A.A("mJ"),i:A.A("t<@>"),y:A.A("a5<c,@>"),B:A.A("a5<@,@>"),w:A.A("c"),b:A.A("@"),d:A.A("t<@>?"),u:A.A("a5<@,@>?")};(function constants(){var x=a.makeConstList
D.bz2=x([],A.A("r<Dp>"))
D.Mo=new B.mJ(!1,!1,!1,!1,C.a7,C.a7,null,null,0,0,D.bz2,"manual")})();(function staticFields(){$.aVk=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_g","zh",()=>C.bG.$1$1(new B.cMH(),y.F))})()};
(a=>{a["ot9uaq2dsN6kSW5bDxFTWScWiac="]=a.current})($__dart_deferred_initializers__);