((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,L,M,F,N,G,O,I,H,C={Ei:function Ei(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},LD:function LD(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},cOe:function cOe(){},cOd:function cOd(){},
d9E(d){return B.e.hj(D.X4,new C.bnX(d),new C.bnY())},
cUi(d){var x=0,w=A.n(y.H)
var $async$cUi=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=2
return A.d(E.HU(A.R(["action","schedule","interval",d.c],y.N,y.A)),$async$cUi)
case 2:return A.l(null,w)}})
return A.m($async$cUi,w)},
tI:function tI(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
bnX:function bnX(d){this.a=d},
bnY:function bnY(){},
dxE(){return new C.Fe(null)},
dEQ(d){var x
switch(d){case"weekly":x="\xe0s sextas-feiras"
break
case"monthly":x="no dia 1 de cada m\xeas"
break
default:x="todos os dias"
break}return x},
Fe:function Fe(d){this.a=d},
aLf:function aLf(){var _=this
_.w=!1
_.d=$
_.c=_.a=null},
ciy:function ciy(d,e){this.a=d
this.b=e},
ciw:function ciw(d){this.a=d},
cix:function cix(d){this.a=d},
ciz:function ciz(d){this.a=d},
ciA:function ciA(d){this.a=d},
civ:function civ(d){this.a=d},
ciG:function ciG(d){this.a=d},
ciC:function ciC(d){this.a=d},
ciF:function ciF(){},
ciE:function ciE(d){this.a=d},
ciB:function ciB(d){this.a=d},
ciD:function ciD(d){this.a=d},
ciu:function ciu(d){this.a=d},
cip:function cip(d,e){this.a=d
this.b=e},
ciq:function ciq(d,e){this.a=d
this.b=e},
cir:function cir(d){this.a=d},
cis:function cis(d){this.a=d},
cit:function cit(d,e){this.a=d
this.b=e},
rB:function rB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
HF:function HF(d,e){this.c=d
this.a=e},
aII:function aII(d){this.a=d},
c6g:function c6g(){},
aRJ:function aRJ(d){this.a=d},
cCF:function cCF(){},
ZL:function ZL(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aLL:function aLL(d,e,f){this.c=d
this.e=e
this.a=f},
ZG:function ZG(d,e,f){this.c=d
this.d=e
this.a=f},
XZ:function XZ(d,e,f){this.c=d
this.d=e
this.a=f},
Pd:function Pd(d,e){this.c=d
this.a=e},
aK2:function aK2(){this.d=$
this.c=this.a=null},
cbe:function cbe(d,e){this.a=d
this.b=e},
cbd:function cbd(d,e){this.a=d
this.b=e},
cbf:function cbf(d){this.a=d},
cbg:function cbg(d,e){this.a=d
this.b=e},
cHA:function cHA(){},
aL0:function aL0(d){this.a=d},
an7:function an7(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a_F(){var x=0,w=A.n(y.e),v,u,t,s,r,q,p,o,n,m
var $async$a_F=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(H.aVj(),$async$a_F)
case 3:u=$.Q()
t=u.b
t===$&&A.b()
s=t.gbv().e.a
r=(s==null?null:s.r).a
x=4
return A.d(t.S("partner_profiles").ap(0,"business_name").W("id",r).ck(),$async$a_F)
case 4:q=e
t=q==null?null:J.i(q,"business_name")
p=H
o=J.cF(t==null?"Parceiro":t)
n="Lucros e clientes"
x=5
return A.d(u.b.S("bookings").ap(0,"*, events(partner_name_1, partner_name_2, location), proposals(title)").W("partner_id",r).cO(0,"event_date",!1),$async$a_F)
case 5:m=e
x=6
return A.d(u.b.S("payments").ap(0,"booking_id, type, status, amount, paid_at, due_at, provider").W("partner_id",r).Z1("booking_id","is",null).Gz(0,"created_at"),$async$a_F)
case 6:v=p.deH(o,n,m,e,!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$a_F,w)}},D,P,Q,R,S,T,U,K,V
J=c[1]
A=c[0]
B=c[2]
E=c[120]
L=c[88]
M=c[347]
F=c[247]
N=c[349]
G=c[101]
O=c[176]
I=c[145]
H=c[112]
C=a.updateHolder(c[38],C)
D=c[346]
P=c[107]
Q=c[245]
R=c[348]
S=c[187]
T=c[196]
U=c[318]
K=c[147]
V=c[157]
C.Ei.prototype={}
C.LD.prototype={}
C.tI.prototype={
I(){return"PayoutMode."+this.b}}
C.Fe.prototype={
P(){return new C.aLf()}}
C.aLf.prototype={
EK(d){return this.bo_(d)},
bo_(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$EK=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:i=r.c
i.toString
x=3
return A.d(A.h1(!0,new C.ciy(r,d),i,y.y),$async$EK)
case 3:if(f!==!0||r.c==null){x=1
break}r.p(new C.ciz(r))
u=5
x=8
return A.d(L.aWk(d.Q),$async$EK)
case 8:q=f
if(r.c==null){s=[1]
x=6
break}r.gR().al($.zn())
p=q.c
i=r.c
i.toString
n=A.aM(q.b/100,!0)
m=A.aM(q.b/100,!0)
l=p==null?"Chega em 1 a 3 dias \xfateis.":"Previsto at\xe9 "+B.f.aP(B.j.k(A.aw(p)),2,"0")+"/"+B.f.aP(B.j.k(A.ap(p)),2,"0")+"."
k=d.y
if(k==null)k="\u2014"
k=A.a([new A.T(B.hj,l),new A.T(F.kM,"IBAN \u2022\u2022\u2022\u2022 "+k),D.bS3],y.O)
A.ae(i).ah("/pay/done",new P.a6y("","",n,"Levantamento pedido!",m+" a caminho do teu IBAN",k,"Ver pagamentos","/partner-payments","Voltar ao in\xedcio","/partner-home"),y.X)
s.push(7)
x=6
break
case 5:u=4
h=t.pop()
i=A.a9(h)
if(i instanceof E.x3){o=i
i=r.c
if(i!=null)i.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.h(G.aVJ(o.a),null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))}else{i=r.c
if(i!=null)i.O(y.q).f.a3(D.c_6)}s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.p(new C.ciA(r))
x=s.pop()
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$EK,w)},
KG(d){return this.beg(d)},
beg(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$KG=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=C.d9E(d.ax)
n=s.c
n.toString
x=3
return A.d(A.bN(null,new C.civ(o),!1,n,!0,!1,null,y.T),$async$KG)
case 3:r=f
if(r==null||r===o||s.c==null){x=1
break}u=5
x=8
return A.d(C.cUi(r),$async$KG)
case 8:s.gR().al($.zn())
n=s.c
if(n!=null)n.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.h("Levantamentos: "+r.d.toLowerCase(),null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))
u=2
x=7
break
case 5:u=4
m=t.pop()
n=A.a9(m)
if(n instanceof E.x3){q=n
n=s.c
if(n!=null)n.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.h(G.aVJ(q.a),null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))}else{n=s.c
if(n!=null)n.O(y.q).f.a3(S.I9)}x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$KG,w)},
t(d){var x=this,w=null,v=x.gR().G($.zn(),y.I),u=$.aA,t=D.asf.C(0,new A.a0(0,A.aP(d,B.b3,y.w).w.r.b,0,0)),s=y.p
return A.cS(w,B.bv,A.bG(!0,A.FT(A.db(A.a([new A.P(T.NX,A.G(A.a([new V.Uv(new C.ciC(d),w)],s),B.u,B.h,B.k,0,w),w),D.bKE,new A.P(B.bx,A.i4(v,new C.ciD(x),new C.ciE(x),new C.ciF(),!1,!0,!1),w),D.bLf],s),w,t,w,!1,!1),u,new C.ciG(x)),w,B.a_,!1),!0,w)},
b9N(d){var x,w=null,v=A.a5(22)
v=A.x(w,D.apB,B.r,w,w,new A.S(B.t,w,A.aZ(B.be,1),v,w,w,B.z),w,w,w,B.bs,w,w,w)
x=d.a?"Continuar ativa\xe7\xe3o":"Ativar pagamentos"
return A.w(A.a([v,D.bVk,D.cqt,B.ad,D.cqi,B.ad,D.cql,B.bo,new C.aLL(x,new C.ciu(this),w)],y.p),B.E,B.h,B.k)},
aSx(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="A pedir\u2026",j=d.d,i=j&&d.Q>0&&!m.w,h=A.a5(22),g=A.a5(999)
g=A.x(l,A.h(d.c&&j?"Pagamentos ativos":"Em verifica\xe7\xe3o",l,l,l,l,B.jr,l,l),B.r,l,l,new A.S(B.dA,l,l,g,l,l,B.z),l,l,l,B.dO,l,l,l)
x=d.Q
w=x/100
v=A.h(A.aM(w,!0),l,l,l,l,B.pn,l,l)
u=A.a([],y.s)
t=d.as
if(t>0)u.push("A chegar "+A.aM(t/100,!0)+".")
t=d.ax
s=t==="manual"
r=!s
if(r&&d.y!=null)u.push("Vai sozinho para a conta terminada em "+A.p(d.y)+" "+C.dEQ(t)+".")
if(s&&d.y!=null)u.push("Levantas para a conta terminada em "+A.p(d.y)+".")
q=y.p
u=A.a([g,B.ad,D.cdP,B.aB,v,B.M,A.h(B.e.a2(u," "),l,l,l,l,B.hz,l,l)],q)
if(r&&j&&x>0){g=m.w?k:"Levantar j\xe1 "+A.aM(w,!0)
B.e.n(u,A.a([B.aD,new K.tF(g,i?new C.cip(m,d):l,!0,!1,l)],q))}if(s){if(m.w)j=k
else if(!j)j="Levantamentos por ativar"
else j=x>0?"Levantar "+A.aM(w,!0):"Sem saldo para levantar"
B.e.n(u,A.a([B.aD,new K.tF(j,i?new C.ciq(m,d):l,!1,!1,l)],q))}j=A.a([A.x(l,A.w(u,B.G,B.h,B.k),B.r,l,l,new A.S(B.t,l,l,h,l,l,B.z),l,l,l,B.bs,l,l,l),D.cpf],q)
if(d.gGu())B.e.n(j,A.a([B.V,new C.an7("A Stripe precisa de mais dados para n\xe3o parar os pagamentos.","Completar",new C.cir(m),B.ei,l)],q))
j.push(D.bVe)
j.push(D.bVh)
h=y.S
g=A.a([],h)
x=d.at
w=x.length
if(w===0)g.push(D.cpH)
else for(p=0;p<x.length;x.length===w||(0,A.I)(x),++p){o=x[p]
v=A.aM(o.b/100,!0)
n=o.d
if(n==null)n=o.c
u=n==null?"":B.f.aP(B.j.k(A.aw(n)),2,"0")+"/"+B.f.aP(B.j.k(A.ap(n)),2,"0")+"/"+A.aD(n)
g.push(new C.rB(v,u,o.gaLj(),l))}j.push(new A.c3("Levantamentos",l,A.a([new C.HF(g,l)],q),16,l))
g=d.y
if(g==null)g=d.gGu()?"Em falta":""
else g="terminado em "+g
j.push(new A.c3("Conta",l,A.a([new C.HF(A.a([new C.rB("Dados e IBAN",l,g,new C.cis(m)),new C.rB("Modo de levantamento",l,C.d9E(t).d,new C.cit(m,d))],h),l)],q),16,l))
return A.w(j,B.E,B.h,B.k)}}
C.rB.prototype={}
C.HF.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o=null,n=y.p,m=A.a([],n)
for(x=this.c,w=A.d2(x,0,y.z),v=J.am(w.a),u=w.b,w=new A.be(v,u,A.u(w).i("be<1>"));w.q();){t=w.c
t=t>=0?new A.T(u+t,v.gD(v)):A.ah(A.bF())
s=t.b
r=s.d
t=t.a<x.length-1?M.pL:o
q=A.a([A.h(s.a,o,o,o,o,B.a5,o,o)],n)
p=s.b
if(p!=null&&p.length!==0)q.push(A.h(p,o,o,o,o,B.iD,o,o))
q=A.a([new A.by(1,B.al,A.w(q,B.G,B.bI,B.k),o)],n)
p=s.c
if(p!=null&&p.length!==0)q.push(A.h(p,o,o,o,o,B.lj,o,o))
if(r!=null)B.e.n(q,A.a([B.b6,B.iq],n))
m.push(A.d5(B.bE,A.x(o,A.G(q,B.u,B.h,B.k,0,o),B.r,o,B.cZ,t,o,o,o,o,o,o,o),B.a2,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,r,o,o,o,o,o,o,!1,B.b2))}return A.x(o,A.w(m,B.u,B.h,B.k),B.r,o,o,o,o,o,o,B.a_,o,o,o)}}
C.aII.prototype={
bd(d,e){var x,w,v,u,t,s,r=null,q=e.G($.cX6(),y.Q),p=q.gv(q)
q=p==null
x=q?r:p.a
if(x==null)x=D.bzP
w=new C.c6g()
if(x.length===0){q=q?r:p.e
return new C.HF(A.a([(q==null?0:q)>0.009?new C.rB("Pago, por libertar",r,A.aM(p.e,!1),r):D.cpI],y.S),r)}q=A.a([],y.S)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.I)(x),++u){t=x[u]
if(t.b){s=t.d
s=s==null?"Sinal, liberta em 48 h":"Sinal, liberta a "+A.p(w.$1(s.cY()))}else{s=t.d
s=s==null?"Resto, 3 dias depois do evento":"Resto, liberta a "+A.p(w.$1(s.cY()))}q.push(new C.rB(t.a,s,A.aM(t.c,!0),r))}return new C.HF(q,r)}}
C.aRJ.prototype={
bd(d,e){var x,w,v=null,u=e.G($.cX6(),y.Q),t=u.gv(u)
u=e.G($.d4e(),y.l)
x=u.gv(u)
if(x==null)x=B.eY
u=t==null
w=u?v:t.c
w=A.aM(w==null?0:w,!1)
u=u?v:t.d
u=A.a([new C.rB("Sinais por pagar","Os clientes ainda n\xe3o pagaram",w,v),new C.rB("Restante por cobrar","Pago at\xe9 30 dias antes do evento",A.aM(u==null?0:u,!1),v)],y.S)
return A.w(A.a([new C.HF(u,v),B.M,A.h("O sinal \xe9 libertado 48 h depois de o cliente o pagar; o restante, 3 dias depois do evento."+(x.a.length===0&&x.b<=0?"":" Valores antes da taxa da \xc0 Nossa! ("+x.ayt(new C.cCF())+" por pagamento, IVA inclu\xeddo), descontada nessa altura."),v,v,v,v,B.hz,v,v)],y.p),B.E,B.h,B.k)}}
C.ZL.prototype={
t(d){var x=this,w=null,v=I.cWe(w,22,1),u=y.p
return A.x(w,A.G(A.a([A.a9X(x.d,B.Wh[B.j.aD(x.c,4)]),B.ag,A.X(A.w(A.a([A.h(x.e,w,w,w,w,B.dV,w,w),B.aP,A.h(x.f,w,w,w,w,B.aah,w,w)],u),B.G,B.h,B.k),1)],u),B.u,B.h,B.k,0,w),B.r,w,w,v,w,w,w,B.d7,w,w,w)}}
C.aLL.prototype={
t(d){var x=null,w=A.c7(B.Y,B.y.cf(0.35),B.t,B.t,x,x,B.ae,x,x,B.pj),v=A.a([],y.p)
v.push(new A.d1(1,B.b9,A.h(this.c,1,B.R,x,x,x,x,x),x))
return A.aC(new A.an(A.bA(A.G(v,B.u,B.h,B.I,0,x),this.e,w),x),54,x)}}
C.ZG.prototype={
t(d){var x=null
return A.G(A.a([A.b1(this.c,$.aA,x,x,18),B.af,A.X(A.h(this.d,x,x,x,x,B.IM,x,x),1)],y.p),B.u,B.h,B.k,0,x)}}
C.XZ.prototype={
t(d){var x=null,w=I.cWe(x,22,1)
return A.x(x,A.w(A.a([A.h(this.c,x,x,x,x,B.mT,B.a4,x),new A.an(A.cT(B.tk,x,x,this.d,x,x),x)],y.p),B.u,B.h,B.k),B.r,x,x,w,x,x,x,B.bs,x,x,x)}}
C.Pd.prototype={
P(){return new C.aK2()}}
C.aK2.prototype={
gbiH(){var x=this.d
return x===$?this.d=this.a.c:x},
t(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.p,k=A.a([],l)
for(x=0;x<4;++x){w=D.X4[x]
v=n.d
if(v===$){v=n.d=n.a.c
u=v}else u=v
t=v===w?$.aA:m
s=u===w?2:1
r=new A.b6(18,18)
if(t==null)t=m
else{q=new A.bb(t,s,B.ah,-1)
t=new A.dD(q,q,q,q)}s=w===D.a2o?D.aCj:B.Ea
s=A.b1(s,$.aA,m,m,m)
p=A.w(A.a([A.h(w.d,m,m,m,m,B.dV,m,m),A.h(w.e,m,m,m,m,B.bp,m,m)],l),B.G,B.h,B.k)
v=n.d
if(v===$){v=n.d=n.a.c
u=v}else u=v
o=v===w?B.hQ:R.Pg
B.e.n(k,A.a([A.d5(m,A.eS(m,A.G(A.a([s,B.ag,new A.by(1,B.al,p,m),A.b1(o,u===w?$.aA:B.c8,m,m,m)],l),B.u,B.h,B.k,0,m),m,B.aJ,new A.S(B.t,m,t,new A.cz(r,r,r,r),B.cM,m,B.z),B.cj,m,m,m,B.eV,m),B.a2,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new C.cbe(n,w),m,m,m,m,m,m,!1,B.b2),B.M],l))}return new A.eV(D.cfy,A.w(k,B.u,B.h,B.I),A.a([new A.an(A.cT(B.cX,m,m,new C.cbf(d),m,m),m),new A.an(A.bA(B.df,new C.cbg(n,d),m),m)],l),m)}}
C.aL0.prototype={
bd(d,e){var x=null,w=e.G($.do3(),y.Z),v=w.gv(w)
if(v==null)v=0
if(v<=0.004)return B.aa
return new A.P(B.ig,A.qn(A.h("Taxas de servi\xe7o de reservas que cancelaste: "+A.aM(v,!0)+". S\xe3o descontadas nos pr\xf3ximos pagamentos.",x,x,x,x,B.aaa,x,x),B.t,B.eV,14,B.ei),x)}}
C.an7.prototype={
t(d){var x=this,w=null,v=x.f,u=A.X(A.h(x.c,2,B.R,w,w,B.dF,w,w),1),t=A.a5(16)
return A.d5(B.bE,A.qn(A.G(A.a([new O.QZ(v,w),B.af,u,B.af,A.x(B.H,A.h(x.d,w,w,w,w,B.lk,w,w),B.r,w,w,new A.S(B.Y,w,w,t,w,w,B.z),w,32,w,B.cx,w,w,w)],y.p),B.u,B.h,B.k,0,w),B.t,B.NG,14,v),B.a2,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,x.e,w,w,w,w,w,w,!1,B.b2)}}
var z=a.updateTypes(["E<LD>(at)","v(Ei,Ei)","B(tI)","tI()","Pd(M)","XZ(N,ci)","e(mK)","E<pK>()"])
C.cOe.prototype={
$1(d){return this.aHf(d)},
aHf(b6){var x=0,w=A.n(y.L),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$$1=A.j(function(b7,b8){if(b7===1){t.push(b8)
x=u}for(;;)switch(x){case 0:b1=A.CH(b6)
b2=null
b3=!0
u=4
s=$.Q().b
s===$&&A.b()
x=7
return A.d(s.S("bookings").ap(0,"total_amount, status, event_date, profiles!bookings_couple_id_fkey(full_name), events(partner_name_1, partner_name_2), payments(type, status, amount, released_at, paid_at)").W("partner_id",b1).dS("status",["awaiting_deposit","confirmed","completed"]),$async$$1)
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
return A.d(s.S("bookings").ap(0,"total_amount, status, payments(type, status, amount, released_at)").W("partner_id",b1).dS("status",["awaiting_deposit","confirmed","completed"]),$async$$1)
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
return A.d(s.S("bookings").ap(0,"total_amount, status, payments(type, status, amount)").W("partner_id",b1).dS("status",["awaiting_deposit","confirmed","completed"]),$async$$1)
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
for(s=y.a,p=J.bf(b2,s),o=A.u(p),p=new A.af(p,p.gA(p),o.i("af<U.E>")),n=y.h,m=y.g,o=o.i("U.E"),l=0,k=0,j=0,i=0;p.q();){h=p.d
if(h==null)h=o.a(h)
g=J.a6(h)
f=A.ds(g.h(h,"total_amount"))
e=m.a(g.h(h,"payments"))
e=J.bf(e==null?B.ai:e,s)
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
if(J.o(a3.h(a2,"status"),"paid")&&a3.aw(a2,"released_at")&&a3.h(a2,"released_at")==null){i+=a4
if(b3){a5=J.o(a3.h(a2,"type"),"deposit")
a6=A.y(a3.h(a2,"paid_at"))
a7=A.cP(a6==null?"":a6)
a6=A.y(g.h(h,"event_date"))
a8=A.cP(a6==null?"":a6)
a6=A.d0G(n.a(g.h(h,"events")),n.a(g.h(h,"profiles")))
if(a5)a9=a7==null?null:a7.dO(1728e8)
else a9=a8==null?null:a8.dO(2592e8)
q.push(new C.Ei(a6,a5,a4,a9))}}if(J.o(a3.h(a2,"status"),"pending")&&J.o(a3.h(a2,"type"),"deposit"))a1+=a4}l+=a0
k+=a1
b0=f-a0-a1
if(b0>0.009)j+=b0}B.e.cs(q,new C.cOd())
v=new C.LD(q,k,j,i)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$1,w)},
$S:z+0}
C.cOd.prototype={
$2(d,e){var x,w=d.d
if(w==null)w=A.br(9999,1,1)
x=e.d
return w.bA(0,x==null?A.br(9999,1,1):x)},
$S:z+1}
C.bnX.prototype={
$1(d){return d.c===this.a},
$S:z+2}
C.bnY.prototype={
$0(){return D.a2p},
$S:z+3}
C.ciy.prototype={
$1(d){var x,w=null,v=this.b,u=A.h(A.aM(v.Q/100,!0),w,w,w,w,D.c4M,w,w)
v=v.y
if(v==null)v="\u2014"
x=y.p
return new A.eV(D.ceB,A.w(A.a([u,B.V,new C.ZG(F.kM,"Para o IBAN \u2022\u2022\u2022\u2022 "+v,w),B.M,D.cpX,B.M,D.cpW],x),B.E,B.h,B.I),A.a([new A.an(A.cT(B.cX,w,w,new C.ciw(d),w,w),w),new A.an(A.bA(D.ceT,new C.cix(d),w),w)],x),w)},
$S:19}
C.ciw.prototype={
$0(){return A.ao(this.a,!1).ao(!1)},
$S:0}
C.cix.prototype={
$0(){return A.ao(this.a,!1).ao(!0)},
$S:0}
C.ciz.prototype={
$0(){return this.a.w=!0},
$S:0}
C.ciA.prototype={
$0(){return this.a.w=!1},
$S:0}
C.civ.prototype={
$1(d){return new C.Pd(this.a,null)},
$S:z+4}
C.ciG.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.a.gR()
t=$.zn()
u.al(t)
u.al($.cX6())
x=2
return A.d(u.a_(0,t.gdD(),y.P),$async$$0)
case 2:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.ciC.prototype={
$0(){var x=this.a,w=A.ae(x).c
w===$&&A.b()
return w.hA()?A.ae(x).ao(null):A.ae(x).bR(0,"/partner-home",null)},
$S:0}
C.ciF.prototype={
$0(){return new A.P(new A.a0(40,40,40,40),B.a91,null)},
$S:93}
C.ciE.prototype={
$2(d,e){var x=d instanceof E.x3?G.aVJ(d.a):"N\xe3o foi poss\xedvel carregar os pagamentos."
return new C.XZ(x,new C.ciB(this.a),null)},
$S:z+5}
C.ciB.prototype={
$0(){return this.a.gR().al($.zn())},
$S:0}
C.ciD.prototype={
$1(d){var x=d.a&&d.b,w=this.a
return x?w.aSx(d):w.b9N(d)},
$S:z+6}
C.ciu.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ah("/partner-payments/setup",null,y.X)},
$S:0}
C.cip.prototype={
$0(){return this.a.EK(this.b)},
$S:0}
C.ciq.prototype={
$0(){return this.a.EK(this.b)},
$S:0}
C.cir.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ah("/partner-payments/setup",null,y.X)},
$S:0}
C.cis.prototype={
$0(){var x=this.a.c
x.toString
return A.ae(x).ah("/partner-payments/setup",null,y.X)},
$S:0}
C.cit.prototype={
$0(){return this.a.KG(this.b)},
$S:0}
C.c6g.prototype={
$1(d){return B.f.aP(B.j.k(A.aw(d)),2,"0")+"/"+B.f.aP(B.j.k(A.ap(d)),2,"0")},
$S:155}
C.cCF.prototype={
$1(d){return A.aM(d,B.l.aD(d,1)!==0)},
$S:193}
C.cbe.prototype={
$0(){var x=this.a
return x.p(new C.cbd(x,this.b))},
$S:0}
C.cbd.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cbf.prototype={
$0(){return A.ao(this.a,!1).bt()},
$S:0}
C.cbg.prototype={
$0(){return A.ao(this.b,!1).ao(this.a.gbiH())},
$S:0}
C.cHA.prototype={
$1(d){return this.aFU(d)},
aFU(d){var x=0,w=A.n(y.i),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.S("partner_charges").ap(0,"amount, settled_amount"),$async$$1)
case 7:s=f
r=0
for(p=J.am(s);p.q();){q=p.gD(p)
o=r
n=A.az(J.i(q,"amount"))
if(n==null)n=0
m=A.az(J.i(q,"settled_amount"))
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
x(C,"dN1","a_F",7)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.N,[C.Ei,C.LD,C.rB])
x(A.bE,[C.cOe,C.bnX,C.ciy,C.civ,C.ciD,C.c6g,C.cCF,C.cHA])
x(A.cM,[C.cOd,C.ciE])
w(C.tI,A.fs)
x(A.bY,[C.bnY,C.ciw,C.cix,C.ciz,C.ciA,C.ciG,C.ciC,C.ciF,C.ciB,C.ciu,C.cip,C.ciq,C.cir,C.cis,C.cit,C.cbe,C.cbd,C.cbf,C.cbg])
w(C.Fe,A.dJ)
w(C.aLf,A.dE)
x(A.H,[C.HF,C.ZL,C.aLL,C.ZG,C.XZ,C.an7])
x(A.eZ,[C.aII,C.aRJ,C.aL0])
w(C.Pd,A.J)
w(C.aK2,A.a2)})()
A.bI(b.typeUniverse,JSON.parse('{"XZ":{"H":[],"e":[],"f":[]},"Pd":{"J":[],"e":[],"f":[]},"Fe":{"J":[],"e":[],"f":[]},"aLf":{"a2":["Fe"]},"HF":{"H":[],"e":[],"f":[]},"aII":{"J":[],"e":[],"f":[]},"aRJ":{"J":[],"e":[],"f":[]},"ZL":{"H":[],"e":[],"f":[]},"aLL":{"H":[],"e":[],"f":[]},"ZG":{"H":[],"e":[],"f":[]},"aK2":{"a2":["Pd"]},"aL0":{"J":[],"e":[],"f":[]},"an7":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{I:x("ax<mK>"),l:x("ax<f1>"),Q:x("ax<LD>"),Z:x("ax<W>"),P:x("E<mK>"),b:x("r<Ei>"),O:x("r<+(b3,c)>"),s:x("r<c>"),p:x("r<e>"),S:x("r<rB>"),a:x("a4<c,@>"),w:x("dL"),L:x("LD"),T:x("tI"),e:x("pK"),N:x("c"),z:x("rB"),q:x("dl"),y:x("B"),i:x("W"),A:x("@"),g:x("t<@>?"),h:x("a4<c,@>?"),X:x("N?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cgE=new A.D("Recebe pagamentos na app",null,B.jt,null,null,null,null,null,null,null)
D.cev=new A.D("Os clientes pagam dentro da \xc0 Nossa! e o dinheiro vai para a tua conta.",null,N.IO,null,null,null,null,null,null,null)
D.bvX=x([D.cgE,B.aB,D.cev],y.p)
D.apB=new A.iA(B.av,B.h,B.k,B.G,null,B.c6,null,0,D.bvX,null)
D.asf=new A.a0(0,8,0,40)
D.aCj=new A.b3(57389,"HeroiconsSolid",null,!1)
D.bzP=x([],y.b)
D.a2o=new C.tI("manual","Manual","Levantas quando quiseres, com o bot\xe3o Levantar",0,"manual")
D.a2p=new C.tI("daily","Autom\xe1tico, di\xe1rio","A Stripe envia o saldo dispon\xedvel todos os dias",1,"daily")
D.bMQ=new C.tI("weekly","Autom\xe1tico, semanal","Todas as sextas-feiras",2,"weekly")
D.bMP=new C.tI("monthly","Autom\xe1tico, mensal","No dia 1 de cada m\xeas",3,"monthly")
D.X4=x([D.a2o,D.a2p,D.bMQ,D.bMP],A.C("r<tI>"))
D.aI0=new A.lL("Pagamentos","O que recebeste e o que est\xe1 para chegar.",null)
D.bKE=new A.P(B.ap,D.aI0,null)
D.aAm=new H.JK("Lucros e clientes",!0,C.dN1(),null)
D.bCH=x([D.aAm],y.p)
D.bVd=new A.c3("Exportar",null,D.bCH,16,null)
D.bLf=new A.P(B.bx,D.bVd,null)
D.bS3=new A.T(B.fJ,"Acompanha o estado em Pagamentos \u203a Levantamentos.")
D.co2=new C.aII(null)
D.by7=x([D.co2],y.p)
D.bVe=new A.c3("A caminho",null,D.by7,16,null)
D.cqI=new C.aRJ(null)
D.by8=x([D.cqI],y.p)
D.bVh=new A.c3("Por cobrar",null,D.by8,16,null)
D.bVk=new A.MZ("Como funciona",null,null)
D.cet=new A.D("N\xe3o foi poss\xedvel levantar. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c_6=new A.bL(D.cet,null,null,null,null,null,null,null,null,null,null,null,null,B.T,!1,null,null,null,B.x,null)
D.c4M=new A.O(!0,B.y,null,null,null,null,36,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cdP=new A.D("Dispon\xedvel para receber",null,B.iD,null,null,null,null,null,null,null)
D.ceB=new A.D("Levantar saldo",null,null,null,null,null,null,null,null,null)
D.ceT=new A.D("Levantar",null,null,null,null,null,null,null,null,null)
D.cfy=new A.D("Modo de levantamento",null,null,null,null,null,null,null,null,null)
D.cpf=new C.aL0(null)
D.cpH=new C.rB("Ainda n\xe3o fizeste nenhum levantamento.",null,null,null)
D.cpI=new C.rB("Nada a caminho","Os pagamentos aparecem aqui quando os clientes pagam.",null,null)
D.cpW=new C.ZG(Q.Eb,"Sem custos de levantamento",null)
D.cpX=new C.ZG(B.fJ,"Chega em 1 a 3 dias \xfateis",null)
D.cqi=new C.ZL(1,B.f_,"Os clientes pagam na app","O sinal e o restante entram no teu saldo, j\xe1 sem a taxa de servi\xe7o.",null)
D.cql=new C.ZL(2,F.kM,"Levantas para o IBAN","Um toque em Levantar e o dinheiro chega em 1 a 3 dias \xfateis.",null)
D.cqt=new C.ZL(0,U.P6,"Confirma os teus dados","Identidade, morada e IBAN \u2014 pedidos pela Stripe, cerca de 5 minutos.",null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e1D","cX6",()=>A.eo(new C.cOe(),null,!1,null,null,y.L))
x($,"dZw","do3",()=>B.bw.$1$1(new C.cHA(),y.i))})()};
(a=>{a["Yg4qyrwljzbtzbwvx4xYI+gyKqU="]=a.current})($__dart_deferred_initializers__);