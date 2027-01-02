((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dgW(d){return typeof d=="number"?new A.aa(A.js(C.k.G(d)*1000,0),0,!1):null},
dgV(d){var x,w,v,u=J.a7(d)
A.a1(u.h(d,"id"))
x=C.k.G(A.dA(u.h(d,"amount_cents")))
w=B.dgW(u.h(d,"arrival_date"))
v=B.dgW(u.h(d,"created"))
u=A.y(u.h(d,"status"))
return new B.Ez(x,w,v,u==null?"pending":u)},
b5v(d){return y.i.b(d)?J.dC(d,new B.b5w(),y.w).bB(0):C.a9},
d7O(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d)
if(!J.o(j.h(d,"has_account"),!0))return D.O6
x=y.u
w=x.a(j.h(d,"requirements"))
if(w==null)w=C.js
v=x.a(j.h(d,"bank"))
u=x.a(j.h(d,"balance"))
if(u==null)u=C.js
x=J.o(j.h(d,"details_submitted"),!0)
t=J.o(j.h(d,"charges_enabled"),!0)
s=J.o(j.h(d,"payouts_enabled"),!0)
r=J.a7(w)
q=B.b5v(r.h(w,"currently_due"))
B.b5v(r.h(w,"eventually_due"))
p=B.b5v(r.h(w,"past_due"))
B.b5v(r.h(w,"pending_verification"))
r=A.y(r.h(w,"disabled_reason"))
o=v==null
n=A.y(o?k:J.i(v,"last4"))
A.y(o?k:J.i(v,"bank_name"))
m=J.a7(u)
l=A.aB(m.h(u,"available_cents"))
o=l==null?k:C.k.G(l)
if(o==null)o=0
m=A.aB(m.h(u,"pending_cents"))
m=m==null?k:C.k.G(m)
if(m==null)m=0
l=A.y(j.h(d,"payout_schedule"))
if(l==null)l="daily"
j=y.d.a(j.h(d,"payouts"))
if(j==null)j=C.aj
return new B.mB(!0,x,t,s,q,p,r,n,o,m,J.dC(j,new B.b5u(),y.v).bB(0),l)},
J1(d){return B.dTs(d)},
dTs(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$J1=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.R().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.db(d,n,m)
if($.aZw)J.b4(s,"scope","organizer")
x=7
return A.d(o.fc("connect-account",s),$async$J1)
case 7:r=f
s=J.h8(y.B.a(r.a),n,m)
v=s
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
s=A.a9(k)
if(s instanceof A.oI){q=s
p=q.b
s=y.B
if(s.b(p)){o=A.y(J.i(p,"error"))
if(o==null)o="unknown_error"}else o="unknown_error"
s=s.b(p)?A.y(J.i(p,"message")):null
throw A.q(new B.y2(o,s))}else throw k
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$J1,w)},
Ez:function Ez(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
mB:function mB(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
b5w:function b5w(){},
b5u:function b5u(){},
y2:function y2(d,e){this.a=d
this.b=e},
cYH:function cYH(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[151],B)
D=c[379]
B.Ez.prototype={
gaOa(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mB.prototype={
gHd(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.y2.prototype={$ibo:1}
var z=a.updateTypes(["Ez(@)","F<mB>(aq)"])
B.b5w.prototype={
$1(d){return J.cz(d)},
$S:67}
B.b5u.prototype={
$1(d){return B.dgV(y.B.a(d))},
$S:z+0}
B.cYH.prototype={
$1(d){return this.aJY(d)},
aJY(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.J1(A.S(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.d7O(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.O,[B.Ez,B.mB,B.y2])
x(A.bA,[B.b5w,B.b5u,B.cYH])})()
A.bz(b.typeUniverse,JSON.parse('{"y2":{"bo":[]}}'))
var y={v:A.B("Ez"),F:A.B("mB"),i:A.B("t<@>"),y:A.B("a3<c,@>"),B:A.B("a3<@,@>"),w:A.B("c"),b:A.B("@"),d:A.B("t<@>?"),u:A.B("a3<@,@>?")};(function constants(){var x=a.makeConstList
D.bBD=x([],A.B("r<Ez>"))
D.O6=new B.mB(!1,!1,!1,!1,C.a9,C.a9,null,null,0,0,D.bBD,"manual")})();(function staticFields(){$.aZw=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eeI","vm",()=>C.bp.$1$1(new B.cYH(),y.F))})()};
(a=>{a["19giA3lrI4mbeZZfcazy56Vzpl0="]=a.current})($__dart_deferred_initializers__);