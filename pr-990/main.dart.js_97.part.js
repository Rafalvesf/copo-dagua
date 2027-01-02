((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
djm(d){return typeof d=="number"?new A.a8(A.lu(C.j.G(d)*1000,0),0,!1):null},
djl(d){var x,w,v,u=J.a6(d)
A.a0(u.h(d,"id"))
x=C.j.G(A.du(u.h(d,"amount_cents")))
w=B.djm(u.h(d,"arrival_date"))
v=B.djm(u.h(d,"created"))
u=A.x(u.h(d,"status"))
return new B.Er(x,w,v,u==null?"pending":u)},
b4q(d){return y.i.b(d)?J.db(d,new B.b4r(),y.w).bk(0):C.ae},
dan(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d)
if(!J.p(j.h(d,"has_account"),!0))return D.Ok
x=y.u
w=x.a(j.h(d,"requirements"))
if(w==null)w=C.po
v=x.a(j.h(d,"bank"))
u=x.a(j.h(d,"balance"))
if(u==null)u=C.po
x=J.p(j.h(d,"details_submitted"),!0)
t=J.p(j.h(d,"charges_enabled"),!0)
s=J.p(j.h(d,"payouts_enabled"),!0)
r=J.a6(w)
q=B.b4q(r.h(w,"currently_due"))
B.b4q(r.h(w,"eventually_due"))
p=B.b4q(r.h(w,"past_due"))
B.b4q(r.h(w,"pending_verification"))
r=A.x(r.h(w,"disabled_reason"))
o=v==null
n=A.x(o?k:J.h(v,"last4"))
A.x(o?k:J.h(v,"bank_name"))
m=J.a6(u)
l=A.az(m.h(u,"available_cents"))
o=l==null?k:C.j.G(l)
if(o==null)o=0
m=A.az(m.h(u,"pending_cents"))
m=m==null?k:C.j.G(m)
if(m==null)m=0
l=A.x(j.h(d,"payout_schedule"))
if(l==null)l="daily"
j=y.d.a(j.h(d,"payouts"))
if(j==null)j=C.al
return new B.mp(!0,x,t,s,q,p,r,n,o,m,J.db(j,new B.b4p(),y.v).bk(0),l)},
IM(d){return B.dUp(d)},
dUp(d){var x=0,w=A.m(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$IM=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.M().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.dc(d,n,m)
if($.aYr)J.bh(s,"scope","organizer")
x=7
return A.d(o.eY("connect-account",s),$async$IM)
case 7:r=f
s=J.h9(y.B.a(r.a),n,m)
v=s
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
s=A.af(k)
if(s instanceof A.oA){q=s
p=q.b
s=y.B
if(s.b(p)){o=A.x(J.h(p,"error"))
if(o==null)o="unknown_error"}else o="unknown_error"
s=s.b(p)?A.x(J.h(p,"message")):null
throw A.q(new B.xT(o,s))}else throw k
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$IM,w)},
Er:function Er(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
mp:function mp(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
b4r:function b4r(){},
b4p:function b4p(){},
xT:function xT(d,e){this.a=d
this.b=e},
d_M:function d_M(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[163],B)
D=c[412]
B.Er.prototype={
gaO7(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mp.prototype={
gH0(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.xT.prototype={$ibs:1}
var z=a.updateTypes(["Er(@)","F<mp>(ak)"])
B.b4r.prototype={
$1(d){return J.d0(d)},
$S:71}
B.b4p.prototype={
$1(d){return B.djl(y.B.a(d))},
$S:z+0}
B.d_M.prototype={
$1(d){return this.aJU(d)},
aJU(d){var x=0,w=A.m(y.F),v,u
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.IM(A.U(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.dan(f)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.R,[B.Er,B.mp,B.xT])
x(A.bo,[B.b4r,B.b4p,B.d_M])})()
A.bp(b.typeUniverse,JSON.parse('{"xT":{"bs":[]}}'))
var y={v:A.A("Er"),F:A.A("mp"),i:A.A("r<@>"),y:A.A("a4<c,@>"),B:A.A("a4<@,@>"),w:A.A("c"),b:A.A("@"),d:A.A("r<@>?"),u:A.A("a4<@,@>?")};(function constants(){var x=a.makeConstList
D.bCA=x([],A.A("o<Er>"))
D.Ok=new B.mp(!1,!1,!1,!1,C.ae,C.ae,null,null,0,0,D.bCA,"manual")})();(function staticFields(){$.aYr=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eeY","vp",()=>C.bh.$1$1(new B.d_M(),y.F))})()};
(a=>{a["W/IiAm8axXa8sqccoL/52N/BSc0="]=a.current})($__dart_deferred_initializers__);