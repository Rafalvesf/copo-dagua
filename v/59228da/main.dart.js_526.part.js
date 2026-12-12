((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,M,N,O,P,Q,E,R,S,F,T,G,I,U,H,V,B={cHR:function cHR(){},cHN:function cHN(){},cHO:function cHO(){},cHP:function cHP(){},cHQ:function cHQ(){},
dKN(d,e){var x,w,v,u=A.a([],y.D)
for(x=d.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v)u.push(new B.DJ(x[v]))
return new B.b4N(d.b,u)},
DJ:function DJ(d){this.a=d},
b4N:function b4N(d,e){this.a=d
this.b=e},
b4O:function b4O(){},
d_z(d){var x="category",w="due_date",v=J.a6(d),u=A.Y(v.h(d,"id")),t=A.Y(v.h(d,"wedding_id")),s=A.Y(v.h(d,"title")),r=B.dGZ(B.dfy(A.w(v.h(d,x)))),q=B.dfy(A.w(v.h(d,x))),p=A.ds(v.h(d,"amount")),o=v.h(d,w)==null?null:A.da(A.Y(v.h(d,w)))
v=A.dU(v.h(d,"paid"))
return new G.i6(u,t,s,r,q,p,o,v===!0)},
dfy(d){var x
A:{if(d==null||""===d){x=null
break A}if("music"===d){x="music_dj"
break A}if("decoration"===d){x="flowers_decor"
break A}x=d
break A}return x},
dGZ(d){var x
A:{if("venue"===d){x=E.y0
break A}if("catering"===d){x=E.xX
break A}if("photography"===d){x=E.xY
break A}if("music_dj"===d||"bands_musicians"===d){x=E.xZ
break A}if("flowers_decor"===d){x=E.y_
break A}x=null
break A}return x},
dsn(){return new B.DT()},
zS:function zS(d,e){this.a=d
this.b=e},
b6r:function b6r(){},
b6s:function b6s(){},
DT:function DT(){this.b=this.x=null},
b6o:function b6o(){},
b6p:function b6p(d,e){this.a=d
this.b=e},
b6q:function b6q(d){this.a=d},
CD(d){var x=0,w=A.n(y.e),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$CD=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(F.alp(),$async$CD)
case 3:u=$.P()
t=u.b
t===$&&A.b()
x=4
return A.d(t.R("events").al(0,"partner_name_1, partner_name_2").V("id",d).c8(),$async$CD)
case 4:s=f
x=5
return A.d(u.b.R("bookings").al(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").V("wedding_id",d).cK(0,"event_date",!1),$async$CD)
case 5:r=f
u=A.a([],y.s)
for(t=J.an(r);t.q();)u.push(A.Y(J.i(t.gD(t),"id")))
x=u.length===0?6:8
break
case 6:q=A.a([],y.Y)
x=7
break
case 8:t=$.P().b
t===$&&A.b()
x=9
return A.d(t.R("payments").al(0,"booking_id, type, status, amount, paid_at, due_at, provider").dE("booking_id",u).tx(0,"created_at"),$async$CD)
case 9:q=f
case 7:u=$.P()
t=u.b
t===$&&A.b()
x=10
return A.d(t.R("expenses").al(0,"title, category, amount, due_date, paid").V("wedding_id",d).tx(0,"due_date"),$async$CD)
case 10:p=f
x=11
return A.d(u.b.R("budget_categories").al(0,"name, amount").V("wedding_id",d).tx(0,"position"),$async$CD)
case 11:o=f
x=12
return A.d(u.b.R("budgets").al(0,"total").V("wedding_id",d).c8(),$async$CD)
case 12:n=f
m=F.d_l(F.cEH(s),"Gastos e parceiros",r,q,!1)
u=A.a([],y.c)
for(t=J.an(p);t.q();){l=t.gD(t)
k=J.a6(l)
j=k.h(l,"title")
j=J.cy(j==null?"":j)
i=k.h(l,"category")
i=J.cy(i==null?"":i)
h=k.h(l,"amount")
if(!(typeof h=="number")){h=A.f3(A.p(h))
if(h==null)h=0}g=k.h(l,"due_date")
if(g==null)g=null
else{g=A.cU(A.p(g))
g=g==null?null:g.dH()}u.push(new B.MG(j,i,h,g,J.o(k.h(l,"paid"),!0)))}t=A.a([],y.E)
for(l=J.an(o);l.q();){k=l.gD(l)
j=J.a6(k)
i=j.h(k,"name")
i=J.cy(i==null?"":i)
k=j.h(k,"amount")
if(!(typeof k=="number")){k=A.f3(A.p(k))
if(k==null)k=0}t.push(new B.a8m(i,k))}l=n==null?null:F.d_T(J.i(n,"total"))
v=new F.lU(m.a,m.b,m.c,m.d,u,t,l)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$CD,w)},
MG:function MG(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a8m:function a8m(d,e){this.a=d
this.b=e},
dpI(){return new B.Dc(null)},
aV3(d,e,f){var x=0,w=A.n(y.I),v,u,t
var $async$aV3=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:u=f===0?"":C.k.a9(f,0)
x=3
return A.d(A.hf(!0,new B.cE5(e,new A.aH(new A.bH(u,C.aG,C.aA),$.ab())),d,y.i),$async$aV3)
case 3:t=h
if(t==null||t<0){v=null
x=1
break}v=t
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aV3,w)},
ali(d,e,f,g){return B.dGM(d,e,f,g)},
dGM(d,e,f,g){var x=0,w=A.n(y.H),v,u=2,t=[],s,r,q
var $async$ali=A.j(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:x=3
return A.d(B.aV3(d,"Teto para "+f,g),$async$ali)
case 3:r=i
if(r==null){x=1
break}u=5
x=8
return A.d(e.a0(0,$.CO().gb2(),y.x).OB(f,r),$async$ali)
case 8:u=2
x=7
break
case 5:u=4
q=t.pop()
if(d.e!=null)d.O(y.q).f.a3(H.I0)
x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$ali,w)},
ddz(d){var x=A.V(d,y._)
C.e.cA(x,new B.cEf())
return x},
de2(d){var x=C.f.aO(C.j.k(A.av(d)),2,"0"),w=C.f.aO(C.j.k(A.ao(d)),2,"0"),v=A.az(d)===A.az(new A.aa(Date.now(),0,!1))?"":"/"+A.az(d)
return x+"/"+w+v},
cZI(d){var x,w,v,u
if(d===C.k.hB(d))x=C.k.a9(d,0)
else{w=C.k.a9(d,2)
x=A.aZ(w,".",",")}v=x.split(",")
u=A.CK(v[0],A.aT("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bIM(),null)
return(v.length>1?u+","+v[1]:u)+" \u20ac"},
ddn(d){var x=C.f.u(d," \xb7 ")?" \xb7 ":", ",w=C.f.cF(d,x)
return w<0?d:C.f.bC(d,w+x.length)},
ack:function ack(d,e){this.a=d
this.b=e},
Dc:function Dc(d){this.a=d},
acl:function acl(d){var _=this
_.w=d
_.y=_.x=!1
_.d=$
_.c=_.a=null},
bLY:function bLY(d){this.a=d},
bLZ:function bLZ(d){this.a=d},
bMf:function bMf(d){this.a=d},
bMe:function bMe(){},
bLU:function bLU(){},
bLW:function bLW(){},
bLX:function bLX(){},
bLV:function bLV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bM3:function bM3(){},
bM4:function bM4(d){this.a=d},
bMd:function bMd(d){this.a=d},
bM5:function bM5(){},
bM6:function bM6(){},
bM7:function bM7(d,e){this.a=d
this.b=e},
bM8:function bM8(d){this.a=d},
bM2:function bM2(d){this.a=d},
bM9:function bM9(d){this.a=d},
bM1:function bM1(d){this.a=d},
bMa:function bMa(d){this.a=d},
bM0:function bM0(d){this.a=d},
bMb:function bMb(d){this.a=d},
bM_:function bM_(d){this.a=d},
bMc:function bMc(d){this.a=d},
cE5:function cE5(d,e){this.a=d
this.b=e},
cE3:function cE3(d){this.a=d},
cE4:function cE4(d,e){this.a=d
this.b=e},
cEf:function cEf(){},
aQE:function aQE(d,e,f){this.c=d
this.d=e
this.a=f},
aEz:function aEz(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aEA:function aEA(d,e){this.e=d
this.a=e},
bOp:function bOp(){},
bOr:function bOr(d,e){this.a=d
this.b=e},
bOs:function bOs(d){this.a=d},
bOq:function bOq(d,e,f){this.a=d
this.b=e
this.c=f},
aE6:function aE6(d,e){this.c=d
this.a=e},
bLj:function bLj(d){this.a=d},
bLi:function bLi(d){this.a=d},
aHd:function aHd(d,e,f,g){var _=this
_.e=d
_.f=e
_.r=f
_.a=g},
bYn:function bYn(d,e){this.a=d
this.b=e},
bYj:function bYj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bYk:function bYk(d){this.a=d},
bYl:function bYl(d,e){this.a=d
this.b=e},
bYm:function bYm(d,e){this.a=d
this.b=e},
Y5:function Y5(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aDc:function aDc(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Od:function Od(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ac_:function ac_(d,e){var _=this
_.d=d
_.e=e
_.r=_.f=null
_.x=_.w=!1
_.c=_.a=null},
bIZ:function bIZ(d){this.a=d},
bIY:function bIY(){},
bJ_:function bJ_(d){this.a=d},
bIX:function bIX(){},
bIM:function bIM(){},
bIN:function bIN(d){this.a=d},
bIW:function bIW(){},
bIS:function bIS(d){this.a=d},
bIR:function bIR(d,e){this.a=d
this.b=e},
bIT:function bIT(d){this.a=d},
bIQ:function bIQ(d){this.a=d},
bIU:function bIU(d){this.a=d},
bIP:function bIP(d){this.a=d},
bIV:function bIV(d,e){this.a=d
this.b=e},
bIO:function bIO(d,e){this.a=d
this.b=e},
XJ:function XJ(d,e){this.e=d
this.a=e},
bOt:function bOt(d){this.a=d},
bOu:function bOu(d){this.a=d},
bOv:function bOv(){},
bOw:function bOw(){},
bOx:function bOx(d){this.a=d},
bOy:function bOy(d,e,f){this.a=d
this.b=e
this.c=f},
bOz:function bOz(d,e){this.a=d
this.b=e},
aiG:function aiG(d,e,f){this.c=d
this.d=e
this.a=f},
aDh:function aDh(d,e,f){this.e=d
this.f=e
this.a=f},
bJV:function bJV(){},
bK0:function bK0(d){this.a=d},
bJY:function bJY(){},
bJX:function bJX(d){this.a=d},
bJO:function bJO(d){this.a=d},
bJW:function bJW(d,e,f){this.a=d
this.b=e
this.c=f},
bJZ:function bJZ(d){this.a=d},
bJM:function bJM(d){this.a=d},
bJN:function bJN(){},
bK_:function bK_(d,e){this.a=d
this.b=e},
bJT:function bJT(d){this.a=d},
bJU:function bJU(d){this.a=d},
bJP:function bJP(){},
bJQ:function bJQ(d){this.a=d},
bJR:function bJR(d){this.a=d},
bJS:function bJS(d,e){this.a=d
this.b=e},
ao5:function ao5(d,e){this.c=d
this.a=e},
aZM:function aZM(d){this.a=d},
bts(d,e){return d},
a88:function a88(d,e,f,g,h){var _=this
_.T=d
_.aC=e
_.U$=f
_.dy=g
_.b=_.fy=null
_.c=0
_.y=_.d=null
_.z=!0
_.Q=null
_.as=!1
_.at=null
_.ay=$
_.ch=h
_.CW=!1
_.cx=$
_.cy=!0
_.db=!1
_.dx=$},
atB:function atB(d,e){this.c=d
this.a=e},
diI(d){var x
switch(d){case E.y0:x=D.bDi
break
case E.xX:x=D.byz
break
case E.xY:x=D.bC6
break
case E.xZ:x=D.bBy
break
case E.y_:x=D.bA3
break
default:x=C.aa
break}return x}},D,K
J=c[1]
A=c[0]
C=c[2]
L=c[210]
M=c[211]
N=c[200]
O=c[181]
P=c[214]
Q=c[216]
E=c[217]
R=c[167]
S=c[213]
F=c[132]
T=c[162]
G=c[77]
I=c[212]
U=c[215]
H=c[209]
V=c[78]
B=a.updateHolder(c[53],B)
D=c[208]
K=c[72]
B.DJ.prototype={
gap(d){return this.a.a}}
B.b4N.prototype={
gq5(){return C.e.cR(this.b,0,new B.b4O())},
gaBS(){var x=this.a
return x===0?0:C.k.ah(this.gq5()/x,0,1)}}
B.zS.prototype={
gbzV(){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.V(new A.a7(x,new B.b6r(),w),w.i("A.E"))
return x},
gbAf(d){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.V(new A.a7(x,new B.b6s(),w),w.i("A.E"))
return x},
ax1(d,e){var x=e==null?this.a:e
return new B.zS(x,d==null?this.b:d)},
il(d){return this.ax1(null,d)},
awK(d){return this.ax1(d,null)}}
B.DT.prototype={
d0(){var x=y.T,w=this.x=A.eV(this).G(A.cB($.cq(),new B.b6o(),y.v,x),x)
if(w!=null)A.jJ(new B.b6p(this,w),y.H)
return D.aAd},
bY(d,e){return this.bxk(0,e)},
bxk(d,e){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$bY=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sZ(0,v.gZ(0).il(!0))
u=$.P().b
u===$&&A.b()
t=B
s=!1
r=J
x=2
return A.d(u.R("expenses").ct(0).V("wedding_id",e).cK(0,"created_at",!0),$async$bY)
case 2:v.sZ(0,new t.zS(s,r.dn(g,B.dLE(),y._).bs(0)))
return A.l(null,w)}})
return A.m($async$bY,w)},
VA(d){return this.bnf(d)},
bnf(d){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$VA=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:r=$.P().b
r===$&&A.b()
r=r.R("expenses")
u=A.F(y.N,y.X)
u.j(0,"wedding_id",d.b)
u.j(0,"title",d.c)
t=d.e
if(t==null){t=d.d
t=t==null?null:t.b}u.j(0,"category",t)
u.j(0,"amount",d.f)
t=d.r
u.j(0,"due_date",t==null?null:C.e.gJ(t.cP().split("T")))
if(d.w)u.j(0,"paid",!0)
x=2
return A.d(r.da(0,u).ct(0).e7(0),$async$VA)
case 2:s=f
r=v.gZ(0)
u=A.V(v.gZ(0).b,y._)
u.push(B.d_z(s))
v.sZ(0,r.awK(u))
return A.l(null,w)}})
return A.m($async$VA,w)},
Oy(d){return this.bCO(d)},
bCO(d){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p,o,n,m,l
var $async$Oy=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=C.e.lb(v.gZ(0).b,new B.b6q(d))
m=$.P().b
m===$&&A.b()
u=y.z
l=B
x=2
return A.d(m.R("expenses").bg(0,A.S(["paid",!n.w,"updated_at",new A.aa(Date.now(),0,!1).cP()],u,u)).V("id",d).ct(0).e7(0),$async$Oy)
case 2:t=l.d_z(f)
u=v.gZ(0)
m=A.a([],y.r)
for(s=v.gZ(0).b,r=s.length,q=t.a,p=0;p<s.length;s.length===r||(0,A.I)(s),++p){o=s[p]
if(o.a===q)m.push(t)
else m.push(o)}v.sZ(0,u.awK(m))
return A.l(null,w)}})
return A.m($async$Oy,w)}}
B.MG.prototype={}
B.a8m.prototype={
gap(d){return this.a}}
B.ack.prototype={
I(){return"_BudgetFilter."+this.b}}
B.Dc.prototype={
P(){return new B.acl(D.Jb)}}
B.acl.prototype={
TI(d){return this.bd2(d)},
bd2(d){var x=0,w=A.n(y.H),v,u=this,t,s,r
var $async$TI=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(d==null){u.p(new B.bLY(u))
x=1
break}u.p(new B.bLZ(u))
t=u.gS()
s=$.cq()
r=t.a0(0,s,y.v).b
x=d!==(r==null?null:r.a)?3:4
break
case 3:x=5
return A.d(t.a0(0,s.gb2(),y.Z).al(0,d),$async$TI)
case 5:case 4:case 1:return A.l(v,w)}})
return A.m($async$TI,w)},
ae(){this.ar()
A.jJ(new B.bMf(this),y.H)},
Q9(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$Q9=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:o=u.gS()
n=$.amB()
m=y.h
l=o.a0(0,n.gb2(),m).x
if(l==null){x=1
break}t=o.a0(0,$.CO(),y.b).b
s=t==null?null:t.b
r=C.e.cR(o.a0(0,n,y.g).b,0,new B.bLU())
t=o.a0(0,$.cq(),y.v).b
q=t==null?null:t.gcO()
t=u.c
t.toString
x=3
return A.d(A.bP(null,new B.bLV(q,s,new B.bLW(),r),!1,t,!0,!0,null,y.B),$async$Q9)
case 3:p=e
if(p==null){x=1
break}o=o.a0(0,n.gb2(),m)
n=p.a
m=p.b
t=p.c
o.VA(new G.i6("",l,n,null,p.d,m,t,p.e))
case 1:return A.l(v,w)}})
return A.m($async$Q9,w)},
t(a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="pagamento",a0="pagamentos",a1=f.gS(),a2=a1.G($.CO(),y.b),a3=a1.G($.I9(),y.d),a4=a1.G($.amB(),y.g),a5=a2.b,a6=a5==null?e:B.dKN(a5,a3.b)
a5=A.iQ(a1.G($.iC(),y.u),y.R)
x=a5==null?e:a5.b.a
if(x==null)x=C.j5
a5=y.T
w=a1.G(A.cB($.cq(),new B.bM3(),y.v,a5),a5)
if(f.y){a1=f.gapx()
return A.cN(e,C.cR,A.nP(C.f3,40,A.a([C.fH,D.aHR,K.cX6(a1,e),new B.aDh(x,a1,e)],y.p),e,!0,!1),!0,e)}v=J.dP(x,new B.bM4(w))
a1=a1.G($.uE(),y.l)
u=a1.gv(a1)
t=new B.bMd(u==null?C.fh:u)
a1=y._
a5=A.V(a4.gbzV(),a1)
for(s=v.a,r=J.c9(s),q=r.gW(s),p=v.b,o=v.$ti.i("fm<1>"),n=new A.fm(q,p,o);n.q();){m=q.gD(q)
l=m.CW
if(l>0)a5.push(new G.i6("booking:"+m.a+":paid",m.b,"Pago, "+m.c,e,e,t.$2(l,m.w),e,!0))}q=A.V(a4.gbAf(0),a1)
for(s=r.gW(s),o=new A.fm(s,p,o),p=y.r;o.q();){r=s.gD(s)
n=A.a([],p)
m=r.y
if(m!=null){l=r.a
k=r.b
j=r.c
i=r.z
if(i==null)i=0
n.push(new G.i6("booking:"+l+":pay:"+m,k,"Sinal, "+j,e,e,t.$2(i,r.w),r.as,!1))}m=r.at
if(m!=null){l=r.a
k=r.b
j=r.c
i=r.ax
if(i==null)i=0
n.push(new G.i6("booking:"+l+":pay:"+m,k,"Restante, "+j,e,e,t.$2(i,r.w),r.ay,!1))}C.e.n(q,n)}switch(f.w.a){case 0:a1=A.V(B.ddz(q),a1)
C.e.n(a1,a5)
break
case 1:a1=a5
break
case 2:a1=B.ddz(q)
break
default:a1=e}h=C.e.cR(q,0,new B.bM5())
s=a6==null
if(s)g=D.bzE
else{r=a6.b
p=A.a8(r).i("a7<1>")
g=A.V(new A.a7(r,new B.bM6(),p),p.i("A.E"))}if(s)a1=D.bYx
else{s=f.gaRD()
r=y.p
p=A.a([new A.pu(A.a([new A.qN(s,"Nova despesa",e)],r),e),D.aHX,K.cX6(f.gapx(),w),new B.aQE(a6,new B.bM7(f,a6),e)],r)
if(a6.a>0||a5.length!==0||q.length!==0){o=A.aL(a6.gq5(),!1)
n=a5.length
m=n===1?d:a0
l=A.aL(h,!1)
k=q.length
j=k===1?d:a0
p.push(new A.c1("N\xfameros",e,A.a([new A.E6(A.a([new A.ld("Gasto",o,""+n+" "+m,e),new A.ld("Por pagar",l,""+k+" "+j,e)],y.Q),e)],r),16,e))}o=A.a([],r)
n=a5.length
if(n!==0||q.length!==0){m=q.length
l=f.w
C.e.n(o,A.a([new O.md(A.a([new A.es("Todos",l===D.Jb,n+m,new B.bM8(f),e),new A.es("Pendentes",l===D.abV,m,new B.bM9(f),e),new A.es("Pagos",l===D.abU,n,new B.bMa(f),e)],y.F),4,!0,e),C.av],r))}o.push(new B.aHd(a1,s,a5.length===0&&q.length===0,e))
p.push(new A.c1("Pagamentos",e,o,16,e))
a1=A.a([new A.fL(g.length===0?"Aparecem sozinhas quando reservares parceiros ou juntares despesas.":"Aparecem sozinhas com as reservas e as despesas. Toca numa para lhe p\xf4r um teto.",0,e)],r)
if(g.length!==0)a1.push(new B.aEz(g,f.x,new B.bMb(f),e))
p.push(new A.c1("Categorias",e,a1,16,e))
p.push(new A.c1("Exportar",e,A.a([new F.DU("Gastos e parceiros",!1,new B.bMc(f),e)],r),16,e))
a1=A.nP(C.f3,40,p,e,!0,!1)}return A.cN(e,C.cR,a1,!0,e)},
Ip(d){return this.aYE(d)},
aYE(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Ip=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.c
p.toString
x=3
return A.d(B.aV3(p,d===0?"Teto do or\xe7amento":"Mudar o teto",d),$async$Ip)
case 3:r=f
if(r==null){x=1
break}u=5
x=8
return A.d(s.gS().a0(0,$.CO().gb2(),y.x).a_h(r),$async$Ip)
case 8:u=2
x=7
break
case 5:u=4
o=t.pop()
p=s.c
if(p!=null)p.O(y.q).f.a3(H.I0)
x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Ip,w)}}
B.aQE.prototype={
t(d){var x,w,v,u,t=this.c,s=t.a
if(s<=0){t=t.gq5()>0?"Gastos "+A.aL(t.gq5(),!1)+", diz quanto querem gastar":"Diz quanto querem gastar e v\xeas quanto falta."
return A.vj(new A.h6("Definir o teto",this.d,!1,null),t,"Teto do or\xe7amento",C.hN,0,"por definir","\u2014")}x=C.k.aP(t.gaBS()*100)
w=s-t.gq5()<0?"Acima do teto":"Ainda tens"
v=A.aL(Math.abs(s-t.gq5()),!1)
s=A.aL(s,!1)
u=t.gaBS()
return A.aM(A.vj(H.a1R,"Gastos "+A.aL(t.gq5(),!1)+", "+x+"% do teto",w,C.hN,u,"de "+s,v),this.d,"Mudar o teto do or\xe7amento")}}
B.aEz.prototype={
t(d){var x,w,v=this,u=v.d,t=u||v.c.length<=5,s=v.c,r=t?s:A.dh(s,0,A.ef(5,"count",y.S),A.a8(s).c).bs(0),q=y.p,p=A.a([],q)
for(x=r.length,w=0;w<r.length;r.length===x||(0,A.I)(r),++w)p.push(new B.aEA(r[w],null))
q=A.a([A.eR(p,0)],q)
p=s.length
if(p>5){u=u?"Ver menos":"Ver todas ("+p+")"
q.push(new A.h6(u,v.e,!0,null))}return A.x(q,C.E,C.h,C.l)}}
B.aEA.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p=null,o=this.e.a,n=o.d,m=y.T,l=e.G(A.cB($.cq(),new B.bOp(),y.v,m),m)
if(l==null)x=C.r9
else{m=e.G($.d2u().$1(l),y.y)
m=m.gv(m)
x=m==null?C.r9:m}m=A.a([],y.s)
for(w=B.diI(o.c),v=w.length,u=J.a6(x),t=0;t<v;++t){s=u.h(x,w[t])
if(s!=null)C.e.n(m,s)}w=n===0
r=w?0:o.b/n
v=new B.bOr(this,d)
if(w)return A.k1(!1,!1,p,v,A.aL(o.b,!1)+" gastos, sem teto",o.a,new A.ma("P\xf4r teto",new B.bOq(this,d,e),!0,p))
w=A.aL(o.b,!1)
u=A.aL(n,!1)
s=y.p
q=A.a([A.aG(new A.a4H(r,6,p),p,92)],s)
if(m.length!==0)C.e.n(q,A.a([C.aC,new B.ao5(m,p)],s))
return A.k1(!1,!1,p,v,w+" de "+u,o.a,A.x(q,C.dW,C.h,C.J))}}
B.aE6.prototype={
t(d){var x,w,v=null,u=$.ay,t=$.fd.c3(0.55),s=A.a5(18),r=A.a5(12),q=this.c,p=q.e
r=A.hV(r,A.aG(p==null?A.jZ(A.aY(C.iX,u,v,v,v),C.t,!0):A.op(p,144,new B.bLi(u),!1,C.bp,A.wz(),!1,v,v,v),48,48),C.bi)
p=A.h(q.b,1,C.X,v,v,D.c4p,v,v)
x=A.aY(C.hd,u,v,v,14)
w=q.d
q=w>0?q.gPH()+", "+A.aL(w,!1):q.gPH()
w=y.p
return new A.Q(C.e6,A.aM(A.y(v,A.L(A.a([r,C.ai,A.a3(A.x(A.a([p,C.jj,A.L(A.a([x,C.dO,new A.d6(1,C.b5,A.h(q,1,C.X,v,v,A.aI(v,v,u,v,v,v,v,v,v,v,v,13,v,v,C.bn,v,v,!0,v,v,v,v,v,v,v,v),v,v),v)],w),C.u,C.h,C.l,0,v)],w),C.G,C.h,C.l),1),A.aY(C.fF,u,v,v,v)],w),C.u,C.h,C.l,0,v),C.r,v,v,new A.R(t,v,v,s,v,v,C.z),v,v,v,C.eB,v,v,v),new B.bLj(d),v),v)}}
B.aHd.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.e
if(h.length===0)return this.r?A.K0(A.a([new A.h6("+ Nova despesa",this.f,!0,i)],y.p),C.eV,"Aparecem aqui os das reservas e os que juntares \xe0 m\xe3o.","Ainda sem pagamentos"):D.aBA
x=new B.bYn(e,d)
w=y.p
v=A.a([],w)
for(u=h.length,t=0;t<h.length;h.length===u||(0,A.I)(h),++t){s=h[t]
r=s.a
q=C.f.cF(r,":pay:")
r=C.f.b1(r,"booking:")
if(r&&!s.w&&q>0){r=s.c
p=B.ddn(r)
o=B.ddn(r)
n=A.rG(r," \xb7 ",0)?C.f.cF(r," \xb7 "):C.f.cF(r,", ")
r=n<0?r:C.f.ab(r,0,n)
m=A.aL(s.f,!1)
l=s.r
k=l==null?"":", at\xe9 "+B.de2(l)
v.push(new A.te(new A.cg(p,44,i,!1,!0,i),o,r+" "+m+k,"Pagar",new B.bYj(d,e,s,q),A.I3(l)===C.fa,i))
continue}p=r?new B.bYk(d):new B.bYl(x,s)
v.push(new B.Y5(s,p,r||s.w?i:new B.bYm(x,s),i))}h=A.a([],w)
for(j=0;j<v.length;++j){u=A.a([],w)
if(j>0&&v[j] instanceof B.Y5&&v[j-1] instanceof B.Y5)u.push(C.i8)
u.push(v[j])
C.e.n(h,u)}h.push(D.aBg)
return A.x(h,C.E,C.h,C.l)}}
B.Y5.prototype={
t(d){var x=this.c,w=x.r,v=A.a([A.aL(x.f,!1)],y.s),u=x.w
if(!u&&w!=null)v.push("at\xe9 "+B.de2(w))
v=C.e.a2(v,", ")
if(u)u=D.aHC
else{u=this.e
u=u!=null?new A.ma("Marcar pago",u,!0,null):D.aHJ}return A.k1(!1,!1,null,this.d,v,x.c,u)}}
B.aDc.prototype={}
B.Od.prototype={
P(){var x=$.ab()
return new B.ac_(new A.aH(C.ap,x),new A.aH(C.ap,x))}}
B.ac_.prototype={
ae(){var x=this
x.ar()
x.d.am(0,new B.bIZ(x))
x.e.am(0,new B.bJ_(x))},
m(){var x=this.d,w=$.ab()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a7()},
gahK(){var x=C.f.B(this.e.a.a)
x=A.aZ(x," ","")
return A.f3(A.aZ(x,",","."))},
aSQ(){var x,w,v,u,t=this,s=t.gahK()
t.p(new B.bIN(t))
x=C.f.B(t.d.a.a)
if(x.length===0||s==null||s<=0)return
w=t.c
w.toString
w=A.ap(w,!1)
v=t.w
u=v?null:t.f
w.ao(new B.aDc(x,s,u,t.r,v))},
asg(d,e,f,g,h){var x=null,w=h?C.fY:x,v=y.p,u=A.a3(A.x(A.a([A.h(d,x,x,x,x,C.a6,x,x),C.aQ,A.h(e,x,x,x,x,C.L,x,x)],v),C.G,C.h,C.l),1),t=f?C.a4:x,s=f?x:A.aV(L.ky,1.5),r=f?C.o2:x
return A.bl(x,!0,x,A.d4(C.bB,A.y(x,A.L(A.a([u,A.y(x,r,C.r,x,x,new A.R(t,x,s,x,x,x,C.aq),x,24,x,x,x,x,24)],v),C.u,C.h,C.l,0,x),C.r,x,C.cK,new A.R(x,x,w,x,x,x,C.z),x,x,x,C.h6,x,x,x),C.a1,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,!1,C.b_),!1,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,C.a5,x)},
bjy(d,e,f,g){return this.asg(d,e,f,g,!0)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.gahK()
if(i==null)i=0
x=k.a
w=x.d
v=w==null?j:w-x.e-i
x=k.d
u=C.f.B(x.a.a).length!==0&&i>0
w=new B.bIW()
t=y.w
s=A.aS(d,j,t).w
r=y.p
q=A.a([D.c8I],r)
q.push(A.h(k.a.c,j,j,j,j,C.L,j,j))
q=A.L(A.a([A.a3(A.x(q,C.G,C.h,C.l),1),C.a7],r),C.u,C.h,C.l,0,j)
p=A.a5(22)
o=A.aV(C.y,1.5)
n=A.a([D.c9M,A.L(A.a([new B.atB(A.cs(j,C.aa,!1,j,!0,C.x,j,A.cv(),k.e,j,j,j,j,j,2,D.aFH,C.a1,!0,j,!0,j,!1,j,C.aD,j,j,j,j,C.hr,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.al,j,j,j,j,j,j,j,j,j,j,j,D.aaE,!0,C.dw,j,C.b3,j,j,j,j),j),C.bg,D.c99],r),C.ei,C.bW,C.l,0,C.aK)],r)
if(v!=null){m=v>=0
l=m?"Ainda tens "+B.cZI(v)+" no teto":"Passa o teto em "+B.cZI(-v)
n.push(A.h(l,j,j,j,j,A.aI(j,j,m?C.Y:C.bT,j,j,j,j,j,j,j,j,13,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j))}if(k.x&&i<=0)n.push(D.c8o)
p=A.y(j,A.x(n,C.u,C.h,C.l),C.r,j,j,new A.R(C.t,j,o,p,j,j,C.z),j,j,j,C.bw,j,j,j)
o=A.h("O QU\xca",j,j,j,j,C.aH,j,j)
n=A.a5(26)
m=k.x&&C.f.B(x.a.a).length===0?A.aV(C.bT,1.5):j
n=A.a([p,C.a0,new A.Q(C.e6,o,j),A.y(C.bl,A.cs(j,C.aa,!1,j,!0,C.x,j,A.cv(),x,j,j,j,j,j,2,D.aFk,C.a1,!0,j,!0,j,!1,j,C.aD,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.al,j,j,j,j,j,j,j,j,j,j,j,C.eb,!0,C.ay,j,C.fT,j,j,j,j),C.r,j,j,new A.R(C.ao,j,m,n,j,j,C.z),j,52,j,C.ff,j,j,j)],r)
if(k.x&&C.f.B(x.a.a).length===0)n.push(D.bLD)
n.push(C.a0)
n.push(new V.a1Q(k.r,new B.bIS(k),j))
n.push(C.a0)
n.push(new A.Q(C.e6,A.h("ESTADO",j,j,j,j,C.aH,j,j),j))
x=A.a5(22)
p=k.w
o=!p
o=A.a([k.bjy("Por pagar","Fica em \xabPor pagar\xbb at\xe9 marcares como pago.",o,new B.bIT(k)),k.asg("J\xe1 est\xe1 pago","Conta logo no \xabGasto\xbb.",p,new B.bIU(k),o)],r)
if(!k.w){p=k.f
if(p==null)w="Opcional"
else{p=A.p(w.$1(A.av(p)))
m=k.f
m.toString
m=A.p(w.$1(A.ao(m)))
w=k.f
w.toString
w=p+"/"+m+"/"+A.az(w)}o.push(A.bl(j,!0,j,A.d4(C.bB,A.aG(A.L(A.a([D.azW,A.h(w,j,j,j,j,C.c1,j,j),C.dO,C.ij],r),C.u,C.h,C.l,0,j),56,j),C.a1,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new B.bIV(k,d),j,j,j,j,j,j,!1,C.b_),!1,j,j,j,!1,j,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,C.a5,j))}n.push(A.y(j,A.x(o,C.u,C.h,C.l),C.r,j,j,new A.R(C.ao,j,j,x,j,j,C.z),j,j,j,C.cM,j,j,j))
n.push(C.a0)
n.push(D.cem)
x=A.dW(A.x(n,C.E,C.h,C.l),C.x,j,C.dY,j,C.au)
t=A.aS(d,C.b4,t).w
w=A.cc(u?C.a4:C.a4.c3(0.35),j,j,C.t,j,j,C.ab,j,j,C.eK)
return new A.Q(new A.a1(0,0,0,s.f.d),A.x(A.a([new A.Q(M.kD,q,j),new A.d6(1,C.b5,x,j),new A.Q(new A.a1(20,16,20,20+t.r.d),A.aG(new A.am(A.bE(A.h(u?"Guardar, "+B.cZI(i):"Guardar",j,j,j,j,j,j,j),k.gaSP(),w),j),52,j),j)],r),C.E,C.h,C.J),j)}}
B.XJ.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=e.G($.CO(),y.b).b
if(j==null)x=k
else{j=j.c
j=A.f9(new A.a7(j,new B.bOt(l),A.a8(j).i("a7<1>")))
x=j}if(x==null)x=l.e
j=e.G($.amB(),y.g).b
w=A.a8(j).i("a7<1>")
v=A.V(new A.a7(j,new B.bOu(l),w),w.i("A.E"))
C.e.cA(v,new B.bOv())
j=y.T
u=e.G(A.cB($.cq(),new B.bOw(),y.v,j),j)
t=B.diI(l.e.c)
if(u==null)s=I.Fx
else{j=e.G($.aX2().$1(u),y.k)
j=j.gv(j)
if(j==null)j=I.Fx
j=J.dP(j,new B.bOx(t))
s=A.V(j,j.$ti.i("A.E"))}j=A.aS(d,k,y.w).w
w=A.h(x.a,k,k,k,k,A.aA(d).ok.r,k,k)
r=A.a3(new B.aiG("Gasto",A.aL(x.b,!1),k),1)
q=x.d
p=y.p
q=A.a([C.a7,C.a0,w,C.aE,A.L(A.a([r,C.ag,A.a3(A.aM(new B.aiG("Teto, tocar para mudar",q===0?"Definir":A.aL(q,!1),k),new B.bOy(d,e,x),k),1)],p),C.u,C.h,C.l,0,k)],p)
if(s.length!==0){w=A.a([C.br,A.h("Contratado na app",k,k,k,k,A.aA(d).ok.w,k,k),C.M],p)
for(r=s.length,o=0;o<s.length;s.length===r||(0,A.I)(s),++o)w.push(new B.aE6(s[o],k))
C.e.n(q,w)}q.push(C.br)
q.push(A.h("Despesas",k,k,k,k,A.aA(d).ok.w,k,k))
q.push(C.M)
w=v.length
if(w===0)q.push(D.bKU)
else for(o=0;o<v.length;v.length===w||(0,A.I)(v),++o){n=v[o]
r=A.h(n.c,k,k,k,k,C.fV,k,k)
m=n.r
m=m==null?k:A.h("At\xe9 "+C.f.aO(C.j.k(A.av(m)),2,"0")+"/"+C.f.aO(C.j.k(A.ao(m)),2,"0")+"/"+A.az(m),k,k,k,k,k,k,k)
q.push(A.jp(!1,C.Z,k,k,!0,k,k,k,!0,k,k,k,k,k,k,k,!1,k,k,k,k,k,m,k,r,k,A.L(A.a([A.h(A.aL(n.f,!1),k,k,k,k,D.c6z,k,k),C.ac,new R.Dn(n.w,new B.bOz(e,n),k,$.ay,k,k,!1,k,k,k,k,!1,k,k,!1,k,S.Jd,k)],p),C.u,C.h,C.J,0,k),k))}return A.bF(!0,new A.dZ(new A.aP(0,1/0,0,j.a.b*0.8),A.cX(q,k,N.D2,k,k,!1,!0),k),k,C.Z,!0)}}
B.aiG.prototype={
t(d){var x=null,w=A.a5(16)
return A.y(x,A.x(A.a([A.h(this.c,x,x,x,x,C.bk,x,x),C.av,A.h(this.d,x,x,x,x,P.aar,x,x)],y.p),C.G,C.h,C.l),C.r,x,x,new A.R(C.ao,x,x,w,x,x,C.z),x,x,x,C.cW,x,x,x)}}
B.aDh.prototype={
b8(d,e){var x,w=y.t,v=e.G(A.cB($.cq(),new B.bJV(),y.v,w),w),u=e.G($.d2t(),y.o)
w=e.G($.uE(),y.l)
x=w.gv(w)
return A.hB(u,new B.bJW(this,new B.bK0(x==null?C.fh:x),v),new B.bJX(e),new B.bJY(),!1,!0,!1)}}
B.ao5.prototype={
t(d){var x,w,v,u,t,s,r,q,p=null,o=$.ay,n=y.p,m=A.a([],n)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=$.fd
s=new A.b8(999,999)
r=new A.ba(o.c3(0.25),1,C.af,-1)
q=A.aY(C.hd,o,p,p,13)
t=A.y(p,A.L(A.a([q,C.rR,new A.d6(1,C.b5,A.h(u,1,C.X,p,p,new A.O(!0,o,p,p,p,p,14,C.dt,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p),p),A.aY(C.fF,o,p,p,16)],n),C.u,C.h,C.J,0,p),C.r,p,D.afI,new A.R(t,p,new A.dw(r,r,r,r),new A.cI(s,s,s,s),p,p,C.z),p,p,p,D.aur,p,p,p)
m.push(new A.k7(new A.oI(p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,"Contratado na app: "+u+". Abrir reservas",p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.a5,p,p,p,p),!1,!1,p,!1,!1,new A.id(t,new B.aZM(d),p,p),p))}return A.eq(C.bm,m,C.r,C.bu,6,6)}}
B.a88.prototype={
saKq(d){return},
saKp(d){return},
cc(d){return this.aX(C.c8,d,this.gc7())},
c0(d){var x=this.U$
if(x==null)return 0
return B.bts(x.aX(C.c8,d,x.gc7()),this.T)},
cb(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aX(C.c8,1/0,w.gc7())
x=w.U$
return B.bts(x.aX(C.dC,d,x.gd1()),w.aC)},
ca(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aX(C.c8,1/0,w.gc7())
x=w.U$
return B.bts(x.aX(C.cV,d,x.gcN()),w.aC)},
HY(d,e){var x=e.a>=e.b?null:B.bts(d.aX(C.c8,e.d,d.gc7()),this.T)
return e.GH(null,x)},
wU(d,e){var x=this.U$
return x==null?new A.ag(A.aj(0,d.a,d.b),A.aj(0,d.c,d.d)):e.$2(x,this.HY(x,d))},
dK(d){return this.wU(d,A.ly())},
eN(d,e){var x=this.U$
return x==null?null:x.hk(this.HY(x,d),e)},
cm(){this.fy=this.wU(y.f.a(A.ai.prototype.gaM.call(this)),A.uz())}}
B.atB.prototype={
br(d){var x=null,w=new B.a88(x,x,x,new A.c8(),A.bd(y.j))
w.bq()
w.sbN(x)
return w},
bB(d,e){e.saKq(null)
e.saKp(null)}}
var z=a.updateTypes(["C(i6)","T(T)","T(T,i6)","v(i6,i6)","T(T,DJ)","zS()","D<~>(c?)","D<~>()","Od(M)","C(DJ)","D<lU>()","XJ(M)","~(i6)","~()","C(ny)","C(rL)","i6(a4<c,@>)","DT()"])
B.cHR.prototype={
$1(d){return this.aFe(d)},
aFe(a1){var x=0,w=A.n(y.m),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$1=A.j(function(a2,a3){if(a2===1)return A.k(a3,w)
for(;;)switch(x){case 0:A.vY(a1)
u=y.t
t=a1.G(A.cB($.cq(),new B.cHN(),y.v,u),u)
u=J.a6(t)
if(u.gY(t)){v=D.bzF
x=1
break}s=A.a([],y.s)
for(r=u.gW(t);r.q();)s.push(r.gD(r).a)
r=$.P()
q=r.b
q===$&&A.b()
p=y.G
o=q.R("budgets").al(0,"wedding_id, total").dE("wedding_id",s).b6(new B.cHO(),p)
n=r.b.R("budget_categories").al(0,"wedding_id, amount").dE("wedding_id",s).b6(new B.cHP(),p)
m=r.b.R("expenses").al(0,"wedding_id, amount, paid").dE("wedding_id",s).b6(new B.cHQ(),p)
p=y.N
s=y.i
r=A.F(p,s)
d=q=y.P
a0=J
x=3
return A.d(o,$async$$1)
case 3:d,l=a0.bf(a3,q),k=A.u(l),l=new A.af(l,l.gA(l),k.i("af<U.E>")),k=k.i("U.E")
case 4:if(!l.q()){x=5
break}j=l.d
if(j==null)j=k.a(j)
i=J.a6(j)
r.j(0,A.Y(i.h(j,"wedding_id")),A.ds(i.h(j,"total")))
x=4
break
case 5:h=A.F(p,s)
d=J
x=6
return A.d(n,$async$$1)
case 6:l=d.bf(a3,q),k=A.u(l),l=new A.af(l,l.gA(l),k.i("af<U.E>")),k=k.i("U.E")
case 7:if(!l.q()){x=8
break}j=l.d
if(j==null)j=k.a(j)
i=J.a6(j)
g=A.Y(i.h(j,"wedding_id"))
f=h.h(0,g)
if(f==null)f=0
j=A.aE(i.h(j,"amount"))
if(j==null)j=null
h.j(0,g,f+(j==null?0:j))
x=7
break
case 8:e=A.F(p,s)
d=J
x=9
return A.d(m,$async$$1)
case 9:s=d.bf(a3,q),q=A.u(s),s=new A.af(s,s.gA(s),q.i("af<U.E>")),q=q.i("U.E")
case 10:if(!s.q()){x=11
break}p=s.d
if(p==null)p=q.a(p)
l=J.a6(p)
if(J.o(l.h(p,"paid"),!0)){x=10
break}g=A.Y(l.h(p,"wedding_id"))
k=e.h(0,g)
if(k==null)k=0
p=A.aE(l.h(p,"amount"))
if(p==null)p=null
e.j(0,g,k+(p==null?0:p))
x=10
break
case 11:s=A.a([],y.n)
for(u=u.gW(t);u.q();){q=u.gD(u)
p=q.a
l=r.h(0,p)
q=l==null?q.as:l
if(q==null)q=0
l=h.h(0,p)
if(l==null)l=0
k=e.h(0,p)
s.push(new A.aNP([p,l,q,k==null?0:k]))}v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1289}
B.cHN.prototype={
$1(d){return d.c},
$S:152}
B.cHO.prototype={
$1(d){return d},
$S:42}
B.cHP.prototype={
$1(d){return d},
$S:42}
B.cHQ.prototype={
$1(d){return d},
$S:42}
B.b4O.prototype={
$2(d,e){return d+e.a.b},
$S:z+4}
B.b6r.prototype={
$1(d){return d.w},
$S:z+0}
B.b6s.prototype={
$1(d){return!d.w},
$S:z+0}
B.b6o.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.b6p.prototype={
$0(){return this.a.bY(0,this.b)},
$S:1}
B.b6q.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.bLY.prototype={
$0(){return this.a.y=!0},
$S:0}
B.bLZ.prototype={
$0(){return this.a.y=!1},
$S:0}
B.bMf.prototype={
$0(){return this.a.gS().a0(0,$.CO().gb2(),y.x).Zx(0).eb(new B.bMe())},
$S:1}
B.bMe.prototype={
$1(d){},
$S:14}
B.bLU.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bLW.prototype={
$1(d){return A.CK(C.k.a9(d,0),A.aT("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bLX(),null)+" \u20ac"},
$S:112}
B.bLX.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:45}
B.bLV.prototype={
$1(d){var x,w=this,v=A.a([],y.s),u=w.a
if(u!=null)v.push(u)
u=w.b
x=u!=null
if(x&&u>0)v.push("teto de "+A.p(w.c.$1(u)))
v=C.e.a2(v,", ")
u=x&&u>0?u:null
return new B.Od(v,u,w.d,null)},
$S:z+8}
B.bM3.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.bM4.prototype={
$1(d){return d.x!==C.e4&&d.b===this.a},
$S:53}
B.bMd.prototype={
$2(d,e){return A.jg(d,this.a.k6(e))},
$1(d){return this.$2(d,null)},
$S:1292}
B.bM5.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bM6.prototype={
$1(d){var x=d.a
return x.b>0||x.d>0},
$S:z+9}
B.bM7.prototype={
$0(){return this.a.Ip(this.b.a)},
$S:0}
B.bM8.prototype={
$0(){var x=this.a
return x.p(new B.bM2(x))},
$S:0}
B.bM2.prototype={
$0(){return this.a.w=D.Jb},
$S:0}
B.bM9.prototype={
$0(){var x=this.a
return x.p(new B.bM1(x))},
$S:0}
B.bM1.prototype={
$0(){return this.a.w=D.abV},
$S:0}
B.bMa.prototype={
$0(){var x=this.a
return x.p(new B.bM0(x))},
$S:0}
B.bM0.prototype={
$0(){return this.a.w=D.abU},
$S:0}
B.bMb.prototype={
$0(){var x=this.a
return x.p(new B.bM_(x))},
$S:0}
B.bM_.prototype={
$0(){var x=this.a
return x.x=!x.x},
$S:0}
B.bMc.prototype={
$0(){return B.CD(this.a.gS().a0(0,$.cq(),y.v).b.a)},
$S:z+10}
B.cE5.prototype={
$1(d){var x=null,w=this.b
return new A.f1(A.h(this.a,x,x,x,x,x,x,x),A.cs(x,C.aa,!0,x,!0,C.x,x,A.cv(),w,x,x,x,x,x,2,D.aFV,C.a1,!0,x,!0,x,!1,x,C.aD,x,x,x,x,C.hr,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.al,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.ay,x,C.b3,x,x,x,x),A.a([new A.am(A.cR(C.d0,x,x,new B.cE3(d),x,x),x),new A.am(A.bE(C.dz,new B.cE4(d,w),x),x)],y.p),x)},
$S:19}
B.cE3.prototype={
$0(){return A.ap(this.a,!1).bz()},
$S:0}
B.cE4.prototype={
$0(){var x=A.ap(this.a,!1),w=C.f.B(this.b.a.a)
w=A.aZ(w," ","")
return x.ao(A.f3(A.aZ(w,",",".")))},
$S:0}
B.cEf.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bq(2100,1,1,0,0)
x=e.r
return w.by(0,x==null?A.bq(2100,1,1,0,0):x)},
$S:z+3}
B.bOp.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.bOr.prototype={
$0(){return A.bP(null,new B.bOs(this.a),!1,this.b,!0,!0,null,y.H)},
$S:0}
B.bOs.prototype={
$1(d){return new B.XJ(this.a.e.a,null)},
$S:z+11}
B.bOq.prototype={
$0(){return B.ali(this.b,this.c,this.a.e.a.a,0)},
$S:0}
B.bLj.prototype={
$0(){var x=this.a
A.ap(x,!1).bz()
A.ae(x).ag("/bookings",null,y.X)},
$S:0}
B.bLi.prototype={
$3(d,e,f){return A.jZ(A.aY(C.iX,this.a,null,null,null),C.t,!0)},
$S:84}
B.bYn.prototype={
$1(d){var x,w,v=null
this.a.a0(0,$.amB().gb2(),y.h).Oy(d.a)
x=this.b.O(y.q).f
w='"'+d.c
x.a3(A.c7(v,v,v,v,v,C.x,v,A.h(d.w?w+'" marcada como por pagar.':w+'" marcada como paga.',v,v,v,v,v,v,v),v,C.S,v,v,v,v,v,v,v,v,v,v))},
$S:z+12}
B.bYj.prototype={
$0(){var x=this
return A.rE(x.a,x.b,C.f.bC(x.c.a,x.d+5),null,null,null)},
$S:0}
B.bYk.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0}
B.bYl.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bYm.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bIZ.prototype={
$0(){return this.a.p(new B.bIY())},
$S:0}
B.bIY.prototype={
$0(){},
$S:0}
B.bJ_.prototype={
$0(){return this.a.p(new B.bIX())},
$S:0}
B.bIX.prototype={
$0(){},
$S:0}
B.bIM.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:45}
B.bIN.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bIW.prototype={
$1(d){return C.f.aO(C.j.k(d),2,"0")},
$S:33}
B.bIS.prototype={
$1(d){var x=this.a
return x.p(new B.bIR(x,d))},
$S:105}
B.bIR.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.bIT.prototype={
$0(){var x=this.a
return x.p(new B.bIQ(x))},
$S:0}
B.bIQ.prototype={
$0(){return this.a.w=!1},
$S:0}
B.bIU.prototype={
$0(){var x=this.a
return x.p(new B.bIP(x))},
$S:0}
B.bIP.prototype={
$0(){return this.a.w=!0},
$S:0}
B.bIV.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=new A.aa(Date.now(),0,!1)
s=v.a
r=s.f
if(r==null)r=t
x=2
return A.d(T.aWb(v.b,A.bq(A.az(t)-1,1,1,0,0),r,A.bq(A.az(t)+5,12,31,0,0),"Data do pagamento"),$async$$0)
case 2:u=e
if(u!=null&&s.c!=null)s.p(new B.bIO(s,u))
return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
B.bIO.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.bOt.prototype={
$1(d){return d.a===this.a.e.a},
$S:z+14}
B.bOu.prototype={
$1(d){return d.d==this.a.e.c},
$S:z+0}
B.bOv.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bq(2100,1,1,0,0)
x=e.r
return w.by(0,x==null?A.bq(2100,1,1,0,0):x)},
$S:z+3}
B.bOw.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.bOx.prototype={
$1(d){return C.e.u(this.a,d.a)},
$S:z+15}
B.bOy.prototype={
$0(){var x=this.c
return B.ali(this.a,this.b,x.a,x.d)},
$S:0}
B.bOz.prototype={
$1(d){return this.a.a0(0,$.amB().gb2(),y.h).Oy(this.b.a)},
$S:130}
B.bJV.prototype={
$1(d){return d.c},
$S:152}
B.bK0.prototype={
$2(d,e){return A.jg(d,this.a.k6(e))},
$S:43}
B.bJY.prototype={
$0(){return D.bLG},
$S:85}
B.bJX.prototype={
$2(d,e){return A.K0(A.a([new A.h6("Tentar outra vez",new B.bJO(this.a),!1,null)],y.p),C.eV,"Verifica a liga\xe7\xe3o e tenta outra vez.","N\xe3o foi poss\xedvel carregar")},
$S:1293}
B.bJO.prototype={
$0(){return this.a.aj($.d2t())},
$S:0}
B.bJW.prototype={
$1(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="em todos os eventos",g=this.a,f=new B.bJZ(g),e=new B.bK_(g,this.b),d=J.c9(a4),a0=d.cR(a4,0,new B.bJP()),a1=d.cR(a4,0,new B.bJQ(f)),a2=d.cR(a4,0,new B.bJR(e)),a3=y.N
a3=A.F(a3,a3)
for(x=J.an(this.c);x.q();){w=x.gD(x)
v=w.a
u=w.d
t=u==null||u.length===0
w=w.c
s=C.f.BW(t?w:w+" & "+u)
a3.j(0,v,s.length===0?s:s[0].toUpperCase()+C.f.bC(s,1))}x=A.aL(a1,!1)
w=a0>0
v=w?"de "+A.aL(a0,!1):"gastos"
u=w?C.k.ah(a1/a0,0,1):0
t=d.gA(a4)
r=d.gA(a4)===1?"evento":"eventos"
w=w?", "+C.k.aP(a1/a0*100)+"% dos tetos":""
x=A.vj(i,""+t+" "+r+w,"Todos os eventos",C.hN,u,v,x)
v=y.p
u=A.a([new A.E6(A.a([new A.ld("Gasto",A.aL(a1,!1),h,i),new A.ld("Por pagar",A.aL(a2,!1),h,i)],y.Q),i)],v)
d=d.gA(a4)
w=A.a([],v)
for(t=A.e_(a4,0,y.A),r=J.an(t.a),q=t.b,t=new A.bG(r,q,A.u(t).i("bG<1>")),p=y.s;t.q();){o={}
n=t.c
n=n>=0?new A.W(q+n,r.gD(r)):A.ak(A.bR())
o.a=null
m=n.b
o.a=m
l=A.a([],v)
if(n.a>0)l.push(C.i8)
n=a3.h(0,m.a[0])
n=A.h(n==null?"Evento":n,1,C.X,i,i,C.a6,i,i)
k=o.a.a[2]
k=A.a([k>0?"Teto "+A.aL(k,!1):"Sem teto"],p)
j=o.a.a
if(j[3]+e.$1(j[0])>0){j=o.a.a
k.push("por pagar "+A.aL(j[3]+e.$1(j[0]),!1))}n=A.x(A.a([n,C.aQ,A.h(C.e.a2(k,", "),i,i,i,i,C.L,i,i)],v),C.G,C.h,C.l)
k=o.a.a
l.push(new A.id(A.y(i,A.L(A.a([new A.bJ(1,C.as,n,i),C.ag,A.h(A.aL(k[1]+f.$1(k[0]),!1),i,i,i,i,C.a6,i,i),C.bg,C.ij],v),C.u,C.h,C.l,0,i),C.r,C.at,C.cK,i,i,i,i,C.cm,i,i,i),new B.bJS(o,g),i,i))
C.e.n(w,l)}return A.x(A.a([x,new A.c1("N\xfameros",i,u,16,i),new A.c1("Por evento ("+d+")",i,w,16,i),D.aBi],v),C.E,C.h,C.l)},
$S:1294}
B.bJZ.prototype={
$1(d){return J.dP(this.a.e,new B.bJM(d)).cR(0,0,new B.bJN())},
$S:162}
B.bJM.prototype={
$1(d){return d.b===this.a&&d.x!==C.e4},
$S:53}
B.bJN.prototype={
$2(d,e){return d+e.w},
$S:477}
B.bK_.prototype={
$1(d){return J.dP(this.a.e,new B.bJT(d)).cR(0,0,new B.bJU(this.b))},
$S:162}
B.bJT.prototype={
$1(d){return d.b===this.a&&d.x!==C.e4},
$S:53}
B.bJU.prototype={
$2(d,e){var x,w
if(e.y!=null){x=e.z
if(x==null)x=0
x=this.a.$2(x,e.w)}else x=0
if(e.at!=null){w=e.ax
if(w==null)w=0
w=this.a.$2(w,e.w)}else w=0
return d+x+w},
$S:477}
B.bJP.prototype={
$2(d,e){return d+e.a[2]},
$S:264}
B.bJQ.prototype={
$2(d,e){var x=e.a
return d+x[1]+this.a.$1(x[0])},
$S:264}
B.bJR.prototype={
$2(d,e){var x=e.a
return d+x[3]+this.a.$1(x[0])},
$S:264}
B.bJS.prototype={
$0(){return this.b.f.$1(this.a.a.a[0])},
$S:0}
B.aZM.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u,u=a._instance_1u
x(B,"dLE","d_z",16)
w(B,"dLD","dsn",17)
v(B.DT.prototype,"giG","d0",5)
var t
u(t=B.acl.prototype,"gapx","TI",6)
v(t,"gaRD","Q9",7)
v(B.ac_.prototype,"gaSP","aSQ",13)
u(t=B.a88.prototype,"gcT","cc",1)
u(t,"gc7","c0",1)
u(t,"gd1","cb",1)
u(t,"gcN","ca",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bx,[B.cHR,B.cHN,B.cHO,B.cHP,B.cHQ,B.b6r,B.b6s,B.b6o,B.b6q,B.bMe,B.bLW,B.bLX,B.bLV,B.bM3,B.bM4,B.bMd,B.bM6,B.cE5,B.bOp,B.bOs,B.bLi,B.bYn,B.bIM,B.bIW,B.bIS,B.bOt,B.bOu,B.bOw,B.bOx,B.bOz,B.bJV,B.bJW,B.bJZ,B.bJM,B.bK_,B.bJT])
x(A.N,[B.DJ,B.b4N,B.zS,B.MG,B.a8m,B.aDc])
x(A.cJ,[B.b4O,B.bLU,B.bM5,B.cEf,B.bOv,B.bK0,B.bJX,B.bJN,B.bJU,B.bJP,B.bJQ,B.bJR])
w(B.DT,A.fu)
x(A.bQ,[B.b6p,B.bLY,B.bLZ,B.bMf,B.bM7,B.bM8,B.bM2,B.bM9,B.bM1,B.bMa,B.bM0,B.bMb,B.bM_,B.bMc,B.cE3,B.cE4,B.bOr,B.bOq,B.bLj,B.bYj,B.bYk,B.bYl,B.bYm,B.bIZ,B.bIY,B.bJ_,B.bIX,B.bIN,B.bIR,B.bIT,B.bIQ,B.bIU,B.bIP,B.bIV,B.bIO,B.bOy,B.bJY,B.bJO,B.bJS,B.aZM])
w(B.ack,A.fn)
w(B.Dc,A.dG)
w(B.acl,A.dB)
x(A.G,[B.aQE,B.aEz,B.aE6,B.Y5,B.aiG,B.ao5])
x(A.eQ,[B.aEA,B.aHd,B.XJ,B.aDh])
w(B.Od,A.H)
w(B.ac_,A.a_)
w(B.a88,A.Vv)
w(B.atB,A.ci)})()
A.bD(b.typeUniverse,JSON.parse('{"DT":{"fu":["zS"]},"Od":{"H":[],"e":[],"f":[]},"XJ":{"H":[],"e":[],"f":[]},"Dc":{"H":[],"e":[],"f":[]},"acl":{"a_":["Dc"]},"aQE":{"G":[],"e":[],"f":[]},"aEz":{"G":[],"e":[],"f":[]},"aEA":{"H":[],"e":[],"f":[]},"aE6":{"G":[],"e":[],"f":[]},"aHd":{"H":[],"e":[],"f":[]},"Y5":{"G":[],"e":[],"f":[]},"ac_":{"a_":["Od"]},"aiG":{"G":[],"e":[],"f":[]},"aDh":{"H":[],"e":[],"f":[]},"ao5":{"G":[],"e":[],"f":[]},"a88":{"ah":[],"cd":["ah"],"ai":[],"f":[],"bv":[]},"atB":{"ci":[],"bu":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{l:x("ax<fr>"),k:x("ax<t<rL>>"),u:x("ax<t<fK>>"),o:x("ax<t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>>"),y:x("ax<a4<c,t<c>>>"),f:x("aP"),x:x("zx"),b:x("uS"),d:x("rQ"),j:x("k0"),Z:x("mO"),v:x("ez"),_:x("i6"),h:x("DT"),g:x("zS"),D:x("r<DJ>"),r:x("r<i6>"),Q:x("r<ld>"),F:x("r<es>"),Y:x("r<a4<c,@>>"),n:x("r<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),E:x("r<a8m>"),c:x("r<MG>"),s:x("r<c>"),p:x("r<e>"),R:x("t<fK>"),t:x("t<f7>"),G:x("t<a4<c,@>>"),m:x("t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),P:x("a4<c,@>"),w:x("dT"),A:x("+eventId,spentByHand,total,unpaidByHand(c,T,T,T)"),e:x("lU"),N:x("c"),B:x("aDc"),q:x("dk"),i:x("T"),z:x("@"),S:x("v"),X:x("N?"),T:x("c?"),I:x("T?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.afI=new A.aP(0,1/0,32,1/0)
D.aur=new A.a1(8,5,6,5)
D.chS=new A.E("Prazo",null,C.a6,null,null,null,null,null,null,null)
D.azW=new A.bJ(1,C.as,D.chS,null)
D.bzk=x([],y.r)
D.aAd=new B.zS(!1,D.bzk)
D.aBg=new A.fL("Os pagamentos que fazes por fora: \xabMarcar pago\xbb quando pagares.",10,null)
D.aBi=new A.fL("Toca num evento para ver os pagamentos e as categorias dele.",12,null)
D.aBA=new A.fL("Sem pagamentos nesta vista.",8,null)
D.aFk=new A.dH(null,null,null,null,null,null,null,null,null,null,"Ex.: vestido, convites, alian\xe7as",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aR,null,null,C.aR,C.aR,!0,null,null,null,null)
D.aFH=new A.dH(null,null,null,null,null,null,null,null,null,null,"0,00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aR,null,null,C.aR,C.aR,!0,null,null,null,null)
D.aFV=new A.dH(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"\u20ac",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aHC=new A.dV("Pago",C.cP,null)
D.aHJ=new A.dV("Por pagar",C.hL,null)
D.aHR=new A.li("Or\xe7amento","Todos os teus eventos",null)
D.aHX=new A.li("Or\xe7amento",null,null)
D.byz=x(["catering"],y.s)
D.bzE=x([],y.D)
D.bzF=x([],y.n)
D.bA3=x(["flowers_decor"],y.s)
D.bBy=x(["music_dj","bands_musicians"],y.s)
D.bC6=x(["photography"],y.s)
D.bDi=x(["venue"],y.s)
D.aFa=new A.xE("Ainda n\xe3o h\xe1 despesas nesta categoria.",C.lU,null)
D.bKU=new A.Q(C.fB,D.aFa,null)
D.ca9=new A.E("A despesa precisa de um t\xedtulo",null,C.l7,null,null,null,null,null,null,null)
D.bLD=new A.Q(U.NN,D.ca9,null)
D.bLG=new A.Q(Q.uV,C.f5,null)
D.bYx=new A.vU(!1,6,!0,null)
D.c4p=new A.O(!0,C.y,null,null,null,null,14,C.dt,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c6z=new A.O(!0,null,null,null,null,null,null,C.dt,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aaE=new A.O(!0,C.y,null,null,null,null,40,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8o=new A.E("Indica um valor v\xe1lido",null,C.l7,null,null,null,null,null,null,null)
D.c8I=new A.E("Nova despesa",null,C.b6,null,null,null,null,null,null,null)
D.c99=new A.E("\u20ac",null,D.aaE,null,null,null,null,null,null,null)
D.c9M=new A.E("VALOR",null,C.aH,null,null,null,null,null,null,null)
D.cem=new A.E("Fica s\xf3 no or\xe7amento: os pagamentos que juntas \xe0 m\xe3o fazem-se fora da app.",null,C.bS,null,null,null,null,null,null,null)
D.Jb=new B.ack(0,"all")
D.abU=new B.ack(1,"paid")
D.abV=new B.ack(2,"pending")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dZa","d2t",()=>C.bz.$1$1(new B.cHR(),y.m))
x($,"e__","amB",()=>A.n1(B.dLD(),null,!1,null,null,y.h,y.g))})()};
(a=>{a["GzlkH2PFWZO3S8Pqw+GdDoOGXOM="]=a.current})($__dart_deferred_initializers__);