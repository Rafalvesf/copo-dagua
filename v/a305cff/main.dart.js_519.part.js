((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,M,N,O,P,E,Q,R,F,S,G,I,T,H,U,B={cHo:function cHo(){},cHk:function cHk(){},cHl:function cHl(){},cHm:function cHm(){},cHn:function cHn(){},
dK2(d,e){var x,w,v,u=A.a([],y.D)
for(x=d.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v)u.push(new B.DF(x[v]))
return new B.b4w(d.b,u)},
DF:function DF(d){this.a=d},
b4w:function b4w(d,e){this.a=d
this.b=e},
b4x:function b4x(){},
d__(d){var x="category",w="due_date",v=J.a6(d),u=A.a0(v.h(d,"id")),t=A.a0(v.h(d,"wedding_id")),s=A.a0(v.h(d,"title")),r=B.dGe(B.deU(A.x(v.h(d,x)))),q=B.deU(A.x(v.h(d,x))),p=A.dt(v.h(d,"amount")),o=v.h(d,w)==null?null:A.d9(A.a0(v.h(d,w)))
v=A.dT(v.h(d,"paid"))
return new G.i6(u,t,s,r,q,p,o,v===!0)},
deU(d){var x
A:{if(d==null||""===d){x=null
break A}if("music"===d){x="music_dj"
break A}if("decoration"===d){x="flowers_decor"
break A}x=d
break A}return x},
dGe(d){var x
A:{if("venue"===d){x=E.xV
break A}if("catering"===d){x=E.xR
break A}if("photography"===d){x=E.xS
break A}if("music_dj"===d||"bands_musicians"===d){x=E.xT
break A}if("flowers_decor"===d){x=E.xU
break A}x=null
break A}return x},
drF(){return new B.DP()},
zU:function zU(d,e){this.a=d
this.b=e},
b6a:function b6a(){},
b6b:function b6b(){},
DP:function DP(){this.b=this.x=null},
b67:function b67(){},
b68:function b68(d,e){this.a=d
this.b=e},
b69:function b69(d){this.a=d},
Cz(d){var x=0,w=A.n(y.e),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Cz=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(F.ali(),$async$Cz)
case 3:u=$.Q()
t=u.b
t===$&&A.b()
x=4
return A.d(t.R("events").al(0,"partner_name_1, partner_name_2").V("id",d).cd(),$async$Cz)
case 4:s=f
x=5
return A.d(u.b.R("bookings").al(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").V("wedding_id",d).cK(0,"event_date",!1),$async$Cz)
case 5:r=f
u=A.a([],y.s)
for(t=J.an(r);t.q();)u.push(A.a0(J.i(t.gE(t),"id")))
x=u.length===0?6:8
break
case 6:q=A.a([],y.Y)
x=7
break
case 8:t=$.Q().b
t===$&&A.b()
x=9
return A.d(t.R("payments").al(0,"booking_id, type, status, amount, paid_at, due_at, provider").dE("booking_id",u).tv(0,"created_at"),$async$Cz)
case 9:q=f
case 7:u=$.Q()
t=u.b
t===$&&A.b()
x=10
return A.d(t.R("expenses").al(0,"title, category, amount, due_date, paid").V("wedding_id",d).tv(0,"due_date"),$async$Cz)
case 10:p=f
x=11
return A.d(u.b.R("budget_categories").al(0,"name, amount").V("wedding_id",d).tv(0,"position"),$async$Cz)
case 11:o=f
x=12
return A.d(u.b.R("budgets").al(0,"total").V("wedding_id",d).cd(),$async$Cz)
case 12:n=f
m=F.cZM(F.cEe(s),"Gastos e parceiros",r,q,!1)
u=A.a([],y.c)
for(t=J.an(p);t.q();){l=t.gE(t)
k=J.a6(l)
j=k.h(l,"title")
j=J.cy(j==null?"":j)
i=k.h(l,"category")
i=J.cy(i==null?"":i)
h=k.h(l,"amount")
if(!(typeof h=="number")){h=A.f3(A.p(h))
if(h==null)h=0}g=k.h(l,"due_date")
if(g==null)g=null
else{g=A.d_(A.p(g))
g=g==null?null:g.dH()}u.push(new B.Mv(j,i,h,g,J.o(k.h(l,"paid"),!0)))}t=A.a([],y.E)
for(l=J.an(o);l.q();){k=l.gE(l)
j=J.a6(k)
i=j.h(k,"name")
i=J.cy(i==null?"":i)
k=j.h(k,"amount")
if(!(typeof k=="number")){k=A.f3(A.p(k))
if(k==null)k=0}t.push(new B.a8d(i,k))}l=n==null?null:F.d_j(J.i(n,"total"))
v=new F.lV(m.a,m.b,m.c,m.d,u,t,l)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Cz,w)},
Mv:function Mv(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a8d:function a8d(d,e){this.a=d
this.b=e},
dp_(){return new B.D8(null)},
aUQ(d,e,f){var x=0,w=A.n(y.I),v,u,t
var $async$aUQ=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:u=f===0?"":C.k.a9(f,0)
x=3
return A.d(A.h2(!0,new B.cDD(e,new A.aI(new A.bG(u,C.aG,C.az),$.ab())),d,y.i),$async$aUQ)
case 3:t=h
if(t==null||t<0){v=null
x=1
break}v=t
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aUQ,w)},
alb(d,e,f,g){return B.dG1(d,e,f,g)},
dG1(d,e,f,g){var x=0,w=A.n(y.H),v,u=2,t=[],s,r,q
var $async$alb=A.j(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:x=3
return A.d(B.aUQ(d,"Teto para "+f,g),$async$alb)
case 3:r=i
if(r==null){x=1
break}u=5
x=8
return A.d(e.a0(0,$.CK().gb1(),y.x).OC(f,r),$async$alb)
case 8:u=2
x=7
break
case 5:u=4
q=t.pop()
if(d.e!=null)d.O(y.q).f.a3(H.HX)
x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$alb,w)},
dcV(d){var x=A.U(d,y._)
C.e.cv(x,new B.cDN())
return x},
ddo(d){var x=C.f.aO(C.j.k(A.aw(d)),2,"0"),w=C.f.aO(C.j.k(A.aq(d)),2,"0"),v=A.aD(d)===A.aD(new A.aa(Date.now(),0,!1))?"":"/"+A.aD(d)
return x+"/"+w+v},
cZ9(d){var x,w,v,u
if(d===C.k.hB(d))x=C.k.a9(d,0)
else{w=C.k.a9(d,2)
x=A.aY(w,".",",")}v=x.split(",")
u=A.CG(v[0],A.aU("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bIC(),null)
return(v.length>1?u+","+v[1]:u)+" \u20ac"},
acb:function acb(d,e){this.a=d
this.b=e},
D8:function D8(d){this.a=d},
acc:function acc(d){var _=this
_.w=d
_.y=_.x=!1
_.d=$
_.c=_.a=null},
bLO:function bLO(d){this.a=d},
bLP:function bLP(d){this.a=d},
bM5:function bM5(d){this.a=d},
bM4:function bM4(){},
bLK:function bLK(){},
bLM:function bLM(){},
bLN:function bLN(){},
bLL:function bLL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bLU:function bLU(){},
bLV:function bLV(d){this.a=d},
bM3:function bM3(d){this.a=d},
bLW:function bLW(){},
bLX:function bLX(){},
bLY:function bLY(d,e){this.a=d
this.b=e},
bLZ:function bLZ(d){this.a=d},
bLT:function bLT(d){this.a=d},
bM_:function bM_(d){this.a=d},
bLS:function bLS(d){this.a=d},
bM0:function bM0(d){this.a=d},
bLR:function bLR(d){this.a=d},
bM1:function bM1(d){this.a=d},
bLQ:function bLQ(d){this.a=d},
bM2:function bM2(d){this.a=d},
cDD:function cDD(d,e){this.a=d
this.b=e},
cDB:function cDB(d){this.a=d},
cDC:function cDC(d,e){this.a=d
this.b=e},
cDN:function cDN(){},
aQs:function aQs(d,e,f){this.c=d
this.d=e
this.a=f},
aEr:function aEr(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aEs:function aEs(d,e){this.e=d
this.a=e},
bOf:function bOf(){},
bOh:function bOh(d,e){this.a=d
this.b=e},
bOi:function bOi(d){this.a=d},
bOg:function bOg(d,e,f){this.a=d
this.b=e
this.c=f},
aDZ:function aDZ(d,e){this.c=d
this.a=e},
bL9:function bL9(d){this.a=d},
bL8:function bL8(d){this.a=d},
aH5:function aH5(d,e,f,g){var _=this
_.e=d
_.f=e
_.r=f
_.a=g},
bY4:function bY4(d,e){this.a=d
this.b=e},
bY0:function bY0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bY1:function bY1(d){this.a=d},
bY2:function bY2(d,e){this.a=d
this.b=e},
bY3:function bY3(d,e){this.a=d
this.b=e},
XY:function XY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aD4:function aD4(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
O0:function O0(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
abR:function abR(d,e){var _=this
_.d=d
_.e=e
_.r=_.f=null
_.x=_.w=!1
_.c=_.a=null},
bIP:function bIP(d){this.a=d},
bIO:function bIO(){},
bIQ:function bIQ(d){this.a=d},
bIN:function bIN(){},
bIC:function bIC(){},
bID:function bID(d){this.a=d},
bIM:function bIM(){},
bII:function bII(d){this.a=d},
bIH:function bIH(d,e){this.a=d
this.b=e},
bIJ:function bIJ(d){this.a=d},
bIG:function bIG(d){this.a=d},
bIK:function bIK(d){this.a=d},
bIF:function bIF(d){this.a=d},
bIL:function bIL(d,e){this.a=d
this.b=e},
bIE:function bIE(d,e){this.a=d
this.b=e},
XB:function XB(d,e){this.e=d
this.a=e},
bOj:function bOj(d){this.a=d},
bOk:function bOk(d){this.a=d},
bOl:function bOl(){},
bOm:function bOm(){},
bOn:function bOn(d){this.a=d},
bOo:function bOo(d,e,f){this.a=d
this.b=e
this.c=f},
bOp:function bOp(d,e){this.a=d
this.b=e},
aix:function aix(d,e,f){this.c=d
this.d=e
this.a=f},
aD9:function aD9(d,e,f){this.e=d
this.f=e
this.a=f},
bJL:function bJL(){},
bJR:function bJR(d){this.a=d},
bJO:function bJO(){},
bJN:function bJN(d){this.a=d},
bJE:function bJE(d){this.a=d},
bJM:function bJM(d,e,f){this.a=d
this.b=e
this.c=f},
bJP:function bJP(d){this.a=d},
bJC:function bJC(d){this.a=d},
bJD:function bJD(){},
bJQ:function bJQ(d,e){this.a=d
this.b=e},
bJJ:function bJJ(d){this.a=d},
bJK:function bJK(d){this.a=d},
bJF:function bJF(){},
bJG:function bJG(d){this.a=d},
bJH:function bJH(d){this.a=d},
bJI:function bJI(d,e){this.a=d
this.b=e},
ao_:function ao_(d,e){this.c=d
this.a=e},
aZu:function aZu(d){this.a=d},
btj(d,e){return d},
a8_:function a8_(d,e,f,g,h){var _=this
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
atv:function atv(d,e){this.c=d
this.a=e},
di1(d){var x
switch(d){case E.xV:x=D.bCY
break
case E.xR:x=D.bye
break
case E.xS:x=D.bBK
break
case E.xT:x=D.bBd
break
case E.xU:x=D.bzJ
break
default:x=C.a9
break}return x}},D,K
J=c[1]
A=c[0]
C=c[2]
L=c[214]
M=c[203]
N=c[183]
O=c[217]
P=c[219]
E=c[220]
Q=c[169]
R=c[216]
F=c[134]
S=c[163]
G=c[77]
I=c[215]
T=c[218]
H=c[213]
U=c[78]
B=a.updateHolder(c[53],B)
D=c[212]
K=c[72]
B.DF.prototype={
gau(d){return this.a.a}}
B.b4w.prototype={
gq3(){return C.e.cQ(this.b,0,new B.b4x())},
gaC_(){var x=this.a
return x===0?0:C.k.ah(this.gq3()/x,0,1)}}
B.zU.prototype={
gYU(){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.U(new A.a7(x,new B.b6a(),w),w.i("y.E"))
return x},
gbAe(d){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.U(new A.a7(x,new B.b6b(),w),w.i("y.E"))
return x},
ax7(d,e){var x=e==null?this.a:e
return new B.zU(x,d==null?this.b:d)},
im(d){return this.ax7(null,d)},
awQ(d){return this.ax7(d,null)}}
B.DP.prototype={
d0(){var x=y.T,w=this.x=A.eS(this).F(A.cA($.cp(),new B.b67(),y.v,x),x)
if(w!=null)A.jK(new B.b68(this,w),y.H)
return D.azX},
bY(d,e){return this.bxl(0,e)},
bxl(d,e){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$bY=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sZ(0,v.gZ(0).im(!0))
u=$.Q().b
u===$&&A.b()
t=B
s=!1
r=J
x=2
return A.d(u.R("expenses").cu(0).V("wedding_id",e).cK(0,"created_at",!0),$async$bY)
case 2:v.sZ(0,new t.zU(s,r.dn(g,B.dKU(),y._).bx(0)))
return A.l(null,w)}})
return A.m($async$bY,w)},
Vv(d){return this.bng(d)},
bng(d){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$Vv=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:r=$.Q().b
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
return A.d(r.dc(0,u).cu(0).e9(0),$async$Vv)
case 2:s=f
r=v.gZ(0)
u=A.U(v.gZ(0).b,y._)
u.push(B.d__(s))
v.sZ(0,r.awQ(u))
return A.l(null,w)}})
return A.m($async$Vv,w)},
Oz(d){return this.bCN(d)},
bCN(d){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p,o,n,m,l
var $async$Oz=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=C.e.lb(v.gZ(0).b,new B.b69(d))
m=$.Q().b
m===$&&A.b()
u=y.z
l=B
x=2
return A.d(m.R("expenses").bg(0,A.R(["paid",!n.w,"updated_at",new A.aa(Date.now(),0,!1).cP()],u,u)).V("id",d).cu(0).e9(0),$async$Oz)
case 2:t=l.d__(f)
u=v.gZ(0)
m=A.a([],y.r)
for(s=v.gZ(0).b,r=s.length,q=t.a,p=0;p<s.length;s.length===r||(0,A.I)(s),++p){o=s[p]
if(o.a===q)m.push(t)
else m.push(o)}v.sZ(0,u.awQ(m))
return A.l(null,w)}})
return A.m($async$Oz,w)}}
B.Mv.prototype={}
B.a8d.prototype={
gau(d){return this.a}}
B.acb.prototype={
I(){return"_BudgetFilter."+this.b}}
B.D8.prototype={
P(){return new B.acc(D.J8)}}
B.acc.prototype={
TF(d){return this.bd5(d)},
bd5(d){var x=0,w=A.n(y.H),v,u=this,t,s,r
var $async$TF=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(d==null){u.p(new B.bLO(u))
x=1
break}u.p(new B.bLP(u))
t=u.gS()
s=$.cp()
r=t.a0(0,s,y.v).b
x=d!==(r==null?null:r.a)?3:4
break
case 3:x=5
return A.d(t.a0(0,s.gb1(),y.Z).al(0,d),$async$TF)
case 5:case 4:case 1:return A.l(v,w)}})
return A.m($async$TF,w)},
ac(){this.ap()
A.jK(new B.bM5(this),y.H)},
Qa(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$Qa=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:o=u.gS()
n=$.amx()
m=y.h
l=o.a0(0,n.gb1(),m).x
if(l==null){x=1
break}t=o.a0(0,$.CK(),y.b).b
s=t==null?null:t.b
r=C.e.cQ(o.a0(0,n,y.g).b,0,new B.bLK())
t=o.a0(0,$.cp(),y.v).b
q=t==null?null:t.gcw()
t=u.c
t.toString
x=3
return A.d(A.bQ(null,new B.bLL(q,s,new B.bLM(),r),!1,t,!0,!0,null,y.B),$async$Qa)
case 3:p=e
if(p==null){x=1
break}o=o.a0(0,n.gb1(),m)
n=p.a
m=p.b
t=p.c
o.Vv(new G.i6("",l,n,null,p.d,m,t,p.e))
case 1:return A.l(v,w)}})
return A.m($async$Qa,w)},
t(a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="pagamento",a0="pagamentos",a1=f.gS(),a2=a1.F($.CK(),y.b),a3=a1.F($.I3(),y.d),a4=a1.F($.amx(),y.g),a5=a2.b,a6=a5==null?e:B.dK2(a5,a3.b)
a5=A.iP(a1.F($.iy(),y.u),y.R)
x=a5==null?e:a5.b.a
if(x==null)x=C.j0
a5=y.T
w=a1.F(A.cA($.cp(),new B.bLU(),y.v,a5),a5)
if(f.y){a1=f.gapx()
return A.cO(e,C.cS,A.nP(C.f0,40,A.a([C.fC,D.aHp,K.cWA(a1,e),new B.aD9(x,a1,e)],y.p),e,!0,!1),!0,e)}v=J.dN(x,new B.bLV(w))
a1=a1.F($.uF(),y.l)
u=a1.gv(a1)
t=new B.bM3(u==null?C.fi:u)
a1=y._
a5=A.U(a4.gYU(),a1)
for(s=v.a,r=J.cb(s),q=r.gW(s),p=v.b,o=v.$ti.i("fE<1>"),n=new A.fE(q,p,o);n.q();){m=q.gE(q)
l=m.CW
if(l>0)a5.push(new G.i6("booking:"+m.a+":paid",m.b,"Pago \xb7 "+m.c,e,e,t.$2(l,m.w),e,!0))}q=A.U(a4.gbAe(0),a1)
for(s=r.gW(s),o=new A.fE(s,p,o),p=y.r;o.q();){r=s.gE(s)
n=A.a([],p)
m=r.y
if(m!=null){l=r.a
k=r.b
j=r.c
i=r.z
if(i==null)i=0
n.push(new G.i6("booking:"+l+":pay:"+m,k,"Sinal \xb7 "+j,e,e,t.$2(i,r.w),r.as,!1))}m=r.at
if(m!=null){l=r.a
k=r.b
j=r.c
i=r.ax
if(i==null)i=0
n.push(new G.i6("booking:"+l+":pay:"+m,k,"Restante \xb7 "+j,e,e,t.$2(i,r.w),r.ay,!1))}C.e.n(q,n)}switch(f.w.a){case 0:a1=A.U(B.dcV(q),a1)
C.e.n(a1,a5)
break
case 1:a1=a5
break
case 2:a1=B.dcV(q)
break
default:a1=e}h=C.e.cQ(q,0,new B.bLW())
s=a6==null
if(s)g=D.bzi
else{r=a6.b
p=A.a8(r).i("a7<1>")
g=A.U(new A.a7(r,new B.bLX(),p),p.i("y.E"))}if(s)a1=D.bYg
else{s=f.gaRI()
r=y.p
p=A.a([new A.pv(A.a([new A.qN(s,"Nova despesa",e)],r),e),D.aHv,K.cWA(f.gapx(),w),new B.aQs(a6,new B.bLY(f,a6),e)],r)
if(a6.a>0||a5.length!==0||q.length!==0){o=A.aL(a6.gq3(),!1)
n=a5.length
m=n===1?d:a0
l=A.aL(h,!1)
k=q.length
j=k===1?d:a0
p.push(new A.c1("N\xfameros",e,A.a([new A.E1(A.a([new A.ld("Gasto",o,""+n+" "+m,e),new A.ld("Por pagar",l,""+k+" "+j,e)],y.Q),e)],r),16,e))}o=A.a([],r)
n=a5.length
if(n!==0||q.length!==0){m=q.length
l=f.w
C.e.n(o,A.a([new N.mf(A.a([new A.eq("Todos",l===D.J8,n+m,new B.bLZ(f),e),new A.eq("Pendentes",l===D.abR,m,new B.bM_(f),e),new A.eq("Pagos",l===D.abQ,n,new B.bM0(f),e)],y.F),4,!0,e),C.ap],r))}o.push(new B.aH5(a1,s,a5.length===0&&q.length===0,e))
p.push(new A.c1("Pagamentos",e,o,16,e))
a1=A.a([new A.fL(g.length===0?"Aparecem sozinhas quando reservares parceiros ou juntares despesas.":"Aparecem sozinhas com as reservas e as despesas. Toca numa para lhe p\xf4r um teto.",0,e)],r)
if(g.length!==0)a1.push(new B.aEr(g,f.x,new B.bM1(f),e))
p.push(new A.c1("Categorias",e,a1,16,e))
p.push(new A.c1("Exportar",e,A.a([new F.DQ("Gastos e parceiros",!1,new B.bM2(f),e)],r),16,e))
a1=A.nP(C.f0,40,p,e,!0,!1)}return A.cO(e,C.cS,a1,!0,e)},
It(d){return this.aYK(d)},
aYK(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$It=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.c
p.toString
x=3
return A.d(B.aUQ(p,d===0?"Teto do or\xe7amento":"Mudar o teto",d),$async$It)
case 3:r=f
if(r==null){x=1
break}u=5
x=8
return A.d(s.gS().a0(0,$.CK().gb1(),y.x).a_f(r),$async$It)
case 8:u=2
x=7
break
case 5:u=4
o=t.pop()
p=s.c
if(p!=null)p.O(y.q).f.a3(H.HX)
x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$It,w)}}
B.aQs.prototype={
t(d){var x,w,v,u,t=this.c,s=t.a
if(s<=0){t=t.gq3()>0?"Gastos "+A.aL(t.gq3(),!1)+" \xb7 diz quanto querem gastar":"Diz quanto querem gastar e v\xeas quanto falta."
return A.vm(new A.h7("Definir o teto",this.d,!1,null),t,"Teto do or\xe7amento",C.hH,0,"por definir","\u2014")}x=C.k.aP(t.gaC_()*100)
w=s-t.gq3()<0?"Acima do teto":"Ainda tens"
v=A.aL(Math.abs(s-t.gq3()),!1)
s=A.aL(s,!1)
u=t.gaC_()
return A.aO(A.vm(H.a1P,"Gastos "+A.aL(t.gq3(),!1)+" \xb7 "+x+"% do teto",w,C.hH,u,"de "+s,v),this.d,"Mudar o teto do or\xe7amento")}}
B.aEr.prototype={
t(d){var x,w,v=this,u=v.d,t=u||v.c.length<=5,s=v.c,r=t?s:A.dr(s,0,A.eu(5,"count",y.S),A.a8(s).c).bx(0),q=y.p,p=A.a([],q)
for(x=r.length,w=0;w<r.length;r.length===x||(0,A.I)(r),++w)p.push(new B.aEs(r[w],null))
q=A.a([A.eQ(p,0)],q)
p=s.length
if(p>5){u=u?"Ver menos":"Ver todas ("+p+")"
q.push(new A.h7(u,v.e,!0,null))}return A.w(q,C.E,C.h,C.l)}}
B.aEs.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p=null,o=this.e.a,n=o.d,m=y.T,l=e.F(A.cA($.cp(),new B.bOf(),y.v,m),m)
if(l==null)x=C.r2
else{m=e.F($.d1W().$1(l),y.y)
m=m.gv(m)
x=m==null?C.r2:m}m=A.a([],y.s)
for(w=B.di1(o.c),v=w.length,u=J.a6(x),t=0;t<v;++t){s=u.h(x,w[t])
if(s!=null)C.e.n(m,s)}w=n===0
r=w?0:o.b/n
v=new B.bOh(this,d)
if(w)return A.k1(!1,!1,p,v,A.aL(o.b,!1)+" gastos \xb7 sem teto",o.a,new A.lK("P\xf4r teto",new B.bOg(this,d,e),!0,p))
w=A.aL(o.b,!1)
u=A.aL(n,!1)
s=y.p
q=A.a([A.aG(new A.a4z(r,6,p),p,92)],s)
if(m.length!==0)C.e.n(q,A.a([C.aE,new B.ao_(m,p)],s))
return A.k1(!1,!1,p,v,w+" de "+u,o.a,A.w(q,C.dH,C.h,C.I))}}
B.aDZ.prototype={
t(d){var x,w,v=null,u=$.ay,t=$.fc.c3(0.55),s=A.X(18),r=A.X(12),q=this.c,p=q.e
r=A.hX(r,A.aG(p==null?A.kt(A.b4(C.iS,u,v,v,v),C.t,!0):A.oq(p,144,new B.bL8(u),!1,C.bx,A.wA(),!1,v,v,v),48,48),C.bh)
p=A.h(q.b,1,C.a1,v,v,D.c4d,v,v)
x=A.b4(C.ib,u,v,v,14)
w=q.d
q=w>0?q.gPI()+" \xb7 "+A.aL(w,!1):q.gPI()
w=y.p
return new A.S(C.e5,A.aO(A.B(v,A.N(A.a([r,C.al,A.a5(A.w(A.a([p,C.je,A.N(A.a([x,C.dM,new A.dg(1,C.be,A.h(q,1,C.a1,v,v,A.aH(v,v,u,v,v,v,v,v,v,v,v,13,v,v,C.bj,v,v,!0,v,v,v,v,v,v,v,v),v,v),v)],w),C.u,C.h,C.l,0,v)],w),C.G,C.h,C.l),1),A.b4(C.h7,u,v,v,v)],w),C.u,C.h,C.l,0,v),C.r,v,v,new A.P(t,v,v,s,v,v,C.y),v,v,v,C.ej,v,v,v),new B.bL9(d),v),v)}}
B.aH5.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=this.e
if(i.length===0)return this.r?A.JS(A.a([new A.h7("+ Nova despesa",this.f,!0,j)],y.p),C.eT,"Aparecem aqui os das reservas e os que juntares \xe0 m\xe3o.","Ainda sem pagamentos"):D.aBj
x=new B.bY4(e,d)
w=y.p
v=A.a([],w)
for(u=i.length,t=0;t<i.length;i.length===u||(0,A.I)(i),++t){s=i[t]
r=s.a
q=C.f.d_(r,":pay:")
r=C.f.b2(r,"booking:")
if(r&&!s.w&&q>0){r=s.c
p=C.e.ga5(r.split(" \xb7 "))
o=C.e.ga5(r.split(" \xb7 "))
r=C.e.gJ(r.split(" \xb7 "))
n=A.aL(s.f,!1)
m=s.r
l=m==null?"":" \xb7 at\xe9 "+B.ddo(m)
v.push(new A.td(new A.cg(p,44,j,!1,!0,j),o,r+" "+n+l,"Pagar",new B.bY0(d,e,s,q),A.HY(m)===C.f9,j))
continue}p=r?new B.bY1(d):new B.bY2(x,s)
v.push(new B.XY(s,p,r||s.w?j:new B.bY3(x,s),j))}i=A.a([],w)
for(k=0;k<v.length;++k){u=A.a([],w)
if(k>0&&v[k] instanceof B.XY&&v[k-1] instanceof B.XY)u.push(C.iI)
u.push(v[k])
C.e.n(i,u)}i.push(D.aB_)
return A.w(i,C.E,C.h,C.l)}}
B.XY.prototype={
t(d){var x=this.c,w=x.r,v=A.a([A.aL(x.f,!1)],y.s),u=x.w
if(!u&&w!=null)v.push("at\xe9 "+B.ddo(w))
v=C.e.a1(v," \xb7 ")
if(u)u=D.aHa
else{u=this.e
u=u!=null?new A.lK("Marcar pago",u,!0,null):D.aHh}return A.k1(!1,!1,null,this.d,v,x.c,u)}}
B.aD4.prototype={}
B.O0.prototype={
P(){var x=$.ab()
return new B.abR(new A.aI(C.aq,x),new A.aI(C.aq,x))}}
B.abR.prototype={
ac(){var x=this
x.ap()
x.d.am(0,new B.bIP(x))
x.e.am(0,new B.bIQ(x))},
m(){var x=this.d,w=$.ab()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a7()},
gahL(){var x=C.f.C(this.e.a.a)
x=A.aY(x," ","")
return A.f3(A.aY(x,",","."))},
aSV(){var x,w,v,u,t=this,s=t.gahL()
t.p(new B.bID(t))
x=C.f.C(t.d.a.a)
if(x.length===0||s==null||s<=0)return
w=t.c
w.toString
w=A.ap(w,!1)
v=t.w
u=v?null:t.f
w.aq(new B.aD4(x,s,u,t.r,v))},
asm(d,e,f,g,h){var x=null,w=h?C.fT:x,v=y.p,u=A.a5(A.w(A.a([A.h(d,x,x,x,x,C.aa,x,x),C.aS,A.h(e,x,x,x,x,C.L,x,x)],v),C.G,C.h,C.l),1),t=f?C.a4:x,s=f?x:A.bE(L.ky,1.5),r=f?C.qg:x
return A.bh(x,!0,x,A.d5(C.bu,A.B(x,A.N(A.a([u,A.B(x,r,C.r,x,x,new A.P(t,x,s,x,x,x,C.ar),x,24,x,x,x,x,24)],v),C.u,C.h,C.l,0,x),C.r,x,C.cJ,new A.P(x,x,w,x,x,x,C.y),x,x,x,C.h_,x,x,x),C.a0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,!1,C.b_),!1,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,C.a5,x)},
bjA(d,e,f,g){return this.asm(d,e,f,g,!0)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.gahL()
if(i==null)i=0
x=k.a
w=x.d
v=w==null?j:w-x.e-i
x=k.d
u=C.f.C(x.a.a).length!==0&&i>0
w=new B.bIM()
t=y.w
s=A.aT(d,j,t).w
r=y.p
q=A.a([D.c8A],r)
q.push(A.h(k.a.c,j,j,j,j,C.L,j,j))
q=A.N(A.a([A.a5(A.w(q,C.G,C.h,C.l),1),C.a6],r),C.u,C.h,C.l,0,j)
p=A.X(22)
o=A.bE(C.z,1.5)
n=A.a([D.c9D,A.N(A.a([new B.atv(A.cr(j,C.a9,!1,j,!0,C.x,j,A.ct(),k.e,j,j,j,j,j,2,D.aFe,C.a0,!0,j,!0,j,!1,j,C.aD,j,j,j,j,C.hi,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.am,j,j,j,j,j,j,j,j,j,j,j,D.aaA,!0,C.dN,j,C.b3,j,j,j,j),j),C.bg,D.c91],r),C.ew,C.bS,C.l,0,C.aM)],r)
if(v!=null){m=v>=0
l=m?"Ainda tens "+B.cZ9(v)+" no teto":"Passa o teto em "+B.cZ9(-v)
n.push(A.h(l,j,j,j,j,A.aH(j,j,m?C.V:C.bW,j,j,j,j,j,j,j,j,13,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j))}if(k.x&&i<=0)n.push(D.c8f)
p=A.B(j,A.w(n,C.u,C.h,C.l),C.r,j,j,new A.P(C.t,j,o,p,j,j,C.y),j,j,j,C.bt,j,j,j)
o=A.h("O QU\xca",j,j,j,j,C.aH,j,j)
n=A.X(26)
m=k.x&&C.f.C(x.a.a).length===0?A.bE(C.bW,1.5):j
n=A.a([p,C.a_,new A.S(C.e5,o,j),A.B(C.bi,A.cr(j,C.a9,!1,j,!0,C.x,j,A.ct(),x,j,j,j,j,j,2,D.aES,C.a0,!0,j,!0,j,!1,j,C.aD,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.am,j,j,j,j,j,j,j,j,j,j,j,C.eH,!0,C.ay,j,C.fP,j,j,j,j),C.r,j,j,new A.P(C.ad,j,m,n,j,j,C.y),j,52,j,C.fg,j,j,j)],r)
if(k.x&&C.f.C(x.a.a).length===0)n.push(D.bLa)
n.push(C.a_)
n.push(new U.a1I(k.r,new B.bII(k),j))
n.push(C.a_)
n.push(new A.S(C.e5,A.h("ESTADO",j,j,j,j,C.aH,j,j),j))
x=A.X(22)
p=k.w
o=!p
o=A.a([k.bjA("Por pagar","Fica em \xabPor pagar\xbb at\xe9 marcares como pago.",o,new B.bIJ(k)),k.asm("J\xe1 est\xe1 pago","Conta logo no \xabGasto\xbb.",p,new B.bIK(k),o)],r)
if(!k.w){p=k.f
if(p==null)w="Opcional"
else{p=A.p(w.$1(A.aw(p)))
m=k.f
m.toString
m=A.p(w.$1(A.aq(m)))
w=k.f
w.toString
w=p+"/"+m+"/"+A.aD(w)}o.push(A.bh(j,!0,j,A.d5(C.bu,A.aG(A.N(A.a([D.azG,A.h(w,j,j,j,j,C.ce,j,j),C.dM,C.jZ],r),C.u,C.h,C.l,0,j),56,j),C.a0,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new B.bIL(k,d),j,j,j,j,j,j,!1,C.b_),!1,j,j,j,!1,j,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,C.a5,j))}n.push(A.B(j,A.w(o,C.u,C.h,C.l),C.r,j,j,new A.P(C.ad,j,j,x,j,j,C.y),j,j,j,C.cN,j,j,j))
n.push(C.a_)
n.push(D.ce5)
x=A.dU(A.w(n,C.E,C.h,C.l),C.x,j,C.ek,j,C.av)
t=A.aT(d,C.b5,t).w
w=A.cd(u?C.a4:C.a4.c3(0.35),j,j,C.t,j,j,C.ab,j,j,C.eI)
return new A.S(new A.a3(0,0,0,s.f.d),A.w(A.a([new A.S(C.jO,q,j),new A.dg(1,C.be,x,j),new A.S(new A.a3(20,16,20,20+t.r.d),A.aG(new A.al(A.bC(A.h(u?"Guardar \xb7 "+B.cZ9(i):"Guardar",j,j,j,j,j,j,j),k.gaSU(),w),j),52,j),j)],r),C.E,C.h,C.I),j)}}
B.XB.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=e.F($.CK(),y.b).b
if(j==null)x=k
else{j=j.c
j=A.f9(new A.a7(j,new B.bOj(l),A.a8(j).i("a7<1>")))
x=j}if(x==null)x=l.e
j=e.F($.amx(),y.g).b
w=A.a8(j).i("a7<1>")
v=A.U(new A.a7(j,new B.bOk(l),w),w.i("y.E"))
C.e.cv(v,new B.bOl())
j=y.T
u=e.F(A.cA($.cp(),new B.bOm(),y.v,j),j)
t=B.di1(l.e.c)
if(u==null)s=I.Fs
else{j=e.F($.aWM().$1(u),y.k)
j=j.gv(j)
if(j==null)j=I.Fs
j=J.dN(j,new B.bOn(t))
s=A.U(j,j.$ti.i("y.E"))}j=A.aT(d,k,y.w).w
w=A.h(x.a,k,k,k,k,A.az(d).ok.r,k,k)
r=A.a5(new B.aix("Gasto",A.aL(x.b,!1),k),1)
q=x.d
p=y.p
q=A.a([C.a6,C.a_,w,C.aB,A.N(A.a([r,C.ag,A.a5(A.aO(new B.aix("Teto \xb7 tocar para mudar",q===0?"Definir":A.aL(q,!1),k),new B.bOo(d,e,x),k),1)],p),C.u,C.h,C.l,0,k)],p)
if(s.length!==0){w=A.a([C.br,A.h("Contratado na app",k,k,k,k,A.az(d).ok.w,k,k),C.M],p)
for(r=s.length,o=0;o<s.length;s.length===r||(0,A.I)(s),++o)w.push(new B.aDZ(s[o],k))
C.e.n(q,w)}q.push(C.br)
q.push(A.h("Despesas",k,k,k,k,A.az(d).ok.w,k,k))
q.push(C.M)
w=v.length
if(w===0)q.push(D.bKz)
else for(o=0;o<v.length;v.length===w||(0,A.I)(v),++o){n=v[o]
r=A.h(n.c,k,k,k,k,C.hS,k,k)
m=n.r
m=m==null?k:A.h("At\xe9 "+C.f.aO(C.j.k(A.aw(m)),2,"0")+"/"+C.f.aO(C.j.k(A.aq(m)),2,"0")+"/"+A.aD(m),k,k,k,k,k,k,k)
q.push(A.jq(!1,C.Y,k,k,!0,k,k,k,!0,k,k,k,k,k,k,k,!1,k,k,k,k,k,m,k,r,k,A.N(A.a([A.h(A.aL(n.f,!1),k,k,k,k,D.c6o,k,k),C.ac,new Q.Dj(n.w,new B.bOp(e,n),k,$.ay,k,k,!1,k,k,k,k,!1,k,k,!1,k,R.Ja,k)],p),C.u,C.h,C.I,0,k),k))}return A.bF(!0,new A.e7(new A.aP(0,1/0,0,j.a.b*0.8),A.d3(q,k,M.D_,k,k,!1,!0),k),k,C.Y,!0)}}
B.aix.prototype={
t(d){var x=null,w=A.X(16)
return A.B(x,A.w(A.a([A.h(this.c,x,x,x,x,C.bk,x,x),C.ap,A.h(this.d,x,x,x,x,O.aam,x,x)],y.p),C.G,C.h,C.l),C.r,x,x,new A.P(C.ad,x,x,w,x,x,C.y),x,x,x,C.cM,x,x,x)}}
B.aD9.prototype={
b8(d,e){var x,w=y.t,v=e.F(A.cA($.cp(),new B.bJL(),y.v,w),w),u=e.F($.d1V(),y.o)
w=e.F($.uF(),y.l)
x=w.gv(w)
return A.hA(u,new B.bJM(this,new B.bJR(x==null?C.fi:x),v),new B.bJN(e),new B.bJO(),!1,!0,!1)}}
B.ao_.prototype={
t(d){var x,w,v,u,t,s,r,q,p=null,o=$.ay,n=y.p,m=A.a([],n)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=$.fc
s=new A.b7(999,999)
r=new A.b8(o.c3(0.25),1,C.ah,-1)
q=A.b4(C.ib,o,p,p,13)
t=A.B(p,A.N(A.a([q,C.rL,new A.dg(1,C.be,A.h(u,1,C.a1,p,p,new A.O(!0,o,p,p,p,p,14,C.d0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p),p),A.b4(C.h7,o,p,p,16)],n),C.u,C.h,C.I,0,p),C.r,p,D.afz,new A.P(t,p,new A.dQ(r,r,r,r),new A.cI(s,s,s,s),p,p,C.y),p,p,p,D.aue,p,p,p)
m.push(new A.k8(new A.oK(p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,"Contratado na app: "+u+". Abrir reservas",p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.a5,p,p,p,p),!1,!1,p,!1,!1,new A.iF(t,new B.aZu(d),p,p),p))}return A.em(C.bl,m,C.r,C.bq,6,6)}}
B.a8_.prototype={
saKu(d){return},
saKt(d){return},
cb(d){return this.aY(C.c7,d,this.gc7())},
c0(d){var x=this.U$
if(x==null)return 0
return B.btj(x.aY(C.c7,d,x.gc7()),this.T)},
ca(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aY(C.c7,1/0,w.gc7())
x=w.U$
return B.btj(x.aY(C.dC,d,x.gd1()),w.aC)},
c9(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aY(C.c7,1/0,w.gc7())
x=w.U$
return B.btj(x.aY(C.cZ,d,x.gcO()),w.aC)},
I1(d,e){var x=e.a>=e.b?null:B.btj(d.aY(C.c7,e.d,d.gc7()),this.T)
return e.GK(null,x)},
wT(d,e){var x=this.U$
return x==null?new A.af(A.ai(0,d.a,d.b),A.ai(0,d.c,d.d)):e.$2(x,this.I1(x,d))},
dK(d){return this.wT(d,A.ly())},
eN(d,e){var x=this.U$
return x==null?null:x.hj(this.I1(x,d),e)},
cm(){this.fy=this.wT(y.f.a(A.ah.prototype.gaM.call(this)),A.uz())}}
B.atv.prototype={
br(d){var x=null,w=new B.a8_(x,x,x,new A.c8(),A.bc(y.j))
w.bq()
w.sbN(x)
return w},
bD(d,e){e.saKu(null)
e.saKt(null)}}
var z=a.updateTypes(["C(i6)","T(T)","T(T,i6)","v(i6,i6)","T(T,DF)","zU()","D<~>(c?)","D<~>()","O0(M)","C(DF)","D<lV>()","XB(M)","~(i6)","~()","C(nx)","C(rM)","i6(a4<c,@>)","DP()"])
B.cHo.prototype={
$1(d){return this.aFm(d)},
aFm(a1){var x=0,w=A.n(y.m),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$1=A.j(function(a2,a3){if(a2===1)return A.k(a3,w)
for(;;)switch(x){case 0:A.u_(a1)
u=y.t
t=a1.F(A.cA($.cp(),new B.cHk(),y.v,u),u)
u=J.a6(t)
if(u.gY(t)){v=D.bzj
x=1
break}s=A.a([],y.s)
for(r=u.gW(t);r.q();)s.push(r.gE(r).a)
r=$.Q()
q=r.b
q===$&&A.b()
p=y.G
o=q.R("budgets").al(0,"wedding_id, total").dE("wedding_id",s).b6(new B.cHl(),p)
n=r.b.R("budget_categories").al(0,"wedding_id, amount").dE("wedding_id",s).b6(new B.cHm(),p)
m=r.b.R("expenses").al(0,"wedding_id, amount, paid").dE("wedding_id",s).b6(new B.cHn(),p)
p=y.N
s=y.i
r=A.F(p,s)
d=q=y.P
a0=J
x=3
return A.d(o,$async$$1)
case 3:d,l=a0.bi(a3,q),k=A.u(l),l=new A.aj(l,l.gA(l),k.i("aj<V.E>")),k=k.i("V.E")
case 4:if(!l.q()){x=5
break}j=l.d
if(j==null)j=k.a(j)
i=J.a6(j)
r.j(0,A.a0(i.h(j,"wedding_id")),A.dt(i.h(j,"total")))
x=4
break
case 5:h=A.F(p,s)
d=J
x=6
return A.d(n,$async$$1)
case 6:l=d.bi(a3,q),k=A.u(l),l=new A.aj(l,l.gA(l),k.i("aj<V.E>")),k=k.i("V.E")
case 7:if(!l.q()){x=8
break}j=l.d
if(j==null)j=k.a(j)
i=J.a6(j)
g=A.a0(i.h(j,"wedding_id"))
f=h.h(0,g)
if(f==null)f=0
j=A.aF(i.h(j,"amount"))
if(j==null)j=null
h.j(0,g,f+(j==null?0:j))
x=7
break
case 8:e=A.F(p,s)
d=J
x=9
return A.d(m,$async$$1)
case 9:s=d.bi(a3,q),q=A.u(s),s=new A.aj(s,s.gA(s),q.i("aj<V.E>")),q=q.i("V.E")
case 10:if(!s.q()){x=11
break}p=s.d
if(p==null)p=q.a(p)
l=J.a6(p)
if(J.o(l.h(p,"paid"),!0)){x=10
break}g=A.a0(l.h(p,"wedding_id"))
k=e.h(0,g)
if(k==null)k=0
p=A.aF(l.h(p,"amount"))
if(p==null)p=null
e.j(0,g,k+(p==null?0:p))
x=10
break
case 11:s=A.a([],y.n)
for(u=u.gW(t);u.q();){q=u.gE(u)
p=q.a
l=r.h(0,p)
q=l==null?q.as:l
if(q==null)q=0
l=h.h(0,p)
if(l==null)l=0
k=e.h(0,p)
s.push(new A.aNG([p,l,q,k==null?0:k]))}v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1295}
B.cHk.prototype={
$1(d){return d.c},
$S:145}
B.cHl.prototype={
$1(d){return d},
$S:42}
B.cHm.prototype={
$1(d){return d},
$S:42}
B.cHn.prototype={
$1(d){return d},
$S:42}
B.b4x.prototype={
$2(d,e){return d+e.a.b},
$S:z+4}
B.b6a.prototype={
$1(d){return d.w},
$S:z+0}
B.b6b.prototype={
$1(d){return!d.w},
$S:z+0}
B.b67.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.b68.prototype={
$0(){return this.a.bY(0,this.b)},
$S:1}
B.b69.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.bLO.prototype={
$0(){return this.a.y=!0},
$S:0}
B.bLP.prototype={
$0(){return this.a.y=!1},
$S:0}
B.bM5.prototype={
$0(){return this.a.gS().a0(0,$.CK().gb1(),y.x).Zv(0).ei(new B.bM4())},
$S:1}
B.bM4.prototype={
$1(d){},
$S:13}
B.bLK.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bLM.prototype={
$1(d){return A.CG(C.k.a9(d,0),A.aU("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bLN(),null)+" \u20ac"},
$S:106}
B.bLN.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:47}
B.bLL.prototype={
$1(d){var x,w=this,v=A.a([],y.s),u=w.a
if(u!=null)v.push(u)
u=w.b
x=u!=null
if(x&&u>0)v.push("teto de "+A.p(w.c.$1(u)))
v=C.e.a1(v," \xb7 ")
u=x&&u>0?u:null
return new B.O0(v,u,w.d,null)},
$S:z+8}
B.bLU.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.bLV.prototype={
$1(d){return d.x!==C.e3&&d.b===this.a},
$S:52}
B.bM3.prototype={
$2(d,e){return A.jg(d,this.a.k7(e))},
$1(d){return this.$2(d,null)},
$S:1298}
B.bLW.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bLX.prototype={
$1(d){var x=d.a
return x.b>0||x.d>0},
$S:z+9}
B.bLY.prototype={
$0(){return this.a.It(this.b.a)},
$S:0}
B.bLZ.prototype={
$0(){var x=this.a
return x.p(new B.bLT(x))},
$S:0}
B.bLT.prototype={
$0(){return this.a.w=D.J8},
$S:0}
B.bM_.prototype={
$0(){var x=this.a
return x.p(new B.bLS(x))},
$S:0}
B.bLS.prototype={
$0(){return this.a.w=D.abR},
$S:0}
B.bM0.prototype={
$0(){var x=this.a
return x.p(new B.bLR(x))},
$S:0}
B.bLR.prototype={
$0(){return this.a.w=D.abQ},
$S:0}
B.bM1.prototype={
$0(){var x=this.a
return x.p(new B.bLQ(x))},
$S:0}
B.bLQ.prototype={
$0(){var x=this.a
return x.x=!x.x},
$S:0}
B.bM2.prototype={
$0(){return B.Cz(this.a.gS().a0(0,$.cp(),y.v).b.a)},
$S:z+10}
B.cDD.prototype={
$1(d){var x=null,w=this.b
return new A.eU(A.h(this.a,x,x,x,x,x,x,x),A.cr(x,C.a9,!0,x,!0,C.x,x,A.ct(),w,x,x,x,x,x,2,D.aFs,C.a0,!0,x,!0,x,!1,x,C.aD,x,x,x,x,C.hi,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.am,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.ay,x,C.b3,x,x,x,x),A.a([new A.al(A.cP(C.d3,x,x,new B.cDB(d),x,x),x),new A.al(A.bC(C.dy,new B.cDC(d,w),x),x)],y.p),x)},
$S:18}
B.cDB.prototype={
$0(){return A.ap(this.a,!1).by()},
$S:0}
B.cDC.prototype={
$0(){var x=A.ap(this.a,!1),w=C.f.C(this.b.a.a)
w=A.aY(w," ","")
return x.aq(A.f3(A.aY(w,",",".")))},
$S:0}
B.cDN.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bw(2100,1,1,0,0)
x=e.r
return w.bA(0,x==null?A.bw(2100,1,1,0,0):x)},
$S:z+3}
B.bOf.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.bOh.prototype={
$0(){return A.bQ(null,new B.bOi(this.a),!1,this.b,!0,!0,null,y.H)},
$S:0}
B.bOi.prototype={
$1(d){return new B.XB(this.a.e.a,null)},
$S:z+11}
B.bOg.prototype={
$0(){return B.alb(this.b,this.c,this.a.e.a.a,0)},
$S:0}
B.bL9.prototype={
$0(){var x=this.a
A.ap(x,!1).by()
A.ae(x).ag("/bookings",null,y.X)},
$S:0}
B.bL8.prototype={
$3(d,e,f){return A.kt(A.b4(C.iS,this.a,null,null,null),C.t,!0)},
$S:85}
B.bY4.prototype={
$1(d){var x,w,v=null
this.a.a0(0,$.amx().gb1(),y.h).Oz(d.a)
x=this.b.O(y.q).f
w='"'+d.c
x.a3(A.c6(v,v,v,v,v,C.x,v,A.h(d.w?w+'" marcada como por pagar.':w+'" marcada como paga.',v,v,v,v,v,v,v),v,C.S,v,v,v,v,v,v,v,v,v,v))},
$S:z+12}
B.bY0.prototype={
$0(){var x=this
return A.rG(x.a,x.b,C.f.bF(x.c.a,x.d+5),null,null,null)},
$S:0}
B.bY1.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0}
B.bY2.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bY3.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bIP.prototype={
$0(){return this.a.p(new B.bIO())},
$S:0}
B.bIO.prototype={
$0(){},
$S:0}
B.bIQ.prototype={
$0(){return this.a.p(new B.bIN())},
$S:0}
B.bIN.prototype={
$0(){},
$S:0}
B.bIC.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:47}
B.bID.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bIM.prototype={
$1(d){return C.f.aO(C.j.k(d),2,"0")},
$S:30}
B.bII.prototype={
$1(d){var x=this.a
return x.p(new B.bIH(x,d))},
$S:128}
B.bIH.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.bIJ.prototype={
$0(){var x=this.a
return x.p(new B.bIG(x))},
$S:0}
B.bIG.prototype={
$0(){return this.a.w=!1},
$S:0}
B.bIK.prototype={
$0(){var x=this.a
return x.p(new B.bIF(x))},
$S:0}
B.bIF.prototype={
$0(){return this.a.w=!0},
$S:0}
B.bIL.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=new A.aa(Date.now(),0,!1)
s=v.a
r=s.f
if(r==null)r=t
x=2
return A.d(S.aVW(v.b,A.bw(A.aD(t)-1,1,1,0,0),r,A.bw(A.aD(t)+5,12,31,0,0),"Data do pagamento"),$async$$0)
case 2:u=e
if(u!=null&&s.c!=null)s.p(new B.bIE(s,u))
return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
B.bIE.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.bOj.prototype={
$1(d){return d.a===this.a.e.a},
$S:z+14}
B.bOk.prototype={
$1(d){return d.d==this.a.e.c},
$S:z+0}
B.bOl.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bw(2100,1,1,0,0)
x=e.r
return w.bA(0,x==null?A.bw(2100,1,1,0,0):x)},
$S:z+3}
B.bOm.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.bOn.prototype={
$1(d){return C.e.u(this.a,d.a)},
$S:z+15}
B.bOo.prototype={
$0(){var x=this.c
return B.alb(this.a,this.b,x.a,x.d)},
$S:0}
B.bOp.prototype={
$1(d){return this.a.a0(0,$.amx().gb1(),y.h).Oz(this.b.a)},
$S:138}
B.bJL.prototype={
$1(d){return d.c},
$S:145}
B.bJR.prototype={
$2(d,e){return A.jg(d,this.a.k7(e))},
$S:43}
B.bJO.prototype={
$0(){return D.bLc},
$S:83}
B.bJN.prototype={
$2(d,e){return A.JS(A.a([new A.h7("Tentar outra vez",new B.bJE(this.a),!1,null)],y.p),C.eT,"Verifica a liga\xe7\xe3o e tenta outra vez.","N\xe3o foi poss\xedvel carregar")},
$S:1299}
B.bJE.prototype={
$0(){return this.a.aj($.d1V())},
$S:0}
B.bJM.prototype={
$1(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="em todos os eventos",g=this.a,f=new B.bJP(g),e=new B.bJQ(g,this.b),d=J.cb(a4),a0=d.cQ(a4,0,new B.bJF()),a1=d.cQ(a4,0,new B.bJG(f)),a2=d.cQ(a4,0,new B.bJH(e)),a3=y.N
a3=A.F(a3,a3)
for(x=J.an(this.c);x.q();){w=x.gE(x)
v=w.a
u=w.d
t=u==null||u.length===0
w=w.c
s=C.f.BY(t?w:w+" & "+u)
a3.j(0,v,s.length===0?s:s[0].toUpperCase()+C.f.bF(s,1))}x=A.aL(a1,!1)
w=a0>0
v=w?"de "+A.aL(a0,!1):"gastos"
u=w?C.k.ah(a1/a0,0,1):0
t=d.gA(a4)
r=d.gA(a4)===1?"evento":"eventos"
w=w?" \xb7 "+C.k.aP(a1/a0*100)+"% dos tetos":""
x=A.vm(i,""+t+" "+r+w,"Todos os eventos",C.hH,u,v,x)
v=y.p
u=A.a([new A.E1(A.a([new A.ld("Gasto",A.aL(a1,!1),h,i),new A.ld("Por pagar",A.aL(a2,!1),h,i)],y.Q),i)],v)
d=d.gA(a4)
w=A.a([],v)
for(t=A.eo(a4,0,y.A),r=J.an(t.a),q=t.b,t=new A.bW(r,q,A.u(t).i("bW<1>")),p=y.s;t.q();){o={}
n=t.c
n=n>=0?new A.W(q+n,r.gE(r)):A.am(A.c0())
o.a=null
m=n.b
o.a=m
l=A.a([],v)
if(n.a>0)l.push(C.iI)
n=a3.h(0,m.a[0])
n=A.h(n==null?"Evento":n,1,C.a1,i,i,C.aa,i,i)
k=o.a.a[2]
k=A.a([k>0?"Teto "+A.aL(k,!1):"Sem teto"],p)
j=o.a.a
if(j[3]+e.$1(j[0])>0){j=o.a.a
k.push("por pagar "+A.aL(j[3]+e.$1(j[0]),!1))}n=A.w(A.a([n,C.aS,A.h(C.e.a1(k," \xb7 "),i,i,i,i,C.L,i,i)],v),C.G,C.h,C.l)
k=o.a.a
l.push(new A.iF(A.B(i,A.N(A.a([new A.bI(1,C.au,n,i),C.ag,A.h(A.aL(k[1]+f.$1(k[0]),!1),i,i,i,i,C.aa,i,i),C.bg,C.jZ],v),C.u,C.h,C.l,0,i),C.r,C.at,C.cJ,i,i,i,i,C.co,i,i,i),new B.bJI(o,g),i,i))
C.e.n(w,l)}return A.w(A.a([x,new A.c1("N\xfameros",i,u,16,i),new A.c1("Por evento \xb7 "+d,i,w,16,i),D.aB1],v),C.E,C.h,C.l)},
$S:1300}
B.bJP.prototype={
$1(d){return J.dN(this.a.e,new B.bJC(d)).cQ(0,0,new B.bJD())},
$S:193}
B.bJC.prototype={
$1(d){return d.b===this.a&&d.x!==C.e3},
$S:52}
B.bJD.prototype={
$2(d,e){return d+e.w},
$S:480}
B.bJQ.prototype={
$1(d){return J.dN(this.a.e,new B.bJJ(d)).cQ(0,0,new B.bJK(this.b))},
$S:193}
B.bJJ.prototype={
$1(d){return d.b===this.a&&d.x!==C.e3},
$S:52}
B.bJK.prototype={
$2(d,e){var x,w
if(e.y!=null){x=e.z
if(x==null)x=0
x=this.a.$2(x,e.w)}else x=0
if(e.at!=null){w=e.ax
if(w==null)w=0
w=this.a.$2(w,e.w)}else w=0
return d+x+w},
$S:480}
B.bJF.prototype={
$2(d,e){return d+e.a[2]},
$S:261}
B.bJG.prototype={
$2(d,e){var x=e.a
return d+x[1]+this.a.$1(x[0])},
$S:261}
B.bJH.prototype={
$2(d,e){var x=e.a
return d+x[3]+this.a.$1(x[0])},
$S:261}
B.bJI.prototype={
$0(){return this.b.f.$1(this.a.a.a[0])},
$S:0}
B.aZu.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u,u=a._instance_1u
x(B,"dKU","d__",16)
w(B,"dKT","drF",17)
v(B.DP.prototype,"giH","d0",5)
var t
u(t=B.acc.prototype,"gapx","TF",6)
v(t,"gaRI","Qa",7)
v(B.abR.prototype,"gaSU","aSV",13)
u(t=B.a8_.prototype,"gcS","cb",1)
u(t,"gc7","c0",1)
u(t,"gd1","ca",1)
u(t,"gcO","c9",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bv,[B.cHo,B.cHk,B.cHl,B.cHm,B.cHn,B.b6a,B.b6b,B.b67,B.b69,B.bM4,B.bLM,B.bLN,B.bLL,B.bLU,B.bLV,B.bM3,B.bLX,B.cDD,B.bOf,B.bOi,B.bL8,B.bY4,B.bIC,B.bIM,B.bII,B.bOj,B.bOk,B.bOm,B.bOn,B.bOp,B.bJL,B.bJM,B.bJP,B.bJC,B.bJQ,B.bJJ])
x(A.L,[B.DF,B.b4w,B.zU,B.Mv,B.a8d,B.aD4])
x(A.cL,[B.b4x,B.bLK,B.bLW,B.cDN,B.bOl,B.bJR,B.bJN,B.bJD,B.bJK,B.bJF,B.bJG,B.bJH])
w(B.DP,A.fq)
x(A.bN,[B.b68,B.bLO,B.bLP,B.bM5,B.bLY,B.bLZ,B.bLT,B.bM_,B.bLS,B.bM0,B.bLR,B.bM1,B.bLQ,B.bM2,B.cDB,B.cDC,B.bOh,B.bOg,B.bL9,B.bY0,B.bY1,B.bY2,B.bY3,B.bIP,B.bIO,B.bIQ,B.bIN,B.bID,B.bIH,B.bIJ,B.bIG,B.bIK,B.bIF,B.bIL,B.bIE,B.bOo,B.bJO,B.bJE,B.bJI,B.aZu])
w(B.acb,A.fk)
w(B.D8,A.dC)
w(B.acc,A.dx)
x(A.H,[B.aQs,B.aEr,B.aDZ,B.XY,B.aix,B.ao_])
x(A.ev,[B.aEs,B.aH5,B.XB,B.aD9])
w(B.O0,A.G)
w(B.abR,A.Z)
w(B.a8_,A.Vj)
w(B.atv,A.ch)})()
A.bq(b.typeUniverse,JSON.parse('{"DP":{"fq":["zU"]},"O0":{"G":[],"e":[],"f":[]},"XB":{"G":[],"e":[],"f":[]},"D8":{"G":[],"e":[],"f":[]},"acc":{"Z":["D8"]},"aQs":{"H":[],"e":[],"f":[]},"aEr":{"H":[],"e":[],"f":[]},"aEs":{"G":[],"e":[],"f":[]},"aDZ":{"H":[],"e":[],"f":[]},"aH5":{"G":[],"e":[],"f":[]},"XY":{"H":[],"e":[],"f":[]},"abR":{"Z":["O0"]},"aix":{"H":[],"e":[],"f":[]},"aD9":{"G":[],"e":[],"f":[]},"ao_":{"H":[],"e":[],"f":[]},"a8_":{"ag":[],"ce":["ag"],"ah":[],"f":[],"bt":[]},"atv":{"ch":[],"bs":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.A
return{l:x("ax<f8>"),k:x("ax<t<rM>>"),u:x("ax<t<fJ>>"),o:x("ax<t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>>"),y:x("ax<a4<c,t<c>>>"),f:x("aP"),x:x("zz"),b:x("uT"),d:x("rR"),j:x("k0"),Z:x("nD"),v:x("en"),_:x("i6"),h:x("DP"),g:x("zU"),D:x("r<DF>"),r:x("r<i6>"),Q:x("r<ld>"),F:x("r<eq>"),Y:x("r<a4<c,@>>"),n:x("r<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),E:x("r<a8d>"),c:x("r<Mv>"),s:x("r<c>"),p:x("r<e>"),R:x("t<fJ>"),t:x("t<f7>"),G:x("t<a4<c,@>>"),m:x("t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),P:x("a4<c,@>"),w:x("dD"),A:x("+eventId,spentByHand,total,unpaidByHand(c,T,T,T)"),e:x("lV"),N:x("c"),B:x("aD4"),q:x("dk"),i:x("T"),z:x("@"),S:x("v"),X:x("L?"),T:x("c?"),I:x("T?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.afz=new A.aP(0,1/0,32,1/0)
D.aue=new A.a3(8,5,6,5)
D.chI=new A.E("Prazo",null,C.aa,null,null,null,null,null,null,null)
D.azG=new A.bI(1,C.au,D.chI,null)
D.bz_=x([],y.r)
D.azX=new B.zU(!1,D.bz_)
D.aB_=new A.fL("Os pagamentos que fazes por fora: \xabMarcar pago\xbb quando pagares.",10,null)
D.aB1=new A.fL("Toca num evento para ver os pagamentos e as categorias dele.",12,null)
D.aBj=new A.fL("Sem pagamentos nesta vista.",8,null)
D.aES=new A.dI(null,null,null,null,null,null,null,null,null,null,"Ex.: vestido, convites, alian\xe7as",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aT,null,null,C.aT,C.aT,!0,null,null,null,null)
D.aFe=new A.dI(null,null,null,null,null,null,null,null,null,null,"0,00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aT,null,null,C.aT,C.aT,!0,null,null,null,null)
D.aFs=new A.dI(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"\u20ac",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aHa=new A.dX("Pago",C.cW,null)
D.aHh=new A.dX("Por pagar",C.hF,null)
D.aHp=new A.li("Or\xe7amento","Todos os teus eventos",null)
D.aHv=new A.li("Or\xe7amento",null,null)
D.bye=x(["catering"],y.s)
D.bzi=x([],y.D)
D.bzj=x([],y.n)
D.bzJ=x(["flowers_decor"],y.s)
D.bBd=x(["music_dj","bands_musicians"],y.s)
D.bBK=x(["photography"],y.s)
D.bCY=x(["venue"],y.s)
D.aEH=new A.vh("Ainda n\xe3o h\xe1 despesas nesta categoria.",C.kH,null)
D.bKz=new A.S(C.fZ,D.aEH,null)
D.ca1=new A.E("A despesa precisa de um t\xedtulo",null,C.l7,null,null,null,null,null,null,null)
D.bLa=new A.S(T.NJ,D.ca1,null)
D.bLc=new A.S(P.uQ,C.f3,null)
D.bYg=new A.vX(!1,6,!0,null)
D.c4d=new A.O(!0,C.z,null,null,null,null,14,C.d0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c6o=new A.O(!0,null,null,null,null,null,null,C.d0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aaA=new A.O(!0,C.z,null,null,null,null,40,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8f=new A.E("Indica um valor v\xe1lido",null,C.l7,null,null,null,null,null,null,null)
D.c8A=new A.E("Nova despesa",null,C.b4,null,null,null,null,null,null,null)
D.c91=new A.E("\u20ac",null,D.aaA,null,null,null,null,null,null,null)
D.c9D=new A.E("VALOR",null,C.aH,null,null,null,null,null,null,null)
D.ce5=new A.E("Fica s\xf3 no or\xe7amento: os pagamentos que juntas \xe0 m\xe3o fazem-se fora da app.",null,C.bP,null,null,null,null,null,null,null)
D.J8=new B.acb(0,"all")
D.abQ=new B.acb(1,"paid")
D.abR=new B.acb(2,"pending")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dYn","d1V",()=>C.bG.$1$1(new B.cHo(),y.m))
x($,"dZd","amx",()=>A.n1(B.dKT(),null,!1,null,null,y.h,y.g))})()};
(a=>{a["L2I2ukF+9p+q7/lIOJfSYUgumm0="]=a.current})($__dart_deferred_initializers__);