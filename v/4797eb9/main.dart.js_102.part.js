((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
d3L(d){return typeof d=="number"?new A.aa(A.ji(C.k.F(d)*1000,0),0,!1):null},
d3K(d){var x,w,v,u=J.a6(d)
A.X(u.h(d,"id"))
x=C.k.F(A.dl(u.h(d,"amount_cents")))
w=B.d3L(u.h(d,"arrival_date"))
v=B.d3L(u.h(d,"created"))
u=A.w(u.h(d,"status"))
return new B.Ds(x,w,v,u==null?"pending":u)},
b14(d){return y.i.b(d)?J.dn(d,new B.b15(),y.w).bv(0):C.aa},
cW2(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d)
if(!J.o(j.h(d,"has_account"),!0))return D.Mi
x=y.u
w=x.a(j.h(d,"requirements"))
if(w==null)w=C.j9
v=x.a(j.h(d,"bank"))
u=x.a(j.h(d,"balance"))
if(u==null)u=C.j9
x=J.o(j.h(d,"details_submitted"),!0)
t=J.o(j.h(d,"charges_enabled"),!0)
s=J.o(j.h(d,"payouts_enabled"),!0)
r=J.a6(w)
q=B.b14(r.h(w,"currently_due"))
B.b14(r.h(w,"eventually_due"))
p=B.b14(r.h(w,"past_due"))
B.b14(r.h(w,"pending_verification"))
r=A.w(r.h(w,"disabled_reason"))
o=v==null
n=A.w(o?k:J.h(v,"last4"))
A.w(o?k:J.h(v,"bank_name"))
m=J.a6(u)
l=A.aB(m.h(u,"available_cents"))
o=l==null?k:C.k.F(l)
if(o==null)o=0
m=A.aB(m.h(u,"pending_cents"))
m=m==null?k:C.k.F(m)
if(m==null)m=0
l=A.w(j.h(d,"payout_schedule"))
if(l==null)l="daily"
j=y.d.a(j.h(d,"payouts"))
if(j==null)j=C.ah
return new B.mJ(!0,x,t,s,q,p,r,n,o,m,J.dn(j,new B.b13(),y.v).bv(0),l)},
HO(d){return B.dF9(d)},
dF9(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$HO=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.P().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.d4(d,n,m)
if($.aV9)J.b6(s,"scope","organizer")
x=7
return A.d(o.f2("connect-account",s),$async$HO)
case 7:r=f
s=J.fY(y.B.a(r.a),n,m)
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
if(s.b(p)){o=A.w(J.h(p,"error"))
if(o==null)o="unknown_error"}else o="unknown_error"
s=s.b(p)?A.w(J.h(p,"message")):null
throw A.q(new B.x3(o,s))}else throw k
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$HO,w)},
Ds:function Ds(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
mJ:function mJ(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
b15:function b15(){},
b13:function b13(){},
x3:function x3(d,e){this.a=d
this.b=e},
cMC:function cMC(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[125],B)
D=c[358]
B.Ds.prototype={
gPz(){switch(this.e){case"paid":var x="Depositado"
break
case"failed":x="Falhou"
break
case"canceled":x="Cancelado"
break
default:x="A caminho"
break}return x}}
B.mJ.prototype={
gG2(){return this.e.length!==0||this.r.length!==0||!this.b}}
B.x3.prototype={$ibi:1}
var z=a.updateTypes(["Ds(@)","D<mJ>(at)"])
B.b15.prototype={
$1(d){return J.cu(d)},
$S:92}
B.b13.prototype={
$1(d){return B.d3K(y.B.a(d))},
$S:z+0}
B.cMC.prototype={
$1(d){return this.aGd(d)},
aGd(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.HO(A.S(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.cW2(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.M,[B.Ds,B.mJ,B.x3])
x(A.bx,[B.b15,B.b13,B.cMC])})()
A.bF(b.typeUniverse,JSON.parse('{"x3":{"bi":[]}}'))
var y={v:A.C("Ds"),F:A.C("mJ"),i:A.C("t<@>"),y:A.C("a4<c,@>"),B:A.C("a4<@,@>"),w:A.C("c"),b:A.C("@"),d:A.C("t<@>?"),u:A.C("a4<@,@>?")};(function constants(){var x=a.makeConstList
D.byx=x([],A.C("r<Ds>"))
D.Mi=new B.mJ(!1,!1,!1,!1,C.aa,C.aa,null,null,0,0,D.byx,"manual")})();(function staticFields(){$.aV9=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_y","zj",()=>C.bx.$1$1(new B.cMC(),y.F))})()};
(a=>{a["O1PnJUlCHRsNVtyZ/zJnjc3BG08="]=a.current})($__dart_deferred_initializers__);