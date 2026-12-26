((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
daA(d){return typeof d=="number"?new A.aa(A.jk(C.l.G(d)*1000,0),0,!1):null},
daz(d){var x,w,v,u=J.a7(d)
A.a_(u.h(d,"id"))
x=C.l.G(A.du(u.h(d,"amount_cents")))
w=B.daA(u.h(d,"arrival_date"))
v=B.daA(u.h(d,"created"))
u=A.y(u.h(d,"status"))
return new B.DS(x,w,v,u==null?"pending":u)},
b3g(d){return y.i.b(d)?J.dx(d,new B.b3h(),y.w).bz(0):C.a7},
d1P(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d)
if(!J.p(j.h(d,"has_account"),!0))return D.Ne
x=y.u
w=x.a(j.h(d,"requirements"))
if(w==null)w=C.jm
v=x.a(j.h(d,"bank"))
u=x.a(j.h(d,"balance"))
if(u==null)u=C.jm
x=J.p(j.h(d,"details_submitted"),!0)
t=J.p(j.h(d,"charges_enabled"),!0)
s=J.p(j.h(d,"payouts_enabled"),!0)
r=J.a7(w)
q=B.b3g(r.h(w,"currently_due"))
B.b3g(r.h(w,"eventually_due"))
p=B.b3g(r.h(w,"past_due"))
B.b3g(r.h(w,"pending_verification"))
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
return new B.mh(!0,x,t,s,q,p,r,n,o,m,J.dx(j,new B.b3f(),y.v).bz(0),l)},
Id(d){return B.dMs(d)},
dMs(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$Id=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.Q().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.db(d,n,m)
if($.aXg)J.b4(s,"scope","organizer")
x=7
return A.d(o.f5("connect-account",s),$async$Id)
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
throw A.q(new B.xq(o,s))}else throw k
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Id,w)},
DS:function DS(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
mh:function mh(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
b3h:function b3h(){},
b3f:function b3f(){},
xq:function xq(d,e){this.a=d
this.b=e},
cST:function cST(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[143],B)
D=c[360]
B.DS.prototype={
gaLU(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mh.prototype={
gGJ(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.xq.prototype={$ibk:1}
var z=a.updateTypes(["DS(@)","E<mh>(aq)"])
B.b3h.prototype={
$1(d){return J.cL(d)},
$S:89}
B.b3f.prototype={
$1(d){return B.daz(y.B.a(d))},
$S:z+0}
B.cST.prototype={
$1(d){return this.aHQ(d)},
aHQ(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.Id(A.S(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.d1P(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.O,[B.DS,B.mh,B.xq])
x(A.bA,[B.b3h,B.b3f,B.cST])})()
A.bC(b.typeUniverse,JSON.parse('{"xq":{"bk":[]}}'))
var y={v:A.C("DS"),F:A.C("mh"),i:A.C("t<@>"),y:A.C("a5<c,@>"),B:A.C("a5<@,@>"),w:A.C("c"),b:A.C("@"),d:A.C("t<@>?"),u:A.C("a5<@,@>?")};(function constants(){var x=a.makeConstList
D.bAj=x([],A.C("r<DS>"))
D.Ne=new B.mh(!1,!1,!1,!1,C.a7,C.a7,null,null,0,0,D.bAj,"manual")})();(function staticFields(){$.aXg=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e7m","uQ",()=>C.bn.$1$1(new B.cST(),y.F))})()};
(a=>{a["9lGOqKk34ycwkaVg2JTCOqe6QNQ="]=a.current})($__dart_deferred_initializers__);