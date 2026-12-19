((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
d4k(d){return typeof d=="number"?new A.aa(A.jj(C.l.F(d)*1000,0),0,!1):null},
d4j(d){var x,w,v,u=J.a6(d)
A.X(u.h(d,"id"))
x=C.l.F(A.dq(u.h(d,"amount_cents")))
w=B.d4k(u.h(d,"arrival_date"))
v=B.d4k(u.h(d,"created"))
u=A.x(u.h(d,"status"))
return new B.Dt(x,w,v,u==null?"pending":u)},
b1h(d){return y.i.b(d)?J.ds(d,new B.b1i(),y.w).bw(0):C.ab},
cWD(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d)
if(!J.o(j.h(d,"has_account"),!0))return D.Ml
x=y.u
w=x.a(j.h(d,"requirements"))
if(w==null)w=C.jc
v=x.a(j.h(d,"bank"))
u=x.a(j.h(d,"balance"))
if(u==null)u=C.jc
x=J.o(j.h(d,"details_submitted"),!0)
t=J.o(j.h(d,"charges_enabled"),!0)
s=J.o(j.h(d,"payouts_enabled"),!0)
r=J.a6(w)
q=B.b1h(r.h(w,"currently_due"))
B.b1h(r.h(w,"eventually_due"))
p=B.b1h(r.h(w,"past_due"))
B.b1h(r.h(w,"pending_verification"))
r=A.x(r.h(w,"disabled_reason"))
o=v==null
n=A.x(o?k:J.h(v,"last4"))
A.x(o?k:J.h(v,"bank_name"))
m=J.a6(u)
l=A.aC(m.h(u,"available_cents"))
o=l==null?k:C.l.F(l)
if(o==null)o=0
m=A.aC(m.h(u,"pending_cents"))
m=m==null?k:C.l.F(m)
if(m==null)m=0
l=A.x(j.h(d,"payout_schedule"))
if(l==null)l="daily"
j=y.d.a(j.h(d,"payouts"))
if(j==null)j=C.ai
return new B.mM(!0,x,t,s,q,p,r,n,o,m,J.ds(j,new B.b1g(),y.v).bw(0),l)},
HR(d){return B.dFP(d)},
dFP(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$HR=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.d5(d,n,m)
if($.aVm)J.b5(s,"scope","organizer")
x=7
return A.d(o.f2("connect-account",s),$async$HR)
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
if(s instanceof A.pr){q=s
p=q.b
s=y.B
if(s.b(p)){o=A.x(J.h(p,"error"))
if(o==null)o="unknown_error"}else o="unknown_error"
s=s.b(p)?A.x(J.h(p,"message")):null
throw A.q(new B.x5(o,s))}else throw k
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$HR,w)},
Dt:function Dt(d,e,f,g){var _=this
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
b1i:function b1i(){},
b1g:function b1g(){},
x5:function x5(d,e){this.a=d
this.b=e},
cNa:function cNa(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[125],B)
D=c[357]
B.Dt.prototype={
gPA(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mM.prototype={
gG3(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.x5.prototype={$ibi:1}
var z=a.updateTypes(["Dt(@)","D<mM>(at)"])
B.b1i.prototype={
$1(d){return J.cv(d)},
$S:87}
B.b1g.prototype={
$1(d){return B.d4j(y.B.a(d))},
$S:z+0}
B.cNa.prototype={
$1(d){return this.aGm(d)},
aGm(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.HR(A.R(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.cWD(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.N,[B.Dt,B.mM,B.x5])
x(A.bx,[B.b1i,B.b1g,B.cNa])})()
A.bG(b.typeUniverse,JSON.parse('{"x5":{"bi":[]}}'))
var y={v:A.C("Dt"),F:A.C("mM"),i:A.C("t<@>"),y:A.C("a4<c,@>"),B:A.C("a4<@,@>"),w:A.C("c"),b:A.C("@"),d:A.C("t<@>?"),u:A.C("a4<@,@>?")};(function constants(){var x=a.makeConstList
D.byQ=x([],A.C("r<Dt>"))
D.Ml=new B.mM(!1,!1,!1,!1,C.ab,C.ab,null,null,0,0,D.byQ,"manual")})();(function staticFields(){$.aVm=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0a","zk",()=>C.bw.$1$1(new B.cNa(),y.F))})()};
(a=>{a["2t23BqLjIzRZvj9zwXDwlqENRRM="]=a.current})($__dart_deferred_initializers__);