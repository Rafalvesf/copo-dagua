((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Ew:function Ew(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},LQ:function LQ(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},cRN:function cRN(){},cRM:function cRM(){},
QN(){var x=0,w=A.n(y.A),v,u,t,s,r,q,p,o,n,m
var $async$QN=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(D.aWq(),$async$QN)
case 3:u=$.Q()
t=u.b
t===$&&A.b()
s=t.gbs().e.a
r=(s==null?null:s.r).a
x=4
return A.d(t.S("partner_profiles").ak(0,"business_name").U("id",r).cj(),$async$QN)
case 4:q=e
t=q==null?null:J.i(q,"business_name")
p=D
o=J.cK(t==null?"Parceiro":t)
n="Lucros e clientes"
x=5
return A.d(u.b.S("bookings").ak(0,"*, events(partner_name_1, partner_name_2, location), proposals(title)").U("partner_id",r).cJ(0,"event_date",!1),$async$QN)
case 5:m=e
x=6
return A.d(u.b.S("payments").ak(0,"booking_id, type, status, amount, paid_at, due_at, provider").U("partner_id",r).GE("booking_id","is",null).BR(0,"created_at"),$async$QN)
case 6:v=p.diw(o,n,m,e,!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$QN,w)}},E,D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[106],B)
E=c[362]
D=c[135]
B.Ew.prototype={}
B.LQ.prototype={}
var z=a.updateTypes(["E<LQ>(aq)","u(Ew,Ew)","E<pR>()"])
B.cRN.prototype={
$1(d){return this.aHy(d)},
aHy(b6){var x=0,w=A.n(y.b),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$$1=A.j(function(b7,b8){if(b7===1){t.push(b8)
x=u}for(;;)switch(x){case 0:b1=A.CW(b6)
b2=null
b3=!0
u=4
s=$.Q().b
s===$&&A.b()
x=7
return A.d(s.S("bookings").ak(0,"total_amount, status, event_date, profiles!bookings_couple_id_fkey(full_name), events(partner_name_1, partner_name_2), payments(type, status, amount, released_at, paid_at)").U("partner_id",b1).dO("status",["awaiting_deposit","confirmed","completed"]),$async$$1)
case 7:b2=b8
u=2
x=6
break
case 4:u=3
b4=t.pop()
x=A.a9(b4) instanceof A.cM?8:10
break
case 8:b3=!1
u=12
s=$.Q().b
s===$&&A.b()
x=15
return A.d(s.S("bookings").ak(0,"total_amount, status, payments(type, status, amount, released_at)").U("partner_id",b1).dO("status",["awaiting_deposit","confirmed","completed"]),$async$$1)
case 15:b2=b8
u=3
x=14
break
case 12:u=11
b5=t.pop()
x=A.a9(b5) instanceof A.cM?16:18
break
case 16:s=$.Q().b
s===$&&A.b()
x=19
return A.d(s.S("bookings").ak(0,"total_amount, status, payments(type, status, amount)").U("partner_id",b1).dO("status",["awaiting_deposit","confirmed","completed"]),$async$$1)
case 19:b2=b8
x=17
break
case 18:throw b5
case 17:x=14
break
case 11:x=3
break
case 14:x=9
break
case 10:throw b4
case 9:x=6
break
case 3:x=2
break
case 6:q=A.a([],y.h)
for(s=y.y,p=J.bg(b2,s),o=A.v(p),p=new A.ab(p,p.gA(p),o.i("ab<W.E>")),n=y.j,m=y.d,o=o.i("W.E"),l=0,k=0,j=0,i=0;p.q();){h=p.d
if(h==null)h=o.a(h)
g=J.a7(h)
f=A.du(g.h(h,"total_amount"))
e=m.a(g.h(h,"payments"))
e=J.bg(e==null?C.aj:e,s)
d=A.v(e)
e=new A.ab(e,e.gA(e),d.i("ab<W.E>"))
d=d.i("W.E")
a0=0
a1=0
while(e.q()){a2=e.d
if(a2==null)a2=d.a(a2)
a3=J.a7(a2)
a4=A.du(a3.h(a2,"amount"))
if(J.p(a3.h(a2,"status"),"paid"))a0+=a4
if(J.p(a3.h(a2,"status"),"paid")&&a3.aw(a2,"released_at")&&a3.h(a2,"released_at")==null){i+=a4
if(b3){a5=J.p(a3.h(a2,"type"),"deposit")
a6=A.y(a3.h(a2,"paid_at"))
a7=A.cR(a6==null?"":a6)
a6=A.y(g.h(h,"event_date"))
a8=A.cR(a6==null?"":a6)
a6=A.d4v(n.a(g.h(h,"events")),n.a(g.h(h,"profiles")))
if(a5)a9=a7==null?null:a7.di(1728e8)
else a9=a8==null?null:a8.di(2592e8)
q.push(new B.Ew(a6,a5,a4,a9))}}if(J.p(a3.h(a2,"status"),"pending")&&J.p(a3.h(a2,"type"),"deposit"))a1+=a4}l+=a0
k+=a1
b0=f-a0-a1
if(b0>0.009)j+=b0}C.e.c5(q,new B.cRM())
v=new B.LQ(q,k,j,i)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$1,w)},
$S:z+0}
B.cRM.prototype={
$2(d,e){var x,w=d.d
if(w==null)w=A.bo(9999,1,1)
x=e.d
return w.bo(0,x==null?A.bo(9999,1,1):x)},
$S:z+1};(function installTearOffs(){var x=a._static_0
x(B,"dRk","QN",2)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.O,[B.Ew,B.LQ])
w(B.cRN,A.by)
w(B.cRM,A.cz)})()
var y={h:A.B("r<Ew>"),y:A.B("a4<c,@>"),b:A.B("LQ"),A:A.B("pR"),d:A.B("t<@>?"),j:A.B("a4<c,@>?")};(function constants(){var x=a.makeConstList
E.bAo=x([],y.h)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e65","aYv",()=>A.ep(new B.cRN(),null,!1,null,null,y.b))})()};
(a=>{a["lQDRmmiXstpKftemFHhALrl7ciA="]=a.current})($__dart_deferred_initializers__);