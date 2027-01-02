((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,L,M,F,N,G,O,I,H,C={En:function En(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},LA:function LA(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},cOa:function cOa(){},cO9:function cO9(){},
d9y(d){return B.e.hf(D.WV,new C.bnT(d),new C.bnU())},
cUd(d){var x=0,w=A.n(y.H)
var $async$cUd=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=2
return A.d(E.HV(A.R(["action","schedule","interval",d.c],y.N,y.A)),$async$cUd)
case 2:return A.l(null,w)}})
return A.m($async$cUd,w)},
tL:function tL(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
bnT:function bnT(d){this.a=d},
bnU:function bnU(){},
dxy(){return new C.Fj(null)},
dEJ(d){var x
switch(d){case"weekly":x="\xe0s sextas-feiras"
break
case"monthly":x="no dia 1 de cada m\xeas"
break
default:x="todos os dias"
break}return x},
Fj:function Fj(d){this.a=d},
aLd:function aLd(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
ciR:function ciR(d,e){this.a=d
this.b=e},
ciP:function ciP(d){this.a=d},
ciQ:function ciQ(d){this.a=d},
ciS:function ciS(d){this.a=d},
ciT:function ciT(d){this.a=d},
ciO:function ciO(d){this.a=d},
ciZ:function ciZ(d){this.a=d},
ciV:function ciV(d){this.a=d},
ciY:function ciY(){},
ciX:function ciX(d){this.a=d},
ciU:function ciU(d){this.a=d},
ciW:function ciW(d){this.a=d},
ciN:function ciN(d){this.a=d},
ciI:function ciI(d,e){this.a=d
this.b=e},
ciJ:function ciJ(d,e){this.a=d
this.b=e},
ciK:function ciK(d){this.a=d},
ciL:function ciL(d){this.a=d},
ciM:function ciM(d,e){this.a=d
this.b=e},
rA:function rA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
HH:function HH(d,e){this.c=d
this.a=e},
aIF:function aIF(d){this.a=d},
c6I:function c6I(){},
aRF:function aRF(d){this.a=d},
cCy:function cCy(){},
ZG:function ZG(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aLI:function aLI(d,e,f){this.c=d
this.e=e
this.a=f},
ZC:function ZC(d,e,f){this.c=d
this.d=e
this.a=f},
XV:function XV(d,e,f){this.c=d
this.d=e
this.a=f},
Pa:function Pa(d,e){this.c=d
this.a=e},
aK_:function aK_(){this.d=$
this.c=this.a=null},
cbG:function cbG(d,e){this.a=d
this.b=e},
cbF:function cbF(d,e){this.a=d
this.b=e},
cbH:function cbH(d){this.a=d},
cbI:function cbI(d,e){this.a=d
this.b=e},
cHv:function cHv(){},
aKZ:function aKZ(d){this.a=d},
an2:function an2(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a_z(){var x=0,w=A.n(y.e),v,u,t,s,r,q,p,o,n,m
var $async$a_z=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(H.alj(),$async$a_z)
case 3:u=$.Q()
t=u.b
t===$&&A.b()
s=t.gbr().e.a
r=(s==null?null:s.r).a
x=4
return A.d(t.S("partner_profiles").aj(0,"business_name").W("id",r).cb(),$async$a_z)
case 4:q=e
t=q==null?null:J.i(q,"business_name")
p=H
o=J.cw(t==null?"Parceiro":t)
n="Lucros e clientes"
x=5
return A.d(u.b.S("bookings").aj(0,"*, events(partner_name_1, partner_name_2, location), proposals(title)").W("partner_id",r).cC(0,"event_date",!1),$async$a_z)
case 5:m=e
x=6
return A.d(u.b.S("payments").aj(0,"booking_id, type, status, amount, paid_at, due_at, provider").W("partner_id",r).Yw("booking_id","is",null).vz(0,"created_at"),$async$a_z)
case 6:v=p.d0t(o,n,m,e,!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$a_z,w)}},D,P,Q,R,S,T,U,K,V
J=c[1]
A=c[0]
B=c[2]
E=c[124]
L=c[91]
M=c[358]
F=c[258]
N=c[360]
G=c[104]
O=c[179]
I=c[145]
H=c[133]
C=a.updateHolder(c[38],C)
D=c[357]
P=c[109]
Q=c[256]
R=c[359]
S=c[190]
T=c[201]
U=c[329]
K=c[147]
V=c[161]
C.En.prototype={}
C.LA.prototype={}
C.tL.prototype={
I(){return"PayoutMode."+this.b}}
C.Fj.prototype={
R(){return new C.aLd()}}
C.aLd.prototype={
En(d){return this.bmK(d)},
bmK(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$En=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:i=r.c
i.toString
x=3
return A.d(A.h_(!0,new C.ciR(r,d),i,y.y),$async$En)
case 3:if(f!==!0||r.c==null){x=1
break}r.p(new C.ciS(r))
u=5
x=8
return A.d(L.aWa(d.Q),$async$En)
case 8:q=f
if(r.c==null){s=[1]
x=6
break}r.gP().ak($.zm())
p=q.c
i=r.c
i.toString
n=A.aI(q.b/100,!0)
m=A.aI(q.b/100,!0)
l=p==null?"Chega em 1 a 3 dias \xfateis.":"Previsto at\xe9 "+B.f.aP(B.j.k(A.av(p)),2,"0")+"/"+B.f.aP(B.j.k(A.ap(p)),2,"0")+"."
k=d.y
if(k==null)k="\u2014"
k=A.a([new A.V(B.hf,l),new A.V(F.kK,"IBAN \u2022\u2022\u2022\u2022 "+k),D.bRD],y.O)
A.ae(i).ad("/pay/done",new P.a6s("","",n,"Levantamento pedido!",m+" a caminho do teu IBAN",k,"Ver pagamentos","/partner-payments","Voltar ao in\xedcio","/partner-home"),y.X)
s.push(7)
x=6
break
case 5:u=4
h=t.pop()
i=A.a9(h)
if(i instanceof E.x6){o=i
i=r.c
if(i!=null)i.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.h(G.aVB(o.a),null,null,null,null,null,null,null),null,B.S,null,null,null,null,null,null,null,null,null,null))}else{i=r.c
if(i!=null)i.O(y.q).f.a3(D.bZw)}s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.p(new C.ciT(r))
x=s.pop()
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$En,w)},
Kc(d){return this.bde(d)},
bde(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Kc=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=C.d9y(d.ax)
n=s.c
n.toString
x=3
return A.d(A.bM(null,new C.ciO(o),!1,n,!0,!1,null,y.T),$async$Kc)
case 3:r=f
if(r==null||r===o||s.c==null){x=1
break}u=5
x=8
return A.d(C.cUd(r),$async$Kc)
case 8:s.gP().ak($.zm())
n=s.c
if(n!=null)n.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.h("Levantamentos: "+r.d.toLowerCase(),null,null,null,null,null,null,null),null,B.S,null,null,null,null,null,null,null,null,null,null))
u=2
x=7
break
case 5:u=4
m=t.pop()
n=A.a9(m)
if(n instanceof E.x6){q=n
n=s.c
if(n!=null)n.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.h(G.aVB(q.a),null,null,null,null,null,null,null),null,B.S,null,null,null,null,null,null,null,null,null,null))}else{n=s.c
if(n!=null)n.O(y.q).f.a3(S.HZ)}x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Kc,w)},
t(d){var x=this,w=null,v=x.gP().F($.zm(),y.I),u=$.ay,t=D.arV.C(0,new A.a_(0,A.aP(d,B.b3,y.w).w.r.b,0,0)),s=y.p
return A.cO(w,B.bv,A.bG(!0,A.FZ(A.d8(A.a([new A.O(T.NL,A.I(A.a([new V.Uq(new C.ciV(d),w)],s),B.u,B.h,B.k,0,w),w),D.bKk,new A.O(B.bx,A.hV(v,new C.ciW(x),new C.ciX(x),new C.ciY(),!1,!0,!1),w),D.bKX],s),w,t,w,!1,!1),u,new C.ciZ(x)),w,B.Y,!1),!0,w)},
b8K(d){var x,w=null,v=A.a5(22)
v=A.y(w,D.apg,B.r,w,w,new A.S(B.t,w,A.b_(B.bg,1),v,w,w,B.z),w,w,w,B.bs,w,w,w)
x=d.a?"Continuar ativa\xe7\xe3o":"Ativar pagamentos"
return A.w(A.a([v,D.bUL,D.cpx,B.ae,D.cpm,B.ae,D.cpp,B.bn,new C.aLI(x,new C.ciN(this),w)],y.p),B.E,B.h,B.k)},
aRx(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="A pedir\u2026",j=d.d,i=j&&d.Q>0&&!m.w,h=A.a5(22),g=A.a5(999)
g=A.y(l,A.h(d.c&&j?"Pagamentos ativos":"Em verifica\xe7\xe3o",l,l,l,l,B.ju,l,l),B.r,l,l,new A.S(B.dv,l,l,g,l,l,B.z),l,l,l,B.dP,l,l,l)
x=d.Q
w=x/100
v=A.h(A.aI(w,!0),l,l,l,l,B.pe,l,l)
u=A.a([],y.s)
t=d.as
if(t>0)u.push("A chegar "+A.aI(t/100,!0)+".")
t=d.ax
s=t==="manual"
r=!s
if(r&&d.y!=null)u.push("Vai sozinho para a conta terminada em "+A.p(d.y)+" "+C.dEJ(t)+".")
if(s&&d.y!=null)u.push("Levantas para a conta terminada em "+A.p(d.y)+".")
q=y.p
u=A.a([g,B.ae,D.cd8,B.aD,v,B.M,A.h(B.e.a1(u," "),l,l,l,l,B.hv,l,l)],q)
if(r&&j&&x>0){g=m.w?k:"Levantar j\xe1 "+A.aI(w,!0)
B.e.n(u,A.a([B.aC,new K.tH(g,i?new C.ciI(m,d):l,!0,!1,l)],q))}if(s){if(m.w)j=k
else if(!j)j="Levantamentos por ativar"
else j=x>0?"Levantar "+A.aI(w,!0):"Sem saldo para levantar"
B.e.n(u,A.a([B.aC,new K.tH(j,i?new C.ciJ(m,d):l,!1,!1,l)],q))}j=A.a([A.y(l,A.w(u,B.G,B.h,B.k),B.r,l,l,new A.S(B.t,l,l,h,l,l,B.z),l,l,l,B.bs,l,l,l),D.con],q)
if(d.gG4())B.e.n(j,A.a([B.V,new C.an2("A Stripe precisa de mais dados para n\xe3o parar os pagamentos.","Completar",new C.ciK(m),B.ej,l)],q))
j.push(D.bUF)
j.push(D.bUI)
h=y.S
g=A.a([],h)
x=d.at
w=x.length
if(w===0)g.push(D.coP)
else for(p=0;p<x.length;x.length===w||(0,A.H)(x),++p){o=x[p]
v=A.aI(o.b/100,!0)
n=o.d
if(n==null)n=o.c
u=n==null?"":B.f.aP(B.j.k(A.av(n)),2,"0")+"/"+B.f.aP(B.j.k(A.ap(n)),2,"0")+"/"+A.aA(n)
g.push(new C.rA(v,u,o.gPD(),l))}j.push(new A.bU("Levantamentos",l,A.a([new C.HH(g,l)],q),16,l))
g=d.y
if(g==null)g=d.gG4()?"Em falta":""
else g="terminado em "+g
j.push(new A.bU("Conta",l,A.a([new C.HH(A.a([new C.rA("Dados e IBAN",l,g,new C.ciL(m)),new C.rA("Modo de levantamento",l,C.d9y(t).d,new C.ciM(m,d))],h),l)],q),16,l))
return A.w(j,B.E,B.h,B.k)}}
C.rA.prototype={}
C.HH.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o=null,n=y.p,m=A.a([],n)
for(x=this.c,w=A.d5(x,0,y.z),v=J.ak(w.a),u=w.b,w=new A.bg(v,u,A.u(w).i("bg<1>"));w.q();){t=w.c
t=t>=0?new A.V(u+t,v.gD(v)):A.ag(A.bI())
s=t.b
r=s.d
t=t.a<x.length-1?M.pB:o
q=A.a([A.h(s.a,o,o,o,o,B.a5,o,o)],n)
p=s.b
if(p!=null&&p.length!==0)q.push(A.h(p,o,o,o,o,B.iC,o,o))
q=A.a([new A.bD(1,B.an,A.w(q,B.G,B.bI,B.k),o)],n)
p=s.c
if(p!=null&&p.length!==0)q.push(A.h(p,o,o,o,o,B.lf,o,o))
if(r!=null)B.e.n(q,A.a([B.b5,B.im],n))
m.push(A.d4(B.bD,A.y(o,A.I(q,B.u,B.h,B.k,0,o),B.r,o,B.cQ,t,o,o,o,o,o,o,o),B.a1,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,r,o,o,o,o,o,o,!1,B.b1))}return A.y(o,A.w(m,B.u,B.h,B.k),B.r,o,o,o,o,o,o,B.Y,o,o,o)}}
C.aIF.prototype={
b8(d,e){var x,w,v,u,t,s,r=null,q=e.F($.cWZ(),y.Q),p=q.gv(q)
q=p==null
x=q?r:p.a
if(x==null)x=D.bzw
w=new C.c6I()
if(x.length===0){q=q?r:p.e
return new C.HH(A.a([(q==null?0:q)>0.009?new C.rA("Pago, por libertar",r,A.aI(p.e,!1),r):D.coQ],y.S),r)}q=A.a([],y.S)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.H)(x),++u){t=x[u]
if(t.b){s=t.d
s=s==null?"Sinal, liberta em 48 h":"Sinal, liberta a "+A.p(w.$1(s.cP()))}else{s=t.d
s=s==null?"Resto, 3 dias depois do evento":"Resto, liberta a "+A.p(w.$1(s.cP()))}q.push(new C.rA(t.a,s,A.aI(t.c,!0),r))}return new C.HH(q,r)}}
C.aRF.prototype={
b8(d,e){var x,w,v=null,u=e.F($.cWZ(),y.Q),t=u.gv(u)
u=e.F($.d46(),y.l)
x=u.gv(u)
if(x==null)x=B.eZ
u=t==null
w=u?v:t.c
w=A.aI(w==null?0:w,!1)
u=u?v:t.d
u=A.a([new C.rA("Sinais por pagar","Os clientes ainda n\xe3o pagaram",w,v),new C.rA("Restante por cobrar","Pago at\xe9 30 dias antes do evento",A.aI(u==null?0:u,!1),v)],y.S)
return A.w(A.a([new C.HH(u,v),B.M,A.h("O sinal \xe9 libertado 48 h depois de o cliente o pagar; o restante, 3 dias depois do evento."+(x.a.length===0&&x.b<=0?"":" Valores antes da taxa da \xc0 Nossa! ("+x.axI(new C.cCy())+" por pagamento, IVA inclu\xeddo), descontada nessa altura."),v,v,v,v,B.hv,v,v)],y.p),B.E,B.h,B.k)}}
C.ZG.prototype={
t(d){var x=this,w=null,v=I.cW7(w,22,1),u=y.p
return A.y(w,A.I(A.a([A.a9R(x.d,B.W6[B.j.aB(x.c,4)]),B.ag,A.X(A.w(A.a([A.h(x.e,w,w,w,w,B.dU,w,w),B.aN,A.h(x.f,w,w,w,w,B.aa0,w,w)],u),B.G,B.h,B.k),1)],u),B.u,B.h,B.k,0,w),B.r,w,w,v,w,w,w,B.d3,w,w,w)}}
C.aLI.prototype={
t(d){var x=null,w=A.c9(B.a2,B.y.cc(0.35),B.t,B.t,x,x,B.af,x,x,B.pa),v=A.a([],y.p)
v.push(new A.d0(1,B.b6,A.h(this.c,1,B.R,x,x,x,x,x),x))
return A.aB(new A.an(A.bC(A.I(v,B.u,B.h,B.I,0,x),this.e,w),x),54,x)}}
C.ZC.prototype={
t(d){var x=null
return A.I(A.a([A.aW(this.c,$.ay,x,x,18),B.ad,A.X(A.h(this.d,x,x,x,x,B.IA,x,x),1)],y.p),B.u,B.h,B.k,0,x)}}
C.XV.prototype={
t(d){var x=null,w=I.cW7(x,22,1)
return A.y(x,A.w(A.a([A.h(this.c,x,x,x,x,B.mJ,B.a4,x),new A.an(A.cT(B.tf,x,x,this.d,x,x),x)],y.p),B.u,B.h,B.k),B.r,x,x,w,x,x,x,B.bs,x,x,x)}}
C.Pa.prototype={
R(){return new C.aK_()}}
C.aK_.prototype={
gbhE(){var x=this.d
return x===$?this.d=this.a.c:x},
t(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.p,k=A.a([],l)
for(x=0;x<4;++x){w=D.WV[x]
v=n.d
if(v===$){v=n.d=n.a.c
u=v}else u=v
t=v===w?$.ay:m
s=u===w?2:1
r=new A.b7(18,18)
if(t==null)t=m
else{q=new A.ba(t,s,B.ah,-1)
t=new A.dD(q,q,q,q)}s=w===D.a2f?D.aBY:B.E6
s=A.aW(s,$.ay,m,m,m)
p=A.w(A.a([A.h(w.d,m,m,m,m,B.dU,m,m),A.h(w.e,m,m,m,m,B.bp,m,m)],l),B.G,B.h,B.k)
v=n.d
if(v===$){v=n.d=n.a.c
u=v}else u=v
o=v===w?B.fJ:R.P5
B.e.n(k,A.a([A.d4(m,A.eT(m,A.I(A.a([s,B.ag,new A.bD(1,B.an,p,m),A.aW(o,u===w?$.ay:B.c8,m,m,m)],l),B.u,B.h,B.k,0,m),m,B.aJ,new A.S(B.t,m,t,new A.cB(r,r,r,r),B.cK,m,B.z),B.cj,m,m,m,B.eF,m),B.a1,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.cbG(n,w),m,m,m,m,m,m,!1,B.b1),B.M],l))}return new A.eY(D.ceP,A.w(k,B.u,B.h,B.I),A.a([new A.an(A.cT(B.cV,m,m,new C.cbH(d),m,m),m),new A.an(A.bC(B.dm,new C.cbI(n,d),m),m)],l),m)}}
C.aKZ.prototype={
b8(d,e){var x=null,w=e.F($.do_(),y.Z),v=w.gv(w)
if(v==null)v=0
if(v<=0.004)return B.aa
return new A.O(B.iX,A.qk(A.h("Taxas de servi\xe7o de reservas que cancelaste: "+A.aI(v,!0)+". S\xe3o descontadas nos pr\xf3ximos pagamentos.",x,x,x,x,B.a9U,x,x),B.t,B.eF,14,B.ej),x)}}
C.an2.prototype={
t(d){var x=this,w=null,v=x.f,u=A.X(A.h(x.c,2,B.R,w,w,B.dF,w,w),1),t=A.a5(16)
return A.d4(B.bD,A.qk(A.I(A.a([new O.QW(v,w),B.ad,u,B.ad,A.y(B.H,A.h(x.d,w,w,w,w,B.lg,w,w),B.r,w,w,new A.S(B.a2,w,w,t,w,w,B.z),w,32,w,B.cw,w,w,w)],y.p),B.u,B.h,B.k,0,w),B.t,B.Nv,14,v),B.a1,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,x.e,w,w,w,w,w,w,!1,B.b1)}}
var z=a.updateTypes(["D<LA>(at)","v(En,En)","C(tL)","tL()","Pa(M)","XV(N,cf)","e(mN)","D<lU>()"])
C.cOa.prototype={
$1(d){return this.aGt(d)},
aGt(b6){var x=0,w=A.n(y.L),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$$1=A.j(function(b7,b8){if(b7===1){t.push(b8)
x=u}for(;;)switch(x){case 0:b1=A.CE(b6)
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
a6=A.d0x(n.a(g.h(h,"events")),n.a(g.h(h,"profiles")))
if(a5)a9=a7==null?null:a7.dL(1728e8)
else a9=a8==null?null:a8.dL(2592e8)
q.push(new C.En(a6,a5,a4,a9))}}if(J.o(a3.h(a2,"status"),"pending")&&J.o(a3.h(a2,"type"),"deposit"))a1+=a4}l+=a0
k+=a1
b0=f-a0-a1
if(b0>0.009)j+=b0}B.e.cj(q,new C.cO9())
v=new C.LA(q,k,j,i)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$1,w)},
$S:z+0}
C.cO9.prototype={
$2(d,e){var x,w=d.d
if(w==null)w=A.bp(9999,1,1)
x=e.d
return w.by(0,x==null?A.bp(9999,1,1):x)},
$S:z+1}
C.bnT.prototype={
$1(d){return d.c===this.a},
$S:z+2}
C.bnU.prototype={
$0(){return D.a2g},
$S:z+3}
C.ciR.prototype={
$1(d){var x,w=null,v=this.b,u=A.h(A.aI(v.Q/100,!0),w,w,w,w,D.c4a,w,w)
v=v.y
if(v==null)v="\u2014"
x=y.p
return new A.eY(D.cdV,A.w(A.a([u,B.V,new C.ZC(F.kK,"Para o IBAN \u2022\u2022\u2022\u2022 "+v,w),B.M,D.cp4,B.M,D.cp3],x),B.E,B.h,B.I),A.a([new A.an(A.cT(B.cV,w,w,new C.ciP(d),w,w),w),new A.an(A.bC(D.ceb,new C.ciQ(d),w),w)],x),w)},
$S:19}
C.ciP.prototype={
$0(){return A.ao(this.a,!1).an(!1)},
$S:0}
C.ciQ.prototype={
$0(){return A.ao(this.a,!1).an(!0)},
$S:0}
C.ciS.prototype={
$0(){return this.a.w=!0},
$S:0}
C.ciT.prototype={
$0(){return this.a.w=!1},
$S:0}
C.ciO.prototype={
$1(d){return new C.Pa(this.a,null)},
$S:z+4}
C.ciZ.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.a.gP()
t=$.zm()
u.ak(t)
u.ak($.cWZ())
x=2
return A.d(u.Z(0,t.gdH(),y.P),$async$$0)
case 2:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.ciV.prototype={
$0(){var x=this.a,w=A.ae(x).c
w===$&&A.b()
return w.hu()?A.ae(x).an(null):A.ae(x).bQ(0,"/partner-home",null)},
$S:0}
C.ciY.prototype={
$0(){return new A.O(new A.a_(40,40,40,40),B.a8M,null)},
$S:85}
C.ciX.prototype={
$2(d,e){var x=d instanceof E.x6?G.aVB(d.a):"N\xe3o foi poss\xedvel carregar os pagamentos."
return new C.XV(x,new C.ciU(this.a),null)},
$S:z+5}
C.ciU.prototype={
$0(){return this.a.gP().ak($.zm())},
$S:0}
C.ciW.prototype={
$1(d){var x=d.a&&d.b,w=this.a
return x?w.aRx(d):w.b8K(d)},
$S:z+6}
C.ciN.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ad("/partner-payments/setup",null,y.X)},
$S:0}
C.ciI.prototype={
$0(){return this.a.En(this.b)},
$S:0}
C.ciJ.prototype={
$0(){return this.a.En(this.b)},
$S:0}
C.ciK.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ad("/partner-payments/setup",null,y.X)},
$S:0}
C.ciL.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ad("/partner-payments/setup",null,y.X)},
$S:0}
C.ciM.prototype={
$0(){return this.a.Kc(this.b)},
$S:0}
C.c6I.prototype={
$1(d){return B.f.aP(B.j.k(A.av(d)),2,"0")+"/"+B.f.aP(B.j.k(A.ap(d)),2,"0")},
$S:157}
C.cCy.prototype={
$1(d){return A.aI(d,B.l.aB(d,1)!==0)},
$S:191}
C.cbG.prototype={
$0(){var x=this.a
return x.p(new C.cbF(x,this.b))},
$S:0}
C.cbF.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cbH.prototype={
$0(){return A.ao(this.a,!1).bq()},
$S:0}
C.cbI.prototype={
$0(){return A.ao(this.b,!1).an(this.a.gbhE())},
$S:0}
C.cHv.prototype={
$1(d){return this.aF7(d)},
aF7(d){var x=0,w=A.n(y.i),v,u=2,t=[],s,r,q,p,o,n,m,l,k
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
$S:186};(function installTearOffs(){var x=a._static_0
x(C,"dMV","a_z",7)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.N,[C.En,C.LA,C.rA])
x(A.bu,[C.cOa,C.bnT,C.ciR,C.ciO,C.ciW,C.c6I,C.cCy,C.cHv])
x(A.cC,[C.cO9,C.ciX])
w(C.tL,A.fl)
x(A.bS,[C.bnU,C.ciP,C.ciQ,C.ciS,C.ciT,C.ciZ,C.ciV,C.ciY,C.ciU,C.ciN,C.ciI,C.ciJ,C.ciK,C.ciL,C.ciM,C.cbG,C.cbF,C.cbH,C.cbI])
w(C.Fj,A.dE)
w(C.aLd,A.dx)
x(A.G,[C.HH,C.ZG,C.aLI,C.ZC,C.XV,C.an2])
x(A.eV,[C.aIF,C.aRF,C.aKZ])
w(C.Pa,A.J)
w(C.aK_,A.a2)})()
A.bF(b.typeUniverse,JSON.parse('{"XV":{"G":[],"e":[],"f":[]},"Pa":{"J":[],"e":[],"f":[]},"Fj":{"J":[],"e":[],"f":[]},"aLd":{"a2":["Fj"]},"HH":{"G":[],"e":[],"f":[]},"aIF":{"J":[],"e":[],"f":[]},"aRF":{"J":[],"e":[],"f":[]},"ZG":{"G":[],"e":[],"f":[]},"aLI":{"G":[],"e":[],"f":[]},"ZC":{"G":[],"e":[],"f":[]},"aK_":{"a2":["Pa"]},"aKZ":{"J":[],"e":[],"f":[]},"an2":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{I:x("ax<mN>"),l:x("ax<fd>"),Q:x("ax<LA>"),Z:x("ax<T>"),P:x("D<mN>"),b:x("r<En>"),O:x("r<+(b3,c)>"),s:x("r<c>"),p:x("r<e>"),S:x("r<rA>"),a:x("a4<c,@>"),w:x("dI"),L:x("LA"),T:x("tL"),e:x("lU"),N:x("c"),z:x("rA"),q:x("df"),y:x("C"),i:x("T"),A:x("@"),g:x("t<@>?"),h:x("a4<c,@>?"),X:x("N?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cfS=new A.E("Recebe pagamentos na app",null,B.jw,null,null,null,null,null,null,null)
D.cdP=new A.E("Os clientes pagam dentro da \xc0 Nossa! e o dinheiro vai para a tua conta.",null,N.IC,null,null,null,null,null,null,null)
D.bvA=x([D.cfS,B.aD,D.cdP],y.p)
D.apg=new A.i7(B.av,B.h,B.k,B.G,null,B.c6,null,0,D.bvA,null)
D.arV=new A.a_(0,8,0,40)
D.aBY=new A.b3(57389,"HeroiconsSolid",null,!1)
D.bzw=x([],y.b)
D.a2f=new C.tL("manual","Manual","Levantas quando quiseres, com o bot\xe3o Levantar",0,"manual")
D.a2g=new C.tL("daily","Autom\xe1tico, di\xe1rio","A Stripe envia o saldo dispon\xedvel todos os dias",1,"daily")
D.bMu=new C.tL("weekly","Autom\xe1tico, semanal","Todas as sextas-feiras",2,"weekly")
D.bMt=new C.tL("monthly","Autom\xe1tico, mensal","No dia 1 de cada m\xeas",3,"monthly")
D.WV=x([D.a2f,D.a2g,D.bMu,D.bMt],A.B("r<tL>"))
D.aHE=new A.lf("Pagamentos","O que recebeste e o que est\xe1 para chegar.",null)
D.bKk=new A.O(B.ao,D.aHE,null)
D.azY=new H.DW("Lucros e clientes",!0,C.dMV(),null)
D.bCo=x([D.azY],y.p)
D.bUE=new A.bU("Exportar",null,D.bCo,16,null)
D.bKX=new A.O(B.bx,D.bUE,null)
D.bRD=new A.V(B.fK,"Acompanha o estado em Pagamentos \u203a Levantamentos.")
D.cna=new C.aIF(null)
D.bxM=x([D.cna],y.p)
D.bUF=new A.bU("A caminho",null,D.bxM,16,null)
D.cpM=new C.aRF(null)
D.bxN=x([D.cpM],y.p)
D.bUI=new A.bU("Por cobrar",null,D.bxN,16,null)
D.bUL=new A.MW("Como funciona",null,null)
D.cdN=new A.E("N\xe3o foi poss\xedvel levantar. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.bZw=new A.bK(D.cdN,null,null,null,null,null,null,null,null,null,null,null,null,B.S,!1,null,null,null,B.x,null)
D.c4a=new A.P(!0,B.y,null,null,null,null,36,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cd8=new A.E("Dispon\xedvel para receber",null,B.iC,null,null,null,null,null,null,null)
D.cdV=new A.E("Levantar saldo",null,null,null,null,null,null,null,null,null)
D.ceb=new A.E("Levantar",null,null,null,null,null,null,null,null,null)
D.ceP=new A.E("Modo de levantamento",null,null,null,null,null,null,null,null,null)
D.con=new C.aKZ(null)
D.coP=new C.rA("Ainda n\xe3o fizeste nenhum levantamento.",null,null,null)
D.coQ=new C.rA("Nada a caminho","Os pagamentos aparecem aqui quando os clientes pagam.",null,null)
D.cp3=new C.ZC(Q.E7,"Sem custos de levantamento",null)
D.cp4=new C.ZC(B.fK,"Chega em 1 a 3 dias \xfateis",null)
D.cpm=new C.ZG(1,B.f_,"Os clientes pagam na app","O sinal e o restante entram no teu saldo, j\xe1 sem a taxa de servi\xe7o.",null)
D.cpp=new C.ZG(2,F.kK,"Levantas para o IBAN","Um toque em Levantar e o dinheiro chega em 1 a 3 dias \xfateis.",null)
D.cpx=new C.ZG(0,U.OW,"Confirma os teus dados","Identidade, morada e IBAN \u2014 pedidos pela Stripe, cerca de 5 minutos.",null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e1r","cWZ",()=>A.et(new C.cOa(),null,!1,null,null,y.L))
x($,"dZl","do_",()=>B.bw.$1$1(new C.cHv(),y.i))})()};
(a=>{a["uIwE8/o4Zdi0Aa8Zeqg9jgByX6A="]=a.current})($__dart_deferred_initializers__);