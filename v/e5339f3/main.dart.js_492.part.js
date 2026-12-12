((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,F,E,G,B={
dFL(d){var x="partner_category",w=J.a6(d),v=A.a_(w.h(d,"name")),u=A.ds(w.h(d,"amount")),t=A.w(w.h(d,x))==null?null:A.qw(G.Vi,A.a_(w.h(d,x)))
return new B.nx(v,u,t,A.ds(w.h(d,"allocated")))},
dpk(){return new B.zv()},
dpl(d){var x
A:{if("venue"===d){x=E.y1
break A}if("catering"===d){x=E.xY
break A}if("photography"===d){x=E.xZ
break A}if("music_dj"===d||"bands_musicians"===d){x=E.y_
break A}if("flowers_decor"===d){x=E.y0
break A}x=null
break A}return x},
uR:function uR(d,e){this.a=d
this.b=e},
zv:function zv(){this.b=this.x=null},
b_3:function b_3(){},
b_4:function b_4(d,e){this.a=d
this.b=e},
b_5:function b_5(){},
b_6:function b_6(){},
b_7:function b_7(){},
b_8:function b_8(){},
b_1:function b_1(d){this.a=d},
b_2:function b_2(d){this.a=d},
b_9:function b_9(d){this.a=d},
nx:function nx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
i5:function i5(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
a1b:function a1b(d,e){this.b=d
this.c=e},
b_a:function b_a(){}},C
J=c[1]
A=c[0]
D=c[2]
F=c[120]
E=c[220]
G=c[419]
B=a.updateHolder(c[77],B)
C=c[418]
B.uR.prototype={
awX(d,e){var x=e==null?this.a:e
return new B.uR(x,d==null?this.b:d)},
il(d){return this.awX(null,d)},
awG(d){return this.awX(d,null)}}
B.zv.prototype={
d0(){var x=y.V,w=A.eV(this).G(A.cB($.cq(),new B.b_3(),y.v,x),x)
x=w==null
this.x=x?null:w.a
if(!x)A.jI(new B.b_4(this,w),y.H)
return C.agL},
bY(d,e){return this.bxb(0,e)},
bxb(d,e){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k
var $async$bY=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sZ(0,v.gZ(0).il(!0))
u=$.P()
t=u.b
t===$&&A.b()
s=e.a
r=t.R("budgets").ct(0).V("wedding_id",s).c8().b6(new B.b_5(),y.h)
q=u.b.R("budget_categories").ct(0).V("wedding_id",s).cK(0,"position",!0).b6(new B.b_6(),y.p)
p=v.HK(s).cH(new B.b_7(),new B.b_8(),y.Y)
x=2
return A.d(r,$async$bY)
case 2:o=g
x=3
return A.d(q,$async$bY)
case 3:n=g
x=o!=null?4:6
break
case 4:m=A.ds(J.i(o,"total"))
x=5
break
case 6:m=e.as
if(m==null)m=0
x=m>0?7:8
break
case 7:x=9
return A.d(u.b.R("budgets").yh(A.S(["wedding_id",s,"total",m],y.N,y.K)),$async$bY)
case 9:case 8:case 5:l=J.dl(n,B.dK1(),y.u).bv(0)
x=10
return A.d(p,$async$bY)
case 10:k=g
if(k!=null)v.b7P(l,k)
v.sZ(0,new B.uR(!1,new B.a1b(m,l)))
return A.l(null,w)}})
return A.m($async$bY,w)},
Zv(d){var x=0,w=A.n(y.H),v=this,u
var $async$Zv=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A.eV(v).a0(0,$.cq(),y.v).b
x=u!=null?2:3
break
case 2:x=4
return A.d(v.bY(0,u),$async$Zv)
case 4:case 3:return A.l(null,w)}})
return A.m($async$Zv,w)},
HK(d){return this.aSd(d)},
aSd(a2){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$HK=A.j(function(a3,a4){if(a3===1)return A.k(a4,w)
for(;;)switch(x){case 0:a0=$.P().b
a0===$&&A.b()
x=3
return A.d(a0.R("bookings").al(0,"id, status, total_amount, partner_profiles(partner_profile_categories(partner_categories(slug, label_pt)))").V("wedding_id",a2),$async$HK)
case 3:u=a4
a0=y.O
t=A.E(y.N,a0)
s=A.E(a0,y.i)
r=A.a([],y.s)
for(a0=y.P,q=J.bi(u,a0),p=A.u(q),q=new A.ah(q,q.gA(q),p.i("ah<U.E>")),o=y.h,n=y.g,p=p.i("U.E");q.q();){m=q.d
if(m==null)m=p.a(m)
l=J.a6(m)
k=o.a(l.h(m,"partner_profiles"))
j=n.a(k==null?null:J.i(k,"partner_profile_categories"))
if(j==null)j=D.ah
k=J.a6(j)
i=k.gY(j)?null:o.a(J.i(a0.a(k.gJ(j)),"partner_categories"))
k=i==null
h=A.w(k?null:J.i(i,"slug"))
if(h==null)h="other"
g=A.w(k?null:J.i(i,"label_pt"))
f=new A.Y(h,g==null?"Outros":g)
e=A.a_(l.h(m,"id"))
t.j(0,e,f)
if(C.bVh.u(0,l.h(m,"status"))){k=s.h(0,f)
if(k==null)k=0
m=A.aF(l.h(m,"total_amount"))
if(m==null)m=null
s.j(0,f,k+(m==null?0:m))}else r.push(e)}if(r.length===0){v=s
x=1
break}q=$.P().b
q===$&&A.b()
a1=J
x=4
return A.d(q.R("payments").al(0,"booking_id, amount, refunded_amount, status").dE("booking_id",r).dE("status",["paid","refunded"]),$async$HK)
case 4:a0=a1.bi(a4,a0),q=A.u(a0),a0=new A.ah(a0,a0.gA(a0),q.i("ah<U.E>")),q=q.i("U.E")
case 5:if(!a0.q()){x=6
break}p=a0.d
if(p==null)p=q.a(p)
o=J.a6(p)
f=t.h(0,A.a_(o.h(p,"booking_id")))
if(f==null){x=5
break}n=A.ds(o.h(p,"amount"))
p=A.aF(o.h(p,"refunded_amount"))
if(p==null)p=null
d=n-(p==null?0:p)
if(d>0){p=s.h(0,f)
s.j(0,f,(p==null?0:p)+d)}x=5
break
case 6:v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$HK,w)},
b7P(d,e){var x,w,v,u,t,s,r,q
for(x=J.uF(e),x=x.gW(x);x.q();){w={}
v=x.gD(x)
w.a=null
u=v.a
w.a=u.b
t=B.dpl(u.a)
s=D.e.FH(d,new B.b_1(t))
if(s<0)s=D.e.FH(d,new B.b_2(w))
if(s>=0){r=d[s]
d[s]=new B.nx(r.a,r.b+v.b,r.c,r.d)}else{q=t==null?null:F.dvU(t)
w=q==null?w.a:q
D.e.C(d,new B.nx(w,v.b,t,0))}}},
OB(d,e){return this.bD9(d,e)},
bD9(d,e){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$OB=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:l=u.x
k=u.gZ(0).b
if(l==null||k==null){x=1
break}t=$.P()
s=t.b
s===$&&A.b()
r=y.z
j=J
x=5
return A.d(s.R("budget_categories").bg(0,A.S(["allocated",e],r,r)).V("wedding_id",l).V("name",d).al(0,"id"),$async$OB)
case 5:x=j.dL(g)?3:4
break
case 3:s=k.c
q=A.f9(new A.a7(s,new B.b_9(d),A.a8(s).i("a7<1>")))
t=t.b.R("budget_categories")
if(q==null)r=null
else{r=q.c
r=r==null?null:r.b}x=6
return A.d(t.dc(0,A.S(["wedding_id",l,"name",d,"partner_category",r,"amount",0,"allocated",e,"position",s.length],y.N,y.X)),$async$OB)
case 6:case 4:t=u.gZ(0)
s=k.b
r=A.a([],y.Q)
for(p=k.c,o=p.length,n=0;n<p.length;p.length===o||(0,A.I)(p),++n){q=p[n]
m=q.a
r.push(m===d?new B.nx(m,q.b,q.c,e):q)}u.sZ(0,t.awG(new B.a1b(s,r)))
case 1:return A.l(v,w)}})
return A.m($async$OB,w)},
a_f(d){return this.bDr(d)},
bDr(d){var x=0,w=A.n(y.H),v,u=this,t,s,r
var $async$a_f=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:r=u.x
if(r==null){x=1
break}t=$.P().b
t===$&&A.b()
x=3
return A.d(t.R("budgets").yh(A.S(["wedding_id",r,"total",d,"updated_at",new A.aa(Date.now(),0,!1).cP()],y.N,y.K)),$async$a_f)
case 3:s=u.gZ(0).b
if(s==null){x=1
break}u.sZ(0,u.gZ(0).awG(new B.a1b(d,s.c)))
case 1:return A.l(v,w)}})
return A.m($async$a_f,w)}}
B.nx.prototype={
gaq(d){return this.a}}
B.i5.prototype={}
B.a1b.prototype={
gq5(){return D.e.cR(this.c,0,new B.b_a())}}
var z=a.updateTypes(["C(nx)","uR()","T(T,nx)","nx(a4<c,@>)","zv()"])
B.b_3.prototype={
$1(d){return d.b},
$S:169}
B.b_4.prototype={
$0(){return this.a.bY(0,this.b)},
$S:1}
B.b_5.prototype={
$1(d){return d},
$S:1319}
B.b_6.prototype={
$1(d){return d},
$S:44}
B.b_7.prototype={
$1(d){return d},
$S:1320}
B.b_8.prototype={
$1(d){return null},
$S:14}
B.b_1.prototype={
$1(d){var x=this.a
return x!=null&&d.c===x},
$S:z+0}
B.b_2.prototype={
$1(d){return d.a.toLowerCase()===this.a.a.toLowerCase()},
$S:z+0}
B.b_9.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.b_a.prototype={
$2(d,e){return d+e.b},
$S:z+2};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u
x(B,"dK1","dFL",3)
w(B,"dK0","dpk",4)
v(B.zv.prototype,"giG","d0",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.M,[B.uR,B.nx,B.i5,B.a1b])
w(B.zv,A.ft)
x(A.bv,[B.b_3,B.b_5,B.b_6,B.b_7,B.b_8,B.b_1,B.b_2,B.b_9])
w(B.b_4,A.bU)
w(B.b_a,A.cL)})()
A.bD(b.typeUniverse,JSON.parse('{"zv":{"ft":["uR"]}}'))
var y=(function rtii(){var x=A.B
return{u:x("nx"),v:x("ey"),Q:x("r<nx>"),s:x("r<c>"),p:x("t<a4<c,@>>"),P:x("a4<c,@>"),W:x("a4<+(c,c),T>"),K:x("M"),O:x("+(c,c)"),N:x("c"),i:x("T"),z:x("@"),V:x("f8?"),g:x("t<@>?"),h:x("a4<c,@>?"),Y:x("a4<+(c,c),T>?"),X:x("M?"),H:x("~")}})();(function constants(){C.agL=new B.uR(!1,null)
C.bIy={awaiting_deposit:0,confirmed:1,payment_overdue:2,disputed:3,completed:4}
C.bVh=new A.eg(C.bIy,5,A.B("eg<c>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dZ_","CK",()=>A.n1(B.dK0(),null,!1,null,null,A.B("zv"),A.B("uR")))})()};
(a=>{a["PzOQSTqEZhux2QsMa8xqDfpwWmE="]=a.current})($__dart_deferred_initializers__);