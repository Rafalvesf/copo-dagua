((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,M,N,O,P,E,Q,R,F,S,G,I,T,H,U,B={cHx:function cHx(){},cHt:function cHt(){},cHu:function cHu(){},cHv:function cHv(){},cHw:function cHw(){},
dKn(d,e){var x,w,v,u=A.a([],y.D)
for(x=d.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v)u.push(new B.DI(x[v]))
return new B.b4B(d.b,u)},
DI:function DI(d){this.a=d},
b4B:function b4B(d,e){this.a=d
this.b=e},
b4C:function b4C(){},
d_c(d){var x="category",w="due_date",v=J.a6(d),u=A.a_(v.h(d,"id")),t=A.a_(v.h(d,"wedding_id")),s=A.a_(v.h(d,"title")),r=B.dGz(B.dfa(A.x(v.h(d,x)))),q=B.dfa(A.x(v.h(d,x))),p=A.ds(v.h(d,"amount")),o=v.h(d,w)==null?null:A.d9(A.a_(v.h(d,w)))
v=A.dT(v.h(d,"paid"))
return new G.i6(u,t,s,r,q,p,o,v===!0)},
dfa(d){var x
A:{if(d==null||""===d){x=null
break A}if("music"===d){x="music_dj"
break A}if("decoration"===d){x="flowers_decor"
break A}x=d
break A}return x},
dGz(d){var x
A:{if("venue"===d){x=E.y0
break A}if("catering"===d){x=E.xX
break A}if("photography"===d){x=E.xY
break A}if("music_dj"===d||"bands_musicians"===d){x=E.xZ
break A}if("flowers_decor"===d){x=E.y_
break A}x=null
break A}return x},
drZ(){return new B.DS()},
zS:function zS(d,e){this.a=d
this.b=e},
b6f:function b6f(){},
b6g:function b6g(){},
DS:function DS(){this.b=this.x=null},
b6c:function b6c(){},
b6d:function b6d(d,e){this.a=d
this.b=e},
b6e:function b6e(d){this.a=d},
CC(d){var x=0,w=A.n(y.e),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$CC=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(F.ali(),$async$CC)
case 3:u=$.P()
t=u.b
t===$&&A.b()
x=4
return A.d(t.R("events").al(0,"partner_name_1, partner_name_2").V("id",d).c8(),$async$CC)
case 4:s=f
x=5
return A.d(u.b.R("bookings").al(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").V("wedding_id",d).cK(0,"event_date",!1),$async$CC)
case 5:r=f
u=A.a([],y.s)
for(t=J.an(r);t.q();)u.push(A.a_(J.i(t.gD(t),"id")))
x=u.length===0?6:8
break
case 6:q=A.a([],y.Y)
x=7
break
case 8:t=$.P().b
t===$&&A.b()
x=9
return A.d(t.R("payments").al(0,"booking_id, type, status, amount, paid_at, due_at, provider").dE("booking_id",u).tx(0,"created_at"),$async$CC)
case 9:q=f
case 7:u=$.P()
t=u.b
t===$&&A.b()
x=10
return A.d(t.R("expenses").al(0,"title, category, amount, due_date, paid").V("wedding_id",d).tx(0,"due_date"),$async$CC)
case 10:p=f
x=11
return A.d(u.b.R("budget_categories").al(0,"name, amount").V("wedding_id",d).tx(0,"position"),$async$CC)
case 11:o=f
x=12
return A.d(u.b.R("budgets").al(0,"total").V("wedding_id",d).c8(),$async$CC)
case 12:n=f
m=F.cZZ(F.cEn(s),"Gastos e parceiros",r,q,!1)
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
else{g=A.cV(A.p(g))
g=g==null?null:g.dH()}u.push(new B.MD(j,i,h,g,J.o(k.h(l,"paid"),!0)))}t=A.a([],y.E)
for(l=J.an(o);l.q();){k=l.gD(l)
j=J.a6(k)
i=j.h(k,"name")
i=J.cy(i==null?"":i)
k=j.h(k,"amount")
if(!(typeof k=="number")){k=A.f3(A.p(k))
if(k==null)k=0}t.push(new B.a8g(i,k))}l=n==null?null:F.d_w(J.i(n,"total"))
v=new F.lU(m.a,m.b,m.c,m.d,u,t,l)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$CC,w)},
MD:function MD(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a8g:function a8g(d,e){this.a=d
this.b=e},
dpj(){return new B.Db(null)},
aUV(d,e,f){var x=0,w=A.n(y.I),v,u,t
var $async$aUV=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:u=f===0?"":C.k.a9(f,0)
x=3
return A.d(A.hf(!0,new B.cDM(e,new A.aI(new A.bG(u,C.aG,C.az),$.ab())),d,y.i),$async$aUV)
case 3:t=h
if(t==null||t<0){v=null
x=1
break}v=t
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aUV,w)},
alb(d,e,f,g){return B.dGm(d,e,f,g)},
dGm(d,e,f,g){var x=0,w=A.n(y.H),v,u=2,t=[],s,r,q
var $async$alb=A.j(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:x=3
return A.d(B.aUV(d,"Teto para "+f,g),$async$alb)
case 3:r=i
if(r==null){x=1
break}u=5
x=8
return A.d(e.a0(0,$.CN().gb2(),y.x).OB(f,r),$async$alb)
case 8:u=2
x=7
break
case 5:u=4
q=t.pop()
if(d.e!=null)d.O(y.q).f.a4(H.HZ)
x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$alb,w)},
ddb(d){var x=A.V(d,y._)
C.e.cA(x,new B.cDW())
return x},
ddF(d){var x=C.f.aO(C.j.k(A.aw(d)),2,"0"),w=C.f.aO(C.j.k(A.ao(d)),2,"0"),v=A.az(d)===A.az(new A.aa(Date.now(),0,!1))?"":"/"+A.az(d)
return x+"/"+w+v},
cZm(d){var x,w,v,u
if(d===C.k.hB(d))x=C.k.a9(d,0)
else{w=C.k.a9(d,2)
x=A.aY(w,".",",")}v=x.split(",")
u=A.CJ(v[0],A.aU("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bIy(),null)
return(v.length>1?u+","+v[1]:u)+" \u20ac"},
dd_(d){var x=C.f.u(d," \xb7 ")?" \xb7 ":", ",w=C.f.cF(d,x)
return w<0?d:C.f.bC(d,w+x.length)},
ace:function ace(d,e){this.a=d
this.b=e},
Db:function Db(d){this.a=d},
acf:function acf(d){var _=this
_.w=d
_.y=_.x=!1
_.d=$
_.c=_.a=null},
bLK:function bLK(d){this.a=d},
bLL:function bLL(d){this.a=d},
bM1:function bM1(d){this.a=d},
bM0:function bM0(){},
bLG:function bLG(){},
bLI:function bLI(){},
bLJ:function bLJ(){},
bLH:function bLH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bLQ:function bLQ(){},
bLR:function bLR(d){this.a=d},
bM_:function bM_(d){this.a=d},
bLS:function bLS(){},
bLT:function bLT(){},
bLU:function bLU(d,e){this.a=d
this.b=e},
bLV:function bLV(d){this.a=d},
bLP:function bLP(d){this.a=d},
bLW:function bLW(d){this.a=d},
bLO:function bLO(d){this.a=d},
bLX:function bLX(d){this.a=d},
bLN:function bLN(d){this.a=d},
bLY:function bLY(d){this.a=d},
bLM:function bLM(d){this.a=d},
bLZ:function bLZ(d){this.a=d},
cDM:function cDM(d,e){this.a=d
this.b=e},
cDK:function cDK(d){this.a=d},
cDL:function cDL(d,e){this.a=d
this.b=e},
cDW:function cDW(){},
aQv:function aQv(d,e,f){this.c=d
this.d=e
this.a=f},
aEs:function aEs(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aEt:function aEt(d,e){this.e=d
this.a=e},
bOb:function bOb(){},
bOd:function bOd(d,e){this.a=d
this.b=e},
bOe:function bOe(d){this.a=d},
bOc:function bOc(d,e,f){this.a=d
this.b=e
this.c=f},
aE_:function aE_(d,e){this.c=d
this.a=e},
bL5:function bL5(d){this.a=d},
bL4:function bL4(d){this.a=d},
aH6:function aH6(d,e,f,g){var _=this
_.e=d
_.f=e
_.r=f
_.a=g},
bY9:function bY9(d,e){this.a=d
this.b=e},
bY5:function bY5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bY6:function bY6(d){this.a=d},
bY7:function bY7(d,e){this.a=d
this.b=e},
bY8:function bY8(d,e){this.a=d
this.b=e},
Y0:function Y0(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aD5:function aD5(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Oa:function Oa(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
abU:function abU(d,e){var _=this
_.d=d
_.e=e
_.r=_.f=null
_.x=_.w=!1
_.c=_.a=null},
bIL:function bIL(d){this.a=d},
bIK:function bIK(){},
bIM:function bIM(d){this.a=d},
bIJ:function bIJ(){},
bIy:function bIy(){},
bIz:function bIz(d){this.a=d},
bII:function bII(){},
bIE:function bIE(d){this.a=d},
bID:function bID(d,e){this.a=d
this.b=e},
bIF:function bIF(d){this.a=d},
bIC:function bIC(d){this.a=d},
bIG:function bIG(d){this.a=d},
bIB:function bIB(d){this.a=d},
bIH:function bIH(d,e){this.a=d
this.b=e},
bIA:function bIA(d,e){this.a=d
this.b=e},
XE:function XE(d,e){this.e=d
this.a=e},
bOf:function bOf(d){this.a=d},
bOg:function bOg(d){this.a=d},
bOh:function bOh(){},
bOi:function bOi(){},
bOj:function bOj(d){this.a=d},
bOk:function bOk(d,e,f){this.a=d
this.b=e
this.c=f},
bOl:function bOl(d,e){this.a=d
this.b=e},
aiz:function aiz(d,e,f){this.c=d
this.d=e
this.a=f},
aDa:function aDa(d,e,f){this.e=d
this.f=e
this.a=f},
bJH:function bJH(){},
bJN:function bJN(d){this.a=d},
bJK:function bJK(){},
bJJ:function bJJ(d){this.a=d},
bJA:function bJA(d){this.a=d},
bJI:function bJI(d,e,f){this.a=d
this.b=e
this.c=f},
bJL:function bJL(d){this.a=d},
bJy:function bJy(d){this.a=d},
bJz:function bJz(){},
bJM:function bJM(d,e){this.a=d
this.b=e},
bJF:function bJF(d){this.a=d},
bJG:function bJG(d){this.a=d},
bJB:function bJB(){},
bJC:function bJC(d){this.a=d},
bJD:function bJD(d){this.a=d},
bJE:function bJE(d,e){this.a=d
this.b=e},
ao_:function ao_(d,e){this.c=d
this.a=e},
aZA:function aZA(d){this.a=d},
bte(d,e){return d},
a82:function a82(d,e,f,g,h){var _=this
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
dik(d){var x
switch(d){case E.y0:x=D.bD8
break
case E.xX:x=D.bys
break
case E.xY:x=D.bBX
break
case E.xZ:x=D.bBp
break
case E.y_:x=D.bzW
break
default:x=C.a9
break}return x}},D,K
J=c[1]
A=c[0]
C=c[2]
L=c[215]
M=c[204]
N=c[184]
O=c[218]
P=c[220]
E=c[221]
Q=c[170]
R=c[217]
F=c[134]
S=c[164]
G=c[77]
I=c[216]
T=c[219]
H=c[214]
U=c[78]
B=a.updateHolder(c[53],B)
D=c[213]
K=c[72]
B.DI.prototype={
gaq(d){return this.a.a}}
B.b4B.prototype={
gq5(){return C.e.cR(this.b,0,new B.b4C())},
gaBR(){var x=this.a
return x===0?0:C.k.ah(this.gq5()/x,0,1)}}
B.zS.prototype={
gbzP(){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.V(new A.a7(x,new B.b6f(),w),w.i("A.E"))
return x},
gbA9(d){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.V(new A.a7(x,new B.b6g(),w),w.i("A.E"))
return x},
ax0(d,e){var x=e==null?this.a:e
return new B.zS(x,d==null?this.b:d)},
il(d){return this.ax0(null,d)},
awJ(d){return this.ax0(d,null)}}
B.DS.prototype={
d0(){var x=y.T,w=this.x=A.eV(this).G(A.cB($.cq(),new B.b6c(),y.v,x),x)
if(w!=null)A.jI(new B.b6d(this,w),y.H)
return D.aA8},
bY(d,e){return this.bxe(0,e)},
bxe(d,e){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$bY=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sZ(0,v.gZ(0).il(!0))
u=$.P().b
u===$&&A.b()
t=B
s=!1
r=J
x=2
return A.d(u.R("expenses").ct(0).V("wedding_id",e).cK(0,"created_at",!0),$async$bY)
case 2:v.sZ(0,new t.zS(s,r.dl(g,B.dLe(),y._).bv(0)))
return A.l(null,w)}})
return A.m($async$bY,w)},
Vy(d){return this.bn9(d)},
bn9(d){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$Vy=A.j(function(e,f){if(e===1)return A.k(f,w)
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
return A.d(r.dc(0,u).ct(0).e7(0),$async$Vy)
case 2:s=f
r=v.gZ(0)
u=A.V(v.gZ(0).b,y._)
u.push(B.d_c(s))
v.sZ(0,r.awJ(u))
return A.l(null,w)}})
return A.m($async$Vy,w)},
Oy(d){return this.bCI(d)},
bCI(d){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p,o,n,m,l
var $async$Oy=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=C.e.lb(v.gZ(0).b,new B.b6e(d))
m=$.P().b
m===$&&A.b()
u=y.z
l=B
x=2
return A.d(m.R("expenses").bg(0,A.S(["paid",!n.w,"updated_at",new A.aa(Date.now(),0,!1).cP()],u,u)).V("id",d).ct(0).e7(0),$async$Oy)
case 2:t=l.d_c(f)
u=v.gZ(0)
m=A.a([],y.r)
for(s=v.gZ(0).b,r=s.length,q=t.a,p=0;p<s.length;s.length===r||(0,A.I)(s),++p){o=s[p]
if(o.a===q)m.push(t)
else m.push(o)}v.sZ(0,u.awJ(m))
return A.l(null,w)}})
return A.m($async$Oy,w)}}
B.MD.prototype={}
B.a8g.prototype={
gaq(d){return this.a}}
B.ace.prototype={
I(){return"_BudgetFilter."+this.b}}
B.Db.prototype={
P(){return new B.acf(D.Ja)}}
B.acf.prototype={
TG(d){return this.bcY(d)},
bcY(d){var x=0,w=A.n(y.H),v,u=this,t,s,r
var $async$TG=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(d==null){u.p(new B.bLK(u))
x=1
break}u.p(new B.bLL(u))
t=u.gS()
s=$.cq()
r=t.a0(0,s,y.v).b
x=d!==(r==null?null:r.a)?3:4
break
case 3:x=5
return A.d(t.a0(0,s.gb2(),y.Z).al(0,d),$async$TG)
case 5:case 4:case 1:return A.l(v,w)}})
return A.m($async$TG,w)},
ae(){this.ar()
A.jI(new B.bM1(this),y.H)},
Q9(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$Q9=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:o=u.gS()
n=$.amu()
m=y.h
l=o.a0(0,n.gb2(),m).x
if(l==null){x=1
break}t=o.a0(0,$.CN(),y.b).b
s=t==null?null:t.b
r=C.e.cR(o.a0(0,n,y.g).b,0,new B.bLG())
t=o.a0(0,$.cq(),y.v).b
q=t==null?null:t.gcO()
t=u.c
t.toString
x=3
return A.d(A.bP(null,new B.bLH(q,s,new B.bLI(),r),!1,t,!0,!0,null,y.B),$async$Q9)
case 3:p=e
if(p==null){x=1
break}o=o.a0(0,n.gb2(),m)
n=p.a
m=p.b
t=p.c
o.Vy(new G.i6("",l,n,null,p.d,m,t,p.e))
case 1:return A.l(v,w)}})
return A.m($async$Q9,w)},
t(a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="pagamento",a0="pagamentos",a1=f.gS(),a2=a1.G($.CN(),y.b),a3=a1.G($.I5(),y.d),a4=a1.G($.amu(),y.g),a5=a2.b,a6=a5==null?e:B.dKn(a5,a3.b)
a5=A.iP(a1.G($.iA(),y.u),y.R)
x=a5==null?e:a5.b.a
if(x==null)x=C.j3
a5=y.T
w=a1.G(A.cB($.cq(),new B.bLQ(),y.v,a5),a5)
if(f.y){a1=f.gapw()
return A.cN(e,C.cR,A.nO(C.f2,40,A.a([C.fF,D.aHK,K.cWM(a1,e),new B.aDa(x,a1,e)],y.p),e,!0,!1),!0,e)}v=J.dP(x,new B.bLR(w))
a1=a1.G($.uE(),y.l)
u=a1.gv(a1)
t=new B.bM_(u==null?C.fg:u)
a1=y._
a5=A.V(a4.gbzP(),a1)
for(s=v.a,r=J.c9(s),q=r.gW(s),p=v.b,o=v.$ti.i("fF<1>"),n=new A.fF(q,p,o);n.q();){m=q.gD(q)
l=m.CW
if(l>0)a5.push(new G.i6("booking:"+m.a+":paid",m.b,"Pago, "+m.c,e,e,t.$2(l,m.w),e,!0))}q=A.V(a4.gbA9(0),a1)
for(s=r.gW(s),o=new A.fF(s,p,o),p=y.r;o.q();){r=s.gD(s)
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
n.push(new G.i6("booking:"+l+":pay:"+m,k,"Restante, "+j,e,e,t.$2(i,r.w),r.ay,!1))}C.e.n(q,n)}switch(f.w.a){case 0:a1=A.V(B.ddb(q),a1)
C.e.n(a1,a5)
break
case 1:a1=a5
break
case 2:a1=B.ddb(q)
break
default:a1=e}h=C.e.cR(q,0,new B.bLS())
s=a6==null
if(s)g=D.bzv
else{r=a6.b
p=A.a8(r).i("a7<1>")
g=A.V(new A.a7(r,new B.bLT(),p),p.i("A.E"))}if(s)a1=D.bYh
else{s=f.gaRz()
r=y.p
p=A.a([new A.pu(A.a([new A.qM(s,"Nova despesa",e)],r),e),D.aHQ,K.cWM(f.gapw(),w),new B.aQv(a6,new B.bLU(f,a6),e)],r)
if(a6.a>0||a5.length!==0||q.length!==0){o=A.aL(a6.gq5(),!1)
n=a5.length
m=n===1?d:a0
l=A.aL(h,!1)
k=q.length
j=k===1?d:a0
p.push(new A.c1("N\xfameros",e,A.a([new A.E5(A.a([new A.ld("Gasto",o,""+n+" "+m,e),new A.ld("Por pagar",l,""+k+" "+j,e)],y.Q),e)],r),16,e))}o=A.a([],r)
n=a5.length
if(n!==0||q.length!==0){m=q.length
l=f.w
C.e.n(o,A.a([new N.md(A.a([new A.es("Todos",l===D.Ja,n+m,new B.bLV(f),e),new A.es("Pendentes",l===D.abR,m,new B.bLW(f),e),new A.es("Pagos",l===D.abQ,n,new B.bLX(f),e)],y.F),4,!0,e),C.av],r))}o.push(new B.aH6(a1,s,a5.length===0&&q.length===0,e))
p.push(new A.c1("Pagamentos",e,o,16,e))
a1=A.a([new A.fL(g.length===0?"Aparecem sozinhas quando reservares parceiros ou juntares despesas.":"Aparecem sozinhas com as reservas e as despesas. Toca numa para lhe p\xf4r um teto.",0,e)],r)
if(g.length!==0)a1.push(new B.aEs(g,f.x,new B.bLY(f),e))
p.push(new A.c1("Categorias",e,a1,16,e))
p.push(new A.c1("Exportar",e,A.a([new F.DT("Gastos e parceiros",!1,new B.bLZ(f),e)],r),16,e))
a1=A.nO(C.f2,40,p,e,!0,!1)}return A.cN(e,C.cR,a1,!0,e)},
Ip(d){return this.aYA(d)},
aYA(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Ip=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.c
p.toString
x=3
return A.d(B.aUV(p,d===0?"Teto do or\xe7amento":"Mudar o teto",d),$async$Ip)
case 3:r=f
if(r==null){x=1
break}u=5
x=8
return A.d(s.gS().a0(0,$.CN().gb2(),y.x).a_f(r),$async$Ip)
case 8:u=2
x=7
break
case 5:u=4
o=t.pop()
p=s.c
if(p!=null)p.O(y.q).f.a4(H.HZ)
x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Ip,w)}}
B.aQv.prototype={
t(d){var x,w,v,u,t=this.c,s=t.a
if(s<=0){t=t.gq5()>0?"Gastos "+A.aL(t.gq5(),!1)+", diz quanto querem gastar":"Diz quanto querem gastar e v\xeas quanto falta."
return A.vj(new A.h6("Definir o teto",this.d,!1,null),t,"Teto do or\xe7amento",C.hN,0,"por definir","\u2014")}x=C.k.aP(t.gaBR()*100)
w=s-t.gq5()<0?"Acima do teto":"Ainda tens"
v=A.aL(Math.abs(s-t.gq5()),!1)
s=A.aL(s,!1)
u=t.gaBR()
return A.aM(A.vj(H.a1O,"Gastos "+A.aL(t.gq5(),!1)+", "+x+"% do teto",w,C.hN,u,"de "+s,v),this.d,"Mudar o teto do or\xe7amento")}}
B.aEs.prototype={
t(d){var x,w,v=this,u=v.d,t=u||v.c.length<=5,s=v.c,r=t?s:A.dp(s,0,A.el(5,"count",y.S),A.a8(s).c).bv(0),q=y.p,p=A.a([],q)
for(x=r.length,w=0;w<r.length;r.length===x||(0,A.I)(r),++w)p.push(new B.aEt(r[w],null))
q=A.a([A.eQ(p,0)],q)
p=s.length
if(p>5){u=u?"Ver menos":"Ver todas ("+p+")"
q.push(new A.h6(u,v.e,!0,null))}return A.w(q,C.E,C.h,C.l)}}
B.aEt.prototype={
b9(d,e){var x,w,v,u,t,s,r,q,p=null,o=this.e.a,n=o.d,m=y.T,l=e.G(A.cB($.cq(),new B.bOb(),y.v,m),m)
if(l==null)x=C.r9
else{m=e.G($.d27().$1(l),y.y)
m=m.gv(m)
x=m==null?C.r9:m}m=A.a([],y.s)
for(w=B.dik(o.c),v=w.length,u=J.a6(x),t=0;t<v;++t){s=u.h(x,w[t])
if(s!=null)C.e.n(m,s)}w=n===0
r=w?0:o.b/n
v=new B.bOd(this,d)
if(w)return A.k1(!1,!1,p,v,A.aL(o.b,!1)+" gastos, sem teto",o.a,new A.ma("P\xf4r teto",new B.bOc(this,d,e),!0,p))
w=A.aL(o.b,!1)
u=A.aL(n,!1)
s=y.p
q=A.a([A.aG(new A.a4B(r,6,p),p,92)],s)
if(m.length!==0)C.e.n(q,A.a([C.aC,new B.ao_(m,p)],s))
return A.k1(!1,!1,p,v,w+" de "+u,o.a,A.w(q,C.dW,C.h,C.J))}}
B.aE_.prototype={
t(d){var x,w,v=null,u=$.ay,t=$.fd.c3(0.55),s=A.a5(18),r=A.a5(12),q=this.c,p=q.e
r=A.hV(r,A.aG(p==null?A.jZ(A.aZ(C.iV,u,v,v,v),C.t,!0):A.oo(p,144,new B.bL4(u),!1,C.bs,A.wy(),!1,v,v,v),48,48),C.bi)
p=A.h(q.b,1,C.Y,v,v,D.c48,v,v)
x=A.aZ(C.hb,u,v,v,14)
w=q.d
q=w>0?q.gPH()+", "+A.aL(w,!1):q.gPH()
w=y.p
return new A.Q(C.e6,A.aM(A.z(v,A.L(A.a([r,C.aj,A.a2(A.w(A.a([p,C.jh,A.L(A.a([x,C.dN,new A.da(1,C.b7,A.h(q,1,C.Y,v,v,A.aH(v,v,u,v,v,v,v,v,v,v,v,13,v,v,C.bn,v,v,!0,v,v,v,v,v,v,v,v),v,v),v)],w),C.u,C.h,C.l,0,v)],w),C.G,C.h,C.l),1),A.aZ(C.fD,u,v,v,v)],w),C.u,C.h,C.l,0,v),C.r,v,v,new A.R(t,v,v,s,v,v,C.z),v,v,v,C.eB,v,v,v),new B.bL5(d),v),v)}}
B.aH6.prototype={
b9(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.e
if(h.length===0)return this.r?A.JX(A.a([new A.h6("+ Nova despesa",this.f,!0,i)],y.p),C.eV,"Aparecem aqui os das reservas e os que juntares \xe0 m\xe3o.","Ainda sem pagamentos"):D.aBv
x=new B.bY9(e,d)
w=y.p
v=A.a([],w)
for(u=h.length,t=0;t<h.length;h.length===u||(0,A.I)(h),++t){s=h[t]
r=s.a
q=C.f.cF(r,":pay:")
r=C.f.b1(r,"booking:")
if(r&&!s.w&&q>0){r=s.c
p=B.dd_(r)
o=B.dd_(r)
n=A.rF(r," \xb7 ",0)?C.f.cF(r," \xb7 "):C.f.cF(r,", ")
r=n<0?r:C.f.ab(r,0,n)
m=A.aL(s.f,!1)
l=s.r
k=l==null?"":", at\xe9 "+B.ddF(l)
v.push(new A.td(new A.ci(p,44,i,!1,!0,i),o,r+" "+m+k,"Pagar",new B.bY5(d,e,s,q),A.I_(l)===C.f9,i))
continue}p=r?new B.bY6(d):new B.bY7(x,s)
v.push(new B.Y0(s,p,r||s.w?i:new B.bY8(x,s),i))}h=A.a([],w)
for(j=0;j<v.length;++j){u=A.a([],w)
if(j>0&&v[j] instanceof B.Y0&&v[j-1] instanceof B.Y0)u.push(C.i7)
u.push(v[j])
C.e.n(h,u)}h.push(D.aBb)
return A.w(h,C.E,C.h,C.l)}}
B.Y0.prototype={
t(d){var x=this.c,w=x.r,v=A.a([A.aL(x.f,!1)],y.s),u=x.w
if(!u&&w!=null)v.push("at\xe9 "+B.ddF(w))
v=C.e.a2(v,", ")
if(u)u=D.aHv
else{u=this.e
u=u!=null?new A.ma("Marcar pago",u,!0,null):D.aHC}return A.k1(!1,!1,null,this.d,v,x.c,u)}}
B.aD5.prototype={}
B.Oa.prototype={
P(){var x=$.ab()
return new B.abU(new A.aI(C.ap,x),new A.aI(C.ap,x))}}
B.abU.prototype={
ae(){var x=this
x.ar()
x.d.am(0,new B.bIL(x))
x.e.am(0,new B.bIM(x))},
m(){var x=this.d,w=$.ab()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a7()},
gahI(){var x=C.f.B(this.e.a.a)
x=A.aY(x," ","")
return A.f3(A.aY(x,",","."))},
aSM(){var x,w,v,u,t=this,s=t.gahI()
t.p(new B.bIz(t))
x=C.f.B(t.d.a.a)
if(x.length===0||s==null||s<=0)return
w=t.c
w.toString
w=A.ap(w,!1)
v=t.w
u=v?null:t.f
w.ao(new B.aD5(x,s,u,t.r,v))},
asf(d,e,f,g,h){var x=null,w=h?C.fV:x,v=y.p,u=A.a2(A.w(A.a([A.h(d,x,x,x,x,C.a6,x,x),C.aQ,A.h(e,x,x,x,x,C.L,x,x)],v),C.G,C.h,C.l),1),t=f?C.a4:x,s=f?x:A.aV(L.kz,1.5),r=f?C.o1:x
return A.bk(x,!0,x,A.d4(C.bA,A.z(x,A.L(A.a([u,A.z(x,r,C.r,x,x,new A.R(t,x,s,x,x,x,C.ar),x,24,x,x,x,x,24)],v),C.u,C.h,C.l,0,x),C.r,x,C.cK,new A.R(x,x,w,x,x,x,C.z),x,x,x,C.h3,x,x,x),C.a1,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,!1,C.b_),!1,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,C.a5,x)},
bjt(d,e,f,g){return this.asf(d,e,f,g,!0)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.gahI()
if(i==null)i=0
x=k.a
w=x.d
v=w==null?j:w-x.e-i
x=k.d
u=C.f.B(x.a.a).length!==0&&i>0
w=new B.bII()
t=y.w
s=A.aS(d,j,t).w
r=y.p
q=A.a([D.c8s],r)
q.push(A.h(k.a.c,j,j,j,j,C.L,j,j))
q=A.L(A.a([A.a2(A.w(q,C.G,C.h,C.l),1),C.aa],r),C.u,C.h,C.l,0,j)
p=A.a5(22)
o=A.aV(C.y,1.5)
n=A.a([D.c9v,A.L(A.a([new B.atv(A.cs(j,C.a9,!1,j,!0,C.x,j,A.cv(),k.e,j,j,j,j,j,2,D.aFA,C.a1,!0,j,!0,j,!1,j,C.aD,j,j,j,j,C.hq,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.al,j,j,j,j,j,j,j,j,j,j,j,D.aaA,!0,C.dQ,j,C.b3,j,j,j,j),j),C.bg,D.c8U],r),C.ex,C.bW,C.l,0,C.aM)],r)
if(v!=null){m=v>=0
l=m?"Ainda tens "+B.cZm(v)+" no teto":"Passa o teto em "+B.cZm(-v)
n.push(A.h(l,j,j,j,j,A.aH(j,j,m?C.X:C.bV,j,j,j,j,j,j,j,j,13,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j))}if(k.x&&i<=0)n.push(D.c88)
p=A.z(j,A.w(n,C.u,C.h,C.l),C.r,j,j,new A.R(C.t,j,o,p,j,j,C.z),j,j,j,C.bw,j,j,j)
o=A.h("O QU\xca",j,j,j,j,C.aH,j,j)
n=A.a5(26)
m=k.x&&C.f.B(x.a.a).length===0?A.aV(C.bV,1.5):j
n=A.a([p,C.a0,new A.Q(C.e6,o,j),A.z(C.bl,A.cs(j,C.a9,!1,j,!0,C.x,j,A.cv(),x,j,j,j,j,j,2,D.aFd,C.a1,!0,j,!0,j,!1,j,C.aD,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.al,j,j,j,j,j,j,j,j,j,j,j,C.eb,!0,C.ay,j,C.fR,j,j,j,j),C.r,j,j,new A.R(C.an,j,m,n,j,j,C.z),j,52,j,C.fe,j,j,j)],r)
if(k.x&&C.f.B(x.a.a).length===0)n.push(D.bLs)
n.push(C.a0)
n.push(new U.a1L(k.r,new B.bIE(k),j))
n.push(C.a0)
n.push(new A.Q(C.e6,A.h("ESTADO",j,j,j,j,C.aH,j,j),j))
x=A.a5(22)
p=k.w
o=!p
o=A.a([k.bjt("Por pagar","Fica em \xabPor pagar\xbb at\xe9 marcares como pago.",o,new B.bIF(k)),k.asf("J\xe1 est\xe1 pago","Conta logo no \xabGasto\xbb.",p,new B.bIG(k),o)],r)
if(!k.w){p=k.f
if(p==null)w="Opcional"
else{p=A.p(w.$1(A.aw(p)))
m=k.f
m.toString
m=A.p(w.$1(A.ao(m)))
w=k.f
w.toString
w=p+"/"+m+"/"+A.az(w)}o.push(A.bk(j,!0,j,A.d4(C.bA,A.aG(A.L(A.a([D.azR,A.h(w,j,j,j,j,C.c1,j,j),C.dN,C.ii],r),C.u,C.h,C.l,0,j),56,j),C.a1,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new B.bIH(k,d),j,j,j,j,j,j,!1,C.b_),!1,j,j,j,!1,j,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,C.a5,j))}n.push(A.z(j,A.w(o,C.u,C.h,C.l),C.r,j,j,new A.R(C.an,j,j,x,j,j,C.z),j,j,j,C.cM,j,j,j))
n.push(C.a0)
n.push(D.ce2)
x=A.dW(A.w(n,C.E,C.h,C.l),C.x,j,C.dK,j,C.au)
t=A.aS(d,C.b4,t).w
w=A.cc(u?C.a4:C.a4.c3(0.35),j,j,C.t,j,j,C.ac,j,j,C.eK)
return new A.Q(new A.a1(0,0,0,s.f.d),A.w(A.a([new A.Q(C.jP,q,j),new A.da(1,C.b7,x,j),new A.Q(new A.a1(20,16,20,20+t.r.d),A.aG(new A.am(A.bE(A.h(u?"Guardar, "+B.cZm(i):"Guardar",j,j,j,j,j,j,j),k.gaSL(),w),j),52,j),j)],r),C.E,C.h,C.J),j)}}
B.XE.prototype={
b9(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=e.G($.CN(),y.b).b
if(j==null)x=k
else{j=j.c
j=A.f9(new A.a7(j,new B.bOf(l),A.a8(j).i("a7<1>")))
x=j}if(x==null)x=l.e
j=e.G($.amu(),y.g).b
w=A.a8(j).i("a7<1>")
v=A.V(new A.a7(j,new B.bOg(l),w),w.i("A.E"))
C.e.cA(v,new B.bOh())
j=y.T
u=e.G(A.cB($.cq(),new B.bOi(),y.v,j),j)
t=B.dik(l.e.c)
if(u==null)s=I.Fv
else{j=e.G($.aWS().$1(u),y.k)
j=j.gv(j)
if(j==null)j=I.Fv
j=J.dP(j,new B.bOj(t))
s=A.V(j,j.$ti.i("A.E"))}j=A.aS(d,k,y.w).w
w=A.h(x.a,k,k,k,k,A.aA(d).ok.r,k,k)
r=A.a2(new B.aiz("Gasto",A.aL(x.b,!1),k),1)
q=x.d
p=y.p
q=A.a([C.aa,C.a0,w,C.aE,A.L(A.a([r,C.ag,A.a2(A.aM(new B.aiz("Teto, tocar para mudar",q===0?"Definir":A.aL(q,!1),k),new B.bOk(d,e,x),k),1)],p),C.u,C.h,C.l,0,k)],p)
if(s.length!==0){w=A.a([C.bq,A.h("Contratado na app",k,k,k,k,A.aA(d).ok.w,k,k),C.M],p)
for(r=s.length,o=0;o<s.length;s.length===r||(0,A.I)(s),++o)w.push(new B.aE_(s[o],k))
C.e.n(q,w)}q.push(C.bq)
q.push(A.h("Despesas",k,k,k,k,A.aA(d).ok.w,k,k))
q.push(C.M)
w=v.length
if(w===0)q.push(D.bKK)
else for(o=0;o<v.length;v.length===w||(0,A.I)(v),++o){n=v[o]
r=A.h(n.c,k,k,k,k,C.hr,k,k)
m=n.r
m=m==null?k:A.h("At\xe9 "+C.f.aO(C.j.k(A.aw(m)),2,"0")+"/"+C.f.aO(C.j.k(A.ao(m)),2,"0")+"/"+A.az(m),k,k,k,k,k,k,k)
q.push(A.jp(!1,C.Z,k,k,!0,k,k,k,!0,k,k,k,k,k,k,k,!1,k,k,k,k,k,m,k,r,k,A.L(A.a([A.h(A.aL(n.f,!1),k,k,k,k,D.c6i,k,k),C.ab,new Q.Dm(n.w,new B.bOl(e,n),k,$.ay,k,k,!1,k,k,k,k,!1,k,k,!1,k,R.Jc,k)],p),C.u,C.h,C.J,0,k),k))}return A.bF(!0,new A.dZ(new A.aP(0,1/0,0,j.a.b*0.8),A.cX(q,k,M.D0,k,k,!1,!0),k),k,C.Z,!0)}}
B.aiz.prototype={
t(d){var x=null,w=A.a5(16)
return A.z(x,A.w(A.a([A.h(this.c,x,x,x,x,C.bk,x,x),C.av,A.h(this.d,x,x,x,x,O.aao,x,x)],y.p),C.G,C.h,C.l),C.r,x,x,new A.R(C.an,x,x,w,x,x,C.z),x,x,x,C.cW,x,x,x)}}
B.aDa.prototype={
b9(d,e){var x,w=y.t,v=e.G(A.cB($.cq(),new B.bJH(),y.v,w),w),u=e.G($.d26(),y.o)
w=e.G($.uE(),y.l)
x=w.gv(w)
return A.hB(u,new B.bJI(this,new B.bJN(x==null?C.fg:x),v),new B.bJJ(e),new B.bJK(),!1,!0,!1)}}
B.ao_.prototype={
t(d){var x,w,v,u,t,s,r,q,p=null,o=$.ay,n=y.p,m=A.a([],n)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=$.fd
s=new A.b8(999,999)
r=new A.ba(o.c3(0.25),1,C.af,-1)
q=A.aZ(C.hb,o,p,p,13)
t=A.z(p,A.L(A.a([q,C.rR,new A.da(1,C.b7,A.h(u,1,C.Y,p,p,new A.O(!0,o,p,p,p,p,14,C.dt,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p),p),A.aZ(C.fD,o,p,p,16)],n),C.u,C.h,C.J,0,p),C.r,p,D.afE,new A.R(t,p,new A.dA(r,r,r,r),new A.cI(s,s,s,s),p,p,C.z),p,p,p,D.aun,p,p,p)
m.push(new A.k7(new A.oH(p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,"Contratado na app: "+u+". Abrir reservas",p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.a5,p,p,p,p),!1,!1,p,!1,!1,new A.id(t,new B.aZA(d),p,p),p))}return A.eq(C.bm,m,C.r,C.bu,6,6)}}
B.a82.prototype={
saKm(d){return},
saKl(d){return},
cc(d){return this.aX(C.c8,d,this.gc7())},
c0(d){var x=this.U$
if(x==null)return 0
return B.bte(x.aX(C.c8,d,x.gc7()),this.T)},
cb(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aX(C.c8,1/0,w.gc7())
x=w.U$
return B.bte(x.aX(C.dB,d,x.gd1()),w.aC)},
ca(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aX(C.c8,1/0,w.gc7())
x=w.U$
return B.bte(x.aX(C.cV,d,x.gcN()),w.aC)},
HY(d,e){var x=e.a>=e.b?null:B.bte(d.aX(C.c8,e.d,d.gc7()),this.T)
return e.GH(null,x)},
wU(d,e){var x=this.U$
return x==null?new A.af(A.aj(0,d.a,d.b),A.aj(0,d.c,d.d)):e.$2(x,this.HY(x,d))},
dK(d){return this.wU(d,A.ly())},
eN(d,e){var x=this.U$
return x==null?null:x.hk(this.HY(x,d),e)},
cm(){this.fy=this.wU(y.f.a(A.ai.prototype.gaM.call(this)),A.uz())}}
B.atv.prototype={
br(d){var x=null,w=new B.a82(x,x,x,new A.c8(),A.bd(y.j))
w.bq()
w.sbN(x)
return w},
bB(d,e){e.saKm(null)
e.saKl(null)}}
var z=a.updateTypes(["C(i6)","T(T)","T(T,i6)","v(i6,i6)","T(T,DI)","zS()","D<~>(c?)","D<~>()","Oa(N)","C(DI)","D<lU>()","XE(N)","~(i6)","~()","C(nx)","C(rK)","i6(a4<c,@>)","DS()"])
B.cHx.prototype={
$1(d){return this.aFd(d)},
aFd(a1){var x=0,w=A.n(y.m),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$1=A.j(function(a2,a3){if(a2===1)return A.k(a3,w)
for(;;)switch(x){case 0:A.vY(a1)
u=y.t
t=a1.G(A.cB($.cq(),new B.cHt(),y.v,u),u)
u=J.a6(t)
if(u.gY(t)){v=D.bzw
x=1
break}s=A.a([],y.s)
for(r=u.gW(t);r.q();)s.push(r.gD(r).a)
r=$.P()
q=r.b
q===$&&A.b()
p=y.G
o=q.R("budgets").al(0,"wedding_id, total").dE("wedding_id",s).b6(new B.cHu(),p)
n=r.b.R("budget_categories").al(0,"wedding_id, amount").dE("wedding_id",s).b6(new B.cHv(),p)
m=r.b.R("expenses").al(0,"wedding_id, amount, paid").dE("wedding_id",s).b6(new B.cHw(),p)
p=y.N
s=y.i
r=A.E(p,s)
d=q=y.P
a0=J
x=3
return A.d(o,$async$$1)
case 3:d,l=a0.bi(a3,q),k=A.u(l),l=new A.ah(l,l.gA(l),k.i("ah<U.E>")),k=k.i("U.E")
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
case 6:l=d.bi(a3,q),k=A.u(l),l=new A.ah(l,l.gA(l),k.i("ah<U.E>")),k=k.i("U.E")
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
case 9:s=d.bi(a3,q),q=A.u(s),s=new A.ah(s,s.gA(s),q.i("ah<U.E>")),q=q.i("U.E")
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
for(u=u.gW(t);u.q();){q=u.gD(u)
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
$S:1285}
B.cHt.prototype={
$1(d){return d.c},
$S:138}
B.cHu.prototype={
$1(d){return d},
$S:44}
B.cHv.prototype={
$1(d){return d},
$S:44}
B.cHw.prototype={
$1(d){return d},
$S:44}
B.b4C.prototype={
$2(d,e){return d+e.a.b},
$S:z+4}
B.b6f.prototype={
$1(d){return d.w},
$S:z+0}
B.b6g.prototype={
$1(d){return!d.w},
$S:z+0}
B.b6c.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.b6d.prototype={
$0(){return this.a.bY(0,this.b)},
$S:1}
B.b6e.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.bLK.prototype={
$0(){return this.a.y=!0},
$S:0}
B.bLL.prototype={
$0(){return this.a.y=!1},
$S:0}
B.bM1.prototype={
$0(){return this.a.gS().a0(0,$.CN().gb2(),y.x).Zv(0).eh(new B.bM0())},
$S:1}
B.bM0.prototype={
$1(d){},
$S:14}
B.bLG.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bLI.prototype={
$1(d){return A.CJ(C.k.a9(d,0),A.aU("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bLJ(),null)+" \u20ac"},
$S:121}
B.bLJ.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:46}
B.bLH.prototype={
$1(d){var x,w=this,v=A.a([],y.s),u=w.a
if(u!=null)v.push(u)
u=w.b
x=u!=null
if(x&&u>0)v.push("teto de "+A.p(w.c.$1(u)))
v=C.e.a2(v,", ")
u=x&&u>0?u:null
return new B.Oa(v,u,w.d,null)},
$S:z+8}
B.bLQ.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.bLR.prototype={
$1(d){return d.x!==C.e4&&d.b===this.a},
$S:51}
B.bM_.prototype={
$2(d,e){return A.jg(d,this.a.k6(e))},
$1(d){return this.$2(d,null)},
$S:1288}
B.bLS.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bLT.prototype={
$1(d){var x=d.a
return x.b>0||x.d>0},
$S:z+9}
B.bLU.prototype={
$0(){return this.a.Ip(this.b.a)},
$S:0}
B.bLV.prototype={
$0(){var x=this.a
return x.p(new B.bLP(x))},
$S:0}
B.bLP.prototype={
$0(){return this.a.w=D.Ja},
$S:0}
B.bLW.prototype={
$0(){var x=this.a
return x.p(new B.bLO(x))},
$S:0}
B.bLO.prototype={
$0(){return this.a.w=D.abR},
$S:0}
B.bLX.prototype={
$0(){var x=this.a
return x.p(new B.bLN(x))},
$S:0}
B.bLN.prototype={
$0(){return this.a.w=D.abQ},
$S:0}
B.bLY.prototype={
$0(){var x=this.a
return x.p(new B.bLM(x))},
$S:0}
B.bLM.prototype={
$0(){var x=this.a
return x.x=!x.x},
$S:0}
B.bLZ.prototype={
$0(){return B.CC(this.a.gS().a0(0,$.cq(),y.v).b.a)},
$S:z+10}
B.cDM.prototype={
$1(d){var x=null,w=this.b
return new A.f1(A.h(this.a,x,x,x,x,x,x,x),A.cs(x,C.a9,!0,x,!0,C.x,x,A.cv(),w,x,x,x,x,x,2,D.aFO,C.a1,!0,x,!0,x,!1,x,C.aD,x,x,x,x,C.hq,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.al,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.ay,x,C.b3,x,x,x,x),A.a([new A.am(A.cR(C.d0,x,x,new B.cDK(d),x,x),x),new A.am(A.bE(C.dy,new B.cDL(d,w),x),x)],y.p),x)},
$S:19}
B.cDK.prototype={
$0(){return A.ap(this.a,!1).bz()},
$S:0}
B.cDL.prototype={
$0(){var x=A.ap(this.a,!1),w=C.f.B(this.b.a.a)
w=A.aY(w," ","")
return x.ao(A.f3(A.aY(w,",",".")))},
$S:0}
B.cDW.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bq(2100,1,1,0,0)
x=e.r
return w.by(0,x==null?A.bq(2100,1,1,0,0):x)},
$S:z+3}
B.bOb.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.bOd.prototype={
$0(){return A.bP(null,new B.bOe(this.a),!1,this.b,!0,!0,null,y.H)},
$S:0}
B.bOe.prototype={
$1(d){return new B.XE(this.a.e.a,null)},
$S:z+11}
B.bOc.prototype={
$0(){return B.alb(this.b,this.c,this.a.e.a.a,0)},
$S:0}
B.bL5.prototype={
$0(){var x=this.a
A.ap(x,!1).bz()
A.ae(x).ag("/bookings",null,y.X)},
$S:0}
B.bL4.prototype={
$3(d,e,f){return A.jZ(A.aZ(C.iV,this.a,null,null,null),C.t,!0)},
$S:92}
B.bY9.prototype={
$1(d){var x,w,v=null
this.a.a0(0,$.amu().gb2(),y.h).Oy(d.a)
x=this.b.O(y.q).f
w='"'+d.c
x.a4(A.c7(v,v,v,v,v,C.x,v,A.h(d.w?w+'" marcada como por pagar.':w+'" marcada como paga.',v,v,v,v,v,v,v),v,C.U,v,v,v,v,v,v,v,v,v,v))},
$S:z+12}
B.bY5.prototype={
$0(){var x=this
return A.rD(x.a,x.b,C.f.bC(x.c.a,x.d+5),null,null,null)},
$S:0}
B.bY6.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0}
B.bY7.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bY8.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bIL.prototype={
$0(){return this.a.p(new B.bIK())},
$S:0}
B.bIK.prototype={
$0(){},
$S:0}
B.bIM.prototype={
$0(){return this.a.p(new B.bIJ())},
$S:0}
B.bIJ.prototype={
$0(){},
$S:0}
B.bIy.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:46}
B.bIz.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bII.prototype={
$1(d){return C.f.aO(C.j.k(d),2,"0")},
$S:30}
B.bIE.prototype={
$1(d){var x=this.a
return x.p(new B.bID(x,d))},
$S:100}
B.bID.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.bIF.prototype={
$0(){var x=this.a
return x.p(new B.bIC(x))},
$S:0}
B.bIC.prototype={
$0(){return this.a.w=!1},
$S:0}
B.bIG.prototype={
$0(){var x=this.a
return x.p(new B.bIB(x))},
$S:0}
B.bIB.prototype={
$0(){return this.a.w=!0},
$S:0}
B.bIH.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=new A.aa(Date.now(),0,!1)
s=v.a
r=s.f
if(r==null)r=t
x=2
return A.d(S.aW1(v.b,A.bq(A.az(t)-1,1,1,0,0),r,A.bq(A.az(t)+5,12,31,0,0),"Data do pagamento"),$async$$0)
case 2:u=e
if(u!=null&&s.c!=null)s.p(new B.bIA(s,u))
return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
B.bIA.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.bOf.prototype={
$1(d){return d.a===this.a.e.a},
$S:z+14}
B.bOg.prototype={
$1(d){return d.d==this.a.e.c},
$S:z+0}
B.bOh.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bq(2100,1,1,0,0)
x=e.r
return w.by(0,x==null?A.bq(2100,1,1,0,0):x)},
$S:z+3}
B.bOi.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.bOj.prototype={
$1(d){return C.e.u(this.a,d.a)},
$S:z+15}
B.bOk.prototype={
$0(){var x=this.c
return B.alb(this.a,this.b,x.a,x.d)},
$S:0}
B.bOl.prototype={
$1(d){return this.a.a0(0,$.amu().gb2(),y.h).Oy(this.b.a)},
$S:155}
B.bJH.prototype={
$1(d){return d.c},
$S:138}
B.bJN.prototype={
$2(d,e){return A.jg(d,this.a.k6(e))},
$S:42}
B.bJK.prototype={
$0(){return D.bLv},
$S:83}
B.bJJ.prototype={
$2(d,e){return A.JX(A.a([new A.h6("Tentar outra vez",new B.bJA(this.a),!1,null)],y.p),C.eV,"Verifica a liga\xe7\xe3o e tenta outra vez.","N\xe3o foi poss\xedvel carregar")},
$S:1289}
B.bJA.prototype={
$0(){return this.a.ak($.d26())},
$S:0}
B.bJI.prototype={
$1(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="em todos os eventos",g=this.a,f=new B.bJL(g),e=new B.bJM(g,this.b),d=J.c9(a4),a0=d.cR(a4,0,new B.bJB()),a1=d.cR(a4,0,new B.bJC(f)),a2=d.cR(a4,0,new B.bJD(e)),a3=y.N
a3=A.E(a3,a3)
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
u=A.a([new A.E5(A.a([new A.ld("Gasto",A.aL(a1,!1),h,i),new A.ld("Por pagar",A.aL(a2,!1),h,i)],y.Q),i)],v)
d=d.gA(a4)
w=A.a([],v)
for(t=A.e3(a4,0,y.A),r=J.an(t.a),q=t.b,t=new A.bH(r,q,A.u(t).i("bH<1>")),p=y.s;t.q();){o={}
n=t.c
n=n>=0?new A.Y(q+n,r.gD(r)):A.ak(A.bW())
o.a=null
m=n.b
o.a=m
l=A.a([],v)
if(n.a>0)l.push(C.i7)
n=a3.h(0,m.a[0])
n=A.h(n==null?"Evento":n,1,C.Y,i,i,C.a6,i,i)
k=o.a.a[2]
k=A.a([k>0?"Teto "+A.aL(k,!1):"Sem teto"],p)
j=o.a.a
if(j[3]+e.$1(j[0])>0){j=o.a.a
k.push("por pagar "+A.aL(j[3]+e.$1(j[0]),!1))}n=A.w(A.a([n,C.aQ,A.h(C.e.a2(k,", "),i,i,i,i,C.L,i,i)],v),C.G,C.h,C.l)
k=o.a.a
l.push(new A.id(A.z(i,A.L(A.a([new A.bJ(1,C.at,n,i),C.ag,A.h(A.aL(k[1]+f.$1(k[0]),!1),i,i,i,i,C.a6,i,i),C.bg,C.ii],v),C.u,C.h,C.l,0,i),C.r,C.as,C.cK,i,i,i,i,C.cm,i,i,i),new B.bJE(o,g),i,i))
C.e.n(w,l)}return A.w(A.a([x,new A.c1("N\xfameros",i,u,16,i),new A.c1("Por evento ("+d+")",i,w,16,i),D.aBd],v),C.E,C.h,C.l)},
$S:1290}
B.bJL.prototype={
$1(d){return J.dP(this.a.e,new B.bJy(d)).cR(0,0,new B.bJz())},
$S:170}
B.bJy.prototype={
$1(d){return d.b===this.a&&d.x!==C.e4},
$S:51}
B.bJz.prototype={
$2(d,e){return d+e.w},
$S:449}
B.bJM.prototype={
$1(d){return J.dP(this.a.e,new B.bJF(d)).cR(0,0,new B.bJG(this.b))},
$S:170}
B.bJF.prototype={
$1(d){return d.b===this.a&&d.x!==C.e4},
$S:51}
B.bJG.prototype={
$2(d,e){var x,w
if(e.y!=null){x=e.z
if(x==null)x=0
x=this.a.$2(x,e.w)}else x=0
if(e.at!=null){w=e.ax
if(w==null)w=0
w=this.a.$2(w,e.w)}else w=0
return d+x+w},
$S:449}
B.bJB.prototype={
$2(d,e){return d+e.a[2]},
$S:198}
B.bJC.prototype={
$2(d,e){var x=e.a
return d+x[1]+this.a.$1(x[0])},
$S:198}
B.bJD.prototype={
$2(d,e){var x=e.a
return d+x[3]+this.a.$1(x[0])},
$S:198}
B.bJE.prototype={
$0(){return this.b.f.$1(this.a.a.a[0])},
$S:0}
B.aZA.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u,u=a._instance_1u
x(B,"dLe","d_c",16)
w(B,"dLd","drZ",17)
v(B.DS.prototype,"giG","d0",5)
var t
u(t=B.acf.prototype,"gapw","TG",6)
v(t,"gaRz","Q9",7)
v(B.abU.prototype,"gaSL","aSM",13)
u(t=B.a82.prototype,"gcT","cc",1)
u(t,"gc7","c0",1)
u(t,"gd1","cb",1)
u(t,"gcN","ca",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bv,[B.cHx,B.cHt,B.cHu,B.cHv,B.cHw,B.b6f,B.b6g,B.b6c,B.b6e,B.bM0,B.bLI,B.bLJ,B.bLH,B.bLQ,B.bLR,B.bM_,B.bLT,B.cDM,B.bOb,B.bOe,B.bL4,B.bY9,B.bIy,B.bII,B.bIE,B.bOf,B.bOg,B.bOi,B.bOj,B.bOl,B.bJH,B.bJI,B.bJL,B.bJy,B.bJM,B.bJF])
x(A.M,[B.DI,B.b4B,B.zS,B.MD,B.a8g,B.aD5])
x(A.cL,[B.b4C,B.bLG,B.bLS,B.cDW,B.bOh,B.bJN,B.bJJ,B.bJz,B.bJG,B.bJB,B.bJC,B.bJD])
w(B.DS,A.ft)
x(A.bQ,[B.b6d,B.bLK,B.bLL,B.bM1,B.bLU,B.bLV,B.bLP,B.bLW,B.bLO,B.bLX,B.bLN,B.bLY,B.bLM,B.bLZ,B.cDK,B.cDL,B.bOd,B.bOc,B.bL5,B.bY5,B.bY6,B.bY7,B.bY8,B.bIL,B.bIK,B.bIM,B.bIJ,B.bIz,B.bID,B.bIF,B.bIC,B.bIG,B.bIB,B.bIH,B.bIA,B.bOk,B.bJK,B.bJA,B.bJE,B.aZA])
w(B.ace,A.fm)
w(B.Db,A.dN)
w(B.acf,A.dF)
x(A.G,[B.aQv,B.aEs,B.aE_,B.Y0,B.aiz,B.ao_])
x(A.eP,[B.aEt,B.aH6,B.XE,B.aDa])
w(B.Oa,A.H)
w(B.abU,A.Z)
w(B.a82,A.Vq)
w(B.atv,A.ch)})()
A.bC(b.typeUniverse,JSON.parse('{"DS":{"ft":["zS"]},"Oa":{"H":[],"e":[],"f":[]},"XE":{"H":[],"e":[],"f":[]},"Db":{"H":[],"e":[],"f":[]},"acf":{"Z":["Db"]},"aQv":{"G":[],"e":[],"f":[]},"aEs":{"G":[],"e":[],"f":[]},"aEt":{"H":[],"e":[],"f":[]},"aE_":{"G":[],"e":[],"f":[]},"aH6":{"H":[],"e":[],"f":[]},"Y0":{"G":[],"e":[],"f":[]},"abU":{"Z":["Oa"]},"aiz":{"G":[],"e":[],"f":[]},"aDa":{"H":[],"e":[],"f":[]},"ao_":{"G":[],"e":[],"f":[]},"a82":{"ag":[],"cd":["ag"],"ai":[],"f":[],"bw":[]},"atv":{"ch":[],"bu":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{l:x("ax<fq>"),k:x("ax<t<rK>>"),u:x("ax<t<fK>>"),o:x("ax<t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>>"),y:x("ax<a4<c,t<c>>>"),f:x("aP"),x:x("zx"),b:x("uS"),d:x("rP"),j:x("k0"),Z:x("mO"),v:x("ey"),_:x("i6"),h:x("DS"),g:x("zS"),D:x("r<DI>"),r:x("r<i6>"),Q:x("r<ld>"),F:x("r<es>"),Y:x("r<a4<c,@>>"),n:x("r<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),E:x("r<a8g>"),c:x("r<MD>"),s:x("r<c>"),p:x("r<e>"),R:x("t<fK>"),t:x("t<f7>"),G:x("t<a4<c,@>>"),m:x("t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),P:x("a4<c,@>"),w:x("dS"),A:x("+eventId,spentByHand,total,unpaidByHand(c,T,T,T)"),e:x("lU"),N:x("c"),B:x("aD5"),q:x("dr"),i:x("T"),z:x("@"),S:x("v"),X:x("M?"),T:x("c?"),I:x("T?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.afE=new A.aP(0,1/0,32,1/0)
D.aun=new A.a1(8,5,6,5)
D.chy=new A.F("Prazo",null,C.a6,null,null,null,null,null,null,null)
D.azR=new A.bJ(1,C.at,D.chy,null)
D.bzc=x([],y.r)
D.aA8=new B.zS(!1,D.bzc)
D.aBb=new A.fL("Os pagamentos que fazes por fora: \xabMarcar pago\xbb quando pagares.",10,null)
D.aBd=new A.fL("Toca num evento para ver os pagamentos e as categorias dele.",12,null)
D.aBv=new A.fL("Sem pagamentos nesta vista.",8,null)
D.aFd=new A.dG(null,null,null,null,null,null,null,null,null,null,"Ex.: vestido, convites, alian\xe7as",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aR,null,null,C.aR,C.aR,!0,null,null,null,null)
D.aFA=new A.dG(null,null,null,null,null,null,null,null,null,null,"0,00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aR,null,null,C.aR,C.aR,!0,null,null,null,null)
D.aFO=new A.dG(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"\u20ac",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aHv=new A.dV("Pago",C.cP,null)
D.aHC=new A.dV("Por pagar",C.hL,null)
D.aHK=new A.li("Or\xe7amento","Todos os teus eventos",null)
D.aHQ=new A.li("Or\xe7amento",null,null)
D.bys=x(["catering"],y.s)
D.bzv=x([],y.D)
D.bzw=x([],y.n)
D.bzW=x(["flowers_decor"],y.s)
D.bBp=x(["music_dj","bands_musicians"],y.s)
D.bBX=x(["photography"],y.s)
D.bD8=x(["venue"],y.s)
D.aF3=new A.xC("Ainda n\xe3o h\xe1 despesas nesta categoria.",C.lV,null)
D.bKK=new A.Q(C.fA,D.aF3,null)
D.c9T=new A.F("A despesa precisa de um t\xedtulo",null,C.l6,null,null,null,null,null,null,null)
D.bLs=new A.Q(T.NL,D.c9T,null)
D.bLv=new A.Q(P.uW,C.f4,null)
D.bYh=new A.vU(!1,6,!0,null)
D.c48=new A.O(!0,C.y,null,null,null,null,14,C.dt,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c6i=new A.O(!0,null,null,null,null,null,null,C.dt,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aaA=new A.O(!0,C.y,null,null,null,null,40,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c88=new A.F("Indica um valor v\xe1lido",null,C.l6,null,null,null,null,null,null,null)
D.c8s=new A.F("Nova despesa",null,C.b5,null,null,null,null,null,null,null)
D.c8U=new A.F("\u20ac",null,D.aaA,null,null,null,null,null,null,null)
D.c9v=new A.F("VALOR",null,C.aH,null,null,null,null,null,null,null)
D.ce2=new A.F("Fica s\xf3 no or\xe7amento: os pagamentos que juntas \xe0 m\xe3o fazem-se fora da app.",null,C.bO,null,null,null,null,null,null,null)
D.Ja=new B.ace(0,"all")
D.abQ=new B.ace(1,"paid")
D.abR=new B.ace(2,"pending")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dYL","d26",()=>C.bH.$1$1(new B.cHx(),y.m))
x($,"dZA","amu",()=>A.n1(B.dLd(),null,!1,null,null,y.h,y.g))})()};
(a=>{a["ujiGuI3Jz1/S5GXAOzHHvu9UVDI="]=a.current})($__dart_deferred_initializers__);