((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,L,M,F,N,G,O,I,H,C={Em:function Em(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},Lz:function Lz(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},cNP:function cNP(){},cNO:function cNO(){},
d9a(d){return B.e.hf(D.WO,new C.bnR(d),new C.bnS())},
cTS(d){var x=0,w=A.n(y.H)
var $async$cTS=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=2
return A.d(E.HU(A.R(["action","schedule","interval",d.c],y.N,y.A)),$async$cTS)
case 2:return A.l(null,w)}})
return A.m($async$cTS,w)},
tL:function tL(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
bnR:function bnR(d){this.a=d},
bnS:function bnS(){},
dxa(){return new C.Fi(null)},
dEl(d){var x
switch(d){case"weekly":x="\xe0s sextas-feiras"
break
case"monthly":x="no dia 1 de cada m\xeas"
break
default:x="todos os dias"
break}return x},
Fi:function Fi(d){this.a=d},
aLb:function aLb(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
cix:function cix(d,e){this.a=d
this.b=e},
civ:function civ(d){this.a=d},
ciw:function ciw(d){this.a=d},
ciy:function ciy(d){this.a=d},
ciz:function ciz(d){this.a=d},
ciu:function ciu(d){this.a=d},
ciF:function ciF(d){this.a=d},
ciB:function ciB(d){this.a=d},
ciE:function ciE(){},
ciD:function ciD(d){this.a=d},
ciA:function ciA(d){this.a=d},
ciC:function ciC(d){this.a=d},
cit:function cit(d){this.a=d},
cio:function cio(d,e){this.a=d
this.b=e},
cip:function cip(d,e){this.a=d
this.b=e},
ciq:function ciq(d){this.a=d},
cir:function cir(d){this.a=d},
cis:function cis(d,e){this.a=d
this.b=e},
rA:function rA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
HG:function HG(d,e){this.c=d
this.a=e},
aID:function aID(d){this.a=d},
c6o:function c6o(){},
aRD:function aRD(d){this.a=d},
cCe:function cCe(){},
ZF:function ZF(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aLG:function aLG(d,e,f){this.c=d
this.e=e
this.a=f},
ZB:function ZB(d,e,f){this.c=d
this.d=e
this.a=f},
XU:function XU(d,e,f){this.c=d
this.d=e
this.a=f},
P9:function P9(d,e){this.c=d
this.a=e},
aJY:function aJY(){this.d=$
this.c=this.a=null},
cbm:function cbm(d,e){this.a=d
this.b=e},
cbl:function cbl(d,e){this.a=d
this.b=e},
cbn:function cbn(d){this.a=d},
cbo:function cbo(d,e){this.a=d
this.b=e},
cHa:function cHa(){},
aKX:function aKX(d){this.a=d},
an1:function an1(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a_y(){var x=0,w=A.n(y.e),v,u,t,s,r,q,p,o,n,m
var $async$a_y=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(H.alg(),$async$a_y)
case 3:u=$.Q()
t=u.b
t===$&&A.b()
s=t.gbq().e.a
r=(s==null?null:s.r).a
x=4
return A.d(t.S("partner_profiles").aj(0,"business_name").W("id",r).cb(),$async$a_y)
case 4:q=e
t=q==null?null:J.i(q,"business_name")
p=H
o=J.cv(t==null?"Parceiro":t)
n="Lucros e clientes"
x=5
return A.d(u.b.S("bookings").aj(0,"*, events(partner_name_1, partner_name_2, location), proposals(title)").W("partner_id",r).cC(0,"event_date",!1),$async$a_y)
case 5:m=e
x=6
return A.d(u.b.S("payments").aj(0,"booking_id, type, status, amount, paid_at, due_at, provider").W("partner_id",r).Yq("booking_id","is",null).vz(0,"created_at"),$async$a_y)
case 6:v=p.d06(o,n,m,e,!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$a_y,w)}},D,P,Q,R,S,T,U,K,V
J=c[1]
A=c[0]
B=c[2]
E=c[125]
L=c[91]
M=c[355]
F=c[257]
N=c[357]
G=c[105]
O=c[178]
I=c[145]
H=c[133]
C=a.updateHolder(c[38],C)
D=c[354]
P=c[110]
Q=c[255]
R=c[356]
S=c[189]
T=c[200]
U=c[326]
K=c[147]
V=c[161]
C.Em.prototype={}
C.Lz.prototype={}
C.tL.prototype={
I(){return"PayoutMode."+this.b}}
C.Fi.prototype={
R(){return new C.aLb()}}
C.aLb.prototype={
En(d){return this.bmv(d)},
bmv(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$En=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:i=r.c
i.toString
x=3
return A.d(A.he(!0,new C.cix(r,d),i,y.y),$async$En)
case 3:if(f!==!0||r.c==null){x=1
break}r.p(new C.ciy(r))
u=5
x=8
return A.d(L.aW9(d.Q),$async$En)
case 8:q=f
if(r.c==null){s=[1]
x=6
break}r.gP().ak($.zl())
p=q.c
i=r.c
i.toString
n=A.aI(q.b/100,!0)
m=A.aI(q.b/100,!0)
l=p==null?"Chega em 1 a 3 dias \xfateis.":"Previsto at\xe9 "+B.f.aP(B.j.k(A.av(p)),2,"0")+"/"+B.f.aP(B.j.k(A.ap(p)),2,"0")+"."
k=d.y
if(k==null)k="\u2014"
k=A.a([new A.V(B.he,l),new A.V(F.kJ,"IBAN \u2022\u2022\u2022\u2022 "+k),D.bRy],y.O)
A.ae(i).ad("/pay/done",new P.a6p("","",n,"Levantamento pedido!",m+" a caminho do teu IBAN",k,"Ver pagamentos","/partner-payments","Voltar ao in\xedcio","/partner-home"),y.X)
s.push(7)
x=6
break
case 5:u=4
h=t.pop()
i=A.a9(h)
if(i instanceof E.x6){o=i
i=r.c
if(i!=null)i.O(y.q).f.a3(A.c7(null,null,null,null,null,B.x,null,A.h(G.aVA(o.a),null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))}else{i=r.c
if(i!=null)i.O(y.q).f.a3(D.bZq)}s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.p(new C.ciz(r))
x=s.pop()
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$En,w)},
K7(d){return this.bd2(d)},
bd2(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$K7=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=C.d9a(d.ax)
n=s.c
n.toString
x=3
return A.d(A.bO(null,new C.ciu(o),!1,n,!0,!1,null,y.T),$async$K7)
case 3:r=f
if(r==null||r===o||s.c==null){x=1
break}u=5
x=8
return A.d(C.cTS(r),$async$K7)
case 8:s.gP().ak($.zl())
n=s.c
if(n!=null)n.O(y.q).f.a3(A.c7(null,null,null,null,null,B.x,null,A.h("Levantamentos: "+r.d.toLowerCase(),null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))
u=2
x=7
break
case 5:u=4
m=t.pop()
n=A.a9(m)
if(n instanceof E.x6){q=n
n=s.c
if(n!=null)n.O(y.q).f.a3(A.c7(null,null,null,null,null,B.x,null,A.h(G.aVA(q.a),null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))}else{n=s.c
if(n!=null)n.O(y.q).f.a3(S.HW)}x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$K7,w)},
t(d){var x=this,w=null,v=x.gP().F($.zl(),y.I),u=$.ay,t=D.arP.C(0,new A.a_(0,A.aP(d,B.b2,y.w).w.r.b,0,0)),s=y.p
return A.cO(w,B.bv,A.bF(!0,A.FY(A.d7(A.a([new A.O(T.NF,A.J(A.a([new V.Up(new C.ciB(d),w)],s),B.u,B.h,B.k,0,w),w),D.bKf,new A.O(B.bx,A.hU(v,new C.ciC(x),new C.ciD(x),new C.ciE(),!1,!0,!1),w),D.bKS],s),w,t,w,!1,!1),u,new C.ciF(x)),w,B.Y,!1),!0,w)},
b8y(d){var x,w=null,v=A.a5(22)
v=A.y(w,D.apb,B.r,w,w,new A.S(B.t,w,A.b_(B.bg,1),v,w,w,B.z),w,w,w,B.bs,w,w,w)
x=d.a?"Continuar ativa\xe7\xe3o":"Ativar pagamentos"
return A.w(A.a([v,D.bUF,D.cpn,B.ad,D.cpc,B.ad,D.cpf,B.bn,new C.aLG(x,new C.cit(this),w)],y.p),B.E,B.h,B.k)},
aRn(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="A pedir\u2026",j=d.d,i=j&&d.Q>0&&!m.w,h=A.a5(22),g=A.a5(999)
g=A.y(l,A.h(d.c&&j?"Pagamentos ativos":"Em verifica\xe7\xe3o",l,l,l,l,B.ju,l,l),B.r,l,l,new A.S(B.dt,l,l,g,l,l,B.z),l,l,l,B.dP,l,l,l)
x=d.Q
w=x/100
v=A.h(A.aI(w,!0),l,l,l,l,B.pb,l,l)
u=A.a([],y.s)
t=d.as
if(t>0)u.push("A chegar "+A.aI(t/100,!0)+".")
t=d.ax
s=t==="manual"
r=!s
if(r&&d.y!=null)u.push("Vai sozinho para a conta terminada em "+A.p(d.y)+" "+C.dEl(t)+".")
if(s&&d.y!=null)u.push("Levantas para a conta terminada em "+A.p(d.y)+".")
q=y.p
u=A.a([g,B.ad,D.cd_,B.aD,v,B.M,A.h(B.e.a2(u," "),l,l,l,l,B.hv,l,l)],q)
if(r&&j&&x>0){g=m.w?k:"Levantar j\xe1 "+A.aI(w,!0)
B.e.n(u,A.a([B.aC,new K.tH(g,i?new C.cio(m,d):l,!0,!1,l)],q))}if(s){if(m.w)j=k
else if(!j)j="Levantamentos por ativar"
else j=x>0?"Levantar "+A.aI(w,!0):"Sem saldo para levantar"
B.e.n(u,A.a([B.aC,new K.tH(j,i?new C.cip(m,d):l,!1,!1,l)],q))}j=A.a([A.y(l,A.w(u,B.G,B.h,B.k),B.r,l,l,new A.S(B.t,l,l,h,l,l,B.z),l,l,l,B.bs,l,l,l),D.cod],q)
if(d.gG4())B.e.n(j,A.a([B.V,new C.an1("A Stripe precisa de mais dados para n\xe3o parar os pagamentos.","Completar",new C.ciq(m),B.ei,l)],q))
j.push(D.bUz)
j.push(D.bUC)
h=y.S
g=A.a([],h)
x=d.at
w=x.length
if(w===0)g.push(D.coF)
else for(p=0;p<x.length;x.length===w||(0,A.H)(x),++p){o=x[p]
v=A.aI(o.b/100,!0)
n=o.d
if(n==null)n=o.c
u=n==null?"":B.f.aP(B.j.k(A.av(n)),2,"0")+"/"+B.f.aP(B.j.k(A.ap(n)),2,"0")+"/"+A.aA(n)
g.push(new C.rA(v,u,o.gPz(),l))}j.push(new A.bU("Levantamentos",l,A.a([new C.HG(g,l)],q),16,l))
g=d.y
if(g==null)g=d.gG4()?"Em falta":""
else g="terminado em "+g
j.push(new A.bU("Conta",l,A.a([new C.HG(A.a([new C.rA("Dados e IBAN",l,g,new C.cir(m)),new C.rA("Modo de levantamento",l,C.d9a(t).d,new C.cis(m,d))],h),l)],q),16,l))
return A.w(j,B.E,B.h,B.k)}}
C.rA.prototype={}
C.HG.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o=null,n=y.p,m=A.a([],n)
for(x=this.c,w=A.db(x,0,y.z),v=J.ak(w.a),u=w.b,w=new A.bh(v,u,A.u(w).i("bh<1>"));w.q();){t=w.c
t=t>=0?new A.V(u+t,v.gD(v)):A.ag(A.bI())
s=t.b
r=s.d
t=t.a<x.length-1?M.py:o
q=A.a([A.h(s.a,o,o,o,o,B.a5,o,o)],n)
p=s.b
if(p!=null&&p.length!==0)q.push(A.h(p,o,o,o,o,B.iC,o,o))
q=A.a([new A.bC(1,B.an,A.w(q,B.G,B.bI,B.k),o)],n)
p=s.c
if(p!=null&&p.length!==0)q.push(A.h(p,o,o,o,o,B.le,o,o))
if(r!=null)B.e.n(q,A.a([B.b5,B.im],n))
m.push(A.d4(B.bD,A.y(o,A.J(q,B.u,B.h,B.k,0,o),B.r,o,B.cQ,t,o,o,o,o,o,o,o),B.a1,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,r,o,o,o,o,o,o,!1,B.b1))}return A.y(o,A.w(m,B.u,B.h,B.k),B.r,o,o,o,o,o,o,B.Y,o,o,o)}}
C.aID.prototype={
b8(d,e){var x,w,v,u,t,s,r=null,q=e.F($.cWC(),y.Q),p=q.gv(q)
q=p==null
x=q?r:p.a
if(x==null)x=D.bzp
w=new C.c6o()
if(x.length===0){q=q?r:p.e
return new C.HG(A.a([(q==null?0:q)>0.009?new C.rA("Pago, por libertar",r,A.aI(p.e,!1),r):D.coG],y.S),r)}q=A.a([],y.S)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.H)(x),++u){t=x[u]
if(t.b){s=t.d
s=s==null?"Sinal, liberta em 48 h":"Sinal, liberta a "+A.p(w.$1(s.cW()))}else{s=t.d
s=s==null?"Resto, 3 dias depois do evento":"Resto, liberta a "+A.p(w.$1(s.cW()))}q.push(new C.rA(t.a,s,A.aI(t.c,!0),r))}return new C.HG(q,r)}}
C.aRD.prototype={
b8(d,e){var x,w,v=null,u=e.F($.cWC(),y.Q),t=u.gv(u)
u=e.F($.d3J(),y.l)
x=u.gv(u)
if(x==null)x=B.eX
u=t==null
w=u?v:t.c
w=A.aI(w==null?0:w,!1)
u=u?v:t.d
u=A.a([new C.rA("Sinais por pagar","Os clientes ainda n\xe3o pagaram",w,v),new C.rA("Restante por cobrar","Pago at\xe9 30 dias antes do evento",A.aI(u==null?0:u,!1),v)],y.S)
return A.w(A.a([new C.HG(u,v),B.M,A.h("O sinal \xe9 libertado 48 h depois de o cliente o pagar; o restante, 3 dias depois do evento."+(x.a.length===0&&x.b<=0?"":" Valores antes da taxa da \xc0 Nossa! ("+x.Mt(new C.cCe())+" do valor da reserva, IVA inclu\xeddo), descontada nessa altura."),v,v,v,v,B.hv,v,v)],y.p),B.E,B.h,B.k)}}
C.ZF.prototype={
t(d){var x=this,w=null,v=I.cVL(w,22,1),u=y.p
return A.y(w,A.J(A.a([A.a9O(x.d,B.W0[B.j.aD(x.c,4)]),B.af,A.Z(A.w(A.a([A.h(x.e,w,w,w,w,B.dT,w,w),B.aN,A.h(x.f,w,w,w,w,B.a9U,w,w)],u),B.G,B.h,B.k),1)],u),B.u,B.h,B.k,0,w),B.r,w,w,v,w,w,w,B.d2,w,w,w)}}
C.aLG.prototype={
t(d){var x=null,w=A.cc(B.a2,B.y.cc(0.35),B.t,B.t,x,x,B.ag,x,x,B.p7),v=A.a([],y.p)
v.push(new A.d0(1,B.b6,A.h(this.c,1,B.R,x,x,x,x,x),x))
return A.aB(new A.an(A.bD(A.J(v,B.u,B.h,B.I,0,x),this.e,w),x),54,x)}}
C.ZB.prototype={
t(d){var x=null
return A.J(A.a([A.aX(this.c,$.ay,x,x,18),B.ae,A.Z(A.h(this.d,x,x,x,x,B.Iw,x,x),1)],y.p),B.u,B.h,B.k,0,x)}}
C.XU.prototype={
t(d){var x=null,w=I.cVL(x,22,1)
return A.y(x,A.w(A.a([A.h(this.c,x,x,x,x,B.mG,B.a4,x),new A.an(A.cU(B.td,x,x,this.d,x,x),x)],y.p),B.u,B.h,B.k),B.r,x,x,w,x,x,x,B.bs,x,x,x)}}
C.P9.prototype={
R(){return new C.aJY()}}
C.aJY.prototype={
gbhp(){var x=this.d
return x===$?this.d=this.a.c:x},
t(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.p,k=A.a([],l)
for(x=0;x<4;++x){w=D.WO[x]
v=n.d
if(v===$){v=n.d=n.a.c
u=v}else u=v
t=v===w?$.ay:m
s=u===w?2:1
r=new A.b7(18,18)
if(t==null)t=m
else{q=new A.ba(t,s,B.ah,-1)
t=new A.dB(q,q,q,q)}s=w===D.a28?D.aBT:B.E5
s=A.aX(s,$.ay,m,m,m)
p=A.w(A.a([A.h(w.d,m,m,m,m,B.dT,m,m),A.h(w.e,m,m,m,m,B.bp,m,m)],l),B.G,B.h,B.k)
v=n.d
if(v===$){v=n.d=n.a.c
u=v}else u=v
o=v===w?B.fJ:R.P_
B.e.n(k,A.a([A.d4(m,A.eZ(m,A.J(A.a([s,B.af,new A.bC(1,B.an,p,m),A.aX(o,u===w?$.ay:B.c8,m,m,m)],l),B.u,B.h,B.k,0,m),m,B.aJ,new A.S(B.t,m,t,new A.cA(r,r,r,r),B.cK,m,B.z),B.cm,m,m,m,B.eE,m),B.a1,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.cbm(n,w),m,m,m,m,m,m,!1,B.b1),B.M],l))}return new A.f2(D.ceF,A.w(k,B.u,B.h,B.I),A.a([new A.an(A.cU(B.cY,m,m,new C.cbn(d),m,m),m),new A.an(A.bD(B.dF,new C.cbo(n,d),m),m)],l),m)}}
C.aKX.prototype={
b8(d,e){var x=null,w=e.F($.dnC(),y.Z),v=w.gv(w)
if(v==null)v=0
if(v<=0.004)return B.a9
return new A.O(B.iX,A.qi(A.h("Taxas de servi\xe7o de reservas que cancelaste: "+A.aI(v,!0)+". S\xe3o descontadas nos pr\xf3ximos pagamentos.",x,x,x,x,B.a9N,x,x),B.t,B.eE,14,B.ei),x)}}
C.an1.prototype={
t(d){var x=this,w=null,v=x.f,u=A.Z(A.h(x.c,2,B.R,w,w,B.dE,w,w),1),t=A.a5(16)
return A.d4(B.bD,A.qi(A.J(A.a([new O.QV(v,w),B.ae,u,B.ae,A.y(B.H,A.h(x.d,w,w,w,w,B.lf,w,w),B.r,w,w,new A.S(B.a2,w,w,t,w,w,B.z),w,32,w,B.cw,w,w,w)],y.p),B.u,B.h,B.k,0,w),B.t,B.Nq,14,v),B.a1,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,x.e,w,w,w,w,w,w,!1,B.b1)}}
var z=a.updateTypes(["D<Lz>(at)","v(Em,Em)","C(tL)","tL()","P9(M)","XU(N,ce)","e(mN)","D<lU>()"])
C.cNP.prototype={
$1(d){return this.aGj(d)},
aGj(b6){var x=0,w=A.n(y.L),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$$1=A.j(function(b7,b8){if(b7===1){t.push(b8)
x=u}for(;;)switch(x){case 0:b1=A.CD(b6)
b2=null
b3=!0
u=4
s=$.Q().b
s===$&&A.b()
x=7
return A.d(s.S("bookings").aj(0,"total_amount, status, event_date, profiles!bookings_couple_id_fkey(full_name), events(partner_name_1, partner_name_2), payments(type, status, amount, released_at, paid_at)").W("partner_id",b1).dt("status",["awaiting_deposit","confirmed","completed"]),$async$$1)
case 7:b2=b8
u=2
x=6
break
case 4:u=3
b4=t.pop()
x=A.a9(b4) instanceof A.cQ?8:10
break
case 8:b3=!1
u=12
s=$.Q().b
s===$&&A.b()
x=15
return A.d(s.S("bookings").aj(0,"total_amount, status, payments(type, status, amount, released_at)").W("partner_id",b1).dt("status",["awaiting_deposit","confirmed","completed"]),$async$$1)
case 15:b2=b8
u=3
x=14
break
case 12:u=11
b5=t.pop()
x=A.a9(b5) instanceof A.cQ?16:18
break
case 16:s=$.Q().b
s===$&&A.b()
x=19
return A.d(s.S("bookings").aj(0,"total_amount, status, payments(type, status, amount)").W("partner_id",b1).dt("status",["awaiting_deposit","confirmed","completed"]),$async$$1)
case 19:b2=b8
x=17
break
case 18:throw b5
case 17:x=14
break
case 11:x=3
break
case 14:x=9
break
case 10:throw b4
case 9:x=6
break
case 3:x=2
break
case 6:q=A.a([],y.b)
for(s=y.a,p=J.bc(b2,s),o=A.u(p),p=new A.af(p,p.gA(p),o.i("af<U.E>")),n=y.h,m=y.g,o=o.i("U.E"),l=0,k=0,j=0,i=0;p.q();){h=p.d
if(h==null)h=o.a(h)
g=J.a6(h)
f=A.dq(g.h(h,"total_amount"))
e=m.a(g.h(h,"payments"))
e=J.bc(e==null?B.ai:e,s)
d=A.u(e)
e=new A.af(e,e.gA(e),d.i("af<U.E>"))
d=d.i("U.E")
a0=0
a1=0
while(e.q()){a2=e.d
if(a2==null)a2=d.a(a2)
a3=J.a6(a2)
a4=A.dq(a3.h(a2,"amount"))
if(J.o(a3.h(a2,"status"),"paid"))a0+=a4
if(J.o(a3.h(a2,"status"),"paid")&&a3.av(a2,"released_at")&&a3.h(a2,"released_at")==null){i+=a4
if(b3){a5=J.o(a3.h(a2,"type"),"deposit")
a6=A.x(a3.h(a2,"paid_at"))
a7=A.cM(a6==null?"":a6)
a6=A.x(g.h(h,"event_date"))
a8=A.cM(a6==null?"":a6)
a6=A.d0a(n.a(g.h(h,"events")),n.a(g.h(h,"profiles")))
if(a5)a9=a7==null?null:a7.dL(1728e8)
else a9=a8==null?null:a8.dL(2592e8)
q.push(new C.Em(a6,a5,a4,a9))}}if(J.o(a3.h(a2,"status"),"pending")&&J.o(a3.h(a2,"type"),"deposit"))a1+=a4}l+=a0
k+=a1
b0=f-a0-a1
if(b0>0.009)j+=b0}B.e.cj(q,new C.cNO())
v=new C.Lz(q,k,j,i)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$1,w)},
$S:z+0}
C.cNO.prototype={
$2(d,e){var x,w=d.d
if(w==null)w=A.bp(9999,1,1)
x=e.d
return w.by(0,x==null?A.bp(9999,1,1):x)},
$S:z+1}
C.bnR.prototype={
$1(d){return d.c===this.a},
$S:z+2}
C.bnS.prototype={
$0(){return D.a29},
$S:z+3}
C.cix.prototype={
$1(d){var x,w=null,v=this.b,u=A.h(A.aI(v.Q/100,!0),w,w,w,w,D.c43,w,w)
v=v.y
if(v==null)v="\u2014"
x=y.p
return new A.f2(D.cdL,A.w(A.a([u,B.V,new C.ZB(F.kJ,"Para o IBAN \u2022\u2022\u2022\u2022 "+v,w),B.M,D.coV,B.M,D.coU],x),B.E,B.h,B.I),A.a([new A.an(A.cU(B.cY,w,w,new C.civ(d),w,w),w),new A.an(A.bD(D.ce1,new C.ciw(d),w),w)],x),w)},
$S:19}
C.civ.prototype={
$0(){return A.ao(this.a,!1).ao(!1)},
$S:0}
C.ciw.prototype={
$0(){return A.ao(this.a,!1).ao(!0)},
$S:0}
C.ciy.prototype={
$0(){return this.a.w=!0},
$S:0}
C.ciz.prototype={
$0(){return this.a.w=!1},
$S:0}
C.ciu.prototype={
$1(d){return new C.P9(this.a,null)},
$S:z+4}
C.ciF.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.a.gP()
t=$.zl()
u.ak(t)
u.ak($.cWC())
x=2
return A.d(u.a_(0,t.gdH(),y.P),$async$$0)
case 2:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.ciB.prototype={
$0(){var x=this.a,w=A.ae(x).c
w===$&&A.b()
return w.hu()?A.ae(x).ao(null):A.ae(x).bQ(0,"/partner-home",null)},
$S:0}
C.ciE.prototype={
$0(){return new A.O(new A.a_(40,40,40,40),B.a8E,null)},
$S:83}
C.ciD.prototype={
$2(d,e){var x=d instanceof E.x6?G.aVA(d.a):"N\xe3o foi poss\xedvel carregar os pagamentos."
return new C.XU(x,new C.ciA(this.a),null)},
$S:z+5}
C.ciA.prototype={
$0(){return this.a.gP().ak($.zl())},
$S:0}
C.ciC.prototype={
$1(d){var x=d.a&&d.b,w=this.a
return x?w.aRn(d):w.b8y(d)},
$S:z+6}
C.cit.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ad("/partner-payments/setup",null,y.X)},
$S:0}
C.cio.prototype={
$0(){return this.a.En(this.b)},
$S:0}
C.cip.prototype={
$0(){return this.a.En(this.b)},
$S:0}
C.ciq.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ad("/partner-payments/setup",null,y.X)},
$S:0}
C.cir.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ad("/partner-payments/setup",null,y.X)},
$S:0}
C.cis.prototype={
$0(){return this.a.K7(this.b)},
$S:0}
C.c6o.prototype={
$1(d){return B.f.aP(B.j.k(A.av(d)),2,"0")+"/"+B.f.aP(B.j.k(A.ap(d)),2,"0")},
$S:130}
C.cCe.prototype={
$1(d){return A.aI(d,!1)},
$S:160}
C.cbm.prototype={
$0(){var x=this.a
return x.p(new C.cbl(x,this.b))},
$S:0}
C.cbl.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cbn.prototype={
$0(){return A.ao(this.a,!1).bu()},
$S:0}
C.cbo.prototype={
$0(){return A.ao(this.b,!1).ao(this.a.gbhp())},
$S:0}
C.cHa.prototype={
$1(d){return this.aEY(d)},
aEY(d){var x=0,w=A.n(y.i),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.S("partner_charges").aj(0,"amount, settled_amount"),$async$$1)
case 7:s=f
r=0
for(p=J.ak(s);p.q();){q=p.gD(p)
o=r
n=A.aC(J.i(q,"amount"))
if(n==null)n=0
m=A.aC(J.i(q,"settled_amount"))
r=o+(n-(m==null?0:m))}p=r
v=p
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=0
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$1,w)},
$S:180};(function installTearOffs(){var x=a._static_0
x(C,"dMx","a_y",7)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.N,[C.Em,C.Lz,C.rA])
x(A.bx,[C.cNP,C.bnR,C.cix,C.ciu,C.ciC,C.c6o,C.cCe,C.cHa])
x(A.cG,[C.cNO,C.ciD])
w(C.tL,A.fj)
x(A.bS,[C.bnS,C.civ,C.ciw,C.ciy,C.ciz,C.ciF,C.ciB,C.ciE,C.ciA,C.cit,C.cio,C.cip,C.ciq,C.cir,C.cis,C.cbm,C.cbl,C.cbn,C.cbo])
w(C.Fi,A.dF)
w(C.aLb,A.dC)
x(A.G,[C.HG,C.ZF,C.aLG,C.ZB,C.XU,C.an1])
x(A.eT,[C.aID,C.aRD,C.aKX])
w(C.P9,A.I)
w(C.aJY,A.a2)})()
A.bH(b.typeUniverse,JSON.parse('{"XU":{"G":[],"e":[],"f":[]},"P9":{"I":[],"e":[],"f":[]},"Fi":{"I":[],"e":[],"f":[]},"aLb":{"a2":["Fi"]},"HG":{"G":[],"e":[],"f":[]},"aID":{"I":[],"e":[],"f":[]},"aRD":{"I":[],"e":[],"f":[]},"ZF":{"G":[],"e":[],"f":[]},"aLG":{"G":[],"e":[],"f":[]},"ZB":{"G":[],"e":[],"f":[]},"aJY":{"a2":["P9"]},"aKX":{"I":[],"e":[],"f":[]},"an1":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{I:x("ax<mN>"),l:x("ax<fm>"),Q:x("ax<Lz>"),Z:x("ax<T>"),P:x("D<mN>"),b:x("r<Em>"),O:x("r<+(b3,c)>"),s:x("r<c>"),p:x("r<e>"),S:x("r<rA>"),a:x("a4<c,@>"),w:x("dQ"),L:x("Lz"),T:x("tL"),e:x("lU"),N:x("c"),z:x("rA"),q:x("dk"),y:x("C"),i:x("T"),A:x("@"),g:x("t<@>?"),h:x("a4<c,@>?"),X:x("N?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cfI=new A.F("Recebe pagamentos na app",null,B.jw,null,null,null,null,null,null,null)
D.cdG=new A.F("Os clientes pagam dentro da \xc0 Nossa! e o dinheiro vai para a tua conta.",null,N.Iy,null,null,null,null,null,null,null)
D.bvu=x([D.cfI,B.aD,D.cdG],y.p)
D.apb=new A.i5(B.aw,B.h,B.k,B.G,null,B.c6,null,0,D.bvu,null)
D.arP=new A.a_(0,8,0,40)
D.aBT=new A.b3(57389,"HeroiconsSolid",null,!1)
D.bzp=x([],y.b)
D.a28=new C.tL("manual","Manual","Levantas quando quiseres, com o bot\xe3o Levantar",0,"manual")
D.a29=new C.tL("daily","Autom\xe1tico, di\xe1rio","A Stripe envia o saldo dispon\xedvel todos os dias",1,"daily")
D.bMp=new C.tL("weekly","Autom\xe1tico, semanal","Todas as sextas-feiras",2,"weekly")
D.bMo=new C.tL("monthly","Autom\xe1tico, mensal","No dia 1 de cada m\xeas",3,"monthly")
D.WO=x([D.a28,D.a29,D.bMp,D.bMo],A.B("r<tL>"))
D.aHy=new A.lf("Pagamentos","O que recebeste e o que est\xe1 para chegar.",null)
D.bKf=new A.O(B.ap,D.aHy,null)
D.azT=new H.DV("Lucros e clientes",!0,C.dMx(),null)
D.bCj=x([D.azT],y.p)
D.bUy=new A.bU("Exportar",null,D.bCj,16,null)
D.bKS=new A.O(B.bx,D.bUy,null)
D.bRy=new A.V(B.fK,"Acompanha o estado em Pagamentos \u203a Levantamentos.")
D.cn0=new C.aID(null)
D.bxG=x([D.cn0],y.p)
D.bUz=new A.bU("A caminho",null,D.bxG,16,null)
D.cpC=new C.aRD(null)
D.bxH=x([D.cpC],y.p)
D.bUC=new A.bU("Por cobrar",null,D.bxH,16,null)
D.bUF=new A.MW("Como funciona",null,null)
D.cdE=new A.F("N\xe3o foi poss\xedvel levantar. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.bZq=new A.bK(D.cdE,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c43=new A.P(!0,B.y,null,null,null,null,36,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cd_=new A.F("Dispon\xedvel para receber",null,B.iC,null,null,null,null,null,null,null)
D.cdL=new A.F("Levantar saldo",null,null,null,null,null,null,null,null,null)
D.ce1=new A.F("Levantar",null,null,null,null,null,null,null,null,null)
D.ceF=new A.F("Modo de levantamento",null,null,null,null,null,null,null,null,null)
D.cod=new C.aKX(null)
D.coF=new C.rA("Ainda n\xe3o fizeste nenhum levantamento.",null,null,null)
D.coG=new C.rA("Nada a caminho","Os pagamentos aparecem aqui quando os clientes pagam.",null,null)
D.coU=new C.ZB(Q.E6,"Sem custos de levantamento",null)
D.coV=new C.ZB(B.fK,"Chega em 1 a 3 dias \xfateis",null)
D.cpc=new C.ZF(1,B.eY,"Os clientes pagam na app","O sinal e o restante entram no teu saldo, j\xe1 sem a taxa de servi\xe7o.",null)
D.cpf=new C.ZF(2,F.kJ,"Levantas para o IBAN","Um toque em Levantar e o dinheiro chega em 1 a 3 dias \xfateis.",null)
D.cpn=new C.ZF(0,U.OQ,"Confirma os teus dados","Identidade, morada e IBAN \u2014 pedidos pela Stripe, cerca de 5 minutos.",null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e13","cWC",()=>A.et(new C.cNP(),null,!1,null,null,y.L))
x($,"dYY","dnC",()=>B.bw.$1$1(new C.cHa(),y.i))})()};
(a=>{a["nYPw9zMmyu4c5hCXzjIPR8Mp2Bs="]=a.current})($__dart_deferred_initializers__);