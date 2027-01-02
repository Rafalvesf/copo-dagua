((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dn3(d){return typeof d=="number"?new A.a9(A.jv(C.j.H(d)*1000,0),0,!1):null},
dn2(d){var x,w,v,u=J.a7(d)
A.a0(u.h(d,"id"))
x=C.j.H(A.dt(u.h(d,"amount_cents")))
w=B.dn3(u.h(d,"arrival_date"))
v=B.dn3(u.h(d,"created"))
u=A.y(u.h(d,"status"))
return new B.F_(x,w,v,u==null?"pending":u)},
b7b(d){return y.i.b(d)?J.d8(d,new B.b7c(),y.w).bs(0):C.ad},
ddN(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d)
if(!J.p(j.h(d,"has_account"),!0))return D.Oz
x=y.u
w=x.a(j.h(d,"requirements"))
if(w==null)w=C.jA
v=x.a(j.h(d,"bank"))
u=x.a(j.h(d,"balance"))
if(u==null)u=C.jA
x=J.p(j.h(d,"details_submitted"),!0)
t=J.p(j.h(d,"charges_enabled"),!0)
s=J.p(j.h(d,"payouts_enabled"),!0)
r=J.a7(w)
q=B.b7b(r.h(w,"currently_due"))
B.b7b(r.h(w,"eventually_due"))
p=B.b7b(r.h(w,"past_due"))
B.b7b(r.h(w,"pending_verification"))
r=A.y(r.h(w,"disabled_reason"))
o=v==null
n=A.y(o?k:J.i(v,"last4"))
A.y(o?k:J.i(v,"bank_name"))
m=J.a7(u)
l=A.az(m.h(u,"available_cents"))
o=l==null?k:C.j.H(l)
if(o==null)o=0
m=A.az(m.h(u,"pending_cents"))
m=m==null?k:C.j.H(m)
if(m==null)m=0
l=A.y(j.h(d,"payout_schedule"))
if(l==null)l="daily"
j=y.d.a(j.h(d,"payouts"))
if(j==null)j=C.ak
return new B.mK(!0,x,t,s,q,p,r,n,o,m,J.d8(j,new B.b7a(),y.v).bs(0),l)},
Jr(d){return B.e_3(d)},
e_3(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$Jr=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.d5(d,n,m)
if($.b_V)J.b5(s,"scope","organizer")
x=7
return A.d(o.f5("connect-account",s),$async$Jr)
case 7:r=f
s=J.hf(y.B.a(r.a),n,m)
v=s
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
s=A.aa(k)
if(s instanceof A.oY){q=s
p=q.b
s=y.B
if(s.b(p)){o=A.y(J.i(p,"error"))
if(o==null)o="unknown_error"}else o="unknown_error"
s=s.b(p)?A.y(J.i(p,"message")):null
throw A.t(new B.yn(o,s))}else throw k
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Jr,w)},
F_:function F_(d,e,f,g){var _=this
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
b7c:function b7c(){},
b7a:function b7a(){},
yn:function yn(d,e){this.a=d
this.b=e},
d3c:function d3c(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[158],B)
D=c[402]
B.F_.prototype={
gaPP(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mK.prototype={
gHF(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.yn.prototype={$ibr:1}
var z=a.updateTypes(["F_(@)","E<mK>(al)"])
B.b7c.prototype={
$1(d){return J.cB(d)},
$S:70}
B.b7a.prototype={
$1(d){return B.dn2(y.B.a(d))},
$S:z+0}
B.d3c.prototype={
$1(d){return this.aLo(d)},
aLo(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.Jr(A.T(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.ddN(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.O,[B.F_,B.mK,B.yn])
x(A.bt,[B.b7c,B.b7a,B.d3c])})()
A.bw(b.typeUniverse,JSON.parse('{"yn":{"br":[]}}'))
var y={v:A.A("F_"),F:A.A("mK"),i:A.A("r<@>"),y:A.A("a2<c,@>"),B:A.A("a2<@,@>"),w:A.A("c"),b:A.A("@"),d:A.A("r<@>?"),u:A.A("a2<@,@>?")};(function constants(){var x=a.makeConstList
D.bCN=x([],A.A("q<F_>"))
D.Oz=new B.mK(!1,!1,!1,!1,C.ad,C.ad,null,null,0,0,D.bCN,"manual")})();(function staticFields(){$.b_V=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"elv","vL",()=>C.bl.$1$1(new B.d3c(),y.F))})()};
(a=>{a["n2CzsMDABsGCtwvpPTgN8fRZAIs="]=a.current})($__dart_deferred_initializers__);