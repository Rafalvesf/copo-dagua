((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,L,M,C={
aVt(d){return C.dLz(d)},
dLz(a4){var w=0,v=A.n(x.R),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$aVt=A.j(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0=30
a1=48
t=4
i=$.Q().b
i===$&&A.b()
w=7
return A.d(i.S("platform_settings").cs(0).W("id",1).e6(0),$async$aVt)
case 7:r=a6
i=A.aC(J.i(r,"cancellation_penalty_days"))
h=i==null?null:B.l.G(i)
a0=h==null?30:h
i=A.aC(J.i(r,"deposit_refund_window_hours"))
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
return A.d(i.S("bookings").aj(0,"proposals(deposit_refundable), payments(type, status, paid_at, updated_at)").W("id",a4).cb(),$async$aVt)
case 12:n=a6
i=n
m=i==null?null:J.i(i,"proposals")
if(x.j.b(m))e=J.dB(m)?null:J.fH(m)
else e=m
l=e
i=x.Y.a(l)
i=A.dT(i==null?null:J.i(i,"deposit_refundable"))
q=i!==!1
i=n
i=i==null?null:J.i(i,"payments")
x.g.a(i)
i=J.ak(i==null?B.ai:i)
while(i.q()){k=i.gD(i)
if(!J.o(J.i(k,"status"),"paid"))continue
if(J.o(J.i(k,"type"),"deposit")){d=J.i(k,"paid_at")
if(d==null)d=J.i(k,"updated_at")
j=A.cM(A.Y(d==null?"":d))
if(j!=null)p=j}else o=!0}t=2
w=11
break
case 9:t=8
a3=s.pop()
w=11
break
case 8:w=2
break
case 11:u=new C.axE(p,a1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aVt,v)},
axE:function axE(d,e){this.b=d
this.e=e},
a_q(d,e){return C.dN2(d,e)},
dN2(d,a0){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a_q=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
p=$.Q()
o=p.b
o===$&&A.b()
n=x.N
m=x.z
w=7
return A.d(o.aE("booking_cancel_state",A.R(["p_booking_id",d],n,m),m),$async$a_q)
case 7:r=a2
q=!1
t=9
e=J
w=12
return A.d(p.b.aE("booking_cancel_locked",A.R(["p_booking_id",d],n,m),m),$async$a_q)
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
case 11:if(x.f.b(r)){p=A.aC(J.i(r,"paid"))
if(p==null)p=0
o=J.i(r,"held_until")
o=A.cM(A.p(o==null?"":o))
o=o==null?null:o.cP()
n=q
m=J.o(J.i(r,"partial"),!0)
k=A.aC(J.i(r,"partner_keep_pct"))
if(k==null)k=0
j=J.o(J.i(r,"free_refund"),!0)
u=new C.a0X(p,o,n,m,k,j)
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
return A.d(C.aVt(d),$async$a_q)
case 13:i=a2
h=i.b
p=h==null
if(p)o=0
else o=a0==null?0:a0
u=new C.a0X(o,p?null:h.cP().dL(A.eb(0,i.e,0,0,0,0).a),!1,!1,0,!1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$a_q,v)},
dgW(d){return H.WQ[A.e3(d)-1]+" "+A.av(d)+" "+B.b8[A.ap(d)-1]+" \xe0s "+B.f.aP(B.j.k(A.ho(d)),2,"0")+":"+B.f.aP(B.j.k(A.ha(d)),2,"0")},
dd1(d,e,f,g,h,i,j,k,l){return new C.C_(k,j,g,l,i,h,f,e,d,null)},
a0X:function a0X(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
C_:function C_(d,e,f,g,h,i,j,k,l,m){var _=this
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
aEw:function aEw(d){this.d=d
this.c=this.a=null},
bO_:function bO_(d,e){this.a=d
this.b=e},
bO0:function bO0(d,e){this.a=d
this.b=e},
bO1:function bO1(d,e){this.a=d
this.b=e},
bO2:function bO2(d,e){this.a=d
this.b=e},
bO3:function bO3(d){this.a=d},
adg:function adg(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agr:function agr(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
d68(d,e){return new C.aqf(d,e,null)},
Ox:function Ox(d,e){this.a=d
this.b=e},
cFT:function cFT(){},
cFS:function cFS(){},
cFU:function cFU(){},
aqf:function aqf(d,e,f){this.e=d
this.f=e
this.a=f},
b3i:function b3i(d,e,f){this.a=d
this.b=e
this.c=f},
b3h:function b3h(d){this.a=d},
Pg:function Pg(d,e,f){this.c=d
this.d=e
this.a=f},
afH:function afH(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
cdM:function cdM(d){this.a=d},
cdN:function cdN(d){this.a=d},
cdO:function cdO(d,e){this.a=d
this.b=e},
cdP:function cdP(d){this.a=d},
cdR:function cdR(d,e){this.a=d
this.b=e},
cdQ:function cdQ(d,e){this.a=d
this.b=e},
a_A(d,e){var w=0,v=A.n(x.e),u,t,s,r,q,p,o
var $async$a_A=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.alj(),$async$a_A)
case 3:t=$.Q()
s=t.b
s===$&&A.b()
w=4
return A.d(s.S("bookings").aj(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").W("id",d),$async$a_A)
case 4:r=g
w=5
return A.d(t.b.S("payments").aj(0,"booking_id, type, status, amount, paid_at, due_at, provider").W("booking_id",d).vz(0,"created_at"),$async$a_A)
case 5:q=g
t=J.a6(r)
if(t.gY(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.i(t.gJ(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
s=J.cw(s==null?"Parceiro":s)
p=s}else{s=E.cFC(s.a(J.i(t.gJ(r),"events")))
p=s}}if(t.gY(r))o=""
else{s=x.Y.a(J.i(t.gJ(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
o=J.cw(s==null?"":s)}u=E.d0t(p,"Reserva "+(t.gY(r)?"":L.cJd(J.i(t.gJ(r),"booking_number"),o,J.i(t.gJ(r),"reference"))),r,q,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$a_A,v)}},D,E,F
J=c[1]
A=c[0]
B=c[2]
G=c[235]
H=c[411]
I=c[221]
K=c[208]
L=c[149]
M=c[410]
C=a.updateHolder(c[71],C)
D=c[409]
E=c[133]
F=c[192]
C.axE.prototype={}
C.a0X.prototype={}
C.C_.prototype={
R(){return new C.aEw(new A.aK(B.as,$.ab()))}}
C.aEw.prototype={
m(){var w=this.d
w.a0$=$.ab()
w.X$=0
this.a8()},
t(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a.r,e=f.a,d=f.b,a0=d!=null,a1=!a0||new A.aa(Date.now(),0,!1).f0(d),a2=f.c,a3=!a2,a4=!a3||h.a.e,a5=!h.a.e,a6=a5&&f.d&&e>0,a7=a5&&f.f&&!a1&&e>0,a8=!a4,a9=a8&&a5&&!a1&&e>0&&!a6&&!a7
a5=f.e
if(a5===B.l.h6(a5))w=B.l.a7(a5,0)
else{v=B.l.a7(a5,1)
w=A.aZ(v,".",",")}u=a6?B.l.aL(e*a5)/100:0
if(a6)t=e-u
else t=a9?0:e
if(a2){s="J\xe1 est\xe1 pago"
r="Passaram 48 h desde o pagamento: esta reserva j\xe1 n\xe3o pode ser cancelada e o valor n\xe3o \xe9 devolvido. Se precisarem de mudar alguma coisa, falem na conversa."}else{a5=h.a
if(a5.e)if(a4){s="J\xe1 n\xe3o podes cancelar"
r="Depois de aceitares, a reserva s\xf3 pode ser cancelada pelo organizador. Podes propor outro dia ou pedir uma altera\xe7\xe3o."}else{r=e>0&&a0?"O sinal ainda est\xe1 cativo (at\xe9 "+C.dgW(d)+"). Se cancelares, o cliente recebe os "+A.aI(e,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
s="O cliente recebe tudo de volta"}else if(a6){s="Recebes "+A.aI(t,!0)+" de volta"
r="Pagaste h\xe1 mais de 48 h. Podes cancelar, mas a taxa de servi\xe7o n\xe3o \xe9 devolvida e "+w+" % do valor fica para "+h.a.f+" pelo cancelamento."}else if(a7){r="Cancelas dentro do prazo de "+a5.f+": recebes os "+A.aI(e,!0)+" de volta. A taxa de servi\xe7o n\xe3o \xe9 devolvida."
s="Ainda recebes o valor de volta"}else if(a9){s="Perdes o sinal de "+A.aI(e,!0)
r="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+h.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(e>0&&a0){r="Pagaste h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.dgW(d)+", recebes os "+A.aI(e,!0)+" de volta."
s="Ainda recebes tudo de volta"}else{r="Se cancelares, "+a5.f+" \xe9 avisado e a reserva fica sem efeito."
s="Ainda n\xe3o pagaste nada"}}q=!a8||a9?B.h0:B.ej
if(a4)p="Se n\xe3o conseguires mesmo fazer o evento, fala com a equipa \xc0 Nossa!."
else{d=h.a
if(d.e)p="O cliente \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
else{d=e>0&&a1&&a0?"Depois dessa hora, o sinal deixa de ser devolvido. Esta a\xe7\xe3o n\xe3o pode ser desfeita.":d.f+" \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
p=d}}d=A.a([],x.L)
a0=e>0
if(a0){if(!a3||a6||a7)a5="Pago"
else a5=h.a.e?"Sinal pago pelo cliente":"Sinal pago"
d.push(new A.V(a5,A.aI(e,!0)))}if(a6)d.push(new A.V("Para "+h.a.f+" ("+w+" %)","\u2212"+A.aI(u,!0)))
if(h.a.e&&a0)d.push(new A.V("Devolvido ao cliente",A.aI(e,!0)))
a5=h.a
if(!a5.e){v=a5.w
v=(v==null?0:v)>0}else v=!1
if(v){a5=a5.w
a5.toString
d.push(new A.V("Resto ("+A.aI(a5,!0)+")","J\xe1 n\xe3o pagas"))}a5=A.aP(b0,g,x.l).w
v=h.a
o=x.p
v=A.I(A.a([A.X(A.w(A.a([A.h(v.c,g,g,g,g,B.b2,g,g),B.aN,A.h(v.d,g,g,g,g,B.L,g,g)],o),B.G,B.h,B.k),1),B.ad,B.aa],o),B.u,B.h,B.k,0,g)
n=A.a([A.qk(A.I(A.a([A.y(g,g,B.r,g,g,new A.S(A.rE(q),g,g,g,g,g,B.aq),g,8,B.eb,g,g,g,8),B.ad,A.X(A.w(A.a([A.h(s,g,g,g,g,B.a5,g,g),B.aN,A.h(r,g,g,g,g,B.bQ,g,g)],o),B.G,B.h,B.k),1)],o),B.G,B.h,B.k,0,g),B.t,B.fk,16,q)],o)
m=h.a
if(m.e)m=m.y!=null||m.z!=null
else m=!1
if(m){m=A.a5(22)
l=A.a([],o)
if(h.a.y!=null)l.push(new C.adg("Propor outro dia","O sinal fica para o dia novo",new C.bO_(h,b0),g))
k=h.a
if(k.y!=null&&k.z!=null)l.push(B.lJ)
if(h.a.z!=null)l.push(new C.adg("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bO0(h,b0),g))
B.e.n(n,A.a([B.Z,D.ce2,B.M,A.y(g,A.w(l,B.u,B.h,B.k),B.r,g,g,new A.S(B.al,g,g,m,g,g,B.z),g,g,g,B.cI,g,g,g)],o))}if(d.length!==0&&a8){m=A.a5(22)
l=A.a([],o)
for(j=0;k=d.length,j<k;++j){k=j===k-1?g:B.h2
i=d[j]
l.push(A.y(g,A.I(A.a([new A.bD(1,B.an,A.h(i.a,g,g,g,g,B.L,g,g),g),A.h(i.b,g,g,g,g,B.bH,g,g)],o),B.u,B.h,B.k,0,g),B.r,g,g,new A.S(g,g,k,g,g,g,B.z),g,48,g,g,g,g,g))}d=A.a([B.Z,D.cdn,B.M,A.y(g,A.w(l,B.u,B.h,B.k),B.r,g,g,new A.S(B.al,g,g,m,g,g,B.z),g,g,g,B.cI,g,g,g)],o)
if(!h.a.e&&a0&&a3)B.e.n(d,A.a([B.M,A.I(A.a([D.azK,A.h(A.aI(t,!0),g,g,g,g,B.cc,g,g)],o),B.eT,B.h,B.k,0,B.aP)],o))
B.e.n(n,d)}if(a8){d=h.a
a0=d.e
a3=A.h(a0?"PORQU\xca":"PORQU\xca (SE QUISERES)",g,g,g,g,B.aF,g,g)
a8=A.a5(26)
m=A.b_(B.y,1.5)
B.e.n(n,A.a([B.Z,a3,B.M,A.y(B.bl,A.cu(g,B.ab,!1,g,!0,B.x,g,A.cA(),h.d,g,g,g,g,g,2,A.j6(g,B.aL,g,g,g,g,g,g,!0,B.aL,g,g,g,g,g,g,!1,g,g,g,g,B.aL,g,g,g,g,g,g,g,g,B.le,a0?"Diz ao cliente porque cancelas":"Diz a "+d.f+" o que mudou",g,g,g,g,!0,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g),B.a1,!0,g,!0,g,!1,g,B.aE,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,B.ao,g,g,g,g,g,g,g,g,g,g,g,B.dT,!0,B.az,g,B.b7,g,g,g,g),B.r,g,g,new A.S(B.t,g,m,a8,g,g,B.z),g,52,g,B.fl,g,g,g)],o))}n.push(B.Z)
n.push(A.h(p,g,g,g,g,B.bQ,g,g))
d=A.dW(A.w(n,B.E,B.h,B.k),B.x,g,B.dZ,g,B.av)
if(a4)a0="Falar com a equipa"
else a0=a9?"Cancelar e perder o sinal":"Cancelar reserva"
a0=A.X(new C.agr(a0,!0,a4?new C.bO1(h,b0):new C.bO2(h,b0),g),1)
a3=a4?"OK":"Manter reserva"
return A.bG(!0,new A.O(new A.a_(0,0,0,a5.f.d),A.w(A.a([new A.O(K.kG,v,g),new A.d0(1,B.b6,d,g),new A.O(I.nG,A.I(A.a([a0,B.ac,A.X(new C.agr(a3,!1,new C.bO3(b0),g),1)],o),B.u,B.h,B.k,0,g),g)],o),B.E,B.h,B.I),g),g,B.Y,!1)}}
C.adg.prototype={
t(d){var w=null,v=x.p
return A.fz(!1,w,!0,new A.e1(G.tU,A.I(A.a([A.X(A.w(A.a([A.h(this.c,w,w,w,w,B.a5,w,w),A.h(this.d,w,w,w,w,B.L,w,w)],v),B.G,B.h,B.I),1),B.vH],v),B.u,B.h,B.k,0,w),w),w,!0,w,w,w,w,w,w,w,w,this.e,w,w,w,w,w,w,w)}}
C.agr.prototype={
t(d){var w,v=null,u=this.e,t=this.c
if(this.d){w=A.h9(v,v,B.t,v,v,v,v,v,v,B.y,v,v,B.ic,v,B.af,B.ba,v,v,B.cU,v)
w=new A.an(A.hl(A.h(t,2,v,v,v,v,B.a4,v),u,w),v)
u=w}else{w=A.c9(B.a2,v,v,B.t,v,B.ic,B.af,v,v,B.cU)
w=new A.an(A.bC(A.h(t,2,v,v,v,v,B.a4,v),u,w),v)
u=w}return A.aB(u,52,v)}}
C.Ox.prototype={
gNT(d){var w=this.b
return J.o(w==null?null:J.i(w,"status"),"open")}}
C.aqf.prototype={
b8(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.F($.d3f().$1(r.e),x.v),k=l.gv(l)
if(k==null)return B.aa
w=k.b
if(k.gNT(0)){l=D.a0Z.h(0,w==null?q:J.i(w,"reason"))
return r.a15("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",B.h6,D.aCb,"Em disputa")}l=w!=null
v=!1
if(l)if(J.o(J.i(w,"status"),p))v=!(!k.gNT(0)&&D.a7O.u(0,k.a))
if(v){l=$.ay
v=J.a6(w)
u=D.a10.h(0,v.h(w,o))
if(u==null)u=n
v=A.x(v.h(w,m))
return r.a15(v==null?"":v,l,B.hM,u)}if(!(!k.gNT(0)&&D.a7O.u(0,k.a)))return B.aa
v=x.p
u=A.a([],v)
if(l&&J.o(J.i(w,"status"),p)){l=$.ay
t=J.a6(w)
s=D.a10.h(0,t.h(w,o))
if(s==null)s=n
t=A.x(t.h(w,m))
B.e.n(u,A.a([r.a15(t==null?"":t,l,B.hM,s),B.ae],v))}u.push(new A.an(A.NA(D.aCS,D.cbS,new C.b3i(r,d,e),A.jR(q,q,q,q,q,q,q,q,q,B.a_,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.w(u,B.E,B.h,B.k)},
a15(d,e,f,g){var w=null,v=A.lw(22),u=A.aW(f,e,w,w,22),t=x.p,s=A.a([A.h(g,w,w,w,w,A.aM(w,w,e,w,w,w,w,w,w,w,w,14,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)B.e.n(s,A.a([B.aw,A.h(d,w,w,w,w,F.zn,w,w)],t))
return A.y(w,A.I(A.a([u,B.ag,A.X(A.w(s,B.G,B.h,B.k),1)],t),B.G,B.h,B.k,0,w),B.r,w,w,v,w,w,w,B.bs,w,w,w)}}
C.Pg.prototype={
R(){return new C.afH(new A.aK(B.as,$.ab()))}}
C.afH.prototype={
m(){var w=this.e
w.a0$=$.ab()
w.X$=0
this.a8()},
R1(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$R1=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(B.f.B(m.a.a).length<10){r.p(new C.cdM(r))
w=1
break}r.p(new C.cdN(r))
t=4
p=$.Q().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.aE("open_dispute",A.R(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",B.f.B(m.a.a)],x.N,o),o),$async$R1)
case 7:m=r.c
if(m!=null)A.ao(m,!1).an(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.a9(l)
if(m instanceof A.cQ){q=m
r.p(new C.cdO(r,q))}else r.p(new C.cdP(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$R1,v)},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.d7(D.a0Z,n,n)
m.K(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.eq(m,A.u(m).i("eq<1,2>")).gV(0);v.q();){u=v.d
t=A.h(u.b,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.ay
q=s?B.t:B.y
w.push(A.rW(o,t,new A.P(!0,q,o,o,o,o,o,B.bj,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new C.cdR(p,u),o,s,r,!1,o))}w=A.a([D.chQ,B.aD,D.cf0,B.Z,A.eo(B.bk,w,B.r,B.br,8,8),B.aC,A.cu(o,B.ab,!1,o,!0,B.x,o,A.cA(),p.e,o,o,o,o,o,2,B.PN,B.a1,!0,o,!0,o,!1,o,B.aE,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ao,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.az,o,B.b7,o,o,o,o)],n)
v=p.r
if(v!=null)B.e.n(w,A.a([B.M,A.h(v,o,o,o,o,D.c54,o,o)],n))
w.push(B.Z)
n=p.f?o:p.gaXG()
v=A.c9(B.a2,o,o,o,B.eJ,o,B.af,o,o,o)
w.push(new A.an(A.bC(A.h(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o),n,v),o))
return A.dW(A.w(w,B.E,B.h,B.I),B.x,o,B.NR,o,B.av)}}
var z=a.updateTypes(["D<Ox?>(at,c)","Pg(M)","D<~>()"])
C.bO_.prototype={
$0(){A.ao(this.b,!1).bq()
this.a.a.y.$0()},
$S:0}
C.bO0.prototype={
$0(){A.ao(this.b,!1).bq()
this.a.a.z.$0()},
$S:0}
C.bO1.prototype={
$0(){A.ao(this.b,!1).bq()
this.a.a.x.$0()},
$S:0}
C.bO2.prototype={
$0(){return A.ao(this.b,!1).an(B.f.B(this.a.d.a.a))},
$S:0}
C.bO3.prototype={
$0(){return A.ao(this.a,!1).bq()},
$S:0}
C.cFT.prototype={
$2(d,e){return this.aEW(d,e)},
aEW(d,e){var w=0,v=A.n(x.q),u,t=2,s=[],r,q,p,o,n,m
var $async$$2=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=$.Q().b
p===$&&A.b()
w=7
return A.d(p.S("bookings").aj(0,"status, disputes(id, status, reason, resolution, refund_amount, admin_note, created_at)").W("id",e).cb(),$async$$2)
case 7:r=g
if(r==null){u=null
w=1
break}p=x.g.a(J.i(r,"disputes"))
if(p==null)p=B.ai
o=J.bc(p,x.P)
o.cj(0,new C.cFS())
q=o
o=A.Y(J.i(r,"status"))
p=J.aS(q)===0?null:J.fH(q)
u=new C.Ox(o,p)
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
C.cFS.prototype={
$2(d,e){var w="created_at"
return B.f.by(A.Y(J.i(e,w)),A.Y(J.i(d,w)))},
$S:498}
C.cFU.prototype={
$2(d,e){return null},
$S:1489}
C.b3i.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bM(null,new C.b3h(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.ak($.d3f().$1(t.e))
return A.l(null,v)}})
return A.m($async$$0,v)},
$S:1}
C.b3h.prototype={
$1(d){var w=this.a
return new C.Pg(w.e,w.f,null)},
$S:z+1}
C.cdM.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
C.cdN.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
C.cdO.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
C.cdP.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
C.cdR.prototype={
$1(d){var w=this.a
return w.p(new C.cdQ(w,this.b))},
$S:10}
C.cdQ.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(C.afH.prototype,"gaXG","R1",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.N,[C.axE,C.a0X,C.Ox])
w(A.J,[C.C_,C.Pg])
w(A.a2,[C.aEw,C.afH])
w(A.bS,[C.bO_,C.bO0,C.bO1,C.bO2,C.bO3,C.b3i,C.cdM,C.cdN,C.cdO,C.cdP,C.cdQ])
w(A.G,[C.adg,C.agr])
w(A.cC,[C.cFT,C.cFS,C.cFU])
v(C.aqf,A.eV)
w(A.bu,[C.b3h,C.cdR])})()
A.bF(b.typeUniverse,JSON.parse('{"C_":{"J":[],"e":[],"f":[]},"aEw":{"a2":["C_"]},"adg":{"G":[],"e":[],"f":[]},"agr":{"G":[],"e":[],"f":[]},"Pg":{"J":[],"e":[],"f":[]},"aqf":{"J":[],"e":[],"f":[]},"afH":{"a2":["Pg"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.B
return{v:w("ax<Ox?>"),D:w("a0X"),w:w("c8<c,c>"),L:w("r<+(c,c)>"),p:w("r<e>"),j:w("t<@>"),P:w("a4<c,@>"),f:w("a4<@,@>"),l:w("dI"),R:w("axE"),e:w("lU"),N:w("c"),y:w("C"),z:w("@"),g:w("t<@>?"),Y:w("a4<@,@>?"),q:w("Ox?"),H:w("~")}})();(function constants(){D.ced=new A.E("Recebes de volta",null,B.L,null,null,null,null,null,null,null)
D.azK=new A.bD(1,B.an,D.ced,null)
D.aCb=new A.b3(57450,"HeroiconsSolid",null,!1)
D.aCS=new A.b0(M.vx,18,null,null,null,null)
D.bHZ={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a0Z=new A.c8(D.bHZ,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bHS={refund_full:0,refund_partial:1,partner_favor:2}
D.a10=new A.c8(D.bHS,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bI3={confirmed:0,completed:1,payment_overdue:2}
D.a7O=new A.eh(D.bI3,3,A.B("eh<c>"))
D.c54=new A.P(!0,B.h6,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbS=new A.E("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.cdn=new A.E("AS CONTAS",null,B.aF,null,null,null,null,null,null,null)
D.ce2=new A.E("O QUE PODES FAZER",null,B.aF,null,null,null,null,null,null,null)
D.cf0=new A.E("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.zn,null,null,null,null,null,null,null)
D.chQ=new A.E("Abrir disputa",null,B.tc,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"dY5","d3f",()=>B.bw.MT(0,new C.cFT(),new C.cFU(),x.q,x.N))})()};
(a=>{a["n/uBz3pDWUfME2WE1Rumi/sMh1U="]=a.current})($__dart_deferred_initializers__);