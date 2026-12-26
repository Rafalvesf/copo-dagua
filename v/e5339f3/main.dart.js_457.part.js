((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,L,M,F,N,G,O,I,H,B={Eh:function Eh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},Lx:function Lx(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},cMN:function cMN(){},cMM:function cMM(){},
d86(d){return C.e.he(D.WH,new B.bnL(d),new B.bnM())},
cSO(d){var x=0,w=A.n(y.H)
var $async$cSO=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=2
return A.d(E.HM(A.S(["action","schedule","interval",d.c],y.N,y.A)),$async$cSO)
case 2:return A.l(null,w)}})
return A.m($async$cSO,w)},
tI:function tI(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
bnL:function bnL(d){this.a=d},
bnM:function bnM(){},
dw1(){return new B.Fa(null)},
dD9(d){var x
switch(d){case"weekly":x="\xe0s sextas-feiras"
break
case"monthly":x="no dia 1 de cada m\xeas"
break
default:x="todos os dias"
break}return x},
Fa:function Fa(d){this.a=d},
aL9:function aL9(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
chU:function chU(d,e){this.a=d
this.b=e},
chS:function chS(d){this.a=d},
chT:function chT(d){this.a=d},
chV:function chV(d){this.a=d},
chW:function chW(d){this.a=d},
chR:function chR(d){this.a=d},
ci1:function ci1(d){this.a=d},
chY:function chY(d){this.a=d},
ci0:function ci0(){},
ci_:function ci_(d){this.a=d},
chX:function chX(d){this.a=d},
chZ:function chZ(d){this.a=d},
chQ:function chQ(d){this.a=d},
chL:function chL(d,e){this.a=d
this.b=e},
chM:function chM(d,e){this.a=d
this.b=e},
chN:function chN(d){this.a=d},
chO:function chO(d){this.a=d},
chP:function chP(d,e){this.a=d
this.b=e},
rx:function rx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
HB:function HB(d,e){this.c=d
this.a=e},
aIB:function aIB(d){this.a=d},
c6i:function c6i(){},
aRC:function aRC(d){this.a=d},
cBn:function cBn(){},
ZN:function ZN(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aLC:function aLC(d,e,f){this.c=d
this.e=e
this.a=f},
ZJ:function ZJ(d,e,f){this.c=d
this.d=e
this.a=f},
Y0:function Y0(d,e,f){this.c=d
this.d=e
this.a=f},
P9:function P9(d,e){this.c=d
this.a=e},
aJV:function aJV(){this.d=$
this.c=this.a=null},
caU:function caU(d,e){this.a=d
this.b=e},
caT:function caT(d,e){this.a=d
this.b=e},
caV:function caV(d){this.a=d},
caW:function caW(d,e){this.a=d
this.b=e},
cGf:function cGf(){},
aKV:function aKV(d){this.a=d},
an0:function an0(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a_D(){var x=0,w=A.n(y.e),v,u,t,s,r,q,p,o,n,m
var $async$a_D=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(H.alk(),$async$a_D)
case 3:u=$.P()
t=u.b
t===$&&A.b()
s=t.gbs().e.a
r=(s==null?null:s.r).a
x=4
return A.d(t.R("partner_profiles").al(0,"business_name").V("id",r).c8(),$async$a_D)
case 4:q=e
t=q==null?null:J.i(q,"business_name")
p=H
o=J.cy(t==null?"Parceiro":t)
n="Lucros e clientes"
x=5
return A.d(u.b.R("bookings").al(0,"*, events(partner_name_1, partner_name_2, location), proposals(title)").V("partner_id",r).cK(0,"event_date",!1),$async$a_D)
case 5:m=e
x=6
return A.d(u.b.R("payments").al(0,"booking_id, type, status, amount, paid_at, due_at, provider").V("partner_id",r).Yt("booking_id","is",null).tx(0,"created_at"),$async$a_D)
case 6:v=p.d_2(o,n,m,e,!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$a_D,w)}},D,P,Q,R,S,T,K,U
J=c[1]
A=c[0]
C=c[2]
E=c[127]
L=c[93]
M=c[365]
F=c[270]
N=c[367]
G=c[107]
O=c[209]
I=c[146]
H=c[133]
B=a.updateHolder(c[38],B)
D=c[364]
P=c[112]
Q=c[264]
R=c[366]
S=c[190]
T=c[334]
K=c[148]
U=c[162]
B.Eh.prototype={}
B.Lx.prototype={}
B.tI.prototype={
I(){return"PayoutMode."+this.b}}
B.Fa.prototype={
P(){return new B.aL9()}}
B.aL9.prototype={
Er(d){return this.bms(d)},
bms(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Er=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:i=r.c
i.toString
x=3
return A.d(A.hf(!0,new B.chU(r,d),i,y.y),$async$Er)
case 3:if(f!==!0||r.c==null){x=1
break}r.p(new B.chV(r))
u=5
x=8
return A.d(L.aW7(d.Q),$async$Er)
case 8:q=f
if(r.c==null){s=[1]
x=6
break}r.gS().ak($.zf())
p=q.c
i=r.c
i.toString
n=A.aL(q.b/100,!0)
m=A.aL(q.b/100,!0)
l=p==null?"Chega em 1 a 3 dias \xfateis.":"Previsto at\xe9 "+C.f.aO(C.j.k(A.aw(p)),2,"0")+"/"+C.f.aO(C.j.k(A.ap(p)),2,"0")+"."
k=d.y
if(k==null)k="\u2014"
k=A.a([new A.Y(O.ha,l),new A.Y(F.lR,"IBAN \u2022\u2022\u2022\u2022 "+k),D.bRp],y.O)
A.ae(i).ag("/pay/done",new P.a6v("","",n,"Levantamento pedido!",m+" a caminho do teu IBAN",k,"Ver pagamentos","/partner-payments","Voltar ao in\xedcio","/partner-home"),y.X)
s.push(7)
x=6
break
case 5:u=4
h=t.pop()
i=A.a9(h)
if(i instanceof E.x4){o=i
i=r.c
if(i!=null)i.O(y.q).f.a4(A.c7(null,null,null,null,null,C.y,null,A.h(G.aVx(o.a),null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))}else{i=r.c
if(i!=null)i.O(y.q).f.a4(D.bZ3)}s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.p(new B.chW(r))
x=s.pop()
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Er,w)},
Kc(d){return this.bd0(d)},
bd0(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Kc=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=B.d86(d.ax)
n=s.c
n.toString
x=3
return A.d(A.bP(null,new B.chR(o),!1,n,!0,!1,null,y.T),$async$Kc)
case 3:r=f
if(r==null||r===o||s.c==null){x=1
break}u=5
x=8
return A.d(B.cSO(r),$async$Kc)
case 8:s.gS().ak($.zf())
n=s.c
if(n!=null)n.O(y.q).f.a4(A.c7(null,null,null,null,null,C.y,null,A.h("Levantamentos: "+r.d.toLowerCase(),null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
u=2
x=7
break
case 5:u=4
m=t.pop()
n=A.a9(m)
if(n instanceof E.x4){q=n
n=s.c
if(n!=null)n.O(y.q).f.a4(A.c7(null,null,null,null,null,C.y,null,A.h(G.aVx(q.a),null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))}else{n=s.c
if(n!=null)n.O(y.q).f.a4(S.HY)}x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Kc,w)},
t(d){var x=this,w=null,v=x.gS().G($.zf(),y.I),u=$.ay,t=D.as0.C(0,new A.a1(0,A.aS(d,C.b3,y.w).w.r.b,0,0)),s=y.p
return A.cN(w,C.bx,A.bF(!0,A.B3(A.cX(A.a([new A.Q(D.att,A.L(A.a([new U.Up(new B.chY(d),w)],s),C.u,C.h,C.l,0,w),w),D.bKl,new A.Q(C.bs,A.hB(v,new B.chZ(x),new B.ci_(x),new B.ci0(),!1,!0,!1),w),D.bKX],s),w,t,w,w,!1,!1),u,new B.ci1(x)),w,C.Z,!1),!0,w)},
b8y(d){var x,w=null,v=A.a5(22)
v=A.y(w,D.apl,C.r,w,w,new A.R(C.t,w,A.aV(C.bc,1),v,w,w,C.z),w,w,w,C.bv,w,w,w)
x=d.a?"Continuar ativa\xe7\xe3o":"Ativar pagamentos"
return A.x(A.a([v,D.bUn,D.cp0,C.ac,D.coQ,C.ac,D.coT,C.bt,new B.aLC(x,new B.chQ(this),w)],y.p),C.E,C.h,C.l)},
aRp(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="A pedir\u2026",j=d.d,i=j&&d.Q>0&&!m.w,h=A.a5(22),g=A.a5(999)
g=A.y(l,A.h(d.c&&j?"Pagamentos ativos":"Em verifica\xe7\xe3o",l,l,l,l,C.jn,l,l),C.r,l,l,new A.R(C.d4,l,l,g,l,l,C.z),l,l,l,C.dI,l,l,l)
x=d.Q
w=x/100
v=A.h(A.aL(w,!0),l,l,l,l,C.mB,l,l)
u=A.a([],y.s)
t=d.as
if(t>0)u.push("A chegar "+A.aL(t/100,!0)+".")
t=d.ax
s=t==="manual"
r=!s
if(r&&d.y!=null)u.push("Vai sozinho para a conta terminada em "+A.p(d.y)+" "+B.dD9(t)+".")
if(s&&d.y!=null)u.push("Levantas para a conta terminada em "+A.p(d.y)+".")
q=y.p
u=A.a([g,C.ac,D.ccx,C.aB,v,C.M,A.h(C.e.a2(u," "),l,l,l,l,C.hs,l,l)],q)
if(r&&j&&x>0){g=m.w?k:"Levantar j\xe1 "+A.aL(w,!0)
C.e.n(u,A.a([C.aD,new K.tE(g,i?new B.chL(m,d):l,!0,!1,l)],q))}if(s){if(m.w)j=k
else if(!j)j="Levantamentos por ativar"
else j=x>0?"Levantar "+A.aL(w,!0):"Sem saldo para levantar"
C.e.n(u,A.a([C.aD,new K.tE(j,i?new B.chM(m,d):l,!1,!1,l)],q))}j=A.a([A.y(l,A.x(u,C.G,C.h,C.l),C.r,l,l,new A.R(C.t,l,l,h,l,l,C.z),l,l,l,C.bv,l,l,l),D.cnN],q)
if(d.gG5())C.e.n(j,A.a([C.S,new B.an0("A Stripe precisa de mais dados para n\xe3o parar os pagamentos.","Completar",new B.chN(m),C.et,l)],q))
j.push(D.bUh)
j.push(D.bUk)
h=y.S
g=A.a([],h)
x=d.at
w=x.length
if(w===0)g.push(D.cof)
else for(p=0;p<x.length;x.length===w||(0,A.I)(x),++p){o=x[p]
v=A.aL(o.b/100,!0)
n=o.d
if(n==null)n=o.c
u=n==null?"":C.f.aO(C.j.k(A.aw(n)),2,"0")+"/"+C.f.aO(C.j.k(A.ap(n)),2,"0")+"/"+A.az(n)
g.push(new B.rx(v,u,o.gPH(),l))}j.push(new A.c1("Levantamentos",l,A.a([new B.HB(g,l)],q),16,l))
g=d.y
if(g==null)g=d.gG5()?"Em falta":""
else g="terminado em "+g
j.push(new A.c1("Conta",l,A.a([new B.HB(A.a([new B.rx("Dados e IBAN",l,g,new B.chO(m)),new B.rx("Modo de levantamento",l,B.d86(t).d,new B.chP(m,d))],h),l)],q),16,l))
return A.x(j,C.E,C.h,C.l)}}
B.rx.prototype={}
B.HB.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o=null,n=y.p,m=A.a([],n)
for(x=this.c,w=A.e6(x,0,y.z),v=J.an(w.a),u=w.b,w=new A.bJ(v,u,A.u(w).i("bJ<1>"));w.q();){t=w.c
t=t>=0?new A.Y(u+t,v.gD(v)):A.ak(A.bX())
s=t.b
r=s.d
t=t.a<x.length-1?M.pq:o
q=A.a([A.h(s.a,o,o,o,o,C.a5,o,o)],n)
p=s.b
if(p!=null&&p.length!==0)q.push(A.h(p,o,o,o,o,C.iu,o,o))
q=A.a([new A.bI(1,C.at,A.x(q,C.G,C.bU,C.l),o)],n)
p=s.c
if(p!=null&&p.length!==0)q.push(A.h(p,o,o,o,o,C.l5,o,o))
if(r!=null)C.e.n(q,A.a([C.bf,C.ii],n))
m.push(A.d4(C.bz,A.y(o,A.L(q,C.u,C.h,C.l,0,o),C.r,o,C.cK,t,o,o,o,o,o,o,o),C.a1,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,r,o,o,o,o,o,o,!1,C.aZ))}return A.y(o,A.x(m,C.u,C.h,C.l),C.r,o,o,o,o,o,o,C.Z,o,o,o)}}
B.aIB.prototype={
b9(d,e){var x,w,v,u,t,s,r=null,q=e.G($.cVw(),y.Q),p=q.gv(q)
q=p==null
x=q?r:p.a
if(x==null)x=D.bzt
w=new B.c6i()
if(x.length===0){q=q?r:p.e
return new B.HB(A.a([(q==null?0:q)>0.009?new B.rx("Pago, por libertar",r,A.aL(p.e,!1),r):D.cog],y.S),r)}q=A.a([],y.S)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.I)(x),++u){t=x[u]
if(t.b){s=t.d
s=s==null?"Sinal, liberta em 48 h":"Sinal, liberta a "+A.p(w.$1(s.dH()))}else{s=t.d
s=s==null?"Resto, 3 dias depois do evento":"Resto, liberta a "+A.p(w.$1(s.dH()))}q.push(new B.rx(t.a,s,A.aL(t.c,!0),r))}return new B.HB(q,r)}}
B.aRC.prototype={
b9(d,e){var x,w,v=null,u=e.G($.cVw(),y.Q),t=u.gv(u)
u=e.G($.d2D(),y.l)
x=u.gv(u)
if(x==null)x=C.fg
u=t==null
w=u?v:t.c
w=A.aL(w==null?0:w,!1)
u=u?v:t.d
u=A.a([new B.rx("Sinais por pagar","Os clientes ainda n\xe3o pagaram",w,v),new B.rx("Restante por cobrar","Pago at\xe9 30 dias antes do evento",A.aL(u==null?0:u,!1),v)],y.S)
return A.x(A.a([new B.HB(u,v),C.M,A.h("O sinal \xe9 libertado 48 h depois de o cliente o pagar; o restante, 3 dias depois do evento."+(x.a.length===0&&x.b<=0?"":" Valores antes da taxa da \xc0 Nossa! ("+x.My(new B.cBn())+" do valor da reserva, IVA inclu\xeddo), descontada nessa altura."),v,v,v,v,C.hs,v,v)],y.p),C.E,C.h,C.l)}}
B.ZN.prototype={
t(d){var x=this,w=null,v=I.cUF(w,22,1),u=y.p
return A.y(w,A.L(A.a([A.Wo(x.d,C.VW[C.j.aD(x.c,4)]),C.aj,A.a3(A.x(A.a([A.h(x.e,w,w,w,w,C.dQ,w,w),C.aS,A.h(x.f,w,w,w,w,C.a9O,w,w)],u),C.G,C.h,C.l),1)],u),C.u,C.h,C.l,0,w),C.r,w,w,v,w,w,w,C.cM,w,w,w)}}
B.aLC.prototype={
t(d){var x=null,w=A.cc(C.x,C.x.c3(0.35),C.t,C.t,x,x,C.aa,x,x,C.p1),v=A.a([],y.p)
v.push(new A.d6(1,C.b4,A.h(this.c,1,C.Y,x,x,x,x,x),x))
return A.aG(new A.am(A.bE(A.L(v,C.u,C.h,C.J,0,x),this.e,w),x),54,x)}}
B.ZJ.prototype={
t(d){var x=null
return A.L(A.a([A.aY(this.c,$.ay,x,x,18),C.af,A.a3(A.h(this.d,x,x,x,x,C.Iy,x,x),1)],y.p),C.u,C.h,C.l,0,x)}}
B.Y0.prototype={
t(d){var x=null,w=I.cUF(x,22,1)
return A.y(x,A.x(A.a([A.h(this.c,x,x,x,x,C.my,C.a3,x),new A.am(A.cR(C.td,x,x,this.d,x,x),x)],y.p),C.u,C.h,C.l),C.r,x,x,w,x,x,x,C.bv,x,x,x)}}
B.P9.prototype={
P(){return new B.aJV()}}
B.aJV.prototype={
gbhq(){var x=this.d
return x===$?this.d=this.a.c:x},
t(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.p,k=A.a([],l)
for(x=0;x<4;++x){w=D.WH[x]
v=n.d
if(v===$){v=n.d=n.a.c
u=v}else u=v
t=v===w?$.ay:m
s=u===w?2:1
r=new A.b8(18,18)
if(t==null)t=m
else{q=new A.ba(t,s,C.ae,-1)
t=new A.dA(q,q,q,q)}s=w===D.a22?D.aC4:C.E3
s=A.aY(s,$.ay,m,m,m)
p=A.x(A.a([A.h(w.d,m,m,m,m,C.dQ,m,m),A.h(w.e,m,m,m,m,C.bj,m,m)],l),C.G,C.h,C.l)
v=n.d
if(v===$){v=n.d=n.a.c
u=v}else u=v
o=v===w?C.hb:R.OU
C.e.n(k,A.a([A.d4(m,A.fo(m,A.L(A.a([s,C.aj,new A.bI(1,C.at,p,m),A.aY(o,u===w?$.ay:C.cc,m,m,m)],l),C.u,C.h,C.l,0,m),m,C.aJ,new A.R(C.t,m,t,new A.cI(r,r,r,r),C.cH,m,C.z),C.cy,m,m,m,C.eB,m),C.a1,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new B.caU(n,w),m,m,m,m,m,m,!1,C.aZ),C.M],l))}return new A.f2(D.ce8,A.x(k,C.u,C.h,C.J),A.a([new A.am(A.cR(C.d0,m,m,new B.caV(d),m,m),m),new A.am(A.bE(C.dy,new B.caW(n,d),m),m)],l),m)}}
B.aKV.prototype={
b9(d,e){var x=null,w=e.G($.dmu(),y.Z),v=w.gv(w)
if(v==null)v=0
if(v<=0.004)return C.a9
return new A.Q(C.jL,A.oc(A.h("Taxas de servi\xe7o de reservas que cancelaste: "+A.aL(v,!0)+". S\xe3o descontadas nos pr\xf3ximos pagamentos.",x,x,x,x,C.a9H,x,x),C.t,C.eB,14,C.et),x)}}
B.an0.prototype={
t(d){var x=this,w=null,v=x.f,u=A.a3(A.h(x.c,2,C.Y,w,w,C.dx,w,w),1),t=A.a5(16)
return A.d4(C.bz,A.oc(A.L(A.a([new A.If(v,w),C.af,u,C.af,A.y(C.H,A.h(x.d,w,w,w,w,C.kh,w,w),C.r,w,w,new A.R(C.x,w,w,t,w,w,C.z),w,32,w,C.cz,w,w,w)],y.p),C.u,C.h,C.l,0,w),C.t,C.Nl,14,v),C.a1,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,x.e,w,w,w,w,w,w,!1,C.aZ)}}
var z=a.updateTypes(["D<Lx>(at)","v(Eh,Eh)","C(tI)","tI()","P9(N)","Y0(M,c6)","e(mK)","D<lU>()"])
B.cMN.prototype={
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
for(s=y.a,p=J.bi(b2,s),o=A.u(p),p=new A.ah(p,p.gA(p),o.i("ah<U.E>")),n=y.h,m=y.g,o=o.i("U.E"),l=0,k=0,j=0,i=0;p.q();){h=p.d
if(h==null)h=o.a(h)
g=J.a6(h)
f=A.ds(g.h(h,"total_amount"))
e=m.a(g.h(h,"payments"))
e=J.bi(e==null?C.ah:e,s)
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
a6=A.w(a3.h(a2,"paid_at"))
a7=A.cV(a6==null?"":a6)
a6=A.w(g.h(h,"event_date"))
a8=A.cV(a6==null?"":a6)
a6=A.d_6(n.a(g.h(h,"events")),n.a(g.h(h,"profiles")))
if(a5)a9=a7==null?null:a7.e8(1728e8)
else a9=a8==null?null:a8.e8(2592e8)
q.push(new B.Eh(a6,a5,a4,a9))}}if(J.o(a3.h(a2,"status"),"pending")&&J.o(a3.h(a2,"type"),"deposit"))a1+=a4}l+=a0
k+=a1
b0=f-a0-a1
if(b0>0.009)j+=b0}C.e.cA(q,new B.cMM())
v=new B.Lx(q,k,j,i)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$1,w)},
$S:z+0}
B.cMM.prototype={
$2(d,e){var x,w=d.d
if(w==null)w=A.bq(9999,1,1,0,0)
x=e.d
return w.by(0,x==null?A.bq(9999,1,1,0,0):x)},
$S:z+1}
B.bnL.prototype={
$1(d){return d.c===this.a},
$S:z+2}
B.bnM.prototype={
$0(){return D.a23},
$S:z+3}
B.chU.prototype={
$1(d){var x,w=null,v=this.b,u=A.h(A.aL(v.Q/100,!0),w,w,w,w,D.c3B,w,w)
v=v.y
if(v==null)v="\u2014"
x=y.p
return new A.f2(D.cdf,A.x(A.a([u,C.S,new B.ZJ(F.lR,"Para o IBAN \u2022\u2022\u2022\u2022 "+v,w),C.M,D.coy,C.M,D.cox],x),C.E,C.h,C.J),A.a([new A.am(A.cR(C.d0,w,w,new B.chS(d),w,w),w),new A.am(A.bE(D.cdw,new B.chT(d),w),w)],x),w)},
$S:19}
B.chS.prototype={
$0(){return A.ao(this.a,!1).ao(!1)},
$S:0}
B.chT.prototype={
$0(){return A.ao(this.a,!1).ao(!0)},
$S:0}
B.chV.prototype={
$0(){return this.a.w=!0},
$S:0}
B.chW.prototype={
$0(){return this.a.w=!1},
$S:0}
B.chR.prototype={
$1(d){return new B.P9(this.a,null)},
$S:z+4}
B.ci1.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.a.gS()
t=$.zf()
u.ak(t)
u.ak($.cVw())
x=2
return A.d(u.a0(0,t.gdO(),y.P),$async$$0)
case 2:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
B.chY.prototype={
$0(){var x=this.a,w=A.ae(x).c
w===$&&A.b()
return w.hs()?A.ae(x).ao(null):A.ae(x).bQ(0,"/partner-home",null)},
$S:0}
B.ci0.prototype={
$0(){return new A.Q(new A.a1(40,40,40,40),C.a8z,null)},
$S:83}
B.ci_.prototype={
$2(d,e){var x=d instanceof E.x4?G.aVx(d.a):"N\xe3o foi poss\xedvel carregar os pagamentos."
return new B.Y0(x,new B.chX(this.a),null)},
$S:z+5}
B.chX.prototype={
$0(){return this.a.gS().ak($.zf())},
$S:0}
B.chZ.prototype={
$1(d){var x=d.a&&d.b,w=this.a
return x?w.aRp(d):w.b8y(d)},
$S:z+6}
B.chQ.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
B.chL.prototype={
$0(){return this.a.Er(this.b)},
$S:0}
B.chM.prototype={
$0(){return this.a.Er(this.b)},
$S:0}
B.chN.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
B.chO.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
B.chP.prototype={
$0(){return this.a.Kc(this.b)},
$S:0}
B.c6i.prototype={
$1(d){return C.f.aO(C.j.k(A.aw(d)),2,"0")+"/"+C.f.aO(C.j.k(A.ap(d)),2,"0")},
$S:151}
B.cBn.prototype={
$1(d){return A.aL(d,!1)},
$S:179}
B.caU.prototype={
$0(){var x=this.a
return x.p(new B.caT(x,this.b))},
$S:0}
B.caT.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.caV.prototype={
$0(){return A.ao(this.a,!1).bz()},
$S:0}
B.caW.prototype={
$0(){return A.ao(this.b,!1).ao(this.a.gbhq())},
$S:0}
B.cGf.prototype={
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
x(B,"dLi","a_D",7)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.M,[B.Eh,B.Lx,B.rx])
x(A.bv,[B.cMN,B.bnL,B.chU,B.chR,B.chZ,B.c6i,B.cBn,B.cGf])
x(A.cL,[B.cMM,B.ci_])
w(B.tI,A.fm)
x(A.bU,[B.bnM,B.chS,B.chT,B.chV,B.chW,B.ci1,B.chY,B.ci0,B.chX,B.chQ,B.chL,B.chM,B.chN,B.chO,B.chP,B.caU,B.caT,B.caV,B.caW])
w(B.Fa,A.dN)
w(B.aL9,A.dD)
x(A.G,[B.HB,B.ZN,B.aLC,B.ZJ,B.Y0,B.an0])
x(A.eQ,[B.aIB,B.aRC,B.aKV])
w(B.P9,A.H)
w(B.aJV,A.Z)})()
A.bD(b.typeUniverse,JSON.parse('{"Y0":{"G":[],"e":[],"f":[]},"P9":{"H":[],"e":[],"f":[]},"Fa":{"H":[],"e":[],"f":[]},"aL9":{"Z":["Fa"]},"HB":{"G":[],"e":[],"f":[]},"aIB":{"H":[],"e":[],"f":[]},"aRC":{"H":[],"e":[],"f":[]},"ZN":{"G":[],"e":[],"f":[]},"aLC":{"G":[],"e":[],"f":[]},"ZJ":{"G":[],"e":[],"f":[]},"aJV":{"Z":["P9"]},"aKV":{"H":[],"e":[],"f":[]},"an0":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{I:x("ax<mK>"),l:x("ax<fq>"),Q:x("ax<Lx>"),Z:x("ax<T>"),P:x("D<mK>"),b:x("r<Eh>"),O:x("r<+(b2,c)>"),s:x("r<c>"),p:x("r<e>"),S:x("r<rx>"),a:x("a4<c,@>"),w:x("dS"),L:x("Lx"),T:x("tI"),e:x("lU"),N:x("c"),z:x("rx"),q:x("dr"),y:x("C"),i:x("T"),A:x("@"),g:x("t<@>?"),h:x("a4<c,@>?"),X:x("M?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cfb=new A.F("Recebe pagamentos na app",null,C.jp,null,null,null,null,null,null,null)
D.cdb=new A.F("Os clientes pagam dentro da \xc0 Nossa! e o dinheiro vai para a tua conta.",null,N.IB,null,null,null,null,null,null,null)
D.bvH=x([D.cfb,C.aB,D.cdb],y.p)
D.apl=new A.hW(C.au,C.h,C.l,C.G,null,C.cd,null,0,D.bvH,null)
D.as0=new A.a1(0,8,0,40)
D.att=new A.a1(20,4,20,0)
D.aC4=new A.b2(57389,"HeroiconsSolid",null,!1)
D.bzt=x([],y.b)
D.a22=new B.tI("manual","Manual","Levantas quando quiseres, com o bot\xe3o Levantar",0,"manual")
D.a23=new B.tI("daily","Autom\xe1tico, di\xe1rio","A Stripe envia o saldo dispon\xedvel todos os dias",1,"daily")
D.bMs=new B.tI("weekly","Autom\xe1tico, semanal","Todas as sextas-feiras",2,"weekly")
D.bMr=new B.tI("monthly","Autom\xe1tico, mensal","No dia 1 de cada m\xeas",3,"monthly")
D.WH=x([D.a22,D.a23,D.bMs,D.bMr],A.B("r<tI>"))
D.aHF=new A.li("Pagamentos","O que recebeste e o que est\xe1 para chegar.",null)
D.bKl=new A.Q(C.ak,D.aHF,null)
D.aA6=new H.DQ("Lucros e clientes",!0,B.dLi(),null)
D.bCp=x([D.aA6],y.p)
D.bUg=new A.c1("Exportar",null,D.bCp,16,null)
D.bKX=new A.Q(C.bs,D.bUg,null)
D.bRp=new A.Y(C.fi,"Acompanha o estado em Pagamentos \u203a Levantamentos.")
D.cmB=new B.aIB(null)
D.bxP=x([D.cmB],y.p)
D.bUh=new A.c1("A caminho",null,D.bxP,16,null)
D.cpf=new B.aRC(null)
D.bxQ=x([D.cpf],y.p)
D.bUk=new A.c1("Por cobrar",null,D.bxQ,16,null)
D.bUn=new A.MU("Como funciona",null,null)
D.cd9=new A.F("N\xe3o foi poss\xedvel levantar. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.bZ3=new A.bH(D.cd9,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.y,null)
D.c3B=new A.O(!0,C.x,null,null,null,null,36,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccx=new A.F("Dispon\xedvel para receber",null,C.iu,null,null,null,null,null,null,null)
D.cdf=new A.F("Levantar saldo",null,null,null,null,null,null,null,null,null)
D.cdw=new A.F("Levantar",null,null,null,null,null,null,null,null,null)
D.ce8=new A.F("Modo de levantamento",null,null,null,null,null,null,null,null,null)
D.cnN=new B.aKV(null)
D.cof=new B.rx("Ainda n\xe3o fizeste nenhum levantamento.",null,null,null)
D.cog=new B.rx("Nada a caminho","Os pagamentos aparecem aqui quando os clientes pagam.",null,null)
D.cox=new B.ZJ(Q.E4,"Sem custos de levantamento",null)
D.coy=new B.ZJ(C.fi,"Chega em 1 a 3 dias \xfateis",null)
D.coQ=new B.ZN(1,C.fj,"Os clientes pagam na app","O sinal e o restante entram no teu saldo, j\xe1 sem a taxa de servi\xe7o.",null)
D.coT=new B.ZN(2,F.lR,"Levantas para o IBAN","Um toque em Levantar e o dinheiro chega em 1 a 3 dias \xfateis.",null)
D.cp0=new B.ZN(0,T.OK,"Confirma os teus dados","Identidade, morada e IBAN \u2014 pedidos pela Stripe, cerca de 5 minutos.",null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_L","cVw",()=>A.ez(new B.cMN(),null,!1,null,null,y.L))
x($,"dXI","dmu",()=>C.bH.$1$1(new B.cGf(),y.i))})()};
(a=>{a["PfckIJopHF0eLpgFoAadmMPB8iI="]=a.current})($__dart_deferred_initializers__);