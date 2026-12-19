((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,L,M,C={
aSd(d){return C.dBA(d)},
dBA(a4){var w=0,v=A.m(x.R),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$aSd=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0=30
a1=48
t=4
i=$.P().b
i===$&&A.b()
w=7
return A.d(i.T("platform_settings").cv(0).X("id",1).eb(0),$async$aSd)
case 7:r=a6
i=A.ax(J.h(r,"cancellation_penalty_days"))
h=i==null?null:B.l.G(i)
a0=h==null?30:h
i=A.ax(J.h(r,"deposit_refund_window_hours"))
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
i=$.P().b
i===$&&A.b()
w=12
return A.d(i.T("bookings").ao(0,"proposals(deposit_refundable), payments(type, status, paid_at, updated_at)").X("id",a4).cd(),$async$aSd)
case 12:n=a6
i=n
m=i==null?null:J.h(i,"proposals")
if(x.j.b(m))e=J.du(m)?null:J.fb(m)
else e=m
l=e
i=x.Y.a(l)
i=A.dK(i==null?null:J.h(i,"deposit_refundable"))
q=i!==!1
i=n
i=i==null?null:J.h(i,"payments")
x.g.a(i)
i=J.al(i==null?B.ai:i)
while(i.q()){k=i.gC(i)
if(!J.n(J.h(k,"status"),"paid"))continue
if(J.n(J.h(k,"type"),"deposit")){d=J.h(k,"paid_at")
if(d==null)d=J.h(k,"updated_at")
j=A.cK(A.Z(d==null?"":d))
if(j!=null)p=j}else o=!0}t=2
w=11
break
case 9:t=8
a3=s.pop()
w=11
break
case 8:w=2
break
case 11:u=new C.auZ(p,a1)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aSd,v)},
auZ:function auZ(d,e){this.b=d
this.e=e},
YT(d,e){return C.dD2(d,e)},
dD2(d,a0){var w=0,v=A.m(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$YT=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
p=$.P()
o=p.b
o===$&&A.b()
n=x.N
m=x.z
w=7
return A.d(o.aB("booking_cancel_state",A.T(["p_booking_id",d],n,m),m),$async$YT)
case 7:r=a2
q=!1
t=9
e=J
w=12
return A.d(p.b.aB("booking_cancel_locked",A.T(["p_booking_id",d],n,m),m),$async$YT)
case 12:q=e.n(a2,!0)
t=4
w=11
break
case 9:t=8
g=s.pop()
w=11
break
case 8:w=4
break
case 11:if(x.f.b(r)){p=A.ax(J.h(r,"paid"))
if(p==null)p=0
o=J.h(r,"held_until")
o=A.cK(A.o(o==null?"":o))
o=o==null?null:o.cQ()
n=q
m=J.n(J.h(r,"partial"),!0)
k=A.ax(J.h(r,"partner_keep_pct"))
if(k==null)k=0
j=J.n(J.h(r,"free_refund"),!0)
u=new C.a_u(p,o,n,m,k,j)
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
return A.d(C.aSd(d),$async$YT)
case 13:i=a2
h=i.b
p=h==null
if(p)o=0
else o=a0==null?0:a0
u=new C.a_u(o,p?null:h.cQ().e2(A.eL(0,i.e,0,0,0,0).a),!1,!1,0,!1)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$YT,v)},
d8C(d){return H.Wm[A.dV(d)-1]+" "+A.av(d)+" "+B.b9[A.an(d)-1]+" \xe0s "+B.f.aM(B.j.j(A.h9(d)),2,"0")+":"+B.f.aM(B.j.j(A.h1(d)),2,"0")},
d4N(d,e,f,g,h,i,j,k,l){return new C.Bn(k,j,g,l,i,h,f,e,d,null)},
a_u:function a_u(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
Bn:function Bn(d,e,f,g,h,i,j,k,l,m){var _=this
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
aBk:function aBk(d){this.d=d
this.c=this.a=null},
bGQ:function bGQ(d,e){this.a=d
this.b=e},
bGR:function bGR(d,e){this.a=d
this.b=e},
bGS:function bGS(d,e){this.a=d
this.b=e},
bGT:function bGT(d,e){this.a=d
this.b=e},
bGU:function bGU(d){this.a=d},
abt:function abt(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeF:function aeF(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cZs(d,e){return new C.aoi(d,e,null)},
No:function No(d,e){this.a=d
this.b=e},
cyV:function cyV(){},
cyU:function cyU(){},
cyW:function cyW(){},
aoi:function aoi(d,e,f){this.e=d
this.f=e
this.a=f},
b_x:function b_x(d,e,f){this.a=d
this.b=e
this.c=f},
b_w:function b_w(d){this.a=d},
O8:function O8(d,e,f){this.c=d
this.d=e
this.a=f},
adU:function adU(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
c6p:function c6p(d){this.a=d},
c6q:function c6q(d){this.a=d},
c6r:function c6r(d,e){this.a=d
this.b=e},
c6s:function c6s(d){this.a=d},
c6u:function c6u(d,e){this.a=d
this.b=e},
c6t:function c6t(d,e){this.a=d
this.b=e},
Z2(d,e){var w=0,v=A.m(x.e),u,t,s,r,q,p,o
var $async$Z2=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.aRW(),$async$Z2)
case 3:t=$.P()
s=t.b
s===$&&A.b()
w=4
return A.d(s.T("bookings").ao(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").X("id",d),$async$Z2)
case 4:r=g
w=5
return A.d(t.b.T("payments").ao(0,"booking_id, type, status, amount, paid_at, due_at, provider").X("booking_id",d).FH(0,"created_at"),$async$Z2)
case 5:q=g
t=J.a4(r)
if(t.gZ(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.h(t.gN(r),"partner_profiles"))
s=s==null?null:J.h(s,"business_name")
s=J.cX(s==null?"Parceiro":s)
p=s}else{s=E.cU6(s.a(J.h(t.gN(r),"events")))
p=s}}if(t.gZ(r))o=""
else{s=x.Y.a(J.h(t.gN(r),"partner_profiles"))
s=s==null?null:J.h(s,"business_name")
o=J.cX(s==null?"":s)}u=E.d6h(p,"Reserva "+(t.gZ(r)?"":L.cC8(J.h(t.gN(r),"booking_number"),o,J.h(t.gN(r),"reference"))),r,q,e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Z2,v)}},D,E,F
J=c[1]
A=c[0]
B=c[2]
G=c[220]
H=c[400]
I=c[205]
K=c[230]
L=c[130]
M=c[399]
C=a.updateHolder(c[70],C)
D=c[398]
E=c[112]
F=c[189]
C.auZ.prototype={}
C.a_u.prototype={}
C.Bn.prototype={
R(){return new C.aBk(new A.aG(B.as,$.a8()))}}
C.aBk.prototype={
m(){var w=this.d
w.U$=$.a8()
w.W$=0
this.a7()},
t(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a.r,e=f.a,d=f.b,a0=d!=null,a1=!a0||new A.aa(Date.now(),0,!1).eZ(d),a2=f.c,a3=!a2,a4=!a3||h.a.e,a5=!h.a.e,a6=a5&&f.d&&e>0,a7=a5&&f.f&&!a1&&e>0,a8=!a4,a9=a8&&a5&&!a1&&e>0&&!a6&&!a7
a5=f.e
if(a5===B.l.fl(a5))w=B.l.a5(a5,0)
else{v=B.l.a5(a5,1)
w=A.b3(v,".",",")}u=a6?B.l.aF(e*a5)/100:0
if(a6)t=e-u
else t=a9?0:e
if(a2){s="J\xe1 est\xe1 pago"
r="Passaram 48 h desde o pagamento: esta reserva j\xe1 n\xe3o pode ser cancelada e o valor n\xe3o \xe9 devolvido. Se precisarem de mudar alguma coisa, falem na conversa."}else{a5=h.a
if(a5.e)if(a4){s="J\xe1 n\xe3o podes cancelar"
r="Depois de aceitares, a reserva s\xf3 pode ser cancelada pelo organizador. Podes propor outro dia ou pedir uma altera\xe7\xe3o."}else{r=e>0&&a0?"O sinal ainda est\xe1 cativo (at\xe9 "+C.d8C(d)+"). Se cancelares, o cliente recebe os "+A.aK(e,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
s="O cliente recebe tudo de volta"}else if(a6){s="Recebes "+A.aK(t,!0)+" de volta"
r="Pagaste h\xe1 mais de 48 h. Podes cancelar, mas a taxa de servi\xe7o n\xe3o \xe9 devolvida e "+w+" % do valor fica para "+h.a.f+" pelo cancelamento."}else if(a7){r="Cancelas dentro do prazo de "+a5.f+": recebes os "+A.aK(e,!0)+" de volta. A taxa de servi\xe7o n\xe3o \xe9 devolvida."
s="Ainda recebes o valor de volta"}else if(a9){s="Perdes o sinal de "+A.aK(e,!0)
r="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+h.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(e>0&&a0){r="Pagaste h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.d8C(d)+", recebes os "+A.aK(e,!0)+" de volta."
s="Ainda recebes tudo de volta"}else{r="Se cancelares, "+a5.f+" \xe9 avisado e a reserva fica sem efeito."
s="Ainda n\xe3o pagaste nada"}}q=!a8||a9?B.fW:B.ed
if(a4)p="Se n\xe3o conseguires mesmo fazer o evento, fala com a equipa \xc0 Nossa!."
else{d=h.a
if(d.e)p="O cliente \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
else{d=e>0&&a1&&a0?"Depois dessa hora, o sinal deixa de ser devolvido. Esta a\xe7\xe3o n\xe3o pode ser desfeita.":d.f+" \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
p=d}}d=A.a([],x.L)
a0=e>0
if(a0){if(!a3||a6||a7)a5="Pago"
else a5=h.a.e?"Sinal pago pelo cliente":"Sinal pago"
d.push(new A.S(a5,A.aK(e,!0)))}if(a6)d.push(new A.S("Para "+h.a.f+" ("+w+" %)","\u2212"+A.aK(u,!0)))
if(h.a.e&&a0)d.push(new A.S("Devolvido ao cliente",A.aK(e,!0)))
a5=h.a
if(!a5.e){v=a5.w
v=(v==null?0:v)>0}else v=!1
if(v){a5=a5.w
a5.toString
d.push(new A.S("Resto ("+A.aK(a5,!0)+")","J\xe1 n\xe3o pagas"))}a5=A.aM(b0,g,x.l).w
v=h.a
o=x.p
v=A.D(A.a([A.W(A.v(A.a([A.f(v.c,g,g,g,g,B.aZ,g,g),B.aO,A.f(v.d,g,g,g,g,B.L,g,g)],o),B.G,B.h,B.k),1),B.af,B.aa],o),B.u,B.h,B.k,0,g)
n=A.a([A.q1(A.D(A.a([A.w(g,g,B.r,g,g,new A.Q(A.rf(q),g,g,g,g,g,B.aq),g,8,B.e5,g,g,g,8),B.af,A.W(A.v(A.a([A.f(s,g,g,g,g,B.a5,g,g),B.aO,A.f(r,g,g,g,g,B.bQ,g,g)],o),B.G,B.h,B.k),1)],o),B.G,B.h,B.k,0,g),B.t,B.fd,16,q)],o)
m=h.a
if(m.e)m=m.y!=null||m.z!=null
else m=!1
if(m){m=A.a3(22)
l=A.a([],o)
if(h.a.y!=null)l.push(new C.abt("Propor outro dia","O sinal fica para o dia novo",new C.bGQ(h,b0),g))
k=h.a
if(k.y!=null&&k.z!=null)l.push(B.lC)
if(h.a.z!=null)l.push(new C.abt("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bGR(h,b0),g))
B.e.p(n,A.a([B.a0,D.cdF,B.M,A.w(g,A.v(l,B.u,B.h,B.k),B.r,g,g,new A.Q(B.am,g,g,m,g,g,B.z),g,g,g,B.cE,g,g,g)],o))}if(d.length!==0&&a8){m=A.a3(22)
l=A.a([],o)
for(j=0;k=d.length,j<k;++j){k=j===k-1?g:B.fY
i=d[j]
l.push(A.w(g,A.D(A.a([new A.bt(1,B.al,A.f(i.a,g,g,g,g,B.L,g,g),g),A.f(i.b,g,g,g,g,B.bJ,g,g)],o),B.u,B.h,B.k,0,g),B.r,g,g,new A.Q(g,g,k,g,g,g,B.z),g,48,g,g,g,g,g))}d=A.a([B.a0,D.ccZ,B.M,A.w(g,A.v(l,B.u,B.h,B.k),B.r,g,g,new A.Q(B.am,g,g,m,g,g,B.z),g,g,g,B.cE,g,g,g)],o)
if(!h.a.e&&a0&&a3)B.e.p(d,A.a([B.M,A.D(A.a([D.azb,A.f(A.aK(t,!0),g,g,g,g,B.c9,g,g)],o),B.eM,B.h,B.k,0,B.aQ)],o))
B.e.p(n,d)}if(a8){d=h.a
a0=d.e
a3=A.f(a0?"PORQU\xca":"PORQU\xca (SE QUISERES)",g,g,g,g,B.aF,g,g)
a8=A.a3(26)
m=A.aR(B.y,1.5)
B.e.p(n,A.a([B.a0,a3,B.M,A.w(B.bi,A.cr(g,B.ac,!1,g,!0,B.x,g,A.ct(),h.d,g,g,g,g,g,2,A.iU(g,B.aM,g,g,g,g,g,g,!0,B.aM,g,g,g,g,g,g,!1,g,g,g,g,B.aM,g,g,g,g,g,g,g,g,B.l6,a0?"Diz ao cliente porque cancelas":"Diz a "+d.f+" o que mudou",g,g,g,g,!0,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g),B.a2,!0,g,!0,g,!1,g,B.aE,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,B.ap,g,g,g,g,g,g,g,g,g,g,g,B.dO,!0,B.az,g,B.b7,g,g,g,g),B.r,g,g,new A.Q(B.t,g,m,a8,g,g,B.z),g,52,g,B.fe,g,g,g)],o))}n.push(B.a0)
n.push(A.f(p,g,g,g,g,B.bQ,g,g))
d=A.dM(A.v(n,B.E,B.h,B.k),B.x,g,B.dX,g,B.av)
if(a4)a0="Falar com a equipa"
else a0=a9?"Cancelar e perder o sinal":"Cancelar reserva"
a0=A.W(new C.aeF(a0,!0,a4?new C.bGS(h,b0):new C.bGT(h,b0),g),1)
a3=a4?"OK":"Manter reserva"
return A.bE(!0,new A.N(new A.Y(0,0,0,a5.f.d),A.v(A.a([new A.N(K.ky,v,g),new A.d_(1,B.b8,d,g),new A.N(I.ny,A.D(A.a([a0,B.ab,A.W(new C.aeF(a3,!1,new C.bGU(b0),g),1)],o),B.u,B.h,B.k,0,g),g)],o),B.E,B.h,B.I),g),g,B.a_,!1)}}
C.abt.prototype={
t(d){var w=null,v=x.p
return A.fq(!1,w,!0,new A.dZ(G.tG,A.D(A.a([A.W(A.v(A.a([A.f(this.c,w,w,w,w,B.a5,w,w),A.f(this.d,w,w,w,w,B.L,w,w)],v),B.G,B.h,B.I),1),B.vl],v),B.u,B.h,B.k,0,w),w),w,!0,w,w,w,w,w,w,w,w,this.e,w,w,w,w,w,w,w)}}
C.aeF.prototype={
t(d){var w,v=null,u=this.e,t=this.c
if(this.d){w=A.fP(v,v,B.t,v,v,v,v,v,v,B.y,v,v,B.ia,v,B.ae,B.b6,v,v,B.cR,v)
w=new A.ak(A.h0(A.f(t,2,v,v,v,v,B.a4,v),u,w),v)
u=w}else{w=A.c5(B.Y,v,v,B.t,v,B.ia,B.ae,v,v,B.cR)
w=new A.ak(A.bx(A.f(t,2,v,v,v,v,B.a4,v),u,w),v)
u=w}return A.aB(u,52,v)}}
C.No.prototype={
gNl(d){var w=this.b
return J.n(w==null?null:J.h(w,"status"),"open")}}
C.aoi.prototype={
b8(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.F($.cWE().$1(r.e),x.v),k=l.gu(l)
if(k==null)return B.aa
w=k.b
if(k.gNl(0)){l=D.a0v.h(0,w==null?q:J.h(w,"reason"))
return r.a0c("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",B.h2,D.aBA,"Em disputa")}l=w!=null
v=!1
if(l)if(J.n(J.h(w,"status"),p))v=!(!k.gNl(0)&&D.a7e.v(0,k.a))
if(v){l=$.az
v=J.a4(w)
u=D.a0x.h(0,v.h(w,o))
if(u==null)u=n
v=A.x(v.h(w,m))
return r.a0c(v==null?"":v,l,B.hH,u)}if(!(!k.gNl(0)&&D.a7e.v(0,k.a)))return B.aa
v=x.p
u=A.a([],v)
if(l&&J.n(J.h(w,"status"),p)){l=$.az
t=J.a4(w)
s=D.a0x.h(0,t.h(w,o))
if(s==null)s=n
t=A.x(t.h(w,m))
B.e.p(u,A.a([r.a0c(t==null?"":t,l,B.hH,s),B.ad],v))}u.push(new A.ak(A.Ms(D.aCg,D.cbs,new C.b_x(r,d,e),A.jD(q,q,q,q,q,q,q,q,q,B.Z,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.v(u,B.E,B.h,B.k)},
a0c(d,e,f,g){var w=null,v=A.le(22),u=A.aX(f,e,w,w,22),t=x.p,s=A.a([A.f(g,w,w,w,w,A.aI(w,w,e,w,w,w,w,w,w,w,w,14,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)B.e.p(s,A.a([B.aw,A.f(d,w,w,w,w,F.z0,w,w)],t))
return A.w(w,A.D(A.a([u,B.ag,A.W(A.v(s,B.G,B.h,B.k),1)],t),B.G,B.h,B.k,0,w),B.r,w,w,v,w,w,w,B.br,w,w,w)}}
C.O8.prototype={
R(){return new C.adU(new A.aG(B.as,$.a8()))}}
C.adU.prototype={
m(){var w=this.e
w.U$=$.a8()
w.W$=0
this.a7()},
Qn(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Qn=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(B.f.B(m.a.a).length<10){r.n(new C.c6p(r))
w=1
break}r.n(new C.c6q(r))
t=4
p=$.P().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.aB("open_dispute",A.T(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",B.f.B(m.a.a)],x.N,o),o),$async$Qn)
case 7:m=r.c
if(m!=null)A.am(m,!1).an(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.ad(l)
if(m instanceof A.cL){q=m
r.n(new C.c6r(r,q))}else r.n(new C.c6s(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Qn,v)},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.d9(D.a0v,n,n)
m.M(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.eE(m,A.t(m).i("eE<1,2>")).gY(0);v.q();){u=v.d
t=A.f(u.b,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.az
q=s?B.t:B.y
w.push(A.rt(o,t,new A.M(!0,q,o,o,o,o,o,B.bj,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new C.c6u(p,u),o,s,r,!1,o))}w=A.a([D.chz,B.aB,D.ceF,B.a0,A.em(B.bk,w,B.r,B.bs,8,8),B.aD,A.cr(o,B.ac,!1,o,!0,B.x,o,A.ct(),p.e,o,o,o,o,o,2,B.Pl,B.a2,!0,o,!0,o,!1,o,B.aE,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ap,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.az,o,B.b7,o,o,o,o)],n)
v=p.r
if(v!=null)B.e.p(w,A.a([B.M,A.f(v,o,o,o,o,D.c4A,o,o)],n))
w.push(B.a0)
n=p.f?o:p.gaVM()
v=A.c5(B.Y,o,o,o,B.eB,o,B.ae,o,o,o)
w.push(new A.ak(A.bx(A.f(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o),n,v),o))
return A.dM(A.v(w,B.E,B.h,B.I),B.x,o,B.Ns,o,B.av)}}
var z=a.updateTypes(["F<No?>(aq,c)","O8(K)","F<~>()"])
C.bGQ.prototype={
$0(){A.am(this.b,!1).bo()
this.a.a.y.$0()},
$S:0}
C.bGR.prototype={
$0(){A.am(this.b,!1).bo()
this.a.a.z.$0()},
$S:0}
C.bGS.prototype={
$0(){A.am(this.b,!1).bo()
this.a.a.x.$0()},
$S:0}
C.bGT.prototype={
$0(){return A.am(this.b,!1).an(B.f.B(this.a.d.a.a))},
$S:0}
C.bGU.prototype={
$0(){return A.am(this.a,!1).bo()},
$S:0}
C.cyV.prototype={
$2(d,e){return this.aDc(d,e)},
aDc(d,e){var w=0,v=A.m(x.q),u,t=2,s=[],r,q,p,o,n,m
var $async$$2=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=$.P().b
p===$&&A.b()
w=7
return A.d(p.T("bookings").ao(0,"status, disputes(id, status, reason, resolution, refund_amount, admin_note, created_at)").X("id",e).cd(),$async$$2)
case 7:r=g
if(r==null){u=null
w=1
break}p=x.g.a(J.h(r,"disputes"))
if(p==null)p=B.ai
o=J.bc(p,x.P)
o.cn(0,new C.cyU())
q=o
o=A.Z(J.h(r,"status"))
p=J.aW(q)===0?null:J.fb(q)
u=new C.No(o,p)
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$2,v)},
$S:z+0}
C.cyU.prototype={
$2(d,e){var w="created_at"
return B.f.bw(A.Z(J.h(e,w)),A.Z(J.h(d,w)))},
$S:479}
C.cyW.prototype={
$2(d,e){return null},
$S:1424}
C.b_x.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bM(null,new C.b_w(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.aj($.cWE().$1(t.e))
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
C.b_w.prototype={
$1(d){var w=this.a
return new C.O8(w.e,w.f,null)},
$S:z+1}
C.c6p.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
C.c6q.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
C.c6r.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
C.c6s.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
C.c6u.prototype={
$1(d){var w=this.a
return w.n(new C.c6t(w,this.b))},
$S:10}
C.c6t.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(C.adU.prototype,"gaVM","Qn",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.O,[C.auZ,C.a_u,C.No])
w(A.G,[C.Bn,C.O8])
w(A.a0,[C.aBk,C.adU])
w(A.bW,[C.bGQ,C.bGR,C.bGS,C.bGT,C.bGU,C.b_x,C.c6p,C.c6q,C.c6r,C.c6s,C.c6t])
w(A.E,[C.abt,C.aeF])
w(A.cG,[C.cyV,C.cyU,C.cyW])
v(C.aoi,A.eS)
w(A.bA,[C.b_w,C.c6u])})()
A.bH(b.typeUniverse,JSON.parse('{"Bn":{"G":[],"e":[]},"aBk":{"a0":["Bn"]},"abt":{"E":[],"e":[]},"aeF":{"E":[],"e":[]},"O8":{"G":[],"e":[]},"aoi":{"G":[],"e":[]},"adU":{"a0":["O8"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.A
return{v:w("aw<No?>"),D:w("a_u"),w:w("cd<c,c>"),L:w("q<+(c,c)>"),p:w("q<e>"),j:w("r<@>"),P:w("a5<c,@>"),f:w("a5<@,@>"),l:w("dC"),R:w("auZ"),e:w("po"),N:w("c"),y:w("C"),z:w("@"),g:w("r<@>?"),Y:w("a5<@,@>?"),q:w("No?"),H:w("~")}})();(function constants(){D.cdQ=new A.B("Recebes de volta",null,B.L,null,null,null,null,null,null,null)
D.azb=new A.bt(1,B.al,D.cdQ,null)
D.aBA=new A.aZ(57450,"HeroiconsSolid",null,!1)
D.aCg=new A.aT(M.vb,18,null,null,null,null)
D.bHj={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a0v=new A.cd(D.bHj,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bHc={refund_full:0,refund_partial:1,partner_favor:2}
D.a0x=new A.cd(D.bHc,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bHo={confirmed:0,completed:1,payment_overdue:2}
D.a7e=new A.eb(D.bHo,3,A.A("eb<c>"))
D.c4A=new A.M(!0,B.h2,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbs=new A.B("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.ccZ=new A.B("AS CONTAS",null,B.aF,null,null,null,null,null,null,null)
D.cdF=new A.B("O QUE PODES FAZER",null,B.aF,null,null,null,null,null,null,null)
D.ceF=new A.B("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.z0,null,null,null,null,null,null,null)
D.chz=new A.B("Abrir disputa",null,B.t0,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"dNy","cWE",()=>B.bv.Mf(0,new C.cyV(),new C.cyW(),x.q,x.N))})()};
(a=>{a["IU2tAvd7fSZlauzi0aTn87gEdAs="]=a.current})($__dart_deferred_initializers__);