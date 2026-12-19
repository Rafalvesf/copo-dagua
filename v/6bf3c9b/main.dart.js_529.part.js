((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,M,N,O,P,E,Q,R,F,S,G,I,T,H,U,B={cHi:function cHi(){},cHe:function cHe(){},cHf:function cHf(){},cHg:function cHg(){},cHh:function cHh(){},
dK_(d,e){var x,w,v,u=A.a([],y.D)
for(x=d.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v)u.push(new B.DG(x[v]))
return new B.b4r(d.b,u)},
DG:function DG(d){this.a=d},
b4r:function b4r(d,e){this.a=d
this.b=e},
b4s:function b4s(){},
cZT(d){var x="category",w="due_date",v=J.a6(d),u=A.Z(v.h(d,"id")),t=A.Z(v.h(d,"wedding_id")),s=A.Z(v.h(d,"title")),r=B.dGb(B.deQ(A.w(v.h(d,x)))),q=B.deQ(A.w(v.h(d,x))),p=A.dr(v.h(d,"amount")),o=v.h(d,w)==null?null:A.d9(A.Z(v.h(d,w)))
v=A.dU(v.h(d,"paid"))
return new G.i5(u,t,s,r,q,p,o,v===!0)},
deQ(d){var x
A:{if(d==null||""===d){x=null
break A}if("music"===d){x="music_dj"
break A}if("decoration"===d){x="flowers_decor"
break A}x=d
break A}return x},
dGb(d){var x
A:{if("venue"===d){x=E.xX
break A}if("catering"===d){x=E.xT
break A}if("photography"===d){x=E.xU
break A}if("music_dj"===d||"bands_musicians"===d){x=E.xV
break A}if("flowers_decor"===d){x=E.xW
break A}x=null
break A}return x},
drC(){return new B.DQ()},
zQ:function zQ(d,e){this.a=d
this.b=e},
b65:function b65(){},
b66:function b66(){},
DQ:function DQ(){this.b=this.x=null},
b62:function b62(){},
b63:function b63(d,e){this.a=d
this.b=e},
b64:function b64(d){this.a=d},
Cz(d){var x=0,w=A.n(y.e),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Cz=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(F.ald(),$async$Cz)
case 3:u=$.P()
t=u.b
t===$&&A.b()
x=4
return A.d(t.R("events").al(0,"partner_name_1, partner_name_2").V("id",d).c8(),$async$Cz)
case 4:s=f
x=5
return A.d(u.b.R("bookings").al(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").V("wedding_id",d).cL(0,"event_date",!1),$async$Cz)
case 5:r=f
u=A.a([],y.s)
for(t=J.ao(r);t.q();)u.push(A.Z(J.i(t.gE(t),"id")))
x=u.length===0?6:8
break
case 6:q=A.a([],y.Y)
x=7
break
case 8:t=$.P().b
t===$&&A.b()
x=9
return A.d(t.R("payments").al(0,"booking_id, type, status, amount, paid_at, due_at, provider").dE("booking_id",u).tx(0,"created_at"),$async$Cz)
case 9:q=f
case 7:u=$.P()
t=u.b
t===$&&A.b()
x=10
return A.d(t.R("expenses").al(0,"title, category, amount, due_date, paid").V("wedding_id",d).tx(0,"due_date"),$async$Cz)
case 10:p=f
x=11
return A.d(u.b.R("budget_categories").al(0,"name, amount").V("wedding_id",d).tx(0,"position"),$async$Cz)
case 11:o=f
x=12
return A.d(u.b.R("budgets").al(0,"total").V("wedding_id",d).c8(),$async$Cz)
case 12:n=f
m=F.cZF(F.cE8(s),"Gastos e parceiros",r,q,!1)
u=A.a([],y.c)
for(t=J.ao(p);t.q();){l=t.gE(t)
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
g=g==null?null:g.dH()}u.push(new B.My(j,i,h,g,J.o(k.h(l,"paid"),!0)))}t=A.a([],y.E)
for(l=J.ao(o);l.q();){k=l.gE(l)
j=J.a6(k)
i=j.h(k,"name")
i=J.cy(i==null?"":i)
k=j.h(k,"amount")
if(!(typeof k=="number")){k=A.f2(A.p(k))
if(k==null)k=0}t.push(new B.a8c(i,k))}l=n==null?null:F.d_c(J.i(n,"total"))
v=new F.lU(m.a,m.b,m.c,m.d,u,t,l)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Cz,w)},
My:function My(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a8c:function a8c(d,e){this.a=d
this.b=e},
doX(){return new B.D9(null)},
aUK(d,e,f){var x=0,w=A.n(y.I),v,u,t
var $async$aUK=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:u=f===0?"":C.k.a9(f,0)
x=3
return A.d(A.hf(!0,new B.cDx(e,new A.aI(new A.bG(u,C.aF,C.ay),$.aa())),d,y.i),$async$aUK)
case 3:t=h
if(t==null||t<0){v=null
x=1
break}v=t
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aUK,w)},
al6(d,e,f,g){return B.dFZ(d,e,f,g)},
dFZ(d,e,f,g){var x=0,w=A.n(y.H),v,u=2,t=[],s,r,q
var $async$al6=A.j(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:x=3
return A.d(B.aUK(d,"Teto para "+f,g),$async$al6)
case 3:r=i
if(r==null){x=1
break}u=5
x=8
return A.d(e.a0(0,$.CK().gb1(),y.x).OA(f,r),$async$al6)
case 8:u=2
x=7
break
case 5:u=4
q=t.pop()
if(d.e!=null)d.O(y.q).f.a4(H.HV)
x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$al6,w)},
dcR(d){var x=A.U(d,y._)
C.e.cI(x,new B.cDH())
return x},
ddk(d){var x=C.f.aO(C.j.k(A.aw(d)),2,"0"),w=C.f.aO(C.j.k(A.aq(d)),2,"0"),v=A.aC(d)===A.aC(new A.ab(Date.now(),0,!1))?"":"/"+A.aC(d)
return x+"/"+w+v},
cZ2(d){var x,w,v,u
if(d===C.k.hB(d))x=C.k.a9(d,0)
else{w=C.k.a9(d,2)
x=A.aZ(w,".",",")}v=x.split(",")
u=A.CG(v[0],A.aU("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bIp(),null)
return(v.length>1?u+","+v[1]:u)+" \u20ac"},
dcF(d){var x=C.f.u(d," \xb7 ")?" \xb7 ":", ",w=C.f.cK(d,x)
return w<0?d:C.f.bB(d,w+x.length)},
ac9:function ac9(d,e){this.a=d
this.b=e},
D9:function D9(d){this.a=d},
aca:function aca(d){var _=this
_.w=d
_.y=_.x=!1
_.d=$
_.c=_.a=null},
bLB:function bLB(d){this.a=d},
bLC:function bLC(d){this.a=d},
bLT:function bLT(d){this.a=d},
bLS:function bLS(){},
bLx:function bLx(){},
bLz:function bLz(){},
bLA:function bLA(){},
bLy:function bLy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bLH:function bLH(){},
bLI:function bLI(d){this.a=d},
bLR:function bLR(d){this.a=d},
bLJ:function bLJ(){},
bLK:function bLK(){},
bLL:function bLL(d,e){this.a=d
this.b=e},
bLM:function bLM(d){this.a=d},
bLG:function bLG(d){this.a=d},
bLN:function bLN(d){this.a=d},
bLF:function bLF(d){this.a=d},
bLO:function bLO(d){this.a=d},
bLE:function bLE(d){this.a=d},
bLP:function bLP(d){this.a=d},
bLD:function bLD(d){this.a=d},
bLQ:function bLQ(d){this.a=d},
cDx:function cDx(d,e){this.a=d
this.b=e},
cDv:function cDv(d){this.a=d},
cDw:function cDw(d,e){this.a=d
this.b=e},
cDH:function cDH(){},
aQn:function aQn(d,e,f){this.c=d
this.d=e
this.a=f},
aEm:function aEm(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aEn:function aEn(d,e){this.e=d
this.a=e},
bO2:function bO2(){},
bO4:function bO4(d,e){this.a=d
this.b=e},
bO5:function bO5(d){this.a=d},
bO3:function bO3(d,e,f){this.a=d
this.b=e
this.c=f},
aDU:function aDU(d,e){this.c=d
this.a=e},
bKX:function bKX(d){this.a=d},
bKW:function bKW(d){this.a=d},
aH0:function aH0(d,e,f,g){var _=this
_.e=d
_.f=e
_.r=f
_.a=g},
bY2:function bY2(d,e){this.a=d
this.b=e},
bXZ:function bXZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bY_:function bY_(d){this.a=d},
bY0:function bY0(d,e){this.a=d
this.b=e},
bY1:function bY1(d,e){this.a=d
this.b=e},
XV:function XV(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aD_:function aD_(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
O4:function O4(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
abP:function abP(d,e){var _=this
_.d=d
_.e=e
_.r=_.f=null
_.x=_.w=!1
_.c=_.a=null},
bIC:function bIC(d){this.a=d},
bIB:function bIB(){},
bID:function bID(d){this.a=d},
bIA:function bIA(){},
bIp:function bIp(){},
bIq:function bIq(d){this.a=d},
bIz:function bIz(){},
bIv:function bIv(d){this.a=d},
bIu:function bIu(d,e){this.a=d
this.b=e},
bIw:function bIw(d){this.a=d},
bIt:function bIt(d){this.a=d},
bIx:function bIx(d){this.a=d},
bIs:function bIs(d){this.a=d},
bIy:function bIy(d,e){this.a=d
this.b=e},
bIr:function bIr(d,e){this.a=d
this.b=e},
Xy:function Xy(d,e){this.e=d
this.a=e},
bO6:function bO6(d){this.a=d},
bO7:function bO7(d){this.a=d},
bO8:function bO8(){},
bO9:function bO9(){},
bOa:function bOa(d){this.a=d},
bOb:function bOb(d,e,f){this.a=d
this.b=e
this.c=f},
bOc:function bOc(d,e){this.a=d
this.b=e},
aiu:function aiu(d,e,f){this.c=d
this.d=e
this.a=f},
aD4:function aD4(d,e,f){this.e=d
this.f=e
this.a=f},
bJy:function bJy(){},
bJE:function bJE(d){this.a=d},
bJB:function bJB(){},
bJA:function bJA(d){this.a=d},
bJr:function bJr(d){this.a=d},
bJz:function bJz(d,e,f){this.a=d
this.b=e
this.c=f},
bJC:function bJC(d){this.a=d},
bJp:function bJp(d){this.a=d},
bJq:function bJq(){},
bJD:function bJD(d,e){this.a=d
this.b=e},
bJw:function bJw(d){this.a=d},
bJx:function bJx(d){this.a=d},
bJs:function bJs(){},
bJt:function bJt(d){this.a=d},
bJu:function bJu(d){this.a=d},
bJv:function bJv(d,e){this.a=d
this.b=e},
anV:function anV(d,e){this.c=d
this.a=e},
aZq:function aZq(d){this.a=d},
bt5(d,e){return d},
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
atp:function atp(d,e){this.c=d
this.a=e},
di_(d){var x
switch(d){case E.xX:x=D.bCA
break
case E.xT:x=D.bxX
break
case E.xU:x=D.bBo
break
case E.xV:x=D.bAR
break
case E.xW:x=D.bzp
break
default:x=C.a7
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
gau(d){return this.a.a}}
B.b4r.prototype={
gq4(){return C.e.cR(this.b,0,new B.b4s())},
gaBR(){var x=this.a
return x===0?0:C.k.ah(this.gq4()/x,0,1)}}
B.zQ.prototype={
gbzN(){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.U(new A.a7(x,new B.b65(),w),w.i("z.E"))
return x},
gbA7(d){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.U(new A.a7(x,new B.b66(),w),w.i("z.E"))
return x},
ax_(d,e){var x=e==null?this.a:e
return new B.zQ(x,d==null?this.b:d)},
il(d){return this.ax_(null,d)},
awI(d){return this.ax_(d,null)}}
B.DQ.prototype={
d0(){var x=y.T,w=this.x=A.eT(this).G(A.cB($.cq(),new B.b62(),y.v,x),x)
if(w!=null)A.jJ(new B.b63(this,w),y.H)
return D.azU},
bY(d,e){return this.bxc(0,e)},
bxc(d,e){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$bY=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sZ(0,v.gZ(0).il(!0))
u=$.P().b
u===$&&A.b()
t=B
s=!1
r=J
x=2
return A.d(u.R("expenses").ct(0).V("wedding_id",e).cL(0,"created_at",!0),$async$bY)
case 2:v.sZ(0,new t.zQ(s,r.dm(g,B.dKR(),y._).bx(0)))
return A.l(null,w)}})
return A.m($async$bY,w)},
Vw(d){return this.bn8(d)},
bn8(d){var x=0,w=A.n(y.H),v=this,u,t,s,r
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
u.push(B.cZT(s))
v.sZ(0,r.awI(u))
return A.l(null,w)}})
return A.m($async$Vw,w)},
Ox(d){return this.bCG(d)},
bCG(d){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p,o,n,m,l
var $async$Ox=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=C.e.lb(v.gZ(0).b,new B.b64(d))
m=$.P().b
m===$&&A.b()
u=y.z
l=B
x=2
return A.d(m.R("expenses").bg(0,A.R(["paid",!n.w,"updated_at",new A.ab(Date.now(),0,!1).cP()],u,u)).V("id",d).ct(0).e7(0),$async$Ox)
case 2:t=l.cZT(f)
u=v.gZ(0)
m=A.a([],y.r)
for(s=v.gZ(0).b,r=s.length,q=t.a,p=0;p<s.length;s.length===r||(0,A.I)(s),++p){o=s[p]
if(o.a===q)m.push(t)
else m.push(o)}v.sZ(0,u.awI(m))
return A.l(null,w)}})
return A.m($async$Ox,w)}}
B.My.prototype={}
B.a8c.prototype={
gau(d){return this.a}}
B.ac9.prototype={
I(){return"_BudgetFilter."+this.b}}
B.D9.prototype={
P(){return new B.aca(D.J7)}}
B.aca.prototype={
TE(d){return this.bcX(d)},
bcX(d){var x=0,w=A.n(y.H),v,u=this,t,s,r
var $async$TE=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(d==null){u.p(new B.bLB(u))
x=1
break}u.p(new B.bLC(u))
t=u.gS()
s=$.cq()
r=t.a0(0,s,y.v).b
x=d!==(r==null?null:r.a)?3:4
break
case 3:x=5
return A.d(t.a0(0,s.gb1(),y.Z).al(0,d),$async$TE)
case 5:case 4:case 1:return A.l(v,w)}})
return A.m($async$TE,w)},
ae(){this.aq()
A.jJ(new B.bLT(this),y.H)},
Q8(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$Q8=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:o=u.gS()
n=$.amq()
m=y.h
l=o.a0(0,n.gb1(),m).x
if(l==null){x=1
break}t=o.a0(0,$.CK(),y.b).b
s=t==null?null:t.b
r=C.e.cR(o.a0(0,n,y.g).b,0,new B.bLx())
t=o.a0(0,$.cq(),y.v).b
q=t==null?null:t.gcv()
t=u.c
t.toString
x=3
return A.d(A.bO(null,new B.bLy(q,s,new B.bLz(),r),!1,t,!0,!0,null,y.B),$async$Q8)
case 3:p=e
if(p==null){x=1
break}o=o.a0(0,n.gb1(),m)
n=p.a
m=p.b
t=p.c
o.Vw(new G.i5("",l,n,null,p.d,m,t,p.e))
case 1:return A.l(v,w)}})
return A.m($async$Q8,w)},
t(a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="pagamento",a0="pagamentos",a1=f.gS(),a2=a1.G($.CK(),y.b),a3=a1.G($.I3(),y.d),a4=a1.G($.amq(),y.g),a5=a2.b,a6=a5==null?e:B.dK_(a5,a3.b)
a5=A.iO(a1.G($.iz(),y.u),y.R)
x=a5==null?e:a5.b.a
if(x==null)x=C.j3
a5=y.T
w=a1.G(A.cB($.cq(),new B.bLH(),y.v,a5),a5)
if(f.y){a1=f.gapv()
return A.cO(e,C.cS,A.nR(C.f0,40,A.a([C.fE,D.aHl,K.cWs(a1,e),new B.aD4(x,a1,e)],y.p),e,!0,!1),!0,e)}v=J.dP(x,new B.bLI(w))
a1=a1.G($.uG(),y.l)
u=a1.gv(a1)
t=new B.bLR(u==null?C.fe:u)
a1=y._
a5=A.U(a4.gbzN(),a1)
for(s=v.a,r=J.c9(s),q=r.gW(s),p=v.b,o=v.$ti.i("fE<1>"),n=new A.fE(q,p,o);n.q();){m=q.gE(q)
l=m.CW
if(l>0)a5.push(new G.i5("booking:"+m.a+":paid",m.b,"Pago, "+m.c,e,e,t.$2(l,m.w),e,!0))}q=A.U(a4.gbA7(0),a1)
for(s=r.gW(s),o=new A.fE(s,p,o),p=y.r;o.q();){r=s.gE(s)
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
n.push(new G.i5("booking:"+l+":pay:"+m,k,"Restante, "+j,e,e,t.$2(i,r.w),r.ay,!1))}C.e.n(q,n)}switch(f.w.a){case 0:a1=A.U(B.dcR(q),a1)
C.e.n(a1,a5)
break
case 1:a1=a5
break
case 2:a1=B.dcR(q)
break
default:a1=e}h=C.e.cR(q,0,new B.bLJ())
s=a6==null
if(s)g=D.byZ
else{r=a6.b
p=A.a8(r).i("a7<1>")
g=A.U(new A.a7(r,new B.bLK(),p),p.i("z.E"))}if(s)a1=D.bXH
else{s=f.gaRy()
r=y.p
p=A.a([new A.pw(A.a([new A.qN(s,"Nova despesa",e)],r),e),D.aHr,K.cWs(f.gapv(),w),new B.aQn(a6,new B.bLL(f,a6),e)],r)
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
C.e.n(o,A.a([new N.me(A.a([new A.ep("Todos",l===D.J7,n+m,new B.bLM(f),e),new A.ep("Pendentes",l===D.abP,m,new B.bLN(f),e),new A.ep("Pagos",l===D.abO,n,new B.bLO(f),e)],y.F),4,!0,e),C.ar],r))}o.push(new B.aH0(a1,s,a5.length===0&&q.length===0,e))
p.push(new A.c1("Pagamentos",e,o,16,e))
a1=A.a([new A.fK(g.length===0?"Aparecem sozinhas quando reservares parceiros ou juntares despesas.":"Aparecem sozinhas com as reservas e as despesas. Toca numa para lhe p\xf4r um teto.",0,e)],r)
if(g.length!==0)a1.push(new B.aEm(g,f.x,new B.bLP(f),e))
p.push(new A.c1("Categorias",e,a1,16,e))
p.push(new A.c1("Exportar",e,A.a([new F.DR("Gastos e parceiros",!1,new B.bLQ(f),e)],r),16,e))
a1=A.nR(C.f0,40,p,e,!0,!1)}return A.cO(e,C.cS,a1,!0,e)},
Is(d){return this.aYA(d)},
aYA(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Is=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.c
p.toString
x=3
return A.d(B.aUK(p,d===0?"Teto do or\xe7amento":"Mudar o teto",d),$async$Is)
case 3:r=f
if(r==null){x=1
break}u=5
x=8
return A.d(s.gS().a0(0,$.CK().gb1(),y.x).a_e(r),$async$Is)
case 8:u=2
x=7
break
case 5:u=4
o=t.pop()
p=s.c
if(p!=null)p.O(y.q).f.a4(H.HV)
x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Is,w)}}
B.aQn.prototype={
t(d){var x,w,v,u,t=this.c,s=t.a
if(s<=0){t=t.gq4()>0?"Gastos "+A.aL(t.gq4(),!1)+", diz quanto querem gastar":"Diz quanto querem gastar e v\xeas quanto falta."
return A.vk(new A.h6("Definir o teto",this.d,!1,null),t,"Teto do or\xe7amento",C.hL,0,"por definir","\u2014")}x=C.k.aP(t.gaBR()*100)
w=s-t.gq4()<0?"Acima do teto":"Ainda tens"
v=A.aL(Math.abs(s-t.gq4()),!1)
s=A.aL(s,!1)
u=t.gaBR()
return A.aO(A.vk(H.a1P,"Gastos "+A.aL(t.gq4(),!1)+", "+x+"% do teto",w,C.hL,u,"de "+s,v),this.d,"Mudar o teto do or\xe7amento")}}
B.aEm.prototype={
t(d){var x,w,v=this,u=v.d,t=u||v.c.length<=5,s=v.c,r=t?s:A.dv(s,0,A.eu(5,"count",y.S),A.a8(s).c).bx(0),q=y.p,p=A.a([],q)
for(x=r.length,w=0;w<r.length;r.length===x||(0,A.I)(r),++w)p.push(new B.aEn(r[w],null))
q=A.a([A.eR(p,0)],q)
p=s.length
if(p>5){u=u?"Ver menos":"Ver todas ("+p+")"
q.push(new A.h6(u,v.e,!0,null))}return A.x(q,C.E,C.h,C.l)}}
B.aEn.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p=null,o=this.e.a,n=o.d,m=y.T,l=e.G(A.cB($.cq(),new B.bO2(),y.v,m),m)
if(l==null)x=C.r8
else{m=e.G($.d1O().$1(l),y.y)
m=m.gv(m)
x=m==null?C.r8:m}m=A.a([],y.s)
for(w=B.di_(o.c),v=w.length,u=J.a6(x),t=0;t<v;++t){s=u.h(x,w[t])
if(s!=null)C.e.n(m,s)}w=n===0
r=w?0:o.b/n
v=new B.bO4(this,d)
if(w)return A.k1(!1,!1,p,v,A.aL(o.b,!1)+" gastos, sem teto",o.a,new A.mb("P\xf4r teto",new B.bO3(this,d,e),!0,p))
w=A.aL(o.b,!1)
u=A.aL(n,!1)
s=y.p
q=A.a([A.aG(new A.a4y(r,6,p),p,92)],s)
if(m.length!==0)C.e.n(q,A.a([C.aD,new B.anV(m,p)],s))
return A.k1(!1,!1,p,v,w+" de "+u,o.a,A.x(q,C.dt,C.h,C.I))}}
B.aDU.prototype={
t(d){var x,w,v=null,u=$.ay,t=$.fb.c3(0.55),s=A.a4(18),r=A.a4(12),q=this.c,p=q.e
r=A.hV(r,A.aG(p==null?A.jZ(A.b_(C.iT,u,v,v,v),C.t,!0):A.or(p,144,new B.bKW(u),!1,C.bt,A.wy(),!1,v,v,v),48,48),C.bh)
p=A.h(q.b,1,C.a1,v,v,D.c3v,v,v)
x=A.b_(C.h7,u,v,v,14)
w=q.d
q=w>0?q.gPG()+", "+A.aL(w,!1):q.gPG()
w=y.p
return new A.S(C.e6,A.aO(A.A(v,A.M(A.a([r,C.aj,A.a5(A.x(A.a([p,C.jh,A.M(A.a([x,C.dM,new A.dc(1,C.be,A.h(q,1,C.a1,v,v,A.aH(v,v,u,v,v,v,v,v,v,v,v,13,v,v,C.bm,v,v,!0,v,v,v,v,v,v,v,v),v,v),v)],w),C.u,C.h,C.l,0,v)],w),C.G,C.h,C.l),1),A.b_(C.fB,u,v,v,v)],w),C.u,C.h,C.l,0,v),C.r,v,v,new A.Q(t,v,v,s,v,v,C.z),v,v,v,C.ej,v,v,v),new B.bKX(d),v),v)}}
B.aH0.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.e
if(h.length===0)return this.r?A.JU(A.a([new A.h6("+ Nova despesa",this.f,!0,i)],y.p),C.eU,"Aparecem aqui os das reservas e os que juntares \xe0 m\xe3o.","Ainda sem pagamentos"):D.aBg
x=new B.bY2(e,d)
w=y.p
v=A.a([],w)
for(u=h.length,t=0;t<h.length;h.length===u||(0,A.I)(h),++t){s=h[t]
r=s.a
q=C.f.cK(r,":pay:")
r=C.f.b2(r,"booking:")
if(r&&!s.w&&q>0){r=s.c
p=B.dcF(r)
o=B.dcF(r)
n=A.rE(r," \xb7 ",0)?C.f.cK(r," \xb7 "):C.f.cK(r,", ")
r=n<0?r:C.f.ac(r,0,n)
m=A.aL(s.f,!1)
l=s.r
k=l==null?"":", at\xe9 "+B.ddk(l)
v.push(new A.tc(new A.cg(p,44,i,!1,!0,i),o,r+" "+m+k,"Pagar",new B.bXZ(d,e,s,q),A.HY(l)===C.f8,i))
continue}p=r?new B.bY_(d):new B.bY0(x,s)
v.push(new B.XV(s,p,r||s.w?i:new B.bY1(x,s),i))}h=A.a([],w)
for(j=0;j<v.length;++j){u=A.a([],w)
if(j>0&&v[j] instanceof B.XV&&v[j-1] instanceof B.XV)u.push(C.iK)
u.push(v[j])
C.e.n(h,u)}h.push(D.aAX)
return A.x(h,C.E,C.h,C.l)}}
B.XV.prototype={
t(d){var x=this.c,w=x.r,v=A.a([A.aL(x.f,!1)],y.s),u=x.w
if(!u&&w!=null)v.push("at\xe9 "+B.ddk(w))
v=C.e.a1(v,", ")
if(u)u=D.aH6
else{u=this.e
u=u!=null?new A.mb("Marcar pago",u,!0,null):D.aHd}return A.k1(!1,!1,null,this.d,v,x.c,u)}}
B.aD_.prototype={}
B.O4.prototype={
P(){var x=$.aa()
return new B.abP(new A.aI(C.an,x),new A.aI(C.an,x))}}
B.abP.prototype={
ae(){var x=this
x.aq()
x.d.am(0,new B.bIC(x))
x.e.am(0,new B.bID(x))},
m(){var x=this.d,w=$.aa()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a7()},
gahH(){var x=C.f.C(this.e.a.a)
x=A.aZ(x," ","")
return A.f2(A.aZ(x,",","."))},
aSL(){var x,w,v,u,t=this,s=t.gahH()
t.p(new B.bIq(t))
x=C.f.C(t.d.a.a)
if(x.length===0||s==null||s<=0)return
w=t.c
w.toString
w=A.an(w,!1)
v=t.w
u=v?null:t.f
w.ao(new B.aD_(x,s,u,t.r,v))},
asf(d,e,f,g,h){var x=null,w=h?C.fU:x,v=y.p,u=A.a5(A.x(A.a([A.h(d,x,x,x,x,C.a8,x,x),C.aP,A.h(e,x,x,x,x,C.L,x,x)],v),C.G,C.h,C.l),1),t=f?C.bB:x,s=f?x:A.aW(L.kx,1.5),r=f?C.nY:x
return A.bj(x,!0,x,A.d4(C.bx,A.A(x,A.M(A.a([u,A.A(x,r,C.r,x,x,new A.Q(t,x,s,x,x,x,C.ao),x,24,x,x,x,x,24)],v),C.u,C.h,C.l,0,x),C.r,x,C.cL,new A.Q(x,x,w,x,x,x,C.z),x,x,x,C.h0,x,x,x),C.a_,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,!1,C.aZ),!1,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,C.a4,x)},
bjs(d,e,f,g){return this.asf(d,e,f,g,!0)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.gahH()
if(i==null)i=0
x=k.a
w=x.d
v=w==null?j:w-x.e-i
x=k.d
u=C.f.C(x.a.a).length!==0&&i>0
w=new B.bIz()
t=y.w
s=A.aS(d,j,t).w
r=y.p
q=A.a([D.c7S],r)
q.push(A.h(k.a.c,j,j,j,j,C.L,j,j))
q=A.M(A.a([A.a5(A.x(q,C.G,C.h,C.l),1),C.a9],r),C.u,C.h,C.l,0,j)
p=A.a4(22)
o=A.aW(C.x,1.5)
n=A.a([D.c8V,A.M(A.a([new B.atp(A.cs(j,C.a7,!1,j,!0,C.y,j,A.cv(),k.e,j,j,j,j,j,2,D.aFb,C.a_,!0,j,!0,j,!1,j,C.aC,j,j,j,j,C.hm,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.ak,j,j,j,j,j,j,j,j,j,j,j,D.aay,!0,C.dN,j,C.b2,j,j,j,j),j),C.bf,D.c8j],r),C.ey,C.bU,C.l,0,C.aL)],r)
if(v!=null){m=v>=0
l=m?"Ainda tens "+B.cZ2(v)+" no teto":"Passa o teto em "+B.cZ2(-v)
n.push(A.h(l,j,j,j,j,A.aH(j,j,m?C.X:C.bW,j,j,j,j,j,j,j,j,13,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j))}if(k.x&&i<=0)n.push(D.c7y)
p=A.A(j,A.x(n,C.u,C.h,C.l),C.r,j,j,new A.Q(C.t,j,o,p,j,j,C.z),j,j,j,C.bu,j,j,j)
o=A.h("O QU\xca",j,j,j,j,C.aH,j,j)
n=A.a4(26)
m=k.x&&C.f.C(x.a.a).length===0?A.aW(C.bW,1.5):j
n=A.a([p,C.a0,new A.S(C.e6,o,j),A.A(C.bj,A.cs(j,C.a7,!1,j,!0,C.y,j,A.cv(),x,j,j,j,j,j,2,D.aEP,C.a_,!0,j,!0,j,!1,j,C.aC,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.ak,j,j,j,j,j,j,j,j,j,j,j,C.eI,!0,C.ax,j,C.fQ,j,j,j,j),C.r,j,j,new A.Q(C.ap,j,m,n,j,j,C.z),j,52,j,C.fc,j,j,j)],r)
if(k.x&&C.f.C(x.a.a).length===0)n.push(D.bKQ)
n.push(C.a0)
n.push(new U.a1G(k.r,new B.bIv(k),j))
n.push(C.a0)
n.push(new A.S(C.e6,A.h("ESTADO",j,j,j,j,C.aH,j,j),j))
x=A.a4(22)
p=k.w
o=!p
o=A.a([k.bjs("Por pagar","Fica em \xabPor pagar\xbb at\xe9 marcares como pago.",o,new B.bIw(k)),k.asf("J\xe1 est\xe1 pago","Conta logo no \xabGasto\xbb.",p,new B.bIx(k),o)],r)
if(!k.w){p=k.f
if(p==null)w="Opcional"
else{p=A.p(w.$1(A.aw(p)))
m=k.f
m.toString
m=A.p(w.$1(A.aq(m)))
w=k.f
w.toString
w=p+"/"+m+"/"+A.aC(w)}o.push(A.bj(j,!0,j,A.d4(C.bx,A.aG(A.M(A.a([D.azD,A.h(w,j,j,j,j,C.ce,j,j),C.dM,C.id],r),C.u,C.h,C.l,0,j),56,j),C.a_,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new B.bIy(k,d),j,j,j,j,j,j,!1,C.aZ),!1,j,j,j,!1,j,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,C.a4,j))}n.push(A.A(j,A.x(o,C.u,C.h,C.l),C.r,j,j,new A.Q(C.ap,j,j,x,j,j,C.z),j,j,j,C.cO,j,j,j))
n.push(C.a0)
n.push(D.cdp)
x=A.dT(A.x(n,C.E,C.h,C.l),C.y,j,C.ek,j,C.au)
t=A.aS(d,C.b3,t).w
w=A.cd(u?C.x:C.x.c3(0.35),j,j,C.t,j,j,C.aa,j,j,C.eJ)
return new A.S(new A.a2(0,0,0,s.f.d),A.x(A.a([new A.S(C.jR,q,j),new A.dc(1,C.be,x,j),new A.S(new A.a2(20,16,20,20+t.r.d),A.aG(new A.am(A.bE(A.h(u?"Guardar, "+B.cZ2(i):"Guardar",j,j,j,j,j,j,j),k.gaSK(),w),j),52,j),j)],r),C.E,C.h,C.I),j)}}
B.Xy.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=e.G($.CK(),y.b).b
if(j==null)x=k
else{j=j.c
j=A.f7(new A.a7(j,new B.bO6(l),A.a8(j).i("a7<1>")))
x=j}if(x==null)x=l.e
j=e.G($.amq(),y.g).b
w=A.a8(j).i("a7<1>")
v=A.U(new A.a7(j,new B.bO7(l),w),w.i("z.E"))
C.e.cI(v,new B.bO8())
j=y.T
u=e.G(A.cB($.cq(),new B.bO9(),y.v,j),j)
t=B.di_(l.e.c)
if(u==null)s=I.Fp
else{j=e.G($.aWH().$1(u),y.k)
j=j.gv(j)
if(j==null)j=I.Fp
j=J.dP(j,new B.bOa(t))
s=A.U(j,j.$ti.i("z.E"))}j=A.aS(d,k,y.w).w
w=A.h(x.a,k,k,k,k,A.az(d).ok.r,k,k)
r=A.a5(new B.aiu("Gasto",A.aL(x.b,!1),k),1)
q=x.d
p=y.p
q=A.a([C.a9,C.a0,w,C.aA,A.M(A.a([r,C.ac,A.a5(A.aO(new B.aiu("Teto, tocar para mudar",q===0?"Definir":A.aL(q,!1),k),new B.bOb(d,e,x),k),1)],p),C.u,C.h,C.l,0,k)],p)
if(s.length!==0){w=A.a([C.br,A.h("Contratado na app",k,k,k,k,A.az(d).ok.w,k,k),C.M],p)
for(r=s.length,o=0;o<s.length;s.length===r||(0,A.I)(s),++o)w.push(new B.aDU(s[o],k))
C.e.n(q,w)}q.push(C.br)
q.push(A.h("Despesas",k,k,k,k,A.az(d).ok.w,k,k))
q.push(C.M)
w=v.length
if(w===0)q.push(D.bKb)
else for(o=0;o<v.length;v.length===w||(0,A.I)(v),++o){n=v[o]
r=A.h(n.c,k,k,k,k,C.hW,k,k)
m=n.r
m=m==null?k:A.h("At\xe9 "+C.f.aO(C.j.k(A.aw(m)),2,"0")+"/"+C.f.aO(C.j.k(A.aq(m)),2,"0")+"/"+A.aC(m),k,k,k,k,k,k,k)
q.push(A.jo(!1,C.Y,k,k,!0,k,k,k,!0,k,k,k,k,k,k,k,!1,k,k,k,k,k,m,k,r,k,A.M(A.a([A.h(A.aL(n.f,!1),k,k,k,k,D.c5I,k,k),C.ab,new Q.Dk(n.w,new B.bOc(e,n),k,$.ay,k,k,!1,k,k,k,k,!1,k,k,!1,k,R.J9,k)],p),C.u,C.h,C.I,0,k),k))}return A.bF(!0,new A.dX(new A.aP(0,1/0,0,j.a.b*0.8),A.cX(q,k,M.CS,k,k,!1,!0),k),k,C.Y,!0)}}
B.aiu.prototype={
t(d){var x=null,w=A.a4(16)
return A.A(x,A.x(A.a([A.h(this.c,x,x,x,x,C.bk,x,x),C.ar,A.h(this.d,x,x,x,x,O.aam,x,x)],y.p),C.G,C.h,C.l),C.r,x,x,new A.Q(C.ap,x,x,w,x,x,C.z),x,x,x,C.cN,x,x,x)}}
B.aD4.prototype={
b8(d,e){var x,w=y.t,v=e.G(A.cB($.cq(),new B.bJy(),y.v,w),w),u=e.G($.d1N(),y.o)
w=e.G($.uG(),y.l)
x=w.gv(w)
return A.hA(u,new B.bJz(this,new B.bJE(x==null?C.fe:x),v),new B.bJA(e),new B.bJB(),!1,!0,!1)}}
B.anV.prototype={
t(d){var x,w,v,u,t,s,r,q,p=null,o=$.ay,n=y.p,m=A.a([],n)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=$.fb
s=new A.ba(999,999)
r=new A.b9(o.c3(0.25),1,C.af,-1)
q=A.b_(C.h7,o,p,p,13)
t=A.A(p,A.M(A.a([q,C.rQ,new A.dc(1,C.be,A.h(u,1,C.a1,p,p,new A.O(!0,o,p,p,p,p,14,C.dv,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p),p),A.b_(C.fB,o,p,p,16)],n),C.u,C.h,C.I,0,p),C.r,p,D.afz,new A.Q(t,p,new A.dN(r,r,r,r),new A.cI(s,s,s,s),p,p,C.z),p,p,p,D.au9,p,p,p)
m.push(new A.k7(new A.oL(p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,"Contratado na app: "+u+". Abrir reservas",p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.a4,p,p,p,p),!1,!1,p,!1,!1,new A.ic(t,new B.aZq(d),p,p),p))}return A.em(C.bl,m,C.r,C.bq,6,6)}}
B.a7Z.prototype={
saKl(d){return},
saKk(d){return},
cc(d){return this.aX(C.c8,d,this.gc7())},
c0(d){var x=this.U$
if(x==null)return 0
return B.bt5(x.aX(C.c8,d,x.gc7()),this.T)},
cb(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aX(C.c8,1/0,w.gc7())
x=w.U$
return B.bt5(x.aX(C.dC,d,x.gd1()),w.aC)},
ca(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aX(C.c8,1/0,w.gc7())
x=w.U$
return B.bt5(x.aX(C.cY,d,x.gcO()),w.aC)},
I0(d,e){var x=e.a>=e.b?null:B.bt5(d.aX(C.c8,e.d,d.gc7()),this.T)
return e.GJ(null,x)},
wU(d,e){var x=this.U$
return x==null?new A.af(A.ai(0,d.a,d.b),A.ai(0,d.c,d.d)):e.$2(x,this.I0(x,d))},
dK(d){return this.wU(d,A.lz())},
eM(d,e){var x=this.U$
return x==null?null:x.hk(this.I0(x,d),e)},
cm(){this.fy=this.wU(y.f.a(A.ah.prototype.gaM.call(this)),A.uB())}}
B.atp.prototype={
br(d){var x=null,w=new B.a7Z(x,x,x,new A.c8(),A.bd(y.j))
w.bq()
w.sbN(x)
return w},
bA(d,e){e.saKl(null)
e.saKk(null)}}
var z=a.updateTypes(["C(i5)","T(T)","T(T,i5)","v(i5,i5)","T(T,DG)","zQ()","D<~>(c?)","D<~>()","O4(N)","C(DG)","D<lU>()","Xy(N)","~(i5)","~()","C(nA)","C(rJ)","i5(a3<c,@>)","DQ()"])
B.cHi.prototype={
$1(d){return this.aFd(d)},
aFd(a1){var x=0,w=A.n(y.m),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$1=A.j(function(a2,a3){if(a2===1)return A.k(a3,w)
for(;;)switch(x){case 0:A.u_(a1)
u=y.t
t=a1.G(A.cB($.cq(),new B.cHe(),y.v,u),u)
u=J.a6(t)
if(u.gY(t)){v=D.bz_
x=1
break}s=A.a([],y.s)
for(r=u.gW(t);r.q();)s.push(r.gE(r).a)
r=$.P()
q=r.b
q===$&&A.b()
p=y.G
o=q.R("budgets").al(0,"wedding_id, total").dE("wedding_id",s).b6(new B.cHf(),p)
n=r.b.R("budget_categories").al(0,"wedding_id, amount").dE("wedding_id",s).b6(new B.cHg(),p)
m=r.b.R("expenses").al(0,"wedding_id, amount, paid").dE("wedding_id",s).b6(new B.cHh(),p)
p=y.N
s=y.i
r=A.E(p,s)
d=q=y.P
a0=J
x=3
return A.d(o,$async$$1)
case 3:d,l=a0.bk(a3,q),k=A.u(l),l=new A.aj(l,l.gA(l),k.i("aj<V.E>")),k=k.i("V.E")
case 4:if(!l.q()){x=5
break}j=l.d
if(j==null)j=k.a(j)
i=J.a6(j)
r.j(0,A.Z(i.h(j,"wedding_id")),A.dr(i.h(j,"total")))
x=4
break
case 5:h=A.E(p,s)
d=J
x=6
return A.d(n,$async$$1)
case 6:l=d.bk(a3,q),k=A.u(l),l=new A.aj(l,l.gA(l),k.i("aj<V.E>")),k=k.i("V.E")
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
case 9:s=d.bk(a3,q),q=A.u(s),s=new A.aj(s,s.gA(s),q.i("aj<V.E>")),q=q.i("V.E")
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
for(u=u.gW(t);u.q();){q=u.gE(u)
p=q.a
l=r.h(0,p)
q=l==null?q.as:l
if(q==null)q=0
l=h.h(0,p)
if(l==null)l=0
k=e.h(0,p)
s.push(new A.aNA([p,l,q,k==null?0:k]))}v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1282}
B.cHe.prototype={
$1(d){return d.c},
$S:149}
B.cHf.prototype={
$1(d){return d},
$S:42}
B.cHg.prototype={
$1(d){return d},
$S:42}
B.cHh.prototype={
$1(d){return d},
$S:42}
B.b4s.prototype={
$2(d,e){return d+e.a.b},
$S:z+4}
B.b65.prototype={
$1(d){return d.w},
$S:z+0}
B.b66.prototype={
$1(d){return!d.w},
$S:z+0}
B.b62.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37}
B.b63.prototype={
$0(){return this.a.bY(0,this.b)},
$S:1}
B.b64.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.bLB.prototype={
$0(){return this.a.y=!0},
$S:0}
B.bLC.prototype={
$0(){return this.a.y=!1},
$S:0}
B.bLT.prototype={
$0(){return this.a.gS().a0(0,$.CK().gb1(),y.x).Zu(0).eh(new B.bLS())},
$S:1}
B.bLS.prototype={
$1(d){},
$S:13}
B.bLx.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bLz.prototype={
$1(d){return A.CG(C.k.a9(d,0),A.aU("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bLA(),null)+" \u20ac"},
$S:107}
B.bLA.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:48}
B.bLy.prototype={
$1(d){var x,w=this,v=A.a([],y.s),u=w.a
if(u!=null)v.push(u)
u=w.b
x=u!=null
if(x&&u>0)v.push("teto de "+A.p(w.c.$1(u)))
v=C.e.a1(v,", ")
u=x&&u>0?u:null
return new B.O4(v,u,w.d,null)},
$S:z+8}
B.bLH.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37}
B.bLI.prototype={
$1(d){return d.x!==C.e3&&d.b===this.a},
$S:53}
B.bLR.prototype={
$2(d,e){return A.jf(d,this.a.k6(e))},
$1(d){return this.$2(d,null)},
$S:1285}
B.bLJ.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bLK.prototype={
$1(d){var x=d.a
return x.b>0||x.d>0},
$S:z+9}
B.bLL.prototype={
$0(){return this.a.Is(this.b.a)},
$S:0}
B.bLM.prototype={
$0(){var x=this.a
return x.p(new B.bLG(x))},
$S:0}
B.bLG.prototype={
$0(){return this.a.w=D.J7},
$S:0}
B.bLN.prototype={
$0(){var x=this.a
return x.p(new B.bLF(x))},
$S:0}
B.bLF.prototype={
$0(){return this.a.w=D.abP},
$S:0}
B.bLO.prototype={
$0(){var x=this.a
return x.p(new B.bLE(x))},
$S:0}
B.bLE.prototype={
$0(){return this.a.w=D.abO},
$S:0}
B.bLP.prototype={
$0(){var x=this.a
return x.p(new B.bLD(x))},
$S:0}
B.bLD.prototype={
$0(){var x=this.a
return x.x=!x.x},
$S:0}
B.bLQ.prototype={
$0(){return B.Cz(this.a.gS().a0(0,$.cq(),y.v).b.a)},
$S:z+10}
B.cDx.prototype={
$1(d){var x=null,w=this.b
return new A.f0(A.h(this.a,x,x,x,x,x,x,x),A.cs(x,C.a7,!0,x,!0,C.y,x,A.cv(),w,x,x,x,x,x,2,D.aFp,C.a_,!0,x,!0,x,!1,x,C.aC,x,x,x,x,C.hm,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.ak,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.ax,x,C.b2,x,x,x,x),A.a([new A.am(A.cR(C.d1,x,x,new B.cDv(d),x,x),x),new A.am(A.bE(C.dz,new B.cDw(d,w),x),x)],y.p),x)},
$S:19}
B.cDv.prototype={
$0(){return A.an(this.a,!1).by()},
$S:0}
B.cDw.prototype={
$0(){var x=A.an(this.a,!1),w=C.f.C(this.b.a.a)
w=A.aZ(w," ","")
return x.ao(A.f2(A.aZ(w,",",".")))},
$S:0}
B.cDH.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bA(2100,1,1,0,0)
x=e.r
return w.bD(0,x==null?A.bA(2100,1,1,0,0):x)},
$S:z+3}
B.bO2.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37}
B.bO4.prototype={
$0(){return A.bO(null,new B.bO5(this.a),!1,this.b,!0,!0,null,y.H)},
$S:0}
B.bO5.prototype={
$1(d){return new B.Xy(this.a.e.a,null)},
$S:z+11}
B.bO3.prototype={
$0(){return B.al6(this.b,this.c,this.a.e.a.a,0)},
$S:0}
B.bKX.prototype={
$0(){var x=this.a
A.an(x,!1).by()
A.ae(x).ag("/bookings",null,y.X)},
$S:0}
B.bKW.prototype={
$3(d,e,f){return A.jZ(A.b_(C.iT,this.a,null,null,null),C.t,!0)},
$S:82}
B.bY2.prototype={
$1(d){var x,w,v=null
this.a.a0(0,$.amq().gb1(),y.h).Ox(d.a)
x=this.b.O(y.q).f
w='"'+d.c
x.a4(A.c7(v,v,v,v,v,C.y,v,A.h(d.w?w+'" marcada como por pagar.':w+'" marcada como paga.',v,v,v,v,v,v,v),v,C.U,v,v,v,v,v,v,v,v,v,v))},
$S:z+12}
B.bXZ.prototype={
$0(){var x=this
return A.rC(x.a,x.b,C.f.bB(x.c.a,x.d+5),null,null,null)},
$S:0}
B.bY_.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0}
B.bY0.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bY1.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bIC.prototype={
$0(){return this.a.p(new B.bIB())},
$S:0}
B.bIB.prototype={
$0(){},
$S:0}
B.bID.prototype={
$0(){return this.a.p(new B.bIA())},
$S:0}
B.bIA.prototype={
$0(){},
$S:0}
B.bIp.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:48}
B.bIq.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bIz.prototype={
$1(d){return C.f.aO(C.j.k(d),2,"0")},
$S:32}
B.bIv.prototype={
$1(d){var x=this.a
return x.p(new B.bIu(x,d))},
$S:89}
B.bIu.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.bIw.prototype={
$0(){var x=this.a
return x.p(new B.bIt(x))},
$S:0}
B.bIt.prototype={
$0(){return this.a.w=!1},
$S:0}
B.bIx.prototype={
$0(){var x=this.a
return x.p(new B.bIs(x))},
$S:0}
B.bIs.prototype={
$0(){return this.a.w=!0},
$S:0}
B.bIy.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=new A.ab(Date.now(),0,!1)
s=v.a
r=s.f
if(r==null)r=t
x=2
return A.d(S.aVR(v.b,A.bA(A.aC(t)-1,1,1,0,0),r,A.bA(A.aC(t)+5,12,31,0,0),"Data do pagamento"),$async$$0)
case 2:u=e
if(u!=null&&s.c!=null)s.p(new B.bIr(s,u))
return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
B.bIr.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.bO6.prototype={
$1(d){return d.a===this.a.e.a},
$S:z+14}
B.bO7.prototype={
$1(d){return d.d==this.a.e.c},
$S:z+0}
B.bO8.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bA(2100,1,1,0,0)
x=e.r
return w.bD(0,x==null?A.bA(2100,1,1,0,0):x)},
$S:z+3}
B.bO9.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37}
B.bOa.prototype={
$1(d){return C.e.u(this.a,d.a)},
$S:z+15}
B.bOb.prototype={
$0(){var x=this.c
return B.al6(this.a,this.b,x.a,x.d)},
$S:0}
B.bOc.prototype={
$1(d){return this.a.a0(0,$.amq().gb1(),y.h).Ox(this.b.a)},
$S:141}
B.bJy.prototype={
$1(d){return d.c},
$S:149}
B.bJE.prototype={
$2(d,e){return A.jf(d,this.a.k6(e))},
$S:41}
B.bJB.prototype={
$0(){return D.bKT},
$S:90}
B.bJA.prototype={
$2(d,e){return A.JU(A.a([new A.h6("Tentar outra vez",new B.bJr(this.a),!1,null)],y.p),C.eU,"Verifica a liga\xe7\xe3o e tenta outra vez.","N\xe3o foi poss\xedvel carregar")},
$S:1286}
B.bJr.prototype={
$0(){return this.a.ak($.d1N())},
$S:0}
B.bJz.prototype={
$1(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="em todos os eventos",g=this.a,f=new B.bJC(g),e=new B.bJD(g,this.b),d=J.c9(a4),a0=d.cR(a4,0,new B.bJs()),a1=d.cR(a4,0,new B.bJt(f)),a2=d.cR(a4,0,new B.bJu(e)),a3=y.N
a3=A.E(a3,a3)
for(x=J.ao(this.c);x.q();){w=x.gE(x)
v=w.a
u=w.d
t=u==null||u.length===0
w=w.c
s=C.f.BX(t?w:w+" & "+u)
a3.j(0,v,s.length===0?s:s[0].toUpperCase()+C.f.bB(s,1))}x=A.aL(a1,!1)
w=a0>0
v=w?"de "+A.aL(a0,!1):"gastos"
u=w?C.k.ah(a1/a0,0,1):0
t=d.gA(a4)
r=d.gA(a4)===1?"evento":"eventos"
w=w?", "+C.k.aP(a1/a0*100)+"% dos tetos":""
x=A.vk(i,""+t+" "+r+w,"Todos os eventos",C.hL,u,v,x)
v=y.p
u=A.a([new A.E2(A.a([new A.ld("Gasto",A.aL(a1,!1),h,i),new A.ld("Por pagar",A.aL(a2,!1),h,i)],y.Q),i)],v)
d=d.gA(a4)
w=A.a([],v)
for(t=A.en(a4,0,y.A),r=J.ao(t.a),q=t.b,t=new A.bW(r,q,A.u(t).i("bW<1>")),p=y.s;t.q();){o={}
n=t.c
n=n>=0?new A.Y(q+n,r.gE(r)):A.al(A.c0())
o.a=null
m=n.b
o.a=m
l=A.a([],v)
if(n.a>0)l.push(C.iK)
n=a3.h(0,m.a[0])
n=A.h(n==null?"Evento":n,1,C.a1,i,i,C.a8,i,i)
k=o.a.a[2]
k=A.a([k>0?"Teto "+A.aL(k,!1):"Sem teto"],p)
j=o.a.a
if(j[3]+e.$1(j[0])>0){j=o.a.a
k.push("por pagar "+A.aL(j[3]+e.$1(j[0]),!1))}n=A.x(A.a([n,C.aP,A.h(C.e.a1(k,", "),i,i,i,i,C.L,i,i)],v),C.G,C.h,C.l)
k=o.a.a
l.push(new A.ic(A.A(i,A.M(A.a([new A.bI(1,C.at,n,i),C.ac,A.h(A.aL(k[1]+f.$1(k[0]),!1),i,i,i,i,C.a8,i,i),C.bf,C.id],v),C.u,C.h,C.l,0,i),C.r,C.as,C.cL,i,i,i,i,C.cm,i,i,i),new B.bJv(o,g),i,i))
C.e.n(w,l)}return A.x(A.a([x,new A.c1("N\xfameros",i,u,16,i),new A.c1("Por evento ("+d+")",i,w,16,i),D.aAZ],v),C.E,C.h,C.l)},
$S:1287}
B.bJC.prototype={
$1(d){return J.dP(this.a.e,new B.bJp(d)).cR(0,0,new B.bJq())},
$S:163}
B.bJp.prototype={
$1(d){return d.b===this.a&&d.x!==C.e3},
$S:53}
B.bJq.prototype={
$2(d,e){return d+e.w},
$S:327}
B.bJD.prototype={
$1(d){return J.dP(this.a.e,new B.bJw(d)).cR(0,0,new B.bJx(this.b))},
$S:163}
B.bJw.prototype={
$1(d){return d.b===this.a&&d.x!==C.e3},
$S:53}
B.bJx.prototype={
$2(d,e){var x,w
if(e.y!=null){x=e.z
if(x==null)x=0
x=this.a.$2(x,e.w)}else x=0
if(e.at!=null){w=e.ax
if(w==null)w=0
w=this.a.$2(w,e.w)}else w=0
return d+x+w},
$S:327}
B.bJs.prototype={
$2(d,e){return d+e.a[2]},
$S:251}
B.bJt.prototype={
$2(d,e){var x=e.a
return d+x[1]+this.a.$1(x[0])},
$S:251}
B.bJu.prototype={
$2(d,e){var x=e.a
return d+x[3]+this.a.$1(x[0])},
$S:251}
B.bJv.prototype={
$0(){return this.b.f.$1(this.a.a.a[0])},
$S:0}
B.aZq.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u,u=a._instance_1u
x(B,"dKR","cZT",16)
w(B,"dKQ","drC",17)
v(B.DQ.prototype,"giH","d0",5)
var t
u(t=B.aca.prototype,"gapv","TE",6)
v(t,"gaRy","Q8",7)
v(B.abP.prototype,"gaSK","aSL",13)
u(t=B.a7Z.prototype,"gcT","cc",1)
u(t,"gc7","c0",1)
u(t,"gd1","cb",1)
u(t,"gcO","ca",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bt,[B.cHi,B.cHe,B.cHf,B.cHg,B.cHh,B.b65,B.b66,B.b62,B.b64,B.bLS,B.bLz,B.bLA,B.bLy,B.bLH,B.bLI,B.bLR,B.bLK,B.cDx,B.bO2,B.bO5,B.bKW,B.bY2,B.bIp,B.bIz,B.bIv,B.bO6,B.bO7,B.bO9,B.bOa,B.bOc,B.bJy,B.bJz,B.bJC,B.bJp,B.bJD,B.bJw])
x(A.L,[B.DG,B.b4r,B.zQ,B.My,B.a8c,B.aD_])
x(A.cJ,[B.b4s,B.bLx,B.bLJ,B.cDH,B.bO8,B.bJE,B.bJA,B.bJq,B.bJx,B.bJs,B.bJt,B.bJu])
w(B.DQ,A.fq)
x(A.bT,[B.b63,B.bLB,B.bLC,B.bLT,B.bLL,B.bLM,B.bLG,B.bLN,B.bLF,B.bLO,B.bLE,B.bLP,B.bLD,B.bLQ,B.cDv,B.cDw,B.bO4,B.bO3,B.bKX,B.bXZ,B.bY_,B.bY0,B.bY1,B.bIC,B.bIB,B.bID,B.bIA,B.bIq,B.bIu,B.bIw,B.bIt,B.bIx,B.bIs,B.bIy,B.bIr,B.bOb,B.bJB,B.bJr,B.bJv,B.aZq])
w(B.ac9,A.fj)
w(B.D9,A.dE)
w(B.aca,A.dA)
x(A.G,[B.aQn,B.aEm,B.aDU,B.XV,B.aiu,B.anV])
x(A.eK,[B.aEn,B.aH0,B.Xy,B.aD4])
w(B.O4,A.H)
w(B.abP,A.a0)
w(B.a7Z,A.Vj)
w(B.atp,A.ci)})()
A.bD(b.typeUniverse,JSON.parse('{"DQ":{"fq":["zQ"]},"O4":{"H":[],"e":[],"f":[]},"Xy":{"H":[],"e":[],"f":[]},"D9":{"H":[],"e":[],"f":[]},"aca":{"a0":["D9"]},"aQn":{"G":[],"e":[],"f":[]},"aEm":{"G":[],"e":[],"f":[]},"aEn":{"H":[],"e":[],"f":[]},"aDU":{"G":[],"e":[],"f":[]},"aH0":{"H":[],"e":[],"f":[]},"XV":{"G":[],"e":[],"f":[]},"abP":{"a0":["O4"]},"aiu":{"G":[],"e":[],"f":[]},"aD4":{"H":[],"e":[],"f":[]},"anV":{"G":[],"e":[],"f":[]},"a7Z":{"ag":[],"ce":["ag"],"ah":[],"f":[],"bu":[]},"atp":{"ci":[],"bs":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{l:x("ax<fn>"),k:x("ax<t<rJ>>"),u:x("ax<t<fJ>>"),o:x("ax<t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>>"),y:x("ax<a3<c,t<c>>>"),f:x("aP"),x:x("zv"),b:x("uU"),d:x("rO"),j:x("k0"),Z:x("ma"),v:x("ex"),_:x("i5"),h:x("DQ"),g:x("zQ"),D:x("r<DG>"),r:x("r<i5>"),Q:x("r<ld>"),F:x("r<ep>"),Y:x("r<a3<c,@>>"),n:x("r<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),E:x("r<a8c>"),c:x("r<My>"),s:x("r<c>"),p:x("r<e>"),R:x("t<fJ>"),t:x("t<f6>"),G:x("t<a3<c,@>>"),m:x("t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),P:x("a3<c,@>"),w:x("dS"),A:x("+eventId,spentByHand,total,unpaidByHand(c,T,T,T)"),e:x("lU"),N:x("c"),B:x("aD_"),q:x("dj"),i:x("T"),z:x("@"),S:x("v"),X:x("L?"),T:x("c?"),I:x("T?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.afz=new A.aP(0,1/0,32,1/0)
D.au9=new A.a2(8,5,6,5)
D.cgW=new A.F("Prazo",null,C.a8,null,null,null,null,null,null,null)
D.azD=new A.bI(1,C.at,D.cgW,null)
D.byG=x([],y.r)
D.azU=new B.zQ(!1,D.byG)
D.aAX=new A.fK("Os pagamentos que fazes por fora: \xabMarcar pago\xbb quando pagares.",10,null)
D.aAZ=new A.fK("Toca num evento para ver os pagamentos e as categorias dele.",12,null)
D.aBg=new A.fK("Sem pagamentos nesta vista.",8,null)
D.aEP=new A.dF(null,null,null,null,null,null,null,null,null,null,"Ex.: vestido, convites, alian\xe7as",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aQ,null,null,C.aQ,C.aQ,!0,null,null,null,null)
D.aFb=new A.dF(null,null,null,null,null,null,null,null,null,null,"0,00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aQ,null,null,C.aQ,C.aQ,!0,null,null,null,null)
D.aFp=new A.dF(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"\u20ac",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aH6=new A.dY("Pago",C.cV,null)
D.aHd=new A.dY("Por pagar",C.hJ,null)
D.aHl=new A.li("Or\xe7amento","Todos os teus eventos",null)
D.aHr=new A.li("Or\xe7amento",null,null)
D.bxX=x(["catering"],y.s)
D.byZ=x([],y.D)
D.bz_=x([],y.n)
D.bzp=x(["flowers_decor"],y.s)
D.bAR=x(["music_dj","bands_musicians"],y.s)
D.bBo=x(["photography"],y.s)
D.bCA=x(["venue"],y.s)
D.aED=new A.xC("Ainda n\xe3o h\xe1 despesas nesta categoria.",C.lQ,null)
D.bKb=new A.S(C.h_,D.aED,null)
D.c9j=new A.F("A despesa precisa de um t\xedtulo",null,C.l6,null,null,null,null,null,null,null)
D.bKQ=new A.S(T.NR,D.c9j,null)
D.bKT=new A.S(P.uU,C.f3,null)
D.bXH=new A.vW(!1,6,!0,null)
D.c3v=new A.O(!0,C.x,null,null,null,null,14,C.dv,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5I=new A.O(!0,null,null,null,null,null,null,C.dv,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aay=new A.O(!0,C.x,null,null,null,null,40,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7y=new A.F("Indica um valor v\xe1lido",null,C.l6,null,null,null,null,null,null,null)
D.c7S=new A.F("Nova despesa",null,C.b4,null,null,null,null,null,null,null)
D.c8j=new A.F("\u20ac",null,D.aay,null,null,null,null,null,null,null)
D.c8V=new A.F("VALOR",null,C.aH,null,null,null,null,null,null,null)
D.cdp=new A.F("Fica s\xf3 no or\xe7amento: os pagamentos que juntas \xe0 m\xe3o fazem-se fora da app.",null,C.bP,null,null,null,null,null,null,null)
D.J7=new B.ac9(0,"all")
D.abO=new B.ac9(1,"paid")
D.abP=new B.ac9(2,"pending")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dYk","d1N",()=>C.bG.$1$1(new B.cHi(),y.m))
x($,"dZa","amq",()=>A.n3(B.dKQ(),null,!1,null,null,y.h,y.g))})()};
(a=>{a["PQUdT4BK/4foHsouHPI9Vgocupk="]=a.current})($__dart_deferred_initializers__);