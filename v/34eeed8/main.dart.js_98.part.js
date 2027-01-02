((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dqE(d){return typeof d=="number"?new A.a9(A.jC(C.j.H(d)*1000,0),0,!1):null},
dqD(d){var x,w,v,u=J.a7(d)
A.a1(u.h(d,"id"))
x=C.j.H(A.dw(u.h(d,"amount_cents")))
w=B.dqE(u.h(d,"arrival_date"))
v=B.dqE(u.h(d,"created"))
u=A.y(u.h(d,"status"))
return new B.F5(x,w,v,u==null?"pending":u)},
b80(d){return y.i.b(d)?J.da(d,new B.b81(),y.w).bq(0):C.ad},
dhj(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d)
if(!J.q(j.h(d,"has_account"),!0))return D.OO
x=y.u
w=x.a(j.h(d,"requirements"))
if(w==null)w=C.jI
v=x.a(j.h(d,"bank"))
u=x.a(j.h(d,"balance"))
if(u==null)u=C.jI
x=J.q(j.h(d,"details_submitted"),!0)
t=J.q(j.h(d,"charges_enabled"),!0)
s=J.q(j.h(d,"payouts_enabled"),!0)
r=J.a7(w)
q=B.b80(r.h(w,"currently_due"))
B.b80(r.h(w,"eventually_due"))
p=B.b80(r.h(w,"past_due"))
B.b80(r.h(w,"pending_verification"))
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
if(j==null)j=C.al
return new B.mM(!0,x,t,s,q,p,r,n,o,m,J.da(j,new B.b8_(),y.v).bq(0),l)},
JA(d){return B.e2Q(d)},
e2Q(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$JA=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.O().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.d7(d,n,m)
if($.b0K)J.b6(s,"scope","organizer")
x=7
return A.d(o.f5("connect-account",s),$async$JA)
case 7:r=f
s=J.hk(y.B.a(r.a),n,m)
v=s
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
s=A.aa(k)
if(s instanceof A.p3){q=s
p=q.b
s=y.B
if(s.b(p)){o=A.y(J.i(p,"error"))
if(o==null)o="unknown_error"}else o="unknown_error"
s=s.b(p)?A.y(J.i(p,"message")):null
throw A.t(new B.yr(o,s))}else throw k
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$JA,w)},
F5:function F5(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
mM:function mM(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
b81:function b81(){},
b8_:function b8_(){},
yr:function yr(d,e){this.a=d
this.b=e},
d6r:function d6r(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[163],B)
D=c[414]
B.F5.prototype={
gaQO(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mM.prototype={
gHR(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.yr.prototype={$ibq:1}
var z=a.updateTypes(["F5(@)","E<mM>(al)"])
B.b81.prototype={
$1(d){return J.cC(d)},
$S:71}
B.b8_.prototype={
$1(d){return B.dqD(y.B.a(d))},
$S:z+0}
B.d6r.prototype={
$1(d){return this.aMl(d)},
aMl(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.JA(A.U(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.dhj(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.P,[B.F5,B.mM,B.yr])
x(A.bs,[B.b81,B.b8_,B.d6r])})()
A.bt(b.typeUniverse,JSON.parse('{"yr":{"bq":[]}}'))
var y={v:A.B("F5"),F:A.B("mM"),i:A.B("r<@>"),y:A.B("a2<c,@>"),B:A.B("a2<@,@>"),w:A.B("c"),b:A.B("@"),d:A.B("r<@>?"),u:A.B("a2<@,@>?")};(function constants(){var x=a.makeConstList
D.bDm=x([],A.B("p<F5>"))
D.OO=new B.mM(!1,!1,!1,!1,C.ad,C.ad,null,null,0,0,D.bDm,"manual")})();(function staticFields(){$.b0K=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"epn","vP",()=>C.bk.$1$1(new B.d6r(),y.F))})()};
(a=>{a["uBjrep6DPEBa5ZYbx3+rQo2N7PI="]=a.current})($__dart_deferred_initializers__);