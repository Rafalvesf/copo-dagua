((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
d5i(d){return typeof d=="number"?new A.aa(A.jm(C.l.G(d)*1000,0),0,!1):null},
d5h(d){var x,w,v,u=J.a6(d)
A.X(u.h(d,"id"))
x=C.l.G(A.ds(u.h(d,"amount_cents")))
w=B.d5i(u.h(d,"arrival_date"))
v=B.d5i(u.h(d,"created"))
u=A.w(u.h(d,"status"))
return new B.Dy(x,w,v,u==null?"pending":u)},
b1J(d){return y.i.b(d)?J.dl(d,new B.b1K(),y.w).bt(0):C.aa},
cXv(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d)
if(!J.o(j.h(d,"has_account"),!0))return D.MD
x=y.u
w=x.a(j.h(d,"requirements"))
if(w==null)w=C.jf
v=x.a(j.h(d,"bank"))
u=x.a(j.h(d,"balance"))
if(u==null)u=C.jf
x=J.o(j.h(d,"details_submitted"),!0)
t=J.o(j.h(d,"charges_enabled"),!0)
s=J.o(j.h(d,"payouts_enabled"),!0)
r=J.a6(w)
q=B.b1J(r.h(w,"currently_due"))
B.b1J(r.h(w,"eventually_due"))
p=B.b1J(r.h(w,"past_due"))
B.b1J(r.h(w,"pending_verification"))
r=A.w(r.h(w,"disabled_reason"))
o=v==null
n=A.w(o?k:J.i(v,"last4"))
A.w(o?k:J.i(v,"bank_name"))
m=J.a6(u)
l=A.aC(m.h(u,"available_cents"))
o=l==null?k:C.l.G(l)
if(o==null)o=0
m=A.aC(m.h(u,"pending_cents"))
m=m==null?k:C.l.G(m)
if(m==null)m=0
l=A.w(j.h(d,"payout_schedule"))
if(l==null)l="daily"
j=y.d.a(j.h(d,"payouts"))
if(j==null)j=C.ai
return new B.mL(!0,x,t,s,q,p,r,n,o,m,J.dl(j,new B.b1I(),y.v).bt(0),l)},
HX(d){return B.dGM(d)},
dGM(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$HX=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.O().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.d8(d,n,m)
if($.aVO)J.b6(s,"scope","organizer")
x=7
return A.d(o.f3("connect-account",s),$async$HX)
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
if(s instanceof A.pu){q=s
p=q.b
s=y.B
if(s.b(p)){o=A.w(J.i(p,"error"))
if(o==null)o="unknown_error"}else o="unknown_error"
s=s.b(p)?A.w(J.i(p,"message")):null
throw A.q(new B.x9(o,s))}else throw k
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$HX,w)},
Dy:function Dy(d,e,f,g){var _=this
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
b1K:function b1K(){},
b1I:function b1I(){},
x9:function x9(d,e){this.a=d
this.b=e},
cO4:function cO4(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[126],B)
D=c[366]
B.Dy.prototype={
gPH(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mL.prototype={
gG5(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.x9.prototype={$ibi:1}
var z=a.updateTypes(["Dy(@)","D<mL>(ar)"])
B.b1K.prototype={
$1(d){return J.cy(d)},
$S:86}
B.b1I.prototype={
$1(d){return B.d5h(y.B.a(d))},
$S:z+0}
B.cO4.prototype={
$1(d){return this.aGA(d)},
aGA(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.HX(A.S(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.cXv(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.M,[B.Dy,B.mL,B.x9])
x(A.bw,[B.b1K,B.b1I,B.cO4])})()
A.bG(b.typeUniverse,JSON.parse('{"x9":{"bi":[]}}'))
var y={v:A.C("Dy"),F:A.C("mL"),i:A.C("t<@>"),y:A.C("a4<c,@>"),B:A.C("a4<@,@>"),w:A.C("c"),b:A.C("@"),d:A.C("t<@>?"),u:A.C("a4<@,@>?")};(function constants(){var x=a.makeConstList
D.bzL=x([],A.C("r<Dy>"))
D.MD=new B.mL(!1,!1,!1,!1,C.aa,C.aa,null,null,0,0,D.bzL,"manual")})();(function staticFields(){$.aVO=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e19","zo",()=>C.bu.$1$1(new B.cO4(),y.F))})()};
(a=>{a["6UkuIVphT7f+ogCdJU+G2RTjXQc="]=a.current})($__dart_deferred_initializers__);