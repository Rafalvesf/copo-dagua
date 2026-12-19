((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,L,M,N,F,G,O,P,Q,H,I,B={Ef:function Ef(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},Lo:function Lo(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},cMo:function cMo(){},cMn:function cMn(){},
d7E(d){return C.e.hx(D.WA,new B.bnH(d),new B.bnI())},
cSn(d){var x=0,w=A.n(y.H)
var $async$cSn=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=2
return A.d(E.HK(A.R(["action","schedule","interval",d.c],y.N,y.A)),$async$cSn)
case 2:return A.l(null,w)}})
return A.m($async$cSn,w)},
tI:function tI(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
bnH:function bnH(d){this.a=d},
bnI:function bnI(){},
dvs(){return new B.F7(null)},
dCA(d){var x
switch(d){case"weekly":x="\xe0s sextas-feiras"
break
case"monthly":x="no dia 1 de cada m\xeas"
break
default:x="todos os dias"
break}return x},
F7:function F7(d){this.a=d},
aL2:function aL2(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
chE:function chE(d,e){this.a=d
this.b=e},
chC:function chC(d){this.a=d},
chD:function chD(d){this.a=d},
chF:function chF(d){this.a=d},
chG:function chG(d){this.a=d},
chB:function chB(d){this.a=d},
chM:function chM(d){this.a=d},
chI:function chI(d){this.a=d},
chL:function chL(){},
chK:function chK(d){this.a=d},
chH:function chH(d){this.a=d},
chJ:function chJ(d){this.a=d},
chA:function chA(d){this.a=d},
chv:function chv(d,e){this.a=d
this.b=e},
chw:function chw(d,e){this.a=d
this.b=e},
chx:function chx(d){this.a=d},
chy:function chy(d){this.a=d},
chz:function chz(d,e){this.a=d
this.b=e},
rA:function rA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Hz:function Hz(d,e){this.c=d
this.a=e},
aIu:function aIu(d){this.a=d},
c62:function c62(){},
aRt:function aRt(d){this.a=d},
cB_:function cB_(){},
ZJ:function ZJ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aLv:function aLv(d,e,f){this.c=d
this.e=e
this.a=f},
ZF:function ZF(d,e,f){this.c=d
this.d=e
this.a=f},
XX:function XX(d,e,f){this.c=d
this.d=e
this.a=f},
P_:function P_(d,e){this.c=d
this.a=e},
aJP:function aJP(){this.d=$
this.c=this.a=null},
caE:function caE(d,e){this.a=d
this.b=e},
caD:function caD(d,e){this.a=d
this.b=e},
caF:function caF(d){this.a=d},
caG:function caG(d,e){this.a=d
this.b=e},
cFQ:function cFQ(){},
aKO:function aKO(d){this.a=d},
amW:function amW(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a_x(){var x=0,w=A.n(y.e),v,u,t,s,r,q,p,o,n,m
var $async$a_x=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(H.ale(),$async$a_x)
case 3:u=$.Q()
t=u.b
t===$&&A.b()
s=t.gbs().e.a
r=(s==null?null:s.r).a
x=4
return A.d(t.R("partner_profiles").al(0,"business_name").V("id",r).c8(),$async$a_x)
case 4:q=e
t=q==null?null:J.i(q,"business_name")
p=H
o=J.cx(t==null?"Parceiro":t)
n="Lucros e clientes"
x=5
return A.d(u.b.R("bookings").al(0,"*, events(partner_name_1, partner_name_2, location), proposals(title)").V("partner_id",r).cK(0,"event_date",!1),$async$a_x)
case 5:m=e
x=6
return A.d(u.b.R("payments").al(0,"booking_id, type, status, amount, paid_at, due_at, provider").V("partner_id",r).Yr("booking_id","is",null).tw(0,"created_at"),$async$a_x)
case 6:v=p.cZy(o,n,m,e,!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$a_x,w)}},D,R,S,T,U,K,V
J=c[1]
A=c[0]
C=c[2]
E=c[126]
L=c[91]
M=c[360]
N=c[361]
F=c[106]
G=c[273]
O=c[229]
P=c[186]
Q=c[208]
H=c[134]
I=c[146]
B=a.updateHolder(c[38],B)
D=c[359]
R=c[111]
S=c[265]
T=c[191]
U=c[328]
K=c[148]
V=c[162]
B.Ef.prototype={}
B.Lo.prototype={}
B.tI.prototype={
I(){return"PayoutMode."+this.b}}
B.F7.prototype={
P(){return new B.aL2()}}
B.aL2.prototype={
Et(d){return this.bmp(d)},
bmp(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Et=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:i=r.c
i.toString
x=3
return A.d(A.hf(!0,new B.chE(r,d),i,y.y),$async$Et)
case 3:if(f!==!0||r.c==null){x=1
break}r.p(new B.chF(r))
u=5
x=8
return A.d(L.aVW(d.Q),$async$Et)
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
k=A.a([new A.W(Q.jU,l),new A.W(G.nS,"IBAN \u2022\u2022\u2022\u2022 "+k),D.bRp],y.O)
A.ae(i).ag("/pay/done",new R.a6t("","",n,"Levantamento pedido!",m+" a caminho do teu IBAN",k,"Ver pagamentos","/partner-payments","Voltar ao in\xedcio","/partner-home"),y.X)
s.push(7)
x=6
break
case 5:u=4
h=t.pop()
i=A.a9(h)
if(i instanceof E.x7){o=i
i=r.c
if(i!=null)i.O(y.q).f.a4(A.c7(null,null,null,null,null,C.y,null,A.h(F.aVl(o.a),null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))}else{i=r.c
if(i!=null)i.O(y.q).f.a4(D.bZd)}s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.p(new B.chG(r))
x=s.pop()
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Et,w)},
Kd(d){return this.bcY(d)},
bcY(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Kd=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=B.d7E(d.ax)
n=s.c
n.toString
x=3
return A.d(A.bQ(null,new B.chB(o),!1,n,!0,!1,null,y.T),$async$Kd)
case 3:r=f
if(r==null||r===o||s.c==null){x=1
break}u=5
x=8
return A.d(B.cSn(r),$async$Kd)
case 8:s.gS().ak($.zh())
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
if(n!=null)n.O(y.q).f.a4(A.c7(null,null,null,null,null,C.y,null,A.h(F.aVl(q.a),null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))}else{n=s.c
if(n!=null)n.O(y.q).f.a4(T.HV)}x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Kd,w)},
t(d){var x=this,w=null,v=x.gS().G($.zh(),y.I),u=$.ay,t=D.arX.B(0,new A.a3(0,A.aT(d,C.b4,y.w).w.r.b,0,0)),s=y.p
return A.cO(w,C.bA,A.bF(!0,A.B2(A.d2(A.a([new A.S(D.atk,A.N(A.a([new V.Ui(new B.chI(d),w)],s),C.u,C.h,C.l,0,w),w),D.bKk,new A.S(C.by,A.hA(v,new B.chJ(x),new B.chK(x),new B.chL(),!1,!0,!1),w),D.bKS],s),w,t,w,w,!1,!1),u,new B.chM(x)),w,C.Y,!1),!0,w)},
b8v(d){var x=null,w=A.B(x,D.aph,C.r,x,x,new A.O(C.t,x,x,A.X(22),x,x,C.z),x,x,x,C.bt,x,x,x),v=d.a?"Continuar ativa\xe7\xe3o":"Ativar pagamentos"
return A.x(A.a([w,D.bUB,D.cph,C.ae,D.cp6,C.ae,D.cp9,C.bq,new B.aLv(v,new B.chA(this),x)],y.p),C.E,C.h,C.l)},
aRn(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="A pedir\u2026",j=d.d,i=j&&d.Q>0&&!m.w,h=A.X(22),g=A.X(999)
g=A.B(l,A.h(d.c&&j?"Pagamentos ativos":"Em verifica\xe7\xe3o",l,l,l,l,C.jk,l,l),C.r,l,l,new A.O(C.cL,l,l,g,l,l,C.z),l,l,l,C.dJ,l,l,l)
x=d.Q
w=x/100
v=A.h(A.aL(w,!0),l,l,l,l,C.my,l,l)
u=A.a([],y.s)
t=d.as
if(t>0)u.push("A chegar "+A.aL(t/100,!0)+".")
t=d.ax
s=t==="manual"
r=!s
if(r&&d.y!=null)u.push("Vai sozinho para a conta \xb7\xb7\xb7\xb7 "+A.p(d.y)+" "+B.dCA(t)+".")
if(s&&d.y!=null)u.push("Levantas para a conta \xb7\xb7\xb7\xb7 "+A.p(d.y)+".")
q=y.p
u=A.a([g,C.ae,D.ccJ,C.aC,v,C.M,A.h(C.e.a0(u," "),l,l,l,l,C.hj,l,l)],q)
if(r&&j&&x>0){g=m.w?k:"Levantar j\xe1 "+A.aL(w,!0)
C.e.n(u,A.a([C.aA,new K.tE(g,i?new B.chv(m,d):l,!0,!1,l)],q))}if(s){if(m.w)j=k
else if(!j)j="Levantamentos por ativar"
else j=x>0?"Levantar "+A.aL(w,!0):"Sem saldo para levantar"
C.e.n(u,A.a([C.aA,new K.tE(j,i?new B.chw(m,d):l,!1,!1,l)],q))}j=A.a([A.B(l,A.x(u,C.G,C.h,C.l),C.r,l,l,new A.O(C.t,l,l,h,l,l,C.z),l,l,l,C.bt,l,l,l),D.co4],q)
if(d.gG7())C.e.n(j,A.a([C.T,new B.amW("A Stripe precisa de mais dados para n\xe3o parar os pagamentos.","Completar",new B.chx(m),C.eK,l)],q))
j.push(D.bUv)
j.push(D.bUy)
h=y.S
g=A.a([],h)
x=d.at
w=x.length
if(w===0)g.push(D.coy)
else for(p=0;p<x.length;x.length===w||(0,A.I)(x),++p){o=x[p]
v=A.aL(o.b/100,!0)
n=o.d
if(n==null)n=o.c
u=n==null?"":C.f.aO(C.j.k(A.aw(n)),2,"0")+"/"+C.f.aO(C.j.k(A.aq(n)),2,"0")+"/"+A.aD(n)
g.push(new B.rA(v,u,o.gPG(),l))}j.push(new A.c1("Levantamentos",l,A.a([new B.Hz(g,l)],q),16,l))
g=d.y
if(g==null)g=d.gG7()?"Em falta":""
else g="\xb7\xb7\xb7\xb7 "+g
j.push(new A.c1("Conta",l,A.a([new B.Hz(A.a([new B.rA("Dados e IBAN",l,g,new B.chy(m)),new B.rA("Modo de levantamento",l,B.d7E(t).d,new B.chz(m,d))],h),l)],q),16,l))
return A.x(j,C.E,C.h,C.l)}}
B.rA.prototype={}
B.Hz.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o=null,n=y.p,m=A.a([],n)
for(x=this.c,w=A.eo(x,0,y.z),v=J.an(w.a),u=w.b,w=new A.bW(v,u,A.u(w).i("bW<1>"));w.q();){t=w.c
t=t>=0?new A.W(u+t,v.gE(v)):A.al(A.c0())
s=t.b
r=s.d
t=t.a<x.length-1?M.pl:o
q=A.a([A.h(s.a,o,o,o,o,C.a9,o,o)],n)
p=s.b
if(p!=null&&p.length!==0)q.push(A.h(p,o,o,o,o,C.ir,o,o))
q=A.a([new A.bJ(1,C.at,A.x(q,C.G,C.bS,C.l),o)],n)
p=s.c
if(p!=null&&p.length!==0)q.push(A.h(p,o,o,o,o,C.l5,o,o))
if(r!=null)C.e.n(q,A.a([C.bf,D.aI5],n))
m.push(A.d5(C.bz,A.B(o,A.N(q,C.u,C.h,C.l,0,o),C.r,o,C.cJ,t,o,o,o,o,o,o,o),C.a0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,r,o,o,o,o,o,o,!1,C.b_))}return A.B(o,A.x(m,C.u,C.h,C.l),C.r,o,o,o,o,o,o,C.Y,o,o,o)}}
B.aIu.prototype={
b8(d,e){var x,w,v,u,t,s,r=null,q=e.G($.cV3(),y.Q),p=q.gv(q)
q=p==null
x=q?r:p.a
if(x==null)x=D.bzo
w=new B.c62()
if(x.length===0){q=q?r:p.e
return new B.Hz(A.a([(q==null?0:q)>0.009?new B.rA("Pago, por libertar",r,A.aL(p.e,!1),r):D.coz],y.S),r)}q=A.a([],y.S)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.I)(x),++u){t=x[u]
if(t.b){s=t.d
s=s==null?"Sinal \xb7 liberta em 48 h":"Sinal \xb7 liberta a "+A.p(w.$1(s.dH()))}else{s=t.d
s=s==null?"Resto \xb7 3 dias depois do evento":"Resto \xb7 liberta a "+A.p(w.$1(s.dH()))}q.push(new B.rA(t.a,s,A.aL(t.c,!0),r))}return new B.Hz(q,r)}}
B.aRt.prototype={
b8(d,e){var x,w,v=null,u=e.G($.cV3(),y.Q),t=u.gv(u)
u=e.G($.d28(),y.l)
x=u.gv(u)
if(x==null)x=C.fh
u=t==null
w=u?v:t.c
w=A.aL(w==null?0:w,!1)
u=u?v:t.d
u=A.a([new B.rA("Sinais por pagar","Os clientes ainda n\xe3o pagaram",w,v),new B.rA("Restante por cobrar","Pago at\xe9 30 dias antes do evento",A.aL(u==null?0:u,!1),v)],y.S)
return A.x(A.a([new B.Hz(u,v),C.M,A.h("O sinal \xe9 libertado 48 h depois de o cliente o pagar; o restante, 3 dias depois do evento."+(x.a.length===0&&x.b<=0?"":" Valores antes da taxa da \xc0 Nossa! ("+x.My(new B.cB_())+" do valor da reserva, IVA inclu\xeddo), descontada nessa altura."),v,v,v,v,C.hj,v,v)],y.p),C.E,C.h,C.l)}}
B.ZJ.prototype={
t(d){var x=this,w=null,v=I.cUc(w,22,1),u=y.p
return A.B(w,A.N(A.a([A.Wj(x.d,C.W2[C.j.aD(x.c,4)]),C.ak,A.a5(A.x(A.a([A.h(x.e,w,w,w,w,C.ea,w,w),C.aR,A.h(x.f,w,w,w,w,C.a9S,w,w)],u),C.G,C.h,C.l),1)],u),C.u,C.h,C.l,0,w),C.r,w,w,v,w,w,w,C.cM,w,w,w)}}
B.aLv.prototype={
t(d){var x=null,w=A.cd(C.x,C.x.c3(0.35),C.t,C.t,x,x,C.ab,x,x,C.oW),v=A.a([],y.p)
v.push(new A.df(1,C.bd,A.h(this.c,1,C.a1,x,x,x,x,x),x))
return A.aG(new A.am(A.bD(A.N(v,C.u,C.h,C.I,0,x),this.e,w),x),54,x)}}
B.ZF.prototype={
t(d){var x=null
return A.N(A.a([A.b4(this.c,$.ay,x,x,18),C.af,A.a5(A.h(this.d,x,x,x,x,C.Iv,x,x),1)],y.p),C.u,C.h,C.l,0,x)}}
B.XX.prototype={
t(d){var x=null,w=I.cUc(x,22,1)
return A.B(x,A.x(A.a([A.h(this.c,x,x,x,x,C.mv,C.a3,x),new A.am(A.cR(C.t3,x,x,this.d,x,x),x)],y.p),C.u,C.h,C.l),C.r,x,x,w,x,x,x,C.bt,x,x,x)}}
B.P_.prototype={
P(){return new B.aJP()}}
B.aJP.prototype={
gbhn(){var x=this.d
return x===$?this.d=this.a.c:x},
t(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.p,k=A.a([],l)
for(x=0;x<4;++x){w=D.WA[x]
v=n.d
if(v===$){v=n.d=n.a.c
u=v}else u=v
t=v===w?$.ay:m
s=u===w?2:1
r=new A.b7(18,18)
if(t==null)t=m
else{q=new A.b8(t,s,C.ag,-1)
t=new A.dQ(q,q,q,q)}s=w===D.a24?D.aBY:C.E_
s=A.b4(s,$.ay,m,m,m)
p=A.x(A.a([A.h(w.d,m,m,m,m,C.ea,m,m),A.h(w.e,m,m,m,m,C.bj,m,m)],l),C.G,C.h,C.l)
v=n.d
if(v===$){v=n.d=n.a.c
u=v}else u=v
o=v===w?D.aCr:D.aCs
C.e.n(k,A.a([A.d5(m,A.fv(m,A.N(A.a([s,C.ak,new A.bJ(1,C.at,p,m),A.b4(o,u===w?$.ay:C.cb,m,m,m)],l),C.u,C.h,C.l,0,m),m,C.aL,new A.O(C.t,m,t,new A.cI(r,r,r,r),C.bu,m,C.z),C.cz,m,m,m,C.ei,m),C.a0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new B.caE(n,w),m,m,m,m,m,m,!1,C.b_),C.M],l))}return new A.f_(D.cek,A.x(k,C.u,C.h,C.I),A.a([new A.am(A.cR(C.d3,m,m,new B.caF(d),m,m),m),new A.am(A.bD(C.dy,new B.caG(n,d),m),m)],l),m)}}
B.aKO.prototype={
b8(d,e){var x=null,w=e.G($.dlW(),y.Z),v=w.gv(w)
if(v==null)v=0
if(v<=0.004)return C.a8
return new A.S(C.jM,A.od(A.h("Taxas de servi\xe7o de reservas que cancelaste: "+A.aL(v,!0)+". S\xe3o descontadas nos pr\xf3ximos pagamentos.",x,x,x,x,C.a9K,x,x),C.t,C.ei,14,C.eK),x)}}
B.amW.prototype={
t(d){var x=this,w=null,v=x.f,u=A.a5(A.h(x.c,2,C.a1,w,w,C.dx,w,w),1),t=A.X(16)
return A.d5(C.bz,A.od(A.N(A.a([new A.Ic(v,w),C.af,u,C.af,A.B(C.J,A.h(x.d,w,w,w,w,C.jl,w,w),C.r,w,w,new A.O(C.x,w,w,t,w,w,C.z),w,32,w,C.cF,w,w,w)],y.p),C.u,C.h,C.l,0,w),C.t,C.Nf,14,v),C.a0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,x.e,w,w,w,w,w,w,!1,C.b_)}}
var z=a.updateTypes(["D<Lo>(at)","v(Ef,Ef)","C(tI)","tI()","P_(M)","XX(L,c6)","e(mJ)","D<lU>()"])
B.cMo.prototype={
$1(d){return this.aGn(d)},
aGn(b6){var x=0,w=A.n(y.L),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$$1=A.j(function(b7,b8){if(b7===1){t.push(b8)
x=u}for(;;)switch(x){case 0:b1=A.Cu(b6)
b2=null
b3=!0
u=4
s=$.Q().b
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
s=$.Q().b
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
case 16:s=$.Q().b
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
for(s=y.a,p=J.bi(b2,s),o=A.u(p),p=new A.aj(p,p.gA(p),o.i("aj<V.E>")),n=y.h,m=y.g,o=o.i("V.E"),l=0,k=0,j=0,i=0;p.q();){h=p.d
if(h==null)h=o.a(h)
g=J.a6(h)
f=A.dt(g.h(h,"total_amount"))
e=m.a(g.h(h,"payments"))
e=J.bi(e==null?C.ai:e,s)
d=A.u(e)
e=new A.aj(e,e.gA(e),d.i("aj<V.E>"))
d=d.i("V.E")
a0=0
a1=0
while(e.q()){a2=e.d
if(a2==null)a2=d.a(a2)
a3=J.a6(a2)
a4=A.dt(a3.h(a2,"amount"))
if(J.o(a3.h(a2,"status"),"paid"))a0+=a4
if(J.o(a3.h(a2,"status"),"paid")&&a3.av(a2,"released_at")&&a3.h(a2,"released_at")==null){i+=a4
if(b3){a5=J.o(a3.h(a2,"type"),"deposit")
a6=A.w(a3.h(a2,"paid_at"))
a7=A.cZ(a6==null?"":a6)
a6=A.w(g.h(h,"event_date"))
a8=A.cZ(a6==null?"":a6)
a6=A.cZC(n.a(g.h(h,"events")),n.a(g.h(h,"profiles")))
if(a5)a9=a7==null?null:a7.e9(1728e8)
else a9=a8==null?null:a8.e9(2592e8)
q.push(new B.Ef(a6,a5,a4,a9))}}if(J.o(a3.h(a2,"status"),"pending")&&J.o(a3.h(a2,"type"),"deposit"))a1+=a4}l+=a0
k+=a1
b0=f-a0-a1
if(b0>0.009)j+=b0}C.e.cu(q,new B.cMn())
v=new B.Lo(q,k,j,i)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$1,w)},
$S:z+0}
B.cMn.prototype={
$2(d,e){var x,w=d.d
if(w==null)w=A.bw(9999,1,1,0,0)
x=e.d
return w.bA(0,x==null?A.bw(9999,1,1,0,0):x)},
$S:z+1}
B.bnH.prototype={
$1(d){return d.c===this.a},
$S:z+2}
B.bnI.prototype={
$0(){return D.a25},
$S:z+3}
B.chE.prototype={
$1(d){var x,w=null,v=this.b,u=A.h(A.aL(v.Q/100,!0),w,w,w,w,D.c3O,w,w)
v=v.y
if(v==null)v="\u2014"
x=y.p
return new A.f_(D.cdr,A.x(A.a([u,C.T,new B.ZF(G.nS,"Para o IBAN \u2022\u2022\u2022\u2022 "+v,w),C.M,D.coP,C.M,D.coO],x),C.E,C.h,C.I),A.a([new A.am(A.cR(C.d3,w,w,new B.chC(d),w,w),w),new A.am(A.bD(D.cdH,new B.chD(d),w),w)],x),w)},
$S:19}
B.chC.prototype={
$0(){return A.ap(this.a,!1).aq(!1)},
$S:0}
B.chD.prototype={
$0(){return A.ap(this.a,!1).aq(!0)},
$S:0}
B.chF.prototype={
$0(){return this.a.w=!0},
$S:0}
B.chG.prototype={
$0(){return this.a.w=!1},
$S:0}
B.chB.prototype={
$1(d){return new B.P_(this.a,null)},
$S:z+4}
B.chM.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.a.gS()
t=$.zh()
u.ak(t)
u.ak($.cV3())
x=2
return A.d(u.a1(0,t.gdO(),y.P),$async$$0)
case 2:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
B.chI.prototype={
$0(){var x=this.a,w=A.ae(x).c
w===$&&A.b()
return w.hr()?A.ae(x).aq(null):A.ae(x).bQ(0,"/partner-home",null)},
$S:0}
B.chL.prototype={
$0(){return new A.S(new A.a3(40,40,40,40),C.a8D,null)},
$S:86}
B.chK.prototype={
$2(d,e){var x=d instanceof E.x7?F.aVl(d.a):"N\xe3o foi poss\xedvel carregar os pagamentos."
return new B.XX(x,new B.chH(this.a),null)},
$S:z+5}
B.chH.prototype={
$0(){return this.a.gS().ak($.zh())},
$S:0}
B.chJ.prototype={
$1(d){var x=d.a&&d.b,w=this.a
return x?w.aRn(d):w.b8v(d)},
$S:z+6}
B.chA.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
B.chv.prototype={
$0(){return this.a.Et(this.b)},
$S:0}
B.chw.prototype={
$0(){return this.a.Et(this.b)},
$S:0}
B.chx.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
B.chy.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ag("/partner-payments/setup",null,y.X)},
$S:0}
B.chz.prototype={
$0(){return this.a.Kd(this.b)},
$S:0}
B.c62.prototype={
$1(d){return C.f.aO(C.j.k(A.aw(d)),2,"0")+"/"+C.f.aO(C.j.k(A.aq(d)),2,"0")},
$S:147}
B.cB_.prototype={
$1(d){return A.aL(d,!1)},
$S:166}
B.caE.prototype={
$0(){var x=this.a
return x.p(new B.caD(x,this.b))},
$S:0}
B.caD.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.caF.prototype={
$0(){return A.ap(this.a,!1).by()},
$S:0}
B.caG.prototype={
$0(){return A.ap(this.b,!1).aq(this.a.gbhn())},
$S:0}
B.cFQ.prototype={
$1(d){return this.aF3(d)},
aF3(d){var x=0,w=A.n(y.i),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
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
x(B,"dKI","a_x",7)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.L,[B.Ef,B.Lo,B.rA])
x(A.bv,[B.cMo,B.bnH,B.chE,B.chB,B.chJ,B.c62,B.cB_,B.cFQ])
x(A.cL,[B.cMn,B.chK])
w(B.tI,A.fj)
x(A.bN,[B.bnI,B.chC,B.chD,B.chF,B.chG,B.chM,B.chI,B.chL,B.chH,B.chA,B.chv,B.chw,B.chx,B.chy,B.chz,B.caE,B.caD,B.caF,B.caG])
w(B.F7,A.dB)
w(B.aL2,A.dx)
x(A.H,[B.Hz,B.ZJ,B.aLv,B.ZF,B.XX,B.amW])
x(A.ev,[B.aIu,B.aRt,B.aKO])
w(B.P_,A.G)
w(B.aJP,A.a_)})()
A.bq(b.typeUniverse,JSON.parse('{"XX":{"H":[],"e":[],"f":[]},"P_":{"G":[],"e":[],"f":[]},"F7":{"G":[],"e":[],"f":[]},"aL2":{"a_":["F7"]},"Hz":{"H":[],"e":[],"f":[]},"aIu":{"G":[],"e":[],"f":[]},"aRt":{"G":[],"e":[],"f":[]},"ZJ":{"H":[],"e":[],"f":[]},"aLv":{"H":[],"e":[],"f":[]},"ZF":{"H":[],"e":[],"f":[]},"aJP":{"a_":["P_"]},"aKO":{"G":[],"e":[],"f":[]},"amW":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.A
return{I:x("ax<mJ>"),l:x("ax<f8>"),Q:x("ax<Lo>"),Z:x("ax<T>"),P:x("D<mJ>"),b:x("r<Ef>"),O:x("r<+(aZ,c)>"),s:x("r<c>"),p:x("r<e>"),S:x("r<rA>"),a:x("a4<c,@>"),w:x("dC"),L:x("Lo"),T:x("tI"),e:x("lU"),N:x("c"),z:x("rA"),q:x("dj"),y:x("C"),i:x("T"),A:x("@"),g:x("t<@>?"),h:x("a4<c,@>?"),X:x("L?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cfo=new A.F("Recebe pagamentos na app",null,C.jm,null,null,null,null,null,null,null)
D.cdo=new A.F("Os clientes pagam dentro da \xc0 Nossa! e o dinheiro vai para a tua conta.",null,N.Iy,null,null,null,null,null,null,null)
D.bvB=x([D.cfo,C.aC,D.cdo],y.p)
D.aph=new A.hW(C.au,C.h,C.l,C.G,null,C.ca,null,0,D.bvB,null)
D.arX=new A.a3(0,8,0,40)
D.atk=new A.a3(20,4,20,0)
D.aBY=new A.aZ(57389,"HeroiconsSolid",null,!1)
D.aCr=new A.aZ(58627,"MaterialIcons",null,!1)
D.aCs=new A.aZ(58628,"MaterialIcons",null,!1)
D.aI5=new P.n0("M9 18l6-6-6-6",16,C.V,1.8,!1,O.cQ,null)
D.bzo=x([],y.b)
D.a24=new B.tI("manual","Manual","Levantas quando quiseres, com o bot\xe3o Levantar",0,"manual")
D.a25=new B.tI("daily","Autom\xe1tico \xb7 di\xe1rio","A Stripe envia o saldo dispon\xedvel todos os dias",1,"daily")
D.bMk=new B.tI("weekly","Autom\xe1tico \xb7 semanal","Todas as sextas-feiras",2,"weekly")
D.bMj=new B.tI("monthly","Autom\xe1tico \xb7 mensal","No dia 1 de cada m\xeas",3,"monthly")
D.WA=x([D.a24,D.a25,D.bMk,D.bMj],A.A("r<tI>"))
D.aHo=new A.li("Pagamentos","O que recebeste e o que est\xe1 para chegar.",null)
D.bKk=new A.S(C.al,D.aHo,null)
D.azZ=new H.DP("Lucros e clientes",!0,B.dKI(),null)
D.bCk=x([D.azZ],y.p)
D.bUu=new A.c1("Exportar",null,D.bCk,16,null)
D.bKS=new A.S(C.by,D.bUu,null)
D.bRp=new A.W(C.fy,"Acompanha o estado em Pagamentos \u203a Levantamentos.")
D.cmS=new B.aIu(null)
D.bxJ=x([D.cmS],y.p)
D.bUv=new A.c1("A caminho",null,D.bxJ,16,null)
D.cpx=new B.aRt(null)
D.bxK=x([D.cpx],y.p)
D.bUy=new A.c1("Por cobrar",null,D.bxK,16,null)
D.bUB=new A.MM("Como funciona",null,null)
D.cdm=new A.F("N\xe3o foi poss\xedvel levantar. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.bZd=new A.bH(D.cdm,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.y,null)
D.c3O=new A.P(!0,C.x,null,null,null,null,36,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccJ=new A.F("Dispon\xedvel para receber",null,C.ir,null,null,null,null,null,null,null)
D.cdr=new A.F("Levantar saldo",null,null,null,null,null,null,null,null,null)
D.cdH=new A.F("Levantar",null,null,null,null,null,null,null,null,null)
D.cek=new A.F("Modo de levantamento",null,null,null,null,null,null,null,null,null)
D.co4=new B.aKO(null)
D.coy=new B.rA("Ainda n\xe3o fizeste nenhum levantamento.",null,null,null)
D.coz=new B.rA("Nada a caminho","Os pagamentos aparecem aqui quando os clientes pagam.",null,null)
D.coO=new B.ZF(S.E0,"Sem custos de levantamento",null)
D.coP=new B.ZF(C.fy,"Chega em 1 a 3 dias \xfateis",null)
D.cp6=new B.ZJ(1,C.eU,"Os clientes pagam na app","O sinal e o restante entram no teu saldo, j\xe1 sem a taxa de servi\xe7o.",null)
D.cp9=new B.ZJ(2,G.nS,"Levantas para o IBAN","Um toque em Levantar e o dinheiro chega em 1 a 3 dias \xfateis.",null)
D.cph=new B.ZJ(0,U.OL,"Confirma os teus dados","Identidade, morada e IBAN \u2014 pedidos pela Stripe, cerca de 5 minutos.",null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_6","cV3",()=>A.ez(new B.cMo(),null,!1,null,null,y.L))
x($,"dX4","dlW",()=>C.bG.$1$1(new B.cFQ(),y.i))})()};
(a=>{a["gI9DwTEoAECJ8R8w4Fh99drcTEs="]=a.current})($__dart_deferred_initializers__);