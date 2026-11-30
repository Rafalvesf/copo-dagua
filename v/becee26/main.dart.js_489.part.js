((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,F,E,G,B={
dFt(d){var x="partner_category",w=J.a6(d),v=A.Z(w.h(d,"name")),u=A.ds(w.h(d,"amount")),t=A.w(w.h(d,x))==null?null:A.qx(G.Vo,A.Z(w.h(d,x)))
return new B.nA(v,u,t,A.ds(w.h(d,"allocated")))},
dp3(){return new B.zx()},
dp4(d){var x
A:{if("venue"===d){x=E.xX
break A}if("catering"===d){x=E.xT
break A}if("photography"===d){x=E.xU
break A}if("music_dj"===d||"bands_musicians"===d){x=E.xV
break A}if("flowers_decor"===d){x=E.xW
break A}x=null
break A}return x},
uV:function uV(d,e){this.a=d
this.b=e},
zx:function zx(){this.b=this.x=null},
aZX:function aZX(){},
aZY:function aZY(d,e){this.a=d
this.b=e},
aZZ:function aZZ(){},
b__:function b__(){},
b_0:function b_0(){},
b_1:function b_1(){},
aZV:function aZV(d){this.a=d},
aZW:function aZW(d){this.a=d},
b_2:function b_2(d){this.a=d},
nA:function nA(d,e,f,g){var _=this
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
a15:function a15(d,e){this.b=d
this.c=e},
b_3:function b_3(){}},C
J=c[1]
A=c[0]
D=c[2]
F=c[119]
E=c[219]
G=c[417]
B=a.updateHolder(c[77],B)
C=c[416]
B.uV.prototype={
awW(d,e){var x=e==null?this.a:e
return new B.uV(x,d==null?this.b:d)},
il(d){return this.awW(null,d)},
awF(d){return this.awW(d,null)}}
B.zx.prototype={
d0(){var x=y.V,w=A.eT(this).G(A.cB($.cq(),new B.aZX(),y.v,x),x)
x=w==null
this.x=x?null:w.a
if(!x)A.jJ(new B.aZY(this,w),y.H)
return C.agK},
bY(d,e){return this.bx9(0,e)},
bx9(d,e){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k
var $async$bY=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sZ(0,v.gZ(0).il(!0))
u=$.P()
t=u.b
t===$&&A.b()
s=e.a
r=t.R("budgets").ct(0).V("wedding_id",s).c8().b6(new B.aZZ(),y.h)
q=u.b.R("budget_categories").ct(0).V("wedding_id",s).cL(0,"position",!0).b6(new B.b__(),y.p)
p=v.HN(s).cG(new B.b_0(),new B.b_1(),y.Y)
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
return A.d(u.b.R("budgets").yh(A.R(["wedding_id",s,"total",m],y.N,y.K)),$async$bY)
case 9:case 8:case 5:l=J.dn(n,B.dJK(),y.u).bs(0)
x=10
return A.d(p,$async$bY)
case 10:k=g
if(k!=null)v.b7O(l,k)
v.sZ(0,new B.uV(!1,new B.a15(m,l)))
return A.l(null,w)}})
return A.m($async$bY,w)},
Zu(d){var x=0,w=A.n(y.H),v=this,u
var $async$Zu=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A.eT(v).a1(0,$.cq(),y.v).b
x=u!=null?2:3
break
case 2:x=4
return A.d(v.bY(0,u),$async$Zu)
case 4:case 3:return A.l(null,w)}})
return A.m($async$Zu,w)},
HN(d){return this.aSd(d)},
aSd(a2){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$HN=A.j(function(a3,a4){if(a3===1)return A.k(a4,w)
for(;;)switch(x){case 0:a0=$.P().b
a0===$&&A.b()
x=3
return A.d(a0.R("bookings").al(0,"id, status, total_amount, partner_profiles(partner_profile_categories(partner_categories(slug, label_pt)))").V("wedding_id",a2),$async$HN)
case 3:u=a4
a0=y.O
t=A.E(y.N,a0)
s=A.E(a0,y.i)
r=A.a([],y.s)
for(a0=y.P,q=J.bj(u,a0),p=A.u(q),q=new A.aj(q,q.gA(q),p.i("aj<V.E>")),o=y.h,n=y.g,p=p.i("V.E");q.q();){m=q.d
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
f=new A.W(h,g==null?"Outros":g)
e=A.Z(l.h(m,"id"))
t.j(0,e,f)
if(C.bUX.u(0,l.h(m,"status"))){k=s.h(0,f)
if(k==null)k=0
m=A.aF(l.h(m,"total_amount"))
if(m==null)m=null
s.j(0,f,k+(m==null?0:m))}else r.push(e)}if(r.length===0){v=s
x=1
break}q=$.P().b
q===$&&A.b()
a1=J
x=4
return A.d(q.R("payments").al(0,"booking_id, amount, refunded_amount, status").dE("booking_id",r).dE("status",["paid","refunded"]),$async$HN)
case 4:a0=a1.bj(a4,a0),q=A.u(a0),a0=new A.aj(a0,a0.gA(a0),q.i("aj<V.E>")),q=q.i("V.E")
case 5:if(!a0.q()){x=6
break}p=a0.d
if(p==null)p=q.a(p)
o=J.a6(p)
f=t.h(0,A.Z(o.h(p,"booking_id")))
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
return A.m($async$HN,w)},
b7O(d,e){var x,w,v,u,t,s,r,q
for(x=J.uJ(e),x=x.gW(x);x.q();){w={}
v=x.gD(x)
w.a=null
u=v.a
w.a=u.b
t=B.dp4(u.a)
s=D.e.FK(d,new B.aZV(t))
if(s<0)s=D.e.FK(d,new B.aZW(w))
if(s>=0){r=d[s]
d[s]=new B.nA(r.a,r.b+v.b,r.c,r.d)}else{q=t==null?null:F.dvD(t)
w=q==null?w.a:q
D.e.C(d,new B.nA(w,v.b,t,0))}}},
OA(d,e){return this.bD7(d,e)},
bD7(d,e){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$OA=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:l=u.x
k=u.gZ(0).b
if(l==null||k==null){x=1
break}t=$.P()
s=t.b
s===$&&A.b()
r=y.z
j=J
x=5
return A.d(s.R("budget_categories").bg(0,A.R(["allocated",e],r,r)).V("wedding_id",l).V("name",d).al(0,"id"),$async$OA)
case 5:x=j.dE(g)?3:4
break
case 3:s=k.c
q=A.f7(new A.a7(s,new B.b_2(d),A.a8(s).i("a7<1>")))
t=t.b.R("budget_categories")
if(q==null)r=null
else{r=q.c
r=r==null?null:r.b}x=6
return A.d(t.dc(0,A.R(["wedding_id",l,"name",d,"partner_category",r,"amount",0,"allocated",e,"position",s.length],y.N,y.X)),$async$OA)
case 6:case 4:t=u.gZ(0)
s=k.b
r=A.a([],y.Q)
for(p=k.c,o=p.length,n=0;n<p.length;p.length===o||(0,A.I)(p),++n){q=p[n]
m=q.a
r.push(m===d?new B.nA(m,q.b,q.c,e):q)}u.sZ(0,t.awF(new B.a15(s,r)))
case 1:return A.l(v,w)}})
return A.m($async$OA,w)},
a_e(d){return this.bDp(d)},
bDp(d){var x=0,w=A.n(y.H),v,u=this,t,s,r
var $async$a_e=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:r=u.x
if(r==null){x=1
break}t=$.P().b
t===$&&A.b()
x=3
return A.d(t.R("budgets").yh(A.R(["wedding_id",r,"total",d,"updated_at",new A.ab(Date.now(),0,!1).cP()],y.N,y.K)),$async$a_e)
case 3:s=u.gZ(0).b
if(s==null){x=1
break}u.sZ(0,u.gZ(0).awF(new B.a15(d,s.c)))
case 1:return A.l(v,w)}})
return A.m($async$a_e,w)}}
B.nA.prototype={
gar(d){return this.a}}
B.i5.prototype={}
B.a15.prototype={
gq4(){return D.e.cR(this.c,0,new B.b_3())}}
var z=a.updateTypes(["C(nA)","uV()","T(T,nA)","nA(a4<c,@>)","zx()"])
B.aZX.prototype={
$1(d){return d.b},
$S:178}
B.aZY.prototype={
$0(){return this.a.bY(0,this.b)},
$S:1}
B.aZZ.prototype={
$1(d){return d},
$S:1316}
B.b__.prototype={
$1(d){return d},
$S:42}
B.b_0.prototype={
$1(d){return d},
$S:1317}
B.b_1.prototype={
$1(d){return null},
$S:13}
B.aZV.prototype={
$1(d){var x=this.a
return x!=null&&d.c===x},
$S:z+0}
B.aZW.prototype={
$1(d){return d.a.toLowerCase()===this.a.a.toLowerCase()},
$S:z+0}
B.b_2.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.b_3.prototype={
$2(d,e){return d+e.b},
$S:z+2};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u
x(B,"dJK","dFt",3)
w(B,"dJJ","dp3",4)
v(B.zx.prototype,"giH","d0",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.M,[B.uV,B.nA,B.i5,B.a15])
w(B.zx,A.fr)
x(A.bt,[B.aZX,B.aZZ,B.b__,B.b_0,B.b_1,B.aZV,B.aZW,B.b_2])
w(B.aZY,A.bU)
w(B.b_3,A.cJ)})()
A.bD(b.typeUniverse,JSON.parse('{"zx":{"fr":["uV"]}}'))
var y=(function rtii(){var x=A.B
return{u:x("nA"),v:x("ey"),Q:x("r<nA>"),s:x("r<c>"),p:x("t<a4<c,@>>"),P:x("a4<c,@>"),W:x("a4<+(c,c),T>"),K:x("M"),O:x("+(c,c)"),N:x("c"),i:x("T"),z:x("@"),V:x("f6?"),g:x("t<@>?"),h:x("a4<c,@>?"),Y:x("a4<+(c,c),T>?"),X:x("M?"),H:x("~")}})();(function constants(){C.agK=new B.uV(!1,null)
C.bIe={awaiting_deposit:0,confirmed:1,payment_overdue:2,disputed:3,completed:4}
C.bUX=new A.ee(C.bIe,5,A.B("ee<c>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dYF","CL",()=>A.n3(B.dJJ(),null,!1,null,null,A.B("zx"),A.B("uV")))})()};
(a=>{a["+5q6NpXvXuHwM5Q0MNGT2G6R6xY="]=a.current})($__dart_deferred_initializers__);