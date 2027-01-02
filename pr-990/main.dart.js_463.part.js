((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,L,E,C={
aYk(d){return C.dYY(d)},
dYY(a4){var w=0,v=A.m(x.R),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$aYk=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0=30
a1=48
t=4
i=$.M().b
i===$&&A.b()
w=7
return A.d(i.S("platform_settings").cd(0).V("id",1).e3(0),$async$aYk)
case 7:r=a6
i=A.az(J.h(r,"cancellation_penalty_days"))
h=i==null?null:B.j.G(i)
a0=h==null?30:h
i=A.az(J.h(r,"deposit_refund_window_hours"))
g=i==null?null:B.j.G(i)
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
i=$.M().b
i===$&&A.b()
w=12
return A.d(i.S("bookings").ai(0,"proposals(deposit_refundable), payments(type, status, paid_at, updated_at)").V("id",a4).c0(),$async$aYk)
case 12:n=a6
i=n
m=i==null?null:J.h(i,"proposals")
if(x.j.b(m))e=J.df(m)?null:J.fm(m)
else e=m
l=e
i=x.Y.a(l)
i=A.dG(i==null?null:J.h(i,"deposit_refundable"))
q=i!==!1
i=n
i=i==null?null:J.h(i,"payments")
x.g.a(i)
i=J.a9(i==null?B.al:i)
while(i.q()){k=i.gB(i)
if(!J.p(J.h(k,"status"),"paid"))continue
if(J.p(J.h(k,"type"),"deposit")){d=J.h(k,"paid_at")
if(d==null)d=J.h(k,"updated_at")
j=A.co(A.a0(d==null?"":d))
if(j!=null)p=j}else o=!0}t=2
w=11
break
case 9:t=8
a3=s.pop()
w=11
break
case 8:w=2
break
case 11:u=new C.azX(p,a1)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aYk,v)},
azX:function azX(d,e){this.b=d
this.e=e},
a0C(d,e){return C.e_u(d,e)},
e_u(d,a0){var w=0,v=A.m(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a0C=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
p=$.M()
o=p.b
o===$&&A.b()
n=x.N
m=x.z
w=7
return A.d(o.az("booking_cancel_state",A.U(["p_booking_id",d],n,m),m),$async$a0C)
case 7:r=a2
q=!1
t=9
e=J
w=12
return A.d(p.b.az("booking_cancel_locked",A.U(["p_booking_id",d],n,m),m),$async$a0C)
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
case 11:if(x.f.b(r)){p=A.az(J.h(r,"paid"))
if(p==null)p=0
o=J.h(r,"held_until")
o=A.co(A.n(o==null?"":o))
o=o==null?null:o.c1()
n=q
m=J.p(J.h(r,"partial"),!0)
k=A.az(J.h(r,"partner_keep_pct"))
if(k==null)k=0
j=J.p(J.h(r,"free_refund"),!0)
u=new C.a2f(p,o,n,m,k,j)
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
return A.d(C.aYk(d),$async$a0C)
case 13:i=a2
h=i.b
p=h==null
if(p)o=0
else o=a0==null?0:a0
u=new C.a2f(o,p?null:h.c1().cr(A.eO(0,i.e,0,0,0,0).a),!1,!1,0,!1)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a0C,v)},
duA(d){return G.YF[A.d5(d)-1]+" "+A.as(d)+" "+B.aJ[A.ah(d)-1]+" \xe0s "+B.f.aF(B.l.j(A.f1(d)),2,"0")+":"+B.f.aF(B.l.j(A.eX(d)),2,"0")},
dqu(d,e,f,g,h,i,j,k,l){return new C.D1(k,j,g,l,i,h,f,e,d,null)},
a2f:function a2f(d,e,f,g,h,i){var _=this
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
aGD:function aGD(d){this.d=d
this.c=this.a=null},
bPD:function bPD(d,e){this.a=d
this.b=e},
bPE:function bPE(d,e){this.a=d
this.b=e},
bPF:function bPF(d,e){this.a=d
this.b=e},
bPG:function bPG(d,e){this.a=d
this.b=e},
bPH:function bPH(d){this.a=d},
aeZ:function aeZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aiz:function aiz(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dk0(d,e){return new C.at0(d,e,null)},
Pl:function Pl(d,e){this.a=d
this.b=e},
cRG:function cRG(){},
cRF:function cRF(){},
cRH:function cRH(){},
at0:function at0(d,e,f){this.e=d
this.f=e
this.a=f},
b6o:function b6o(d,e,f){this.a=d
this.b=e
this.c=f},
b6n:function b6n(d){this.a=d},
Qh:function Qh(d,e,f){this.c=d
this.d=e
this.a=f},
ahE:function ahE(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
cjh:function cjh(d){this.a=d},
cji:function cji(d){this.a=d},
cjj:function cjj(d,e){this.a=d
this.b=e},
cjk:function cjk(d){this.a=d},
cjm:function cjm(d,e){this.a=d
this.b=e},
cjl:function cjl(d,e){this.a=d
this.b=e},
a0J(d,e){var w=0,v=A.m(x.e),u,t,s,r,q,p,o
var $async$a0J=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.aXY(),$async$a0J)
case 3:t=$.M()
s=t.b
s===$&&A.b()
w=4
return A.d(s.S("bookings").ai(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").V("id",d),$async$a0J)
case 4:r=g
w=5
return A.d(t.b.S("payments").ai(0,"booking_id, type, status, amount, paid_at, due_at, provider").V("booking_id",d).tp(0,"created_at"),$async$a0J)
case 5:q=g
t=J.a6(r)
if(t.ga1(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.h(t.gI(r),"partner_profiles"))
s=s==null?null:J.h(s,"business_name")
s=J.d0(s==null?"Parceiro":s)
p=s}else{s=E.de1(s.a(J.h(t.gI(r),"events")))
p=s}}if(t.ga1(r))o=""
else{s=x.Y.a(J.h(t.gI(r),"partner_profiles"))
s=s==null?null:J.h(s,"business_name")
o=J.d0(s==null?"":s)}u=E.ds3(p,"Reserva "+(t.ga1(r)?"":L.cUX(J.h(t.gI(r),"booking_number"),o,J.h(t.gI(r),"reference"))),r,q,e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a0J,v)}},D,F
J=c[1]
A=c[0]
B=c[2]
G=c[470]
H=c[247]
I=c[274]
K=c[469]
L=c[175]
E=c[153]
C=a.updateHolder(c[82],C)
D=c[468]
F=c[226]
C.azX.prototype={}
C.a2f.prototype={}
C.D1.prototype={
R(){return new C.aGD(new A.aK(B.ax,$.ac()))}}
C.aGD.prototype={
p(){var w=this.d
w.U$=$.ac()
w.X$=0
this.a8()},
t(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a.r,e=f.a,d=f.b,a0=d!=null,a1=!a0||new A.a8(Date.now(),0,!1).ep(d),a2=f.c,a3=!a2,a4=!a3||h.a.e,a5=!h.a.e,a6=a5&&f.d&&e>0,a7=a5&&f.f&&!a1&&e>0,a8=!a4,a9=a8&&a5&&!a1&&e>0&&!a6&&!a7
a5=f.e
if(a5===B.j.dq(a5))w=B.j.a6(a5,0)
else{v=B.j.a6(a5,1)
w=A.aV(v,".",",")}u=a6?B.j.aq(e*a5)/100:0
if(a6)t=e-u
else t=a9?0:e
if(a2){s="J\xe1 est\xe1 pago"
r="Passaram 48 h desde o pagamento: esta reserva j\xe1 n\xe3o pode ser cancelada e o valor n\xe3o \xe9 devolvido. Se precisarem de mudar alguma coisa, falem na conversa."}else{a5=h.a
if(a5.e)if(a4){s="J\xe1 n\xe3o podes cancelar"
r="Depois de aceitares, a reserva s\xf3 pode ser cancelada pelo organizador. Podes propor outro dia ou pedir uma altera\xe7\xe3o."}else{r=e>0&&a0?"O sinal ainda est\xe1 cativo (at\xe9 "+C.duA(d)+"). Se cancelares, o cliente recebe os "+A.ar(e,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
s="O cliente recebe tudo de volta"}else if(a6){s="Recebes "+A.ar(t,!0)+" de volta"
r="Pagaste h\xe1 mais de 48 h. Podes cancelar, mas a taxa de servi\xe7o n\xe3o \xe9 devolvida e "+w+" % do valor fica para "+h.a.f+" pelo cancelamento."}else if(a7){r="Cancelas dentro do prazo de "+a5.f+": recebes os "+A.ar(e,!0)+" de volta. A taxa de servi\xe7o n\xe3o \xe9 devolvida."
s="Ainda recebes o valor de volta"}else if(a9){s="Perdes o sinal de "+A.ar(e,!0)
r="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+h.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(e>0&&a0){r="Pagaste h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.duA(d)+", recebes os "+A.ar(e,!0)+" de volta."
s="Ainda recebes tudo de volta"}else{r="Se cancelares, "+a5.f+" \xe9 avisado e a reserva fica sem efeito."
s="Ainda n\xe3o pagaste nada"}}q=!a8||a9?B.hv:B.fg
if(a4)p="Se n\xe3o conseguires mesmo fazer o evento, fala com a equipa \xc0 Nossa!."
else{d=h.a
if(d.e)p="O cliente \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
else{d=e>0&&a1&&a0?"Depois dessa hora, o sinal deixa de ser devolvido. Esta a\xe7\xe3o n\xe3o pode ser desfeita.":d.f+" \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
p=d}}d=A.a([],x.L)
a0=e>0
if(a0){if(!a3||a6||a7)a5="Pago"
else a5=h.a.e?"Sinal pago pelo cliente":"Sinal pago"
d.push(new A.Q(a5,A.ar(e,!0)))}if(a6)d.push(new A.Q("Para "+h.a.f+" ("+w+" %)","\u2212"+A.ar(u,!0)))
if(h.a.e&&a0)d.push(new A.Q("Devolvido ao cliente",A.ar(e,!0)))
a5=h.a
if(!a5.e){v=a5.w
v=(v==null?0:v)>0}else v=!1
if(v){a5=a5.w
a5.toString
d.push(new A.Q("Resto ("+A.ar(a5,!0)+")","J\xe1 n\xe3o pagas"))}a5=A.aE(b0,g,x.l).w
v=h.a
o=x.p
v=A.y(A.a([A.S(A.u(A.a([A.f(v.c,g,g,g,g,g,B.aP,g,g),B.an,A.f(v.d,g,g,g,g,g,B.G,g,g)],o),B.A,g,B.h,B.i),1),B.af,B.ac],o),B.r,g,B.h,B.i,0,g)
n=A.a([A.vv(A.y(A.a([A.t(g,g,B.m,g,g,new A.J(A.tj(q),g,g,g,g,g,B.as),g,8,B.dd,g,g,g,8),B.af,A.S(A.u(A.a([A.f(s,g,g,g,g,g,B.Q,g,g),B.an,A.f(r,g,g,g,g,g,B.c_,g,g)],o),B.A,g,B.h,B.i),1)],o),B.A,g,B.h,B.i,0,g),B.u,B.dE,16,q)],o)
m=h.a
if(m.e)m=m.y!=null||m.z!=null
else m=!1
if(m){m=A.V(22)
l=A.a([],o)
if(h.a.y!=null)l.push(new C.aeZ("Propor outro dia","O sinal fica para o dia novo",new C.bPD(h,b0),g))
k=h.a
if(k.y!=null&&k.z!=null)l.push(B.l5)
if(h.a.z!=null)l.push(new C.aeZ("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bPE(h,b0),g))
B.e.n(n,A.a([B.Y,D.ckI,B.O,A.t(g,A.u(l,B.r,g,B.h,B.i),B.m,g,g,new A.J(B.ab,g,g,m,g,g,B.y),g,g,g,B.d3,g,g,g)],o))}if(d.length!==0&&a8){m=A.V(22)
l=A.a([],o)
for(j=0;k=d.length,j<k;++j){k=j===k-1?g:B.h3
i=d[j]
l.push(A.t(g,A.y(A.a([new A.b3(1,B.ad,A.f(i.a,g,g,g,g,g,B.G,g,g),g),A.f(i.b,g,g,g,g,g,B.bn,g,g)],o),B.r,g,B.h,B.i,0,g),B.m,g,g,new A.J(g,g,k,g,g,g,B.y),g,48,g,g,g,g,g))}d=A.a([B.Y,D.cjX,B.O,A.t(g,A.u(l,B.r,g,B.h,B.i),B.m,g,g,new A.J(B.ab,g,g,m,g,g,B.y),g,g,g,B.d3,g,g,g)],o)
if(!h.a.e&&a0&&a3)B.e.n(d,A.a([B.O,A.y(A.a([D.aCd,A.f(A.ar(t,!0),g,g,g,g,g,B.bZ,g,g)],o),B.fO,g,B.h,B.i,0,B.aY)],o))
B.e.n(n,d)}if(a8){d=h.a
a0=d.e
a3=A.f(a0?"PORQU\xca":"PORQU\xca (SE QUISERES)",g,g,g,g,g,B.aA,g,g)
a8=A.V(26)
m=A.aO(B.z,B.K,1.5)
B.e.n(n,A.a([B.Y,a3,B.O,A.t(B.bb,A.ct(g,B.ae,!1,g,!0,B.x,g,A.cw(),h.d,g,g,g,g,g,2,A.iY(g,B.aK,g,g,g,g,g,g,!0,B.aK,g,g,g,g,g,g,!1,g,g,g,g,B.aK,g,g,g,g,g,g,g,g,B.lT,a0?"Diz ao cliente porque cancelas":"Diz a "+d.f+" o que mudou",g,g,g,g,!0,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g),B.a3,!0,g,!0,g,!1,g,B.aF,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,B.ar,g,g,g,g,g,g,g,g,g,g,g,B.dw,!0,B.aC,g,B.b2,g,g,g,g),B.m,g,g,new A.J(B.u,g,m,a8,g,g,B.y),g,52,g,B.f6,g,g,g)],o))}n.push(B.Y)
n.push(A.f(p,g,g,g,g,g,B.c_,g,g))
d=A.dW(A.u(n,B.B,g,B.h,B.i),B.x,g,g,B.cW,g,B.aw)
if(a4)a0="Falar com a equipa"
else a0=a9?"Cancelar e perder o sinal":"Cancelar reserva"
a0=A.S(new C.aiz(a0,!0,a4?new C.bPF(h,b0):new C.bPG(h,b0),g),1)
a3=a4?"OK":"Manter reserva"
return A.bL(!0,new A.H(new A.Y(0,0,0,a5.f.d),A.u(A.a([new A.H(I.kd,v,g),new A.cD(1,B.aQ,d,g),new A.H(H.l8,A.y(A.a([a0,B.a7,A.S(new C.aiz(a3,!1,new C.bPH(b0),g),1)],o),B.r,g,B.h,B.i,0,g),g)],o),B.B,g,B.h,B.I),g),g,B.a5,!1)}}
C.aeZ.prototype={
t(d){var w=null,v=x.p
return A.fH(!1,w,!0,new A.dY(B.nS,A.y(A.a([A.S(A.u(A.a([A.f(this.c,w,w,w,w,w,B.Q,w,w),A.f(this.d,w,w,w,w,w,B.G,w,w)],v),B.A,w,B.h,B.I),1),B.wE],v),B.r,w,B.h,B.i,0,w),w),w,!0,w,w,w,w,w,w,w,w,this.e,w,w,w,w,w,w,w)}}
C.aiz.prototype={
t(d){var w,v=null,u=this.e,t=this.c
if(this.d){w=A.fj(v,v,B.u,v,v,v,v,v,v,B.z,v,v,B.iM,v,B.am,B.b4,v,v,B.cY,v)
w=new A.ao(A.fp(A.f(t,v,2,v,v,v,v,B.a4,v),u,w),v)
u=w}else{w=A.c9(B.P,v,v,B.u,v,B.iM,B.am,v,v,B.cY)
w=new A.ao(A.bF(A.f(t,v,2,v,v,v,v,B.a4,v),u,w),v)
u=w}return A.ay(u,52,v)}}
C.Pl.prototype={
gPh(d){var w=this.b
return J.p(w==null?null:J.h(w,"status"),"open")}}
C.at0.prototype={
b3(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.E($.dgS().$1(r.e),x.v),k=l.gu(l)
if(k==null)return B.ac
w=k.b
if(k.gPh(0)){l=D.a2R.h(0,w==null?q:J.h(w,"reason"))
return r.a2V("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",B.hA,D.aEC,"Em disputa")}l=w!=null
v=!1
if(l)if(J.p(J.h(w,"status"),p))v=!(!k.gPh(0)&&D.a9u.v(0,k.a))
if(v){l=$.aJ
v=J.a6(w)
u=D.a2T.h(0,v.h(w,o))
if(u==null)u=n
v=A.x(v.h(w,m))
return r.a2V(v==null?"":v,l,B.ic,u)}if(!(!k.gPh(0)&&D.a9u.v(0,k.a)))return B.ac
v=x.p
u=A.a([],v)
if(l&&J.p(J.h(w,"status"),p)){l=$.aJ
t=J.a6(w)
s=D.a2T.h(0,t.h(w,o))
if(s==null)s=n
t=A.x(t.h(w,m))
B.e.n(u,A.a([r.a2V(t==null?"":t,l,B.ic,s),B.ag],v))}u.push(new A.ao(A.Om(D.aFh,D.ci3,new C.b6o(r,d,e),A.k2(q,q,q,q,q,q,q,q,q,B.a_,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.u(u,B.B,q,B.h,B.i)},
a2V(d,e,f,g){var w=null,v=A.px(22),u=A.b_(f,e,w,w,22),t=x.p,s=A.a([A.f(g,w,w,w,w,w,A.aF(w,w,e,w,w,w,w,w,w,w,w,14,w,w,B.C,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)B.e.n(s,A.a([B.ak,A.f(d,w,w,w,w,w,F.Ap,w,w)],t))
return A.t(w,A.y(A.a([u,B.a0,A.S(A.u(s,B.A,w,B.h,B.i),1)],t),B.A,w,B.h,B.i,0,w),B.m,w,w,v,w,w,w,B.bo,w,w,w)}}
C.Qh.prototype={
R(){return new C.ahE(new A.aK(B.ax,$.ac()))}}
C.ahE.prototype={
p(){var w=this.e
w.U$=$.ac()
w.X$=0
this.a8()},
Sp(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Sp=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(B.f.C(m.a.a).length<10){r.m(new C.cjh(r))
w=1
break}r.m(new C.cji(r))
t=4
p=$.M().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.az("open_dispute",A.U(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",B.f.C(m.a.a)],x.N,o),o),$async$Sp)
case 7:m=r.c
if(m!=null)A.ag(m,!1).ad(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.af(l)
if(m instanceof A.cK){q=m
r.m(new C.cjj(r,q))}else r.m(new C.cjk(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Sp,v)},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.dc(D.a2R,n,n)
m.L(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.dZ(m,A.v(m).i("dZ<1,2>")).gW(0);v.q();){u=v.d
t=A.f(u.b,o,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.aJ
q=s?B.u:B.z
w.push(A.tC(o,t,new A.N(!0,q,o,o,o,o,o,B.bl,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new C.cjm(p,u),o,s,r,!1,o))}w=A.a([D.cpe,B.av,D.clS,B.Y,A.ez(B.br,w,B.m,B.bE,8,8),B.aB,A.ct(o,B.ae,!1,o,!0,B.x,o,A.cw(),p.e,o,o,o,o,o,2,B.Rt,B.a3,!0,o,!0,o,!1,o,B.aF,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ar,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.aC,o,B.b2,o,o,o,o)],n)
v=p.r
if(v!=null)B.e.n(w,A.a([B.O,A.f(v,o,o,o,o,o,D.cay,o,o)],n))
w.push(B.Y)
n=p.f?o:p.gb0O()
v=A.c9(B.P,o,o,o,B.f8,o,B.am,o,o,o)
w.push(new A.ao(A.bF(A.f(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o,o),n,v),o))
return A.dW(A.u(w,B.B,o,B.h,B.I),B.x,o,o,B.Pv,o,B.aw)}}
var z=a.updateTypes(["F<Pl?>(ak,c)","Qh(L)","F<~>()"])
C.bPD.prototype={
$0(){A.ag(this.b,!1).b9()
this.a.a.y.$0()},
$S:0}
C.bPE.prototype={
$0(){A.ag(this.b,!1).b9()
this.a.a.z.$0()},
$S:0}
C.bPF.prototype={
$0(){A.ag(this.b,!1).b9()
this.a.a.x.$0()},
$S:0}
C.bPG.prototype={
$0(){return A.ag(this.b,!1).ad(B.f.C(this.a.d.a.a))},
$S:0}
C.bPH.prototype={
$0(){return A.ag(this.a,!1).b9()},
$S:0}
C.cRG.prototype={
$2(d,e){return this.aI9(d,e)},
aI9(d,e){var w=0,v=A.m(x.q),u,t=2,s=[],r,q,p,o,n,m
var $async$$2=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=$.M().b
p===$&&A.b()
w=7
return A.d(p.S("bookings").ai(0,"status, disputes(id, status, reason, resolution, refund_amount, admin_note, created_at)").V("id",e).c0(),$async$$2)
case 7:r=g
if(r==null){u=null
w=1
break}p=x.g.a(J.h(r,"disputes"))
if(p==null)p=B.al
o=J.ba(p,x.P)
o.c3(0,new C.cRF())
q=o
o=A.a0(J.h(r,"status"))
p=J.aZ(q)===0?null:J.fm(q)
u=new C.Pl(o,p)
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
C.cRF.prototype={
$2(d,e){var w="created_at"
return B.f.bj(A.a0(J.h(e,w)),A.a0(J.h(d,w)))},
$S:415}
C.cRH.prototype={
$2(d,e){return null},
$S:1509}
C.b6o.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bx(null,new C.b6n(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.a9($.dgS().$1(t.e))
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:1}
C.b6n.prototype={
$1(d){var w=this.a
return new C.Qh(w.e,w.f,null)},
$S:z+1}
C.cjh.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
C.cji.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
C.cjj.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
C.cjk.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
C.cjm.prototype={
$1(d){var w=this.a
return w.m(new C.cjl(w,this.b))},
$S:11}
C.cjl.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(C.ahE.prototype,"gb0O","Sp",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.R,[C.azX,C.a2f,C.Pl])
w(A.I,[C.D1,C.Qh])
w(A.a_,[C.aGD,C.ahE])
w(A.bN,[C.bPD,C.bPE,C.bPF,C.bPG,C.bPH,C.b6o,C.cjh,C.cji,C.cjj,C.cjk,C.cjl])
w(A.C,[C.aeZ,C.aiz])
w(A.cf,[C.cRG,C.cRF,C.cRH])
v(C.at0,A.eq)
w(A.bo,[C.b6n,C.cjm])})()
A.bp(b.typeUniverse,JSON.parse('{"D1":{"I":[],"e":[]},"aGD":{"a_":["D1"]},"aeZ":{"C":[],"e":[]},"aiz":{"C":[],"e":[]},"Qh":{"I":[],"e":[]},"at0":{"I":[],"e":[]},"ahE":{"a_":["Qh"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.A
return{v:w("aq<Pl?>"),D:w("a2f"),w:w("cg<c,c>"),L:w("o<+(c,c)>"),p:w("o<e>"),j:w("r<@>"),P:w("a4<c,@>"),f:w("a4<@,@>"),l:w("dr"),R:w("azX"),e:w("qf"),N:w("c"),y:w("B"),z:w("@"),g:w("r<@>?"),Y:w("a4<@,@>?"),q:w("Pl?"),H:w("~")}})();(function constants(){D.ckU=new A.z("Recebes de volta",null,B.G,null,null,null,null,null,null,null)
D.aCd=new A.b3(1,B.ad,D.ckU,null)
D.aEC=new A.b1(57450,"HeroiconsSolid",null,!1)
D.aFh=new A.aU(K.wz,18,null,null,null,null)
D.bLy={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a2R=new A.cg(D.bLy,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bLs={refund_full:0,refund_partial:1,partner_favor:2}
D.a2T=new A.cg(D.bLs,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bLD={confirmed:0,completed:1,payment_overdue:2}
D.a9u=new A.e1(D.bLD,3,A.A("e1<c>"))
D.cay=new A.N(!0,B.hA,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ci3=new A.z("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.cjX=new A.z("AS CONTAS",null,B.aA,null,null,null,null,null,null,null)
D.ckI=new A.z("O QUE PODES FAZER",null,B.aA,null,null,null,null,null,null,null)
D.clS=new A.z("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.Ap,null,null,null,null,null,null,null)
D.cpe=new A.z("Abrir disputa",null,B.Ar,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eaB","dgS",()=>B.bh.O9(0,new C.cRG(),new C.cRH(),x.q,x.N))})()};
(a=>{a["XPrBmy0WfyZ4Ucw1IX/mR98qV4A="]=a.current})($__dart_deferred_initializers__);