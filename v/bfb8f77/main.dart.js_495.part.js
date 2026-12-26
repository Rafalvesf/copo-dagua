((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,F,E,G,B={
dGH(d){var x="partner_category",w=J.a6(d),v=A.X(w.h(d,"name")),u=A.ds(w.h(d,"amount")),t=A.w(w.h(d,x))==null?null:A.qy(G.Vs,A.X(w.h(d,x)))
return new B.nz(v,u,t,A.ds(w.h(d,"allocated")))},
dqe(){return new B.zB()},
dqf(d){var x
A:{if("venue"===d){x=E.y1
break A}if("catering"===d){x=E.xY
break A}if("photography"===d){x=E.xZ
break A}if("music_dj"===d||"bands_musicians"===d){x=E.y_
break A}if("flowers_decor"===d){x=E.y0
break A}x=null
break A}return x},
uV:function uV(d,e){this.a=d
this.b=e},
zB:function zB(){this.b=this.x=null},
b_j:function b_j(){},
b_k:function b_k(d,e){this.a=d
this.b=e},
b_l:function b_l(){},
b_m:function b_m(){},
b_n:function b_n(){},
b_o:function b_o(){},
b_h:function b_h(d){this.a=d},
b_i:function b_i(d){this.a=d},
b_p:function b_p(d){this.a=d},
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
a1i:function a1i(d,e){this.b=d
this.c=e},
b_q:function b_q(){}},C
J=c[1]
A=c[0]
D=c[2]
F=c[119]
E=c[216]
G=c[416]
B=a.updateHolder(c[77],B)
C=c[415]
B.uV.prototype={
ax_(d,e){var x=e==null?this.a:e
return new B.uV(x,d==null?this.b:d)},
il(d){return this.ax_(null,d)},
awJ(d){return this.ax_(d,null)}}
B.zB.prototype={
d0(){var x=y.V,w=A.eV(this).F(A.cB($.cs(),new B.b_j(),y.v,x),x)
x=w==null
this.x=x?null:w.a
if(!x)A.jI(new B.b_k(this,w),y.H)
return C.ah2},
bY(d,e){return this.bxn(0,e)},
bxn(d,e){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k
var $async$bY=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sZ(0,v.gZ(0).il(!0))
u=$.O()
t=u.b
t===$&&A.b()
s=e.a
r=t.R("budgets").ct(0).V("wedding_id",s).c8().b6(new B.b_l(),y.h)
q=u.b.R("budget_categories").ct(0).V("wedding_id",s).cG(0,"position",!0).b6(new B.b_m(),y.p)
p=v.HL(s).cI(new B.b_n(),new B.b_o(),y.Y)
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
case 9:case 8:case 5:l=J.dm(n,B.dKZ(),y.u).bt(0)
x=10
return A.d(p,$async$bY)
case 10:k=g
if(k!=null)v.b7Y(l,k)
v.sZ(0,new B.uV(!1,new B.a1i(m,l)))
return A.l(null,w)}})
return A.m($async$bY,w)},
Zx(d){var x=0,w=A.n(y.H),v=this,u
var $async$Zx=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A.eV(v).a_(0,$.cs(),y.v).b
x=u!=null?2:3
break
case 2:x=4
return A.d(v.bY(0,u),$async$Zx)
case 4:case 3:return A.l(null,w)}})
return A.m($async$Zx,w)},
HL(d){return this.aSk(d)},
aSk(a2){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$HL=A.j(function(a3,a4){if(a3===1)return A.k(a4,w)
for(;;)switch(x){case 0:a0=$.O().b
a0===$&&A.b()
x=3
return A.d(a0.R("bookings").aj(0,"id, status, total_amount, partner_profiles(partner_profile_categories(partner_categories(slug, label_pt)))").V("wedding_id",a2),$async$HL)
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
h=A.w(k?null:J.i(i,"slug"))
if(h==null)h="other"
g=A.w(k?null:J.i(i,"label_pt"))
f=new A.W(h,g==null?"Outros":g)
e=A.X(l.h(m,"id"))
t.j(0,e,f)
if(C.bW3.u(0,l.h(m,"status"))){k=s.h(0,f)
if(k==null)k=0
m=A.aC(l.h(m,"total_amount"))
if(m==null)m=null
s.j(0,f,k+(m==null?0:m))}else r.push(e)}if(r.length===0){v=s
x=1
break}q=$.O().b
q===$&&A.b()
a1=J
x=4
return A.d(q.R("payments").aj(0,"booking_id, amount, refunded_amount, status").dw("booking_id",r).dw("status",["paid","refunded"]),$async$HL)
case 4:a0=a1.bd(a4,a0),q=A.u(a0),a0=new A.af(a0,a0.gA(a0),q.i("af<U.E>")),q=q.i("U.E")
case 5:if(!a0.q()){x=6
break}p=a0.d
if(p==null)p=q.a(p)
o=J.a6(p)
f=t.h(0,A.X(o.h(p,"booking_id")))
if(f==null){x=5
break}n=A.ds(o.h(p,"amount"))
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
return A.m($async$HL,w)},
b7Y(d,e){var x,w,v,u,t,s,r,q
for(x=J.uI(e),x=x.gW(x);x.q();){w={}
v=x.gD(x)
w.a=null
u=v.a
w.a=u.b
t=B.dqf(u.a)
s=D.e.FH(d,new B.b_h(t))
if(s<0)s=D.e.FH(d,new B.b_i(w))
if(s>=0){r=d[s]
d[s]=new B.nz(r.a,r.b+v.b,r.c,r.d)}else{q=t==null?null:F.dwO(t)
w=q==null?w.a:q
D.e.C(d,new B.nz(w,v.b,t,0))}}},
OC(d,e){return this.bDl(d,e)},
bDl(d,e){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$OC=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:l=u.x
k=u.gZ(0).b
if(l==null||k==null){x=1
break}t=$.O()
s=t.b
s===$&&A.b()
r=y.z
j=J
x=5
return A.d(s.R("budget_categories").bg(0,A.S(["allocated",e],r,r)).V("wedding_id",l).V("name",d).aj(0,"id"),$async$OC)
case 5:x=j.dG(g)?3:4
break
case 3:s=k.c
q=A.f2(new A.a7(s,new B.b_p(d),A.a8(s).i("a7<1>")))
t=t.b.R("budget_categories")
if(q==null)r=null
else{r=q.c
r=r==null?null:r.b}x=6
return A.d(t.dc(0,A.S(["wedding_id",l,"name",d,"partner_category",r,"amount",0,"allocated",e,"position",s.length],y.N,y.X)),$async$OC)
case 6:case 4:t=u.gZ(0)
s=k.b
r=A.a([],y.Q)
for(p=k.c,o=p.length,n=0;n<p.length;p.length===o||(0,A.I)(p),++n){q=p[n]
m=q.a
r.push(m===d?new B.nz(m,q.b,q.c,e):q)}u.sZ(0,t.awJ(new B.a1i(s,r)))
case 1:return A.l(v,w)}})
return A.m($async$OC,w)},
a_h(d){return this.bDD(d)},
bDD(d){var x=0,w=A.n(y.H),v,u=this,t,s,r
var $async$a_h=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:r=u.x
if(r==null){x=1
break}t=$.O().b
t===$&&A.b()
x=3
return A.d(t.R("budgets").yh(A.S(["wedding_id",r,"total",d,"updated_at",new A.aa(Date.now(),0,!1).cQ()],y.N,y.K)),$async$a_h)
case 3:s=u.gZ(0).b
if(s==null){x=1
break}u.sZ(0,u.gZ(0).awJ(new B.a1i(d,s.c)))
case 1:return A.l(v,w)}})
return A.m($async$a_h,w)}}
B.nz.prototype={
gao(d){return this.a}}
B.i7.prototype={}
B.a1i.prototype={
gq5(){return D.e.cP(this.c,0,new B.b_q())}}
var z=a.updateTypes(["B(nz)","uV()","T(T,nz)","nz(a4<c,@>)","zB()"])
B.b_j.prototype={
$1(d){return d.b},
$S:169}
B.b_k.prototype={
$0(){return this.a.bY(0,this.b)},
$S:1}
B.b_l.prototype={
$1(d){return d},
$S:1325}
B.b_m.prototype={
$1(d){return d},
$S:43}
B.b_n.prototype={
$1(d){return d},
$S:1326}
B.b_o.prototype={
$1(d){return null},
$S:14}
B.b_h.prototype={
$1(d){var x=this.a
return x!=null&&d.c===x},
$S:z+0}
B.b_i.prototype={
$1(d){return d.a.toLowerCase()===this.a.a.toLowerCase()},
$S:z+0}
B.b_p.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.b_q.prototype={
$2(d,e){return d+e.b},
$S:z+2};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u
x(B,"dKZ","dGH",3)
w(B,"dKY","dqe",4)
v(B.zB.prototype,"giH","d0",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.N,[B.uV,B.nz,B.i7,B.a1i])
w(B.zB,A.fu)
x(A.by,[B.b_j,B.b_l,B.b_m,B.b_n,B.b_o,B.b_h,B.b_i,B.b_p])
w(B.b_k,A.bR)
w(B.b_q,A.cJ)})()
A.bE(b.typeUniverse,JSON.parse('{"zB":{"fu":["uV"]}}'))
var y=(function rtii(){var x=A.C
return{u:x("nz"),v:x("ey"),Q:x("r<nz>"),s:x("r<c>"),p:x("t<a4<c,@>>"),P:x("a4<c,@>"),W:x("a4<+(c,c),T>"),K:x("N"),O:x("+(c,c)"),N:x("c"),i:x("T"),z:x("@"),V:x("f8?"),g:x("t<@>?"),h:x("a4<c,@>?"),Y:x("a4<+(c,c),T>?"),X:x("N?"),H:x("~")}})();(function constants(){C.ah2=new B.uV(!1,null)
C.bJ9={awaiting_deposit:0,confirmed:1,payment_overdue:2,disputed:3,completed:4}
C.bW3=new A.eh(C.bJ9,5,A.C("eh<c>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dZX","CS",()=>A.n3(B.dKY(),null,!1,null,null,A.C("zB"),A.C("uV")))})()};
(a=>{a["BYTdnlfSLHaZNJBblAG4rzoyuF0="]=a.current})($__dart_deferred_initializers__);