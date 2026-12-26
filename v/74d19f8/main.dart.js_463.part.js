((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,L,M,F,N,G,O,I,H,B={Ek:function Ek(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},Lx:function Lx(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},cMJ:function cMJ(){},cMI:function cMI(){},
d83(d){return C.e.he(D.WK,new B.bnJ(d),new B.bnK())},
cSK(d){var x=0,w=A.n(y.H)
var $async$cSK=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=2
return A.d(E.HN(A.S(["action","schedule","interval",d.c],y.N,y.A)),$async$cSK)
case 2:return A.l(null,w)}})
return A.m($async$cSK,w)},
tJ:function tJ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
bnJ:function bnJ(d){this.a=d},
bnK:function bnK(){},
dvZ(){return new B.Fc(null)},
dD6(d){var x
switch(d){case"weekly":x="\xe0s sextas-feiras"
break
case"monthly":x="no dia 1 de cada m\xeas"
break
default:x="todos os dias"
break}return x},
Fc:function Fc(d){this.a=d},
aL7:function aL7(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
chQ:function chQ(d,e){this.a=d
this.b=e},
chO:function chO(d){this.a=d},
chP:function chP(d){this.a=d},
chR:function chR(d){this.a=d},
chS:function chS(d){this.a=d},
chN:function chN(d){this.a=d},
chY:function chY(d){this.a=d},
chU:function chU(d){this.a=d},
chX:function chX(){},
chW:function chW(d){this.a=d},
chT:function chT(d){this.a=d},
chV:function chV(d){this.a=d},
chM:function chM(d){this.a=d},
chH:function chH(d,e){this.a=d
this.b=e},
chI:function chI(d,e){this.a=d
this.b=e},
chJ:function chJ(d){this.a=d},
chK:function chK(d){this.a=d},
chL:function chL(d,e){this.a=d
this.b=e},
rx:function rx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
HC:function HC(d,e){this.c=d
this.a=e},
aIz:function aIz(d){this.a=d},
c6g:function c6g(){},
aRA:function aRA(d){this.a=d},
cBj:function cBj(){},
ZM:function ZM(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aLA:function aLA(d,e,f){this.c=d
this.e=e
this.a=f},
ZI:function ZI(d,e,f){this.c=d
this.d=e
this.a=f},
Y_:function Y_(d,e,f){this.c=d
this.d=e
this.a=f},
P9:function P9(d,e){this.c=d
this.a=e},
aJT:function aJT(){this.d=$
this.c=this.a=null},
caS:function caS(d,e){this.a=d
this.b=e},
caR:function caR(d,e){this.a=d
this.b=e},
caT:function caT(d){this.a=d},
caU:function caU(d,e){this.a=d
this.b=e},
cGb:function cGb(){},
aKT:function aKT(d){this.a=d},
amZ:function amZ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a_C(){var x=0,w=A.n(y.e),v,u,t,s,r,q,p,o,n,m
var $async$a_C=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(H.ali(),$async$a_C)
case 3:u=$.P()
t=u.b
t===$&&A.b()
s=t.gbs().e.a
r=(s==null?null:s.r).a
x=4
return A.d(t.R("partner_profiles").al(0,"business_name").V("id",r).c8(),$async$a_C)
case 4:q=e
t=q==null?null:J.i(q,"business_name")
p=H
o=J.cy(t==null?"Parceiro":t)
n="Lucros e clientes"
x=5
return A.d(u.b.R("bookings").al(0,"*, events(partner_name_1, partner_name_2, location), proposals(title)").V("partner_id",r).cK(0,"event_date",!1),$async$a_C)
case 5:m=e
x=6
return A.d(u.b.R("payments").al(0,"booking_id, type, status, amount, paid_at, due_at, provider").V("partner_id",r).Yt("booking_id","is",null).tx(0,"created_at"),$async$a_C)
case 6:v=p.cZZ(o,n,m,e,!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$a_C,w)}},D,P,Q,R,S,T,K,U
J=c[1]
A=c[0]
C=c[2]
E=c[128]
L=c[93]
M=c[369]
F=c[272]
N=c[371]
G=c[107]
O=c[210]
I=c[147]
H=c[134]
B=a.updateHolder(c[38],B)
D=c[368]
P=c[112]
Q=c[266]
R=c[370]
S=c[191]
T=c[338]
K=c[149]
U=c[163]
B.Ek.prototype={}
B.Lx.prototype={}
B.tJ.prototype={
I(){return"PayoutMode."+this.b}}
B.Fc.prototype={
P(){return new B.aL7()}}
B.aL7.prototype={
Er(d){return this.bmr(d)},
bmr(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Er=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:i=r.c
i.toString
x=3
return A.d(A.hf(!0,new B.chQ(r,d),i,y.y),$async$Er)
case 3:if(f!==!0||r.c==null){x=1
break}r.p(new B.chR(r))
u=5
x=8
return A.d(L.aW5(d.Q),$async$Er)
case 8:q=f
if(r.c==null){s=[1]
x=6
break}r.gS().ak($.zg())
p=q.c
i=r.c
i.toString
n=A.aL(q.b/100,!0)
m=A.aL(q.b/100,!0)
l=p==null?"Chega em 1 a 3 dias \xfateis.":"Previsto at\xe9 "+C.f.aO(C.j.k(A.aw(p)),2,"0")+"/"+C.f.aO(C.j.k(A.ao(p)),2,"0")+"."
k=d.y
if(k==null)k="\u2014"
k=A.a([new A.Y(O.ha,l),new A.Y(F.lR,"IBAN \u2022\u2022\u2022\u2022 "+k),D.bRy],y.O)
A.ae(i).ag("/pay/done",new P.a6u("","",n,"Levantamento pedido!",m+" a caminho do teu IBAN",k,"Ver pagamentos","/partner-payments","Voltar ao in\xedcio","/partner-home"),y.X)
s.push(7)
x=6
break
case 5:u=4
h=t.pop()
i=A.a9(h)
if(i instanceof E.x5){o=i
i=r.c
if(i!=null)i.O(y.q).f.a4(A.c7(null,null,null,null,null,C.x,null,A.h(G.aVv(o.a),null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))}else{i=r.c
if(i!=null)i.O(y.q).f.a4(D.bZb)}s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.p(new B.chS(r))
x=s.pop()
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Er,w)},
Kc(d){return this.bd_(d)},
bd_(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Kc=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=B.d83(d.ax)
n=s.c
n.toString
x=3
return A.d(A.bP(null,new B.chN(o),!1,n,!0,!1,null,y.T),$async$Kc)
case 3:r=f
if(r==null||r===o||s.c==null){x=1
break}u=5
x=8
return A.d(B.cSK(r),$async$Kc)
case 8:s.gS().ak($.zg())
n=s.c
if(n!=null)n.O(y.q).f.a4(A.c7(null,null,null,null,null,C.x,null,A.h("Levantamentos: "+r.d.toLowerCase(),null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
u=2
x=7
break
case 5:u=4
m=t.pop()
n=A.a9(m)
if(n instanceof E.x5){q=n
n=s.c
if(n!=null)n.O(y.q).f.a4(A.c7(null,null,null,null,null,C.x,null,A.h(G.aVv(q.a),null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))}else{n=s.c
if(n!=null)n.O(y.q).f.a4(S.HX)}x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Kc,w)},
t(d){var x=this,w=null,v=x.gS().G($.zg(),y.I),u=$.ay,t=D.as4.C(0,new A.a1(0,A.aS(d,C.b4,y.w).w.r.b,0,0)),s=y.p
return A.cN(w,C.by,A.bF(!0,A.B5(A.cX(A.a([new A.Q(D.atx,A.L(A.a([new U.Uo(new B.chU(d),w)],s),C.u,C.h,C.l,0,w),w),D.bKt,new A.Q(C.br,A.hB(v,new B.chV(x),new B.chW(x),new B.chX(),!1,!0,!1),w),D.bL4],s),w,t,w,w,!1,!1),u,new B.chY(x)),w,C.Z,!1),!0,w)},
b8x(d){var x,w=null,v=A.a5(22)
v=A.z(w,D.app,C.r,w,w,new A.R(C.t,w,A.aV(C.bf,1),v,w,w,C.z),w,w,w,C.bw,w,w,w)
x=d.a?"Continuar ativa\xe7\xe3o":"Ativar pagamentos"
return A.w(A.a([v,D.bUw,D.cp8,C.ad,D.coY,C.ad,D.cp0,C.bq,new B.aLA(x,new B.chM(this),w)],y.p),C.E,C.h,C.l)},
aRp(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="A pedir\u2026",j=d.d,i=j&&d.Q>0&&!m.w,h=A.a5(22),g=A.a5(999)
g=A.z(l,A.h(d.c&&j?"Pagamentos ativos":"Em verifica\xe7\xe3o",l,l,l,l,C.jo,l,l),C.r,l,l,new A.R(C.dp,l,l,g,l,l,C.z),l,l,l,C.dJ,l,l,l)
x=d.Q
w=x/100
v=A.h(A.aL(w,!0),l,l,l,l,C.mB,l,l)
u=A.a([],y.s)
t=d.as
if(t>0)u.push("A chegar "+A.aL(t/100,!0)+".")
t=d.ax
s=t==="manual"
r=!s
if(r&&d.y!=null)u.push("Vai sozinho para a conta terminada em "+A.p(d.y)+" "+B.dD6(t)+".")
if(s&&d.y!=null)u.push("Levantas para a conta terminada em "+A.p(d.y)+".")
q=y.p
u=A.a([g,C.ad,D.ccH,C.aC,v,C.M,A.h(C.e.a2(u," "),l,l,l,l,C.hs,l,l)],q)
if(r&&j&&x>0){g=m.w?k:"Levantar j\xe1 "+A.aL(w,!0)
C.e.n(u,A.a([C.aE,new K.tF(g,i?new B.chH(m,d):l,!0,!1,l)],q))}if(s){if(m.w)j=k
else if(!j)j="Levantamentos por ativar"
else j=x>0?"Levantar "+A.aL(w,!0):"Sem saldo para levantar"
C.e.n(u,A.a([C.aE,new K.tF(j,i?new B.chI(m,d):l,!1,!1,l)],q))}j=A.a([A.z(l,A.w(u,C.G,C.h,C.l),C.r,l,l,new A.R(C.t,l,l,h,l,l,C.z),l,l,l,C.bw,l,l,l),D.cnV],q)
if(d.gG5())C.e.n(j,A.a([C.T,new B.amZ("A Stripe precisa de mais dados para n\xe3o parar os pagamentos.","Completar",new B.chJ(m),C.es,l)],q))
j.push(D.bUq)
j.push(D.bUt)
h=y.S
g=A.a([],h)
x=d.at
w=x.length
if(w===0)g.push(D.con)
else for(p=0;p<x.length;x.length===w||(0,A.I)(x),++p){o=x[p]
v=A.aL(o.b/100,!0)
n=o.d
if(n==null)n=o.c
u=n==null?"":C.f.aO(C.j.k(A.aw(n)),2,"0")+"/"+C.f.aO(C.j.k(A.ao(n)),2,"0")+"/"+A.az(n)
g.push(new B.rx(v,u,o.gPH(),l))}j.push(new A.c1("Levantamentos",l,A.a([new B.HC(g,l)],q),16,l))
g=d.y
if(g==null)g=d.gG5()?"Em falta":""
else g="terminado em "+g
j.push(new A.c1("Conta",l,A.a([new B.HC(A.a([new B.rx("Dados e IBAN",l,g,new B.chK(m)),new B.rx("Modo de levantamento",l,B.d83(t).d,new B.chL(m,d))],h),l)],q),16,l))
return A.w(j,C.E,C.h,C.l)}}
B.rx.prototype={}
B.HC.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o=null,n=y.p,m=A.a([],n)
for(x=this.c,w=A.e3(x,0,y.z),v=J.an(w.a),u=w.b,w=new A.bH(v,u,A.u(w).i("bH<1>"));w.q();){t=w.c
t=t>=0?new A.Y(u+t,v.gD(v)):A.ak(A.bW())
s=t.b
r=s.d
t=t.a<x.length-1?M.pp:o
q=A.a([A.h(s.a,o,o,o,o,C.a6,o,o)],n)
p=s.b
if(p!=null&&p.length!==0)q.push(A.h(p,o,o,o,o,C.iw,o,o))
q=A.a([new A.bJ(1,C.at,A.w(q,C.G,C.bW,C.l),o)],n)
p=s.c
if(p!=null&&p.length!==0)q.push(A.h(p,o,o,o,o,C.l4,o,o))
if(r!=null)C.e.n(q,A.a([C.bg,C.ij],n))
m.push(A.d4(C.bA,A.z(o,A.L(q,C.u,C.h,C.l,0,o),C.r,o,C.cK,t,o,o,o,o,o,o,o),C.a1,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,r,o,o,o,o,o,o,!1,C.b_))}return A.z(o,A.w(m,C.u,C.h,C.l),C.r,o,o,o,o,o,o,C.Z,o,o,o)}}
B.aIz.prototype={
b9(d,e){var x,w,v,u,t,s,r=null,q=e.G($.cVs(),y.Q),p=q.gv(q)
q=p==null
x=q?r:p.a
if(x==null)x=D.bzB
w=new B.c6g()
if(x.length===0){q=q?r:p.e
return new B.HC(A.a([(q==null?0:q)>0.009?new B.rx("Pago, por libertar",r,A.aL(p.e,!1),r):D.coo],y.S),r)}q=A.a([],y.S)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.I)(x),++u){t=x[u]
if(t.b){s=t.d
s=s==null?"Sinal, liberta em 48 h":"Sinal, liberta a "+A.p(w.$1(s.dH()))}else{s=t.d
s=s==null?"Resto, 3 dias depois do evento":"Resto, liberta a "+A.p(w.$1(s.dH()))}q.push(new B.rx(t.a,s,A.aL(t.c,!0),r))}return new B.HC(q,r)}}
B.aRA.prototype={
b9(d,e){var x,w,v=null,u=e.G($.cVs(),y.Q),t=u.gv(u)
u=e.G($.d2z(),y.l)
x=u.gv(u)
if(x==null)x=C.fg
u=t==null
w=u?v:t.c
w=A.aL(w==null?0:w,!1)
u=u?v:t.d
u=A.a([new B.rx("Sinais por pagar","Os clientes ainda n\xe3o pagaram",w,v),new B.rx("Restante por cobrar","Pago at\xe9 30 dias antes do evento",A.aL(u==null?0:u,!1),v)],y.S)
return A.w(A.a([new B.HC(u,v),C.M,A.h("O sinal \xe9 libertado 48 h depois de o cliente o pagar; o restante, 3 dias depois do evento."+(x.a.length===0&&x.b<=0?"":" Valores antes da taxa da \xc0 Nossa! ("+x.My(new B.cBj())+" do valor da reserva, IVA inclu\xeddo), descontada nessa altura."),v,v,v,v,C.hs,v,v)],y.p),C.E,C.h,C.l)}}
B.ZM.prototype={
t(d){var x=this,w=null,v=I.cUB(w,22,1),u=y.p
return A.z(w,A.L(A.a([A.Wn(x.d,C.VZ[C.j.aD(x.c,4)]),C.aj,A.a2(A.w(A.a([A.h(x.e,w,w,w,w,C.dR,w,w),C.aQ,A.h(x.f,w,w,w,w,C.a9S,w,w)],u),C.G,C.h,C.l),1)],u),C.u,C.h,C.l,0,w),C.r,w,w,v,w,w,w,C.cW,w,w,w)}}
B.aLA.prototype={
t(d){var x=null,w=A.cc(C.a4,C.y.c3(0.35),C.t,C.t,x,x,C.ac,x,x,C.p0),v=A.a([],y.p)
v.push(new A.da(1,C.b7,A.h(this.c,1,C.Y,x,x,x,x,x),x))
return A.aG(new A.am(A.bE(A.L(v,C.u,C.h,C.J,0,x),this.e,w),x),54,x)}}
B.ZI.prototype={
t(d){var x=null
return A.L(A.a([A.aZ(this.c,$.ay,x,x,18),C.ag,A.a2(A.h(this.d,x,x,x,x,C.Ix,x,x),1)],y.p),C.u,C.h,C.l,0,x)}}
B.Y_.prototype={
t(d){var x=null,w=I.cUB(x,22,1)
return A.z(x,A.w(A.a([A.h(this.c,x,x,x,x,C.my,C.a3,x),new A.am(A.cR(C.tb,x,x,this.d,x,x),x)],y.p),C.u,C.h,C.l),C.r,x,x,w,x,x,x,C.bw,x,x,x)}}
B.P9.prototype={
P(){return new B.aJT()}}
B.aJT.prototype={
gbhp(){var x=this.d
return x===$?this.d=this.a.c:x},
t(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.p,k=A.a([],l)
for(x=0;x<4;++x){w=D.WK[x]
v=n.d
if(v===$){v=n.d=n.a.c
u=v}else u=v
t=v===w?$.ay:m
s=u===w?2:1
r=new A.b8(18,18)
if(t==null)t=m
else{q=new A.ba(t,s,C.af,-1)
t=new A.dA(q,q,q,q)}s=w===D.a25?D.aC7:C.E2
s=A.aZ(s,$.ay,m,m,m)
p=A.w(A.a([A.h(w.d,m,m,m,m,C.dR,m,m),A.h(w.e,m,m,m,m,C.bk,m,m)],l),C.G,C.h,C.l)
v=n.d
if(v===$){v=n.d=n.a.c
u=v}else u=v
o=v===w?C.hb:R.OW
C.e.n(k,A.a([A.d4(m,A.fo(m,A.L(A.a([s,C.aj,new A.bJ(1,C.at,p,m),A.aZ(o,u===w?$.ay:C.cc,m,m,m)],l),C.u,C.h,C.l,0,m),m,C.aK,new A.R(C.t,m,t,new A.cI(r,r,r,r),C.cH,m,C.z),C.cx,m,m,m,C.eB,m),C.a1,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new B.caS(n,w),m,m,m,m,m,m,!1,C.b_),C.M],l))}return new A.f1(D.cei,A.w(k,C.u,C.h,C.J),A.a([new A.am(A.cR(C.d0,m,m,new B.caT(d),m,m),m),new A.am(A.bE(C.dy,new B.caU(n,d),m),m)],l),m)}}
B.aKT.prototype={
b9(d,e){var x=null,w=e.G($.dmr(),y.Z),v=w.gv(w)
if(v==null)v=0
if(v<=0.004)return C.aa
return new A.Q(C.jM,A.oc(A.h("Taxas de servi\xe7o de reservas que cancelaste: "+A.aL(v,!0)+". S\xe3o descontadas nos pr\xf3ximos pagamentos.",x,x,x,x,C.a9L,x,x),C.t,C.eB,14,C.es),x)}}
B.amZ.prototype={
t(d){var x=this,w=null,v=x.f,u=A.a2(A.h(x.c,2,C.Y,w,w,C.dx,w,w),1),t=A.a5(16)
return A.d4(C.bA,A.oc(A.L(A.a([new A.Ig(v,w),C.ag,u,C.ag,A.z(C.H,A.h(x.d,w,w,w,w,C.ki,w,w),C.r,w,w,new A.R(C.a4,w,w,t,w,w,C.z),w,32,w,C.cy,w,w,w)],y.p),C.u,C.h,C.l,0,w),C.t,C.Nk,14,v),C.a1,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,x.e,w,w,w,w,w,w,!1,C.b_)}}
var z=a.updateTypes(["D<Lx>(at)","v(Ek,Ek)","C(tJ)","tJ()","P9(N)","Y_(M,c6)","e(mK)","D<lU>()"])
B.cMJ.prototype={
$1(d){return this.aGo(d)},
aGo(b6){var x=0,w=A.n(y.L),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$$1=A.j(function(b7,b8){if(b7===1){t.push(b8)
x=u}for(;;)switch(x){case 0:b1=A.Cy(b6)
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
for(s=y.a,p=J.bi(b2,s),o=A.u(p),p=new A.ah(p,p.gA(p),o.i("ah<U.E>")),n=y.h,m=y.g,o=o.i("U.E"),l=0,k=0,j=0,i=0;p.q();){h=p.d
if(h==null)h=o.a(h)
g=J.a6(h)
f=A.ds(g.h(h,"total_amount"))
e=m.a(g.h(h,"payments"))
e=J.bi(e==null?C.ai:e,s)
d=A.u(e)
e=new A.ah(e,e.gA(e),d.i("ah<U.E>"))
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
a6=A.x(a3.h(a2,"paid_at"))
a7=A.cV(a6==null?"":a6)
a6=A.x(g.h(h,"event_date"))
a8=A.cV(a6==null?"":a6)
a6=A.d_2(n.a(g.h(h,"events")),n.a(g.h(h,"profiles")))
if(a5)a9=a7==null?null:a7.e8(1728e8)
else a9=a8==null?null:a8.e8(2592e8)
q.push(new B.Ek(a6,a5,a4,a9))}}if(J.o(a3.h(a2,"status"),"pending")&&J.o(a3.h(a2,"type"),"deposit"))a1+=a4}l+=a0
k+=a1
b0=f-a0-a1
if(b0>0.009)j+=b0}C.e.cA(q,new B.cMI())
v=new B.Lx(q,k,j,i)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$1,w)},
$S:z+0}
B.cMI.prototype={
$2(d,e){var x,w=d.d
if(w==null)w=A.bq(9999,1,1,0,0)
x=e.d
return w.by(0,x==null?A.bq(9999,1,1,0,0):x)},
$S:z+1}
B.bnJ.prototype={
$1(d){return d.c===this.a},
$S:z+2}
B.bnK.prototype={
$0(){return D.a26},
$S:z+3}
B.chQ.prototype={
$1(d){var x,w=null,v=this.b,u=A.h(A.aL(v.Q/100,!0),w,w,w,w,D.c3K,w,w)
v=v.y
if(v==null)v="\u2014"
x=y.p
return new A.f1(D.cdp,A.w(A.a([u,C.T,new B.ZI(F.lR,"Para o IBAN \u2022\u2022\u2022\u2022 "+v,w),C.M,D.coG,C.M,D.coF],x),C.E,C.h,C.J),A.a([new A.am(A.cR(C.d0,w,w,new B.chO(d),w,w),w),new A.am(A.bE(D.cdG,new B.chP(d),w),w)],x),w)},
$S:19}
B.chO.prototype={
$0(){return A.ap(this.a,!1).ao(!1)},
$S:0}
B.chP.prototype={
$0(){return A.ap(this.a,!1).ao(!0)},
$S:0}
B.chR.prototype={
$0(){return this.a.w=!0},
$S:0}
B.chS.prototype={
$0(){return this.a.w=!1},
$S:0}
B.chN.prototype={
$1(d){return new B.P9(this.a,null)},
$S:z+4}
B.chY.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.a.gS()
t=$.zg()
u.ak(t)
u.ak($.cVs())
x=2
return A.d(u.a0(0,t.gdO(),y.P),$async$$0)
case 2:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
B.chU.prototype={
$0(){var x=this.a,w=A.ae(x).c
w===$&&A.b()
return w.hs()?A.ae(x).ao(null):A.ae(x).bQ(0,"/partner-home",null)},
$S:0}
B.chX.prototype={
$0(){return new A.Q(new A.a1(40,40,40,40),C.a8D,null)},
$S:83}
B.chW.prototype={
$2(d,e){var x=d instanceof E.x5?G.aVv(d.a):"N\xe3o foi poss\xedvel carregar os pagamentos."
return new B.Y_(x,new B.chT(this.a),null)},
$S:z+5}
B.chT.prototype={
$0(){return this.a.gS().ak($.zg())},
$S:0}
B.chV.prototype={
$1(d){var x=d.a&&d.b,w=this.a
return x?w.aRp(d):w.b8x(d)},
$S:z+6}
B.chM.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
B.chH.prototype={
$0(){return this.a.Er(this.b)},
$S:0}
B.chI.prototype={
$0(){return this.a.Er(this.b)},
$S:0}
B.chJ.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
B.chK.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
B.chL.prototype={
$0(){return this.a.Kc(this.b)},
$S:0}
B.c6g.prototype={
$1(d){return C.f.aO(C.j.k(A.aw(d)),2,"0")+"/"+C.f.aO(C.j.k(A.ao(d)),2,"0")},
$S:151}
B.cBj.prototype={
$1(d){return A.aL(d,!1)},
$S:179}
B.caS.prototype={
$0(){var x=this.a
return x.p(new B.caR(x,this.b))},
$S:0}
B.caR.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.caT.prototype={
$0(){return A.ap(this.a,!1).bz()},
$S:0}
B.caU.prototype={
$0(){return A.ap(this.b,!1).ao(this.a.gbhp())},
$S:0}
B.cGb.prototype={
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
for(p=J.an(s);p.q();){q=p.gD(p)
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
$S:160};(function installTearOffs(){var x=a._static_0
x(B,"dLf","a_C",7)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.M,[B.Ek,B.Lx,B.rx])
x(A.bv,[B.cMJ,B.bnJ,B.chQ,B.chN,B.chV,B.c6g,B.cBj,B.cGb])
x(A.cL,[B.cMI,B.chW])
w(B.tJ,A.fm)
x(A.bQ,[B.bnK,B.chO,B.chP,B.chR,B.chS,B.chY,B.chU,B.chX,B.chT,B.chM,B.chH,B.chI,B.chJ,B.chK,B.chL,B.caS,B.caR,B.caT,B.caU])
w(B.Fc,A.dN)
w(B.aL7,A.dF)
x(A.G,[B.HC,B.ZM,B.aLA,B.ZI,B.Y_,B.amZ])
x(A.eP,[B.aIz,B.aRA,B.aKT])
w(B.P9,A.H)
w(B.aJT,A.Z)})()
A.bC(b.typeUniverse,JSON.parse('{"Y_":{"G":[],"e":[],"f":[]},"P9":{"H":[],"e":[],"f":[]},"Fc":{"H":[],"e":[],"f":[]},"aL7":{"Z":["Fc"]},"HC":{"G":[],"e":[],"f":[]},"aIz":{"H":[],"e":[],"f":[]},"aRA":{"H":[],"e":[],"f":[]},"ZM":{"G":[],"e":[],"f":[]},"aLA":{"G":[],"e":[],"f":[]},"ZI":{"G":[],"e":[],"f":[]},"aJT":{"Z":["P9"]},"aKT":{"H":[],"e":[],"f":[]},"amZ":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{I:x("ax<mK>"),l:x("ax<fq>"),Q:x("ax<Lx>"),Z:x("ax<T>"),P:x("D<mK>"),b:x("r<Ek>"),O:x("r<+(b2,c)>"),s:x("r<c>"),p:x("r<e>"),S:x("r<rx>"),a:x("a4<c,@>"),w:x("dS"),L:x("Lx"),T:x("tJ"),e:x("lU"),N:x("c"),z:x("rx"),q:x("dr"),y:x("C"),i:x("T"),A:x("@"),g:x("t<@>?"),h:x("a4<c,@>?"),X:x("M?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cfl=new A.F("Recebe pagamentos na app",null,C.jq,null,null,null,null,null,null,null)
D.cdl=new A.F("Os clientes pagam dentro da \xc0 Nossa! e o dinheiro vai para a tua conta.",null,N.IA,null,null,null,null,null,null,null)
D.bvN=x([D.cfl,C.aC,D.cdl],y.p)
D.app=new A.hW(C.au,C.h,C.l,C.G,null,C.ce,null,0,D.bvN,null)
D.as4=new A.a1(0,8,0,40)
D.atx=new A.a1(20,4,20,0)
D.aC7=new A.b2(57389,"HeroiconsSolid",null,!1)
D.bzB=x([],y.b)
D.a25=new B.tJ("manual","Manual","Levantas quando quiseres, com o bot\xe3o Levantar",0,"manual")
D.a26=new B.tJ("daily","Autom\xe1tico, di\xe1rio","A Stripe envia o saldo dispon\xedvel todos os dias",1,"daily")
D.bMB=new B.tJ("weekly","Autom\xe1tico, semanal","Todas as sextas-feiras",2,"weekly")
D.bMA=new B.tJ("monthly","Autom\xe1tico, mensal","No dia 1 de cada m\xeas",3,"monthly")
D.WK=x([D.a25,D.a26,D.bMB,D.bMA],A.B("r<tJ>"))
D.aHJ=new A.li("Pagamentos","O que recebeste e o que est\xe1 para chegar.",null)
D.bKt=new A.Q(C.al,D.aHJ,null)
D.aA9=new H.DT("Lucros e clientes",!0,B.dLf(),null)
D.bCx=x([D.aA9],y.p)
D.bUp=new A.c1("Exportar",null,D.bCx,16,null)
D.bL4=new A.Q(C.br,D.bUp,null)
D.bRy=new A.Y(C.fj,"Acompanha o estado em Pagamentos \u203a Levantamentos.")
D.cmJ=new B.aIz(null)
D.bxX=x([D.cmJ],y.p)
D.bUq=new A.c1("A caminho",null,D.bxX,16,null)
D.cpn=new B.aRA(null)
D.bxY=x([D.cpn],y.p)
D.bUt=new A.c1("Por cobrar",null,D.bxY,16,null)
D.bUw=new A.MU("Como funciona",null,null)
D.cdj=new A.F("N\xe3o foi poss\xedvel levantar. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.bZb=new A.bI(D.cdj,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null)
D.c3K=new A.O(!0,C.y,null,null,null,null,36,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccH=new A.F("Dispon\xedvel para receber",null,C.iw,null,null,null,null,null,null,null)
D.cdp=new A.F("Levantar saldo",null,null,null,null,null,null,null,null,null)
D.cdG=new A.F("Levantar",null,null,null,null,null,null,null,null,null)
D.cei=new A.F("Modo de levantamento",null,null,null,null,null,null,null,null,null)
D.cnV=new B.aKT(null)
D.con=new B.rx("Ainda n\xe3o fizeste nenhum levantamento.",null,null,null)
D.coo=new B.rx("Nada a caminho","Os pagamentos aparecem aqui quando os clientes pagam.",null,null)
D.coF=new B.ZI(Q.E3,"Sem custos de levantamento",null)
D.coG=new B.ZI(C.fj,"Chega em 1 a 3 dias \xfateis",null)
D.coY=new B.ZM(1,C.fk,"Os clientes pagam na app","O sinal e o restante entram no teu saldo, j\xe1 sem a taxa de servi\xe7o.",null)
D.cp0=new B.ZM(2,F.lR,"Levantas para o IBAN","Um toque em Levantar e o dinheiro chega em 1 a 3 dias \xfateis.",null)
D.cp8=new B.ZM(0,T.OL,"Confirma os teus dados","Identidade, morada e IBAN \u2014 pedidos pela Stripe, cerca de 5 minutos.",null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_I","cVs",()=>A.ez(new B.cMJ(),null,!1,null,null,y.L))
x($,"dXF","dmr",()=>C.bH.$1$1(new B.cGb(),y.i))})()};
(a=>{a["HVI1RSEvqmOrfl2GSc5OnDUcjTE="]=a.current})($__dart_deferred_initializers__);