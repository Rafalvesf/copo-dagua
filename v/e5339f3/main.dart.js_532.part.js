((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,M,N,O,P,E,Q,R,F,S,G,I,T,H,U,B={cHB:function cHB(){},cHx:function cHx(){},cHy:function cHy(){},cHz:function cHz(){},cHA:function cHA(){},
dKq(d,e){var x,w,v,u=A.a([],y.D)
for(x=d.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v)u.push(new B.DF(x[v]))
return new B.b4D(d.b,u)},
DF:function DF(d){this.a=d},
b4D:function b4D(d,e){this.a=d
this.b=e},
b4E:function b4E(){},
d_g(d){var x="category",w="due_date",v=J.a6(d),u=A.a_(v.h(d,"id")),t=A.a_(v.h(d,"wedding_id")),s=A.a_(v.h(d,"title")),r=B.dGC(B.dfd(A.w(v.h(d,x)))),q=B.dfd(A.w(v.h(d,x))),p=A.ds(v.h(d,"amount")),o=v.h(d,w)==null?null:A.da(A.a_(v.h(d,w)))
v=A.dT(v.h(d,"paid"))
return new G.i5(u,t,s,r,q,p,o,v===!0)},
dfd(d){var x
A:{if(d==null||""===d){x=null
break A}if("music"===d){x="music_dj"
break A}if("decoration"===d){x="flowers_decor"
break A}x=d
break A}return x},
dGC(d){var x
A:{if("venue"===d){x=E.y1
break A}if("catering"===d){x=E.xY
break A}if("photography"===d){x=E.xZ
break A}if("music_dj"===d||"bands_musicians"===d){x=E.y_
break A}if("flowers_decor"===d){x=E.y0
break A}x=null
break A}return x},
ds1(){return new B.DP()},
zQ:function zQ(d,e){this.a=d
this.b=e},
b6h:function b6h(){},
b6i:function b6i(){},
DP:function DP(){this.b=this.x=null},
b6e:function b6e(){},
b6f:function b6f(d,e){this.a=d
this.b=e},
b6g:function b6g(d){this.a=d},
Cz(d){var x=0,w=A.n(y.e),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Cz=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(F.alk(),$async$Cz)
case 3:u=$.P()
t=u.b
t===$&&A.b()
x=4
return A.d(t.R("events").al(0,"partner_name_1, partner_name_2").V("id",d).c8(),$async$Cz)
case 4:s=f
x=5
return A.d(u.b.R("bookings").al(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").V("wedding_id",d).cK(0,"event_date",!1),$async$Cz)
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
m=F.d_2(F.cEr(s),"Gastos e parceiros",r,q,!1)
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
else{g=A.cV(A.p(g))
g=g==null?null:g.dH()}u.push(new B.MD(j,i,h,g,J.o(k.h(l,"paid"),!0)))}t=A.a([],y.E)
for(l=J.an(o);l.q();){k=l.gD(l)
j=J.a6(k)
i=j.h(k,"name")
i=J.cy(i==null?"":i)
k=j.h(k,"amount")
if(!(typeof k=="number")){k=A.f4(A.p(k))
if(k==null)k=0}t.push(new B.a8h(i,k))}l=n==null?null:F.d_A(J.i(n,"total"))
v=new F.lU(m.a,m.b,m.c,m.d,u,t,l)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Cz,w)},
MD:function MD(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a8h:function a8h(d,e){this.a=d
this.b=e},
dpm(){return new B.D8(null)},
aUX(d,e,f){var x=0,w=A.n(y.I),v,u,t
var $async$aUX=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:u=f===0?"":C.k.a9(f,0)
x=3
return A.d(A.hf(!0,new B.cDQ(e,new A.aI(new A.bG(u,C.aF,C.ay),$.ab())),d,y.i),$async$aUX)
case 3:t=h
if(t==null||t<0){v=null
x=1
break}v=t
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aUX,w)},
ald(d,e,f,g){return B.dGp(d,e,f,g)},
dGp(d,e,f,g){var x=0,w=A.n(y.H),v,u=2,t=[],s,r,q
var $async$ald=A.j(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:x=3
return A.d(B.aUX(d,"Teto para "+f,g),$async$ald)
case 3:r=i
if(r==null){x=1
break}u=5
x=8
return A.d(e.a0(0,$.CK().gb2(),y.x).OB(f,r),$async$ald)
case 8:u=2
x=7
break
case 5:u=4
q=t.pop()
if(d.e!=null)d.O(y.q).f.a4(H.I_)
x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$ald,w)},
dde(d){var x=A.V(d,y._)
C.e.cA(x,new B.cE_())
return x},
ddI(d){var x=C.f.aO(C.j.k(A.aw(d)),2,"0"),w=C.f.aO(C.j.k(A.ap(d)),2,"0"),v=A.az(d)===A.az(new A.aa(Date.now(),0,!1))?"":"/"+A.az(d)
return x+"/"+w+v},
cZq(d){var x,w,v,u
if(d===C.k.hB(d))x=C.k.a9(d,0)
else{w=C.k.a9(d,2)
x=A.aZ(w,".",",")}v=x.split(",")
u=A.CG(v[0],A.aU("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bIA(),null)
return(v.length>1?u+","+v[1]:u)+" \u20ac"},
dd2(d){var x=C.f.u(d," \xb7 ")?" \xb7 ":", ",w=C.f.cF(d,x)
return w<0?d:C.f.bC(d,w+x.length)},
acf:function acf(d,e){this.a=d
this.b=e},
D8:function D8(d){this.a=d},
acg:function acg(d){var _=this
_.w=d
_.y=_.x=!1
_.d=$
_.c=_.a=null},
bLM:function bLM(d){this.a=d},
bLN:function bLN(d){this.a=d},
bM3:function bM3(d){this.a=d},
bM2:function bM2(){},
bLI:function bLI(){},
bLK:function bLK(){},
bLL:function bLL(){},
bLJ:function bLJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bLS:function bLS(){},
bLT:function bLT(d){this.a=d},
bM1:function bM1(d){this.a=d},
bLU:function bLU(){},
bLV:function bLV(){},
bLW:function bLW(d,e){this.a=d
this.b=e},
bLX:function bLX(d){this.a=d},
bLR:function bLR(d){this.a=d},
bLY:function bLY(d){this.a=d},
bLQ:function bLQ(d){this.a=d},
bLZ:function bLZ(d){this.a=d},
bLP:function bLP(d){this.a=d},
bM_:function bM_(d){this.a=d},
bLO:function bLO(d){this.a=d},
bM0:function bM0(d){this.a=d},
cDQ:function cDQ(d,e){this.a=d
this.b=e},
cDO:function cDO(d){this.a=d},
cDP:function cDP(d,e){this.a=d
this.b=e},
cE_:function cE_(){},
aQx:function aQx(d,e,f){this.c=d
this.d=e
this.a=f},
aEu:function aEu(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aEv:function aEv(d,e){this.e=d
this.a=e},
bOd:function bOd(){},
bOf:function bOf(d,e){this.a=d
this.b=e},
bOg:function bOg(d){this.a=d},
bOe:function bOe(d,e,f){this.a=d
this.b=e
this.c=f},
aE1:function aE1(d,e){this.c=d
this.a=e},
bL7:function bL7(d){this.a=d},
bL6:function bL6(d){this.a=d},
aH8:function aH8(d,e,f,g){var _=this
_.e=d
_.f=e
_.r=f
_.a=g},
bYb:function bYb(d,e){this.a=d
this.b=e},
bY7:function bY7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bY8:function bY8(d){this.a=d},
bY9:function bY9(d,e){this.a=d
this.b=e},
bYa:function bYa(d,e){this.a=d
this.b=e},
Y1:function Y1(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aD7:function aD7(d,e,f,g,h){var _=this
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
abV:function abV(d,e){var _=this
_.d=d
_.e=e
_.r=_.f=null
_.x=_.w=!1
_.c=_.a=null},
bIN:function bIN(d){this.a=d},
bIM:function bIM(){},
bIO:function bIO(d){this.a=d},
bIL:function bIL(){},
bIA:function bIA(){},
bIB:function bIB(d){this.a=d},
bIK:function bIK(){},
bIG:function bIG(d){this.a=d},
bIF:function bIF(d,e){this.a=d
this.b=e},
bIH:function bIH(d){this.a=d},
bIE:function bIE(d){this.a=d},
bII:function bII(d){this.a=d},
bID:function bID(d){this.a=d},
bIJ:function bIJ(d,e){this.a=d
this.b=e},
bIC:function bIC(d,e){this.a=d
this.b=e},
XF:function XF(d,e){this.e=d
this.a=e},
bOh:function bOh(d){this.a=d},
bOi:function bOi(d){this.a=d},
bOj:function bOj(){},
bOk:function bOk(){},
bOl:function bOl(d){this.a=d},
bOm:function bOm(d,e,f){this.a=d
this.b=e
this.c=f},
bOn:function bOn(d,e){this.a=d
this.b=e},
aiB:function aiB(d,e,f){this.c=d
this.d=e
this.a=f},
aDc:function aDc(d,e,f){this.e=d
this.f=e
this.a=f},
bJJ:function bJJ(){},
bJP:function bJP(d){this.a=d},
bJM:function bJM(){},
bJL:function bJL(d){this.a=d},
bJC:function bJC(d){this.a=d},
bJK:function bJK(d,e,f){this.a=d
this.b=e
this.c=f},
bJN:function bJN(d){this.a=d},
bJA:function bJA(d){this.a=d},
bJB:function bJB(){},
bJO:function bJO(d,e){this.a=d
this.b=e},
bJH:function bJH(d){this.a=d},
bJI:function bJI(d){this.a=d},
bJD:function bJD(){},
bJE:function bJE(d){this.a=d},
bJF:function bJF(d){this.a=d},
bJG:function bJG(d,e){this.a=d
this.b=e},
ao1:function ao1(d,e){this.c=d
this.a=e},
aZC:function aZC(d){this.a=d},
btg(d,e){return d},
a83:function a83(d,e,f,g,h){var _=this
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
atx:function atx(d,e){this.c=d
this.a=e},
din(d){var x
switch(d){case E.y1:x=D.bD0
break
case E.xY:x=D.byk
break
case E.xZ:x=D.bBP
break
case E.y_:x=D.bBh
break
case E.y0:x=D.bzO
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
F=c[133]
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
gaq(d){return this.a.a}}
B.b4D.prototype={
gq5(){return C.e.cR(this.b,0,new B.b4E())},
gaBR(){var x=this.a
return x===0?0:C.k.ah(this.gq5()/x,0,1)}}
B.zQ.prototype={
gbzQ(){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.V(new A.a7(x,new B.b6h(),w),w.i("A.E"))
return x},
gbAa(d){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.V(new A.a7(x,new B.b6i(),w),w.i("A.E"))
return x},
ax0(d,e){var x=e==null?this.a:e
return new B.zQ(x,d==null?this.b:d)},
il(d){return this.ax0(null,d)},
awJ(d){return this.ax0(d,null)}}
B.DP.prototype={
d0(){var x=y.T,w=this.x=A.eV(this).G(A.cB($.cq(),new B.b6e(),y.v,x),x)
if(w!=null)A.jI(new B.b6f(this,w),y.H)
return D.aA5},
bY(d,e){return this.bxf(0,e)},
bxf(d,e){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$bY=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sZ(0,v.gZ(0).il(!0))
u=$.P().b
u===$&&A.b()
t=B
s=!1
r=J
x=2
return A.d(u.R("expenses").ct(0).V("wedding_id",e).cK(0,"created_at",!0),$async$bY)
case 2:v.sZ(0,new t.zQ(s,r.dl(g,B.dLh(),y._).bv(0)))
return A.l(null,w)}})
return A.m($async$bY,w)},
Vy(d){return this.bna(d)},
bna(d){var x=0,w=A.n(y.H),v=this,u,t,s,r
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
u.push(B.d_g(s))
v.sZ(0,r.awJ(u))
return A.l(null,w)}})
return A.m($async$Vy,w)},
Oy(d){return this.bCJ(d)},
bCJ(d){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p,o,n,m,l
var $async$Oy=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=C.e.lb(v.gZ(0).b,new B.b6g(d))
m=$.P().b
m===$&&A.b()
u=y.z
l=B
x=2
return A.d(m.R("expenses").bg(0,A.S(["paid",!n.w,"updated_at",new A.aa(Date.now(),0,!1).cP()],u,u)).V("id",d).ct(0).e7(0),$async$Oy)
case 2:t=l.d_g(f)
u=v.gZ(0)
m=A.a([],y.r)
for(s=v.gZ(0).b,r=s.length,q=t.a,p=0;p<s.length;s.length===r||(0,A.I)(s),++p){o=s[p]
if(o.a===q)m.push(t)
else m.push(o)}v.sZ(0,u.awJ(m))
return A.l(null,w)}})
return A.m($async$Oy,w)}}
B.MD.prototype={}
B.a8h.prototype={
gaq(d){return this.a}}
B.acf.prototype={
I(){return"_BudgetFilter."+this.b}}
B.D8.prototype={
P(){return new B.acg(D.Jb)}}
B.acg.prototype={
TG(d){return this.bcZ(d)},
bcZ(d){var x=0,w=A.n(y.H),v,u=this,t,s,r
var $async$TG=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(d==null){u.p(new B.bLM(u))
x=1
break}u.p(new B.bLN(u))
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
A.jI(new B.bM3(this),y.H)},
Q9(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$Q9=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:o=u.gS()
n=$.amw()
m=y.h
l=o.a0(0,n.gb2(),m).x
if(l==null){x=1
break}t=o.a0(0,$.CK(),y.b).b
s=t==null?null:t.b
r=C.e.cR(o.a0(0,n,y.g).b,0,new B.bLI())
t=o.a0(0,$.cq(),y.v).b
q=t==null?null:t.gcO()
t=u.c
t.toString
x=3
return A.d(A.bP(null,new B.bLJ(q,s,new B.bLK(),r),!1,t,!0,!0,null,y.B),$async$Q9)
case 3:p=e
if(p==null){x=1
break}o=o.a0(0,n.gb2(),m)
n=p.a
m=p.b
t=p.c
o.Vy(new G.i5("",l,n,null,p.d,m,t,p.e))
case 1:return A.l(v,w)}})
return A.m($async$Q9,w)},
t(a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="pagamento",a0="pagamentos",a1=f.gS(),a2=a1.G($.CK(),y.b),a3=a1.G($.I4(),y.d),a4=a1.G($.amw(),y.g),a5=a2.b,a6=a5==null?e:B.dKq(a5,a3.b)
a5=A.iP(a1.G($.iA(),y.u),y.R)
x=a5==null?e:a5.b.a
if(x==null)x=C.j3
a5=y.T
w=a1.G(A.cB($.cq(),new B.bLS(),y.v,a5),a5)
if(f.y){a1=f.gapw()
return A.cN(e,C.cS,A.nO(C.f2,40,A.a([C.fF,D.aHG,K.cWQ(a1,e),new B.aDc(x,a1,e)],y.p),e,!0,!1),!0,e)}v=J.dP(x,new B.bLT(w))
a1=a1.G($.uD(),y.l)
u=a1.gv(a1)
t=new B.bM1(u==null?C.fg:u)
a1=y._
a5=A.V(a4.gbzQ(),a1)
for(s=v.a,r=J.c9(s),q=r.gW(s),p=v.b,o=v.$ti.i("fF<1>"),n=new A.fF(q,p,o);n.q();){m=q.gD(q)
l=m.CW
if(l>0)a5.push(new G.i5("booking:"+m.a+":paid",m.b,"Pago, "+m.c,e,e,t.$2(l,m.w),e,!0))}q=A.V(a4.gbAa(0),a1)
for(s=r.gW(s),o=new A.fF(s,p,o),p=y.r;o.q();){r=s.gD(s)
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
n.push(new G.i5("booking:"+l+":pay:"+m,k,"Restante, "+j,e,e,t.$2(i,r.w),r.ay,!1))}C.e.n(q,n)}switch(f.w.a){case 0:a1=A.V(B.dde(q),a1)
C.e.n(a1,a5)
break
case 1:a1=a5
break
case 2:a1=B.dde(q)
break
default:a1=e}h=C.e.cR(q,0,new B.bLU())
s=a6==null
if(s)g=D.bzn
else{r=a6.b
p=A.a8(r).i("a7<1>")
g=A.V(new A.a7(r,new B.bLV(),p),p.i("A.E"))}if(s)a1=D.bY9
else{s=f.gaRz()
r=y.p
p=A.a([new A.pu(A.a([new A.qM(s,"Nova despesa",e)],r),e),D.aHM,K.cWQ(f.gapw(),w),new B.aQx(a6,new B.bLW(f,a6),e)],r)
if(a6.a>0||a5.length!==0||q.length!==0){o=A.aL(a6.gq5(),!1)
n=a5.length
m=n===1?d:a0
l=A.aL(h,!1)
k=q.length
j=k===1?d:a0
p.push(new A.c1("N\xfameros",e,A.a([new A.E2(A.a([new A.ld("Gasto",o,""+n+" "+m,e),new A.ld("Por pagar",l,""+k+" "+j,e)],y.Q),e)],r),16,e))}o=A.a([],r)
n=a5.length
if(n!==0||q.length!==0){m=q.length
l=f.w
C.e.n(o,A.a([new N.md(A.a([new A.es("Todos",l===D.Jb,n+m,new B.bLX(f),e),new A.es("Pendentes",l===D.abO,m,new B.bLY(f),e),new A.es("Pagos",l===D.abN,n,new B.bLZ(f),e)],y.F),4,!0,e),C.ar],r))}o.push(new B.aH8(a1,s,a5.length===0&&q.length===0,e))
p.push(new A.c1("Pagamentos",e,o,16,e))
a1=A.a([new A.fL(g.length===0?"Aparecem sozinhas quando reservares parceiros ou juntares despesas.":"Aparecem sozinhas com as reservas e as despesas. Toca numa para lhe p\xf4r um teto.",0,e)],r)
if(g.length!==0)a1.push(new B.aEu(g,f.x,new B.bM_(f),e))
p.push(new A.c1("Categorias",e,a1,16,e))
p.push(new A.c1("Exportar",e,A.a([new F.DQ("Gastos e parceiros",!1,new B.bM0(f),e)],r),16,e))
a1=A.nO(C.f2,40,p,e,!0,!1)}return A.cN(e,C.cS,a1,!0,e)},
Ip(d){return this.aYB(d)},
aYB(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Ip=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.c
p.toString
x=3
return A.d(B.aUX(p,d===0?"Teto do or\xe7amento":"Mudar o teto",d),$async$Ip)
case 3:r=f
if(r==null){x=1
break}u=5
x=8
return A.d(s.gS().a0(0,$.CK().gb2(),y.x).a_f(r),$async$Ip)
case 8:u=2
x=7
break
case 5:u=4
o=t.pop()
p=s.c
if(p!=null)p.O(y.q).f.a4(H.I_)
x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Ip,w)}}
B.aQx.prototype={
t(d){var x,w,v,u,t=this.c,s=t.a
if(s<=0){t=t.gq5()>0?"Gastos "+A.aL(t.gq5(),!1)+", diz quanto querem gastar":"Diz quanto querem gastar e v\xeas quanto falta."
return A.vi(new A.h6("Definir o teto",this.d,!1,null),t,"Teto do or\xe7amento",C.hN,0,"por definir","\u2014")}x=C.k.aP(t.gaBR()*100)
w=s-t.gq5()<0?"Acima do teto":"Ainda tens"
v=A.aL(Math.abs(s-t.gq5()),!1)
s=A.aL(s,!1)
u=t.gaBR()
return A.aM(A.vi(H.a1L,"Gastos "+A.aL(t.gq5(),!1)+", "+x+"% do teto",w,C.hN,u,"de "+s,v),this.d,"Mudar o teto do or\xe7amento")}}
B.aEu.prototype={
t(d){var x,w,v=this,u=v.d,t=u||v.c.length<=5,s=v.c,r=t?s:A.dp(s,0,A.em(5,"count",y.S),A.a8(s).c).bv(0),q=y.p,p=A.a([],q)
for(x=r.length,w=0;w<r.length;r.length===x||(0,A.I)(r),++w)p.push(new B.aEv(r[w],null))
q=A.a([A.eR(p,0)],q)
p=s.length
if(p>5){u=u?"Ver menos":"Ver todas ("+p+")"
q.push(new A.h6(u,v.e,!0,null))}return A.x(q,C.E,C.h,C.l)}}
B.aEv.prototype={
b9(d,e){var x,w,v,u,t,s,r,q,p=null,o=this.e.a,n=o.d,m=y.T,l=e.G(A.cB($.cq(),new B.bOd(),y.v,m),m)
if(l==null)x=C.rc
else{m=e.G($.d2b().$1(l),y.y)
m=m.gv(m)
x=m==null?C.rc:m}m=A.a([],y.s)
for(w=B.din(o.c),v=w.length,u=J.a6(x),t=0;t<v;++t){s=u.h(x,w[t])
if(s!=null)C.e.n(m,s)}w=n===0
r=w?0:o.b/n
v=new B.bOf(this,d)
if(w)return A.k1(!1,!1,p,v,A.aL(o.b,!1)+" gastos, sem teto",o.a,new A.ma("P\xf4r teto",new B.bOe(this,d,e),!0,p))
w=A.aL(o.b,!1)
u=A.aL(n,!1)
s=y.p
q=A.a([A.aG(new A.a4C(r,6,p),p,92)],s)
if(m.length!==0)C.e.n(q,A.a([C.aB,new B.ao1(m,p)],s))
return A.k1(!1,!1,p,v,w+" de "+u,o.a,A.x(q,C.dW,C.h,C.J))}}
B.aE1.prototype={
t(d){var x,w,v=null,u=$.ay,t=$.fd.c3(0.55),s=A.a5(18),r=A.a5(12),q=this.c,p=q.e
r=A.hV(r,A.aG(p==null?A.jZ(A.aY(C.iU,u,v,v,v),C.t,!0):A.oo(p,144,new B.bL6(u),!1,C.bq,A.wx(),!1,v,v,v),48,48),C.bh)
p=A.h(q.b,1,C.Y,v,v,D.c4_,v,v)
x=A.aY(C.hb,u,v,v,14)
w=q.d
q=w>0?q.gPH()+", "+A.aL(w,!1):q.gPH()
w=y.p
return new A.Q(C.e6,A.aM(A.y(v,A.L(A.a([r,C.aj,A.a3(A.x(A.a([p,C.jg,A.L(A.a([x,C.dM,new A.d6(1,C.b4,A.h(q,1,C.Y,v,v,A.aH(v,v,u,v,v,v,v,v,v,v,v,13,v,v,C.bm,v,v,!0,v,v,v,v,v,v,v,v),v,v),v)],w),C.u,C.h,C.l,0,v)],w),C.G,C.h,C.l),1),A.aY(C.fD,u,v,v,v)],w),C.u,C.h,C.l,0,v),C.r,v,v,new A.R(t,v,v,s,v,v,C.z),v,v,v,C.eB,v,v,v),new B.bL7(d),v),v)}}
B.aH8.prototype={
b9(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.e
if(h.length===0)return this.r?A.JX(A.a([new A.h6("+ Nova despesa",this.f,!0,i)],y.p),C.eV,"Aparecem aqui os das reservas e os que juntares \xe0 m\xe3o.","Ainda sem pagamentos"):D.aBs
x=new B.bYb(e,d)
w=y.p
v=A.a([],w)
for(u=h.length,t=0;t<h.length;h.length===u||(0,A.I)(h),++t){s=h[t]
r=s.a
q=C.f.cF(r,":pay:")
r=C.f.b1(r,"booking:")
if(r&&!s.w&&q>0){r=s.c
p=B.dd2(r)
o=B.dd2(r)
n=A.rF(r," \xb7 ",0)?C.f.cF(r," \xb7 "):C.f.cF(r,", ")
r=n<0?r:C.f.ab(r,0,n)
m=A.aL(s.f,!1)
l=s.r
k=l==null?"":", at\xe9 "+B.ddI(l)
v.push(new A.td(new A.ci(p,44,i,!1,!0,i),o,r+" "+m+k,"Pagar",new B.bY7(d,e,s,q),A.HZ(l)===C.f9,i))
continue}p=r?new B.bY8(d):new B.bY9(x,s)
v.push(new B.Y1(s,p,r||s.w?i:new B.bYa(x,s),i))}h=A.a([],w)
for(j=0;j<v.length;++j){u=A.a([],w)
if(j>0&&v[j] instanceof B.Y1&&v[j-1] instanceof B.Y1)u.push(C.i7)
u.push(v[j])
C.e.n(h,u)}h.push(D.aB8)
return A.x(h,C.E,C.h,C.l)}}
B.Y1.prototype={
t(d){var x=this.c,w=x.r,v=A.a([A.aL(x.f,!1)],y.s),u=x.w
if(!u&&w!=null)v.push("at\xe9 "+B.ddI(w))
v=C.e.a2(v,", ")
if(u)u=D.aHr
else{u=this.e
u=u!=null?new A.ma("Marcar pago",u,!0,null):D.aHy}return A.k1(!1,!1,null,this.d,v,x.c,u)}}
B.aD7.prototype={}
B.Oa.prototype={
P(){var x=$.ab()
return new B.abV(new A.aI(C.ao,x),new A.aI(C.ao,x))}}
B.abV.prototype={
ae(){var x=this
x.ar()
x.d.am(0,new B.bIN(x))
x.e.am(0,new B.bIO(x))},
m(){var x=this.d,w=$.ab()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a7()},
gahI(){var x=C.f.B(this.e.a.a)
x=A.aZ(x," ","")
return A.f4(A.aZ(x,",","."))},
aSM(){var x,w,v,u,t=this,s=t.gahI()
t.p(new B.bIB(t))
x=C.f.B(t.d.a.a)
if(x.length===0||s==null||s<=0)return
w=t.c
w.toString
w=A.ao(w,!1)
v=t.w
u=v?null:t.f
w.ao(new B.aD7(x,s,u,t.r,v))},
asf(d,e,f,g,h){var x=null,w=h?C.fV:x,v=y.p,u=A.a3(A.x(A.a([A.h(d,x,x,x,x,C.a5,x,x),C.aS,A.h(e,x,x,x,x,C.L,x,x)],v),C.G,C.h,C.l),1),t=f?C.bE:x,s=f?x:A.aV(L.ky,1.5),r=f?C.o1:x
return A.bj(x,!0,x,A.d4(C.bz,A.y(x,A.L(A.a([u,A.y(x,r,C.r,x,x,new A.R(t,x,s,x,x,x,C.aq),x,24,x,x,x,x,24)],v),C.u,C.h,C.l,0,x),C.r,x,C.cK,new A.R(x,x,w,x,x,x,C.z),x,x,x,C.h3,x,x,x),C.a1,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,!1,C.aZ),!1,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,C.a4,x)},
bju(d,e,f,g){return this.asf(d,e,f,g,!0)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.gahI()
if(i==null)i=0
x=k.a
w=x.d
v=w==null?j:w-x.e-i
x=k.d
u=C.f.B(x.a.a).length!==0&&i>0
w=new B.bIK()
t=y.w
s=A.aS(d,j,t).w
r=y.p
q=A.a([D.c8i],r)
q.push(A.h(k.a.c,j,j,j,j,C.L,j,j))
q=A.L(A.a([A.a3(A.x(q,C.G,C.h,C.l),1),C.a9],r),C.u,C.h,C.l,0,j)
p=A.a5(22)
o=A.aV(C.x,1.5)
n=A.a([D.c9l,A.L(A.a([new B.atx(A.cs(j,C.a8,!1,j,!0,C.y,j,A.cv(),k.e,j,j,j,j,j,2,D.aFw,C.a1,!0,j,!0,j,!1,j,C.aC,j,j,j,j,C.hq,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.ak,j,j,j,j,j,j,j,j,j,j,j,D.aax,!0,C.dP,j,C.b2,j,j,j,j),j),C.bf,D.c8K],r),C.ex,C.bU,C.l,0,C.aM)],r)
if(v!=null){m=v>=0
l=m?"Ainda tens "+B.cZq(v)+" no teto":"Passa o teto em "+B.cZq(-v)
n.push(A.h(l,j,j,j,j,A.aH(j,j,m?C.X:C.bW,j,j,j,j,j,j,j,j,13,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j))}if(k.x&&i<=0)n.push(D.c7Z)
p=A.y(j,A.x(n,C.u,C.h,C.l),C.r,j,j,new A.R(C.t,j,o,p,j,j,C.z),j,j,j,C.bv,j,j,j)
o=A.h("O QU\xca",j,j,j,j,C.aG,j,j)
n=A.a5(26)
m=k.x&&C.f.B(x.a.a).length===0?A.aV(C.bW,1.5):j
n=A.a([p,C.a0,new A.Q(C.e6,o,j),A.y(C.bl,A.cs(j,C.a8,!1,j,!0,C.y,j,A.cv(),x,j,j,j,j,j,2,D.aF9,C.a1,!0,j,!0,j,!1,j,C.aC,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.ak,j,j,j,j,j,j,j,j,j,j,j,C.ec,!0,C.ax,j,C.fR,j,j,j,j),C.r,j,j,new A.R(C.an,j,m,n,j,j,C.z),j,52,j,C.fe,j,j,j)],r)
if(k.x&&C.f.B(x.a.a).length===0)n.push(D.bLj)
n.push(C.a0)
n.push(new U.a1M(k.r,new B.bIG(k),j))
n.push(C.a0)
n.push(new A.Q(C.e6,A.h("ESTADO",j,j,j,j,C.aG,j,j),j))
x=A.a5(22)
p=k.w
o=!p
o=A.a([k.bju("Por pagar","Fica em \xabPor pagar\xbb at\xe9 marcares como pago.",o,new B.bIH(k)),k.asf("J\xe1 est\xe1 pago","Conta logo no \xabGasto\xbb.",p,new B.bII(k),o)],r)
if(!k.w){p=k.f
if(p==null)w="Opcional"
else{p=A.p(w.$1(A.aw(p)))
m=k.f
m.toString
m=A.p(w.$1(A.ap(m)))
w=k.f
w.toString
w=p+"/"+m+"/"+A.az(w)}o.push(A.bj(j,!0,j,A.d4(C.bz,A.aG(A.L(A.a([D.azO,A.h(w,j,j,j,j,C.c1,j,j),C.dM,C.ih],r),C.u,C.h,C.l,0,j),56,j),C.a1,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new B.bIJ(k,d),j,j,j,j,j,j,!1,C.aZ),!1,j,j,j,!1,j,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,C.a4,j))}n.push(A.y(j,A.x(o,C.u,C.h,C.l),C.r,j,j,new A.R(C.an,j,j,x,j,j,C.z),j,j,j,C.cN,j,j,j))
n.push(C.a0)
n.push(D.cdT)
x=A.dW(A.x(n,C.E,C.h,C.l),C.y,j,C.dJ,j,C.au)
t=A.aS(d,C.b3,t).w
w=A.cc(u?C.x:C.x.c3(0.35),j,j,C.t,j,j,C.aa,j,j,C.eK)
return new A.Q(new A.a1(0,0,0,s.f.d),A.x(A.a([new A.Q(C.jO,q,j),new A.d6(1,C.b4,x,j),new A.Q(new A.a1(20,16,20,20+t.r.d),A.aG(new A.am(A.bE(A.h(u?"Guardar, "+B.cZq(i):"Guardar",j,j,j,j,j,j,j),k.gaSL(),w),j),52,j),j)],r),C.E,C.h,C.J),j)}}
B.XF.prototype={
b9(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=e.G($.CK(),y.b).b
if(j==null)x=k
else{j=j.c
j=A.f9(new A.a7(j,new B.bOh(l),A.a8(j).i("a7<1>")))
x=j}if(x==null)x=l.e
j=e.G($.amw(),y.g).b
w=A.a8(j).i("a7<1>")
v=A.V(new A.a7(j,new B.bOi(l),w),w.i("A.E"))
C.e.cA(v,new B.bOj())
j=y.T
u=e.G(A.cB($.cq(),new B.bOk(),y.v,j),j)
t=B.din(l.e.c)
if(u==null)s=I.Fw
else{j=e.G($.aWU().$1(u),y.k)
j=j.gv(j)
if(j==null)j=I.Fw
j=J.dP(j,new B.bOl(t))
s=A.V(j,j.$ti.i("A.E"))}j=A.aS(d,k,y.w).w
w=A.h(x.a,k,k,k,k,A.aA(d).ok.r,k,k)
r=A.a3(new B.aiB("Gasto",A.aL(x.b,!1),k),1)
q=x.d
p=y.p
q=A.a([C.a9,C.a0,w,C.aD,A.L(A.a([r,C.af,A.a3(A.aM(new B.aiB("Teto, tocar para mudar",q===0?"Definir":A.aL(q,!1),k),new B.bOm(d,e,x),k),1)],p),C.u,C.h,C.l,0,k)],p)
if(s.length!==0){w=A.a([C.bt,A.h("Contratado na app",k,k,k,k,A.aA(d).ok.w,k,k),C.M],p)
for(r=s.length,o=0;o<s.length;s.length===r||(0,A.I)(s),++o)w.push(new B.aE1(s[o],k))
C.e.n(q,w)}q.push(C.bt)
q.push(A.h("Despesas",k,k,k,k,A.aA(d).ok.w,k,k))
q.push(C.M)
w=v.length
if(w===0)q.push(D.bKC)
else for(o=0;o<v.length;v.length===w||(0,A.I)(v),++o){n=v[o]
r=A.h(n.c,k,k,k,k,C.hr,k,k)
m=n.r
m=m==null?k:A.h("At\xe9 "+C.f.aO(C.j.k(A.aw(m)),2,"0")+"/"+C.f.aO(C.j.k(A.ap(m)),2,"0")+"/"+A.az(m),k,k,k,k,k,k,k)
q.push(A.jp(!1,C.Z,k,k,!0,k,k,k,!0,k,k,k,k,k,k,k,!1,k,k,k,k,k,m,k,r,k,A.L(A.a([A.h(A.aL(n.f,!1),k,k,k,k,D.c68,k,k),C.ab,new Q.Dj(n.w,new B.bOn(e,n),k,$.ay,k,k,!1,k,k,k,k,!1,k,k,!1,k,R.Jd,k)],p),C.u,C.h,C.J,0,k),k))}return A.bF(!0,new A.dZ(new A.aP(0,1/0,0,j.a.b*0.8),A.cX(q,k,M.D1,k,k,!1,!0),k),k,C.Z,!0)}}
B.aiB.prototype={
t(d){var x=null,w=A.a5(16)
return A.y(x,A.x(A.a([A.h(this.c,x,x,x,x,C.bj,x,x),C.ar,A.h(this.d,x,x,x,x,O.aal,x,x)],y.p),C.G,C.h,C.l),C.r,x,x,new A.R(C.an,x,x,w,x,x,C.z),x,x,x,C.cM,x,x,x)}}
B.aDc.prototype={
b9(d,e){var x,w=y.t,v=e.G(A.cB($.cq(),new B.bJJ(),y.v,w),w),u=e.G($.d2a(),y.o)
w=e.G($.uD(),y.l)
x=w.gv(w)
return A.hB(u,new B.bJK(this,new B.bJP(x==null?C.fg:x),v),new B.bJL(e),new B.bJM(),!1,!0,!1)}}
B.ao1.prototype={
t(d){var x,w,v,u,t,s,r,q,p=null,o=$.ay,n=y.p,m=A.a([],n)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=$.fd
s=new A.b8(999,999)
r=new A.ba(o.c3(0.25),1,C.ae,-1)
q=A.aY(C.hb,o,p,p,13)
t=A.y(p,A.L(A.a([q,C.rU,new A.d6(1,C.b4,A.h(u,1,C.Y,p,p,new A.O(!0,o,p,p,p,p,14,C.dt,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p),p),A.aY(C.fD,o,p,p,16)],n),C.u,C.h,C.J,0,p),C.r,p,D.afz,new A.R(t,p,new A.dA(r,r,r,r),new A.cI(s,s,s,s),p,p,C.z),p,p,p,D.auk,p,p,p)
m.push(new A.k7(new A.oH(p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,"Contratado na app: "+u+". Abrir reservas",p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.a4,p,p,p,p),!1,!1,p,!1,!1,new A.ic(t,new B.aZC(d),p,p),p))}return A.ek(C.bk,m,C.r,C.bp,6,6)}}
B.a83.prototype={
saKm(d){return},
saKl(d){return},
cc(d){return this.aX(C.c9,d,this.gc7())},
c0(d){var x=this.U$
if(x==null)return 0
return B.btg(x.aX(C.c9,d,x.gc7()),this.T)},
cb(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aX(C.c9,1/0,w.gc7())
x=w.U$
return B.btg(x.aX(C.dB,d,x.gd1()),w.aC)},
ca(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aX(C.c9,1/0,w.gc7())
x=w.U$
return B.btg(x.aX(C.cX,d,x.gcN()),w.aC)},
HY(d,e){var x=e.a>=e.b?null:B.btg(d.aX(C.c9,e.d,d.gc7()),this.T)
return e.GH(null,x)},
wU(d,e){var x=this.U$
return x==null?new A.af(A.aj(0,d.a,d.b),A.aj(0,d.c,d.d)):e.$2(x,this.HY(x,d))},
dK(d){return this.wU(d,A.ly())},
eN(d,e){var x=this.U$
return x==null?null:x.hk(this.HY(x,d),e)},
cm(){this.fy=this.wU(y.f.a(A.ai.prototype.gaM.call(this)),A.uy())}}
B.atx.prototype={
br(d){var x=null,w=new B.a83(x,x,x,new A.c8(),A.bd(y.j))
w.bq()
w.sbN(x)
return w},
bB(d,e){e.saKm(null)
e.saKl(null)}}
var z=a.updateTypes(["C(i5)","T(T)","T(T,i5)","v(i5,i5)","T(T,DF)","zQ()","D<~>(c?)","D<~>()","Oa(N)","C(DF)","D<lU>()","XF(N)","~(i5)","~()","C(nx)","C(rK)","i5(a4<c,@>)","DP()"])
B.cHB.prototype={
$1(d){return this.aFd(d)},
aFd(a1){var x=0,w=A.n(y.m),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$1=A.j(function(a2,a3){if(a2===1)return A.k(a3,w)
for(;;)switch(x){case 0:A.vX(a1)
u=y.t
t=a1.G(A.cB($.cq(),new B.cHx(),y.v,u),u)
u=J.a6(t)
if(u.gY(t)){v=D.bzo
x=1
break}s=A.a([],y.s)
for(r=u.gW(t);r.q();)s.push(r.gD(r).a)
r=$.P()
q=r.b
q===$&&A.b()
p=y.G
o=q.R("budgets").al(0,"wedding_id, total").dE("wedding_id",s).b6(new B.cHy(),p)
n=r.b.R("budget_categories").al(0,"wedding_id, amount").dE("wedding_id",s).b6(new B.cHz(),p)
m=r.b.R("expenses").al(0,"wedding_id, amount, paid").dE("wedding_id",s).b6(new B.cHA(),p)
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
s.push(new A.aNI([p,l,q,k==null?0:k]))}v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1285}
B.cHx.prototype={
$1(d){return d.c},
$S:138}
B.cHy.prototype={
$1(d){return d},
$S:44}
B.cHz.prototype={
$1(d){return d},
$S:44}
B.cHA.prototype={
$1(d){return d},
$S:44}
B.b4E.prototype={
$2(d,e){return d+e.a.b},
$S:z+4}
B.b6h.prototype={
$1(d){return d.w},
$S:z+0}
B.b6i.prototype={
$1(d){return!d.w},
$S:z+0}
B.b6e.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.b6f.prototype={
$0(){return this.a.bY(0,this.b)},
$S:1}
B.b6g.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.bLM.prototype={
$0(){return this.a.y=!0},
$S:0}
B.bLN.prototype={
$0(){return this.a.y=!1},
$S:0}
B.bM3.prototype={
$0(){return this.a.gS().a0(0,$.CK().gb2(),y.x).Zv(0).eh(new B.bM2())},
$S:1}
B.bM2.prototype={
$1(d){},
$S:14}
B.bLI.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bLK.prototype={
$1(d){return A.CG(C.k.a9(d,0),A.aU("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bLL(),null)+" \u20ac"},
$S:121}
B.bLL.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:46}
B.bLJ.prototype={
$1(d){var x,w=this,v=A.a([],y.s),u=w.a
if(u!=null)v.push(u)
u=w.b
x=u!=null
if(x&&u>0)v.push("teto de "+A.p(w.c.$1(u)))
v=C.e.a2(v,", ")
u=x&&u>0?u:null
return new B.Oa(v,u,w.d,null)},
$S:z+8}
B.bLS.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.bLT.prototype={
$1(d){return d.x!==C.e3&&d.b===this.a},
$S:51}
B.bM1.prototype={
$2(d,e){return A.jg(d,this.a.k6(e))},
$1(d){return this.$2(d,null)},
$S:1288}
B.bLU.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bLV.prototype={
$1(d){var x=d.a
return x.b>0||x.d>0},
$S:z+9}
B.bLW.prototype={
$0(){return this.a.Ip(this.b.a)},
$S:0}
B.bLX.prototype={
$0(){var x=this.a
return x.p(new B.bLR(x))},
$S:0}
B.bLR.prototype={
$0(){return this.a.w=D.Jb},
$S:0}
B.bLY.prototype={
$0(){var x=this.a
return x.p(new B.bLQ(x))},
$S:0}
B.bLQ.prototype={
$0(){return this.a.w=D.abO},
$S:0}
B.bLZ.prototype={
$0(){var x=this.a
return x.p(new B.bLP(x))},
$S:0}
B.bLP.prototype={
$0(){return this.a.w=D.abN},
$S:0}
B.bM_.prototype={
$0(){var x=this.a
return x.p(new B.bLO(x))},
$S:0}
B.bLO.prototype={
$0(){var x=this.a
return x.x=!x.x},
$S:0}
B.bM0.prototype={
$0(){return B.Cz(this.a.gS().a0(0,$.cq(),y.v).b.a)},
$S:z+10}
B.cDQ.prototype={
$1(d){var x=null,w=this.b
return new A.f2(A.h(this.a,x,x,x,x,x,x,x),A.cs(x,C.a8,!0,x,!0,C.y,x,A.cv(),w,x,x,x,x,x,2,D.aFK,C.a1,!0,x,!0,x,!1,x,C.aC,x,x,x,x,C.hq,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.ak,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.ax,x,C.b2,x,x,x,x),A.a([new A.am(A.cR(C.d0,x,x,new B.cDO(d),x,x),x),new A.am(A.bE(C.dy,new B.cDP(d,w),x),x)],y.p),x)},
$S:19}
B.cDO.prototype={
$0(){return A.ao(this.a,!1).bz()},
$S:0}
B.cDP.prototype={
$0(){var x=A.ao(this.a,!1),w=C.f.B(this.b.a.a)
w=A.aZ(w," ","")
return x.ao(A.f4(A.aZ(w,",",".")))},
$S:0}
B.cE_.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bq(2100,1,1,0,0)
x=e.r
return w.by(0,x==null?A.bq(2100,1,1,0,0):x)},
$S:z+3}
B.bOd.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.bOf.prototype={
$0(){return A.bP(null,new B.bOg(this.a),!1,this.b,!0,!0,null,y.H)},
$S:0}
B.bOg.prototype={
$1(d){return new B.XF(this.a.e.a,null)},
$S:z+11}
B.bOe.prototype={
$0(){return B.ald(this.b,this.c,this.a.e.a.a,0)},
$S:0}
B.bL7.prototype={
$0(){var x=this.a
A.ao(x,!1).bz()
A.ae(x).ag("/bookings",null,y.X)},
$S:0}
B.bL6.prototype={
$3(d,e,f){return A.jZ(A.aY(C.iU,this.a,null,null,null),C.t,!0)},
$S:92}
B.bYb.prototype={
$1(d){var x,w,v=null
this.a.a0(0,$.amw().gb2(),y.h).Oy(d.a)
x=this.b.O(y.q).f
w='"'+d.c
x.a4(A.c7(v,v,v,v,v,C.y,v,A.h(d.w?w+'" marcada como por pagar.':w+'" marcada como paga.',v,v,v,v,v,v,v),v,C.U,v,v,v,v,v,v,v,v,v,v))},
$S:z+12}
B.bY7.prototype={
$0(){var x=this
return A.rD(x.a,x.b,C.f.bC(x.c.a,x.d+5),null,null,null)},
$S:0}
B.bY8.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0}
B.bY9.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bYa.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bIN.prototype={
$0(){return this.a.p(new B.bIM())},
$S:0}
B.bIM.prototype={
$0(){},
$S:0}
B.bIO.prototype={
$0(){return this.a.p(new B.bIL())},
$S:0}
B.bIL.prototype={
$0(){},
$S:0}
B.bIA.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:46}
B.bIB.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bIK.prototype={
$1(d){return C.f.aO(C.j.k(d),2,"0")},
$S:30}
B.bIG.prototype={
$1(d){var x=this.a
return x.p(new B.bIF(x,d))},
$S:100}
B.bIF.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.bIH.prototype={
$0(){var x=this.a
return x.p(new B.bIE(x))},
$S:0}
B.bIE.prototype={
$0(){return this.a.w=!1},
$S:0}
B.bII.prototype={
$0(){var x=this.a
return x.p(new B.bID(x))},
$S:0}
B.bID.prototype={
$0(){return this.a.w=!0},
$S:0}
B.bIJ.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=new A.aa(Date.now(),0,!1)
s=v.a
r=s.f
if(r==null)r=t
x=2
return A.d(S.aW3(v.b,A.bq(A.az(t)-1,1,1,0,0),r,A.bq(A.az(t)+5,12,31,0,0),"Data do pagamento"),$async$$0)
case 2:u=e
if(u!=null&&s.c!=null)s.p(new B.bIC(s,u))
return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
B.bIC.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.bOh.prototype={
$1(d){return d.a===this.a.e.a},
$S:z+14}
B.bOi.prototype={
$1(d){return d.d==this.a.e.c},
$S:z+0}
B.bOj.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bq(2100,1,1,0,0)
x=e.r
return w.by(0,x==null?A.bq(2100,1,1,0,0):x)},
$S:z+3}
B.bOk.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.bOl.prototype={
$1(d){return C.e.u(this.a,d.a)},
$S:z+15}
B.bOm.prototype={
$0(){var x=this.c
return B.ald(this.a,this.b,x.a,x.d)},
$S:0}
B.bOn.prototype={
$1(d){return this.a.a0(0,$.amw().gb2(),y.h).Oy(this.b.a)},
$S:155}
B.bJJ.prototype={
$1(d){return d.c},
$S:138}
B.bJP.prototype={
$2(d,e){return A.jg(d,this.a.k6(e))},
$S:42}
B.bJM.prototype={
$0(){return D.bLm},
$S:83}
B.bJL.prototype={
$2(d,e){return A.JX(A.a([new A.h6("Tentar outra vez",new B.bJC(this.a),!1,null)],y.p),C.eV,"Verifica a liga\xe7\xe3o e tenta outra vez.","N\xe3o foi poss\xedvel carregar")},
$S:1289}
B.bJC.prototype={
$0(){return this.a.ak($.d2a())},
$S:0}
B.bJK.prototype={
$1(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="em todos os eventos",g=this.a,f=new B.bJN(g),e=new B.bJO(g,this.b),d=J.c9(a4),a0=d.cR(a4,0,new B.bJD()),a1=d.cR(a4,0,new B.bJE(f)),a2=d.cR(a4,0,new B.bJF(e)),a3=y.N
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
x=A.vi(i,""+t+" "+r+w,"Todos os eventos",C.hN,u,v,x)
v=y.p
u=A.a([new A.E2(A.a([new A.ld("Gasto",A.aL(a1,!1),h,i),new A.ld("Por pagar",A.aL(a2,!1),h,i)],y.Q),i)],v)
d=d.gA(a4)
w=A.a([],v)
for(t=A.e6(a4,0,y.A),r=J.an(t.a),q=t.b,t=new A.bJ(r,q,A.u(t).i("bJ<1>")),p=y.s;t.q();){o={}
n=t.c
n=n>=0?new A.Y(q+n,r.gD(r)):A.ak(A.bX())
o.a=null
m=n.b
o.a=m
l=A.a([],v)
if(n.a>0)l.push(C.i7)
n=a3.h(0,m.a[0])
n=A.h(n==null?"Evento":n,1,C.Y,i,i,C.a5,i,i)
k=o.a.a[2]
k=A.a([k>0?"Teto "+A.aL(k,!1):"Sem teto"],p)
j=o.a.a
if(j[3]+e.$1(j[0])>0){j=o.a.a
k.push("por pagar "+A.aL(j[3]+e.$1(j[0]),!1))}n=A.x(A.a([n,C.aS,A.h(C.e.a2(k,", "),i,i,i,i,C.L,i,i)],v),C.G,C.h,C.l)
k=o.a.a
l.push(new A.ic(A.y(i,A.L(A.a([new A.bI(1,C.at,n,i),C.af,A.h(A.aL(k[1]+f.$1(k[0]),!1),i,i,i,i,C.a5,i,i),C.bf,C.ih],v),C.u,C.h,C.l,0,i),C.r,C.as,C.cK,i,i,i,i,C.ck,i,i,i),new B.bJG(o,g),i,i))
C.e.n(w,l)}return A.x(A.a([x,new A.c1("N\xfameros",i,u,16,i),new A.c1("Por evento ("+d+")",i,w,16,i),D.aBa],v),C.E,C.h,C.l)},
$S:1290}
B.bJN.prototype={
$1(d){return J.dP(this.a.e,new B.bJA(d)).cR(0,0,new B.bJB())},
$S:170}
B.bJA.prototype={
$1(d){return d.b===this.a&&d.x!==C.e3},
$S:51}
B.bJB.prototype={
$2(d,e){return d+e.w},
$S:449}
B.bJO.prototype={
$1(d){return J.dP(this.a.e,new B.bJH(d)).cR(0,0,new B.bJI(this.b))},
$S:170}
B.bJH.prototype={
$1(d){return d.b===this.a&&d.x!==C.e3},
$S:51}
B.bJI.prototype={
$2(d,e){var x,w
if(e.y!=null){x=e.z
if(x==null)x=0
x=this.a.$2(x,e.w)}else x=0
if(e.at!=null){w=e.ax
if(w==null)w=0
w=this.a.$2(w,e.w)}else w=0
return d+x+w},
$S:449}
B.bJD.prototype={
$2(d,e){return d+e.a[2]},
$S:198}
B.bJE.prototype={
$2(d,e){var x=e.a
return d+x[1]+this.a.$1(x[0])},
$S:198}
B.bJF.prototype={
$2(d,e){var x=e.a
return d+x[3]+this.a.$1(x[0])},
$S:198}
B.bJG.prototype={
$0(){return this.b.f.$1(this.a.a.a[0])},
$S:0}
B.aZC.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u,u=a._instance_1u
x(B,"dLh","d_g",16)
w(B,"dLg","ds1",17)
v(B.DP.prototype,"giG","d0",5)
var t
u(t=B.acg.prototype,"gapw","TG",6)
v(t,"gaRz","Q9",7)
v(B.abV.prototype,"gaSL","aSM",13)
u(t=B.a83.prototype,"gcT","cc",1)
u(t,"gc7","c0",1)
u(t,"gd1","cb",1)
u(t,"gcN","ca",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bv,[B.cHB,B.cHx,B.cHy,B.cHz,B.cHA,B.b6h,B.b6i,B.b6e,B.b6g,B.bM2,B.bLK,B.bLL,B.bLJ,B.bLS,B.bLT,B.bM1,B.bLV,B.cDQ,B.bOd,B.bOg,B.bL6,B.bYb,B.bIA,B.bIK,B.bIG,B.bOh,B.bOi,B.bOk,B.bOl,B.bOn,B.bJJ,B.bJK,B.bJN,B.bJA,B.bJO,B.bJH])
x(A.M,[B.DF,B.b4D,B.zQ,B.MD,B.a8h,B.aD7])
x(A.cL,[B.b4E,B.bLI,B.bLU,B.cE_,B.bOj,B.bJP,B.bJL,B.bJB,B.bJI,B.bJD,B.bJE,B.bJF])
w(B.DP,A.ft)
x(A.bU,[B.b6f,B.bLM,B.bLN,B.bM3,B.bLW,B.bLX,B.bLR,B.bLY,B.bLQ,B.bLZ,B.bLP,B.bM_,B.bLO,B.bM0,B.cDO,B.cDP,B.bOf,B.bOe,B.bL7,B.bY7,B.bY8,B.bY9,B.bYa,B.bIN,B.bIM,B.bIO,B.bIL,B.bIB,B.bIF,B.bIH,B.bIE,B.bII,B.bID,B.bIJ,B.bIC,B.bOm,B.bJM,B.bJC,B.bJG,B.aZC])
w(B.acf,A.fm)
w(B.D8,A.dN)
w(B.acg,A.dD)
x(A.G,[B.aQx,B.aEu,B.aE1,B.Y1,B.aiB,B.ao1])
x(A.eQ,[B.aEv,B.aH8,B.XF,B.aDc])
w(B.Oa,A.H)
w(B.abV,A.Z)
w(B.a83,A.Vr)
w(B.atx,A.ch)})()
A.bD(b.typeUniverse,JSON.parse('{"DP":{"ft":["zQ"]},"Oa":{"H":[],"e":[],"f":[]},"XF":{"H":[],"e":[],"f":[]},"D8":{"H":[],"e":[],"f":[]},"acg":{"Z":["D8"]},"aQx":{"G":[],"e":[],"f":[]},"aEu":{"G":[],"e":[],"f":[]},"aEv":{"H":[],"e":[],"f":[]},"aE1":{"G":[],"e":[],"f":[]},"aH8":{"H":[],"e":[],"f":[]},"Y1":{"G":[],"e":[],"f":[]},"abV":{"Z":["Oa"]},"aiB":{"G":[],"e":[],"f":[]},"aDc":{"H":[],"e":[],"f":[]},"ao1":{"G":[],"e":[],"f":[]},"a83":{"ag":[],"cd":["ag"],"ai":[],"f":[],"bw":[]},"atx":{"ch":[],"bu":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{l:x("ax<fq>"),k:x("ax<t<rK>>"),u:x("ax<t<fK>>"),o:x("ax<t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>>"),y:x("ax<a4<c,t<c>>>"),f:x("aP"),x:x("zv"),b:x("uR"),d:x("rP"),j:x("k0"),Z:x("mO"),v:x("ey"),_:x("i5"),h:x("DP"),g:x("zQ"),D:x("r<DF>"),r:x("r<i5>"),Q:x("r<ld>"),F:x("r<es>"),Y:x("r<a4<c,@>>"),n:x("r<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),E:x("r<a8h>"),c:x("r<MD>"),s:x("r<c>"),p:x("r<e>"),R:x("t<fK>"),t:x("t<f8>"),G:x("t<a4<c,@>>"),m:x("t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),P:x("a4<c,@>"),w:x("dS"),A:x("+eventId,spentByHand,total,unpaidByHand(c,T,T,T)"),e:x("lU"),N:x("c"),B:x("aD7"),q:x("dr"),i:x("T"),z:x("@"),S:x("v"),X:x("M?"),T:x("c?"),I:x("T?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.afz=new A.aP(0,1/0,32,1/0)
D.auk=new A.a1(8,5,6,5)
D.cho=new A.F("Prazo",null,C.a5,null,null,null,null,null,null,null)
D.azO=new A.bI(1,C.at,D.cho,null)
D.bz4=x([],y.r)
D.aA5=new B.zQ(!1,D.bz4)
D.aB8=new A.fL("Os pagamentos que fazes por fora: \xabMarcar pago\xbb quando pagares.",10,null)
D.aBa=new A.fL("Toca num evento para ver os pagamentos e as categorias dele.",12,null)
D.aBs=new A.fL("Sem pagamentos nesta vista.",8,null)
D.aF9=new A.dE(null,null,null,null,null,null,null,null,null,null,"Ex.: vestido, convites, alian\xe7as",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aP,null,null,C.aP,C.aP,!0,null,null,null,null)
D.aFw=new A.dE(null,null,null,null,null,null,null,null,null,null,"0,00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aP,null,null,C.aP,C.aP,!0,null,null,null,null)
D.aFK=new A.dE(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"\u20ac",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aHr=new A.dV("Pago",C.cQ,null)
D.aHy=new A.dV("Por pagar",C.hL,null)
D.aHG=new A.li("Or\xe7amento","Todos os teus eventos",null)
D.aHM=new A.li("Or\xe7amento",null,null)
D.byk=x(["catering"],y.s)
D.bzn=x([],y.D)
D.bzo=x([],y.n)
D.bzO=x(["flowers_decor"],y.s)
D.bBh=x(["music_dj","bands_musicians"],y.s)
D.bBP=x(["photography"],y.s)
D.bD0=x(["venue"],y.s)
D.aF_=new A.xB("Ainda n\xe3o h\xe1 despesas nesta categoria.",C.lU,null)
D.bKC=new A.Q(C.h2,D.aF_,null)
D.c9J=new A.F("A despesa precisa de um t\xedtulo",null,C.l7,null,null,null,null,null,null,null)
D.bLj=new A.Q(T.NK,D.c9J,null)
D.bLm=new A.Q(P.uX,C.f4,null)
D.bY9=new A.vT(!1,6,!0,null)
D.c4_=new A.O(!0,C.x,null,null,null,null,14,C.dt,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c68=new A.O(!0,null,null,null,null,null,null,C.dt,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aax=new A.O(!0,C.x,null,null,null,null,40,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7Z=new A.F("Indica um valor v\xe1lido",null,C.l7,null,null,null,null,null,null,null)
D.c8i=new A.F("Nova despesa",null,C.b5,null,null,null,null,null,null,null)
D.c8K=new A.F("\u20ac",null,D.aax,null,null,null,null,null,null,null)
D.c9l=new A.F("VALOR",null,C.aG,null,null,null,null,null,null,null)
D.cdT=new A.F("Fica s\xf3 no or\xe7amento: os pagamentos que juntas \xe0 m\xe3o fazem-se fora da app.",null,C.bO,null,null,null,null,null,null,null)
D.Jb=new B.acf(0,"all")
D.abN=new B.acf(1,"paid")
D.abO=new B.acf(2,"pending")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dYO","d2a",()=>C.bH.$1$1(new B.cHB(),y.m))
x($,"dZD","amw",()=>A.n1(B.dLg(),null,!1,null,null,y.h,y.g))})()};
(a=>{a["1aMYEwjARUCClGsPtGTnJTY8fR8="]=a.current})($__dart_deferred_initializers__);