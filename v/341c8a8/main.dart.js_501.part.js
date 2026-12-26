((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,M,N,O,P,E,Q,R,F,S,G,I,T,H,U,B={cHh:function cHh(){},cHd:function cHd(){},cHe:function cHe(){},cHf:function cHf(){},cHg:function cHg(){},
dJY(d,e){var x,w,v,u=A.a([],y.D)
for(x=d.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v)u.push(new B.DE(x[v]))
return new B.b4s(d.b,u)},
DE:function DE(d){this.a=d},
b4s:function b4s(d,e){this.a=d
this.b=e},
b4t:function b4t(){},
cZT(d){var x="category",w="due_date",v=J.a6(d),u=A.Z(v.h(d,"id")),t=A.Z(v.h(d,"wedding_id")),s=A.Z(v.h(d,"title")),r=B.dG9(B.deO(A.w(v.h(d,x)))),q=B.deO(A.w(v.h(d,x))),p=A.dr(v.h(d,"amount")),o=v.h(d,w)==null?null:A.d9(A.Z(v.h(d,w)))
v=A.dT(v.h(d,"paid"))
return new G.i4(u,t,s,r,q,p,o,v===!0)},
deO(d){var x
A:{if(d==null||""===d){x=null
break A}if("music"===d){x="music_dj"
break A}if("decoration"===d){x="flowers_decor"
break A}x=d
break A}return x},
dG9(d){var x
A:{if("venue"===d){x=E.xV
break A}if("catering"===d){x=E.xR
break A}if("photography"===d){x=E.xS
break A}if("music_dj"===d||"bands_musicians"===d){x=E.xT
break A}if("flowers_decor"===d){x=E.xU
break A}x=null
break A}return x},
drA(){return new B.DO()},
zP:function zP(d,e){this.a=d
this.b=e},
b66:function b66(){},
b67:function b67(){},
DO:function DO(){this.b=this.x=null},
b63:function b63(){},
b64:function b64(d,e){this.a=d
this.b=e},
b65:function b65(d){this.a=d},
Cy(d){var x=0,w=A.n(y.e),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Cy=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=3
return A.d(F.alc(),$async$Cy)
case 3:u=$.P()
t=u.b
t===$&&A.b()
x=4
return A.d(t.R("events").al(0,"partner_name_1, partner_name_2").V("id",d).c8(),$async$Cy)
case 4:s=f
x=5
return A.d(u.b.R("bookings").al(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").V("wedding_id",d).cL(0,"event_date",!1),$async$Cy)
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
return A.d(t.R("payments").al(0,"booking_id, type, status, amount, paid_at, due_at, provider").dE("booking_id",u).tx(0,"created_at"),$async$Cy)
case 9:q=f
case 7:u=$.P()
t=u.b
t===$&&A.b()
x=10
return A.d(t.R("expenses").al(0,"title, category, amount, due_date, paid").V("wedding_id",d).tx(0,"due_date"),$async$Cy)
case 10:p=f
x=11
return A.d(u.b.R("budget_categories").al(0,"name, amount").V("wedding_id",d).tx(0,"position"),$async$Cy)
case 11:o=f
x=12
return A.d(u.b.R("budgets").al(0,"total").V("wedding_id",d).c8(),$async$Cy)
case 12:n=f
m=F.cZF(F.cE7(s),"Gastos e parceiros",r,q,!1)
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
g=g==null?null:g.dH()}u.push(new B.Mv(j,i,h,g,J.o(k.h(l,"paid"),!0)))}t=A.a([],y.E)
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
return A.m($async$Cy,w)},
Mv:function Mv(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a8c:function a8c(d,e){this.a=d
this.b=e},
doV(){return new B.D7(null)},
aUL(d,e,f){var x=0,w=A.n(y.I),v,u,t
var $async$aUL=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:u=f===0?"":C.k.a9(f,0)
x=3
return A.d(A.hf(!0,new B.cDw(e,new A.aI(new A.bG(u,C.aF,C.ay),$.ab())),d,y.i),$async$aUL)
case 3:t=h
if(t==null||t<0){v=null
x=1
break}v=t
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$aUL,w)},
al5(d,e,f,g){return B.dFX(d,e,f,g)},
dFX(d,e,f,g){var x=0,w=A.n(y.H),v,u=2,t=[],s,r,q
var $async$al5=A.j(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:x=3
return A.d(B.aUL(d,"Teto para "+f,g),$async$al5)
case 3:r=i
if(r==null){x=1
break}u=5
x=8
return A.d(e.a0(0,$.CJ().gb1(),y.x).Oy(f,r),$async$al5)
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
return A.m($async$al5,w)},
dcP(d){var x=A.U(d,y._)
C.e.cu(x,new B.cDG())
return x},
ddi(d){var x=C.f.aO(C.j.k(A.aw(d)),2,"0"),w=C.f.aO(C.j.k(A.aq(d)),2,"0"),v=A.aC(d)===A.aC(new A.aa(Date.now(),0,!1))?"":"/"+A.aC(d)
return x+"/"+w+v},
cZ2(d){var x,w,v,u
if(d===C.k.hB(d))x=C.k.a9(d,0)
else{w=C.k.a9(d,2)
x=A.aZ(w,".",",")}v=x.split(",")
u=A.CF(v[0],A.aU("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bIw(),null)
return(v.length>1?u+","+v[1]:u)+" \u20ac"},
dcD(d){var x=C.f.u(d," \xb7 ")?" \xb7 ":", ",w=C.f.cK(d,x)
return w<0?d:C.f.bC(d,w+x.length)},
ac9:function ac9(d,e){this.a=d
this.b=e},
D7:function D7(d){this.a=d},
aca:function aca(d){var _=this
_.w=d
_.y=_.x=!1
_.d=$
_.c=_.a=null},
bLI:function bLI(d){this.a=d},
bLJ:function bLJ(d){this.a=d},
bM_:function bM_(d){this.a=d},
bLZ:function bLZ(){},
bLE:function bLE(){},
bLG:function bLG(){},
bLH:function bLH(){},
bLF:function bLF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bLO:function bLO(){},
bLP:function bLP(d){this.a=d},
bLY:function bLY(d){this.a=d},
bLQ:function bLQ(){},
bLR:function bLR(){},
bLS:function bLS(d,e){this.a=d
this.b=e},
bLT:function bLT(d){this.a=d},
bLN:function bLN(d){this.a=d},
bLU:function bLU(d){this.a=d},
bLM:function bLM(d){this.a=d},
bLV:function bLV(d){this.a=d},
bLL:function bLL(d){this.a=d},
bLW:function bLW(d){this.a=d},
bLK:function bLK(d){this.a=d},
bLX:function bLX(d){this.a=d},
cDw:function cDw(d,e){this.a=d
this.b=e},
cDu:function cDu(d){this.a=d},
cDv:function cDv(d,e){this.a=d
this.b=e},
cDG:function cDG(){},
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
bO9:function bO9(){},
bOb:function bOb(d,e){this.a=d
this.b=e},
bOc:function bOc(d){this.a=d},
bOa:function bOa(d,e,f){this.a=d
this.b=e
this.c=f},
aDU:function aDU(d,e){this.c=d
this.a=e},
bL3:function bL3(d){this.a=d},
bL2:function bL2(d){this.a=d},
aH0:function aH0(d,e,f,g){var _=this
_.e=d
_.f=e
_.r=f
_.a=g},
bY0:function bY0(d,e){this.a=d
this.b=e},
bXX:function bXX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bXY:function bXY(d){this.a=d},
bXZ:function bXZ(d,e){this.a=d
this.b=e},
bY_:function bY_(d,e){this.a=d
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
O0:function O0(d,e,f,g){var _=this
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
bIJ:function bIJ(d){this.a=d},
bII:function bII(){},
bIK:function bIK(d){this.a=d},
bIH:function bIH(){},
bIw:function bIw(){},
bIx:function bIx(d){this.a=d},
bIG:function bIG(){},
bIC:function bIC(d){this.a=d},
bIB:function bIB(d,e){this.a=d
this.b=e},
bID:function bID(d){this.a=d},
bIA:function bIA(d){this.a=d},
bIE:function bIE(d){this.a=d},
bIz:function bIz(d){this.a=d},
bIF:function bIF(d,e){this.a=d
this.b=e},
bIy:function bIy(d,e){this.a=d
this.b=e},
Xy:function Xy(d,e){this.e=d
this.a=e},
bOd:function bOd(d){this.a=d},
bOe:function bOe(d){this.a=d},
bOf:function bOf(){},
bOg:function bOg(){},
bOh:function bOh(d){this.a=d},
bOi:function bOi(d,e,f){this.a=d
this.b=e
this.c=f},
bOj:function bOj(d,e){this.a=d
this.b=e},
ait:function ait(d,e,f){this.c=d
this.d=e
this.a=f},
aD4:function aD4(d,e,f){this.e=d
this.f=e
this.a=f},
bJF:function bJF(){},
bJL:function bJL(d){this.a=d},
bJI:function bJI(){},
bJH:function bJH(d){this.a=d},
bJy:function bJy(d){this.a=d},
bJG:function bJG(d,e,f){this.a=d
this.b=e
this.c=f},
bJJ:function bJJ(d){this.a=d},
bJw:function bJw(d){this.a=d},
bJx:function bJx(){},
bJK:function bJK(d,e){this.a=d
this.b=e},
bJD:function bJD(d){this.a=d},
bJE:function bJE(d){this.a=d},
bJz:function bJz(){},
bJA:function bJA(d){this.a=d},
bJB:function bJB(d){this.a=d},
bJC:function bJC(d,e){this.a=d
this.b=e},
anU:function anU(d,e){this.c=d
this.a=e},
aZr:function aZr(d){this.a=d},
btc(d,e){return d},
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
ato:function ato(d,e){this.c=d
this.a=e},
dhX(d){var x
switch(d){case E.xV:x=D.bCI
break
case E.xR:x=D.by1
break
case E.xS:x=D.bBw
break
case E.xT:x=D.bAZ
break
case E.xU:x=D.bzv
break
default:x=C.a7
break}return x}},D,K
J=c[1]
A=c[0]
C=c[2]
L=c[205]
M=c[195]
N=c[176]
O=c[208]
P=c[210]
E=c[211]
Q=c[162]
R=c[207]
F=c[130]
S=c[157]
G=c[77]
I=c[206]
T=c[209]
H=c[204]
U=c[78]
B=a.updateHolder(c[53],B)
D=c[203]
K=c[72]
B.DE.prototype={
gau(d){return this.a.a}}
B.b4s.prototype={
gq4(){return C.e.cR(this.b,0,new B.b4t())},
gaBP(){var x=this.a
return x===0?0:C.k.ah(this.gq4()/x,0,1)}}
B.zP.prototype={
gbzL(){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.U(new A.a7(x,new B.b66(),w),w.i("z.E"))
return x},
gbA5(d){var x=this.b,w=A.a8(x).i("a7<1>")
x=A.U(new A.a7(x,new B.b67(),w),w.i("z.E"))
return x},
awX(d,e){var x=e==null?this.a:e
return new B.zP(x,d==null?this.b:d)},
il(d){return this.awX(null,d)},
awF(d){return this.awX(d,null)}}
B.DO.prototype={
d0(){var x=y.T,w=this.x=A.eT(this).F(A.cB($.cp(),new B.b63(),y.v,x),x)
if(w!=null)A.jJ(new B.b64(this,w),y.H)
return D.azY},
bY(d,e){return this.bxa(0,e)},
bxa(d,e){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$bY=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sZ(0,v.gZ(0).il(!0))
u=$.P().b
u===$&&A.b()
t=B
s=!1
r=J
x=2
return A.d(u.R("expenses").ct(0).V("wedding_id",e).cL(0,"created_at",!0),$async$bY)
case 2:v.sZ(0,new t.zP(s,r.dl(g,B.dKP(),y._).bx(0)))
return A.l(null,w)}})
return A.m($async$bY,w)},
Vu(d){return this.bn6(d)},
bn6(d){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$Vu=A.j(function(e,f){if(e===1)return A.k(f,w)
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
return A.d(r.dc(0,u).ct(0).e7(0),$async$Vu)
case 2:s=f
r=v.gZ(0)
u=A.U(v.gZ(0).b,y._)
u.push(B.cZT(s))
v.sZ(0,r.awF(u))
return A.l(null,w)}})
return A.m($async$Vu,w)},
Ov(d){return this.bCE(d)},
bCE(d){var x=0,w=A.n(y.H),v=this,u,t,s,r,q,p,o,n,m,l
var $async$Ov=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=C.e.la(v.gZ(0).b,new B.b65(d))
m=$.P().b
m===$&&A.b()
u=y.z
l=B
x=2
return A.d(m.R("expenses").bg(0,A.R(["paid",!n.w,"updated_at",new A.aa(Date.now(),0,!1).cP()],u,u)).V("id",d).ct(0).e7(0),$async$Ov)
case 2:t=l.cZT(f)
u=v.gZ(0)
m=A.a([],y.r)
for(s=v.gZ(0).b,r=s.length,q=t.a,p=0;p<s.length;s.length===r||(0,A.I)(s),++p){o=s[p]
if(o.a===q)m.push(t)
else m.push(o)}v.sZ(0,u.awF(m))
return A.l(null,w)}})
return A.m($async$Ov,w)}}
B.Mv.prototype={}
B.a8c.prototype={
gau(d){return this.a}}
B.ac9.prototype={
I(){return"_BudgetFilter."+this.b}}
B.D7.prototype={
P(){return new B.aca(D.J7)}}
B.aca.prototype={
TC(d){return this.bcV(d)},
bcV(d){var x=0,w=A.n(y.H),v,u=this,t,s,r
var $async$TC=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(d==null){u.p(new B.bLI(u))
x=1
break}u.p(new B.bLJ(u))
t=u.gS()
s=$.cp()
r=t.a0(0,s,y.v).b
x=d!==(r==null?null:r.a)?3:4
break
case 3:x=5
return A.d(t.a0(0,s.gb1(),y.Z).al(0,d),$async$TC)
case 5:case 4:case 1:return A.l(v,w)}})
return A.m($async$TC,w)},
ae(){this.aq()
A.jJ(new B.bM_(this),y.H)},
Q6(){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$Q6=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:o=u.gS()
n=$.amp()
m=y.h
l=o.a0(0,n.gb1(),m).x
if(l==null){x=1
break}t=o.a0(0,$.CJ(),y.b).b
s=t==null?null:t.b
r=C.e.cR(o.a0(0,n,y.g).b,0,new B.bLE())
t=o.a0(0,$.cp(),y.v).b
q=t==null?null:t.gcw()
t=u.c
t.toString
x=3
return A.d(A.bR(null,new B.bLF(q,s,new B.bLG(),r),!1,t,!0,!0,null,y.B),$async$Q6)
case 3:p=e
if(p==null){x=1
break}o=o.a0(0,n.gb1(),m)
n=p.a
m=p.b
t=p.c
o.Vu(new G.i4("",l,n,null,p.d,m,t,p.e))
case 1:return A.l(v,w)}})
return A.m($async$Q6,w)},
t(a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="pagamento",a0="pagamentos",a1=f.gS(),a2=a1.F($.CJ(),y.b),a3=a1.F($.I0(),y.d),a4=a1.F($.amp(),y.g),a5=a2.b,a6=a5==null?e:B.dJY(a5,a3.b)
a5=A.iO(a1.F($.iy(),y.u),y.R)
x=a5==null?e:a5.b.a
if(x==null)x=C.j2
a5=y.T
w=a1.F(A.cB($.cp(),new B.bLO(),y.v,a5),a5)
if(f.y){a1=f.gaps()
return A.cO(e,C.cS,A.nR(C.f_,40,A.a([C.fE,D.aHp,K.cWs(a1,e),new B.aD4(x,a1,e)],y.p),e,!0,!1),!0,e)}v=J.dO(x,new B.bLP(w))
a1=a1.F($.uF(),y.l)
u=a1.gv(a1)
t=new B.bLY(u==null?C.ff:u)
a1=y._
a5=A.U(a4.gbzL(),a1)
for(s=v.a,r=J.cb(s),q=r.gW(s),p=v.b,o=v.$ti.i("fE<1>"),n=new A.fE(q,p,o);n.q();){m=q.gE(q)
l=m.CW
if(l>0)a5.push(new G.i4("booking:"+m.a+":paid",m.b,"Pago, "+m.c,e,e,t.$2(l,m.w),e,!0))}q=A.U(a4.gbA5(0),a1)
for(s=r.gW(s),o=new A.fE(s,p,o),p=y.r;o.q();){r=s.gE(s)
n=A.a([],p)
m=r.y
if(m!=null){l=r.a
k=r.b
j=r.c
i=r.z
if(i==null)i=0
n.push(new G.i4("booking:"+l+":pay:"+m,k,"Sinal, "+j,e,e,t.$2(i,r.w),r.as,!1))}m=r.at
if(m!=null){l=r.a
k=r.b
j=r.c
i=r.ax
if(i==null)i=0
n.push(new G.i4("booking:"+l+":pay:"+m,k,"Restante, "+j,e,e,t.$2(i,r.w),r.ay,!1))}C.e.n(q,n)}switch(f.w.a){case 0:a1=A.U(B.dcP(q),a1)
C.e.n(a1,a5)
break
case 1:a1=a5
break
case 2:a1=B.dcP(q)
break
default:a1=e}h=C.e.cR(q,0,new B.bLQ())
s=a6==null
if(s)g=D.bz3
else{r=a6.b
p=A.a8(r).i("a7<1>")
g=A.U(new A.a7(r,new B.bLR(),p),p.i("z.E"))}if(s)a1=D.bXP
else{s=f.gaRw()
r=y.p
p=A.a([new A.pv(A.a([new A.qN(s,"Nova despesa",e)],r),e),D.aHv,K.cWs(f.gaps(),w),new B.aQn(a6,new B.bLS(f,a6),e)],r)
if(a6.a>0||a5.length!==0||q.length!==0){o=A.aL(a6.gq4(),!1)
n=a5.length
m=n===1?d:a0
l=A.aL(h,!1)
k=q.length
j=k===1?d:a0
p.push(new A.c1("N\xfameros",e,A.a([new A.E0(A.a([new A.le("Gasto",o,""+n+" "+m,e),new A.le("Por pagar",l,""+k+" "+j,e)],y.Q),e)],r),16,e))}o=A.a([],r)
n=a5.length
if(n!==0||q.length!==0){m=q.length
l=f.w
C.e.n(o,A.a([new N.md(A.a([new A.ep("Todos",l===D.J7,n+m,new B.bLT(f),e),new A.ep("Pendentes",l===D.abP,m,new B.bLU(f),e),new A.ep("Pagos",l===D.abO,n,new B.bLV(f),e)],y.F),4,!0,e),C.an],r))}o.push(new B.aH0(a1,s,a5.length===0&&q.length===0,e))
p.push(new A.c1("Pagamentos",e,o,16,e))
a1=A.a([new A.fK(g.length===0?"Aparecem sozinhas quando reservares parceiros ou juntares despesas.":"Aparecem sozinhas com as reservas e as despesas. Toca numa para lhe p\xf4r um teto.",0,e)],r)
if(g.length!==0)a1.push(new B.aEm(g,f.x,new B.bLW(f),e))
p.push(new A.c1("Categorias",e,a1,16,e))
p.push(new A.c1("Exportar",e,A.a([new F.DP("Gastos e parceiros",!1,new B.bLX(f),e)],r),16,e))
a1=A.nR(C.f_,40,p,e,!0,!1)}return A.cO(e,C.cS,a1,!0,e)},
Ir(d){return this.aYy(d)},
aYy(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Ir=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.c
p.toString
x=3
return A.d(B.aUL(p,d===0?"Teto do or\xe7amento":"Mudar o teto",d),$async$Ir)
case 3:r=f
if(r==null){x=1
break}u=5
x=8
return A.d(s.gS().a0(0,$.CJ().gb1(),y.x).a_c(r),$async$Ir)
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
return A.m($async$Ir,w)}}
B.aQn.prototype={
t(d){var x,w,v,u,t=this.c,s=t.a
if(s<=0){t=t.gq4()>0?"Gastos "+A.aL(t.gq4(),!1)+", diz quanto querem gastar":"Diz quanto querem gastar e v\xeas quanto falta."
return A.vl(new A.h6("Definir o teto",this.d,!1,null),t,"Teto do or\xe7amento",C.hL,0,"por definir","\u2014")}x=C.k.aP(t.gaBP()*100)
w=s-t.gq4()<0?"Acima do teto":"Ainda tens"
v=A.aL(Math.abs(s-t.gq4()),!1)
s=A.aL(s,!1)
u=t.gaBP()
return A.aO(A.vl(H.a1N,"Gastos "+A.aL(t.gq4(),!1)+", "+x+"% do teto",w,C.hL,u,"de "+s,v),this.d,"Mudar o teto do or\xe7amento")}}
B.aEm.prototype={
t(d){var x,w,v=this,u=v.d,t=u||v.c.length<=5,s=v.c,r=t?s:A.dv(s,0,A.eu(5,"count",y.S),A.a8(s).c).bx(0),q=y.p,p=A.a([],q)
for(x=r.length,w=0;w<r.length;r.length===x||(0,A.I)(r),++w)p.push(new B.aEn(r[w],null))
q=A.a([A.eR(p,0)],q)
p=s.length
if(p>5){u=u?"Ver menos":"Ver todas ("+p+")"
q.push(new A.h6(u,v.e,!0,null))}return A.x(q,C.E,C.h,C.l)}}
B.aEn.prototype={
b7(d,e){var x,w,v,u,t,s,r,q,p=null,o=this.e.a,n=o.d,m=y.T,l=e.F(A.cB($.cp(),new B.bO9(),y.v,m),m)
if(l==null)x=C.r8
else{m=e.F($.d1O().$1(l),y.y)
m=m.gv(m)
x=m==null?C.r8:m}m=A.a([],y.s)
for(w=B.dhX(o.c),v=w.length,u=J.a6(x),t=0;t<v;++t){s=u.h(x,w[t])
if(s!=null)C.e.n(m,s)}w=n===0
r=w?0:o.b/n
v=new B.bOb(this,d)
if(w)return A.k2(!1,!1,p,v,A.aL(o.b,!1)+" gastos, sem teto",o.a,new A.ma("P\xf4r teto",new B.bOa(this,d,e),!0,p))
w=A.aL(o.b,!1)
u=A.aL(n,!1)
s=y.p
q=A.a([A.aG(new A.a4y(r,6,p),p,92)],s)
if(m.length!==0)C.e.n(q,A.a([C.aD,new B.anU(m,p)],s))
return A.k2(!1,!1,p,v,w+" de "+u,o.a,A.x(q,C.dG,C.h,C.I))}}
B.aDU.prototype={
t(d){var x,w,v=null,u=$.ax,t=$.fb.c3(0.55),s=A.a3(18),r=A.a3(12),q=this.c,p=q.e
r=A.hV(r,A.aG(p==null?A.k_(A.b1(C.iT,u,v,v,v),C.t,!0):A.or(p,144,new B.bL2(u),!1,C.bw,A.wz(),!1,v,v,v),48,48),C.bh)
p=A.h(q.b,1,C.a1,v,v,D.c3H,v,v)
x=A.b1(C.hH,u,v,v,14)
w=q.d
q=w>0?q.gPE()+", "+A.aL(w,!1):q.gPE()
w=y.p
return new A.S(C.e4,A.aO(A.A(v,A.N(A.a([r,C.aj,A.a4(A.x(A.a([p,C.jg,A.N(A.a([x,C.dM,new A.dc(1,C.be,A.h(q,1,C.a1,v,v,A.aH(v,v,u,v,v,v,v,v,v,v,v,13,v,v,C.bi,v,v,!0,v,v,v,v,v,v,v,v),v,v),v)],w),C.u,C.h,C.l,0,v)],w),C.G,C.h,C.l),1),A.b1(C.fB,u,v,v,v)],w),C.u,C.h,C.l,0,v),C.r,v,v,new A.Q(t,v,v,s,v,v,C.z),v,v,v,C.ei,v,v,v),new B.bL3(d),v),v)}}
B.aH0.prototype={
b7(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.e
if(h.length===0)return this.r?A.JR(A.a([new A.h6("+ Nova despesa",this.f,!0,i)],y.p),C.eT,"Aparecem aqui os das reservas e os que juntares \xe0 m\xe3o.","Ainda sem pagamentos"):D.aBk
x=new B.bY0(e,d)
w=y.p
v=A.a([],w)
for(u=h.length,t=0;t<h.length;h.length===u||(0,A.I)(h),++t){s=h[t]
r=s.a
q=C.f.cK(r,":pay:")
r=C.f.b2(r,"booking:")
if(r&&!s.w&&q>0){r=s.c
p=B.dcD(r)
o=B.dcD(r)
n=A.rE(r," \xb7 ",0)?C.f.cK(r," \xb7 "):C.f.cK(r,", ")
r=n<0?r:C.f.ac(r,0,n)
m=A.aL(s.f,!1)
l=s.r
k=l==null?"":", at\xe9 "+B.ddi(l)
v.push(new A.tb(new A.cg(p,44,i,!1,!0,i),o,r+" "+m+k,"Pagar",new B.bXX(d,e,s,q),A.HV(l)===C.f7,i))
continue}p=r?new B.bXY(d):new B.bXZ(x,s)
v.push(new B.XV(s,p,r||s.w?i:new B.bY_(x,s),i))}h=A.a([],w)
for(j=0;j<v.length;++j){u=A.a([],w)
if(j>0&&v[j] instanceof B.XV&&v[j-1] instanceof B.XV)u.push(C.iJ)
u.push(v[j])
C.e.n(h,u)}h.push(D.aB0)
return A.x(h,C.E,C.h,C.l)}}
B.XV.prototype={
t(d){var x=this.c,w=x.r,v=A.a([A.aL(x.f,!1)],y.s),u=x.w
if(!u&&w!=null)v.push("at\xe9 "+B.ddi(w))
v=C.e.a1(v,", ")
if(u)u=D.aHa
else{u=this.e
u=u!=null?new A.ma("Marcar pago",u,!0,null):D.aHh}return A.k2(!1,!1,null,this.d,v,x.c,u)}}
B.aD_.prototype={}
B.O0.prototype={
P(){var x=$.ab()
return new B.abP(new A.aI(C.ao,x),new A.aI(C.ao,x))}}
B.abP.prototype={
ae(){var x=this
x.aq()
x.d.am(0,new B.bIJ(x))
x.e.am(0,new B.bIK(x))},
m(){var x=this.d,w=$.ab()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a7()},
gahF(){var x=C.f.C(this.e.a.a)
x=A.aZ(x," ","")
return A.f2(A.aZ(x,",","."))},
aSJ(){var x,w,v,u,t=this,s=t.gahF()
t.p(new B.bIx(t))
x=C.f.C(t.d.a.a)
if(x.length===0||s==null||s<=0)return
w=t.c
w.toString
w=A.an(w,!1)
v=t.w
u=v?null:t.f
w.ao(new B.aD_(x,s,u,t.r,v))},
asc(d,e,f,g,h){var x=null,w=h?C.fU:x,v=y.p,u=A.a4(A.x(A.a([A.h(d,x,x,x,x,C.ab,x,x),C.aP,A.h(e,x,x,x,x,C.L,x,x)],v),C.G,C.h,C.l),1),t=f?C.bt:x,s=f?x:A.aW(L.ky,1.5),r=f?C.nW:x
return A.bj(x,!0,x,A.d4(C.bz,A.A(x,A.N(A.a([u,A.A(x,r,C.r,x,x,new A.Q(t,x,s,x,x,x,C.ap),x,24,x,x,x,x,24)],v),C.u,C.h,C.l,0,x),C.r,x,C.cL,new A.Q(x,x,w,x,x,x,C.z),x,x,x,C.h0,x,x,x),C.a_,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,!1,C.aZ),!1,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,C.a4,x)},
bjq(d,e,f,g){return this.asc(d,e,f,g,!0)},
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.gahF()
if(i==null)i=0
x=k.a
w=x.d
v=w==null?j:w-x.e-i
x=k.d
u=C.f.C(x.a.a).length!==0&&i>0
w=new B.bIG()
t=y.w
s=A.aT(d,j,t).w
r=y.p
q=A.a([D.c82],r)
q.push(A.h(k.a.c,j,j,j,j,C.L,j,j))
q=A.N(A.a([A.a4(A.x(q,C.G,C.h,C.l),1),C.a8],r),C.u,C.h,C.l,0,j)
p=A.a3(22)
o=A.aW(C.x,1.5)
n=A.a([D.c95,A.N(A.a([new B.ato(A.cs(j,C.a7,!1,j,!0,C.y,j,A.cv(),k.e,j,j,j,j,j,2,D.aFf,C.a_,!0,j,!0,j,!1,j,C.aC,j,j,j,j,C.hl,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.ak,j,j,j,j,j,j,j,j,j,j,j,D.aay,!0,C.dN,j,C.b2,j,j,j,j),j),C.bg,D.c8u],r),C.ew,C.bS,C.l,0,C.aL)],r)
if(v!=null){m=v>=0
l=m?"Ainda tens "+B.cZ2(v)+" no teto":"Passa o teto em "+B.cZ2(-v)
n.push(A.h(l,j,j,j,j,A.aH(j,j,m?C.X:C.bW,j,j,j,j,j,j,j,j,13,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j))}if(k.x&&i<=0)n.push(D.c7J)
p=A.A(j,A.x(n,C.u,C.h,C.l),C.r,j,j,new A.Q(C.t,j,o,p,j,j,C.z),j,j,j,C.bu,j,j,j)
o=A.h("O QU\xca",j,j,j,j,C.aH,j,j)
n=A.a3(26)
m=k.x&&C.f.C(x.a.a).length===0?A.aW(C.bW,1.5):j
n=A.a([p,C.a0,new A.S(C.e4,o,j),A.A(C.bj,A.cs(j,C.a7,!1,j,!0,C.y,j,A.cv(),x,j,j,j,j,j,2,D.aET,C.a_,!0,j,!0,j,!1,j,C.aC,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.ak,j,j,j,j,j,j,j,j,j,j,j,C.eH,!0,C.ax,j,C.fQ,j,j,j,j),C.r,j,j,new A.Q(C.aq,j,m,n,j,j,C.z),j,52,j,C.fc,j,j,j)],r)
if(k.x&&C.f.C(x.a.a).length===0)n.push(D.bKY)
n.push(C.a0)
n.push(new U.a1F(k.r,new B.bIC(k),j))
n.push(C.a0)
n.push(new A.S(C.e4,A.h("ESTADO",j,j,j,j,C.aH,j,j),j))
x=A.a3(22)
p=k.w
o=!p
o=A.a([k.bjq("Por pagar","Fica em \xabPor pagar\xbb at\xe9 marcares como pago.",o,new B.bID(k)),k.asc("J\xe1 est\xe1 pago","Conta logo no \xabGasto\xbb.",p,new B.bIE(k),o)],r)
if(!k.w){p=k.f
if(p==null)w="Opcional"
else{p=A.p(w.$1(A.aw(p)))
m=k.f
m.toString
m=A.p(w.$1(A.aq(m)))
w=k.f
w.toString
w=p+"/"+m+"/"+A.aC(w)}o.push(A.bj(j,!0,j,A.d4(C.bz,A.aG(A.N(A.a([D.azH,A.h(w,j,j,j,j,C.cf,j,j),C.dM,C.ie],r),C.u,C.h,C.l,0,j),56,j),C.a_,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new B.bIF(k,d),j,j,j,j,j,j,!1,C.aZ),!1,j,j,j,!1,j,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,C.a4,j))}n.push(A.A(j,A.x(o,C.u,C.h,C.l),C.r,j,j,new A.Q(C.aq,j,j,x,j,j,C.z),j,j,j,C.cO,j,j,j))
n.push(C.a0)
n.push(D.cdz)
x=A.dU(A.x(n,C.E,C.h,C.l),C.y,j,C.ej,j,C.au)
t=A.aT(d,C.b3,t).w
w=A.cd(u?C.x:C.x.c3(0.35),j,j,C.t,j,j,C.aa,j,j,C.eI)
return new A.S(new A.a2(0,0,0,s.f.d),A.x(A.a([new A.S(C.jP,q,j),new A.dc(1,C.be,x,j),new A.S(new A.a2(20,16,20,20+t.r.d),A.aG(new A.am(A.bD(A.h(u?"Guardar, "+B.cZ2(i):"Guardar",j,j,j,j,j,j,j),k.gaSI(),w),j),52,j),j)],r),C.E,C.h,C.I),j)}}
B.Xy.prototype={
b7(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=e.F($.CJ(),y.b).b
if(j==null)x=k
else{j=j.c
j=A.f7(new A.a7(j,new B.bOd(l),A.a8(j).i("a7<1>")))
x=j}if(x==null)x=l.e
j=e.F($.amp(),y.g).b
w=A.a8(j).i("a7<1>")
v=A.U(new A.a7(j,new B.bOe(l),w),w.i("z.E"))
C.e.cu(v,new B.bOf())
j=y.T
u=e.F(A.cB($.cp(),new B.bOg(),y.v,j),j)
t=B.dhX(l.e.c)
if(u==null)s=I.Fq
else{j=e.F($.aWI().$1(u),y.k)
j=j.gv(j)
if(j==null)j=I.Fq
j=J.dO(j,new B.bOh(t))
s=A.U(j,j.$ti.i("z.E"))}j=A.aT(d,k,y.w).w
w=A.h(x.a,k,k,k,k,A.az(d).ok.r,k,k)
r=A.a4(new B.ait("Gasto",A.aL(x.b,!1),k),1)
q=x.d
p=y.p
q=A.a([C.a8,C.a0,w,C.aA,A.N(A.a([r,C.af,A.a4(A.aO(new B.ait("Teto, tocar para mudar",q===0?"Definir":A.aL(q,!1),k),new B.bOi(d,e,x),k),1)],p),C.u,C.h,C.l,0,k)],p)
if(s.length!==0){w=A.a([C.br,A.h("Contratado na app",k,k,k,k,A.az(d).ok.w,k,k),C.M],p)
for(r=s.length,o=0;o<s.length;s.length===r||(0,A.I)(s),++o)w.push(new B.aDU(s[o],k))
C.e.n(q,w)}q.push(C.br)
q.push(A.h("Despesas",k,k,k,k,A.az(d).ok.w,k,k))
q.push(C.M)
w=v.length
if(w===0)q.push(D.bKl)
else for(o=0;o<v.length;v.length===w||(0,A.I)(v),++o){n=v[o]
r=A.h(n.c,k,k,k,k,C.hW,k,k)
m=n.r
m=m==null?k:A.h("At\xe9 "+C.f.aO(C.j.k(A.aw(m)),2,"0")+"/"+C.f.aO(C.j.k(A.aq(m)),2,"0")+"/"+A.aC(m),k,k,k,k,k,k,k)
q.push(A.jo(!1,C.Y,k,k,!0,k,k,k,!0,k,k,k,k,k,k,k,!1,k,k,k,k,k,m,k,r,k,A.N(A.a([A.h(A.aL(n.f,!1),k,k,k,k,D.c5S,k,k),C.a9,new Q.Di(n.w,new B.bOj(e,n),k,$.ax,k,k,!1,k,k,k,k,!1,k,k,!1,k,R.J9,k)],p),C.u,C.h,C.I,0,k),k))}return A.bF(!0,new A.e7(new A.aQ(0,1/0,0,j.a.b*0.8),A.cZ(q,k,M.CT,k,k,!1,!0),k),k,C.Y,!0)}}
B.ait.prototype={
t(d){var x=null,w=A.a3(16)
return A.A(x,A.x(A.a([A.h(this.c,x,x,x,x,C.bk,x,x),C.an,A.h(this.d,x,x,x,x,O.aak,x,x)],y.p),C.G,C.h,C.l),C.r,x,x,new A.Q(C.aq,x,x,w,x,x,C.z),x,x,x,C.cN,x,x,x)}}
B.aD4.prototype={
b7(d,e){var x,w=y.t,v=e.F(A.cB($.cp(),new B.bJF(),y.v,w),w),u=e.F($.d1N(),y.o)
w=e.F($.uF(),y.l)
x=w.gv(w)
return A.hA(u,new B.bJG(this,new B.bJL(x==null?C.ff:x),v),new B.bJH(e),new B.bJI(),!1,!0,!1)}}
B.anU.prototype={
t(d){var x,w,v,u,t,s,r,q,p=null,o=$.ax,n=y.p,m=A.a([],n)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
t=$.fb
s=new A.ba(999,999)
r=new A.b9(o.c3(0.25),1,C.ae,-1)
q=A.b1(C.hH,o,p,p,13)
t=A.A(p,A.N(A.a([q,C.rQ,new A.dc(1,C.be,A.h(u,1,C.a1,p,p,new A.O(!0,o,p,p,p,p,14,C.d0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p),p),A.b1(C.fB,o,p,p,16)],n),C.u,C.h,C.I,0,p),C.r,p,D.afy,new A.Q(t,p,new A.dM(r,r,r,r),new A.cH(s,s,s,s),p,p,C.z),p,p,p,D.aud,p,p,p)
m.push(new A.k9(new A.oL(p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,"Contratado na app: "+u+". Abrir reservas",p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.a4,p,p,p,p),!1,!1,p,!1,!1,new A.iF(t,new B.aZr(d),p,p),p))}return A.em(C.bl,m,C.r,C.bq,6,6)}}
B.a7Z.prototype={
saKj(d){return},
saKi(d){return},
cc(d){return this.aX(C.c8,d,this.gc7())},
c0(d){var x=this.U$
if(x==null)return 0
return B.btc(x.aX(C.c8,d,x.gc7()),this.T)},
cb(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aX(C.c8,1/0,w.gc7())
x=w.U$
return B.btc(x.aX(C.dC,d,x.gd1()),w.aC)},
ca(d){var x,w=this
if(w.U$==null)return 0
if(!isFinite(d))d=w.aX(C.c8,1/0,w.gc7())
x=w.U$
return B.btc(x.aX(C.cY,d,x.gcO()),w.aC)},
I_(d,e){var x=e.a>=e.b?null:B.btc(d.aX(C.c8,e.d,d.gc7()),this.T)
return e.GI(null,x)},
wU(d,e){var x=this.U$
return x==null?new A.af(A.ai(0,d.a,d.b),A.ai(0,d.c,d.d)):e.$2(x,this.I_(x,d))},
dK(d){return this.wU(d,A.lA())},
eM(d,e){var x=this.U$
return x==null?null:x.hj(this.I_(x,d),e)},
cm(){this.fy=this.wU(y.f.a(A.ah.prototype.gaM.call(this)),A.uA())}}
B.ato.prototype={
br(d){var x=null,w=new B.a7Z(x,x,x,new A.c8(),A.bd(y.j))
w.bq()
w.sbN(x)
return w},
bB(d,e){e.saKj(null)
e.saKi(null)}}
var z=a.updateTypes(["B(i4)","T(T)","T(T,i4)","v(i4,i4)","T(T,DE)","zP()","D<~>(c?)","D<~>()","O0(L)","B(DE)","D<lU>()","Xy(L)","~(i4)","~()","B(nz)","B(rJ)","i4(a5<c,@>)","DO()"])
B.cHh.prototype={
$1(d){return this.aFb(d)},
aFb(a1){var x=0,w=A.n(y.m),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$1=A.j(function(a2,a3){if(a2===1)return A.k(a3,w)
for(;;)switch(x){case 0:A.tZ(a1)
u=y.t
t=a1.F(A.cB($.cp(),new B.cHd(),y.v,u),u)
u=J.a6(t)
if(u.gY(t)){v=D.bz4
x=1
break}s=A.a([],y.s)
for(r=u.gW(t);r.q();)s.push(r.gE(r).a)
r=$.P()
q=r.b
q===$&&A.b()
p=y.G
o=q.R("budgets").al(0,"wedding_id, total").dE("wedding_id",s).b6(new B.cHe(),p)
n=r.b.R("budget_categories").al(0,"wedding_id, amount").dE("wedding_id",s).b6(new B.cHf(),p)
m=r.b.R("expenses").al(0,"wedding_id, amount, paid").dE("wedding_id",s).b6(new B.cHg(),p)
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
s.push(new A.aNB([p,l,q,k==null?0:k]))}v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1302}
B.cHd.prototype={
$1(d){return d.c},
$S:137}
B.cHe.prototype={
$1(d){return d},
$S:44}
B.cHf.prototype={
$1(d){return d},
$S:44}
B.cHg.prototype={
$1(d){return d},
$S:44}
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
$S:38}
B.b64.prototype={
$0(){return this.a.bY(0,this.b)},
$S:1}
B.b65.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.bLI.prototype={
$0(){return this.a.y=!0},
$S:0}
B.bLJ.prototype={
$0(){return this.a.y=!1},
$S:0}
B.bM_.prototype={
$0(){return this.a.gS().a0(0,$.CJ().gb1(),y.x).Zs(0).eh(new B.bLZ())},
$S:1}
B.bLZ.prototype={
$1(d){},
$S:13}
B.bLE.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bLG.prototype={
$1(d){return A.CF(C.k.a9(d,0),A.aU("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bLH(),null)+" \u20ac"},
$S:121}
B.bLH.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:46}
B.bLF.prototype={
$1(d){var x,w=this,v=A.a([],y.s),u=w.a
if(u!=null)v.push(u)
u=w.b
x=u!=null
if(x&&u>0)v.push("teto de "+A.p(w.c.$1(u)))
v=C.e.a1(v,", ")
u=x&&u>0?u:null
return new B.O0(v,u,w.d,null)},
$S:z+8}
B.bLO.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.bLP.prototype={
$1(d){return d.x!==C.e1&&d.b===this.a},
$S:55}
B.bLY.prototype={
$2(d,e){return A.je(d,this.a.k6(e))},
$1(d){return this.$2(d,null)},
$S:1305}
B.bLQ.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bLR.prototype={
$1(d){var x=d.a
return x.b>0||x.d>0},
$S:z+9}
B.bLS.prototype={
$0(){return this.a.Ir(this.b.a)},
$S:0}
B.bLT.prototype={
$0(){var x=this.a
return x.p(new B.bLN(x))},
$S:0}
B.bLN.prototype={
$0(){return this.a.w=D.J7},
$S:0}
B.bLU.prototype={
$0(){var x=this.a
return x.p(new B.bLM(x))},
$S:0}
B.bLM.prototype={
$0(){return this.a.w=D.abP},
$S:0}
B.bLV.prototype={
$0(){var x=this.a
return x.p(new B.bLL(x))},
$S:0}
B.bLL.prototype={
$0(){return this.a.w=D.abO},
$S:0}
B.bLW.prototype={
$0(){var x=this.a
return x.p(new B.bLK(x))},
$S:0}
B.bLK.prototype={
$0(){var x=this.a
return x.x=!x.x},
$S:0}
B.bLX.prototype={
$0(){return B.Cy(this.a.gS().a0(0,$.cp(),y.v).b.a)},
$S:z+10}
B.cDw.prototype={
$1(d){var x=null,w=this.b
return new A.f0(A.h(this.a,x,x,x,x,x,x,x),A.cs(x,C.a7,!0,x,!0,C.y,x,A.cv(),w,x,x,x,x,x,2,D.aFt,C.a_,!0,x,!0,x,!1,x,C.aC,x,x,x,x,C.hl,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.ak,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.ax,x,C.b2,x,x,x,x),A.a([new A.am(A.cR(C.d3,x,x,new B.cDu(d),x,x),x),new A.am(A.bD(C.dy,new B.cDv(d,w),x),x)],y.p),x)},
$S:19}
B.cDu.prototype={
$0(){return A.an(this.a,!1).by()},
$S:0}
B.cDv.prototype={
$0(){var x=A.an(this.a,!1),w=C.f.C(this.b.a.a)
w=A.aZ(w," ","")
return x.ao(A.f2(A.aZ(w,",",".")))},
$S:0}
B.cDG.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bv(2100,1,1,0,0)
x=e.r
return w.bA(0,x==null?A.bv(2100,1,1,0,0):x)},
$S:z+3}
B.bO9.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.bOb.prototype={
$0(){return A.bR(null,new B.bOc(this.a),!1,this.b,!0,!0,null,y.H)},
$S:0}
B.bOc.prototype={
$1(d){return new B.Xy(this.a.e.a,null)},
$S:z+11}
B.bOa.prototype={
$0(){return B.al5(this.b,this.c,this.a.e.a.a,0)},
$S:0}
B.bL3.prototype={
$0(){var x=this.a
A.an(x,!1).by()
A.ae(x).ag("/bookings",null,y.X)},
$S:0}
B.bL2.prototype={
$3(d,e,f){return A.k_(A.b1(C.iT,this.a,null,null,null),C.t,!0)},
$S:89}
B.bY0.prototype={
$1(d){var x,w,v=null
this.a.a0(0,$.amp().gb1(),y.h).Ov(d.a)
x=this.b.O(y.q).f
w='"'+d.c
x.a4(A.c7(v,v,v,v,v,C.y,v,A.h(d.w?w+'" marcada como por pagar.':w+'" marcada como paga.',v,v,v,v,v,v,v),v,C.U,v,v,v,v,v,v,v,v,v,v))},
$S:z+12}
B.bXX.prototype={
$0(){var x=this
return A.rC(x.a,x.b,C.f.bC(x.c.a,x.d+5),null,null,null)},
$S:0}
B.bXY.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0}
B.bXZ.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bY_.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bIJ.prototype={
$0(){return this.a.p(new B.bII())},
$S:0}
B.bII.prototype={
$0(){},
$S:0}
B.bIK.prototype={
$0(){return this.a.p(new B.bIH())},
$S:0}
B.bIH.prototype={
$0(){},
$S:0}
B.bIw.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:46}
B.bIx.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bIG.prototype={
$1(d){return C.f.aO(C.j.k(d),2,"0")},
$S:30}
B.bIC.prototype={
$1(d){var x=this.a
return x.p(new B.bIB(x,d))},
$S:143}
B.bIB.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.bID.prototype={
$0(){var x=this.a
return x.p(new B.bIA(x))},
$S:0}
B.bIA.prototype={
$0(){return this.a.w=!1},
$S:0}
B.bIE.prototype={
$0(){var x=this.a
return x.p(new B.bIz(x))},
$S:0}
B.bIz.prototype={
$0(){return this.a.w=!0},
$S:0}
B.bIF.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t,s,r
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=new A.aa(Date.now(),0,!1)
s=v.a
r=s.f
if(r==null)r=t
x=2
return A.d(S.aVS(v.b,A.bv(A.aC(t)-1,1,1,0,0),r,A.bv(A.aC(t)+5,12,31,0,0),"Data do pagamento"),$async$$0)
case 2:u=e
if(u!=null&&s.c!=null)s.p(new B.bIy(s,u))
return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
B.bIy.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.bOd.prototype={
$1(d){return d.a===this.a.e.a},
$S:z+14}
B.bOe.prototype={
$1(d){return d.d==this.a.e.c},
$S:z+0}
B.bOf.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bv(2100,1,1,0,0)
x=e.r
return w.bA(0,x==null?A.bv(2100,1,1,0,0):x)},
$S:z+3}
B.bOg.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.bOh.prototype={
$1(d){return C.e.u(this.a,d.a)},
$S:z+15}
B.bOi.prototype={
$0(){var x=this.c
return B.al5(this.a,this.b,x.a,x.d)},
$S:0}
B.bOj.prototype={
$1(d){return this.a.a0(0,$.amp().gb1(),y.h).Ov(this.b.a)},
$S:147}
B.bJF.prototype={
$1(d){return d.c},
$S:137}
B.bJL.prototype={
$2(d,e){return A.je(d,this.a.k6(e))},
$S:43}
B.bJI.prototype={
$0(){return D.bL0},
$S:91}
B.bJH.prototype={
$2(d,e){return A.JR(A.a([new A.h6("Tentar outra vez",new B.bJy(this.a),!1,null)],y.p),C.eT,"Verifica a liga\xe7\xe3o e tenta outra vez.","N\xe3o foi poss\xedvel carregar")},
$S:1306}
B.bJy.prototype={
$0(){return this.a.ak($.d1N())},
$S:0}
B.bJG.prototype={
$1(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="em todos os eventos",g=this.a,f=new B.bJJ(g),e=new B.bJK(g,this.b),d=J.cb(a4),a0=d.cR(a4,0,new B.bJz()),a1=d.cR(a4,0,new B.bJA(f)),a2=d.cR(a4,0,new B.bJB(e)),a3=y.N
a3=A.E(a3,a3)
for(x=J.ao(this.c);x.q();){w=x.gE(x)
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
x=A.vl(i,""+t+" "+r+w,"Todos os eventos",C.hL,u,v,x)
v=y.p
u=A.a([new A.E0(A.a([new A.le("Gasto",A.aL(a1,!1),h,i),new A.le("Por pagar",A.aL(a2,!1),h,i)],y.Q),i)],v)
d=d.gA(a4)
w=A.a([],v)
for(t=A.en(a4,0,y.A),r=J.ao(t.a),q=t.b,t=new A.bV(r,q,A.u(t).i("bV<1>")),p=y.s;t.q();){o={}
n=t.c
n=n>=0?new A.Y(q+n,r.gE(r)):A.al(A.c0())
o.a=null
m=n.b
o.a=m
l=A.a([],v)
if(n.a>0)l.push(C.iJ)
n=a3.h(0,m.a[0])
n=A.h(n==null?"Evento":n,1,C.a1,i,i,C.ab,i,i)
k=o.a.a[2]
k=A.a([k>0?"Teto "+A.aL(k,!1):"Sem teto"],p)
j=o.a.a
if(j[3]+e.$1(j[0])>0){j=o.a.a
k.push("por pagar "+A.aL(j[3]+e.$1(j[0]),!1))}n=A.x(A.a([n,C.aP,A.h(C.e.a1(k,", "),i,i,i,i,C.L,i,i)],v),C.G,C.h,C.l)
k=o.a.a
l.push(new A.iF(A.A(i,A.N(A.a([new A.bI(1,C.at,n,i),C.af,A.h(A.aL(k[1]+f.$1(k[0]),!1),i,i,i,i,C.ab,i,i),C.bg,C.ie],v),C.u,C.h,C.l,0,i),C.r,C.as,C.cL,i,i,i,i,C.cm,i,i,i),new B.bJC(o,g),i,i))
C.e.n(w,l)}return A.x(A.a([x,new A.c1("N\xfameros",i,u,16,i),new A.c1("Por evento ("+d+")",i,w,16,i),D.aB2],v),C.E,C.h,C.l)},
$S:1307}
B.bJJ.prototype={
$1(d){return J.dO(this.a.e,new B.bJw(d)).cR(0,0,new B.bJx())},
$S:174}
B.bJw.prototype={
$1(d){return d.b===this.a&&d.x!==C.e1},
$S:55}
B.bJx.prototype={
$2(d,e){return d+e.w},
$S:350}
B.bJK.prototype={
$1(d){return J.dO(this.a.e,new B.bJD(d)).cR(0,0,new B.bJE(this.b))},
$S:174}
B.bJD.prototype={
$1(d){return d.b===this.a&&d.x!==C.e1},
$S:55}
B.bJE.prototype={
$2(d,e){var x,w
if(e.y!=null){x=e.z
if(x==null)x=0
x=this.a.$2(x,e.w)}else x=0
if(e.at!=null){w=e.ax
if(w==null)w=0
w=this.a.$2(w,e.w)}else w=0
return d+x+w},
$S:350}
B.bJz.prototype={
$2(d,e){return d+e.a[2]},
$S:239}
B.bJA.prototype={
$2(d,e){var x=e.a
return d+x[1]+this.a.$1(x[0])},
$S:239}
B.bJB.prototype={
$2(d,e){var x=e.a
return d+x[3]+this.a.$1(x[0])},
$S:239}
B.bJC.prototype={
$0(){return this.b.f.$1(this.a.a.a[0])},
$S:0}
B.aZr.prototype={
$0(){return A.ae(this.a).ag("/bookings",null,y.X)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u,u=a._instance_1u
x(B,"dKP","cZT",16)
w(B,"dKO","drA",17)
v(B.DO.prototype,"giH","d0",5)
var t
u(t=B.aca.prototype,"gaps","TC",6)
v(t,"gaRw","Q6",7)
v(B.abP.prototype,"gaSI","aSJ",13)
u(t=B.a7Z.prototype,"gcT","cc",1)
u(t,"gc7","c0",1)
u(t,"gd1","cb",1)
u(t,"gcO","ca",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bC,[B.cHh,B.cHd,B.cHe,B.cHf,B.cHg,B.b66,B.b67,B.b63,B.b65,B.bLZ,B.bLG,B.bLH,B.bLF,B.bLO,B.bLP,B.bLY,B.bLR,B.cDw,B.bO9,B.bOc,B.bL2,B.bY0,B.bIw,B.bIG,B.bIC,B.bOd,B.bOe,B.bOg,B.bOh,B.bOj,B.bJF,B.bJG,B.bJJ,B.bJw,B.bJK,B.bJD])
x(A.M,[B.DE,B.b4s,B.zP,B.Mv,B.a8c,B.aD_])
x(A.cM,[B.b4t,B.bLE,B.bLQ,B.cDG,B.bOf,B.bJL,B.bJH,B.bJx,B.bJE,B.bJz,B.bJA,B.bJB])
w(B.DO,A.fq)
x(A.bX,[B.b64,B.bLI,B.bLJ,B.bM_,B.bLS,B.bLT,B.bLN,B.bLU,B.bLM,B.bLV,B.bLL,B.bLW,B.bLK,B.bLX,B.cDu,B.cDv,B.bOb,B.bOa,B.bL3,B.bXX,B.bXY,B.bXZ,B.bY_,B.bIJ,B.bII,B.bIK,B.bIH,B.bIx,B.bIB,B.bID,B.bIA,B.bIE,B.bIz,B.bIF,B.bIy,B.bOi,B.bJI,B.bJy,B.bJC,B.aZr])
w(B.ac9,A.fj)
w(B.D7,A.dE)
w(B.aca,A.dz)
x(A.H,[B.aQn,B.aEm,B.aDU,B.XV,B.ait,B.anU])
x(A.eD,[B.aEn,B.aH0,B.Xy,B.aD4])
w(B.O0,A.G)
w(B.abP,A.a0)
w(B.a7Z,A.Vi)
w(B.ato,A.ci)})()
A.bE(b.typeUniverse,JSON.parse('{"DO":{"fq":["zP"]},"O0":{"G":[],"e":[],"f":[]},"Xy":{"G":[],"e":[],"f":[]},"D7":{"G":[],"e":[],"f":[]},"aca":{"a0":["D7"]},"aQn":{"H":[],"e":[],"f":[]},"aEm":{"H":[],"e":[],"f":[]},"aEn":{"G":[],"e":[],"f":[]},"aDU":{"H":[],"e":[],"f":[]},"aH0":{"G":[],"e":[],"f":[]},"XV":{"H":[],"e":[],"f":[]},"abP":{"a0":["O0"]},"ait":{"H":[],"e":[],"f":[]},"aD4":{"G":[],"e":[],"f":[]},"anU":{"H":[],"e":[],"f":[]},"a7Z":{"ag":[],"ce":["ag"],"ah":[],"f":[],"bt":[]},"ato":{"ci":[],"bs":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{l:x("ay<fn>"),k:x("ay<t<rJ>>"),u:x("ay<t<fJ>>"),o:x("ay<t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>>"),y:x("ay<a5<c,t<c>>>"),f:x("aQ"),x:x("zu"),b:x("uT"),d:x("rO"),j:x("k1"),Z:x("nG"),v:x("ex"),_:x("i4"),h:x("DO"),g:x("zP"),D:x("r<DE>"),r:x("r<i4>"),Q:x("r<le>"),F:x("r<ep>"),Y:x("r<a5<c,@>>"),n:x("r<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),E:x("r<a8c>"),c:x("r<Mv>"),s:x("r<c>"),p:x("r<e>"),R:x("t<fJ>"),t:x("t<f6>"),G:x("t<a5<c,@>>"),m:x("t<+eventId,spentByHand,total,unpaidByHand(c,T,T,T)>"),P:x("a5<c,@>"),w:x("dR"),A:x("+eventId,spentByHand,total,unpaidByHand(c,T,T,T)"),e:x("lU"),N:x("c"),B:x("aD_"),q:x("dq"),i:x("T"),z:x("@"),S:x("v"),X:x("M?"),T:x("c?"),I:x("T?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.afy=new A.aQ(0,1/0,32,1/0)
D.aud=new A.a2(8,5,6,5)
D.ch7=new A.F("Prazo",null,C.ab,null,null,null,null,null,null,null)
D.azH=new A.bI(1,C.at,D.ch7,null)
D.byL=x([],y.r)
D.azY=new B.zP(!1,D.byL)
D.aB0=new A.fK("Os pagamentos que fazes por fora: \xabMarcar pago\xbb quando pagares.",10,null)
D.aB2=new A.fK("Toca num evento para ver os pagamentos e as categorias dele.",12,null)
D.aBk=new A.fK("Sem pagamentos nesta vista.",8,null)
D.aET=new A.dF(null,null,null,null,null,null,null,null,null,null,"Ex.: vestido, convites, alian\xe7as",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aQ,null,null,C.aQ,C.aQ,!0,null,null,null,null)
D.aFf=new A.dF(null,null,null,null,null,null,null,null,null,null,"0,00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aQ,null,null,C.aQ,C.aQ,!0,null,null,null,null)
D.aFt=new A.dF(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"\u20ac",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aHa=new A.dX("Pago",C.cV,null)
D.aHh=new A.dX("Por pagar",C.hJ,null)
D.aHp=new A.lj("Or\xe7amento","Todos os teus eventos",null)
D.aHv=new A.lj("Or\xe7amento",null,null)
D.by1=x(["catering"],y.s)
D.bz3=x([],y.D)
D.bz4=x([],y.n)
D.bzv=x(["flowers_decor"],y.s)
D.bAZ=x(["music_dj","bands_musicians"],y.s)
D.bBw=x(["photography"],y.s)
D.bCI=x(["venue"],y.s)
D.aEH=new A.vg("Ainda n\xe3o h\xe1 despesas nesta categoria.",C.kJ,null)
D.bKl=new A.S(C.h_,D.aEH,null)
D.c9u=new A.F("A despesa precisa de um t\xedtulo",null,C.l7,null,null,null,null,null,null,null)
D.bKY=new A.S(T.NO,D.c9u,null)
D.bL0=new A.S(P.uU,C.f2,null)
D.bXP=new A.vX(!1,6,!0,null)
D.c3H=new A.O(!0,C.x,null,null,null,null,14,C.d0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5S=new A.O(!0,null,null,null,null,null,null,C.d0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aay=new A.O(!0,C.x,null,null,null,null,40,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7J=new A.F("Indica um valor v\xe1lido",null,C.l7,null,null,null,null,null,null,null)
D.c82=new A.F("Nova despesa",null,C.b4,null,null,null,null,null,null,null)
D.c8u=new A.F("\u20ac",null,D.aay,null,null,null,null,null,null,null)
D.c95=new A.F("VALOR",null,C.aH,null,null,null,null,null,null,null)
D.cdz=new A.F("Fica s\xf3 no or\xe7amento: os pagamentos que juntas \xe0 m\xe3o fazem-se fora da app.",null,C.bP,null,null,null,null,null,null,null)
D.J7=new B.ac9(0,"all")
D.abO=new B.ac9(1,"paid")
D.abP=new B.ac9(2,"pending")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dYi","d1N",()=>C.bG.$1$1(new B.cHh(),y.m))
x($,"dZ8","amp",()=>A.n2(B.dKO(),null,!1,null,null,y.h,y.g))})()};
(a=>{a["IxHJFCbCjOGHxtWLaBDmb4jWXCU="]=a.current})($__dart_deferred_initializers__);