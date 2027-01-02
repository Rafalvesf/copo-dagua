((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
d5D(d){return typeof d=="number"?new A.aa(A.jk(C.l.G(d)*1000,0),0,!1):null},
d5C(d){var x,w,v,u=J.a6(d)
A.Y(u.h(d,"id"))
x=C.l.G(A.dq(u.h(d,"amount_cents")))
w=B.d5D(u.h(d,"arrival_date"))
v=B.d5D(u.h(d,"created"))
u=A.x(u.h(d,"status"))
return new B.Dw(x,w,v,u==null?"pending":u)},
b1w(d){return y.i.b(d)?J.ds(d,new B.b1x(),y.w).bw(0):C.ab},
cXT(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d)
if(!J.o(j.h(d,"has_account"),!0))return D.MC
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
q=B.b1w(r.h(w,"currently_due"))
B.b1w(r.h(w,"eventually_due"))
p=B.b1w(r.h(w,"past_due"))
B.b1w(r.h(w,"pending_verification"))
r=A.x(r.h(w,"disabled_reason"))
o=v==null
n=A.x(o?k:J.i(v,"last4"))
A.x(o?k:J.i(v,"bank_name"))
m=J.a6(u)
l=A.aC(m.h(u,"available_cents"))
o=l==null?k:C.l.G(l)
if(o==null)o=0
m=A.aC(m.h(u,"pending_cents"))
m=m==null?k:C.l.G(m)
if(m==null)m=0
l=A.x(j.h(d,"payout_schedule"))
if(l==null)l="daily"
j=y.d.a(j.h(d,"payouts"))
if(j==null)j=C.ai
return new B.mN(!0,x,t,s,q,p,r,n,o,m,J.ds(j,new B.b1v(),y.v).bw(0),l)},
HV(d){return B.dHa(d)},
dHa(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$HV=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.d7(d,n,m)
if($.aVA)J.b5(s,"scope","organizer")
x=7
return A.d(o.f4("connect-account",s),$async$HV)
case 7:r=f
s=J.h0(y.B.a(r.a),n,m)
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
if(s.b(p)){o=A.x(J.i(p,"error"))
if(o==null)o="unknown_error"}else o="unknown_error"
s=s.b(p)?A.x(J.i(p,"message")):null
throw A.q(new B.x6(o,s))}else throw k
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$HV,w)},
Dw:function Dw(d,e,f,g){var _=this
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
b1x:function b1x(){},
b1v:function b1v(){},
x6:function x6(d,e){this.a=d
this.b=e},
cOq:function cOq(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[124],B)
D=c[361]
B.Dw.prototype={
gPE(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mN.prototype={
gG4(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.x6.prototype={$ibj:1}
var z=a.updateTypes(["Dw(@)","D<mN>(at)"])
B.b1x.prototype={
$1(d){return J.cw(d)},
$S:90}
B.b1v.prototype={
$1(d){return B.d5C(y.B.a(d))},
$S:z+0}
B.cOq.prototype={
$1(d){return this.aGw(d)},
aGw(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.HV(A.R(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.cXT(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.N,[B.Dw,B.mN,B.x6])
x(A.bu,[B.b1x,B.b1v,B.cOq])})()
A.bF(b.typeUniverse,JSON.parse('{"x6":{"bj":[]}}'))
var y={v:A.B("Dw"),F:A.B("mN"),i:A.B("t<@>"),y:A.B("a4<c,@>"),B:A.B("a4<@,@>"),w:A.B("c"),b:A.B("@"),d:A.B("t<@>?"),u:A.B("a4<@,@>?")};(function constants(){var x=a.makeConstList
D.bz7=x([],A.B("r<Dw>"))
D.MC=new B.mN(!1,!1,!1,!1,C.ab,C.ab,null,null,0,0,D.bz7,"manual")})();(function staticFields(){$.aVA=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e1x","zm",()=>C.bw.$1$1(new B.cOq(),y.F))})()};
(a=>{a["hZeGYPB06FevihmuNzrRZLW/Rx8="]=a.current})($__dart_deferred_initializers__);