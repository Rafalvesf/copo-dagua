((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,F,E,G,B={
dFk(d){var x="partner_category",w=J.a6(d),v=A.Z(w.h(d,"name")),u=A.dr(w.h(d,"amount")),t=A.w(w.h(d,x))==null?null:A.qx(G.Vn,A.Z(w.h(d,x)))
return new B.nA(v,u,t,A.dr(w.h(d,"allocated")))},
doV(){return new B.zv()},
doW(d){var x
A:{if("venue"===d){x=E.xX
break A}if("catering"===d){x=E.xT
break A}if("photography"===d){x=E.xU
break A}if("music_dj"===d||"bands_musicians"===d){x=E.xV
break A}if("flowers_decor"===d){x=E.xW
break A}x=null
break A}return x},
uU:function uU(d,e){this.a=d
this.b=e},
zv:function zv(){this.b=this.x=null},
aZS:function aZS(){},
aZT:function aZT(d,e){this.a=d
this.b=e},
aZU:function aZU(){},
aZV:function aZV(){},
aZW:function aZW(){},
aZX:function aZX(){},
aZQ:function aZQ(d){this.a=d},
aZR:function aZR(d){this.a=d},
aZY:function aZY(d){this.a=d},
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
a14:function a14(d,e){this.b=d
this.c=e},
aZZ:function aZZ(){}},C
J=c[1]
A=c[0]
D=c[2]
F=c[119]
E=c[219]
G=c[417]
B=a.updateHolder(c[77],B)
C=c[416]
B.uU.prototype={
awW(d,e){var x=e==null?this.a:e
return new B.uU(x,d==null?this.b:d)},
il(d){return this.awW(null,d)},
awF(d){return this.awW(d,null)}}
B.zv.prototype={
d0(){var x=y.V,w=A.eT(this).G(A.cB($.cq(),new B.aZS(),y.v,x),x)
x=w==null
this.x=x?null:w.a
if(!x)A.jJ(new B.aZT(this,w),y.H)
return C.agK},
bY(d,e){return this.bx8(0,e)},
bx8(d,e){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k
var $async$bY=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sZ(0,v.gZ(0).il(!0))
u=$.P()
t=u.b
t===$&&A.b()
s=e.a
r=t.R("budgets").ct(0).V("wedding_id",s).c8().b6(new B.aZU(),y.h)
q=u.b.R("budget_categories").ct(0).V("wedding_id",s).cL(0,"position",!0).b6(new B.aZV(),y.p)
p=v.HN(s).cG(new B.aZW(),new B.aZX(),y.Y)
x=2
return A.d(r,$async$bY)
case 2:o=g
x=3
return A.d(q,$async$bY)
case 3:n=g
x=o!=null?4:6
break
case 4:m=A.dr(J.i(o,"total"))
x=5
break
case 6:m=e.as
if(m==null)m=0
x=m>0?7:8
break
case 7:x=9
return A.d(u.b.R("budgets").yh(A.R(["wedding_id",s,"total",m],y.N,y.K)),$async$bY)
case 9:case 8:case 5:l=J.dm(n,B.dJB(),y.u).bx(0)
x=10
return A.d(p,$async$bY)
case 10:k=g
if(k!=null)v.b7N(l,k)
v.sZ(0,new B.uU(!1,new B.a14(m,l)))
return A.l(null,w)}})
return A.m($async$bY,w)},
Zu(d){var x=0,w=A.n(y.H),v=this,u
var $async$Zu=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A.eT(v).a0(0,$.cq(),y.v).b
x=u!=null?2:3
break
case 2:x=4
return A.d(v.bY(0,u),$async$Zu)
case 4:case 3:return A.l(null,w)}})
return A.m($async$Zu,w)},
HN(d){return this.aSc(d)},
aSc(a2){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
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
for(a0=y.P,q=J.bk(u,a0),p=A.u(q),q=new A.aj(q,q.gA(q),p.i("aj<V.E>")),o=y.h,n=y.g,p=p.i("V.E");q.q();){m=q.d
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
e=A.Z(l.h(m,"id"))
t.j(0,e,f)
if(C.bUS.u(0,l.h(m,"status"))){k=s.h(0,f)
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
case 4:a0=a1.bk(a4,a0),q=A.u(a0),a0=new A.aj(a0,a0.gA(a0),q.i("aj<V.E>")),q=q.i("V.E")
case 5:if(!a0.q()){x=6
break}p=a0.d
if(p==null)p=q.a(p)
o=J.a6(p)
f=t.h(0,A.Z(o.h(p,"booking_id")))
if(f==null){x=5
break}n=A.dr(o.h(p,"amount"))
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
b7N(d,e){var x,w,v,u,t,s,r,q
for(x=J.uI(e),x=x.gW(x);x.q();){w={}
v=x.gE(x)
w.a=null
u=v.a
w.a=u.b
t=B.doW(u.a)
s=D.e.FK(d,new B.aZQ(t))
if(s<0)s=D.e.FK(d,new B.aZR(w))
if(s>=0){r=d[s]
d[s]=new B.nA(r.a,r.b+v.b,r.c,r.d)}else{q=t==null?null:F.dvu(t)
w=q==null?w.a:q
D.e.B(d,new B.nA(w,v.b,t,0))}}},
OA(d,e){return this.bD6(d,e)},
bD6(d,e){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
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
case 5:x=j.dD(g)?3:4
break
case 3:s=k.c
q=A.f7(new A.a7(s,new B.aZY(d),A.a8(s).i("a7<1>")))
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
r.push(m===d?new B.nA(m,q.b,q.c,e):q)}u.sZ(0,t.awF(new B.a14(s,r)))
case 1:return A.l(v,w)}})
return A.m($async$OA,w)},
a_e(d){return this.bDo(d)},
bDo(d){var x=0,w=A.n(y.H),v,u=this,t,s,r
var $async$a_e=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:r=u.x
if(r==null){x=1
break}t=$.P().b
t===$&&A.b()
x=3
return A.d(t.R("budgets").yh(A.R(["wedding_id",r,"total",d,"updated_at",new A.ab(Date.now(),0,!1).cP()],y.N,y.K)),$async$a_e)
case 3:s=u.gZ(0).b
if(s==null){x=1
break}u.sZ(0,u.gZ(0).awF(new B.a14(d,s.c)))
case 1:return A.l(v,w)}})
return A.m($async$a_e,w)}}
B.nA.prototype={
gau(d){return this.a}}
B.i5.prototype={}
B.a14.prototype={
gq4(){return D.e.cR(this.c,0,new B.aZZ())}}
var z=a.updateTypes(["C(nA)","uU()","T(T,nA)","nA(a3<c,@>)","zv()"])
B.aZS.prototype={
$1(d){return d.b},
$S:178}
B.aZT.prototype={
$0(){return this.a.bY(0,this.b)},
$S:1}
B.aZU.prototype={
$1(d){return d},
$S:1316}
B.aZV.prototype={
$1(d){return d},
$S:42}
B.aZW.prototype={
$1(d){return d},
$S:1317}
B.aZX.prototype={
$1(d){return null},
$S:13}
B.aZQ.prototype={
$1(d){var x=this.a
return x!=null&&d.c===x},
$S:z+0}
B.aZR.prototype={
$1(d){return d.a.toLowerCase()===this.a.a.toLowerCase()},
$S:z+0}
B.aZY.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.aZZ.prototype={
$2(d,e){return d+e.b},
$S:z+2};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u
x(B,"dJB","dFk",3)
w(B,"dJA","doV",4)
v(B.zv.prototype,"giH","d0",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.L,[B.uU,B.nA,B.i5,B.a14])
w(B.zv,A.fq)
x(A.bt,[B.aZS,B.aZU,B.aZV,B.aZW,B.aZX,B.aZQ,B.aZR,B.aZY])
w(B.aZT,A.bT)
w(B.aZZ,A.cJ)})()
A.bD(b.typeUniverse,JSON.parse('{"zv":{"fq":["uU"]}}'))
var y=(function rtii(){var x=A.B
return{u:x("nA"),v:x("ex"),Q:x("r<nA>"),s:x("r<c>"),p:x("t<a3<c,@>>"),P:x("a3<c,@>"),W:x("a3<+(c,c),T>"),K:x("L"),O:x("+(c,c)"),N:x("c"),i:x("T"),z:x("@"),V:x("f6?"),g:x("t<@>?"),h:x("a3<c,@>?"),Y:x("a3<+(c,c),T>?"),X:x("L?"),H:x("~")}})();(function constants(){C.agK=new B.uU(!1,null)
C.bI8={awaiting_deposit:0,confirmed:1,payment_overdue:2,disputed:3,completed:4}
C.bUS=new A.ee(C.bI8,5,A.B("ee<c>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dYw","CK",()=>A.n3(B.dJA(),null,!1,null,null,A.B("zv"),A.B("uU")))})()};
(a=>{a["06hGbMPlFkKF+hleqcMWh24y2pc="]=a.current})($__dart_deferred_initializers__);