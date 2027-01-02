((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,L,M,C={
aVf(d){return C.dKd(d)},
dKd(a4){var w=0,v=A.n(x.R),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$aVf=A.j(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0=30
a1=48
t=4
i=$.P().b
i===$&&A.b()
w=7
return A.d(i.S("platform_settings").cs(0).V("id",1).e6(0),$async$aVf)
case 7:r=a6
i=A.aC(J.h(r,"cancellation_penalty_days"))
h=i==null?null:B.l.F(i)
a0=h==null?30:h
i=A.aC(J.h(r,"deposit_refund_window_hours"))
g=i==null?null:B.l.F(i)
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
i=$.P().b
i===$&&A.b()
w=12
return A.d(i.S("bookings").aj(0,"proposals(deposit_refundable), payments(type, status, paid_at, updated_at)").V("id",a4).c7(),$async$aVf)
case 12:n=a6
i=n
m=i==null?null:J.h(i,"proposals")
if(x.j.b(m))e=J.dE(m)?null:J.fH(m)
else e=m
l=e
i=x.Y.a(l)
i=A.dT(i==null?null:J.h(i,"deposit_refundable"))
q=i!==!1
i=n
i=i==null?null:J.h(i,"payments")
x.g.a(i)
i=J.al(i==null?B.ai:i)
while(i.q()){k=i.gD(i)
if(!J.o(J.h(k,"status"),"paid"))continue
if(J.o(J.h(k,"type"),"deposit")){d=J.h(k,"paid_at")
if(d==null)d=J.h(k,"updated_at")
j=A.cM(A.X(d==null?"":d))
if(j!=null)p=j}else o=!0}t=2
w=11
break
case 9:t=8
a3=s.pop()
w=11
break
case 8:w=2
break
case 11:u=new C.axp(p,a1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aVf,v)},
axp:function axp(d,e){this.b=d
this.e=e},
a_j(d,e){return C.dLG(d,e)},
dLG(d,a0){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a_j=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
p=$.P()
o=p.b
o===$&&A.b()
n=x.N
m=x.z
w=7
return A.d(o.aE("booking_cancel_state",A.R(["p_booking_id",d],n,m),m),$async$a_j)
case 7:r=a2
q=!1
t=9
e=J
w=12
return A.d(p.b.aE("booking_cancel_locked",A.R(["p_booking_id",d],n,m),m),$async$a_j)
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
case 11:if(x.f.b(r)){p=A.aC(J.h(r,"paid"))
if(p==null)p=0
o=J.h(r,"held_until")
o=A.cM(A.p(o==null?"":o))
o=o==null?null:o.cW()
n=q
m=J.o(J.h(r,"partial"),!0)
k=A.aC(J.h(r,"partner_keep_pct"))
if(k==null)k=0
j=J.o(J.h(r,"free_refund"),!0)
u=new C.a0O(p,o,n,m,k,j)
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
return A.d(C.aVf(d),$async$a_j)
case 13:i=a2
h=i.b
p=h==null
if(p)o=0
else o=a0==null?0:a0
u=new C.a0O(o,p?null:h.cW().dK(A.ea(0,i.e,0,0,0,0).a),!1,!1,0,!1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$a_j,v)},
dfz(d){return H.WB[A.e3(d)-1]+" "+A.aw(d)+" "+B.bb[A.ap(d)-1]+" \xe0s "+B.f.aP(B.j.k(A.ho(d)),2,"0")+":"+B.f.aP(B.j.k(A.h9(d)),2,"0")},
dbG(d,e,f,g,h,i,j,k,l){return new C.BX(k,j,g,l,i,h,f,e,d,null)},
a0O:function a0O(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
BX:function BX(d,e,f,g,h,i,j,k,l,m){var _=this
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
aEi:function aEi(d){this.d=d
this.c=this.a=null},
bNv:function bNv(d,e){this.a=d
this.b=e},
bNw:function bNw(d,e){this.a=d
this.b=e},
bNx:function bNx(d,e){this.a=d
this.b=e},
bNy:function bNy(d,e){this.a=d
this.b=e},
bNz:function bNz(d){this.a=d},
ad6:function ad6(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agg:function agg(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
d4P(d,e){return new C.aq1(d,e,null)},
Ot:function Ot(d,e){this.a=d
this.b=e},
cEL:function cEL(){},
cEK:function cEK(){},
cEM:function cEM(){},
aq1:function aq1(d,e,f){this.e=d
this.f=e
this.a=f},
b33:function b33(d,e,f){this.a=d
this.b=e
this.c=f},
b32:function b32(d){this.a=d},
Pb:function Pb(d,e,f){this.c=d
this.d=e
this.a=f},
afx:function afx(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
ccY:function ccY(d){this.a=d},
ccZ:function ccZ(d){this.a=d},
cd_:function cd_(d,e){this.a=d
this.b=e},
cd0:function cd0(d){this.a=d},
cd2:function cd2(d,e){this.a=d
this.b=e},
cd1:function cd1(d,e){this.a=d
this.b=e},
a_s(d,e){var w=0,v=A.n(x.e),u,t,s,r,q,p,o
var $async$a_s=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.al8(),$async$a_s)
case 3:t=$.P()
s=t.b
s===$&&A.b()
w=4
return A.d(s.S("bookings").aj(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").V("id",d),$async$a_s)
case 4:r=g
w=5
return A.d(t.b.S("payments").aj(0,"booking_id, type, status, amount, paid_at, due_at, provider").V("booking_id",d).tu(0,"created_at"),$async$a_s)
case 5:q=g
t=J.a6(r)
if(t.gY(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.h(t.gJ(r),"partner_profiles"))
s=s==null?null:J.h(s,"business_name")
s=J.cv(s==null?"Parceiro":s)
p=s}else{s=E.cEu(s.a(J.h(t.gJ(r),"events")))
p=s}}if(t.gY(r))o=""
else{s=x.Y.a(J.h(t.gJ(r),"partner_profiles"))
s=s==null?null:J.h(s,"business_name")
o=J.cv(s==null?"":s)}u=E.d_b(p,"Reserva "+(t.gY(r)?"":L.cI_(J.h(t.gJ(r),"booking_number"),o,J.h(t.gJ(r),"reference"))),r,q,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$a_s,v)}},D,E,F
J=c[1]
A=c[0]
B=c[2]
G=c[233]
H=c[407]
I=c[219]
K=c[206]
L=c[148]
M=c[406]
C=a.updateHolder(c[71],C)
D=c[405]
E=c[132]
F=c[190]
C.axp.prototype={}
C.a0O.prototype={}
C.BX.prototype={
P(){return new C.aEi(new A.aL(B.at,$.ab()))}}
C.aEi.prototype={
m(){var w=this.d
w.a0$=$.ab()
w.X$=0
this.a9()},
t(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a.r,e=f.a,d=f.b,a0=d!=null,a1=!a0||new A.aa(Date.now(),0,!1).f3(d),a2=f.c,a3=!a2,a4=!a3||h.a.e,a5=!h.a.e,a6=a5&&f.d&&e>0,a7=a5&&f.f&&!a1&&e>0,a8=!a4,a9=a8&&a5&&!a1&&e>0&&!a6&&!a7
a5=f.e
if(a5===B.l.hi(a5))w=B.l.a7(a5,0)
else{v=B.l.a7(a5,1)
w=A.aZ(v,".",",")}u=a6?B.l.aL(e*a5)/100:0
if(a6)t=e-u
else t=a9?0:e
if(a2){s="J\xe1 est\xe1 pago"
r="Passaram 48 h desde o pagamento: esta reserva j\xe1 n\xe3o pode ser cancelada e o valor n\xe3o \xe9 devolvido. Se precisarem de mudar alguma coisa, falem na conversa."}else{a5=h.a
if(a5.e)if(a4){s="J\xe1 n\xe3o podes cancelar"
r="Depois de aceitares, a reserva s\xf3 pode ser cancelada pelo organizador. Podes propor outro dia ou pedir uma altera\xe7\xe3o."}else{r=e>0&&a0?"O sinal ainda est\xe1 cativo (at\xe9 "+C.dfz(d)+"). Se cancelares, o cliente recebe os "+A.aH(e,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
s="O cliente recebe tudo de volta"}else if(a6){s="Recebes "+A.aH(t,!0)+" de volta"
r="Pagaste h\xe1 mais de 48 h. Podes cancelar, mas a taxa de servi\xe7o n\xe3o \xe9 devolvida e "+w+" % do valor fica para "+h.a.f+" pelo cancelamento."}else if(a7){r="Cancelas dentro do prazo de "+a5.f+": recebes os "+A.aH(e,!0)+" de volta. A taxa de servi\xe7o n\xe3o \xe9 devolvida."
s="Ainda recebes o valor de volta"}else if(a9){s="Perdes o sinal de "+A.aH(e,!0)
r="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+h.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(e>0&&a0){r="Pagaste h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.dfz(d)+", recebes os "+A.aH(e,!0)+" de volta."
s="Ainda recebes tudo de volta"}else{r="Se cancelares, "+a5.f+" \xe9 avisado e a reserva fica sem efeito."
s="Ainda n\xe3o pagaste nada"}}q=!a8||a9?B.i0:B.eu
if(a4)p="Se n\xe3o conseguires mesmo fazer o evento, fala com a equipa \xc0 Nossa!."
else{d=h.a
if(d.e)p="O cliente \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
else{d=e>0&&a1&&a0?"Depois dessa hora, o sinal deixa de ser devolvido. Esta a\xe7\xe3o n\xe3o pode ser desfeita.":d.f+" \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
p=d}}d=A.a([],x.L)
a0=e>0
if(a0){if(!a3||a6||a7)a5="Pago"
else a5=h.a.e?"Sinal pago pelo cliente":"Sinal pago"
d.push(new A.V(a5,A.aH(e,!0)))}if(a6)d.push(new A.V("Para "+h.a.f+" ("+w+" %)","\u2212"+A.aH(u,!0)))
if(h.a.e&&a0)d.push(new A.V("Devolvido ao cliente",A.aH(e,!0)))
a5=h.a
if(!a5.e){v=a5.w
v=(v==null?0:v)>0}else v=!1
if(v){a5=a5.w
a5.toString
d.push(new A.V("Resto ("+A.aH(a5,!0)+")","J\xe1 n\xe3o pagas"))}a5=A.aR(b0,g,x.l).w
v=h.a
o=x.p
v=A.K(A.a([A.a0(A.w(A.a([A.i(v.c,g,g,g,g,B.b6,g,g),B.aK,A.i(v.d,g,g,g,g,B.L,g,g)],o),B.G,B.h,B.k),1),B.af,B.a9],o),B.u,B.h,B.k,0,g)
n=A.a([A.qg(A.K(A.a([A.y(g,g,B.r,g,g,new A.S(A.wt(q),g,g,g,g,g,B.aq),g,8,B.ea,g,g,g,8),B.af,A.a0(A.w(A.a([A.i(s,g,g,g,g,B.a5,g,g),B.aK,A.i(r,g,g,g,g,B.bP,g,g)],o),B.G,B.h,B.k),1)],o),B.G,B.h,B.k,0,g),B.t,B.fE,16,q)],o)
m=h.a
if(m.e)m=m.y!=null||m.z!=null
else m=!1
if(m){m=A.a5(22)
l=A.a([],o)
if(h.a.y!=null)l.push(new C.ad6("Propor outro dia","O sinal fica para o dia novo",new C.bNv(h,b0),g))
k=h.a
if(k.y!=null&&k.z!=null)l.push(B.lE)
if(h.a.z!=null)l.push(new C.ad6("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bNw(h,b0),g))
B.e.n(n,A.a([B.a_,D.cdp,B.M,A.y(g,A.w(l,B.u,B.h,B.k),B.r,g,g,new A.S(B.al,g,g,m,g,g,B.z),g,g,g,B.cJ,g,g,g)],o))}if(d.length!==0&&a8){m=A.a5(22)
l=A.a([],o)
for(j=0;k=d.length,j<k;++j){k=j===k-1?g:B.fX
i=d[j]
l.push(A.y(g,A.K(A.a([new A.bE(1,B.an,A.i(i.a,g,g,g,g,B.L,g,g),g),A.i(i.b,g,g,g,g,B.bF,g,g)],o),B.u,B.h,B.k,0,g),B.r,g,g,new A.S(g,g,k,g,g,g,B.z),g,48,g,g,g,g,g))}d=A.a([B.a_,D.ccL,B.M,A.y(g,A.w(l,B.u,B.h,B.k),B.r,g,g,new A.S(B.al,g,g,m,g,g,B.z),g,g,g,B.cJ,g,g,g)],o)
if(!h.a.e&&a0&&a3)B.e.n(d,A.a([B.M,A.K(A.a([D.azv,A.i(A.aH(t,!0),g,g,g,g,B.ca,g,g)],o),B.eO,B.h,B.k,0,B.aP)],o))
B.e.n(n,d)}if(a8){d=h.a
a0=d.e
a3=A.i(a0?"PORQU\xca":"PORQU\xca (SE QUISERES)",g,g,g,g,B.aH,g,g)
a8=A.a5(26)
m=A.aY(B.y,1.5)
B.e.n(n,A.a([B.a_,a3,B.M,A.y(B.bj,A.cz(g,B.ab,!1,g,!0,B.x,g,A.cA(),h.d,g,g,g,g,g,2,A.j5(g,B.aL,g,g,g,g,g,g,!0,B.aL,g,g,g,g,g,g,!1,g,g,g,g,B.aL,g,g,g,g,g,g,g,g,B.l9,a0?"Diz ao cliente porque cancelas":"Diz a "+d.f+" o que mudou",g,g,g,g,!0,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g),B.a1,!0,g,!0,g,!1,g,B.aE,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,B.ap,g,g,g,g,g,g,g,g,g,g,g,B.e2,!0,B.az,g,B.b7,g,g,g,g),B.r,g,g,new A.S(B.t,g,m,a8,g,g,B.z),g,52,g,B.ff,g,g,g)],o))}n.push(B.a_)
n.push(A.i(p,g,g,g,g,B.bP,g,g))
d=A.e_(A.w(n,B.E,B.h,B.k),B.x,g,B.dY,g,B.av)
if(a4)a0="Falar com a equipa"
else a0=a9?"Cancelar e perder o sinal":"Cancelar reserva"
a0=A.a0(new C.agg(a0,!0,a4?new C.bNx(h,b0):new C.bNy(h,b0),g),1)
a3=a4?"OK":"Manter reserva"
return A.bF(!0,new A.Q(new A.Z(0,0,0,a5.f.d),A.w(A.a([new A.Q(K.kE,v,g),new A.d0(1,B.b4,d,g),new A.Q(I.nz,A.K(A.a([a0,B.ad,A.a0(new C.agg(a3,!1,new C.bNz(b0),g),1)],o),B.u,B.h,B.k,0,g),g)],o),B.E,B.h,B.I),g),g,B.Y,!1)}}
C.ad6.prototype={
t(d){var w=null,v=x.p
return A.fo(!1,w,!0,new A.dX(G.tM,A.K(A.a([A.a0(A.w(A.a([A.i(this.c,w,w,w,w,B.a5,w,w),A.i(this.d,w,w,w,w,B.L,w,w)],v),B.G,B.h,B.I),1),B.vB],v),B.u,B.h,B.k,0,w),w),w,!0,w,w,w,w,w,w,w,w,this.e,w,w,w,w,w,w,w)}}
C.agg.prototype={
t(d){var w,v=null,u=this.e,t=this.c
if(this.d){w=A.hl(v,v,B.t,v,v,v,v,v,v,B.y,v,v,B.i9,v,B.ae,B.b9,v,v,B.d9,v)
w=new A.an(A.hw(A.i(t,2,v,v,v,v,B.a4,v),u,w),v)
u=w}else{w=A.cc(B.a2,v,v,B.t,v,B.i9,B.ae,v,v,B.d9)
w=new A.an(A.bC(A.i(t,2,v,v,v,v,B.a4,v),u,w),v)
u=w}return A.aB(u,52,v)}}
C.Ot.prototype={
gNQ(d){var w=this.b
return J.o(w==null?null:J.h(w,"status"),"open")}}
C.aq1.prototype={
b8(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.G($.d1V().$1(r.e),x.v),k=l.gv(l)
if(k==null)return B.a9
w=k.b
if(k.gNQ(0)){l=D.a0K.h(0,w==null?q:J.h(w,"reason"))
return r.a11("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",B.h0,D.aBZ,"Em disputa")}l=w!=null
v=!1
if(l)if(J.o(J.h(w,"status"),p))v=!(!k.gNQ(0)&&D.a7y.u(0,k.a))
if(v){l=$.ay
v=J.a6(w)
u=D.a0M.h(0,v.h(w,o))
if(u==null)u=n
v=A.x(v.h(w,m))
return r.a11(v==null?"":v,l,B.hJ,u)}if(!(!k.gNQ(0)&&D.a7y.u(0,k.a)))return B.a9
v=x.p
u=A.a([],v)
if(l&&J.o(J.h(w,"status"),p)){l=$.ay
t=J.a6(w)
s=D.a0M.h(0,t.h(w,o))
if(s==null)s=n
t=A.x(t.h(w,m))
B.e.n(u,A.a([r.a11(t==null?"":t,l,B.hJ,s),B.ac],v))}u.push(new A.an(A.Nw(D.aCF,D.cbi,new C.b33(r,d,e),A.jQ(q,q,q,q,q,q,q,q,q,B.Z,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.w(u,B.E,B.h,B.k)},
a11(d,e,f,g){var w=null,v=A.lw(22),u=A.b_(f,e,w,w,22),t=x.p,s=A.a([A.i(g,w,w,w,w,A.aM(w,w,e,w,w,w,w,w,w,w,w,14,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)B.e.n(s,A.a([B.aw,A.i(d,w,w,w,w,F.zg,w,w)],t))
return A.y(w,A.K(A.a([u,B.ah,A.a0(A.w(s,B.G,B.h,B.k),1)],t),B.G,B.h,B.k,0,w),B.r,w,w,v,w,w,w,B.br,w,w,w)}}
C.Pb.prototype={
P(){return new C.afx(new A.aL(B.at,$.ab()))}}
C.afx.prototype={
m(){var w=this.e
w.a0$=$.ab()
w.X$=0
this.a9()},
QZ(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$QZ=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(B.f.B(m.a.a).length<10){r.p(new C.ccY(r))
w=1
break}r.p(new C.ccZ(r))
t=4
p=$.P().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.aE("open_dispute",A.R(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",B.f.B(m.a.a)],x.N,o),o),$async$QZ)
case 7:m=r.c
if(m!=null)A.ao(m,!1).ap(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.a9(l)
if(m instanceof A.cQ){q=m
r.p(new C.cd_(r,q))}else r.p(new C.cd0(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$QZ,v)},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.d5(D.a0K,n,n)
m.K(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.ep(m,A.u(m).i("ep<1,2>")).gW(0);v.q();){u=v.d
t=A.i(u.b,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.ay
q=s?B.t:B.y
w.push(A.rT(o,t,new A.O(!0,q,o,o,o,o,o,B.bk,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new C.cd2(p,u),o,s,r,!1,o))}w=A.a([D.che,B.aD,D.cen,B.a_,A.es(B.bl,w,B.r,B.bs,8,8),B.aC,A.cz(o,B.ab,!1,o,!0,B.x,o,A.cA(),p.e,o,o,o,o,o,2,B.Pz,B.a1,!0,o,!0,o,!1,o,B.aE,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ap,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.az,o,B.b7,o,o,o,o)],n)
v=p.r
if(v!=null)B.e.n(w,A.a([B.M,A.i(v,o,o,o,o,D.c4w,o,o)],n))
w.push(B.a_)
n=p.f?o:p.gaXt()
v=A.cc(B.a2,o,o,o,B.eF,o,B.ae,o,o,o)
w.push(new A.an(A.bC(A.i(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o),n,v),o))
return A.e_(A.w(w,B.E,B.h,B.I),B.x,o,B.Ny,o,B.av)}}
var z=a.updateTypes(["D<Ot?>(at,c)","Pb(M)","D<~>()"])
C.bNv.prototype={
$0(){A.ao(this.b,!1).bu()
this.a.a.y.$0()},
$S:0}
C.bNw.prototype={
$0(){A.ao(this.b,!1).bu()
this.a.a.z.$0()},
$S:0}
C.bNx.prototype={
$0(){A.ao(this.b,!1).bu()
this.a.a.x.$0()},
$S:0}
C.bNy.prototype={
$0(){return A.ao(this.b,!1).ap(B.f.B(this.a.d.a.a))},
$S:0}
C.bNz.prototype={
$0(){return A.ao(this.a,!1).bu()},
$S:0}
C.cEL.prototype={
$2(d,e){return this.aEJ(d,e)},
aEJ(d,e){var w=0,v=A.n(x.q),u,t=2,s=[],r,q,p,o,n,m
var $async$$2=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=$.P().b
p===$&&A.b()
w=7
return A.d(p.S("bookings").aj(0,"status, disputes(id, status, reason, resolution, refund_amount, admin_note, created_at)").V("id",e).c7(),$async$$2)
case 7:r=g
if(r==null){u=null
w=1
break}p=x.g.a(J.h(r,"disputes"))
if(p==null)p=B.ai
o=J.bd(p,x.P)
o.cj(0,new C.cEK())
q=o
o=A.X(J.h(r,"status"))
p=J.aS(q)===0?null:J.fH(q)
u=new C.Ot(o,p)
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
C.cEK.prototype={
$2(d,e){var w="created_at"
return B.f.by(A.X(J.h(e,w)),A.X(J.h(d,w)))},
$S:496}
C.cEM.prototype={
$2(d,e){return null},
$S:1486}
C.b33.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bO(null,new C.b32(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.ak($.d1V().$1(t.e))
return A.l(null,v)}})
return A.m($async$$0,v)},
$S:1}
C.b32.prototype={
$1(d){var w=this.a
return new C.Pb(w.e,w.f,null)},
$S:z+1}
C.ccY.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
C.ccZ.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
C.cd_.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
C.cd0.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
C.cd2.prototype={
$1(d){var w=this.a
return w.p(new C.cd1(w,this.b))},
$S:10}
C.cd1.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(C.afx.prototype,"gaXt","QZ",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.N,[C.axp,C.a0O,C.Ot])
w(A.I,[C.BX,C.Pb])
w(A.a2,[C.aEi,C.afx])
w(A.bS,[C.bNv,C.bNw,C.bNx,C.bNy,C.bNz,C.b33,C.ccY,C.ccZ,C.cd_,C.cd0,C.cd1])
w(A.G,[C.ad6,C.agg])
w(A.cI,[C.cEL,C.cEK,C.cEM])
v(C.aq1,A.eT)
w(A.bx,[C.b32,C.cd2])})()
A.bG(b.typeUniverse,JSON.parse('{"BX":{"I":[],"e":[],"f":[]},"aEi":{"a2":["BX"]},"ad6":{"G":[],"e":[],"f":[]},"agg":{"G":[],"e":[],"f":[]},"Pb":{"I":[],"e":[],"f":[]},"aq1":{"I":[],"e":[],"f":[]},"afx":{"a2":["Pb"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.C
return{v:w("ax<Ot?>"),D:w("a0O"),w:w("c8<c,c>"),L:w("r<+(c,c)>"),p:w("r<e>"),j:w("t<@>"),P:w("a4<c,@>"),f:w("a4<@,@>"),l:w("dQ"),R:w("axp"),e:w("lR"),N:w("c"),y:w("B"),z:w("@"),g:w("t<@>?"),Y:w("a4<@,@>?"),q:w("Ot?"),H:w("~")}})();(function constants(){D.cdA=new A.F("Recebes de volta",null,B.L,null,null,null,null,null,null,null)
D.azv=new A.bE(1,B.an,D.cdA,null)
D.aBZ=new A.b3(57450,"HeroiconsSolid",null,!1)
D.aCF=new A.b2(M.vp,18,null,null,null,null)
D.bHJ={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a0K=new A.c8(D.bHJ,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bHC={refund_full:0,refund_partial:1,partner_favor:2}
D.a0M=new A.c8(D.bHC,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bHO={confirmed:0,completed:1,payment_overdue:2}
D.a7y=new A.eg(D.bHO,3,A.C("eg<c>"))
D.c4w=new A.O(!0,B.h0,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbi=new A.F("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.ccL=new A.F("AS CONTAS",null,B.aH,null,null,null,null,null,null,null)
D.cdp=new A.F("O QUE PODES FAZER",null,B.aH,null,null,null,null,null,null,null)
D.cen=new A.F("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.zg,null,null,null,null,null,null,null)
D.che=new A.F("Abrir disputa",null,B.t4,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"dWJ","d1V",()=>B.bw.MR(0,new C.cEL(),new C.cEM(),x.q,x.N))})()};
(a=>{a["rDBdv0+o33ncUiLMhFygdyQysYE="]=a.current})($__dart_deferred_initializers__);