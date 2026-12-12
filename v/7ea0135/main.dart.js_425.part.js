((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,L,M,F,N,G,O,H,I,B={Ef:function Ef(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},Lo:function Lo(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},cMj:function cMj(){},cMi:function cMi(){},
d7D(d){return C.e.hx(D.WI,new B.bnD(d),new B.bnE())},
cSi(d){var x=0,w=A.n(y.H)
var $async$cSi=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=2
return A.d(E.HJ(A.R(["action","schedule","interval",d.c],y.N,y.A)),$async$cSi)
case 2:return A.l(null,w)}})
return A.m($async$cSi,w)},
tG:function tG(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
bnD:function bnD(d){this.a=d},
bnE:function bnE(){},
dvs(){return new B.F7(null)},
dCz(d){var x
switch(d){case"weekly":x="\xe0s sextas-feiras"
break
case"monthly":x="no dia 1 de cada m\xeas"
break
default:x="todos os dias"
break}return x},
F7:function F7(d){this.a=d},
aKY:function aKY(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
chz:function chz(d,e){this.a=d
this.b=e},
chx:function chx(d){this.a=d},
chy:function chy(d){this.a=d},
chA:function chA(d){this.a=d},
chB:function chB(d){this.a=d},
chw:function chw(d){this.a=d},
chH:function chH(d){this.a=d},
chD:function chD(d){this.a=d},
chG:function chG(){},
chF:function chF(d){this.a=d},
chC:function chC(d){this.a=d},
chE:function chE(d){this.a=d},
chv:function chv(d){this.a=d},
chq:function chq(d,e){this.a=d
this.b=e},
chr:function chr(d,e){this.a=d
this.b=e},
chs:function chs(d){this.a=d},
cht:function cht(d){this.a=d},
chu:function chu(d,e){this.a=d
this.b=e},
rw:function rw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Hy:function Hy(d,e){this.c=d
this.a=e},
aIp:function aIp(d){this.a=d},
c60:function c60(){},
aRo:function aRo(d){this.a=d},
cAY:function cAY(){},
ZH:function ZH(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aLq:function aLq(d,e,f){this.c=d
this.e=e
this.a=f},
ZD:function ZD(d,e,f){this.c=d
this.d=e
this.a=f},
XU:function XU(d,e,f){this.c=d
this.d=e
this.a=f},
P_:function P_(d,e){this.c=d
this.a=e},
aJJ:function aJJ(){this.d=$
this.c=this.a=null},
caB:function caB(d,e){this.a=d
this.b=e},
caA:function caA(d,e){this.a=d
this.b=e},
caC:function caC(d){this.a=d},
caD:function caD(d,e){this.a=d
this.b=e},
cFO:function cFO(){},
aKJ:function aKJ(d){this.a=d},
amR:function amR(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a_v(){var x=0,w=A.n(y.e),v,u,t,s,r,q,p,o,n,m
var $async$a_v=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(H.ala(),$async$a_v)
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
o=J.cy(t==null?"Parceiro":t)
n="Lucros e clientes"
x=5
return A.d(u.b.R("bookings").al(0,"*, events(partner_name_1, partner_name_2, location), proposals(title)").V("partner_id",r).cL(0,"event_date",!1),$async$a_v)
case 5:m=e
x=6
return A.d(u.b.R("payments").al(0,"booking_id, type, status, amount, paid_at, due_at, provider").V("partner_id",r).Yq("booking_id","is",null).tx(0,"created_at"),$async$a_v)
case 6:v=p.cZw(o,n,m,e,!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$a_v,w)}},D,P,Q,R,S,T,K,U
J=c[1]
A=c[0]
C=c[2]
E=c[124]
L=c[91]
M=c[349]
F=c[260]
N=c[351]
G=c[105]
O=c[200]
H=c[130]
I=c[141]
B=a.updateHolder(c[38],B)
D=c[348]
P=c[110]
Q=c[254]
R=c[350]
S=c[182]
T=c[317]
K=c[143]
U=c[156]
B.Ef.prototype={}
B.Lo.prototype={}
B.tG.prototype={
I(){return"PayoutMode."+this.b}}
B.F7.prototype={
P(){return new B.aKY()}}
B.aKY.prototype={
Et(d){return this.bmo(d)},
bmo(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Et=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:i=r.c
i.toString
x=3
return A.d(A.hf(!0,new B.chz(r,d),i,y.y),$async$Et)
case 3:if(f!==!0||r.c==null){x=1
break}r.p(new B.chA(r))
u=5
x=8
return A.d(L.aVS(d.Q),$async$Et)
case 8:q=f
if(r.c==null){s=[1]
x=6
break}r.gS().ak($.zf())
p=q.c
i=r.c
i.toString
n=A.aL(q.b/100,!0)
m=A.aL(q.b/100,!0)
l=p==null?"Chega em 1 a 3 dias \xfateis.":"Previsto at\xe9 "+C.f.aO(C.j.k(A.aw(p)),2,"0")+"/"+C.f.aO(C.j.k(A.aq(p)),2,"0")+"."
k=d.y
if(k==null)k="\u2014"
k=A.a([new A.Y(O.iU,l),new A.Y(F.lP,"IBAN \u2022\u2022\u2022\u2022 "+k),D.bR4],y.O)
A.ae(i).ag("/pay/done",new P.a6r("","",n,"Levantamento pedido!",m+" a caminho do teu IBAN",k,"Ver pagamentos","/partner-payments","Voltar ao in\xedcio","/partner-home"),y.X)
s.push(7)
x=6
break
case 5:u=4
h=t.pop()
i=A.a9(h)
if(i instanceof E.x7){o=i
i=r.c
if(i!=null)i.O(y.q).f.a4(A.c7(null,null,null,null,null,C.y,null,A.h(G.aVg(o.a),null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))}else{i=r.c
if(i!=null)i.O(y.q).f.a4(D.bYI)}s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.p(new B.chB(r))
x=s.pop()
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Et,w)},
Kc(d){return this.bcX(d)},
bcX(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Kc=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=B.d7D(d.ax)
n=s.c
n.toString
x=3
return A.d(A.bQ(null,new B.chw(o),!1,n,!0,!1,null,y.T),$async$Kc)
case 3:r=f
if(r==null||r===o||s.c==null){x=1
break}u=5
x=8
return A.d(B.cSi(r),$async$Kc)
case 8:s.gS().ak($.zf())
n=s.c
if(n!=null)n.O(y.q).f.a4(A.c7(null,null,null,null,null,C.y,null,A.h("Levantamentos: "+r.d.toLowerCase(),null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
u=2
x=7
break
case 5:u=4
m=t.pop()
n=A.a9(m)
if(n instanceof E.x7){q=n
n=s.c
if(n!=null)n.O(y.q).f.a4(A.c7(null,null,null,null,null,C.y,null,A.h(G.aVg(q.a),null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))}else{n=s.c
if(n!=null)n.O(y.q).f.a4(S.HU)}x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Kc,w)},
t(d){var x=this,w=null,v=x.gS().F($.zf(),y.I),u=$.ax,t=D.arW.B(0,new A.a3(0,A.aT(d,C.b5,y.w).w.r.b,0,0)),s=y.p
return A.cO(w,C.bA,A.bF(!0,A.B1(A.cZ(A.a([new A.S(D.atj,A.N(A.a([new U.Uh(new B.chD(d),w)],s),C.u,C.h,C.l,0,w),w),D.bK4,new A.S(C.by,A.hA(v,new B.chE(x),new B.chF(x),new B.chG(),!1,!0,!1),w),D.bKC],s),w,t,w,w,!1,!1),u,new B.chH(x)),w,C.Y,!1),!0,w)},
b8u(d){var x,w=null,v=A.a2(22)
v=A.A(w,D.apg,C.r,w,w,new A.Q(C.t,w,A.aW(C.bb,1),v,w,w,C.z),w,w,w,C.bu,w,w,w)
x=d.a?"Continuar ativa\xe7\xe3o":"Ativar pagamentos"
return A.x(A.a([v,D.bU5,D.coH,C.ad,D.cow,C.ad,D.coz,C.br,new B.aLq(x,new B.chv(this),w)],y.p),C.E,C.h,C.l)},
aRm(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="A pedir\u2026",j=d.d,i=j&&d.Q>0&&!m.w,h=A.a2(22),g=A.a2(999)
g=A.A(l,A.h(d.c&&j?"Pagamentos ativos":"Em verifica\xe7\xe3o",l,l,l,l,C.jn,l,l),C.r,l,l,new A.Q(C.cZ,l,l,g,l,l,C.z),l,l,l,C.dK,l,l,l)
x=d.Q
w=x/100
v=A.h(A.aL(w,!0),l,l,l,l,C.mv,l,l)
u=A.a([],y.s)
t=d.as
if(t>0)u.push("A chegar "+A.aL(t/100,!0)+".")
t=d.ax
s=t==="manual"
r=!s
if(r&&d.y!=null)u.push("Vai sozinho para a conta terminada em "+A.p(d.y)+" "+B.dCz(t)+".")
if(s&&d.y!=null)u.push("Levantas para a conta terminada em "+A.p(d.y)+".")
q=y.p
u=A.a([g,C.ad,D.ccc,C.aC,v,C.M,A.h(C.e.a1(u," "),l,l,l,l,C.hn,l,l)],q)
if(r&&j&&x>0){g=m.w?k:"Levantar j\xe1 "+A.aL(w,!0)
C.e.n(u,A.a([C.aA,new K.tC(g,i?new B.chq(m,d):l,!0,!1,l)],q))}if(s){if(m.w)j=k
else if(!j)j="Levantamentos por ativar"
else j=x>0?"Levantar "+A.aL(w,!0):"Sem saldo para levantar"
C.e.n(u,A.a([C.aA,new K.tC(j,i?new B.chr(m,d):l,!1,!1,l)],q))}j=A.a([A.A(l,A.x(u,C.G,C.h,C.l),C.r,l,l,new A.Q(C.t,l,l,h,l,l,C.z),l,l,l,C.bu,l,l,l),D.cnu],q)
if(d.gG7())C.e.n(j,A.a([C.S,new B.amR("A Stripe precisa de mais dados para n\xe3o parar os pagamentos.","Completar",new B.chs(m),C.eK,l)],q))
j.push(D.bU_)
j.push(D.bU2)
h=y.S
g=A.a([],h)
x=d.at
w=x.length
if(w===0)g.push(D.cnX)
else for(p=0;p<x.length;x.length===w||(0,A.I)(x),++p){o=x[p]
v=A.aL(o.b/100,!0)
n=o.d
if(n==null)n=o.c
u=n==null?"":C.f.aO(C.j.k(A.aw(n)),2,"0")+"/"+C.f.aO(C.j.k(A.aq(n)),2,"0")+"/"+A.aC(n)
g.push(new B.rw(v,u,o.gPE(),l))}j.push(new A.c1("Levantamentos",l,A.a([new B.Hy(g,l)],q),16,l))
g=d.y
if(g==null)g=d.gG7()?"Em falta":""
else g="terminado em "+g
j.push(new A.c1("Conta",l,A.a([new B.Hy(A.a([new B.rw("Dados e IBAN",l,g,new B.cht(m)),new B.rw("Modo de levantamento",l,B.d7D(t).d,new B.chu(m,d))],h),l)],q),16,l))
return A.x(j,C.E,C.h,C.l)}}
B.rw.prototype={}
B.Hy.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o=null,n=y.p,m=A.a([],n)
for(x=this.c,w=A.en(x,0,y.z),v=J.ao(w.a),u=w.b,w=new A.bV(v,u,A.u(w).i("bV<1>"));w.q();){t=w.c
t=t>=0?new A.Y(u+t,v.gE(v)):A.al(A.c0())
s=t.b
r=s.d
t=t.a<x.length-1?M.pp:o
q=A.a([A.h(s.a,o,o,o,o,C.ab,o,o)],n)
p=s.b
if(p!=null&&p.length!==0)q.push(A.h(p,o,o,o,o,C.is,o,o))
q=A.a([new A.bI(1,C.at,A.x(q,C.G,C.bS,C.l),o)],n)
p=s.c
if(p!=null&&p.length!==0)q.push(A.h(p,o,o,o,o,C.l6,o,o))
if(r!=null)C.e.n(q,A.a([C.bh,C.jY],n))
m.push(A.d4(C.bz,A.A(o,A.N(q,C.u,C.h,C.l,0,o),C.r,o,C.cL,t,o,o,o,o,o,o,o),C.a_,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,r,o,o,o,o,o,o,!1,C.aZ))}return A.A(o,A.x(m,C.u,C.h,C.l),C.r,o,o,o,o,o,o,C.Y,o,o,o)}}
B.aIp.prototype={
b8(d,e){var x,w,v,u,t,s,r=null,q=e.F($.cV0(),y.Q),p=q.gv(q)
q=p==null
x=q?r:p.a
if(x==null)x=D.bz8
w=new B.c60()
if(x.length===0){q=q?r:p.e
return new B.Hy(A.a([(q==null?0:q)>0.009?new B.rw("Pago, por libertar",r,A.aL(p.e,!1),r):D.cnY],y.S),r)}q=A.a([],y.S)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.I)(x),++u){t=x[u]
if(t.b){s=t.d
s=s==null?"Sinal, liberta em 48 h":"Sinal, liberta a "+A.p(w.$1(s.dI()))}else{s=t.d
s=s==null?"Resto, 3 dias depois do evento":"Resto, liberta a "+A.p(w.$1(s.dI()))}q.push(new B.rw(t.a,s,A.aL(t.c,!0),r))}return new B.Hy(q,r)}}
B.aRo.prototype={
b8(d,e){var x,w,v=null,u=e.F($.cV0(),y.Q),t=u.gv(u)
u=e.F($.d26(),y.l)
x=u.gv(u)
if(x==null)x=C.ff
u=t==null
w=u?v:t.c
w=A.aL(w==null?0:w,!1)
u=u?v:t.d
u=A.a([new B.rw("Sinais por pagar","Os clientes ainda n\xe3o pagaram",w,v),new B.rw("Restante por cobrar","Pago at\xe9 30 dias antes do evento",A.aL(u==null?0:u,!1),v)],y.S)
return A.x(A.a([new B.Hy(u,v),C.M,A.h("O sinal \xe9 libertado 48 h depois de o cliente o pagar; o restante, 3 dias depois do evento."+(x.a.length===0&&x.b<=0?"":" Valores antes da taxa da \xc0 Nossa! ("+x.Mw(new B.cAY())+" do valor da reserva, IVA inclu\xeddo), descontada nessa altura."),v,v,v,v,C.hn,v,v)],y.p),C.E,C.h,C.l)}}
B.ZH.prototype={
t(d){var x=this,w=null,v=I.cU9(w,22,1),u=y.p
return A.A(w,A.N(A.a([A.Wg(x.d,C.VY[C.j.aD(x.c,4)]),C.aj,A.a4(A.x(A.a([A.h(x.e,w,w,w,w,C.eb,w,w),C.aP,A.h(x.f,w,w,w,w,C.a9Q,w,w)],u),C.G,C.h,C.l),1)],u),C.u,C.h,C.l,0,w),C.r,w,w,v,w,w,w,C.cN,w,w,w)}}
B.aLq.prototype={
t(d){var x=null,w=A.cd(C.x,C.x.c3(0.35),C.t,C.t,x,x,C.aa,x,x,C.oZ),v=A.a([],y.p)
v.push(new A.dc(1,C.be,A.h(this.c,1,C.a1,x,x,x,x,x),x))
return A.aG(new A.am(A.bD(A.N(v,C.u,C.h,C.I,0,x),this.e,w),x),54,x)}}
B.ZD.prototype={
t(d){var x=null
return A.N(A.a([A.b1(this.c,$.ax,x,x,18),C.af,A.a4(A.h(this.d,x,x,x,x,C.Iu,x,x),1)],y.p),C.u,C.h,C.l,0,x)}}
B.XU.prototype={
t(d){var x=null,w=I.cU9(x,22,1)
return A.A(x,A.x(A.a([A.h(this.c,x,x,x,x,C.ms,C.a3,x),new A.am(A.cR(C.t9,x,x,this.d,x,x),x)],y.p),C.u,C.h,C.l),C.r,x,x,w,x,x,x,C.bu,x,x,x)}}
B.P_.prototype={
P(){return new B.aJJ()}}
B.aJJ.prototype={
gbhm(){var x=this.d
return x===$?this.d=this.a.c:x},
t(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.p,k=A.a([],l)
for(x=0;x<4;++x){w=D.WI[x]
v=n.d
if(v===$){v=n.d=n.a.c
u=v}else u=v
t=v===w?$.ax:m
s=u===w?2:1
r=new A.ba(18,18)
if(t==null)t=m
else{q=new A.b9(t,s,C.ae,-1)
t=new A.dM(q,q,q,q)}s=w===D.a23?D.aBY:C.DW
s=A.b1(s,$.ax,m,m,m)
p=A.x(A.a([A.h(w.d,m,m,m,m,C.eb,m,m),A.h(w.e,m,m,m,m,C.bk,m,m)],l),C.G,C.h,C.l)
v=n.d
if(v===$){v=n.d=n.a.c
u=v}else u=v
o=v===w?C.hG:R.OV
C.e.n(k,A.a([A.d4(m,A.fv(m,A.N(A.a([s,C.aj,new A.bI(1,C.at,p,m),A.b1(o,u===w?$.ax:C.cd,m,m,m)],l),C.u,C.h,C.l,0,m),m,C.aM,new A.Q(C.t,m,t,new A.cG(r,r,r,r),C.cI,m,C.z),C.cz,m,m,m,C.ej,m),C.a_,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new B.caB(n,w),m,m,m,m,m,m,!1,C.aZ),C.M],l))}return new A.f_(D.cdN,A.x(k,C.u,C.h,C.I),A.a([new A.am(A.cR(C.d3,m,m,new B.caC(d),m,m),m),new A.am(A.bD(C.dy,new B.caD(n,d),m),m)],l),m)}}
B.aKJ.prototype={
b8(d,e){var x=null,w=e.F($.dlW(),y.Z),v=w.gv(w)
if(v==null)v=0
if(v<=0.004)return C.a8
return new A.S(C.jN,A.oe(A.h("Taxas de servi\xe7o de reservas que cancelaste: "+A.aL(v,!0)+". S\xe3o descontadas nos pr\xf3ximos pagamentos.",x,x,x,x,C.a9I,x,x),C.t,C.ej,14,C.eK),x)}}
B.amR.prototype={
t(d){var x=this,w=null,v=x.f,u=A.a4(A.h(x.c,2,C.a1,w,w,C.dx,w,w),1),t=A.a2(16)
return A.d4(C.bz,A.oe(A.N(A.a([new A.Ib(v,w),C.af,u,C.af,A.A(C.J,A.h(x.d,w,w,w,w,C.kh,w,w),C.r,w,w,new A.Q(C.x,w,w,t,w,w,C.z),w,32,w,C.cF,w,w,w)],y.p),C.u,C.h,C.l,0,w),C.t,C.Nh,14,v),C.a_,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,x.e,w,w,w,w,w,w,!1,C.aZ)}}
var z=a.updateTypes(["D<Lo>(at)","v(Ef,Ef)","B(tG)","tG()","P_(L)","XU(M,c6)","e(mK)","D<lU>()"])
B.cMj.prototype={
$1(d){return this.aGm(d)},
aGm(b6){var x=0,w=A.n(y.L),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$$1=A.j(function(b7,b8){if(b7===1){t.push(b8)
x=u}for(;;)switch(x){case 0:b1=A.Cu(b6)
b2=null
b3=!0
u=4
s=$.P().b
s===$&&A.b()
x=7
return A.d(s.R("bookings").al(0,"total_amount, status, event_date, profiles!bookings_couple_id_fkey(full_name), events(partner_name_1, partner_name_2), payments(type, status, amount, released_at, paid_at)").V("partner_id",b1).dF("status",["awaiting_deposit","confirmed","completed"]),$async$$1)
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
return A.d(s.R("bookings").al(0,"total_amount, status, payments(type, status, amount, released_at)").V("partner_id",b1).dF("status",["awaiting_deposit","confirmed","completed"]),$async$$1)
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
return A.d(s.R("bookings").al(0,"total_amount, status, payments(type, status, amount)").V("partner_id",b1).dF("status",["awaiting_deposit","confirmed","completed"]),$async$$1)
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
for(s=y.a,p=J.bk(b2,s),o=A.u(p),p=new A.aj(p,p.gA(p),o.i("aj<V.E>")),n=y.h,m=y.g,o=o.i("V.E"),l=0,k=0,j=0,i=0;p.q();){h=p.d
if(h==null)h=o.a(h)
g=J.a6(h)
f=A.dr(g.h(h,"total_amount"))
e=m.a(g.h(h,"payments"))
e=J.bk(e==null?C.ah:e,s)
d=A.u(e)
e=new A.aj(e,e.gA(e),d.i("aj<V.E>"))
d=d.i("V.E")
a0=0
a1=0
while(e.q()){a2=e.d
if(a2==null)a2=d.a(a2)
a3=J.a6(a2)
a4=A.dr(a3.h(a2,"amount"))
if(J.o(a3.h(a2,"status"),"paid"))a0+=a4
if(J.o(a3.h(a2,"status"),"paid")&&a3.av(a2,"released_at")&&a3.h(a2,"released_at")==null){i+=a4
if(b3){a5=J.o(a3.h(a2,"type"),"deposit")
a6=A.w(a3.h(a2,"paid_at"))
a7=A.cV(a6==null?"":a6)
a6=A.w(g.h(h,"event_date"))
a8=A.cV(a6==null?"":a6)
a6=A.cZA(n.a(g.h(h,"events")),n.a(g.h(h,"profiles")))
if(a5)a9=a7==null?null:a7.e8(1728e8)
else a9=a8==null?null:a8.e8(2592e8)
q.push(new B.Ef(a6,a5,a4,a9))}}if(J.o(a3.h(a2,"status"),"pending")&&J.o(a3.h(a2,"type"),"deposit"))a1+=a4}l+=a0
k+=a1
b0=f-a0-a1
if(b0>0.009)j+=b0}C.e.cv(q,new B.cMi())
v=new B.Lo(q,k,j,i)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$1,w)},
$S:z+0}
B.cMi.prototype={
$2(d,e){var x,w=d.d
if(w==null)w=A.bv(9999,1,1,0,0)
x=e.d
return w.bA(0,x==null?A.bv(9999,1,1,0,0):x)},
$S:z+1}
B.bnD.prototype={
$1(d){return d.c===this.a},
$S:z+2}
B.bnE.prototype={
$0(){return D.a24},
$S:z+3}
B.chz.prototype={
$1(d){var x,w=null,v=this.b,u=A.h(A.aL(v.Q/100,!0),w,w,w,w,D.c3h,w,w)
v=v.y
if(v==null)v="\u2014"
x=y.p
return new A.f_(D.ccV,A.x(A.a([u,C.S,new B.ZD(F.lP,"Para o IBAN \u2022\u2022\u2022\u2022 "+v,w),C.M,D.coe,C.M,D.cod],x),C.E,C.h,C.I),A.a([new A.am(A.cR(C.d3,w,w,new B.chx(d),w,w),w),new A.am(A.bD(D.cda,new B.chy(d),w),w)],x),w)},
$S:19}
B.chx.prototype={
$0(){return A.an(this.a,!1).ao(!1)},
$S:0}
B.chy.prototype={
$0(){return A.an(this.a,!1).ao(!0)},
$S:0}
B.chA.prototype={
$0(){return this.a.w=!0},
$S:0}
B.chB.prototype={
$0(){return this.a.w=!1},
$S:0}
B.chw.prototype={
$1(d){return new B.P_(this.a,null)},
$S:z+4}
B.chH.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.a.gS()
t=$.zf()
u.ak(t)
u.ak($.cV0())
x=2
return A.d(u.a0(0,t.gdN(),y.P),$async$$0)
case 2:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
B.chD.prototype={
$0(){var x=this.a,w=A.ae(x).c
w===$&&A.b()
return w.hr()?A.ae(x).ao(null):A.ae(x).bQ(0,"/partner-home",null)},
$S:0}
B.chG.prototype={
$0(){return new A.S(new A.a3(40,40,40,40),C.a8B,null)},
$S:92}
B.chF.prototype={
$2(d,e){var x=d instanceof E.x7?G.aVg(d.a):"N\xe3o foi poss\xedvel carregar os pagamentos."
return new B.XU(x,new B.chC(this.a),null)},
$S:z+5}
B.chC.prototype={
$0(){return this.a.gS().ak($.zf())},
$S:0}
B.chE.prototype={
$1(d){var x=d.a&&d.b,w=this.a
return x?w.aRm(d):w.b8u(d)},
$S:z+6}
B.chv.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
B.chq.prototype={
$0(){return this.a.Et(this.b)},
$S:0}
B.chr.prototype={
$0(){return this.a.Et(this.b)},
$S:0}
B.chs.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
B.cht.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
B.chu.prototype={
$0(){return this.a.Kc(this.b)},
$S:0}
B.c60.prototype={
$1(d){return C.f.aO(C.j.k(A.aw(d)),2,"0")+"/"+C.f.aO(C.j.k(A.aq(d)),2,"0")},
$S:132}
B.cAY.prototype={
$1(d){return A.aL(d,!1)},
$S:177}
B.caB.prototype={
$0(){var x=this.a
return x.p(new B.caA(x,this.b))},
$S:0}
B.caA.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.caC.prototype={
$0(){return A.an(this.a,!1).by()},
$S:0}
B.caD.prototype={
$0(){return A.an(this.b,!1).ao(this.a.gbhm())},
$S:0}
B.cFO.prototype={
$1(d){return this.aF2(d)},
aF2(d){var x=0,w=A.n(y.i),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.R("partner_charges").al(0,"amount, settled_amount"),$async$$1)
case 7:s=f
r=0
for(p=J.ao(s);p.q();){q=p.gE(p)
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
x(B,"dKI","a_v",7)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.M,[B.Ef,B.Lo,B.rw])
x(A.bC,[B.cMj,B.bnD,B.chz,B.chw,B.chE,B.c60,B.cAY,B.cFO])
x(A.cM,[B.cMi,B.chF])
w(B.tG,A.fi)
x(A.bX,[B.bnE,B.chx,B.chy,B.chA,B.chB,B.chH,B.chD,B.chG,B.chC,B.chv,B.chq,B.chr,B.chs,B.cht,B.chu,B.caB,B.caA,B.caC,B.caD])
w(B.F7,A.dD)
w(B.aKY,A.dz)
x(A.H,[B.Hy,B.ZH,B.aLq,B.ZD,B.XU,B.amR])
x(A.eD,[B.aIp,B.aRo,B.aKJ])
w(B.P_,A.G)
w(B.aJJ,A.a0)})()
A.bE(b.typeUniverse,JSON.parse('{"XU":{"H":[],"e":[],"f":[]},"P_":{"G":[],"e":[],"f":[]},"F7":{"G":[],"e":[],"f":[]},"aKY":{"a0":["F7"]},"Hy":{"H":[],"e":[],"f":[]},"aIp":{"G":[],"e":[],"f":[]},"aRo":{"G":[],"e":[],"f":[]},"ZH":{"H":[],"e":[],"f":[]},"aLq":{"H":[],"e":[],"f":[]},"ZD":{"H":[],"e":[],"f":[]},"aJJ":{"a0":["P_"]},"aKJ":{"G":[],"e":[],"f":[]},"amR":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{I:x("ay<mK>"),l:x("ay<fm>"),Q:x("ay<Lo>"),Z:x("ay<T>"),P:x("D<mK>"),b:x("r<Ef>"),O:x("r<+(b2,c)>"),s:x("r<c>"),p:x("r<e>"),S:x("r<rw>"),a:x("a5<c,@>"),w:x("dS"),L:x("Lo"),T:x("tG"),e:x("lU"),N:x("c"),z:x("rw"),q:x("dq"),y:x("B"),i:x("T"),A:x("@"),g:x("t<@>?"),h:x("a5<c,@>?"),X:x("M?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ceR=new A.F("Recebe pagamentos na app",null,C.jo,null,null,null,null,null,null,null)
D.ccS=new A.F("Os clientes pagam dentro da \xc0 Nossa! e o dinheiro vai para a tua conta.",null,N.Ix,null,null,null,null,null,null,null)
D.bvn=x([D.ceR,C.aC,D.ccS],y.p)
D.apg=new A.hW(C.au,C.h,C.l,C.G,null,C.cc,null,0,D.bvn,null)
D.arW=new A.a3(0,8,0,40)
D.atj=new A.a3(20,4,20,0)
D.aBY=new A.b2(57389,"HeroiconsSolid",null,!1)
D.bz8=x([],y.b)
D.a23=new B.tG("manual","Manual","Levantas quando quiseres, com o bot\xe3o Levantar",0,"manual")
D.a24=new B.tG("daily","Autom\xe1tico, di\xe1rio","A Stripe envia o saldo dispon\xedvel todos os dias",1,"daily")
D.bM6=new B.tG("weekly","Autom\xe1tico, semanal","Todas as sextas-feiras",2,"weekly")
D.bM5=new B.tG("monthly","Autom\xe1tico, mensal","No dia 1 de cada m\xeas",3,"monthly")
D.WI=x([D.a23,D.a24,D.bM6,D.bM5],A.C("r<tG>"))
D.aHn=new A.lj("Pagamentos","O que recebeste e o que est\xe1 para chegar.",null)
D.bK4=new A.S(C.ak,D.aHn,null)
D.azZ=new H.DP("Lucros e clientes",!0,B.dKI(),null)
D.bC5=x([D.azZ],y.p)
D.bTZ=new A.c1("Exportar",null,D.bC5,16,null)
D.bKC=new A.S(C.by,D.bTZ,null)
D.bR4=new A.Y(C.fh,"Acompanha o estado em Pagamentos \u203a Levantamentos.")
D.cmi=new B.aIp(null)
D.bxv=x([D.cmi],y.p)
D.bU_=new A.c1("A caminho",null,D.bxv,16,null)
D.coX=new B.aRo(null)
D.bxw=x([D.coX],y.p)
D.bU2=new A.c1("Por cobrar",null,D.bxw,16,null)
D.bU5=new A.MM("Como funciona",null,null)
D.ccQ=new A.F("N\xe3o foi poss\xedvel levantar. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.bYI=new A.bH(D.ccQ,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.y,null)
D.c3h=new A.O(!0,C.x,null,null,null,null,36,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccc=new A.F("Dispon\xedvel para receber",null,C.is,null,null,null,null,null,null,null)
D.ccV=new A.F("Levantar saldo",null,null,null,null,null,null,null,null,null)
D.cda=new A.F("Levantar",null,null,null,null,null,null,null,null,null)
D.cdN=new A.F("Modo de levantamento",null,null,null,null,null,null,null,null,null)
D.cnu=new B.aKJ(null)
D.cnX=new B.rw("Ainda n\xe3o fizeste nenhum levantamento.",null,null,null)
D.cnY=new B.rw("Nada a caminho","Os pagamentos aparecem aqui quando os clientes pagam.",null,null)
D.cod=new B.ZD(Q.DX,"Sem custos de levantamento",null)
D.coe=new B.ZD(C.fh,"Chega em 1 a 3 dias \xfateis",null)
D.cow=new B.ZH(1,C.fi,"Os clientes pagam na app","O sinal e o restante entram no teu saldo, j\xe1 sem a taxa de servi\xe7o.",null)
D.coz=new B.ZH(2,F.lP,"Levantas para o IBAN","Um toque em Levantar e o dinheiro chega em 1 a 3 dias \xfateis.",null)
D.coH=new B.ZH(0,T.OM,"Confirma os teus dados","Identidade, morada e IBAN \u2014 pedidos pela Stripe, cerca de 5 minutos.",null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_7","cV0",()=>A.ey(new B.cMj(),null,!1,null,null,y.L))
x($,"dX4","dlW",()=>C.bG.$1$1(new B.cFO(),y.i))})()};
(a=>{a["9MPoi/3Pbu8WGMqpToU4qO20mdk="]=a.current})($__dart_deferred_initializers__);