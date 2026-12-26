((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,F,E,G,B={
dG_(d){var x="partner_category",w=J.a6(d),v=A.X(w.h(d,"name")),u=A.dq(w.h(d,"amount")),t=A.x(w.h(d,x))==null?null:A.qy(G.Vf,A.X(w.h(d,x)))
return new B.nz(v,u,t,A.dq(w.h(d,"allocated")))},
dpv(){return new B.zx()},
dpw(d){var x
A:{if("venue"===d){x=E.y2
break A}if("catering"===d){x=E.xZ
break A}if("photography"===d){x=E.y_
break A}if("music_dj"===d||"bands_musicians"===d){x=E.y0
break A}if("flowers_decor"===d){x=E.y1
break A}x=null
break A}return x},
uO:function uO(d,e){this.a=d
this.b=e},
zx:function zx(){this.b=this.x=null},
aZW:function aZW(){},
aZX:function aZX(d,e){this.a=d
this.b=e},
aZY:function aZY(){},
aZZ:function aZZ(){},
b__:function b__(){},
b_0:function b_0(){},
aZU:function aZU(d){this.a=d},
aZV:function aZV(d){this.a=d},
b_1:function b_1(d){this.a=d},
nz:function nz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
i7:function i7(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
a0Z:function a0Z(d,e){this.b=d
this.c=e},
b_2:function b_2(){}},C
J=c[1]
A=c[0]
D=c[2]
F=c[118]
E=c[212]
G=c[409]
B=a.updateHolder(c[76],B)
C=c[408]
B.uO.prototype={
awS(d,e){var x=e==null?this.a:e
return new B.uO(x,d==null?this.b:d)},
ij(d){return this.awS(null,d)},
awB(d){return this.awS(d,null)}}
B.zx.prototype={
d_(){var x=y.V,w=A.eS(this).G(A.cy($.cp(),new B.aZW(),y.v,x),x)
x=w==null
this.x=x?null:w.a
if(!x)A.jI(new B.aZX(this,w),y.H)
return C.ago},
bU(d,e){return this.bxe(0,e)},
bxe(d,e){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k
var $async$bU=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sZ(0,v.gZ(0).ij(!0))
u=$.P()
t=u.b
t===$&&A.b()
s=e.a
r=t.S("budgets").cs(0).V("wedding_id",s).c7().b6(new B.aZY(),y.h)
q=u.b.S("budget_categories").cs(0).V("wedding_id",s).cC(0,"position",!0).b6(new B.aZZ(),y.p)
p=v.HH(s).cD(new B.b__(),new B.b_0(),y.Y)
x=2
return A.d(r,$async$bU)
case 2:o=g
x=3
return A.d(q,$async$bU)
case 3:n=g
x=o!=null?4:6
break
case 4:m=A.dq(J.h(o,"total"))
x=5
break
case 6:m=e.as
if(m==null)m=0
x=m>0?7:8
break
case 7:x=9
return A.d(u.b.S("budgets").yg(A.R(["wedding_id",s,"total",m],y.N,y.K)),$async$bU)
case 9:case 8:case 5:l=J.ds(n,B.dKg(),y.u).bw(0)
x=10
return A.d(p,$async$bU)
case 10:k=g
if(k!=null)v.b7L(l,k)
v.sZ(0,new B.uO(!1,new B.a0Z(m,l)))
return A.l(null,w)}})
return A.m($async$bU,w)},
Zu(d){var x=0,w=A.n(y.H),v=this,u
var $async$Zu=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A.eS(v).a_(0,$.cp(),y.v).b
x=u!=null?2:3
break
case 2:x=4
return A.d(v.bU(0,u),$async$Zu)
case 4:case 3:return A.l(null,w)}})
return A.m($async$Zu,w)},
HH(d){return this.aS8(d)},
aS8(a2){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$HH=A.j(function(a3,a4){if(a3===1)return A.k(a4,w)
for(;;)switch(x){case 0:a0=$.P().b
a0===$&&A.b()
x=3
return A.d(a0.S("bookings").aj(0,"id, status, total_amount, partner_profiles(partner_profile_categories(partner_categories(slug, label_pt)))").V("wedding_id",a2),$async$HH)
case 3:u=a4
a0=y.O
t=A.E(y.N,a0)
s=A.E(a0,y.i)
r=A.a([],y.s)
for(a0=y.P,q=J.bd(u,a0),p=A.u(q),q=new A.af(q,q.gA(q),p.i("af<U.E>")),o=y.h,n=y.g,p=p.i("U.E");q.q();){m=q.d
if(m==null)m=p.a(m)
l=J.a6(m)
k=o.a(l.h(m,"partner_profiles"))
j=n.a(k==null?null:J.h(k,"partner_profile_categories"))
if(j==null)j=D.ai
k=J.a6(j)
i=k.gY(j)?null:o.a(J.h(a0.a(k.gJ(j)),"partner_categories"))
k=i==null
h=A.x(k?null:J.h(i,"slug"))
if(h==null)h="other"
g=A.x(k?null:J.h(i,"label_pt"))
f=new A.V(h,g==null?"Outros":g)
e=A.X(l.h(m,"id"))
t.j(0,e,f)
if(C.bVd.u(0,l.h(m,"status"))){k=s.h(0,f)
if(k==null)k=0
m=A.aC(l.h(m,"total_amount"))
if(m==null)m=null
s.j(0,f,k+(m==null?0:m))}else r.push(e)}if(r.length===0){v=s
x=1
break}q=$.P().b
q===$&&A.b()
a1=J
x=4
return A.d(q.S("payments").aj(0,"booking_id, amount, refunded_amount, status").dt("booking_id",r).dt("status",["paid","refunded"]),$async$HH)
case 4:a0=a1.bd(a4,a0),q=A.u(a0),a0=new A.af(a0,a0.gA(a0),q.i("af<U.E>")),q=q.i("U.E")
case 5:if(!a0.q()){x=6
break}p=a0.d
if(p==null)p=q.a(p)
o=J.a6(p)
f=t.h(0,A.X(o.h(p,"booking_id")))
if(f==null){x=5
break}n=A.dq(o.h(p,"amount"))
p=A.aC(o.h(p,"refunded_amount"))
if(p==null)p=null
d=n-(p==null?0:p)
if(d>0){p=s.h(0,f)
s.j(0,f,(p==null?0:p)+d)}x=5
break
case 6:v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$HH,w)},
b7L(d,e){var x,w,v,u,t,s,r,q
for(x=J.uB(e),x=x.gW(x);x.q();){w={}
v=x.gD(x)
w.a=null
u=v.a
w.a=u.b
t=B.dpw(u.a)
s=D.e.FF(d,new B.aZU(t))
if(s<0)s=D.e.FF(d,new B.aZV(w))
if(s>=0){r=d[s]
d[s]=new B.nz(r.a,r.b+v.b,r.c,r.d)}else{q=t==null?null:F.dw2(t)
w=q==null?w.a:q
D.e.C(d,new B.nz(w,v.b,t,0))}}},
Ov(d,e){return this.bDe(d,e)},
bDe(d,e){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$Ov=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:l=u.x
k=u.gZ(0).b
if(l==null||k==null){x=1
break}t=$.P()
s=t.b
s===$&&A.b()
r=y.z
j=J
x=5
return A.d(s.S("budget_categories").bg(0,A.R(["allocated",e],r,r)).V("wedding_id",l).V("name",d).aj(0,"id"),$async$Ov)
case 5:x=j.dE(g)?3:4
break
case 3:s=k.c
q=A.eV(new A.a7(s,new B.b_1(d),A.a8(s).i("a7<1>")))
t=t.b.S("budget_categories")
if(q==null)r=null
else{r=q.c
r=r==null?null:r.b}x=6
return A.d(t.d9(0,A.R(["wedding_id",l,"name",d,"partner_category",r,"amount",0,"allocated",e,"position",s.length],y.N,y.X)),$async$Ov)
case 6:case 4:t=u.gZ(0)
s=k.b
r=A.a([],y.Q)
for(p=k.c,o=p.length,n=0;n<p.length;p.length===o||(0,A.H)(p),++n){q=p[n]
m=q.a
r.push(m===d?new B.nz(m,q.b,q.c,e):q)}u.sZ(0,t.awB(new B.a0Z(s,r)))
case 1:return A.l(v,w)}})
return A.m($async$Ov,w)},
a_e(d){return this.bDw(d)},
bDw(d){var x=0,w=A.n(y.H),v,u=this,t,s,r
var $async$a_e=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:r=u.x
if(r==null){x=1
break}t=$.P().b
t===$&&A.b()
x=3
return A.d(t.S("budgets").yg(A.R(["wedding_id",r,"total",d,"updated_at",new A.aa(Date.now(),0,!1).cV()],y.N,y.K)),$async$a_e)
case 3:s=u.gZ(0).b
if(s==null){x=1
break}u.sZ(0,u.gZ(0).awB(new B.a0Z(d,s.c)))
case 1:return A.l(v,w)}})
return A.m($async$a_e,w)}}
B.nz.prototype={
gan(d){return this.a}}
B.i7.prototype={}
B.a0Z.prototype={
gq0(){return D.e.cN(this.c,0,new B.b_2())}}
var z=a.updateTypes(["B(nz)","uO()","T(T,nz)","nz(a4<c,@>)","zx()"])
B.aZW.prototype={
$1(d){return d.b},
$S:178}
B.aZX.prototype={
$0(){return this.a.bU(0,this.b)},
$S:1}
B.aZY.prototype={
$1(d){return d},
$S:1333}
B.aZZ.prototype={
$1(d){return d},
$S:41}
B.b__.prototype={
$1(d){return d},
$S:1334}
B.b_0.prototype={
$1(d){return null},
$S:14}
B.aZU.prototype={
$1(d){var x=this.a
return x!=null&&d.c===x},
$S:z+0}
B.aZV.prototype={
$1(d){return d.a.toLowerCase()===this.a.a.toLowerCase()},
$S:z+0}
B.b_1.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.b_2.prototype={
$2(d,e){return d+e.b},
$S:z+2};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u
x(B,"dKg","dG_",3)
w(B,"dKf","dpv",4)
v(B.zx.prototype,"giG","d_",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.N,[B.uO,B.nz,B.i7,B.a0Z])
w(B.zx,A.fq)
x(A.bx,[B.aZW,B.aZY,B.aZZ,B.b__,B.b_0,B.aZU,B.aZV,B.b_1])
w(B.aZX,A.bS)
w(B.b_2,A.cI)})()
A.bG(b.typeUniverse,JSON.parse('{"zx":{"fq":["uO"]}}'))
var y=(function rtii(){var x=A.C
return{u:x("nz"),v:x("ex"),Q:x("r<nz>"),s:x("r<c>"),p:x("t<a4<c,@>>"),P:x("a4<c,@>"),W:x("a4<+(c,c),T>"),K:x("N"),O:x("+(c,c)"),N:x("c"),i:x("T"),z:x("@"),V:x("f7?"),g:x("t<@>?"),h:x("a4<c,@>?"),Y:x("a4<+(c,c),T>?"),X:x("N?"),H:x("~")}})();(function constants(){C.ago=new B.uO(!1,null)
C.bId={awaiting_deposit:0,confirmed:1,payment_overdue:2,disputed:3,completed:4}
C.bVd=new A.eg(C.bId,5,A.C("eg<c>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dZf","CP",()=>A.n6(B.dKf(),null,!1,null,null,A.C("zx"),A.C("uO")))})()};
(a=>{a["xvrNsXl9brHAIZJr2gOw4+s6iiE="]=a.current})($__dart_deferred_initializers__);