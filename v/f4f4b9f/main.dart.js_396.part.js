((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,L,M,C={
aVH(d){return C.dM4(d)},
dM4(a4){var w=0,v=A.n(x.R),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$aVH=A.j(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0=30
a1=48
t=4
i=$.Q().b
i===$&&A.b()
w=7
return A.d(i.S("platform_settings").cE(0).W("id",1).ef(0),$async$aVH)
case 7:r=a6
i=A.az(J.i(r,"cancellation_penalty_days"))
h=i==null?null:B.l.G(i)
a0=h==null?30:h
i=A.az(J.i(r,"deposit_refund_window_hours"))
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
return A.d(i.S("bookings").ap(0,"proposals(deposit_refundable), payments(type, status, paid_at, updated_at)").W("id",a4).ck(),$async$aVH)
case 12:n=a6
i=n
m=i==null?null:J.i(i,"proposals")
if(x.j.b(m))e=J.dB(m)?null:J.fj(m)
else e=m
l=e
i=x.Y.a(l)
i=A.dR(i==null?null:J.i(i,"deposit_refundable"))
q=i!==!1
i=n
i=i==null?null:J.i(i,"payments")
x.g.a(i)
i=J.al(i==null?B.ai:i)
while(i.q()){k=i.gD(i)
if(!J.o(J.i(k,"status"),"paid"))continue
if(J.o(J.i(k,"type"),"deposit")){d=J.i(k,"paid_at")
if(d==null)d=J.i(k,"updated_at")
j=A.cP(A.a0(d==null?"":d))
if(j!=null)p=j}else o=!0}t=2
w=11
break
case 9:t=8
a3=s.pop()
w=11
break
case 8:w=2
break
case 11:u=new C.axR(p,a1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aVH,v)},
axR:function axR(d,e){this.b=d
this.e=e},
a_y(d,e){return C.dNy(d,e)},
dNy(d,a0){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a_y=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
p=$.Q()
o=p.b
o===$&&A.b()
n=x.N
m=x.z
w=7
return A.d(o.aF("booking_cancel_state",A.R(["p_booking_id",d],n,m),m),$async$a_y)
case 7:r=a2
q=!1
t=9
e=J
w=12
return A.d(p.b.aF("booking_cancel_locked",A.R(["p_booking_id",d],n,m),m),$async$a_y)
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
case 11:if(x.f.b(r)){p=A.az(J.i(r,"paid"))
if(p==null)p=0
o=J.i(r,"held_until")
o=A.cP(A.p(o==null?"":o))
o=o==null?null:o.cY()
n=q
m=J.o(J.i(r,"partial"),!0)
k=A.az(J.i(r,"partner_keep_pct"))
if(k==null)k=0
j=J.o(J.i(r,"free_refund"),!0)
u=new C.a15(p,o,n,m,k,j)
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
return A.d(C.aVH(d),$async$a_y)
case 13:i=a2
h=i.b
p=h==null
if(p)o=0
else o=a0==null?0:a0
u=new C.a15(o,p?null:h.cY().dL(A.ea(0,i.e,0,0,0,0).a),!1,!1,0,!1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$a_y,v)},
dhn(d){return H.X1[A.e2(d)-1]+" "+A.av(d)+" "+B.b7[A.ap(d)-1]+" \xe0s "+B.f.aP(B.j.k(A.hp(d)),2,"0")+":"+B.f.aP(B.j.k(A.hc(d)),2,"0")},
dds(d,e,f,g,h,i,j,k,l){return new C.C3(k,j,g,l,i,h,f,e,d,null)},
a15:function a15(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
C3:function C3(d,e,f,g,h,i,j,k,l,m){var _=this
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
aEF:function aEF(d){this.d=d
this.c=this.a=null},
bNG:function bNG(d,e){this.a=d
this.b=e},
bNH:function bNH(d,e){this.a=d
this.b=e},
bNI:function bNI(d,e){this.a=d
this.b=e},
bNJ:function bNJ(d,e){this.a=d
this.b=e},
bNK:function bNK(d){this.a=d},
adm:function adm(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agz:function agz(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
d6A(d,e){return new C.aql(d,e,null)},
OC:function OC(d,e){this.a=d
this.b=e},
cGg:function cGg(){},
cGf:function cGf(){},
cGh:function cGh(){},
aql:function aql(d,e,f){this.e=d
this.f=e
this.a=f},
b3v:function b3v(d,e,f){this.a=d
this.b=e
this.c=f},
b3u:function b3u(d){this.a=d},
Pl:function Pl(d,e,f){this.c=d
this.d=e
this.a=f},
afO:function afO(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
cdG:function cdG(d){this.a=d},
cdH:function cdH(d){this.a=d},
cdI:function cdI(d,e){this.a=d
this.b=e},
cdJ:function cdJ(d){this.a=d},
cdL:function cdL(d,e){this.a=d
this.b=e},
cdK:function cdK(d,e){this.a=d
this.b=e},
a_H(d,e){var w=0,v=A.n(x.e),u,t,s,r,q,p,o
var $async$a_H=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.aVp(),$async$a_H)
case 3:t=$.Q()
s=t.b
s===$&&A.b()
w=4
return A.d(s.S("bookings").ap(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").W("id",d),$async$a_H)
case 4:r=g
w=5
return A.d(t.b.S("payments").ap(0,"booking_id, type, status, amount, paid_at, due_at, provider").W("booking_id",d).GD(0,"created_at"),$async$a_H)
case 5:q=g
t=J.a6(r)
if(t.gY(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.i(t.gI(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
s=J.cG(s==null?"Parceiro":s)
p=s}else{s=E.d15(s.a(J.i(t.gI(r),"events")))
p=s}}if(t.gY(r))o=""
else{s=x.Y.a(J.i(t.gI(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
o=J.cG(s==null?"":s)}u=E.df1(p,"Reserva "+(t.gY(r)?"":L.cJw(J.i(t.gI(r),"booking_number"),o,J.i(t.gI(r),"reference"))),r,q,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$a_H,v)}},D,E,F
J=c[1]
A=c[0]
B=c[2]
G=c[220]
H=c[400]
I=c[205]
K=c[230]
L=c[129]
M=c[399]
C=a.updateHolder(c[70],C)
D=c[398]
E=c[112]
F=c[189]
C.axR.prototype={}
C.a15.prototype={}
C.C3.prototype={
R(){return new C.aEF(new A.aJ(B.as,$.ab()))}}
C.aEF.prototype={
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
r="Depois de aceitares, a reserva s\xf3 pode ser cancelada pelo organizador. Podes propor outro dia ou pedir uma altera\xe7\xe3o."}else{r=e>0&&a0?"O sinal ainda est\xe1 cativo (at\xe9 "+C.dhn(d)+"). Se cancelares, o cliente recebe os "+A.aM(e,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
s="O cliente recebe tudo de volta"}else if(a6){s="Recebes "+A.aM(t,!0)+" de volta"
r="Pagaste h\xe1 mais de 48 h. Podes cancelar, mas a taxa de servi\xe7o n\xe3o \xe9 devolvida e "+w+" % do valor fica para "+h.a.f+" pelo cancelamento."}else if(a7){r="Cancelas dentro do prazo de "+a5.f+": recebes os "+A.aM(e,!0)+" de volta. A taxa de servi\xe7o n\xe3o \xe9 devolvida."
s="Ainda recebes o valor de volta"}else if(a9){s="Perdes o sinal de "+A.aM(e,!0)
r="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+h.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(e>0&&a0){r="Pagaste h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.dhn(d)+", recebes os "+A.aM(e,!0)+" de volta."
s="Ainda recebes tudo de volta"}else{r="Se cancelares, "+a5.f+" \xe9 avisado e a reserva fica sem efeito."
s="Ainda n\xe3o pagaste nada"}}q=!a8||a9?B.h2:B.ei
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
v=A.G(A.a([A.a_(A.w(A.a([A.h(v.c,g,g,g,g,B.b4,g,g),B.aK,A.h(v.d,g,g,g,g,B.L,g,g)],o),B.G,B.h,B.k),1),B.ag,B.a7],o),B.u,B.h,B.k,0,g)
n=A.a([A.qp(A.G(A.a([A.x(g,g,B.r,g,g,new A.S(A.rH(q),g,g,g,g,g,B.aq),g,8,B.dO,g,g,g,8),B.ag,A.a_(A.w(A.a([A.h(s,g,g,g,g,B.a5,g,g),B.aK,A.h(r,g,g,g,g,B.bS,g,g)],o),B.G,B.h,B.k),1)],o),B.G,B.h,B.k,0,g),B.t,B.fi,16,q)],o)
m=h.a
if(m.e)m=m.y!=null||m.z!=null
else m=!1
if(m){m=A.a5(22)
l=A.a([],o)
if(h.a.y!=null)l.push(new C.adm("Propor outro dia","O sinal fica para o dia novo",new C.bNG(h,b0),g))
k=h.a
if(k.y!=null&&k.z!=null)l.push(B.lT)
if(h.a.z!=null)l.push(new C.adm("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bNH(h,b0),g))
B.e.n(n,A.a([B.a_,D.cf_,B.M,A.x(g,A.w(l,B.u,B.h,B.k),B.r,g,g,new A.S(B.am,g,g,m,g,g,B.z),g,g,g,B.cJ,g,g,g)],o))}if(d.length!==0&&a8){m=A.a5(22)
l=A.a([],o)
for(j=0;k=d.length,j<k;++j){k=j===k-1?g:B.h4
i=d[j]
l.push(A.x(g,A.G(A.a([new A.bw(1,B.ak,A.h(i.a,g,g,g,g,B.L,g,g),g),A.h(i.b,g,g,g,g,B.bJ,g,g)],o),B.u,B.h,B.k,0,g),B.r,g,g,new A.S(g,g,k,g,g,g,B.z),g,48,g,g,g,g,g))}d=A.a([B.a_,D.cej,B.M,A.x(g,A.w(l,B.u,B.h,B.k),B.r,g,g,new A.S(B.am,g,g,m,g,g,B.z),g,g,g,B.cJ,g,g,g)],o)
if(!h.a.e&&a0&&a3)B.e.n(d,A.a([B.M,A.G(A.a([D.aAg,A.h(A.aM(t,!0),g,g,g,g,B.cb,g,g)],o),B.fh,B.h,B.k,0,B.aT)],o))
B.e.n(n,d)}if(a8){d=h.a
a0=d.e
a3=A.h(a0?"PORQU\xca":"PORQU\xca (SE QUISERES)",g,g,g,g,B.aF,g,g)
a8=A.a5(26)
m=A.b_(B.y,1.5)
B.e.n(n,A.a([B.a_,a3,B.M,A.x(B.bj,A.cx(g,B.ad,!1,g,!0,B.x,g,A.cB(),h.d,g,g,g,g,g,2,A.jm(g,B.aN,g,g,g,g,g,g,!0,B.aN,g,g,g,g,g,g,!1,g,g,g,g,B.aN,g,g,g,g,g,g,g,g,B.ll,a0?"Diz ao cliente porque cancelas":"Diz a "+d.f+" o que mudou",g,g,g,g,!0,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g),B.a2,!0,g,!0,g,!1,g,B.aE,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,B.ap,g,g,g,g,g,g,g,g,g,g,g,B.dW,!0,B.az,g,B.b9,g,g,g,g),B.r,g,g,new A.S(B.t,g,m,a8,g,g,B.z),g,52,g,B.fj,g,g,g)],o))}n.push(B.a_)
n.push(A.h(p,g,g,g,g,B.bS,g,g))
d=A.dV(A.w(n,B.E,B.h,B.k),B.x,g,B.dQ,g,B.av)
if(a4)a0="Falar com a equipa"
else a0=a9?"Cancelar e perder o sinal":"Cancelar reserva"
a0=A.a_(new C.agz(a0,!0,a4?new C.bNI(h,b0):new C.bNJ(h,b0),g),1)
a3=a4?"OK":"Manter reserva"
return A.bG(!0,new A.N(new A.Z(0,0,0,a5.f.d),A.w(A.a([new A.N(K.kL,v,g),new A.cQ(1,B.aU,d,g),new A.N(I.nP,A.G(A.a([a0,B.aa,A.a_(new C.agz(a3,!1,new C.bNK(b0),g),1)],o),B.u,B.h,B.k,0,g),g)],o),B.E,B.h,B.I),g),g,B.a0,!1)}}
C.adm.prototype={
t(d){var w=null,v=x.p
return A.fw(!1,w,!0,new A.e7(G.tW,A.G(A.a([A.a_(A.w(A.a([A.h(this.c,w,w,w,w,B.a5,w,w),A.h(this.d,w,w,w,w,B.L,w,w)],v),B.G,B.h,B.I),1),B.vH],v),B.u,B.h,B.k,0,w),w),w,!0,w,w,w,w,w,w,w,w,this.e,w,w,w,w,w,w,w)}}
C.agz.prototype={
t(d){var w,v=null,u=this.e,t=this.c
if(this.d){w=A.fX(v,v,B.t,v,v,v,v,v,v,B.y,v,v,B.ij,v,B.ae,B.ba,v,v,B.cW,v)
w=new A.an(A.hb(A.h(t,2,v,v,v,v,B.a4,v),u,w),v)
u=w}else{w=A.c6(B.W,v,v,B.t,v,B.ij,B.ae,v,v,B.cW)
w=new A.an(A.bA(A.h(t,2,v,v,v,v,B.a4,v),u,w),v)
u=w}return A.aD(u,52,v)}}
C.OC.prototype={
gOq(d){var w=this.b
return J.o(w==null?null:J.i(w,"status"),"open")}}
C.aql.prototype={
bb(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.F($.d3L().$1(r.e),x.v),k=l.gv(l)
if(k==null)return B.a7
w=k.b
if(k.gOq(0)){l=D.a1a.h(0,w==null?q:J.i(w,"reason"))
return r.a1B("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",B.h9,D.aCH,"Em disputa")}l=w!=null
v=!1
if(l)if(J.o(J.i(w,"status"),p))v=!(!k.gOq(0)&&D.a80.u(0,k.a))
if(v){l=$.aB
v=J.a6(w)
u=D.a1c.h(0,v.h(w,o))
if(u==null)u=n
v=A.y(v.h(w,m))
return r.a1B(v==null?"":v,l,B.hO,u)}if(!(!k.gOq(0)&&D.a80.u(0,k.a)))return B.a7
v=x.p
u=A.a([],v)
if(l&&J.o(J.i(w,"status"),p)){l=$.aB
t=J.a6(w)
s=D.a1c.h(0,t.h(w,o))
if(s==null)s=n
t=A.y(t.h(w,m))
B.e.n(u,A.a([r.a1B(t==null?"":t,l,B.hO,s),B.ac],v))}u.push(new A.an(A.NG(D.aDn,D.ccN,new C.b3v(r,d,e),A.jR(q,q,q,q,q,q,q,q,q,B.Z,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.w(u,B.E,B.h,B.k)},
a1B(d,e,f,g){var w=null,v=A.mC(22),u=A.b1(f,e,w,w,22),t=x.p,s=A.a([A.h(g,w,w,w,w,A.aL(w,w,e,w,w,w,w,w,w,w,w,14,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)B.e.n(s,A.a([B.aw,A.h(d,w,w,w,w,F.zn,w,w)],t))
return A.x(w,A.G(A.a([u,B.af,A.a_(A.w(s,B.G,B.h,B.k),1)],t),B.G,B.h,B.k,0,w),B.r,w,w,v,w,w,w,B.bs,w,w,w)}}
C.Pl.prototype={
R(){return new C.afO(new A.aJ(B.as,$.ab()))}}
C.afO.prototype={
m(){var w=this.e
w.Z$=$.ab()
w.X$=0
this.a9()},
Rx(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Rx=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(B.f.B(m.a.a).length<10){r.p(new C.cdG(r))
w=1
break}r.p(new C.cdH(r))
t=4
p=$.Q().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.aF("open_dispute",A.R(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",B.f.B(m.a.a)],x.N,o),o),$async$Rx)
case 7:m=r.c
if(m!=null)A.ao(m,!1).ao(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.a9(l)
if(m instanceof A.cR){q=m
r.p(new C.cdI(r,q))}else r.p(new C.cdJ(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Rx,v)},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.d7(D.a1a,n,n)
m.M(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.eq(m,A.u(m).i("eq<1,2>")).gV(0);v.q();){u=v.d
t=A.h(u.b,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.aB
q=s?B.t:B.y
w.push(A.rV(o,t,new A.P(!0,q,o,o,o,o,o,B.bl,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new C.cdL(p,u),o,s,r,!1,o))}w=A.a([D.ciT,B.aB,D.cfZ,B.a_,A.eu(B.bm,w,B.r,B.bt,8,8),B.aD,A.cx(o,B.ad,!1,o,!0,B.x,o,A.cB(),p.e,o,o,o,o,o,2,B.Q_,B.a2,!0,o,!0,o,!1,o,B.aE,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ap,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.az,o,B.b9,o,o,o,o)],n)
v=p.r
if(v!=null)B.e.n(w,A.a([B.M,A.h(v,o,o,o,o,D.c5S,o,o)],n))
w.push(B.a_)
n=p.f?o:p.gaYH()
v=A.c6(B.W,o,o,o,B.eL,o,B.ae,o,o,o)
w.push(new A.an(A.bA(A.h(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o),n,v),o))
return A.dV(A.w(w,B.E,B.h,B.I),B.x,o,B.O5,o,B.av)}}
var z=a.updateTypes(["E<OC?>(ar,c)","Pl(M)","E<~>()"])
C.bNG.prototype={
$0(){A.ao(this.b,!1).bv()
this.a.a.y.$0()},
$S:0}
C.bNH.prototype={
$0(){A.ao(this.b,!1).bv()
this.a.a.z.$0()},
$S:0}
C.bNI.prototype={
$0(){A.ao(this.b,!1).bv()
this.a.a.x.$0()},
$S:0}
C.bNJ.prototype={
$0(){return A.ao(this.b,!1).ao(B.f.B(this.a.d.a.a))},
$S:0}
C.bNK.prototype={
$0(){return A.ao(this.a,!1).bv()},
$S:0}
C.cGg.prototype={
$2(d,e){return this.aFH(d,e)},
aFH(d,e){var w=0,v=A.n(x.q),u,t=2,s=[],r,q,p,o,n,m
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
o.co(0,new C.cGf())
q=o
o=A.a0(J.i(r,"status"))
p=J.aS(q)===0?null:J.fj(q)
u=new C.OC(o,p)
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
C.cGf.prototype={
$2(d,e){var w="created_at"
return B.f.by(A.a0(J.i(e,w)),A.a0(J.i(d,w)))},
$S:490}
C.cGh.prototype={
$2(d,e){return null},
$S:1498}
C.b3v.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bM(null,new C.b3u(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.aj($.d3L().$1(t.e))
return A.l(null,v)}})
return A.m($async$$0,v)},
$S:1}
C.b3u.prototype={
$1(d){var w=this.a
return new C.Pl(w.e,w.f,null)},
$S:z+1}
C.cdG.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
C.cdH.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
C.cdI.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
C.cdJ.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
C.cdL.prototype={
$1(d){var w=this.a
return w.p(new C.cdK(w,this.b))},
$S:10}
C.cdK.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(C.afO.prototype,"gaYH","Rx",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.O,[C.axR,C.a15,C.OC])
w(A.J,[C.C3,C.Pl])
w(A.a2,[C.aEF,C.afO])
w(A.bY,[C.bNG,C.bNH,C.bNI,C.bNJ,C.bNK,C.b3v,C.cdG,C.cdH,C.cdI,C.cdJ,C.cdK])
w(A.H,[C.adm,C.agz])
w(A.cM,[C.cGg,C.cGf,C.cGh])
v(C.aql,A.eT)
w(A.bD,[C.b3u,C.cdL])})()
A.bI(b.typeUniverse,JSON.parse('{"C3":{"J":[],"e":[],"f":[]},"aEF":{"a2":["C3"]},"adm":{"H":[],"e":[],"f":[]},"agz":{"H":[],"e":[],"f":[]},"Pl":{"J":[],"e":[],"f":[]},"aql":{"J":[],"e":[],"f":[]},"afO":{"a2":["Pl"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.C
return{v:w("ax<OC?>"),D:w("a15"),w:w("ca<c,c>"),L:w("r<+(c,c)>"),p:w("r<e>"),j:w("t<@>"),P:w("a4<c,@>"),f:w("a4<@,@>"),l:w("dM"),R:w("axR"),e:w("pL"),N:w("c"),y:w("B"),z:w("@"),g:w("t<@>?"),Y:w("a4<@,@>?"),q:w("OC?"),H:w("~")}})();(function constants(){D.cfa=new A.D("Recebes de volta",null,B.L,null,null,null,null,null,null,null)
D.aAg=new A.bw(1,B.ak,D.cfa,null)
D.aCH=new A.b3(57450,"HeroiconsSolid",null,!1)
D.aDn=new A.b0(M.vx,18,null,null,null,null)
D.bIv={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a1a=new A.ca(D.bIv,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bIo={refund_full:0,refund_partial:1,partner_favor:2}
D.a1c=new A.ca(D.bIo,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bIA={confirmed:0,completed:1,payment_overdue:2}
D.a80=new A.eg(D.bIA,3,A.C("eg<c>"))
D.c5S=new A.P(!0,B.h9,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccN=new A.D("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.cej=new A.D("AS CONTAS",null,B.aF,null,null,null,null,null,null,null)
D.cf_=new A.D("O QUE PODES FAZER",null,B.aF,null,null,null,null,null,null,null)
D.cfZ=new A.D("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.zn,null,null,null,null,null,null,null)
D.ciT=new A.D("Abrir disputa",null,B.tg,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"dYE","d3L",()=>B.bw.Nn(0,new C.cGg(),new C.cGh(),x.q,x.N))})()};
(a=>{a["9NZFum2Qc9U1YWn8Yf5OP71J/8k="]=a.current})($__dart_deferred_initializers__);