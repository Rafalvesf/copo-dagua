((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
d4X(d){return typeof d=="number"?new A.ab(A.jm(C.l.G(d)*1000,0),0,!1):null},
d4W(d){var x,w,v,u=J.a6(d)
A.Y(u.h(d,"id"))
x=C.l.G(A.ds(u.h(d,"amount_cents")))
w=B.d4X(u.h(d,"arrival_date"))
v=B.d4X(u.h(d,"created"))
u=A.w(u.h(d,"status"))
return new B.Dv(x,w,v,u==null?"pending":u)},
b1F(d){return y.i.b(d)?J.dn(d,new B.b1G(),y.w).bt(0):C.aa},
cX9(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d)
if(!J.o(j.h(d,"has_account"),!0))return D.MA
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
q=B.b1F(r.h(w,"currently_due"))
B.b1F(r.h(w,"eventually_due"))
p=B.b1F(r.h(w,"past_due"))
B.b1F(r.h(w,"pending_verification"))
r=A.w(r.h(w,"disabled_reason"))
o=v==null
n=A.w(o?k:J.i(v,"last4"))
A.w(o?k:J.i(v,"bank_name"))
m=J.a6(u)
l=A.aD(m.h(u,"available_cents"))
o=l==null?k:C.l.G(l)
if(o==null)o=0
m=A.aD(m.h(u,"pending_cents"))
m=m==null?k:C.l.G(m)
if(m==null)m=0
l=A.w(j.h(d,"payout_schedule"))
if(l==null)l="daily"
j=y.d.a(j.h(d,"payouts"))
if(j==null)j=C.ai
return new B.mL(!0,x,t,s,q,p,r,n,o,m,J.dn(j,new B.b1E(),y.v).bt(0),l)},
HV(d){return B.dGp(d)},
dGp(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$HV=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.d8(d,n,m)
if($.aVK)J.b6(s,"scope","organizer")
x=7
return A.d(o.f3("connect-account",s),$async$HV)
case 7:r=f
s=J.h1(y.B.a(r.a),n,m)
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
return A.m($async$HV,w)},
Dv:function Dv(d,e,f,g){var _=this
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
b1G:function b1G(){},
b1E:function b1E(){},
x8:function x8(d,e){this.a=d
this.b=e},
cNJ:function cNJ(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[126],B)
D=c[364]
B.Dv.prototype={
gPI(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mL.prototype={
gG4(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.x8.prototype={$ibi:1}
var z=a.updateTypes(["Dv(@)","D<mL>(at)"])
B.b1G.prototype={
$1(d){return J.cy(d)},
$S:87}
B.b1E.prototype={
$1(d){return B.d4W(y.B.a(d))},
$S:z+0}
B.cNJ.prototype={
$1(d){return this.aGz(d)},
aGz(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.HV(A.S(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.cX9(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.N,[B.Dv,B.mL,B.x8])
x(A.by,[B.b1G,B.b1E,B.cNJ])})()
A.bE(b.typeUniverse,JSON.parse('{"x8":{"bi":[]}}'))
var y={v:A.C("Dv"),F:A.C("mL"),i:A.C("t<@>"),y:A.C("a4<c,@>"),B:A.C("a4<@,@>"),w:A.C("c"),b:A.C("@"),d:A.C("t<@>?"),u:A.C("a4<@,@>?")};(function constants(){var x=a.makeConstList
D.bzF=x([],A.C("r<Dv>"))
D.MA=new B.mL(!1,!1,!1,!1,C.aa,C.aa,null,null,0,0,D.bzF,"manual")})();(function staticFields(){$.aVK=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0L","zl",()=>C.bv.$1$1(new B.cNJ(),y.F))})()};
(a=>{a["aEehbV8c5aL2Qc7lzPmK49f01YY="]=a.current})($__dart_deferred_initializers__);