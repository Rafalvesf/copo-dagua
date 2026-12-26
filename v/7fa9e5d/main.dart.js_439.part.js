((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,L,M,F,N,G,O,H,I,B={Eg:function Eg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},Lp:function Lp(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},cMj:function cMj(){},cMi:function cMi(){},
d7A(d){return C.e.hx(D.WL,new B.bnF(d),new B.bnG())},
cSi(d){var x=0,w=A.n(y.H)
var $async$cSi=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=2
return A.d(E.HL(A.R(["action","schedule","interval",d.c],y.N,y.A)),$async$cSi)
case 2:return A.l(null,w)}})
return A.m($async$cSi,w)},
tJ:function tJ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
bnF:function bnF(d){this.a=d},
bnG:function bnG(){},
dvp(){return new B.F8(null)},
dCw(d){var x
switch(d){case"weekly":x="\xe0s sextas-feiras"
break
case"monthly":x="no dia 1 de cada m\xeas"
break
default:x="todos os dias"
break}return x},
F8:function F8(d){this.a=d},
aL0:function aL0(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
chA:function chA(d,e){this.a=d
this.b=e},
chy:function chy(d){this.a=d},
chz:function chz(d){this.a=d},
chB:function chB(d){this.a=d},
chC:function chC(d){this.a=d},
chx:function chx(d){this.a=d},
chI:function chI(d){this.a=d},
chE:function chE(d){this.a=d},
chH:function chH(){},
chG:function chG(d){this.a=d},
chD:function chD(d){this.a=d},
chF:function chF(d){this.a=d},
chw:function chw(d){this.a=d},
chr:function chr(d,e){this.a=d
this.b=e},
chs:function chs(d,e){this.a=d
this.b=e},
cht:function cht(d){this.a=d},
chu:function chu(d){this.a=d},
chv:function chv(d,e){this.a=d
this.b=e},
rz:function rz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
HA:function HA(d,e){this.c=d
this.a=e},
aIt:function aIt(d){this.a=d},
c6_:function c6_(){},
aRr:function aRr(d){this.a=d},
cAY:function cAY(){},
ZH:function ZH(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aLt:function aLt(d,e,f){this.c=d
this.e=e
this.a=f},
ZD:function ZD(d,e,f){this.c=d
this.d=e
this.a=f},
XV:function XV(d,e,f){this.c=d
this.d=e
this.a=f},
P_:function P_(d,e){this.c=d
this.a=e},
aJN:function aJN(){this.d=$
this.c=this.a=null},
caA:function caA(d,e){this.a=d
this.b=e},
caz:function caz(d,e){this.a=d
this.b=e},
caB:function caB(d){this.a=d},
caC:function caC(d,e){this.a=d
this.b=e},
cFO:function cFO(){},
aKM:function aKM(d){this.a=d},
amT:function amT(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a_v(){var x=0,w=A.n(y.e),v,u,t,s,r,q,p,o,n,m
var $async$a_v=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(H.alb(),$async$a_v)
case 3:u=$.P()
t=u.b
t===$&&A.b()
s=t.gbs().e.a
r=(s==null?null:s.r).a
x=4
return A.d(t.R("partner_profiles").al(0,"business_name").V("id",r).c8(),$async$a_v)
case 4:q=e
t=q==null?null:J.i(q,"business_name")
p=H
o=J.cx(t==null?"Parceiro":t)
n="Lucros e clientes"
x=5
return A.d(u.b.R("bookings").al(0,"*, events(partner_name_1, partner_name_2, location), proposals(title)").V("partner_id",r).cL(0,"event_date",!1),$async$a_v)
case 5:m=e
x=6
return A.d(u.b.R("payments").al(0,"booking_id, type, status, amount, paid_at, due_at, provider").V("partner_id",r).Yr("booking_id","is",null).tw(0,"created_at"),$async$a_v)
case 6:v=p.cZu(o,n,m,e,!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$a_v,w)}},D,P,Q,R,S,T,K,U
J=c[1]
A=c[0]
C=c[2]
E=c[126]
L=c[91]
M=c[360]
F=c[270]
N=c[362]
G=c[106]
O=c[207]
H=c[134]
I=c[146]
B=a.updateHolder(c[38],B)
D=c[359]
P=c[111]
Q=c[264]
R=c[361]
S=c[189]
T=c[328]
K=c[148]
U=c[162]
B.Eg.prototype={}
B.Lp.prototype={}
B.tJ.prototype={
I(){return"PayoutMode."+this.b}}
B.F8.prototype={
P(){return new B.aL0()}}
B.aL0.prototype={
Et(d){return this.bmq(d)},
bmq(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Et=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:i=r.c
i.toString
x=3
return A.d(A.hf(!0,new B.chA(r,d),i,y.y),$async$Et)
case 3:if(f!==!0||r.c==null){x=1
break}r.p(new B.chB(r))
u=5
x=8
return A.d(L.aVU(d.Q),$async$Et)
case 8:q=f
if(r.c==null){s=[1]
x=6
break}r.gS().ak($.zh())
p=q.c
i=r.c
i.toString
n=A.aL(q.b/100,!0)
m=A.aL(q.b/100,!0)
l=p==null?"Chega em 1 a 3 dias \xfateis.":"Previsto at\xe9 "+C.f.aO(C.j.k(A.aw(p)),2,"0")+"/"+C.f.aO(C.j.k(A.aq(p)),2,"0")+"."
k=d.y
if(k==null)k="\u2014"
k=A.a([new A.Z(O.iU,l),new A.Z(F.lP,"IBAN \u2022\u2022\u2022\u2022 "+k),D.bQZ],y.O)
A.ae(i).ag("/pay/done",new P.a6q("","",n,"Levantamento pedido!",m+" a caminho do teu IBAN",k,"Ver pagamentos","/partner-payments","Voltar ao in\xedcio","/partner-home"),y.X)
s.push(7)
x=6
break
case 5:u=4
h=t.pop()
i=A.a9(h)
if(i instanceof E.x6){o=i
i=r.c
if(i!=null)i.O(y.q).f.a4(A.c7(null,null,null,null,null,C.y,null,A.h(G.aVj(o.a),null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))}else{i=r.c
if(i!=null)i.O(y.q).f.a4(D.bYB)}s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.p(new B.chC(r))
x=s.pop()
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Et,w)},
Kd(d){return this.bcZ(d)},
bcZ(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Kd=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=B.d7A(d.ax)
n=s.c
n.toString
x=3
return A.d(A.bQ(null,new B.chx(o),!1,n,!0,!1,null,y.T),$async$Kd)
case 3:r=f
if(r==null||r===o||s.c==null){x=1
break}u=5
x=8
return A.d(B.cSi(r),$async$Kd)
case 8:s.gS().ak($.zh())
n=s.c
if(n!=null)n.O(y.q).f.a4(A.c7(null,null,null,null,null,C.y,null,A.h("Levantamentos: "+r.d.toLowerCase(),null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
u=2
x=7
break
case 5:u=4
m=t.pop()
n=A.a9(m)
if(n instanceof E.x6){q=n
n=s.c
if(n!=null)n.O(y.q).f.a4(A.c7(null,null,null,null,null,C.y,null,A.h(G.aVj(q.a),null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))}else{n=s.c
if(n!=null)n.O(y.q).f.a4(S.HW)}x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Kd,w)},
t(d){var x=this,w=null,v=x.gS().G($.zh(),y.I),u=$.ay,t=D.arW.B(0,new A.a3(0,A.aT(d,C.b4,y.w).w.r.b,0,0)),s=y.p
return A.cO(w,C.bA,A.bF(!0,A.B2(A.d2(A.a([new A.S(D.atj,A.N(A.a([new U.Ui(new B.chE(d),w)],s),C.u,C.h,C.l,0,w),w),D.bK_,new A.S(C.by,A.hA(v,new B.chF(x),new B.chG(x),new B.chH(),!1,!0,!1),w),D.bKx],s),w,t,w,w,!1,!1),u,new B.chI(x)),w,C.Y,!1),!0,w)},
b8w(d){var x,w=null,v=A.a2(22)
v=A.A(w,D.apg,C.r,w,w,new A.Q(C.t,w,A.aW(C.bb,1),v,w,w,C.z),w,w,w,C.bu,w,w,w)
x=d.a?"Continuar ativa\xe7\xe3o":"Ativar pagamentos"
return A.x(A.a([v,D.bTZ,D.coE,C.ad,D.cot,C.ad,D.cow,C.br,new B.aLt(x,new B.chw(this),w)],y.p),C.E,C.h,C.l)},
aRn(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="A pedir\u2026",j=d.d,i=j&&d.Q>0&&!m.w,h=A.a2(22),g=A.a2(999)
g=A.A(l,A.h(d.c&&j?"Pagamentos ativos":"Em verifica\xe7\xe3o",l,l,l,l,C.jn,l,l),C.r,l,l,new A.Q(C.cZ,l,l,g,l,l,C.z),l,l,l,C.dJ,l,l,l)
x=d.Q
w=x/100
v=A.h(A.aL(w,!0),l,l,l,l,C.mx,l,l)
u=A.a([],y.s)
t=d.as
if(t>0)u.push("A chegar "+A.aL(t/100,!0)+".")
t=d.ax
s=t==="manual"
r=!s
if(r&&d.y!=null)u.push("Vai sozinho para a conta terminada em "+A.p(d.y)+" "+B.dCw(t)+".")
if(s&&d.y!=null)u.push("Levantas para a conta terminada em "+A.p(d.y)+".")
q=y.p
u=A.a([g,C.ad,D.cc6,C.aC,v,C.M,A.h(C.e.a1(u," "),l,l,l,l,C.hl,l,l)],q)
if(r&&j&&x>0){g=m.w?k:"Levantar j\xe1 "+A.aL(w,!0)
C.e.n(u,A.a([C.aA,new K.tF(g,i?new B.chr(m,d):l,!0,!1,l)],q))}if(s){if(m.w)j=k
else if(!j)j="Levantamentos por ativar"
else j=x>0?"Levantar "+A.aL(w,!0):"Sem saldo para levantar"
C.e.n(u,A.a([C.aA,new K.tF(j,i?new B.chs(m,d):l,!1,!1,l)],q))}j=A.a([A.A(l,A.x(u,C.G,C.h,C.l),C.r,l,l,new A.Q(C.t,l,l,h,l,l,C.z),l,l,l,C.bu,l,l,l),D.cnr],q)
if(d.gG7())C.e.n(j,A.a([C.T,new B.amT("A Stripe precisa de mais dados para n\xe3o parar os pagamentos.","Completar",new B.cht(m),C.eK,l)],q))
j.push(D.bTT)
j.push(D.bTW)
h=y.S
g=A.a([],h)
x=d.at
w=x.length
if(w===0)g.push(D.cnV)
else for(p=0;p<x.length;x.length===w||(0,A.I)(x),++p){o=x[p]
v=A.aL(o.b/100,!0)
n=o.d
if(n==null)n=o.c
u=n==null?"":C.f.aO(C.j.k(A.aw(n)),2,"0")+"/"+C.f.aO(C.j.k(A.aq(n)),2,"0")+"/"+A.aC(n)
g.push(new B.rz(v,u,o.gPF(),l))}j.push(new A.c1("Levantamentos",l,A.a([new B.HA(g,l)],q),16,l))
g=d.y
if(g==null)g=d.gG7()?"Em falta":""
else g="terminado em "+g
j.push(new A.c1("Conta",l,A.a([new B.HA(A.a([new B.rz("Dados e IBAN",l,g,new B.chu(m)),new B.rz("Modo de levantamento",l,B.d7A(t).d,new B.chv(m,d))],h),l)],q),16,l))
return A.x(j,C.E,C.h,C.l)}}
B.rz.prototype={}
B.HA.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o=null,n=y.p,m=A.a([],n)
for(x=this.c,w=A.eo(x,0,y.z),v=J.an(w.a),u=w.b,w=new A.bW(v,u,A.u(w).i("bW<1>"));w.q();){t=w.c
t=t>=0?new A.Z(u+t,v.gE(v)):A.al(A.c0())
s=t.b
r=s.d
t=t.a<x.length-1?M.pn:o
q=A.a([A.h(s.a,o,o,o,o,C.aa,o,o)],n)
p=s.b
if(p!=null&&p.length!==0)q.push(A.h(p,o,o,o,o,C.is,o,o))
q=A.a([new A.bI(1,C.at,A.x(q,C.G,C.bS,C.l),o)],n)
p=s.c
if(p!=null&&p.length!==0)q.push(A.h(p,o,o,o,o,C.l6,o,o))
if(r!=null)C.e.n(q,A.a([C.bg,C.k_],n))
m.push(A.d5(C.bz,A.A(o,A.N(q,C.u,C.h,C.l,0,o),C.r,o,C.cL,t,o,o,o,o,o,o,o),C.a0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,r,o,o,o,o,o,o,!1,C.b_))}return A.A(o,A.x(m,C.u,C.h,C.l),C.r,o,o,o,o,o,o,C.Y,o,o,o)}}
B.aIt.prototype={
b8(d,e){var x,w,v,u,t,s,r=null,q=e.G($.cUZ(),y.Q),p=q.gv(q)
q=p==null
x=q?r:p.a
if(x==null)x=D.bz4
w=new B.c6_()
if(x.length===0){q=q?r:p.e
return new B.HA(A.a([(q==null?0:q)>0.009?new B.rz("Pago, por libertar",r,A.aL(p.e,!1),r):D.cnW],y.S),r)}q=A.a([],y.S)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.I)(x),++u){t=x[u]
if(t.b){s=t.d
s=s==null?"Sinal, liberta em 48 h":"Sinal, liberta a "+A.p(w.$1(s.dH()))}else{s=t.d
s=s==null?"Resto, 3 dias depois do evento":"Resto, liberta a "+A.p(w.$1(s.dH()))}q.push(new B.rz(t.a,s,A.aL(t.c,!0),r))}return new B.HA(q,r)}}
B.aRr.prototype={
b8(d,e){var x,w,v=null,u=e.G($.cUZ(),y.Q),t=u.gv(u)
u=e.G($.d24(),y.l)
x=u.gv(u)
if(x==null)x=C.fg
u=t==null
w=u?v:t.c
w=A.aL(w==null?0:w,!1)
u=u?v:t.d
u=A.a([new B.rz("Sinais por pagar","Os clientes ainda n\xe3o pagaram",w,v),new B.rz("Restante por cobrar","Pago at\xe9 30 dias antes do evento",A.aL(u==null?0:u,!1),v)],y.S)
return A.x(A.a([new B.HA(u,v),C.M,A.h("O sinal \xe9 libertado 48 h depois de o cliente o pagar; o restante, 3 dias depois do evento."+(x.a.length===0&&x.b<=0?"":" Valores antes da taxa da \xc0 Nossa! ("+x.Mx(new B.cAY())+" do valor da reserva, IVA inclu\xeddo), descontada nessa altura."),v,v,v,v,C.hl,v,v)],y.p),C.E,C.h,C.l)}}
B.ZH.prototype={
t(d){var x=this,w=null,v=I.cU7(w,22,1),u=y.p
return A.A(w,A.N(A.a([A.Wh(x.d,C.W0[C.j.aD(x.c,4)]),C.aj,A.a4(A.x(A.a([A.h(x.e,w,w,w,w,C.ea,w,w),C.aP,A.h(x.f,w,w,w,w,C.a9R,w,w)],u),C.G,C.h,C.l),1)],u),C.u,C.h,C.l,0,w),C.r,w,w,v,w,w,w,C.cN,w,w,w)}}
B.aLt.prototype={
t(d){var x=null,w=A.cd(C.x,C.x.c3(0.35),C.t,C.t,x,x,C.ab,x,x,C.oX),v=A.a([],y.p)
v.push(new A.df(1,C.be,A.h(this.c,1,C.a1,x,x,x,x,x),x))
return A.aG(new A.am(A.bE(A.N(v,C.u,C.h,C.I,0,x),this.e,w),x),54,x)}}
B.ZD.prototype={
t(d){var x=null
return A.N(A.a([A.b1(this.c,$.ay,x,x,18),C.af,A.a4(A.h(this.d,x,x,x,x,C.Iw,x,x),1)],y.p),C.u,C.h,C.l,0,x)}}
B.XV.prototype={
t(d){var x=null,w=I.cU7(x,22,1)
return A.A(x,A.x(A.a([A.h(this.c,x,x,x,x,C.mu,C.a3,x),new A.am(A.cR(C.t7,x,x,this.d,x,x),x)],y.p),C.u,C.h,C.l),C.r,x,x,w,x,x,x,C.bu,x,x,x)}}
B.P_.prototype={
P(){return new B.aJN()}}
B.aJN.prototype={
gbho(){var x=this.d
return x===$?this.d=this.a.c:x},
t(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.p,k=A.a([],l)
for(x=0;x<4;++x){w=D.WL[x]
v=n.d
if(v===$){v=n.d=n.a.c
u=v}else u=v
t=v===w?$.ay:m
s=u===w?2:1
r=new A.ba(18,18)
if(t==null)t=m
else{q=new A.b9(t,s,C.ae,-1)
t=new A.dN(q,q,q,q)}s=w===D.a24?D.aBW:C.E_
s=A.b1(s,$.ay,m,m,m)
p=A.x(A.a([A.h(w.d,m,m,m,m,C.ea,m,m),A.h(w.e,m,m,m,m,C.bk,m,m)],l),C.G,C.h,C.l)
v=n.d
if(v===$){v=n.d=n.a.c
u=v}else u=v
o=v===w?C.hF:R.OX
C.e.n(k,A.a([A.d5(m,A.fv(m,A.N(A.a([s,C.aj,new A.bI(1,C.at,p,m),A.b1(o,u===w?$.ay:C.cb,m,m,m)],l),C.u,C.h,C.l,0,m),m,C.aL,new A.Q(C.t,m,t,new A.cI(r,r,r,r),C.cI,m,C.z),C.cz,m,m,m,C.ei,m),C.a0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new B.caA(n,w),m,m,m,m,m,m,!1,C.b_),C.M],l))}return new A.f_(D.cdH,A.x(k,C.u,C.h,C.I),A.a([new A.am(A.cR(C.d3,m,m,new B.caB(d),m,m),m),new A.am(A.bE(C.dz,new B.caC(n,d),m),m)],l),m)}}
B.aKM.prototype={
b8(d,e){var x=null,w=e.G($.dlT(),y.Z),v=w.gv(w)
if(v==null)v=0
if(v<=0.004)return C.a8
return new A.S(C.jP,A.od(A.h("Taxas de servi\xe7o de reservas que cancelaste: "+A.aL(v,!0)+". S\xe3o descontadas nos pr\xf3ximos pagamentos.",x,x,x,x,C.a9J,x,x),C.t,C.ei,14,C.eK),x)}}
B.amT.prototype={
t(d){var x=this,w=null,v=x.f,u=A.a4(A.h(x.c,2,C.a1,w,w,C.dy,w,w),1),t=A.a2(16)
return A.d5(C.bz,A.od(A.N(A.a([new A.Id(v,w),C.af,u,C.af,A.A(C.J,A.h(x.d,w,w,w,w,C.jo,w,w),C.r,w,w,new A.Q(C.x,w,w,t,w,w,C.z),w,32,w,C.cF,w,w,w)],y.p),C.u,C.h,C.l,0,w),C.t,C.Nj,14,v),C.a0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,x.e,w,w,w,w,w,w,!1,C.b_)}}
var z=a.updateTypes(["D<Lp>(at)","v(Eg,Eg)","C(tJ)","tJ()","P_(M)","XV(L,c6)","e(mK)","D<lV>()"])
B.cMj.prototype={
$1(d){return this.aGn(d)},
aGn(b6){var x=0,w=A.n(y.L),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$$1=A.j(function(b7,b8){if(b7===1){t.push(b8)
x=u}for(;;)switch(x){case 0:b1=A.Cv(b6)
b2=null
b3=!0
u=4
s=$.P().b
s===$&&A.b()
x=7
return A.d(s.R("bookings").al(0,"total_amount, status, event_date, profiles!bookings_couple_id_fkey(full_name), events(partner_name_1, partner_name_2), payments(type, status, amount, released_at, paid_at)").V("partner_id",b1).dE("status",["awaiting_deposit","confirmed","completed"]),$async$$1)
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
s=$.P().b
s===$&&A.b()
x=15
return A.d(s.R("bookings").al(0,"total_amount, status, payments(type, status, amount, released_at)").V("partner_id",b1).dE("status",["awaiting_deposit","confirmed","completed"]),$async$$1)
case 15:b2=b8
u=3
x=14
break
case 12:u=11
b5=t.pop()
x=A.a9(b5) instanceof A.cQ?16:18
break
case 16:s=$.P().b
s===$&&A.b()
x=19
return A.d(s.R("bookings").al(0,"total_amount, status, payments(type, status, amount)").V("partner_id",b1).dE("status",["awaiting_deposit","confirmed","completed"]),$async$$1)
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
for(s=y.a,p=J.bj(b2,s),o=A.u(p),p=new A.aj(p,p.gA(p),o.i("aj<V.E>")),n=y.h,m=y.g,o=o.i("V.E"),l=0,k=0,j=0,i=0;p.q();){h=p.d
if(h==null)h=o.a(h)
g=J.a6(h)
f=A.ds(g.h(h,"total_amount"))
e=m.a(g.h(h,"payments"))
e=J.bj(e==null?C.ah:e,s)
d=A.u(e)
e=new A.aj(e,e.gA(e),d.i("aj<V.E>"))
d=d.i("V.E")
a0=0
a1=0
while(e.q()){a2=e.d
if(a2==null)a2=d.a(a2)
a3=J.a6(a2)
a4=A.ds(a3.h(a2,"amount"))
if(J.o(a3.h(a2,"status"),"paid"))a0+=a4
if(J.o(a3.h(a2,"status"),"paid")&&a3.av(a2,"released_at")&&a3.h(a2,"released_at")==null){i+=a4
if(b3){a5=J.o(a3.h(a2,"type"),"deposit")
a6=A.w(a3.h(a2,"paid_at"))
a7=A.cV(a6==null?"":a6)
a6=A.w(g.h(h,"event_date"))
a8=A.cV(a6==null?"":a6)
a6=A.cZy(n.a(g.h(h,"events")),n.a(g.h(h,"profiles")))
if(a5)a9=a7==null?null:a7.e8(1728e8)
else a9=a8==null?null:a8.e8(2592e8)
q.push(new B.Eg(a6,a5,a4,a9))}}if(J.o(a3.h(a2,"status"),"pending")&&J.o(a3.h(a2,"type"),"deposit"))a1+=a4}l+=a0
k+=a1
b0=f-a0-a1
if(b0>0.009)j+=b0}C.e.cu(q,new B.cMi())
v=new B.Lp(q,k,j,i)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$1,w)},
$S:z+0}
B.cMi.prototype={
$2(d,e){var x,w=d.d
if(w==null)w=A.bw(9999,1,1,0,0)
x=e.d
return w.bA(0,x==null?A.bw(9999,1,1,0,0):x)},
$S:z+1}
B.bnF.prototype={
$1(d){return d.c===this.a},
$S:z+2}
B.bnG.prototype={
$0(){return D.a25},
$S:z+3}
B.chA.prototype={
$1(d){var x,w=null,v=this.b,u=A.h(A.aL(v.Q/100,!0),w,w,w,w,D.c3a,w,w)
v=v.y
if(v==null)v="\u2014"
x=y.p
return new A.f_(D.ccP,A.x(A.a([u,C.T,new B.ZD(F.lP,"Para o IBAN \u2022\u2022\u2022\u2022 "+v,w),C.M,D.cob,C.M,D.coa],x),C.E,C.h,C.I),A.a([new A.am(A.cR(C.d3,w,w,new B.chy(d),w,w),w),new A.am(A.bE(D.cd4,new B.chz(d),w),w)],x),w)},
$S:19}
B.chy.prototype={
$0(){return A.ao(this.a,!1).ao(!1)},
$S:0}
B.chz.prototype={
$0(){return A.ao(this.a,!1).ao(!0)},
$S:0}
B.chB.prototype={
$0(){return this.a.w=!0},
$S:0}
B.chC.prototype={
$0(){return this.a.w=!1},
$S:0}
B.chx.prototype={
$1(d){return new B.P_(this.a,null)},
$S:z+4}
B.chI.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.a.gS()
t=$.zh()
u.ak(t)
u.ak($.cUZ())
x=2
return A.d(u.a0(0,t.gdN(),y.P),$async$$0)
case 2:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
B.chE.prototype={
$0(){var x=this.a,w=A.ae(x).c
w===$&&A.b()
return w.hr()?A.ae(x).ao(null):A.ae(x).bQ(0,"/partner-home",null)},
$S:0}
B.chH.prototype={
$0(){return new A.S(new A.a3(40,40,40,40),C.a8C,null)},
$S:86}
B.chG.prototype={
$2(d,e){var x=d instanceof E.x6?G.aVj(d.a):"N\xe3o foi poss\xedvel carregar os pagamentos."
return new B.XV(x,new B.chD(this.a),null)},
$S:z+5}
B.chD.prototype={
$0(){return this.a.gS().ak($.zh())},
$S:0}
B.chF.prototype={
$1(d){var x=d.a&&d.b,w=this.a
return x?w.aRn(d):w.b8w(d)},
$S:z+6}
B.chw.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
B.chr.prototype={
$0(){return this.a.Et(this.b)},
$S:0}
B.chs.prototype={
$0(){return this.a.Et(this.b)},
$S:0}
B.cht.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
B.chu.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
B.chv.prototype={
$0(){return this.a.Kd(this.b)},
$S:0}
B.c6_.prototype={
$1(d){return C.f.aO(C.j.k(A.aw(d)),2,"0")+"/"+C.f.aO(C.j.k(A.aq(d)),2,"0")},
$S:147}
B.cAY.prototype={
$1(d){return A.aL(d,!1)},
$S:166}
B.caA.prototype={
$0(){var x=this.a
return x.p(new B.caz(x,this.b))},
$S:0}
B.caz.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.caB.prototype={
$0(){return A.ao(this.a,!1).by()},
$S:0}
B.caC.prototype={
$0(){return A.ao(this.b,!1).ao(this.a.gbho())},
$S:0}
B.cFO.prototype={
$1(d){return this.aF3(d)},
aF3(d){var x=0,w=A.n(y.i),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.R("partner_charges").al(0,"amount, settled_amount"),$async$$1)
case 7:s=f
r=0
for(p=J.an(s);p.q();){q=p.gE(p)
o=r
n=A.aF(J.i(q,"amount"))
if(n==null)n=0
m=A.aF(J.i(q,"settled_amount"))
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
$S:184};(function installTearOffs(){var x=a._static_0
x(B,"dKE","a_v",7)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.L,[B.Eg,B.Lp,B.rz])
x(A.bz,[B.cMj,B.bnF,B.chA,B.chx,B.chF,B.c6_,B.cAY,B.cFO])
x(A.cL,[B.cMi,B.chG])
w(B.tJ,A.fj)
x(A.bM,[B.bnG,B.chy,B.chz,B.chB,B.chC,B.chI,B.chE,B.chH,B.chD,B.chw,B.chr,B.chs,B.cht,B.chu,B.chv,B.caA,B.caz,B.caB,B.caC])
w(B.F8,A.dB)
w(B.aL0,A.dx)
x(A.H,[B.HA,B.ZH,B.aLt,B.ZD,B.XV,B.amT])
x(A.ew,[B.aIt,B.aRr,B.aKM])
w(B.P_,A.G)
w(B.aJN,A.Y)})()
A.bt(b.typeUniverse,JSON.parse('{"XV":{"H":[],"e":[],"f":[]},"P_":{"G":[],"e":[],"f":[]},"F8":{"G":[],"e":[],"f":[]},"aL0":{"Y":["F8"]},"HA":{"H":[],"e":[],"f":[]},"aIt":{"G":[],"e":[],"f":[]},"aRr":{"G":[],"e":[],"f":[]},"ZH":{"H":[],"e":[],"f":[]},"aLt":{"H":[],"e":[],"f":[]},"ZD":{"H":[],"e":[],"f":[]},"aJN":{"Y":["P_"]},"aKM":{"G":[],"e":[],"f":[]},"amT":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{I:x("ax<mK>"),l:x("ax<f7>"),Q:x("ax<Lp>"),Z:x("ax<T>"),P:x("D<mK>"),b:x("r<Eg>"),O:x("r<+(b2,c)>"),s:x("r<c>"),p:x("r<e>"),S:x("r<rz>"),a:x("a5<c,@>"),w:x("dC"),L:x("Lp"),T:x("tJ"),e:x("lV"),N:x("c"),z:x("rz"),q:x("dj"),y:x("C"),i:x("T"),A:x("@"),g:x("t<@>?"),h:x("a5<c,@>?"),X:x("L?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ceL=new A.E("Recebe pagamentos na app",null,C.jp,null,null,null,null,null,null,null)
D.ccM=new A.E("Os clientes pagam dentro da \xc0 Nossa! e o dinheiro vai para a tua conta.",null,N.Iz,null,null,null,null,null,null,null)
D.bvk=x([D.ceL,C.aC,D.ccM],y.p)
D.apg=new A.hW(C.au,C.h,C.l,C.G,null,C.ca,null,0,D.bvk,null)
D.arW=new A.a3(0,8,0,40)
D.atj=new A.a3(20,4,20,0)
D.aBW=new A.b2(57389,"HeroiconsSolid",null,!1)
D.bz4=x([],y.b)
D.a24=new B.tJ("manual","Manual","Levantas quando quiseres, com o bot\xe3o Levantar",0,"manual")
D.a25=new B.tJ("daily","Autom\xe1tico, di\xe1rio","A Stripe envia o saldo dispon\xedvel todos os dias",1,"daily")
D.bM0=new B.tJ("weekly","Autom\xe1tico, semanal","Todas as sextas-feiras",2,"weekly")
D.bM_=new B.tJ("monthly","Autom\xe1tico, mensal","No dia 1 de cada m\xeas",3,"monthly")
D.WL=x([D.a24,D.a25,D.bM0,D.bM_],A.B("r<tJ>"))
D.aHj=new A.lj("Pagamentos","O que recebeste e o que est\xe1 para chegar.",null)
D.bK_=new A.S(C.ak,D.aHj,null)
D.azY=new H.DQ("Lucros e clientes",!0,B.dKE(),null)
D.bC1=x([D.azY],y.p)
D.bTS=new A.c1("Exportar",null,D.bC1,16,null)
D.bKx=new A.S(C.by,D.bTS,null)
D.bQZ=new A.Z(C.fi,"Acompanha o estado em Pagamentos \u203a Levantamentos.")
D.cme=new B.aIt(null)
D.bxr=x([D.cme],y.p)
D.bTT=new A.c1("A caminho",null,D.bxr,16,null)
D.coU=new B.aRr(null)
D.bxs=x([D.coU],y.p)
D.bTW=new A.c1("Por cobrar",null,D.bxs,16,null)
D.bTZ=new A.MM("Como funciona",null,null)
D.ccK=new A.E("N\xe3o foi poss\xedvel levantar. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.bYB=new A.bH(D.ccK,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.y,null)
D.c3a=new A.O(!0,C.x,null,null,null,null,36,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cc6=new A.E("Dispon\xedvel para receber",null,C.is,null,null,null,null,null,null,null)
D.ccP=new A.E("Levantar saldo",null,null,null,null,null,null,null,null,null)
D.cd4=new A.E("Levantar",null,null,null,null,null,null,null,null,null)
D.cdH=new A.E("Modo de levantamento",null,null,null,null,null,null,null,null,null)
D.cnr=new B.aKM(null)
D.cnV=new B.rz("Ainda n\xe3o fizeste nenhum levantamento.",null,null,null)
D.cnW=new B.rz("Nada a caminho","Os pagamentos aparecem aqui quando os clientes pagam.",null,null)
D.coa=new B.ZD(Q.E0,"Sem custos de levantamento",null)
D.cob=new B.ZD(C.fi,"Chega em 1 a 3 dias \xfateis",null)
D.cot=new B.ZH(1,C.eU,"Os clientes pagam na app","O sinal e o restante entram no teu saldo, j\xe1 sem a taxa de servi\xe7o.",null)
D.cow=new B.ZH(2,F.lP,"Levantas para o IBAN","Um toque em Levantar e o dinheiro chega em 1 a 3 dias \xfateis.",null)
D.coE=new B.ZH(0,T.OO,"Confirma os teus dados","Identidade, morada e IBAN \u2014 pedidos pela Stripe, cerca de 5 minutos.",null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_1","cUZ",()=>A.ez(new B.cMj(),null,!1,null,null,y.L))
x($,"dX_","dlT",()=>C.bG.$1$1(new B.cFO(),y.i))})()};
(a=>{a["1dzTuJZijfYXgwtKjR3lwrjakgY="]=a.current})($__dart_deferred_initializers__);