((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,M,N,O,P,E,Q,R,F,S,G,I,T,H,U,B={cId:function cId(){},cI9:function cI9(){},cIa:function cIa(){},cIb:function cIb(){},cIc:function cIc(){},
dLg(d,e){var x,w,v,u=A.a([],y.D)
for(x=d.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v)u.push(new B.DL(x[v]))
return new B.b4T(d.b,u)},
DL:function DL(d){this.a=d},
b4T:function b4T(d,e){this.a=d
this.b=e},
b4U:function b4U(){},
d0_(d){var x="category",w="due_date",v=J.a6(d),u=A.Y(v.h(d,"id")),t=A.Y(v.h(d,"wedding_id")),s=A.Y(v.h(d,"title")),r=B.dHr(B.dfY(A.w(v.h(d,x)))),q=B.dfY(A.w(v.h(d,x))),p=A.ds(v.h(d,"amount")),o=v.h(d,w)==null?null:A.da(A.Y(v.h(d,w)))
v=A.dV(v.h(d,"paid"))
return new G.i6(u,t,s,r,q,p,o,v===!0)},
dfY(d){var x
A:{if(d==null||""===d){x=null
break A}if("music"===d){x="music_dj"
break A}if("decoration"===d){x="flowers_decor"
break A}x=d
break A}return x},
dHr(d){var x
A:{if("venue"===d){x=E.y0
break A}if("catering"===d){x=E.xX
break A}if("photography"===d){x=E.xY
break A}if("music_dj"===d||"bands_musicians"===d){x=E.xZ
break A}if("flowers_decor"===d){x=E.y_
break A}x=null
break A}return x},
dsP(){return new B.DV()},
zV:function zV(d,e){this.a=d
this.b=e},
b6x:function b6x(){},
b6y:function b6y(){},
DV:function DV(){this.b=this.x=null},
b6u:function b6u(){},
b6v:function b6v(d,e){this.a=d
this.b=e},
b6w:function b6w(d){this.a=d},
CF(d){var x=0,w=A.n(y.e),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$CF=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(F.als(),$async$CF)
case 3:u=$.P()
t=u.b
t===$&&A.b()
x=4
return A.d(t.R("events").ak(0,"partner_name_1, partner_name_2").V("id",d).c8(),$async$CF)
case 4:s=f
x=5
return A.d(u.b.R("bookings").ak(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").V("wedding_id",d).cG(0,"event_date",!1),$async$CF)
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
return A.d(t.R("payments").ak(0,"booking_id, type, status, amount, paid_at, due_at, provider").dC("booking_id",u).tx(0,"created_at"),$async$CF)
case 9:q=f
case 7:u=$.P()
t=u.b
t===$&&A.b()
x=10
return A.d(t.R("expenses").ak(0,"title, category, amount, due_date, paid").V("wedding_id",d).tx(0,"due_date"),$async$CF)
case 10:p=f
x=11
return A.d(u.b.R("budget_categories").ak(0,"name, amount").V("wedding_id",d).tx(0,"position"),$async$CF)
case 11:o=f
x=12
return A.d(u.b.R("budgets").ak(0,"total").V("wedding_id",d).c8(),$async$CF)
case 12:n=f
m=F.d_K(F.cF2(s),"Gastos e parceiros",r,q,!1)
u=A.a([],y.c)
for(t=J.an(p);t.q();){l=t.gD(t)
k=J.a6(l)
j=k.h(l,"title")
j=J.cy(j==null?"":j)
i=k.h(l,"category")
i=J.cy(i==null?"":i)
h=k.h(l,"amount")
if(!(typeof h=="number")){h=A.f4(A.p(h))
if(h==null)h=0}g=k.h(l,"due_date")
if(g==null)g=null
else{g=A.cR(A.p(g))
g=g==null?null:g.dd()}u.push(new B.MJ(j,i,h,g,J.o(k.h(l,"paid"),!0)))}t=A.a([],y.E)
for(l=J.an(o);l.q();){k=l.gD(l)
j=J.a6(k)
i=j.h(k,"name")
i=J.cy(i==null?"":i)
k=j.h(k,"amount")
if(!(typeof k=="number")){k=A.f4(A.p(k))
if(k==null)k=0}t.push(new B.a8o(i,k))}l=n==null?null:F.d0j(J.i(n,"total"))
v=new F.lV(m.a,m.b,m.c,m.d,u,t,l)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$CF,w)},
MJ:function MJ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a8o:function a8o(d,e){this.a=d
this.b=e},
dq9(){return new B.De(null)},
aVa(d,e,f){var x=0,w=A.n(y.I),v,u,t
var $async$aVa=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:u=f===0?"":C.l.a9(f,0)
x=3
return A.d(A.he(!0,new B.cEr(e,new A.aI(new A.bH(u,C.aG,C.aA),$.aa())),d,y.i),$async$aVa)
case 3:t=h
if(t==null||t<0){v=null
x=1
break}v=t
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aVa,w)},
all(d,e,f,g){return B.dHe(d,e,f,g)},
dHe(d,e,f,g){var x=0,w=A.n(y.H),v,u=2,t=[],s,r,q
var $async$all=A.j(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:x=3
return A.d(B.aVa(d,"Teto para "+f,g),$async$all)
case 3:r=i
if(r==null){x=1
break}u=5
x=8
return A.d(e.a_(0,$.CQ().gb1(),y.x).OC(f,r),$async$all)
case 8:u=2
x=7
break
case 5:u=4
q=t.pop()
if(d.e!=null)d.O(y.q).f.a3(H.I2)
x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$all,w)},
ddZ(d){var x=A.V(d,y._)
C.e.cu(x,new B.cEB())
return x},
des(d){var x=C.f.aP(C.j.k(A.av(d)),2,"0"),w=C.f.aP(C.j.k(A.ao(d)),2,"0"),v=A.az(d)===A.az(new A.ab(Date.now(),0,!1))?"":"/"+A.az(d)
return x+"/"+w+v},
d_6(d){var x,w,v,u
if(d===C.l.hB(d))x=C.l.a9(d,0)
else{w=C.l.a9(d,2)
x=A.aZ(w,".",",")}v=x.split(",")
u=A.CM(v[0],A.aT("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bIT(),null)
return(v.length>1?u+","+v[1]:u)+" \u20ac"},
ddN(d){var x=C.f.u(d," \xb7 ")?" \xb7 ":", ",w=C.f.cF(d,x)
return w<0?d:C.f.bD(d,w+x.length)},
acn:function acn(d,e){this.a=d
this.b=e},
De:function De(d){this.a=d},
aco:function aco(d){var _=this
_.w=d
_.y=_.x=!1
_.d=$
_.c=_.a=null},
bM4:function bM4(d){this.a=d},
bM5:function bM5(d){this.a=d},
bMm:function bMm(d){this.a=d},
bMl:function bMl(){},
bM0:function bM0(){},
bM2:function bM2(){},
bM3:function bM3(){},
bM1:function bM1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bMa:function bMa(){},
bMb:function bMb(d){this.a=d},
bMk:function bMk(d){this.a=d},
bMc:function bMc(){},
bMd:function bMd(){},
bMe:function bMe(d,e){this.a=d
this.b=e},
bMf:function bMf(d){this.a=d},
bM9:function bM9(d){this.a=d},
bMg:function bMg(d){this.a=d},
bM8:function bM8(d){this.a=d},
bMh:function bMh(d){this.a=d},
bM7:function bM7(d){this.a=d},
bMi:function bMi(d){this.a=d},
bM6:function bM6(d){this.a=d},
bMj:function bMj(d){this.a=d},
cEr:function cEr(d,e){this.a=d
this.b=e},
cEp:function cEp(d){this.a=d},
cEq:function cEq(d,e){this.a=d
this.b=e},
cEB:function cEB(){},
aQL:function aQL(d,e,f){this.c=d
this.d=e
this.a=f},
aED:function aED(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aEE:function aEE(d,e){this.e=d
this.a=e},
bOw:function bOw(){},
bOy:function bOy(d,e){this.a=d
this.b=e},
bOz:function bOz(d){this.a=d},
bOx:function bOx(d,e,f){this.a=d
this.b=e
this.c=f},
aEa:function aEa(d,e){this.c=d
this.a=e},
bLq:function bLq(d){this.a=d},
bLp:function bLp(d){this.a=d},
aHh:function aHh(d,e,f,g){var _=this
_.e=d
_.f=e
_.r=f
_.a=g},
bYs:function bYs(d,e){this.a=d
this.b=e},
bYo:function bYo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bYp:function bYp(d){this.a=d},
bYq:function bYq(d,e){this.a=d
this.b=e},
bYr:function bYr(d,e){this.a=d
this.b=e},
Y6:function Y6(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aDg:function aDg(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Of:function Of(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ac2:function ac2(d,e){var _=this
_.d=d
_.e=e
_.r=_.f=null
_.x=_.w=!1
_.c=_.a=null},
bJ5:function bJ5(d){this.a=d},
bJ4:function bJ4(){},
bJ6:function bJ6(d){this.a=d},
bJ3:function bJ3(){},
bIT:function bIT(){},
bIU:function bIU(d){this.a=d},
bJ2:function bJ2(){},
bIZ:function bIZ(d){this.a=d},
bIY:function bIY(d,e){this.a=d
this.b=e},
bJ_:function bJ_(d){this.a=d},
bIX:function bIX(d){this.a=d},
bJ0:function bJ0(d){this.a=d},
bIW:function bIW(d){this.a=d},
bJ1:function bJ1(d,e){this.a=d
this.b=e},
bIV:function bIV(d,e){this.a=d
this.b=e},
XK:function XK(d,e){this.e=d
this.a=e},
bOA:function bOA(d){this.a=d},
bOB:function bOB(d){this.a=d},
bOC:function bOC(){},
bOD:function bOD(){},
bOE:function bOE(d){this.a=d},
bOF:function bOF(d,e,f){this.a=d
this.b=e
this.c=f},
bOG:function bOG(d,e){this.a=d
this.b=e},
aiI:function aiI(d,e,f){this.c=d
this.d=e
this.a=f},
aDl:function aDl(d,e,f){this.e=d
this.f=e
this.a=f},
bK1:function bK1(){},
bK7:function bK7(d){this.a=d},
bK4:function bK4(){},
bK3:function bK3(d){this.a=d},
bJV:function bJV(d){this.a=d},
bK2:function bK2(d,e,f){this.a=d
this.b=e
this.c=f},
bK5:function bK5(d){this.a=d},
bJT:function bJT(d){this.a=d},
bJU:function bJU(){},
bK6:function bK6(d,e){this.a=d
this.b=e},
bK_:function bK_(d){this.a=d},
bK0:function bK0(d){this.a=d},
bJW:function bJW(){},
bJX:function bJX(d){this.a=d},
bJY:function bJY(d){this.a=d},
bJZ:function bJZ(d,e){this.a=d
this.b=e},
ao8:function ao8(d,e){this.c=d
this.a=e},
aZS:function aZS(d){this.a=d},
btz(d,e){return d},
a8a:function a8a(d,e,f,g,h){var _=this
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
atE:function atE(d,e){this.c=d
this.a=e},
dj7(d){var x
switch(d){case E.y0:x=D.bDz
break
case E.xX:x=D.byQ
break
case E.xY:x=D.bCn
break
case E.xZ:x=D.bBP
break
case E.y_:x=D.bAk
break
default:x=C.aa
break}return x}},D,K,V
J=c[1]
A=c[0]
C=c[2]
L=c[211]
M=c[212]
N=c[201]
O=c[181]
P=c[215]
E=c[217]
Q=c[167]
R=c[214]
F=c[132]
S=c[162]
G=c[77]
I=c[213]
T=c[216]
H=c[210]
U=c[78]
B=a.updateHolder(c[53],B)
D=c[209]
K=c[72]
V=c[207]
B.DL.prototype={
gao(d){return this.a.a}}
B.b4T.prototype={
gq5(){return C.e.cP(this.b,0,new B.b4U())},
gaBS(){var x=this.a
return x===0?0:C.l.ah(this.gq5()/x,0,1)}}
B.zV.prototype={
gbzZ(){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.V(new A.a7(x,new B.b6x(),w),w.i("A.E"))
return x},
gbAj(d){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.V(new A.a7(x,new B.b6y(),w),w.i("A.E"))
return x},
ax3(d,e){var x=e==null?this.a:e
return new B.zV(x,d==null?this.b:d)},
il(d){return this.ax3(null,d)},
awM(d){return this.ax3(d,null)}}
B.DV.prototype={
d0(){var x=y.T,w=this.x=A.eV(this).F(A.cB($.cs(),new B.b6u(),y.v,x),x)
if(w!=null)A.jI(new B.b6v(this,w),y.H)
return D.aAm},
bY(d,e){return this.bxo(0,e)},
bxo(d,e){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$bY=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sZ(0,v.gZ(0).il(!0))
u=$.P().b
u===$&&A.b()
t=B
s=!1
r=J
x=2
return A.d(u.R("expenses").ct(0).V("wedding_id",e).cG(0,"created_at",!0),$async$bY)
case 2:v.sZ(0,new t.zV(s,r.dn(g,B.dM7(),y._).bt(0)))
return A.l(null,w)}})
return A.m($async$bY,w)},
VB(d){return this.bnh(d)},
bnh(d){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$VB=A.j(function(e,f){if(e===1)return A.k(f,w)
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
u.j(0,"due_date",t==null?null:C.e.gJ(t.cQ().split("T")))
if(d.w)u.j(0,"paid",!0)
x=2
return A.d(r.da(0,u).ct(0).e8(0),$async$VB)
case 2:s=f
r=v.gZ(0)
u=A.V(v.gZ(0).b,y._)
u.push(B.d0_(s))
v.sZ(0,r.awM(u))
return A.l(null,w)}})
return A.m($async$VB,w)},
Oz(d){return this.bCS(d)},
bCS(d){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p,o,n,m,l
var $async$Oz=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=C.e.lb(v.gZ(0).b,new B.b6w(d))
m=$.P().b
m===$&&A.b()
u=y.z
l=B
x=2
return A.d(m.R("expenses").bg(0,A.S(["paid",!n.w,"updated_at",new A.ab(Date.now(),0,!1).cQ()],u,u)).V("id",d).ct(0).e8(0),$async$Oz)
case 2:t=l.d0_(f)
u=v.gZ(0)
m=A.a([],y.r)
for(s=v.gZ(0).b,r=s.length,q=t.a,p=0;p<s.length;s.length===r||(0,A.I)(s),++p){o=s[p]
if(o.a===q)m.push(t)
else m.push(o)}v.sZ(0,u.awM(m))
return A.l(null,w)}})
return A.m($async$Oz,w)}}
B.MJ.prototype={}
B.a8o.prototype={
gao(d){return this.a}}
B.acn.prototype={
I(){return"_BudgetFilter."+this.b}}
B.De.prototype={
P(){return new B.aco(D.Jd)}}
B.aco.prototype={
TJ(d){return this.bd4(d)},
bd4(d){var x=0,w=A.n(y.H),v,u=this,t,s,r
var $async$TJ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(d==null){u.p(new B.bM4(u))
x=1
break}u.p(new B.bM5(u))
t=u.gS()
s=$.cs()
r=t.a_(0,s,y.v).b
x=d!==(r==null?null:r.a)?3:4
break
case 3:x=5
return A.d(t.a_(0,s.gb1(),y.Z).ak(0,d),$async$TJ)
case 5:case 4:case 1:return A.l(v,w)}})
return A.m($async$TJ,w)},
ae(){this.ar()
A.jI(new B.bMm(this),y.H)},
Qa(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$Qa=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:o=u.gS()
n=$.amE()
m=y.h
l=o.a_(0,n.gb1(),m).x
if(l==null){x=1
break}t=o.a_(0,$.CQ(),y.b).b
s=t==null?null:t.b
r=C.e.cP(o.a_(0,n,y.g).b,0,new B.bM0())
t=o.a_(0,$.cs(),y.v).b
q=t==null?null:t.gcO()
t=u.c
t.toString
x=3
return A.d(A.bQ(null,new B.bM1(q,s,new B.bM2(),r),!1,t,!0,!0,null,y.B),$async$Qa)
case 3:p=e
if(p==null){x=1
break}o=o.a_(0,n.gb1(),m)
n=p.a
m=p.b
t=p.c
o.VB(new G.i6("",l,n,null,p.d,m,t,p.e))
case 1:return A.l(v,w)}})
return A.m($async$Qa,w)},
t(a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="pagamento",a0="pagamentos",a1=f.gS(),a2=a1.F($.CQ(),y.b),a3=a1.F($.Id(),y.d),a4=a1.F($.amE(),y.g),a5=a2.b,a6=a5==null?e:B.dLg(a5,a3.b)
a5=A.iR(a1.F($.iO(),y.u),y.R)
x=a5==null?e:a5.b.a
if(x==null)x=C.im
a5=y.T
w=a1.F(A.cB($.cs(),new B.bMa(),y.v,a5),a5)
if(f.y){a1=f.gapz()
return A.cN(e,C.cQ,A.nR(C.f4,40,A.a([C.fJ,D.aI3,K.cXw(a1,e),new B.aDl(x,a1,e)],y.p),e,!0,!1),!0,e)}v=J.dQ(x,new B.bMb(w))
a1=a1.F($.rK(),y.l)
u=a1.gv(a1)
t=new B.bMk(u==null?C.eW:u)
a1=y._
a5=A.V(a4.gbzZ(),a1)
for(s=v.a,r=J.c5(s),q=r.gW(s),p=v.b,o=v.$ti.i("fl<1>"),n=new A.fl(q,p,o);n.q();){m=q.gD(q)
l=m.CW
if(l>0)a5.push(new G.i6("booking:"+m.a+":paid",m.b,"Pago, "+m.c,e,e,t.$2(l,m.w),e,!0))}q=A.V(a4.gbAj(0),a1)
for(s=r.gW(s),o=new A.fl(s,p,o),p=y.r;o.q();){r=s.gD(s)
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
n.push(new G.i6("booking:"+l+":pay:"+m,k,"Restante, "+j,e,e,t.$2(i,r.w),r.ay,!1))}C.e.n(q,n)}switch(f.w.a){case 0:a1=A.V(B.ddZ(q),a1)
C.e.n(a1,a5)
break
case 1:a1=a5
break
case 2:a1=B.ddZ(q)
break
default:a1=e}h=C.e.cP(q,0,new B.bMc())
s=a6==null
if(s)g=D.bzW
else{r=a6.b
p=A.a8(r).i("a7<1>")
g=A.V(new A.a7(r,new B.bMd(),p),p.i("A.E"))}if(s)a1=D.bYS
else{s=f.gaRF()
r=y.p
p=A.a([new A.pv(A.a([new A.qN(s,"Nova despesa",e)],r),e),D.aI9,K.cXw(f.gapz(),w),new B.aQL(a6,new B.bMe(f,a6),e)],r)
if(a6.a>0||a5.length!==0||q.length!==0){o=A.aK(a6.gq5(),!1)
n=a5.length
m=n===1?d:a0
l=A.aK(h,!1)
k=q.length
j=k===1?d:a0
p.push(new A.c6("N\xfameros",e,A.a([new A.E8(A.a([new A.lc("Gasto",o,""+n+" "+m,e),new A.lc("Por pagar",l,""+k+" "+j,e)],y.Q),e)],r),16,e))}o=A.a([],r)
n=a5.length
if(n!==0||q.length!==0){m=q.length
l=f.w
C.e.n(o,A.a([new O.n2(A.a([new A.eB("Todos",l===D.Jd,n+m,new B.bMf(f),e),new A.eB("Pendentes",l===D.ac_,m,new B.bMg(f),e),new A.eB("Pagos",l===D.abZ,n,new B.bMh(f),e)],y.F),4,!0,e),C.aw],r))}o.push(new B.aHh(a1,s,a5.length===0&&q.length===0,e))
p.push(new A.c6("Pagamentos",e,o,16,e))
a1=A.a([new A.fK(g.length===0?"Aparecem sozinhas quando reservares parceiros ou juntares despesas.":"Aparecem sozinhas com as reservas e as despesas. Toca numa para lhe p\xf4r um teto.",0,e)],r)
if(g.length!==0)a1.push(new B.aED(g,f.x,new B.bMi(f),e))
p.push(new A.c6("Categorias",e,a1,16,e))
p.push(new A.c6("Exportar",e,A.a([new F.DW("Gastos e parceiros",!1,new B.bMj(f),e)],r),16,e))
a1=A.nR(C.f4,40,p,e,!0,!1)}return A.cN(e,C.cQ,a1,!0,e)},
Ip(d){return this.aYG(d)},
aYG(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Ip=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.c
p.toString
x=3
return A.d(B.aVa(p,d===0?"Teto do or\xe7amento":"Mudar o teto",d),$async$Ip)
case 3:r=f
if(r==null){x=1
break}u=5
x=8
return A.d(s.gS().a_(0,$.CQ().gb1(),y.x).a_h(r),$async$Ip)
case 8:u=2
x=7
break
case 5:u=4
o=t.pop()
p=s.c
if(p!=null)p.O(y.q).f.a3(H.I2)
x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Ip,w)}}
B.aQL.prototype={
t(d){var x,w,v,u,t=this.c,s=t.a
if(s<=0){t=t.gq5()>0?"Gastos "+A.aK(t.gq5(),!1)+", diz quanto querem gastar":"Diz quanto querem gastar e v\xeas quanto falta."
return A.xO(new A.hi("Definir o teto",this.d,!1,null),t,"Teto do or\xe7amento",C.io,0,"por definir","\u2014")}x=C.l.aO(t.gaBS()*100)
w=s-t.gq5()<0?"Acima do teto":"Ainda tens"
v=A.aK(Math.abs(s-t.gq5()),!1)
s=A.aK(s,!1)
u=t.gaBS()
return A.aM(A.xO(H.a1U,"Gastos "+A.aK(t.gq5(),!1)+", "+x+"% do teto",w,C.io,u,"de "+s,v),this.d,"Mudar o teto do or\xe7amento")}}
B.aED.prototype={
t(d){var x,w,v=this,u=v.d,t=u||v.c.length<=5,s=v.c,r=t?s:A.dh(s,0,A.eg(5,"count",y.S),A.a8(s).c).bt(0),q=y.p,p=A.a([],q)
for(x=r.length,w=0;w<r.length;r.length===x||(0,A.I)(r),++w)p.push(new B.aEE(r[w],null))
q=A.a([A.eR(p,0)],q)
p=s.length
if(p>5){u=u?"Ver menos":"Ver todas ("+p+")"
q.push(new A.hi(u,v.e,!0,null))}return A.x(q,C.E,C.h,C.k)}}
B.aEE.prototype={
b7(d,e){var x,w,v,u,t,s,r,q,p=null,o=this.e.a,n=o.d,m=y.T,l=e.F(A.cB($.cs(),new B.bOw(),y.v,m),m)
if(l==null)x=C.rc
else{m=e.F($.d2V().$1(l),y.y)
m=m.gv(m)
x=m==null?C.rc:m}m=A.a([],y.s)
for(w=B.dj7(o.c),v=w.length,u=J.a6(x),t=0;t<v;++t){s=u.h(x,w[t])
if(s!=null)C.e.n(m,s)}w=n===0
r=w?0:o.b/n
v=new B.bOy(this,d)
if(w)return A.k1(!1,!1,p,v,A.aK(o.b,!1)+" gastos, sem teto",o.a,new A.kP("P\xf4r teto",new B.bOx(this,d,e),!0,p))
w=A.aK(o.b,!1)
u=A.aK(n,!1)
s=y.p
q=A.a([A.aF(new A.a4J(r,6,p),p,92)],s)
if(m.length!==0)C.e.n(q,A.a([C.aD,new B.ao8(m,p)],s))
return A.k1(!1,!1,p,v,w+" de "+u,o.a,A.x(q,C.dW,C.h,C.J))}}
B.aEa.prototype={
t(d){var x,w,v=null,u=$.ay,t=$.fd.c3(0.55),s=A.a5(18),r=A.a5(12),q=this.c,p=q.e
r=A.hV(r,A.aF(p==null?A.jY(A.aY(C.j0,u,v,v,v),C.t,!0):A.nO(p,144,new B.bLp(u),!1,C.bp,A.wB(),!1,v,v,v),48,48),C.bi)
p=A.h(q.b,1,C.V,v,v,D.c4M,v,v)
x=A.aY(C.he,u,v,v,14)
w=q.d
q=w>0?q.gPI()+", "+A.aK(w,!1):q.gPI()
w=y.p
return new A.Q(C.e8,A.aM(A.y(v,A.K(A.a([r,C.ah,A.a2(A.x(A.a([p,C.jn,A.K(A.a([x,C.dy,new A.d4(1,C.b5,A.h(q,1,C.V,v,v,A.aH(v,v,u,v,v,v,v,v,v,v,v,13,v,v,C.bl,v,v,!0,v,v,v,v,v,v,v,v),v,v),v)],w),C.u,C.h,C.k,0,v)],w),C.G,C.h,C.k),1),A.aY(C.fH,u,v,v,v)],w),C.u,C.h,C.k,0,v),C.r,v,v,new A.R(t,v,v,s,v,v,C.z),v,v,v,C.eD,v,v,v),new B.bLq(d),v),v)}}
B.aHh.prototype={
b7(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.e
if(h.length===0)return this.r?A.K4(A.a([new A.hi("+ Nova despesa",this.f,!0,i)],y.p),C.eE,"Aparecem aqui os das reservas e os que juntares \xe0 m\xe3o.","Ainda sem pagamentos"):D.aBL
x=new B.bYs(e,d)
w=y.p
v=A.a([],w)
for(u=h.length,t=0;t<h.length;h.length===u||(0,A.I)(h),++t){s=h[t]
r=s.a
q=C.f.cF(r,":pay:")
r=C.f.b2(r,"booking:")
if(r&&!s.w&&q>0){r=s.c
p=B.ddN(r)
o=B.ddN(r)
n=A.rH(r," \xb7 ",0)?C.f.cF(r," \xb7 "):C.f.cF(r,", ")
r=n<0?r:C.f.ab(r,0,n)
m=A.aK(s.f,!1)
l=s.r
k=l==null?"":", at\xe9 "+B.des(l)
v.push(new A.xv(new A.cm(p,44,i,!1,!0,i),o,r+" "+m+k,"Pagar",new B.bYo(d,e,s,q),A.I7(l)===C.fw,i))
continue}p=r?new B.bYp(d):new B.bYq(x,s)
v.push(new B.Y6(s,p,r||s.w?i:new B.bYr(x,s),i))}h=A.a([],w)
for(j=0;j<v.length;++j){u=A.a([],w)
if(j>0&&v[j] instanceof B.Y6&&v[j-1] instanceof B.Y6)u.push(C.iT)
u.push(v[j])
C.e.n(h,u)}h.push(D.aBr)
return A.x(h,C.E,C.h,C.k)}}
B.Y6.prototype={
t(d){var x=this.c,w=x.r,v=A.a([A.aK(x.f,!1)],y.s),u=x.w
if(!u&&w!=null)v.push("at\xe9 "+B.des(w))
v=C.e.a2(v,", ")
if(u)u=D.aHP
else{u=this.e
u=u!=null?new A.kP("Marcar pago",u,!0,null):D.aHW}return A.k1(!1,!1,null,this.d,v,x.c,u)}}
B.aDg.prototype={}
B.Of.prototype={
P(){var x=$.aa()
return new B.ac2(new A.aI(C.ap,x),new A.aI(C.ap,x))}}
B.ac2.prototype={
ae(){var x=this
x.ar()
x.d.am(0,new B.bJ5(x))
x.e.am(0,new B.bJ6(x))},
m(){var x=this.d,w=$.aa()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a7()},
gahL(){var x=C.f.B(this.e.a.a)
x=A.aZ(x," ","")
return A.f4(A.aZ(x,",","."))},
aSS(){var x,w,v,u,t=this,s=t.gahL()
t.p(new B.bIU(t))
x=C.f.B(t.d.a.a)
if(x.length===0||s==null||s<=0)return
w=t.c
w.toString
w=A.ap(w,!1)
v=t.w
u=v?null:t.f
w.ap(new B.aDg(x,s,u,t.r,v))},
asi(d,e,f,g,h){var x=null,w=h?C.h0:x,v=y.p,u=A.a2(A.x(A.a([A.h(d,x,x,x,x,C.a6,x,x),C.aN,A.h(e,x,x,x,x,C.L,x,x)],v),C.G,C.h,C.k),1),t=f?C.a4:x,s=f?x:A.aV(L.kA,1.5),r=f?C.o6:x
return A.bl(x,!0,x,A.d5(C.bB,A.y(x,A.K(A.a([u,A.y(x,r,C.r,x,x,new A.R(t,x,s,x,x,x,C.aq),x,24,x,x,x,x,24)],v),C.u,C.h,C.k,0,x),C.r,x,C.cK,new A.R(x,x,w,x,x,x,C.z),x,x,x,C.fD,x,x,x),C.a1,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,!1,C.b_),!1,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,C.a5,x)},
bjA(d,e,f,g){return this.asi(d,e,f,g,!0)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.gahL()
if(i==null)i=0
x=k.a
w=x.d
v=w==null?j:w-x.e-i
x=k.d
u=C.f.B(x.a.a).length!==0&&i>0
w=new B.bJ2()
t=y.w
s=A.aS(d,j,t).w
r=y.p
q=A.a([D.c92],r)
q.push(A.h(k.a.c,j,j,j,j,C.L,j,j))
q=A.K(A.a([A.a2(A.x(q,C.G,C.h,C.k),1),C.a7],r),C.u,C.h,C.k,0,j)
p=A.a5(22)
o=A.aV(C.y,1.5)
n=A.a([D.ca5,A.K(A.a([new B.atE(A.cr(j,C.aa,!1,j,!0,C.x,j,A.cv(),k.e,j,j,j,j,j,2,D.aFU,C.a1,!0,j,!0,j,!1,j,C.aC,j,j,j,j,C.hs,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.al,j,j,j,j,j,j,j,j,j,j,j,D.aaJ,!0,C.dA,j,C.b4,j,j,j,j),j),C.be,D.c9u],r),C.el,C.bV,C.k,0,C.aK)],r)
if(v!=null){m=v>=0
l=m?"Ainda tens "+B.d_6(v)+" no teto":"Passa o teto em "+B.d_6(-v)
n.push(A.h(l,j,j,j,j,A.aH(j,j,m?C.Y:C.bT,j,j,j,j,j,j,j,j,13,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j))}if(k.x&&i<=0)n.push(D.c8J)
p=A.y(j,A.x(n,C.u,C.h,C.k),C.r,j,j,new A.R(C.t,j,o,p,j,j,C.z),j,j,j,C.bw,j,j,j)
o=A.h("O QU\xca",j,j,j,j,C.aH,j,j)
n=A.a5(26)
m=k.x&&C.f.B(x.a.a).length===0?A.aV(C.bT,1.5):j
n=A.a([p,C.a_,new A.Q(C.e8,o,j),A.y(C.bk,A.cr(j,C.aa,!1,j,!0,C.x,j,A.cv(),x,j,j,j,j,j,2,D.aFx,C.a1,!0,j,!0,j,!1,j,C.aC,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.al,j,j,j,j,j,j,j,j,j,j,j,C.ee,!0,C.ay,j,C.fV,j,j,j,j),C.r,j,j,new A.R(C.an,j,m,n,j,j,C.z),j,52,j,C.fe,j,j,j)],r)
if(k.x&&C.f.B(x.a.a).length===0)n.push(D.bLY)
n.push(C.a_)
n.push(new U.a1S(k.r,new B.bIZ(k),j))
n.push(C.a_)
n.push(new A.Q(C.e8,A.h("ESTADO",j,j,j,j,C.aH,j,j),j))
x=A.a5(22)
p=k.w
o=!p
o=A.a([k.bjA("Por pagar","Fica em \xabPor pagar\xbb at\xe9 marcares como pago.",o,new B.bJ_(k)),k.asi("J\xe1 est\xe1 pago","Conta logo no \xabGasto\xbb.",p,new B.bJ0(k),o)],r)
if(!k.w){p=k.f
if(p==null)w="Opcional"
else{p=A.p(w.$1(A.av(p)))
m=k.f
m.toString
m=A.p(w.$1(A.ao(m)))
w=k.f
w.toString
w=p+"/"+m+"/"+A.az(w)}o.push(A.bl(j,!0,j,A.d5(C.bB,A.aF(A.K(A.a([D.aA4,A.h(w,j,j,j,j,C.c_,j,j),C.dy,C.ii],r),C.u,C.h,C.k,0,j),56,j),C.a1,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new B.bJ1(k,d),j,j,j,j,j,j,!1,C.b_),!1,j,j,j,!1,j,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,C.a5,j))}n.push(A.y(j,A.x(o,C.u,C.h,C.k),C.r,j,j,new A.R(C.an,j,j,x,j,j,C.z),j,j,j,C.cM,j,j,j))
n.push(C.a_)
n.push(D.ceG)
x=A.dW(A.x(n,C.E,C.h,C.k),C.x,j,C.dY,j,C.av)
t=A.aS(d,C.b3,t).w
w=A.cc(u?C.a4:C.a4.c3(0.35),j,j,C.t,j,j,C.ad,j,j,C.eM)
return new A.Q(new A.a0(0,0,0,s.f.d),A.x(A.a([new A.Q(M.kE,q,j),new A.d4(1,C.b5,x,j),new A.Q(new A.a0(20,16,20,20+t.r.d),A.aF(new A.am(A.bF(A.h(u?"Guardar, "+B.d_6(i):"Guardar",j,j,j,j,j,j,j),k.gaSR(),w),j),52,j),j)],r),C.E,C.h,C.J),j)}}
B.XK.prototype={
b7(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=e.F($.CQ(),y.b).b
if(j==null)x=k
else{j=j.c
j=A.f2(new A.a7(j,new B.bOA(l),A.a8(j).i("a7<1>")))
x=j}if(x==null)x=l.e
j=e.F($.amE(),y.g).b
w=A.a8(j).i("a7<1>")
v=A.V(new A.a7(j,new B.bOB(l),w),w.i("A.E"))
C.e.cu(v,new B.bOC())
j=y.T
u=e.F(A.cB($.cs(),new B.bOD(),y.v,j),j)
t=B.dj7(l.e.c)
if(u==null)s=I.Fy
else{j=e.F($.aX8().$1(u),y.k)
j=j.gv(j)
if(j==null)j=I.Fy
j=J.dQ(j,new B.bOE(t))
s=A.V(j,j.$ti.i("A.E"))}j=A.aS(d,k,y.w).w
w=A.h(x.a,k,k,k,k,A.aB(d).ok.r,k,k)
r=A.a2(new B.aiI("Gasto",A.aK(x.b,!1),k),1)
q=x.d
p=y.p
q=A.a([C.a7,C.a_,w,C.aE,A.K(A.a([r,C.af,A.a2(A.aM(new B.aiI("Teto, tocar para mudar",q===0?"Definir":A.aK(q,!1),k),new B.bOF(d,e,x),k),1)],p),C.u,C.h,C.k,0,k)],p)
if(s.length!==0){w=A.a([C.bq,A.h("Contratado na app",k,k,k,k,A.aB(d).ok.w,k,k),C.M],p)
for(r=s.length,o=0;o<s.length;s.length===r||(0,A.I)(s),++o)w.push(new B.aEa(s[o],k))
C.e.n(q,w)}q.push(C.bq)
q.push(A.h("Despesas",k,k,k,k,A.aB(d).ok.w,k,k))
q.push(C.M)
w=v.length
if(w===0)q.push(D.bLc)
else for(o=0;o<v.length;v.length===w||(0,A.I)(v),++o){n=v[o]
r=A.h(n.c,k,k,k,k,C.fX,k,k)
m=n.r
m=m==null?k:A.h("At\xe9 "+C.f.aP(C.j.k(A.av(m)),2,"0")+"/"+C.f.aP(C.j.k(A.ao(m)),2,"0")+"/"+A.az(m),k,k,k,k,k,k,k)
q.push(A.jq(!1,C.Z,k,k,!0,k,k,k,!0,k,k,k,k,k,k,k,!1,k,k,k,k,k,m,k,r,k,A.K(A.a([A.h(A.aK(n.f,!1),k,k,k,k,D.c6U,k,k),C.ab,new Q.Dp(n.w,new B.bOG(e,n),k,$.ay,k,k,!1,k,k,k,k,!1,k,k,!1,k,R.Jf,k)],p),C.u,C.h,C.J,0,k),k))}return A.bG(!0,new A.dZ(new A.aP(0,1/0,0,j.a.b*0.8),A.d3(q,k,N.D2,k,k,!1,!0),k),k,C.Z,!0)}}
B.aiI.prototype={
t(d){var x=null,w=A.a5(16)
return A.y(x,A.x(A.a([A.h(this.c,x,x,x,x,C.bm,x,x),C.aw,A.h(this.d,x,x,x,x,P.aav,x,x)],y.p),C.G,C.h,C.k),C.r,x,x,new A.R(C.an,x,x,w,x,x,C.z),x,x,x,C.cW,x,x,x)}}
B.aDl.prototype={
b7(d,e){var x,w=y.t,v=e.F(A.cB($.cs(),new B.bK1(),y.v,w),w),u=e.F($.d2U(),y.o)
w=e.F($.rK(),y.l)
x=w.gv(w)
return A.hB(u,new B.bK2(this,new B.bK7(x==null?C.eW:x),v),new B.bK3(e),new B.bK4(),!1,!0,!1)}}
B.ao8.prototype={
t(d){var x,w,v,u,t,s,r,q,p=null,o=$.ay,n=y.p,m=A.a([],n)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=$.fd
s=new A.b8(999,999)
r=new A.ba(o.c3(0.25),1,C.ag,-1)
q=A.aY(C.he,o,p,p,13)
t=A.y(p,A.K(A.a([q,C.rU,new A.d4(1,C.b5,A.h(u,1,C.V,p,p,new A.O(!0,o,p,p,p,p,14,C.dv,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p),p),A.aY(C.fH,o,p,p,16)],n),C.u,C.h,C.J,0,p),C.r,p,D.afP,new A.R(t,p,new A.dw(r,r,r,r),new A.cI(s,s,s,s),p,p,C.z),p,p,p,D.auA,p,p,p)
m.push(new A.k7(new A.oJ(p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,"Contratado na app: "+u+". Abrir reservas",p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.a5,p,p,p,p),!1,!1,p,!1,!1,new A.ie(t,new B.aZS(d),p,p),p))}return A.eq(C.bn,m,C.r,C.bt,6,6)}}
B.a8a.prototype={
saKs(d){return},
saKr(d){return},
cc(d){return this.aX(C.ca,d,this.gc7())},
c0(d){var x=this.U$
if(x==null)return 0
return B.btz(x.aX(C.ca,d,x.gc7()),this.T)},
cb(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aX(C.ca,1/0,w.gc7())
x=w.U$
return B.btz(x.aX(C.dG,d,x.gd1()),w.aC)},
ca(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aX(C.ca,1/0,w.gc7())
x=w.U$
return B.btz(x.aX(C.cV,d,x.gcN()),w.aC)},
HY(d,e){var x=e.a>=e.b?null:B.btz(d.aX(C.ca,e.d,d.gc7()),this.T)
return e.GG(null,x)},
wU(d,e){var x=this.U$
return x==null?new A.ag(A.ak(0,d.a,d.b),A.ak(0,d.c,d.d)):e.$2(x,this.HY(x,d))},
dL(d){return this.wU(d,A.lx())},
eN(d,e){var x=this.U$
return x==null?null:x.hl(this.HY(x,d),e)},
cm(){this.fy=this.wU(y.f.a(A.ai.prototype.gaM.call(this)),A.uB())}}
B.atE.prototype={
br(d){var x=null,w=new B.a8a(x,x,x,new A.c9(),A.bd(y.j))
w.bq()
w.sbN(x)
return w},
bB(d,e){e.saKs(null)
e.saKr(null)}}
var z=a.updateTypes(["B(i6)","T(T)","T(T,i6)","v(i6,i6)","T(T,DL)","zV()","D<~>(c?)","D<~>()","Of(M)","B(DL)","D<lV>()","XK(M)","~(i6)","~()","B(nz)","B(rO)","i6(a4<c,@>)","DV()"])
B.cId.prototype={
$1(d){return this.aFf(d)},
aFf(a1){var x=0,w=A.n(y.m),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$1=A.j(function(a2,a3){if(a2===1)return A.k(a3,w)
for(;;)switch(x){case 0:A.w_(a1)
u=y.t
t=a1.F(A.cB($.cs(),new B.cI9(),y.v,u),u)
u=J.a6(t)
if(u.gY(t)){v=D.bzX
x=1
break}s=A.a([],y.s)
for(r=u.gW(t);r.q();)s.push(r.gD(r).a)
r=$.P()
q=r.b
q===$&&A.b()
p=y.G
o=q.R("budgets").ak(0,"wedding_id, total").dC("wedding_id",s).b6(new B.cIa(),p)
n=r.b.R("budget_categories").ak(0,"wedding_id, amount").dC("wedding_id",s).b6(new B.cIb(),p)
m=r.b.R("expenses").ak(0,"wedding_id, amount, paid").dC("wedding_id",s).b6(new B.cIc(),p)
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
j=A.aD(i.h(j,"amount"))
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
p=A.aD(l.h(p,"amount"))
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
s.push(new A.aNW([p,l,q,k==null?0:k]))}v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1289}
B.cI9.prototype={
$1(d){return d.c},
$S:153}
B.cIa.prototype={
$1(d){return d},
$S:42}
B.cIb.prototype={
$1(d){return d},
$S:42}
B.cIc.prototype={
$1(d){return d},
$S:42}
B.b4U.prototype={
$2(d,e){return d+e.a.b},
$S:z+4}
B.b6x.prototype={
$1(d){return d.w},
$S:z+0}
B.b6y.prototype={
$1(d){return!d.w},
$S:z+0}
B.b6u.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.b6v.prototype={
$0(){return this.a.bY(0,this.b)},
$S:1}
B.b6w.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.bM4.prototype={
$0(){return this.a.y=!0},
$S:0}
B.bM5.prototype={
$0(){return this.a.y=!1},
$S:0}
B.bMm.prototype={
$0(){return this.a.gS().a_(0,$.CQ().gb1(),y.x).Zx(0).eb(new B.bMl())},
$S:1}
B.bMl.prototype={
$1(d){},
$S:14}
B.bM0.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bM2.prototype={
$1(d){return A.CM(C.l.a9(d,0),A.aT("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bM3(),null)+" \u20ac"},
$S:111}
B.bM3.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:45}
B.bM1.prototype={
$1(d){var x,w=this,v=A.a([],y.s),u=w.a
if(u!=null)v.push(u)
u=w.b
x=u!=null
if(x&&u>0)v.push("teto de "+A.p(w.c.$1(u)))
v=C.e.a2(v,", ")
u=x&&u>0?u:null
return new B.Of(v,u,w.d,null)},
$S:z+8}
B.bMa.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.bMb.prototype={
$1(d){return d.x!==C.dJ&&d.b===this.a},
$S:64}
B.bMk.prototype={
$2(d,e){return A.jh(d,this.a.jK(e))},
$1(d){return this.$2(d,null)},
$S:1292}
B.bMc.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bMd.prototype={
$1(d){var x=d.a
return x.b>0||x.d>0},
$S:z+9}
B.bMe.prototype={
$0(){return this.a.Ip(this.b.a)},
$S:0}
B.bMf.prototype={
$0(){var x=this.a
return x.p(new B.bM9(x))},
$S:0}
B.bM9.prototype={
$0(){return this.a.w=D.Jd},
$S:0}
B.bMg.prototype={
$0(){var x=this.a
return x.p(new B.bM8(x))},
$S:0}
B.bM8.prototype={
$0(){return this.a.w=D.ac_},
$S:0}
B.bMh.prototype={
$0(){var x=this.a
return x.p(new B.bM7(x))},
$S:0}
B.bM7.prototype={
$0(){return this.a.w=D.abZ},
$S:0}
B.bMi.prototype={
$0(){var x=this.a
return x.p(new B.bM6(x))},
$S:0}
B.bM6.prototype={
$0(){var x=this.a
return x.x=!x.x},
$S:0}
B.bMj.prototype={
$0(){return B.CF(this.a.gS().a_(0,$.cs(),y.v).b.a)},
$S:z+10}
B.cEr.prototype={
$1(d){var x=null,w=this.b
return new A.f1(A.h(this.a,x,x,x,x,x,x,x),A.cr(x,C.aa,!0,x,!0,C.x,x,A.cv(),w,x,x,x,x,x,2,D.aG7,C.a1,!0,x,!0,x,!1,x,C.aC,x,x,x,x,C.hs,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.al,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.ay,x,C.b4,x,x,x,x),A.a([new A.am(A.cT(C.d0,x,x,new B.cEp(d),x,x),x),new A.am(A.bF(C.dD,new B.cEq(d,w),x),x)],y.p),x)},
$S:19}
B.cEp.prototype={
$0(){return A.ap(this.a,!1).bA()},
$S:0}
B.cEq.prototype={
$0(){var x=A.ap(this.a,!1),w=C.f.B(this.b.a.a)
w=A.aZ(w," ","")
return x.ap(A.f4(A.aZ(w,",",".")))},
$S:0}
B.cEB.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.br(2100,1,1,0,0)
x=e.r
return w.by(0,x==null?A.br(2100,1,1,0,0):x)},
$S:z+3}
B.bOw.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.bOy.prototype={
$0(){return A.bQ(null,new B.bOz(this.a),!1,this.b,!0,!0,null,y.H)},
$S:0}
B.bOz.prototype={
$1(d){return new B.XK(this.a.e.a,null)},
$S:z+11}
B.bOx.prototype={
$0(){return B.all(this.b,this.c,this.a.e.a.a,0)},
$S:0}
B.bLq.prototype={
$0(){var x=this.a
A.ap(x,!1).bA()
A.ae(x).ag("/bookings",null,y.X)},
$S:0}
B.bLp.prototype={
$3(d,e,f){return A.jY(A.aY(C.j0,this.a,null,null,null),C.t,!0)},
$S:84}
B.bYs.prototype={
$1(d){var x,w,v=null
this.a.a_(0,$.amE().gb1(),y.h).Oz(d.a)
x=this.b.O(y.q).f
w='"'+d.c
x.a3(A.c8(v,v,v,v,v,C.x,v,A.h(d.w?w+'" marcada como por pagar.':w+'" marcada como paga.',v,v,v,v,v,v,v),v,C.T,v,v,v,v,v,v,v,v,v,v))},
$S:z+12}
B.bYo.prototype={
$0(){var x=this
return A.rF(x.a,x.b,C.f.bD(x.c.a,x.d+5),null,null,null)},
$S:0}
B.bYp.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0}
B.bYq.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bYr.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bJ5.prototype={
$0(){return this.a.p(new B.bJ4())},
$S:0}
B.bJ4.prototype={
$0(){},
$S:0}
B.bJ6.prototype={
$0(){return this.a.p(new B.bJ3())},
$S:0}
B.bJ3.prototype={
$0(){},
$S:0}
B.bIT.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:45}
B.bIU.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bJ2.prototype={
$1(d){return C.f.aP(C.j.k(d),2,"0")},
$S:33}
B.bIZ.prototype={
$1(d){var x=this.a
return x.p(new B.bIY(x,d))},
$S:106}
B.bIY.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.bJ_.prototype={
$0(){var x=this.a
return x.p(new B.bIX(x))},
$S:0}
B.bIX.prototype={
$0(){return this.a.w=!1},
$S:0}
B.bJ0.prototype={
$0(){var x=this.a
return x.p(new B.bIW(x))},
$S:0}
B.bIW.prototype={
$0(){return this.a.w=!0},
$S:0}
B.bJ1.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=new A.ab(Date.now(),0,!1)
s=v.a
r=s.f
if(r==null)r=t
x=2
return A.d(S.aWh(v.b,A.br(A.az(t)-1,1,1,0,0),r,A.br(A.az(t)+5,12,31,0,0),"Data do pagamento"),$async$$0)
case 2:u=e
if(u!=null&&s.c!=null)s.p(new B.bIV(s,u))
return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
B.bIV.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.bOA.prototype={
$1(d){return d.a===this.a.e.a},
$S:z+14}
B.bOB.prototype={
$1(d){return d.d==this.a.e.c},
$S:z+0}
B.bOC.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.br(2100,1,1,0,0)
x=e.r
return w.by(0,x==null?A.br(2100,1,1,0,0):x)},
$S:z+3}
B.bOD.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.bOE.prototype={
$1(d){return C.e.u(this.a,d.a)},
$S:z+15}
B.bOF.prototype={
$0(){var x=this.c
return B.all(this.a,this.b,x.a,x.d)},
$S:0}
B.bOG.prototype={
$1(d){return this.a.a_(0,$.amE().gb1(),y.h).Oz(this.b.a)},
$S:130}
B.bK1.prototype={
$1(d){return d.c},
$S:153}
B.bK7.prototype={
$2(d,e){return A.jh(d,this.a.jK(e))},
$S:43}
B.bK4.prototype={
$0(){return V.a1V},
$S:85}
B.bK3.prototype={
$2(d,e){return A.K4(A.a([new A.hi("Tentar outra vez",new B.bJV(this.a),!1,null)],y.p),C.eE,"Verifica a liga\xe7\xe3o e tenta outra vez.","N\xe3o foi poss\xedvel carregar")},
$S:1293}
B.bJV.prototype={
$0(){return this.a.aj($.d2U())},
$S:0}
B.bK2.prototype={
$1(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="em todos os eventos",g=this.a,f=new B.bK5(g),e=new B.bK6(g,this.b),d=J.c5(a4),a0=d.cP(a4,0,new B.bJW()),a1=d.cP(a4,0,new B.bJX(f)),a2=d.cP(a4,0,new B.bJY(e)),a3=y.N
a3=A.F(a3,a3)
for(x=J.an(this.c);x.q();){w=x.gD(x)
v=w.a
u=w.d
t=u==null||u.length===0
w=w.c
s=C.f.GM(t?w:w+" & "+u)
a3.j(0,v,s.length===0?s:s[0].toUpperCase()+C.f.bD(s,1))}x=A.aK(a1,!1)
w=a0>0
v=w?"de "+A.aK(a0,!1):"gastos"
u=w?C.l.ah(a1/a0,0,1):0
t=d.gA(a4)
r=d.gA(a4)===1?"evento":"eventos"
w=w?", "+C.l.aO(a1/a0*100)+"% dos tetos":""
x=A.xO(i,""+t+" "+r+w,"Todos os eventos",C.io,u,v,x)
v=y.p
u=A.a([new A.E8(A.a([new A.lc("Gasto",A.aK(a1,!1),h,i),new A.lc("Por pagar",A.aK(a2,!1),h,i)],y.Q),i)],v)
d=d.gA(a4)
w=A.a([],v)
for(t=A.dD(a4,0,y.A),r=J.an(t.a),q=t.b,t=new A.bu(r,q,A.u(t).i("bu<1>")),p=y.s;t.q();){o={}
n=t.c
n=n>=0?new A.W(q+n,r.gD(r)):A.aj(A.bK())
o.a=null
m=n.b
o.a=m
l=A.a([],v)
if(n.a>0)l.push(C.iT)
n=a3.h(0,m.a[0])
n=A.h(n==null?"Evento":n,1,C.V,i,i,C.a6,i,i)
k=o.a.a[2]
k=A.a([k>0?"Teto "+A.aK(k,!1):"Sem teto"],p)
j=o.a.a
if(j[3]+e.$1(j[0])>0){j=o.a.a
k.push("por pagar "+A.aK(j[3]+e.$1(j[0]),!1))}n=A.x(A.a([n,C.aN,A.h(C.e.a2(k,", "),i,i,i,i,C.L,i,i)],v),C.G,C.h,C.k)
k=o.a.a
l.push(new A.ie(A.y(i,A.K(A.a([new A.bI(1,C.as,n,i),C.af,A.h(A.aK(k[1]+f.$1(k[0]),!1),i,i,i,i,C.a6,i,i),C.be,C.ii],v),C.u,C.h,C.k,0,i),C.r,C.at,C.cK,i,i,i,i,C.cr,i,i,i),new B.bJZ(o,g),i,i))
C.e.n(w,l)}return A.x(A.a([x,new A.c6("N\xfameros",i,u,16,i),new A.c6("Por evento ("+d+")",i,w,16,i),D.aBt],v),C.E,C.h,C.k)},
$S:1294}
B.bK5.prototype={
$1(d){return J.dQ(this.a.e,new B.bJT(d)).cP(0,0,new B.bJU())},
$S:164}
B.bJT.prototype={
$1(d){return d.b===this.a&&d.x!==C.dJ},
$S:64}
B.bJU.prototype={
$2(d,e){return d+e.w},
$S:479}
B.bK6.prototype={
$1(d){return J.dQ(this.a.e,new B.bK_(d)).cP(0,0,new B.bK0(this.b))},
$S:164}
B.bK_.prototype={
$1(d){return d.b===this.a&&d.x!==C.dJ},
$S:64}
B.bK0.prototype={
$2(d,e){var x,w
if(e.y!=null){x=e.z
if(x==null)x=0
x=this.a.$2(x,e.w)}else x=0
if(e.at!=null){w=e.ax
if(w==null)w=0
w=this.a.$2(w,e.w)}else w=0
return d+x+w},
$S:479}
B.bJW.prototype={
$2(d,e){return d+e.a[2]},
$S:264}
B.bJX.prototype={
$2(d,e){var x=e.a
return d+x[1]+this.a.$1(x[0])},
$S:264}
B.bJY.prototype={
$2(d,e){var x=e.a
return d+x[3]+this.a.$1(x[0])},
$S:264}
B.bJZ.prototype={
$0(){return this.b.f.$1(this.a.a.a[0])},
$S:0}
B.aZS.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u,u=a._instance_1u
x(B,"dM7","d0_",16)
w(B,"dM6","dsP",17)
v(B.DV.prototype,"giH","d0",5)
var t
u(t=B.aco.prototype,"gapz","TJ",6)
v(t,"gaRF","Qa",7)
v(B.ac2.prototype,"gaSR","aSS",13)
u(t=B.a8a.prototype,"gcT","cc",1)
u(t,"gc7","c0",1)
u(t,"gd1","cb",1)
u(t,"gcN","ca",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.by,[B.cId,B.cI9,B.cIa,B.cIb,B.cIc,B.b6x,B.b6y,B.b6u,B.b6w,B.bMl,B.bM2,B.bM3,B.bM1,B.bMa,B.bMb,B.bMk,B.bMd,B.cEr,B.bOw,B.bOz,B.bLp,B.bYs,B.bIT,B.bJ2,B.bIZ,B.bOA,B.bOB,B.bOD,B.bOE,B.bOG,B.bK1,B.bK2,B.bK5,B.bJT,B.bK6,B.bK_])
x(A.N,[B.DL,B.b4T,B.zV,B.MJ,B.a8o,B.aDg])
x(A.cJ,[B.b4U,B.bM0,B.bMc,B.cEB,B.bOC,B.bK7,B.bK3,B.bJU,B.bK0,B.bJW,B.bJX,B.bJY])
w(B.DV,A.fu)
x(A.bR,[B.b6v,B.bM4,B.bM5,B.bMm,B.bMe,B.bMf,B.bM9,B.bMg,B.bM8,B.bMh,B.bM7,B.bMi,B.bM6,B.bMj,B.cEp,B.cEq,B.bOy,B.bOx,B.bLq,B.bYo,B.bYp,B.bYq,B.bYr,B.bJ5,B.bJ4,B.bJ6,B.bJ3,B.bIU,B.bIY,B.bJ_,B.bIX,B.bJ0,B.bIW,B.bJ1,B.bIV,B.bOF,B.bK4,B.bJV,B.bJZ,B.aZS])
w(B.acn,A.fm)
w(B.De,A.dH)
w(B.aco,A.dB)
x(A.G,[B.aQL,B.aED,B.aEa,B.Y6,B.aiI,B.ao8])
x(A.eQ,[B.aEE,B.aHh,B.XK,B.aDl])
w(B.Of,A.H)
w(B.ac2,A.a_)
w(B.a8a,A.Vx)
w(B.atE,A.ch)})()
A.bE(b.typeUniverse,JSON.parse('{"DV":{"fu":["zV"]},"Of":{"H":[],"e":[],"f":[]},"XK":{"H":[],"e":[],"f":[]},"De":{"H":[],"e":[],"f":[]},"aco":{"a_":["De"]},"aQL":{"G":[],"e":[],"f":[]},"aED":{"G":[],"e":[],"f":[]},"aEE":{"H":[],"e":[],"f":[]},"aEa":{"G":[],"e":[],"f":[]},"aHh":{"H":[],"e":[],"f":[]},"Y6":{"G":[],"e":[],"f":[]},"ac2":{"a_":["Of"]},"aiI":{"G":[],"e":[],"f":[]},"aDl":{"H":[],"e":[],"f":[]},"ao8":{"G":[],"e":[],"f":[]},"a8a":{"ah":[],"ce":["ah"],"ai":[],"f":[],"bw":[]},"atE":{"ch":[],"bv":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{l:x("ax<fr>"),k:x("ax<t<rO>>"),u:x("ax<t<fS>>"),o:x("ax<t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>>"),y:x("ax<a4<c,t<c>>>"),f:x("aP"),x:x("zA"),b:x("uV"),d:x("rT"),j:x("k_"),Z:x("mP"),v:x("ey"),_:x("i6"),h:x("DV"),g:x("zV"),D:x("r<DL>"),r:x("r<i6>"),Q:x("r<lc>"),F:x("r<eB>"),Y:x("r<a4<c,@>>"),n:x("r<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),E:x("r<a8o>"),c:x("r<MJ>"),s:x("r<c>"),p:x("r<e>"),R:x("t<fS>"),t:x("t<f8>"),G:x("t<a4<c,@>>"),m:x("t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),P:x("a4<c,@>"),w:x("dU"),A:x("+eventId,spentByHand,total,unpaidByHand(c,T,T,T)"),e:x("lV"),N:x("c"),B:x("aDg"),q:x("dk"),i:x("T"),z:x("@"),S:x("v"),X:x("N?"),T:x("c?"),I:x("T?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.afP=new A.aP(0,1/0,32,1/0)
D.auA=new A.a0(8,5,6,5)
D.cib=new A.E("Prazo",null,C.a6,null,null,null,null,null,null,null)
D.aA4=new A.bI(1,C.as,D.cib,null)
D.bzC=x([],y.r)
D.aAm=new B.zV(!1,D.bzC)
D.aBr=new A.fK("Os pagamentos que fazes por fora: \xabMarcar pago\xbb quando pagares.",10,null)
D.aBt=new A.fK("Toca num evento para ver os pagamentos e as categorias dele.",12,null)
D.aBL=new A.fK("Sem pagamentos nesta vista.",8,null)
D.aFx=new A.dI(null,null,null,null,null,null,null,null,null,null,"Ex.: vestido, convites, alian\xe7as",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aR,null,null,C.aR,C.aR,!0,null,null,null,null)
D.aFU=new A.dI(null,null,null,null,null,null,null,null,null,null,"0,00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aR,null,null,C.aR,C.aR,!0,null,null,null,null)
D.aG7=new A.dI(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"\u20ac",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aHP=new A.e_("Pago",C.cT,null)
D.aHW=new A.e_("Por pagar",C.ik,null)
D.aI3=new A.lh("Or\xe7amento","Todos os teus eventos",null)
D.aI9=new A.lh("Or\xe7amento",null,null)
D.byQ=x(["catering"],y.s)
D.bzW=x([],y.D)
D.bzX=x([],y.n)
D.bAk=x(["flowers_decor"],y.s)
D.bBP=x(["music_dj","bands_musicians"],y.s)
D.bCn=x(["photography"],y.s)
D.bDz=x(["venue"],y.s)
D.aFn=new A.xH("Ainda n\xe3o h\xe1 despesas nesta categoria.",C.lY,null)
D.bLc=new A.Q(C.fC,D.aFn,null)
D.cat=new A.E("A despesa precisa de um t\xedtulo",null,C.l9,null,null,null,null,null,null,null)
D.bLY=new A.Q(T.NR,D.cat,null)
D.bYS=new A.vW(!1,6,!0,null)
D.c4M=new A.O(!0,C.y,null,null,null,null,14,C.dv,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c6U=new A.O(!0,null,null,null,null,null,null,C.dv,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aaJ=new A.O(!0,C.y,null,null,null,null,40,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8J=new A.E("Indica um valor v\xe1lido",null,C.l9,null,null,null,null,null,null,null)
D.c92=new A.E("Nova despesa",null,C.b6,null,null,null,null,null,null,null)
D.c9u=new A.E("\u20ac",null,D.aaJ,null,null,null,null,null,null,null)
D.ca5=new A.E("VALOR",null,C.aH,null,null,null,null,null,null,null)
D.ceG=new A.E("Fica s\xf3 no or\xe7amento: os pagamentos que juntas \xe0 m\xe3o fazem-se fora da app.",null,C.bS,null,null,null,null,null,null,null)
D.Jd=new B.acn(0,"all")
D.abZ=new B.acn(1,"paid")
D.ac_=new B.acn(2,"pending")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dZE","d2U",()=>C.bv.$1$1(new B.cId(),y.m))
x($,"e_t","amE",()=>A.n3(B.dM6(),null,!1,null,null,y.h,y.g))})()};
(a=>{a["ezBJatQCe8GZUj1Ua9YoH5/IrR8="]=a.current})($__dart_deferred_initializers__);