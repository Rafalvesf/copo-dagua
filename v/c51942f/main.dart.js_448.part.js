((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,L,E,C={
b_N(d){return C.e3C(d)},
e3C(a4){var w=0,v=A.n(x.R),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$b_N=A.j(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0=30
a1=48
t=4
i=$.Q().b
i===$&&A.b()
w=7
return A.d(i.R("platform_settings").ck(0).T("id",1).e4(0),$async$b_N)
case 7:r=a6
i=A.az(J.i(r,"cancellation_penalty_days"))
h=i==null?null:B.j.H(i)
a0=h==null?30:h
i=A.az(J.i(r,"deposit_refund_window_hours"))
g=i==null?null:B.j.H(i)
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
return A.d(i.R("bookings").ak(0,"proposals(deposit_refundable), payments(type, status, paid_at, updated_at)").T("id",a4).c6(),$async$b_N)
case 12:n=a6
i=n
m=i==null?null:J.i(i,"proposals")
if(x.j.b(m))e=J.dx(m)?null:J.fo(m)
else e=m
l=e
i=x.Y.a(l)
i=A.dP(i==null?null:J.i(i,"deposit_refundable"))
q=i!==!1
i=n
i=i==null?null:J.i(i,"payments")
x.g.a(i)
i=J.ab(i==null?B.ak:i)
while(i.q()){k=i.gC(i)
if(!J.p(J.i(k,"status"),"paid"))continue
if(J.p(J.i(k,"type"),"deposit")){d=J.i(k,"paid_at")
if(d==null)d=J.i(k,"updated_at")
j=A.cw(A.a0(d==null?"":d))
if(j!=null)p=j}else o=!0}t=2
w=11
break
case 9:t=8
a3=s.pop()
w=11
break
case 8:w=2
break
case 11:u=new C.aC5(p,a1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$b_N,v)},
aC5:function aC5(d,e){this.b=d
this.e=e},
a1W(d,e){return C.e5a(d,e)},
e5a(d,a0){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a1W=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
p=$.Q()
o=p.b
o===$&&A.b()
n=x.N
m=x.z
w=7
return A.d(o.aF("booking_cancel_state",A.T(["p_booking_id",d],n,m),m),$async$a1W)
case 7:r=a2
q=!1
t=9
e=J
w=12
return A.d(p.b.aF("booking_cancel_locked",A.T(["p_booking_id",d],n,m),m),$async$a1W)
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
o=A.cw(A.o(o==null?"":o))
o=o==null?null:o.ci()
n=q
m=J.p(J.i(r,"partial"),!0)
k=A.az(J.i(r,"partner_keep_pct"))
if(k==null)k=0
j=J.p(J.i(r,"free_refund"),!0)
u=new C.a3w(p,o,n,m,k,j)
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
return A.d(C.b_N(d),$async$a1W)
case 13:i=a2
h=i.b
p=h==null
if(p)o=0
else o=a0==null?0:a0
u=new C.a3w(o,p?null:h.ci().di(A.e5(0,i.e,0,0,0,0).a),!1,!1,0,!1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$a1W,v)},
dyK(d){return G.YS[A.de(d)-1]+" "+A.at(d)+" "+B.aI[A.aj(d)-1]+" \xe0s "+B.f.aP(B.l.k(A.fh(d)),2,"0")+":"+B.f.aP(B.l.k(A.f9(d)),2,"0")},
duB(d,e,f,g,h,i,j,k,l){return new C.Dn(k,j,g,l,i,h,f,e,d,null)},
a3w:function a3w(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
Dn:function Dn(d,e,f,g,h,i,j,k,l,m){var _=this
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
aJ1:function aJ1(d){this.d=d
this.c=this.a=null},
bVh:function bVh(d,e){this.a=d
this.b=e},
bVi:function bVi(d,e){this.a=d
this.b=e},
bVj:function bVj(d,e){this.a=d
this.b=e},
bVk:function bVk(d,e){this.a=d
this.b=e},
bVl:function bVl(d){this.a=d},
agu:function agu(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ak2:function ak2(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dnD(d,e){return new C.auo(d,e,null)},
Qn:function Qn(d,e){this.a=d
this.b=e},
cV7:function cV7(){},
cV6:function cV6(){},
cV8:function cV8(){},
auo:function auo(d,e,f){this.e=d
this.f=e
this.a=f},
b9k:function b9k(d,e,f){this.a=d
this.b=e
this.c=f},
b9j:function b9j(d){this.a=d},
Re:function Re(d,e,f){this.c=d
this.d=e
this.a=f},
aj9:function aj9(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
coE:function coE(d){this.a=d},
coF:function coF(d){this.a=d},
coG:function coG(d,e){this.a=d
this.b=e},
coH:function coH(d){this.a=d},
coJ:function coJ(d,e){this.a=d
this.b=e},
coI:function coI(d,e){this.a=d
this.b=e},
a22(d,e){var w=0,v=A.n(x.e),u,t,s,r,q,p,o
var $async$a22=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.b_q(),$async$a22)
case 3:t=$.Q()
s=t.b
s===$&&A.b()
w=4
return A.d(s.R("bookings").ak(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").T("id",d),$async$a22)
case 4:r=g
w=5
return A.d(t.b.R("payments").ak(0,"booking_id, type, status, amount, paid_at, due_at, provider").T("booking_id",d).u6(0,"created_at"),$async$a22)
case 5:q=g
t=J.a7(r)
if(t.ga0(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.i(t.gI(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
s=J.cB(s==null?"Parceiro":s)
p=s}else{s=E.dhF(s.a(J.i(t.gI(r),"events")))
p=s}}if(t.ga0(r))o=""
else{s=x.Y.a(J.i(t.gI(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
o=J.cB(s==null?"":s)}u=E.dwf(p,"Reserva "+(t.ga0(r)?"":L.cYq(J.i(t.gI(r),"booking_number"),o,J.i(t.gI(r),"reference"))),r,q,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$a22,v)}},D,F
J=c[1]
A=c[0]
B=c[2]
G=c[458]
H=c[241]
I=c[268]
K=c[457]
L=c[170]
E=c[148]
C=a.updateHolder(c[80],C)
D=c[456]
F=c[220]
C.aC5.prototype={}
C.a3w.prototype={}
C.Dn.prototype={
P(){return new C.aJ1(new A.aP(B.aw,$.ad()))}}
C.aJ1.prototype={
p(){var w=this.d
w.a_$=$.ad()
w.W$=0
this.a7()},
t(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a.r,e=f.a,d=f.b,a0=d!=null,a1=!a0||new A.a9(Date.now(),0,!1).eO(d),a2=f.c,a3=!a2,a4=!a3||h.a.e,a5=!h.a.e,a6=a5&&f.d&&e>0,a7=a5&&f.f&&!a1&&e>0,a8=!a4,a9=a8&&a5&&!a1&&e>0&&!a6&&!a7
a5=f.e
if(a5===B.j.eC(a5))w=B.j.a6(a5,0)
else{v=B.j.a6(a5,1)
w=A.aM(v,".",",")}u=a6?B.j.aq(e*a5)/100:0
if(a6)t=e-u
else t=a9?0:e
if(a2){s="J\xe1 est\xe1 pago"
r="Passaram 48 h desde o pagamento: esta reserva j\xe1 n\xe3o pode ser cancelada e o valor n\xe3o \xe9 devolvido. Se precisarem de mudar alguma coisa, falem na conversa."}else{a5=h.a
if(a5.e)if(a4){s="J\xe1 n\xe3o podes cancelar"
r="Depois de aceitares, a reserva s\xf3 pode ser cancelada pelo organizador. Podes propor outro dia ou pedir uma altera\xe7\xe3o."}else{r=e>0&&a0?"O sinal ainda est\xe1 cativo (at\xe9 "+C.dyK(d)+"). Se cancelares, o cliente recebe os "+A.ay(e,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
s="O cliente recebe tudo de volta"}else if(a6){s="Recebes "+A.ay(t,!0)+" de volta"
r="Pagaste h\xe1 mais de 48 h. Podes cancelar, mas a taxa de servi\xe7o n\xe3o \xe9 devolvida e "+w+" % do valor fica para "+h.a.f+" pelo cancelamento."}else if(a7){r="Cancelas dentro do prazo de "+a5.f+": recebes os "+A.ay(e,!0)+" de volta. A taxa de servi\xe7o n\xe3o \xe9 devolvida."
s="Ainda recebes o valor de volta"}else if(a9){s="Perdes o sinal de "+A.ay(e,!0)
r="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+h.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(e>0&&a0){r="Pagaste h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.dyK(d)+", recebes os "+A.ay(e,!0)+" de volta."
s="Ainda recebes tudo de volta"}else{r="Se cancelares, "+a5.f+" \xe9 avisado e a reserva fica sem efeito."
s="Ainda n\xe3o pagaste nada"}}q=!a8||a9?B.hs:B.fa
if(a4)p="Se n\xe3o conseguires mesmo fazer o evento, fala com a equipa \xc0 Nossa!."
else{d=h.a
if(d.e)p="O cliente \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
else{d=e>0&&a1&&a0?"Depois dessa hora, o sinal deixa de ser devolvido. Esta a\xe7\xe3o n\xe3o pode ser desfeita.":d.f+" \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
p=d}}d=A.a([],x.L)
a0=e>0
if(a0){if(!a3||a6||a7)a5="Pago"
else a5=h.a.e?"Sinal pago pelo cliente":"Sinal pago"
d.push(new A.S(a5,A.ay(e,!0)))}if(a6)d.push(new A.S("Para "+h.a.f+" ("+w+" %)","\u2212"+A.ay(u,!0)))
if(h.a.e&&a0)d.push(new A.S("Devolvido ao cliente",A.ay(e,!0)))
a5=h.a
if(!a5.e){v=a5.w
v=(v==null?0:v)>0}else v=!1
if(v){a5=a5.w
a5.toString
d.push(new A.S("Resto ("+A.ay(a5,!0)+")","J\xe1 n\xe3o pagas"))}a5=A.aN(b0,g,x.l).w
v=h.a
o=x.p
v=A.B(A.a([A.U(A.x(A.a([A.f(v.c,g,g,g,g,B.aY,g,g),B.ay,A.f(v.d,g,g,g,g,B.J,g,g)],o),B.A,B.h,B.i),1),B.ag,B.aa],o),B.t,B.h,B.i,0,g)
n=A.a([A.vQ(A.B(A.a([A.v(g,g,B.m,g,g,new A.N(A.tA(q),g,g,g,g,g,B.ap),g,8,B.da,g,g,g,8),B.ag,A.U(A.x(A.a([A.f(s,g,g,g,g,B.S,g,g),B.ay,A.f(r,g,g,g,g,B.c_,g,g)],o),B.A,B.h,B.i),1)],o),B.A,B.h,B.i,0,g),B.u,B.el,16,q)],o)
m=h.a
if(m.e)m=m.y!=null||m.z!=null
else m=!1
if(m){m=A.Y(22)
l=A.a([],o)
if(h.a.y!=null)l.push(new C.agu("Propor outro dia","O sinal fica para o dia novo",new C.bVh(h,b0),g))
k=h.a
if(k.y!=null&&k.z!=null)l.push(B.l9)
if(h.a.z!=null)l.push(new C.agu("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bVi(h,b0),g))
B.e.m(n,A.a([B.a1,D.cky,B.N,A.v(g,A.x(l,B.t,B.h,B.i),B.m,g,g,new A.N(B.ab,g,g,m,g,g,B.y),g,g,g,B.db,g,g,g)],o))}if(d.length!==0&&a8){m=A.Y(22)
l=A.a([],o)
for(j=0;k=d.length,j<k;++j){k=j===k-1?g:B.h_
i=d[j]
l.push(A.v(g,A.B(A.a([new A.ba(1,B.ac,A.f(i.a,g,g,g,g,B.J,g,g),g),A.f(i.b,g,g,g,g,B.bs,g,g)],o),B.t,B.h,B.i,0,g),B.m,g,g,new A.N(g,g,k,g,g,g,B.y),g,48,g,g,g,g,g))}d=A.a([B.a1,D.cjP,B.N,A.v(g,A.x(l,B.t,B.h,B.i),B.m,g,g,new A.N(B.ab,g,g,m,g,g,B.y),g,g,g,B.db,g,g,g)],o)
if(!h.a.e&&a0&&a3)B.e.m(d,A.a([B.N,A.B(A.a([D.aCy,A.f(A.ay(t,!0),g,g,g,g,B.bY,g,g)],o),B.fI,B.h,B.i,0,B.aX)],o))
B.e.m(n,d)}if(a8){d=h.a
a0=d.e
a3=A.f(a0?"PORQU\xca":"PORQU\xca (SE QUISERES)",g,g,g,g,B.aE,g,g)
a8=A.Y(26)
m=A.aX(B.z,B.K,1.5)
B.e.m(n,A.a([B.a1,a3,B.N,A.v(B.b6,A.cz(g,B.ad,!1,g,!0,B.x,g,A.cA(),h.d,g,g,g,g,g,2,A.jk(g,B.aK,g,g,g,g,g,g,!0,B.aK,g,g,g,g,g,g,!1,g,g,g,g,B.aK,g,g,g,g,g,g,g,g,B.lY,a0?"Diz ao cliente porque cancelas":"Diz a "+d.f+" o que mudou",g,g,g,g,!0,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g),B.a2,!0,g,!0,g,!1,g,B.aG,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,B.ar,g,g,g,g,g,g,g,g,g,g,g,B.dV,!0,B.aA,g,B.b9,g,g,g,g),B.m,g,g,new A.N(B.u,g,m,a8,g,g,B.y),g,52,g,B.fj,g,g,g)],o))}n.push(B.a1)
n.push(A.f(p,g,g,g,g,B.c_,g,g))
d=A.e8(A.x(n,B.C,B.h,B.i),B.x,g,g,B.dQ,g,B.au)
if(a4)a0="Falar com a equipa"
else a0=a9?"Cancelar e perder o sinal":"Cancelar reserva"
a0=A.U(new C.ak2(a0,!0,a4?new C.bVj(h,b0):new C.bVk(h,b0),g),1)
a3=a4?"OK":"Manter reserva"
return A.bM(!0,new A.M(new A.a1(0,0,0,a5.f.d),A.x(A.a([new A.M(I.ld,v,g),new A.cQ(1,B.aU,d,g),new A.M(H.lc,A.B(A.a([a0,B.a8,A.U(new C.ak2(a3,!1,new C.bVl(b0),g),1)],o),B.t,B.h,B.i,0,g),g)],o),B.C,B.h,B.I),g),g,B.a3,!1)}}
C.agu.prototype={
t(d){var w=null,v=x.p
return A.fJ(!1,w,!0,new A.ec(B.nT,A.B(A.a([A.U(A.x(A.a([A.f(this.c,w,w,w,w,B.S,w,w),A.f(this.d,w,w,w,w,B.J,w,w)],v),B.A,B.h,B.I),1),B.wI],v),B.t,B.h,B.i,0,w),w),w,!0,w,w,w,w,w,w,w,w,this.e,w,w,w,w,w,w,w)}}
C.ak2.prototype={
t(d){var w,v=null,u=this.e,t=this.c
if(this.d){w=A.fC(v,v,B.u,v,v,v,v,v,v,B.z,v,v,B.iN,v,B.aj,B.bd,v,v,B.dh,v)
w=new A.aq(A.fL(A.f(t,2,v,v,v,v,B.a6,v),u,w),v)
u=w}else{w=A.c8(B.P,v,v,B.u,v,B.iN,B.aj,v,v,B.dh)
w=new A.aq(A.bE(A.f(t,2,v,v,v,v,B.a6,v),u,w),v)
u=w}return A.aB(u,52,v)}}
C.Qn.prototype={
gQ0(d){var w=this.b
return J.p(w==null?null:J.i(w,"status"),"open")}}
C.auo.prototype={
b8(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.E($.dkA().$1(r.e),x.v),k=l.gu(l)
if(k==null)return B.aa
w=k.b
if(k.gQ0(0)){l=D.a33.h(0,w==null?q:J.i(w,"reason"))
return r.a3M("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",B.hy,D.aEY,"Em disputa")}l=w!=null
v=!1
if(l)if(J.p(J.i(w,"status"),p))v=!(!k.gQ0(0)&&D.a9P.v(0,k.a))
if(v){l=$.aJ
v=J.a7(w)
u=D.a35.h(0,v.h(w,o))
if(u==null)u=n
v=A.y(v.h(w,m))
return r.a3M(v==null?"":v,l,B.ic,u)}if(!(!k.gQ0(0)&&D.a9P.v(0,k.a)))return B.aa
v=x.p
u=A.a([],v)
if(l&&J.p(J.i(w,"status"),p)){l=$.aJ
t=J.a7(w)
s=D.a35.h(0,t.h(w,o))
if(s==null)s=n
t=A.y(t.h(w,m))
B.e.m(u,A.a([r.a3M(t==null?"":t,l,B.ic,s),B.af],v))}u.push(new A.aq(A.Pm(D.aFG,D.ci3,new C.b9k(r,d,e),A.k9(q,q,q,q,q,q,q,q,q,B.Z,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.x(u,B.C,B.h,B.i)},
a3M(d,e,f,g){var w=null,v=A.pQ(22),u=A.b2(f,e,w,w,22),t=x.p,s=A.a([A.f(g,w,w,w,w,A.aK(w,w,e,w,w,w,w,w,w,w,w,14,w,w,B.D,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)B.e.m(s,A.a([B.am,A.f(d,w,w,w,w,F.Az,w,w)],t))
return A.v(w,A.B(A.a([u,B.a5,A.U(A.x(s,B.A,B.h,B.i),1)],t),B.A,B.h,B.i,0,w),B.m,w,w,v,w,w,w,B.bp,w,w,w)}}
C.Re.prototype={
P(){return new C.aj9(new A.aP(B.aw,$.ad()))}}
C.aj9.prototype={
p(){var w=this.e
w.a_$=$.ad()
w.W$=0
this.a7()},
Td(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Td=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(B.f.B(m.a.a).length<10){r.n(new C.coE(r))
w=1
break}r.n(new C.coF(r))
t=4
p=$.Q().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.aF("open_dispute",A.T(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",B.f.B(m.a.a)],x.N,o),o),$async$Td)
case 7:m=r.c
if(m!=null)A.ai(m,!1).ai(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.aa(l)
if(m instanceof A.cM){q=m
r.n(new C.coG(r,q))}else r.n(new C.coH(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Td,v)},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.d5(D.a33,n,n)
m.K(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.ei(m,A.w(m).i("ei<1,2>")).gU(0);v.q();){u=v.d
t=A.f(u.b,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.aJ
q=s?B.u:B.z
w.push(A.tQ(o,t,new A.R(!0,q,o,o,o,o,o,B.bm,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new C.coJ(p,u),o,s,r,!1,o))}w=A.a([D.coO,B.av,D.clD,B.a1,A.eC(B.bq,w,B.m,B.bD,8,8),B.aB,A.cz(o,B.ad,!1,o,!0,B.x,o,A.cA(),p.e,o,o,o,o,o,2,B.RH,B.a2,!0,o,!0,o,!1,o,B.aG,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ar,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.aA,o,B.b9,o,o,o,o)],n)
v=p.r
if(v!=null)B.e.m(w,A.a([B.N,A.f(v,o,o,o,o,D.caF,o,o)],n))
w.push(B.a1)
n=p.f?o:p.gb2A()
v=A.c8(B.P,o,o,o,B.f3,o,B.aj,o,o,o)
w.push(new A.aq(A.bE(A.f(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o),n,v),o))
return A.e8(A.x(w,B.C,B.h,B.I),B.x,o,o,B.PN,o,B.au)}}
var z=a.updateTypes(["E<Qn?>(al,c)","Re(L)","E<~>()"])
C.bVh.prototype={
$0(){A.ai(this.b,!1).bk()
this.a.a.y.$0()},
$S:0}
C.bVi.prototype={
$0(){A.ai(this.b,!1).bk()
this.a.a.z.$0()},
$S:0}
C.bVj.prototype={
$0(){A.ai(this.b,!1).bk()
this.a.a.x.$0()},
$S:0}
C.bVk.prototype={
$0(){return A.ai(this.b,!1).ai(B.f.B(this.a.d.a.a))},
$S:0}
C.bVl.prototype={
$0(){return A.ai(this.a,!1).bk()},
$S:0}
C.cV7.prototype={
$2(d,e){return this.aJG(d,e)},
aJG(d,e){var w=0,v=A.n(x.q),u,t=2,s=[],r,q,p,o,n,m
var $async$$2=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=$.Q().b
p===$&&A.b()
w=7
return A.d(p.R("bookings").ak(0,"status, disputes(id, status, reason, resolution, refund_amount, admin_note, created_at)").T("id",e).c6(),$async$$2)
case 7:r=g
if(r==null){u=null
w=1
break}p=x.g.a(J.i(r,"disputes"))
if(p==null)p=B.ak
o=J.bi(p,x.P)
o.c7(0,new C.cV6())
q=o
o=A.a0(J.i(r,"status"))
p=J.aT(q)===0?null:J.fo(q)
u=new C.Qn(o,p)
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
C.cV6.prototype={
$2(d,e){var w="created_at"
return B.f.bn(A.a0(J.i(e,w)),A.a0(J.i(d,w)))},
$S:520}
C.cV8.prototype={
$2(d,e){return null},
$S:1575}
C.b9k.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bH(null,new C.b9j(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.ac($.dkA().$1(t.e))
return A.l(null,v)}})
return A.m($async$$0,v)},
$S:1}
C.b9j.prototype={
$1(d){var w=this.a
return new C.Re(w.e,w.f,null)},
$S:z+1}
C.coE.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
C.coF.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
C.coG.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
C.coH.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
C.coJ.prototype={
$1(d){var w=this.a
return w.n(new C.coI(w,this.b))},
$S:11}
C.coI.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(C.aj9.prototype,"gb2A","Td",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.O,[C.aC5,C.a3w,C.Qn])
w(A.J,[C.Dn,C.Re])
w(A.a_,[C.aJ1,C.aj9])
w(A.bN,[C.bVh,C.bVi,C.bVj,C.bVk,C.bVl,C.b9k,C.coE,C.coF,C.coG,C.coH,C.coI])
w(A.F,[C.agu,C.ak2])
w(A.cj,[C.cV7,C.cV6,C.cV8])
v(C.auo,A.eu)
w(A.bt,[C.b9j,C.coJ])})()
A.bw(b.typeUniverse,JSON.parse('{"Dn":{"J":[],"e":[],"h":[]},"aJ1":{"a_":["Dn"]},"agu":{"F":[],"e":[],"h":[]},"ak2":{"F":[],"e":[],"h":[]},"Re":{"J":[],"e":[],"h":[]},"auo":{"J":[],"e":[],"h":[]},"aj9":{"a_":["Re"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.A
return{v:w("ar<Qn?>"),D:w("a3w"),w:w("ca<c,c>"),L:w("q<+(c,c)>"),p:w("q<e>"),j:w("r<@>"),P:w("a2<c,@>"),f:w("a2<@,@>"),l:w("dz"),R:w("aC5"),e:w("qw"),N:w("c"),y:w("z"),z:w("@"),g:w("r<@>?"),Y:w("a2<@,@>?"),q:w("Qn?"),H:w("~")}})();(function constants(){D.ckJ=new A.C("Recebes de volta",null,B.J,null,null,null,null,null,null,null)
D.aCy=new A.ba(1,B.ac,D.ckJ,null)
D.aEY=new A.b7(57450,"HeroiconsSolid",null,!1)
D.aFG=new A.b_(K.wC,18,null,null,null,null)
D.bLS={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a33=new A.ca(D.bLS,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bLM={refund_full:0,refund_partial:1,partner_favor:2}
D.a35=new A.ca(D.bLM,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bLX={confirmed:0,completed:1,payment_overdue:2}
D.a9P=new A.e4(D.bLX,3,A.A("e4<c>"))
D.caF=new A.R(!0,B.hy,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ci3=new A.C("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.cjP=new A.C("AS CONTAS",null,B.aE,null,null,null,null,null,null,null)
D.cky=new A.C("O QUE PODES FAZER",null,B.aE,null,null,null,null,null,null,null)
D.clD=new A.C("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.Az,null,null,null,null,null,null,null)
D.coO=new A.C("Abrir disputa",null,B.AB,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"egO","dkA",()=>B.bl.OY(0,new C.cV7(),new C.cV8(),x.q,x.N))})()};
(a=>{a["qqUIBMzuSEUdu5CeNfoU68nmVFI="]=a.current})($__dart_deferred_initializers__);