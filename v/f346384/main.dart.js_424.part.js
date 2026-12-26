((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,L,M,E,C={
aWK(d){return C.dPU(d)},
dPU(a4){var w=0,v=A.n(x.R),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$aWK=A.j(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0=30
a1=48
t=4
i=$.Q().b
i===$&&A.b()
w=7
return A.d(i.S("platform_settings").cD(0).U("id",1).eh(0),$async$aWK)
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
return A.d(i.S("bookings").ak(0,"proposals(deposit_refundable), payments(type, status, paid_at, updated_at)").U("id",a4).cj(),$async$aWK)
case 12:n=a6
i=n
m=i==null?null:J.i(i,"proposals")
if(x.j.b(m))e=J.dL(m)?null:J.fv(m)
else e=m
l=e
i=x.Y.a(l)
i=A.dP(i==null?null:J.i(i,"deposit_refundable"))
q=i!==!1
i=n
i=i==null?null:J.i(i,"payments")
x.g.a(i)
i=J.ag(i==null?B.aj:i)
while(i.q()){k=i.gD(i)
if(!J.p(J.i(k,"status"),"paid"))continue
if(J.p(J.i(k,"type"),"deposit")){d=J.i(k,"paid_at")
if(d==null)d=J.i(k,"updated_at")
j=A.cQ(A.a0(d==null?"":d))
if(j!=null)p=j}else o=!0}t=2
w=11
break
case 9:t=8
a3=s.pop()
w=11
break
case 8:w=2
break
case 11:u=new C.ayy(p,a1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aWK,v)},
ayy:function ayy(d,e){this.b=d
this.e=e},
a_U(d,e){return C.dRr(d,e)},
dRr(d,a0){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a_U=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
p=$.Q()
o=p.b
o===$&&A.b()
n=x.N
m=x.z
w=7
return A.d(o.aG("booking_cancel_state",A.S(["p_booking_id",d],n,m),m),$async$a_U)
case 7:r=a2
q=!1
t=9
e=J
w=12
return A.d(p.b.aG("booking_cancel_locked",A.S(["p_booking_id",d],n,m),m),$async$a_U)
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
o=A.cQ(A.o(o==null?"":o))
o=o==null?null:o.cY()
n=q
m=J.p(J.i(r,"partial"),!0)
k=A.az(J.i(r,"partner_keep_pct"))
if(k==null)k=0
j=J.p(J.i(r,"free_refund"),!0)
u=new C.a1t(p,o,n,m,k,j)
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
return A.d(C.aWK(d),$async$a_U)
case 13:i=a2
h=i.b
p=h==null
if(p)o=0
else o=a0==null?0:a0
u=new C.a1t(o,p?null:h.cY().di(A.dZ(0,i.e,0,0,0,0).a),!1,!1,0,!1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$a_U,v)},
dl_(d){return H.Xc[A.dV(d)-1]+" "+A.aw(d)+" "+B.b5[A.an(d)-1]+" \xe0s "+B.f.aP(B.k.k(A.h_(d)),2,"0")+":"+B.f.aP(B.k.k(A.fK(d)),2,"0")},
dgX(d,e,f,g,h,i,j,k,l){return new C.Ch(k,j,g,l,i,h,f,e,d,null)},
a1t:function a1t(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
Ch:function Ch(d,e,f,g,h,i,j,k,l,m){var _=this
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
aFo:function aFo(d){this.d=d
this.c=this.a=null},
bOn:function bOn(d,e){this.a=d
this.b=e},
bOo:function bOo(d,e){this.a=d
this.b=e},
bOp:function bOp(d,e){this.a=d
this.b=e},
bOq:function bOq(d,e){this.a=d
this.b=e},
bOr:function bOr(d){this.a=d},
adR:function adR(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahb:function ahb(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
da5(d,e){return new C.ar3(d,e,null)},
OP:function OP(d,e){this.a=d
this.b=e},
cJf:function cJf(){},
cJe:function cJe(){},
cJg:function cJg(){},
ar3:function ar3(d,e,f){this.e=d
this.f=e
this.a=f},
b4F:function b4F(d,e,f){this.a=d
this.b=e
this.c=f},
b4E:function b4E(d){this.a=d},
PA:function PA(d,e,f){this.c=d
this.d=e
this.a=f},
ago:function ago(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
cfh:function cfh(d){this.a=d},
cfi:function cfi(d){this.a=d},
cfj:function cfj(d,e){this.a=d
this.b=e},
cfk:function cfk(d){this.a=d},
cfm:function cfm(d,e){this.a=d
this.b=e},
cfl:function cfl(d,e){this.a=d
this.b=e},
a02(d,e){var w=0,v=A.n(x.e),u,t,s,r,q,p,o
var $async$a02=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.aWq(),$async$a02)
case 3:t=$.Q()
s=t.b
s===$&&A.b()
w=4
return A.d(s.S("bookings").ak(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").U("id",d),$async$a02)
case 4:r=g
w=5
return A.d(t.b.S("payments").ak(0,"booking_id, type, status, amount, paid_at, due_at, provider").U("booking_id",d).BR(0,"created_at"),$async$a02)
case 5:q=g
t=J.a7(r)
if(t.gY(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.i(t.gI(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
s=J.cK(s==null?"Parceiro":s)
p=s}else{s=E.d4A(s.a(J.i(t.gI(r),"events")))
p=s}}if(t.gY(r))o=""
else{s=x.Y.a(J.i(t.gI(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
o=J.cK(s==null?"":s)}u=E.diy(p,"Reserva "+(t.gY(r)?"":L.cMB(J.i(t.gI(r),"booking_number"),o,J.i(t.gI(r),"reference"))),r,q,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$a02,v)}},D,F
J=c[1]
A=c[0]
B=c[2]
G=c[232]
H=c[416]
I=c[216]
K=c[242]
L=c[156]
M=c[415]
E=c[137]
C=a.updateHolder(c[72],C)
D=c[414]
F=c[199]
C.ayy.prototype={}
C.a1t.prototype={}
C.Ch.prototype={
P(){return new C.aFo(new A.aJ(B.au,$.ac()))}}
C.aFo.prototype={
m(){var w=this.d
w.a0$=$.ac()
w.X$=0
this.a8()},
t(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a.r,e=f.a,d=f.b,a0=d!=null,a1=!a0||new A.aa(Date.now(),0,!1).eu(d),a2=f.c,a3=!a2,a4=!a3||h.a.e,a5=!h.a.e,a6=a5&&f.d&&e>0,a7=a5&&f.f&&!a1&&e>0,a8=!a4,a9=a8&&a5&&!a1&&e>0&&!a6&&!a7
a5=f.e
if(a5===B.l.fL(a5))w=B.l.a5(a5,0)
else{v=B.l.a5(a5,1)
w=A.aS(v,".",",")}u=a6?B.l.aC(e*a5)/100:0
if(a6)t=e-u
else t=a9?0:e
if(a2){s="J\xe1 est\xe1 pago"
r="Passaram 48 h desde o pagamento: esta reserva j\xe1 n\xe3o pode ser cancelada e o valor n\xe3o \xe9 devolvido. Se precisarem de mudar alguma coisa, falem na conversa."}else{a5=h.a
if(a5.e)if(a4){s="J\xe1 n\xe3o podes cancelar"
r="Depois de aceitares, a reserva s\xf3 pode ser cancelada pelo organizador. Podes propor outro dia ou pedir uma altera\xe7\xe3o."}else{r=e>0&&a0?"O sinal ainda est\xe1 cativo (at\xe9 "+C.dl_(d)+"). Se cancelares, o cliente recebe os "+A.aI(e,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
s="O cliente recebe tudo de volta"}else if(a6){s="Recebes "+A.aI(t,!0)+" de volta"
r="Pagaste h\xe1 mais de 48 h. Podes cancelar, mas a taxa de servi\xe7o n\xe3o \xe9 devolvida e "+w+" % do valor fica para "+h.a.f+" pelo cancelamento."}else if(a7){r="Cancelas dentro do prazo de "+a5.f+": recebes os "+A.aI(e,!0)+" de volta. A taxa de servi\xe7o n\xe3o \xe9 devolvida."
s="Ainda recebes o valor de volta"}else if(a9){s="Perdes o sinal de "+A.aI(e,!0)
r="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+h.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(e>0&&a0){r="Pagaste h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.dl_(d)+", recebes os "+A.aI(e,!0)+" de volta."
s="Ainda recebes tudo de volta"}else{r="Se cancelares, "+a5.f+" \xe9 avisado e a reserva fica sem efeito."
s="Ainda n\xe3o pagaste nada"}}q=!a8||a9?B.h7:B.eU
if(a4)p="Se n\xe3o conseguires mesmo fazer o evento, fala com a equipa \xc0 Nossa!."
else{d=h.a
if(d.e)p="O cliente \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
else{d=e>0&&a1&&a0?"Depois dessa hora, o sinal deixa de ser devolvido. Esta a\xe7\xe3o n\xe3o pode ser desfeita.":d.f+" \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
p=d}}d=A.a([],x.L)
a0=e>0
if(a0){if(!a3||a6||a7)a5="Pago"
else a5=h.a.e?"Sinal pago pelo cliente":"Sinal pago"
d.push(new A.T(a5,A.aI(e,!0)))}if(a6)d.push(new A.T("Para "+h.a.f+" ("+w+" %)","\u2212"+A.aI(u,!0)))
if(h.a.e&&a0)d.push(new A.T("Devolvido ao cliente",A.aI(e,!0)))
a5=h.a
if(!a5.e){v=a5.w
v=(v==null?0:v)>0}else v=!1
if(v){a5=a5.w
a5.toString
d.push(new A.T("Resto ("+A.aI(a5,!0)+")","J\xe1 n\xe3o pagas"))}a5=A.aP(b0,g,x.l).w
v=h.a
o=x.p
v=A.H(A.a([A.X(A.w(A.a([A.h(v.c,g,g,g,g,B.b_,g,g),B.aE,A.h(v.d,g,g,g,g,B.J,g,g)],o),B.G,B.h,B.j),1),B.af,B.a6],o),B.u,B.h,B.j,0,g)
n=A.a([A.uO(A.H(A.a([A.x(g,g,B.q,g,g,new A.R(A.rL(q),g,g,g,g,g,B.aq),g,8,B.e3,g,g,g,8),B.af,A.X(A.w(A.a([A.h(s,g,g,g,g,B.a3,g,g),B.aE,A.h(r,g,g,g,g,B.bU,g,g)],o),B.G,B.h,B.j),1)],o),B.G,B.h,B.j,0,g),B.t,B.fs,16,q)],o)
m=h.a
if(m.e)m=m.y!=null||m.z!=null
else m=!1
if(m){m=A.a5(22)
l=A.a([],o)
if(h.a.y!=null)l.push(new C.adR("Propor outro dia","O sinal fica para o dia novo",new C.bOn(h,b0),g))
k=h.a
if(k.y!=null&&k.z!=null)l.push(B.m1)
if(h.a.z!=null)l.push(new C.adR("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bOo(h,b0),g))
B.e.n(n,A.a([B.Z,D.cgj,B.M,A.x(g,A.w(l,B.u,B.h,B.j),B.q,g,g,new A.R(B.ai,g,g,m,g,g,B.z),g,g,g,B.cL,g,g,g)],o))}if(d.length!==0&&a8){m=A.a5(22)
l=A.a([],o)
for(j=0;k=d.length,j<k;++j){k=j===k-1?g:B.h9
i=d[j]
l.push(A.x(g,A.H(A.a([new A.bu(1,B.ak,A.h(i.a,g,g,g,g,B.J,g,g),g),A.h(i.b,g,g,g,g,B.bx,g,g)],o),B.u,B.h,B.j,0,g),B.q,g,g,new A.R(g,g,k,g,g,g,B.z),g,48,g,g,g,g,g))}d=A.a([B.Z,D.cfB,B.M,A.x(g,A.w(l,B.u,B.h,B.j),B.q,g,g,new A.R(B.ai,g,g,m,g,g,B.z),g,g,g,B.cL,g,g,g)],o)
if(!h.a.e&&a0&&a3)B.e.n(d,A.a([B.M,A.H(A.a([D.aAS,A.h(A.aI(t,!0),g,g,g,g,B.bZ,g,g)],o),B.fr,B.h,B.j,0,B.aT)],o))
B.e.n(n,d)}if(a8){d=h.a
a0=d.e
a3=A.h(a0?"PORQU\xca":"PORQU\xca (SE QUISERES)",g,g,g,g,B.aH,g,g)
a8=A.a5(26)
m=A.aX(B.y,1.5)
B.e.n(n,A.a([B.Z,a3,B.M,A.x(B.bi,A.cu(g,B.a9,!1,g,!0,B.x,g,A.cy(),h.d,g,g,g,g,g,2,A.jm(g,B.aJ,g,g,g,g,g,g,!0,B.aJ,g,g,g,g,g,g,!1,g,g,g,g,B.aJ,g,g,g,g,g,g,g,g,B.lw,a0?"Diz ao cliente porque cancelas":"Diz a "+d.f+" o que mudou",g,g,g,g,!0,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g),B.a2,!0,g,!0,g,!1,g,B.aF,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,B.ap,g,g,g,g,g,g,g,g,g,g,g,B.dJ,!0,B.ax,g,B.b8,g,g,g,g),B.q,g,g,new A.R(B.t,g,m,a8,g,g,B.z),g,52,g,B.ft,g,g,g)],o))}n.push(B.Z)
n.push(A.h(p,g,g,g,g,B.bU,g,g))
d=A.dW(A.w(n,B.D,B.h,B.j),B.x,g,B.dd,g,B.aw)
if(a4)a0="Falar com a equipa"
else a0=a9?"Cancelar e perder o sinal":"Cancelar reserva"
a0=A.X(new C.ahb(a0,!0,a4?new C.bOp(h,b0):new C.bOq(h,b0),g),1)
a3=a4?"OK":"Manter reserva"
return A.bI(!0,new A.N(new A.Y(0,0,0,a5.f.d),A.w(A.a([new A.N(K.kT,v,g),new A.cV(1,B.aY,d,g),new A.N(I.o0,A.H(A.a([a0,B.ab,A.X(new C.ahb(a3,!1,new C.bOr(b0),g),1)],o),B.u,B.h,B.j,0,g),g)],o),B.D,B.h,B.I),g),g,B.a0,!1)}}
C.adR.prototype={
t(d){var w=null,v=x.p
return A.fy(!1,w,!0,new A.e9(G.ub,A.H(A.a([A.X(A.w(A.a([A.h(this.c,w,w,w,w,B.a3,w,w),A.h(this.d,w,w,w,w,B.J,w,w)],v),B.G,B.h,B.I),1),B.vW],v),B.u,B.h,B.j,0,w),w),w,!0,w,w,w,w,w,w,w,w,this.e,w,w,w,w,w,w,w)}}
C.ahb.prototype={
t(d){var w,v=null,u=this.e,t=this.c
if(this.d){w=A.hc(v,v,B.t,v,v,v,v,v,v,B.y,v,v,B.it,v,B.ag,B.b9,v,v,B.d_,v)
w=new A.ap(A.hn(A.h(t,2,v,v,v,v,B.a4,v),u,w),v)
u=w}else{w=A.cc(B.S,v,v,B.t,v,B.it,B.ag,v,v,B.d_)
w=new A.ap(A.bG(A.h(t,2,v,v,v,v,B.a4,v),u,w),v)
u=w}return A.aC(u,52,v)}}
C.OP.prototype={
gOx(d){var w=this.b
return J.p(w==null?null:J.i(w,"status"),"open")}}
C.ar3.prototype={
b8(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.F($.d7f().$1(r.e),x.v),k=l.gv(l)
if(k==null)return B.a6
w=k.b
if(k.gOx(0)){l=D.a1l.h(0,w==null?q:J.i(w,"reason"))
return r.a1L("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",B.hf,D.aDf,"Em disputa")}l=w!=null
v=!1
if(l)if(J.p(J.i(w,"status"),p))v=!(!k.gOx(0)&&D.a8e.u(0,k.a))
if(v){l=$.aG
v=J.a7(w)
u=D.a1n.h(0,v.h(w,o))
if(u==null)u=n
v=A.y(v.h(w,m))
return r.a1L(v==null?"":v,l,B.hW,u)}if(!(!k.gOx(0)&&D.a8e.u(0,k.a)))return B.a6
v=x.p
u=A.a([],v)
if(l&&J.p(J.i(w,"status"),p)){l=$.aG
t=J.a7(w)
s=D.a1n.h(0,t.h(w,o))
if(s==null)s=n
t=A.y(t.h(w,m))
B.e.n(u,A.a([r.a1L(t==null?"":t,l,B.hW,s),B.ae],v))}u.push(new A.ap(A.NR(D.aDV,D.ce1,new C.b4F(r,d,e),A.jS(q,q,q,q,q,q,q,q,q,B.a_,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.w(u,B.D,B.h,B.j)},
a1L(d,e,f,g){var w=null,v=A.of(22),u=A.b2(f,e,w,w,22),t=x.p,s=A.a([A.h(g,w,w,w,w,A.aM(w,w,e,w,w,w,w,w,w,w,w,14,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)B.e.n(s,A.a([B.an,A.h(d,w,w,w,w,F.zB,w,w)],t))
return A.x(w,A.H(A.a([u,B.a7,A.X(A.w(s,B.G,B.h,B.j),1)],t),B.G,B.h,B.j,0,w),B.q,w,w,v,w,w,w,B.bq,w,w,w)}}
C.PA.prototype={
P(){return new C.ago(new A.aJ(B.au,$.ac()))}}
C.ago.prototype={
m(){var w=this.e
w.a0$=$.ac()
w.X$=0
this.a8()},
RF(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$RF=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(B.f.B(m.a.a).length<10){r.p(new C.cfh(r))
w=1
break}r.p(new C.cfi(r))
t=4
p=$.Q().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.aG("open_dispute",A.S(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",B.f.B(m.a.a)],x.N,o),o),$async$RF)
case 7:m=r.c
if(m!=null)A.ao(m,!1).ap(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.a9(l)
if(m instanceof A.cM){q=m
r.p(new C.cfj(r,q))}else r.p(new C.cfk(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$RF,v)},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.da(D.a1l,n,n)
m.M(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.ea(m,A.v(m).i("ea<1,2>")).gW(0);v.q();){u=v.d
t=A.h(u.b,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.aG
q=s?B.t:B.y
w.push(A.zS(o,t,new A.P(!0,q,o,o,o,o,o,B.bn,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new C.cfm(p,u),o,s,r,!1,o))}w=A.a([D.ckl,B.aB,D.chi,B.Z,A.eB(B.bp,w,B.q,B.bH,8,8),B.aD,A.cu(o,B.a9,!1,o,!0,B.x,o,A.cy(),p.e,o,o,o,o,o,2,B.Q8,B.a2,!0,o,!0,o,!1,o,B.aF,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ap,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.ax,o,B.b8,o,o,o,o)],n)
v=p.r
if(v!=null)B.e.n(w,A.a([B.M,A.h(v,o,o,o,o,D.c76,o,o)],n))
w.push(B.Z)
n=p.f?o:p.gaZ2()
v=A.cc(B.S,o,o,o,B.eO,o,B.ag,o,o,o)
w.push(new A.ap(A.bG(A.h(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o),n,v),o))
return A.dW(A.w(w,B.D,B.h,B.I),B.x,o,B.Oh,o,B.aw)}}
var z=a.updateTypes(["E<OP?>(aq,c)","PA(K)","E<~>()"])
C.bOn.prototype={
$0(){A.ao(this.b,!1).bt()
this.a.a.y.$0()},
$S:0}
C.bOo.prototype={
$0(){A.ao(this.b,!1).bt()
this.a.a.z.$0()},
$S:0}
C.bOp.prototype={
$0(){A.ao(this.b,!1).bt()
this.a.a.x.$0()},
$S:0}
C.bOq.prototype={
$0(){return A.ao(this.b,!1).ap(B.f.B(this.a.d.a.a))},
$S:0}
C.bOr.prototype={
$0(){return A.ao(this.a,!1).bt()},
$S:0}
C.cJf.prototype={
$2(d,e){return this.aFY(d,e)},
aFY(d,e){var w=0,v=A.n(x.q),u,t=2,s=[],r,q,p,o,n,m
var $async$$2=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=$.Q().b
p===$&&A.b()
w=7
return A.d(p.S("bookings").ak(0,"status, disputes(id, status, reason, resolution, refund_amount, admin_note, created_at)").U("id",e).cj(),$async$$2)
case 7:r=g
if(r==null){u=null
w=1
break}p=x.g.a(J.i(r,"disputes"))
if(p==null)p=B.aj
o=J.bg(p,x.P)
o.ce(0,new C.cJe())
q=o
o=A.a0(J.i(r,"status"))
p=J.aR(q)===0?null:J.fv(q)
u=new C.OP(o,p)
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
C.cJe.prototype={
$2(d,e){var w="created_at"
return B.f.bs(A.a0(J.i(e,w)),A.a0(J.i(d,w)))},
$S:509}
C.cJg.prototype={
$2(d,e){return null},
$S:1521}
C.b4F.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bN(null,new C.b4E(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.ai($.d7f().$1(t.e))
return A.l(null,v)}})
return A.m($async$$0,v)},
$S:1}
C.b4E.prototype={
$1(d){var w=this.a
return new C.PA(w.e,w.f,null)},
$S:z+1}
C.cfh.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
C.cfi.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
C.cfj.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
C.cfk.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
C.cfm.prototype={
$1(d){var w=this.a
return w.p(new C.cfl(w,this.b))},
$S:11}
C.cfl.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(C.ago.prototype,"gaZ2","RF",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.O,[C.ayy,C.a1t,C.OP])
w(A.I,[C.Ch,C.PA])
w(A.Z,[C.aFo,C.ago])
w(A.bR,[C.bOn,C.bOo,C.bOp,C.bOq,C.bOr,C.b4F,C.cfh,C.cfi,C.cfj,C.cfk,C.cfl])
w(A.F,[C.adR,C.ahb])
w(A.cz,[C.cJf,C.cJe,C.cJg])
v(C.ar3,A.eR)
w(A.bx,[C.b4E,C.cfm])})()
A.bC(b.typeUniverse,JSON.parse('{"Ch":{"I":[],"e":[],"f":[]},"aFo":{"Z":["Ch"]},"adR":{"F":[],"e":[],"f":[]},"ahb":{"F":[],"e":[],"f":[]},"PA":{"I":[],"e":[],"f":[]},"ar3":{"I":[],"e":[],"f":[]},"ago":{"Z":["PA"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.A
return{v:w("av<OP?>"),D:w("a1t"),w:w("c1<c,c>"),L:w("r<+(c,c)>"),p:w("r<e>"),j:w("t<@>"),P:w("a4<c,@>"),f:w("a4<@,@>"),l:w("dI"),R:w("ayy"),e:w("pT"),N:w("c"),y:w("C"),z:w("@"),g:w("t<@>?"),Y:w("a4<@,@>?"),q:w("OP?"),H:w("~")}})();(function constants(){D.cgu=new A.D("Recebes de volta",null,B.J,null,null,null,null,null,null,null)
D.aAS=new A.bu(1,B.ak,D.cgu,null)
D.aDf=new A.b5(57450,"HeroiconsSolid",null,!1)
D.aDV=new A.aZ(M.vO,18,null,null,null,null)
D.bJg={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a1l=new A.c1(D.bJg,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bJa={refund_full:0,refund_partial:1,partner_favor:2}
D.a1n=new A.c1(D.bJa,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bJl={confirmed:0,completed:1,payment_overdue:2}
D.a8e=new A.e4(D.bJl,3,A.A("e4<c>"))
D.c76=new A.P(!0,B.hf,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ce1=new A.D("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.cfB=new A.D("AS CONTAS",null,B.aH,null,null,null,null,null,null,null)
D.cgj=new A.D("O QUE PODES FAZER",null,B.aH,null,null,null,null,null,null,null)
D.chi=new A.D("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.zB,null,null,null,null,null,null,null)
D.ckl=new A.D("Abrir disputa",null,B.abd,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"e1E","d7f",()=>B.bo.Nu(0,new C.cJf(),new C.cJg(),x.q,x.N))})()};
(a=>{a["dAZUd9qLO8c2kRJBnJPY8FMi+j8="]=a.current})($__dart_deferred_initializers__);