((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
d3W(d){return typeof d=="number"?new A.aa(A.jj(C.l.F(d)*1000,0),0,!1):null},
d3V(d){var x,w,v,u=J.a6(d)
A.X(u.h(d,"id"))
x=C.l.F(A.dn(u.h(d,"amount_cents")))
w=B.d3W(u.h(d,"arrival_date"))
v=B.d3W(u.h(d,"created"))
u=A.w(u.h(d,"status"))
return new B.Ds(x,w,v,u==null?"pending":u)},
b17(d){return y.i.b(d)?J.dq(d,new B.b18(),y.w).bv(0):C.aa},
cWd(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d)
if(!J.o(j.h(d,"has_account"),!0))return D.Mf
x=y.u
w=x.a(j.h(d,"requirements"))
if(w==null)w=C.jb
v=x.a(j.h(d,"bank"))
u=x.a(j.h(d,"balance"))
if(u==null)u=C.jb
x=J.o(j.h(d,"details_submitted"),!0)
t=J.o(j.h(d,"charges_enabled"),!0)
s=J.o(j.h(d,"payouts_enabled"),!0)
r=J.a6(w)
q=B.b17(r.h(w,"currently_due"))
B.b17(r.h(w,"eventually_due"))
p=B.b17(r.h(w,"past_due"))
B.b17(r.h(w,"pending_verification"))
r=A.w(r.h(w,"disabled_reason"))
o=v==null
n=A.w(o?k:J.h(v,"last4"))
A.w(o?k:J.h(v,"bank_name"))
m=J.a6(u)
l=A.aB(m.h(u,"available_cents"))
o=l==null?k:C.l.F(l)
if(o==null)o=0
m=A.aB(m.h(u,"pending_cents"))
m=m==null?k:C.l.F(m)
if(m==null)m=0
l=A.w(j.h(d,"payout_schedule"))
if(l==null)l="daily"
j=y.d.a(j.h(d,"payouts"))
if(j==null)j=C.ai
return new B.mK(!0,x,t,s,q,p,r,n,o,m,J.dq(j,new B.b16(),y.v).bv(0),l)},
HN(d){return B.dFl(d)},
dFl(d){var x=0,w=A.n(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$HN=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
o=$.O().b
o===$&&A.b()
o=o.ax
o===$&&A.b()
n=y.w
m=y.b
s=A.d4(d,n,m)
if($.aVd)J.b5(s,"scope","organizer")
x=7
return A.d(o.f2("connect-account",s),$async$HN)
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
if(s instanceof A.pq){q=s
p=q.b
s=y.B
if(s.b(p)){o=A.w(J.h(p,"error"))
if(o==null)o="unknown_error"}else o="unknown_error"
s=s.b(p)?A.w(J.h(p,"message")):null
throw A.q(new B.x2(o,s))}else throw k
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
b18:function b18(){},
b16:function b16(){},
x2:function x2(d,e){this.a=d
this.b=e},
cMN:function cMN(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[125],B)
D=c[359]
B.Ds.prototype={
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
B.x2.prototype={$ibi:1}
var z=a.updateTypes(["Ds(@)","D<mK>(at)"])
B.b18.prototype={
$1(d){return J.cv(d)},
$S:87}
B.b16.prototype={
$1(d){return B.d3V(y.B.a(d))},
$S:z+0}
B.cMN.prototype={
$1(d){return this.aGg(d)},
aGg(d){var x=0,w=A.n(y.F),v,u
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=B
x=3
return A.d(B.HN(A.S(["action","status"],y.w,y.b)),$async$$1)
case 3:v=u.cWd(f)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+1};(function inheritance(){var x=a.inheritMany
x(A.M,[B.Ds,B.mK,B.x2])
x(A.bx,[B.b18,B.b16,B.cMN])})()
A.bG(b.typeUniverse,JSON.parse('{"x2":{"bi":[]}}'))
var y={v:A.B("Ds"),F:A.B("mK"),i:A.B("t<@>"),y:A.B("a4<c,@>"),B:A.B("a4<@,@>"),w:A.B("c"),b:A.B("@"),d:A.B("t<@>?"),u:A.B("a4<@,@>?")};(function constants(){var x=a.makeConstList
D.byJ=x([],A.B("r<Ds>"))
D.Mf=new B.mK(!1,!1,!1,!1,C.aa,C.aa,null,null,0,0,D.byJ,"manual")})();(function staticFields(){$.aVd=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_H","zj",()=>C.bw.$1$1(new B.cMN(),y.F))})()};
(a=>{a["kUO7vACR0JTskxuL/N55XJ6D9x8="]=a.current})($__dart_deferred_initializers__);