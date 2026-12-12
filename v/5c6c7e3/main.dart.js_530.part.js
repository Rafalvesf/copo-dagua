((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,M,N,O,P,E,Q,R,F,S,G,I,T,H,U,B={cHp:function cHp(){},cHl:function cHl(){},cHm:function cHm(){},cHn:function cHn(){},cHo:function cHo(){},
dK9(d,e){var x,w,v,u=A.a([],y.D)
for(x=d.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v)u.push(new B.DG(x[v]))
return new B.b4w(d.b,u)},
DG:function DG(d){this.a=d},
b4w:function b4w(d,e){this.a=d
this.b=e},
b4x:function b4x(){},
d_1(d){var x="category",w="due_date",v=J.a6(d),u=A.Z(v.h(d,"id")),t=A.Z(v.h(d,"wedding_id")),s=A.Z(v.h(d,"title")),r=B.dGl(B.deZ(A.w(v.h(d,x)))),q=B.deZ(A.w(v.h(d,x))),p=A.ds(v.h(d,"amount")),o=v.h(d,w)==null?null:A.d9(A.Z(v.h(d,w)))
v=A.dU(v.h(d,"paid"))
return new G.i5(u,t,s,r,q,p,o,v===!0)},
deZ(d){var x
A:{if(d==null||""===d){x=null
break A}if("music"===d){x="music_dj"
break A}if("decoration"===d){x="flowers_decor"
break A}x=d
break A}return x},
dGl(d){var x
A:{if("venue"===d){x=E.xZ
break A}if("catering"===d){x=E.xV
break A}if("photography"===d){x=E.xW
break A}if("music_dj"===d||"bands_musicians"===d){x=E.xX
break A}if("flowers_decor"===d){x=E.xY
break A}x=null
break A}return x},
drM(){return new B.DQ()},
zR:function zR(d,e){this.a=d
this.b=e},
b6a:function b6a(){},
b6b:function b6b(){},
DQ:function DQ(){this.b=this.x=null},
b67:function b67(){},
b68:function b68(d,e){this.a=d
this.b=e},
b69:function b69(d){this.a=d},
CA(d){var x=0,w=A.n(y.e),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$CA=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(F.alg(),$async$CA)
case 3:u=$.P()
t=u.b
t===$&&A.b()
x=4
return A.d(t.R("events").al(0,"partner_name_1, partner_name_2").V("id",d).c8(),$async$CA)
case 4:s=f
x=5
return A.d(u.b.R("bookings").al(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").V("wedding_id",d).cL(0,"event_date",!1),$async$CA)
case 5:r=f
u=A.a([],y.s)
for(t=J.ao(r);t.q();)u.push(A.Z(J.i(t.gD(t),"id")))
x=u.length===0?6:8
break
case 6:q=A.a([],y.Y)
x=7
break
case 8:t=$.P().b
t===$&&A.b()
x=9
return A.d(t.R("payments").al(0,"booking_id, type, status, amount, paid_at, due_at, provider").dE("booking_id",u).tx(0,"created_at"),$async$CA)
case 9:q=f
case 7:u=$.P()
t=u.b
t===$&&A.b()
x=10
return A.d(t.R("expenses").al(0,"title, category, amount, due_date, paid").V("wedding_id",d).tx(0,"due_date"),$async$CA)
case 10:p=f
x=11
return A.d(u.b.R("budget_categories").al(0,"name, amount").V("wedding_id",d).tx(0,"position"),$async$CA)
case 11:o=f
x=12
return A.d(u.b.R("budgets").al(0,"total").V("wedding_id",d).c8(),$async$CA)
case 12:n=f
m=F.cZO(F.cEf(s),"Gastos e parceiros",r,q,!1)
u=A.a([],y.c)
for(t=J.ao(p);t.q();){l=t.gD(t)
k=J.a6(l)
j=k.h(l,"title")
j=J.cy(j==null?"":j)
i=k.h(l,"category")
i=J.cy(i==null?"":i)
h=k.h(l,"amount")
if(!(typeof h=="number")){h=A.f2(A.p(h))
if(h==null)h=0}g=k.h(l,"due_date")
if(g==null)g=null
else{g=A.cV(A.p(g))
g=g==null?null:g.dH()}u.push(new B.Mz(j,i,h,g,J.o(k.h(l,"paid"),!0)))}t=A.a([],y.E)
for(l=J.ao(o);l.q();){k=l.gD(l)
j=J.a6(k)
i=j.h(k,"name")
i=J.cy(i==null?"":i)
k=j.h(k,"amount")
if(!(typeof k=="number")){k=A.f2(A.p(k))
if(k==null)k=0}t.push(new B.a8c(i,k))}l=n==null?null:F.d_l(J.i(n,"total"))
v=new F.lU(m.a,m.b,m.c,m.d,u,t,l)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$CA,w)},
Mz:function Mz(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a8c:function a8c(d,e){this.a=d
this.b=e},
dp6(){return new B.D9(null)},
aUQ(d,e,f){var x=0,w=A.n(y.I),v,u,t
var $async$aUQ=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:u=f===0?"":C.k.a9(f,0)
x=3
return A.d(A.hf(!0,new B.cDE(e,new A.aI(new A.bG(u,C.aF,C.ay),$.ab())),d,y.i),$async$aUQ)
case 3:t=h
if(t==null||t<0){v=null
x=1
break}v=t
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aUQ,w)},
al9(d,e,f,g){return B.dG8(d,e,f,g)},
dG8(d,e,f,g){var x=0,w=A.n(y.H),v,u=2,t=[],s,r,q
var $async$al9=A.j(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:x=3
return A.d(B.aUQ(d,"Teto para "+f,g),$async$al9)
case 3:r=i
if(r==null){x=1
break}u=5
x=8
return A.d(e.a1(0,$.CL().gb2(),y.x).OA(f,r),$async$al9)
case 8:u=2
x=7
break
case 5:u=4
q=t.pop()
if(d.e!=null)d.O(y.q).f.a4(H.HY)
x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$al9,w)},
dd_(d){var x=A.U(d,y._)
C.e.cI(x,new B.cDO())
return x},
ddt(d){var x=C.f.aO(C.j.k(A.aw(d)),2,"0"),w=C.f.aO(C.j.k(A.aq(d)),2,"0"),v=A.aC(d)===A.aC(new A.aa(Date.now(),0,!1))?"":"/"+A.aC(d)
return x+"/"+w+v},
cZb(d){var x,w,v,u
if(d===C.k.hB(d))x=C.k.a9(d,0)
else{w=C.k.a9(d,2)
x=A.aZ(w,".",",")}v=x.split(",")
u=A.CH(v[0],A.aU("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bIt(),null)
return(v.length>1?u+","+v[1]:u)+" \u20ac"},
dcO(d){var x=C.f.u(d," \xb7 ")?" \xb7 ":", ",w=C.f.cK(d,x)
return w<0?d:C.f.bC(d,w+x.length)},
aca:function aca(d,e){this.a=d
this.b=e},
D9:function D9(d){this.a=d},
acb:function acb(d){var _=this
_.w=d
_.y=_.x=!1
_.d=$
_.c=_.a=null},
bLF:function bLF(d){this.a=d},
bLG:function bLG(d){this.a=d},
bLX:function bLX(d){this.a=d},
bLW:function bLW(){},
bLB:function bLB(){},
bLD:function bLD(){},
bLE:function bLE(){},
bLC:function bLC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bLL:function bLL(){},
bLM:function bLM(d){this.a=d},
bLV:function bLV(d){this.a=d},
bLN:function bLN(){},
bLO:function bLO(){},
bLP:function bLP(d,e){this.a=d
this.b=e},
bLQ:function bLQ(d){this.a=d},
bLK:function bLK(d){this.a=d},
bLR:function bLR(d){this.a=d},
bLJ:function bLJ(d){this.a=d},
bLS:function bLS(d){this.a=d},
bLI:function bLI(d){this.a=d},
bLT:function bLT(d){this.a=d},
bLH:function bLH(d){this.a=d},
bLU:function bLU(d){this.a=d},
cDE:function cDE(d,e){this.a=d
this.b=e},
cDC:function cDC(d){this.a=d},
cDD:function cDD(d,e){this.a=d
this.b=e},
cDO:function cDO(){},
aQt:function aQt(d,e,f){this.c=d
this.d=e
this.a=f},
aEr:function aEr(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aEs:function aEs(d,e){this.e=d
this.a=e},
bO6:function bO6(){},
bO8:function bO8(d,e){this.a=d
this.b=e},
bO9:function bO9(d){this.a=d},
bO7:function bO7(d,e,f){this.a=d
this.b=e
this.c=f},
aDZ:function aDZ(d,e){this.c=d
this.a=e},
bL0:function bL0(d){this.a=d},
bL_:function bL_(d){this.a=d},
aH5:function aH5(d,e,f,g){var _=this
_.e=d
_.f=e
_.r=f
_.a=g},
bY7:function bY7(d,e){this.a=d
this.b=e},
bY3:function bY3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bY4:function bY4(d){this.a=d},
bY5:function bY5(d,e){this.a=d
this.b=e},
bY6:function bY6(d,e){this.a=d
this.b=e},
XW:function XW(d,e,f,g){var _=this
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
O5:function O5(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
abQ:function abQ(d,e){var _=this
_.d=d
_.e=e
_.r=_.f=null
_.x=_.w=!1
_.c=_.a=null},
bIG:function bIG(d){this.a=d},
bIF:function bIF(){},
bIH:function bIH(d){this.a=d},
bIE:function bIE(){},
bIt:function bIt(){},
bIu:function bIu(d){this.a=d},
bID:function bID(){},
bIz:function bIz(d){this.a=d},
bIy:function bIy(d,e){this.a=d
this.b=e},
bIA:function bIA(d){this.a=d},
bIx:function bIx(d){this.a=d},
bIB:function bIB(d){this.a=d},
bIw:function bIw(d){this.a=d},
bIC:function bIC(d,e){this.a=d
this.b=e},
bIv:function bIv(d,e){this.a=d
this.b=e},
Xy:function Xy(d,e){this.e=d
this.a=e},
bOa:function bOa(d){this.a=d},
bOb:function bOb(d){this.a=d},
bOc:function bOc(){},
bOd:function bOd(){},
bOe:function bOe(d){this.a=d},
bOf:function bOf(d,e,f){this.a=d
this.b=e
this.c=f},
bOg:function bOg(d,e){this.a=d
this.b=e},
aix:function aix(d,e,f){this.c=d
this.d=e
this.a=f},
aD9:function aD9(d,e,f){this.e=d
this.f=e
this.a=f},
bJC:function bJC(){},
bJI:function bJI(d){this.a=d},
bJF:function bJF(){},
bJE:function bJE(d){this.a=d},
bJv:function bJv(d){this.a=d},
bJD:function bJD(d,e,f){this.a=d
this.b=e
this.c=f},
bJG:function bJG(d){this.a=d},
bJt:function bJt(d){this.a=d},
bJu:function bJu(){},
bJH:function bJH(d,e){this.a=d
this.b=e},
bJA:function bJA(d){this.a=d},
bJB:function bJB(d){this.a=d},
bJw:function bJw(){},
bJx:function bJx(d){this.a=d},
bJy:function bJy(d){this.a=d},
bJz:function bJz(d,e){this.a=d
this.b=e},
anZ:function anZ(d,e){this.c=d
this.a=e},
aZv:function aZv(d){this.a=d},
bt9(d,e){return d},
a7Z:function a7Z(d,e,f,g,h){var _=this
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
att:function att(d,e){this.c=d
this.a=e},
di8(d){var x
switch(d){case E.xZ:x=D.bCG
break
case E.xV:x=D.by1
break
case E.xW:x=D.bBu
break
case E.xX:x=D.bAX
break
case E.xY:x=D.bzu
break
default:x=C.a8
break}return x}},D,K
J=c[1]
A=c[0]
C=c[2]
L=c[213]
M=c[202]
N=c[182]
O=c[216]
P=c[218]
E=c[219]
Q=c[167]
R=c[215]
F=c[132]
S=c[161]
G=c[77]
I=c[214]
T=c[217]
H=c[212]
U=c[78]
B=a.updateHolder(c[53],B)
D=c[211]
K=c[72]
B.DG.prototype={
gar(d){return this.a.a}}
B.b4w.prototype={
gq4(){return C.e.cR(this.b,0,new B.b4x())},
gaBR(){var x=this.a
return x===0?0:C.k.ah(this.gq4()/x,0,1)}}
B.zR.prototype={
gbzO(){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.U(new A.a7(x,new B.b6a(),w),w.i("A.E"))
return x},
gbA8(d){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.U(new A.a7(x,new B.b6b(),w),w.i("A.E"))
return x},
ax_(d,e){var x=e==null?this.a:e
return new B.zR(x,d==null?this.b:d)},
il(d){return this.ax_(null,d)},
awI(d){return this.ax_(d,null)}}
B.DQ.prototype={
d0(){var x=y.T,w=this.x=A.eT(this).G(A.cB($.cq(),new B.b67(),y.v,x),x)
if(w!=null)A.jJ(new B.b68(this,w),y.H)
return D.azV},
bY(d,e){return this.bxd(0,e)},
bxd(d,e){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$bY=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sZ(0,v.gZ(0).il(!0))
u=$.P().b
u===$&&A.b()
t=B
s=!1
r=J
x=2
return A.d(u.R("expenses").ct(0).V("wedding_id",e).cL(0,"created_at",!0),$async$bY)
case 2:v.sZ(0,new t.zR(s,r.dn(g,B.dL0(),y._).bs(0)))
return A.l(null,w)}})
return A.m($async$bY,w)},
Vw(d){return this.bn9(d)},
bn9(d){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$Vw=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:r=$.P().b
r===$&&A.b()
r=r.R("expenses")
u=A.E(y.N,y.X)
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
return A.d(r.dc(0,u).ct(0).e7(0),$async$Vw)
case 2:s=f
r=v.gZ(0)
u=A.U(v.gZ(0).b,y._)
u.push(B.d_1(s))
v.sZ(0,r.awI(u))
return A.l(null,w)}})
return A.m($async$Vw,w)},
Ox(d){return this.bCH(d)},
bCH(d){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p,o,n,m,l
var $async$Ox=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=C.e.lb(v.gZ(0).b,new B.b69(d))
m=$.P().b
m===$&&A.b()
u=y.z
l=B
x=2
return A.d(m.R("expenses").bg(0,A.R(["paid",!n.w,"updated_at",new A.aa(Date.now(),0,!1).cP()],u,u)).V("id",d).ct(0).e7(0),$async$Ox)
case 2:t=l.d_1(f)
u=v.gZ(0)
m=A.a([],y.r)
for(s=v.gZ(0).b,r=s.length,q=t.a,p=0;p<s.length;s.length===r||(0,A.I)(s),++p){o=s[p]
if(o.a===q)m.push(t)
else m.push(o)}v.sZ(0,u.awI(m))
return A.l(null,w)}})
return A.m($async$Ox,w)}}
B.Mz.prototype={}
B.a8c.prototype={
gar(d){return this.a}}
B.aca.prototype={
I(){return"_BudgetFilter."+this.b}}
B.D9.prototype={
P(){return new B.acb(D.Ja)}}
B.acb.prototype={
TE(d){return this.bcY(d)},
bcY(d){var x=0,w=A.n(y.H),v,u=this,t,s,r
var $async$TE=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(d==null){u.p(new B.bLF(u))
x=1
break}u.p(new B.bLG(u))
t=u.gS()
s=$.cq()
r=t.a1(0,s,y.v).b
x=d!==(r==null?null:r.a)?3:4
break
case 3:x=5
return A.d(t.a1(0,s.gb2(),y.Z).al(0,d),$async$TE)
case 5:case 4:case 1:return A.l(v,w)}})
return A.m($async$TE,w)},
ae(){this.aq()
A.jJ(new B.bLX(this),y.H)},
Q8(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$Q8=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:o=u.gS()
n=$.amt()
m=y.h
l=o.a1(0,n.gb2(),m).x
if(l==null){x=1
break}t=o.a1(0,$.CL(),y.b).b
s=t==null?null:t.b
r=C.e.cR(o.a1(0,n,y.g).b,0,new B.bLB())
t=o.a1(0,$.cq(),y.v).b
q=t==null?null:t.gcv()
t=u.c
t.toString
x=3
return A.d(A.bP(null,new B.bLC(q,s,new B.bLD(),r),!1,t,!0,!0,null,y.B),$async$Q8)
case 3:p=e
if(p==null){x=1
break}o=o.a1(0,n.gb2(),m)
n=p.a
m=p.b
t=p.c
o.Vw(new G.i5("",l,n,null,p.d,m,t,p.e))
case 1:return A.l(v,w)}})
return A.m($async$Q8,w)},
t(a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="pagamento",a0="pagamentos",a1=f.gS(),a2=a1.G($.CL(),y.b),a3=a1.G($.I2(),y.d),a4=a1.G($.amt(),y.g),a5=a2.b,a6=a5==null?e:B.dK9(a5,a3.b)
a5=A.iO(a1.G($.iz(),y.u),y.R)
x=a5==null?e:a5.b.a
if(x==null)x=C.j2
a5=y.T
w=a1.G(A.cB($.cq(),new B.bLL(),y.v,a5),a5)
if(f.y){a1=f.gapv()
return A.cO(e,C.cS,A.nR(C.f3,40,A.a([C.fE,D.aHr,K.cWB(a1,e),new B.aD9(x,a1,e)],y.p),e,!0,!1),!0,e)}v=J.dP(x,new B.bLM(w))
a1=a1.G($.uH(),y.l)
u=a1.gv(a1)
t=new B.bLV(u==null?C.fg:u)
a1=y._
a5=A.U(a4.gbzO(),a1)
for(s=v.a,r=J.c7(s),q=r.gW(s),p=v.b,o=v.$ti.i("fE<1>"),n=new A.fE(q,p,o);n.q();){m=q.gD(q)
l=m.CW
if(l>0)a5.push(new G.i5("booking:"+m.a+":paid",m.b,"Pago, "+m.c,e,e,t.$2(l,m.w),e,!0))}q=A.U(a4.gbA8(0),a1)
for(s=r.gW(s),o=new A.fE(s,p,o),p=y.r;o.q();){r=s.gD(s)
n=A.a([],p)
m=r.y
if(m!=null){l=r.a
k=r.b
j=r.c
i=r.z
if(i==null)i=0
n.push(new G.i5("booking:"+l+":pay:"+m,k,"Sinal, "+j,e,e,t.$2(i,r.w),r.as,!1))}m=r.at
if(m!=null){l=r.a
k=r.b
j=r.c
i=r.ax
if(i==null)i=0
n.push(new G.i5("booking:"+l+":pay:"+m,k,"Restante, "+j,e,e,t.$2(i,r.w),r.ay,!1))}C.e.n(q,n)}switch(f.w.a){case 0:a1=A.U(B.dd_(q),a1)
C.e.n(a1,a5)
break
case 1:a1=a5
break
case 2:a1=B.dd_(q)
break
default:a1=e}h=C.e.cR(q,0,new B.bLN())
s=a6==null
if(s)g=D.bz4
else{r=a6.b
p=A.a8(r).i("a7<1>")
g=A.U(new A.a7(r,new B.bLO(),p),p.i("A.E"))}if(s)a1=D.bXM
else{s=f.gaRz()
r=y.p
p=A.a([new A.pw(A.a([new A.qN(s,"Nova despesa",e)],r),e),D.aHx,K.cWB(f.gapv(),w),new B.aQt(a6,new B.bLP(f,a6),e)],r)
if(a6.a>0||a5.length!==0||q.length!==0){o=A.aL(a6.gq4(),!1)
n=a5.length
m=n===1?d:a0
l=A.aL(h,!1)
k=q.length
j=k===1?d:a0
p.push(new A.c1("N\xfameros",e,A.a([new A.E2(A.a([new A.ld("Gasto",o,""+n+" "+m,e),new A.ld("Por pagar",l,""+k+" "+j,e)],y.Q),e)],r),16,e))}o=A.a([],r)
n=a5.length
if(n!==0||q.length!==0){m=q.length
l=f.w
C.e.n(o,A.a([new N.me(A.a([new A.es("Todos",l===D.Ja,n+m,new B.bLQ(f),e),new A.es("Pendentes",l===D.abR,m,new B.bLR(f),e),new A.es("Pagos",l===D.abQ,n,new B.bLS(f),e)],y.F),4,!0,e),C.ar],r))}o.push(new B.aH5(a1,s,a5.length===0&&q.length===0,e))
p.push(new A.c1("Pagamentos",e,o,16,e))
a1=A.a([new A.fK(g.length===0?"Aparecem sozinhas quando reservares parceiros ou juntares despesas.":"Aparecem sozinhas com as reservas e as despesas. Toca numa para lhe p\xf4r um teto.",0,e)],r)
if(g.length!==0)a1.push(new B.aEr(g,f.x,new B.bLT(f),e))
p.push(new A.c1("Categorias",e,a1,16,e))
p.push(new A.c1("Exportar",e,A.a([new F.DR("Gastos e parceiros",!1,new B.bLU(f),e)],r),16,e))
a1=A.nR(C.f3,40,p,e,!0,!1)}return A.cO(e,C.cS,a1,!0,e)},
Is(d){return this.aYB(d)},
aYB(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Is=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.c
p.toString
x=3
return A.d(B.aUQ(p,d===0?"Teto do or\xe7amento":"Mudar o teto",d),$async$Is)
case 3:r=f
if(r==null){x=1
break}u=5
x=8
return A.d(s.gS().a1(0,$.CL().gb2(),y.x).a_e(r),$async$Is)
case 8:u=2
x=7
break
case 5:u=4
o=t.pop()
p=s.c
if(p!=null)p.O(y.q).f.a4(H.HY)
x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Is,w)}}
B.aQt.prototype={
t(d){var x,w,v,u,t=this.c,s=t.a
if(s<=0){t=t.gq4()>0?"Gastos "+A.aL(t.gq4(),!1)+", diz quanto querem gastar":"Diz quanto querem gastar e v\xeas quanto falta."
return A.vm(new A.h6("Definir o teto",this.d,!1,null),t,"Teto do or\xe7amento",C.hL,0,"por definir","\u2014")}x=C.k.aP(t.gaBR()*100)
w=s-t.gq4()<0?"Acima do teto":"Ainda tens"
v=A.aL(Math.abs(s-t.gq4()),!1)
s=A.aL(s,!1)
u=t.gaBR()
return A.aN(A.vm(H.a1S,"Gastos "+A.aL(t.gq4(),!1)+", "+x+"% do teto",w,C.hL,u,"de "+s,v),this.d,"Mudar o teto do or\xe7amento")}}
B.aEr.prototype={
t(d){var x,w,v=this,u=v.d,t=u||v.c.length<=5,s=v.c,r=t?s:A.dh(s,0,A.eq(5,"count",y.S),A.a8(s).c).bs(0),q=y.p,p=A.a([],q)
for(x=r.length,w=0;w<r.length;r.length===x||(0,A.I)(r),++w)p.push(new B.aEs(r[w],null))
q=A.a([A.eR(p,0)],q)
p=s.length
if(p>5){u=u?"Ver menos":"Ver todas ("+p+")"
q.push(new A.h6(u,v.e,!0,null))}return A.x(q,C.E,C.h,C.l)}}
B.aEs.prototype={
b7(d,e){var x,w,v,u,t,s,r,q,p=null,o=this.e.a,n=o.d,m=y.T,l=e.G(A.cB($.cq(),new B.bO6(),y.v,m),m)
if(l==null)x=C.r8
else{m=e.G($.d1X().$1(l),y.y)
m=m.gv(m)
x=m==null?C.r8:m}m=A.a([],y.s)
for(w=B.di8(o.c),v=w.length,u=J.a6(x),t=0;t<v;++t){s=u.h(x,w[t])
if(s!=null)C.e.n(m,s)}w=n===0
r=w?0:o.b/n
v=new B.bO8(this,d)
if(w)return A.k2(!1,!1,p,v,A.aL(o.b,!1)+" gastos, sem teto",o.a,new A.mb("P\xf4r teto",new B.bO7(this,d,e),!0,p))
w=A.aL(o.b,!1)
u=A.aL(n,!1)
s=y.p
q=A.a([A.aH(new A.a4z(r,6,p),p,92)],s)
if(m.length!==0)C.e.n(q,A.a([C.aA,new B.anZ(m,p)],s))
return A.k2(!1,!1,p,v,w+" de "+u,o.a,A.x(q,C.du,C.h,C.I))}}
B.aDZ.prototype={
t(d){var x,w,v=null,u=$.ay,t=$.fb.c3(0.55),s=A.a2(18),r=A.a2(12),q=this.c,p=q.e
r=A.hX(r,A.aH(p==null?A.k_(A.aY(C.iU,u,v,v,v),C.t,!0):A.or(p,144,new B.bL_(u),!1,C.bq,A.wB(),!1,v,v,v),48,48),C.bh)
p=A.h(q.b,1,C.a1,v,v,D.c3B,v,v)
x=A.aY(C.h7,u,v,v,14)
w=q.d
q=w>0?q.gPG()+", "+A.aL(w,!1):q.gPG()
w=y.p
return new A.S(C.e5,A.aN(A.y(v,A.L(A.a([r,C.aj,A.a5(A.x(A.a([p,C.jg,A.L(A.a([x,C.dy,new A.da(1,C.b6,A.h(q,1,C.a1,v,v,A.aG(v,v,u,v,v,v,v,v,v,v,v,13,v,v,C.bm,v,v,!0,v,v,v,v,v,v,v,v),v,v),v)],w),C.u,C.h,C.l,0,v)],w),C.G,C.h,C.l),1),A.aY(C.fC,u,v,v,v)],w),C.u,C.h,C.l,0,v),C.r,v,v,new A.Q(t,v,v,s,v,v,C.z),v,v,v,C.ek,v,v,v),new B.bL0(d),v),v)}}
B.aH5.prototype={
b7(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.e
if(h.length===0)return this.r?A.JU(A.a([new A.h6("+ Nova despesa",this.f,!0,i)],y.p),C.eV,"Aparecem aqui os das reservas e os que juntares \xe0 m\xe3o.","Ainda sem pagamentos"):D.aBh
x=new B.bY7(e,d)
w=y.p
v=A.a([],w)
for(u=h.length,t=0;t<h.length;h.length===u||(0,A.I)(h),++t){s=h[t]
r=s.a
q=C.f.cK(r,":pay:")
r=C.f.b1(r,"booking:")
if(r&&!s.w&&q>0){r=s.c
p=B.dcO(r)
o=B.dcO(r)
n=A.rG(r," \xb7 ",0)?C.f.cK(r," \xb7 "):C.f.cK(r,", ")
r=n<0?r:C.f.ab(r,0,n)
m=A.aL(s.f,!1)
l=s.r
k=l==null?"":", at\xe9 "+B.ddt(l)
v.push(new A.te(new A.ci(p,44,i,!1,!0,i),o,r+" "+m+k,"Pagar",new B.bY3(d,e,s,q),A.HX(l)===C.fa,i))
continue}p=r?new B.bY4(d):new B.bY5(x,s)
v.push(new B.XW(s,p,r||s.w?i:new B.bY6(x,s),i))}h=A.a([],w)
for(j=0;j<v.length;++j){u=A.a([],w)
if(j>0&&v[j] instanceof B.XW&&v[j-1] instanceof B.XW)u.push(C.iL)
u.push(v[j])
C.e.n(h,u)}h.push(D.aAY)
return A.x(h,C.E,C.h,C.l)}}
B.XW.prototype={
t(d){var x=this.c,w=x.r,v=A.a([A.aL(x.f,!1)],y.s),u=x.w
if(!u&&w!=null)v.push("at\xe9 "+B.ddt(w))
v=C.e.a0(v,", ")
if(u)u=D.aHc
else{u=this.e
u=u!=null?new A.mb("Marcar pago",u,!0,null):D.aHj}return A.k2(!1,!1,null,this.d,v,x.c,u)}}
B.aD4.prototype={}
B.O5.prototype={
P(){var x=$.ab()
return new B.abQ(new A.aI(C.an,x),new A.aI(C.an,x))}}
B.abQ.prototype={
ae(){var x=this
x.aq()
x.d.am(0,new B.bIG(x))
x.e.am(0,new B.bIH(x))},
m(){var x=this.d,w=$.ab()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a7()},
gahH(){var x=C.f.B(this.e.a.a)
x=A.aZ(x," ","")
return A.f2(A.aZ(x,",","."))},
aSM(){var x,w,v,u,t=this,s=t.gahH()
t.p(new B.bIu(t))
x=C.f.B(t.d.a.a)
if(x.length===0||s==null||s<=0)return
w=t.c
w.toString
w=A.an(w,!1)
v=t.w
u=v?null:t.f
w.ao(new B.aD4(x,s,u,t.r,v))},
asf(d,e,f,g,h){var x=null,w=h?C.fU:x,v=y.p,u=A.a5(A.x(A.a([A.h(d,x,x,x,x,C.a6,x,x),C.aS,A.h(e,x,x,x,x,C.L,x,x)],v),C.G,C.h,C.l),1),t=f?C.bC:x,s=f?x:A.aV(L.kx,1.5),r=f?C.nY:x
return A.bk(x,!0,x,A.d4(C.by,A.y(x,A.L(A.a([u,A.y(x,r,C.r,x,x,new A.Q(t,x,s,x,x,x,C.ao),x,24,x,x,x,x,24)],v),C.u,C.h,C.l,0,x),C.r,x,C.cL,new A.Q(x,x,w,x,x,x,C.z),x,x,x,C.h0,x,x,x),C.a0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,!1,C.aZ),!1,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,C.a4,x)},
bjt(d,e,f,g){return this.asf(d,e,f,g,!0)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.gahH()
if(i==null)i=0
x=k.a
w=x.d
v=w==null?j:w-x.e-i
x=k.d
u=C.f.B(x.a.a).length!==0&&i>0
w=new B.bID()
t=y.w
s=A.aS(d,j,t).w
r=y.p
q=A.a([D.c7Y],r)
q.push(A.h(k.a.c,j,j,j,j,C.L,j,j))
q=A.L(A.a([A.a5(A.x(q,C.G,C.h,C.l),1),C.a9],r),C.u,C.h,C.l,0,j)
p=A.a2(22)
o=A.aV(C.x,1.5)
n=A.a([D.c90,A.L(A.a([new B.att(A.cs(j,C.a8,!1,j,!0,C.y,j,A.cv(),k.e,j,j,j,j,j,2,D.aFh,C.a0,!0,j,!0,j,!1,j,C.aC,j,j,j,j,C.hm,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.ak,j,j,j,j,j,j,j,j,j,j,j,D.aaA,!0,C.dO,j,C.b2,j,j,j,j),j),C.bf,D.c8p],r),C.ez,C.bU,C.l,0,C.aL)],r)
if(v!=null){m=v>=0
l=m?"Ainda tens "+B.cZb(v)+" no teto":"Passa o teto em "+B.cZb(-v)
n.push(A.h(l,j,j,j,j,A.aG(j,j,m?C.X:C.bW,j,j,j,j,j,j,j,j,13,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j))}if(k.x&&i<=0)n.push(D.c7E)
p=A.y(j,A.x(n,C.u,C.h,C.l),C.r,j,j,new A.Q(C.t,j,o,p,j,j,C.z),j,j,j,C.bu,j,j,j)
o=A.h("O QU\xca",j,j,j,j,C.aG,j,j)
n=A.a2(26)
m=k.x&&C.f.B(x.a.a).length===0?A.aV(C.bW,1.5):j
n=A.a([p,C.a_,new A.S(C.e5,o,j),A.y(C.bi,A.cs(j,C.a8,!1,j,!0,C.y,j,A.cv(),x,j,j,j,j,j,2,D.aEV,C.a0,!0,j,!0,j,!1,j,C.aC,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.ak,j,j,j,j,j,j,j,j,j,j,j,C.eJ,!0,C.ax,j,C.fQ,j,j,j,j),C.r,j,j,new A.Q(C.ap,j,m,n,j,j,C.z),j,52,j,C.fe,j,j,j)],r)
if(k.x&&C.f.B(x.a.a).length===0)n.push(D.bKW)
n.push(C.a_)
n.push(new U.a1H(k.r,new B.bIz(k),j))
n.push(C.a_)
n.push(new A.S(C.e5,A.h("ESTADO",j,j,j,j,C.aG,j,j),j))
x=A.a2(22)
p=k.w
o=!p
o=A.a([k.bjt("Por pagar","Fica em \xabPor pagar\xbb at\xe9 marcares como pago.",o,new B.bIA(k)),k.asf("J\xe1 est\xe1 pago","Conta logo no \xabGasto\xbb.",p,new B.bIB(k),o)],r)
if(!k.w){p=k.f
if(p==null)w="Opcional"
else{p=A.p(w.$1(A.aw(p)))
m=k.f
m.toString
m=A.p(w.$1(A.aq(m)))
w=k.f
w.toString
w=p+"/"+m+"/"+A.aC(w)}o.push(A.bk(j,!0,j,A.d4(C.by,A.aH(A.L(A.a([D.azE,A.h(w,j,j,j,j,C.cc,j,j),C.dy,C.ie],r),C.u,C.h,C.l,0,j),56,j),C.a0,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new B.bIC(k,d),j,j,j,j,j,j,!1,C.aZ),!1,j,j,j,!1,j,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,C.a4,j))}n.push(A.y(j,A.x(o,C.u,C.h,C.l),C.r,j,j,new A.Q(C.ap,j,j,x,j,j,C.z),j,j,j,C.cO,j,j,j))
n.push(C.a_)
n.push(D.cdv)
x=A.dT(A.x(n,C.E,C.h,C.l),C.y,j,C.e7,j,C.at)
t=A.aS(d,C.b3,t).w
w=A.cd(u?C.x:C.x.c3(0.35),j,j,C.t,j,j,C.aa,j,j,C.eK)
return new A.S(new A.a3(0,0,0,s.f.d),A.x(A.a([new A.S(C.jQ,q,j),new A.da(1,C.b6,x,j),new A.S(new A.a3(20,16,20,20+t.r.d),A.aH(new A.am(A.bE(A.h(u?"Guardar, "+B.cZb(i):"Guardar",j,j,j,j,j,j,j),k.gaSL(),w),j),52,j),j)],r),C.E,C.h,C.I),j)}}
B.Xy.prototype={
b7(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=e.G($.CL(),y.b).b
if(j==null)x=k
else{j=j.c
j=A.f7(new A.a7(j,new B.bOa(l),A.a8(j).i("a7<1>")))
x=j}if(x==null)x=l.e
j=e.G($.amt(),y.g).b
w=A.a8(j).i("a7<1>")
v=A.U(new A.a7(j,new B.bOb(l),w),w.i("A.E"))
C.e.cI(v,new B.bOc())
j=y.T
u=e.G(A.cB($.cq(),new B.bOd(),y.v,j),j)
t=B.di8(l.e.c)
if(u==null)s=I.Fr
else{j=e.G($.aWN().$1(u),y.k)
j=j.gv(j)
if(j==null)j=I.Fr
j=J.dP(j,new B.bOe(t))
s=A.U(j,j.$ti.i("A.E"))}j=A.aS(d,k,y.w).w
w=A.h(x.a,k,k,k,k,A.az(d).ok.r,k,k)
r=A.a5(new B.aix("Gasto",A.aL(x.b,!1),k),1)
q=x.d
p=y.p
q=A.a([C.a9,C.a_,w,C.aD,A.L(A.a([r,C.ac,A.a5(A.aN(new B.aix("Teto, tocar para mudar",q===0?"Definir":A.aL(q,!1),k),new B.bOf(d,e,x),k),1)],p),C.u,C.h,C.l,0,k)],p)
if(s.length!==0){w=A.a([C.bs,A.h("Contratado na app",k,k,k,k,A.az(d).ok.w,k,k),C.M],p)
for(r=s.length,o=0;o<s.length;s.length===r||(0,A.I)(s),++o)w.push(new B.aDZ(s[o],k))
C.e.n(q,w)}q.push(C.bs)
q.push(A.h("Despesas",k,k,k,k,A.az(d).ok.w,k,k))
q.push(C.M)
w=v.length
if(w===0)q.push(D.bKh)
else for(o=0;o<v.length;v.length===w||(0,A.I)(v),++o){n=v[o]
r=A.h(n.c,k,k,k,k,C.hW,k,k)
m=n.r
m=m==null?k:A.h("At\xe9 "+C.f.aO(C.j.k(A.aw(m)),2,"0")+"/"+C.f.aO(C.j.k(A.aq(m)),2,"0")+"/"+A.aC(m),k,k,k,k,k,k,k)
q.push(A.jp(!1,C.Y,k,k,!0,k,k,k,!0,k,k,k,k,k,k,k,!1,k,k,k,k,k,m,k,r,k,A.L(A.a([A.h(A.aL(n.f,!1),k,k,k,k,D.c5O,k,k),C.ab,new Q.Dk(n.w,new B.bOg(e,n),k,$.ay,k,k,!1,k,k,k,k,!1,k,k,!1,k,R.Jc,k)],p),C.u,C.h,C.I,0,k),k))}return A.bF(!0,new A.dX(new A.aP(0,1/0,0,j.a.b*0.8),A.cX(q,k,M.CU,k,k,!1,!0),k),k,C.Y,!0)}}
B.aix.prototype={
t(d){var x=null,w=A.a2(16)
return A.y(x,A.x(A.a([A.h(this.c,x,x,x,x,C.bl,x,x),C.ar,A.h(this.d,x,x,x,x,O.aao,x,x)],y.p),C.G,C.h,C.l),C.r,x,x,new A.Q(C.ap,x,x,w,x,x,C.z),x,x,x,C.cN,x,x,x)}}
B.aD9.prototype={
b7(d,e){var x,w=y.t,v=e.G(A.cB($.cq(),new B.bJC(),y.v,w),w),u=e.G($.d1W(),y.o)
w=e.G($.uH(),y.l)
x=w.gv(w)
return A.hA(u,new B.bJD(this,new B.bJI(x==null?C.fg:x),v),new B.bJE(e),new B.bJF(),!1,!0,!1)}}
B.anZ.prototype={
t(d){var x,w,v,u,t,s,r,q,p=null,o=$.ay,n=y.p,m=A.a([],n)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=$.fb
s=new A.ba(999,999)
r=new A.b9(o.c3(0.25),1,C.af,-1)
q=A.aY(C.h7,o,p,p,13)
t=A.y(p,A.L(A.a([q,C.rS,new A.da(1,C.b6,A.h(u,1,C.a1,p,p,new A.O(!0,o,p,p,p,p,14,C.dw,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p),p),A.aY(C.fC,o,p,p,16)],n),C.u,C.h,C.I,0,p),C.r,p,D.afz,new A.Q(t,p,new A.dN(r,r,r,r),new A.cI(s,s,s,s),p,p,C.z),p,p,p,D.aua,p,p,p)
m.push(new A.k8(new A.oL(p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,"Contratado na app: "+u+". Abrir reservas",p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.a4,p,p,p,p),!1,!1,p,!1,!1,new A.ic(t,new B.aZv(d),p,p),p))}return A.ei(C.bk,m,C.r,C.bp,6,6)}}
B.a7Z.prototype={
saKm(d){return},
saKl(d){return},
cc(d){return this.aX(C.c8,d,this.gc7())},
c0(d){var x=this.U$
if(x==null)return 0
return B.bt9(x.aX(C.c8,d,x.gc7()),this.T)},
cb(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aX(C.c8,1/0,w.gc7())
x=w.U$
return B.bt9(x.aX(C.dD,d,x.gd1()),w.aC)},
ca(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aX(C.c8,1/0,w.gc7())
x=w.U$
return B.bt9(x.aX(C.cY,d,x.gcO()),w.aC)},
I0(d,e){var x=e.a>=e.b?null:B.bt9(d.aX(C.c8,e.d,d.gc7()),this.T)
return e.GJ(null,x)},
wU(d,e){var x=this.U$
return x==null?new A.af(A.ai(0,d.a,d.b),A.ai(0,d.c,d.d)):e.$2(x,this.I0(x,d))},
dK(d){return this.wU(d,A.lz())},
eN(d,e){var x=this.U$
return x==null?null:x.hk(this.I0(x,d),e)},
cm(){this.fy=this.wU(y.f.a(A.ah.prototype.gaM.call(this)),A.uC())}}
B.att.prototype={
br(d){var x=null,w=new B.a7Z(x,x,x,new A.c9(),A.bd(y.j))
w.bq()
w.sbN(x)
return w},
bB(d,e){e.saKm(null)
e.saKl(null)}}
var z=a.updateTypes(["C(i5)","T(T)","T(T,i5)","v(i5,i5)","T(T,DG)","zR()","D<~>(c?)","D<~>()","O5(N)","C(DG)","D<lU>()","Xy(N)","~(i5)","~()","C(nA)","C(rL)","i5(a4<c,@>)","DQ()"])
B.cHp.prototype={
$1(d){return this.aFd(d)},
aFd(a1){var x=0,w=A.n(y.m),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$1=A.j(function(a2,a3){if(a2===1)return A.k(a3,w)
for(;;)switch(x){case 0:A.u1(a1)
u=y.t
t=a1.G(A.cB($.cq(),new B.cHl(),y.v,u),u)
u=J.a6(t)
if(u.gY(t)){v=D.bz5
x=1
break}s=A.a([],y.s)
for(r=u.gW(t);r.q();)s.push(r.gD(r).a)
r=$.P()
q=r.b
q===$&&A.b()
p=y.G
o=q.R("budgets").al(0,"wedding_id, total").dE("wedding_id",s).b6(new B.cHm(),p)
n=r.b.R("budget_categories").al(0,"wedding_id, amount").dE("wedding_id",s).b6(new B.cHn(),p)
m=r.b.R("expenses").al(0,"wedding_id, amount, paid").dE("wedding_id",s).b6(new B.cHo(),p)
p=y.N
s=y.i
r=A.E(p,s)
d=q=y.P
a0=J
x=3
return A.d(o,$async$$1)
case 3:d,l=a0.bj(a3,q),k=A.u(l),l=new A.aj(l,l.gA(l),k.i("aj<V.E>")),k=k.i("V.E")
case 4:if(!l.q()){x=5
break}j=l.d
if(j==null)j=k.a(j)
i=J.a6(j)
r.j(0,A.Z(i.h(j,"wedding_id")),A.ds(i.h(j,"total")))
x=4
break
case 5:h=A.E(p,s)
d=J
x=6
return A.d(n,$async$$1)
case 6:l=d.bj(a3,q),k=A.u(l),l=new A.aj(l,l.gA(l),k.i("aj<V.E>")),k=k.i("V.E")
case 7:if(!l.q()){x=8
break}j=l.d
if(j==null)j=k.a(j)
i=J.a6(j)
g=A.Z(i.h(j,"wedding_id"))
f=h.h(0,g)
if(f==null)f=0
j=A.aF(i.h(j,"amount"))
if(j==null)j=null
h.j(0,g,f+(j==null?0:j))
x=7
break
case 8:e=A.E(p,s)
d=J
x=9
return A.d(m,$async$$1)
case 9:s=d.bj(a3,q),q=A.u(s),s=new A.aj(s,s.gA(s),q.i("aj<V.E>")),q=q.i("V.E")
case 10:if(!s.q()){x=11
break}p=s.d
if(p==null)p=q.a(p)
l=J.a6(p)
if(J.o(l.h(p,"paid"),!0)){x=10
break}g=A.Z(l.h(p,"wedding_id"))
k=e.h(0,g)
if(k==null)k=0
p=A.aF(l.h(p,"amount"))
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
s.push(new A.aNF([p,l,q,k==null?0:k]))}v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1282}
B.cHl.prototype={
$1(d){return d.c},
$S:125}
B.cHm.prototype={
$1(d){return d},
$S:42}
B.cHn.prototype={
$1(d){return d},
$S:42}
B.cHo.prototype={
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
$S:37}
B.b68.prototype={
$0(){return this.a.bY(0,this.b)},
$S:1}
B.b69.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.bLF.prototype={
$0(){return this.a.y=!0},
$S:0}
B.bLG.prototype={
$0(){return this.a.y=!1},
$S:0}
B.bLX.prototype={
$0(){return this.a.gS().a1(0,$.CL().gb2(),y.x).Zu(0).eh(new B.bLW())},
$S:1}
B.bLW.prototype={
$1(d){},
$S:13}
B.bLB.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bLD.prototype={
$1(d){return A.CH(C.k.a9(d,0),A.aU("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bLE(),null)+" \u20ac"},
$S:107}
B.bLE.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:48}
B.bLC.prototype={
$1(d){var x,w=this,v=A.a([],y.s),u=w.a
if(u!=null)v.push(u)
u=w.b
x=u!=null
if(x&&u>0)v.push("teto de "+A.p(w.c.$1(u)))
v=C.e.a0(v,", ")
u=x&&u>0?u:null
return new B.O5(v,u,w.d,null)},
$S:z+8}
B.bLL.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37}
B.bLM.prototype={
$1(d){return d.x!==C.e2&&d.b===this.a},
$S:53}
B.bLV.prototype={
$2(d,e){return A.jg(d,this.a.k6(e))},
$1(d){return this.$2(d,null)},
$S:1285}
B.bLN.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bLO.prototype={
$1(d){var x=d.a
return x.b>0||x.d>0},
$S:z+9}
B.bLP.prototype={
$0(){return this.a.Is(this.b.a)},
$S:0}
B.bLQ.prototype={
$0(){var x=this.a
return x.p(new B.bLK(x))},
$S:0}
B.bLK.prototype={
$0(){return this.a.w=D.Ja},
$S:0}
B.bLR.prototype={
$0(){var x=this.a
return x.p(new B.bLJ(x))},
$S:0}
B.bLJ.prototype={
$0(){return this.a.w=D.abR},
$S:0}
B.bLS.prototype={
$0(){var x=this.a
return x.p(new B.bLI(x))},
$S:0}
B.bLI.prototype={
$0(){return this.a.w=D.abQ},
$S:0}
B.bLT.prototype={
$0(){var x=this.a
return x.p(new B.bLH(x))},
$S:0}
B.bLH.prototype={
$0(){var x=this.a
return x.x=!x.x},
$S:0}
B.bLU.prototype={
$0(){return B.CA(this.a.gS().a1(0,$.cq(),y.v).b.a)},
$S:z+10}
B.cDE.prototype={
$1(d){var x=null,w=this.b
return new A.f0(A.h(this.a,x,x,x,x,x,x,x),A.cs(x,C.a8,!0,x,!0,C.y,x,A.cv(),w,x,x,x,x,x,2,D.aFv,C.a0,!0,x,!0,x,!1,x,C.aC,x,x,x,x,C.hm,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.ak,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.ax,x,C.b2,x,x,x,x),A.a([new A.am(A.cR(C.d1,x,x,new B.cDC(d),x,x),x),new A.am(A.bE(C.dA,new B.cDD(d,w),x),x)],y.p),x)},
$S:19}
B.cDC.prototype={
$0(){return A.an(this.a,!1).by()},
$S:0}
B.cDD.prototype={
$0(){var x=A.an(this.a,!1),w=C.f.B(this.b.a.a)
w=A.aZ(w," ","")
return x.ao(A.f2(A.aZ(w,",",".")))},
$S:0}
B.cDO.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bA(2100,1,1,0,0)
x=e.r
return w.bA(0,x==null?A.bA(2100,1,1,0,0):x)},
$S:z+3}
B.bO6.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37}
B.bO8.prototype={
$0(){return A.bP(null,new B.bO9(this.a),!1,this.b,!0,!0,null,y.H)},
$S:0}
B.bO9.prototype={
$1(d){return new B.Xy(this.a.e.a,null)},
$S:z+11}
B.bO7.prototype={
$0(){return B.al9(this.b,this.c,this.a.e.a.a,0)},
$S:0}
B.bL0.prototype={
$0(){var x=this.a
A.an(x,!1).by()
A.ae(x).ag("/bookings",null,y.X)},
$S:0}
B.bL_.prototype={
$3(d,e,f){return A.k_(A.aY(C.iU,this.a,null,null,null),C.t,!0)},
$S:82}
B.bY7.prototype={
$1(d){var x,w,v=null
this.a.a1(0,$.amt().gb2(),y.h).Ox(d.a)
x=this.b.O(y.q).f
w='"'+d.c
x.a4(A.c8(v,v,v,v,v,C.y,v,A.h(d.w?w+'" marcada como por pagar.':w+'" marcada como paga.',v,v,v,v,v,v,v),v,C.U,v,v,v,v,v,v,v,v,v,v))},
$S:z+12}
B.bY3.prototype={
$0(){var x=this
return A.rE(x.a,x.b,C.f.bC(x.c.a,x.d+5),null,null,null)},
$S:0}
B.bY4.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0}
B.bY5.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bY6.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bIG.prototype={
$0(){return this.a.p(new B.bIF())},
$S:0}
B.bIF.prototype={
$0(){},
$S:0}
B.bIH.prototype={
$0(){return this.a.p(new B.bIE())},
$S:0}
B.bIE.prototype={
$0(){},
$S:0}
B.bIt.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:48}
B.bIu.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bID.prototype={
$1(d){return C.f.aO(C.j.k(d),2,"0")},
$S:32}
B.bIz.prototype={
$1(d){var x=this.a
return x.p(new B.bIy(x,d))},
$S:89}
B.bIy.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.bIA.prototype={
$0(){var x=this.a
return x.p(new B.bIx(x))},
$S:0}
B.bIx.prototype={
$0(){return this.a.w=!1},
$S:0}
B.bIB.prototype={
$0(){var x=this.a
return x.p(new B.bIw(x))},
$S:0}
B.bIw.prototype={
$0(){return this.a.w=!0},
$S:0}
B.bIC.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=new A.aa(Date.now(),0,!1)
s=v.a
r=s.f
if(r==null)r=t
x=2
return A.d(S.aVX(v.b,A.bA(A.aC(t)-1,1,1,0,0),r,A.bA(A.aC(t)+5,12,31,0,0),"Data do pagamento"),$async$$0)
case 2:u=e
if(u!=null&&s.c!=null)s.p(new B.bIv(s,u))
return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
B.bIv.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.bOa.prototype={
$1(d){return d.a===this.a.e.a},
$S:z+14}
B.bOb.prototype={
$1(d){return d.d==this.a.e.c},
$S:z+0}
B.bOc.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bA(2100,1,1,0,0)
x=e.r
return w.bA(0,x==null?A.bA(2100,1,1,0,0):x)},
$S:z+3}
B.bOd.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37}
B.bOe.prototype={
$1(d){return C.e.u(this.a,d.a)},
$S:z+15}
B.bOf.prototype={
$0(){var x=this.c
return B.al9(this.a,this.b,x.a,x.d)},
$S:0}
B.bOg.prototype={
$1(d){return this.a.a1(0,$.amt().gb2(),y.h).Ox(this.b.a)},
$S:144}
B.bJC.prototype={
$1(d){return d.c},
$S:125}
B.bJI.prototype={
$2(d,e){return A.jg(d,this.a.k6(e))},
$S:41}
B.bJF.prototype={
$0(){return D.bKZ},
$S:90}
B.bJE.prototype={
$2(d,e){return A.JU(A.a([new A.h6("Tentar outra vez",new B.bJv(this.a),!1,null)],y.p),C.eV,"Verifica a liga\xe7\xe3o e tenta outra vez.","N\xe3o foi poss\xedvel carregar")},
$S:1286}
B.bJv.prototype={
$0(){return this.a.ak($.d1W())},
$S:0}
B.bJD.prototype={
$1(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="em todos os eventos",g=this.a,f=new B.bJG(g),e=new B.bJH(g,this.b),d=J.c7(a4),a0=d.cR(a4,0,new B.bJw()),a1=d.cR(a4,0,new B.bJx(f)),a2=d.cR(a4,0,new B.bJy(e)),a3=y.N
a3=A.E(a3,a3)
for(x=J.ao(this.c);x.q();){w=x.gD(x)
v=w.a
u=w.d
t=u==null||u.length===0
w=w.c
s=C.f.BX(t?w:w+" & "+u)
a3.j(0,v,s.length===0?s:s[0].toUpperCase()+C.f.bC(s,1))}x=A.aL(a1,!1)
w=a0>0
v=w?"de "+A.aL(a0,!1):"gastos"
u=w?C.k.ah(a1/a0,0,1):0
t=d.gA(a4)
r=d.gA(a4)===1?"evento":"eventos"
w=w?", "+C.k.aP(a1/a0*100)+"% dos tetos":""
x=A.vm(i,""+t+" "+r+w,"Todos os eventos",C.hL,u,v,x)
v=y.p
u=A.a([new A.E2(A.a([new A.ld("Gasto",A.aL(a1,!1),h,i),new A.ld("Por pagar",A.aL(a2,!1),h,i)],y.Q),i)],v)
d=d.gA(a4)
w=A.a([],v)
for(t=A.ef(a4,0,y.A),r=J.ao(t.a),q=t.b,t=new A.bN(r,q,A.u(t).i("bN<1>")),p=y.s;t.q();){o={}
n=t.c
n=n>=0?new A.W(q+n,r.gD(r)):A.ak(A.c_())
o.a=null
m=n.b
o.a=m
l=A.a([],v)
if(n.a>0)l.push(C.iL)
n=a3.h(0,m.a[0])
n=A.h(n==null?"Evento":n,1,C.a1,i,i,C.a6,i,i)
k=o.a.a[2]
k=A.a([k>0?"Teto "+A.aL(k,!1):"Sem teto"],p)
j=o.a.a
if(j[3]+e.$1(j[0])>0){j=o.a.a
k.push("por pagar "+A.aL(j[3]+e.$1(j[0]),!1))}n=A.x(A.a([n,C.aS,A.h(C.e.a0(k,", "),i,i,i,i,C.L,i,i)],v),C.G,C.h,C.l)
k=o.a.a
l.push(new A.ic(A.y(i,A.L(A.a([new A.bK(1,C.au,n,i),C.ac,A.h(A.aL(k[1]+f.$1(k[0]),!1),i,i,i,i,C.a6,i,i),C.bf,C.ie],v),C.u,C.h,C.l,0,i),C.r,C.as,C.cL,i,i,i,i,C.ck,i,i,i),new B.bJz(o,g),i,i))
C.e.n(w,l)}return A.x(A.a([x,new A.c1("N\xfameros",i,u,16,i),new A.c1("Por evento ("+d+")",i,w,16,i),D.aB_],v),C.E,C.h,C.l)},
$S:1287}
B.bJG.prototype={
$1(d){return J.dP(this.a.e,new B.bJt(d)).cR(0,0,new B.bJu())},
$S:163}
B.bJt.prototype={
$1(d){return d.b===this.a&&d.x!==C.e2},
$S:53}
B.bJu.prototype={
$2(d,e){return d+e.w},
$S:327}
B.bJH.prototype={
$1(d){return J.dP(this.a.e,new B.bJA(d)).cR(0,0,new B.bJB(this.b))},
$S:163}
B.bJA.prototype={
$1(d){return d.b===this.a&&d.x!==C.e2},
$S:53}
B.bJB.prototype={
$2(d,e){var x,w
if(e.y!=null){x=e.z
if(x==null)x=0
x=this.a.$2(x,e.w)}else x=0
if(e.at!=null){w=e.ax
if(w==null)w=0
w=this.a.$2(w,e.w)}else w=0
return d+x+w},
$S:327}
B.bJw.prototype={
$2(d,e){return d+e.a[2]},
$S:251}
B.bJx.prototype={
$2(d,e){var x=e.a
return d+x[1]+this.a.$1(x[0])},
$S:251}
B.bJy.prototype={
$2(d,e){var x=e.a
return d+x[3]+this.a.$1(x[0])},
$S:251}
B.bJz.prototype={
$0(){return this.b.f.$1(this.a.a.a[0])},
$S:0}
B.aZv.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u,u=a._instance_1u
x(B,"dL0","d_1",16)
w(B,"dL_","drM",17)
v(B.DQ.prototype,"giH","d0",5)
var t
u(t=B.acb.prototype,"gapv","TE",6)
v(t,"gaRz","Q8",7)
v(B.abQ.prototype,"gaSL","aSM",13)
u(t=B.a7Z.prototype,"gcT","cc",1)
u(t,"gc7","c0",1)
u(t,"gd1","cb",1)
u(t,"gcO","ca",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bt,[B.cHp,B.cHl,B.cHm,B.cHn,B.cHo,B.b6a,B.b6b,B.b67,B.b69,B.bLW,B.bLD,B.bLE,B.bLC,B.bLL,B.bLM,B.bLV,B.bLO,B.cDE,B.bO6,B.bO9,B.bL_,B.bY7,B.bIt,B.bID,B.bIz,B.bOa,B.bOb,B.bOd,B.bOe,B.bOg,B.bJC,B.bJD,B.bJG,B.bJt,B.bJH,B.bJA])
x(A.M,[B.DG,B.b4w,B.zR,B.Mz,B.a8c,B.aD4])
x(A.cJ,[B.b4x,B.bLB,B.bLN,B.cDO,B.bOc,B.bJI,B.bJE,B.bJu,B.bJB,B.bJw,B.bJx,B.bJy])
w(B.DQ,A.fr)
x(A.bU,[B.b68,B.bLF,B.bLG,B.bLX,B.bLP,B.bLQ,B.bLK,B.bLR,B.bLJ,B.bLS,B.bLI,B.bLT,B.bLH,B.bLU,B.cDC,B.cDD,B.bO8,B.bO7,B.bL0,B.bY3,B.bY4,B.bY5,B.bY6,B.bIG,B.bIF,B.bIH,B.bIE,B.bIu,B.bIy,B.bIA,B.bIx,B.bIB,B.bIw,B.bIC,B.bIv,B.bOf,B.bJF,B.bJv,B.bJz,B.aZv])
w(B.aca,A.fk)
w(B.D9,A.dF)
w(B.acb,A.dA)
x(A.G,[B.aQt,B.aEr,B.aDZ,B.XW,B.aix,B.anZ])
x(A.eK,[B.aEs,B.aH5,B.Xy,B.aD9])
w(B.O5,A.H)
w(B.abQ,A.a0)
w(B.a7Z,A.Vk)
w(B.att,A.ch)})()
A.bD(b.typeUniverse,JSON.parse('{"DQ":{"fr":["zR"]},"O5":{"H":[],"e":[],"f":[]},"Xy":{"H":[],"e":[],"f":[]},"D9":{"H":[],"e":[],"f":[]},"acb":{"a0":["D9"]},"aQt":{"G":[],"e":[],"f":[]},"aEr":{"G":[],"e":[],"f":[]},"aEs":{"H":[],"e":[],"f":[]},"aDZ":{"G":[],"e":[],"f":[]},"aH5":{"H":[],"e":[],"f":[]},"XW":{"G":[],"e":[],"f":[]},"abQ":{"a0":["O5"]},"aix":{"G":[],"e":[],"f":[]},"aD9":{"H":[],"e":[],"f":[]},"anZ":{"G":[],"e":[],"f":[]},"a7Z":{"ag":[],"ce":["ag"],"ah":[],"f":[],"bu":[]},"att":{"ch":[],"bs":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{l:x("ax<fo>"),k:x("ax<t<rL>>"),u:x("ax<t<fJ>>"),o:x("ax<t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>>"),y:x("ax<a4<c,t<c>>>"),f:x("aP"),x:x("zx"),b:x("uV"),d:x("rQ"),j:x("k1"),Z:x("ma"),v:x("ey"),_:x("i5"),h:x("DQ"),g:x("zR"),D:x("r<DG>"),r:x("r<i5>"),Q:x("r<ld>"),F:x("r<es>"),Y:x("r<a4<c,@>>"),n:x("r<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),E:x("r<a8c>"),c:x("r<Mz>"),s:x("r<c>"),p:x("r<e>"),R:x("t<fJ>"),t:x("t<f6>"),G:x("t<a4<c,@>>"),m:x("t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),P:x("a4<c,@>"),w:x("dS"),A:x("+eventId,spentByHand,total,unpaidByHand(c,T,T,T)"),e:x("lU"),N:x("c"),B:x("aD4"),q:x("dk"),i:x("T"),z:x("@"),S:x("v"),X:x("M?"),T:x("c?"),I:x("T?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.afz=new A.aP(0,1/0,32,1/0)
D.aua=new A.a3(8,5,6,5)
D.ch1=new A.F("Prazo",null,C.a6,null,null,null,null,null,null,null)
D.azE=new A.bK(1,C.au,D.ch1,null)
D.byM=x([],y.r)
D.azV=new B.zR(!1,D.byM)
D.aAY=new A.fK("Os pagamentos que fazes por fora: \xabMarcar pago\xbb quando pagares.",10,null)
D.aB_=new A.fK("Toca num evento para ver os pagamentos e as categorias dele.",12,null)
D.aBh=new A.fK("Sem pagamentos nesta vista.",8,null)
D.aEV=new A.dG(null,null,null,null,null,null,null,null,null,null,"Ex.: vestido, convites, alian\xe7as",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aP,null,null,C.aP,C.aP,!0,null,null,null,null)
D.aFh=new A.dG(null,null,null,null,null,null,null,null,null,null,"0,00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aP,null,null,C.aP,C.aP,!0,null,null,null,null)
D.aFv=new A.dG(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"\u20ac",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aHc=new A.dY("Pago",C.cV,null)
D.aHj=new A.dY("Por pagar",C.hJ,null)
D.aHr=new A.li("Or\xe7amento","Todos os teus eventos",null)
D.aHx=new A.li("Or\xe7amento",null,null)
D.by1=x(["catering"],y.s)
D.bz4=x([],y.D)
D.bz5=x([],y.n)
D.bzu=x(["flowers_decor"],y.s)
D.bAX=x(["music_dj","bands_musicians"],y.s)
D.bBu=x(["photography"],y.s)
D.bCG=x(["venue"],y.s)
D.aEJ=new A.xF("Ainda n\xe3o h\xe1 despesas nesta categoria.",C.lS,null)
D.bKh=new A.S(C.h_,D.aEJ,null)
D.c9p=new A.F("A despesa precisa de um t\xedtulo",null,C.l6,null,null,null,null,null,null,null)
D.bKW=new A.S(T.NT,D.c9p,null)
D.bKZ=new A.S(P.uW,C.f5,null)
D.bXM=new A.vY(!1,6,!0,null)
D.c3B=new A.O(!0,C.x,null,null,null,null,14,C.dw,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5O=new A.O(!0,null,null,null,null,null,null,C.dw,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aaA=new A.O(!0,C.x,null,null,null,null,40,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7E=new A.F("Indica um valor v\xe1lido",null,C.l6,null,null,null,null,null,null,null)
D.c7Y=new A.F("Nova despesa",null,C.b4,null,null,null,null,null,null,null)
D.c8p=new A.F("\u20ac",null,D.aaA,null,null,null,null,null,null,null)
D.c90=new A.F("VALOR",null,C.aG,null,null,null,null,null,null,null)
D.cdv=new A.F("Fica s\xf3 no or\xe7amento: os pagamentos que juntas \xe0 m\xe3o fazem-se fora da app.",null,C.bP,null,null,null,null,null,null,null)
D.Ja=new B.aca(0,"all")
D.abQ=new B.aca(1,"paid")
D.abR=new B.aca(2,"pending")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dYu","d1W",()=>C.bF.$1$1(new B.cHp(),y.m))
x($,"dZk","amt",()=>A.n3(B.dL_(),null,!1,null,null,y.h,y.g))})()};
(a=>{a["cKMcql0MVWshW3RGI50YBeET0Oc="]=a.current})($__dart_deferred_initializers__);