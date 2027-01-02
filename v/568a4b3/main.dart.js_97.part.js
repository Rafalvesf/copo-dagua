((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dqW(d){return typeof d=="number"?new A.a9(A.jD(C.j.H(d)*1000,0),0,!1):null},
dqV(d){var x,w,v,u=J.a7(d)
A.a1(u.h(d,"id"))
x=C.j.H(A.dy(u.h(d,"amount_cents")))
w=B.dqW(u.h(d,"arrival_date"))
v=B.dqW(u.h(d,"created"))
u=A.y(u.h(d,"status"))
return new B.F9(x,w,v,u==null?"pending":u)},
b8_(d){return y.i.b(d)?J.db(d,new B.b80(),y.w).bq(0):C.ae},
dhx(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d)
if(!J.r(j.h(d,"has_account"),!0))return D.OR
x=y.u
w=x.a(j.h(d,"requirements"))
if(w==null)w=C.jH
v=x.a(j.h(d,"bank"))
u=x.a(j.h(d,"balance"))
if(u==null)u=C.jH
x=J.r(j.h(d,"details_submitted"),!0)
t=J.r(j.h(d,"charges_enabled"),!0)
s=J.r(j.h(d,"payouts_enabled"),!0)
r=J.a7(w)
q=B.b8_(r.h(w,"currently_due"))
B.b8_(r.h(w,"eventually_due"))
p=B.b8_(r.h(w,"past_due"))
B.b8_(r.h(w,"pending_verification"))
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
return new B.mL(!0,x,t,s,q,p,r,n,o,m,J.db(j,new B.b7Z(),y.v).bq(0),l)},
JE(d){return B.e3i(d)},
e3i(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$JE=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.O().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.d5(d,n,m)
if($.b0J)J.b7(s,"scope","organizer")
x=7
return A.d(o.f5("connect-account",s),$async$JE)
case 7:r=f
s=J.hj(y.B.a(r.a),n,m)
v=s
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
s=A.aa(k)
if(s instanceof A.p2){q=s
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
return A.m($async$JE,w)},
F9:function F9(d,e,f,g){var _=this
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
b80:function b80(){},
b7Z:function b7Z(){},
yr:function yr(d,e){this.a=d
this.b=e},
d6I:function d6I(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[163],B)
D=c[413]
B.F9.prototype={
gaQS(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mL.prototype={
gHQ(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.yr.prototype={$ibq:1}
var z=a.updateTypes(["F9(@)","E<mL>(al)"])
B.b80.prototype={
$1(d){return J.cB(d)},
$S:70}
B.b7Z.prototype={
$1(d){return B.dqV(y.B.a(d))},
$S:z+0}
B.d6I.prototype={
$1(d){return this.aMp(d)},
aMp(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.JE(A.U(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.dhx(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.P,[B.F9,B.mL,B.yr])
x(A.bs,[B.b80,B.b7Z,B.d6I])})()
A.bt(b.typeUniverse,JSON.parse('{"yr":{"bq":[]}}'))
var y={v:A.B("F9"),F:A.B("mL"),i:A.B("q<@>"),y:A.B("a2<c,@>"),B:A.B("a2<@,@>"),w:A.B("c"),b:A.B("@"),d:A.B("q<@>?"),u:A.B("a2<@,@>?")};(function constants(){var x=a.makeConstList
D.bDp=x([],A.B("p<F9>"))
D.OR=new B.mL(!1,!1,!1,!1,C.ae,C.ae,null,null,0,0,D.bDp,"manual")})();(function staticFields(){$.b0J=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"epR","vS",()=>C.bi.$1$1(new B.d6I(),y.F))})()};
(a=>{a["yHYrfPMGW7Gb3eYFnJZV1G59A1I="]=a.current})($__dart_deferred_initializers__);