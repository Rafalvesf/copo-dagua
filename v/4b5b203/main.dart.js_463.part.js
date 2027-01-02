((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,L,E,C={
b0G(d){return C.e8_(d)},
e8_(a4){var w=0,v=A.n(x.R),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$b0G=A.j(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0=30
a1=48
t=4
i=$.O().b
i===$&&A.b()
w=7
return A.d(i.R("platform_settings").ck(0).T("id",1).e8(0),$async$b0G)
case 7:r=a6
i=A.aA(J.i(r,"cancellation_penalty_days"))
h=i==null?null:B.j.H(i)
a0=h==null?30:h
i=A.aA(J.i(r,"deposit_refund_window_hours"))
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
i=$.O().b
i===$&&A.b()
w=12
return A.d(i.R("bookings").ak(0,"proposals(deposit_refundable), payments(type, status, paid_at, updated_at)").T("id",a4).c5(),$async$b0G)
case 12:n=a6
i=n
m=i==null?null:J.i(i,"proposals")
if(x.j.b(m))e=J.dj(m)?null:J.fs(m)
else e=m
l=e
i=x.Y.a(l)
i=A.dN(i==null?null:J.i(i,"deposit_refundable"))
q=i!==!1
i=n
i=i==null?null:J.i(i,"payments")
x.g.a(i)
i=J.ab(i==null?B.al:i)
while(i.p()){k=i.gB(i)
if(!J.r(J.i(k,"status"),"paid"))continue
if(J.r(J.i(k,"type"),"deposit")){d=J.i(k,"paid_at")
if(d==null)d=J.i(k,"updated_at")
j=A.cq(A.a1(d==null?"":d))
if(j!=null)p=j}else o=!0}t=2
w=11
break
case 9:t=8
a3=s.pop()
w=11
break
case 8:w=2
break
case 11:u=new C.aCQ(p,a1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$b0G,v)},
aCQ:function aCQ(d,e){this.b=d
this.e=e},
a2d(d,e){return C.e9y(d,e)},
e9y(d,a0){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a2d=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
p=$.O()
o=p.b
o===$&&A.b()
n=x.N
m=x.z
w=7
return A.d(o.aD("booking_cancel_state",A.U(["p_booking_id",d],n,m),m),$async$a2d)
case 7:r=a2
q=!1
t=9
e=J
w=12
return A.d(p.b.aD("booking_cancel_locked",A.U(["p_booking_id",d],n,m),m),$async$a2d)
case 12:q=e.r(a2,!0)
t=4
w=11
break
case 9:t=8
g=s.pop()
w=11
break
case 8:w=4
break
case 11:if(x.f.b(r)){p=A.aA(J.i(r,"paid"))
if(p==null)p=0
o=J.i(r,"held_until")
o=A.cq(A.o(o==null?"":o))
o=o==null?null:o.c6()
n=q
m=J.r(J.i(r,"partial"),!0)
k=A.aA(J.i(r,"partner_keep_pct"))
if(k==null)k=0
j=J.r(J.i(r,"free_refund"),!0)
u=new C.a3P(p,o,n,m,k,j)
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
return A.d(C.b0G(d),$async$a2d)
case 13:i=a2
h=i.b
p=h==null
if(p)o=0
else o=a0==null?0:a0
u=new C.a3P(o,p?null:h.c6().cq(A.ed(0,i.e,0,0,0,0).a),!1,!1,0,!1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$a2d,v)},
dCY(d){return G.Zi[A.d8(d)-1]+" "+A.au(d)+" "+B.aJ[A.aj(d)-1]+" \xe0s "+B.f.aJ(B.k.k(A.f7(d)),2,"0")+":"+B.f.aJ(B.k.k(A.f3(d)),2,"0")},
dyM(d,e,f,g,h,i,j,k,l){return new C.DC(k,j,g,l,i,h,f,e,d,null)},
a3P:function a3P(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
DC:function DC(d,e,f,g,h,i,j,k,l,m){var _=this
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
aJT:function aJT(d){this.d=d
this.c=this.a=null},
bWl:function bWl(d,e){this.a=d
this.b=e},
bWm:function bWm(d,e){this.a=d
this.b=e},
bWn:function bWn(d,e){this.a=d
this.b=e},
bWo:function bWo(d,e){this.a=d
this.b=e},
bWp:function bWp(d){this.a=d},
agU:function agU(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aku:function aku(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
drL(d,e){return new C.av7(d,e,null)},
QA:function QA(d,e){this.a=d
this.b=e},
cYF:function cYF(){},
cYE:function cYE(){},
cYG:function cYG(){},
av7:function av7(d,e,f){this.e=d
this.f=e
this.a=f},
bae:function bae(d,e,f){this.a=d
this.b=e
this.c=f},
bad:function bad(d){this.a=d},
Ru:function Ru(d,e,f){this.c=d
this.d=e
this.a=f},
ajz:function ajz(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
cq9:function cq9(d){this.a=d},
cqa:function cqa(d){this.a=d},
cqb:function cqb(d,e){this.a=d
this.b=e},
cqc:function cqc(d){this.a=d},
cqe:function cqe(d,e){this.a=d
this.b=e},
cqd:function cqd(d,e){this.a=d
this.b=e},
a2k(d,e){var w=0,v=A.n(x.e),u,t,s,r,q,p,o
var $async$a2k=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.b0j(),$async$a2k)
case 3:t=$.O()
s=t.b
s===$&&A.b()
w=4
return A.d(s.R("bookings").ak(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").T("id",d),$async$a2k)
case 4:r=g
w=5
return A.d(t.b.R("payments").ak(0,"booking_id, type, status, amount, paid_at, due_at, provider").T("booking_id",d).u6(0,"created_at"),$async$a2k)
case 5:q=g
t=J.a7(r)
if(t.ga1(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.i(t.gI(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
s=J.cB(s==null?"Parceiro":s)
p=s}else{s=E.dlA(s.a(J.i(t.gI(r),"events")))
p=s}}if(t.ga1(r))o=""
else{s=x.Y.a(J.i(t.gI(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
o=J.cB(s==null?"":s)}u=E.dAq(p,"Reserva "+(t.ga1(r)?"":L.d0X(J.i(t.gI(r),"booking_number"),o,J.i(t.gI(r),"reference"))),r,q,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$a2k,v)}},D,F
J=c[1]
A=c[0]
B=c[2]
G=c[471]
H=c[247]
I=c[274]
K=c[470]
L=c[175]
E=c[153]
C=a.updateHolder(c[82],C)
D=c[469]
F=c[226]
C.aCQ.prototype={}
C.a3P.prototype={}
C.DC.prototype={
P(){return new C.aJT(new A.aO(B.ax,$.ae()))}}
C.aJT.prototype={
q(){var w=this.d
w.a0$=$.ae()
w.W$=0
this.a8()},
t(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a.r,e=f.a,d=f.b,a0=d!=null,a1=!a0||new A.a9(Date.now(),0,!1).es(d),a2=f.c,a3=!a2,a4=!a3||h.a.e,a5=!h.a.e,a6=a5&&f.d&&e>0,a7=a5&&f.f&&!a1&&e>0,a8=!a4,a9=a8&&a5&&!a1&&e>0&&!a6&&!a7
a5=f.e
if(a5===B.j.dC(a5))w=B.j.a7(a5,0)
else{v=B.j.a7(a5,1)
w=A.aN(v,".",",")}u=a6?B.j.aq(e*a5)/100:0
if(a6)t=e-u
else t=a9?0:e
if(a2){s="J\xe1 est\xe1 pago"
r="Passaram 48 h desde o pagamento: esta reserva j\xe1 n\xe3o pode ser cancelada e o valor n\xe3o \xe9 devolvido. Se precisarem de mudar alguma coisa, falem na conversa."}else{a5=h.a
if(a5.e)if(a4){s="J\xe1 n\xe3o podes cancelar"
r="Depois de aceitares, a reserva s\xf3 pode ser cancelada pelo organizador. Podes propor outro dia ou pedir uma altera\xe7\xe3o."}else{r=e>0&&a0?"O sinal ainda est\xe1 cativo (at\xe9 "+C.dCY(d)+"). Se cancelares, o cliente recebe os "+A.at(e,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
s="O cliente recebe tudo de volta"}else if(a6){s="Recebes "+A.at(t,!0)+" de volta"
r="Pagaste h\xe1 mais de 48 h. Podes cancelar, mas a taxa de servi\xe7o n\xe3o \xe9 devolvida e "+w+" % do valor fica para "+h.a.f+" pelo cancelamento."}else if(a7){r="Cancelas dentro do prazo de "+a5.f+": recebes os "+A.at(e,!0)+" de volta. A taxa de servi\xe7o n\xe3o \xe9 devolvida."
s="Ainda recebes o valor de volta"}else if(a9){s="Perdes o sinal de "+A.at(e,!0)
r="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+h.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(e>0&&a0){r="Pagaste h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.dCY(d)+", recebes os "+A.at(e,!0)+" de volta."
s="Ainda recebes tudo de volta"}else{r="Se cancelares, "+a5.f+" \xe9 avisado e a reserva fica sem efeito."
s="Ainda n\xe3o pagaste nada"}}q=!a8||a9?B.hB:B.fm
if(a4)p="Se n\xe3o conseguires mesmo fazer o evento, fala com a equipa \xc0 Nossa!."
else{d=h.a
if(d.e)p="O cliente \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
else{d=e>0&&a1&&a0?"Depois dessa hora, o sinal deixa de ser devolvido. Esta a\xe7\xe3o n\xe3o pode ser desfeita.":d.f+" \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
p=d}}d=A.a([],x.L)
a0=e>0
if(a0){if(!a3||a6||a7)a5="Pago"
else a5=h.a.e?"Sinal pago pelo cliente":"Sinal pago"
d.push(new A.S(a5,A.at(e,!0)))}if(a6)d.push(new A.S("Para "+h.a.f+" ("+w+" %)","\u2212"+A.at(u,!0)))
if(h.a.e&&a0)d.push(new A.S("Devolvido ao cliente",A.at(e,!0)))
a5=h.a
if(!a5.e){v=a5.w
v=(v==null?0:v)>0}else v=!1
if(v){a5=a5.w
a5.toString
d.push(new A.S("Resto ("+A.at(a5,!0)+")","J\xe1 n\xe3o pagas"))}a5=A.aF(b0,g,x.l).w
v=h.a
o=x.p
v=A.z(A.a([A.T(A.w(A.a([A.f(v.c,g,g,g,g,g,B.aP,g,g),B.an,A.f(v.d,g,g,g,g,g,B.G,g,g)],o),B.A,g,B.h,B.i),1),B.af,B.ac],o),B.r,g,B.h,B.i,0,g)
n=A.a([A.vX(A.z(A.a([A.v(g,g,B.m,g,g,new A.L(A.tK(q),g,g,g,g,g,B.as),g,8,B.dh,g,g,g,8),B.af,A.T(A.w(A.a([A.f(s,g,g,g,g,g,B.Q,g,g),B.an,A.f(r,g,g,g,g,g,B.c1,g,g)],o),B.A,g,B.h,B.i),1)],o),B.A,g,B.h,B.i,0,g),B.u,B.dK,16,q)],o)
m=h.a
if(m.e)m=m.y!=null||m.z!=null
else m=!1
if(m){m=A.W(22)
l=A.a([],o)
if(h.a.y!=null)l.push(new C.agU("Propor outro dia","O sinal fica para o dia novo",new C.bWl(h,b0),g))
k=h.a
if(k.y!=null&&k.z!=null)l.push(B.lf)
if(h.a.z!=null)l.push(new C.agU("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bWm(h,b0),g))
B.e.n(n,A.a([B.Z,D.clN,B.O,A.v(g,A.w(l,B.r,g,B.h,B.i),B.m,g,g,new A.L(B.ab,g,g,m,g,g,B.y),g,g,g,B.d7,g,g,g)],o))}if(d.length!==0&&a8){m=A.W(22)
l=A.a([],o)
for(j=0;k=d.length,j<k;++j){k=j===k-1?g:B.h9
i=d[j]
l.push(A.v(g,A.z(A.a([new A.b8(1,B.ad,A.f(i.a,g,g,g,g,g,B.G,g,g),g),A.f(i.b,g,g,g,g,g,B.bp,g,g)],o),B.r,g,B.h,B.i,0,g),B.m,g,g,new A.L(g,g,k,g,g,g,B.y),g,48,g,g,g,g,g))}d=A.a([B.Z,D.cl1,B.O,A.v(g,A.w(l,B.r,g,B.h,B.i),B.m,g,g,new A.L(B.ab,g,g,m,g,g,B.y),g,g,g,B.d7,g,g,g)],o)
if(!h.a.e&&a0&&a3)B.e.n(d,A.a([B.O,A.z(A.a([D.aDa,A.f(A.at(t,!0),g,g,g,g,g,B.c0,g,g)],o),B.fU,g,B.h,B.i,0,B.aZ)],o))
B.e.n(n,d)}if(a8){d=h.a
a0=d.e
a3=A.f(a0?"PORQU\xca":"PORQU\xca (SE QUISERES)",g,g,g,g,g,B.aA,g,g)
a8=A.W(26)
m=A.aX(B.z,B.K,1.5)
B.e.n(n,A.a([B.Z,a3,B.O,A.v(B.bc,A.cv(g,B.ae,!1,g,!0,B.x,g,A.cz(),h.d,g,g,g,g,g,2,A.jb(g,B.aK,g,g,g,g,g,g,!0,B.aK,g,g,g,g,g,g,!1,g,g,g,g,B.aK,g,g,g,g,g,g,g,g,B.m4,a0?"Diz ao cliente porque cancelas":"Diz a "+d.f+" o que mudou",g,g,g,g,!0,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g),B.a3,!0,g,!0,g,!1,g,B.aF,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,B.ar,g,g,g,g,g,g,g,g,g,g,g,B.dC,!0,B.aC,g,B.b3,g,g,g,g),B.m,g,g,new A.L(B.u,g,m,a8,g,g,B.y),g,52,g,B.fc,g,g,g)],o))}n.push(B.Z)
n.push(A.f(p,g,g,g,g,g,B.c1,g,g))
d=A.e8(A.w(n,B.B,g,B.h,B.i),B.x,g,g,B.d0,g,B.aw)
if(a4)a0="Falar com a equipa"
else a0=a9?"Cancelar e perder o sinal":"Cancelar reserva"
a0=A.T(new C.aku(a0,!0,a4?new C.bWn(h,b0):new C.bWo(h,b0),g),1)
a3=a4?"OK":"Manter reserva"
return A.bN(!0,new A.I(new A.Z(0,0,0,a5.f.d),A.w(A.a([new A.I(I.km,v,g),new A.cH(1,B.aQ,d,g),new A.I(H.lj,A.z(A.a([a0,B.a7,A.T(new C.aku(a3,!1,new C.bWp(b0),g),1)],o),B.r,g,B.h,B.i,0,g),g)],o),B.B,g,B.h,B.I),g),g,B.a5,!1)}}
C.agU.prototype={
t(d){var w=null,v=x.p
return A.fP(!1,w,!0,new A.e9(B.o2,A.z(A.a([A.T(A.w(A.a([A.f(this.c,w,w,w,w,w,B.Q,w,w),A.f(this.d,w,w,w,w,w,B.G,w,w)],v),B.A,w,B.h,B.I),1),B.x_],v),B.r,w,B.h,B.i,0,w),w),w,!0,w,w,w,w,w,w,w,w,this.e,w,w,w,w,w,w,w)}}
C.aku.prototype={
t(d){var w,v=null,u=this.e,t=this.c
if(this.d){w=A.fp(v,v,B.u,v,v,v,v,v,v,B.z,v,v,B.iT,v,B.am,B.b5,v,v,B.d2,v)
w=new A.aq(A.fv(A.f(t,v,2,v,v,v,v,B.a4,v),u,w),v)
u=w}else{w=A.cb(B.P,v,v,B.u,v,B.iT,B.am,v,v,B.d2)
w=new A.aq(A.bI(A.f(t,v,2,v,v,v,v,B.a4,v),u,w),v)
u=w}return A.az(u,52,v)}}
C.QA.prototype={
gQi(d){var w=this.b
return J.r(w==null?null:J.i(w,"status"),"open")}}
C.av7.prototype={
b8(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.E($.doy().$1(r.e),x.v),k=l.gu(l)
if(k==null)return B.ac
w=k.b
if(k.gQi(0)){l=D.a3u.h(0,w==null?q:J.i(w,"reason"))
return r.a4e("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",B.hG,D.aFA,"Em disputa")}l=w!=null
v=!1
if(l)if(J.r(J.i(w,"status"),p))v=!(!k.gQi(0)&&D.aad.v(0,k.a))
if(v){l=$.aL
v=J.a7(w)
u=D.a3w.h(0,v.h(w,o))
if(u==null)u=n
v=A.y(v.h(w,m))
return r.a4e(v==null?"":v,l,B.il,u)}if(!(!k.gQi(0)&&D.aad.v(0,k.a)))return B.ac
v=x.p
u=A.a([],v)
if(l&&J.r(J.i(w,"status"),p)){l=$.aL
t=J.a7(w)
s=D.a3w.h(0,t.h(w,o))
if(s==null)s=n
t=A.y(t.h(w,m))
B.e.n(u,A.a([r.a4e(t==null?"":t,l,B.il,s),B.ag],v))}u.push(new A.aq(A.PB(D.aGf,D.cj8,new C.bae(r,d,e),A.ke(q,q,q,q,q,q,q,q,q,B.a_,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.w(u,B.B,q,B.h,B.i)},
a4e(d,e,f,g){var w=null,v=A.pX(22),u=A.b3(f,e,w,w,22),t=x.p,s=A.a([A.f(g,w,w,w,w,w,A.aH(w,w,e,w,w,w,w,w,w,w,w,14,w,w,B.C,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)B.e.n(s,A.a([B.ak,A.f(d,w,w,w,w,w,F.AM,w,w)],t))
return A.v(w,A.z(A.a([u,B.a0,A.T(A.w(s,B.A,w,B.h,B.i),1)],t),B.A,w,B.h,B.i,0,w),B.m,w,w,v,w,w,w,B.bq,w,w,w)}}
C.Ru.prototype={
P(){return new C.ajz(new A.aO(B.ax,$.ae()))}}
C.ajz.prototype={
q(){var w=this.e
w.a0$=$.ae()
w.W$=0
this.a8()},
Tv(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Tv=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(B.f.C(m.a.a).length<10){r.m(new C.cq9(r))
w=1
break}r.m(new C.cqa(r))
t=4
p=$.O().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.aD("open_dispute",A.U(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",B.f.C(m.a.a)],x.N,o),o),$async$Tv)
case 7:m=r.c
if(m!=null)A.ah(m,!1).ag(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.aa(l)
if(m instanceof A.cP){q=m
r.m(new C.cqb(r,q))}else r.m(new C.cqc(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Tv,v)},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.d7(D.a3u,n,n)
m.K(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.dM(m,A.x(m).i("dM<1,2>")).gU(0);v.p();){u=v.d
t=A.f(u.b,o,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.aL
q=s?B.u:B.z
w.push(A.u3(o,t,new A.Q(!0,q,o,o,o,o,o,B.bm,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new C.cqe(p,u),o,s,r,!1,o))}w=A.a([D.cqj,B.av,D.cmX,B.Z,A.eH(B.bs,w,B.m,B.bF,8,8),B.aB,A.cv(o,B.ae,!1,o,!0,B.x,o,A.cz(),p.e,o,o,o,o,o,2,B.S5,B.a3,!0,o,!0,o,!1,o,B.aF,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ar,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.aC,o,B.b3,o,o,o,o)],n)
v=p.r
if(v!=null)B.e.n(w,A.a([B.O,A.f(v,o,o,o,o,o,D.cbE,o,o)],n))
w.push(B.Z)
n=p.f?o:p.gb3L()
v=A.cb(B.P,o,o,o,B.fe,o,B.am,o,o,o)
w.push(new A.aq(A.bI(A.f(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o,o),n,v),o))
return A.e8(A.w(w,B.B,o,B.h,B.I),B.x,o,o,B.Q5,o,B.aw)}}
var z=a.updateTypes(["E<QA?>(al,c)","Ru(N)","E<~>()"])
C.bWl.prototype={
$0(){A.ah(this.b,!1).bd()
this.a.a.y.$0()},
$S:0}
C.bWm.prototype={
$0(){A.ah(this.b,!1).bd()
this.a.a.z.$0()},
$S:0}
C.bWn.prototype={
$0(){A.ah(this.b,!1).bd()
this.a.a.x.$0()},
$S:0}
C.bWo.prototype={
$0(){return A.ah(this.b,!1).ag(B.f.C(this.a.d.a.a))},
$S:0}
C.bWp.prototype={
$0(){return A.ah(this.a,!1).bd()},
$S:0}
C.cYF.prototype={
$2(d,e){return this.aKE(d,e)},
aKE(d,e){var w=0,v=A.n(x.q),u,t=2,s=[],r,q,p,o,n,m
var $async$$2=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=$.O().b
p===$&&A.b()
w=7
return A.d(p.R("bookings").ak(0,"status, disputes(id, status, reason, resolution, refund_amount, admin_note, created_at)").T("id",e).c5(),$async$$2)
case 7:r=g
if(r==null){u=null
w=1
break}p=x.g.a(J.i(r,"disputes"))
if(p==null)p=B.al
o=J.bc(p,x.P)
o.c9(0,new C.cYE())
q=o
o=A.a1(J.i(r,"status"))
p=J.aV(q)===0?null:J.fs(q)
u=new C.QA(o,p)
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
C.cYE.prototype={
$2(d,e){var w="created_at"
return B.f.bn(A.a1(J.i(e,w)),A.a1(J.i(d,w)))},
$S:511}
C.cYG.prototype={
$2(d,e){return null},
$S:1584}
C.bae.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bB(null,new C.bad(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.aa($.doy().$1(t.e))
return A.l(null,v)}})
return A.m($async$$0,v)},
$S:1}
C.bad.prototype={
$1(d){var w=this.a
return new C.Ru(w.e,w.f,null)},
$S:z+1}
C.cq9.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
C.cqa.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
C.cqb.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
C.cqc.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
C.cqe.prototype={
$1(d){var w=this.a
return w.m(new C.cqd(w,this.b))},
$S:11}
C.cqd.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(C.ajz.prototype,"gb3L","Tv",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.P,[C.aCQ,C.a3P,C.QA])
w(A.K,[C.DC,C.Ru])
w(A.a0,[C.aJT,C.ajz])
w(A.bO,[C.bWl,C.bWm,C.bWn,C.bWo,C.bWp,C.bae,C.cq9,C.cqa,C.cqb,C.cqc,C.cqd])
w(A.F,[C.agU,C.aku])
w(A.ck,[C.cYF,C.cYE,C.cYG])
v(C.av7,A.ey)
w(A.bt,[C.bad,C.cqe])})()
A.bu(b.typeUniverse,JSON.parse('{"DC":{"K":[],"e":[],"h":[]},"aJT":{"a0":["DC"]},"agU":{"F":[],"e":[],"h":[]},"aku":{"F":[],"e":[],"h":[]},"Ru":{"K":[],"e":[],"h":[]},"av7":{"K":[],"e":[],"h":[]},"ajz":{"a0":["Ru"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.B
return{v:w("as<QA?>"),D:w("a3P"),w:w("cd<c,c>"),L:w("p<+(c,c)>"),p:w("p<e>"),j:w("q<@>"),P:w("a2<c,@>"),f:w("a2<@,@>"),l:w("dx"),R:w("aCQ"),e:w("qF"),N:w("c"),y:w("C"),z:w("@"),g:w("q<@>?"),Y:w("a2<@,@>?"),q:w("QA?"),H:w("~")}})();(function constants(){D.clZ=new A.A("Recebes de volta",null,B.G,null,null,null,null,null,null,null)
D.aDa=new A.b8(1,B.ad,D.clZ,null)
D.aFA=new A.b5(57450,"HeroiconsSolid",null,!1)
D.aGf=new A.b0(K.wV,18,null,null,null,null)
D.bMz={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a3u=new A.cd(D.bMz,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bMt={refund_full:0,refund_partial:1,partner_favor:2}
D.a3w=new A.cd(D.bMt,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bME={confirmed:0,completed:1,payment_overdue:2}
D.aad=new A.eb(D.bME,3,A.B("eb<c>"))
D.cbE=new A.Q(!0,B.hG,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cj8=new A.A("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.cl1=new A.A("AS CONTAS",null,B.aA,null,null,null,null,null,null,null)
D.clN=new A.A("O QUE PODES FAZER",null,B.aA,null,null,null,null,null,null,null)
D.cmX=new A.A("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.AM,null,null,null,null,null,null,null)
D.cqj=new A.A("Abrir disputa",null,B.AO,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"elg","doy",()=>B.bi.Pf(0,new C.cYF(),new C.cYG(),x.q,x.N))})()};
(a=>{a["e/CpD+8p+bzFLRRa62444yeee5o="]=a.current})($__dart_deferred_initializers__);