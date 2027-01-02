((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,L,E,C={
aZz(d){return C.dYK(d)},
dYK(a4){var w=0,v=A.n(x.R),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$aZz=A.j(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0=30
a1=48
t=4
i=$.R().b
i===$&&A.b()
w=7
return A.d(i.S("platform_settings").cA(0).U("id",1).ew(0),$async$aZz)
case 7:r=a6
i=A.az(J.i(r,"cancellation_penalty_days"))
h=i==null?null:B.k.G(i)
a0=h==null?30:h
i=A.az(J.i(r,"deposit_refund_window_hours"))
g=i==null?null:B.k.G(i)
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
i=$.R().b
i===$&&A.b()
w=12
return A.d(i.S("bookings").am(0,"proposals(deposit_refundable), payments(type, status, paid_at, updated_at)").U("id",a4).cj(),$async$aZz)
case 12:n=a6
i=n
m=i==null?null:J.i(i,"proposals")
if(x.j.b(m))e=J.dN(m)?null:J.fj(m)
else e=m
l=e
i=x.Y.a(l)
i=A.dU(i==null?null:J.i(i,"deposit_refundable"))
q=i!==!1
i=n
i=i==null?null:J.i(i,"payments")
x.g.a(i)
i=J.ag(i==null?B.aj:i)
while(i.q()){k=i.gD(i)
if(!J.p(J.i(k,"status"),"paid"))continue
if(J.p(J.i(k,"type"),"deposit")){d=J.i(k,"paid_at")
if(d==null)d=J.i(k,"updated_at")
j=A.cU(A.a1(d==null?"":d))
if(j!=null)p=j}else o=!0}t=2
w=11
break
case 9:t=8
a3=s.pop()
w=11
break
case 8:w=2
break
case 11:u=new C.aB5(p,a1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aZz,v)},
aB5:function aB5(d,e){this.b=d
this.e=e},
a1g(d,e){return C.e_i(d,e)},
e_i(d,a0){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a1g=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
p=$.R()
o=p.b
o===$&&A.b()
n=x.N
m=x.z
w=7
return A.d(o.aH("booking_cancel_state",A.S(["p_booking_id",d],n,m),m),$async$a1g)
case 7:r=a2
q=!1
t=9
e=J
w=12
return A.d(p.b.aH("booking_cancel_locked",A.S(["p_booking_id",d],n,m),m),$async$a1g)
case 12:q=e.p(a2,!0)
t=4
w=11
break
case 9:t=8
g=s.pop()
w=11
break
case 8:w=4
break
case 11:if(x.f.b(r)){p=A.az(J.i(r,"paid"))
if(p==null)p=0
o=J.i(r,"held_until")
o=A.cU(A.o(o==null?"":o))
o=o==null?null:o.cW()
n=q
m=J.p(J.i(r,"partial"),!0)
k=A.az(J.i(r,"partner_keep_pct"))
if(k==null)k=0
j=J.p(J.i(r,"free_refund"),!0)
u=new C.a2Q(p,o,n,m,k,j)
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
return A.d(C.aZz(d),$async$a1g)
case 13:i=a2
h=i.b
p=h==null
if(p)o=0
else o=a0==null?0:a0
u=new C.a2Q(o,p?null:h.cW().dj(A.e2(0,i.e,0,0,0,0).a),!1,!1,0,!1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$a1g,v)},
dtc(d){return G.Yu[A.dp(d)-1]+" "+A.aw(d)+" "+B.aN[A.ai(d)-1]+" \xe0s "+B.f.aQ(B.l.k(A.fT(d)),2,"0")+":"+B.f.aQ(B.l.k(A.fO(d)),2,"0")},
dp4(d,e,f,g,h,i,j,k,l){return new C.D1(k,j,g,l,i,h,f,e,d,null)},
a2Q:function a2Q(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
D1:function D1(d,e,f,g,h,i,j,k,l,m){var _=this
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
aI0:function aI0(d){this.d=d
this.c=this.a=null},
bT1:function bT1(d,e){this.a=d
this.b=e},
bT2:function bT2(d,e){this.a=d
this.b=e},
bT3:function bT3(d,e){this.a=d
this.b=e},
bT4:function bT4(d,e){this.a=d
this.b=e},
bT5:function bT5(d){this.a=d},
afD:function afD(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ajb:function ajb(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dia(d,e){return new C.atp(d,e,null)},
PQ:function PQ(d,e){this.a=d
this.b=e},
cQt:function cQt(){},
cQs:function cQs(){},
cQu:function cQu(){},
atp:function atp(d,e,f){this.e=d
this.f=e
this.a=f},
b7G:function b7G(d,e,f){this.a=d
this.b=e
this.c=f},
b7F:function b7F(d){this.a=d},
QE:function QE(d,e,f){this.c=d
this.d=e
this.a=f},
aig:function aig(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
ckN:function ckN(d){this.a=d},
ckO:function ckO(d){this.a=d},
ckP:function ckP(d,e){this.a=d
this.b=e},
ckQ:function ckQ(d){this.a=d},
ckS:function ckS(d,e){this.a=d
this.b=e},
ckR:function ckR(d,e){this.a=d
this.b=e},
a1n(d,e){var w=0,v=A.n(x.e),u,t,s,r,q,p,o
var $async$a1n=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.aZc(),$async$a1n)
case 3:t=$.R()
s=t.b
s===$&&A.b()
w=4
return A.d(s.S("bookings").am(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").U("id",d),$async$a1n)
case 4:r=g
w=5
return A.d(t.b.S("payments").am(0,"booking_id, type, status, amount, paid_at, due_at, provider").U("booking_id",d).Cn(0,"created_at"),$async$a1n)
case 5:q=g
t=J.a7(r)
if(t.ga_(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.i(t.gI(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
s=J.cA(s==null?"Parceiro":s)
p=s}else{s=E.dcp(s.a(J.i(t.gI(r),"events")))
p=s}}if(t.ga_(r))o=""
else{s=x.Y.a(J.i(t.gI(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
o=J.cA(s==null?"":s)}u=E.dqH(p,"Reserva "+(t.ga_(r)?"":L.cTN(J.i(t.gI(r),"booking_number"),o,J.i(t.gI(r),"reference"))),r,q,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$a1n,v)}},D,F
J=c[1]
A=c[0]
B=c[2]
G=c[434]
H=c[225]
I=c[251]
K=c[433]
L=c[161]
E=c[139]
C=a.updateHolder(c[75],C)
D=c[432]
F=c[207]
C.aB5.prototype={}
C.a2Q.prototype={}
C.D1.prototype={
O(){return new C.aI0(new A.aK(B.at,$.ab()))}}
C.aI0.prototype={
m(){var w=this.d
w.a0$=$.ab()
w.X$=0
this.a8()},
t(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a.r,e=f.a,d=f.b,a0=d!=null,a1=!a0||new A.aa(Date.now(),0,!1).eW(d),a2=f.c,a3=!a2,a4=!a3||h.a.e,a5=!h.a.e,a6=a5&&f.d&&e>0,a7=a5&&f.f&&!a1&&e>0,a8=!a4,a9=a8&&a5&&!a1&&e>0&&!a6&&!a7
a5=f.e
if(a5===B.k.fB(a5))w=B.k.a5(a5,0)
else{v=B.k.a5(a5,1)
w=A.aO(v,".",",")}u=a6?B.k.aB(e*a5)/100:0
if(a6)t=e-u
else t=a9?0:e
if(a2){s="J\xe1 est\xe1 pago"
r="Passaram 48 h desde o pagamento: esta reserva j\xe1 n\xe3o pode ser cancelada e o valor n\xe3o \xe9 devolvido. Se precisarem de mudar alguma coisa, falem na conversa."}else{a5=h.a
if(a5.e)if(a4){s="J\xe1 n\xe3o podes cancelar"
r="Depois de aceitares, a reserva s\xf3 pode ser cancelada pelo organizador. Podes propor outro dia ou pedir uma altera\xe7\xe3o."}else{r=e>0&&a0?"O sinal ainda est\xe1 cativo (at\xe9 "+C.dtc(d)+"). Se cancelares, o cliente recebe os "+A.aD(e,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
s="O cliente recebe tudo de volta"}else if(a6){s="Recebes "+A.aD(t,!0)+" de volta"
r="Pagaste h\xe1 mais de 48 h. Podes cancelar, mas a taxa de servi\xe7o n\xe3o \xe9 devolvida e "+w+" % do valor fica para "+h.a.f+" pelo cancelamento."}else if(a7){r="Cancelas dentro do prazo de "+a5.f+": recebes os "+A.aD(e,!0)+" de volta. A taxa de servi\xe7o n\xe3o \xe9 devolvida."
s="Ainda recebes o valor de volta"}else if(a9){s="Perdes o sinal de "+A.aD(e,!0)
r="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+h.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(e>0&&a0){r="Pagaste h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.dtc(d)+", recebes os "+A.aD(e,!0)+" de volta."
s="Ainda recebes tudo de volta"}else{r="Se cancelares, "+a5.f+" \xe9 avisado e a reserva fica sem efeito."
s="Ainda n\xe3o pagaste nada"}}q=!a8||a9?B.hj:B.f6
if(a4)p="Se n\xe3o conseguires mesmo fazer o evento, fala com a equipa \xc0 Nossa!."
else{d=h.a
if(d.e)p="O cliente \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
else{d=e>0&&a1&&a0?"Depois dessa hora, o sinal deixa de ser devolvido. Esta a\xe7\xe3o n\xe3o pode ser desfeita.":d.f+" \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
p=d}}d=A.a([],x.L)
a0=e>0
if(a0){if(!a3||a6||a7)a5="Pago"
else a5=h.a.e?"Sinal pago pelo cliente":"Sinal pago"
d.push(new A.T(a5,A.aD(e,!0)))}if(a6)d.push(new A.T("Para "+h.a.f+" ("+w+" %)","\u2212"+A.aD(u,!0)))
if(h.a.e&&a0)d.push(new A.T("Devolvido ao cliente",A.aD(e,!0)))
a5=h.a
if(!a5.e){v=a5.w
v=(v==null?0:v)>0}else v=!1
if(v){a5=a5.w
a5.toString
d.push(new A.T("Resto ("+A.aD(a5,!0)+")","J\xe1 n\xe3o pagas"))}a5=A.aN(b0,g,x.l).w
v=h.a
o=x.p
v=A.E(A.a([A.U(A.x(A.a([A.f(v.c,g,g,g,g,B.aZ,g,g),B.az,A.f(v.d,g,g,g,g,B.J,g,g)],o),B.F,B.h,B.i),1),B.ag,B.aa],o),B.t,B.h,B.i,0,g)
n=A.a([A.vy(A.E(A.a([A.w(g,g,B.n,g,g,new A.P(A.th(q),g,g,g,g,g,B.aq),g,8,B.dK,g,g,g,8),B.ag,A.U(A.x(A.a([A.f(s,g,g,g,g,B.Z,g,g),B.az,A.f(r,g,g,g,g,B.bX,g,g)],o),B.F,B.h,B.i),1)],o),B.F,B.h,B.i,0,g),B.u,B.eX,16,q)],o)
m=h.a
if(m.e)m=m.y!=null||m.z!=null
else m=!1
if(m){m=A.Y(22)
l=A.a([],o)
if(h.a.y!=null)l.push(new C.afD("Propor outro dia","O sinal fica para o dia novo",new C.bT1(h,b0),g))
k=h.a
if(k.y!=null&&k.z!=null)l.push(B.kW)
if(h.a.z!=null)l.push(new C.afD("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bT2(h,b0),g))
B.e.n(n,A.a([B.a1,D.ciq,B.N,A.w(g,A.x(l,B.t,B.h,B.i),B.n,g,g,new A.P(B.ah,g,g,m,g,g,B.y),g,g,g,B.d1,g,g,g)],o))}if(d.length!==0&&a8){m=A.Y(22)
l=A.a([],o)
for(j=0;k=d.length,j<k;++j){k=j===k-1?g:B.fO
i=d[j]
l.push(A.w(g,A.E(A.a([new A.bt(1,B.ai,A.f(i.a,g,g,g,g,B.J,g,g),g),A.f(i.b,g,g,g,g,B.bD,g,g)],o),B.t,B.h,B.i,0,g),B.n,g,g,new A.P(g,g,k,g,g,g,B.y),g,48,g,g,g,g,g))}d=A.a([B.a1,D.chL,B.N,A.w(g,A.x(l,B.t,B.h,B.i),B.n,g,g,new A.P(B.ah,g,g,m,g,g,B.y),g,g,g,B.d1,g,g,g)],o)
if(!h.a.e&&a0&&a3)B.e.n(d,A.a([B.N,A.E(A.a([D.aBP,A.f(A.aD(t,!0),g,g,g,g,B.bW,g,g)],o),B.fU,B.h,B.i,0,B.aX)],o))
B.e.n(n,d)}if(a8){d=h.a
a0=d.e
a3=A.f(a0?"PORQU\xca":"PORQU\xca (SE QUISERES)",g,g,g,g,B.aG,g,g)
a8=A.Y(26)
m=A.aY(B.z,B.K,1.5)
B.e.n(n,A.a([B.a1,a3,B.N,A.w(B.b9,A.cz(g,B.a9,!1,g,!0,B.x,g,A.cD(),h.d,g,g,g,g,g,2,A.jx(g,B.aJ,g,g,g,g,g,g,!0,B.aJ,g,g,g,g,g,g,!1,g,g,g,g,B.aJ,g,g,g,g,g,g,g,g,B.lM,a0?"Diz ao cliente porque cancelas":"Diz a "+d.f+" o que mudou",g,g,g,g,!0,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g),B.a2,!0,g,!0,g,!1,g,B.aF,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,B.as,g,g,g,g,g,g,g,g,g,g,g,B.dS,!0,B.aA,g,B.b8,g,g,g,g),B.n,g,g,new A.P(B.u,g,m,a8,g,g,B.y),g,52,g,B.fd,g,g,g)],o))}n.push(B.a1)
n.push(A.f(p,g,g,g,g,B.bX,g,g))
d=A.e7(A.x(n,B.B,B.h,B.i),B.x,g,B.dL,g,B.ay)
if(a4)a0="Falar com a equipa"
else a0=a9?"Cancelar e perder o sinal":"Cancelar reserva"
a0=A.U(new C.ajb(a0,!0,a4?new C.bT3(h,b0):new C.bT4(h,b0),g),1)
a3=a4?"OK":"Manter reserva"
return A.bL(!0,new A.M(new A.a_(0,0,0,a5.f.d),A.x(A.a([new A.M(I.l1,v,g),new A.cY(1,B.b0,d,g),new A.M(H.ms,A.E(A.a([a0,B.a8,A.U(new C.ajb(a3,!1,new C.bT5(b0),g),1)],o),B.t,B.h,B.i,0,g),g)],o),B.B,B.h,B.I),g),g,B.a4,!1)}}
C.afD.prototype={
t(d){var w=null,v=x.p
return A.fD(!1,w,!0,new A.ea(B.qq,A.E(A.a([A.U(A.x(A.a([A.f(this.c,w,w,w,w,B.Z,w,w),A.f(this.d,w,w,w,w,B.J,w,w)],v),B.F,B.h,B.I),1),B.wq],v),B.t,B.h,B.i,0,w),w),w,!0,w,w,w,w,w,w,w,w,this.e,w,w,w,w,w,w,w)}}
C.ajb.prototype={
t(d){var w,v=null,u=this.e,t=this.c
if(this.d){w=A.h6(v,v,B.u,v,v,v,v,v,v,B.z,v,v,B.iC,v,B.ak,B.bb,v,v,B.d8,v)
w=new A.ap(A.hj(A.f(t,2,v,v,v,v,B.a5,v),u,w),v)
u=w}else{w=A.c9(B.P,v,v,B.u,v,B.iC,B.ak,v,v,B.d8)
w=new A.ap(A.bE(A.f(t,2,v,v,v,v,B.a5,v),u,w),v)
u=w}return A.aA(u,52,v)}}
C.PQ.prototype={
gPs(d){var w=this.b
return J.p(w==null?null:J.i(w,"status"),"open")}}
C.atp.prototype={
b8(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.F($.dfd().$1(r.e),x.v),k=l.gu(l)
if(k==null)return B.aa
w=k.b
if(k.gPs(0)){l=D.a2G.h(0,w==null?q:J.i(w,"reason"))
return r.a2V("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",B.ho,D.aEb,"Em disputa")}l=w!=null
v=!1
if(l)if(J.p(J.i(w,"status"),p))v=!(!k.gPs(0)&&D.a9o.v(0,k.a))
if(v){l=$.aJ
v=J.a7(w)
u=D.a2I.h(0,v.h(w,o))
if(u==null)u=n
v=A.y(v.h(w,m))
return r.a2V(v==null?"":v,l,B.i5,u)}if(!(!k.gPs(0)&&D.a9o.v(0,k.a)))return B.aa
v=x.p
u=A.a([],v)
if(l&&J.p(J.i(w,"status"),p)){l=$.aJ
t=J.a7(w)
s=D.a2I.h(0,t.h(w,o))
if(s==null)s=n
t=A.y(t.h(w,m))
B.e.n(u,A.a([r.a2V(t==null?"":t,l,B.i5,s),B.ad],v))}u.push(new A.ap(A.OP(D.aEU,D.cg6,new C.b7G(r,d,e),A.k6(q,q,q,q,q,q,q,q,q,B.a0,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.x(u,B.B,B.h,B.i)},
a2V(d,e,f,g){var w=null,v=A.pD(22),u=A.b1(f,e,w,w,22),t=x.p,s=A.a([A.f(g,w,w,w,w,A.aL(w,w,e,w,w,w,w,w,w,w,w,14,w,w,B.D,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)B.e.n(s,A.a([B.ao,A.f(d,w,w,w,w,F.Af,w,w)],t))
return A.w(w,A.E(A.a([u,B.a7,A.U(A.x(s,B.F,B.h,B.i),1)],t),B.F,B.h,B.i,0,w),B.n,w,w,v,w,w,w,B.bp,w,w,w)}}
C.QE.prototype={
O(){return new C.aig(new A.aK(B.at,$.ab()))}}
C.aig.prototype={
m(){var w=this.e
w.a0$=$.ab()
w.X$=0
this.a8()},
SA(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$SA=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(B.f.B(m.a.a).length<10){r.p(new C.ckN(r))
w=1
break}r.p(new C.ckO(r))
t=4
p=$.R().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.aH("open_dispute",A.S(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",B.f.B(m.a.a)],x.N,o),o),$async$SA)
case 7:m=r.c
if(m!=null)A.ak(m,!1).al(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.a9(l)
if(m instanceof A.cL){q=m
r.p(new C.ckP(r,q))}else r.p(new C.ckQ(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$SA,v)},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.dc(D.a2G,n,n)
m.L(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.eh(m,A.v(m).i("eh<1,2>")).gV(0);v.q();){u=v.d
t=A.f(u.b,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.aJ
q=s?B.u:B.z
w.push(A.ty(o,t,new A.Q(!0,q,o,o,o,o,o,B.bn,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new C.ckS(p,u),o,s,r,!1,o))}w=A.a([D.cmv,B.ax,D.cjp,B.a1,A.eA(B.bq,w,B.n,B.bA,8,8),B.aE,A.cz(o,B.a9,!1,o,!0,B.x,o,A.cD(),p.e,o,o,o,o,o,2,B.Ro,B.a2,!0,o,!0,o,!1,o,B.aF,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.as,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.aA,o,B.b8,o,o,o,o)],n)
v=p.r
if(v!=null)B.e.n(w,A.a([B.N,A.f(v,o,o,o,o,D.c8X,o,o)],n))
w.push(B.a1)
n=p.f?o:p.gb0P()
v=A.c9(B.P,o,o,o,B.f0,o,B.ak,o,o,o)
w.push(new A.ap(A.bE(A.f(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o),n,v),o))
return A.e7(A.x(w,B.B,B.h,B.I),B.x,o,B.Pt,o,B.ay)}}
var z=a.updateTypes(["G<PQ?>(aq,c)","QE(L)","G<~>()"])
C.bT1.prototype={
$0(){A.ak(this.b,!1).bl()
this.a.a.y.$0()},
$S:0}
C.bT2.prototype={
$0(){A.ak(this.b,!1).bl()
this.a.a.z.$0()},
$S:0}
C.bT3.prototype={
$0(){A.ak(this.b,!1).bl()
this.a.a.x.$0()},
$S:0}
C.bT4.prototype={
$0(){return A.ak(this.b,!1).al(B.f.B(this.a.d.a.a))},
$S:0}
C.bT5.prototype={
$0(){return A.ak(this.a,!1).bl()},
$S:0}
C.cQt.prototype={
$2(d,e){return this.aIk(d,e)},
aIk(d,e){var w=0,v=A.n(x.q),u,t=2,s=[],r,q,p,o,n,m
var $async$$2=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=$.R().b
p===$&&A.b()
w=7
return A.d(p.S("bookings").am(0,"status, disputes(id, status, reason, resolution, refund_amount, admin_note, created_at)").U("id",e).cj(),$async$$2)
case 7:r=g
if(r==null){u=null
w=1
break}p=x.g.a(J.i(r,"disputes"))
if(p==null)p=B.aj
o=J.bh(p,x.P)
o.c5(0,new C.cQs())
q=o
o=A.a1(J.i(r,"status"))
p=J.aU(q)===0?null:J.fj(q)
u=new C.PQ(o,p)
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
C.cQs.prototype={
$2(d,e){var w="created_at"
return B.f.bk(A.a1(J.i(e,w)),A.a1(J.i(d,w)))},
$S:519}
C.cQu.prototype={
$2(d,e){return null},
$S:1551}
C.b7G.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bN(null,new C.b7F(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.ai($.dfd().$1(t.e))
return A.l(null,v)}})
return A.m($async$$0,v)},
$S:1}
C.b7F.prototype={
$1(d){var w=this.a
return new C.QE(w.e,w.f,null)},
$S:z+1}
C.ckN.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
C.ckO.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
C.ckP.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
C.ckQ.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
C.ckS.prototype={
$1(d){var w=this.a
return w.p(new C.ckR(w,this.b))},
$S:11}
C.ckR.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(C.aig.prototype,"gb0P","SA",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.O,[C.aB5,C.a2Q,C.PQ])
w(A.I,[C.D1,C.QE])
w(A.Z,[C.aI0,C.aig])
w(A.bP,[C.bT1,C.bT2,C.bT3,C.bT4,C.bT5,C.b7G,C.ckN,C.ckO,C.ckP,C.ckQ,C.ckR])
w(A.F,[C.afD,C.ajb])
w(A.cr,[C.cQt,C.cQs,C.cQu])
v(C.atp,A.eF)
w(A.by,[C.b7F,C.ckS])})()
A.bA(b.typeUniverse,JSON.parse('{"D1":{"I":[],"e":[],"h":[]},"aI0":{"Z":["D1"]},"afD":{"F":[],"e":[],"h":[]},"ajb":{"F":[],"e":[],"h":[]},"QE":{"I":[],"e":[],"h":[]},"atp":{"I":[],"e":[],"h":[]},"aig":{"Z":["QE"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.A
return{v:w("au<PQ?>"),D:w("a2Q"),w:w("c8<c,c>"),L:w("r<+(c,c)>"),p:w("r<e>"),j:w("t<@>"),P:w("a3<c,@>"),f:w("a3<@,@>"),l:w("dF"),R:w("aB5"),e:w("qh"),N:w("c"),y:w("B"),z:w("@"),g:w("t<@>?"),Y:w("a3<@,@>?"),q:w("PQ?"),H:w("~")}})();(function constants(){D.ciy=new A.C("Recebes de volta",null,B.J,null,null,null,null,null,null,null)
D.aBP=new A.bt(1,B.ai,D.ciy,null)
D.aEb=new A.b5(57450,"HeroiconsSolid",null,!1)
D.aEU=new A.aZ(K.wj,18,null,null,null,null)
D.bKF={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a2G=new A.c8(D.bKF,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bKz={refund_full:0,refund_partial:1,partner_favor:2}
D.a2I=new A.c8(D.bKz,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bKK={confirmed:0,completed:1,payment_overdue:2}
D.a9o=new A.e9(D.bKK,3,A.A("e9<c>"))
D.c8X=new A.Q(!0,B.ho,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cg6=new A.C("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.chL=new A.C("AS CONTAS",null,B.aG,null,null,null,null,null,null,null)
D.ciq=new A.C("O QUE PODES FAZER",null,B.aG,null,null,null,null,null,null,null)
D.cjp=new A.C("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.Af,null,null,null,null,null,null,null)
D.cmv=new A.C("Abrir disputa",null,B.Ah,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eaO","dfd",()=>B.bo.Oq(0,new C.cQt(),new C.cQu(),x.q,x.N))})()};
(a=>{a["C5cEo5zWck82HarbwrrtEEd2b20="]=a.current})($__dart_deferred_initializers__);