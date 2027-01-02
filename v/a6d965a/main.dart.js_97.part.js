((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dqu(d){return typeof d=="number"?new A.a9(A.jD(C.j.H(d)*1000,0),0,!1):null},
dqt(d){var x,w,v,u=J.a7(d)
A.a0(u.h(d,"id"))
x=C.j.H(A.dx(u.h(d,"amount_cents")))
w=B.dqu(u.h(d,"arrival_date"))
v=B.dqu(u.h(d,"created"))
u=A.y(u.h(d,"status"))
return new B.F6(x,w,v,u==null?"pending":u)},
b7S(d){return y.i.b(d)?J.da(d,new B.b7T(),y.w).bq(0):C.ae},
dh6(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d)
if(!J.r(j.h(d,"has_account"),!0))return D.OL
x=y.u
w=x.a(j.h(d,"requirements"))
if(w==null)w=C.jE
v=x.a(j.h(d,"bank"))
u=x.a(j.h(d,"balance"))
if(u==null)u=C.jE
x=J.r(j.h(d,"details_submitted"),!0)
t=J.r(j.h(d,"charges_enabled"),!0)
s=J.r(j.h(d,"payouts_enabled"),!0)
r=J.a7(w)
q=B.b7S(r.h(w,"currently_due"))
B.b7S(r.h(w,"eventually_due"))
p=B.b7S(r.h(w,"past_due"))
B.b7S(r.h(w,"pending_verification"))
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
return new B.mK(!0,x,t,s,q,p,r,n,o,m,J.da(j,new B.b7R(),y.v).bq(0),l)},
JD(d){return B.e2L(d)},
e2L(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$JD=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.O().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.d5(d,n,m)
if($.b0B)J.b6(s,"scope","organizer")
x=7
return A.d(o.f5("connect-account",s),$async$JD)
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
throw A.t(new B.yq(o,s))}else throw k
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$JD,w)},
F6:function F6(d,e,f,g){var _=this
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
b7T:function b7T(){},
b7R:function b7R(){},
yq:function yq(d,e){this.a=d
this.b=e},
d6h:function d6h(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[163],B)
D=c[413]
B.F6.prototype={
gaQM(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mK.prototype={
gHN(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.yq.prototype={$ibq:1}
var z=a.updateTypes(["F6(@)","E<mK>(al)"])
B.b7T.prototype={
$1(d){return J.cB(d)},
$S:70}
B.b7R.prototype={
$1(d){return B.dqt(y.B.a(d))},
$S:z+0}
B.d6h.prototype={
$1(d){return this.aMj(d)},
aMj(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.JD(A.U(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.dh6(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.P,[B.F6,B.mK,B.yq])
x(A.bs,[B.b7T,B.b7R,B.d6h])})()
A.bt(b.typeUniverse,JSON.parse('{"yq":{"bq":[]}}'))
var y={v:A.B("F6"),F:A.B("mK"),i:A.B("q<@>"),y:A.B("a2<c,@>"),B:A.B("a2<@,@>"),w:A.B("c"),b:A.B("@"),d:A.B("q<@>?"),u:A.B("a2<@,@>?")};(function constants(){var x=a.makeConstList
D.bD6=x([],A.B("p<F6>"))
D.OL=new B.mK(!1,!1,!1,!1,C.ae,C.ae,null,null,0,0,D.bD6,"manual")})();(function staticFields(){$.b0B=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"epj","vQ",()=>C.bi.$1$1(new B.d6h(),y.F))})()};
(a=>{a["XYvN79BGdMi1g73x6sr7CZigvH4="]=a.current})($__dart_deferred_initializers__);