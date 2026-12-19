((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,M,N,O,P,E,Q,R,F,S,G,I,T,H,U,B={cHc:function cHc(){},cH8:function cH8(){},cH9:function cH9(){},cHa:function cHa(){},cHb:function cHb(){},
dJR(d,e){var x,w,v,u=A.a([],y.D)
for(x=d.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v)u.push(new B.DE(x[v]))
return new B.b4u(d.b,u)},
DE:function DE(d){this.a=d},
b4u:function b4u(d,e){this.a=d
this.b=e},
b4v:function b4v(){},
cZO(d){var x="category",w="due_date",v=J.a6(d),u=A.a0(v.h(d,"id")),t=A.a0(v.h(d,"wedding_id")),s=A.a0(v.h(d,"title")),r=B.dG2(B.deI(A.x(v.h(d,x)))),q=B.deI(A.x(v.h(d,x))),p=A.ds(v.h(d,"amount")),o=v.h(d,w)==null?null:A.d9(A.a0(v.h(d,w)))
v=A.dT(v.h(d,"paid"))
return new G.i6(u,t,s,r,q,p,o,v===!0)},
deI(d){var x
A:{if(d==null||""===d){x=null
break A}if("music"===d){x="music_dj"
break A}if("decoration"===d){x="flowers_decor"
break A}x=d
break A}return x},
dG2(d){var x
A:{if("venue"===d){x=E.xU
break A}if("catering"===d){x=E.xQ
break A}if("photography"===d){x=E.xR
break A}if("music_dj"===d||"bands_musicians"===d){x=E.xS
break A}if("flowers_decor"===d){x=E.xT
break A}x=null
break A}return x},
dru(){return new B.DO()},
zS:function zS(d,e){this.a=d
this.b=e},
b68:function b68(){},
b69:function b69(){},
DO:function DO(){this.b=this.x=null},
b65:function b65(){},
b66:function b66(d,e){this.a=d
this.b=e},
b67:function b67(d){this.a=d},
Cx(d){var x=0,w=A.n(y.e),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Cx=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(F.ali(),$async$Cx)
case 3:u=$.Q()
t=u.b
t===$&&A.b()
x=4
return A.d(t.R("events").al(0,"partner_name_1, partner_name_2").V("id",d).cd(),$async$Cx)
case 4:s=f
x=5
return A.d(u.b.R("bookings").al(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").V("wedding_id",d).cK(0,"event_date",!1),$async$Cx)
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
return A.d(t.R("payments").al(0,"booking_id, type, status, amount, paid_at, due_at, provider").dE("booking_id",u).tv(0,"created_at"),$async$Cx)
case 9:q=f
case 7:u=$.Q()
t=u.b
t===$&&A.b()
x=10
return A.d(t.R("expenses").al(0,"title, category, amount, due_date, paid").V("wedding_id",d).tv(0,"due_date"),$async$Cx)
case 10:p=f
x=11
return A.d(u.b.R("budget_categories").al(0,"name, amount").V("wedding_id",d).tv(0,"position"),$async$Cx)
case 11:o=f
x=12
return A.d(u.b.R("budgets").al(0,"total").V("wedding_id",d).cd(),$async$Cx)
case 12:n=f
m=F.cZz(F.cE3(s),"Gastos e parceiros",r,q,!1)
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
g=g==null?null:g.dH()}u.push(new B.Mu(j,i,h,g,J.o(k.h(l,"paid"),!0)))}t=A.a([],y.E)
for(l=J.an(o);l.q();){k=l.gE(l)
j=J.a6(k)
i=j.h(k,"name")
i=J.cy(i==null?"":i)
k=j.h(k,"amount")
if(!(typeof k=="number")){k=A.f3(A.p(k))
if(k==null)k=0}t.push(new B.a8d(i,k))}l=n==null?null:F.d_7(J.i(n,"total"))
v=new F.lU(m.a,m.b,m.c,m.d,u,t,l)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Cx,w)},
Mu:function Mu(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a8d:function a8d(d,e){this.a=d
this.b=e},
doP(){return new B.D7(null)},
aUP(d,e,f){var x=0,w=A.n(y.I),v,u,t
var $async$aUP=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:u=f===0?"":C.k.aa(f,0)
x=3
return A.d(A.hf(!0,new B.cDs(e,new A.aH(new A.bG(u,C.aG,C.az),$.aa())),d,y.i),$async$aUP)
case 3:t=h
if(t==null||t<0){v=null
x=1
break}v=t
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aUP,w)},
alb(d,e,f,g){return B.dFQ(d,e,f,g)},
dFQ(d,e,f,g){var x=0,w=A.n(y.H),v,u=2,t=[],s,r,q
var $async$alb=A.j(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:x=3
return A.d(B.aUP(d,"Teto para "+f,g),$async$alb)
case 3:r=i
if(r==null){x=1
break}u=5
x=8
return A.d(e.a0(0,$.CI().gb1(),y.x).OB(f,r),$async$alb)
case 8:u=2
x=7
break
case 5:u=4
q=t.pop()
if(d.e!=null)d.O(y.q).f.a4(H.HW)
x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$alb,w)},
dcI(d){var x=A.U(d,y._)
C.e.cv(x,new B.cDC())
return x},
ddb(d){var x=C.f.aP(C.j.k(A.ax(d)),2,"0"),w=C.f.aP(C.j.k(A.ap(d)),2,"0"),v=A.aD(d)===A.aD(new A.ab(Date.now(),0,!1))?"":"/"+A.aD(d)
return x+"/"+w+v},
cYX(d){var x,w,v,u
if(d===C.k.hB(d))x=C.k.aa(d,0)
else{w=C.k.aa(d,2)
x=A.aY(w,".",",")}v=x.split(",")
u=A.CE(v[0],A.aU("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bIv(),null)
return(v.length>1?u+","+v[1]:u)+" \u20ac"},
acb:function acb(d,e){this.a=d
this.b=e},
D7:function D7(d){this.a=d},
acc:function acc(d){var _=this
_.w=d
_.y=_.x=!1
_.d=$
_.c=_.a=null},
bLH:function bLH(d){this.a=d},
bLI:function bLI(d){this.a=d},
bLZ:function bLZ(d){this.a=d},
bLY:function bLY(){},
bLD:function bLD(){},
bLF:function bLF(){},
bLG:function bLG(){},
bLE:function bLE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bLN:function bLN(){},
bLO:function bLO(d){this.a=d},
bLX:function bLX(d){this.a=d},
bLP:function bLP(){},
bLQ:function bLQ(){},
bLR:function bLR(d,e){this.a=d
this.b=e},
bLS:function bLS(d){this.a=d},
bLM:function bLM(d){this.a=d},
bLT:function bLT(d){this.a=d},
bLL:function bLL(d){this.a=d},
bLU:function bLU(d){this.a=d},
bLK:function bLK(d){this.a=d},
bLV:function bLV(d){this.a=d},
bLJ:function bLJ(d){this.a=d},
bLW:function bLW(d){this.a=d},
cDs:function cDs(d,e){this.a=d
this.b=e},
cDq:function cDq(d){this.a=d},
cDr:function cDr(d,e){this.a=d
this.b=e},
cDC:function cDC(){},
aQr:function aQr(d,e,f){this.c=d
this.d=e
this.a=f},
aEq:function aEq(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aEr:function aEr(d,e){this.e=d
this.a=e},
bO8:function bO8(){},
bOa:function bOa(d,e){this.a=d
this.b=e},
bOb:function bOb(d){this.a=d},
bO9:function bO9(d,e,f){this.a=d
this.b=e
this.c=f},
aDY:function aDY(d,e){this.c=d
this.a=e},
bL2:function bL2(d){this.a=d},
bL1:function bL1(d){this.a=d},
aH4:function aH4(d,e,f,g){var _=this
_.e=d
_.f=e
_.r=f
_.a=g},
bXU:function bXU(d,e){this.a=d
this.b=e},
bXQ:function bXQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bXR:function bXR(d){this.a=d},
bXS:function bXS(d,e){this.a=d
this.b=e},
bXT:function bXT(d,e){this.a=d
this.b=e},
XY:function XY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aD3:function aD3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
O_:function O_(d,e,f,g){var _=this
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
bII:function bII(d){this.a=d},
bIH:function bIH(){},
bIJ:function bIJ(d){this.a=d},
bIG:function bIG(){},
bIv:function bIv(){},
bIw:function bIw(d){this.a=d},
bIF:function bIF(){},
bIB:function bIB(d){this.a=d},
bIA:function bIA(d,e){this.a=d
this.b=e},
bIC:function bIC(d){this.a=d},
bIz:function bIz(d){this.a=d},
bID:function bID(d){this.a=d},
bIy:function bIy(d){this.a=d},
bIE:function bIE(d,e){this.a=d
this.b=e},
bIx:function bIx(d,e){this.a=d
this.b=e},
XB:function XB(d,e){this.e=d
this.a=e},
bOc:function bOc(d){this.a=d},
bOd:function bOd(d){this.a=d},
bOe:function bOe(){},
bOf:function bOf(){},
bOg:function bOg(d){this.a=d},
bOh:function bOh(d,e,f){this.a=d
this.b=e
this.c=f},
bOi:function bOi(d,e){this.a=d
this.b=e},
aix:function aix(d,e,f){this.c=d
this.d=e
this.a=f},
aD8:function aD8(d,e,f){this.e=d
this.f=e
this.a=f},
bJE:function bJE(){},
bJK:function bJK(d){this.a=d},
bJH:function bJH(){},
bJG:function bJG(d){this.a=d},
bJx:function bJx(d){this.a=d},
bJF:function bJF(d,e,f){this.a=d
this.b=e
this.c=f},
bJI:function bJI(d){this.a=d},
bJv:function bJv(d){this.a=d},
bJw:function bJw(){},
bJJ:function bJJ(d,e){this.a=d
this.b=e},
bJC:function bJC(d){this.a=d},
bJD:function bJD(d){this.a=d},
bJy:function bJy(){},
bJz:function bJz(d){this.a=d},
bJA:function bJA(d){this.a=d},
bJB:function bJB(d,e){this.a=d
this.b=e},
ao_:function ao_(d,e){this.c=d
this.a=e},
aZs:function aZs(d){this.a=d},
btc(d,e){return d},
a8_:function a8_(d,e,f,g,h){var _=this
_.T=d
_.aB=e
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
atu:function atu(d,e){this.c=d
this.a=e},
dhS(d){var x
switch(d){case E.xU:x=D.bCV
break
case E.xQ:x=D.byb
break
case E.xR:x=D.bBH
break
case E.xS:x=D.bBa
break
case E.xT:x=D.bzG
break
default:x=C.a8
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
B.DE.prototype={
gar(d){return this.a.a}}
B.b4u.prototype={
gq3(){return C.e.cQ(this.b,0,new B.b4v())},
gaBW(){var x=this.a
return x===0?0:C.k.ah(this.gq3()/x,0,1)}}
B.zS.prototype={
gbzP(){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.U(new A.a7(x,new B.b68(),w),w.i("y.E"))
return x},
gbA9(d){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.U(new A.a7(x,new B.b69(),w),w.i("y.E"))
return x},
ax3(d,e){var x=e==null?this.a:e
return new B.zS(x,d==null?this.b:d)},
im(d){return this.ax3(null,d)},
awM(d){return this.ax3(d,null)}}
B.DO.prototype={
d0(){var x=y.T,w=this.x=A.eS(this).G(A.cA($.cp(),new B.b65(),y.v,x),x)
if(w!=null)A.jI(new B.b66(this,w),y.H)
return D.azW},
bY(d,e){return this.bxf(0,e)},
bxf(d,e){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$bY=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sZ(0,v.gZ(0).im(!0))
u=$.Q().b
u===$&&A.b()
t=B
s=!1
r=J
x=2
return A.d(u.R("expenses").cu(0).V("wedding_id",e).cK(0,"created_at",!0),$async$bY)
case 2:v.sZ(0,new t.zS(s,r.dm(g,B.dKI(),y._).bx(0)))
return A.l(null,w)}})
return A.m($async$bY,w)},
Vu(d){return this.bna(d)},
bna(d){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$Vu=A.j(function(e,f){if(e===1)return A.k(f,w)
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
return A.d(r.dc(0,u).cu(0).e9(0),$async$Vu)
case 2:s=f
r=v.gZ(0)
u=A.U(v.gZ(0).b,y._)
u.push(B.cZO(s))
v.sZ(0,r.awM(u))
return A.l(null,w)}})
return A.m($async$Vu,w)},
Oy(d){return this.bCI(d)},
bCI(d){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p,o,n,m,l
var $async$Oy=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=C.e.lb(v.gZ(0).b,new B.b67(d))
m=$.Q().b
m===$&&A.b()
u=y.z
l=B
x=2
return A.d(m.R("expenses").bg(0,A.R(["paid",!n.w,"updated_at",new A.ab(Date.now(),0,!1).cP()],u,u)).V("id",d).cu(0).e9(0),$async$Oy)
case 2:t=l.cZO(f)
u=v.gZ(0)
m=A.a([],y.r)
for(s=v.gZ(0).b,r=s.length,q=t.a,p=0;p<s.length;s.length===r||(0,A.I)(s),++p){o=s[p]
if(o.a===q)m.push(t)
else m.push(o)}v.sZ(0,u.awM(m))
return A.l(null,w)}})
return A.m($async$Oy,w)}}
B.Mu.prototype={}
B.a8d.prototype={
gar(d){return this.a}}
B.acb.prototype={
I(){return"_BudgetFilter."+this.b}}
B.D7.prototype={
P(){return new B.acc(D.J7)}}
B.acc.prototype={
TF(d){return this.bd0(d)},
bd0(d){var x=0,w=A.n(y.H),v,u=this,t,s,r
var $async$TF=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(d==null){u.p(new B.bLH(u))
x=1
break}u.p(new B.bLI(u))
t=u.gS()
s=$.cp()
r=t.a0(0,s,y.v).b
x=d!==(r==null?null:r.a)?3:4
break
case 3:x=5
return A.d(t.a0(0,s.gb1(),y.Z).al(0,d),$async$TF)
case 5:case 4:case 1:return A.l(v,w)}})
return A.m($async$TF,w)},
ad(){this.ao()
A.jI(new B.bLZ(this),y.H)},
Q9(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$Q9=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:o=u.gS()
n=$.amx()
m=y.h
l=o.a0(0,n.gb1(),m).x
if(l==null){x=1
break}t=o.a0(0,$.CI(),y.b).b
s=t==null?null:t.b
r=C.e.cQ(o.a0(0,n,y.g).b,0,new B.bLD())
t=o.a0(0,$.cp(),y.v).b
q=t==null?null:t.gcw()
t=u.c
t.toString
x=3
return A.d(A.bV(null,new B.bLE(q,s,new B.bLF(),r),!1,t,!0,!0,null,y.B),$async$Q9)
case 3:p=e
if(p==null){x=1
break}o=o.a0(0,n.gb1(),m)
n=p.a
m=p.b
t=p.c
o.Vu(new G.i6("",l,n,null,p.d,m,t,p.e))
case 1:return A.l(v,w)}})
return A.m($async$Q9,w)},
t(a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="pagamento",a0="pagamentos",a1=f.gS(),a2=a1.G($.CI(),y.b),a3=a1.G($.I2(),y.d),a4=a1.G($.amx(),y.g),a5=a2.b,a6=a5==null?e:B.dJR(a5,a3.b)
a5=A.iP(a1.G($.iy(),y.u),y.R)
x=a5==null?e:a5.b.a
if(x==null)x=C.j0
a5=y.T
w=a1.G(A.cA($.cp(),new B.bLN(),y.v,a5),a5)
if(f.y){a1=f.gapt()
return A.cO(e,C.cS,A.nP(C.eZ,40,A.a([C.fC,D.aHn,K.cWn(a1,e),new B.aD8(x,a1,e)],y.p),e,!0,!1),!0,e)}v=J.dP(x,new B.bLO(w))
a1=a1.G($.uD(),y.l)
u=a1.gv(a1)
t=new B.bLX(u==null?C.fi:u)
a1=y._
a5=A.U(a4.gbzP(),a1)
for(s=v.a,r=J.cb(s),q=r.gW(s),p=v.b,o=v.$ti.i("fD<1>"),n=new A.fD(q,p,o);n.q();){m=q.gE(q)
l=m.CW
if(l>0)a5.push(new G.i6("booking:"+m.a+":paid",m.b,"Pago \xb7 "+m.c,e,e,t.$2(l,m.w),e,!0))}q=A.U(a4.gbA9(0),a1)
for(s=r.gW(s),o=new A.fD(s,p,o),p=y.r;o.q();){r=s.gE(s)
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
n.push(new G.i6("booking:"+l+":pay:"+m,k,"Restante \xb7 "+j,e,e,t.$2(i,r.w),r.ay,!1))}C.e.n(q,n)}switch(f.w.a){case 0:a1=A.U(B.dcI(q),a1)
C.e.n(a1,a5)
break
case 1:a1=a5
break
case 2:a1=B.dcI(q)
break
default:a1=e}h=C.e.cQ(q,0,new B.bLP())
s=a6==null
if(s)g=D.bzf
else{r=a6.b
p=A.a8(r).i("a7<1>")
g=A.U(new A.a7(r,new B.bLQ(),p),p.i("y.E"))}if(s)a1=D.bYd
else{s=f.gaRD()
r=y.p
p=A.a([new A.pu(A.a([new A.qM(s,"Nova despesa",e)],r),e),D.aHt,K.cWn(f.gapt(),w),new B.aQr(a6,new B.bLR(f,a6),e)],r)
if(a6.a>0||a5.length!==0||q.length!==0){o=A.aL(a6.gq3(),!1)
n=a5.length
m=n===1?d:a0
l=A.aL(h,!1)
k=q.length
j=k===1?d:a0
p.push(new A.c1("N\xfameros",e,A.a([new A.E0(A.a([new A.ld("Gasto",o,""+n+" "+m,e),new A.ld("Por pagar",l,""+k+" "+j,e)],y.Q),e)],r),16,e))}o=A.a([],r)
n=a5.length
if(n!==0||q.length!==0){m=q.length
l=f.w
C.e.n(o,A.a([new N.mf(A.a([new A.eq("Todos",l===D.J7,n+m,new B.bLS(f),e),new A.eq("Pendentes",l===D.abQ,m,new B.bLT(f),e),new A.eq("Pagos",l===D.abP,n,new B.bLU(f),e)],y.F),4,!0,e),C.ap],r))}o.push(new B.aH4(a1,s,a5.length===0&&q.length===0,e))
p.push(new A.c1("Pagamentos",e,o,16,e))
a1=A.a([new A.fK(g.length===0?"Aparecem sozinhas quando reservares parceiros ou juntares despesas.":"Aparecem sozinhas com as reservas e as despesas. Toca numa para lhe p\xf4r um teto.",0,e)],r)
if(g.length!==0)a1.push(new B.aEq(g,f.x,new B.bLV(f),e))
p.push(new A.c1("Categorias",e,a1,16,e))
p.push(new A.c1("Exportar",e,A.a([new F.DP("Gastos e parceiros",!1,new B.bLW(f),e)],r),16,e))
a1=A.nP(C.eZ,40,p,e,!0,!1)}return A.cO(e,C.cS,a1,!0,e)},
Is(d){return this.aYF(d)},
aYF(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Is=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.c
p.toString
x=3
return A.d(B.aUP(p,d===0?"Teto do or\xe7amento":"Mudar o teto",d),$async$Is)
case 3:r=f
if(r==null){x=1
break}u=5
x=8
return A.d(s.gS().a0(0,$.CI().gb1(),y.x).a_c(r),$async$Is)
case 8:u=2
x=7
break
case 5:u=4
o=t.pop()
p=s.c
if(p!=null)p.O(y.q).f.a4(H.HW)
x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Is,w)}}
B.aQr.prototype={
t(d){var x,w,v,u,t=this.c,s=t.a
if(s<=0){t=t.gq3()>0?"Gastos "+A.aL(t.gq3(),!1)+" \xb7 diz quanto querem gastar":"Diz quanto querem gastar e v\xeas quanto falta."
return A.vk(new A.h6("Definir o teto",this.d,!1,null),t,"Teto do or\xe7amento",C.hH,0,"por definir","\u2014")}x=C.k.aN(t.gaBW()*100)
w=s-t.gq3()<0?"Acima do teto":"Ainda tens"
v=A.aL(Math.abs(s-t.gq3()),!1)
s=A.aL(s,!1)
u=t.gaBW()
return A.aO(A.vk(H.a1P,"Gastos "+A.aL(t.gq3(),!1)+" \xb7 "+x+"% do teto",w,C.hH,u,"de "+s,v),this.d,"Mudar o teto do or\xe7amento")}}
B.aEq.prototype={
t(d){var x,w,v=this,u=v.d,t=u||v.c.length<=5,s=v.c,r=t?s:A.dq(s,0,A.eu(5,"count",y.S),A.a8(s).c).bx(0),q=y.p,p=A.a([],q)
for(x=r.length,w=0;w<r.length;r.length===x||(0,A.I)(r),++w)p.push(new B.aEr(r[w],null))
q=A.a([A.eQ(p,0)],q)
p=s.length
if(p>5){u=u?"Ver menos":"Ver todas ("+p+")"
q.push(new A.h6(u,v.e,!0,null))}return A.w(q,C.E,C.h,C.l)}}
B.aEr.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p=null,o=this.e.a,n=o.d,m=y.T,l=e.G(A.cA($.cp(),new B.bO8(),y.v,m),m)
if(l==null)x=C.r0
else{m=e.G($.d1J().$1(l),y.y)
m=m.gv(m)
x=m==null?C.r0:m}m=A.a([],y.s)
for(w=B.dhS(o.c),v=w.length,u=J.a6(x),t=0;t<v;++t){s=u.h(x,w[t])
if(s!=null)C.e.n(m,s)}w=n===0
r=w?0:o.b/n
v=new B.bOa(this,d)
if(w)return A.k0(!1,!1,p,v,A.aL(o.b,!1)+" gastos \xb7 sem teto",o.a,new A.mc("P\xf4r teto",new B.bO9(this,d,e),!0,p))
w=A.aL(o.b,!1)
u=A.aL(n,!1)
s=y.p
q=A.a([A.aG(new A.a4z(r,6,p),p,92)],s)
if(m.length!==0)C.e.n(q,A.a([C.aE,new B.ao_(m,p)],s))
return A.k0(!1,!1,p,v,w+" de "+u,o.a,A.w(q,C.dH,C.h,C.I))}}
B.aDY.prototype={
t(d){var x,w,v=null,u=$.ay,t=$.fc.c7(0.55),s=A.X(18),r=A.X(12),q=this.c,p=q.e
r=A.hX(r,A.aG(p==null?A.kt(A.b4(C.iS,u,v,v,v),C.t,!0):A.oo(p,144,new B.bL1(u),!1,C.bx,A.wA(),!1,v,v,v),48,48),C.bh)
p=A.h(q.b,1,C.a1,v,v,D.c46,v,v)
x=A.b4(C.ic,u,v,v,14)
w=q.d
q=w>0?q.gPH()+" \xb7 "+A.aL(w,!1):q.gPH()
w=y.p
return new A.S(C.e5,A.aO(A.B(v,A.N(A.a([r,C.al,A.a5(A.w(A.a([p,C.je,A.N(A.a([x,C.dM,new A.dg(1,C.bd,A.h(q,1,C.a1,v,v,A.aI(v,v,u,v,v,v,v,v,v,v,v,13,v,v,C.bm,v,v,!0,v,v,v,v,v,v,v,v),v,v),v)],w),C.u,C.h,C.l,0,v)],w),C.G,C.h,C.l),1),A.b4(C.h7,u,v,v,v)],w),C.u,C.h,C.l,0,v),C.r,v,v,new A.O(t,v,v,s,v,v,C.y),v,v,v,C.ei,v,v,v),new B.bL2(d),v),v)}}
B.aH4.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=this.e
if(i.length===0)return this.r?A.JR(A.a([new A.h6("+ Nova despesa",this.f,!0,j)],y.p),C.eR,"Aparecem aqui os das reservas e os que juntares \xe0 m\xe3o.","Ainda sem pagamentos"):D.aBi
x=new B.bXU(e,d)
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
l=m==null?"":" \xb7 at\xe9 "+B.ddb(m)
v.push(new A.td(new A.cg(p,44,j,!1,!0,j),o,r+" "+n+l,"Pagar",new B.bXQ(d,e,s,q),A.HX(m)===C.f8,j))
continue}p=r?new B.bXR(d):new B.bXS(x,s)
v.push(new B.XY(s,p,r||s.w?j:new B.bXT(x,s),j))}i=A.a([],w)
for(k=0;k<v.length;++k){u=A.a([],w)
if(k>0&&v[k] instanceof B.XY&&v[k-1] instanceof B.XY)u.push(C.iI)
u.push(v[k])
C.e.n(i,u)}i.push(D.aAZ)
return A.w(i,C.E,C.h,C.l)}}
B.XY.prototype={
t(d){var x=this.c,w=x.r,v=A.a([A.aL(x.f,!1)],y.s),u=x.w
if(!u&&w!=null)v.push("at\xe9 "+B.ddb(w))
v=C.e.a1(v," \xb7 ")
if(u)u=D.aH8
else{u=this.e
u=u!=null?new A.mc("Marcar pago",u,!0,null):D.aHf}return A.k0(!1,!1,null,this.d,v,x.c,u)}}
B.aD3.prototype={}
B.O_.prototype={
P(){var x=$.aa()
return new B.abR(new A.aH(C.aq,x),new A.aH(C.aq,x))}}
B.abR.prototype={
ad(){var x=this
x.ao()
x.d.am(0,new B.bII(x))
x.e.am(0,new B.bIJ(x))},
m(){var x=this.d,w=$.aa()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a6()},
gahH(){var x=C.f.C(this.e.a.a)
x=A.aY(x," ","")
return A.f3(A.aY(x,",","."))},
aSQ(){var x,w,v,u,t=this,s=t.gahH()
t.p(new B.bIw(t))
x=C.f.C(t.d.a.a)
if(x.length===0||s==null||s<=0)return
w=t.c
w.toString
w=A.aq(w,!1)
v=t.w
u=v?null:t.f
w.av(new B.aD3(x,s,u,t.r,v))},
asi(d,e,f,g,h){var x=null,w=h?C.fT:x,v=y.p,u=A.a5(A.w(A.a([A.h(d,x,x,x,x,C.ab,x,x),C.aS,A.h(e,x,x,x,x,C.L,x,x)],v),C.G,C.h,C.l),1),t=f?C.a4:x,s=f?x:A.bE(L.kw,1.5),r=f?C.qe:x
return A.bh(x,!0,x,A.d5(C.bu,A.B(x,A.N(A.a([u,A.B(x,r,C.r,x,x,new A.O(t,x,s,x,x,x,C.ar),x,24,x,x,x,x,24)],v),C.u,C.h,C.l,0,x),C.r,x,C.cJ,new A.O(x,x,w,x,x,x,C.y),x,x,x,C.h_,x,x,x),C.a0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,!1,C.b_),!1,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,C.a5,x)},
bju(d,e,f,g){return this.asi(d,e,f,g,!0)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.gahH()
if(i==null)i=0
x=k.a
w=x.d
v=w==null?j:w-x.e-i
x=k.d
u=C.f.C(x.a.a).length!==0&&i>0
w=new B.bIF()
t=y.w
s=A.aT(d,j,t).w
r=y.p
q=A.a([D.c8s],r)
q.push(A.h(k.a.c,j,j,j,j,C.L,j,j))
q=A.N(A.a([A.a5(A.w(q,C.G,C.h,C.l),1),C.a9],r),C.u,C.h,C.l,0,j)
p=A.X(22)
o=A.bE(C.z,1.5)
n=A.a([D.c9v,A.N(A.a([new B.atu(A.cr(j,C.a8,!1,j,!0,C.x,j,A.ct(),k.e,j,j,j,j,j,2,D.aFd,C.a0,!0,j,!0,j,!1,j,C.aD,j,j,j,j,C.hi,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.am,j,j,j,j,j,j,j,j,j,j,j,D.aaA,!0,C.dN,j,C.b3,j,j,j,j),j),C.bg,D.c8U],r),C.ew,C.bS,C.l,0,C.aM)],r)
if(v!=null){m=v>=0
l=m?"Ainda tens "+B.cYX(v)+" no teto":"Passa o teto em "+B.cYX(-v)
n.push(A.h(l,j,j,j,j,A.aI(j,j,m?C.V:C.bW,j,j,j,j,j,j,j,j,13,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j))}if(k.x&&i<=0)n.push(D.c87)
p=A.B(j,A.w(n,C.u,C.h,C.l),C.r,j,j,new A.O(C.t,j,o,p,j,j,C.y),j,j,j,C.bt,j,j,j)
o=A.h("O QU\xca",j,j,j,j,C.aI,j,j)
n=A.X(26)
m=k.x&&C.f.C(x.a.a).length===0?A.bE(C.bW,1.5):j
n=A.a([p,C.a_,new A.S(C.e5,o,j),A.B(C.bi,A.cr(j,C.a8,!1,j,!0,C.x,j,A.ct(),x,j,j,j,j,j,2,D.aER,C.a0,!0,j,!0,j,!1,j,C.aD,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.am,j,j,j,j,j,j,j,j,j,j,j,C.eH,!0,C.ay,j,C.fP,j,j,j,j),C.r,j,j,new A.O(C.ad,j,m,n,j,j,C.y),j,52,j,C.fg,j,j,j)],r)
if(k.x&&C.f.C(x.a.a).length===0)n.push(D.bL7)
n.push(C.a_)
n.push(new U.a1I(k.r,new B.bIB(k),j))
n.push(C.a_)
n.push(new A.S(C.e5,A.h("ESTADO",j,j,j,j,C.aI,j,j),j))
x=A.X(22)
p=k.w
o=!p
o=A.a([k.bju("Por pagar","Fica em \xabPor pagar\xbb at\xe9 marcares como pago.",o,new B.bIC(k)),k.asi("J\xe1 est\xe1 pago","Conta logo no \xabGasto\xbb.",p,new B.bID(k),o)],r)
if(!k.w){p=k.f
if(p==null)w="Opcional"
else{p=A.p(w.$1(A.ax(p)))
m=k.f
m.toString
m=A.p(w.$1(A.ap(m)))
w=k.f
w.toString
w=p+"/"+m+"/"+A.aD(w)}o.push(A.bh(j,!0,j,A.d5(C.bu,A.aG(A.N(A.a([D.azF,A.h(w,j,j,j,j,C.ce,j,j),C.dM,C.jY],r),C.u,C.h,C.l,0,j),56,j),C.a0,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new B.bIE(k,d),j,j,j,j,j,j,!1,C.b_),!1,j,j,j,!1,j,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,C.a5,j))}n.push(A.B(j,A.w(o,C.u,C.h,C.l),C.r,j,j,new A.O(C.ad,j,j,x,j,j,C.y),j,j,j,C.cN,j,j,j))
n.push(C.a_)
n.push(D.cdZ)
x=A.dU(A.w(n,C.E,C.h,C.l),C.x,j,C.ej,j,C.av)
t=A.aT(d,C.b5,t).w
w=A.cd(u?C.a4:C.a4.c7(0.35),j,j,C.t,j,j,C.aa,j,j,C.eI)
return new A.S(new A.a3(0,0,0,s.f.d),A.w(A.a([new A.S(C.jN,q,j),new A.dg(1,C.bd,x,j),new A.S(new A.a3(20,16,20,20+t.r.d),A.aG(new A.am(A.bD(A.h(u?"Guardar \xb7 "+B.cYX(i):"Guardar",j,j,j,j,j,j,j),k.gaSP(),w),j),52,j),j)],r),C.E,C.h,C.I),j)}}
B.XB.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=e.G($.CI(),y.b).b
if(j==null)x=k
else{j=j.c
j=A.f9(new A.a7(j,new B.bOc(l),A.a8(j).i("a7<1>")))
x=j}if(x==null)x=l.e
j=e.G($.amx(),y.g).b
w=A.a8(j).i("a7<1>")
v=A.U(new A.a7(j,new B.bOd(l),w),w.i("y.E"))
C.e.cv(v,new B.bOe())
j=y.T
u=e.G(A.cA($.cp(),new B.bOf(),y.v,j),j)
t=B.dhS(l.e.c)
if(u==null)s=I.Fr
else{j=e.G($.aWK().$1(u),y.k)
j=j.gv(j)
if(j==null)j=I.Fr
j=J.dP(j,new B.bOg(t))
s=A.U(j,j.$ti.i("y.E"))}j=A.aT(d,k,y.w).w
w=A.h(x.a,k,k,k,k,A.az(d).ok.r,k,k)
r=A.a5(new B.aix("Gasto",A.aL(x.b,!1),k),1)
q=x.d
p=y.p
q=A.a([C.a9,C.a_,w,C.aB,A.N(A.a([r,C.ag,A.a5(A.aO(new B.aix("Teto \xb7 tocar para mudar",q===0?"Definir":A.aL(q,!1),k),new B.bOh(d,e,x),k),1)],p),C.u,C.h,C.l,0,k)],p)
if(s.length!==0){w=A.a([C.br,A.h("Contratado na app",k,k,k,k,A.az(d).ok.w,k,k),C.M],p)
for(r=s.length,o=0;o<s.length;s.length===r||(0,A.I)(s),++o)w.push(new B.aDY(s[o],k))
C.e.n(q,w)}q.push(C.br)
q.push(A.h("Despesas",k,k,k,k,A.az(d).ok.w,k,k))
q.push(C.M)
w=v.length
if(w===0)q.push(D.bKw)
else for(o=0;o<v.length;v.length===w||(0,A.I)(v),++o){n=v[o]
r=A.h(n.c,k,k,k,k,C.hS,k,k)
m=n.r
m=m==null?k:A.h("At\xe9 "+C.f.aP(C.j.k(A.ax(m)),2,"0")+"/"+C.f.aP(C.j.k(A.ap(m)),2,"0")+"/"+A.aD(m),k,k,k,k,k,k,k)
q.push(A.jp(!1,C.Y,k,k,!0,k,k,k,!0,k,k,k,k,k,k,k,!1,k,k,k,k,k,m,k,r,k,A.N(A.a([A.h(A.aL(n.f,!1),k,k,k,k,D.c6g,k,k),C.ac,new Q.Di(n.w,new B.bOi(e,n),k,$.ay,k,k,!1,k,k,k,k,!1,k,k,!1,k,R.J9,k)],p),C.u,C.h,C.I,0,k),k))}return A.bF(!0,new A.e7(new A.aP(0,1/0,0,j.a.b*0.8),A.d3(q,k,M.CZ,k,k,!1,!0),k),k,C.Y,!0)}}
B.aix.prototype={
t(d){var x=null,w=A.X(16)
return A.B(x,A.w(A.a([A.h(this.c,x,x,x,x,C.bj,x,x),C.ap,A.h(this.d,x,x,x,x,O.aam,x,x)],y.p),C.G,C.h,C.l),C.r,x,x,new A.O(C.ad,x,x,w,x,x,C.y),x,x,x,C.cM,x,x,x)}}
B.aD8.prototype={
b8(d,e){var x,w=y.t,v=e.G(A.cA($.cp(),new B.bJE(),y.v,w),w),u=e.G($.d1I(),y.o)
w=e.G($.uD(),y.l)
x=w.gv(w)
return A.hA(u,new B.bJF(this,new B.bJK(x==null?C.fi:x),v),new B.bJG(e),new B.bJH(),!1,!0,!1)}}
B.ao_.prototype={
t(d){var x,w,v,u,t,s,r,q,p=null,o=$.ay,n=y.p,m=A.a([],n)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=$.fc
s=new A.b7(999,999)
r=new A.b8(o.c7(0.25),1,C.ah,-1)
q=A.b4(C.ic,o,p,p,13)
t=A.B(p,A.N(A.a([q,C.rK,new A.dg(1,C.bd,A.h(u,1,C.a1,p,p,new A.P(!0,o,p,p,p,p,14,C.d0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p),p),A.b4(C.h7,o,p,p,16)],n),C.u,C.h,C.I,0,p),C.r,p,D.afy,new A.O(t,p,new A.dQ(r,r,r,r),new A.cI(s,s,s,s),p,p,C.y),p,p,p,D.aud,p,p,p)
m.push(new A.k7(new A.oI(p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,"Contratado na app: "+u+". Abrir reservas",p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.a5,p,p,p,p),!1,!1,p,!1,!1,new A.iF(t,new B.aZs(d),p,p),p))}return A.em(C.bk,m,C.r,C.bq,6,6)}}
B.a8_.prototype={
saKp(d){return},
saKo(d){return},
cb(d){return this.aY(C.c7,d,this.gc6())},
c0(d){var x=this.U$
if(x==null)return 0
return B.btc(x.aY(C.c7,d,x.gc6()),this.T)},
ca(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aY(C.c7,1/0,w.gc6())
x=w.U$
return B.btc(x.aY(C.dC,d,x.gd1()),w.aB)},
c9(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aY(C.c7,1/0,w.gc6())
x=w.U$
return B.btc(x.aY(C.cZ,d,x.gcO()),w.aB)},
I0(d,e){var x=e.a>=e.b?null:B.btc(d.aY(C.c7,e.d,d.gc6()),this.T)
return e.GJ(null,x)},
wT(d,e){var x=this.U$
return x==null?new A.af(A.ai(0,d.a,d.b),A.ai(0,d.c,d.d)):e.$2(x,this.I0(x,d))},
dK(d){return this.wT(d,A.ly())},
eN(d,e){var x=this.U$
return x==null?null:x.hj(this.I0(x,d),e)},
cm(){this.fy=this.wT(y.f.a(A.ah.prototype.gaL.call(this)),A.ux())}}
B.atu.prototype={
br(d){var x=null,w=new B.a8_(x,x,x,new A.c8(),A.bc(y.j))
w.bq()
w.sbN(x)
return w},
bD(d,e){e.saKp(null)
e.saKo(null)}}
var z=a.updateTypes(["C(i6)","T(T)","T(T,i6)","v(i6,i6)","T(T,DE)","zS()","D<~>(c?)","D<~>()","O_(M)","C(DE)","D<lU>()","XB(M)","~(i6)","~()","C(nx)","C(rM)","i6(a4<c,@>)","DO()"])
B.cHc.prototype={
$1(d){return this.aFh(d)},
aFh(a1){var x=0,w=A.n(y.m),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$1=A.j(function(a2,a3){if(a2===1)return A.k(a3,w)
for(;;)switch(x){case 0:A.tZ(a1)
u=y.t
t=a1.G(A.cA($.cp(),new B.cH8(),y.v,u),u)
u=J.a6(t)
if(u.gY(t)){v=D.bzg
x=1
break}s=A.a([],y.s)
for(r=u.gW(t);r.q();)s.push(r.gE(r).a)
r=$.Q()
q=r.b
q===$&&A.b()
p=y.G
o=q.R("budgets").al(0,"wedding_id, total").dE("wedding_id",s).b6(new B.cH9(),p)
n=r.b.R("budget_categories").al(0,"wedding_id, amount").dE("wedding_id",s).b6(new B.cHa(),p)
m=r.b.R("expenses").al(0,"wedding_id, amount, paid").dE("wedding_id",s).b6(new B.cHb(),p)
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
r.j(0,A.a0(i.h(j,"wedding_id")),A.ds(i.h(j,"total")))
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
s.push(new A.aNF([p,l,q,k==null?0:k]))}v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1295}
B.cH8.prototype={
$1(d){return d.c},
$S:154}
B.cH9.prototype={
$1(d){return d},
$S:42}
B.cHa.prototype={
$1(d){return d},
$S:42}
B.cHb.prototype={
$1(d){return d},
$S:42}
B.b4v.prototype={
$2(d,e){return d+e.a.b},
$S:z+4}
B.b68.prototype={
$1(d){return d.w},
$S:z+0}
B.b69.prototype={
$1(d){return!d.w},
$S:z+0}
B.b65.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.b66.prototype={
$0(){return this.a.bY(0,this.b)},
$S:1}
B.b67.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.bLH.prototype={
$0(){return this.a.y=!0},
$S:0}
B.bLI.prototype={
$0(){return this.a.y=!1},
$S:0}
B.bLZ.prototype={
$0(){return this.a.gS().a0(0,$.CI().gb1(),y.x).Zs(0).ei(new B.bLY())},
$S:1}
B.bLY.prototype={
$1(d){},
$S:13}
B.bLD.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bLF.prototype={
$1(d){return A.CE(C.k.aa(d,0),A.aU("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bLG(),null)+" \u20ac"},
$S:106}
B.bLG.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:47}
B.bLE.prototype={
$1(d){var x,w=this,v=A.a([],y.s),u=w.a
if(u!=null)v.push(u)
u=w.b
x=u!=null
if(x&&u>0)v.push("teto de "+A.p(w.c.$1(u)))
v=C.e.a1(v," \xb7 ")
u=x&&u>0?u:null
return new B.O_(v,u,w.d,null)},
$S:z+8}
B.bLN.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.bLO.prototype={
$1(d){return d.x!==C.e3&&d.b===this.a},
$S:51}
B.bLX.prototype={
$2(d,e){return A.jg(d,this.a.k7(e))},
$1(d){return this.$2(d,null)},
$S:1298}
B.bLP.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bLQ.prototype={
$1(d){var x=d.a
return x.b>0||x.d>0},
$S:z+9}
B.bLR.prototype={
$0(){return this.a.Is(this.b.a)},
$S:0}
B.bLS.prototype={
$0(){var x=this.a
return x.p(new B.bLM(x))},
$S:0}
B.bLM.prototype={
$0(){return this.a.w=D.J7},
$S:0}
B.bLT.prototype={
$0(){var x=this.a
return x.p(new B.bLL(x))},
$S:0}
B.bLL.prototype={
$0(){return this.a.w=D.abQ},
$S:0}
B.bLU.prototype={
$0(){var x=this.a
return x.p(new B.bLK(x))},
$S:0}
B.bLK.prototype={
$0(){return this.a.w=D.abP},
$S:0}
B.bLV.prototype={
$0(){var x=this.a
return x.p(new B.bLJ(x))},
$S:0}
B.bLJ.prototype={
$0(){var x=this.a
return x.x=!x.x},
$S:0}
B.bLW.prototype={
$0(){return B.Cx(this.a.gS().a0(0,$.cp(),y.v).b.a)},
$S:z+10}
B.cDs.prototype={
$1(d){var x=null,w=this.b
return new A.f0(A.h(this.a,x,x,x,x,x,x,x),A.cr(x,C.a8,!0,x,!0,C.x,x,A.ct(),w,x,x,x,x,x,2,D.aFr,C.a0,!0,x,!0,x,!1,x,C.aD,x,x,x,x,C.hi,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.am,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.ay,x,C.b3,x,x,x,x),A.a([new A.am(A.cR(C.d3,x,x,new B.cDq(d),x,x),x),new A.am(A.bD(C.dy,new B.cDr(d,w),x),x)],y.p),x)},
$S:19}
B.cDq.prototype={
$0(){return A.aq(this.a,!1).by()},
$S:0}
B.cDr.prototype={
$0(){var x=A.aq(this.a,!1),w=C.f.C(this.b.a.a)
w=A.aY(w," ","")
return x.av(A.f3(A.aY(w,",",".")))},
$S:0}
B.cDC.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bw(2100,1,1,0,0)
x=e.r
return w.bA(0,x==null?A.bw(2100,1,1,0,0):x)},
$S:z+3}
B.bO8.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.bOa.prototype={
$0(){return A.bV(null,new B.bOb(this.a),!1,this.b,!0,!0,null,y.H)},
$S:0}
B.bOb.prototype={
$1(d){return new B.XB(this.a.e.a,null)},
$S:z+11}
B.bO9.prototype={
$0(){return B.alb(this.b,this.c,this.a.e.a.a,0)},
$S:0}
B.bL2.prototype={
$0(){var x=this.a
A.aq(x,!1).by()
A.ae(x).ag("/bookings",null,y.X)},
$S:0}
B.bL1.prototype={
$3(d,e,f){return A.kt(A.b4(C.iS,this.a,null,null,null),C.t,!0)},
$S:86}
B.bXU.prototype={
$1(d){var x,w,v=null
this.a.a0(0,$.amx().gb1(),y.h).Oy(d.a)
x=this.b.O(y.q).f
w='"'+d.c
x.a4(A.c7(v,v,v,v,v,C.x,v,A.h(d.w?w+'" marcada como por pagar.':w+'" marcada como paga.',v,v,v,v,v,v,v),v,C.T,v,v,v,v,v,v,v,v,v,v))},
$S:z+12}
B.bXQ.prototype={
$0(){var x=this
return A.rG(x.a,x.b,C.f.bF(x.c.a,x.d+5),null,null,null)},
$S:0}
B.bXR.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0}
B.bXS.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bXT.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bII.prototype={
$0(){return this.a.p(new B.bIH())},
$S:0}
B.bIH.prototype={
$0(){},
$S:0}
B.bIJ.prototype={
$0(){return this.a.p(new B.bIG())},
$S:0}
B.bIG.prototype={
$0(){},
$S:0}
B.bIv.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:47}
B.bIw.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bIF.prototype={
$1(d){return C.f.aP(C.j.k(d),2,"0")},
$S:30}
B.bIB.prototype={
$1(d){var x=this.a
return x.p(new B.bIA(x,d))},
$S:151}
B.bIA.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.bIC.prototype={
$0(){var x=this.a
return x.p(new B.bIz(x))},
$S:0}
B.bIz.prototype={
$0(){return this.a.w=!1},
$S:0}
B.bID.prototype={
$0(){var x=this.a
return x.p(new B.bIy(x))},
$S:0}
B.bIy.prototype={
$0(){return this.a.w=!0},
$S:0}
B.bIE.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=new A.ab(Date.now(),0,!1)
s=v.a
r=s.f
if(r==null)r=t
x=2
return A.d(S.aVU(v.b,A.bw(A.aD(t)-1,1,1,0,0),r,A.bw(A.aD(t)+5,12,31,0,0),"Data do pagamento"),$async$$0)
case 2:u=e
if(u!=null&&s.c!=null)s.p(new B.bIx(s,u))
return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
B.bIx.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.bOc.prototype={
$1(d){return d.a===this.a.e.a},
$S:z+14}
B.bOd.prototype={
$1(d){return d.d==this.a.e.c},
$S:z+0}
B.bOe.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bw(2100,1,1,0,0)
x=e.r
return w.bA(0,x==null?A.bw(2100,1,1,0,0):x)},
$S:z+3}
B.bOf.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.bOg.prototype={
$1(d){return C.e.u(this.a,d.a)},
$S:z+15}
B.bOh.prototype={
$0(){var x=this.c
return B.alb(this.a,this.b,x.a,x.d)},
$S:0}
B.bOi.prototype={
$1(d){return this.a.a0(0,$.amx().gb1(),y.h).Oy(this.b.a)},
$S:137}
B.bJE.prototype={
$1(d){return d.c},
$S:154}
B.bJK.prototype={
$2(d,e){return A.jg(d,this.a.k7(e))},
$S:43}
B.bJH.prototype={
$0(){return D.bL9},
$S:84}
B.bJG.prototype={
$2(d,e){return A.JR(A.a([new A.h6("Tentar outra vez",new B.bJx(this.a),!1,null)],y.p),C.eR,"Verifica a liga\xe7\xe3o e tenta outra vez.","N\xe3o foi poss\xedvel carregar")},
$S:1299}
B.bJx.prototype={
$0(){return this.a.ak($.d1I())},
$S:0}
B.bJF.prototype={
$1(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="em todos os eventos",g=this.a,f=new B.bJI(g),e=new B.bJJ(g,this.b),d=J.cb(a4),a0=d.cQ(a4,0,new B.bJy()),a1=d.cQ(a4,0,new B.bJz(f)),a2=d.cQ(a4,0,new B.bJA(e)),a3=y.N
a3=A.F(a3,a3)
for(x=J.an(this.c);x.q();){w=x.gE(x)
v=w.a
u=w.d
t=u==null||u.length===0
w=w.c
s=C.f.BZ(t?w:w+" & "+u)
a3.j(0,v,s.length===0?s:s[0].toUpperCase()+C.f.bF(s,1))}x=A.aL(a1,!1)
w=a0>0
v=w?"de "+A.aL(a0,!1):"gastos"
u=w?C.k.ah(a1/a0,0,1):0
t=d.gA(a4)
r=d.gA(a4)===1?"evento":"eventos"
w=w?" \xb7 "+C.k.aN(a1/a0*100)+"% dos tetos":""
x=A.vk(i,""+t+" "+r+w,"Todos os eventos",C.hH,u,v,x)
v=y.p
u=A.a([new A.E0(A.a([new A.ld("Gasto",A.aL(a1,!1),h,i),new A.ld("Por pagar",A.aL(a2,!1),h,i)],y.Q),i)],v)
d=d.gA(a4)
w=A.a([],v)
for(t=A.eo(a4,0,y.A),r=J.an(t.a),q=t.b,t=new A.bW(r,q,A.u(t).i("bW<1>")),p=y.s;t.q();){o={}
n=t.c
n=n>=0?new A.W(q+n,r.gE(r)):A.al(A.c0())
o.a=null
m=n.b
o.a=m
l=A.a([],v)
if(n.a>0)l.push(C.iI)
n=a3.h(0,m.a[0])
n=A.h(n==null?"Evento":n,1,C.a1,i,i,C.ab,i,i)
k=o.a.a[2]
k=A.a([k>0?"Teto "+A.aL(k,!1):"Sem teto"],p)
j=o.a.a
if(j[3]+e.$1(j[0])>0){j=o.a.a
k.push("por pagar "+A.aL(j[3]+e.$1(j[0]),!1))}n=A.w(A.a([n,C.aS,A.h(C.e.a1(k," \xb7 "),i,i,i,i,C.L,i,i)],v),C.G,C.h,C.l)
k=o.a.a
l.push(new A.iF(A.B(i,A.N(A.a([new A.bJ(1,C.au,n,i),C.ag,A.h(A.aL(k[1]+f.$1(k[0]),!1),i,i,i,i,C.ab,i,i),C.bg,C.jY],v),C.u,C.h,C.l,0,i),C.r,C.at,C.cJ,i,i,i,i,C.co,i,i,i),new B.bJB(o,g),i,i))
C.e.n(w,l)}return A.w(A.a([x,new A.c1("N\xfameros",i,u,16,i),new A.c1("Por evento \xb7 "+d,i,w,16,i),D.aB0],v),C.E,C.h,C.l)},
$S:1300}
B.bJI.prototype={
$1(d){return J.dP(this.a.e,new B.bJv(d)).cQ(0,0,new B.bJw())},
$S:167}
B.bJv.prototype={
$1(d){return d.b===this.a&&d.x!==C.e3},
$S:51}
B.bJw.prototype={
$2(d,e){return d+e.w},
$S:478}
B.bJJ.prototype={
$1(d){return J.dP(this.a.e,new B.bJC(d)).cQ(0,0,new B.bJD(this.b))},
$S:167}
B.bJC.prototype={
$1(d){return d.b===this.a&&d.x!==C.e3},
$S:51}
B.bJD.prototype={
$2(d,e){var x,w
if(e.y!=null){x=e.z
if(x==null)x=0
x=this.a.$2(x,e.w)}else x=0
if(e.at!=null){w=e.ax
if(w==null)w=0
w=this.a.$2(w,e.w)}else w=0
return d+x+w},
$S:478}
B.bJy.prototype={
$2(d,e){return d+e.a[2]},
$S:260}
B.bJz.prototype={
$2(d,e){var x=e.a
return d+x[1]+this.a.$1(x[0])},
$S:260}
B.bJA.prototype={
$2(d,e){var x=e.a
return d+x[3]+this.a.$1(x[0])},
$S:260}
B.bJB.prototype={
$0(){return this.b.f.$1(this.a.a.a[0])},
$S:0}
B.aZs.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u,u=a._instance_1u
x(B,"dKI","cZO",16)
w(B,"dKH","dru",17)
v(B.DO.prototype,"giH","d0",5)
var t
u(t=B.acc.prototype,"gapt","TF",6)
v(t,"gaRD","Q9",7)
v(B.abR.prototype,"gaSP","aSQ",13)
u(t=B.a8_.prototype,"gcS","cb",1)
u(t,"gc6","c0",1)
u(t,"gd1","ca",1)
u(t,"gcO","c9",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bv,[B.cHc,B.cH8,B.cH9,B.cHa,B.cHb,B.b68,B.b69,B.b65,B.b67,B.bLY,B.bLF,B.bLG,B.bLE,B.bLN,B.bLO,B.bLX,B.bLQ,B.cDs,B.bO8,B.bOb,B.bL1,B.bXU,B.bIv,B.bIF,B.bIB,B.bOc,B.bOd,B.bOf,B.bOg,B.bOi,B.bJE,B.bJF,B.bJI,B.bJv,B.bJJ,B.bJC])
x(A.L,[B.DE,B.b4u,B.zS,B.Mu,B.a8d,B.aD3])
x(A.cL,[B.b4v,B.bLD,B.bLP,B.cDC,B.bOe,B.bJK,B.bJG,B.bJw,B.bJD,B.bJy,B.bJz,B.bJA])
w(B.DO,A.fq)
x(A.bN,[B.b66,B.bLH,B.bLI,B.bLZ,B.bLR,B.bLS,B.bLM,B.bLT,B.bLL,B.bLU,B.bLK,B.bLV,B.bLJ,B.bLW,B.cDq,B.cDr,B.bOa,B.bO9,B.bL2,B.bXQ,B.bXR,B.bXS,B.bXT,B.bII,B.bIH,B.bIJ,B.bIG,B.bIw,B.bIA,B.bIC,B.bIz,B.bID,B.bIy,B.bIE,B.bIx,B.bOh,B.bJH,B.bJx,B.bJB,B.aZs])
w(B.acb,A.fj)
w(B.D7,A.dB)
w(B.acc,A.dx)
x(A.H,[B.aQr,B.aEq,B.aDY,B.XY,B.aix,B.ao_])
x(A.ev,[B.aEr,B.aH4,B.XB,B.aD8])
w(B.O_,A.G)
w(B.abR,A.Z)
w(B.a8_,A.Vj)
w(B.atu,A.ch)})()
A.bq(b.typeUniverse,JSON.parse('{"DO":{"fq":["zS"]},"O_":{"G":[],"e":[],"f":[]},"XB":{"G":[],"e":[],"f":[]},"D7":{"G":[],"e":[],"f":[]},"acc":{"Z":["D7"]},"aQr":{"H":[],"e":[],"f":[]},"aEq":{"H":[],"e":[],"f":[]},"aEr":{"G":[],"e":[],"f":[]},"aDY":{"H":[],"e":[],"f":[]},"aH4":{"G":[],"e":[],"f":[]},"XY":{"H":[],"e":[],"f":[]},"abR":{"Z":["O_"]},"aix":{"H":[],"e":[],"f":[]},"aD8":{"G":[],"e":[],"f":[]},"ao_":{"H":[],"e":[],"f":[]},"a8_":{"ag":[],"ce":["ag"],"ah":[],"f":[],"bt":[]},"atu":{"ch":[],"bs":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.A
return{l:x("aw<f8>"),k:x("aw<t<rM>>"),u:x("aw<t<fI>>"),o:x("aw<t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>>"),y:x("aw<a4<c,t<c>>>"),f:x("aP"),x:x("zx"),b:x("uR"),d:x("rR"),j:x("k_"),Z:x("nD"),v:x("en"),_:x("i6"),h:x("DO"),g:x("zS"),D:x("r<DE>"),r:x("r<i6>"),Q:x("r<ld>"),F:x("r<eq>"),Y:x("r<a4<c,@>>"),n:x("r<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),E:x("r<a8d>"),c:x("r<Mu>"),s:x("r<c>"),p:x("r<e>"),R:x("t<fI>"),t:x("t<f7>"),G:x("t<a4<c,@>>"),m:x("t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),P:x("a4<c,@>"),w:x("dC"),A:x("+eventId,spentByHand,total,unpaidByHand(c,T,T,T)"),e:x("lU"),N:x("c"),B:x("aD3"),q:x("dk"),i:x("T"),z:x("@"),S:x("v"),X:x("L?"),T:x("c?"),I:x("T?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.afy=new A.aP(0,1/0,32,1/0)
D.aud=new A.a3(8,5,6,5)
D.chy=new A.E("Prazo",null,C.ab,null,null,null,null,null,null,null)
D.azF=new A.bJ(1,C.au,D.chy,null)
D.byX=x([],y.r)
D.azW=new B.zS(!1,D.byX)
D.aAZ=new A.fK("Os pagamentos que fazes por fora: \xabMarcar pago\xbb quando pagares.",10,null)
D.aB0=new A.fK("Toca num evento para ver os pagamentos e as categorias dele.",12,null)
D.aBi=new A.fK("Sem pagamentos nesta vista.",8,null)
D.aER=new A.dH(null,null,null,null,null,null,null,null,null,null,"Ex.: vestido, convites, alian\xe7as",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aT,null,null,C.aT,C.aT,!0,null,null,null,null)
D.aFd=new A.dH(null,null,null,null,null,null,null,null,null,null,"0,00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aT,null,null,C.aT,C.aT,!0,null,null,null,null)
D.aFr=new A.dH(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"\u20ac",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aH8=new A.dX("Pago",C.cW,null)
D.aHf=new A.dX("Por pagar",C.hF,null)
D.aHn=new A.li("Or\xe7amento","Todos os teus eventos",null)
D.aHt=new A.li("Or\xe7amento",null,null)
D.byb=x(["catering"],y.s)
D.bzf=x([],y.D)
D.bzg=x([],y.n)
D.bzG=x(["flowers_decor"],y.s)
D.bBa=x(["music_dj","bands_musicians"],y.s)
D.bBH=x(["photography"],y.s)
D.bCV=x(["venue"],y.s)
D.aEG=new A.vf("Ainda n\xe3o h\xe1 despesas nesta categoria.",C.kG,null)
D.bKw=new A.S(C.fZ,D.aEG,null)
D.c9U=new A.E("A despesa precisa de um t\xedtulo",null,C.l6,null,null,null,null,null,null,null)
D.bL7=new A.S(T.NI,D.c9U,null)
D.bL9=new A.S(P.uQ,C.f1,null)
D.bYd=new A.vW(!1,6,!0,null)
D.c46=new A.P(!0,C.z,null,null,null,null,14,C.d0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c6g=new A.P(!0,null,null,null,null,null,null,C.d0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aaA=new A.P(!0,C.z,null,null,null,null,40,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c87=new A.E("Indica um valor v\xe1lido",null,C.l6,null,null,null,null,null,null,null)
D.c8s=new A.E("Nova despesa",null,C.b4,null,null,null,null,null,null,null)
D.c8U=new A.E("\u20ac",null,D.aaA,null,null,null,null,null,null,null)
D.c9v=new A.E("VALOR",null,C.aI,null,null,null,null,null,null,null)
D.cdZ=new A.E("Fica s\xf3 no or\xe7amento: os pagamentos que juntas \xe0 m\xe3o fazem-se fora da app.",null,C.bI,null,null,null,null,null,null,null)
D.J7=new B.acb(0,"all")
D.abP=new B.acb(1,"paid")
D.abQ=new B.acb(2,"pending")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dY8","d1I",()=>C.bK.$1$1(new B.cHc(),y.m))
x($,"dYZ","amx",()=>A.n1(B.dKH(),null,!1,null,null,y.h,y.g))})()};
(a=>{a["4QA5BBgjludjKEqTcfyX5e7hN0A="]=a.current})($__dart_deferred_initializers__);