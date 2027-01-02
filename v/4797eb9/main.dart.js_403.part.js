((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,L,M,C={
aV2(d){return C.dJB(d)},
dJB(a4){var w=0,v=A.n(x.R),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$aV2=A.j(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0=30
a1=48
t=4
i=$.P().b
i===$&&A.b()
w=7
return A.d(i.R("platform_settings").cs(0).V("id",1).e7(0),$async$aV2)
case 7:r=a6
i=A.aB(J.h(r,"cancellation_penalty_days"))
h=i==null?null:B.k.F(i)
a0=h==null?30:h
i=A.aB(J.h(r,"deposit_refund_window_hours"))
g=i==null?null:B.k.F(i)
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
return A.d(i.R("bookings").aj(0,"proposals(deposit_refundable), payments(type, status, paid_at, updated_at)").V("id",a4).c7(),$async$aV2)
case 12:n=a6
i=n
m=i==null?null:J.h(i,"proposals")
if(x.j.b(m))e=J.dE(m)?null:J.fF(m)
else e=m
l=e
i=x.Y.a(l)
i=A.dT(i==null?null:J.h(i,"deposit_refundable"))
q=i!==!1
i=n
i=i==null?null:J.h(i,"payments")
x.g.a(i)
i=J.al(i==null?B.ah:i)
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
case 11:u=new C.axf(p,a1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aV2,v)},
axf:function axf(d,e){this.b=d
this.e=e},
a_e(d,e){return C.dL3(d,e)},
dL3(d,a0){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a_e=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
p=$.P()
o=p.b
o===$&&A.b()
n=x.N
m=x.z
w=7
return A.d(o.aE("booking_cancel_state",A.S(["p_booking_id",d],n,m),m),$async$a_e)
case 7:r=a2
q=!1
t=9
e=J
w=12
return A.d(p.b.aE("booking_cancel_locked",A.S(["p_booking_id",d],n,m),m),$async$a_e)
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
case 11:if(x.f.b(r)){p=A.aB(J.h(r,"paid"))
if(p==null)p=0
o=J.h(r,"held_until")
o=A.cM(A.p(o==null?"":o))
o=o==null?null:o.cW()
n=q
m=J.o(J.h(r,"partial"),!0)
k=A.aB(J.h(r,"partner_keep_pct"))
if(k==null)k=0
j=J.o(J.h(r,"free_refund"),!0)
u=new C.a0K(p,o,n,m,k,j)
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
return A.d(C.aV2(d),$async$a_e)
case 13:i=a2
h=i.b
p=h==null
if(p)o=0
else o=a0==null?0:a0
u=new C.a0K(o,p?null:h.cW().dK(A.e9(0,i.e,0,0,0,0).a),!1,!1,0,!1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$a_e,v)},
df_(d){return H.Wt[A.eb(d)-1]+" "+A.aw(d)+" "+B.b8[A.ao(d)-1]+" \xe0s "+B.f.aP(B.j.k(A.hJ(d)),2,"0")+":"+B.f.aP(B.j.k(A.hv(d)),2,"0")},
db6(d,e,f,g,h,i,j,k,l){return new C.BW(k,j,g,l,i,h,f,e,d,null)},
a0K:function a0K(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
BW:function BW(d,e,f,g,h,i,j,k,l,m){var _=this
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
aE5:function aE5(d){this.d=d
this.c=this.a=null},
bNo:function bNo(d,e){this.a=d
this.b=e},
bNp:function bNp(d,e){this.a=d
this.b=e},
bNq:function bNq(d,e){this.a=d
this.b=e},
bNr:function bNr(d,e){this.a=d
this.b=e},
bNs:function bNs(d){this.a=d},
ad2:function ad2(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ag9:function ag9(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
d4f(d,e){return new C.apT(d,e,null)},
Ot:function Ot(d,e){this.a=d
this.b=e},
cE5:function cE5(){},
cE4:function cE4(){},
cE6:function cE6(){},
apT:function apT(d,e,f){this.e=d
this.f=e
this.a=f},
b2R:function b2R(d,e,f){this.a=d
this.b=e
this.c=f},
b2Q:function b2Q(d){this.a=d},
Pb:function Pb(d,e,f){this.c=d
this.d=e
this.a=f},
afr:function afr(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
ccu:function ccu(d){this.a=d},
ccv:function ccv(d){this.a=d},
ccw:function ccw(d,e){this.a=d
this.b=e},
ccx:function ccx(d){this.a=d},
ccz:function ccz(d,e){this.a=d
this.b=e},
ccy:function ccy(d,e){this.a=d
this.b=e},
a_n(d,e){var w=0,v=A.n(x.e),u,t,s,r,q,p,o
var $async$a_n=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.al0(),$async$a_n)
case 3:t=$.P()
s=t.b
s===$&&A.b()
w=4
return A.d(s.R("bookings").aj(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").V("id",d),$async$a_n)
case 4:r=g
w=5
return A.d(t.b.R("payments").aj(0,"booking_id, type, status, amount, paid_at, due_at, provider").V("booking_id",d).tv(0,"created_at"),$async$a_n)
case 5:q=g
t=J.a6(r)
if(t.gY(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.h(t.gJ(r),"partner_profiles"))
s=s==null?null:J.h(s,"business_name")
s=J.cu(s==null?"Parceiro":s)
p=s}else{s=E.cDP(s.a(J.h(t.gJ(r),"events")))
p=s}}if(t.gY(r))o=""
else{s=x.Y.a(J.h(t.gJ(r),"partner_profiles"))
s=s==null?null:J.h(s,"business_name")
o=J.cu(s==null?"":s)}u=E.cZC(p,"Reserva "+(t.gY(r)?"":L.cHs(J.h(t.gJ(r),"booking_number"),o,J.h(t.gJ(r),"reference"))),r,q,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$a_n,v)}},D,E,F
J=c[1]
A=c[0]
B=c[2]
G=c[231]
H=c[408]
I=c[217]
K=c[204]
L=c[147]
M=c[407]
C=a.updateHolder(c[71],C)
D=c[406]
E=c[131]
F=c[188]
C.axf.prototype={}
C.a0K.prototype={}
C.BW.prototype={
P(){return new C.aE5(new A.aL(B.as,$.ac()))}}
C.aE5.prototype={
m(){var w=this.d
w.a0$=$.ac()
w.X$=0
this.a9()},
t(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a.r,e=f.a,d=f.b,a0=d!=null,a1=!a0||new A.aa(Date.now(),0,!1).f3(d),a2=f.c,a3=!a2,a4=!a3||h.a.e,a5=!h.a.e,a6=a5&&f.d&&e>0,a7=a5&&f.f&&!a1&&e>0,a8=!a4,a9=a8&&a5&&!a1&&e>0&&!a6&&!a7
a5=f.e
if(a5===B.k.hi(a5))w=B.k.a7(a5,0)
else{v=B.k.a7(a5,1)
w=A.aZ(v,".",",")}u=a6?B.k.aK(e*a5)/100:0
if(a6)t=e-u
else t=a9?0:e
if(a2){s="J\xe1 est\xe1 pago"
r="Passaram 48 h desde o pagamento: esta reserva j\xe1 n\xe3o pode ser cancelada e o valor n\xe3o \xe9 devolvido. Se precisarem de mudar alguma coisa, falem na conversa."}else{a5=h.a
if(a5.e)if(a4){s="J\xe1 n\xe3o podes cancelar"
r="Depois de aceitares, a reserva s\xf3 pode ser cancelada pelo organizador. Podes propor outro dia ou pedir uma altera\xe7\xe3o."}else{r=e>0&&a0?"O sinal ainda est\xe1 cativo (at\xe9 "+C.df_(d)+"). Se cancelares, o cliente recebe os "+A.aH(e,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
s="O cliente recebe tudo de volta"}else if(a6){s="Recebes "+A.aH(t,!0)+" de volta"
r="Pagaste h\xe1 mais de 48 h. Podes cancelar, mas a taxa de servi\xe7o n\xe3o \xe9 devolvida e "+w+" % do valor fica para "+h.a.f+" pelo cancelamento."}else if(a7){r="Cancelas dentro do prazo de "+a5.f+": recebes os "+A.aH(e,!0)+" de volta. A taxa de servi\xe7o n\xe3o \xe9 devolvida."
s="Ainda recebes o valor de volta"}else if(a9){s="Perdes o sinal de "+A.aH(e,!0)
r="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+h.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(e>0&&a0){r="Pagaste h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.df_(d)+", recebes os "+A.aH(e,!0)+" de volta."
s="Ainda recebes tudo de volta"}else{r="Se cancelares, "+a5.f+" \xe9 avisado e a reserva fica sem efeito."
s="Ainda n\xe3o pagaste nada"}}q=!a8||a9?B.fs:B.et
if(a4)p="Se n\xe3o conseguires mesmo fazer o evento, fala com a equipa \xc0 Nossa!."
else{d=h.a
if(d.e)p="O cliente \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
else{d=e>0&&a1&&a0?"Depois dessa hora, o sinal deixa de ser devolvido. Esta a\xe7\xe3o n\xe3o pode ser desfeita.":d.f+" \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
p=d}}d=A.a([],x.L)
a0=e>0
if(a0){if(!a3||a6||a7)a5="Pago"
else a5=h.a.e?"Sinal pago pelo cliente":"Sinal pago"
d.push(new A.W(a5,A.aH(e,!0)))}if(a6)d.push(new A.W("Para "+h.a.f+" ("+w+" %)","\u2212"+A.aH(u,!0)))
if(h.a.e&&a0)d.push(new A.W("Devolvido ao cliente",A.aH(e,!0)))
a5=h.a
if(!a5.e){v=a5.w
v=(v==null?0:v)>0}else v=!1
if(v){a5=a5.w
a5.toString
d.push(new A.W("Resto ("+A.aH(a5,!0)+")","J\xe1 n\xe3o pagas"))}a5=A.aS(b0,g,x.l).w
v=h.a
o=x.p
v=A.K(A.a([A.a1(A.x(A.a([A.i(v.c,g,g,g,g,B.ba,g,g),B.aO,A.i(v.d,g,g,g,g,B.L,g,g)],o),B.G,B.h,B.l),1),B.ae,B.a9],o),B.u,B.h,B.l,0,g)
n=A.a([A.ob(A.K(A.a([A.y(g,g,B.r,g,g,new A.R(A.HT(q),g,g,g,g,g,B.aq),g,8,B.e9,g,g,g,8),B.ae,A.a1(A.x(A.a([A.i(s,g,g,g,g,B.a5,g,g),B.aO,A.i(r,g,g,g,g,B.bQ,g,g)],o),B.G,B.h,B.l),1)],o),B.G,B.h,B.l,0,g),B.t,B.eS,16,q)],o)
m=h.a
if(m.e)m=m.y!=null||m.z!=null
else m=!1
if(m){m=A.a5(22)
l=A.a([],o)
if(h.a.y!=null)l.push(new C.ad2("Propor outro dia","O sinal fica para o dia novo",new C.bNo(h,b0),g))
k=h.a
if(k.y!=null&&k.z!=null)l.push(B.lA)
if(h.a.z!=null)l.push(new C.ad2("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bNp(h,b0),g))
B.e.n(n,A.a([B.a0,D.ccT,B.M,A.y(g,A.x(l,B.u,B.h,B.l),B.r,g,g,new A.R(B.am,g,g,m,g,g,B.z),g,g,g,B.cJ,g,g,g)],o))}if(d.length!==0&&a8){m=A.a5(22)
l=A.a([],o)
for(j=0;k=d.length,j<k;++j){k=j===k-1?g:B.fV
i=d[j]
l.push(A.y(g,A.K(A.a([new A.bH(1,B.ap,A.i(i.a,g,g,g,g,B.L,g,g),g),A.i(i.b,g,g,g,g,B.by,g,g)],o),B.u,B.h,B.l,0,g),B.r,g,g,new A.R(g,g,k,g,g,g,B.z),g,48,g,g,g,g,g))}d=A.a([B.a0,D.cce,B.M,A.y(g,A.x(l,B.u,B.h,B.l),B.r,g,g,new A.R(B.am,g,g,m,g,g,B.z),g,g,g,B.cJ,g,g,g)],o)
if(!h.a.e&&a0&&a3)B.e.n(d,A.a([B.M,A.K(A.a([D.azc,A.i(A.aH(t,!0),g,g,g,g,B.ca,g,g)],o),B.ey,B.h,B.l,0,B.aL)],o))
B.e.n(n,d)}if(a8){d=h.a
a0=d.e
a3=A.i(a0?"PORQU\xca":"PORQU\xca (SE QUISERES)",g,g,g,g,B.aH,g,g)
a8=A.a5(26)
m=A.aV(B.y,1.5)
B.e.n(n,A.a([B.a0,a3,B.M,A.y(B.bk,A.cz(g,B.aa,!1,g,!0,B.x,g,A.cE(),h.d,g,g,g,g,g,2,A.j4(g,B.aP,g,g,g,g,g,g,!0,B.aP,g,g,g,g,g,g,!1,g,g,g,g,B.aP,g,g,g,g,g,g,g,g,B.l5,a0?"Diz ao cliente porque cancelas":"Diz a "+d.f+" o que mudou",g,g,g,g,!0,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g),B.a1,!0,g,!0,g,!1,g,B.aD,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,B.ao,g,g,g,g,g,g,g,g,g,g,g,B.ee,!0,B.aA,g,B.b6,g,g,g,g),B.r,g,g,new A.R(B.t,g,m,a8,g,g,B.z),g,52,g,B.fd,g,g,g)],o))}n.push(B.a0)
n.push(A.i(p,g,g,g,g,B.bQ,g,g))
d=A.e_(A.x(n,B.E,B.h,B.l),B.x,g,B.dZ,g,B.av)
if(a4)a0="Falar com a equipa"
else a0=a9?"Cancelar e perder o sinal":"Cancelar reserva"
a0=A.a1(new C.ag9(a0,!0,a4?new C.bNq(h,b0):new C.bNr(h,b0),g),1)
a3=a4?"OK":"Manter reserva"
return A.bE(!0,new A.Q(new A.a_(0,0,0,a5.f.d),A.x(A.a([new A.Q(K.kD,v,g),new A.d_(1,B.b4,d,g),new A.Q(I.ny,A.K(A.a([a0,B.ab,A.a1(new C.ag9(a3,!1,new C.bNs(b0),g),1)],o),B.u,B.h,B.l,0,g),g)],o),B.E,B.h,B.J),g),g,B.Z,!1)}}
C.ad2.prototype={
t(d){var w=null,v=x.p
return A.fp(!1,w,!0,new A.dX(G.B7,A.K(A.a([A.a1(A.x(A.a([A.i(this.c,w,w,w,w,B.a5,w,w),A.i(this.d,w,w,w,w,B.L,w,w)],v),B.G,B.h,B.J),1),B.vA],v),B.u,B.h,B.l,0,w),w),w,!0,w,w,w,w,w,w,w,w,this.e,w,w,w,w,w,w,w)}}
C.ag9.prototype={
t(d){var w,v=null,u=this.e,t=this.c
if(this.d){w=A.hh(v,v,B.t,v,v,v,v,v,v,B.y,v,v,B.i6,v,B.ad,B.bi,v,v,B.d8,v)
w=new A.an(A.hs(A.i(t,2,v,v,v,v,B.a4,v),u,w),v)
u=w}else{w=A.cb(B.a3,v,v,B.t,v,B.i6,B.ad,v,v,B.d8)
w=new A.an(A.bC(A.i(t,2,v,v,v,v,B.a4,v),u,w),v)
u=w}return A.aG(u,52,v)}}
C.Ot.prototype={
gNO(d){var w=this.b
return J.o(w==null?null:J.h(w,"status"),"open")}}
C.apT.prototype={
b7(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.G($.d1l().$1(r.e),x.v),k=l.gv(l)
if(k==null)return B.a9
w=k.b
if(k.gNO(0)){l=D.a0C.h(0,w==null?q:J.h(w,"reason"))
return r.a0U("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",B.fZ,D.aBG,"Em disputa")}l=w!=null
v=!1
if(l)if(J.o(J.h(w,"status"),p))v=!(!k.gNO(0)&&D.a7q.u(0,k.a))
if(v){l=$.ay
v=J.a6(w)
u=D.a0E.h(0,v.h(w,o))
if(u==null)u=n
v=A.w(v.h(w,m))
return r.a0U(v==null?"":v,l,B.hE,u)}if(!(!k.gNO(0)&&D.a7q.u(0,k.a)))return B.a9
v=x.p
u=A.a([],v)
if(l&&J.o(J.h(w,"status"),p)){l=$.ay
t=J.a6(w)
s=D.a0E.h(0,t.h(w,o))
if(s==null)s=n
t=A.w(t.h(w,m))
B.e.n(u,A.a([r.a0U(t==null?"":t,l,B.hE,s),B.ac],v))}u.push(new A.an(A.Nx(D.aCn,D.caN,new C.b2R(r,d,e),A.jP(q,q,q,q,q,q,q,q,q,B.Y,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.x(u,B.E,B.h,B.l)},
a0U(d,e,f,g){var w=null,v=A.lv(22),u=A.b_(f,e,w,w,22),t=x.p,s=A.a([A.i(g,w,w,w,w,A.aM(w,w,e,w,w,w,w,w,w,w,w,14,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)B.e.n(s,A.a([B.aw,A.i(d,w,w,w,w,F.zf,w,w)],t))
return A.y(w,A.K(A.a([u,B.ai,A.a1(A.x(s,B.G,B.h,B.l),1)],t),B.G,B.h,B.l,0,w),B.r,w,w,v,w,w,w,B.bt,w,w,w)}}
C.Pb.prototype={
P(){return new C.afr(new A.aL(B.as,$.ac()))}}
C.afr.prototype={
m(){var w=this.e
w.a0$=$.ac()
w.X$=0
this.a9()},
QZ(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$QZ=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(B.f.B(m.a.a).length<10){r.p(new C.ccu(r))
w=1
break}r.p(new C.ccv(r))
t=4
p=$.P().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.aE("open_dispute",A.S(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",B.f.B(m.a.a)],x.N,o),o),$async$QZ)
case 7:m=r.c
if(m!=null)A.ap(m,!1).ap(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.a9(l)
if(m instanceof A.cQ){q=m
r.p(new C.ccw(r,q))}else r.p(new C.ccx(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$QZ,v)},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.d4(D.a0C,n,n)
m.K(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.eq(m,A.u(m).i("eq<1,2>")).gW(0);v.q();){u=v.d
t=A.i(u.b,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.ay
q=s?B.t:B.y
w.push(A.rO(o,t,new A.O(!0,q,o,o,o,o,o,B.bj,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new C.ccz(p,u),o,s,r,!1,o))}w=A.a([D.cgI,B.aC,D.cdS,B.a0,A.et(B.bl,w,B.r,B.br,8,8),B.aE,A.cz(o,B.aa,!1,o,!0,B.x,o,A.cE(),p.e,o,o,o,o,o,2,B.Ps,B.a1,!0,o,!0,o,!1,o,B.aD,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ao,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.aA,o,B.b6,o,o,o,o)],n)
v=p.r
if(v!=null)B.e.n(w,A.a([B.M,A.i(v,o,o,o,o,D.c46,o,o)],n))
w.push(B.a0)
n=p.f?o:p.gaXm()
v=A.cb(B.a3,o,o,o,B.eG,o,B.ad,o,o,o)
w.push(new A.an(A.bC(A.i(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o),n,v),o))
return A.e_(A.x(w,B.E,B.h,B.J),B.x,o,B.Nr,o,B.av)}}
var z=a.updateTypes(["D<Ot?>(at,c)","Pb(N)","D<~>()"])
C.bNo.prototype={
$0(){A.ap(this.b,!1).bz()
this.a.a.y.$0()},
$S:0}
C.bNp.prototype={
$0(){A.ap(this.b,!1).bz()
this.a.a.z.$0()},
$S:0}
C.bNq.prototype={
$0(){A.ap(this.b,!1).bz()
this.a.a.x.$0()},
$S:0}
C.bNr.prototype={
$0(){return A.ap(this.b,!1).ap(B.f.B(this.a.d.a.a))},
$S:0}
C.bNs.prototype={
$0(){return A.ap(this.a,!1).bz()},
$S:0}
C.cE5.prototype={
$2(d,e){return this.aEA(d,e)},
aEA(d,e){var w=0,v=A.n(x.q),u,t=2,s=[],r,q,p,o,n,m
var $async$$2=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=$.P().b
p===$&&A.b()
w=7
return A.d(p.R("bookings").aj(0,"status, disputes(id, status, reason, resolution, refund_amount, admin_note, created_at)").V("id",e).c7(),$async$$2)
case 7:r=g
if(r==null){u=null
w=1
break}p=x.g.a(J.h(r,"disputes"))
if(p==null)p=B.ah
o=J.bd(p,x.P)
o.cl(0,new C.cE4())
q=o
o=A.X(J.h(r,"status"))
p=J.aT(q)===0?null:J.fF(q)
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
C.cE4.prototype={
$2(d,e){var w="created_at"
return B.f.by(A.X(J.h(e,w)),A.X(J.h(d,w)))},
$S:497}
C.cE6.prototype={
$2(d,e){return null},
$S:1484}
C.b2R.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bP(null,new C.b2Q(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.ak($.d1l().$1(t.e))
return A.l(null,v)}})
return A.m($async$$0,v)},
$S:1}
C.b2Q.prototype={
$1(d){var w=this.a
return new C.Pb(w.e,w.f,null)},
$S:z+1}
C.ccu.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
C.ccv.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
C.ccw.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
C.ccx.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
C.ccz.prototype={
$1(d){var w=this.a
return w.p(new C.ccy(w,this.b))},
$S:10}
C.ccy.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(C.afr.prototype,"gaXm","QZ",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.M,[C.axf,C.a0K,C.Ot])
w(A.I,[C.BW,C.Pb])
w(A.a2,[C.aE5,C.afr])
w(A.bS,[C.bNo,C.bNp,C.bNq,C.bNr,C.bNs,C.b2R,C.ccu,C.ccv,C.ccw,C.ccx,C.ccy])
w(A.G,[C.ad2,C.ag9])
w(A.cJ,[C.cE5,C.cE4,C.cE6])
v(C.apT,A.eT)
w(A.bx,[C.b2Q,C.ccz])})()
A.bF(b.typeUniverse,JSON.parse('{"BW":{"I":[],"e":[],"f":[]},"aE5":{"a2":["BW"]},"ad2":{"G":[],"e":[],"f":[]},"ag9":{"G":[],"e":[],"f":[]},"Pb":{"I":[],"e":[],"f":[]},"apT":{"I":[],"e":[],"f":[]},"afr":{"a2":["Pb"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.C
return{v:w("ax<Ot?>"),D:w("a0K"),w:w("c8<c,c>"),L:w("r<+(c,c)>"),p:w("r<e>"),j:w("t<@>"),P:w("a4<c,@>"),f:w("a4<@,@>"),l:w("dS"),R:w("axf"),e:w("lQ"),N:w("c"),y:w("B"),z:w("@"),g:w("t<@>?"),Y:w("a4<@,@>?"),q:w("Ot?"),H:w("~")}})();(function constants(){D.cd4=new A.F("Recebes de volta",null,B.L,null,null,null,null,null,null,null)
D.azc=new A.bH(1,B.ap,D.cd4,null)
D.aBG=new A.b3(57450,"HeroiconsSolid",null,!1)
D.aCn=new A.b2(M.vo,18,null,null,null,null)
D.bHp={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a0C=new A.c8(D.bHp,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bHi={refund_full:0,refund_partial:1,partner_favor:2}
D.a0E=new A.c8(D.bHi,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bHu={confirmed:0,completed:1,payment_overdue:2}
D.a7q=new A.eh(D.bHu,3,A.C("eh<c>"))
D.c46=new A.O(!0,B.fZ,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.caN=new A.F("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.cce=new A.F("AS CONTAS",null,B.aH,null,null,null,null,null,null,null)
D.ccT=new A.F("O QUE PODES FAZER",null,B.aH,null,null,null,null,null,null,null)
D.cdS=new A.F("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.zf,null,null,null,null,null,null,null)
D.cgI=new A.F("Abrir disputa",null,B.t3,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"dW6","d1l",()=>B.bx.MP(0,new C.cE5(),new C.cE6(),x.q,x.N))})()};
(a=>{a["8dLLRrGaEbYTsD/kuDSoXV1DGo4="]=a.current})($__dart_deferred_initializers__);