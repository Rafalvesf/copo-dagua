((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,M,N,O,P,E,Q,R,F,S,G,I,T,H,U,B={cHe:function cHe(){},cHa:function cHa(){},cHb:function cHb(){},cHc:function cHc(){},cHd:function cHd(){},
dJU(d,e){var x,w,v,u=A.a([],y.D)
for(x=d.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v)u.push(new B.DG(x[v]))
return new B.b4t(d.b,u)},
DG:function DG(d){this.a=d},
b4t:function b4t(d,e){this.a=d
this.b=e},
b4u:function b4u(){},
cZP(d){var x="category",w="due_date",v=J.a6(d),u=A.a_(v.h(d,"id")),t=A.a_(v.h(d,"wedding_id")),s=A.a_(v.h(d,"title")),r=B.dG5(B.deK(A.w(v.h(d,x)))),q=B.deK(A.w(v.h(d,x))),p=A.ds(v.h(d,"amount")),o=v.h(d,w)==null?null:A.d9(A.a_(v.h(d,w)))
v=A.dT(v.h(d,"paid"))
return new G.i5(u,t,s,r,q,p,o,v===!0)},
deK(d){var x
A:{if(d==null||""===d){x=null
break A}if("music"===d){x="music_dj"
break A}if("decoration"===d){x="flowers_decor"
break A}x=d
break A}return x},
dG5(d){var x
A:{if("venue"===d){x=E.xT
break A}if("catering"===d){x=E.xP
break A}if("photography"===d){x=E.xQ
break A}if("music_dj"===d||"bands_musicians"===d){x=E.xR
break A}if("flowers_decor"===d){x=E.xS
break A}x=null
break A}return x},
drw(){return new B.DQ()},
zS:function zS(d,e){this.a=d
this.b=e},
b67:function b67(){},
b68:function b68(){},
DQ:function DQ(){this.b=this.x=null},
b64:function b64(){},
b65:function b65(d,e){this.a=d
this.b=e},
b66:function b66(d){this.a=d},
CA(d){var x=0,w=A.n(y.e),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$CA=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(F.alf(),$async$CA)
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
for(t=J.an(r);t.q();)u.push(A.a_(J.i(t.gE(t),"id")))
x=u.length===0?6:8
break
case 6:q=A.a([],y.Y)
x=7
break
case 8:t=$.P().b
t===$&&A.b()
x=9
return A.d(t.R("payments").al(0,"booking_id, type, status, amount, paid_at, due_at, provider").dE("booking_id",u).tw(0,"created_at"),$async$CA)
case 9:q=f
case 7:u=$.P()
t=u.b
t===$&&A.b()
x=10
return A.d(t.R("expenses").al(0,"title, category, amount, due_date, paid").V("wedding_id",d).tw(0,"due_date"),$async$CA)
case 10:p=f
x=11
return A.d(u.b.R("budget_categories").al(0,"name, amount").V("wedding_id",d).tw(0,"position"),$async$CA)
case 11:o=f
x=12
return A.d(u.b.R("budgets").al(0,"total").V("wedding_id",d).c8(),$async$CA)
case 12:n=f
m=F.cZB(F.cE4(s),"Gastos e parceiros",r,q,!1)
u=A.a([],y.c)
for(t=J.an(p);t.q();){l=t.gE(t)
k=J.a6(l)
j=k.h(l,"title")
j=J.cx(j==null?"":j)
i=k.h(l,"category")
i=J.cx(i==null?"":i)
h=k.h(l,"amount")
if(!(typeof h=="number")){h=A.f2(A.p(h))
if(h==null)h=0}g=k.h(l,"due_date")
if(g==null)g=null
else{g=A.cW(A.p(g))
g=g==null?null:g.dH()}u.push(new B.Mx(j,i,h,g,J.o(k.h(l,"paid"),!0)))}t=A.a([],y.E)
for(l=J.an(o);l.q();){k=l.gE(l)
j=J.a6(k)
i=j.h(k,"name")
i=J.cx(i==null?"":i)
k=j.h(k,"amount")
if(!(typeof k=="number")){k=A.f2(A.p(k))
if(k==null)k=0}t.push(new B.a8e(i,k))}l=n==null?null:F.d_8(J.i(n,"total"))
v=new F.lV(m.a,m.b,m.c,m.d,u,t,l)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$CA,w)},
Mx:function Mx(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a8e:function a8e(d,e){this.a=d
this.b=e},
doR(){return new B.D9(null)},
aUN(d,e,f){var x=0,w=A.n(y.I),v,u,t
var $async$aUN=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:u=f===0?"":C.k.a9(f,0)
x=3
return A.d(A.hf(!0,new B.cDt(e,new A.aI(new A.bG(u,C.aF,C.ay),$.ab())),d,y.i),$async$aUN)
case 3:t=h
if(t==null||t<0){v=null
x=1
break}v=t
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aUN,w)},
al8(d,e,f,g){return B.dFT(d,e,f,g)},
dFT(d,e,f,g){var x=0,w=A.n(y.H),v,u=2,t=[],s,r,q
var $async$al8=A.j(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:x=3
return A.d(B.aUN(d,"Teto para "+f,g),$async$al8)
case 3:r=i
if(r==null){x=1
break}u=5
x=8
return A.d(e.a0(0,$.CL().gb1(),y.x).Oz(f,r),$async$al8)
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
return A.m($async$al8,w)},
dcL(d){var x=A.U(d,y._)
C.e.cu(x,new B.cDD())
return x},
dde(d){var x=C.f.aO(C.j.k(A.aw(d)),2,"0"),w=C.f.aO(C.j.k(A.aq(d)),2,"0"),v=A.aD(d)===A.aD(new A.aa(Date.now(),0,!1))?"":"/"+A.aD(d)
return x+"/"+w+v},
cYZ(d){var x,w,v,u
if(d===C.k.hB(d))x=C.k.a9(d,0)
else{w=C.k.a9(d,2)
x=A.aZ(w,".",",")}v=x.split(",")
u=A.CH(v[0],A.aU("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bIu(),null)
return(v.length>1?u+","+v[1]:u)+" \u20ac"},
dcz(d){var x=C.f.u(d," \xb7 ")?" \xb7 ":", ",w=C.f.cK(d,x)
return w<0?d:C.f.bC(d,w+x.length)},
aca:function aca(d,e){this.a=d
this.b=e},
D9:function D9(d){this.a=d},
acb:function acb(d){var _=this
_.w=d
_.y=_.x=!1
_.d=$
_.c=_.a=null},
bLG:function bLG(d){this.a=d},
bLH:function bLH(d){this.a=d},
bLY:function bLY(d){this.a=d},
bLX:function bLX(){},
bLC:function bLC(){},
bLE:function bLE(){},
bLF:function bLF(){},
bLD:function bLD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bLM:function bLM(){},
bLN:function bLN(d){this.a=d},
bLW:function bLW(d){this.a=d},
bLO:function bLO(){},
bLP:function bLP(){},
bLQ:function bLQ(d,e){this.a=d
this.b=e},
bLR:function bLR(d){this.a=d},
bLL:function bLL(d){this.a=d},
bLS:function bLS(d){this.a=d},
bLK:function bLK(d){this.a=d},
bLT:function bLT(d){this.a=d},
bLJ:function bLJ(d){this.a=d},
bLU:function bLU(d){this.a=d},
bLI:function bLI(d){this.a=d},
bLV:function bLV(d){this.a=d},
cDt:function cDt(d,e){this.a=d
this.b=e},
cDr:function cDr(d){this.a=d},
cDs:function cDs(d,e){this.a=d
this.b=e},
cDD:function cDD(){},
aQp:function aQp(d,e,f){this.c=d
this.d=e
this.a=f},
aEo:function aEo(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aEp:function aEp(d,e){this.e=d
this.a=e},
bO7:function bO7(){},
bO9:function bO9(d,e){this.a=d
this.b=e},
bOa:function bOa(d){this.a=d},
bO8:function bO8(d,e,f){this.a=d
this.b=e
this.c=f},
aDW:function aDW(d,e){this.c=d
this.a=e},
bL1:function bL1(d){this.a=d},
bL0:function bL0(d){this.a=d},
aH2:function aH2(d,e,f,g){var _=this
_.e=d
_.f=e
_.r=f
_.a=g},
bXY:function bXY(d,e){this.a=d
this.b=e},
bXU:function bXU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bXV:function bXV(d){this.a=d},
bXW:function bXW(d,e){this.a=d
this.b=e},
bXX:function bXX(d,e){this.a=d
this.b=e},
XZ:function XZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aD1:function aD1(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
O2:function O2(d,e,f,g){var _=this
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
bIH:function bIH(d){this.a=d},
bIG:function bIG(){},
bII:function bII(d){this.a=d},
bIF:function bIF(){},
bIu:function bIu(){},
bIv:function bIv(d){this.a=d},
bIE:function bIE(){},
bIA:function bIA(d){this.a=d},
bIz:function bIz(d,e){this.a=d
this.b=e},
bIB:function bIB(d){this.a=d},
bIy:function bIy(d){this.a=d},
bIC:function bIC(d){this.a=d},
bIx:function bIx(d){this.a=d},
bID:function bID(d,e){this.a=d
this.b=e},
bIw:function bIw(d,e){this.a=d
this.b=e},
XC:function XC(d,e){this.e=d
this.a=e},
bOb:function bOb(d){this.a=d},
bOc:function bOc(d){this.a=d},
bOd:function bOd(){},
bOe:function bOe(){},
bOf:function bOf(d){this.a=d},
bOg:function bOg(d,e,f){this.a=d
this.b=e
this.c=f},
bOh:function bOh(d,e){this.a=d
this.b=e},
aiw:function aiw(d,e,f){this.c=d
this.d=e
this.a=f},
aD6:function aD6(d,e,f){this.e=d
this.f=e
this.a=f},
bJD:function bJD(){},
bJJ:function bJJ(d){this.a=d},
bJG:function bJG(){},
bJF:function bJF(d){this.a=d},
bJw:function bJw(d){this.a=d},
bJE:function bJE(d,e,f){this.a=d
this.b=e
this.c=f},
bJH:function bJH(d){this.a=d},
bJu:function bJu(d){this.a=d},
bJv:function bJv(){},
bJI:function bJI(d,e){this.a=d
this.b=e},
bJB:function bJB(d){this.a=d},
bJC:function bJC(d){this.a=d},
bJx:function bJx(){},
bJy:function bJy(d){this.a=d},
bJz:function bJz(d){this.a=d},
bJA:function bJA(d,e){this.a=d
this.b=e},
anX:function anX(d,e){this.c=d
this.a=e},
aZr:function aZr(d){this.a=d},
btb(d,e){return d},
a80:function a80(d,e,f,g,h){var _=this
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
atr:function atr(d,e){this.c=d
this.a=e},
dhT(d){var x
switch(d){case E.xT:x=D.bCY
break
case E.xP:x=D.byg
break
case E.xQ:x=D.bBL
break
case E.xR:x=D.bBe
break
case E.xS:x=D.bzL
break
default:x=C.a7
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
B.DG.prototype={
gau(d){return this.a.a}}
B.b4t.prototype={
gq3(){return C.e.cR(this.b,0,new B.b4u())},
gaBQ(){var x=this.a
return x===0?0:C.k.ah(this.gq3()/x,0,1)}}
B.zS.prototype={
gbzO(){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.U(new A.a7(x,new B.b67(),w),w.i("y.E"))
return x},
gbA8(d){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.U(new A.a7(x,new B.b68(),w),w.i("y.E"))
return x},
awY(d,e){var x=e==null?this.a:e
return new B.zS(x,d==null?this.b:d)},
im(d){return this.awY(null,d)},
awG(d){return this.awY(d,null)}}
B.DQ.prototype={
d0(){var x=y.T,w=this.x=A.eT(this).G(A.cz($.cp(),new B.b64(),y.v,x),x)
if(w!=null)A.jJ(new B.b65(this,w),y.H)
return D.azZ},
bY(d,e){return this.bxd(0,e)},
bxd(d,e){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$bY=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sZ(0,v.gZ(0).im(!0))
u=$.P().b
u===$&&A.b()
t=B
s=!1
r=J
x=2
return A.d(u.R("expenses").ct(0).V("wedding_id",e).cL(0,"created_at",!0),$async$bY)
case 2:v.sZ(0,new t.zS(s,r.dm(g,B.dKL(),y._).bx(0)))
return A.l(null,w)}})
return A.m($async$bY,w)},
Vv(d){return this.bn8(d)},
bn8(d){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$Vv=A.j(function(e,f){if(e===1)return A.k(f,w)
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
return A.d(r.dc(0,u).ct(0).e8(0),$async$Vv)
case 2:s=f
r=v.gZ(0)
u=A.U(v.gZ(0).b,y._)
u.push(B.cZP(s))
v.sZ(0,r.awG(u))
return A.l(null,w)}})
return A.m($async$Vv,w)},
Ow(d){return this.bCH(d)},
bCH(d){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p,o,n,m,l
var $async$Ow=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=C.e.lb(v.gZ(0).b,new B.b66(d))
m=$.P().b
m===$&&A.b()
u=y.z
l=B
x=2
return A.d(m.R("expenses").bg(0,A.R(["paid",!n.w,"updated_at",new A.aa(Date.now(),0,!1).cP()],u,u)).V("id",d).ct(0).e8(0),$async$Ow)
case 2:t=l.cZP(f)
u=v.gZ(0)
m=A.a([],y.r)
for(s=v.gZ(0).b,r=s.length,q=t.a,p=0;p<s.length;s.length===r||(0,A.I)(s),++p){o=s[p]
if(o.a===q)m.push(t)
else m.push(o)}v.sZ(0,u.awG(m))
return A.l(null,w)}})
return A.m($async$Ow,w)}}
B.Mx.prototype={}
B.a8e.prototype={
gau(d){return this.a}}
B.aca.prototype={
I(){return"_BudgetFilter."+this.b}}
B.D9.prototype={
P(){return new B.acb(D.J7)}}
B.acb.prototype={
TD(d){return this.bcX(d)},
bcX(d){var x=0,w=A.n(y.H),v,u=this,t,s,r
var $async$TD=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(d==null){u.p(new B.bLG(u))
x=1
break}u.p(new B.bLH(u))
t=u.gS()
s=$.cp()
r=t.a0(0,s,y.v).b
x=d!==(r==null?null:r.a)?3:4
break
case 3:x=5
return A.d(t.a0(0,s.gb1(),y.Z).al(0,d),$async$TD)
case 5:case 4:case 1:return A.l(v,w)}})
return A.m($async$TD,w)},
ad(){this.aq()
A.jJ(new B.bLY(this),y.H)},
Q7(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$Q7=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:o=u.gS()
n=$.amt()
m=y.h
l=o.a0(0,n.gb1(),m).x
if(l==null){x=1
break}t=o.a0(0,$.CL(),y.b).b
s=t==null?null:t.b
r=C.e.cR(o.a0(0,n,y.g).b,0,new B.bLC())
t=o.a0(0,$.cp(),y.v).b
q=t==null?null:t.gcw()
t=u.c
t.toString
x=3
return A.d(A.bQ(null,new B.bLD(q,s,new B.bLE(),r),!1,t,!0,!0,null,y.B),$async$Q7)
case 3:p=e
if(p==null){x=1
break}o=o.a0(0,n.gb1(),m)
n=p.a
m=p.b
t=p.c
o.Vv(new G.i5("",l,n,null,p.d,m,t,p.e))
case 1:return A.l(v,w)}})
return A.m($async$Q7,w)},
t(a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="pagamento",a0="pagamentos",a1=f.gS(),a2=a1.G($.CL(),y.b),a3=a1.G($.I4(),y.d),a4=a1.G($.amt(),y.g),a5=a2.b,a6=a5==null?e:B.dJU(a5,a3.b)
a5=A.iP(a1.G($.iy(),y.u),y.R)
x=a5==null?e:a5.b.a
if(x==null)x=C.j0
a5=y.T
w=a1.G(A.cz($.cp(),new B.bLM(),y.v,a5),a5)
if(f.y){a1=f.gapt()
return A.cO(e,C.cS,A.nQ(C.f1,40,A.a([C.fC,D.aHr,K.cWq(a1,e),new B.aD6(x,a1,e)],y.p),e,!0,!1),!0,e)}v=J.dQ(x,new B.bLN(w))
a1=a1.G($.uG(),y.l)
u=a1.gv(a1)
t=new B.bLW(u==null?C.fh:u)
a1=y._
a5=A.U(a4.gbzO(),a1)
for(s=v.a,r=J.cb(s),q=r.gW(s),p=v.b,o=v.$ti.i("fE<1>"),n=new A.fE(q,p,o);n.q();){m=q.gE(q)
l=m.CW
if(l>0)a5.push(new G.i5("booking:"+m.a+":paid",m.b,"Pago, "+m.c,e,e,t.$2(l,m.w),e,!0))}q=A.U(a4.gbA8(0),a1)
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
n.push(new G.i5("booking:"+l+":pay:"+m,k,"Restante, "+j,e,e,t.$2(i,r.w),r.ay,!1))}C.e.n(q,n)}switch(f.w.a){case 0:a1=A.U(B.dcL(q),a1)
C.e.n(a1,a5)
break
case 1:a1=a5
break
case 2:a1=B.dcL(q)
break
default:a1=e}h=C.e.cR(q,0,new B.bLO())
s=a6==null
if(s)g=D.bzk
else{r=a6.b
p=A.a8(r).i("a7<1>")
g=A.U(new A.a7(r,new B.bLP(),p),p.i("y.E"))}if(s)a1=D.bYk
else{s=f.gaRx()
r=y.p
p=A.a([new A.pv(A.a([new A.qO(s,"Nova despesa",e)],r),e),D.aHx,K.cWq(f.gapt(),w),new B.aQp(a6,new B.bLQ(f,a6),e)],r)
if(a6.a>0||a5.length!==0||q.length!==0){o=A.aL(a6.gq3(),!1)
n=a5.length
m=n===1?d:a0
l=A.aL(h,!1)
k=q.length
j=k===1?d:a0
p.push(new A.c1("N\xfameros",e,A.a([new A.E2(A.a([new A.le("Gasto",o,""+n+" "+m,e),new A.le("Por pagar",l,""+k+" "+j,e)],y.Q),e)],r),16,e))}o=A.a([],r)
n=a5.length
if(n!==0||q.length!==0){m=q.length
l=f.w
C.e.n(o,A.a([new N.mg(A.a([new A.eq("Todos",l===D.J7,n+m,new B.bLR(f),e),new A.eq("Pendentes",l===D.abS,m,new B.bLS(f),e),new A.eq("Pagos",l===D.abR,n,new B.bLT(f),e)],y.F),4,!0,e),C.an],r))}o.push(new B.aH2(a1,s,a5.length===0&&q.length===0,e))
p.push(new A.c1("Pagamentos",e,o,16,e))
a1=A.a([new A.fL(g.length===0?"Aparecem sozinhas quando reservares parceiros ou juntares despesas.":"Aparecem sozinhas com as reservas e as despesas. Toca numa para lhe p\xf4r um teto.",0,e)],r)
if(g.length!==0)a1.push(new B.aEo(g,f.x,new B.bLU(f),e))
p.push(new A.c1("Categorias",e,a1,16,e))
p.push(new A.c1("Exportar",e,A.a([new F.DR("Gastos e parceiros",!1,new B.bLV(f),e)],r),16,e))
a1=A.nQ(C.f1,40,p,e,!0,!1)}return A.cO(e,C.cS,a1,!0,e)},
Ir(d){return this.aYz(d)},
aYz(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Ir=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.c
p.toString
x=3
return A.d(B.aUN(p,d===0?"Teto do or\xe7amento":"Mudar o teto",d),$async$Ir)
case 3:r=f
if(r==null){x=1
break}u=5
x=8
return A.d(s.gS().a0(0,$.CL().gb1(),y.x).a_d(r),$async$Ir)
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
return A.m($async$Ir,w)}}
B.aQp.prototype={
t(d){var x,w,v,u,t=this.c,s=t.a
if(s<=0){t=t.gq3()>0?"Gastos "+A.aL(t.gq3(),!1)+", diz quanto querem gastar":"Diz quanto querem gastar e v\xeas quanto falta."
return A.vn(new A.h6("Definir o teto",this.d,!1,null),t,"Teto do or\xe7amento",C.hH,0,"por definir","\u2014")}x=C.k.aP(t.gaBQ()*100)
w=s-t.gq3()<0?"Acima do teto":"Ainda tens"
v=A.aL(Math.abs(s-t.gq3()),!1)
s=A.aL(s,!1)
u=t.gaBQ()
return A.aO(A.vn(H.a1Q,"Gastos "+A.aL(t.gq3(),!1)+", "+x+"% do teto",w,C.hH,u,"de "+s,v),this.d,"Mudar o teto do or\xe7amento")}}
B.aEo.prototype={
t(d){var x,w,v=this,u=v.d,t=u||v.c.length<=5,s=v.c,r=t?s:A.dw(s,0,A.ev(5,"count",y.S),A.a8(s).c).bx(0),q=y.p,p=A.a([],q)
for(x=r.length,w=0;w<r.length;r.length===x||(0,A.I)(r),++w)p.push(new B.aEp(r[w],null))
q=A.a([A.eQ(p,0)],q)
p=s.length
if(p>5){u=u?"Ver menos":"Ver todas ("+p+")"
q.push(new A.h6(u,v.e,!0,null))}return A.x(q,C.E,C.h,C.l)}}
B.aEp.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p=null,o=this.e.a,n=o.d,m=y.T,l=e.G(A.cz($.cp(),new B.bO7(),y.v,m),m)
if(l==null)x=C.r2
else{m=e.G($.d1K().$1(l),y.y)
m=m.gv(m)
x=m==null?C.r2:m}m=A.a([],y.s)
for(w=B.dhT(o.c),v=w.length,u=J.a6(x),t=0;t<v;++t){s=u.h(x,w[t])
if(s!=null)C.e.n(m,s)}w=n===0
r=w?0:o.b/n
v=new B.bO9(this,d)
if(w)return A.k1(!1,!1,p,v,A.aL(o.b,!1)+" gastos, sem teto",o.a,new A.md("P\xf4r teto",new B.bO8(this,d,e),!0,p))
w=A.aL(o.b,!1)
u=A.aL(n,!1)
s=y.p
q=A.a([A.aG(new A.a4A(r,6,p),p,92)],s)
if(m.length!==0)C.e.n(q,A.a([C.aC,new B.anX(m,p)],s))
return A.k1(!1,!1,p,v,w+" de "+u,o.a,A.x(q,C.dH,C.h,C.I))}}
B.aDW.prototype={
t(d){var x,w,v=null,u=$.ay,t=$.fc.c3(0.55),s=A.a2(18),r=A.a2(12),q=this.c,p=q.e
r=A.hV(r,A.aG(p==null?A.kt(A.b5(C.iS,u,v,v,v),C.t,!0):A.os(p,144,new B.bL0(u),!1,C.bw,A.wA(),!1,v,v,v),48,48),C.bh)
p=A.h(q.b,1,C.a1,v,v,D.c4c,v,v)
x=A.b5(C.ia,u,v,v,14)
w=q.d
q=w>0?q.gPF()+", "+A.aL(w,!1):q.gPF()
w=y.p
return new A.S(C.e6,A.aO(A.B(v,A.N(A.a([r,C.aj,A.a4(A.x(A.a([p,C.je,A.N(A.a([x,C.dM,new A.df(1,C.be,A.h(q,1,C.a1,v,v,A.aH(v,v,u,v,v,v,v,v,v,v,v,13,v,v,C.bi,v,v,!0,v,v,v,v,v,v,v,v),v,v),v)],w),C.u,C.h,C.l,0,v)],w),C.G,C.h,C.l),1),A.b5(C.h7,u,v,v,v)],w),C.u,C.h,C.l,0,v),C.r,v,v,new A.Q(t,v,v,s,v,v,C.z),v,v,v,C.ej,v,v,v),new B.bL1(d),v),v)}}
B.aH2.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.e
if(h.length===0)return this.r?A.JV(A.a([new A.h6("+ Nova despesa",this.f,!0,i)],y.p),C.eU,"Aparecem aqui os das reservas e os que juntares \xe0 m\xe3o.","Ainda sem pagamentos"):D.aBl
x=new B.bXY(e,d)
w=y.p
v=A.a([],w)
for(u=h.length,t=0;t<h.length;h.length===u||(0,A.I)(h),++t){s=h[t]
r=s.a
q=C.f.cK(r,":pay:")
r=C.f.b2(r,"booking:")
if(r&&!s.w&&q>0){r=s.c
p=B.dcz(r)
o=B.dcz(r)
n=A.rJ(r," \xb7 ",0)?C.f.cK(r," \xb7 "):C.f.cK(r,", ")
r=n<0?r:C.f.ac(r,0,n)
m=A.aL(s.f,!1)
l=s.r
k=l==null?"":", at\xe9 "+B.dde(l)
v.push(new A.tf(new A.cg(p,44,i,!1,!0,i),o,r+" "+m+k,"Pagar",new B.bXU(d,e,s,q),A.HZ(l)===C.f9,i))
continue}p=r?new B.bXV(d):new B.bXW(x,s)
v.push(new B.XZ(s,p,r||s.w?i:new B.bXX(x,s),i))}h=A.a([],w)
for(j=0;j<v.length;++j){u=A.a([],w)
if(j>0&&v[j] instanceof B.XZ&&v[j-1] instanceof B.XZ)u.push(C.iI)
u.push(v[j])
C.e.n(h,u)}h.push(D.aB1)
return A.x(h,C.E,C.h,C.l)}}
B.XZ.prototype={
t(d){var x=this.c,w=x.r,v=A.a([A.aL(x.f,!1)],y.s),u=x.w
if(!u&&w!=null)v.push("at\xe9 "+B.dde(w))
v=C.e.a1(v,", ")
if(u)u=D.aHc
else{u=this.e
u=u!=null?new A.md("Marcar pago",u,!0,null):D.aHj}return A.k1(!1,!1,null,this.d,v,x.c,u)}}
B.aD1.prototype={}
B.O2.prototype={
P(){var x=$.ab()
return new B.abQ(new A.aI(C.ao,x),new A.aI(C.ao,x))}}
B.abQ.prototype={
ad(){var x=this
x.aq()
x.d.am(0,new B.bIH(x))
x.e.am(0,new B.bII(x))},
m(){var x=this.d,w=$.ab()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a7()},
gahG(){var x=C.f.C(this.e.a.a)
x=A.aZ(x," ","")
return A.f2(A.aZ(x,",","."))},
aSK(){var x,w,v,u,t=this,s=t.gahG()
t.p(new B.bIv(t))
x=C.f.C(t.d.a.a)
if(x.length===0||s==null||s<=0)return
w=t.c
w.toString
w=A.ao(w,!1)
v=t.w
u=v?null:t.f
w.ao(new B.aD1(x,s,u,t.r,v))},
asd(d,e,f,g,h){var x=null,w=h?C.fT:x,v=y.p,u=A.a4(A.x(A.a([A.h(d,x,x,x,x,C.aa,x,x),C.aR,A.h(e,x,x,x,x,C.L,x,x)],v),C.G,C.h,C.l),1),t=f?C.bt:x,s=f?x:A.aW(L.ky,1.5),r=f?C.qf:x
return A.bi(x,!0,x,A.d5(C.bz,A.B(x,A.N(A.a([u,A.B(x,r,C.r,x,x,new A.Q(t,x,s,x,x,x,C.ap),x,24,x,x,x,x,24)],v),C.u,C.h,C.l,0,x),C.r,x,C.cL,new A.Q(x,x,w,x,x,x,C.z),x,x,x,C.h_,x,x,x),C.a0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,!1,C.b_),!1,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,C.a4,x)},
bjs(d,e,f,g){return this.asd(d,e,f,g,!0)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.gahG()
if(i==null)i=0
x=k.a
w=x.d
v=w==null?j:w-x.e-i
x=k.d
u=C.f.C(x.a.a).length!==0&&i>0
w=new B.bIE()
t=y.w
s=A.aT(d,j,t).w
r=y.p
q=A.a([D.c8y],r)
q.push(A.h(k.a.c,j,j,j,j,C.L,j,j))
q=A.N(A.a([A.a4(A.x(q,C.G,C.h,C.l),1),C.a8],r),C.u,C.h,C.l,0,j)
p=A.a2(22)
o=A.aW(C.x,1.5)
n=A.a([D.c9B,A.N(A.a([new B.atr(A.cr(j,C.a7,!1,j,!0,C.y,j,A.ct(),k.e,j,j,j,j,j,2,D.aFh,C.a0,!0,j,!0,j,!1,j,C.aB,j,j,j,j,C.hi,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.ak,j,j,j,j,j,j,j,j,j,j,j,D.aaB,!0,C.dN,j,C.b1,j,j,j,j),j),C.bg,D.c9_],r),C.ew,C.bS,C.l,0,C.aK)],r)
if(v!=null){m=v>=0
l=m?"Ainda tens "+B.cYZ(v)+" no teto":"Passa o teto em "+B.cYZ(-v)
n.push(A.h(l,j,j,j,j,A.aH(j,j,m?C.V:C.bW,j,j,j,j,j,j,j,j,13,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j))}if(k.x&&i<=0)n.push(D.c8e)
p=A.B(j,A.x(n,C.u,C.h,C.l),C.r,j,j,new A.Q(C.t,j,o,p,j,j,C.z),j,j,j,C.bu,j,j,j)
o=A.h("O QU\xca",j,j,j,j,C.aG,j,j)
n=A.a2(26)
m=k.x&&C.f.C(x.a.a).length===0?A.aW(C.bW,1.5):j
n=A.a([p,C.a_,new A.S(C.e6,o,j),A.B(C.bj,A.cr(j,C.a7,!1,j,!0,C.y,j,A.ct(),x,j,j,j,j,j,2,D.aEV,C.a0,!0,j,!0,j,!1,j,C.aB,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.ak,j,j,j,j,j,j,j,j,j,j,j,C.eH,!0,C.ax,j,C.fP,j,j,j,j),C.r,j,j,new A.Q(C.aq,j,m,n,j,j,C.z),j,52,j,C.ff,j,j,j)],r)
if(k.x&&C.f.C(x.a.a).length===0)n.push(D.bLd)
n.push(C.a_)
n.push(new U.a1J(k.r,new B.bIA(k),j))
n.push(C.a_)
n.push(new A.S(C.e6,A.h("ESTADO",j,j,j,j,C.aG,j,j),j))
x=A.a2(22)
p=k.w
o=!p
o=A.a([k.bjs("Por pagar","Fica em \xabPor pagar\xbb at\xe9 marcares como pago.",o,new B.bIB(k)),k.asd("J\xe1 est\xe1 pago","Conta logo no \xabGasto\xbb.",p,new B.bIC(k),o)],r)
if(!k.w){p=k.f
if(p==null)w="Opcional"
else{p=A.p(w.$1(A.aw(p)))
m=k.f
m.toString
m=A.p(w.$1(A.aq(m)))
w=k.f
w.toString
w=p+"/"+m+"/"+A.aD(w)}o.push(A.bi(j,!0,j,A.d5(C.bz,A.aG(A.N(A.a([D.azI,A.h(w,j,j,j,j,C.ce,j,j),C.dM,C.jZ],r),C.u,C.h,C.l,0,j),56,j),C.a0,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new B.bID(k,d),j,j,j,j,j,j,!1,C.b_),!1,j,j,j,!1,j,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,C.a4,j))}n.push(A.B(j,A.x(o,C.u,C.h,C.l),C.r,j,j,new A.Q(C.aq,j,j,x,j,j,C.z),j,j,j,C.cO,j,j,j))
n.push(C.a_)
n.push(D.ce4)
x=A.dU(A.x(n,C.E,C.h,C.l),C.y,j,C.ek,j,C.au)
t=A.aT(d,C.b4,t).w
w=A.cd(u?C.x:C.x.c3(0.35),j,j,C.t,j,j,C.ab,j,j,C.eI)
return new A.S(new A.a3(0,0,0,s.f.d),A.x(A.a([new A.S(C.jO,q,j),new A.df(1,C.be,x,j),new A.S(new A.a3(20,16,20,20+t.r.d),A.aG(new A.am(A.bE(A.h(u?"Guardar, "+B.cYZ(i):"Guardar",j,j,j,j,j,j,j),k.gaSJ(),w),j),52,j),j)],r),C.E,C.h,C.I),j)}}
B.XC.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=e.G($.CL(),y.b).b
if(j==null)x=k
else{j=j.c
j=A.f9(new A.a7(j,new B.bOb(l),A.a8(j).i("a7<1>")))
x=j}if(x==null)x=l.e
j=e.G($.amt(),y.g).b
w=A.a8(j).i("a7<1>")
v=A.U(new A.a7(j,new B.bOc(l),w),w.i("y.E"))
C.e.cu(v,new B.bOd())
j=y.T
u=e.G(A.cz($.cp(),new B.bOe(),y.v,j),j)
t=B.dhT(l.e.c)
if(u==null)s=I.Fr
else{j=e.G($.aWJ().$1(u),y.k)
j=j.gv(j)
if(j==null)j=I.Fr
j=J.dQ(j,new B.bOf(t))
s=A.U(j,j.$ti.i("y.E"))}j=A.aT(d,k,y.w).w
w=A.h(x.a,k,k,k,k,A.az(d).ok.r,k,k)
r=A.a4(new B.aiw("Gasto",A.aL(x.b,!1),k),1)
q=x.d
p=y.p
q=A.a([C.a8,C.a_,w,C.aA,A.N(A.a([r,C.af,A.a4(A.aO(new B.aiw("Teto, tocar para mudar",q===0?"Definir":A.aL(q,!1),k),new B.bOg(d,e,x),k),1)],p),C.u,C.h,C.l,0,k)],p)
if(s.length!==0){w=A.a([C.br,A.h("Contratado na app",k,k,k,k,A.az(d).ok.w,k,k),C.M],p)
for(r=s.length,o=0;o<s.length;s.length===r||(0,A.I)(s),++o)w.push(new B.aDW(s[o],k))
C.e.n(q,w)}q.push(C.br)
q.push(A.h("Despesas",k,k,k,k,A.az(d).ok.w,k,k))
q.push(C.M)
w=v.length
if(w===0)q.push(D.bKB)
else for(o=0;o<v.length;v.length===w||(0,A.I)(v),++o){n=v[o]
r=A.h(n.c,k,k,k,k,C.hS,k,k)
m=n.r
m=m==null?k:A.h("At\xe9 "+C.f.aO(C.j.k(A.aw(m)),2,"0")+"/"+C.f.aO(C.j.k(A.aq(m)),2,"0")+"/"+A.aD(m),k,k,k,k,k,k,k)
q.push(A.jo(!1,C.Y,k,k,!0,k,k,k,!0,k,k,k,k,k,k,k,!1,k,k,k,k,k,m,k,r,k,A.N(A.a([A.h(A.aL(n.f,!1),k,k,k,k,D.c6n,k,k),C.a9,new Q.Dk(n.w,new B.bOh(e,n),k,$.ay,k,k,!1,k,k,k,k,!1,k,k,!1,k,R.J9,k)],p),C.u,C.h,C.I,0,k),k))}return A.bF(!0,new A.e7(new A.aQ(0,1/0,0,j.a.b*0.8),A.d2(q,k,M.CX,k,k,!1,!0),k),k,C.Y,!0)}}
B.aiw.prototype={
t(d){var x=null,w=A.a2(16)
return A.B(x,A.x(A.a([A.h(this.c,x,x,x,x,C.bk,x,x),C.an,A.h(this.d,x,x,x,x,O.aan,x,x)],y.p),C.G,C.h,C.l),C.r,x,x,new A.Q(C.aq,x,x,w,x,x,C.z),x,x,x,C.cN,x,x,x)}}
B.aD6.prototype={
b8(d,e){var x,w=y.t,v=e.G(A.cz($.cp(),new B.bJD(),y.v,w),w),u=e.G($.d1J(),y.o)
w=e.G($.uG(),y.l)
x=w.gv(w)
return A.hA(u,new B.bJE(this,new B.bJJ(x==null?C.fh:x),v),new B.bJF(e),new B.bJG(),!1,!0,!1)}}
B.anX.prototype={
t(d){var x,w,v,u,t,s,r,q,p=null,o=$.ay,n=y.p,m=A.a([],n)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=$.fc
s=new A.b9(999,999)
r=new A.b8(o.c3(0.25),1,C.ae,-1)
q=A.b5(C.ia,o,p,p,13)
t=A.B(p,A.N(A.a([q,C.rL,new A.df(1,C.be,A.h(u,1,C.a1,p,p,new A.O(!0,o,p,p,p,p,14,C.d0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p),p),A.b5(C.h7,o,p,p,16)],n),C.u,C.h,C.I,0,p),C.r,p,D.afA,new A.Q(t,p,new A.dN(r,r,r,r),new A.cI(s,s,s,s),p,p,C.z),p,p,p,D.auf,p,p,p)
m.push(new A.k8(new A.oM(p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,"Contratado na app: "+u+". Abrir reservas",p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.a4,p,p,p,p),!1,!1,p,!1,!1,new A.iF(t,new B.aZr(d),p,p),p))}return A.em(C.bl,m,C.r,C.bq,6,6)}}
B.a80.prototype={
saKk(d){return},
saKj(d){return},
cc(d){return this.aY(C.c7,d,this.gc7())},
c0(d){var x=this.U$
if(x==null)return 0
return B.btb(x.aY(C.c7,d,x.gc7()),this.T)},
cb(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aY(C.c7,1/0,w.gc7())
x=w.U$
return B.btb(x.aY(C.dD,d,x.gd1()),w.aC)},
ca(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aY(C.c7,1/0,w.gc7())
x=w.U$
return B.btb(x.aY(C.cY,d,x.gcO()),w.aC)},
I_(d,e){var x=e.a>=e.b?null:B.btb(d.aY(C.c7,e.d,d.gc7()),this.T)
return e.GI(null,x)},
wU(d,e){var x=this.U$
return x==null?new A.af(A.ai(0,d.a,d.b),A.ai(0,d.c,d.d)):e.$2(x,this.I_(x,d))},
dK(d){return this.wU(d,A.lz())},
eN(d,e){var x=this.U$
return x==null?null:x.hj(this.I_(x,d),e)},
cm(){this.fy=this.wU(y.f.a(A.ah.prototype.gaM.call(this)),A.uB())}}
B.atr.prototype={
br(d){var x=null,w=new B.a80(x,x,x,new A.c8(),A.bd(y.j))
w.bq()
w.sbN(x)
return w},
bB(d,e){e.saKk(null)
e.saKj(null)}}
var z=a.updateTypes(["C(i5)","T(T)","T(T,i5)","v(i5,i5)","T(T,DG)","zS()","D<~>(c?)","D<~>()","O2(M)","C(DG)","D<lV>()","XC(M)","~(i5)","~()","C(nz)","C(rO)","i5(a5<c,@>)","DQ()"])
B.cHe.prototype={
$1(d){return this.aFc(d)},
aFc(a1){var x=0,w=A.n(y.m),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$1=A.j(function(a2,a3){if(a2===1)return A.k(a3,w)
for(;;)switch(x){case 0:A.u1(a1)
u=y.t
t=a1.G(A.cz($.cp(),new B.cHa(),y.v,u),u)
u=J.a6(t)
if(u.gY(t)){v=D.bzl
x=1
break}s=A.a([],y.s)
for(r=u.gW(t);r.q();)s.push(r.gE(r).a)
r=$.P()
q=r.b
q===$&&A.b()
p=y.G
o=q.R("budgets").al(0,"wedding_id, total").dE("wedding_id",s).b6(new B.cHb(),p)
n=r.b.R("budget_categories").al(0,"wedding_id, amount").dE("wedding_id",s).b6(new B.cHc(),p)
m=r.b.R("expenses").al(0,"wedding_id, amount, paid").dE("wedding_id",s).b6(new B.cHd(),p)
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
r.j(0,A.a_(i.h(j,"wedding_id")),A.ds(i.h(j,"total")))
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
g=A.a_(i.h(j,"wedding_id"))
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
break}g=A.a_(l.h(p,"wedding_id"))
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
s.push(new A.aND([p,l,q,k==null?0:k]))}v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1295}
B.cHa.prototype={
$1(d){return d.c},
$S:145}
B.cHb.prototype={
$1(d){return d},
$S:43}
B.cHc.prototype={
$1(d){return d},
$S:43}
B.cHd.prototype={
$1(d){return d},
$S:43}
B.b4u.prototype={
$2(d,e){return d+e.a.b},
$S:z+4}
B.b67.prototype={
$1(d){return d.w},
$S:z+0}
B.b68.prototype={
$1(d){return!d.w},
$S:z+0}
B.b64.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37}
B.b65.prototype={
$0(){return this.a.bY(0,this.b)},
$S:1}
B.b66.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.bLG.prototype={
$0(){return this.a.y=!0},
$S:0}
B.bLH.prototype={
$0(){return this.a.y=!1},
$S:0}
B.bLY.prototype={
$0(){return this.a.gS().a0(0,$.CL().gb1(),y.x).Zt(0).ei(new B.bLX())},
$S:1}
B.bLX.prototype={
$1(d){},
$S:13}
B.bLC.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bLE.prototype={
$1(d){return A.CH(C.k.a9(d,0),A.aU("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bLF(),null)+" \u20ac"},
$S:108}
B.bLF.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:47}
B.bLD.prototype={
$1(d){var x,w=this,v=A.a([],y.s),u=w.a
if(u!=null)v.push(u)
u=w.b
x=u!=null
if(x&&u>0)v.push("teto de "+A.p(w.c.$1(u)))
v=C.e.a1(v,", ")
u=x&&u>0?u:null
return new B.O2(v,u,w.d,null)},
$S:z+8}
B.bLM.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37}
B.bLN.prototype={
$1(d){return d.x!==C.e3&&d.b===this.a},
$S:49}
B.bLW.prototype={
$2(d,e){return A.jf(d,this.a.k7(e))},
$1(d){return this.$2(d,null)},
$S:1298}
B.bLO.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bLP.prototype={
$1(d){var x=d.a
return x.b>0||x.d>0},
$S:z+9}
B.bLQ.prototype={
$0(){return this.a.Ir(this.b.a)},
$S:0}
B.bLR.prototype={
$0(){var x=this.a
return x.p(new B.bLL(x))},
$S:0}
B.bLL.prototype={
$0(){return this.a.w=D.J7},
$S:0}
B.bLS.prototype={
$0(){var x=this.a
return x.p(new B.bLK(x))},
$S:0}
B.bLK.prototype={
$0(){return this.a.w=D.abS},
$S:0}
B.bLT.prototype={
$0(){var x=this.a
return x.p(new B.bLJ(x))},
$S:0}
B.bLJ.prototype={
$0(){return this.a.w=D.abR},
$S:0}
B.bLU.prototype={
$0(){var x=this.a
return x.p(new B.bLI(x))},
$S:0}
B.bLI.prototype={
$0(){var x=this.a
return x.x=!x.x},
$S:0}
B.bLV.prototype={
$0(){return B.CA(this.a.gS().a0(0,$.cp(),y.v).b.a)},
$S:z+10}
B.cDt.prototype={
$1(d){var x=null,w=this.b
return new A.f_(A.h(this.a,x,x,x,x,x,x,x),A.cr(x,C.a7,!0,x,!0,C.y,x,A.ct(),w,x,x,x,x,x,2,D.aFv,C.a0,!0,x,!0,x,!1,x,C.aB,x,x,x,x,C.hi,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.ak,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.ax,x,C.b1,x,x,x,x),A.a([new A.am(A.cR(C.d3,x,x,new B.cDr(d),x,x),x),new A.am(A.bE(C.dz,new B.cDs(d,w),x),x)],y.p),x)},
$S:19}
B.cDr.prototype={
$0(){return A.ao(this.a,!1).by()},
$S:0}
B.cDs.prototype={
$0(){var x=A.ao(this.a,!1),w=C.f.C(this.b.a.a)
w=A.aZ(w," ","")
return x.ao(A.f2(A.aZ(w,",",".")))},
$S:0}
B.cDD.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bx(2100,1,1,0,0)
x=e.r
return w.bA(0,x==null?A.bx(2100,1,1,0,0):x)},
$S:z+3}
B.bO7.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37}
B.bO9.prototype={
$0(){return A.bQ(null,new B.bOa(this.a),!1,this.b,!0,!0,null,y.H)},
$S:0}
B.bOa.prototype={
$1(d){return new B.XC(this.a.e.a,null)},
$S:z+11}
B.bO8.prototype={
$0(){return B.al8(this.b,this.c,this.a.e.a.a,0)},
$S:0}
B.bL1.prototype={
$0(){var x=this.a
A.ao(x,!1).by()
A.ae(x).ag("/bookings",null,y.X)},
$S:0}
B.bL0.prototype={
$3(d,e,f){return A.kt(A.b5(C.iS,this.a,null,null,null),C.t,!0)},
$S:92}
B.bXY.prototype={
$1(d){var x,w,v=null
this.a.a0(0,$.amt().gb1(),y.h).Ow(d.a)
x=this.b.O(y.q).f
w='"'+d.c
x.a4(A.c7(v,v,v,v,v,C.y,v,A.h(d.w?w+'" marcada como por pagar.':w+'" marcada como paga.',v,v,v,v,v,v,v),v,C.U,v,v,v,v,v,v,v,v,v,v))},
$S:z+12}
B.bXU.prototype={
$0(){var x=this
return A.rH(x.a,x.b,C.f.bC(x.c.a,x.d+5),null,null,null)},
$S:0}
B.bXV.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0}
B.bXW.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bXX.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bIH.prototype={
$0(){return this.a.p(new B.bIG())},
$S:0}
B.bIG.prototype={
$0(){},
$S:0}
B.bII.prototype={
$0(){return this.a.p(new B.bIF())},
$S:0}
B.bIF.prototype={
$0(){},
$S:0}
B.bIu.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:47}
B.bIv.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bIE.prototype={
$1(d){return C.f.aO(C.j.k(d),2,"0")},
$S:31}
B.bIA.prototype={
$1(d){var x=this.a
return x.p(new B.bIz(x,d))},
$S:141}
B.bIz.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.bIB.prototype={
$0(){var x=this.a
return x.p(new B.bIy(x))},
$S:0}
B.bIy.prototype={
$0(){return this.a.w=!1},
$S:0}
B.bIC.prototype={
$0(){var x=this.a
return x.p(new B.bIx(x))},
$S:0}
B.bIx.prototype={
$0(){return this.a.w=!0},
$S:0}
B.bID.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=new A.aa(Date.now(),0,!1)
s=v.a
r=s.f
if(r==null)r=t
x=2
return A.d(S.aVT(v.b,A.bx(A.aD(t)-1,1,1,0,0),r,A.bx(A.aD(t)+5,12,31,0,0),"Data do pagamento"),$async$$0)
case 2:u=e
if(u!=null&&s.c!=null)s.p(new B.bIw(s,u))
return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
B.bIw.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.bOb.prototype={
$1(d){return d.a===this.a.e.a},
$S:z+14}
B.bOc.prototype={
$1(d){return d.d==this.a.e.c},
$S:z+0}
B.bOd.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bx(2100,1,1,0,0)
x=e.r
return w.bA(0,x==null?A.bx(2100,1,1,0,0):x)},
$S:z+3}
B.bOe.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37}
B.bOf.prototype={
$1(d){return C.e.u(this.a,d.a)},
$S:z+15}
B.bOg.prototype={
$0(){var x=this.c
return B.al8(this.a,this.b,x.a,x.d)},
$S:0}
B.bOh.prototype={
$1(d){return this.a.a0(0,$.amt().gb1(),y.h).Ow(this.b.a)},
$S:156}
B.bJD.prototype={
$1(d){return d.c},
$S:145}
B.bJJ.prototype={
$2(d,e){return A.jf(d,this.a.k7(e))},
$S:44}
B.bJG.prototype={
$0(){return D.bLf},
$S:86}
B.bJF.prototype={
$2(d,e){return A.JV(A.a([new A.h6("Tentar outra vez",new B.bJw(this.a),!1,null)],y.p),C.eU,"Verifica a liga\xe7\xe3o e tenta outra vez.","N\xe3o foi poss\xedvel carregar")},
$S:1299}
B.bJw.prototype={
$0(){return this.a.ak($.d1J())},
$S:0}
B.bJE.prototype={
$1(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="em todos os eventos",g=this.a,f=new B.bJH(g),e=new B.bJI(g,this.b),d=J.cb(a4),a0=d.cR(a4,0,new B.bJx()),a1=d.cR(a4,0,new B.bJy(f)),a2=d.cR(a4,0,new B.bJz(e)),a3=y.N
a3=A.E(a3,a3)
for(x=J.an(this.c);x.q();){w=x.gE(x)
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
x=A.vn(i,""+t+" "+r+w,"Todos os eventos",C.hH,u,v,x)
v=y.p
u=A.a([new A.E2(A.a([new A.le("Gasto",A.aL(a1,!1),h,i),new A.le("Por pagar",A.aL(a2,!1),h,i)],y.Q),i)],v)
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
n=A.h(n==null?"Evento":n,1,C.a1,i,i,C.aa,i,i)
k=o.a.a[2]
k=A.a([k>0?"Teto "+A.aL(k,!1):"Sem teto"],p)
j=o.a.a
if(j[3]+e.$1(j[0])>0){j=o.a.a
k.push("por pagar "+A.aL(j[3]+e.$1(j[0]),!1))}n=A.x(A.a([n,C.aR,A.h(C.e.a1(k,", "),i,i,i,i,C.L,i,i)],v),C.G,C.h,C.l)
k=o.a.a
l.push(new A.iF(A.B(i,A.N(A.a([new A.bJ(1,C.at,n,i),C.af,A.h(A.aL(k[1]+f.$1(k[0]),!1),i,i,i,i,C.aa,i,i),C.bg,C.jZ],v),C.u,C.h,C.l,0,i),C.r,C.as,C.cL,i,i,i,i,C.cn,i,i,i),new B.bJA(o,g),i,i))
C.e.n(w,l)}return A.x(A.a([x,new A.c1("N\xfameros",i,u,16,i),new A.c1("Por evento ("+d+")",i,w,16,i),D.aB3],v),C.E,C.h,C.l)},
$S:1300}
B.bJH.prototype={
$1(d){return J.dQ(this.a.e,new B.bJu(d)).cR(0,0,new B.bJv())},
$S:168}
B.bJu.prototype={
$1(d){return d.b===this.a&&d.x!==C.e3},
$S:49}
B.bJv.prototype={
$2(d,e){return d+e.w},
$S:454}
B.bJI.prototype={
$1(d){return J.dQ(this.a.e,new B.bJB(d)).cR(0,0,new B.bJC(this.b))},
$S:168}
B.bJB.prototype={
$1(d){return d.b===this.a&&d.x!==C.e3},
$S:49}
B.bJC.prototype={
$2(d,e){var x,w
if(e.y!=null){x=e.z
if(x==null)x=0
x=this.a.$2(x,e.w)}else x=0
if(e.at!=null){w=e.ax
if(w==null)w=0
w=this.a.$2(w,e.w)}else w=0
return d+x+w},
$S:454}
B.bJx.prototype={
$2(d,e){return d+e.a[2]},
$S:202}
B.bJy.prototype={
$2(d,e){var x=e.a
return d+x[1]+this.a.$1(x[0])},
$S:202}
B.bJz.prototype={
$2(d,e){var x=e.a
return d+x[3]+this.a.$1(x[0])},
$S:202}
B.bJA.prototype={
$0(){return this.b.f.$1(this.a.a.a[0])},
$S:0}
B.aZr.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u,u=a._instance_1u
x(B,"dKL","cZP",16)
w(B,"dKK","drw",17)
v(B.DQ.prototype,"giH","d0",5)
var t
u(t=B.acb.prototype,"gapt","TD",6)
v(t,"gaRx","Q7",7)
v(B.abQ.prototype,"gaSJ","aSK",13)
u(t=B.a80.prototype,"gcT","cc",1)
u(t,"gc7","c0",1)
u(t,"gd1","cb",1)
u(t,"gcO","ca",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bw,[B.cHe,B.cHa,B.cHb,B.cHc,B.cHd,B.b67,B.b68,B.b64,B.b66,B.bLX,B.bLE,B.bLF,B.bLD,B.bLM,B.bLN,B.bLW,B.bLP,B.cDt,B.bO7,B.bOa,B.bL0,B.bXY,B.bIu,B.bIE,B.bIA,B.bOb,B.bOc,B.bOe,B.bOf,B.bOh,B.bJD,B.bJE,B.bJH,B.bJu,B.bJI,B.bJB])
x(A.L,[B.DG,B.b4t,B.zS,B.Mx,B.a8e,B.aD1])
x(A.cL,[B.b4u,B.bLC,B.bLO,B.cDD,B.bOd,B.bJJ,B.bJF,B.bJv,B.bJC,B.bJx,B.bJy,B.bJz])
w(B.DQ,A.fq)
x(A.bN,[B.b65,B.bLG,B.bLH,B.bLY,B.bLQ,B.bLR,B.bLL,B.bLS,B.bLK,B.bLT,B.bLJ,B.bLU,B.bLI,B.bLV,B.cDr,B.cDs,B.bO9,B.bO8,B.bL1,B.bXU,B.bXV,B.bXW,B.bXX,B.bIH,B.bIG,B.bII,B.bIF,B.bIv,B.bIz,B.bIB,B.bIy,B.bIC,B.bIx,B.bID,B.bIw,B.bOg,B.bJG,B.bJw,B.bJA,B.aZr])
w(B.aca,A.fj)
w(B.D9,A.dB)
w(B.acb,A.dx)
x(A.H,[B.aQp,B.aEo,B.aDW,B.XZ,B.aiw,B.anX])
x(A.ew,[B.aEp,B.aH2,B.XC,B.aD6])
w(B.O2,A.G)
w(B.abQ,A.Z)
w(B.a80,A.Vm)
w(B.atr,A.ch)})()
A.br(b.typeUniverse,JSON.parse('{"DQ":{"fq":["zS"]},"O2":{"G":[],"e":[],"f":[]},"XC":{"G":[],"e":[],"f":[]},"D9":{"G":[],"e":[],"f":[]},"acb":{"Z":["D9"]},"aQp":{"H":[],"e":[],"f":[]},"aEo":{"H":[],"e":[],"f":[]},"aEp":{"G":[],"e":[],"f":[]},"aDW":{"H":[],"e":[],"f":[]},"aH2":{"G":[],"e":[],"f":[]},"XZ":{"H":[],"e":[],"f":[]},"abQ":{"Z":["O2"]},"aiw":{"H":[],"e":[],"f":[]},"aD6":{"G":[],"e":[],"f":[]},"anX":{"H":[],"e":[],"f":[]},"a80":{"ag":[],"ce":["ag"],"ah":[],"f":[],"bu":[]},"atr":{"ch":[],"bt":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.A
return{l:x("ax<f8>"),k:x("ax<t<rO>>"),u:x("ax<t<fJ>>"),o:x("ax<t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>>"),y:x("ax<a5<c,t<c>>>"),f:x("aQ"),x:x("zx"),b:x("uU"),d:x("rT"),j:x("k0"),Z:x("nF"),v:x("en"),_:x("i5"),h:x("DQ"),g:x("zS"),D:x("r<DG>"),r:x("r<i5>"),Q:x("r<le>"),F:x("r<eq>"),Y:x("r<a5<c,@>>"),n:x("r<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),E:x("r<a8e>"),c:x("r<Mx>"),s:x("r<c>"),p:x("r<e>"),R:x("t<fJ>"),t:x("t<f7>"),G:x("t<a5<c,@>>"),m:x("t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),P:x("a5<c,@>"),w:x("dC"),A:x("+eventId,spentByHand,total,unpaidByHand(c,T,T,T)"),e:x("lV"),N:x("c"),B:x("aD1"),q:x("dj"),i:x("T"),z:x("@"),S:x("v"),X:x("L?"),T:x("c?"),I:x("T?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.afA=new A.aQ(0,1/0,32,1/0)
D.auf=new A.a3(8,5,6,5)
D.chE=new A.F("Prazo",null,C.aa,null,null,null,null,null,null,null)
D.azI=new A.bJ(1,C.at,D.chE,null)
D.bz1=x([],y.r)
D.azZ=new B.zS(!1,D.bz1)
D.aB1=new A.fL("Os pagamentos que fazes por fora: \xabMarcar pago\xbb quando pagares.",10,null)
D.aB3=new A.fL("Toca num evento para ver os pagamentos e as categorias dele.",12,null)
D.aBl=new A.fL("Sem pagamentos nesta vista.",8,null)
D.aEV=new A.dG(null,null,null,null,null,null,null,null,null,null,"Ex.: vestido, convites, alian\xe7as",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aS,null,null,C.aS,C.aS,!0,null,null,null,null)
D.aFh=new A.dG(null,null,null,null,null,null,null,null,null,null,"0,00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aS,null,null,C.aS,C.aS,!0,null,null,null,null)
D.aFv=new A.dG(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"\u20ac",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aHc=new A.dX("Pago",C.cV,null)
D.aHj=new A.dX("Por pagar",C.hF,null)
D.aHr=new A.lj("Or\xe7amento","Todos os teus eventos",null)
D.aHx=new A.lj("Or\xe7amento",null,null)
D.byg=x(["catering"],y.s)
D.bzk=x([],y.D)
D.bzl=x([],y.n)
D.bzL=x(["flowers_decor"],y.s)
D.bBe=x(["music_dj","bands_musicians"],y.s)
D.bBL=x(["photography"],y.s)
D.bCY=x(["venue"],y.s)
D.aEJ=new A.vi("Ainda n\xe3o h\xe1 despesas nesta categoria.",C.kH,null)
D.bKB=new A.S(C.fZ,D.aEJ,null)
D.ca_=new A.F("A despesa precisa de um t\xedtulo",null,C.l6,null,null,null,null,null,null,null)
D.bLd=new A.S(T.NJ,D.ca_,null)
D.bLf=new A.S(P.uQ,C.f4,null)
D.bYk=new A.vY(!1,6,!0,null)
D.c4c=new A.O(!0,C.x,null,null,null,null,14,C.d0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c6n=new A.O(!0,null,null,null,null,null,null,C.d0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aaB=new A.O(!0,C.x,null,null,null,null,40,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8e=new A.F("Indica um valor v\xe1lido",null,C.l6,null,null,null,null,null,null,null)
D.c8y=new A.F("Nova despesa",null,C.b3,null,null,null,null,null,null,null)
D.c9_=new A.F("\u20ac",null,D.aaB,null,null,null,null,null,null,null)
D.c9B=new A.F("VALOR",null,C.aG,null,null,null,null,null,null,null)
D.ce4=new A.F("Fica s\xf3 no or\xe7amento: os pagamentos que juntas \xe0 m\xe3o fazem-se fora da app.",null,C.bP,null,null,null,null,null,null,null)
D.J7=new B.aca(0,"all")
D.abR=new B.aca(1,"paid")
D.abS=new B.aca(2,"pending")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dYe","d1J",()=>C.bG.$1$1(new B.cHe(),y.m))
x($,"dZ4","amt",()=>A.n3(B.dKK(),null,!1,null,null,y.h,y.g))})()};
(a=>{a["knLBd+8+VgKCX/cIy0WGOkZVP9Y="]=a.current})($__dart_deferred_initializers__);