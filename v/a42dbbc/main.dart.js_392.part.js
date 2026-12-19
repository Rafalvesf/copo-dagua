((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,L,M,C={
aVM(d){return C.dMC(d)},
dMC(a4){var w=0,v=A.n(x.R),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$aVM=A.j(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0=30
a1=48
t=4
i=$.Q().b
i===$&&A.b()
w=7
return A.d(i.S("platform_settings").cE(0).W("id",1).ef(0),$async$aVM)
case 7:r=a6
i=A.ay(J.i(r,"cancellation_penalty_days"))
h=i==null?null:B.l.G(i)
a0=h==null?30:h
i=A.ay(J.i(r,"deposit_refund_window_hours"))
g=i==null?null:B.l.G(i)
a1=g==null?48:g
t=2
w=6
break
case 4:t=3
a2=s.pop()
w=6
break
case 3:w=2
break
case 6:q=!0
p=null
o=!1
t=9
i=$.Q().b
i===$&&A.b()
w=12
return A.d(i.S("bookings").ap(0,"proposals(deposit_refundable), payments(type, status, paid_at, updated_at)").W("id",a4).ck(),$async$aVM)
case 12:n=a6
i=n
m=i==null?null:J.i(i,"proposals")
if(x.j.b(m))e=J.dx(m)?null:J.fc(m)
else e=m
l=e
i=x.Y.a(l)
i=A.dQ(i==null?null:J.i(i,"deposit_refundable"))
q=i!==!1
i=n
i=i==null?null:J.i(i,"payments")
x.g.a(i)
i=J.aj(i==null?B.ai:i)
while(i.q()){k=i.gD(i)
if(!J.o(J.i(k,"status"),"paid"))continue
if(J.o(J.i(k,"type"),"deposit")){d=J.i(k,"paid_at")
if(d==null)d=J.i(k,"updated_at")
j=A.cO(A.Z(d==null?"":d))
if(j!=null)p=j}else o=!0}t=2
w=11
break
case 9:t=8
a3=s.pop()
w=11
break
case 8:w=2
break
case 11:u=new C.axV(p,a1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aVM,v)},
axV:function axV(d,e){this.b=d
this.e=e},
a_B(d,e){return C.dO6(d,e)},
dO6(d,a0){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a_B=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
p=$.Q()
o=p.b
o===$&&A.b()
n=x.N
m=x.z
w=7
return A.d(o.aF("booking_cancel_state",A.R(["p_booking_id",d],n,m),m),$async$a_B)
case 7:r=a2
q=!1
t=9
e=J
w=12
return A.d(p.b.aF("booking_cancel_locked",A.R(["p_booking_id",d],n,m),m),$async$a_B)
case 12:q=e.o(a2,!0)
t=4
w=11
break
case 9:t=8
g=s.pop()
w=11
break
case 8:w=4
break
case 11:if(x.f.b(r)){p=A.ay(J.i(r,"paid"))
if(p==null)p=0
o=J.i(r,"held_until")
o=A.cO(A.p(o==null?"":o))
o=o==null?null:o.cY()
n=q
m=J.o(J.i(r,"partial"),!0)
k=A.ay(J.i(r,"partner_keep_pct"))
if(k==null)k=0
j=J.o(J.i(r,"free_refund"),!0)
u=new C.a18(p,o,n,m,k,j)
w=1
break}t=2
w=6
break
case 4:t=3
f=s.pop()
w=6
break
case 3:w=2
break
case 6:w=13
return A.d(C.aVM(d),$async$a_B)
case 13:i=a2
h=i.b
p=h==null
if(p)o=0
else o=a0==null?0:a0
u=new C.a18(o,p?null:h.cY().dL(A.ea(0,i.e,0,0,0,0).a),!1,!1,0,!1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$a_B,v)},
dhW(d){return H.X2[A.e2(d)-1]+" "+A.av(d)+" "+B.b7[A.ap(d)-1]+" \xe0s "+B.f.aP(B.j.k(A.hq(d)),2,"0")+":"+B.f.aP(B.j.k(A.hc(d)),2,"0")},
ddZ(d,e,f,g,h,i,j,k,l){return new C.C6(k,j,g,l,i,h,f,e,d,null)},
a18:function a18(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
C6:function C6(d,e,f,g,h,i,j,k,l,m){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.a=m},
aEI:function aEI(d){this.d=d
this.c=this.a=null},
bNN:function bNN(d,e){this.a=d
this.b=e},
bNO:function bNO(d,e){this.a=d
this.b=e},
bNP:function bNP(d,e){this.a=d
this.b=e},
bNQ:function bNQ(d,e){this.a=d
this.b=e},
bNR:function bNR(d){this.a=d},
adp:function adp(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agD:function agD(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
d77(d,e){return new C.aqp(d,e,null)},
OD:function OD(d,e){this.a=d
this.b=e},
cGI:function cGI(){},
cGH:function cGH(){},
cGJ:function cGJ(){},
aqp:function aqp(d,e,f){this.e=d
this.f=e
this.a=f},
b3B:function b3B(d,e,f){this.a=d
this.b=e
this.c=f},
b3A:function b3A(d){this.a=d},
Pm:function Pm(d,e,f){this.c=d
this.d=e
this.a=f},
afR:function afR(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
cdT:function cdT(d){this.a=d},
cdU:function cdU(d){this.a=d},
cdV:function cdV(d,e){this.a=d
this.b=e},
cdW:function cdW(d){this.a=d},
cdY:function cdY(d,e){this.a=d
this.b=e},
cdX:function cdX(d,e){this.a=d
this.b=e},
a_K(d,e){var w=0,v=A.n(x.e),u,t,s,r,q,p,o
var $async$a_K=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.aVt(),$async$a_K)
case 3:t=$.Q()
s=t.b
s===$&&A.b()
w=4
return A.d(s.S("bookings").ap(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").W("id",d),$async$a_K)
case 4:r=g
w=5
return A.d(t.b.S("payments").ap(0,"booking_id, type, status, amount, paid_at, due_at, provider").W("booking_id",d).GE(0,"created_at"),$async$a_K)
case 5:q=g
t=J.a6(r)
if(t.gY(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.i(t.gI(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
s=J.cG(s==null?"Parceiro":s)
p=s}else{s=E.d1D(s.a(J.i(t.gI(r),"events")))
p=s}}if(t.gY(r))o=""
else{s=x.Y.a(J.i(t.gI(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
o=J.cG(s==null?"":s)}u=E.dfy(p,"Reserva "+(t.gY(r)?"":L.cJZ(J.i(t.gI(r),"booking_number"),o,J.i(t.gI(r),"reference"))),r,q,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$a_K,v)}},D,E,F
J=c[1]
A=c[0]
B=c[2]
G=c[219]
H=c[399]
I=c[204]
K=c[229]
L=c[129]
M=c[398]
C=a.updateHolder(c[70],C)
D=c[397]
E=c[112]
F=c[188]
C.axV.prototype={}
C.a18.prototype={}
C.C6.prototype={
R(){return new C.aEI(new A.aJ(B.as,$.ab()))}}
C.aEI.prototype={
m(){var w=this.d
w.Z$=$.ab()
w.X$=0
this.a9()},
t(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a.r,e=f.a,d=f.b,a0=d!=null,a1=!a0||new A.aa(Date.now(),0,!1).eV(d),a2=f.c,a3=!a2,a4=!a3||h.a.e,a5=!h.a.e,a6=a5&&f.d&&e>0,a7=a5&&f.f&&!a1&&e>0,a8=!a4,a9=a8&&a5&&!a1&&e>0&&!a6&&!a7
a5=f.e
if(a5===B.l.fB(a5))w=B.l.a5(a5,0)
else{v=B.l.a5(a5,1)
w=A.aR(v,".",",")}u=a6?B.l.aG(e*a5)/100:0
if(a6)t=e-u
else t=a9?0:e
if(a2){s="J\xe1 est\xe1 pago"
r="Passaram 48 h desde o pagamento: esta reserva j\xe1 n\xe3o pode ser cancelada e o valor n\xe3o \xe9 devolvido. Se precisarem de mudar alguma coisa, falem na conversa."}else{a5=h.a
if(a5.e)if(a4){s="J\xe1 n\xe3o podes cancelar"
r="Depois de aceitares, a reserva s\xf3 pode ser cancelada pelo organizador. Podes propor outro dia ou pedir uma altera\xe7\xe3o."}else{r=e>0&&a0?"O sinal ainda est\xe1 cativo (at\xe9 "+C.dhW(d)+"). Se cancelares, o cliente recebe os "+A.aM(e,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
s="O cliente recebe tudo de volta"}else if(a6){s="Recebes "+A.aM(t,!0)+" de volta"
r="Pagaste h\xe1 mais de 48 h. Podes cancelar, mas a taxa de servi\xe7o n\xe3o \xe9 devolvida e "+w+" % do valor fica para "+h.a.f+" pelo cancelamento."}else if(a7){r="Cancelas dentro do prazo de "+a5.f+": recebes os "+A.aM(e,!0)+" de volta. A taxa de servi\xe7o n\xe3o \xe9 devolvida."
s="Ainda recebes o valor de volta"}else if(a9){s="Perdes o sinal de "+A.aM(e,!0)
r="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+h.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(e>0&&a0){r="Pagaste h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.dhW(d)+", recebes os "+A.aM(e,!0)+" de volta."
s="Ainda recebes tudo de volta"}else{r="Se cancelares, "+a5.f+" \xe9 avisado e a reserva fica sem efeito."
s="Ainda n\xe3o pagaste nada"}}q=!a8||a9?B.h2:B.ev
if(a4)p="Se n\xe3o conseguires mesmo fazer o evento, fala com a equipa \xc0 Nossa!."
else{d=h.a
if(d.e)p="O cliente \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
else{d=e>0&&a1&&a0?"Depois dessa hora, o sinal deixa de ser devolvido. Esta a\xe7\xe3o n\xe3o pode ser desfeita.":d.f+" \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
p=d}}d=A.a([],x.L)
a0=e>0
if(a0){if(!a3||a6||a7)a5="Pago"
else a5=h.a.e?"Sinal pago pelo cliente":"Sinal pago"
d.push(new A.T(a5,A.aM(e,!0)))}if(a6)d.push(new A.T("Para "+h.a.f+" ("+w+" %)","\u2212"+A.aM(u,!0)))
if(h.a.e&&a0)d.push(new A.T("Devolvido ao cliente",A.aM(e,!0)))
a5=h.a
if(!a5.e){v=a5.w
v=(v==null?0:v)>0}else v=!1
if(v){a5=a5.w
a5.toString
d.push(new A.T("Resto ("+A.aM(a5,!0)+")","J\xe1 n\xe3o pagas"))}a5=A.aP(b0,g,x.l).w
v=h.a
o=x.p
v=A.G(A.a([A.Y(A.w(A.a([A.h(v.c,g,g,g,g,B.b1,g,g),B.aJ,A.h(v.d,g,g,g,g,B.K,g,g)],o),B.G,B.h,B.k),1),B.ag,B.a7],o),B.u,B.h,B.k,0,g)
n=A.a([A.rP(A.G(A.a([A.x(g,g,B.q,g,g,new A.S(A.rG(q),g,g,g,g,g,B.aq),g,8,B.dQ,g,g,g,8),B.ag,A.Y(A.w(A.a([A.h(s,g,g,g,g,B.a3,g,g),B.aJ,A.h(r,g,g,g,g,B.bO,g,g)],o),B.G,B.h,B.k),1)],o),B.G,B.h,B.k,0,g),B.t,B.fk,16,q)],o)
m=h.a
if(m.e)m=m.y!=null||m.z!=null
else m=!1
if(m){m=A.a5(22)
l=A.a([],o)
if(h.a.y!=null)l.push(new C.adp("Propor outro dia","O sinal fica para o dia novo",new C.bNN(h,b0),g))
k=h.a
if(k.y!=null&&k.z!=null)l.push(B.lV)
if(h.a.z!=null)l.push(new C.adp("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bNO(h,b0),g))
B.e.n(n,A.a([B.a_,D.cfe,B.M,A.x(g,A.w(l,B.u,B.h,B.k),B.q,g,g,new A.S(B.am,g,g,m,g,g,B.z),g,g,g,B.cJ,g,g,g)],o))}if(d.length!==0&&a8){m=A.a5(22)
l=A.a([],o)
for(j=0;k=d.length,j<k;++j){k=j===k-1?g:B.h4
i=d[j]
l.push(A.x(g,A.G(A.a([new A.bu(1,B.aj,A.h(i.a,g,g,g,g,B.K,g,g),g),A.h(i.b,g,g,g,g,B.bJ,g,g)],o),B.u,B.h,B.k,0,g),B.q,g,g,new A.S(g,g,k,g,g,g,B.z),g,48,g,g,g,g,g))}d=A.a([B.a_,D.cey,B.M,A.x(g,A.w(l,B.u,B.h,B.k),B.q,g,g,new A.S(B.am,g,g,m,g,g,B.z),g,g,g,B.cJ,g,g,g)],o)
if(!h.a.e&&a0&&a3)B.e.n(d,A.a([B.M,A.G(A.a([D.aAk,A.h(A.aM(t,!0),g,g,g,g,B.c6,g,g)],o),B.fi,B.h,B.k,0,B.aT)],o))
B.e.n(n,d)}if(a8){d=h.a
a0=d.e
a3=A.h(a0?"PORQU\xca":"PORQU\xca (SE QUISERES)",g,g,g,g,B.aE,g,g)
a8=A.a5(26)
m=A.b_(B.y,1.5)
B.e.n(n,A.a([B.a_,a3,B.M,A.x(B.bj,A.cx(g,B.ad,!1,g,!0,B.x,g,A.cB(),h.d,g,g,g,g,g,2,A.jm(g,B.aN,g,g,g,g,g,g,!0,B.aN,g,g,g,g,g,g,!1,g,g,g,g,B.aN,g,g,g,g,g,g,g,g,B.ln,a0?"Diz ao cliente porque cancelas":"Diz a "+d.f+" o que mudou",g,g,g,g,!0,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g),B.a2,!0,g,!0,g,!1,g,B.aF,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,B.ap,g,g,g,g,g,g,g,g,g,g,g,B.dF,!0,B.az,g,B.b9,g,g,g,g),B.q,g,g,new A.S(B.t,g,m,a8,g,g,B.z),g,52,g,B.fl,g,g,g)],o))}n.push(B.a_)
n.push(A.h(p,g,g,g,g,B.bO,g,g))
d=A.dV(A.w(n,B.E,B.h,B.k),B.x,g,B.dS,g,B.av)
if(a4)a0="Falar com a equipa"
else a0=a9?"Cancelar e perder o sinal":"Cancelar reserva"
a0=A.Y(new C.agD(a0,!0,a4?new C.bNP(h,b0):new C.bNQ(h,b0),g),1)
a3=a4?"OK":"Manter reserva"
return A.bG(!0,new A.N(new A.X(0,0,0,a5.f.d),A.w(A.a([new A.N(K.kM,v,g),new A.cP(1,B.aU,d,g),new A.N(I.nQ,A.G(A.a([a0,B.aa,A.Y(new C.agD(a3,!1,new C.bNR(b0),g),1)],o),B.u,B.h,B.k,0,g),g)],o),B.E,B.h,B.I),g),g,B.Z,!1)}}
C.adp.prototype={
t(d){var w=null,v=x.p
return A.fx(!1,w,!0,new A.e7(G.tX,A.G(A.a([A.Y(A.w(A.a([A.h(this.c,w,w,w,w,B.a3,w,w),A.h(this.d,w,w,w,w,B.K,w,w)],v),B.G,B.h,B.I),1),B.vH],v),B.u,B.h,B.k,0,w),w),w,!0,w,w,w,w,w,w,w,w,this.e,w,w,w,w,w,w,w)}}
C.agD.prototype={
t(d){var w,v=null,u=this.e,t=this.c
if(this.d){w=A.fZ(v,v,B.t,v,v,v,v,v,v,B.y,v,v,B.ik,v,B.ae,B.ba,v,v,B.cX,v)
w=new A.ao(A.hb(A.h(t,2,v,v,v,v,B.a5,v),u,w),v)
u=w}else{w=A.c8(B.W,v,v,B.t,v,B.ik,B.ae,v,v,B.cX)
w=new A.ao(A.bA(A.h(t,2,v,v,v,v,B.a5,v),u,w),v)
u=w}return A.aD(u,52,v)}}
C.OD.prototype={
gOt(d){var w=this.b
return J.o(w==null?null:J.i(w,"status"),"open")}}
C.aqp.prototype={
ba(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.F($.d4i().$1(r.e),x.v),k=l.gv(l)
if(k==null)return B.a7
w=k.b
if(k.gOt(0)){l=D.a1b.h(0,w==null?q:J.i(w,"reason"))
return r.a1D("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",B.h9,D.aCL,"Em disputa")}l=w!=null
v=!1
if(l)if(J.o(J.i(w,"status"),p))v=!(!k.gOt(0)&&D.a83.u(0,k.a))
if(v){l=$.aB
v=J.a6(w)
u=D.a1d.h(0,v.h(w,o))
if(u==null)u=n
v=A.y(v.h(w,m))
return r.a1D(v==null?"":v,l,B.hP,u)}if(!(!k.gOt(0)&&D.a83.u(0,k.a)))return B.a7
v=x.p
u=A.a([],v)
if(l&&J.o(J.i(w,"status"),p)){l=$.aB
t=J.a6(w)
s=D.a1d.h(0,t.h(w,o))
if(s==null)s=n
t=A.y(t.h(w,m))
B.e.n(u,A.a([r.a1D(t==null?"":t,l,B.hP,s),B.ac],v))}u.push(new A.ao(A.NH(D.aDr,D.cd_,new C.b3B(r,d,e),A.jR(q,q,q,q,q,q,q,q,q,B.a0,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.w(u,B.E,B.h,B.k)},
a1D(d,e,f,g){var w=null,v=A.mD(22),u=A.b1(f,e,w,w,22),t=x.p,s=A.a([A.h(g,w,w,w,w,A.aL(w,w,e,w,w,w,w,w,w,w,w,14,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)B.e.n(s,A.a([B.aw,A.h(d,w,w,w,w,F.zo,w,w)],t))
return A.x(w,A.G(A.a([u,B.af,A.Y(A.w(s,B.G,B.h,B.k),1)],t),B.G,B.h,B.k,0,w),B.q,w,w,v,w,w,w,B.bs,w,w,w)}}
C.Pm.prototype={
R(){return new C.afR(new A.aJ(B.as,$.ab()))}}
C.afR.prototype={
m(){var w=this.e
w.Z$=$.ab()
w.X$=0
this.a9()},
RA(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$RA=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(B.f.B(m.a.a).length<10){r.p(new C.cdT(r))
w=1
break}r.p(new C.cdU(r))
t=4
p=$.Q().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.aF("open_dispute",A.R(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",B.f.B(m.a.a)],x.N,o),o),$async$RA)
case 7:m=r.c
if(m!=null)A.an(m,!1).an(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.a9(l)
if(m instanceof A.cQ){q=m
r.p(new C.cdV(r,q))}else r.p(new C.cdW(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$RA,v)},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.d7(D.a1b,n,n)
m.M(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.er(m,A.u(m).i("er<1,2>")).gV(0);v.q();){u=v.d
t=A.h(u.b,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.aB
q=s?B.t:B.y
w.push(A.rV(o,t,new A.O(!0,q,o,o,o,o,o,B.bm,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new C.cdY(p,u),o,s,r,!1,o))}w=A.a([D.cj7,B.aB,D.cgd,B.a_,A.ep(B.bl,w,B.q,B.bt,8,8),B.aD,A.cx(o,B.ad,!1,o,!0,B.x,o,A.cB(),p.e,o,o,o,o,o,2,B.Q0,B.a2,!0,o,!0,o,!1,o,B.aF,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ap,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.az,o,B.b9,o,o,o,o)],n)
v=p.r
if(v!=null)B.e.n(w,A.a([B.M,A.h(v,o,o,o,o,D.c64,o,o)],n))
w.push(B.a_)
n=p.f?o:p.gaYP()
v=A.c8(B.W,o,o,o,B.eL,o,B.ae,o,o,o)
w.push(new A.ao(A.bA(A.h(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o),n,v),o))
return A.dV(A.w(w,B.E,B.h,B.I),B.x,o,B.O6,o,B.av)}}
var z=a.updateTypes(["E<OD?>(at,c)","Pm(M)","E<~>()"])
C.bNN.prototype={
$0(){A.an(this.b,!1).bv()
this.a.a.y.$0()},
$S:0}
C.bNO.prototype={
$0(){A.an(this.b,!1).bv()
this.a.a.z.$0()},
$S:0}
C.bNP.prototype={
$0(){A.an(this.b,!1).bv()
this.a.a.x.$0()},
$S:0}
C.bNQ.prototype={
$0(){return A.an(this.b,!1).an(B.f.B(this.a.d.a.a))},
$S:0}
C.bNR.prototype={
$0(){return A.an(this.a,!1).bv()},
$S:0}
C.cGI.prototype={
$2(d,e){return this.aFO(d,e)},
aFO(d,e){var w=0,v=A.n(x.q),u,t=2,s=[],r,q,p,o,n,m
var $async$$2=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=$.Q().b
p===$&&A.b()
w=7
return A.d(p.S("bookings").ap(0,"status, disputes(id, status, reason, resolution, refund_amount, admin_note, created_at)").W("id",e).ck(),$async$$2)
case 7:r=g
if(r==null){u=null
w=1
break}p=x.g.a(J.i(r,"disputes"))
if(p==null)p=B.ai
o=J.bg(p,x.P)
o.co(0,new C.cGH())
q=o
o=A.Z(J.i(r,"status"))
p=J.aS(q)===0?null:J.fc(q)
u=new C.OD(o,p)
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$$2,v)},
$S:z+0}
C.cGH.prototype={
$2(d,e){var w="created_at"
return B.f.by(A.Z(J.i(e,w)),A.Z(J.i(d,w)))},
$S:505}
C.cGJ.prototype={
$2(d,e){return null},
$S:1510}
C.b3B.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bO(null,new C.b3A(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.aj($.d4i().$1(t.e))
return A.l(null,v)}})
return A.m($async$$0,v)},
$S:1}
C.b3A.prototype={
$1(d){var w=this.a
return new C.Pm(w.e,w.f,null)},
$S:z+1}
C.cdT.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
C.cdU.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
C.cdV.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
C.cdW.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
C.cdY.prototype={
$1(d){var w=this.a
return w.p(new C.cdX(w,this.b))},
$S:10}
C.cdX.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(C.afR.prototype,"gaYP","RA",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.P,[C.axV,C.a18,C.OD])
w(A.J,[C.C6,C.Pm])
w(A.a2,[C.aEI,C.afR])
w(A.bY,[C.bNN,C.bNO,C.bNP,C.bNQ,C.bNR,C.b3B,C.cdT,C.cdU,C.cdV,C.cdW,C.cdX])
w(A.H,[C.adp,C.agD])
w(A.cS,[C.cGI,C.cGH,C.cGJ])
v(C.aqp,A.eT)
w(A.bE,[C.b3A,C.cdY])})()
A.bI(b.typeUniverse,JSON.parse('{"C6":{"J":[],"e":[],"f":[]},"aEI":{"a2":["C6"]},"adp":{"H":[],"e":[],"f":[]},"agD":{"H":[],"e":[],"f":[]},"Pm":{"J":[],"e":[],"f":[]},"aqp":{"J":[],"e":[],"f":[]},"afR":{"a2":["Pm"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.D
return{v:w("aw<OD?>"),D:w("a18"),w:w("c7<c,c>"),L:w("r<+(c,c)>"),p:w("r<e>"),j:w("t<@>"),P:w("a4<c,@>"),f:w("a4<@,@>"),l:w("dL"),R:w("axV"),e:w("pL"),N:w("c"),y:w("B"),z:w("@"),g:w("t<@>?"),Y:w("a4<@,@>?"),q:w("OD?"),H:w("~")}})();(function constants(){D.cfp=new A.C("Recebes de volta",null,B.K,null,null,null,null,null,null,null)
D.aAk=new A.bu(1,B.aj,D.cfp,null)
D.aCL=new A.b3(57450,"HeroiconsSolid",null,!1)
D.aDr=new A.b0(M.vx,18,null,null,null,null)
D.bID={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a1b=new A.c7(D.bID,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bIw={refund_full:0,refund_partial:1,partner_favor:2}
D.a1d=new A.c7(D.bIw,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bII={confirmed:0,completed:1,payment_overdue:2}
D.a83=new A.eg(D.bII,3,A.D("eg<c>"))
D.c64=new A.O(!0,B.h9,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cd_=new A.C("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.cey=new A.C("AS CONTAS",null,B.aE,null,null,null,null,null,null,null)
D.cfe=new A.C("O QUE PODES FAZER",null,B.aE,null,null,null,null,null,null,null)
D.cgd=new A.C("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.zo,null,null,null,null,null,null,null)
D.cj7=new A.C("Abrir disputa",null,B.th,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"dZf","d4i",()=>B.bw.Nq(0,new C.cGI(),new C.cGJ(),x.q,x.N))})()};
(a=>{a["k0fRoq6kvIf2Sk47MBeG5M80JSg="]=a.current})($__dart_deferred_initializers__);