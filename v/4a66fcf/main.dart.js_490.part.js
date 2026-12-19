((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,F,E,G,B={
dGZ(d){var x="partner_category",w=J.a6(d),v=A.X(w.h(d,"name")),u=A.dq(w.h(d,"amount")),t=A.x(w.h(d,x))==null?null:A.qz(G.Vn,A.X(w.h(d,x)))
return new B.nA(v,u,t,A.dq(w.h(d,"allocated")))},
dqu(){return new B.zy()},
dqv(d){var x
A:{if("venue"===d){x=E.y8
break A}if("catering"===d){x=E.y4
break A}if("photography"===d){x=E.y5
break A}if("music_dj"===d||"bands_musicians"===d){x=E.y6
break A}if("flowers_decor"===d){x=E.y7
break A}x=null
break A}return x},
uT:function uT(d,e){this.a=d
this.b=e},
zy:function zy(){this.b=this.x=null},
b_9:function b_9(){},
b_a:function b_a(d,e){this.a=d
this.b=e},
b_b:function b_b(){},
b_c:function b_c(){},
b_d:function b_d(){},
b_e:function b_e(){},
b_7:function b_7(d){this.a=d},
b_8:function b_8(d){this.a=d},
b_f:function b_f(d){this.a=d},
nA:function nA(d,e,f,g){var _=this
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
a14:function a14(d,e){this.b=d
this.c=e},
b_g:function b_g(){}},C
J=c[1]
A=c[0]
D=c[2]
F=c[118]
E=c[213]
G=c[409]
B=a.updateHolder(c[76],B)
C=c[408]
B.uT.prototype={
awV(d,e){var x=e==null?this.a:e
return new B.uT(x,d==null?this.b:d)},
ik(d){return this.awV(null,d)},
awE(d){return this.awV(d,null)}}
B.zy.prototype={
d_(){var x=y.V,w=A.eS(this).F(A.cy($.co(),new B.b_9(),y.v,x),x)
x=w==null
this.x=x?null:w.a
if(!x)A.jJ(new B.b_a(this,w),y.H)
return C.agC},
bU(d,e){return this.bxf(0,e)},
bxf(d,e){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k
var $async$bU=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sZ(0,v.gZ(0).ik(!0))
u=$.Q()
t=u.b
t===$&&A.b()
s=e.a
r=t.S("budgets").cs(0).W("wedding_id",s).cb().b6(new B.b_b(),y.h)
q=u.b.S("budget_categories").cs(0).W("wedding_id",s).cC(0,"position",!0).b6(new B.b_c(),y.p)
p=v.HI(s).cD(new B.b_d(),new B.b_e(),y.Y)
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
case 9:case 8:case 5:l=J.ds(n,B.dLe(),y.u).bw(0)
x=10
return A.d(p,$async$bU)
case 10:k=g
if(k!=null)v.b7M(l,k)
v.sZ(0,new B.uT(!1,new B.a14(m,l)))
return A.l(null,w)}})
return A.m($async$bU,w)},
Zt(d){var x=0,w=A.n(y.H),v=this,u
var $async$Zt=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A.eS(v).a_(0,$.co(),y.v).b
x=u!=null?2:3
break
case 2:x=4
return A.d(v.bU(0,u),$async$Zt)
case 4:case 3:return A.l(null,w)}})
return A.m($async$Zt,w)},
HI(d){return this.aSb(d)},
aSb(a2){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$HI=A.j(function(a3,a4){if(a3===1)return A.k(a4,w)
for(;;)switch(x){case 0:a0=$.Q().b
a0===$&&A.b()
x=3
return A.d(a0.S("bookings").aj(0,"id, status, total_amount, partner_profiles(partner_profile_categories(partner_categories(slug, label_pt)))").W("wedding_id",a2),$async$HI)
case 3:u=a4
a0=y.O
t=A.E(y.N,a0)
s=A.E(a0,y.i)
r=A.a([],y.s)
for(a0=y.P,q=J.bc(u,a0),p=A.u(q),q=new A.af(q,q.gA(q),p.i("af<U.E>")),o=y.h,n=y.g,p=p.i("U.E");q.q();){m=q.d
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
f=new A.V(h,g==null?"Outros":g)
e=A.X(l.h(m,"id"))
t.j(0,e,f)
if(C.bVy.u(0,l.h(m,"status"))){k=s.h(0,f)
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
case 4:a0=a1.bc(a4,a0),q=A.u(a0),a0=new A.af(a0,a0.gA(a0),q.i("af<U.E>")),q=q.i("U.E")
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
b7M(d,e){var x,w,v,u,t,s,r,q
for(x=J.uG(e),x=x.gV(x);x.q();){w={}
v=x.gD(x)
w.a=null
u=v.a
w.a=u.b
t=B.dqv(u.a)
s=D.e.FG(d,new B.b_7(t))
if(s<0)s=D.e.FG(d,new B.b_8(w))
if(s>=0){r=d[s]
d[s]=new B.nA(r.a,r.b+v.b,r.c,r.d)}else{q=t==null?null:F.dx2(t)
w=q==null?w.a:q
D.e.C(d,new B.nA(w,v.b,t,0))}}},
Ou(d,e){return this.bDf(d,e)},
bDf(d,e){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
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
return A.d(s.S("budget_categories").bg(0,A.R(["allocated",e],r,r)).W("wedding_id",l).W("name",d).aj(0,"id"),$async$Ou)
case 5:x=j.dE(g)?3:4
break
case 3:s=k.c
q=A.eW(new A.a7(s,new B.b_f(d),A.a8(s).i("a7<1>")))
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
r.push(m===d?new B.nA(m,q.b,q.c,e):q)}u.sZ(0,t.awE(new B.a14(s,r)))
case 1:return A.l(v,w)}})
return A.m($async$Ou,w)},
a_d(d){return this.bDx(d)},
bDx(d){var x=0,w=A.n(y.H),v,u=this,t,s,r
var $async$a_d=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:r=u.x
if(r==null){x=1
break}t=$.Q().b
t===$&&A.b()
x=3
return A.d(t.S("budgets").yh(A.R(["wedding_id",r,"total",d,"updated_at",new A.aa(Date.now(),0,!1).cV()],y.N,y.K)),$async$a_d)
case 3:s=u.gZ(0).b
if(s==null){x=1
break}u.sZ(0,u.gZ(0).awE(new B.a14(d,s.c)))
case 1:return A.l(v,w)}})
return A.m($async$a_d,w)}}
B.nA.prototype={
gan(d){return this.a}}
B.i7.prototype={}
B.a14.prototype={
gq0(){return D.e.cu(this.c,0,new B.b_g())}}
var z=a.updateTypes(["C(nA)","uT()","T(T,nA)","nA(a4<c,@>)","zy()"])
B.b_9.prototype={
$1(d){return d.b},
$S:193}
B.b_a.prototype={
$0(){return this.a.bU(0,this.b)},
$S:1}
B.b_b.prototype={
$1(d){return d},
$S:1336}
B.b_c.prototype={
$1(d){return d},
$S:42}
B.b_d.prototype={
$1(d){return d},
$S:1337}
B.b_e.prototype={
$1(d){return null},
$S:14}
B.b_7.prototype={
$1(d){var x=this.a
return x!=null&&d.c===x},
$S:z+0}
B.b_8.prototype={
$1(d){return d.a.toLowerCase()===this.a.a.toLowerCase()},
$S:z+0}
B.b_f.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.b_g.prototype={
$2(d,e){return d+e.b},
$S:z+2};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u
x(B,"dLe","dGZ",3)
w(B,"dLd","dqu",4)
v(B.zy.prototype,"giH","d_",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.N,[B.uT,B.nA,B.i7,B.a14])
w(B.zy,A.fq)
x(A.bx,[B.b_9,B.b_b,B.b_c,B.b_d,B.b_e,B.b_7,B.b_8,B.b_f])
w(B.b_a,A.bS)
w(B.b_g,A.cG)})()
A.bH(b.typeUniverse,JSON.parse('{"zy":{"fq":["uT"]}}'))
var y=(function rtii(){var x=A.B
return{u:x("nA"),v:x("ex"),Q:x("r<nA>"),s:x("r<c>"),p:x("t<a4<c,@>>"),P:x("a4<c,@>"),W:x("a4<+(c,c),T>"),K:x("N"),O:x("+(c,c)"),N:x("c"),i:x("T"),z:x("@"),V:x("f8?"),g:x("t<@>?"),h:x("a4<c,@>?"),Y:x("a4<+(c,c),T>?"),X:x("N?"),H:x("~")}})();(function constants(){C.agC=new B.uT(!1,null)
C.bIo={awaiting_deposit:0,confirmed:1,payment_overdue:2,disputed:3,completed:4}
C.bVy=new A.eh(C.bIo,5,A.B("eh<c>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_e","CR",()=>A.n6(B.dLd(),null,!1,null,null,A.B("zy"),A.B("uT")))})()};
(a=>{a["StM6SsG4nxlmOZblFehk5FMf41k="]=a.current})($__dart_deferred_initializers__);