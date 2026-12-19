((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
d3L(d){return typeof d=="number"?new A.aa(A.jj(C.k.F(d)*1000,0),0,!1):null},
d3K(d){var x,w,v,u=J.a6(d)
A.a_(u.h(d,"id"))
x=C.k.F(A.ds(u.h(d,"amount_cents")))
w=B.d3L(u.h(d,"arrival_date"))
v=B.d3L(u.h(d,"created"))
u=A.w(u.h(d,"status"))
return new B.Dq(x,w,v,u==null?"pending":u)},
b1f(d){return y.i.b(d)?J.dm(d,new B.b1g(),y.w).bx(0):C.a7},
cW3(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d)
if(!J.o(j.h(d,"has_account"),!0))return D.Mo
x=y.u
w=x.a(j.h(d,"requirements"))
if(w==null)w=C.k4
v=x.a(j.h(d,"bank"))
u=x.a(j.h(d,"balance"))
if(u==null)u=C.k4
x=J.o(j.h(d,"details_submitted"),!0)
t=J.o(j.h(d,"charges_enabled"),!0)
s=J.o(j.h(d,"payouts_enabled"),!0)
r=J.a6(w)
q=B.b1f(r.h(w,"currently_due"))
B.b1f(r.h(w,"eventually_due"))
p=B.b1f(r.h(w,"past_due"))
B.b1f(r.h(w,"pending_verification"))
r=A.w(r.h(w,"disabled_reason"))
o=v==null
n=A.w(o?k:J.i(v,"last4"))
A.w(o?k:J.i(v,"bank_name"))
m=J.a6(u)
l=A.aF(m.h(u,"available_cents"))
o=l==null?k:C.k.F(l)
if(o==null)o=0
m=A.aF(m.h(u,"pending_cents"))
m=m==null?k:C.k.F(m)
if(m==null)m=0
l=A.w(j.h(d,"payout_schedule"))
if(l==null)l="daily"
j=y.d.a(j.h(d,"payouts"))
if(j==null)j=C.ah
return new B.mK(!0,x,t,s,q,p,r,n,o,m,J.dm(j,new B.b1e(),y.v).bx(0),l)},
HN(d){return B.dF4(d)},
dF4(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$HN=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.d7(d,n,m)
if($.aVl)J.b4(s,"scope","organizer")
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
return A.m($async$HN,w)},
Dq:function Dq(d,e,f,g){var _=this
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
b1g:function b1g(){},
b1e:function b1e(){},
x8:function x8(d,e){this.a=d
this.b=e},
cMI:function cMI(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[126],B)
D=c[362]
B.Dq.prototype={
gPF(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mK.prototype={
gG7(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.x8.prototype={$ibg:1}
var z=a.updateTypes(["Dq(@)","D<mK>(at)"])
B.b1g.prototype={
$1(d){return J.cx(d)},
$S:83}
B.b1e.prototype={
$1(d){return B.d3K(y.B.a(d))},
$S:z+0}
B.cMI.prototype={
$1(d){return this.aGt(d)},
aGt(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.HN(A.R(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.cW3(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.L,[B.Dq,B.mK,B.x8])
x(A.bw,[B.b1g,B.b1e,B.cMI])})()
A.br(b.typeUniverse,JSON.parse('{"x8":{"bg":[]}}'))
var y={v:A.A("Dq"),F:A.A("mK"),i:A.A("t<@>"),y:A.A("a5<c,@>"),B:A.A("a5<@,@>"),w:A.A("c"),b:A.A("@"),d:A.A("t<@>?"),u:A.A("a5<@,@>?")};(function constants(){var x=a.makeConstList
D.bz4=x([],A.A("r<Dq>"))
D.Mo=new B.mK(!1,!1,!1,!1,C.a7,C.a7,null,null,0,0,D.bz4,"manual")})();(function staticFields(){$.aVl=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_h","zi",()=>C.bG.$1$1(new B.cMI(),y.F))})()};
(a=>{a["/8gQ0gxFfrLEvqKks7UbBVoqgs4="]=a.current})($__dart_deferred_initializers__);