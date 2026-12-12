((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,F,E,G,B={
dFb(d){var x="partner_category",w=J.a6(d),v=A.X(w.h(d,"name")),u=A.dk(w.h(d,"amount")),t=A.w(w.h(d,x))==null?null:A.qu(G.V8,A.X(w.h(d,x)))
return new B.nx(v,u,t,A.dk(w.h(d,"allocated")))},
doJ(){return new B.zv()},
doK(d){var x
A:{if("venue"===d){x=E.y1
break A}if("catering"===d){x=E.xY
break A}if("photography"===d){x=E.xZ
break A}if("music_dj"===d||"bands_musicians"===d){x=E.y_
break A}if("flowers_decor"===d){x=E.y0
break A}x=null
break A}return x},
uM:function uM(d,e){this.a=d
this.b=e},
zv:function zv(){this.b=this.x=null},
aZG:function aZG(){},
aZH:function aZH(d,e){this.a=d
this.b=e},
aZI:function aZI(){},
aZJ:function aZJ(){},
aZK:function aZK(){},
aZL:function aZL(){},
aZE:function aZE(d){this.a=d},
aZF:function aZF(d){this.a=d},
aZM:function aZM(d){this.a=d},
nx:function nx(d,e,f,g){var _=this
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
a0S:function a0S(d,e){this.b=d
this.c=e},
aZN:function aZN(){}},C
J=c[1]
A=c[0]
D=c[2]
F=c[118]
E=c[210]
G=c[410]
B=a.updateHolder(c[76],B)
C=c[409]
B.uM.prototype={
awJ(d,e){var x=e==null?this.a:e
return new B.uM(x,d==null?this.b:d)},
ij(d){return this.awJ(null,d)},
aws(d){return this.awJ(d,null)}}
B.zv.prototype={
d_(){var x=y.V,w=A.eS(this).G(A.cx($.cq(),new B.aZG(),y.v,x),x)
x=w==null
this.x=x?null:w.a
if(!x)A.jG(new B.aZH(this,w),y.H)
return C.agh},
bX(d,e){return this.bwX(0,e)},
bwX(d,e){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k
var $async$bX=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sZ(0,v.gZ(0).ij(!0))
u=$.P()
t=u.b
t===$&&A.b()
s=e.a
r=t.R("budgets").cs(0).V("wedding_id",s).c6().b6(new B.aZI(),y.h)
q=u.b.R("budget_categories").cs(0).V("wedding_id",s).cB(0,"position",!0).b6(new B.aZJ(),y.p)
p=v.HG(s).cC(new B.aZK(),new B.aZL(),y.Y)
x=2
return A.d(r,$async$bX)
case 2:o=g
x=3
return A.d(q,$async$bX)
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
return A.d(u.b.R("budgets").yf(A.S(["wedding_id",s,"total",m],y.N,y.K)),$async$bX)
case 9:case 8:case 5:l=J.dm(n,B.dJs(),y.u).bv(0)
x=10
return A.d(p,$async$bX)
case 10:k=g
if(k!=null)v.b7z(l,k)
v.sZ(0,new B.uM(!1,new B.a0S(m,l)))
return A.l(null,w)}})
return A.m($async$bX,w)},
Zm(d){var x=0,w=A.n(y.H),v=this,u
var $async$Zm=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A.eS(v).a_(0,$.cq(),y.v).b
x=u!=null?2:3
break
case 2:x=4
return A.d(v.bX(0,u),$async$Zm)
case 4:case 3:return A.l(null,w)}})
return A.m($async$Zm,w)},
HG(d){return this.aS_(d)},
aS_(a2){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$HG=A.j(function(a3,a4){if(a3===1)return A.k(a4,w)
for(;;)switch(x){case 0:a0=$.P().b
a0===$&&A.b()
x=3
return A.d(a0.R("bookings").aj(0,"id, status, total_amount, partner_profiles(partner_profile_categories(partner_categories(slug, label_pt)))").V("wedding_id",a2),$async$HG)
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
if(j==null)j=D.ah
k=J.a6(j)
i=k.gY(j)?null:o.a(J.h(a0.a(k.gJ(j)),"partner_categories"))
k=i==null
h=A.w(k?null:J.h(i,"slug"))
if(h==null)h="other"
g=A.w(k?null:J.h(i,"label_pt"))
f=new A.W(h,g==null?"Outros":g)
e=A.X(l.h(m,"id"))
t.j(0,e,f)
if(C.bV0.u(0,l.h(m,"status"))){k=s.h(0,f)
if(k==null)k=0
m=A.aB(l.h(m,"total_amount"))
if(m==null)m=null
s.j(0,f,k+(m==null?0:m))}else r.push(e)}if(r.length===0){v=s
x=1
break}q=$.P().b
q===$&&A.b()
a1=J
x=4
return A.d(q.R("payments").aj(0,"booking_id, amount, refunded_amount, status").dt("booking_id",r).dt("status",["paid","refunded"]),$async$HG)
case 4:a0=a1.bd(a4,a0),q=A.u(a0),a0=new A.af(a0,a0.gA(a0),q.i("af<U.E>")),q=q.i("U.E")
case 5:if(!a0.q()){x=6
break}p=a0.d
if(p==null)p=q.a(p)
o=J.a6(p)
f=t.h(0,A.X(o.h(p,"booking_id")))
if(f==null){x=5
break}n=A.dk(o.h(p,"amount"))
p=A.aB(o.h(p,"refunded_amount"))
if(p==null)p=null
d=n-(p==null?0:p)
if(d>0){p=s.h(0,f)
s.j(0,f,(p==null?0:p)+d)}x=5
break
case 6:v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$HG,w)},
b7z(d,e){var x,w,v,u,t,s,r,q
for(x=J.uz(e),x=x.gW(x);x.q();){w={}
v=x.gD(x)
w.a=null
u=v.a
w.a=u.b
t=B.doK(u.a)
s=D.e.FE(d,new B.aZE(t))
if(s<0)s=D.e.FE(d,new B.aZF(w))
if(s>=0){r=d[s]
d[s]=new B.nx(r.a,r.b+v.b,r.c,r.d)}else{q=t==null?null:F.dvg(t)
w=q==null?w.a:q
D.e.C(d,new B.nx(w,v.b,t,0))}}},
Ou(d,e){return this.bCW(d,e)},
bCW(d,e){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$Ou=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:l=u.x
k=u.gZ(0).b
if(l==null||k==null){x=1
break}t=$.P()
s=t.b
s===$&&A.b()
r=y.z
j=J
x=5
return A.d(s.R("budget_categories").bg(0,A.S(["allocated",e],r,r)).V("wedding_id",l).V("name",d).aj(0,"id"),$async$Ou)
case 5:x=j.dE(g)?3:4
break
case 3:s=k.c
q=A.eV(new A.a7(s,new B.aZM(d),A.a8(s).i("a7<1>")))
t=t.b.R("budget_categories")
if(q==null)r=null
else{r=q.c
r=r==null?null:r.b}x=6
return A.d(t.d8(0,A.S(["wedding_id",l,"name",d,"partner_category",r,"amount",0,"allocated",e,"position",s.length],y.N,y.X)),$async$Ou)
case 6:case 4:t=u.gZ(0)
s=k.b
r=A.a([],y.Q)
for(p=k.c,o=p.length,n=0;n<p.length;p.length===o||(0,A.H)(p),++n){q=p[n]
m=q.a
r.push(m===d?new B.nx(m,q.b,q.c,e):q)}u.sZ(0,t.aws(new B.a0S(s,r)))
case 1:return A.l(v,w)}})
return A.m($async$Ou,w)},
a_6(d){return this.bDd(d)},
bDd(d){var x=0,w=A.n(y.H),v,u=this,t,s,r
var $async$a_6=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:r=u.x
if(r==null){x=1
break}t=$.P().b
t===$&&A.b()
x=3
return A.d(t.R("budgets").yf(A.S(["wedding_id",r,"total",d,"updated_at",new A.aa(Date.now(),0,!1).cV()],y.N,y.K)),$async$a_6)
case 3:s=u.gZ(0).b
if(s==null){x=1
break}u.sZ(0,u.gZ(0).aws(new B.a0S(d,s.c)))
case 1:return A.l(v,w)}})
return A.m($async$a_6,w)}}
B.nx.prototype={
gan(d){return this.a}}
B.i7.prototype={}
B.a0S.prototype={
gq0(){return D.e.cN(this.c,0,new B.aZN())}}
var z=a.updateTypes(["B(nx)","uM()","T(T,nx)","nx(a4<c,@>)","zv()"])
B.aZG.prototype={
$1(d){return d.b},
$S:195}
B.aZH.prototype={
$0(){return this.a.bX(0,this.b)},
$S:1}
B.aZI.prototype={
$1(d){return d},
$S:1326}
B.aZJ.prototype={
$1(d){return d},
$S:41}
B.aZK.prototype={
$1(d){return d},
$S:1327}
B.aZL.prototype={
$1(d){return null},
$S:14}
B.aZE.prototype={
$1(d){var x=this.a
return x!=null&&d.c===x},
$S:z+0}
B.aZF.prototype={
$1(d){return d.a.toLowerCase()===this.a.a.toLowerCase()},
$S:z+0}
B.aZM.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.aZN.prototype={
$2(d,e){return d+e.b},
$S:z+2};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u
x(B,"dJs","dFb",3)
w(B,"dJr","doJ",4)
v(B.zv.prototype,"giG","d_",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.M,[B.uM,B.nx,B.i7,B.a0S])
w(B.zv,A.fr)
x(A.bx,[B.aZG,B.aZI,B.aZJ,B.aZK,B.aZL,B.aZE,B.aZF,B.aZM])
w(B.aZH,A.bS)
w(B.aZN,A.cJ)})()
A.bF(b.typeUniverse,JSON.parse('{"zv":{"fr":["uM"]}}'))
var y=(function rtii(){var x=A.C
return{u:x("nx"),v:x("ew"),Q:x("r<nx>"),s:x("r<c>"),p:x("t<a4<c,@>>"),P:x("a4<c,@>"),W:x("a4<+(c,c),T>"),K:x("M"),O:x("+(c,c)"),N:x("c"),i:x("T"),z:x("@"),V:x("f5?"),g:x("t<@>?"),h:x("a4<c,@>?"),Y:x("a4<+(c,c),T>?"),X:x("M?"),H:x("~")}})();(function constants(){C.agh=new B.uM(!1,null)
C.bI5={awaiting_deposit:0,confirmed:1,payment_overdue:2,disputed:3,completed:4}
C.bV0=new A.eg(C.bI5,5,A.C("eg<c>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dYr","CM",()=>A.n3(B.dJr(),null,!1,null,null,A.C("zv"),A.C("uM")))})()};
(a=>{a["SdFvbnzBSKQ8MJeVo4spwiB0/bg="]=a.current})($__dart_deferred_initializers__);