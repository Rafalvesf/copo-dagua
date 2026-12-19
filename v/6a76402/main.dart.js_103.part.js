((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
d3Z(d){return typeof d=="number"?new A.aa(A.jj(C.l.F(d)*1000,0),0,!1):null},
d3Y(d){var x,w,v,u=J.a6(d)
A.Y(u.h(d,"id"))
x=C.l.F(A.dn(u.h(d,"amount_cents")))
w=B.d3Z(u.h(d,"arrival_date"))
v=B.d3Z(u.h(d,"created"))
u=A.x(u.h(d,"status"))
return new B.Dr(x,w,v,u==null?"pending":u)},
b1c(d){return y.i.b(d)?J.dq(d,new B.b1d(),y.w).bv(0):C.aa},
cWh(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d)
if(!J.o(j.h(d,"has_account"),!0))return D.Mh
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
q=B.b1c(r.h(w,"currently_due"))
B.b1c(r.h(w,"eventually_due"))
p=B.b1c(r.h(w,"past_due"))
B.b1c(r.h(w,"pending_verification"))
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
return new B.mK(!0,x,t,s,q,p,r,n,o,m,J.dq(j,new B.b1b(),y.v).bv(0),l)},
HP(d){return B.dFs(d)},
dFs(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$HP=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.d4(d,n,m)
if($.aVh)J.b5(s,"scope","organizer")
x=7
return A.d(o.f2("connect-account",s),$async$HP)
case 7:r=f
s=J.h_(y.B.a(r.a),n,m)
v=s
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
s=A.a9(k)
if(s instanceof A.pp){q=s
p=q.b
s=y.B
if(s.b(p)){o=A.x(J.h(p,"error"))
if(o==null)o="unknown_error"}else o="unknown_error"
s=s.b(p)?A.x(J.h(p,"message")):null
throw A.q(new B.x4(o,s))}else throw k
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$HP,w)},
Dr:function Dr(d,e,f,g){var _=this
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
b1d:function b1d(){},
b1b:function b1b(){},
x4:function x4(d,e){this.a=d
this.b=e},
cMR:function cMR(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[125],B)
D=c[358]
B.Dr.prototype={
gPz(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mK.prototype={
gG2(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.x4.prototype={$ibi:1}
var z=a.updateTypes(["Dr(@)","D<mK>(at)"])
B.b1d.prototype={
$1(d){return J.cv(d)},
$S:87}
B.b1b.prototype={
$1(d){return B.d3Y(y.B.a(d))},
$S:z+0}
B.cMR.prototype={
$1(d){return this.aGg(d)},
aGg(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.HP(A.S(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.cWh(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.M,[B.Dr,B.mK,B.x4])
x(A.bx,[B.b1d,B.b1b,B.cMR])})()
A.bF(b.typeUniverse,JSON.parse('{"x4":{"bi":[]}}'))
var y={v:A.B("Dr"),F:A.B("mK"),i:A.B("t<@>"),y:A.B("a4<c,@>"),B:A.B("a4<@,@>"),w:A.B("c"),b:A.B("@"),d:A.B("t<@>?"),u:A.B("a4<@,@>?")};(function constants(){var x=a.makeConstList
D.byO=x([],A.B("r<Dr>"))
D.Mh=new B.mK(!1,!1,!1,!1,C.aa,C.aa,null,null,0,0,D.byO,"manual")})();(function staticFields(){$.aVh=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_O","zj",()=>C.bw.$1$1(new B.cMR(),y.F))})()};
(a=>{a["rf72DZFc0ODtt29JCHzdnW35O8I="]=a.current})($__dart_deferred_initializers__);