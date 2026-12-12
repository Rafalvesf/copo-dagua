((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,L,M,F,N,G,O,I,H,B={Eh:function Eh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},Lr:function Lr(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},cMy:function cMy(){},cMx:function cMx(){},
d7V(d){return C.e.he(D.WO,new B.bnE(d),new B.bnF())},
cSz(d){var x=0,w=A.n(y.H)
var $async$cSz=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=2
return A.d(E.HM(A.R(["action","schedule","interval",d.c],y.N,y.A)),$async$cSz)
case 2:return A.l(null,w)}})
return A.m($async$cSz,w)},
tJ:function tJ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
bnE:function bnE(d){this.a=d},
bnF:function bnF(){},
dvM(){return new B.F9(null)},
dCT(d){var x
switch(d){case"weekly":x="\xe0s sextas-feiras"
break
case"monthly":x="no dia 1 de cada m\xeas"
break
default:x="todos os dias"
break}return x},
F9:function F9(d){this.a=d},
aL6:function aL6(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
chO:function chO(d,e){this.a=d
this.b=e},
chM:function chM(d){this.a=d},
chN:function chN(d){this.a=d},
chP:function chP(d){this.a=d},
chQ:function chQ(d){this.a=d},
chL:function chL(d){this.a=d},
chW:function chW(d){this.a=d},
chS:function chS(d){this.a=d},
chV:function chV(){},
chU:function chU(d){this.a=d},
chR:function chR(d){this.a=d},
chT:function chT(d){this.a=d},
chK:function chK(d){this.a=d},
chF:function chF(d,e){this.a=d
this.b=e},
chG:function chG(d,e){this.a=d
this.b=e},
chH:function chH(d){this.a=d},
chI:function chI(d){this.a=d},
chJ:function chJ(d,e){this.a=d
this.b=e},
ry:function ry(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
HB:function HB(d,e){this.c=d
this.a=e},
aIy:function aIy(d){this.a=d},
c6e:function c6e(){},
aRx:function aRx(d){this.a=d},
cBd:function cBd(){},
ZJ:function ZJ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aLz:function aLz(d,e,f){this.c=d
this.e=e
this.a=f},
ZF:function ZF(d,e,f){this.c=d
this.d=e
this.a=f},
XV:function XV(d,e,f){this.c=d
this.d=e
this.a=f},
P4:function P4(d,e){this.c=d
this.a=e},
aJS:function aJS(){this.d=$
this.c=this.a=null},
caQ:function caQ(d,e){this.a=d
this.b=e},
caP:function caP(d,e){this.a=d
this.b=e},
caR:function caR(d){this.a=d},
caS:function caS(d,e){this.a=d
this.b=e},
cG3:function cG3(){},
aKS:function aKS(d){this.a=d},
amZ:function amZ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a_x(){var x=0,w=A.n(y.e),v,u,t,s,r,q,p,o,n,m
var $async$a_x=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(H.alh(),$async$a_x)
case 3:u=$.P()
t=u.b
t===$&&A.b()
s=t.gbt().e.a
r=(s==null?null:s.r).a
x=4
return A.d(t.R("partner_profiles").al(0,"business_name").V("id",r).c8(),$async$a_x)
case 4:q=e
t=q==null?null:J.i(q,"business_name")
p=H
o=J.cy(t==null?"Parceiro":t)
n="Lucros e clientes"
x=5
return A.d(u.b.R("bookings").al(0,"*, events(partner_name_1, partner_name_2, location), proposals(title)").V("partner_id",r).cL(0,"event_date",!1),$async$a_x)
case 5:m=e
x=6
return A.d(u.b.R("payments").al(0,"booking_id, type, status, amount, paid_at, due_at, provider").V("partner_id",r).Ys("booking_id","is",null).tx(0,"created_at"),$async$a_x)
case 6:v=p.cZO(o,n,m,e,!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$a_x,w)}},D,P,Q,R,S,T,K,U
J=c[1]
A=c[0]
C=c[2]
E=c[126]
L=c[92]
M=c[364]
F=c[269]
N=c[366]
G=c[106]
O=c[208]
I=c[145]
H=c[132]
B=a.updateHolder(c[38],B)
D=c[363]
P=c[111]
Q=c[263]
R=c[365]
S=c[189]
T=c[331]
K=c[147]
U=c[160]
B.Eh.prototype={}
B.Lr.prototype={}
B.tJ.prototype={
I(){return"PayoutMode."+this.b}}
B.F9.prototype={
P(){return new B.aL6()}}
B.aL6.prototype={
Eu(d){return this.bmr(d)},
bmr(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Eu=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:i=r.c
i.toString
x=3
return A.d(A.hf(!0,new B.chO(r,d),i,y.y),$async$Eu)
case 3:if(f!==!0||r.c==null){x=1
break}r.p(new B.chP(r))
u=5
x=8
return A.d(L.aW0(d.Q),$async$Eu)
case 8:q=f
if(r.c==null){s=[1]
x=6
break}r.gS().ak($.zi())
p=q.c
i=r.c
i.toString
n=A.aL(q.b/100,!0)
m=A.aL(q.b/100,!0)
l=p==null?"Chega em 1 a 3 dias \xfateis.":"Previsto at\xe9 "+C.f.aO(C.j.k(A.aw(p)),2,"0")+"/"+C.f.aO(C.j.k(A.aq(p)),2,"0")+"."
k=d.y
if(k==null)k="\u2014"
k=A.a([new A.W(O.ic,l),new A.W(F.lP,"IBAN \u2022\u2022\u2022\u2022 "+k),D.bR2],y.O)
A.ae(i).ag("/pay/done",new P.a6t("","",n,"Levantamento pedido!",m+" a caminho do teu IBAN",k,"Ver pagamentos","/partner-payments","Voltar ao in\xedcio","/partner-home"),y.X)
s.push(7)
x=6
break
case 5:u=4
h=t.pop()
i=A.a9(h)
if(i instanceof E.x8){o=i
i=r.c
if(i!=null)i.O(y.q).f.a4(A.c8(null,null,null,null,null,C.y,null,A.h(G.aVp(o.a),null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))}else{i=r.c
if(i!=null)i.O(y.q).f.a4(D.bYF)}s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.p(new B.chQ(r))
x=s.pop()
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Eu,w)},
Kd(d){return this.bd_(d)},
bd_(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Kd=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=B.d7V(d.ax)
n=s.c
n.toString
x=3
return A.d(A.bP(null,new B.chL(o),!1,n,!0,!1,null,y.T),$async$Kd)
case 3:r=f
if(r==null||r===o||s.c==null){x=1
break}u=5
x=8
return A.d(B.cSz(r),$async$Kd)
case 8:s.gS().ak($.zi())
n=s.c
if(n!=null)n.O(y.q).f.a4(A.c8(null,null,null,null,null,C.y,null,A.h("Levantamentos: "+r.d.toLowerCase(),null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
u=2
x=7
break
case 5:u=4
m=t.pop()
n=A.a9(m)
if(n instanceof E.x8){q=n
n=s.c
if(n!=null)n.O(y.q).f.a4(A.c8(null,null,null,null,null,C.y,null,A.h(G.aVp(q.a),null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))}else{n=s.c
if(n!=null)n.O(y.q).f.a4(S.HU)}x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Kd,w)},
t(d){var x=this,w=null,v=x.gS().G($.zi(),y.I),u=$.ay,t=D.arW.C(0,new A.a3(0,A.aS(d,C.b3,y.w).w.r.b,0,0)),s=y.p
return A.cO(w,C.bz,A.bF(!0,A.B3(A.cX(A.a([new A.S(D.atj,A.L(A.a([new U.Uk(new B.chS(d),w)],s),C.u,C.h,C.l,0,w),w),D.bK0,new A.S(C.bx,A.hA(v,new B.chT(x),new B.chU(x),new B.chV(),!1,!0,!1),w),D.bKA],s),w,t,w,w,!1,!1),u,new B.chW(x)),w,C.Y,!1),!0,w)},
b8x(d){var x,w=null,v=A.a2(22)
v=A.z(w,D.api,C.r,w,w,new A.Q(C.t,w,A.aW(C.be,1),v,w,w,C.z),w,w,w,C.bu,w,w,w)
x=d.a?"Continuar ativa\xe7\xe3o":"Ativar pagamentos"
return A.x(A.a([v,D.bU1,D.coE,C.ad,D.cot,C.ad,D.cow,C.bs,new B.aLz(x,new B.chK(this),w)],y.p),C.E,C.h,C.l)},
aRp(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="A pedir\u2026",j=d.d,i=j&&d.Q>0&&!m.w,h=A.a2(22),g=A.a2(999)
g=A.z(l,A.h(d.c&&j?"Pagamentos ativos":"Em verifica\xe7\xe3o",l,l,l,l,C.jo,l,l),C.r,l,l,new A.Q(C.d5,l,l,g,l,l,C.z),l,l,l,C.dI,l,l,l)
x=d.Q
w=x/100
v=A.h(A.aL(w,!0),l,l,l,l,C.mx,l,l)
u=A.a([],y.s)
t=d.as
if(t>0)u.push("A chegar "+A.aL(t/100,!0)+".")
t=d.ax
s=t==="manual"
r=!s
if(r&&d.y!=null)u.push("Vai sozinho para a conta terminada em "+A.p(d.y)+" "+B.dCT(t)+".")
if(s&&d.y!=null)u.push("Levantas para a conta terminada em "+A.p(d.y)+".")
q=y.p
u=A.a([g,C.ad,D.cc9,C.aA,v,C.M,A.h(C.e.a0(u," "),l,l,l,l,C.hn,l,l)],q)
if(r&&j&&x>0){g=m.w?k:"Levantar j\xe1 "+A.aL(w,!0)
C.e.n(u,A.a([C.aD,new K.tF(g,i?new B.chF(m,d):l,!0,!1,l)],q))}if(s){if(m.w)j=k
else if(!j)j="Levantamentos por ativar"
else j=x>0?"Levantar "+A.aL(w,!0):"Sem saldo para levantar"
C.e.n(u,A.a([C.aD,new K.tF(j,i?new B.chG(m,d):l,!1,!1,l)],q))}j=A.a([A.z(l,A.x(u,C.G,C.h,C.l),C.r,l,l,new A.Q(C.t,l,l,h,l,l,C.z),l,l,l,C.bu,l,l,l),D.cnq],q)
if(d.gG8())C.e.n(j,A.a([C.S,new B.amZ("A Stripe precisa de mais dados para n\xe3o parar os pagamentos.","Completar",new B.chH(m),C.ed,l)],q))
j.push(D.bTW)
j.push(D.bTZ)
h=y.S
g=A.a([],h)
x=d.at
w=x.length
if(w===0)g.push(D.cnT)
else for(p=0;p<x.length;x.length===w||(0,A.I)(x),++p){o=x[p]
v=A.aL(o.b/100,!0)
n=o.d
if(n==null)n=o.c
u=n==null?"":C.f.aO(C.j.k(A.aw(n)),2,"0")+"/"+C.f.aO(C.j.k(A.aq(n)),2,"0")+"/"+A.aC(n)
g.push(new B.ry(v,u,o.gPG(),l))}j.push(new A.c1("Levantamentos",l,A.a([new B.HB(g,l)],q),16,l))
g=d.y
if(g==null)g=d.gG8()?"Em falta":""
else g="terminado em "+g
j.push(new A.c1("Conta",l,A.a([new B.HB(A.a([new B.ry("Dados e IBAN",l,g,new B.chI(m)),new B.ry("Modo de levantamento",l,B.d7V(t).d,new B.chJ(m,d))],h),l)],q),16,l))
return A.x(j,C.E,C.h,C.l)}}
B.ry.prototype={}
B.HB.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o=null,n=y.p,m=A.a([],n)
for(x=this.c,w=A.ef(x,0,y.z),v=J.ao(w.a),u=w.b,w=new A.bN(v,u,A.u(w).i("bN<1>"));w.q();){t=w.c
t=t>=0?new A.W(u+t,v.gD(v)):A.ak(A.c_())
s=t.b
r=s.d
t=t.a<x.length-1?M.pq:o
q=A.a([A.h(s.a,o,o,o,o,C.a6,o,o)],n)
p=s.b
if(p!=null&&p.length!==0)q.push(A.h(p,o,o,o,o,C.it,o,o))
q=A.a([new A.bK(1,C.au,A.x(q,C.G,C.bU,C.l),o)],n)
p=s.c
if(p!=null&&p.length!==0)q.push(A.h(p,o,o,o,o,C.l5,o,o))
if(r!=null)C.e.n(q,A.a([C.bf,C.ig],n))
m.push(A.d4(C.by,A.z(o,A.L(q,C.u,C.h,C.l,0,o),C.r,o,C.cL,t,o,o,o,o,o,o,o),C.a0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,r,o,o,o,o,o,o,!1,C.aZ))}return A.z(o,A.x(m,C.u,C.h,C.l),C.r,o,o,o,o,o,o,C.Y,o,o,o)}}
B.aIy.prototype={
b7(d,e){var x,w,v,u,t,s,r=null,q=e.G($.cVh(),y.Q),p=q.gv(q)
q=p==null
x=q?r:p.a
if(x==null)x=D.bz9
w=new B.c6e()
if(x.length===0){q=q?r:p.e
return new B.HB(A.a([(q==null?0:q)>0.009?new B.ry("Pago, por libertar",r,A.aL(p.e,!1),r):D.cnU],y.S),r)}q=A.a([],y.S)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.I)(x),++u){t=x[u]
if(t.b){s=t.d
s=s==null?"Sinal, liberta em 48 h":"Sinal, liberta a "+A.p(w.$1(s.dH()))}else{s=t.d
s=s==null?"Resto, 3 dias depois do evento":"Resto, liberta a "+A.p(w.$1(s.dH()))}q.push(new B.ry(t.a,s,A.aL(t.c,!0),r))}return new B.HB(q,r)}}
B.aRx.prototype={
b7(d,e){var x,w,v=null,u=e.G($.cVh(),y.Q),t=u.gv(u)
u=e.G($.d2o(),y.l)
x=u.gv(u)
if(x==null)x=C.ff
u=t==null
w=u?v:t.c
w=A.aL(w==null?0:w,!1)
u=u?v:t.d
u=A.a([new B.ry("Sinais por pagar","Os clientes ainda n\xe3o pagaram",w,v),new B.ry("Restante por cobrar","Pago at\xe9 30 dias antes do evento",A.aL(u==null?0:u,!1),v)],y.S)
return A.x(A.a([new B.HB(u,v),C.M,A.h("O sinal \xe9 libertado 48 h depois de o cliente o pagar; o restante, 3 dias depois do evento."+(x.a.length===0&&x.b<=0?"":" Valores antes da taxa da \xc0 Nossa! ("+x.My(new B.cBd())+" do valor da reserva, IVA inclu\xeddo), descontada nessa altura."),v,v,v,v,C.hn,v,v)],y.p),C.E,C.h,C.l)}}
B.ZJ.prototype={
t(d){var x=this,w=null,v=I.cUq(w,22,1),u=y.p
return A.z(w,A.L(A.a([A.Wi(x.d,C.W3[C.j.aD(x.c,4)]),C.aj,A.a5(A.x(A.a([A.h(x.e,w,w,w,w,C.e0,w,w),C.aS,A.h(x.f,w,w,w,w,C.a9V,w,w)],u),C.G,C.h,C.l),1)],u),C.u,C.h,C.l,0,w),C.r,w,w,v,w,w,w,C.cN,w,w,w)}}
B.aLz.prototype={
t(d){var x=null,w=A.cd(C.x,C.x.c3(0.35),C.t,C.t,x,x,C.aa,x,x,C.p0),v=A.a([],y.p)
v.push(new A.da(1,C.bc,A.h(this.c,1,C.a1,x,x,x,x,x),x))
return A.aG(new A.am(A.bE(A.L(v,C.u,C.h,C.I,0,x),this.e,w),x),54,x)}}
B.ZF.prototype={
t(d){var x=null
return A.L(A.a([A.b_(this.c,$.ay,x,x,18),C.ac,A.a5(A.h(this.d,x,x,x,x,C.Iv,x,x),1)],y.p),C.u,C.h,C.l,0,x)}}
B.XV.prototype={
t(d){var x=null,w=I.cUq(x,22,1)
return A.z(x,A.x(A.a([A.h(this.c,x,x,x,x,C.mu,C.a3,x),new A.am(A.cR(C.t9,x,x,this.d,x,x),x)],y.p),C.u,C.h,C.l),C.r,x,x,w,x,x,x,C.bu,x,x,x)}}
B.P4.prototype={
P(){return new B.aJS()}}
B.aJS.prototype={
gbhp(){var x=this.d
return x===$?this.d=this.a.c:x},
t(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.p,k=A.a([],l)
for(x=0;x<4;++x){w=D.WO[x]
v=n.d
if(v===$){v=n.d=n.a.c
u=v}else u=v
t=v===w?$.ay:m
s=u===w?2:1
r=new A.ba(18,18)
if(t==null)t=m
else{q=new A.b9(t,s,C.af,-1)
t=new A.dN(q,q,q,q)}s=w===D.a29?D.aBX:C.DU
s=A.b_(s,$.ay,m,m,m)
p=A.x(A.a([A.h(w.d,m,m,m,m,C.e0,m,m),A.h(w.e,m,m,m,m,C.bl,m,m)],l),C.G,C.h,C.l)
v=n.d
if(v===$){v=n.d=n.a.c
u=v}else u=v
o=v===w?C.h7:R.P0
C.e.n(k,A.a([A.d4(m,A.fv(m,A.L(A.a([s,C.aj,new A.bK(1,C.au,p,m),A.b_(o,u===w?$.ay:C.cd,m,m,m)],l),C.u,C.h,C.l,0,m),m,C.aM,new A.Q(C.t,m,t,new A.cI(r,r,r,r),C.cI,m,C.z),C.cy,m,m,m,C.el,m),C.a0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new B.caQ(n,w),m,m,m,m,m,m,!1,C.aZ),C.M],l))}return new A.f0(D.cdK,A.x(k,C.u,C.h,C.I),A.a([new A.am(A.cR(C.d1,m,m,new B.caR(d),m,m),m),new A.am(A.bE(C.dz,new B.caS(n,d),m),m)],l),m)}}
B.aKS.prototype={
b7(d,e){var x=null,w=e.G($.dmf(),y.Z),v=w.gv(w)
if(v==null)v=0
if(v<=0.004)return C.a9
return new A.S(C.jN,A.nw(A.h("Taxas de servi\xe7o de reservas que cancelaste: "+A.aL(v,!0)+". S\xe3o descontadas nos pr\xf3ximos pagamentos.",x,x,x,x,C.a9N,x,x),C.t,C.el,14,C.ed),x)}}
B.amZ.prototype={
t(d){var x=this,w=null,v=x.f,u=A.a5(A.h(x.c,2,C.a1,w,w,C.dn,w,w),1),t=A.a2(16)
return A.d4(C.by,A.nw(A.L(A.a([new A.CU(v,w),C.ac,u,C.ac,A.z(C.J,A.h(x.d,w,w,w,w,C.kg,w,w),C.r,w,w,new A.Q(C.x,w,w,t,w,w,C.z),w,32,w,C.cz,w,w,w)],y.p),C.u,C.h,C.l,0,w),C.t,C.Nm,14,v),C.a0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,x.e,w,w,w,w,w,w,!1,C.aZ)}}
var z=a.updateTypes(["D<Lr>(at)","v(Eh,Eh)","C(tJ)","tJ()","P4(N)","XV(M,c6)","e(mL)","D<lU>()"])
B.cMy.prototype={
$1(d){return this.aGo(d)},
aGo(b6){var x=0,w=A.n(y.L),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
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
x=A.a9(b4) instanceof A.cP?8:10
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
x=A.a9(b5) instanceof A.cP?16:18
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
a6=A.cZS(n.a(g.h(h,"events")),n.a(g.h(h,"profiles")))
if(a5)a9=a7==null?null:a7.e8(1728e8)
else a9=a8==null?null:a8.e8(2592e8)
q.push(new B.Eh(a6,a5,a4,a9))}}if(J.o(a3.h(a2,"status"),"pending")&&J.o(a3.h(a2,"type"),"deposit"))a1+=a4}l+=a0
k+=a1
b0=f-a0-a1
if(b0>0.009)j+=b0}C.e.cI(q,new B.cMx())
v=new B.Lr(q,k,j,i)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$1,w)},
$S:z+0}
B.cMx.prototype={
$2(d,e){var x,w=d.d
if(w==null)w=A.bA(9999,1,1,0,0)
x=e.d
return w.bA(0,x==null?A.bA(9999,1,1,0,0):x)},
$S:z+1}
B.bnE.prototype={
$1(d){return d.c===this.a},
$S:z+2}
B.bnF.prototype={
$0(){return D.a2a},
$S:z+3}
B.chO.prototype={
$1(d){var x,w=null,v=this.b,u=A.h(A.aL(v.Q/100,!0),w,w,w,w,D.c3b,w,w)
v=v.y
if(v==null)v="\u2014"
x=y.p
return new A.f0(D.ccS,A.x(A.a([u,C.S,new B.ZF(F.lP,"Para o IBAN \u2022\u2022\u2022\u2022 "+v,w),C.M,D.cob,C.M,D.coa],x),C.E,C.h,C.I),A.a([new A.am(A.cR(C.d1,w,w,new B.chM(d),w,w),w),new A.am(A.bE(D.cd8,new B.chN(d),w),w)],x),w)},
$S:19}
B.chM.prototype={
$0(){return A.an(this.a,!1).ao(!1)},
$S:0}
B.chN.prototype={
$0(){return A.an(this.a,!1).ao(!0)},
$S:0}
B.chP.prototype={
$0(){return this.a.w=!0},
$S:0}
B.chQ.prototype={
$0(){return this.a.w=!1},
$S:0}
B.chL.prototype={
$1(d){return new B.P4(this.a,null)},
$S:z+4}
B.chW.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.a.gS()
t=$.zi()
u.ak(t)
u.ak($.cVh())
x=2
return A.d(u.a1(0,t.gdO(),y.P),$async$$0)
case 2:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
B.chS.prototype={
$0(){var x=this.a,w=A.ae(x).c
w===$&&A.b()
return w.hs()?A.ae(x).ao(null):A.ae(x).bQ(0,"/partner-home",null)},
$S:0}
B.chV.prototype={
$0(){return new A.S(new A.a3(40,40,40,40),C.a8G,null)},
$S:90}
B.chU.prototype={
$2(d,e){var x=d instanceof E.x8?G.aVp(d.a):"N\xe3o foi poss\xedvel carregar os pagamentos."
return new B.XV(x,new B.chR(this.a),null)},
$S:z+5}
B.chR.prototype={
$0(){return this.a.gS().ak($.zi())},
$S:0}
B.chT.prototype={
$1(d){var x=d.a&&d.b,w=this.a
return x?w.aRp(d):w.b8x(d)},
$S:z+6}
B.chK.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
B.chF.prototype={
$0(){return this.a.Eu(this.b)},
$S:0}
B.chG.prototype={
$0(){return this.a.Eu(this.b)},
$S:0}
B.chH.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
B.chI.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
B.chJ.prototype={
$0(){return this.a.Kd(this.b)},
$S:0}
B.c6e.prototype={
$1(d){return C.f.aO(C.j.k(A.aw(d)),2,"0")+"/"+C.f.aO(C.j.k(A.aq(d)),2,"0")},
$S:137}
B.cBd.prototype={
$1(d){return A.aL(d,!1)},
$S:160}
B.caQ.prototype={
$0(){var x=this.a
return x.p(new B.caP(x,this.b))},
$S:0}
B.caP.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.caR.prototype={
$0(){return A.an(this.a,!1).by()},
$S:0}
B.caS.prototype={
$0(){return A.an(this.b,!1).ao(this.a.gbhp())},
$S:0}
B.cG3.prototype={
$1(d){return this.aF4(d)},
aF4(d){var x=0,w=A.n(y.i),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.R("partner_charges").al(0,"amount, settled_amount"),$async$$1)
case 7:s=f
r=0
for(p=J.ao(s);p.q();){q=p.gD(p)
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
$S:180};(function installTearOffs(){var x=a._static_0
x(B,"dL1","a_x",7)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.M,[B.Eh,B.Lr,B.ry])
x(A.bt,[B.cMy,B.bnE,B.chO,B.chL,B.chT,B.c6e,B.cBd,B.cG3])
x(A.cJ,[B.cMx,B.chU])
w(B.tJ,A.fk)
x(A.bU,[B.bnF,B.chM,B.chN,B.chP,B.chQ,B.chW,B.chS,B.chV,B.chR,B.chK,B.chF,B.chG,B.chH,B.chI,B.chJ,B.caQ,B.caP,B.caR,B.caS])
w(B.F9,A.dF)
w(B.aL6,A.dA)
x(A.G,[B.HB,B.ZJ,B.aLz,B.ZF,B.XV,B.amZ])
x(A.eK,[B.aIy,B.aRx,B.aKS])
w(B.P4,A.H)
w(B.aJS,A.a0)})()
A.bD(b.typeUniverse,JSON.parse('{"XV":{"G":[],"e":[],"f":[]},"P4":{"H":[],"e":[],"f":[]},"F9":{"H":[],"e":[],"f":[]},"aL6":{"a0":["F9"]},"HB":{"G":[],"e":[],"f":[]},"aIy":{"H":[],"e":[],"f":[]},"aRx":{"H":[],"e":[],"f":[]},"ZJ":{"G":[],"e":[],"f":[]},"aLz":{"G":[],"e":[],"f":[]},"ZF":{"G":[],"e":[],"f":[]},"aJS":{"a0":["P4"]},"aKS":{"H":[],"e":[],"f":[]},"amZ":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{I:x("ax<mL>"),l:x("ax<fo>"),Q:x("ax<Lr>"),Z:x("ax<T>"),P:x("D<mL>"),b:x("r<Eh>"),O:x("r<+(b2,c)>"),s:x("r<c>"),p:x("r<e>"),S:x("r<ry>"),a:x("a4<c,@>"),w:x("dS"),L:x("Lr"),T:x("tJ"),e:x("lU"),N:x("c"),z:x("ry"),q:x("dk"),y:x("C"),i:x("T"),A:x("@"),g:x("t<@>?"),h:x("a4<c,@>?"),X:x("M?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ceN=new A.F("Recebe pagamentos na app",null,C.jq,null,null,null,null,null,null,null)
D.ccP=new A.F("Os clientes pagam dentro da \xc0 Nossa! e o dinheiro vai para a tua conta.",null,N.Iy,null,null,null,null,null,null,null)
D.bvn=x([D.ceN,C.aA,D.ccP],y.p)
D.api=new A.hX(C.at,C.h,C.l,C.G,null,C.cf,null,0,D.bvn,null)
D.arW=new A.a3(0,8,0,40)
D.atj=new A.a3(20,4,20,0)
D.aBX=new A.b2(57389,"HeroiconsSolid",null,!1)
D.bz9=x([],y.b)
D.a29=new B.tJ("manual","Manual","Levantas quando quiseres, com o bot\xe3o Levantar",0,"manual")
D.a2a=new B.tJ("daily","Autom\xe1tico, di\xe1rio","A Stripe envia o saldo dispon\xedvel todos os dias",1,"daily")
D.bM4=new B.tJ("weekly","Autom\xe1tico, semanal","Todas as sextas-feiras",2,"weekly")
D.bM3=new B.tJ("monthly","Autom\xe1tico, mensal","No dia 1 de cada m\xeas",3,"monthly")
D.WO=x([D.a29,D.a2a,D.bM4,D.bM3],A.B("r<tJ>"))
D.aHp=new A.li("Pagamentos","O que recebeste e o que est\xe1 para chegar.",null)
D.bK0=new A.S(C.ak,D.aHp,null)
D.azY=new H.DR("Lucros e clientes",!0,B.dL1(),null)
D.bC3=x([D.azY],y.p)
D.bTV=new A.c1("Exportar",null,D.bC3,16,null)
D.bKA=new A.S(C.bx,D.bTV,null)
D.bR2=new A.W(C.fh,"Acompanha o estado em Pagamentos \u203a Levantamentos.")
D.cme=new B.aIy(null)
D.bxv=x([D.cme],y.p)
D.bTW=new A.c1("A caminho",null,D.bxv,16,null)
D.coT=new B.aRx(null)
D.bxw=x([D.coT],y.p)
D.bTZ=new A.c1("Por cobrar",null,D.bxw,16,null)
D.bU1=new A.MQ("Como funciona",null,null)
D.ccN=new A.F("N\xe3o foi poss\xedvel levantar. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.bYF=new A.bH(D.ccN,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.y,null)
D.c3b=new A.O(!0,C.x,null,null,null,null,36,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cc9=new A.F("Dispon\xedvel para receber",null,C.it,null,null,null,null,null,null,null)
D.ccS=new A.F("Levantar saldo",null,null,null,null,null,null,null,null,null)
D.cd8=new A.F("Levantar",null,null,null,null,null,null,null,null,null)
D.cdK=new A.F("Modo de levantamento",null,null,null,null,null,null,null,null,null)
D.cnq=new B.aKS(null)
D.cnT=new B.ry("Ainda n\xe3o fizeste nenhum levantamento.",null,null,null)
D.cnU=new B.ry("Nada a caminho","Os pagamentos aparecem aqui quando os clientes pagam.",null,null)
D.coa=new B.ZF(Q.DV,"Sem custos de levantamento",null)
D.cob=new B.ZF(C.fh,"Chega em 1 a 3 dias \xfateis",null)
D.cot=new B.ZJ(1,C.fi,"Os clientes pagam na app","O sinal e o restante entram no teu saldo, j\xe1 sem a taxa de servi\xe7o.",null)
D.cow=new B.ZJ(2,F.lP,"Levantas para o IBAN","Um toque em Levantar e o dinheiro chega em 1 a 3 dias \xfateis.",null)
D.coE=new B.ZJ(0,T.OS,"Confirma os teus dados","Identidade, morada e IBAN \u2014 pedidos pela Stripe, cerca de 5 minutos.",null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_r","cVh",()=>A.ez(new B.cMy(),null,!1,null,null,y.L))
x($,"dXo","dmf",()=>C.bF.$1$1(new B.cG3(),y.i))})()};
(a=>{a["FBHtu6A9abpnrbdRzQxflFXBsis="]=a.current})($__dart_deferred_initializers__);