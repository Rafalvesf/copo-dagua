((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,M,N,O,P,E,Q,R,F,S,G,I,T,H,U,B={cH9:function cH9(){},cH5:function cH5(){},cH6:function cH6(){},cH7:function cH7(){},cH8:function cH8(){},
dJM(d,e){var x,w,v,u=A.a([],y.D)
for(x=d.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v)u.push(new B.DF(x[v]))
return new B.b4q(d.b,u)},
DF:function DF(d){this.a=d},
b4q:function b4q(d,e){this.a=d
this.b=e},
b4r:function b4r(){},
cZI(d){var x="category",w="due_date",v=J.a6(d),u=A.a_(v.h(d,"id")),t=A.a_(v.h(d,"wedding_id")),s=A.a_(v.h(d,"title")),r=B.dFY(B.deD(A.w(v.h(d,x)))),q=B.deD(A.w(v.h(d,x))),p=A.ds(v.h(d,"amount")),o=v.h(d,w)==null?null:A.d9(A.a_(v.h(d,w)))
v=A.dT(v.h(d,"paid"))
return new G.i5(u,t,s,r,q,p,o,v===!0)},
deD(d){var x
A:{if(d==null||""===d){x=null
break A}if("music"===d){x="music_dj"
break A}if("decoration"===d){x="flowers_decor"
break A}x=d
break A}return x},
dFY(d){var x
A:{if("venue"===d){x=E.xW
break A}if("catering"===d){x=E.xS
break A}if("photography"===d){x=E.xT
break A}if("music_dj"===d||"bands_musicians"===d){x=E.xU
break A}if("flowers_decor"===d){x=E.xV
break A}x=null
break A}return x},
drp(){return new B.DP()},
zR:function zR(d,e){this.a=d
this.b=e},
b64:function b64(){},
b65:function b65(){},
DP:function DP(){this.b=this.x=null},
b61:function b61(){},
b62:function b62(d,e){this.a=d
this.b=e},
b63:function b63(d){this.a=d},
Cz(d){var x=0,w=A.n(y.e),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Cz=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(F.alb(),$async$Cz)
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
for(t=J.an(r);t.q();)u.push(A.a_(J.i(t.gE(t),"id")))
x=u.length===0?6:8
break
case 6:q=A.a([],y.Y)
x=7
break
case 8:t=$.P().b
t===$&&A.b()
x=9
return A.d(t.R("payments").al(0,"booking_id, type, status, amount, paid_at, due_at, provider").dE("booking_id",u).tw(0,"created_at"),$async$Cz)
case 9:q=f
case 7:u=$.P()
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
m=F.cZu(F.cE_(s),"Gastos e parceiros",r,q,!1)
u=A.a([],y.c)
for(t=J.an(p);t.q();){l=t.gE(t)
k=J.a6(l)
j=k.h(l,"title")
j=J.cx(j==null?"":j)
i=k.h(l,"category")
i=J.cx(i==null?"":i)
h=k.h(l,"amount")
if(!(typeof h=="number")){h=A.f1(A.p(h))
if(h==null)h=0}g=k.h(l,"due_date")
if(g==null)g=null
else{g=A.cV(A.p(g))
g=g==null?null:g.dH()}u.push(new B.Mv(j,i,h,g,J.o(k.h(l,"paid"),!0)))}t=A.a([],y.E)
for(l=J.an(o);l.q();){k=l.gE(l)
j=J.a6(k)
i=j.h(k,"name")
i=J.cx(i==null?"":i)
k=j.h(k,"amount")
if(!(typeof k=="number")){k=A.f1(A.p(k))
if(k==null)k=0}t.push(new B.a8a(i,k))}l=n==null?null:F.d_1(J.i(n,"total"))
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
a8a:function a8a(d,e){this.a=d
this.b=e},
doK(){return new B.D8(null)},
aUK(d,e,f){var x=0,w=A.n(y.I),v,u,t
var $async$aUK=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:u=f===0?"":C.k.a9(f,0)
x=3
return A.d(A.hf(!0,new B.cDo(e,new A.aI(new A.bG(u,C.aF,C.ay),$.ab())),d,y.i),$async$aUK)
case 3:t=h
if(t==null||t<0){v=null
x=1
break}v=t
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aUK,w)},
al4(d,e,f,g){return B.dFL(d,e,f,g)},
dFL(d,e,f,g){var x=0,w=A.n(y.H),v,u=2,t=[],s,r,q
var $async$al4=A.j(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:x=3
return A.d(B.aUK(d,"Teto para "+f,g),$async$al4)
case 3:r=i
if(r==null){x=1
break}u=5
x=8
return A.d(e.a0(0,$.CK().gb1(),y.x).Oz(f,r),$async$al4)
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
return A.m($async$al4,w)},
dcE(d){var x=A.U(d,y._)
C.e.cu(x,new B.cDy())
return x},
dd7(d){var x=C.f.aO(C.j.k(A.aw(d)),2,"0"),w=C.f.aO(C.j.k(A.aq(d)),2,"0"),v=A.aC(d)===A.aC(new A.aa(Date.now(),0,!1))?"":"/"+A.aC(d)
return x+"/"+w+v},
cYS(d){var x,w,v,u
if(d===C.k.hB(d))x=C.k.a9(d,0)
else{w=C.k.a9(d,2)
x=A.aZ(w,".",",")}v=x.split(",")
u=A.CG(v[0],A.aU("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bIq(),null)
return(v.length>1?u+","+v[1]:u)+" \u20ac"},
dcs(d){var x=C.f.u(d," \xb7 ")?" \xb7 ":", ",w=C.f.cK(d,x)
return w<0?d:C.f.bC(d,w+x.length)},
ac6:function ac6(d,e){this.a=d
this.b=e},
D8:function D8(d){this.a=d},
ac7:function ac7(d){var _=this
_.w=d
_.y=_.x=!1
_.d=$
_.c=_.a=null},
bLC:function bLC(d){this.a=d},
bLD:function bLD(d){this.a=d},
bLU:function bLU(d){this.a=d},
bLT:function bLT(){},
bLy:function bLy(){},
bLA:function bLA(){},
bLB:function bLB(){},
bLz:function bLz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bLI:function bLI(){},
bLJ:function bLJ(d){this.a=d},
bLS:function bLS(d){this.a=d},
bLK:function bLK(){},
bLL:function bLL(){},
bLM:function bLM(d,e){this.a=d
this.b=e},
bLN:function bLN(d){this.a=d},
bLH:function bLH(d){this.a=d},
bLO:function bLO(d){this.a=d},
bLG:function bLG(d){this.a=d},
bLP:function bLP(d){this.a=d},
bLF:function bLF(d){this.a=d},
bLQ:function bLQ(d){this.a=d},
bLE:function bLE(d){this.a=d},
bLR:function bLR(d){this.a=d},
cDo:function cDo(d,e){this.a=d
this.b=e},
cDm:function cDm(d){this.a=d},
cDn:function cDn(d,e){this.a=d
this.b=e},
cDy:function cDy(){},
aQm:function aQm(d,e,f){this.c=d
this.d=e
this.a=f},
aEm:function aEm(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aEn:function aEn(d,e){this.e=d
this.a=e},
bO3:function bO3(){},
bO5:function bO5(d,e){this.a=d
this.b=e},
bO6:function bO6(d){this.a=d},
bO4:function bO4(d,e,f){this.a=d
this.b=e
this.c=f},
aDU:function aDU(d,e){this.c=d
this.a=e},
bKY:function bKY(d){this.a=d},
bKX:function bKX(d){this.a=d},
aH0:function aH0(d,e,f,g){var _=this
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
XW:function XW(d,e,f,g){var _=this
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
O0:function O0(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
abM:function abM(d,e){var _=this
_.d=d
_.e=e
_.r=_.f=null
_.x=_.w=!1
_.c=_.a=null},
bID:function bID(d){this.a=d},
bIC:function bIC(){},
bIE:function bIE(d){this.a=d},
bIB:function bIB(){},
bIq:function bIq(){},
bIr:function bIr(d){this.a=d},
bIA:function bIA(){},
bIw:function bIw(d){this.a=d},
bIv:function bIv(d,e){this.a=d
this.b=e},
bIx:function bIx(d){this.a=d},
bIu:function bIu(d){this.a=d},
bIy:function bIy(d){this.a=d},
bIt:function bIt(d){this.a=d},
bIz:function bIz(d,e){this.a=d
this.b=e},
bIs:function bIs(d,e){this.a=d
this.b=e},
Xz:function Xz(d,e){this.e=d
this.a=e},
bO7:function bO7(d){this.a=d},
bO8:function bO8(d){this.a=d},
bO9:function bO9(){},
bOa:function bOa(){},
bOb:function bOb(d){this.a=d},
bOc:function bOc(d,e,f){this.a=d
this.b=e
this.c=f},
bOd:function bOd(d,e){this.a=d
this.b=e},
ais:function ais(d,e,f){this.c=d
this.d=e
this.a=f},
aD4:function aD4(d,e,f){this.e=d
this.f=e
this.a=f},
bJz:function bJz(){},
bJF:function bJF(d){this.a=d},
bJC:function bJC(){},
bJB:function bJB(d){this.a=d},
bJs:function bJs(d){this.a=d},
bJA:function bJA(d,e,f){this.a=d
this.b=e
this.c=f},
bJD:function bJD(d){this.a=d},
bJq:function bJq(d){this.a=d},
bJr:function bJr(){},
bJE:function bJE(d,e){this.a=d
this.b=e},
bJx:function bJx(d){this.a=d},
bJy:function bJy(d){this.a=d},
bJt:function bJt(){},
bJu:function bJu(d){this.a=d},
bJv:function bJv(d){this.a=d},
bJw:function bJw(d,e){this.a=d
this.b=e},
anU:function anU(d,e){this.c=d
this.a=e},
aZo:function aZo(d){this.a=d},
bt8(d,e){return d},
a7X:function a7X(d,e,f,g,h){var _=this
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
ato:function ato(d,e){this.c=d
this.a=e},
dhM(d){var x
switch(d){case E.xW:x=D.bCD
break
case E.xS:x=D.bxX
break
case E.xT:x=D.bBr
break
case E.xU:x=D.bAU
break
case E.xV:x=D.bzq
break
default:x=C.a7
break}return x}},D,K
J=c[1]
A=c[0]
C=c[2]
L=c[213]
M=c[202]
N=c[183]
O=c[216]
P=c[218]
E=c[219]
Q=c[169]
R=c[215]
F=c[134]
S=c[163]
G=c[77]
I=c[214]
T=c[217]
H=c[212]
U=c[78]
B=a.updateHolder(c[53],B)
D=c[211]
K=c[72]
B.DF.prototype={
gau(d){return this.a.a}}
B.b4q.prototype={
gq3(){return C.e.cR(this.b,0,new B.b4r())},
gaBQ(){var x=this.a
return x===0?0:C.k.ah(this.gq3()/x,0,1)}}
B.zR.prototype={
gbzN(){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.U(new A.a7(x,new B.b64(),w),w.i("z.E"))
return x},
gbA7(d){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.U(new A.a7(x,new B.b65(),w),w.i("z.E"))
return x},
awY(d,e){var x=e==null?this.a:e
return new B.zR(x,d==null?this.b:d)},
il(d){return this.awY(null,d)},
awG(d){return this.awY(d,null)}}
B.DP.prototype={
d0(){var x=y.T,w=this.x=A.eT(this).G(A.cz($.cp(),new B.b61(),y.v,x),x)
if(w!=null)A.jJ(new B.b62(this,w),y.H)
return D.azX},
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
case 2:v.sZ(0,new t.zR(s,r.dm(g,B.dKD(),y._).bx(0)))
return A.l(null,w)}})
return A.m($async$bY,w)},
Vv(d){return this.bn8(d)},
bn8(d){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$Vv=A.j(function(e,f){if(e===1)return A.k(f,w)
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
return A.d(r.dc(0,u).ct(0).e7(0),$async$Vv)
case 2:s=f
r=v.gZ(0)
u=A.U(v.gZ(0).b,y._)
u.push(B.cZI(s))
v.sZ(0,r.awG(u))
return A.l(null,w)}})
return A.m($async$Vv,w)},
Ow(d){return this.bCG(d)},
bCG(d){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p,o,n,m,l
var $async$Ow=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=C.e.la(v.gZ(0).b,new B.b63(d))
m=$.P().b
m===$&&A.b()
u=y.z
l=B
x=2
return A.d(m.R("expenses").bg(0,A.R(["paid",!n.w,"updated_at",new A.aa(Date.now(),0,!1).cP()],u,u)).V("id",d).ct(0).e7(0),$async$Ow)
case 2:t=l.cZI(f)
u=v.gZ(0)
m=A.a([],y.r)
for(s=v.gZ(0).b,r=s.length,q=t.a,p=0;p<s.length;s.length===r||(0,A.I)(s),++p){o=s[p]
if(o.a===q)m.push(t)
else m.push(o)}v.sZ(0,u.awG(m))
return A.l(null,w)}})
return A.m($async$Ow,w)}}
B.Mv.prototype={}
B.a8a.prototype={
gau(d){return this.a}}
B.ac6.prototype={
I(){return"_BudgetFilter."+this.b}}
B.D8.prototype={
P(){return new B.ac7(D.J9)}}
B.ac7.prototype={
TD(d){return this.bcX(d)},
bcX(d){var x=0,w=A.n(y.H),v,u=this,t,s,r
var $async$TD=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(d==null){u.p(new B.bLC(u))
x=1
break}u.p(new B.bLD(u))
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
A.jJ(new B.bLU(this),y.H)},
Q7(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$Q7=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:o=u.gS()
n=$.amp()
m=y.h
l=o.a0(0,n.gb1(),m).x
if(l==null){x=1
break}t=o.a0(0,$.CK(),y.b).b
s=t==null?null:t.b
r=C.e.cR(o.a0(0,n,y.g).b,0,new B.bLy())
t=o.a0(0,$.cp(),y.v).b
q=t==null?null:t.gcw()
t=u.c
t.toString
x=3
return A.d(A.bQ(null,new B.bLz(q,s,new B.bLA(),r),!1,t,!0,!0,null,y.B),$async$Q7)
case 3:p=e
if(p==null){x=1
break}o=o.a0(0,n.gb1(),m)
n=p.a
m=p.b
t=p.c
o.Vv(new G.i5("",l,n,null,p.d,m,t,p.e))
case 1:return A.l(v,w)}})
return A.m($async$Q7,w)},
t(a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="pagamento",a0="pagamentos",a1=f.gS(),a2=a1.G($.CK(),y.b),a3=a1.G($.I2(),y.d),a4=a1.G($.amp(),y.g),a5=a2.b,a6=a5==null?e:B.dJM(a5,a3.b)
a5=A.iP(a1.G($.iy(),y.u),y.R)
x=a5==null?e:a5.b.a
if(x==null)x=C.j2
a5=y.T
w=a1.G(A.cz($.cp(),new B.bLI(),y.v,a5),a5)
if(f.y){a1=f.gapt()
return A.cO(e,C.cS,A.nP(C.f0,40,A.a([C.fC,D.aHk,K.cWi(a1,e),new B.aD4(x,a1,e)],y.p),e,!0,!1),!0,e)}v=J.dQ(x,new B.bLJ(w))
a1=a1.G($.uF(),y.l)
u=a1.gv(a1)
t=new B.bLS(u==null?C.fg:u)
a1=y._
a5=A.U(a4.gbzN(),a1)
for(s=v.a,r=J.cb(s),q=r.gW(s),p=v.b,o=v.$ti.i("fE<1>"),n=new A.fE(q,p,o);n.q();){m=q.gE(q)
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
n.push(new G.i5("booking:"+l+":pay:"+m,k,"Restante, "+j,e,e,t.$2(i,r.w),r.ay,!1))}C.e.n(q,n)}switch(f.w.a){case 0:a1=A.U(B.dcE(q),a1)
C.e.n(a1,a5)
break
case 1:a1=a5
break
case 2:a1=B.dcE(q)
break
default:a1=e}h=C.e.cR(q,0,new B.bLK())
s=a6==null
if(s)g=D.byZ
else{r=a6.b
p=A.a8(r).i("a7<1>")
g=A.U(new A.a7(r,new B.bLL(),p),p.i("z.E"))}if(s)a1=D.bXH
else{s=f.gaRx()
r=y.p
p=A.a([new A.pu(A.a([new A.qM(s,"Nova despesa",e)],r),e),D.aHq,K.cWi(f.gapt(),w),new B.aQm(a6,new B.bLM(f,a6),e)],r)
if(a6.a>0||a5.length!==0||q.length!==0){o=A.aL(a6.gq3(),!1)
n=a5.length
m=n===1?d:a0
l=A.aL(h,!1)
k=q.length
j=k===1?d:a0
p.push(new A.c1("N\xfameros",e,A.a([new A.E1(A.a([new A.le("Gasto",o,""+n+" "+m,e),new A.le("Por pagar",l,""+k+" "+j,e)],y.Q),e)],r),16,e))}o=A.a([],r)
n=a5.length
if(n!==0||q.length!==0){m=q.length
l=f.w
C.e.n(o,A.a([new N.mf(A.a([new A.eq("Todos",l===D.J9,n+m,new B.bLN(f),e),new A.eq("Pendentes",l===D.abQ,m,new B.bLO(f),e),new A.eq("Pagos",l===D.abP,n,new B.bLP(f),e)],y.F),4,!0,e),C.an],r))}o.push(new B.aH0(a1,s,a5.length===0&&q.length===0,e))
p.push(new A.c1("Pagamentos",e,o,16,e))
a1=A.a([new A.fK(g.length===0?"Aparecem sozinhas quando reservares parceiros ou juntares despesas.":"Aparecem sozinhas com as reservas e as despesas. Toca numa para lhe p\xf4r um teto.",0,e)],r)
if(g.length!==0)a1.push(new B.aEm(g,f.x,new B.bLQ(f),e))
p.push(new A.c1("Categorias",e,a1,16,e))
p.push(new A.c1("Exportar",e,A.a([new F.DQ("Gastos e parceiros",!1,new B.bLR(f),e)],r),16,e))
a1=A.nP(C.f0,40,p,e,!0,!1)}return A.cO(e,C.cS,a1,!0,e)},
Ir(d){return this.aYz(d)},
aYz(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Ir=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.c
p.toString
x=3
return A.d(B.aUK(p,d===0?"Teto do or\xe7amento":"Mudar o teto",d),$async$Ir)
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
if(p!=null)p.O(y.q).f.a4(H.HY)
x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Ir,w)}}
B.aQm.prototype={
t(d){var x,w,v,u,t=this.c,s=t.a
if(s<=0){t=t.gq3()>0?"Gastos "+A.aL(t.gq3(),!1)+", diz quanto querem gastar":"Diz quanto querem gastar e v\xeas quanto falta."
return A.vl(new A.h6("Definir o teto",this.d,!1,null),t,"Teto do or\xe7amento",C.hK,0,"por definir","\u2014")}x=C.k.aP(t.gaBQ()*100)
w=s-t.gq3()<0?"Acima do teto":"Ainda tens"
v=A.aL(Math.abs(s-t.gq3()),!1)
s=A.aL(s,!1)
u=t.gaBQ()
return A.aO(A.vl(H.a1P,"Gastos "+A.aL(t.gq3(),!1)+", "+x+"% do teto",w,C.hK,u,"de "+s,v),this.d,"Mudar o teto do or\xe7amento")}}
B.aEm.prototype={
t(d){var x,w,v=this,u=v.d,t=u||v.c.length<=5,s=v.c,r=t?s:A.dw(s,0,A.ev(5,"count",y.S),A.a8(s).c).bx(0),q=y.p,p=A.a([],q)
for(x=r.length,w=0;w<r.length;r.length===x||(0,A.I)(r),++w)p.push(new B.aEn(r[w],null))
q=A.a([A.eQ(p,0)],q)
p=s.length
if(p>5){u=u?"Ver menos":"Ver todas ("+p+")"
q.push(new A.h6(u,v.e,!0,null))}return A.x(q,C.E,C.h,C.l)}}
B.aEn.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p=null,o=this.e.a,n=o.d,m=y.T,l=e.G(A.cz($.cp(),new B.bO3(),y.v,m),m)
if(l==null)x=C.r5
else{m=e.G($.d1D().$1(l),y.y)
m=m.gv(m)
x=m==null?C.r5:m}m=A.a([],y.s)
for(w=B.dhM(o.c),v=w.length,u=J.a6(x),t=0;t<v;++t){s=u.h(x,w[t])
if(s!=null)C.e.n(m,s)}w=n===0
r=w?0:o.b/n
v=new B.bO5(this,d)
if(w)return A.k1(!1,!1,p,v,A.aL(o.b,!1)+" gastos, sem teto",o.a,new A.mc("P\xf4r teto",new B.bO4(this,d,e),!0,p))
w=A.aL(o.b,!1)
u=A.aL(n,!1)
s=y.p
q=A.a([A.aG(new A.a4w(r,6,p),p,92)],s)
if(m.length!==0)C.e.n(q,A.a([C.aC,new B.anU(m,p)],s))
return A.k1(!1,!1,p,v,w+" de "+u,o.a,A.x(q,C.dH,C.h,C.I))}}
B.aDU.prototype={
t(d){var x,w,v=null,u=$.ay,t=$.fc.c3(0.55),s=A.a2(18),r=A.a2(12),q=this.c,p=q.e
r=A.hV(r,A.aG(p==null?A.kt(A.b1(C.iT,u,v,v,v),C.t,!0):A.or(p,144,new B.bKX(u),!1,C.bw,A.wy(),!1,v,v,v),48,48),C.bh)
p=A.h(q.b,1,C.a1,v,v,D.c3z,v,v)
x=A.b1(C.hF,u,v,v,14)
w=q.d
q=w>0?q.gPF()+", "+A.aL(w,!1):q.gPF()
w=y.p
return new A.S(C.e4,A.aO(A.A(v,A.N(A.a([r,C.aj,A.a4(A.x(A.a([p,C.jg,A.N(A.a([x,C.dM,new A.df(1,C.be,A.h(q,1,C.a1,v,v,A.aH(v,v,u,v,v,v,v,v,v,v,v,13,v,v,C.bi,v,v,!0,v,v,v,v,v,v,v,v),v,v),v)],w),C.u,C.h,C.l,0,v)],w),C.G,C.h,C.l),1),A.b1(C.fz,u,v,v,v)],w),C.u,C.h,C.l,0,v),C.r,v,v,new A.Q(t,v,v,s,v,v,C.z),v,v,v,C.ei,v,v,v),new B.bKY(d),v),v)}}
B.aH0.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.e
if(h.length===0)return this.r?A.JT(A.a([new A.h6("+ Nova despesa",this.f,!0,i)],y.p),C.eT,"Aparecem aqui os das reservas e os que juntares \xe0 m\xe3o.","Ainda sem pagamentos"):D.aBj
x=new B.bXU(e,d)
w=y.p
v=A.a([],w)
for(u=h.length,t=0;t<h.length;h.length===u||(0,A.I)(h),++t){s=h[t]
r=s.a
q=C.f.cK(r,":pay:")
r=C.f.b2(r,"booking:")
if(r&&!s.w&&q>0){r=s.c
p=B.dcs(r)
o=B.dcs(r)
n=A.rH(r," \xb7 ",0)?C.f.cK(r," \xb7 "):C.f.cK(r,", ")
r=n<0?r:C.f.ac(r,0,n)
m=A.aL(s.f,!1)
l=s.r
k=l==null?"":", at\xe9 "+B.dd7(l)
v.push(new A.te(new A.cg(p,44,i,!1,!0,i),o,r+" "+m+k,"Pagar",new B.bXQ(d,e,s,q),A.HX(l)===C.f8,i))
continue}p=r?new B.bXR(d):new B.bXS(x,s)
v.push(new B.XW(s,p,r||s.w?i:new B.bXT(x,s),i))}h=A.a([],w)
for(j=0;j<v.length;++j){u=A.a([],w)
if(j>0&&v[j] instanceof B.XW&&v[j-1] instanceof B.XW)u.push(C.iJ)
u.push(v[j])
C.e.n(h,u)}h.push(D.aB_)
return A.x(h,C.E,C.h,C.l)}}
B.XW.prototype={
t(d){var x=this.c,w=x.r,v=A.a([A.aL(x.f,!1)],y.s),u=x.w
if(!u&&w!=null)v.push("at\xe9 "+B.dd7(w))
v=C.e.a1(v,", ")
if(u)u=D.aH5
else{u=this.e
u=u!=null?new A.mc("Marcar pago",u,!0,null):D.aHc}return A.k1(!1,!1,null,this.d,v,x.c,u)}}
B.aD_.prototype={}
B.O0.prototype={
P(){var x=$.ab()
return new B.abM(new A.aI(C.ao,x),new A.aI(C.ao,x))}}
B.abM.prototype={
ad(){var x=this
x.aq()
x.d.am(0,new B.bID(x))
x.e.am(0,new B.bIE(x))},
m(){var x=this.d,w=$.ab()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a7()},
gahG(){var x=C.f.C(this.e.a.a)
x=A.aZ(x," ","")
return A.f1(A.aZ(x,",","."))},
aSK(){var x,w,v,u,t=this,s=t.gahG()
t.p(new B.bIr(t))
x=C.f.C(t.d.a.a)
if(x.length===0||s==null||s<=0)return
w=t.c
w.toString
w=A.ao(w,!1)
v=t.w
u=v?null:t.f
w.ao(new B.aD_(x,s,u,t.r,v))},
asd(d,e,f,g,h){var x=null,w=h?C.fT:x,v=y.p,u=A.a4(A.x(A.a([A.h(d,x,x,x,x,C.aa,x,x),C.aP,A.h(e,x,x,x,x,C.L,x,x)],v),C.G,C.h,C.l),1),t=f?C.bt:x,s=f?x:A.aW(L.kz,1.5),r=f?C.nW:x
return A.bi(x,!0,x,A.d5(C.bz,A.A(x,A.N(A.a([u,A.A(x,r,C.r,x,x,new A.Q(t,x,s,x,x,x,C.ap),x,24,x,x,x,x,24)],v),C.u,C.h,C.l,0,x),C.r,x,C.cL,new A.Q(x,x,w,x,x,x,C.z),x,x,x,C.h_,x,x,x),C.a0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,!1,C.b_),!1,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,C.a4,x)},
bjs(d,e,f,g){return this.asd(d,e,f,g,!0)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.gahG()
if(i==null)i=0
x=k.a
w=x.d
v=w==null?j:w-x.e-i
x=k.d
u=C.f.C(x.a.a).length!==0&&i>0
w=new B.bIA()
t=y.w
s=A.aT(d,j,t).w
r=y.p
q=A.a([D.c7V],r)
q.push(A.h(k.a.c,j,j,j,j,C.L,j,j))
q=A.N(A.a([A.a4(A.x(q,C.G,C.h,C.l),1),C.a8],r),C.u,C.h,C.l,0,j)
p=A.a2(22)
o=A.aW(C.x,1.5)
n=A.a([D.c8Y,A.N(A.a([new B.ato(A.cr(j,C.a7,!1,j,!0,C.y,j,A.ct(),k.e,j,j,j,j,j,2,D.aFa,C.a0,!0,j,!0,j,!1,j,C.aB,j,j,j,j,C.hk,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.ak,j,j,j,j,j,j,j,j,j,j,j,D.aaz,!0,C.dN,j,C.b1,j,j,j,j),j),C.bg,D.c8m],r),C.ev,C.bS,C.l,0,C.aK)],r)
if(v!=null){m=v>=0
l=m?"Ainda tens "+B.cYS(v)+" no teto":"Passa o teto em "+B.cYS(-v)
n.push(A.h(l,j,j,j,j,A.aH(j,j,m?C.X:C.bW,j,j,j,j,j,j,j,j,13,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j))}if(k.x&&i<=0)n.push(D.c7B)
p=A.A(j,A.x(n,C.u,C.h,C.l),C.r,j,j,new A.Q(C.t,j,o,p,j,j,C.z),j,j,j,C.bu,j,j,j)
o=A.h("O QU\xca",j,j,j,j,C.aG,j,j)
n=A.a2(26)
m=k.x&&C.f.C(x.a.a).length===0?A.aW(C.bW,1.5):j
n=A.a([p,C.a_,new A.S(C.e4,o,j),A.A(C.bj,A.cr(j,C.a7,!1,j,!0,C.y,j,A.ct(),x,j,j,j,j,j,2,D.aEO,C.a0,!0,j,!0,j,!1,j,C.aB,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.ak,j,j,j,j,j,j,j,j,j,j,j,C.eG,!0,C.ax,j,C.fP,j,j,j,j),C.r,j,j,new A.Q(C.aq,j,m,n,j,j,C.z),j,52,j,C.fe,j,j,j)],r)
if(k.x&&C.f.C(x.a.a).length===0)n.push(D.bKS)
n.push(C.a_)
n.push(new U.a1F(k.r,new B.bIw(k),j))
n.push(C.a_)
n.push(new A.S(C.e4,A.h("ESTADO",j,j,j,j,C.aG,j,j),j))
x=A.a2(22)
p=k.w
o=!p
o=A.a([k.bjs("Por pagar","Fica em \xabPor pagar\xbb at\xe9 marcares como pago.",o,new B.bIx(k)),k.asd("J\xe1 est\xe1 pago","Conta logo no \xabGasto\xbb.",p,new B.bIy(k),o)],r)
if(!k.w){p=k.f
if(p==null)w="Opcional"
else{p=A.p(w.$1(A.aw(p)))
m=k.f
m.toString
m=A.p(w.$1(A.aq(m)))
w=k.f
w.toString
w=p+"/"+m+"/"+A.aC(w)}o.push(A.bi(j,!0,j,A.d5(C.bz,A.aG(A.N(A.a([D.azG,A.h(w,j,j,j,j,C.ce,j,j),C.dM,C.ie],r),C.u,C.h,C.l,0,j),56,j),C.a0,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new B.bIz(k,d),j,j,j,j,j,j,!1,C.b_),!1,j,j,j,!1,j,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,C.a4,j))}n.push(A.A(j,A.x(o,C.u,C.h,C.l),C.r,j,j,new A.Q(C.aq,j,j,x,j,j,C.z),j,j,j,C.cO,j,j,j))
n.push(C.a_)
n.push(D.cdr)
x=A.dU(A.x(n,C.E,C.h,C.l),C.y,j,C.ej,j,C.au)
t=A.aT(d,C.b4,t).w
w=A.cd(u?C.x:C.x.c3(0.35),j,j,C.t,j,j,C.ab,j,j,C.eH)
return new A.S(new A.a3(0,0,0,s.f.d),A.x(A.a([new A.S(C.jR,q,j),new A.df(1,C.be,x,j),new A.S(new A.a3(20,16,20,20+t.r.d),A.aG(new A.am(A.bE(A.h(u?"Guardar, "+B.cYS(i):"Guardar",j,j,j,j,j,j,j),k.gaSJ(),w),j),52,j),j)],r),C.E,C.h,C.I),j)}}
B.Xz.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=e.G($.CK(),y.b).b
if(j==null)x=k
else{j=j.c
j=A.f8(new A.a7(j,new B.bO7(l),A.a8(j).i("a7<1>")))
x=j}if(x==null)x=l.e
j=e.G($.amp(),y.g).b
w=A.a8(j).i("a7<1>")
v=A.U(new A.a7(j,new B.bO8(l),w),w.i("z.E"))
C.e.cu(v,new B.bO9())
j=y.T
u=e.G(A.cz($.cp(),new B.bOa(),y.v,j),j)
t=B.dhM(l.e.c)
if(u==null)s=I.Fu
else{j=e.G($.aWG().$1(u),y.k)
j=j.gv(j)
if(j==null)j=I.Fu
j=J.dQ(j,new B.bOb(t))
s=A.U(j,j.$ti.i("z.E"))}j=A.aT(d,k,y.w).w
w=A.h(x.a,k,k,k,k,A.az(d).ok.r,k,k)
r=A.a4(new B.ais("Gasto",A.aL(x.b,!1),k),1)
q=x.d
p=y.p
q=A.a([C.a8,C.a_,w,C.aA,A.N(A.a([r,C.af,A.a4(A.aO(new B.ais("Teto, tocar para mudar",q===0?"Definir":A.aL(q,!1),k),new B.bOc(d,e,x),k),1)],p),C.u,C.h,C.l,0,k)],p)
if(s.length!==0){w=A.a([C.br,A.h("Contratado na app",k,k,k,k,A.az(d).ok.w,k,k),C.M],p)
for(r=s.length,o=0;o<s.length;s.length===r||(0,A.I)(s),++o)w.push(new B.aDU(s[o],k))
C.e.n(q,w)}q.push(C.br)
q.push(A.h("Despesas",k,k,k,k,A.az(d).ok.w,k,k))
q.push(C.M)
w=v.length
if(w===0)q.push(D.bKf)
else for(o=0;o<v.length;v.length===w||(0,A.I)(v),++o){n=v[o]
r=A.h(n.c,k,k,k,k,C.hV,k,k)
m=n.r
m=m==null?k:A.h("At\xe9 "+C.f.aO(C.j.k(A.aw(m)),2,"0")+"/"+C.f.aO(C.j.k(A.aq(m)),2,"0")+"/"+A.aC(m),k,k,k,k,k,k,k)
q.push(A.jo(!1,C.Y,k,k,!0,k,k,k,!0,k,k,k,k,k,k,k,!1,k,k,k,k,k,m,k,r,k,A.N(A.a([A.h(A.aL(n.f,!1),k,k,k,k,D.c5K,k,k),C.a9,new Q.Dj(n.w,new B.bOd(e,n),k,$.ay,k,k,!1,k,k,k,k,!1,k,k,!1,k,R.Jb,k)],p),C.u,C.h,C.I,0,k),k))}return A.bF(!0,new A.e7(new A.aQ(0,1/0,0,j.a.b*0.8),A.d2(q,k,M.CY,k,k,!1,!0),k),k,C.Y,!0)}}
B.ais.prototype={
t(d){var x=null,w=A.a2(16)
return A.A(x,A.x(A.a([A.h(this.c,x,x,x,x,C.bk,x,x),C.an,A.h(this.d,x,x,x,x,O.aal,x,x)],y.p),C.G,C.h,C.l),C.r,x,x,new A.Q(C.aq,x,x,w,x,x,C.z),x,x,x,C.cN,x,x,x)}}
B.aD4.prototype={
b8(d,e){var x,w=y.t,v=e.G(A.cz($.cp(),new B.bJz(),y.v,w),w),u=e.G($.d1C(),y.o)
w=e.G($.uF(),y.l)
x=w.gv(w)
return A.hA(u,new B.bJA(this,new B.bJF(x==null?C.fg:x),v),new B.bJB(e),new B.bJC(),!1,!0,!1)}}
B.anU.prototype={
t(d){var x,w,v,u,t,s,r,q,p=null,o=$.ay,n=y.p,m=A.a([],n)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=$.fc
s=new A.ba(999,999)
r=new A.b9(o.c3(0.25),1,C.ae,-1)
q=A.b1(C.hF,o,p,p,13)
t=A.A(p,A.N(A.a([q,C.rO,new A.df(1,C.be,A.h(u,1,C.a1,p,p,new A.O(!0,o,p,p,p,p,14,C.d0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p),p),A.b1(C.fz,o,p,p,16)],n),C.u,C.h,C.I,0,p),C.r,p,D.afy,new A.Q(t,p,new A.dN(r,r,r,r),new A.cI(s,s,s,s),p,p,C.z),p,p,p,D.aud,p,p,p)
m.push(new A.k8(new A.oL(p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,"Contratado na app: "+u+". Abrir reservas",p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.a4,p,p,p,p),!1,!1,p,!1,!1,new A.iF(t,new B.aZo(d),p,p),p))}return A.em(C.bl,m,C.r,C.bq,6,6)}}
B.a7X.prototype={
saKk(d){return},
saKj(d){return},
cc(d){return this.aX(C.c7,d,this.gc7())},
c0(d){var x=this.U$
if(x==null)return 0
return B.bt8(x.aX(C.c7,d,x.gc7()),this.T)},
cb(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aX(C.c7,1/0,w.gc7())
x=w.U$
return B.bt8(x.aX(C.dD,d,x.gd1()),w.aC)},
ca(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aX(C.c7,1/0,w.gc7())
x=w.U$
return B.bt8(x.aX(C.cY,d,x.gcO()),w.aC)},
I_(d,e){var x=e.a>=e.b?null:B.bt8(d.aX(C.c7,e.d,d.gc7()),this.T)
return e.GI(null,x)},
wT(d,e){var x=this.U$
return x==null?new A.af(A.ai(0,d.a,d.b),A.ai(0,d.c,d.d)):e.$2(x,this.I_(x,d))},
dK(d){return this.wT(d,A.lz())},
eM(d,e){var x=this.U$
return x==null?null:x.hj(this.I_(x,d),e)},
cm(){this.fy=this.wT(y.f.a(A.ah.prototype.gaM.call(this)),A.uA())}}
B.ato.prototype={
br(d){var x=null,w=new B.a7X(x,x,x,new A.c8(),A.bd(y.j))
w.bq()
w.sbN(x)
return w},
bB(d,e){e.saKk(null)
e.saKj(null)}}
var z=a.updateTypes(["C(i5)","T(T)","T(T,i5)","v(i5,i5)","T(T,DF)","zR()","D<~>(c?)","D<~>()","O0(M)","C(DF)","D<lV>()","Xz(M)","~(i5)","~()","C(ny)","C(rM)","i5(a5<c,@>)","DP()"])
B.cH9.prototype={
$1(d){return this.aFc(d)},
aFc(a1){var x=0,w=A.n(y.m),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$1=A.j(function(a2,a3){if(a2===1)return A.k(a3,w)
for(;;)switch(x){case 0:A.u0(a1)
u=y.t
t=a1.G(A.cz($.cp(),new B.cH5(),y.v,u),u)
u=J.a6(t)
if(u.gY(t)){v=D.bz_
x=1
break}s=A.a([],y.s)
for(r=u.gW(t);r.q();)s.push(r.gE(r).a)
r=$.P()
q=r.b
q===$&&A.b()
p=y.G
o=q.R("budgets").al(0,"wedding_id, total").dE("wedding_id",s).b6(new B.cH6(),p)
n=r.b.R("budget_categories").al(0,"wedding_id, amount").dE("wedding_id",s).b6(new B.cH7(),p)
m=r.b.R("expenses").al(0,"wedding_id, amount, paid").dE("wedding_id",s).b6(new B.cH8(),p)
p=y.N
s=y.i
r=A.F(p,s)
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
case 5:h=A.F(p,s)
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
case 8:e=A.F(p,s)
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
s.push(new A.aNA([p,l,q,k==null?0:k]))}v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1295}
B.cH5.prototype={
$1(d){return d.c},
$S:145}
B.cH6.prototype={
$1(d){return d},
$S:43}
B.cH7.prototype={
$1(d){return d},
$S:43}
B.cH8.prototype={
$1(d){return d},
$S:43}
B.b4r.prototype={
$2(d,e){return d+e.a.b},
$S:z+4}
B.b64.prototype={
$1(d){return d.w},
$S:z+0}
B.b65.prototype={
$1(d){return!d.w},
$S:z+0}
B.b61.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37}
B.b62.prototype={
$0(){return this.a.bY(0,this.b)},
$S:1}
B.b63.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.bLC.prototype={
$0(){return this.a.y=!0},
$S:0}
B.bLD.prototype={
$0(){return this.a.y=!1},
$S:0}
B.bLU.prototype={
$0(){return this.a.gS().a0(0,$.CK().gb1(),y.x).Zt(0).eh(new B.bLT())},
$S:1}
B.bLT.prototype={
$1(d){},
$S:13}
B.bLy.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bLA.prototype={
$1(d){return A.CG(C.k.a9(d,0),A.aU("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bLB(),null)+" \u20ac"},
$S:108}
B.bLB.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:47}
B.bLz.prototype={
$1(d){var x,w=this,v=A.a([],y.s),u=w.a
if(u!=null)v.push(u)
u=w.b
x=u!=null
if(x&&u>0)v.push("teto de "+A.p(w.c.$1(u)))
v=C.e.a1(v,", ")
u=x&&u>0?u:null
return new B.O0(v,u,w.d,null)},
$S:z+8}
B.bLI.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37}
B.bLJ.prototype={
$1(d){return d.x!==C.e1&&d.b===this.a},
$S:49}
B.bLS.prototype={
$2(d,e){return A.je(d,this.a.k6(e))},
$1(d){return this.$2(d,null)},
$S:1298}
B.bLK.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bLL.prototype={
$1(d){var x=d.a
return x.b>0||x.d>0},
$S:z+9}
B.bLM.prototype={
$0(){return this.a.Ir(this.b.a)},
$S:0}
B.bLN.prototype={
$0(){var x=this.a
return x.p(new B.bLH(x))},
$S:0}
B.bLH.prototype={
$0(){return this.a.w=D.J9},
$S:0}
B.bLO.prototype={
$0(){var x=this.a
return x.p(new B.bLG(x))},
$S:0}
B.bLG.prototype={
$0(){return this.a.w=D.abQ},
$S:0}
B.bLP.prototype={
$0(){var x=this.a
return x.p(new B.bLF(x))},
$S:0}
B.bLF.prototype={
$0(){return this.a.w=D.abP},
$S:0}
B.bLQ.prototype={
$0(){var x=this.a
return x.p(new B.bLE(x))},
$S:0}
B.bLE.prototype={
$0(){var x=this.a
return x.x=!x.x},
$S:0}
B.bLR.prototype={
$0(){return B.Cz(this.a.gS().a0(0,$.cp(),y.v).b.a)},
$S:z+10}
B.cDo.prototype={
$1(d){var x=null,w=this.b
return new A.f_(A.h(this.a,x,x,x,x,x,x,x),A.cr(x,C.a7,!0,x,!0,C.y,x,A.ct(),w,x,x,x,x,x,2,D.aFo,C.a0,!0,x,!0,x,!1,x,C.aB,x,x,x,x,C.hk,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.ak,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.ax,x,C.b1,x,x,x,x),A.a([new A.am(A.cR(C.d3,x,x,new B.cDm(d),x,x),x),new A.am(A.bE(C.dz,new B.cDn(d,w),x),x)],y.p),x)},
$S:19}
B.cDm.prototype={
$0(){return A.ao(this.a,!1).by()},
$S:0}
B.cDn.prototype={
$0(){var x=A.ao(this.a,!1),w=C.f.C(this.b.a.a)
w=A.aZ(w," ","")
return x.ao(A.f1(A.aZ(w,",",".")))},
$S:0}
B.cDy.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bw(2100,1,1,0,0)
x=e.r
return w.bA(0,x==null?A.bw(2100,1,1,0,0):x)},
$S:z+3}
B.bO3.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37}
B.bO5.prototype={
$0(){return A.bQ(null,new B.bO6(this.a),!1,this.b,!0,!0,null,y.H)},
$S:0}
B.bO6.prototype={
$1(d){return new B.Xz(this.a.e.a,null)},
$S:z+11}
B.bO4.prototype={
$0(){return B.al4(this.b,this.c,this.a.e.a.a,0)},
$S:0}
B.bKY.prototype={
$0(){var x=this.a
A.ao(x,!1).by()
A.ae(x).ag("/bookings",null,y.X)},
$S:0}
B.bKX.prototype={
$3(d,e,f){return A.kt(A.b1(C.iT,this.a,null,null,null),C.t,!0)},
$S:92}
B.bXU.prototype={
$1(d){var x,w,v=null
this.a.a0(0,$.amp().gb1(),y.h).Ow(d.a)
x=this.b.O(y.q).f
w='"'+d.c
x.a4(A.c7(v,v,v,v,v,C.y,v,A.h(d.w?w+'" marcada como por pagar.':w+'" marcada como paga.',v,v,v,v,v,v,v),v,C.U,v,v,v,v,v,v,v,v,v,v))},
$S:z+12}
B.bXQ.prototype={
$0(){var x=this
return A.rF(x.a,x.b,C.f.bC(x.c.a,x.d+5),null,null,null)},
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
B.bID.prototype={
$0(){return this.a.p(new B.bIC())},
$S:0}
B.bIC.prototype={
$0(){},
$S:0}
B.bIE.prototype={
$0(){return this.a.p(new B.bIB())},
$S:0}
B.bIB.prototype={
$0(){},
$S:0}
B.bIq.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:47}
B.bIr.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bIA.prototype={
$1(d){return C.f.aO(C.j.k(d),2,"0")},
$S:31}
B.bIw.prototype={
$1(d){var x=this.a
return x.p(new B.bIv(x,d))},
$S:141}
B.bIv.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.bIx.prototype={
$0(){var x=this.a
return x.p(new B.bIu(x))},
$S:0}
B.bIu.prototype={
$0(){return this.a.w=!1},
$S:0}
B.bIy.prototype={
$0(){var x=this.a
return x.p(new B.bIt(x))},
$S:0}
B.bIt.prototype={
$0(){return this.a.w=!0},
$S:0}
B.bIz.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=new A.aa(Date.now(),0,!1)
s=v.a
r=s.f
if(r==null)r=t
x=2
return A.d(S.aVQ(v.b,A.bw(A.aC(t)-1,1,1,0,0),r,A.bw(A.aC(t)+5,12,31,0,0),"Data do pagamento"),$async$$0)
case 2:u=e
if(u!=null&&s.c!=null)s.p(new B.bIs(s,u))
return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
B.bIs.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.bO7.prototype={
$1(d){return d.a===this.a.e.a},
$S:z+14}
B.bO8.prototype={
$1(d){return d.d==this.a.e.c},
$S:z+0}
B.bO9.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bw(2100,1,1,0,0)
x=e.r
return w.bA(0,x==null?A.bw(2100,1,1,0,0):x)},
$S:z+3}
B.bOa.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:37}
B.bOb.prototype={
$1(d){return C.e.u(this.a,d.a)},
$S:z+15}
B.bOc.prototype={
$0(){var x=this.c
return B.al4(this.a,this.b,x.a,x.d)},
$S:0}
B.bOd.prototype={
$1(d){return this.a.a0(0,$.amp().gb1(),y.h).Ow(this.b.a)},
$S:156}
B.bJz.prototype={
$1(d){return d.c},
$S:145}
B.bJF.prototype={
$2(d,e){return A.je(d,this.a.k6(e))},
$S:44}
B.bJC.prototype={
$0(){return D.bKV},
$S:86}
B.bJB.prototype={
$2(d,e){return A.JT(A.a([new A.h6("Tentar outra vez",new B.bJs(this.a),!1,null)],y.p),C.eT,"Verifica a liga\xe7\xe3o e tenta outra vez.","N\xe3o foi poss\xedvel carregar")},
$S:1299}
B.bJs.prototype={
$0(){return this.a.ak($.d1C())},
$S:0}
B.bJA.prototype={
$1(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="em todos os eventos",g=this.a,f=new B.bJD(g),e=new B.bJE(g,this.b),d=J.cb(a4),a0=d.cR(a4,0,new B.bJt()),a1=d.cR(a4,0,new B.bJu(f)),a2=d.cR(a4,0,new B.bJv(e)),a3=y.N
a3=A.F(a3,a3)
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
x=A.vl(i,""+t+" "+r+w,"Todos os eventos",C.hK,u,v,x)
v=y.p
u=A.a([new A.E1(A.a([new A.le("Gasto",A.aL(a1,!1),h,i),new A.le("Por pagar",A.aL(a2,!1),h,i)],y.Q),i)],v)
d=d.gA(a4)
w=A.a([],v)
for(t=A.eo(a4,0,y.A),r=J.an(t.a),q=t.b,t=new A.bW(r,q,A.u(t).i("bW<1>")),p=y.s;t.q();){o={}
n=t.c
n=n>=0?new A.Z(q+n,r.gE(r)):A.al(A.c0())
o.a=null
m=n.b
o.a=m
l=A.a([],v)
if(n.a>0)l.push(C.iJ)
n=a3.h(0,m.a[0])
n=A.h(n==null?"Evento":n,1,C.a1,i,i,C.aa,i,i)
k=o.a.a[2]
k=A.a([k>0?"Teto "+A.aL(k,!1):"Sem teto"],p)
j=o.a.a
if(j[3]+e.$1(j[0])>0){j=o.a.a
k.push("por pagar "+A.aL(j[3]+e.$1(j[0]),!1))}n=A.x(A.a([n,C.aP,A.h(C.e.a1(k,", "),i,i,i,i,C.L,i,i)],v),C.G,C.h,C.l)
k=o.a.a
l.push(new A.iF(A.A(i,A.N(A.a([new A.bI(1,C.at,n,i),C.af,A.h(A.aL(k[1]+f.$1(k[0]),!1),i,i,i,i,C.aa,i,i),C.bg,C.ie],v),C.u,C.h,C.l,0,i),C.r,C.as,C.cL,i,i,i,i,C.cn,i,i,i),new B.bJw(o,g),i,i))
C.e.n(w,l)}return A.x(A.a([x,new A.c1("N\xfameros",i,u,16,i),new A.c1("Por evento ("+d+")",i,w,16,i),D.aB1],v),C.E,C.h,C.l)},
$S:1300}
B.bJD.prototype={
$1(d){return J.dQ(this.a.e,new B.bJq(d)).cR(0,0,new B.bJr())},
$S:168}
B.bJq.prototype={
$1(d){return d.b===this.a&&d.x!==C.e1},
$S:49}
B.bJr.prototype={
$2(d,e){return d+e.w},
$S:454}
B.bJE.prototype={
$1(d){return J.dQ(this.a.e,new B.bJx(d)).cR(0,0,new B.bJy(this.b))},
$S:168}
B.bJx.prototype={
$1(d){return d.b===this.a&&d.x!==C.e1},
$S:49}
B.bJy.prototype={
$2(d,e){var x,w
if(e.y!=null){x=e.z
if(x==null)x=0
x=this.a.$2(x,e.w)}else x=0
if(e.at!=null){w=e.ax
if(w==null)w=0
w=this.a.$2(w,e.w)}else w=0
return d+x+w},
$S:454}
B.bJt.prototype={
$2(d,e){return d+e.a[2]},
$S:202}
B.bJu.prototype={
$2(d,e){var x=e.a
return d+x[1]+this.a.$1(x[0])},
$S:202}
B.bJv.prototype={
$2(d,e){var x=e.a
return d+x[3]+this.a.$1(x[0])},
$S:202}
B.bJw.prototype={
$0(){return this.b.f.$1(this.a.a.a[0])},
$S:0}
B.aZo.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u,u=a._instance_1u
x(B,"dKD","cZI",16)
w(B,"dKC","drp",17)
v(B.DP.prototype,"giG","d0",5)
var t
u(t=B.ac7.prototype,"gapt","TD",6)
v(t,"gaRx","Q7",7)
v(B.abM.prototype,"gaSJ","aSK",13)
u(t=B.a7X.prototype,"gcT","cc",1)
u(t,"gc7","c0",1)
u(t,"gd1","cb",1)
u(t,"gcO","ca",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bz,[B.cH9,B.cH5,B.cH6,B.cH7,B.cH8,B.b64,B.b65,B.b61,B.b63,B.bLT,B.bLA,B.bLB,B.bLz,B.bLI,B.bLJ,B.bLS,B.bLL,B.cDo,B.bO3,B.bO6,B.bKX,B.bXU,B.bIq,B.bIA,B.bIw,B.bO7,B.bO8,B.bOa,B.bOb,B.bOd,B.bJz,B.bJA,B.bJD,B.bJq,B.bJE,B.bJx])
x(A.L,[B.DF,B.b4q,B.zR,B.Mv,B.a8a,B.aD_])
x(A.cL,[B.b4r,B.bLy,B.bLK,B.cDy,B.bO9,B.bJF,B.bJB,B.bJr,B.bJy,B.bJt,B.bJu,B.bJv])
w(B.DP,A.fq)
x(A.bM,[B.b62,B.bLC,B.bLD,B.bLU,B.bLM,B.bLN,B.bLH,B.bLO,B.bLG,B.bLP,B.bLF,B.bLQ,B.bLE,B.bLR,B.cDm,B.cDn,B.bO5,B.bO4,B.bKY,B.bXQ,B.bXR,B.bXS,B.bXT,B.bID,B.bIC,B.bIE,B.bIB,B.bIr,B.bIv,B.bIx,B.bIu,B.bIy,B.bIt,B.bIz,B.bIs,B.bOc,B.bJC,B.bJs,B.bJw,B.aZo])
w(B.ac6,A.fj)
w(B.D8,A.dB)
w(B.ac7,A.dx)
x(A.H,[B.aQm,B.aEm,B.aDU,B.XW,B.ais,B.anU])
x(A.ew,[B.aEn,B.aH0,B.Xz,B.aD4])
w(B.O0,A.G)
w(B.abM,A.Y)
w(B.a7X,A.Vj)
w(B.ato,A.ch)})()
A.bt(b.typeUniverse,JSON.parse('{"DP":{"fq":["zR"]},"O0":{"G":[],"e":[],"f":[]},"Xz":{"G":[],"e":[],"f":[]},"D8":{"G":[],"e":[],"f":[]},"ac7":{"Y":["D8"]},"aQm":{"H":[],"e":[],"f":[]},"aEm":{"H":[],"e":[],"f":[]},"aEn":{"G":[],"e":[],"f":[]},"aDU":{"H":[],"e":[],"f":[]},"aH0":{"G":[],"e":[],"f":[]},"XW":{"H":[],"e":[],"f":[]},"abM":{"Y":["O0"]},"ais":{"H":[],"e":[],"f":[]},"aD4":{"G":[],"e":[],"f":[]},"anU":{"H":[],"e":[],"f":[]},"a7X":{"ag":[],"ce":["ag"],"ah":[],"f":[],"bu":[]},"ato":{"ch":[],"bs":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{l:x("ax<f7>"),k:x("ax<t<rM>>"),u:x("ax<t<fJ>>"),o:x("ax<t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>>"),y:x("ax<a5<c,t<c>>>"),f:x("aQ"),x:x("zw"),b:x("uT"),d:x("rR"),j:x("k0"),Z:x("nE"),v:x("en"),_:x("i5"),h:x("DP"),g:x("zR"),D:x("r<DF>"),r:x("r<i5>"),Q:x("r<le>"),F:x("r<eq>"),Y:x("r<a5<c,@>>"),n:x("r<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),E:x("r<a8a>"),c:x("r<Mv>"),s:x("r<c>"),p:x("r<e>"),R:x("t<fJ>"),t:x("t<f6>"),G:x("t<a5<c,@>>"),m:x("t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),P:x("a5<c,@>"),w:x("dC"),A:x("+eventId,spentByHand,total,unpaidByHand(c,T,T,T)"),e:x("lV"),N:x("c"),B:x("aD_"),q:x("dj"),i:x("T"),z:x("@"),S:x("v"),X:x("L?"),T:x("c?"),I:x("T?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.afy=new A.aQ(0,1/0,32,1/0)
D.aud=new A.a3(8,5,6,5)
D.ch0=new A.E("Prazo",null,C.aa,null,null,null,null,null,null,null)
D.azG=new A.bI(1,C.at,D.ch0,null)
D.byG=x([],y.r)
D.azX=new B.zR(!1,D.byG)
D.aB_=new A.fK("Os pagamentos que fazes por fora: \xabMarcar pago\xbb quando pagares.",10,null)
D.aB1=new A.fK("Toca num evento para ver os pagamentos e as categorias dele.",12,null)
D.aBj=new A.fK("Sem pagamentos nesta vista.",8,null)
D.aEO=new A.dG(null,null,null,null,null,null,null,null,null,null,"Ex.: vestido, convites, alian\xe7as",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aQ,null,null,C.aQ,C.aQ,!0,null,null,null,null)
D.aFa=new A.dG(null,null,null,null,null,null,null,null,null,null,"0,00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aQ,null,null,C.aQ,C.aQ,!0,null,null,null,null)
D.aFo=new A.dG(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"\u20ac",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aH5=new A.dX("Pago",C.cV,null)
D.aHc=new A.dX("Por pagar",C.hI,null)
D.aHk=new A.lj("Or\xe7amento","Todos os teus eventos",null)
D.aHq=new A.lj("Or\xe7amento",null,null)
D.bxX=x(["catering"],y.s)
D.byZ=x([],y.D)
D.bz_=x([],y.n)
D.bzq=x(["flowers_decor"],y.s)
D.bAU=x(["music_dj","bands_musicians"],y.s)
D.bBr=x(["photography"],y.s)
D.bCD=x(["venue"],y.s)
D.aEC=new A.vg("Ainda n\xe3o h\xe1 despesas nesta categoria.",C.kJ,null)
D.bKf=new A.S(C.fZ,D.aEC,null)
D.c9m=new A.E("A despesa precisa de um t\xedtulo",null,C.l7,null,null,null,null,null,null,null)
D.bKS=new A.S(T.NN,D.c9m,null)
D.bKV=new A.S(P.uT,C.f3,null)
D.bXH=new A.vW(!1,6,!0,null)
D.c3z=new A.O(!0,C.x,null,null,null,null,14,C.d0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5K=new A.O(!0,null,null,null,null,null,null,C.d0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aaz=new A.O(!0,C.x,null,null,null,null,40,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7B=new A.E("Indica um valor v\xe1lido",null,C.l7,null,null,null,null,null,null,null)
D.c7V=new A.E("Nova despesa",null,C.b3,null,null,null,null,null,null,null)
D.c8m=new A.E("\u20ac",null,D.aaz,null,null,null,null,null,null,null)
D.c8Y=new A.E("VALOR",null,C.aG,null,null,null,null,null,null,null)
D.cdr=new A.E("Fica s\xf3 no or\xe7amento: os pagamentos que juntas \xe0 m\xe3o fazem-se fora da app.",null,C.bP,null,null,null,null,null,null,null)
D.J9=new B.ac6(0,"all")
D.abP=new B.ac6(1,"paid")
D.abQ=new B.ac6(2,"pending")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dY5","d1C",()=>C.bG.$1$1(new B.cH9(),y.m))
x($,"dYW","amp",()=>A.n2(B.dKC(),null,!1,null,null,y.h,y.g))})()};
(a=>{a["lOCcjIc9YTgiiRU/iOTkV0zXnIc="]=a.current})($__dart_deferred_initializers__);