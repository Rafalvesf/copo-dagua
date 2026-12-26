((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
d3P(d){return typeof d=="number"?new A.aa(A.jj(C.k.G(d)*1000,0),0,!1):null},
d3O(d){var x,w,v,u=J.a6(d)
A.Z(u.h(d,"id"))
x=C.k.G(A.dr(u.h(d,"amount_cents")))
w=B.d3P(u.h(d,"arrival_date"))
v=B.d3P(u.h(d,"created"))
u=A.w(u.h(d,"status"))
return new B.Do(x,w,v,u==null?"pending":u)},
b1e(d){return y.i.b(d)?J.dl(d,new B.b1f(),y.w).bx(0):C.a7},
cW5(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d)
if(!J.o(j.h(d,"has_account"),!0))return D.Mq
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
o=l==null?k:C.k.G(l)
if(o==null)o=0
m=A.aF(m.h(u,"pending_cents"))
m=m==null?k:C.k.G(m)
if(m==null)m=0
l=A.w(j.h(d,"payout_schedule"))
if(l==null)l="daily"
j=y.d.a(j.h(d,"payouts"))
if(j==null)j=C.ah
return new B.mK(!0,x,t,s,q,p,r,n,o,m,J.dl(j,new B.b1d(),y.v).bx(0),l)},
HJ(d){return B.dF7(d)},
dF7(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$HJ=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.d7(d,n,m)
if($.aVj)J.b5(s,"scope","organizer")
x=7
return A.d(o.f2("connect-account",s),$async$HJ)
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
return A.m($async$HJ,w)},
Do:function Do(d,e,f,g){var _=this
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
b1f:function b1f(){},
b1d:function b1d(){},
x7:function x7(d,e){this.a=d
this.b=e},
cMI:function cMI(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[124],B)
D=c[352]
B.Do.prototype={
gPE(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mK.prototype={
gG7(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.x7.prototype={$ibg:1}
var z=a.updateTypes(["Do(@)","D<mK>(at)"])
B.b1f.prototype={
$1(d){return J.cy(d)},
$S:82}
B.b1d.prototype={
$1(d){return B.d3O(y.B.a(d))},
$S:z+0}
B.cMI.prototype={
$1(d){return this.aGs(d)},
aGs(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.HJ(A.R(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.cW5(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.M,[B.Do,B.mK,B.x7])
x(A.bC,[B.b1f,B.b1d,B.cMI])})()
A.bE(b.typeUniverse,JSON.parse('{"x7":{"bg":[]}}'))
var y={v:A.C("Do"),F:A.C("mK"),i:A.C("t<@>"),y:A.C("a5<c,@>"),B:A.C("a5<@,@>"),w:A.C("c"),b:A.C("@"),d:A.C("t<@>?"),u:A.C("a5<@,@>?")};(function constants(){var x=a.makeConstList
D.byO=x([],A.C("r<Do>"))
D.Mq=new B.mK(!1,!1,!1,!1,C.a7,C.a7,null,null,0,0,D.byO,"manual")})();(function staticFields(){$.aVj=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_m","zf",()=>C.bG.$1$1(new B.cMI(),y.F))})()};
(a=>{a["6qpk4xB9EaYcJEhxNCGmA0HFA4w="]=a.current})($__dart_deferred_initializers__);