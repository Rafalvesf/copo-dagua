((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,M,N,O,P,E,Q,R,F,S,G,I,T,H,U,B={cAx:function cAx(){},cAt:function cAt(){},cAu:function cAu(){},cAv:function cAv(){},cAw:function cAw(){},
dAj(d,e){var x,w,v,u=A.a([],y.D)
for(x=d.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v)u.push(new B.CU(x[v]))
return new B.b0I(d.b,u)},
CU:function CU(d){this.a=d},
b0I:function b0I(d,e){this.a=d
this.b=e},
b0J:function b0J(){},
cSE(d){var x="category",w="due_date",v=J.a4(d),u=A.Z(v.h(d,"id")),t=A.Z(v.h(d,"wedding_id")),s=A.Z(v.h(d,"title")),r=B.dwu(B.d6O(A.w(v.h(d,x)))),q=B.d6O(A.w(v.h(d,x))),p=A.dk(v.h(d,"amount")),o=v.h(d,w)==null?null:A.d7(A.Z(v.h(d,w)))
v=A.dK(v.h(d,"paid"))
return new G.hX(u,t,s,r,q,p,o,v===!0)},
d6O(d){var x
A:{if(d==null||""===d){x=null
break A}if("music"===d){x="music_dj"
break A}if("decoration"===d){x="flowers_decor"
break A}x=d
break A}return x},
dwu(d){var x
A:{if("venue"===d){x=E.xF
break A}if("catering"===d){x=E.xB
break A}if("photography"===d){x=E.xC
break A}if("music_dj"===d||"bands_musicians"===d){x=E.xD
break A}if("flowers_decor"===d){x=E.xE
break A}x=null
break A}return x},
diV(){return new B.D2()},
z9:function z9(d,e){this.a=d
this.b=e},
b2j:function b2j(){},
b2k:function b2k(){},
D2:function D2(){this.b=this.x=null},
b2g:function b2g(){},
b2h:function b2h(d,e){this.a=d
this.b=e},
b2i:function b2i(d){this.a=d},
BR(d){var x=0,w=A.m(y.e),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$BR=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.d(F.ajs(),$async$BR)
case 3:u=$.O()
t=u.b
t===$&&A.b()
x=4
return A.d(t.S("events").aj(0,"partner_name_1, partner_name_2").W("id",d).c4(),$async$BR)
case 4:s=f
x=5
return A.d(u.b.S("bookings").aj(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").W("wedding_id",d).cD(0,"event_date",!1),$async$BR)
case 5:r=f
u=A.a([],y.s)
for(t=J.an(r);t.t();)u.push(A.Z(J.h(t.gD(t),"id")))
x=u.length===0?6:8
break
case 6:q=A.a([],y.Y)
x=7
break
case 8:t=$.O().b
t===$&&A.b()
x=9
return A.d(t.S("payments").aj(0,"booking_id, type, status, amount, paid_at, due_at, provider").dw("booking_id",u).rP(0,"created_at"),$async$BR)
case 9:q=f
case 7:u=$.O()
t=u.b
t===$&&A.b()
x=10
return A.d(t.S("expenses").aj(0,"title, category, amount, due_date, paid").W("wedding_id",d).rP(0,"due_date"),$async$BR)
case 10:p=f
x=11
return A.d(u.b.S("budget_categories").aj(0,"name, amount").W("wedding_id",d).rP(0,"position"),$async$BR)
case 11:o=f
x=12
return A.d(u.b.S("budgets").aj(0,"total").W("wedding_id",d).c4(),$async$BR)
case 12:n=f
m=F.cSr(F.cxo(s),"Gastos e parceiros",r,q,!1)
u=A.a([],y.c)
for(t=J.an(p);t.t();){l=t.gD(t)
k=J.a4(l)
j=k.h(l,"title")
j=J.cS(j==null?"":j)
i=k.h(l,"category")
i=J.cS(i==null?"":i)
h=k.h(l,"amount")
if(!(typeof h=="number")){h=A.eY(A.p(h))
if(h==null)h=0}g=k.h(l,"due_date")
if(g==null)g=null
else{g=A.cT(A.p(g))
g=g==null?null:g.dB()}u.push(new B.Lx(j,i,h,g,J.n(k.h(l,"paid"),!0)))}t=A.a([],y.E)
for(l=J.an(o);l.t();){k=l.gD(l)
j=J.a4(k)
i=j.h(k,"name")
i=J.cS(i==null?"":i)
k=j.h(k,"amount")
if(!(typeof k=="number")){k=A.eY(A.p(k))
if(k==null)k=0}t.push(new B.a6A(i,k))}l=n==null?null:F.cSW(J.h(n,"total"))
v=new F.lB(m.a,m.b,m.c,m.d,u,t,l)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$BR,w)},
Lx:function Lx(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6A:function a6A(d,e){this.a=d
this.b=e},
dgg(){return new B.Cp(null)},
aRz(d,e,f){var x=0,w=A.m(y.I),v,u,t
var $async$aRz=A.i(function(g,h){if(g===1)return A.j(h,w)
for(;;)switch(x){case 0:u=f===0?"":C.l.a7(f,0)
x=3
return A.d(A.h3(!0,new B.cwQ(e,new A.aG(new A.bF(u,C.aF,C.ay),$.a8())),d,y.i),$async$aRz)
case 3:t=h
if(t==null||t<0){v=null
x=1
break}v=t
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$aRz,w)},
ajk(d,e,f,g){return B.dwh(d,e,f,g)},
dwh(d,e,f,g){var x=0,w=A.m(y.H),v,u=2,t=[],s,r,q
var $async$ajk=A.i(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:x=3
return A.d(B.aRz(d,"Teto para "+f,g),$async$ajk)
case 3:r=i
if(r==null){x=1
break}u=5
x=8
return A.d(e.a0(0,$.C0().gaY(),y.x).Nz(f,r),$async$ajk)
case 8:u=2
x=7
break
case 5:u=4
q=t.pop()
if(d.e!=null)d.P(y.q).f.a4(H.Hs)
x=7
break
case 4:x=2
break
case 7:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$ajk,w)},
d4P(d){var x=A.W(d,y._)
C.e.ct(x,new B.cx_())
return x},
d5j(d){var x=C.f.aJ(C.j.j(A.av(d)),2,"0"),w=C.f.aJ(C.j.j(A.am(d)),2,"0"),v=A.ay(d)===A.ay(new A.aa(Date.now(),0,!1))?"":"/"+A.ay(d)
return x+"/"+w+v},
cRP(d){var x,w,v,u
if(d===C.l.hr(d))x=C.l.a7(d,0)
else{w=C.l.a7(d,2)
x=A.bb(w,".",",")}v=x.split(",")
u=A.BX(v[0],A.b4("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bBQ(),null)
return(v.length>1?u+","+v[1]:u)+" \u20ac"},
d4F(d){var x=C.f.u(d," \xb7 ")?" \xb7 ":", ",w=C.f.cI(d,x)
return w<0?d:C.f.bC(d,w+x.length)},
aao:function aao(d,e){this.a=d
this.b=e},
Cp:function Cp(d){this.a=d},
aap:function aap(d){var _=this
_.w=d
_.y=_.x=!1
_.d=$
_.c=_.a=null},
bF_:function bF_(d){this.a=d},
bF0:function bF0(d){this.a=d},
bFh:function bFh(d){this.a=d},
bFg:function bFg(){},
bEW:function bEW(){},
bEY:function bEY(){},
bEZ:function bEZ(){},
bEX:function bEX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bF5:function bF5(){},
bF6:function bF6(d){this.a=d},
bFf:function bFf(d){this.a=d},
bF7:function bF7(){},
bF8:function bF8(){},
bF9:function bF9(d,e){this.a=d
this.b=e},
bFa:function bFa(d){this.a=d},
bF4:function bF4(d){this.a=d},
bFb:function bFb(d){this.a=d},
bF3:function bF3(d){this.a=d},
bFc:function bFc(d){this.a=d},
bF2:function bF2(d){this.a=d},
bFd:function bFd(d){this.a=d},
bF1:function bF1(d){this.a=d},
bFe:function bFe(d){this.a=d},
cwQ:function cwQ(d,e){this.a=d
this.b=e},
cwO:function cwO(d){this.a=d},
cwP:function cwP(d,e){this.a=d
this.b=e},
cx_:function cx_(){},
aN9:function aN9(d,e,f){this.c=d
this.d=e
this.a=f},
aBc:function aBc(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aBd:function aBd(d,e){this.e=d
this.a=e},
bHs:function bHs(){},
bHu:function bHu(d,e){this.a=d
this.b=e},
bHv:function bHv(d){this.a=d},
bHt:function bHt(d,e,f){this.a=d
this.b=e
this.c=f},
aAN:function aAN(d,e){this.c=d
this.a=e},
bEl:function bEl(d){this.a=d},
bEk:function bEk(d){this.a=d},
aDR:function aDR(d,e,f,g){var _=this
_.e=d
_.f=e
_.r=f
_.a=g},
bRm:function bRm(d,e){this.a=d
this.b=e},
bRi:function bRi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bRj:function bRj(d){this.a=d},
bRk:function bRk(d,e){this.a=d
this.b=e},
bRl:function bRl(d,e){this.a=d
this.b=e},
Wo:function Wo(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
azT:function azT(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
MY:function MY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aa4:function aa4(d,e){var _=this
_.d=d
_.e=e
_.r=_.f=null
_.x=_.w=!1
_.c=_.a=null},
bC2:function bC2(d){this.a=d},
bC1:function bC1(){},
bC3:function bC3(d){this.a=d},
bC0:function bC0(){},
bBQ:function bBQ(){},
bBR:function bBR(d){this.a=d},
bC_:function bC_(){},
bBW:function bBW(d){this.a=d},
bBV:function bBV(d,e){this.a=d
this.b=e},
bBX:function bBX(d){this.a=d},
bBU:function bBU(d){this.a=d},
bBY:function bBY(d){this.a=d},
bBT:function bBT(d){this.a=d},
bBZ:function bBZ(d,e){this.a=d
this.b=e},
bBS:function bBS(d,e){this.a=d
this.b=e},
W0:function W0(d,e){this.e=d
this.a=e},
bHw:function bHw(d){this.a=d},
bHx:function bHx(d){this.a=d},
bHy:function bHy(){},
bHz:function bHz(){},
bHA:function bHA(d){this.a=d},
bHB:function bHB(d,e,f){this.a=d
this.b=e
this.c=f},
bHC:function bHC(d,e){this.a=d
this.b=e},
agJ:function agJ(d,e,f){this.c=d
this.d=e
this.a=f},
azZ:function azZ(d,e,f){this.e=d
this.f=e
this.a=f},
bCZ:function bCZ(){},
bD4:function bD4(d){this.a=d},
bD1:function bD1(){},
bD0:function bD0(d){this.a=d},
bCS:function bCS(d){this.a=d},
bD_:function bD_(d,e,f){this.a=d
this.b=e
this.c=f},
bD2:function bD2(d){this.a=d},
bCQ:function bCQ(d){this.a=d},
bCR:function bCR(){},
bD3:function bD3(d,e){this.a=d
this.b=e},
bCX:function bCX(d){this.a=d},
bCY:function bCY(d){this.a=d},
bCT:function bCT(){},
bCU:function bCU(d){this.a=d},
bCV:function bCV(d){this.a=d},
bCW:function bCW(d,e){this.a=d
this.b=e},
am8:function am8(d,e){this.c=d
this.a=e},
aW5:function aW5(d){this.a=d},
bou(d,e){return d},
a6m:function a6m(d,e,f,g,h){var _=this
_.V=d
_.aA=e
_.H$=f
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
ar9:function ar9(d,e){this.c=d
this.a=e},
d9R(d){var x
switch(d){case E.xF:x=D.bC3
break
case E.xB:x=D.bxn
break
case E.xC:x=D.bAS
break
case E.xD:x=D.bAk
break
case E.xE:x=D.byR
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
B.CU.prototype={}
B.b0I.prototype={
gpC(){return C.e.d0(this.b,0,new B.b0J())},
gazD(){var x=this.a
return x===0?0:C.l.af(this.gpC()/x,0,1)}}
B.z9.prototype={
gbvA(){var x=this.b,w=A.a7(x).i("a6<1>")
x=A.W(new A.a6(x,new B.b2j(),w),w.i("A.E"))
return x},
gbvU(d){var x=this.b,w=A.a7(x).i("a6<1>")
x=A.W(new A.a6(x,new B.b2k(),w),w.i("A.E"))
return x},
auJ(d,e){var x=e==null?this.a:e
return new B.z9(x,d==null?this.b:d)},
i6(d){return this.auJ(null,d)},
aur(d){return this.auJ(d,null)}}
B.D2.prototype={
cU(){var x=y.T,w=this.x=A.eM(this).F(A.cw($.cm(),new B.b2g(),y.v,x),x)
if(w!=null)A.js(new B.b2h(this,w),y.H)
return D.az9},
bV(d,e){return this.bt_(0,e)},
bt_(d,e){var x=0,w=A.m(y.H),v=this,u,t,s,r
var $async$bV=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:v.sa_(0,v.ga_(0).i6(!0))
u=$.O().b
u===$&&A.b()
t=B
s=!1
r=J
x=2
return A.d(u.S("expenses").co(0).W("wedding_id",e).cD(0,"created_at",!0),$async$bV)
case 2:v.sa_(0,new t.z9(s,r.dm(g,B.dBa(),y._).bq(0)))
return A.k(null,w)}})
return A.l($async$bV,w)},
Up(d){return this.bjp(d)},
bjp(d){var x=0,w=A.m(y.H),v=this,u,t,s,r
var $async$Up=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:r=$.O().b
r===$&&A.b()
r=r.S("expenses")
u=A.M(y.N,y.X)
u.k(0,"wedding_id",d.b)
u.k(0,"title",d.c)
t=d.e
if(t==null){t=d.d
t=t==null?null:t.b}u.k(0,"category",t)
u.k(0,"amount",d.f)
t=d.r
u.k(0,"due_date",t==null?null:C.e.gM(t.d2().split("T")))
if(d.w)u.k(0,"paid",!0)
x=2
return A.d(r.d5(0,u).co(0).e2(0),$async$Up)
case 2:s=f
r=v.ga_(0)
u=A.W(v.ga_(0).b,y._)
u.push(B.cSE(s))
v.sa_(0,r.aur(u))
return A.k(null,w)}})
return A.l($async$Up,w)},
Nw(d){return this.byk(d)},
byk(d){var x=0,w=A.m(y.H),v=this,u,t,s,r,q,p,o,n,m,l
var $async$Nw=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:n=C.e.kV(v.ga_(0).b,new B.b2i(d))
m=$.O().b
m===$&&A.b()
u=y.z
l=B
x=2
return A.d(m.S("expenses").bb(0,A.T(["paid",!n.w,"updated_at",new A.aa(Date.now(),0,!1).d2()],u,u)).W("id",d).co(0).e2(0),$async$Nw)
case 2:t=l.cSE(f)
u=v.ga_(0)
m=A.a([],y.r)
for(s=v.ga_(0).b,r=s.length,q=t.a,p=0;p<s.length;s.length===r||(0,A.J)(s),++p){o=s[p]
if(o.a===q)m.push(t)
else m.push(o)}v.sa_(0,u.aur(m))
return A.k(null,w)}})
return A.l($async$Nw,w)}}
B.Lx.prototype={}
B.a6A.prototype={}
B.aao.prototype={
J(){return"_BudgetFilter."+this.b}}
B.Cp.prototype={
R(){return new B.aap(D.IE)}}
B.aap.prototype={
SC(d){return this.b9z(d)},
b9z(d){var x=0,w=A.m(y.H),v,u=this,t,s,r
var $async$SC=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:if(d==null){u.n(new B.bF_(u))
x=1
break}u.n(new B.bF0(u))
t=u.gT()
s=$.cm()
r=t.a0(0,s,y.v).b
x=d!==(r==null?null:r.a)?3:4
break
case 3:x=5
return A.d(t.a0(0,s.gaY(),y.Z).aj(0,d),$async$SC)
case 5:case 4:case 1:return A.k(v,w)}})
return A.l($async$SC,w)},
ab(){this.ap()
A.js(new B.bFh(this),y.H)},
P3(){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$P3=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:o=u.gT()
n=$.akF()
m=y.h
l=o.a0(0,n.gaY(),m).x
if(l==null){x=1
break}t=o.a0(0,$.C0(),y.b).b
s=t==null?null:t.b
r=C.e.d0(o.a0(0,n,y.g).b,0,new B.bEW())
t=o.a0(0,$.cm(),y.v).b
q=t==null?null:t.gcH()
t=u.c
t.toString
x=3
return A.d(A.bO(null,new B.bEX(q,s,new B.bEY(),r),!1,t,!0,!0,null,y.B),$async$P3)
case 3:p=e
if(p==null){x=1
break}o=o.a0(0,n.gaY(),m)
n=p.a
m=p.b
t=p.c
o.Up(new G.hX("",l,n,null,p.d,m,t,p.e))
case 1:return A.k(v,w)}})
return A.l($async$P3,w)},
q(a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="pagamento",a0="pagamentos",a1=f.gT(),a2=a1.F($.C0(),y.b),a3=a1.F($.Hb(),y.d),a4=a1.F($.akF(),y.g),a5=a2.b,a6=a5==null?e:B.dAj(a5,a3.b)
a5=A.iy(a1.F($.ii(),y.u),y.R)
x=a5==null?e:a5.b.a
if(x==null)x=C.iX
a5=y.T
w=a1.F(A.cw($.cm(),new B.bF5(),y.v,a5),a5)
if(f.y){a1=f.ganl()
return A.cG(e,C.cO,A.nl(C.eY,40,A.a([C.fz,D.aGJ,K.cPs(a1,e),new B.azZ(x,a1,e)],y.p),e,!0,!1),!0,e)}v=J.dG(x,new B.bF6(w))
a1=a1.F($.ua(),y.l)
u=a1.gv(a1)
t=new B.bFf(u==null?C.fb:u)
a1=y._
a5=A.W(a4.gbvA(),a1)
for(s=v.a,r=J.c9(s),q=r.gX(s),p=v.b,o=v.$ti.i("fx<1>"),n=new A.fx(q,p,o);n.t();){m=q.gD(q)
l=m.CW
if(l>0)a5.push(new G.hX("booking:"+m.a+":paid",m.b,"Pago, "+m.c,e,e,t.$2(l,m.w),e,!0))}q=A.W(a4.gbvU(0),a1)
for(s=r.gX(s),o=new A.fx(s,p,o),p=y.r;o.t();){r=s.gD(s)
n=A.a([],p)
m=r.y
if(m!=null){l=r.a
k=r.b
j=r.c
i=r.z
if(i==null)i=0
n.push(new G.hX("booking:"+l+":pay:"+m,k,"Sinal, "+j,e,e,t.$2(i,r.w),r.as,!1))}m=r.at
if(m!=null){l=r.a
k=r.b
j=r.c
i=r.ax
if(i==null)i=0
n.push(new G.hX("booking:"+l+":pay:"+m,k,"Restante, "+j,e,e,t.$2(i,r.w),r.ay,!1))}C.e.p(q,n)}switch(f.w.a){case 0:a1=A.W(B.d4P(q),a1)
C.e.p(a1,a5)
break
case 1:a1=a5
break
case 2:a1=B.d4P(q)
break
default:a1=e}h=C.e.d0(q,0,new B.bF7())
s=a6==null
if(s)g=D.byq
else{r=a6.b
p=A.a7(r).i("a6<1>")
g=A.W(new A.a6(r,new B.bF8(),p),p.i("A.E"))}if(s)a1=D.bX4
else{s=f.gaOJ()
r=y.p
p=A.a([new A.p6(A.a([new A.qo(s,"Nova despesa",e)],r),e),D.aGP,K.cPs(f.ganl(),w),new B.aN9(a6,new B.bF9(f,a6),e)],r)
if(a6.a>0||a5.length!==0||q.length!==0){o=A.aJ(a6.gpC(),!1)
n=a5.length
m=n===1?d:a0
l=A.aJ(h,!1)
k=q.length
j=k===1?d:a0
p.push(new A.c_("N\xfameros",e,A.a([new A.Dh(A.a([new A.l_("Gasto",o,""+n+" "+m,e),new A.l_("Por pagar",l,""+k+" "+j,e)],y.Q),e)],r),16,e))}o=A.a([],r)
n=a5.length
if(n!==0||q.length!==0){m=q.length
l=f.w
C.e.p(o,A.a([new N.lQ(A.a([new A.ek("Todos",l===D.IE,n+m,new B.bFa(f),e),new A.ek("Pendentes",l===D.ab2,m,new B.bFb(f),e),new A.ek("Pagos",l===D.ab1,n,new B.bFc(f),e)],y.F),4,!0,e),C.ar],r))}o.push(new B.aDR(a1,s,a5.length===0&&q.length===0,e))
p.push(new A.c_("Pagamentos",e,o,16,e))
a1=A.a([new A.fG(g.length===0?"Aparecem sozinhas quando reservares parceiros ou juntares despesas.":"Aparecem sozinhas com as reservas e as despesas. Toca numa para lhe p\xf4r um teto.",0,e)],r)
if(g.length!==0)a1.push(new B.aBc(g,f.x,new B.bFd(f),e))
p.push(new A.c_("Categorias",e,a1,16,e))
p.push(new A.c_("Exportar",e,A.a([new F.D3("Gastos e parceiros",!1,new B.bFe(f),e)],r),16,e))
a1=A.nl(C.eY,40,p,e,!0,!1)}return A.cG(e,C.cO,a1,!0,e)},
Hu(d){return this.aVF(d)},
aVF(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Hu=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.c
p.toString
x=3
return A.d(B.aRz(p,d===0?"Teto do or\xe7amento":"Mudar o teto",d),$async$Hu)
case 3:r=f
if(r==null){x=1
break}u=5
x=8
return A.d(s.gT().a0(0,$.C0().gaY(),y.x).YS(r),$async$Hu)
case 8:u=2
x=7
break
case 5:u=4
o=t.pop()
p=s.c
if(p!=null)p.P(y.q).f.a4(H.Hs)
x=7
break
case 4:x=2
break
case 7:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Hu,w)}}
B.aN9.prototype={
q(d){var x,w,v,u,t=this.c,s=t.a
if(s<=0){t=t.gpC()>0?"Gastos "+A.aJ(t.gpC(),!1)+", diz quanto querem gastar":"Diz quanto querem gastar e v\xeas quanto falta."
return A.uN(new A.fW("Definir o teto",this.d,!1,null),t,"Teto do or\xe7amento",C.hF,0,"por definir","\u2014")}x=C.l.aK(t.gazD()*100)
w=s-t.gpC()<0?"Acima do teto":"Ainda tens"
v=A.aJ(Math.abs(s-t.gpC()),!1)
s=A.aJ(s,!1)
u=t.gazD()
return A.aK(A.uN(H.a14,"Gastos "+A.aJ(t.gpC(),!1)+", "+x+"% do teto",w,C.hF,u,"de "+s,v),this.d,"Mudar o teto do or\xe7amento")}}
B.aBc.prototype={
q(d){var x,w,v=this,u=v.d,t=u||v.c.length<=5,s=v.c,r=t?s:A.dq(s,0,A.e8(5,"count",y.S),A.a7(s).c).bq(0),q=y.p,p=A.a([],q)
for(x=r.length,w=0;w<r.length;r.length===x||(0,A.J)(r),++w)p.push(new B.aBd(r[w],null))
q=A.a([A.eE(p,0)],q)
p=s.length
if(p>5){u=u?"Ver menos":"Ver todas ("+p+")"
q.push(new A.fW(u,v.e,!0,null))}return A.v(q,C.E,C.h,C.k)}}
B.aBd.prototype={
b2(d,e){var x,w,v,u,t,s,r,q,p=null,o=this.e.a,n=o.d,m=y.T,l=e.F(A.cw($.cm(),new B.bHs(),y.v,m),m)
if(l==null)x=C.qV
else{m=e.F($.cVp().$1(l),y.y)
m=m.gv(m)
x=m==null?C.qV:m}m=A.a([],y.s)
for(w=B.d9R(o.c),v=w.length,u=J.a4(x),t=0;t<v;++t){s=u.h(x,w[t])
if(s!=null)C.e.p(m,s)}w=n===0
r=w?0:o.b/n
v=new B.bHu(this,d)
if(w)return A.jO(!1,!1,p,v,A.aJ(o.b,!1)+" gastos, sem teto",o.a,new A.lN("P\xf4r teto",new B.bHt(this,d,e),!0,p))
w=A.aJ(o.b,!1)
u=A.aJ(n,!1)
s=y.p
q=A.a([A.aE(new A.a2Z(r,6,p),p,92)],s)
if(m.length!==0)C.e.p(q,A.a([C.aB,new B.am8(m,p)],s))
return A.jO(!1,!1,p,v,w+" de "+u,o.a,A.v(q,C.dR,C.h,C.J))}}
B.aAN.prototype={
q(d){var x,w,v=null,u=$.ax,t=$.f5.c_(0.55),s=A.a2(18),r=A.a2(12),q=this.c,p=q.e
r=A.hN(r,A.aE(p==null?A.jL(A.aT(C.iN,u,v,v,v),C.t,!0):A.nX(p,144,new B.bEk(u),!1,C.bo,A.vZ(),!1,v,v,v),48,48),C.bg)
p=A.f(q.b,1,C.Y,v,v,D.c2V,v,v)
x=A.aT(C.h4,u,v,v,14)
w=q.d
q=w>0?q.gOB()+", "+A.aJ(w,!1):q.gOB()
w=y.p
return new A.P(C.e1,A.aK(A.x(v,A.I(A.a([r,C.aj,A.a1(A.v(A.a([p,C.j9,A.I(A.a([x,C.dG,new A.d3(1,C.b3,A.f(q,1,C.Y,v,v,A.aF(v,v,u,v,v,v,v,v,v,v,v,13,v,v,C.bl,v,v,!0,v,v,v,v,v,v,v,v),v,v),v)],w),C.u,C.h,C.k,0,v)],w),C.G,C.h,C.k),1),A.aT(C.fx,u,v,v,v)],w),C.u,C.h,C.k,0,v),C.r,v,v,new A.Q(t,v,v,s,v,v,C.z),v,v,v,C.ev,v,v,v),new B.bEl(d),v),v)}}
B.aDR.prototype={
b2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.e
if(h.length===0)return this.r?A.IZ(A.a([new A.fW("+ Nova despesa",this.f,!0,i)],y.p),C.eQ,"Aparecem aqui os das reservas e os que juntares \xe0 m\xe3o.","Ainda sem pagamentos"):D.aAv
x=new B.bRm(e,d)
w=y.p
v=A.a([],w)
for(u=h.length,t=0;t<h.length;h.length===u||(0,A.J)(h),++t){s=h[t]
r=s.a
q=C.f.cI(r,":pay:")
r=C.f.b5(r,"booking:")
if(r&&!s.w&&q>0){r=s.c
p=B.d4F(r)
o=B.d4F(r)
n=A.u6(r," \xb7 ",0)?C.f.cI(r," \xb7 "):C.f.cI(r,", ")
r=n<0?r:C.f.aa(r,0,n)
m=A.aJ(s.f,!1)
l=s.r
k=l==null?"":", at\xe9 "+B.d5j(l)
v.push(new A.rN(new A.cg(p,44,i,!1,!0,i),o,r+" "+m+k,"Pagar",new B.bRi(d,e,s,q),A.H5(l)===C.f4,i))
continue}p=r?new B.bRj(d):new B.bRk(x,s)
v.push(new B.Wo(s,p,r||s.w?i:new B.bRl(x,s),i))}h=A.a([],w)
for(j=0;j<v.length;++j){u=A.a([],w)
if(j>0&&v[j] instanceof B.Wo&&v[j-1] instanceof B.Wo)u.push(C.i0)
u.push(v[j])
C.e.p(h,u)}h.push(D.aAb)
return A.v(h,C.E,C.h,C.k)}}
B.Wo.prototype={
q(d){var x=this.c,w=x.r,v=A.a([A.aJ(x.f,!1)],y.s),u=x.w
if(!u&&w!=null)v.push("at\xe9 "+B.d5j(w))
v=C.e.a2(v,", ")
if(u)u=D.aGu
else{u=this.e
u=u!=null?new A.lN("Marcar pago",u,!0,null):D.aGB}return A.jO(!1,!1,null,this.d,v,x.c,u)}}
B.azT.prototype={}
B.MY.prototype={
R(){var x=$.a8()
return new B.aa4(new A.aG(C.ao,x),new A.aG(C.ao,x))}}
B.aa4.prototype={
ab(){var x=this
x.ap()
x.d.al(0,new B.bC2(x))
x.e.al(0,new B.bC3(x))},
m(){var x=this.d,w=$.a8()
x.U$=w
x.Y$=0
x=this.e
x.U$=w
x.Y$=0
this.a6()},
gafO(){var x=C.f.B(this.e.a.a)
x=A.bb(x," ","")
return A.eY(A.bb(x,",","."))},
aPW(){var x,w,v,u,t=this,s=t.gafO()
t.n(new B.bBR(t))
x=C.f.B(t.d.a.a)
if(x.length===0||s==null||s<=0)return
w=t.c
w.toString
w=A.al(w,!1)
v=t.w
u=v?null:t.f
w.an(new B.azT(x,s,u,t.r,v))},
aq3(d,e,f,g,h){var x=null,w=h?C.fP:x,v=y.p,u=A.a1(A.v(A.a([A.f(d,x,x,x,x,C.a5,x,x),C.aR,A.f(e,x,x,x,x,C.L,x,x)],v),C.G,C.h,C.k),1),t=f?C.bD:x,s=f?x:A.aQ(L.ko,1.5),r=f?C.nO:x
return A.bd(x,!0,x,A.d1(C.by,A.x(x,A.I(A.a([u,A.x(x,r,C.r,x,x,new A.Q(t,x,s,x,x,x,C.aq),x,24,x,x,x,x,24)],v),C.u,C.h,C.k,0,x),C.r,x,C.cE,new A.Q(x,x,w,x,x,x,C.z),x,x,x,C.fX,x,x,x),C.a1,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,!1,C.aY),!1,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,C.a4,x)},
bfT(d,e,f,g){return this.aq3(d,e,f,g,!0)},
q(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.gafO()
if(i==null)i=0
x=k.a
w=x.d
v=w==null?j:w-x.e-i
x=k.d
u=C.f.B(x.a.a).length!==0&&i>0
w=new B.bC_()
t=y.w
s=A.aO(d,j,t).w
r=y.p
q=A.a([D.c7d],r)
q.push(A.f(k.a.c,j,j,j,j,C.L,j,j))
q=A.I(A.a([A.a1(A.v(q,C.G,C.h,C.k),1),C.a9],r),C.u,C.h,C.k,0,j)
p=A.a2(22)
o=A.aQ(C.x,1.5)
n=A.a([D.c8g,A.I(A.a([new B.ar9(A.cn(j,C.a8,!1,j,!0,C.y,j,A.cs(),k.e,j,j,j,j,j,2,D.aEz,C.a1,!0,j,!0,j,!1,j,C.aC,j,j,j,j,C.hj,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.ak,j,j,j,j,j,j,j,j,j,j,j,D.a9N,!0,C.dJ,j,C.b0,j,j,j,j),j),C.be,D.c7F],r),C.er,C.bS,C.k,0,C.aL)],r)
if(v!=null){m=v>=0
l=m?"Ainda tens "+B.cRP(v)+" no teto":"Passa o teto em "+B.cRP(-v)
n.push(A.f(l,j,j,j,j,A.aF(j,j,m?C.X:C.bU,j,j,j,j,j,j,j,j,13,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j))}if(k.x&&i<=0)n.push(D.c6U)
p=A.x(j,A.v(n,C.u,C.h,C.k),C.r,j,j,new A.Q(C.t,j,o,p,j,j,C.z),j,j,j,C.bu,j,j,j)
o=A.f("O QU\xca",j,j,j,j,C.aG,j,j)
n=A.a2(26)
m=k.x&&C.f.B(x.a.a).length===0?A.aQ(C.bU,1.5):j
n=A.a([p,C.a0,new A.P(C.e1,o,j),A.x(C.bk,A.cn(j,C.a8,!1,j,!0,C.y,j,A.cs(),x,j,j,j,j,j,2,D.aEc,C.a1,!0,j,!0,j,!1,j,C.aC,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,C.ak,j,j,j,j,j,j,j,j,j,j,j,C.e7,!0,C.ax,j,C.fL,j,j,j,j),C.r,j,j,new A.Q(C.an,j,m,n,j,j,C.z),j,52,j,C.f9,j,j,j)],r)
if(k.x&&C.f.B(x.a.a).length===0)n.push(D.bKf)
n.push(C.a0)
n.push(new U.a0b(k.r,new B.bBW(k),j))
n.push(C.a0)
n.push(new A.P(C.e1,A.f("ESTADO",j,j,j,j,C.aG,j,j),j))
x=A.a2(22)
p=k.w
o=!p
o=A.a([k.bfT("Por pagar","Fica em \xabPor pagar\xbb at\xe9 marcares como pago.",o,new B.bBX(k)),k.aq3("J\xe1 est\xe1 pago","Conta logo no \xabGasto\xbb.",p,new B.bBY(k),o)],r)
if(!k.w){p=k.f
if(p==null)w="Opcional"
else{p=A.p(w.$1(A.av(p)))
m=k.f
m.toString
m=A.p(w.$1(A.am(m)))
w=k.f
w.toString
w=p+"/"+m+"/"+A.ay(w)}o.push(A.bd(j,!0,j,A.d1(C.by,A.aE(A.I(A.a([D.ayS,A.f(w,j,j,j,j,C.c_,j,j),C.dG,C.i9],r),C.u,C.h,C.k,0,j),56,j),C.a1,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new B.bBZ(k,d),j,j,j,j,j,j,!1,C.aY),!1,j,j,j,!1,j,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,C.a4,j))}n.push(A.x(j,A.v(o,C.u,C.h,C.k),C.r,j,j,new A.Q(C.an,j,j,x,j,j,C.z),j,j,j,C.cI,j,j,j))
n.push(C.a0)
n.push(D.ccO)
x=A.dO(A.v(n,C.E,C.h,C.k),C.y,j,C.dD,j,C.au)
t=A.aO(d,C.b1,t).w
w=A.c7(u?C.x:C.x.c_(0.35),j,j,C.t,j,j,C.aa,j,j,C.eE)
return new A.P(new A.a_(0,0,0,s.f.d),A.v(A.a([new A.P(C.jG,q,j),new A.d3(1,C.b3,x,j),new A.P(new A.a_(20,16,20,20+t.r.d),A.aE(new A.aj(A.bB(A.f(u?"Guardar, "+B.cRP(i):"Guardar",j,j,j,j,j,j,j),k.gaPV(),w),j),52,j),j)],r),C.E,C.h,C.J),j)}}
B.W0.prototype={
b2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=e.F($.C0(),y.b).b
if(j==null)x=k
else{j=j.c
j=A.f1(new A.a6(j,new B.bHw(l),A.a7(j).i("a6<1>")))
x=j}if(x==null)x=l.e
j=e.F($.akF(),y.g).b
w=A.a7(j).i("a6<1>")
v=A.W(new A.a6(j,new B.bHx(l),w),w.i("A.E"))
C.e.ct(v,new B.bHy())
j=y.T
u=e.F(A.cw($.cm(),new B.bHz(),y.v,j),j)
t=B.d9R(l.e.c)
if(u==null)s=I.F2
else{j=e.F($.aTs().$1(u),y.k)
j=j.gv(j)
if(j==null)j=I.F2
j=J.dG(j,new B.bHA(t))
s=A.W(j,j.$ti.i("A.E"))}j=A.aO(d,k,y.w).w
w=A.f(x.a,k,k,k,k,A.az(d).ok.r,k,k)
r=A.a1(new B.agJ("Gasto",A.aJ(x.b,!1),k),1)
q=x.d
p=y.p
q=A.a([C.a9,C.a0,w,C.aD,A.I(A.a([r,C.af,A.a1(A.aK(new B.agJ("Teto, tocar para mudar",q===0?"Definir":A.aJ(q,!1),k),new B.bHB(d,e,x),k),1)],p),C.u,C.h,C.k,0,k)],p)
if(s.length!==0){w=A.a([C.br,A.f("Contratado na app",k,k,k,k,A.az(d).ok.w,k,k),C.M],p)
for(r=s.length,o=0;o<s.length;s.length===r||(0,A.J)(s),++o)w.push(new B.aAN(s[o],k))
C.e.p(q,w)}q.push(C.br)
q.push(A.f("Despesas",k,k,k,k,A.az(d).ok.w,k,k))
q.push(C.M)
w=v.length
if(w===0)q.push(D.bJy)
else for(o=0;o<v.length;v.length===w||(0,A.J)(v),++o){n=v[o]
r=A.f(n.c,k,k,k,k,C.hk,k,k)
m=n.r
m=m==null?k:A.f("At\xe9 "+C.f.aJ(C.j.j(A.av(m)),2,"0")+"/"+C.f.aJ(C.j.j(A.am(m)),2,"0")+"/"+A.ay(m),k,k,k,k,k,k,k)
q.push(A.j9(!1,C.Z,k,k,!0,k,k,k,!0,k,k,k,k,k,k,k,!1,k,k,k,k,k,m,k,r,k,A.I(A.a([A.f(A.aJ(n.f,!1),k,k,k,k,D.c53,k,k),C.ab,new Q.Cz(n.w,new B.bHC(e,n),k,$.ax,k,k,!1,k,k,k,k,!1,k,k,!1,k,R.IG,k)],p),C.u,C.h,C.J,0,k),k))}return A.bE(!0,new A.dS(new A.aM(0,1/0,0,j.a.b*0.8),A.cV(q,k,M.Cz,k,k,!1,!0),k),k,C.Z,!0)}}
B.agJ.prototype={
q(d){var x=null,w=A.a2(16)
return A.x(x,A.v(A.a([A.f(this.c,x,x,x,x,C.bi,x,x),C.ar,A.f(this.d,x,x,x,x,O.a9B,x,x)],y.p),C.G,C.h,C.k),C.r,x,x,new A.Q(C.an,x,x,w,x,x,C.z),x,x,x,C.cH,x,x,x)}}
B.azZ.prototype={
b2(d,e){var x,w=y.t,v=e.F(A.cw($.cm(),new B.bCZ(),y.v,w),w),u=e.F($.cVo(),y.o)
w=e.F($.ua(),y.l)
x=w.gv(w)
return A.hq(u,new B.bD_(this,new B.bD4(x==null?C.fb:x),v),new B.bD0(e),new B.bD1(),!1,!0,!1)}}
B.am8.prototype={
q(d){var x,w,v,u,t,s,r,q,p=null,o=$.ax,n=y.p,m=A.a([],n)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
t=$.f5
s=new A.b2(999,999)
r=new A.b5(o.c_(0.25),1,C.ae,-1)
q=A.aT(C.h4,o,p,p,13)
t=A.x(p,A.I(A.a([q,C.rD,new A.d3(1,C.b3,A.f(u,1,C.Y,p,p,new A.N(!0,o,p,p,p,p,14,C.dn,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p),p),A.aT(C.fx,o,p,p,16)],n),C.u,C.h,C.J,0,p),C.r,p,D.aeM,new A.Q(t,p,new A.dr(r,r,r,r),new A.cE(s,s,s,s),p,p,C.z),p,p,p,D.ato,p,p,p)
m.push(new A.jU(new A.pt(p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,"Contratado na app: "+u+". Abrir reservas",p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,C.a4,p,p,p,p),!1,!1,p,!1,!1,new A.i1(t,new B.aW5(d),p,p),p))}return A.e6(C.bj,m,C.r,C.bn,6,6)}}
B.a6m.prototype={
saHB(d){return},
saHA(d){return},
c8(d){return this.aU(C.c7,d,this.gc3())},
bX(d){var x=this.H$
if(x==null)return 0
return B.bou(x.aU(C.c7,d,x.gc3()),this.V)},
c7(d){var x,w=this
if(w.H$==null)return 0
if(!isFinite(d))d=w.aU(C.c7,1/0,w.gc3())
x=w.H$
return B.bou(x.aU(C.dw,d,x.gcV()),w.aA)},
c6(d){var x,w=this
if(w.H$==null)return 0
if(!isFinite(d))d=w.aU(C.c7,1/0,w.gc3())
x=w.H$
return B.bou(x.aU(C.cS,d,x.gcG()),w.aA)},
H2(d,e){var x=e.a>=e.b?null:B.bou(d.aU(C.c7,e.d,d.gc3()),this.V)
return e.FM(null,x)},
wf(d,e){var x=this.H$
return x==null?new A.ae(A.ah(0,d.a,d.b),A.ah(0,d.c,d.d)):e.$2(x,this.H2(x,d))},
dF(d){return this.wf(d,A.lh())},
eB(d,e){var x=this.H$
return x==null?null:x.ha(this.H2(x,d),e)},
ci(){this.fy=this.wf(y.f.a(A.ag.prototype.gaG.call(this)),A.u4())}}
B.ar9.prototype={
bl(d){var x=null,w=new B.a6m(x,x,x,new A.c6(),A.b7(y.j))
w.bk()
w.sbI(x)
return w},
bx(d,e){e.saHB(null)
e.saHA(null)}}
var z=a.updateTypes(["B(hX)","S(S)","S(S,hX)","u(hX,hX)","S(S,CU)","z9()","F<~>(c?)","F<~>()","MY(K)","B(CU)","F<lB>()","W0(K)","~(hX)","~()","B(n5)","B(rj)","hX(a5<c,@>)","D2()"])
B.cAx.prototype={
$1(d){return this.aCH(d)},
aCH(a1){var x=0,w=A.m(y.m),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$1=A.i(function(a2,a3){if(a2===1)return A.j(a3,w)
for(;;)switch(x){case 0:A.vp(a1)
u=y.t
t=a1.F(A.cw($.cm(),new B.cAt(),y.v,u),u)
u=J.a4(t)
if(u.gZ(t)){v=D.byr
x=1
break}s=A.a([],y.s)
for(r=u.gX(t);r.t();)s.push(r.gD(r).a)
r=$.O()
q=r.b
q===$&&A.b()
p=y.G
o=q.S("budgets").aj(0,"wedding_id, total").dw("wedding_id",s).b4(new B.cAu(),p)
n=r.b.S("budget_categories").aj(0,"wedding_id, amount").dw("wedding_id",s).b4(new B.cAv(),p)
m=r.b.S("expenses").aj(0,"wedding_id, amount, paid").dw("wedding_id",s).b4(new B.cAw(),p)
p=y.N
s=y.i
r=A.M(p,s)
d=q=y.P
a0=J
x=3
return A.d(o,$async$$1)
case 3:d,l=a0.bg(a3,q),k=A.t(l),l=new A.ai(l,l.gA(l),k.i("ai<U.E>")),k=k.i("U.E")
case 4:if(!l.t()){x=5
break}j=l.d
if(j==null)j=k.a(j)
i=J.a4(j)
r.k(0,A.Z(i.h(j,"wedding_id")),A.dk(i.h(j,"total")))
x=4
break
case 5:h=A.M(p,s)
d=J
x=6
return A.d(n,$async$$1)
case 6:l=d.bg(a3,q),k=A.t(l),l=new A.ai(l,l.gA(l),k.i("ai<U.E>")),k=k.i("U.E")
case 7:if(!l.t()){x=8
break}j=l.d
if(j==null)j=k.a(j)
i=J.a4(j)
g=A.Z(i.h(j,"wedding_id"))
f=h.h(0,g)
if(f==null)f=0
j=A.aD(i.h(j,"amount"))
if(j==null)j=null
h.k(0,g,f+(j==null?0:j))
x=7
break
case 8:e=A.M(p,s)
d=J
x=9
return A.d(m,$async$$1)
case 9:s=d.bg(a3,q),q=A.t(s),s=new A.ai(s,s.gA(s),q.i("ai<U.E>")),q=q.i("U.E")
case 10:if(!s.t()){x=11
break}p=s.d
if(p==null)p=q.a(p)
l=J.a4(p)
if(J.n(l.h(p,"paid"),!0)){x=10
break}g=A.Z(l.h(p,"wedding_id"))
k=e.h(0,g)
if(k==null)k=0
p=A.aD(l.h(p,"amount"))
if(p==null)p=null
e.k(0,g,k+(p==null?0:p))
x=10
break
case 11:s=A.a([],y.n)
for(u=u.gX(t);u.t();){q=u.gD(u)
p=q.a
l=r.h(0,p)
q=l==null?q.as:l
if(q==null)q=0
l=h.h(0,p)
if(l==null)l=0
k=e.h(0,p)
s.push(new A.aKp([p,l,q,k==null?0:k]))}v=s
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$1,w)},
$S:1210}
B.cAt.prototype={
$1(d){return d.c},
$S:139}
B.cAu.prototype={
$1(d){return d},
$S:40}
B.cAv.prototype={
$1(d){return d},
$S:40}
B.cAw.prototype={
$1(d){return d},
$S:40}
B.b0J.prototype={
$2(d,e){return d+e.a.b},
$S:z+4}
B.b2j.prototype={
$1(d){return d.w},
$S:z+0}
B.b2k.prototype={
$1(d){return!d.w},
$S:z+0}
B.b2g.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:36}
B.b2h.prototype={
$0(){return this.a.bV(0,this.b)},
$S:1}
B.b2i.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.bF_.prototype={
$0(){return this.a.y=!0},
$S:0}
B.bF0.prototype={
$0(){return this.a.y=!1},
$S:0}
B.bFh.prototype={
$0(){return this.a.gT().a0(0,$.C0().gaY(),y.x).Ya(0).ea(new B.bFg())},
$S:1}
B.bFg.prototype={
$1(d){},
$S:14}
B.bEW.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bEY.prototype={
$1(d){return A.BX(C.l.a7(d,0),A.b4("(\\d)(?=(\\d{3})+$)",!0,!1,!1),new B.bEZ(),null)+" \u20ac"},
$S:112}
B.bEZ.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:46}
B.bEX.prototype={
$1(d){var x,w=this,v=A.a([],y.s),u=w.a
if(u!=null)v.push(u)
u=w.b
x=u!=null
if(x&&u>0)v.push("teto de "+A.p(w.c.$1(u)))
v=C.e.a2(v,", ")
u=x&&u>0?u:null
return new B.MY(v,u,w.d,null)},
$S:z+8}
B.bF5.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:36}
B.bF6.prototype={
$1(d){return d.x!==C.dZ&&d.b===this.a},
$S:50}
B.bFf.prototype={
$2(d,e){return A.j1(d,this.a.jJ(e))},
$1(d){return this.$2(d,null)},
$S:1213}
B.bF7.prototype={
$2(d,e){return d+e.f},
$S:z+2}
B.bF8.prototype={
$1(d){var x=d.a
return x.b>0||x.d>0},
$S:z+9}
B.bF9.prototype={
$0(){return this.a.Hu(this.b.a)},
$S:0}
B.bFa.prototype={
$0(){var x=this.a
return x.n(new B.bF4(x))},
$S:0}
B.bF4.prototype={
$0(){return this.a.w=D.IE},
$S:0}
B.bFb.prototype={
$0(){var x=this.a
return x.n(new B.bF3(x))},
$S:0}
B.bF3.prototype={
$0(){return this.a.w=D.ab2},
$S:0}
B.bFc.prototype={
$0(){var x=this.a
return x.n(new B.bF2(x))},
$S:0}
B.bF2.prototype={
$0(){return this.a.w=D.ab1},
$S:0}
B.bFd.prototype={
$0(){var x=this.a
return x.n(new B.bF1(x))},
$S:0}
B.bF1.prototype={
$0(){var x=this.a
return x.x=!x.x},
$S:0}
B.bFe.prototype={
$0(){return B.BR(this.a.gT().a0(0,$.cm(),y.v).b.a)},
$S:z+10}
B.cwQ.prototype={
$1(d){var x=null,w=this.b
return new A.eW(A.f(this.a,x,x,x,x,x,x,x),A.cn(x,C.a8,!0,x,!0,C.y,x,A.cs(),w,x,x,x,x,x,2,D.aEN,C.a1,!0,x,!0,x,!1,x,C.aC,x,x,x,x,C.hj,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.ak,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.ax,x,C.b0,x,x,x,x),A.a([new A.aj(A.cM(C.cW,x,x,new B.cwO(d),x,x),x),new A.aj(A.bB(C.dt,new B.cwP(d,w),x),x)],y.p),x)},
$S:18}
B.cwO.prototype={
$0(){return A.al(this.a,!1).bv()},
$S:0}
B.cwP.prototype={
$0(){var x=A.al(this.a,!1),w=C.f.B(this.b.a.a)
w=A.bb(w," ","")
return x.an(A.eY(A.bb(w,",",".")))},
$S:0}
B.cx_.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bm(2100,1,1,0,0)
x=e.r
return w.bu(0,x==null?A.bm(2100,1,1,0,0):x)},
$S:z+3}
B.bHs.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:36}
B.bHu.prototype={
$0(){return A.bO(null,new B.bHv(this.a),!1,this.b,!0,!0,null,y.H)},
$S:0}
B.bHv.prototype={
$1(d){return new B.W0(this.a.e.a,null)},
$S:z+11}
B.bHt.prototype={
$0(){return B.ajk(this.b,this.c,this.a.e.a.a,0)},
$S:0}
B.bEl.prototype={
$0(){var x=this.a
A.al(x,!1).bv()
A.ab(x).ac("/bookings",null,y.X)},
$S:0}
B.bEk.prototype={
$3(d,e,f){return A.jL(A.aT(C.iN,this.a,null,null,null),C.t,!0)},
$S:85}
B.bRm.prototype={
$1(d){var x,w,v=null
this.a.a0(0,$.akF().gaY(),y.h).Nw(d.a)
x=this.b.P(y.q).f
w='"'+d.c
x.a4(A.c5(v,v,v,v,v,C.y,v,A.f(d.w?w+'" marcada como por pagar.':w+'" marcada como paga.',v,v,v,v,v,v,v),v,C.T,v,v,v,v,v,v,v,v,v,v))},
$S:z+12}
B.bRi.prototype={
$0(){var x=this
return A.rd(x.a,x.b,C.f.bC(x.c.a,x.d+5),null,null,null)},
$S:0}
B.bRj.prototype={
$0(){return A.ab(this.a).ac("/bookings",null,y.X)},
$S:0}
B.bRk.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bRl.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.bC2.prototype={
$0(){return this.a.n(new B.bC1())},
$S:0}
B.bC1.prototype={
$0(){},
$S:0}
B.bC3.prototype={
$0(){return this.a.n(new B.bC0())},
$S:0}
B.bC0.prototype={
$0(){},
$S:0}
B.bBQ.prototype={
$1(d){return A.p(d.h(0,1))+" "},
$S:46}
B.bBR.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bC_.prototype={
$1(d){return C.f.aJ(C.j.j(d),2,"0")},
$S:30}
B.bBW.prototype={
$1(d){var x=this.a
return x.n(new B.bBV(x,d))},
$S:100}
B.bBV.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.bBX.prototype={
$0(){var x=this.a
return x.n(new B.bBU(x))},
$S:0}
B.bBU.prototype={
$0(){return this.a.w=!1},
$S:0}
B.bBY.prototype={
$0(){var x=this.a
return x.n(new B.bBT(x))},
$S:0}
B.bBT.prototype={
$0(){return this.a.w=!0},
$S:0}
B.bBZ.prototype={
$0(){var x=0,w=A.m(y.H),v=this,u,t,s,r
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:t=new A.aa(Date.now(),0,!1)
s=v.a
r=s.f
if(r==null)r=t
x=2
return A.d(S.aSE(v.b,A.bm(A.ay(t)-1,1,1,0,0),r,A.bm(A.ay(t)+5,12,31,0,0),"Data do pagamento"),$async$$0)
case 2:u=e
if(u!=null&&s.c!=null)s.n(new B.bBS(s,u))
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:1}
B.bBS.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.bHw.prototype={
$1(d){return d.a===this.a.e.a},
$S:z+14}
B.bHx.prototype={
$1(d){return d.d==this.a.e.c},
$S:z+0}
B.bHy.prototype={
$2(d,e){var x,w=d.r
if(w==null)w=A.bm(2100,1,1,0,0)
x=e.r
return w.bu(0,x==null?A.bm(2100,1,1,0,0):x)},
$S:z+3}
B.bHz.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:36}
B.bHA.prototype={
$1(d){return C.e.u(this.a,d.a)},
$S:z+15}
B.bHB.prototype={
$0(){var x=this.c
return B.ajk(this.a,this.b,x.a,x.d)},
$S:0}
B.bHC.prototype={
$1(d){return this.a.a0(0,$.akF().gaY(),y.h).Nw(this.b.a)},
$S:147}
B.bCZ.prototype={
$1(d){return d.c},
$S:139}
B.bD4.prototype={
$2(d,e){return A.j1(d,this.a.jJ(e))},
$S:41}
B.bD1.prototype={
$0(){return D.bKi},
$S:88}
B.bD0.prototype={
$2(d,e){return A.IZ(A.a([new A.fW("Tentar outra vez",new B.bCS(this.a),!1,null)],y.p),C.eQ,"Verifica a liga\xe7\xe3o e tenta outra vez.","N\xe3o foi poss\xedvel carregar")},
$S:1214}
B.bCS.prototype={
$0(){return this.a.ai($.cVo())},
$S:0}
B.bD_.prototype={
$1(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="em todos os eventos",g=this.a,f=new B.bD2(g),e=new B.bD3(g,this.b),d=J.c9(a4),a0=d.d0(a4,0,new B.bCT()),a1=d.d0(a4,0,new B.bCU(f)),a2=d.d0(a4,0,new B.bCV(e)),a3=y.N
a3=A.M(a3,a3)
for(x=J.an(this.c);x.t();){w=x.gD(x)
v=w.a
u=w.d
t=u==null||u.length===0
w=w.c
s=C.f.Be(t?w:w+" & "+u)
a3.k(0,v,s.length===0?s:s[0].toUpperCase()+C.f.bC(s,1))}x=A.aJ(a1,!1)
w=a0>0
v=w?"de "+A.aJ(a0,!1):"gastos"
u=w?C.l.af(a1/a0,0,1):0
t=d.gA(a4)
r=d.gA(a4)===1?"evento":"eventos"
w=w?", "+C.l.aK(a1/a0*100)+"% dos tetos":""
x=A.uN(i,""+t+" "+r+w,"Todos os eventos",C.hF,u,v,x)
v=y.p
u=A.a([new A.Dh(A.a([new A.l_("Gasto",A.aJ(a1,!1),h,i),new A.l_("Por pagar",A.aJ(a2,!1),h,i)],y.Q),i)],v)
d=d.gA(a4)
w=A.a([],v)
for(t=A.dY(a4,0,y.A),r=J.an(t.a),q=t.b,t=new A.bI(r,q,A.t(t).i("bI<1>")),p=y.s;t.t();){o={}
n=t.c
n=n>=0?new A.Y(q+n,r.gD(r)):A.ak(A.bT())
o.a=null
m=n.b
o.a=m
l=A.a([],v)
if(n.a>0)l.push(C.i0)
n=a3.h(0,m.a[0])
n=A.f(n==null?"Evento":n,1,C.Y,i,i,C.a5,i,i)
k=o.a.a[2]
k=A.a([k>0?"Teto "+A.aJ(k,!1):"Sem teto"],p)
j=o.a.a
if(j[3]+e.$1(j[0])>0){j=o.a.a
k.push("por pagar "+A.aJ(j[3]+e.$1(j[0]),!1))}n=A.v(A.a([n,C.aR,A.f(C.e.a2(k,", "),i,i,i,i,C.L,i,i)],v),C.G,C.h,C.k)
k=o.a.a
l.push(new A.i1(A.x(i,A.I(A.a([new A.bH(1,C.at,n,i),C.af,A.f(A.aJ(k[1]+f.$1(k[0]),!1),i,i,i,i,C.a5,i,i),C.be,C.i9],v),C.u,C.h,C.k,0,i),C.r,C.as,C.cE,i,i,i,i,C.ch,i,i,i),new B.bCW(o,g),i,i))
C.e.p(w,l)}return A.v(A.a([x,new A.c_("N\xfameros",i,u,16,i),new A.c_("Por evento ("+d+")",i,w,16,i),D.aAd],v),C.E,C.h,C.k)},
$S:1215}
B.bD2.prototype={
$1(d){return J.dG(this.a.e,new B.bCQ(d)).d0(0,0,new B.bCR())},
$S:185}
B.bCQ.prototype={
$1(d){return d.b===this.a&&d.x!==C.dZ},
$S:50}
B.bCR.prototype={
$2(d,e){return d+e.w},
$S:452}
B.bD3.prototype={
$1(d){return J.dG(this.a.e,new B.bCX(d)).d0(0,0,new B.bCY(this.b))},
$S:185}
B.bCX.prototype={
$1(d){return d.b===this.a&&d.x!==C.dZ},
$S:50}
B.bCY.prototype={
$2(d,e){var x,w
if(e.y!=null){x=e.z
if(x==null)x=0
x=this.a.$2(x,e.w)}else x=0
if(e.at!=null){w=e.ax
if(w==null)w=0
w=this.a.$2(w,e.w)}else w=0
return d+x+w},
$S:452}
B.bCT.prototype={
$2(d,e){return d+e.a[2]},
$S:251}
B.bCU.prototype={
$2(d,e){var x=e.a
return d+x[1]+this.a.$1(x[0])},
$S:251}
B.bCV.prototype={
$2(d,e){var x=e.a
return d+x[3]+this.a.$1(x[0])},
$S:251}
B.bCW.prototype={
$0(){return this.b.f.$1(this.a.a.a[0])},
$S:0}
B.aW5.prototype={
$0(){return A.ab(this.a).ac("/bookings",null,y.X)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u,u=a._instance_1u
x(B,"dBa","cSE",16)
w(B,"dB9","diV",17)
v(B.D2.prototype,"git","cU",5)
var t
u(t=B.aap.prototype,"ganl","SC",6)
v(t,"gaOJ","P3",7)
v(B.aa4.prototype,"gaPV","aPW",13)
u(t=B.a6m.prototype,"gcO","c8",1)
u(t,"gc3","bX",1)
u(t,"gcV","c7",1)
u(t,"gcG","c6",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.br,[B.cAx,B.cAt,B.cAu,B.cAv,B.cAw,B.b2j,B.b2k,B.b2g,B.b2i,B.bFg,B.bEY,B.bEZ,B.bEX,B.bF5,B.bF6,B.bFf,B.bF8,B.cwQ,B.bHs,B.bHv,B.bEk,B.bRm,B.bBQ,B.bC_,B.bBW,B.bHw,B.bHx,B.bHz,B.bHA,B.bHC,B.bCZ,B.bD_,B.bD2,B.bCQ,B.bD3,B.bCX])
x(A.L,[B.CU,B.b0I,B.z9,B.Lx,B.a6A,B.azT])
x(A.cF,[B.b0J,B.bEW,B.bF7,B.cx_,B.bHy,B.bD4,B.bD0,B.bCR,B.bCY,B.bCT,B.bCU,B.bCV])
w(B.D2,A.fk)
x(A.bR,[B.b2h,B.bF_,B.bF0,B.bFh,B.bF9,B.bFa,B.bF4,B.bFb,B.bF3,B.bFc,B.bF2,B.bFd,B.bF1,B.bFe,B.cwO,B.cwP,B.bHu,B.bHt,B.bEl,B.bRi,B.bRj,B.bRk,B.bRl,B.bC2,B.bC1,B.bC3,B.bC0,B.bBR,B.bBV,B.bBX,B.bBU,B.bBY,B.bBT,B.bBZ,B.bBS,B.bHB,B.bD1,B.bCS,B.bCW,B.aW5])
w(B.aao,A.fe)
w(B.Cp,A.dE)
w(B.aap,A.du)
x(A.D,[B.aN9,B.aBc,B.aAN,B.Wo,B.agJ,B.am8])
x(A.eD,[B.aBd,B.aDR,B.W0,B.azZ])
w(B.MY,A.E)
w(B.aa4,A.X)
w(B.a6m,A.TV)
w(B.ar9,A.ce)})()
A.bz(b.typeUniverse,JSON.parse('{"D2":{"fk":["z9"]},"MY":{"E":[],"e":[]},"W0":{"E":[],"e":[]},"Cp":{"E":[],"e":[]},"aap":{"X":["Cp"]},"aN9":{"D":[],"e":[]},"aBc":{"D":[],"e":[]},"aBd":{"E":[],"e":[]},"aAN":{"D":[],"e":[]},"aDR":{"E":[],"e":[]},"Wo":{"D":[],"e":[]},"aa4":{"X":["MY"]},"agJ":{"D":[],"e":[]},"azZ":{"E":[],"e":[]},"am8":{"D":[],"e":[]},"a6m":{"af":[],"c8":["af"],"ag":[],"bv":[]},"ar9":{"ce":[],"bq":[],"e":[]}}'))
var y=(function rtii(){var x=A.z
return{l:x("aw<fi>"),k:x("aw<r<rj>>"),u:x("aw<r<fF>>"),o:x("aw<r<+eventId,spentByHand,total,unpaidByHand(c,S,S,S)>>"),y:x("aw<a5<c,r<c>>>"),f:x("aM"),x:x("yP"),b:x("un"),d:x("ro"),j:x("jN"),Z:x("mo"),v:x("eo"),_:x("hX"),h:x("D2"),g:x("z9"),D:x("q<CU>"),r:x("q<hX>"),Q:x("q<l_>"),F:x("q<ek>"),Y:x("q<a5<c,@>>"),n:x("q<+eventId,spentByHand,total,unpaidByHand(c,S,S,S)>"),E:x("q<a6A>"),c:x("q<Lx>"),s:x("q<c>"),p:x("q<e>"),R:x("r<fF>"),t:x("r<f0>"),G:x("r<a5<c,@>>"),m:x("r<+eventId,spentByHand,total,unpaidByHand(c,S,S,S)>"),P:x("a5<c,@>"),w:x("dJ"),A:x("+eventId,spentByHand,total,unpaidByHand(c,S,S,S)"),e:x("lB"),N:x("c"),B:x("azT"),q:x("dj"),i:x("S"),z:x("@"),S:x("u"),X:x("L?"),T:x("c?"),I:x("S?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aeM=new A.aM(0,1/0,32,1/0)
D.ato=new A.a_(8,5,6,5)
D.cgj=new A.C("Prazo",null,C.a5,null,null,null,null,null,null,null)
D.ayS=new A.bH(1,C.at,D.cgj,null)
D.by9=x([],y.r)
D.az9=new B.z9(!1,D.by9)
D.aAb=new A.fG("Os pagamentos que fazes por fora: \xabMarcar pago\xbb quando pagares.",10,null)
D.aAd=new A.fG("Toca num evento para ver os pagamentos e as categorias dele.",12,null)
D.aAv=new A.fG("Sem pagamentos nesta vista.",8,null)
D.aEc=new A.dv(null,null,null,null,null,null,null,null,null,null,"Ex.: vestido, convites, alian\xe7as",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aO,null,null,C.aO,C.aO,!0,null,null,null,null)
D.aEz=new A.dv(null,null,null,null,null,null,null,null,null,null,"0,00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,C.aO,null,null,C.aO,C.aO,!0,null,null,null,null)
D.aEN=new A.dv(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"\u20ac",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aGu=new A.dN("Pago",C.cL,null)
D.aGB=new A.dN("Por pagar",C.hD,null)
D.aGJ=new A.l4("Or\xe7amento","Todos os teus eventos",null)
D.aGP=new A.l4("Or\xe7amento",null,null)
D.bxn=x(["catering"],y.s)
D.byq=x([],y.D)
D.byr=x([],y.n)
D.byR=x(["flowers_decor"],y.s)
D.bAk=x(["music_dj","bands_musicians"],y.s)
D.bAS=x(["photography"],y.s)
D.bC3=x(["venue"],y.s)
D.aE2=new A.x1("Ainda n\xe3o h\xe1 despesas nesta categoria.",C.lI,null)
D.bJy=new A.P(C.fW,D.aE2,null)
D.c8E=new A.C("A despesa precisa de um t\xedtulo",null,C.kW,null,null,null,null,null,null,null)
D.bKf=new A.P(T.N9,D.c8E,null)
D.bKi=new A.P(P.uB,C.f_,null)
D.bX4=new A.vl(!1,6,!0,null)
D.c2V=new A.N(!0,C.x,null,null,null,null,14,C.dn,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c53=new A.N(!0,null,null,null,null,null,null,C.dn,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.a9N=new A.N(!0,C.x,null,null,null,null,40,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c6U=new A.C("Indica um valor v\xe1lido",null,C.kW,null,null,null,null,null,null,null)
D.c7d=new A.C("Nova despesa",null,C.b4,null,null,null,null,null,null,null)
D.c7F=new A.C("\u20ac",null,D.a9N,null,null,null,null,null,null,null)
D.c8g=new A.C("VALOR",null,C.aG,null,null,null,null,null,null,null)
D.ccO=new A.C("Fica s\xf3 no or\xe7amento: os pagamentos que juntas \xe0 m\xe3o fazem-se fora da app.",null,C.bM,null,null,null,null,null,null,null)
D.IE=new B.aao(0,"all")
D.ab1=new B.aao(1,"paid")
D.ab2=new B.aao(2,"pending")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dNO","cVo",()=>C.bG.$1$1(new B.cAx(),y.m))
x($,"dOB","akF",()=>A.mD(B.dB9(),null,!1,null,null,y.h,y.g))})()};
(a=>{a["VfNTib/EeFQWYgSmw+8OY3Rzwqs="]=a.current})($__dart_deferred_initializers__);