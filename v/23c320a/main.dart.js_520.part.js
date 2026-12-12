((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,M,N,O,P,E,Q,R,F,S,G,I,T,H,U,B={cHd:function cHd(){},cH9:function cH9(){},cHa:function cHa(){},cHb:function cHb(){},cHc:function cHc(){},
dJT(d,e){var x,w,v,u=A.a([],y.D)
for(x=d.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v)u.push(new B.DF(x[v]))
return new B.b4s(d.b,u)},
DF:function DF(d){this.a=d},
b4s:function b4s(d,e){this.a=d
this.b=e},
b4t:function b4t(){},
cZO(d){var x="category",w="due_date",v=J.a6(d),u=A.a0(v.h(d,"id")),t=A.a0(v.h(d,"wedding_id")),s=A.a0(v.h(d,"title")),r=B.dG4(B.deJ(A.w(v.h(d,x)))),q=B.deJ(A.w(v.h(d,x))),p=A.ds(v.h(d,"amount")),o=v.h(d,w)==null?null:A.d9(A.a0(v.h(d,w)))
v=A.dT(v.h(d,"paid"))
return new G.i5(u,t,s,r,q,p,o,v===!0)},
deJ(d){var x
A:{if(d==null||""===d){x=null
break A}if("music"===d){x="music_dj"
break A}if("decoration"===d){x="flowers_decor"
break A}x=d
break A}return x},
dG4(d){var x
A:{if("venue"===d){x=E.xT
break A}if("catering"===d){x=E.xP
break A}if("photography"===d){x=E.xQ
break A}if("music_dj"===d||"bands_musicians"===d){x=E.xR
break A}if("flowers_decor"===d){x=E.xS
break A}x=null
break A}return x},
drv(){return new B.DP()},
zR:function zR(d,e){this.a=d
this.b=e},
b66:function b66(){},
b67:function b67(){},
DP:function DP(){this.b=this.x=null},
b63:function b63(){},
b64:function b64(d,e){this.a=d
this.b=e},
b65:function b65(d){this.a=d},
Cz(d){var x=0,w=A.n(y.e),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Cz=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(F.ale(),$async$Cz)
case 3:u=$.Q()
t=u.b
t===$&&A.b()
x=4
return A.d(t.R("events").al(0,"partner_name_1, partner_name_2").V("id",d).c8(),$async$Cz)
case 4:s=f
x=5
return A.d(u.b.R("bookings").al(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").V("wedding_id",d).cL(0,"event_date",!1),$async$Cz)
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
return A.d(t.R("payments").al(0,"booking_id, type, status, amount, paid_at, due_at, provider").dE("booking_id",u).tw(0,"created_at"),$async$Cz)
case 9:q=f
case 7:u=$.Q()
t=u.b
t===$&&A.b()
x=10
return A.d(t.R("expenses").al(0,"title, category, amount, due_date, paid").V("wedding_id",d).tw(0,"due_date"),$async$Cz)
case 10:p=f
x=11
return A.d(u.b.R("budget_categories").al(0,"name, amount").V("wedding_id",d).tw(0,"position"),$async$Cz)
case 11:o=f
x=12
return A.d(u.b.R("budgets").al(0,"total").V("wedding_id",d).c8(),$async$Cz)
case 12:n=f
m=F.cZA(F.cE3(s),"Gastos e parceiros",r,q,!1)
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
g=g==null?null:g.dH()}u.push(new B.Mw(j,i,h,g,J.o(k.h(l,"paid"),!0)))}t=A.a([],y.E)
for(l=J.an(o);l.q();){k=l.gE(l)
j=J.a6(k)
i=j.h(k,"name")
i=J.cx(i==null?"":i)
k=j.h(k,"amount")
if(!(typeof k=="number")){k=A.f2(A.p(k))
if(k==null)k=0}t.push(new B.a8d(i,k))}l=n==null?null:F.d_7(J.i(n,"total"))
v=new F.lU(m.a,m.b,m.c,m.d,u,t,l)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Cz,w)},
Mw:function Mw(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a8d:function a8d(d,e){this.a=d
this.b=e},
doQ(){return new B.D8(null)},
aUM(d,e,f){var x=0,w=A.n(y.I),v,u,t
var $async$aUM=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:u=f===0?"":C.k.a9(f,0)
x=3
return A.d(A.hf(!0,new B.cDs(e,new A.aI(new A.bG(u,C.aF,C.ay),$.ab())),d,y.i),$async$aUM)
case 3:t=h
if(t==null||t<0){v=null
x=1
break}v=t
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aUM,w)},
al7(d,e,f,g){return B.dFS(d,e,f,g)},
dFS(d,e,f,g){var x=0,w=A.n(y.H),v,u=2,t=[],s,r,q
var $async$al7=A.j(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:x=3
return A.d(B.aUM(d,"Teto para "+f,g),$async$al7)
case 3:r=i
if(r==null){x=1
break}u=5
x=8
return A.d(e.a0(0,$.CK().gb1(),y.x).Oz(f,r),$async$al7)
case 8:u=2
x=7
break
case 5:u=4
q=t.pop()
if(d.e!=null)d.O(y.q).f.a4(H.HX)
x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$al7,w)},
dcK(d){var x=A.U(d,y._)
C.e.cu(x,new B.cDC())
return x},
ddd(d){var x=C.f.aO(C.j.k(A.aw(d)),2,"0"),w=C.f.aO(C.j.k(A.aq(d)),2,"0"),v=A.aD(d)===A.aD(new A.aa(Date.now(),0,!1))?"":"/"+A.aD(d)
return x+"/"+w+v},
cYY(d){var x,w,v,u
if(d===C.k.hB(d))x=C.k.a9(d,0)
else{w=C.k.a9(d,2)
x=A.aY(w,".",",")}v=x.split(",")
u=A.CG(v[0],A.aU("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bIt(),null)
return(v.length>1?u+","+v[1]:u)+" \u20ac"},
dcy(d){var x=C.f.u(d," \xb7 ")?" \xb7 ":", ",w=C.f.cK(d,x)
return w<0?d:C.f.bC(d,w+x.length)},
ac9:function ac9(d,e){this.a=d
this.b=e},
D8:function D8(d){this.a=d},
aca:function aca(d){var _=this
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
cDs:function cDs(d,e){this.a=d
this.b=e},
cDq:function cDq(d){this.a=d},
cDr:function cDr(d,e){this.a=d
this.b=e},
cDC:function cDC(){},
aQo:function aQo(d,e,f){this.c=d
this.d=e
this.a=f},
aEn:function aEn(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aEo:function aEo(d,e){this.e=d
this.a=e},
bO6:function bO6(){},
bO8:function bO8(d,e){this.a=d
this.b=e},
bO9:function bO9(d){this.a=d},
bO7:function bO7(d,e,f){this.a=d
this.b=e
this.c=f},
aDV:function aDV(d,e){this.c=d
this.a=e},
bL0:function bL0(d){this.a=d},
bL_:function bL_(d){this.a=d},
aH1:function aH1(d,e,f,g){var _=this
_.e=d
_.f=e
_.r=f
_.a=g},
bXX:function bXX(d,e){this.a=d
this.b=e},
bXT:function bXT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bXU:function bXU(d){this.a=d},
bXV:function bXV(d,e){this.a=d
this.b=e},
bXW:function bXW(d,e){this.a=d
this.b=e},
XY:function XY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aD0:function aD0(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
O1:function O1(d,e,f,g){var _=this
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
XB:function XB(d,e){this.e=d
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
aiv:function aiv(d,e,f){this.c=d
this.d=e
this.a=f},
aD5:function aD5(d,e,f){this.e=d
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
anW:function anW(d,e){this.c=d
this.a=e},
aZq:function aZq(d){this.a=d},
bta(d,e){return d},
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
atq:function atq(d,e){this.c=d
this.a=e},
dhS(d){var x
switch(d){case E.xT:x=D.bCX
break
case E.xP:x=D.bye
break
case E.xQ:x=D.bBK
break
case E.xR:x=D.bBd
break
case E.xS:x=D.bzJ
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
B.DF.prototype={
gau(d){return this.a.a}}
B.b4s.prototype={
gq3(){return C.e.cR(this.b,0,new B.b4t())},
gaBQ(){var x=this.a
return x===0?0:C.k.ah(this.gq3()/x,0,1)}}
B.zR.prototype={
gbzO(){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.U(new A.a7(x,new B.b66(),w),w.i("y.E"))
return x},
gbA8(d){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.U(new A.a7(x,new B.b67(),w),w.i("y.E"))
return x},
awY(d,e){var x=e==null?this.a:e
return new B.zR(x,d==null?this.b:d)},
im(d){return this.awY(null,d)},
awG(d){return this.awY(d,null)}}
B.DP.prototype={
d0(){var x=y.T,w=this.x=A.eT(this).G(A.cz($.cp(),new B.b63(),y.v,x),x)
if(w!=null)A.jJ(new B.b64(this,w),y.H)
return D.azY},
bY(d,e){return this.bxd(0,e)},
bxd(d,e){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$bY=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sZ(0,v.gZ(0).im(!0))
u=$.Q().b
u===$&&A.b()
t=B
s=!1
r=J
x=2
return A.d(u.R("expenses").ct(0).V("wedding_id",e).cL(0,"created_at",!0),$async$bY)
case 2:v.sZ(0,new t.zR(s,r.dm(g,B.dKK(),y._).bx(0)))
return A.l(null,w)}})
return A.m($async$bY,w)},
Vv(d){return this.bn8(d)},
bn8(d){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$Vv=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:r=$.Q().b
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
u.push(B.cZO(s))
v.sZ(0,r.awG(u))
return A.l(null,w)}})
return A.m($async$Vv,w)},
Ow(d){return this.bCH(d)},
bCH(d){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p,o,n,m,l
var $async$Ow=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=C.e.lb(v.gZ(0).b,new B.b65(d))
m=$.Q().b
m===$&&A.b()
u=y.z
l=B
x=2
return A.d(m.R("expenses").bg(0,A.R(["paid",!n.w,"updated_at",new A.aa(Date.now(),0,!1).cP()],u,u)).V("id",d).ct(0).e8(0),$async$Ow)
case 2:t=l.cZO(f)
u=v.gZ(0)
m=A.a([],y.r)
for(s=v.gZ(0).b,r=s.length,q=t.a,p=0;p<s.length;s.length===r||(0,A.I)(s),++p){o=s[p]
if(o.a===q)m.push(t)
else m.push(o)}v.sZ(0,u.awG(m))
return A.l(null,w)}})
return A.m($async$Ow,w)}}
B.Mw.prototype={}
B.a8d.prototype={
gau(d){return this.a}}
B.ac9.prototype={
I(){return"_BudgetFilter."+this.b}}
B.D8.prototype={
P(){return new B.aca(D.J8)}}
B.aca.prototype={
TD(d){return this.bcX(d)},
bcX(d){var x=0,w=A.n(y.H),v,u=this,t,s,r
var $async$TD=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(d==null){u.p(new B.bLF(u))
x=1
break}u.p(new B.bLG(u))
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
A.jJ(new B.bLX(this),y.H)},
Q7(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$Q7=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:o=u.gS()
n=$.ams()
m=y.h
l=o.a0(0,n.gb1(),m).x
if(l==null){x=1
break}t=o.a0(0,$.CK(),y.b).b
s=t==null?null:t.b
r=C.e.cR(o.a0(0,n,y.g).b,0,new B.bLB())
t=o.a0(0,$.cp(),y.v).b
q=t==null?null:t.gcw()
t=u.c
t.toString
x=3
return A.d(A.bQ(null,new B.bLC(q,s,new B.bLD(),r),!1,t,!0,!0,null,y.B),$async$Q7)
case 3:p=e
if(p==null){x=1
break}o=o.a0(0,n.gb1(),m)
n=p.a
m=p.b
t=p.c
o.Vv(new G.i5("",l,n,null,p.d,m,t,p.e))
case 1:return A.l(v,w)}})
return A.m($async$Q7,w)},
t(a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="pagamento",a0="pagamentos",a1=f.gS(),a2=a1.G($.CK(),y.b),a3=a1.G($.I3(),y.d),a4=a1.G($.ams(),y.g),a5=a2.b,a6=a5==null?e:B.dJT(a5,a3.b)
a5=A.iP(a1.G($.iy(),y.u),y.R)
x=a5==null?e:a5.b.a
if(x==null)x=C.j0
a5=y.T
w=a1.G(A.cz($.cp(),new B.bLL(),y.v,a5),a5)
if(f.y){a1=f.gapt()
return A.cO(e,C.cS,A.nP(C.f0,40,A.a([C.fC,D.aHp,K.cWp(a1,e),new B.aD5(x,a1,e)],y.p),e,!0,!1),!0,e)}v=J.dP(x,new B.bLM(w))
a1=a1.G($.uF(),y.l)
u=a1.gv(a1)
t=new B.bLV(u==null?C.fh:u)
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
n.push(new G.i5("booking:"+l+":pay:"+m,k,"Restante, "+j,e,e,t.$2(i,r.w),r.ay,!1))}C.e.n(q,n)}switch(f.w.a){case 0:a1=A.U(B.dcK(q),a1)
C.e.n(a1,a5)
break
case 1:a1=a5
break
case 2:a1=B.dcK(q)
break
default:a1=e}h=C.e.cR(q,0,new B.bLN())
s=a6==null
if(s)g=D.bzi
else{r=a6.b
p=A.a8(r).i("a7<1>")
g=A.U(new A.a7(r,new B.bLO(),p),p.i("y.E"))}if(s)a1=D.bYj
else{s=f.gaRx()
r=y.p
p=A.a([new A.pu(A.a([new A.qN(s,"Nova despesa",e)],r),e),D.aHv,K.cWp(f.gapt(),w),new B.aQo(a6,new B.bLP(f,a6),e)],r)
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
C.e.n(o,A.a([new N.mf(A.a([new A.eq("Todos",l===D.J8,n+m,new B.bLQ(f),e),new A.eq("Pendentes",l===D.abQ,m,new B.bLR(f),e),new A.eq("Pagos",l===D.abP,n,new B.bLS(f),e)],y.F),4,!0,e),C.ao],r))}o.push(new B.aH1(a1,s,a5.length===0&&q.length===0,e))
p.push(new A.c1("Pagamentos",e,o,16,e))
a1=A.a([new A.fL(g.length===0?"Aparecem sozinhas quando reservares parceiros ou juntares despesas.":"Aparecem sozinhas com as reservas e as despesas. Toca numa para lhe p\xf4r um teto.",0,e)],r)
if(g.length!==0)a1.push(new B.aEn(g,f.x,new B.bLT(f),e))
p.push(new A.c1("Categorias",e,a1,16,e))
p.push(new A.c1("Exportar",e,A.a([new F.DQ("Gastos e parceiros",!1,new B.bLU(f),e)],r),16,e))
a1=A.nP(C.f0,40,p,e,!0,!1)}return A.cO(e,C.cS,a1,!0,e)},
Ir(d){return this.aYz(d)},
aYz(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Ir=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.c
p.toString
x=3
return A.d(B.aUM(p,d===0?"Teto do or\xe7amento":"Mudar o teto",d),$async$Ir)
case 3:r=f
if(r==null){x=1
break}u=5
x=8
return A.d(s.gS().a0(0,$.CK().gb1(),y.x).a_d(r),$async$Ir)
case 8:u=2
x=7
break
case 5:u=4
o=t.pop()
p=s.c
if(p!=null)p.O(y.q).f.a4(H.HX)
x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Ir,w)}}
B.aQo.prototype={
t(d){var x,w,v,u,t=this.c,s=t.a
if(s<=0){t=t.gq3()>0?"Gastos "+A.aL(t.gq3(),!1)+", diz quanto querem gastar":"Diz quanto querem gastar e v\xeas quanto falta."
return A.vm(new A.h6("Definir o teto",this.d,!1,null),t,"Teto do or\xe7amento",C.hH,0,"por definir","\u2014")}x=C.k.aP(t.gaBQ()*100)
w=s-t.gq3()<0?"Acima do teto":"Ainda tens"
v=A.aL(Math.abs(s-t.gq3()),!1)
s=A.aL(s,!1)
u=t.gaBQ()
return A.aO(A.vm(H.a1P,"Gastos "+A.aL(t.gq3(),!1)+", "+x+"% do teto",w,C.hH,u,"de "+s,v),this.d,"Mudar o teto do or\xe7amento")}}
B.aEn.prototype={
t(d){var x,w,v=this,u=v.d,t=u||v.c.length<=5,s=v.c,r=t?s:A.dw(s,0,A.ev(5,"count",y.S),A.a8(s).c).bx(0),q=y.p,p=A.a([],q)
for(x=r.length,w=0;w<r.length;r.length===x||(0,A.I)(r),++w)p.push(new B.aEo(r[w],null))
q=A.a([A.eQ(p,0)],q)
p=s.length
if(p>5){u=u?"Ver menos":"Ver todas ("+p+")"
q.push(new A.h6(u,v.e,!0,null))}return A.x(q,C.E,C.h,C.l)}}
B.aEo.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p=null,o=this.e.a,n=o.d,m=y.T,l=e.G(A.cz($.cp(),new B.bO6(),y.v,m),m)
if(l==null)x=C.r1
else{m=e.G($.d1J().$1(l),y.y)
m=m.gv(m)
x=m==null?C.r1:m}m=A.a([],y.s)
for(w=B.dhS(o.c),v=w.length,u=J.a6(x),t=0;t<v;++t){s=u.h(x,w[t])
if(s!=null)C.e.n(m,s)}w=n===0
r=w?0:o.b/n
v=new B.bO8(this,d)
if(w)return A.k1(!1,!1,p,v,A.aL(o.b,!1)+" gastos, sem teto",o.a,new A.mc("P\xf4r teto",new B.bO7(this,d,e),!0,p))
w=A.aL(o.b,!1)
u=A.aL(n,!1)
s=y.p
q=A.a([A.aG(new A.a4z(r,6,p),p,92)],s)
if(m.length!==0)C.e.n(q,A.a([C.aC,new B.anW(m,p)],s))
return A.k1(!1,!1,p,v,w+" de "+u,o.a,A.x(q,C.dH,C.h,C.I))}}
B.aDV.prototype={
t(d){var x,w,v=null,u=$.ay,t=$.fc.c3(0.55),s=A.X(18),r=A.X(12),q=this.c,p=q.e
r=A.hV(r,A.aG(p==null?A.kt(A.b4(C.iS,u,v,v,v),C.t,!0):A.or(p,144,new B.bL_(u),!1,C.bw,A.wz(),!1,v,v,v),48,48),C.bg)
p=A.h(q.b,1,C.a1,v,v,D.c4c,v,v)
x=A.b4(C.ia,u,v,v,14)
w=q.d
q=w>0?q.gPF()+", "+A.aL(w,!1):q.gPF()
w=y.p
return new A.S(C.e5,A.aO(A.B(v,A.N(A.a([r,C.ak,A.a4(A.x(A.a([p,C.je,A.N(A.a([x,C.dM,new A.df(1,C.bd,A.h(q,1,C.a1,v,v,A.aH(v,v,u,v,v,v,v,v,v,v,v,13,v,v,C.bh,v,v,!0,v,v,v,v,v,v,v,v),v,v),v)],w),C.u,C.h,C.l,0,v)],w),C.G,C.h,C.l),1),A.b4(C.h7,u,v,v,v)],w),C.u,C.h,C.l,0,v),C.r,v,v,new A.O(t,v,v,s,v,v,C.z),v,v,v,C.ei,v,v,v),new B.bL0(d),v),v)}}
B.aH1.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.e
if(h.length===0)return this.r?A.JU(A.a([new A.h6("+ Nova despesa",this.f,!0,i)],y.p),C.eT,"Aparecem aqui os das reservas e os que juntares \xe0 m\xe3o.","Ainda sem pagamentos"):D.aBk
x=new B.bXX(e,d)
w=y.p
v=A.a([],w)
for(u=h.length,t=0;t<h.length;h.length===u||(0,A.I)(h),++t){s=h[t]
r=s.a
q=C.f.cK(r,":pay:")
r=C.f.b2(r,"booking:")
if(r&&!s.w&&q>0){r=s.c
p=B.dcy(r)
o=B.dcy(r)
n=A.rI(r," \xb7 ",0)?C.f.cK(r," \xb7 "):C.f.cK(r,", ")
r=n<0?r:C.f.ac(r,0,n)
m=A.aL(s.f,!1)
l=s.r
k=l==null?"":", at\xe9 "+B.ddd(l)
v.push(new A.te(new A.cg(p,44,i,!1,!0,i),o,r+" "+m+k,"Pagar",new B.bXT(d,e,s,q),A.HY(l)===C.f8,i))
continue}p=r?new B.bXU(d):new B.bXV(x,s)
v.push(new B.XY(s,p,r||s.w?i:new B.bXW(x,s),i))}h=A.a([],w)
for(j=0;j<v.length;++j){u=A.a([],w)
if(j>0&&v[j] instanceof B.XY&&v[j-1] instanceof B.XY)u.push(C.iI)
u.push(v[j])
C.e.n(h,u)}h.push(D.aB0)
return A.x(h,C.E,C.h,C.l)}}
B.XY.prototype={
t(d){var x=this.c,w=x.r,v=A.a([A.aL(x.f,!1)],y.s),u=x.w
if(!u&&w!=null)v.push("at\xe9 "+B.ddd(w))
v=C.e.a1(v,", ")
if(u)u=D.aHa
else{u=this.e
u=u!=null?new A.mc("Marcar pago",u,!0,null):D.aHh}return A.k1(!1,!1,null,this.d,v,x.c,u)}}
B.aD0.prototype={}
B.O1.prototype={
P(){var x=$.ab()
return new B.abP(new A.aI(C.ap,x),new A.aI(C.ap,x))}}
B.abP.prototype={
ad(){var x=this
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
gahG(){var x=C.f.C(this.e.a.a)
x=A.aY(x," ","")
return A.f2(A.aY(x,",","."))},
aSK(){var x,w,v,u,t=this,s=t.gahG()
t.p(new B.bIu(t))
x=C.f.C(t.d.a.a)
if(x.length===0||s==null||s<=0)return
w=t.c
w.toString
w=A.ao(w,!1)
v=t.w
u=v?null:t.f
w.ao(new B.aD0(x,s,u,t.r,v))},
asd(d,e,f,g,h){var x=null,w=h?C.fT:x,v=y.p,u=A.a4(A.x(A.a([A.h(d,x,x,x,x,C.aa,x,x),C.aR,A.h(e,x,x,x,x,C.L,x,x)],v),C.G,C.h,C.l),1),t=f?C.bs:x,s=f?x:A.bE(L.ky,1.5),r=f?C.qe:x
return A.bh(x,!0,x,A.d5(C.bz,A.B(x,A.N(A.a([u,A.B(x,r,C.r,x,x,new A.O(t,x,s,x,x,x,C.aq),x,24,x,x,x,x,24)],v),C.u,C.h,C.l,0,x),C.r,x,C.cK,new A.O(x,x,w,x,x,x,C.z),x,x,x,C.h_,x,x,x),C.a0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,!1,C.b_),!1,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,C.a4,x)},
bjs(d,e,f,g){return this.asd(d,e,f,g,!0)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.gahG()
if(i==null)i=0
x=k.a
w=x.d
v=w==null?j:w-x.e-i
x=k.d
u=C.f.C(x.a.a).length!==0&&i>0
w=new B.bID()
t=y.w
s=A.aT(d,j,t).w
r=y.p
q=A.a([D.c8y],r)
q.push(A.h(k.a.c,j,j,j,j,C.L,j,j))
q=A.N(A.a([A.a4(A.x(q,C.G,C.h,C.l),1),C.a8],r),C.u,C.h,C.l,0,j)
p=A.X(22)
o=A.bE(C.x,1.5)
n=A.a([D.c9B,A.N(A.a([new B.atq(A.cr(j,C.a7,!1,j,!0,C.y,j,A.ct(),k.e,j,j,j,j,j,2,D.aFf,C.a0,!0,j,!0,j,!1,j,C.aB,j,j,j,j,C.hi,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.al,j,j,j,j,j,j,j,j,j,j,j,D.aaz,!0,C.dN,j,C.b1,j,j,j,j),j),C.bf,D.c9_],r),C.ev,C.bS,C.l,0,C.aK)],r)
if(v!=null){m=v>=0
l=m?"Ainda tens "+B.cYY(v)+" no teto":"Passa o teto em "+B.cYY(-v)
n.push(A.h(l,j,j,j,j,A.aH(j,j,m?C.V:C.bW,j,j,j,j,j,j,j,j,13,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j))}if(k.x&&i<=0)n.push(D.c8e)
p=A.B(j,A.x(n,C.u,C.h,C.l),C.r,j,j,new A.O(C.t,j,o,p,j,j,C.z),j,j,j,C.bt,j,j,j)
o=A.h("O QU\xca",j,j,j,j,C.aG,j,j)
n=A.X(26)
m=k.x&&C.f.C(x.a.a).length===0?A.bE(C.bW,1.5):j
n=A.a([p,C.a_,new A.S(C.e5,o,j),A.B(C.bi,A.cr(j,C.a7,!1,j,!0,C.y,j,A.ct(),x,j,j,j,j,j,2,D.aET,C.a0,!0,j,!0,j,!1,j,C.aB,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.al,j,j,j,j,j,j,j,j,j,j,j,C.eG,!0,C.ax,j,C.fP,j,j,j,j),C.r,j,j,new A.O(C.ac,j,m,n,j,j,C.z),j,52,j,C.ff,j,j,j)],r)
if(k.x&&C.f.C(x.a.a).length===0)n.push(D.bLc)
n.push(C.a_)
n.push(new U.a1I(k.r,new B.bIz(k),j))
n.push(C.a_)
n.push(new A.S(C.e5,A.h("ESTADO",j,j,j,j,C.aG,j,j),j))
x=A.X(22)
p=k.w
o=!p
o=A.a([k.bjs("Por pagar","Fica em \xabPor pagar\xbb at\xe9 marcares como pago.",o,new B.bIA(k)),k.asd("J\xe1 est\xe1 pago","Conta logo no \xabGasto\xbb.",p,new B.bIB(k),o)],r)
if(!k.w){p=k.f
if(p==null)w="Opcional"
else{p=A.p(w.$1(A.aw(p)))
m=k.f
m.toString
m=A.p(w.$1(A.aq(m)))
w=k.f
w.toString
w=p+"/"+m+"/"+A.aD(w)}o.push(A.bh(j,!0,j,A.d5(C.bz,A.aG(A.N(A.a([D.azH,A.h(w,j,j,j,j,C.ce,j,j),C.dM,C.jZ],r),C.u,C.h,C.l,0,j),56,j),C.a0,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new B.bIC(k,d),j,j,j,j,j,j,!1,C.b_),!1,j,j,j,!1,j,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,C.a4,j))}n.push(A.B(j,A.x(o,C.u,C.h,C.l),C.r,j,j,new A.O(C.ac,j,j,x,j,j,C.z),j,j,j,C.cO,j,j,j))
n.push(C.a_)
n.push(D.ce4)
x=A.dU(A.x(n,C.E,C.h,C.l),C.y,j,C.ej,j,C.au)
t=A.aT(d,C.b4,t).w
w=A.cd(u?C.x:C.x.c3(0.35),j,j,C.t,j,j,C.ab,j,j,C.eH)
return new A.S(new A.a3(0,0,0,s.f.d),A.x(A.a([new A.S(C.jO,q,j),new A.df(1,C.bd,x,j),new A.S(new A.a3(20,16,20,20+t.r.d),A.aG(new A.am(A.bD(A.h(u?"Guardar, "+B.cYY(i):"Guardar",j,j,j,j,j,j,j),k.gaSJ(),w),j),52,j),j)],r),C.E,C.h,C.I),j)}}
B.XB.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=e.G($.CK(),y.b).b
if(j==null)x=k
else{j=j.c
j=A.f9(new A.a7(j,new B.bOa(l),A.a8(j).i("a7<1>")))
x=j}if(x==null)x=l.e
j=e.G($.ams(),y.g).b
w=A.a8(j).i("a7<1>")
v=A.U(new A.a7(j,new B.bOb(l),w),w.i("y.E"))
C.e.cu(v,new B.bOc())
j=y.T
u=e.G(A.cz($.cp(),new B.bOd(),y.v,j),j)
t=B.dhS(l.e.c)
if(u==null)s=I.Fs
else{j=e.G($.aWI().$1(u),y.k)
j=j.gv(j)
if(j==null)j=I.Fs
j=J.dP(j,new B.bOe(t))
s=A.U(j,j.$ti.i("y.E"))}j=A.aT(d,k,y.w).w
w=A.h(x.a,k,k,k,k,A.az(d).ok.r,k,k)
r=A.a4(new B.aiv("Gasto",A.aL(x.b,!1),k),1)
q=x.d
p=y.p
q=A.a([C.a8,C.a_,w,C.aA,A.N(A.a([r,C.af,A.a4(A.aO(new B.aiv("Teto, tocar para mudar",q===0?"Definir":A.aL(q,!1),k),new B.bOf(d,e,x),k),1)],p),C.u,C.h,C.l,0,k)],p)
if(s.length!==0){w=A.a([C.bq,A.h("Contratado na app",k,k,k,k,A.az(d).ok.w,k,k),C.M],p)
for(r=s.length,o=0;o<s.length;s.length===r||(0,A.I)(s),++o)w.push(new B.aDV(s[o],k))
C.e.n(q,w)}q.push(C.bq)
q.push(A.h("Despesas",k,k,k,k,A.az(d).ok.w,k,k))
q.push(C.M)
w=v.length
if(w===0)q.push(D.bKA)
else for(o=0;o<v.length;v.length===w||(0,A.I)(v),++o){n=v[o]
r=A.h(n.c,k,k,k,k,C.hS,k,k)
m=n.r
m=m==null?k:A.h("At\xe9 "+C.f.aO(C.j.k(A.aw(m)),2,"0")+"/"+C.f.aO(C.j.k(A.aq(m)),2,"0")+"/"+A.aD(m),k,k,k,k,k,k,k)
q.push(A.jo(!1,C.Y,k,k,!0,k,k,k,!0,k,k,k,k,k,k,k,!1,k,k,k,k,k,m,k,r,k,A.N(A.a([A.h(A.aL(n.f,!1),k,k,k,k,D.c6n,k,k),C.a9,new Q.Dj(n.w,new B.bOg(e,n),k,$.ay,k,k,!1,k,k,k,k,!1,k,k,!1,k,R.Ja,k)],p),C.u,C.h,C.I,0,k),k))}return A.bF(!0,new A.e7(new A.aQ(0,1/0,0,j.a.b*0.8),A.d2(q,k,M.CZ,k,k,!1,!0),k),k,C.Y,!0)}}
B.aiv.prototype={
t(d){var x=null,w=A.X(16)
return A.B(x,A.x(A.a([A.h(this.c,x,x,x,x,C.bj,x,x),C.ao,A.h(this.d,x,x,x,x,O.aal,x,x)],y.p),C.G,C.h,C.l),C.r,x,x,new A.O(C.ac,x,x,w,x,x,C.z),x,x,x,C.cN,x,x,x)}}
B.aD5.prototype={
b8(d,e){var x,w=y.t,v=e.G(A.cz($.cp(),new B.bJC(),y.v,w),w),u=e.G($.d1I(),y.o)
w=e.G($.uF(),y.l)
x=w.gv(w)
return A.hA(u,new B.bJD(this,new B.bJI(x==null?C.fh:x),v),new B.bJE(e),new B.bJF(),!1,!0,!1)}}
B.anW.prototype={
t(d){var x,w,v,u,t,s,r,q,p=null,o=$.ay,n=y.p,m=A.a([],n)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=$.fc
s=new A.b7(999,999)
r=new A.b8(o.c3(0.25),1,C.ag,-1)
q=A.b4(C.ia,o,p,p,13)
t=A.B(p,A.N(A.a([q,C.rK,new A.df(1,C.bd,A.h(u,1,C.a1,p,p,new A.P(!0,o,p,p,p,p,14,C.d0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p),p),A.b4(C.h7,o,p,p,16)],n),C.u,C.h,C.I,0,p),C.r,p,D.afy,new A.O(t,p,new A.dQ(r,r,r,r),new A.cI(s,s,s,s),p,p,C.z),p,p,p,D.aue,p,p,p)
m.push(new A.k8(new A.oL(p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,"Contratado na app: "+u+". Abrir reservas",p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.a4,p,p,p,p),!1,!1,p,!1,!1,new A.iF(t,new B.aZq(d),p,p),p))}return A.em(C.bk,m,C.r,C.bp,6,6)}}
B.a8_.prototype={
saKk(d){return},
saKj(d){return},
cc(d){return this.aY(C.c7,d,this.gc7())},
c0(d){var x=this.U$
if(x==null)return 0
return B.bta(x.aY(C.c7,d,x.gc7()),this.T)},
cb(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aY(C.c7,1/0,w.gc7())
x=w.U$
return B.bta(x.aY(C.dC,d,x.gd1()),w.aC)},
ca(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aY(C.c7,1/0,w.gc7())
x=w.U$
return B.bta(x.aY(C.cZ,d,x.gcO()),w.aC)},
I_(d,e){var x=e.a>=e.b?null:B.bta(d.aY(C.c7,e.d,d.gc7()),this.T)
return e.GI(null,x)},
wU(d,e){var x=this.U$
return x==null?new A.af(A.ai(0,d.a,d.b),A.ai(0,d.c,d.d)):e.$2(x,this.I_(x,d))},
dK(d){return this.wU(d,A.ly())},
eN(d,e){var x=this.U$
return x==null?null:x.hj(this.I_(x,d),e)},
cm(){this.fy=this.wU(y.f.a(A.ah.prototype.gaM.call(this)),A.uA())}}
B.atq.prototype={
br(d){var x=null,w=new B.a8_(x,x,x,new A.c8(),A.bc(y.j))
w.bq()
w.sbN(x)
return w},
bB(d,e){e.saKk(null)
e.saKj(null)}}
var z=a.updateTypes(["C(i5)","T(T)","T(T,i5)","v(i5,i5)","T(T,DF)","zR()","D<~>(c?)","D<~>()","O1(M)","C(DF)","D<lU>()","XB(M)","~(i5)","~()","C(nx)","C(rN)","i5(a5<c,@>)","DP()"])
B.cHd.prototype={
$1(d){return this.aFc(d)},
aFc(a1){var x=0,w=A.n(y.m),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$1=A.j(function(a2,a3){if(a2===1)return A.k(a3,w)
for(;;)switch(x){case 0:A.u0(a1)
u=y.t
t=a1.G(A.cz($.cp(),new B.cH9(),y.v,u),u)
u=J.a6(t)
if(u.gY(t)){v=D.bzj
x=1
break}s=A.a([],y.s)
for(r=u.gW(t);r.q();)s.push(r.gE(r).a)
r=$.Q()
q=r.b
q===$&&A.b()
p=y.G
o=q.R("budgets").al(0,"wedding_id, total").dE("wedding_id",s).b6(new B.cHa(),p)
n=r.b.R("budget_categories").al(0,"wedding_id, amount").dE("wedding_id",s).b6(new B.cHb(),p)
m=r.b.R("expenses").al(0,"wedding_id, amount, paid").dE("wedding_id",s).b6(new B.cHc(),p)
p=y.N
s=y.i
r=A.E(p,s)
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
case 5:h=A.E(p,s)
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
case 8:e=A.E(p,s)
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
s.push(new A.aNC([p,l,q,k==null?0:k]))}v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1295}
B.cH9.prototype={
$1(d){return d.c},
$S:145}
B.cHa.prototype={
$1(d){return d},
$S:43}
B.cHb.prototype={
$1(d){return d},
$S:43}
B.cHc.prototype={
$1(d){return d},
$S:43}
B.b4t.prototype={
$2(d,e){return d+e.a.b},
$S:z+4}
B.b66.prototype={
$1(d){return d.w},
$S:z+0}
B.b67.prototype={
$1(d){return!d.w},
$S:z+0}
B.b63.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37}
B.b64.prototype={
$0(){return this.a.bY(0,this.b)},
$S:1}
B.b65.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.bLF.prototype={
$0(){return this.a.y=!0},
$S:0}
B.bLG.prototype={
$0(){return this.a.y=!1},
$S:0}
B.bLX.prototype={
$0(){return this.a.gS().a0(0,$.CK().gb1(),y.x).Zt(0).ei(new B.bLW())},
$S:1}
B.bLW.prototype={
$1(d){},
$S:13}
B.bLB.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bLD.prototype={
$1(d){return A.CG(C.k.a9(d,0),A.aU("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bLE(),null)+" \u20ac"},
$S:108}
B.bLE.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:47}
B.bLC.prototype={
$1(d){var x,w=this,v=A.a([],y.s),u=w.a
if(u!=null)v.push(u)
u=w.b
x=u!=null
if(x&&u>0)v.push("teto de "+A.p(w.c.$1(u)))
v=C.e.a1(v,", ")
u=x&&u>0?u:null
return new B.O1(v,u,w.d,null)},
$S:z+8}
B.bLL.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37}
B.bLM.prototype={
$1(d){return d.x!==C.e3&&d.b===this.a},
$S:49}
B.bLV.prototype={
$2(d,e){return A.jf(d,this.a.k7(e))},
$1(d){return this.$2(d,null)},
$S:1298}
B.bLN.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bLO.prototype={
$1(d){var x=d.a
return x.b>0||x.d>0},
$S:z+9}
B.bLP.prototype={
$0(){return this.a.Ir(this.b.a)},
$S:0}
B.bLQ.prototype={
$0(){var x=this.a
return x.p(new B.bLK(x))},
$S:0}
B.bLK.prototype={
$0(){return this.a.w=D.J8},
$S:0}
B.bLR.prototype={
$0(){var x=this.a
return x.p(new B.bLJ(x))},
$S:0}
B.bLJ.prototype={
$0(){return this.a.w=D.abQ},
$S:0}
B.bLS.prototype={
$0(){var x=this.a
return x.p(new B.bLI(x))},
$S:0}
B.bLI.prototype={
$0(){return this.a.w=D.abP},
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
$0(){return B.Cz(this.a.gS().a0(0,$.cp(),y.v).b.a)},
$S:z+10}
B.cDs.prototype={
$1(d){var x=null,w=this.b
return new A.f_(A.h(this.a,x,x,x,x,x,x,x),A.cr(x,C.a7,!0,x,!0,C.y,x,A.ct(),w,x,x,x,x,x,2,D.aFt,C.a0,!0,x,!0,x,!1,x,C.aB,x,x,x,x,C.hi,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.al,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.ax,x,C.b1,x,x,x,x),A.a([new A.am(A.cR(C.d3,x,x,new B.cDq(d),x,x),x),new A.am(A.bD(C.dy,new B.cDr(d,w),x),x)],y.p),x)},
$S:19}
B.cDq.prototype={
$0(){return A.ao(this.a,!1).by()},
$S:0}
B.cDr.prototype={
$0(){var x=A.ao(this.a,!1),w=C.f.C(this.b.a.a)
w=A.aY(w," ","")
return x.ao(A.f2(A.aY(w,",",".")))},
$S:0}
B.cDC.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bw(2100,1,1,0,0)
x=e.r
return w.bA(0,x==null?A.bw(2100,1,1,0,0):x)},
$S:z+3}
B.bO6.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37}
B.bO8.prototype={
$0(){return A.bQ(null,new B.bO9(this.a),!1,this.b,!0,!0,null,y.H)},
$S:0}
B.bO9.prototype={
$1(d){return new B.XB(this.a.e.a,null)},
$S:z+11}
B.bO7.prototype={
$0(){return B.al7(this.b,this.c,this.a.e.a.a,0)},
$S:0}
B.bL0.prototype={
$0(){var x=this.a
A.ao(x,!1).by()
A.ae(x).ag("/bookings",null,y.X)},
$S:0}
B.bL_.prototype={
$3(d,e,f){return A.kt(A.b4(C.iS,this.a,null,null,null),C.t,!0)},
$S:92}
B.bXX.prototype={
$1(d){var x,w,v=null
this.a.a0(0,$.ams().gb1(),y.h).Ow(d.a)
x=this.b.O(y.q).f
w='"'+d.c
x.a4(A.c7(v,v,v,v,v,C.y,v,A.h(d.w?w+'" marcada como por pagar.':w+'" marcada como paga.',v,v,v,v,v,v,v),v,C.U,v,v,v,v,v,v,v,v,v,v))},
$S:z+12}
B.bXT.prototype={
$0(){var x=this
return A.rG(x.a,x.b,C.f.bC(x.c.a,x.d+5),null,null,null)},
$S:0}
B.bXU.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0}
B.bXV.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bXW.prototype={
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
$S:47}
B.bIu.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bID.prototype={
$1(d){return C.f.aO(C.j.k(d),2,"0")},
$S:31}
B.bIz.prototype={
$1(d){var x=this.a
return x.p(new B.bIy(x,d))},
$S:141}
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
return A.d(S.aVS(v.b,A.bw(A.aD(t)-1,1,1,0,0),r,A.bw(A.aD(t)+5,12,31,0,0),"Data do pagamento"),$async$$0)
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
if(w==null)w=A.bw(2100,1,1,0,0)
x=e.r
return w.bA(0,x==null?A.bw(2100,1,1,0,0):x)},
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
return B.al7(this.a,this.b,x.a,x.d)},
$S:0}
B.bOg.prototype={
$1(d){return this.a.a0(0,$.ams().gb1(),y.h).Ow(this.b.a)},
$S:156}
B.bJC.prototype={
$1(d){return d.c},
$S:145}
B.bJI.prototype={
$2(d,e){return A.jf(d,this.a.k7(e))},
$S:44}
B.bJF.prototype={
$0(){return D.bLe},
$S:86}
B.bJE.prototype={
$2(d,e){return A.JU(A.a([new A.h6("Tentar outra vez",new B.bJv(this.a),!1,null)],y.p),C.eT,"Verifica a liga\xe7\xe3o e tenta outra vez.","N\xe3o foi poss\xedvel carregar")},
$S:1299}
B.bJv.prototype={
$0(){return this.a.ak($.d1I())},
$S:0}
B.bJD.prototype={
$1(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="em todos os eventos",g=this.a,f=new B.bJG(g),e=new B.bJH(g,this.b),d=J.cb(a4),a0=d.cR(a4,0,new B.bJw()),a1=d.cR(a4,0,new B.bJx(f)),a2=d.cR(a4,0,new B.bJy(e)),a3=y.N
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
x=A.vm(i,""+t+" "+r+w,"Todos os eventos",C.hH,u,v,x)
v=y.p
u=A.a([new A.E1(A.a([new A.ld("Gasto",A.aL(a1,!1),h,i),new A.ld("Por pagar",A.aL(a2,!1),h,i)],y.Q),i)],v)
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
l.push(new A.iF(A.B(i,A.N(A.a([new A.bJ(1,C.at,n,i),C.af,A.h(A.aL(k[1]+f.$1(k[0]),!1),i,i,i,i,C.aa,i,i),C.bf,C.jZ],v),C.u,C.h,C.l,0,i),C.r,C.as,C.cK,i,i,i,i,C.co,i,i,i),new B.bJz(o,g),i,i))
C.e.n(w,l)}return A.x(A.a([x,new A.c1("N\xfameros",i,u,16,i),new A.c1("Por evento ("+d+")",i,w,16,i),D.aB2],v),C.E,C.h,C.l)},
$S:1300}
B.bJG.prototype={
$1(d){return J.dP(this.a.e,new B.bJt(d)).cR(0,0,new B.bJu())},
$S:168}
B.bJt.prototype={
$1(d){return d.b===this.a&&d.x!==C.e3},
$S:49}
B.bJu.prototype={
$2(d,e){return d+e.w},
$S:454}
B.bJH.prototype={
$1(d){return J.dP(this.a.e,new B.bJA(d)).cR(0,0,new B.bJB(this.b))},
$S:168}
B.bJA.prototype={
$1(d){return d.b===this.a&&d.x!==C.e3},
$S:49}
B.bJB.prototype={
$2(d,e){var x,w
if(e.y!=null){x=e.z
if(x==null)x=0
x=this.a.$2(x,e.w)}else x=0
if(e.at!=null){w=e.ax
if(w==null)w=0
w=this.a.$2(w,e.w)}else w=0
return d+x+w},
$S:454}
B.bJw.prototype={
$2(d,e){return d+e.a[2]},
$S:202}
B.bJx.prototype={
$2(d,e){var x=e.a
return d+x[1]+this.a.$1(x[0])},
$S:202}
B.bJy.prototype={
$2(d,e){var x=e.a
return d+x[3]+this.a.$1(x[0])},
$S:202}
B.bJz.prototype={
$0(){return this.b.f.$1(this.a.a.a[0])},
$S:0}
B.aZq.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u,u=a._instance_1u
x(B,"dKK","cZO",16)
w(B,"dKJ","drv",17)
v(B.DP.prototype,"giH","d0",5)
var t
u(t=B.aca.prototype,"gapt","TD",6)
v(t,"gaRx","Q7",7)
v(B.abP.prototype,"gaSJ","aSK",13)
u(t=B.a8_.prototype,"gcT","cc",1)
u(t,"gc7","c0",1)
u(t,"gd1","cb",1)
u(t,"gcO","ca",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bv,[B.cHd,B.cH9,B.cHa,B.cHb,B.cHc,B.b66,B.b67,B.b63,B.b65,B.bLW,B.bLD,B.bLE,B.bLC,B.bLL,B.bLM,B.bLV,B.bLO,B.cDs,B.bO6,B.bO9,B.bL_,B.bXX,B.bIt,B.bID,B.bIz,B.bOa,B.bOb,B.bOd,B.bOe,B.bOg,B.bJC,B.bJD,B.bJG,B.bJt,B.bJH,B.bJA])
x(A.L,[B.DF,B.b4s,B.zR,B.Mw,B.a8d,B.aD0])
x(A.cL,[B.b4t,B.bLB,B.bLN,B.cDC,B.bOc,B.bJI,B.bJE,B.bJu,B.bJB,B.bJw,B.bJx,B.bJy])
w(B.DP,A.fq)
x(A.bN,[B.b64,B.bLF,B.bLG,B.bLX,B.bLP,B.bLQ,B.bLK,B.bLR,B.bLJ,B.bLS,B.bLI,B.bLT,B.bLH,B.bLU,B.cDq,B.cDr,B.bO8,B.bO7,B.bL0,B.bXT,B.bXU,B.bXV,B.bXW,B.bIG,B.bIF,B.bIH,B.bIE,B.bIu,B.bIy,B.bIA,B.bIx,B.bIB,B.bIw,B.bIC,B.bIv,B.bOf,B.bJF,B.bJv,B.bJz,B.aZq])
w(B.ac9,A.fj)
w(B.D8,A.dB)
w(B.aca,A.dx)
x(A.H,[B.aQo,B.aEn,B.aDV,B.XY,B.aiv,B.anW])
x(A.ew,[B.aEo,B.aH1,B.XB,B.aD5])
w(B.O1,A.G)
w(B.abP,A.a_)
w(B.a8_,A.Vl)
w(B.atq,A.ch)})()
A.bq(b.typeUniverse,JSON.parse('{"DP":{"fq":["zR"]},"O1":{"G":[],"e":[],"f":[]},"XB":{"G":[],"e":[],"f":[]},"D8":{"G":[],"e":[],"f":[]},"aca":{"a_":["D8"]},"aQo":{"H":[],"e":[],"f":[]},"aEn":{"H":[],"e":[],"f":[]},"aEo":{"G":[],"e":[],"f":[]},"aDV":{"H":[],"e":[],"f":[]},"aH1":{"G":[],"e":[],"f":[]},"XY":{"H":[],"e":[],"f":[]},"abP":{"a_":["O1"]},"aiv":{"H":[],"e":[],"f":[]},"aD5":{"G":[],"e":[],"f":[]},"anW":{"H":[],"e":[],"f":[]},"a8_":{"ag":[],"ce":["ag"],"ah":[],"f":[],"bt":[]},"atq":{"ch":[],"bs":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.A
return{l:x("ax<f8>"),k:x("ax<t<rN>>"),u:x("ax<t<fJ>>"),o:x("ax<t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>>"),y:x("ax<a5<c,t<c>>>"),f:x("aQ"),x:x("zw"),b:x("uT"),d:x("rS"),j:x("k0"),Z:x("nD"),v:x("en"),_:x("i5"),h:x("DP"),g:x("zR"),D:x("r<DF>"),r:x("r<i5>"),Q:x("r<ld>"),F:x("r<eq>"),Y:x("r<a5<c,@>>"),n:x("r<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),E:x("r<a8d>"),c:x("r<Mw>"),s:x("r<c>"),p:x("r<e>"),R:x("t<fJ>"),t:x("t<f7>"),G:x("t<a5<c,@>>"),m:x("t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),P:x("a5<c,@>"),w:x("dC"),A:x("+eventId,spentByHand,total,unpaidByHand(c,T,T,T)"),e:x("lU"),N:x("c"),B:x("aD0"),q:x("dj"),i:x("T"),z:x("@"),S:x("v"),X:x("L?"),T:x("c?"),I:x("T?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.afy=new A.aQ(0,1/0,32,1/0)
D.aue=new A.a3(8,5,6,5)
D.chE=new A.F("Prazo",null,C.aa,null,null,null,null,null,null,null)
D.azH=new A.bJ(1,C.at,D.chE,null)
D.bz_=x([],y.r)
D.azY=new B.zR(!1,D.bz_)
D.aB0=new A.fL("Os pagamentos que fazes por fora: \xabMarcar pago\xbb quando pagares.",10,null)
D.aB2=new A.fL("Toca num evento para ver os pagamentos e as categorias dele.",12,null)
D.aBk=new A.fL("Sem pagamentos nesta vista.",8,null)
D.aET=new A.dG(null,null,null,null,null,null,null,null,null,null,"Ex.: vestido, convites, alian\xe7as",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aS,null,null,C.aS,C.aS,!0,null,null,null,null)
D.aFf=new A.dG(null,null,null,null,null,null,null,null,null,null,"0,00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aS,null,null,C.aS,C.aS,!0,null,null,null,null)
D.aFt=new A.dG(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"\u20ac",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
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
D.bCX=x(["venue"],y.s)
D.aEI=new A.vh("Ainda n\xe3o h\xe1 despesas nesta categoria.",C.kH,null)
D.bKA=new A.S(C.fZ,D.aEI,null)
D.ca_=new A.F("A despesa precisa de um t\xedtulo",null,C.l6,null,null,null,null,null,null,null)
D.bLc=new A.S(T.NJ,D.ca_,null)
D.bLe=new A.S(P.uP,C.f3,null)
D.bYj=new A.vX(!1,6,!0,null)
D.c4c=new A.P(!0,C.x,null,null,null,null,14,C.d0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c6n=new A.P(!0,null,null,null,null,null,null,C.d0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aaz=new A.P(!0,C.x,null,null,null,null,40,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8e=new A.F("Indica um valor v\xe1lido",null,C.l6,null,null,null,null,null,null,null)
D.c8y=new A.F("Nova despesa",null,C.b3,null,null,null,null,null,null,null)
D.c9_=new A.F("\u20ac",null,D.aaz,null,null,null,null,null,null,null)
D.c9B=new A.F("VALOR",null,C.aG,null,null,null,null,null,null,null)
D.ce4=new A.F("Fica s\xf3 no or\xe7amento: os pagamentos que juntas \xe0 m\xe3o fazem-se fora da app.",null,C.bP,null,null,null,null,null,null,null)
D.J8=new B.ac9(0,"all")
D.abP=new B.ac9(1,"paid")
D.abQ=new B.ac9(2,"pending")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dYd","d1I",()=>C.bG.$1$1(new B.cHd(),y.m))
x($,"dZ3","ams",()=>A.n1(B.dKJ(),null,!1,null,null,y.h,y.g))})()};
(a=>{a["DiOAp8VkvexUMH+1H85SBEc2HeY="]=a.current})($__dart_deferred_initializers__);