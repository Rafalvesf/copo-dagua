((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,F,E,G,B={
dIo(d){var x="partner_category",w=J.a6(d),v=A.Z(w.h(d,"name")),u=A.dm(w.h(d,"amount")),t=A.x(w.h(d,x))==null?null:A.qE(G.VG,A.Z(w.h(d,x)))
return new B.nC(v,u,t,A.dm(w.h(d,"allocated")))},
drT(){return new B.zC()},
drU(d){var x
A:{if("venue"===d){x=E.ya
break A}if("catering"===d){x=E.y6
break A}if("photography"===d){x=E.y7
break A}if("music_dj"===d||"bands_musicians"===d){x=E.y8
break A}if("flowers_decor"===d){x=E.y9
break A}x=null
break A}return x},
uU:function uU(d,e){this.a=d
this.b=e},
zC:function zC(){this.b=this.x=null},
b_y:function b_y(){},
b_z:function b_z(d,e){this.a=d
this.b=e},
b_A:function b_A(){},
b_B:function b_B(){},
b_C:function b_C(){},
b_D:function b_D(){},
b_w:function b_w(d){this.a=d},
b_x:function b_x(d){this.a=d},
b_E:function b_E(d){this.a=d},
nC:function nC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
i9:function i9(d,e,f,g,h,i,j,k){var _=this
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
b_F:function b_F(){}},C
J=c[1]
A=c[0]
D=c[2]
F=c[117]
E=c[212]
G=c[412]
B=a.updateHolder(c[76],B)
C=c[411]
B.uU.prototype={
axO(d,e){var x=e==null?this.a:e
return new B.uU(x,d==null?this.b:d)},
io(d){return this.axO(null,d)},
axw(d){return this.axO(d,null)}}
B.zC.prototype={
d1(){var x=y.V,w=A.eU(this).F(A.cw($.co(),new B.b_y(),y.v,x),x)
x=w==null
this.x=x?null:w.a
if(!x)A.jL(new B.b_z(this,w),y.H)
return C.agZ},
bW(d,e){return this.byU(0,e)},
byU(d,e){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k
var $async$bW=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sa0(0,v.ga0(0).io(!0))
u=$.Q()
t=u.b
t===$&&A.b()
s=e.a
r=t.S("budgets").cB(0).W("wedding_id",s).cf().b7(new B.b_A(),y.h)
q=u.b.S("budget_categories").cB(0).W("wedding_id",s).cI(0,"position",!0).b7(new B.b_B(),y.p)
p=v.Ic(s).cJ(new B.b_C(),new B.b_D(),y.Y)
x=2
return A.d(r,$async$bW)
case 2:o=g
x=3
return A.d(q,$async$bW)
case 3:n=g
x=o!=null?4:6
break
case 4:m=A.dm(J.i(o,"total"))
x=5
break
case 6:m=e.as
if(m==null)m=0
x=m>0?7:8
break
case 7:x=9
return A.d(u.b.S("budgets").yr(A.R(["wedding_id",s,"total",m],y.N,y.K)),$async$bW)
case 9:case 8:case 5:l=J.du(n,B.dME(),y.u).by(0)
x=10
return A.d(p,$async$bW)
case 10:k=g
if(k!=null)v.b94(l,k)
v.sa0(0,new B.uU(!1,new B.a1i(m,l)))
return A.l(null,w)}})
return A.m($async$bW,w)},
a_4(d){var x=0,w=A.n(y.H),v=this,u
var $async$a_4=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A.eU(v).Z(0,$.co(),y.v).b
x=u!=null?2:3
break
case 2:x=4
return A.d(v.bW(0,u),$async$a_4)
case 4:case 3:return A.l(null,w)}})
return A.m($async$a_4,w)},
Ic(d){return this.aTo(d)},
aTo(a2){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Ic=A.j(function(a3,a4){if(a3===1)return A.k(a4,w)
for(;;)switch(x){case 0:a0=$.Q().b
a0===$&&A.b()
x=3
return A.d(a0.S("bookings").aj(0,"id, status, total_amount, partner_profiles(partner_profile_categories(partner_categories(slug, label_pt)))").W("wedding_id",a2),$async$Ic)
case 3:u=a4
a0=y.O
t=A.F(y.N,a0)
s=A.F(a0,y.i)
r=A.a([],y.s)
for(a0=y.P,q=J.bd(u,a0),p=A.u(q),q=new A.af(q,q.gA(q),p.i("af<V.E>")),o=y.h,n=y.g,p=p.i("V.E");q.q();){m=q.d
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
f=new A.U(h,g==null?"Outros":g)
e=A.Z(l.h(m,"id"))
t.j(0,e,f)
if(C.bWp.u(0,l.h(m,"status"))){k=s.h(0,f)
if(k==null)k=0
m=A.ay(l.h(m,"total_amount"))
if(m==null)m=null
s.j(0,f,k+(m==null?0:m))}else r.push(e)}if(r.length===0){v=s
x=1
break}q=$.Q().b
q===$&&A.b()
a1=J
x=4
return A.d(q.S("payments").aj(0,"booking_id, amount, refunded_amount, status").dv("booking_id",r).dv("status",["paid","refunded"]),$async$Ic)
case 4:a0=a1.bd(a4,a0),q=A.u(a0),a0=new A.af(a0,a0.gA(a0),q.i("af<V.E>")),q=q.i("V.E")
case 5:if(!a0.q()){x=6
break}p=a0.d
if(p==null)p=q.a(p)
o=J.a6(p)
f=t.h(0,A.Z(o.h(p,"booking_id")))
if(f==null){x=5
break}n=A.dm(o.h(p,"amount"))
p=A.ay(o.h(p,"refunded_amount"))
if(p==null)p=null
d=n-(p==null?0:p)
if(d>0){p=s.h(0,f)
s.j(0,f,(p==null?0:p)+d)}x=5
break
case 6:v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Ic,w)},
b94(d,e){var x,w,v,u,t,s,r,q
for(x=J.uI(e),x=x.gV(x);x.q();){w={}
v=x.gD(x)
w.a=null
u=v.a
w.a=u.b
t=B.drU(u.a)
s=D.e.G5(d,new B.b_w(t))
if(s<0)s=D.e.G5(d,new B.b_x(w))
if(s>=0){r=d[s]
d[s]=new B.nC(r.a,r.b+v.b,r.c,r.d)}else{q=t==null?null:F.dyr(t)
w=q==null?w.a:q
D.e.C(d,new B.nC(w,v.b,t,0))}}},
P5(d,e){return this.bEZ(d,e)},
bEZ(d,e){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$P5=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:l=u.x
k=u.ga0(0).b
if(l==null||k==null){x=1
break}t=$.Q()
s=t.b
s===$&&A.b()
r=y.z
j=J
x=5
return A.d(s.S("budget_categories").bi(0,A.R(["allocated",e],r,r)).W("wedding_id",l).W("name",d).aj(0,"id"),$async$P5)
case 5:x=j.dC(g)?3:4
break
case 3:s=k.c
q=A.eQ(new A.a7(s,new B.b_E(d),A.a8(s).i("a7<1>")))
t=t.b.S("budget_categories")
if(q==null)r=null
else{r=q.c
r=r==null?null:r.b}x=6
return A.d(t.de(0,A.R(["wedding_id",l,"name",d,"partner_category",r,"amount",0,"allocated",e,"position",s.length],y.N,y.X)),$async$P5)
case 6:case 4:t=u.ga0(0)
s=k.b
r=A.a([],y.Q)
for(p=k.c,o=p.length,n=0;n<p.length;p.length===o||(0,A.G)(p),++n){q=p[n]
m=q.a
r.push(m===d?new B.nC(m,q.b,q.c,e):q)}u.sa0(0,t.axw(new B.a1i(s,r)))
case 1:return A.l(v,w)}})
return A.m($async$P5,w)},
a_P(d){return this.bFg(d)},
bFg(d){var x=0,w=A.n(y.H),v,u=this,t,s,r
var $async$a_P=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:r=u.x
if(r==null){x=1
break}t=$.Q().b
t===$&&A.b()
x=3
return A.d(t.S("budgets").yr(A.R(["wedding_id",r,"total",d,"updated_at",new A.aa(Date.now(),0,!1).cY()],y.N,y.K)),$async$a_P)
case 3:s=u.ga0(0).b
if(s==null){x=1
break}u.sa0(0,u.ga0(0).axw(new B.a1i(d,s.c)))
case 1:return A.l(v,w)}})
return A.m($async$a_P,w)}}
B.nC.prototype={
gaq(d){return this.a}}
B.i9.prototype={}
B.a1i.prototype={
gq3(){return D.e.cC(this.c,0,new B.b_F())}}
var z=a.updateTypes(["B(nC)","uU()","T(T,nC)","nC(a4<c,@>)","zC()"])
B.b_y.prototype={
$1(d){return d.b},
$S:188}
B.b_z.prototype={
$0(){return this.a.bW(0,this.b)},
$S:1}
B.b_A.prototype={
$1(d){return d},
$S:1343}
B.b_B.prototype={
$1(d){return d},
$S:44}
B.b_C.prototype={
$1(d){return d},
$S:1344}
B.b_D.prototype={
$1(d){return null},
$S:14}
B.b_w.prototype={
$1(d){var x=this.a
return x!=null&&d.c===x},
$S:z+0}
B.b_x.prototype={
$1(d){return d.a.toLowerCase()===this.a.a.toLowerCase()},
$S:z+0}
B.b_E.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.b_F.prototype={
$2(d,e){return d+e.b},
$S:z+2};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u
x(B,"dME","dIo",3)
w(B,"dMD","drT",4)
v(B.zC.prototype,"giJ","d1",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.N,[B.uU,B.nC,B.i9,B.a1i])
w(B.zC,A.fs)
x(A.by,[B.b_y,B.b_A,B.b_B,B.b_C,B.b_D,B.b_w,B.b_x,B.b_E])
w(B.b_z,A.bS)
w(B.b_F,A.cD)})()
A.bF(b.typeUniverse,JSON.parse('{"zC":{"fs":["uU"]}}'))
var y=(function rtii(){var x=A.C
return{u:x("nC"),v:x("ey"),Q:x("r<nC>"),s:x("r<c>"),p:x("t<a4<c,@>>"),P:x("a4<c,@>"),W:x("a4<+(c,c),T>"),K:x("N"),O:x("+(c,c)"),N:x("c"),i:x("T"),z:x("@"),V:x("f9?"),g:x("t<@>?"),h:x("a4<c,@>?"),Y:x("a4<+(c,c),T>?"),X:x("N?"),H:x("~")}})();(function constants(){C.agZ=new B.uU(!1,null)
C.bJ0={awaiting_deposit:0,confirmed:1,payment_overdue:2,disputed:3,completed:4}
C.bWp=new A.eh(C.bJ0,5,A.C("eh<c>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0F","CV",()=>A.n8(B.dMD(),null,!1,null,null,A.C("zC"),A.C("uU")))})()};
(a=>{a["gwl7PV9HKzi2HAGkg7CaBgoNnvs="]=a.current})($__dart_deferred_initializers__);