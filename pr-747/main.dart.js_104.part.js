((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
cXq(d){return typeof d=="number"?new A.aa(A.kZ(C.l.G(d)*1000,0),0,!1):null},
cXp(d){var x,w,v,u=J.a4(d)
A.Z(u.h(d,"id"))
x=C.l.G(A.dk(u.h(d,"amount_cents")))
w=B.cXq(u.h(d,"arrival_date"))
v=B.cXq(u.h(d,"created"))
u=A.w(u.h(d,"status"))
return new B.CG(x,w,v,u==null?"pending":u)},
aYH(d){return y.i.b(d)?J.dm(d,new B.aYI(),y.w).bq(0):C.a8},
cP6(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a4(d)
if(!J.n(j.h(d,"has_account"),!0))return D.LX
x=y.u
w=x.a(j.h(d,"requirements"))
if(w==null)w=C.qW
v=x.a(j.h(d,"bank"))
u=x.a(j.h(d,"balance"))
if(u==null)u=C.qW
x=J.n(j.h(d,"details_submitted"),!0)
t=J.n(j.h(d,"charges_enabled"),!0)
s=J.n(j.h(d,"payouts_enabled"),!0)
r=J.a4(w)
q=B.aYH(r.h(w,"currently_due"))
B.aYH(r.h(w,"eventually_due"))
p=B.aYH(r.h(w,"past_due"))
B.aYH(r.h(w,"pending_verification"))
r=A.w(r.h(w,"disabled_reason"))
o=v==null
n=A.w(o?k:J.h(v,"last4"))
A.w(o?k:J.h(v,"bank_name"))
m=J.a4(u)
l=A.aD(m.h(u,"available_cents"))
o=l==null?k:C.l.G(l)
if(o==null)o=0
m=A.aD(m.h(u,"pending_cents"))
m=m==null?k:C.l.G(m)
if(m==null)m=0
l=A.w(j.h(d,"payout_schedule"))
if(l==null)l="daily"
j=y.d.a(j.h(d,"payouts"))
if(j==null)j=C.ah
return new B.mk(!0,x,t,s,q,p,r,n,o,m,J.dm(j,new B.aYG(),y.v).bq(0),l)},
GU(d){return B.dvv(d)},
dvv(d){var x=0,w=A.m(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$GU=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.O().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.d8(d,n,m)
if($.aS8)J.bc(s,"scope","organizer")
x=7
return A.d(o.eT("connect-account",s),$async$GU)
case 7:r=f
s=J.fU(y.B.a(r.a),n,m)
v=s
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
s=A.ad(k)
if(s instanceof A.p1){q=s
p=q.b
s=y.B
if(s.b(p)){o=A.w(J.h(p,"error"))
if(o==null)o="unknown_error"}else o="unknown_error"
s=s.b(p)?A.w(J.h(p,"message")):null
throw A.o(new B.wv(o,s))}else throw k
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$GU,w)},
CG:function CG(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
mk:function mk(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aYI:function aYI(){},
aYG:function aYG(){},
wv:function wv(d,e){this.a=d
this.b=e},
cFU:function cFU(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[127],B)
D=c[368]
B.CG.prototype={
gOB(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mk.prototype={
gFe(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.wv.prototype={$ibi:1}
var z=a.updateTypes(["CG(@)","F<mk>(ar)"])
B.aYI.prototype={
$1(d){return J.cS(d)},
$S:91}
B.aYG.prototype={
$1(d){return B.cXp(y.B.a(d))},
$S:z+0}
B.cFU.prototype={
$1(d){return this.aDY(d)},
aDY(d){var x=0,w=A.m(y.F),v,u
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.GU(A.T(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.cP6(f)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.L,[B.CG,B.mk,B.wv])
x(A.br,[B.aYI,B.aYG,B.cFU])})()
A.bz(b.typeUniverse,JSON.parse('{"wv":{"bi":[]}}'))
var y={v:A.z("CG"),F:A.z("mk"),i:A.z("r<@>"),y:A.z("a5<c,@>"),B:A.z("a5<@,@>"),w:A.z("c"),b:A.z("@"),d:A.z("r<@>?"),u:A.z("a5<@,@>?")};(function constants(){var x=a.makeConstList
D.byd=x([],A.z("q<CG>"))
D.LX=new B.mk(!1,!1,!1,!1,C.a8,C.a8,null,null,0,0,D.byd,"manual")})();(function staticFields(){$.aS8=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dPN","yA",()=>C.bG.$1$1(new B.cFU(),y.F))})()};
(a=>{a["pQmB9J0B0Qs+wd6iGMA2+QLx3lM="]=a.current})($__dart_deferred_initializers__);