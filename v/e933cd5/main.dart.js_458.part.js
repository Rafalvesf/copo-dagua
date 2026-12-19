((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,L,M,F,N,G,I,H,C={Eq:function Eq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},LC:function LC(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},cNI:function cNI(){},cNH:function cNH(){},
d98(d){return B.e.hf(D.WR,new C.bo2(d),new C.bo3())},
cTL(d){var x=0,w=A.n(y.H)
var $async$cTL=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=2
return A.d(E.HW(A.S(["action","schedule","interval",d.c],y.N,y.A)),$async$cTL)
case 2:return A.l(null,w)}})
return A.m($async$cTL,w)},
tM:function tM(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
bo2:function bo2(d){this.a=d},
bo3:function bo3(){},
dx6(){return new C.Fj(null)},
dEf(d){var x
switch(d){case"weekly":x="\xe0s sextas-feiras"
break
case"monthly":x="no dia 1 de cada m\xeas"
break
default:x="todos os dias"
break}return x},
Fj:function Fj(d){this.a=d},
aLm:function aLm(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
civ:function civ(d,e){this.a=d
this.b=e},
cit:function cit(d){this.a=d},
ciu:function ciu(d){this.a=d},
ciw:function ciw(d){this.a=d},
cix:function cix(d){this.a=d},
cis:function cis(d){this.a=d},
ciD:function ciD(d){this.a=d},
ciz:function ciz(d){this.a=d},
ciC:function ciC(){},
ciB:function ciB(d){this.a=d},
ciy:function ciy(d){this.a=d},
ciA:function ciA(d){this.a=d},
cir:function cir(d){this.a=d},
cim:function cim(d,e){this.a=d
this.b=e},
cin:function cin(d,e){this.a=d
this.b=e},
cio:function cio(d){this.a=d},
cip:function cip(d){this.a=d},
ciq:function ciq(d,e){this.a=d
this.b=e},
rA:function rA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
HK:function HK(d,e){this.c=d
this.a=e},
aIM:function aIM(d){this.a=d},
c6H:function c6H(){},
aRS:function aRS(d){this.a=d},
cCd:function cCd(){},
ZR:function ZR(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aLR:function aLR(d,e,f){this.c=d
this.e=e
this.a=f},
ZN:function ZN(d,e,f){this.c=d
this.d=e
this.a=f},
Y5:function Y5(d,e,f){this.c=d
this.d=e
this.a=f},
Pd:function Pd(d,e){this.c=d
this.a=e},
aK6:function aK6(){this.d=$
this.c=this.a=null},
cbm:function cbm(d,e){this.a=d
this.b=e},
cbl:function cbl(d,e){this.a=d
this.b=e},
cbn:function cbn(d){this.a=d},
cbo:function cbo(d,e){this.a=d
this.b=e},
cH5:function cH5(){},
aL7:function aL7(d){this.a=d},
an7:function an7(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a_I(){var x=0,w=A.n(y.e),v,u,t,s,r,q,p,o,n,m
var $async$a_I=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(H.als(),$async$a_I)
case 3:u=$.O()
t=u.b
t===$&&A.b()
s=t.gbs().e.a
r=(s==null?null:s.r).a
x=4
return A.d(t.R("partner_profiles").aj(0,"business_name").V("id",r).c8(),$async$a_I)
case 4:q=e
t=q==null?null:J.i(q,"business_name")
p=H
o=J.cy(t==null?"Parceiro":t)
n="Lucros e clientes"
x=5
return A.d(u.b.R("bookings").aj(0,"*, events(partner_name_1, partner_name_2, location), proposals(title)").V("partner_id",r).cG(0,"event_date",!1),$async$a_I)
case 5:m=e
x=6
return A.d(u.b.R("payments").aj(0,"booking_id, type, status, amount, paid_at, due_at, provider").V("partner_id",r).Yu("booking_id","is",null).tx(0,"created_at"),$async$a_I)
case 6:v=p.d00(o,n,m,e,!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$a_I,w)}},D,O,P,Q,R,S,T,K,U
J=c[1]
A=c[0]
B=c[2]
E=c[127]
L=c[93]
M=c[363]
F=c[269]
N=c[365]
G=c[107]
I=c[146]
H=c[133]
C=a.updateHolder(c[38],C)
D=c[362]
O=c[112]
P=c[263]
Q=c[364]
R=c[188]
S=c[205]
T=c[332]
K=c[148]
U=c[162]
C.Eq.prototype={}
C.LC.prototype={}
C.tM.prototype={
I(){return"PayoutMode."+this.b}}
C.Fj.prototype={
P(){return new C.aLm()}}
C.aLm.prototype={
Er(d){return this.bmC(d)},
bmC(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Er=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:i=r.c
i.toString
x=3
return A.d(A.he(!0,new C.civ(r,d),i,y.y),$async$Er)
case 3:if(f!==!0||r.c==null){x=1
break}r.p(new C.ciw(r))
u=5
x=8
return A.d(L.aWn(d.Q),$async$Er)
case 8:q=f
if(r.c==null){s=[1]
x=6
break}r.gS().ak($.zo())
p=q.c
i=r.c
i.toString
n=A.aH(q.b/100,!0)
m=A.aH(q.b/100,!0)
l=p==null?"Chega em 1 a 3 dias \xfateis.":"Previsto at\xe9 "+B.f.aP(B.j.k(A.av(p)),2,"0")+"/"+B.f.aP(B.j.k(A.ao(p)),2,"0")+"."
k=d.y
if(k==null)k="\u2014"
k=A.a([new A.W(B.fG,l),new A.W(F.lW,"IBAN \u2022\u2022\u2022\u2022 "+k),D.bSb],y.O)
A.ae(i).ad("/pay/done",new O.a6B("","",n,"Levantamento pedido!",m+" a caminho do teu IBAN",k,"Ver pagamentos","/partner-payments","Voltar ao in\xedcio","/partner-home"),y.X)
s.push(7)
x=6
break
case 5:u=4
h=t.pop()
i=A.a9(h)
if(i instanceof E.xa){o=i
i=r.c
if(i!=null)i.O(y.q).f.a3(A.c8(null,null,null,null,null,B.x,null,A.h(G.aVN(o.a),null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))}else{i=r.c
if(i!=null)i.O(y.q).f.a3(D.bZW)}s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.p(new C.cix(r))
x=s.pop()
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Er,w)},
Kb(d){return this.bd9(d)},
bd9(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Kb=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=C.d98(d.ax)
n=s.c
n.toString
x=3
return A.d(A.bP(null,new C.cis(o),!1,n,!0,!1,null,y.T),$async$Kb)
case 3:r=f
if(r==null||r===o||s.c==null){x=1
break}u=5
x=8
return A.d(C.cTL(r),$async$Kb)
case 8:s.gS().ak($.zo())
n=s.c
if(n!=null)n.O(y.q).f.a3(A.c8(null,null,null,null,null,B.x,null,A.h("Levantamentos: "+r.d.toLowerCase(),null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))
u=2
x=7
break
case 5:u=4
m=t.pop()
n=A.a9(m)
if(n instanceof E.xa){q=n
n=s.c
if(n!=null)n.O(y.q).f.a3(A.c8(null,null,null,null,null,B.x,null,A.h(G.aVN(q.a),null,null,null,null,null,null,null),null,B.U,null,null,null,null,null,null,null,null,null,null))}else{n=s.c
if(n!=null)n.O(y.q).f.a3(R.I3)}x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Kb,w)},
t(d){var x=this,w=null,v=x.gS().F($.zo(),y.I),u=$.ay,t=D.ash.C(0,new A.a1(0,A.aS(d,B.b3,y.w).w.r.b,0,0)),s=y.p
return A.cN(w,B.bz,A.bG(!0,A.Bb(A.d_(A.a([new A.Q(S.NG,A.K(A.a([new U.Ut(new C.ciz(d),w)],s),B.u,B.h,B.k,0,w),w),D.bL2,new A.Q(B.bx,A.hB(v,new C.ciA(x),new C.ciB(x),new C.ciC(),!1,!0,!1),w),D.bLE],s),w,t,w,w,!1,!1),u,new C.ciD(x)),w,B.Z,!1),!0,w)},
b8H(d){var x,w=null,v=A.a5(22)
v=A.y(w,D.apB,B.r,w,w,new A.R(B.t,w,A.aV(B.bg,1),v,w,w,B.z),w,w,w,B.bw,w,w,w)
x=d.a?"Continuar ativa\xe7\xe3o":"Ativar pagamentos"
return A.x(A.a([v,D.bVf,D.cpU,B.ac,D.cpJ,B.ac,D.cpM,B.bq,new C.aLR(x,new C.cir(this),w)],y.p),B.E,B.h,B.k)},
aRw(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="A pedir\u2026",j=d.d,i=j&&d.Q>0&&!m.w,h=A.a5(22),g=A.a5(999)
g=A.y(l,A.h(d.c&&j?"Pagamentos ativos":"Em verifica\xe7\xe3o",l,l,l,l,B.ju,l,l),B.r,l,l,new A.R(B.dt,l,l,g,l,l,B.z),l,l,l,B.dN,l,l,l)
x=d.Q
w=x/100
v=A.h(A.aH(w,!0),l,l,l,l,B.mH,l,l)
u=A.a([],y.s)
t=d.as
if(t>0)u.push("A chegar "+A.aH(t/100,!0)+".")
t=d.ax
s=t==="manual"
r=!s
if(r&&d.y!=null)u.push("Vai sozinho para a conta terminada em "+A.p(d.y)+" "+C.dEf(t)+".")
if(s&&d.y!=null)u.push("Levantas para a conta terminada em "+A.p(d.y)+".")
q=y.p
u=A.a([g,B.ac,D.cdp,B.aD,v,B.M,A.h(B.e.a1(u," "),l,l,l,l,B.ht,l,l)],q)
if(r&&j&&x>0){g=m.w?k:"Levantar j\xe1 "+A.aH(w,!0)
B.e.n(u,A.a([B.aE,new K.tI(g,i?new C.cim(m,d):l,!0,!1,l)],q))}if(s){if(m.w)j=k
else if(!j)j="Levantamentos por ativar"
else j=x>0?"Levantar "+A.aH(w,!0):"Sem saldo para levantar"
B.e.n(u,A.a([B.aE,new K.tI(j,i?new C.cin(m,d):l,!1,!1,l)],q))}j=A.a([A.y(l,A.x(u,B.G,B.h,B.k),B.r,l,l,new A.R(B.t,l,l,h,l,l,B.z),l,l,l,B.bw,l,l,l),D.coI],q)
if(d.gG5())B.e.n(j,A.a([B.S,new C.an7("A Stripe precisa de mais dados para n\xe3o parar os pagamentos.","Completar",new C.cio(m),B.ew,l)],q))
j.push(D.bV9)
j.push(D.bVc)
h=y.S
g=A.a([],h)
x=d.at
w=x.length
if(w===0)g.push(D.cp9)
else for(p=0;p<x.length;x.length===w||(0,A.I)(x),++p){o=x[p]
v=A.aH(o.b/100,!0)
n=o.d
if(n==null)n=o.c
u=n==null?"":B.f.aP(B.j.k(A.av(n)),2,"0")+"/"+B.f.aP(B.j.k(A.ao(n)),2,"0")+"/"+A.az(n)
g.push(new C.rA(v,u,o.gPI(),l))}j.push(new A.c6("Levantamentos",l,A.a([new C.HK(g,l)],q),16,l))
g=d.y
if(g==null)g=d.gG5()?"Em falta":""
else g="terminado em "+g
j.push(new A.c6("Conta",l,A.a([new C.HK(A.a([new C.rA("Dados e IBAN",l,g,new C.cip(m)),new C.rA("Modo de levantamento",l,C.d98(t).d,new C.ciq(m,d))],h),l)],q),16,l))
return A.x(j,B.E,B.h,B.k)}}
C.rA.prototype={}
C.HK.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o=null,n=y.p,m=A.a([],n)
for(x=this.c,w=A.dw(x,0,y.z),v=J.am(w.a),u=w.b,w=new A.bq(v,u,A.u(w).i("bq<1>"));w.q();){t=w.c
t=t>=0?new A.W(u+t,v.gD(v)):A.ah(A.bJ())
s=t.b
r=s.d
t=t.a<x.length-1?M.pv:o
q=A.a([A.h(s.a,o,o,o,o,B.a6,o,o)],n)
p=s.b
if(p!=null&&p.length!==0)q.push(A.h(p,o,o,o,o,B.iy,o,o))
q=A.a([new A.bH(1,B.ap,A.x(q,B.G,B.bV,B.k),o)],n)
p=s.c
if(p!=null&&p.length!==0)q.push(A.h(p,o,o,o,o,B.l9,o,o))
if(r!=null)B.e.n(q,A.a([B.b6,B.ij],n))
m.push(A.d5(B.bB,A.y(o,A.K(q,B.u,B.h,B.k,0,o),B.r,o,B.cK,t,o,o,o,o,o,o,o),B.a1,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,r,o,o,o,o,o,o,!1,B.b_))}return A.y(o,A.x(m,B.u,B.h,B.k),B.r,o,o,o,o,o,o,B.Z,o,o,o)}}
C.aIM.prototype={
b7(d,e){var x,w,v,u,t,s,r=null,q=e.F($.cWt(),y.Q),p=q.gv(q)
q=p==null
x=q?r:p.a
if(x==null)x=D.bA8
w=new C.c6H()
if(x.length===0){q=q?r:p.e
return new C.HK(A.a([(q==null?0:q)>0.009?new C.rA("Pago, por libertar",r,A.aH(p.e,!1),r):D.cpa],y.S),r)}q=A.a([],y.S)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.I)(x),++u){t=x[u]
if(t.b){s=t.d
s=s==null?"Sinal, liberta em 48 h":"Sinal, liberta a "+A.p(w.$1(s.d6()))}else{s=t.d
s=s==null?"Resto, 3 dias depois do evento":"Resto, liberta a "+A.p(w.$1(s.d6()))}q.push(new C.rA(t.a,s,A.aH(t.c,!0),r))}return new C.HK(q,r)}}
C.aRS.prototype={
b7(d,e){var x,w,v=null,u=e.F($.cWt(),y.Q),t=u.gv(u)
u=e.F($.d3H(),y.l)
x=u.gv(u)
if(x==null)x=B.eW
u=t==null
w=u?v:t.c
w=A.aH(w==null?0:w,!1)
u=u?v:t.d
u=A.a([new C.rA("Sinais por pagar","Os clientes ainda n\xe3o pagaram",w,v),new C.rA("Restante por cobrar","Pago at\xe9 30 dias antes do evento",A.aH(u==null?0:u,!1),v)],y.S)
return A.x(A.a([new C.HK(u,v),B.M,A.h("O sinal \xe9 libertado 48 h depois de o cliente o pagar; o restante, 3 dias depois do evento."+(x.a.length===0&&x.b<=0?"":" Valores antes da taxa da \xc0 Nossa! ("+x.Mz(new C.cCd())+" do valor da reserva, IVA inclu\xeddo), descontada nessa altura."),v,v,v,v,B.ht,v,v)],y.p),B.E,B.h,B.k)}}
C.ZR.prototype={
t(d){var x=this,w=null,v=I.cVC(w,22,1),u=y.p
return A.y(w,A.K(A.a([A.Wt(x.d,B.W6[B.j.aD(x.c,4)]),B.ah,A.a2(A.x(A.a([A.h(x.e,w,w,w,w,B.dS,w,w),B.aN,A.h(x.f,w,w,w,w,B.aa_,w,w)],u),B.G,B.h,B.k),1)],u),B.u,B.h,B.k,0,w),B.r,w,w,v,w,w,w,B.cW,w,w,w)}}
C.aLR.prototype={
t(d){var x=null,w=A.cc(B.a4,B.y.c3(0.35),B.t,B.t,x,x,B.ad,x,x,B.p6),v=A.a([],y.p)
v.push(new A.d4(1,B.b5,A.h(this.c,1,B.T,x,x,x,x,x),x))
return A.aF(new A.an(A.bF(A.K(v,B.u,B.h,B.J,0,x),this.e,w),x),54,x)}}
C.ZN.prototype={
t(d){var x=null
return A.K(A.a([A.aZ(this.c,$.ay,x,x,18),B.af,A.a2(A.h(this.d,x,x,x,x,B.ID,x,x),1)],y.p),B.u,B.h,B.k,0,x)}}
C.Y5.prototype={
t(d){var x=null,w=I.cVC(x,22,1)
return A.y(x,A.x(A.a([A.h(this.c,x,x,x,x,B.mE,B.a3,x),new A.an(A.cT(B.tg,x,x,this.d,x,x),x)],y.p),B.u,B.h,B.k),B.r,x,x,w,x,x,x,B.bw,x,x,x)}}
C.Pd.prototype={
P(){return new C.aK6()}}
C.aK6.prototype={
gbhz(){var x=this.d
return x===$?this.d=this.a.c:x},
t(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.p,k=A.a([],l)
for(x=0;x<4;++x){w=D.WR[x]
v=n.d
if(v===$){v=n.d=n.a.c
u=v}else u=v
t=v===w?$.ay:m
s=u===w?2:1
r=new A.b8(18,18)
if(t==null)t=m
else{q=new A.ba(t,s,B.ag,-1)
t=new A.dx(q,q,q,q)}s=w===D.a2d?D.aCp:B.E7
s=A.aZ(s,$.ay,m,m,m)
p=A.x(A.a([A.h(w.d,m,m,m,m,B.dS,m,m),A.h(w.e,m,m,m,m,B.bm,m,m)],l),B.G,B.h,B.k)
v=n.d
if(v===$){v=n.d=n.a.c
u=v}else u=v
o=v===w?B.he:Q.P3
B.e.n(k,A.a([A.d5(m,A.fo(m,A.K(A.a([s,B.ah,new A.bH(1,B.ap,p,m),A.aZ(o,u===w?$.ay:B.ce,m,m,m)],l),B.u,B.h,B.k,0,m),m,B.aL,new A.R(B.t,m,t,new A.cI(r,r,r,r),B.cH,m,B.z),B.cy,m,m,m,B.eE,m),B.a1,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.cbm(n,w),m,m,m,m,m,m,!1,B.b_),B.M],l))}return new A.f2(D.cf4,A.x(k,B.u,B.h,B.J),A.a([new A.an(A.cT(B.d0,m,m,new C.cbn(d),m,m),m),new A.an(A.bF(B.dE,new C.cbo(n,d),m),m)],l),m)}}
C.aL7.prototype={
b7(d,e){var x=null,w=e.F($.dnw(),y.Z),v=w.gv(w)
if(v==null)v=0
if(v<=0.004)return B.a7
return new A.Q(B.iV,A.oe(A.h("Taxas de servi\xe7o de reservas que cancelaste: "+A.aH(v,!0)+". S\xe3o descontadas nos pr\xf3ximos pagamentos.",x,x,x,x,B.a9T,x,x),B.t,B.eE,14,B.ew),x)}}
C.an7.prototype={
t(d){var x=this,w=null,v=x.f,u=A.a2(A.h(x.c,2,B.T,w,w,B.dD,w,w),1),t=A.a5(16)
return A.d5(B.bB,A.oe(A.K(A.a([new A.Ip(v,w),B.af,u,B.af,A.y(B.H,A.h(x.d,w,w,w,w,B.km,w,w),B.r,w,w,new A.R(B.a4,w,w,t,w,w,B.z),w,32,w,B.cz,w,w,w)],y.p),B.u,B.h,B.k,0,w),B.t,B.Ns,14,v),B.a1,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,x.e,w,w,w,w,w,w,!1,B.b_)}}
var z=a.updateTypes(["D<LC>(ar)","v(Eq,Eq)","C(tM)","tM()","Pd(N)","Y5(M,c7)","e(mL)","D<lV>()"])
C.cNI.prototype={
$1(d){return this.aGu(d)},
aGu(b6){var x=0,w=A.n(y.L),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$$1=A.j(function(b7,b8){if(b7===1){t.push(b8)
x=u}for(;;)switch(x){case 0:b1=A.CE(b6)
b2=null
b3=!0
u=4
s=$.O().b
s===$&&A.b()
x=7
return A.d(s.R("bookings").aj(0,"total_amount, status, event_date, profiles!bookings_couple_id_fkey(full_name), events(partner_name_1, partner_name_2), payments(type, status, amount, released_at, paid_at)").V("partner_id",b1).dw("status",["awaiting_deposit","confirmed","completed"]),$async$$1)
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
s=$.O().b
s===$&&A.b()
x=15
return A.d(s.R("bookings").aj(0,"total_amount, status, payments(type, status, amount, released_at)").V("partner_id",b1).dw("status",["awaiting_deposit","confirmed","completed"]),$async$$1)
case 15:b2=b8
u=3
x=14
break
case 12:u=11
b5=t.pop()
x=A.a9(b5) instanceof A.cP?16:18
break
case 16:s=$.O().b
s===$&&A.b()
x=19
return A.d(s.R("bookings").aj(0,"total_amount, status, payments(type, status, amount)").V("partner_id",b1).dw("status",["awaiting_deposit","confirmed","completed"]),$async$$1)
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
for(s=y.a,p=J.bd(b2,s),o=A.u(p),p=new A.af(p,p.gA(p),o.i("af<U.E>")),n=y.h,m=y.g,o=o.i("U.E"),l=0,k=0,j=0,i=0;p.q();){h=p.d
if(h==null)h=o.a(h)
g=J.a6(h)
f=A.ds(g.h(h,"total_amount"))
e=m.a(g.h(h,"payments"))
e=J.bd(e==null?B.ai:e,s)
d=A.u(e)
e=new A.af(e,e.gA(e),d.i("af<U.E>"))
d=d.i("U.E")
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
a7=A.cR(a6==null?"":a6)
a6=A.w(g.h(h,"event_date"))
a8=A.cR(a6==null?"":a6)
a6=A.d04(n.a(g.h(h,"events")),n.a(g.h(h,"profiles")))
if(a5)a9=a7==null?null:a7.dB(1728e8)
else a9=a8==null?null:a8.dB(2592e8)
q.push(new C.Eq(a6,a5,a4,a9))}}if(J.o(a3.h(a2,"status"),"pending")&&J.o(a3.h(a2,"type"),"deposit"))a1+=a4}l+=a0
k+=a1
b0=f-a0-a1
if(b0>0.009)j+=b0}B.e.cn(q,new C.cNH())
v=new C.LC(q,k,j,i)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$1,w)},
$S:z+0}
C.cNH.prototype={
$2(d,e){var x,w=d.d
if(w==null)w=A.bp(9999,1,1,0,0)
x=e.d
return w.by(0,x==null?A.bp(9999,1,1,0,0):x)},
$S:z+1}
C.bo2.prototype={
$1(d){return d.c===this.a},
$S:z+2}
C.bo3.prototype={
$0(){return D.a2e},
$S:z+3}
C.civ.prototype={
$1(d){var x,w=null,v=this.b,u=A.h(A.aH(v.Q/100,!0),w,w,w,w,D.c4w,w,w)
v=v.y
if(v==null)v="\u2014"
x=y.p
return new A.f2(D.ce9,A.x(A.a([u,B.S,new C.ZN(F.lW,"Para o IBAN \u2022\u2022\u2022\u2022 "+v,w),B.M,D.cpr,B.M,D.cpq],x),B.E,B.h,B.J),A.a([new A.an(A.cT(B.d0,w,w,new C.cit(d),w,w),w),new A.an(A.bF(D.ceq,new C.ciu(d),w),w)],x),w)},
$S:19}
C.cit.prototype={
$0(){return A.ap(this.a,!1).ap(!1)},
$S:0}
C.ciu.prototype={
$0(){return A.ap(this.a,!1).ap(!0)},
$S:0}
C.ciw.prototype={
$0(){return this.a.w=!0},
$S:0}
C.cix.prototype={
$0(){return this.a.w=!1},
$S:0}
C.cis.prototype={
$1(d){return new C.Pd(this.a,null)},
$S:z+4}
C.ciD.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.a.gS()
t=$.zo()
u.ak(t)
u.ak($.cWt())
x=2
return A.d(u.a_(0,t.gdP(),y.P),$async$$0)
case 2:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.ciz.prototype={
$0(){var x=this.a,w=A.ae(x).c
w===$&&A.b()
return w.hu()?A.ae(x).ap(null):A.ae(x).bQ(0,"/partner-home",null)},
$S:0}
C.ciC.prototype={
$0(){return new A.Q(new A.a1(40,40,40,40),B.a8L,null)},
$S:87}
C.ciB.prototype={
$2(d,e){var x=d instanceof E.xa?G.aVN(d.a):"N\xe3o foi poss\xedvel carregar os pagamentos."
return new C.Y5(x,new C.ciy(this.a),null)},
$S:z+5}
C.ciy.prototype={
$0(){return this.a.gS().ak($.zo())},
$S:0}
C.ciA.prototype={
$1(d){var x=d.a&&d.b,w=this.a
return x?w.aRw(d):w.b8H(d)},
$S:z+6}
C.cir.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ad("/partner-payments/setup",null,y.X)},
$S:0}
C.cim.prototype={
$0(){return this.a.Er(this.b)},
$S:0}
C.cin.prototype={
$0(){return this.a.Er(this.b)},
$S:0}
C.cio.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ad("/partner-payments/setup",null,y.X)},
$S:0}
C.cip.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ad("/partner-payments/setup",null,y.X)},
$S:0}
C.ciq.prototype={
$0(){return this.a.Kb(this.b)},
$S:0}
C.c6H.prototype={
$1(d){return B.f.aP(B.j.k(A.av(d)),2,"0")+"/"+B.f.aP(B.j.k(A.ao(d)),2,"0")},
$S:154}
C.cCd.prototype={
$1(d){return A.aH(d,!1)},
$S:190}
C.cbm.prototype={
$0(){var x=this.a
return x.p(new C.cbl(x,this.b))},
$S:0}
C.cbl.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cbn.prototype={
$0(){return A.ap(this.a,!1).bz()},
$S:0}
C.cbo.prototype={
$0(){return A.ap(this.b,!1).ap(this.a.gbhz())},
$S:0}
C.cH5.prototype={
$1(d){return this.aF6(d)},
aF6(d){var x=0,w=A.n(y.i),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
x=7
return A.d(p.R("partner_charges").aj(0,"amount, settled_amount"),$async$$1)
case 7:s=f
r=0
for(p=J.am(s);p.q();){q=p.gD(p)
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
$S:172};(function installTearOffs(){var x=a._static_0
x(C,"dMq","a_I",7)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.M,[C.Eq,C.LC,C.rA])
x(A.bw,[C.cNI,C.bo2,C.civ,C.cis,C.ciA,C.c6H,C.cCd,C.cH5])
x(A.cJ,[C.cNH,C.ciB])
w(C.tM,A.fm)
x(A.bQ,[C.bo3,C.cit,C.ciu,C.ciw,C.cix,C.ciD,C.ciz,C.ciC,C.ciy,C.cir,C.cim,C.cin,C.cio,C.cip,C.ciq,C.cbm,C.cbl,C.cbn,C.cbo])
w(C.Fj,A.dH)
w(C.aLm,A.dC)
x(A.G,[C.HK,C.ZR,C.aLR,C.ZN,C.Y5,C.an7])
x(A.eQ,[C.aIM,C.aRS,C.aL7])
w(C.Pd,A.H)
w(C.aK6,A.a_)})()
A.bE(b.typeUniverse,JSON.parse('{"Y5":{"G":[],"e":[],"f":[]},"Pd":{"H":[],"e":[],"f":[]},"Fj":{"H":[],"e":[],"f":[]},"aLm":{"a_":["Fj"]},"HK":{"G":[],"e":[],"f":[]},"aIM":{"H":[],"e":[],"f":[]},"aRS":{"H":[],"e":[],"f":[]},"ZR":{"G":[],"e":[],"f":[]},"aLR":{"G":[],"e":[],"f":[]},"ZN":{"G":[],"e":[],"f":[]},"aK6":{"a_":["Pd"]},"aL7":{"H":[],"e":[],"f":[]},"an7":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{I:x("ax<mL>"),l:x("ax<fr>"),Q:x("ax<LC>"),Z:x("ax<T>"),P:x("D<mL>"),b:x("r<Eq>"),O:x("r<+(b3,c)>"),s:x("r<c>"),p:x("r<e>"),S:x("r<rA>"),a:x("a4<c,@>"),w:x("dU"),L:x("LC"),T:x("tM"),e:x("lV"),N:x("c"),z:x("rA"),q:x("dj"),y:x("C"),i:x("T"),A:x("@"),g:x("t<@>?"),h:x("a4<c,@>?"),X:x("M?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cg7=new A.E("Recebe pagamentos na app",null,B.jw,null,null,null,null,null,null,null)
D.ce4=new A.E("Os clientes pagam dentro da \xc0 Nossa! e o dinheiro vai para a tua conta.",null,N.IG,null,null,null,null,null,null,null)
D.bwe=x([D.cg7,B.aD,D.ce4],y.p)
D.apB=new A.hW(B.av,B.h,B.k,B.G,null,B.c6,null,0,D.bwe,null)
D.ash=new A.a1(0,8,0,40)
D.aCp=new A.b3(57389,"HeroiconsSolid",null,!1)
D.bA8=x([],y.b)
D.a2d=new C.tM("manual","Manual","Levantas quando quiseres, com o bot\xe3o Levantar",0,"manual")
D.a2e=new C.tM("daily","Autom\xe1tico, di\xe1rio","A Stripe envia o saldo dispon\xedvel todos os dias",1,"daily")
D.bNc=new C.tM("weekly","Autom\xe1tico, semanal","Todas as sextas-feiras",2,"weekly")
D.bNb=new C.tM("monthly","Autom\xe1tico, mensal","No dia 1 de cada m\xeas",3,"monthly")
D.WR=x([D.a2d,D.a2e,D.bNc,D.bNb],A.B("r<tM>"))
D.aI6=new A.li("Pagamentos","O que recebeste e o que est\xe1 para chegar.",null)
D.bL2=new A.Q(B.al,D.aI6,null)
D.aAp=new H.DZ("Lucros e clientes",!0,C.dMq(),null)
D.bD4=x([D.aAp],y.p)
D.bV8=new A.c6("Exportar",null,D.bD4,16,null)
D.bLE=new A.Q(B.bx,D.bV8,null)
D.bSb=new A.W(B.fi,"Acompanha o estado em Pagamentos \u203a Levantamentos.")
D.cnw=new C.aIM(null)
D.byq=x([D.cnw],y.p)
D.bV9=new A.c6("A caminho",null,D.byq,16,null)
D.cq8=new C.aRS(null)
D.byr=x([D.cq8],y.p)
D.bVc=new A.c6("Por cobrar",null,D.byr,16,null)
D.bVf=new A.MZ("Como funciona",null,null)
D.ce2=new A.E("N\xe3o foi poss\xedvel levantar. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.bZW=new A.bK(D.ce2,null,null,null,null,null,null,null,null,null,null,null,null,B.U,!1,null,null,null,B.x,null)
D.c4w=new A.P(!0,B.y,null,null,null,null,36,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cdp=new A.E("Dispon\xedvel para receber",null,B.iy,null,null,null,null,null,null,null)
D.ce9=new A.E("Levantar saldo",null,null,null,null,null,null,null,null,null)
D.ceq=new A.E("Levantar",null,null,null,null,null,null,null,null,null)
D.cf4=new A.E("Modo de levantamento",null,null,null,null,null,null,null,null,null)
D.coI=new C.aL7(null)
D.cp9=new C.rA("Ainda n\xe3o fizeste nenhum levantamento.",null,null,null)
D.cpa=new C.rA("Nada a caminho","Os pagamentos aparecem aqui quando os clientes pagam.",null,null)
D.cpq=new C.ZN(P.E8,"Sem custos de levantamento",null)
D.cpr=new C.ZN(B.fi,"Chega em 1 a 3 dias \xfateis",null)
D.cpJ=new C.ZR(1,B.eX,"Os clientes pagam na app","O sinal e o restante entram no teu saldo, j\xe1 sem a taxa de servi\xe7o.",null)
D.cpM=new C.ZR(2,F.lW,"Levantas para o IBAN","Um toque em Levantar e o dinheiro chega em 1 a 3 dias \xfateis.",null)
D.cpU=new C.ZR(0,T.OT,"Confirma os teus dados","Identidade, morada e IBAN \u2014 pedidos pela Stripe, cerca de 5 minutos.",null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0X","cWt",()=>A.ev(new C.cNI(),null,!1,null,null,y.L))
x($,"dYQ","dnw",()=>B.bu.$1$1(new C.cH5(),y.i))})()};
(a=>{a["bzQy9K918lsOLK3PVxaak+X2wyE="]=a.current})($__dart_deferred_initializers__);