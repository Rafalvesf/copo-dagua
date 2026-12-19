((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
d3Z(d){return typeof d=="number"?new A.ab(A.jl(C.k.F(d)*1000,0),0,!1):null},
d3Y(d){var x,w,v,u=J.a6(d)
A.Z(u.h(d,"id"))
x=C.k.F(A.ds(u.h(d,"amount_cents")))
w=B.d3Z(u.h(d,"arrival_date"))
v=B.d3Z(u.h(d,"created"))
u=A.w(u.h(d,"status"))
return new B.Dq(x,w,v,u==null?"pending":u)},
b1i(d){return y.i.b(d)?J.dn(d,new B.b1j(),y.w).bs(0):C.a8},
cWe(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d)
if(!J.o(j.h(d,"has_account"),!0))return D.Mt
x=y.u
w=x.a(j.h(d,"requirements"))
if(w==null)w=C.k2
v=x.a(j.h(d,"bank"))
u=x.a(j.h(d,"balance"))
if(u==null)u=C.k2
x=J.o(j.h(d,"details_submitted"),!0)
t=J.o(j.h(d,"charges_enabled"),!0)
s=J.o(j.h(d,"payouts_enabled"),!0)
r=J.a6(w)
q=B.b1i(r.h(w,"currently_due"))
B.b1i(r.h(w,"eventually_due"))
p=B.b1i(r.h(w,"past_due"))
B.b1i(r.h(w,"pending_verification"))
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
if(j==null)j=C.ah
return new B.mL(!0,x,t,s,q,p,r,n,o,m,J.dn(j,new B.b1h(),y.v).bs(0),l)},
HM(d){return B.dFj(d)},
dFj(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$HM=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.d7(d,n,m)
if($.aVo)J.b5(s,"scope","organizer")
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
if(s instanceof A.ps){q=s
p=q.b
s=y.B
if(s.b(p)){o=A.w(J.i(p,"error"))
if(o==null)o="unknown_error"}else o="unknown_error"
s=s.b(p)?A.w(J.i(p,"message")):null
throw A.q(new B.x8(o,s))}else throw k
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$HM,w)},
Dq:function Dq(d,e,f,g){var _=this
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
b1j:function b1j(){},
b1h:function b1h(){},
x8:function x8(d,e){this.a=d
this.b=e},
cMP:function cMP(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[126],B)
D=c[367]
B.Dq.prototype={
gPG(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mL.prototype={
gG8(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.x8.prototype={$ibg:1}
var z=a.updateTypes(["Dq(@)","D<mL>(at)"])
B.b1j.prototype={
$1(d){return J.cy(d)},
$S:88}
B.b1h.prototype={
$1(d){return B.d3Y(y.B.a(d))},
$S:z+0}
B.cMP.prototype={
$1(d){return this.aGu(d)},
aGu(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.HM(A.R(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.cWe(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.M,[B.Dq,B.mL,B.x8])
x(A.bt,[B.b1j,B.b1h,B.cMP])})()
A.bD(b.typeUniverse,JSON.parse('{"x8":{"bg":[]}}'))
var y={v:A.B("Dq"),F:A.B("mL"),i:A.B("t<@>"),y:A.B("a4<c,@>"),B:A.B("a4<@,@>"),w:A.B("c"),b:A.B("@"),d:A.B("t<@>?"),u:A.B("a4<@,@>?")};(function constants(){var x=a.makeConstList
D.byO=x([],A.B("r<Dq>"))
D.Mt=new B.mL(!1,!1,!1,!1,C.a8,C.a8,null,null,0,0,D.byO,"manual")})();(function staticFields(){$.aVo=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_y","zi",()=>C.bF.$1$1(new B.cMP(),y.F))})()};
(a=>{a["W1QbHkFRRB8qnP0wPNHt22U/LYY="]=a.current})($__dart_deferred_initializers__);