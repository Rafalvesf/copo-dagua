((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
d48(d){return typeof d=="number"?new A.aa(A.jl(C.k.F(d)*1000,0),0,!1):null},
d47(d){var x,w,v,u=J.a6(d)
A.a_(u.h(d,"id"))
x=C.k.F(A.ds(u.h(d,"amount_cents")))
w=B.d48(u.h(d,"arrival_date"))
v=B.d48(u.h(d,"created"))
u=A.x(u.h(d,"status"))
return new B.Ds(x,w,v,u==null?"pending":u)},
b1n(d){return y.i.b(d)?J.dl(d,new B.b1o(),y.w).bv(0):C.a9},
cWp(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d)
if(!J.o(j.h(d,"has_account"),!0))return D.Mu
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
q=B.b1n(r.h(w,"currently_due"))
B.b1n(r.h(w,"eventually_due"))
p=B.b1n(r.h(w,"past_due"))
B.b1n(r.h(w,"pending_verification"))
r=A.x(r.h(w,"disabled_reason"))
o=v==null
n=A.x(o?k:J.i(v,"last4"))
A.x(o?k:J.i(v,"bank_name"))
m=J.a6(u)
l=A.aF(m.h(u,"available_cents"))
o=l==null?k:C.k.F(l)
if(o==null)o=0
m=A.aF(m.h(u,"pending_cents"))
m=m==null?k:C.k.F(m)
if(m==null)m=0
l=A.x(j.h(d,"payout_schedule"))
if(l==null)l="daily"
j=y.d.a(j.h(d,"payouts"))
if(j==null)j=C.ai
return new B.mK(!0,x,t,s,q,p,r,n,o,m,J.dl(j,new B.b1m(),y.v).bv(0),l)},
HN(d){return B.dFx(d)},
dFx(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$HN=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.d7(d,n,m)
if($.aVu)J.b6(s,"scope","organizer")
x=7
return A.d(o.f2("connect-account",s),$async$HN)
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
if(s instanceof A.pq){q=s
p=q.b
s=y.B
if(s.b(p)){o=A.x(J.i(p,"error"))
if(o==null)o="unknown_error"}else o="unknown_error"
s=s.b(p)?A.x(J.i(p,"message")):null
throw A.q(new B.x5(o,s))}else throw k
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$HN,w)},
Ds:function Ds(d,e,f,g){var _=this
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
b1o:function b1o(){},
b1m:function b1m(){},
x5:function x5(d,e){this.a=d
this.b=e},
cN_:function cN_(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[128],B)
D=c[372]
B.Ds.prototype={
gPH(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mK.prototype={
gG5(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.x5.prototype={$ibg:1}
var z=a.updateTypes(["Ds(@)","D<mK>(at)"])
B.b1o.prototype={
$1(d){return J.cy(d)},
$S:85}
B.b1m.prototype={
$1(d){return B.d47(y.B.a(d))},
$S:z+0}
B.cN_.prototype={
$1(d){return this.aGu(d)},
aGu(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.HN(A.S(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.cWp(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.M,[B.Ds,B.mK,B.x5])
x(A.bv,[B.b1o,B.b1m,B.cN_])})()
A.bC(b.typeUniverse,JSON.parse('{"x5":{"bg":[]}}'))
var y={v:A.B("Ds"),F:A.B("mK"),i:A.B("t<@>"),y:A.B("a4<c,@>"),B:A.B("a4<@,@>"),w:A.B("c"),b:A.B("@"),d:A.B("t<@>?"),u:A.B("a4<@,@>?")};(function constants(){var x=a.makeConstList
D.bzf=x([],A.B("r<Ds>"))
D.Mu=new B.mK(!1,!1,!1,!1,C.a9,C.a9,null,null,0,0,D.bzf,"manual")})();(function staticFields(){$.aVu=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_P","zg",()=>C.bH.$1$1(new B.cN_(),y.F))})()};
(a=>{a["iWV7U8fxn0AD65S3XAxL2GMUYWI="]=a.current})($__dart_deferred_initializers__);