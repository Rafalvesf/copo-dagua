((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,L,M,E,C={
aZw(d){return C.dYm(d)},
dYm(a4){var w=0,v=A.n(x.R),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$aZw=A.j(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0=30
a1=48
t=4
i=$.R().b
i===$&&A.b()
w=7
return A.d(i.S("platform_settings").cH(0).U("id",1).ew(0),$async$aZw)
case 7:r=a6
i=A.aB(J.i(r,"cancellation_penalty_days"))
h=i==null?null:B.k.G(i)
a0=h==null?30:h
i=A.aB(J.i(r,"deposit_refund_window_hours"))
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
return A.d(i.S("bookings").an(0,"proposals(deposit_refundable), payments(type, status, paid_at, updated_at)").U("id",a4).cj(),$async$aZw)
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
i=J.ah(i==null?B.aj:i)
while(i.q()){k=i.gD(i)
if(!J.o(J.i(k,"status"),"paid"))continue
if(J.o(J.i(k,"type"),"deposit")){d=J.i(k,"paid_at")
if(d==null)d=J.i(k,"updated_at")
j=A.cV(A.a1(d==null?"":d))
if(j!=null)p=j}else o=!0}t=2
w=11
break
case 9:t=8
a3=s.pop()
w=11
break
case 8:w=2
break
case 11:u=new C.aB2(p,a1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aZw,v)},
aB2:function aB2(d,e){this.b=d
this.e=e},
a1e(d,e){return C.dZV(d,e)},
dZV(d,a0){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a1e=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
p=$.R()
o=p.b
o===$&&A.b()
n=x.N
m=x.z
w=7
return A.d(o.aI("booking_cancel_state",A.S(["p_booking_id",d],n,m),m),$async$a1e)
case 7:r=a2
q=!1
t=9
e=J
w=12
return A.d(p.b.aI("booking_cancel_locked",A.S(["p_booking_id",d],n,m),m),$async$a1e)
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
case 11:if(x.f.b(r)){p=A.aB(J.i(r,"paid"))
if(p==null)p=0
o=J.i(r,"held_until")
o=A.cV(A.p(o==null?"":o))
o=o==null?null:o.d8()
n=q
m=J.o(J.i(r,"partial"),!0)
k=A.aB(J.i(r,"partner_keep_pct"))
if(k==null)k=0
j=J.o(J.i(r,"free_refund"),!0)
u=new C.a2N(p,o,n,m,k,j)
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
return A.d(C.aZw(d),$async$a1e)
case 13:i=a2
h=i.b
p=h==null
if(p)o=0
else o=a0==null?0:a0
u=new C.a2N(o,p?null:h.d8().dj(A.e1(0,i.e,0,0,0,0).a),!1,!1,0,!1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$a1e,v)},
dsR(d){return H.Yl[A.ds(d)-1]+" "+A.aw(d)+" "+B.aU[A.aj(d)-1]+" \xe0s "+B.f.aQ(B.l.k(A.fS(d)),2,"0")+":"+B.f.aQ(B.l.k(A.fN(d)),2,"0")},
doJ(d,e,f,g,h,i,j,k,l){return new C.D1(k,j,g,l,i,h,f,e,d,null)},
a2N:function a2N(d,e,f,g,h,i){var _=this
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
aHZ:function aHZ(d){this.d=d
this.c=this.a=null},
bT3:function bT3(d,e){this.a=d
this.b=e},
bT4:function bT4(d,e){this.a=d
this.b=e},
bT5:function bT5(d,e){this.a=d
this.b=e},
bT6:function bT6(d,e){this.a=d
this.b=e},
bT7:function bT7(d){this.a=d},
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
dhP(d,e){return new C.atp(d,e,null)},
PN:function PN(d,e){this.a=d
this.b=e},
cQa:function cQa(){},
cQ9:function cQ9(){},
cQb:function cQb(){},
atp:function atp(d,e,f){this.e=d
this.f=e
this.a=f},
b7A:function b7A(d,e,f){this.a=d
this.b=e
this.c=f},
b7z:function b7z(d){this.a=d},
QB:function QB(d,e,f){this.c=d
this.d=e
this.a=f},
aig:function aig(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
ckI:function ckI(d){this.a=d},
ckJ:function ckJ(d){this.a=d},
ckK:function ckK(d,e){this.a=d
this.b=e},
ckL:function ckL(d){this.a=d},
ckN:function ckN(d,e){this.a=d
this.b=e},
ckM:function ckM(d,e){this.a=d
this.b=e},
a1l(d,e){var w=0,v=A.n(x.e),u,t,s,r,q,p,o
var $async$a1l=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.aZ9(),$async$a1l)
case 3:t=$.R()
s=t.b
s===$&&A.b()
w=4
return A.d(s.S("bookings").an(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").U("id",d),$async$a1l)
case 4:r=g
w=5
return A.d(t.b.S("payments").an(0,"booking_id, type, status, amount, paid_at, due_at, provider").U("booking_id",d).Cn(0,"created_at"),$async$a1l)
case 5:q=g
t=J.a7(r)
if(t.ga_(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.i(t.gI(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
s=J.cz(s==null?"Parceiro":s)
p=s}else{s=E.dc3(s.a(J.i(t.gI(r),"events")))
p=s}}if(t.ga_(r))o=""
else{s=x.Y.a(J.i(t.gI(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
o=J.cz(s==null?"":s)}u=E.dql(p,"Reserva "+(t.ga_(r)?"":M.cTt(J.i(t.gI(r),"booking_number"),o,J.i(t.gI(r),"reference"))),r,q,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$a1l,v)}},D,F
J=c[1]
A=c[0]
B=c[2]
G=c[238]
H=c[426]
I=c[221]
K=c[248]
L=c[425]
M=c[159]
E=c[138]
C=a.updateHolder(c[74],C)
D=c[424]
F=c[204]
C.aB2.prototype={}
C.a2N.prototype={}
C.D1.prototype={
O(){return new C.aHZ(new A.aL(B.at,$.ab()))}}
C.aHZ.prototype={
m(){var w=this.d
w.a0$=$.ab()
w.X$=0
this.a8()},
t(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a.r,e=f.a,d=f.b,a0=d!=null,a1=!a0||new A.aa(Date.now(),0,!1).eW(d),a2=f.c,a3=!a2,a4=!a3||h.a.e,a5=!h.a.e,a6=a5&&f.d&&e>0,a7=a5&&f.f&&!a1&&e>0,a8=!a4,a9=a8&&a5&&!a1&&e>0&&!a6&&!a7
a5=f.e
if(a5===B.k.fB(a5))w=B.k.a5(a5,0)
else{v=B.k.a5(a5,1)
w=A.aT(v,".",",")}u=a6?B.k.aB(e*a5)/100:0
if(a6)t=e-u
else t=a9?0:e
if(a2){s="J\xe1 est\xe1 pago"
r="Passaram 48 h desde o pagamento: esta reserva j\xe1 n\xe3o pode ser cancelada e o valor n\xe3o \xe9 devolvido. Se precisarem de mudar alguma coisa, falem na conversa."}else{a5=h.a
if(a5.e)if(a4){s="J\xe1 n\xe3o podes cancelar"
r="Depois de aceitares, a reserva s\xf3 pode ser cancelada pelo organizador. Podes propor outro dia ou pedir uma altera\xe7\xe3o."}else{r=e>0&&a0?"O sinal ainda est\xe1 cativo (at\xe9 "+C.dsR(d)+"). Se cancelares, o cliente recebe os "+A.aD(e,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
s="O cliente recebe tudo de volta"}else if(a6){s="Recebes "+A.aD(t,!0)+" de volta"
r="Pagaste h\xe1 mais de 48 h. Podes cancelar, mas a taxa de servi\xe7o n\xe3o \xe9 devolvida e "+w+" % do valor fica para "+h.a.f+" pelo cancelamento."}else if(a7){r="Cancelas dentro do prazo de "+a5.f+": recebes os "+A.aD(e,!0)+" de volta. A taxa de servi\xe7o n\xe3o \xe9 devolvida."
s="Ainda recebes o valor de volta"}else if(a9){s="Perdes o sinal de "+A.aD(e,!0)
r="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+h.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(e>0&&a0){r="Pagaste h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.dsR(d)+", recebes os "+A.aD(e,!0)+" de volta."
s="Ainda recebes tudo de volta"}else{r="Se cancelares, "+a5.f+" \xe9 avisado e a reserva fica sem efeito."
s="Ainda n\xe3o pagaste nada"}}q=!a8||a9?B.hf:B.f7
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
v=A.G(A.a([A.V(A.w(A.a([A.f(v.c,g,g,g,g,B.b0,g,g),B.aB,A.f(v.d,g,g,g,g,B.K,g,g)],o),B.F,B.h,B.i),1),B.ag,B.aa],o),B.t,B.h,B.i,0,g)
n=A.a([A.vr(A.G(A.a([A.x(g,g,B.n,g,g,new A.Q(A.th(q),g,g,g,g,g,B.aq),g,8,B.dJ,g,g,g,8),B.ag,A.V(A.w(A.a([A.f(s,g,g,g,g,B.a1,g,g),B.aB,A.f(r,g,g,g,g,B.bW,g,g)],o),B.F,B.h,B.i),1)],o),B.F,B.h,B.i,0,g),B.u,B.fe,16,q)],o)
m=h.a
if(m.e)m=m.y!=null||m.z!=null
else m=!1
if(m){m=A.Z(22)
l=A.a([],o)
if(h.a.y!=null)l.push(new C.afD("Propor outro dia","O sinal fica para o dia novo",new C.bT3(h,b0),g))
k=h.a
if(k.y!=null&&k.z!=null)l.push(B.kX)
if(h.a.z!=null)l.push(new C.afD("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bT4(h,b0),g))
B.e.n(n,A.a([B.a0,D.cib,B.N,A.x(g,A.w(l,B.t,B.h,B.i),B.n,g,g,new A.Q(B.ah,g,g,m,g,g,B.z),g,g,g,B.d0,g,g,g)],o))}if(d.length!==0&&a8){m=A.Z(22)
l=A.a([],o)
for(j=0;k=d.length,j<k;++j){k=j===k-1?g:B.hh
i=d[j]
l.push(A.x(g,A.G(A.a([new A.bv(1,B.ak,A.f(i.a,g,g,g,g,B.K,g,g),g),A.f(i.b,g,g,g,g,B.bI,g,g)],o),B.t,B.h,B.i,0,g),B.n,g,g,new A.Q(g,g,k,g,g,g,B.z),g,48,g,g,g,g,g))}d=A.a([B.a0,D.chw,B.N,A.x(g,A.w(l,B.t,B.h,B.i),B.n,g,g,new A.Q(B.ah,g,g,m,g,g,B.z),g,g,g,B.d0,g,g,g)],o)
if(!h.a.e&&a0&&a3)B.e.n(d,A.a([B.N,A.G(A.a([D.aBJ,A.f(A.aD(t,!0),g,g,g,g,B.bZ,g,g)],o),B.fT,B.h,B.i,0,B.aX)],o))
B.e.n(n,d)}if(a8){d=h.a
a0=d.e
a3=A.f(a0?"PORQU\xca":"PORQU\xca (SE QUISERES)",g,g,g,g,B.aG,g,g)
a8=A.Z(26)
m=A.aY(B.y,B.J,1.5)
B.e.n(n,A.a([B.a0,a3,B.N,A.x(B.ba,A.cy(g,B.a9,!1,g,!0,B.x,g,A.cE(),h.d,g,g,g,g,g,2,A.jx(g,B.aJ,g,g,g,g,g,g,!0,B.aJ,g,g,g,g,g,g,!1,g,g,g,g,B.aJ,g,g,g,g,g,g,g,g,B.lL,a0?"Diz ao cliente porque cancelas":"Diz a "+d.f+" o que mudou",g,g,g,g,!0,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g),B.a2,!0,g,!0,g,!1,g,B.aF,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,B.as,g,g,g,g,g,g,g,g,g,g,g,B.dP,!0,B.az,g,B.b9,g,g,g,g),B.n,g,g,new A.Q(B.u,g,m,a8,g,g,B.z),g,52,g,B.ff,g,g,g)],o))}n.push(B.a0)
n.push(A.f(p,g,g,g,g,B.bW,g,g))
d=A.e2(A.w(n,B.B,B.h,B.i),B.x,g,B.dK,g,B.ax)
if(a4)a0="Falar com a equipa"
else a0=a9?"Cancelar e perder o sinal":"Cancelar reserva"
a0=A.V(new C.ajb(a0,!0,a4?new C.bT5(h,b0):new C.bT6(h,b0),g),1)
a3=a4?"OK":"Manter reserva"
return A.bK(!0,new A.M(new A.a0(0,0,0,a5.f.d),A.w(A.a([new A.M(K.l1,v,g),new A.cY(1,B.b_,d,g),new A.M(I.of,A.G(A.a([a0,B.a8,A.V(new C.ajb(a3,!1,new C.bT7(b0),g),1)],o),B.t,B.h,B.i,0,g),g)],o),B.B,B.h,B.I),g),g,B.a4,!1)}}
C.afD.prototype={
t(d){var w=null,v=x.p
return A.fB(!1,w,!0,new A.e9(G.uA,A.G(A.a([A.V(A.w(A.a([A.f(this.c,w,w,w,w,B.a1,w,w),A.f(this.d,w,w,w,w,B.K,w,w)],v),B.F,B.h,B.I),1),B.wm],v),B.t,B.h,B.i,0,w),w),w,!0,w,w,w,w,w,w,w,w,this.e,w,w,w,w,w,w,w)}}
C.ajb.prototype={
t(d){var w,v=null,u=this.e,t=this.c
if(this.d){w=A.hh(v,v,B.u,v,v,v,v,v,v,B.y,v,v,B.iy,v,B.ai,B.bb,v,v,B.d6,v)
w=new A.ap(A.hu(A.f(t,2,v,v,v,v,B.a5,v),u,w),v)
u=w}else{w=A.cc(B.Q,v,v,B.u,v,B.iy,B.ai,v,v,B.d6)
w=new A.ap(A.bG(A.f(t,2,v,v,v,v,B.a5,v),u,w),v)
u=w}return A.az(u,52,v)}}
C.PN.prototype={
gPr(d){var w=this.b
return J.o(w==null?null:J.i(w,"status"),"open")}}
C.atp.prototype={
bb(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.F($.deS().$1(r.e),x.v),k=l.gu(l)
if(k==null)return B.aa
w=k.b
if(k.gPr(0)){l=D.a2x.h(0,w==null?q:J.i(w,"reason"))
return r.a2U("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",B.hl,D.aE5,"Em disputa")}l=w!=null
v=!1
if(l)if(J.o(J.i(w,"status"),p))v=!(!k.gPr(0)&&D.a9e.v(0,k.a))
if(v){l=$.aJ
v=J.a7(w)
u=D.a2z.h(0,v.h(w,o))
if(u==null)u=n
v=A.y(v.h(w,m))
return r.a2U(v==null?"":v,l,B.i0,u)}if(!(!k.gPr(0)&&D.a9e.v(0,k.a)))return B.aa
v=x.p
u=A.a([],v)
if(l&&J.o(J.i(w,"status"),p)){l=$.aJ
t=J.a7(w)
s=D.a2z.h(0,t.h(w,o))
if(s==null)s=n
t=A.y(t.h(w,m))
B.e.n(u,A.a([r.a2U(t==null?"":t,l,B.i0,s),B.af],v))}u.push(new A.ap(A.ON(D.aEO,D.cfU,new C.b7A(r,d,e),A.k5(q,q,q,q,q,q,q,q,q,B.a_,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.w(u,B.B,B.h,B.i)},
a2U(d,e,f,g){var w=null,v=A.pA(22),u=A.b1(f,e,w,w,22),t=x.p,s=A.a([A.f(g,w,w,w,w,A.aK(w,w,e,w,w,w,w,w,w,w,w,14,w,w,B.D,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)B.e.n(s,A.a([B.ao,A.f(d,w,w,w,w,F.Ac,w,w)],t))
return A.x(w,A.G(A.a([u,B.a7,A.V(A.w(s,B.F,B.h,B.i),1)],t),B.F,B.h,B.i,0,w),B.n,w,w,v,w,w,w,B.bo,w,w,w)}}
C.QB.prototype={
O(){return new C.aig(new A.aL(B.at,$.ab()))}}
C.aig.prototype={
m(){var w=this.e
w.a0$=$.ab()
w.X$=0
this.a8()},
Sz(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Sz=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(B.f.B(m.a.a).length<10){r.p(new C.ckI(r))
w=1
break}r.p(new C.ckJ(r))
t=4
p=$.R().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.aI("open_dispute",A.S(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",B.f.B(m.a.a)],x.N,o),o),$async$Sz)
case 7:m=r.c
if(m!=null)A.ak(m,!1).al(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.a9(l)
if(m instanceof A.cL){q=m
r.p(new C.ckK(r,q))}else r.p(new C.ckL(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Sz,v)},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.db(D.a2x,n,n)
m.M(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.eg(m,A.v(m).i("eg<1,2>")).gW(0);v.q();){u=v.d
t=A.f(u.b,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.aJ
q=s?B.u:B.y
w.push(A.tw(o,t,new A.P(!0,q,o,o,o,o,o,B.bn,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new C.ckN(p,u),o,s,r,!1,o))}w=A.a([D.cmf,B.ay,D.cjb,B.a0,A.eE(B.bq,w,B.n,B.bC,8,8),B.aE,A.cy(o,B.a9,!1,o,!0,B.x,o,A.cE(),p.e,o,o,o,o,o,2,B.Rg,B.a2,!0,o,!0,o,!1,o,B.aF,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.as,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.az,o,B.b9,o,o,o,o)],n)
v=p.r
if(v!=null)B.e.n(w,A.a([B.N,A.f(v,o,o,o,o,D.c8M,o,o)],n))
w.push(B.a0)
n=p.f?o:p.gb0N()
v=A.cc(B.Q,o,o,o,B.f1,o,B.ai,o,o,o)
w.push(new A.ap(A.bG(A.f(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o),n,v),o))
return A.e2(A.w(w,B.B,B.h,B.I),B.x,o,B.Pl,o,B.ax)}}
var z=a.updateTypes(["F<PN?>(aq,c)","QB(L)","F<~>()"])
C.bT3.prototype={
$0(){A.ak(this.b,!1).bm()
this.a.a.y.$0()},
$S:0}
C.bT4.prototype={
$0(){A.ak(this.b,!1).bm()
this.a.a.z.$0()},
$S:0}
C.bT5.prototype={
$0(){A.ak(this.b,!1).bm()
this.a.a.x.$0()},
$S:0}
C.bT6.prototype={
$0(){return A.ak(this.b,!1).al(B.f.B(this.a.d.a.a))},
$S:0}
C.bT7.prototype={
$0(){return A.ak(this.a,!1).bm()},
$S:0}
C.cQa.prototype={
$2(d,e){return this.aIj(d,e)},
aIj(d,e){var w=0,v=A.n(x.q),u,t=2,s=[],r,q,p,o,n,m
var $async$$2=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=$.R().b
p===$&&A.b()
w=7
return A.d(p.S("bookings").an(0,"status, disputes(id, status, reason, resolution, refund_amount, admin_note, created_at)").U("id",e).cj(),$async$$2)
case 7:r=g
if(r==null){u=null
w=1
break}p=x.g.a(J.i(r,"disputes"))
if(p==null)p=B.aj
o=J.bi(p,x.P)
o.c5(0,new C.cQ9())
q=o
o=A.a1(J.i(r,"status"))
p=J.aU(q)===0?null:J.fj(q)
u=new C.PN(o,p)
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
C.cQ9.prototype={
$2(d,e){var w="created_at"
return B.f.bq(A.a1(J.i(e,w)),A.a1(J.i(d,w)))},
$S:519}
C.cQb.prototype={
$2(d,e){return null},
$S:1549}
C.b7A.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bN(null,new C.b7z(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.aj($.deS().$1(t.e))
return A.l(null,v)}})
return A.m($async$$0,v)},
$S:1}
C.b7z.prototype={
$1(d){var w=this.a
return new C.QB(w.e,w.f,null)},
$S:z+1}
C.ckI.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
C.ckJ.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
C.ckK.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
C.ckL.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
C.ckN.prototype={
$1(d){var w=this.a
return w.p(new C.ckM(w,this.b))},
$S:11}
C.ckM.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(C.aig.prototype,"gb0N","Sz",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.O,[C.aB2,C.a2N,C.PN])
w(A.I,[C.D1,C.QB])
w(A.Y,[C.aHZ,C.aig])
w(A.bQ,[C.bT3,C.bT4,C.bT5,C.bT6,C.bT7,C.b7A,C.ckI,C.ckJ,C.ckK,C.ckL,C.ckM])
w(A.E,[C.afD,C.ajb])
w(A.cs,[C.cQa,C.cQ9,C.cQb])
v(C.atp,A.eF)
w(A.bz,[C.b7z,C.ckN])})()
A.bB(b.typeUniverse,JSON.parse('{"D1":{"I":[],"e":[],"h":[]},"aHZ":{"Y":["D1"]},"afD":{"E":[],"e":[],"h":[]},"ajb":{"E":[],"e":[],"h":[]},"QB":{"I":[],"e":[],"h":[]},"atp":{"I":[],"e":[],"h":[]},"aig":{"Y":["QB"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.B
return{v:w("av<PN?>"),D:w("a2N"),w:w("c8<c,c>"),L:w("r<+(c,c)>"),p:w("r<e>"),j:w("t<@>"),P:w("a3<c,@>"),f:w("a3<@,@>"),l:w("dJ"),R:w("aB2"),e:w("qg"),N:w("c"),y:w("A"),z:w("@"),g:w("t<@>?"),Y:w("a3<@,@>?"),q:w("PN?"),H:w("~")}})();(function constants(){D.cik=new A.D("Recebes de volta",null,B.K,null,null,null,null,null,null,null)
D.aBJ=new A.bv(1,B.ak,D.cik,null)
D.aE5=new A.b3(57450,"HeroiconsSolid",null,!1)
D.aEO=new A.b0(L.wf,18,null,null,null,null)
D.bKv={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a2x=new A.c8(D.bKv,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bKp={refund_full:0,refund_partial:1,partner_favor:2}
D.a2z=new A.c8(D.bKp,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bKA={confirmed:0,completed:1,payment_overdue:2}
D.a9e=new A.e8(D.bKA,3,A.B("e8<c>"))
D.c8M=new A.P(!0,B.hl,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfU=new A.D("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.chw=new A.D("AS CONTAS",null,B.aG,null,null,null,null,null,null,null)
D.cib=new A.D("O QUE PODES FAZER",null,B.aG,null,null,null,null,null,null,null)
D.cjb=new A.D("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.Ac,null,null,null,null,null,null,null)
D.cmf=new A.D("Abrir disputa",null,B.Ae,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eaq","deS",()=>B.bp.Op(0,new C.cQa(),new C.cQb(),x.q,x.N))})()};
(a=>{a["BCBpQj+Xjcvf7s49D4t/+mb6qVE="]=a.current})($__dart_deferred_initializers__);