((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dbb(d){return typeof d=="number"?new A.aa(A.jk(C.l.G(d)*1000,0),0,!1):null},
dba(d){var x,w,v,u=J.a7(d)
A.a_(u.h(d,"id"))
x=C.l.G(A.du(u.h(d,"amount_cents")))
w=B.dbb(u.h(d,"arrival_date"))
v=B.dbb(u.h(d,"created"))
u=A.y(u.h(d,"status"))
return new B.DW(x,w,v,u==null?"pending":u)},
b3p(d){return y.i.b(d)?J.dx(d,new B.b3q(),y.w).bz(0):C.a7},
d2q(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d)
if(!J.p(j.h(d,"has_account"),!0))return D.Nf
x=y.u
w=x.a(j.h(d,"requirements"))
if(w==null)w=C.jn
v=x.a(j.h(d,"bank"))
u=x.a(j.h(d,"balance"))
if(u==null)u=C.jn
x=J.p(j.h(d,"details_submitted"),!0)
t=J.p(j.h(d,"charges_enabled"),!0)
s=J.p(j.h(d,"payouts_enabled"),!0)
r=J.a7(w)
q=B.b3p(r.h(w,"currently_due"))
B.b3p(r.h(w,"eventually_due"))
p=B.b3p(r.h(w,"past_due"))
B.b3p(r.h(w,"pending_verification"))
r=A.y(r.h(w,"disabled_reason"))
o=v==null
n=A.y(o?k:J.i(v,"last4"))
A.y(o?k:J.i(v,"bank_name"))
m=J.a7(u)
l=A.ay(m.h(u,"available_cents"))
o=l==null?k:C.l.G(l)
if(o==null)o=0
m=A.ay(m.h(u,"pending_cents"))
m=m==null?k:C.l.G(m)
if(m==null)m=0
l=A.y(j.h(d,"payout_schedule"))
if(l==null)l="daily"
j=y.d.a(j.h(d,"payouts"))
if(j==null)j=C.aj
return new B.mi(!0,x,t,s,q,p,r,n,o,m,J.dx(j,new B.b3o(),y.v).bz(0),l)},
Ij(d){return B.dN5(d)},
dN5(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$Ij=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.dc(d,n,m)
if($.aXp)J.b4(s,"scope","organizer")
x=7
return A.d(o.f5("connect-account",s),$async$Ij)
case 7:r=f
s=J.fO(y.B.a(r.a),n,m)
v=s
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
s=A.a9(k)
if(s instanceof A.or){q=s
p=q.b
s=y.B
if(s.b(p)){o=A.y(J.i(p,"error"))
if(o==null)o="unknown_error"}else o="unknown_error"
s=s.b(p)?A.y(J.i(p,"message")):null
throw A.q(new B.xs(o,s))}else throw k
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Ij,w)},
DW:function DW(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
mi:function mi(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
b3q:function b3q(){},
b3o:function b3o(){},
xs:function xs(d,e){this.a=d
this.b=e},
cTs:function cTs(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[143],B)
D=c[360]
B.DW.prototype={
gaLV(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mi.prototype={
gGL(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.xs.prototype={$ibk:1}
var z=a.updateTypes(["DW(@)","E<mi>(aq)"])
B.b3q.prototype={
$1(d){return J.cL(d)},
$S:87}
B.b3o.prototype={
$1(d){return B.dba(y.B.a(d))},
$S:z+0}
B.cTs.prototype={
$1(d){return this.aHR(d)},
aHR(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.Ij(A.S(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.d2q(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.P,[B.DW,B.mi,B.xs])
x(A.bA,[B.b3q,B.b3o,B.cTs])})()
A.bC(b.typeUniverse,JSON.parse('{"xs":{"bk":[]}}'))
var y={v:A.D("DW"),F:A.D("mi"),i:A.D("t<@>"),y:A.D("a5<c,@>"),B:A.D("a5<@,@>"),w:A.D("c"),b:A.D("@"),d:A.D("t<@>?"),u:A.D("a5<@,@>?")};(function constants(){var x=a.makeConstList
D.bAs=x([],A.D("r<DW>"))
D.Nf=new B.mi(!1,!1,!1,!1,C.a7,C.a7,null,null,0,0,D.bAs,"manual")})();(function staticFields(){$.aXp=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e8_","uR",()=>C.bn.$1$1(new B.cTs(),y.F))})()};
(a=>{a["fyEeNj1ADjjyAnR2k6vhF0w6cTY="]=a.current})($__dart_deferred_initializers__);