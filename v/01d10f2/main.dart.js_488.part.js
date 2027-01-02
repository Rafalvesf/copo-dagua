((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,F,E,G,B={
dGq(d){var x="partner_category",w=J.a6(d),v=A.X(w.h(d,"name")),u=A.dq(w.h(d,"amount")),t=A.x(w.h(d,x))==null?null:A.qx(G.Vk,A.X(w.h(d,x)))
return new B.nz(v,u,t,A.dq(w.h(d,"allocated")))},
dpW(){return new B.zy()},
dpX(d){var x
A:{if("venue"===d){x=E.y4
break A}if("catering"===d){x=E.y0
break A}if("photography"===d){x=E.y1
break A}if("music_dj"===d||"bands_musicians"===d){x=E.y2
break A}if("flowers_decor"===d){x=E.y3
break A}x=null
break A}return x},
uP:function uP(d,e){this.a=d
this.b=e},
zy:function zy(){this.b=this.x=null},
aZZ:function aZZ(){},
b__:function b__(d,e){this.a=d
this.b=e},
b_0:function b_0(){},
b_1:function b_1(){},
b_2:function b_2(){},
b_3:function b_3(){},
aZX:function aZX(d){this.a=d},
aZY:function aZY(d){this.a=d},
b_4:function b_4(d){this.a=d},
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
a11:function a11(d,e){this.b=d
this.c=e},
b_5:function b_5(){}},C
J=c[1]
A=c[0]
D=c[2]
F=c[118]
E=c[212]
G=c[407]
B=a.updateHolder(c[76],B)
C=c[406]
B.uP.prototype={
awV(d,e){var x=e==null?this.a:e
return new B.uP(x,d==null?this.b:d)},
ij(d){return this.awV(null,d)},
awE(d){return this.awV(d,null)}}
B.zy.prototype={
d_(){var x=y.V,w=A.eS(this).F(A.cy($.co(),new B.aZZ(),y.v,x),x)
x=w==null
this.x=x?null:w.a
if(!x)A.jJ(new B.b__(this,w),y.H)
return C.agx},
bU(d,e){return this.bxg(0,e)},
bxg(d,e){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k
var $async$bU=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sZ(0,v.gZ(0).ij(!0))
u=$.Q()
t=u.b
t===$&&A.b()
s=e.a
r=t.S("budgets").cs(0).V("wedding_id",s).cb().b6(new B.b_0(),y.h)
q=u.b.S("budget_categories").cs(0).V("wedding_id",s).cC(0,"position",!0).b6(new B.b_1(),y.p)
p=v.HI(s).cD(new B.b_2(),new B.b_3(),y.Y)
x=2
return A.d(r,$async$bU)
case 2:o=g
x=3
return A.d(q,$async$bU)
case 3:n=g
x=o!=null?4:6
break
case 4:m=A.dq(J.i(o,"total"))
x=5
break
case 6:m=e.as
if(m==null)m=0
x=m>0?7:8
break
case 7:x=9
return A.d(u.b.S("budgets").yh(A.R(["wedding_id",s,"total",m],y.N,y.K)),$async$bU)
case 9:case 8:case 5:l=J.ds(n,B.dKG(),y.u).bw(0)
x=10
return A.d(p,$async$bU)
case 10:k=g
if(k!=null)v.b7N(l,k)
v.sZ(0,new B.uP(!1,new B.a11(m,l)))
return A.l(null,w)}})
return A.m($async$bU,w)},
Zu(d){var x=0,w=A.n(y.H),v=this,u
var $async$Zu=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A.eS(v).a_(0,$.co(),y.v).b
x=u!=null?2:3
break
case 2:x=4
return A.d(v.bU(0,u),$async$Zu)
case 4:case 3:return A.l(null,w)}})
return A.m($async$Zu,w)},
HI(d){return this.aSb(d)},
aSb(a2){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$HI=A.j(function(a3,a4){if(a3===1)return A.k(a4,w)
for(;;)switch(x){case 0:a0=$.Q().b
a0===$&&A.b()
x=3
return A.d(a0.S("bookings").aj(0,"id, status, total_amount, partner_profiles(partner_profile_categories(partner_categories(slug, label_pt)))").V("wedding_id",a2),$async$HI)
case 3:u=a4
a0=y.O
t=A.F(y.N,a0)
s=A.F(a0,y.i)
r=A.a([],y.s)
for(a0=y.P,q=J.bd(u,a0),p=A.u(q),q=new A.af(q,q.gA(q),p.i("af<U.E>")),o=y.h,n=y.g,p=p.i("U.E");q.q();){m=q.d
if(m==null)m=p.a(m)
l=J.a6(m)
k=o.a(l.h(m,"partner_profiles"))
j=n.a(k==null?null:J.i(k,"partner_profile_categories"))
if(j==null)j=D.ai
k=J.a6(j)
i=k.gY(j)?null:o.a(J.i(a0.a(k.gJ(j)),"partner_categories"))
k=i==null
h=A.x(k?null:J.i(i,"slug"))
if(h==null)h="other"
g=A.x(k?null:J.i(i,"label_pt"))
f=new A.W(h,g==null?"Outros":g)
e=A.X(l.h(m,"id"))
t.j(0,e,f)
if(C.bVt.u(0,l.h(m,"status"))){k=s.h(0,f)
if(k==null)k=0
m=A.aC(l.h(m,"total_amount"))
if(m==null)m=null
s.j(0,f,k+(m==null?0:m))}else r.push(e)}if(r.length===0){v=s
x=1
break}q=$.Q().b
q===$&&A.b()
a1=J
x=4
return A.d(q.S("payments").aj(0,"booking_id, amount, refunded_amount, status").dt("booking_id",r).dt("status",["paid","refunded"]),$async$HI)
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
return A.m($async$HI,w)},
b7N(d,e){var x,w,v,u,t,s,r,q
for(x=J.uC(e),x=x.gW(x);x.q();){w={}
v=x.gD(x)
w.a=null
u=v.a
w.a=u.b
t=B.dpX(u.a)
s=D.e.FG(d,new B.aZX(t))
if(s<0)s=D.e.FG(d,new B.aZY(w))
if(s>=0){r=d[s]
d[s]=new B.nz(r.a,r.b+v.b,r.c,r.d)}else{q=t==null?null:F.dwt(t)
w=q==null?w.a:q
D.e.C(d,new B.nz(w,v.b,t,0))}}},
Ou(d,e){return this.bDg(d,e)},
bDg(d,e){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$Ou=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:l=u.x
k=u.gZ(0).b
if(l==null||k==null){x=1
break}t=$.Q()
s=t.b
s===$&&A.b()
r=y.z
j=J
x=5
return A.d(s.S("budget_categories").bg(0,A.R(["allocated",e],r,r)).V("wedding_id",l).V("name",d).aj(0,"id"),$async$Ou)
case 5:x=j.dE(g)?3:4
break
case 3:s=k.c
q=A.eV(new A.a7(s,new B.b_4(d),A.a8(s).i("a7<1>")))
t=t.b.S("budget_categories")
if(q==null)r=null
else{r=q.c
r=r==null?null:r.b}x=6
return A.d(t.d9(0,A.R(["wedding_id",l,"name",d,"partner_category",r,"amount",0,"allocated",e,"position",s.length],y.N,y.X)),$async$Ou)
case 6:case 4:t=u.gZ(0)
s=k.b
r=A.a([],y.Q)
for(p=k.c,o=p.length,n=0;n<p.length;p.length===o||(0,A.H)(p),++n){q=p[n]
m=q.a
r.push(m===d?new B.nz(m,q.b,q.c,e):q)}u.sZ(0,t.awE(new B.a11(s,r)))
case 1:return A.l(v,w)}})
return A.m($async$Ou,w)},
a_e(d){return this.bDy(d)},
bDy(d){var x=0,w=A.n(y.H),v,u=this,t,s,r
var $async$a_e=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:r=u.x
if(r==null){x=1
break}t=$.Q().b
t===$&&A.b()
x=3
return A.d(t.S("budgets").yh(A.R(["wedding_id",r,"total",d,"updated_at",new A.aa(Date.now(),0,!1).cV()],y.N,y.K)),$async$a_e)
case 3:s=u.gZ(0).b
if(s==null){x=1
break}u.sZ(0,u.gZ(0).awE(new B.a11(d,s.c)))
case 1:return A.l(v,w)}})
return A.m($async$a_e,w)}}
B.nz.prototype={
gan(d){return this.a}}
B.i7.prototype={}
B.a11.prototype={
gq0(){return D.e.cN(this.c,0,new B.b_5())}}
var z=a.updateTypes(["B(nz)","uP()","T(T,nz)","nz(a4<c,@>)","zy()"])
B.aZZ.prototype={
$1(d){return d.b},
$S:196}
B.b__.prototype={
$0(){return this.a.bU(0,this.b)},
$S:1}
B.b_0.prototype={
$1(d){return d},
$S:1332}
B.b_1.prototype={
$1(d){return d},
$S:41}
B.b_2.prototype={
$1(d){return d},
$S:1333}
B.b_3.prototype={
$1(d){return null},
$S:14}
B.aZX.prototype={
$1(d){var x=this.a
return x!=null&&d.c===x},
$S:z+0}
B.aZY.prototype={
$1(d){return d.a.toLowerCase()===this.a.a.toLowerCase()},
$S:z+0}
B.b_4.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.b_5.prototype={
$2(d,e){return d+e.b},
$S:z+2};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u
x(B,"dKG","dGq",3)
w(B,"dKF","dpW",4)
v(B.zy.prototype,"giG","d_",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.N,[B.uP,B.nz,B.i7,B.a11])
w(B.zy,A.fq)
x(A.bx,[B.aZZ,B.b_0,B.b_1,B.b_2,B.b_3,B.aZX,B.aZY,B.b_4])
w(B.b__,A.bS)
w(B.b_5,A.cI)})()
A.bG(b.typeUniverse,JSON.parse('{"zy":{"fq":["uP"]}}'))
var y=(function rtii(){var x=A.C
return{u:x("nz"),v:x("ex"),Q:x("r<nz>"),s:x("r<c>"),p:x("t<a4<c,@>>"),P:x("a4<c,@>"),W:x("a4<+(c,c),T>"),K:x("N"),O:x("+(c,c)"),N:x("c"),i:x("T"),z:x("@"),V:x("f7?"),g:x("t<@>?"),h:x("a4<c,@>?"),Y:x("a4<+(c,c),T>?"),X:x("N?"),H:x("~")}})();(function constants(){C.agx=new B.uP(!1,null)
C.bIm={awaiting_deposit:0,confirmed:1,payment_overdue:2,disputed:3,completed:4}
C.bVt=new A.eh(C.bIm,5,A.C("eh<c>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dZF","CR",()=>A.n6(B.dKF(),null,!1,null,null,A.C("zy"),A.C("uP")))})()};
(a=>{a["jAm2798yfRVW3v9QZfxbYqGlIEA="]=a.current})($__dart_deferred_initializers__);