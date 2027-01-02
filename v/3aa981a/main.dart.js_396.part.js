((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,L,M,C={
aVB(d){return C.dLG(d)},
dLG(a4){var w=0,v=A.n(x.R),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$aVB=A.j(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0=30
a1=48
t=4
i=$.Q().b
i===$&&A.b()
w=7
return A.d(i.S("platform_settings").cD(0).W("id",1).eg(0),$async$aVB)
case 7:r=a6
i=A.az(J.i(r,"cancellation_penalty_days"))
h=i==null?null:B.l.F(i)
a0=h==null?30:h
i=A.az(J.i(r,"deposit_refund_window_hours"))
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
i=$.Q().b
i===$&&A.b()
w=12
return A.d(i.S("bookings").ap(0,"proposals(deposit_refundable), payments(type, status, paid_at, updated_at)").W("id",a4).ck(),$async$aVB)
case 12:n=a6
i=n
m=i==null?null:J.i(i,"proposals")
if(x.j.b(m))e=J.dB(m)?null:J.fk(m)
else e=m
l=e
i=x.Y.a(l)
i=A.dT(i==null?null:J.i(i,"deposit_refundable"))
q=i!==!1
i=n
i=i==null?null:J.i(i,"payments")
x.g.a(i)
i=J.am(i==null?B.ai:i)
while(i.q()){k=i.gD(i)
if(!J.o(J.i(k,"status"),"paid"))continue
if(J.o(J.i(k,"type"),"deposit")){d=J.i(k,"paid_at")
if(d==null)d=J.i(k,"updated_at")
j=A.cP(A.a_(d==null?"":d))
if(j!=null)p=j}else o=!0}t=2
w=11
break
case 9:t=8
a3=s.pop()
w=11
break
case 8:w=2
break
case 11:u=new C.axM(p,a1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aVB,v)},
axM:function axM(d,e){this.b=d
this.e=e},
a_w(d,e){return C.dN9(d,e)},
dN9(d,a0){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a_w=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
p=$.Q()
o=p.b
o===$&&A.b()
n=x.N
m=x.z
w=7
return A.d(o.aF("booking_cancel_state",A.R(["p_booking_id",d],n,m),m),$async$a_w)
case 7:r=a2
q=!1
t=9
e=J
w=12
return A.d(p.b.aF("booking_cancel_locked",A.R(["p_booking_id",d],n,m),m),$async$a_w)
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
u=new C.a14(p,o,n,m,k,j)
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
return A.d(C.aVB(d),$async$a_w)
case 13:i=a2
h=i.b
p=h==null
if(p)o=0
else o=a0==null?0:a0
u=new C.a14(o,p?null:h.cY().dO(A.ea(0,i.e,0,0,0,0).a),!1,!1,0,!1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$a_w,v)},
dh2(d){return H.X_[A.e2(d)-1]+" "+A.aw(d)+" "+B.ba[A.ap(d)-1]+" \xe0s "+B.f.aP(B.j.k(A.hn(d)),2,"0")+":"+B.f.aP(B.j.k(A.hb(d)),2,"0")},
dd7(d,e,f,g,h,i,j,k,l){return new C.C2(k,j,g,l,i,h,f,e,d,null)},
a14:function a14(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
C2:function C2(d,e,f,g,h,i,j,k,l,m){var _=this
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
aEC:function aEC(d){this.d=d
this.c=this.a=null},
bNB:function bNB(d,e){this.a=d
this.b=e},
bNC:function bNC(d,e){this.a=d
this.b=e},
bND:function bND(d,e){this.a=d
this.b=e},
bNE:function bNE(d,e){this.a=d
this.b=e},
bNF:function bNF(d){this.a=d},
adl:function adl(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agx:function agx(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
d6g(d,e){return new C.aqj(d,e,null)},
OA:function OA(d,e){this.a=d
this.b=e},
cFY:function cFY(){},
cFX:function cFX(){},
cFZ:function cFZ(){},
aqj:function aqj(d,e,f){this.e=d
this.f=e
this.a=f},
b3s:function b3s(d,e,f){this.a=d
this.b=e
this.c=f},
b3r:function b3r(d){this.a=d},
Pj:function Pj(d,e,f){this.c=d
this.d=e
this.a=f},
afM:function afM(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
cdk:function cdk(d){this.a=d},
cdl:function cdl(d){this.a=d},
cdm:function cdm(d,e){this.a=d
this.b=e},
cdn:function cdn(d){this.a=d},
cdp:function cdp(d,e){this.a=d
this.b=e},
cdo:function cdo(d,e){this.a=d
this.b=e},
a_G(d,e){var w=0,v=A.n(x.e),u,t,s,r,q,p,o
var $async$a_G=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.aVj(),$async$a_G)
case 3:t=$.Q()
s=t.b
s===$&&A.b()
w=4
return A.d(s.S("bookings").ap(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").W("id",d),$async$a_G)
case 4:r=g
w=5
return A.d(t.b.S("payments").ap(0,"booking_id, type, status, amount, paid_at, due_at, provider").W("booking_id",d).Gz(0,"created_at"),$async$a_G)
case 5:q=g
t=J.a6(r)
if(t.gY(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.i(t.gJ(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
s=J.cF(s==null?"Parceiro":s)
p=s}else{s=E.d0K(s.a(J.i(t.gJ(r),"events")))
p=s}}if(t.gY(r))o=""
else{s=x.Y.a(J.i(t.gJ(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
o=J.cF(s==null?"":s)}u=E.deH(p,"Reserva "+(t.gY(r)?"":L.cJc(J.i(t.gJ(r),"booking_number"),o,J.i(t.gJ(r),"reference"))),r,q,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$a_G,v)}},D,E,F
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
C.axM.prototype={}
C.a14.prototype={}
C.C2.prototype={
P(){return new C.aEC(new A.aJ(B.as,$.ab()))}}
C.aEC.prototype={
m(){var w=this.d
w.Z$=$.ab()
w.X$=0
this.a9()},
t(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a.r,e=f.a,d=f.b,a0=d!=null,a1=!a0||new A.aa(Date.now(),0,!1).f4(d),a2=f.c,a3=!a2,a4=!a3||h.a.e,a5=!h.a.e,a6=a5&&f.d&&e>0,a7=a5&&f.f&&!a1&&e>0,a8=!a4,a9=a8&&a5&&!a1&&e>0&&!a6&&!a7
a5=f.e
if(a5===B.l.fB(a5))w=B.l.a5(a5,0)
else{v=B.l.a5(a5,1)
w=A.aT(v,".",",")}u=a6?B.l.aH(e*a5)/100:0
if(a6)t=e-u
else t=a9?0:e
if(a2){s="J\xe1 est\xe1 pago"
r="Passaram 48 h desde o pagamento: esta reserva j\xe1 n\xe3o pode ser cancelada e o valor n\xe3o \xe9 devolvido. Se precisarem de mudar alguma coisa, falem na conversa."}else{a5=h.a
if(a5.e)if(a4){s="J\xe1 n\xe3o podes cancelar"
r="Depois de aceitares, a reserva s\xf3 pode ser cancelada pelo organizador. Podes propor outro dia ou pedir uma altera\xe7\xe3o."}else{r=e>0&&a0?"O sinal ainda est\xe1 cativo (at\xe9 "+C.dh2(d)+"). Se cancelares, o cliente recebe os "+A.aM(e,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
s="O cliente recebe tudo de volta"}else if(a6){s="Recebes "+A.aM(t,!0)+" de volta"
r="Pagaste h\xe1 mais de 48 h. Podes cancelar, mas a taxa de servi\xe7o n\xe3o \xe9 devolvida e "+w+" % do valor fica para "+h.a.f+" pelo cancelamento."}else if(a7){r="Cancelas dentro do prazo de "+a5.f+": recebes os "+A.aM(e,!0)+" de volta. A taxa de servi\xe7o n\xe3o \xe9 devolvida."
s="Ainda recebes o valor de volta"}else if(a9){s="Perdes o sinal de "+A.aM(e,!0)
r="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+h.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(e>0&&a0){r="Pagaste h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.dh2(d)+", recebes os "+A.aM(e,!0)+" de volta."
s="Ainda recebes tudo de volta"}else{r="Se cancelares, "+a5.f+" \xe9 avisado e a reserva fica sem efeito."
s="Ainda n\xe3o pagaste nada"}}q=!a8||a9?B.h1:B.ei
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
v=A.G(A.a([A.X(A.w(A.a([A.h(v.c,g,g,g,g,B.b0,g,g),B.aP,A.h(v.d,g,g,g,g,B.L,g,g)],o),B.G,B.h,B.k),1),B.af,B.aa],o),B.u,B.h,B.k,0,g)
n=A.a([A.qn(A.G(A.a([A.x(g,g,B.r,g,g,new A.S(A.rF(q),g,g,g,g,g,B.aq),g,8,B.ea,g,g,g,8),B.af,A.X(A.w(A.a([A.h(s,g,g,g,g,B.a5,g,g),B.aP,A.h(r,g,g,g,g,B.bS,g,g)],o),B.G,B.h,B.k),1)],o),B.G,B.h,B.k,0,g),B.t,B.fj,16,q)],o)
m=h.a
if(m.e)m=m.y!=null||m.z!=null
else m=!1
if(m){m=A.a5(22)
l=A.a([],o)
if(h.a.y!=null)l.push(new C.adl("Propor outro dia","O sinal fica para o dia novo",new C.bNB(h,b0),g))
k=h.a
if(k.y!=null&&k.z!=null)l.push(B.lP)
if(h.a.z!=null)l.push(new C.adl("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bNC(h,b0),g))
B.e.n(n,A.a([B.a0,D.ceK,B.M,A.x(g,A.w(l,B.u,B.h,B.k),B.r,g,g,new A.S(B.am,g,g,m,g,g,B.z),g,g,g,B.cJ,g,g,g)],o))}if(d.length!==0&&a8){m=A.a5(22)
l=A.a([],o)
for(j=0;k=d.length,j<k;++j){k=j===k-1?g:B.h3
i=d[j]
l.push(A.x(g,A.G(A.a([new A.by(1,B.al,A.h(i.a,g,g,g,g,B.L,g,g),g),A.h(i.b,g,g,g,g,B.bK,g,g)],o),B.u,B.h,B.k,0,g),B.r,g,g,new A.S(g,g,k,g,g,g,B.z),g,48,g,g,g,g,g))}d=A.a([B.a0,D.ce3,B.M,A.x(g,A.w(l,B.u,B.h,B.k),B.r,g,g,new A.S(B.am,g,g,m,g,g,B.z),g,g,g,B.cJ,g,g,g)],o)
if(!h.a.e&&a0&&a3)B.e.n(d,A.a([B.M,A.G(A.a([D.aA7,A.h(A.aM(t,!0),g,g,g,g,B.cb,g,g)],o),B.eR,B.h,B.k,0,B.aR)],o))
B.e.n(n,d)}if(a8){d=h.a
a0=d.e
a3=A.h(a0?"PORQU\xca":"PORQU\xca (SE QUISERES)",g,g,g,g,B.aF,g,g)
a8=A.a5(26)
m=A.aZ(B.y,1.5)
B.e.n(n,A.a([B.a0,a3,B.M,A.x(B.bj,A.cv(g,B.ac,!1,g,!0,B.x,g,A.cx(),h.d,g,g,g,g,g,2,A.j8(g,B.aM,g,g,g,g,g,g,!0,B.aM,g,g,g,g,g,g,!1,g,g,g,g,B.aM,g,g,g,g,g,g,g,g,B.li,a0?"Diz ao cliente porque cancelas":"Diz a "+d.f+" o que mudou",g,g,g,g,!0,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g),B.a2,!0,g,!0,g,!1,g,B.aE,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,B.ap,g,g,g,g,g,g,g,g,g,g,g,B.dU,!0,B.az,g,B.b8,g,g,g,g),B.r,g,g,new A.S(B.t,g,m,a8,g,g,B.z),g,52,g,B.fk,g,g,g)],o))}n.push(B.a0)
n.push(A.h(p,g,g,g,g,B.bS,g,g))
d=A.dU(A.w(n,B.E,B.h,B.k),B.x,g,B.e1,g,B.av)
if(a4)a0="Falar com a equipa"
else a0=a9?"Cancelar e perder o sinal":"Cancelar reserva"
a0=A.X(new C.agx(a0,!0,a4?new C.bND(h,b0):new C.bNE(h,b0),g),1)
a3=a4?"OK":"Manter reserva"
return A.bG(!0,new A.P(new A.a0(0,0,0,a5.f.d),A.w(A.a([new A.P(K.kJ,v,g),new A.d1(1,B.b9,d,g),new A.P(I.nM,A.G(A.a([a0,B.ab,A.X(new C.agx(a3,!1,new C.bNF(b0),g),1)],o),B.u,B.h,B.k,0,g),g)],o),B.E,B.h,B.I),g),g,B.a_,!1)}}
C.adl.prototype={
t(d){var w=null,v=x.p
return A.fx(!1,w,!0,new A.e7(G.tW,A.G(A.a([A.X(A.w(A.a([A.h(this.c,w,w,w,w,B.a5,w,w),A.h(this.d,w,w,w,w,B.L,w,w)],v),B.G,B.h,B.I),1),B.vH],v),B.u,B.h,B.k,0,w),w),w,!0,w,w,w,w,w,w,w,w,this.e,w,w,w,w,w,w,w)}}
C.agx.prototype={
t(d){var w,v=null,u=this.e,t=this.c
if(this.d){w=A.fX(v,v,B.t,v,v,v,v,v,v,B.y,v,v,B.ii,v,B.ae,B.b7,v,v,B.cW,v)
w=new A.an(A.ha(A.h(t,2,v,v,v,v,B.a4,v),u,w),v)
u=w}else{w=A.c7(B.Y,v,v,B.t,v,B.ii,B.ae,v,v,B.cW)
w=new A.an(A.bA(A.h(t,2,v,v,v,v,B.a4,v),u,w),v)
u=w}return A.aC(u,52,v)}}
C.OA.prototype={
gOo(d){var w=this.b
return J.o(w==null?null:J.i(w,"status"),"open")}}
C.aqj.prototype={
bd(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.G($.d3p().$1(r.e),x.v),k=l.gv(l)
if(k==null)return B.aa
w=k.b
if(k.gOo(0)){l=D.a18.h(0,w==null?q:J.i(w,"reason"))
return r.a1C("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",B.h8,D.aCx,"Em disputa")}l=w!=null
v=!1
if(l)if(J.o(J.i(w,"status"),p))v=!(!k.gOo(0)&&D.a7Y.u(0,k.a))
if(v){l=$.aA
v=J.a6(w)
u=D.a1a.h(0,v.h(w,o))
if(u==null)u=n
v=A.y(v.h(w,m))
return r.a1C(v==null?"":v,l,B.hP,u)}if(!(!k.gOo(0)&&D.a7Y.u(0,k.a)))return B.aa
v=x.p
u=A.a([],v)
if(l&&J.o(J.i(w,"status"),p)){l=$.aA
t=J.a6(w)
s=D.a1a.h(0,t.h(w,o))
if(s==null)s=n
t=A.y(t.h(w,m))
B.e.n(u,A.a([r.a1C(t==null?"":t,l,B.hP,s),B.ad],v))}u.push(new A.an(A.NE(D.aDd,D.ccx,new C.b3s(r,d,e),A.jR(q,q,q,q,q,q,q,q,q,B.Z,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.w(u,B.E,B.h,B.k)},
a1C(d,e,f,g){var w=null,v=A.lv(22),u=A.b1(f,e,w,w,22),t=x.p,s=A.a([A.h(g,w,w,w,w,A.aL(w,w,e,w,w,w,w,w,w,w,w,14,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)B.e.n(s,A.a([B.aw,A.h(d,w,w,w,w,F.zn,w,w)],t))
return A.x(w,A.G(A.a([u,B.ag,A.X(A.w(s,B.G,B.h,B.k),1)],t),B.G,B.h,B.k,0,w),B.r,w,w,v,w,w,w,B.bs,w,w,w)}}
C.Pj.prototype={
P(){return new C.afM(new A.aJ(B.as,$.ab()))}}
C.afM.prototype={
m(){var w=this.e
w.Z$=$.ab()
w.X$=0
this.a9()},
Rw(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Rw=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(B.f.B(m.a.a).length<10){r.p(new C.cdk(r))
w=1
break}r.p(new C.cdl(r))
t=4
p=$.Q().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.aF("open_dispute",A.R(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",B.f.B(m.a.a)],x.N,o),o),$async$Rw)
case 7:m=r.c
if(m!=null)A.ao(m,!1).ao(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.a9(l)
if(m instanceof A.cQ){q=m
r.p(new C.cdm(r,q))}else r.p(new C.cdn(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Rw,v)},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.d7(D.a18,n,n)
m.M(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.eq(m,A.u(m).i("eq<1,2>")).gV(0);v.q();){u=v.d
t=A.h(u.b,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.aA
q=s?B.t:B.y
w.push(A.rU(o,t,new A.O(!0,q,o,o,o,o,o,B.bk,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new C.cdp(p,u),o,s,r,!1,o))}w=A.a([D.ciE,B.aB,D.cfK,B.a0,A.eu(B.bl,w,B.r,B.bt,8,8),B.aD,A.cv(o,B.ac,!1,o,!0,B.x,o,A.cx(),p.e,o,o,o,o,o,2,B.PY,B.a2,!0,o,!0,o,!1,o,B.aE,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ap,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.az,o,B.b8,o,o,o,o)],n)
v=p.r
if(v!=null)B.e.n(w,A.a([B.M,A.h(v,o,o,o,o,D.c5F,o,o)],n))
w.push(B.a0)
n=p.f?o:p.gaYH()
v=A.c7(B.Y,o,o,o,B.eH,o,B.ae,o,o,o)
w.push(new A.an(A.bA(A.h(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o),n,v),o))
return A.dU(A.w(w,B.E,B.h,B.I),B.x,o,B.O2,o,B.av)}}
var z=a.updateTypes(["E<OA?>(at,c)","Pj(M)","E<~>()"])
C.bNB.prototype={
$0(){A.ao(this.b,!1).bt()
this.a.a.y.$0()},
$S:0}
C.bNC.prototype={
$0(){A.ao(this.b,!1).bt()
this.a.a.z.$0()},
$S:0}
C.bND.prototype={
$0(){A.ao(this.b,!1).bt()
this.a.a.x.$0()},
$S:0}
C.bNE.prototype={
$0(){return A.ao(this.b,!1).ao(B.f.B(this.a.d.a.a))},
$S:0}
C.bNF.prototype={
$0(){return A.ao(this.a,!1).bt()},
$S:0}
C.cFY.prototype={
$2(d,e){return this.aFI(d,e)},
aFI(d,e){var w=0,v=A.n(x.q),u,t=2,s=[],r,q,p,o,n,m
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
o=J.bf(p,x.P)
o.cs(0,new C.cFX())
q=o
o=A.a_(J.i(r,"status"))
p=J.aR(q)===0?null:J.fk(q)
u=new C.OA(o,p)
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
C.cFX.prototype={
$2(d,e){var w="created_at"
return B.f.bA(A.a_(J.i(e,w)),A.a_(J.i(d,w)))},
$S:490}
C.cFZ.prototype={
$2(d,e){return null},
$S:1499}
C.b3s.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bN(null,new C.b3r(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.al($.d3p().$1(t.e))
return A.l(null,v)}})
return A.m($async$$0,v)},
$S:1}
C.b3r.prototype={
$1(d){var w=this.a
return new C.Pj(w.e,w.f,null)},
$S:z+1}
C.cdk.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
C.cdl.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
C.cdm.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
C.cdn.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
C.cdp.prototype={
$1(d){var w=this.a
return w.p(new C.cdo(w,this.b))},
$S:10}
C.cdo.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(C.afM.prototype,"gaYH","Rw",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.N,[C.axM,C.a14,C.OA])
w(A.J,[C.C2,C.Pj])
w(A.a2,[C.aEC,C.afM])
w(A.bY,[C.bNB,C.bNC,C.bND,C.bNE,C.bNF,C.b3s,C.cdk,C.cdl,C.cdm,C.cdn,C.cdo])
w(A.H,[C.adl,C.agx])
w(A.cM,[C.cFY,C.cFX,C.cFZ])
v(C.aqj,A.eZ)
w(A.bE,[C.b3r,C.cdp])})()
A.bI(b.typeUniverse,JSON.parse('{"C2":{"J":[],"e":[],"f":[]},"aEC":{"a2":["C2"]},"adl":{"H":[],"e":[],"f":[]},"agx":{"H":[],"e":[],"f":[]},"Pj":{"J":[],"e":[],"f":[]},"aqj":{"J":[],"e":[],"f":[]},"afM":{"a2":["Pj"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.C
return{v:w("ax<OA?>"),D:w("a14"),w:w("cb<c,c>"),L:w("r<+(c,c)>"),p:w("r<e>"),j:w("t<@>"),P:w("a4<c,@>"),f:w("a4<@,@>"),l:w("dL"),R:w("axM"),e:w("pK"),N:w("c"),y:w("B"),z:w("@"),g:w("t<@>?"),Y:w("a4<@,@>?"),q:w("OA?"),H:w("~")}})();(function constants(){D.ceV=new A.D("Recebes de volta",null,B.L,null,null,null,null,null,null,null)
D.aA7=new A.by(1,B.al,D.ceV,null)
D.aCx=new A.b3(57450,"HeroiconsSolid",null,!1)
D.aDd=new A.b0(M.vx,18,null,null,null,null)
D.bIj={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a18=new A.cb(D.bIj,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bIc={refund_full:0,refund_partial:1,partner_favor:2}
D.a1a=new A.cb(D.bIc,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bIo={confirmed:0,completed:1,payment_overdue:2}
D.a7Y=new A.eg(D.bIo,3,A.C("eg<c>"))
D.c5F=new A.O(!0,B.h8,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccx=new A.D("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.ce3=new A.D("AS CONTAS",null,B.aF,null,null,null,null,null,null,null)
D.ceK=new A.D("O QUE PODES FAZER",null,B.aF,null,null,null,null,null,null,null)
D.cfK=new A.D("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.zn,null,null,null,null,null,null,null)
D.ciE=new A.D("Abrir disputa",null,B.tg,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"dYg","d3p",()=>B.bw.Nl(0,new C.cFY(),new C.cFZ(),x.q,x.N))})()};
(a=>{a["YO5HFmHijTTOs7/KWCH95kfVg9k="]=a.current})($__dart_deferred_initializers__);