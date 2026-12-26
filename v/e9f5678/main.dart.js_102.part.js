((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
d9z(d){return typeof d=="number"?new A.aa(A.jl(C.l.G(d)*1000,0),0,!1):null},
d9y(d){var x,w,v,u=J.a7(d)
A.a_(u.h(d,"id"))
x=C.l.G(A.du(u.h(d,"amount_cents")))
w=B.d9z(u.h(d,"arrival_date"))
v=B.d9z(u.h(d,"created"))
u=A.y(u.h(d,"status"))
return new B.DL(x,w,v,u==null?"pending":u)},
b2P(d){return y.i.b(d)?J.dw(d,new B.b2Q(),y.w).bz(0):C.a8},
d0R(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d)
if(!J.p(j.h(d,"has_account"),!0))return D.N6
x=y.u
w=x.a(j.h(d,"requirements"))
if(w==null)w=C.jj
v=x.a(j.h(d,"bank"))
u=x.a(j.h(d,"balance"))
if(u==null)u=C.jj
x=J.p(j.h(d,"details_submitted"),!0)
t=J.p(j.h(d,"charges_enabled"),!0)
s=J.p(j.h(d,"payouts_enabled"),!0)
r=J.a7(w)
q=B.b2P(r.h(w,"currently_due"))
B.b2P(r.h(w,"eventually_due"))
p=B.b2P(r.h(w,"past_due"))
B.b2P(r.h(w,"pending_verification"))
r=A.y(r.h(w,"disabled_reason"))
o=v==null
n=A.y(o?k:J.i(v,"last4"))
A.y(o?k:J.i(v,"bank_name"))
m=J.a7(u)
l=A.az(m.h(u,"available_cents"))
o=l==null?k:C.l.G(l)
if(o==null)o=0
m=A.az(m.h(u,"pending_cents"))
m=m==null?k:C.l.G(m)
if(m==null)m=0
l=A.y(j.h(d,"payout_schedule"))
if(l==null)l="daily"
j=y.d.a(j.h(d,"payouts"))
if(j==null)j=C.aj
return new B.mU(!0,x,t,s,q,p,r,n,o,m,J.dw(j,new B.b2O(),y.v).bz(0),l)},
I2(d){return B.dLq(d)},
dLq(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$I2=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.db(d,n,m)
if($.aWS)J.b4(s,"scope","organizer")
x=7
return A.d(o.f8("connect-account",s),$async$I2)
case 7:r=f
s=J.h4(y.B.a(r.a),n,m)
v=s
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
s=A.a9(k)
if(s instanceof A.py){q=s
p=q.b
s=y.B
if(s.b(p)){o=A.y(J.i(p,"error"))
if(o==null)o="unknown_error"}else o="unknown_error"
s=s.b(p)?A.y(J.i(p,"message")):null
throw A.q(new B.xf(o,s))}else throw k
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$I2,w)},
DL:function DL(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
mU:function mU(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
b2Q:function b2Q(){},
b2O:function b2O(){},
xf:function xf(d,e){this.a=d
this.b=e},
cS3:function cS3(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[125],B)
D=c[365]
B.DL.prototype={
gaLF(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mU.prototype={
gGD(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.xf.prototype={$ibm:1}
var z=a.updateTypes(["DL(@)","E<mU>(aq)"])
B.b2Q.prototype={
$1(d){return J.cK(d)},
$S:95}
B.b2O.prototype={
$1(d){return B.d9y(y.B.a(d))},
$S:z+0}
B.cS3.prototype={
$1(d){return this.aHE(d)},
aHE(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.I2(A.S(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.d0R(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.O,[B.DL,B.mU,B.xf])
x(A.by,[B.b2Q,B.b2O,B.cS3])})()
A.bB(b.typeUniverse,JSON.parse('{"xf":{"bm":[]}}'))
var y={v:A.B("DL"),F:A.B("mU"),i:A.B("t<@>"),y:A.B("a4<c,@>"),B:A.B("a4<@,@>"),w:A.B("c"),b:A.B("@"),d:A.B("t<@>?"),u:A.B("a4<@,@>?")};(function constants(){var x=a.makeConstList
D.bA1=x([],A.B("r<DL>"))
D.N6=new B.mU(!1,!1,!1,!1,C.a8,C.a8,null,null,0,0,D.bA1,"manual")})();(function staticFields(){$.aWS=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e6c","zz",()=>C.bo.$1$1(new B.cS3(),y.F))})()};
(a=>{a["zOie10qMtGZbILO3lzODLQZTsHg="]=a.current})($__dart_deferred_initializers__);