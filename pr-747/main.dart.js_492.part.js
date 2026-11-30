((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,F,E,G,B={
dvE(d){var x="partner_category",w=J.a4(d),v=A.Z(w.h(d,"name")),u=A.dk(w.h(d,"amount")),t=A.w(w.h(d,x))==null?null:A.q9(G.UG,A.Z(w.h(d,x)))
return new B.n5(v,u,t,A.dk(w.h(d,"allocated")))},
dge(){return new B.yP()},
dgf(d){var x
A:{if("venue"===d){x=E.xF
break A}if("catering"===d){x=E.xB
break A}if("photography"===d){x=E.xC
break A}if("music_dj"===d||"bands_musicians"===d){x=E.xD
break A}if("flowers_decor"===d){x=E.xE
break A}x=null
break A}return x},
un:function un(d,e){this.a=d
this.b=e},
yP:function yP(){this.b=this.x=null},
aWx:function aWx(){},
aWy:function aWy(d,e){this.a=d
this.b=e},
aWz:function aWz(){},
aWA:function aWA(){},
aWB:function aWB(){},
aWC:function aWC(){},
aWv:function aWv(d){this.a=d},
aWw:function aWw(d){this.a=d},
aWD:function aWD(d){this.a=d},
n5:function n5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hX:function hX(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
a_C:function a_C(d,e){this.b=d
this.c=e},
aWE:function aWE(){}},C
J=c[1]
A=c[0]
D=c[2]
F=c[120]
E=c[220]
G=c[419]
B=a.updateHolder(c[77],B)
C=c[418]
B.un.prototype={
auF(d,e){var x=e==null?this.a:e
return new B.un(x,d==null?this.b:d)},
i6(d){return this.auF(null,d)},
auo(d){return this.auF(d,null)}}
B.yP.prototype={
cU(){var x=y.V,w=A.eM(this).F(A.cw($.cm(),new B.aWx(),y.v,x),x)
x=w==null
this.x=x?null:w.a
if(!x)A.js(new B.aWy(this,w),y.H)
return C.afY},
bV(d,e){return this.bsW(0,e)},
bsW(d,e){var x=0,w=A.m(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k
var $async$bV=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:v.sa_(0,v.ga_(0).i6(!0))
u=$.O()
t=u.b
t===$&&A.b()
s=e.a
r=t.S("budgets").co(0).W("wedding_id",s).c4().b4(new B.aWz(),y.h)
q=u.b.S("budget_categories").co(0).W("wedding_id",s).cD(0,"position",!0).b4(new B.aWA(),y.p)
p=v.GQ(s).cJ(new B.aWB(),new B.aWC(),y.Y)
x=2
return A.d(r,$async$bV)
case 2:o=g
x=3
return A.d(q,$async$bV)
case 3:n=g
x=o!=null?4:6
break
case 4:m=A.dk(J.h(o,"total"))
x=5
break
case 6:m=e.as
if(m==null)m=0
x=m>0?7:8
break
case 7:x=9
return A.d(u.b.S("budgets").xE(A.T(["wedding_id",s,"total",m],y.N,y.K)),$async$bV)
case 9:case 8:case 5:l=J.dm(n,B.dzW(),y.u).bq(0)
x=10
return A.d(p,$async$bV)
case 10:k=g
if(k!=null)v.b4z(l,k)
v.sa_(0,new B.un(!1,new B.a_C(m,l)))
return A.k(null,w)}})
return A.l($async$bV,w)},
Ya(d){var x=0,w=A.m(y.H),v=this,u
var $async$Ya=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=A.eM(v).a0(0,$.cm(),y.v).b
x=u!=null?2:3
break
case 2:x=4
return A.d(v.bV(0,u),$async$Ya)
case 4:case 3:return A.k(null,w)}})
return A.l($async$Ya,w)},
GQ(d){return this.aPm(d)},
aPm(a2){var x=0,w=A.m(y.W),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$GQ=A.i(function(a3,a4){if(a3===1)return A.j(a4,w)
for(;;)switch(x){case 0:a0=$.O().b
a0===$&&A.b()
x=3
return A.d(a0.S("bookings").aj(0,"id, status, total_amount, partner_profiles(partner_profile_categories(partner_categories(slug, label_pt)))").W("wedding_id",a2),$async$GQ)
case 3:u=a4
a0=y.O
t=A.M(y.N,a0)
s=A.M(a0,y.i)
r=A.a([],y.s)
for(a0=y.P,q=J.bg(u,a0),p=A.t(q),q=new A.ai(q,q.gA(q),p.i("ai<U.E>")),o=y.h,n=y.g,p=p.i("U.E");q.t();){m=q.d
if(m==null)m=p.a(m)
l=J.a4(m)
k=o.a(l.h(m,"partner_profiles"))
j=n.a(k==null?null:J.h(k,"partner_profile_categories"))
if(j==null)j=D.ah
k=J.a4(j)
i=k.gZ(j)?null:o.a(J.h(a0.a(k.gM(j)),"partner_categories"))
k=i==null
h=A.w(k?null:J.h(i,"slug"))
if(h==null)h="other"
g=A.w(k?null:J.h(i,"label_pt"))
f=new A.Y(h,g==null?"Outros":g)
e=A.Z(l.h(m,"id"))
t.k(0,e,f)
if(C.bUd.u(0,l.h(m,"status"))){k=s.h(0,f)
if(k==null)k=0
m=A.aD(l.h(m,"total_amount"))
if(m==null)m=null
s.k(0,f,k+(m==null?0:m))}else r.push(e)}if(r.length===0){v=s
x=1
break}q=$.O().b
q===$&&A.b()
a1=J
x=4
return A.d(q.S("payments").aj(0,"booking_id, amount, refunded_amount, status").dw("booking_id",r).dw("status",["paid","refunded"]),$async$GQ)
case 4:a0=a1.bg(a4,a0),q=A.t(a0),a0=new A.ai(a0,a0.gA(a0),q.i("ai<U.E>")),q=q.i("U.E")
case 5:if(!a0.t()){x=6
break}p=a0.d
if(p==null)p=q.a(p)
o=J.a4(p)
f=t.h(0,A.Z(o.h(p,"booking_id")))
if(f==null){x=5
break}n=A.dk(o.h(p,"amount"))
p=A.aD(o.h(p,"refunded_amount"))
if(p==null)p=null
d=n-(p==null?0:p)
if(d>0){p=s.h(0,f)
s.k(0,f,(p==null?0:p)+d)}x=5
break
case 6:v=s
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$GQ,w)},
b4z(d,e){var x,w,v,u,t,s,r,q
for(x=J.C6(e),x=x.gX(x);x.t();){w={}
v=x.gD(x)
w.a=null
u=v.a
w.a=u.b
t=B.dgf(u.a)
s=D.e.ET(d,new B.aWv(t))
if(s<0)s=D.e.ET(d,new B.aWw(w))
if(s>=0){r=d[s]
d[s]=new B.n5(r.a,r.b+v.b,r.c,r.d)}else{q=t==null?null:F.dmu(t)
w=q==null?w.a:q
D.e.E(d,new B.n5(w,v.b,t,0))}}},
Nz(d,e){return this.byH(d,e)},
byH(d,e){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$Nz=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:l=u.x
k=u.ga_(0).b
if(l==null||k==null){x=1
break}t=$.O()
s=t.b
s===$&&A.b()
r=y.z
j=J
x=5
return A.d(s.S("budget_categories").bb(0,A.T(["allocated",e],r,r)).W("wedding_id",l).W("name",d).aj(0,"id"),$async$Nz)
case 5:x=j.dD(g)?3:4
break
case 3:s=k.c
q=A.f1(new A.a6(s,new B.aWD(d),A.a7(s).i("a6<1>")))
t=t.b.S("budget_categories")
if(q==null)r=null
else{r=q.c
r=r==null?null:r.b}x=6
return A.d(t.d5(0,A.T(["wedding_id",l,"name",d,"partner_category",r,"amount",0,"allocated",e,"position",s.length],y.N,y.X)),$async$Nz)
case 6:case 4:t=u.ga_(0)
s=k.b
r=A.a([],y.Q)
for(p=k.c,o=p.length,n=0;n<p.length;p.length===o||(0,A.J)(p),++n){q=p[n]
m=q.a
r.push(m===d?new B.n5(m,q.b,q.c,e):q)}u.sa_(0,t.auo(new B.a_C(s,r)))
case 1:return A.k(v,w)}})
return A.l($async$Nz,w)},
YS(d){return this.byY(d)},
byY(d){var x=0,w=A.m(y.H),v,u=this,t,s,r
var $async$YS=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:r=u.x
if(r==null){x=1
break}t=$.O().b
t===$&&A.b()
x=3
return A.d(t.S("budgets").xE(A.T(["wedding_id",r,"total",d,"updated_at",new A.aa(Date.now(),0,!1).d2()],y.N,y.K)),$async$YS)
case 3:s=u.ga_(0).b
if(s==null){x=1
break}u.sa_(0,u.ga_(0).auo(new B.a_C(d,s.c)))
case 1:return A.k(v,w)}})
return A.l($async$YS,w)}}
B.n5.prototype={}
B.hX.prototype={}
B.a_C.prototype={
gpC(){return D.e.d0(this.c,0,new B.aWE())}}
var z=a.updateTypes(["B(n5)","un()","S(S,n5)","n5(a5<c,@>)","yP()"])
B.aWx.prototype={
$1(d){return d.b},
$S:159}
B.aWy.prototype={
$0(){return this.a.bV(0,this.b)},
$S:1}
B.aWz.prototype={
$1(d){return d},
$S:1244}
B.aWA.prototype={
$1(d){return d},
$S:40}
B.aWB.prototype={
$1(d){return d},
$S:1245}
B.aWC.prototype={
$1(d){return null},
$S:14}
B.aWv.prototype={
$1(d){var x=this.a
return x!=null&&d.c===x},
$S:z+0}
B.aWw.prototype={
$1(d){return d.a.toLowerCase()===this.a.a.toLowerCase()},
$S:z+0}
B.aWD.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.aWE.prototype={
$2(d,e){return d+e.b},
$S:z+2};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u
x(B,"dzW","dvE",3)
w(B,"dzV","dge",4)
v(B.yP.prototype,"git","cU",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.L,[B.un,B.n5,B.hX,B.a_C])
w(B.yP,A.fk)
x(A.br,[B.aWx,B.aWz,B.aWA,B.aWB,B.aWC,B.aWv,B.aWw,B.aWD])
w(B.aWy,A.bR)
w(B.aWE,A.cF)})()
A.bz(b.typeUniverse,JSON.parse('{"yP":{"fk":["un"]}}'))
var y=(function rtii(){var x=A.z
return{u:x("n5"),v:x("eo"),Q:x("q<n5>"),s:x("q<c>"),p:x("r<a5<c,@>>"),P:x("a5<c,@>"),W:x("a5<+(c,c),S>"),K:x("L"),O:x("+(c,c)"),N:x("c"),i:x("S"),z:x("@"),V:x("f0?"),g:x("r<@>?"),h:x("a5<c,@>?"),Y:x("a5<+(c,c),S>?"),X:x("L?"),H:x("~")}})();(function constants(){C.afY=new B.un(!1,null)
C.bHx={awaiting_deposit:0,confirmed:1,payment_overdue:2,disputed:3,completed:4}
C.bUd=new A.ec(C.bHx,5,A.z("ec<c>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dO_","C0",()=>A.mD(B.dzV(),null,!1,null,null,A.z("yP"),A.z("un")))})()};
(a=>{a["LdZzHSHwEG9bXcqaHp+HE6vJ43w="]=a.current})($__dart_deferred_initializers__);