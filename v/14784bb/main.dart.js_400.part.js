((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,L,M,C={
aVi(d){return C.dKD(d)},
dKD(a4){var w=0,v=A.n(x.R),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$aVi=A.j(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0=30
a1=48
t=4
i=$.Q().b
i===$&&A.b()
w=7
return A.d(i.S("platform_settings").cs(0).V("id",1).e6(0),$async$aVi)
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
return A.d(i.S("bookings").aj(0,"proposals(deposit_refundable), payments(type, status, paid_at, updated_at)").V("id",a4).cb(),$async$aVi)
case 12:n=a6
i=n
m=i==null?null:J.i(i,"proposals")
if(x.j.b(m))e=J.dE(m)?null:J.fH(m)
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
j=A.cM(A.X(d==null?"":d))
if(j!=null)p=j}else o=!0}t=2
w=11
break
case 9:t=8
a3=s.pop()
w=11
break
case 8:w=2
break
case 11:u=new C.axt(p,a1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aVi,v)},
axt:function axt(d,e){this.b=d
this.e=e},
a_n(d,e){return C.dM5(d,e)},
dM5(d,a0){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a_n=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
p=$.Q()
o=p.b
o===$&&A.b()
n=x.N
m=x.z
w=7
return A.d(o.aE("booking_cancel_state",A.R(["p_booking_id",d],n,m),m),$async$a_n)
case 7:r=a2
q=!1
t=9
e=J
w=12
return A.d(p.b.aE("booking_cancel_locked",A.R(["p_booking_id",d],n,m),m),$async$a_n)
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
o=o==null?null:o.cW()
n=q
m=J.o(J.i(r,"partial"),!0)
k=A.aC(J.i(r,"partner_keep_pct"))
if(k==null)k=0
j=J.o(J.i(r,"free_refund"),!0)
u=new C.a0R(p,o,n,m,k,j)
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
return A.d(C.aVi(d),$async$a_n)
case 13:i=a2
h=i.b
p=h==null
if(p)o=0
else o=a0==null?0:a0
u=new C.a0R(o,p?null:h.cW().dK(A.eb(0,i.e,0,0,0,0).a),!1,!1,0,!1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$a_n,v)},
dg_(d){return H.WG[A.e2(d)-1]+" "+A.aw(d)+" "+B.bb[A.ap(d)-1]+" \xe0s "+B.f.aP(B.j.k(A.ho(d)),2,"0")+":"+B.f.aP(B.j.k(A.h8(d)),2,"0")},
dc4(d,e,f,g,h,i,j,k,l){return new C.BZ(k,j,g,l,i,h,f,e,d,null)},
a0R:function a0R(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
BZ:function BZ(d,e,f,g,h,i,j,k,l,m){var _=this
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
aEk:function aEk(d){this.d=d
this.c=this.a=null},
bNy:function bNy(d,e){this.a=d
this.b=e},
bNz:function bNz(d,e){this.a=d
this.b=e},
bNA:function bNA(d,e){this.a=d
this.b=e},
bNB:function bNB(d,e){this.a=d
this.b=e},
bNC:function bNC(d){this.a=d},
ada:function ada(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agl:function agl(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
d5c(d,e){return new C.aq7(d,e,null)},
Ou:function Ou(d,e){this.a=d
this.b=e},
cF8:function cF8(){},
cF7:function cF7(){},
cF9:function cF9(){},
aq7:function aq7(d,e,f){this.e=d
this.f=e
this.a=f},
b36:function b36(d,e,f){this.a=d
this.b=e
this.c=f},
b35:function b35(d){this.a=d},
Pc:function Pc(d,e,f){this.c=d
this.d=e
this.a=f},
afB:function afB(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
cd3:function cd3(d){this.a=d},
cd4:function cd4(d){this.a=d},
cd5:function cd5(d,e){this.a=d
this.b=e},
cd6:function cd6(d){this.a=d},
cd8:function cd8(d,e){this.a=d
this.b=e},
cd7:function cd7(d,e){this.a=d
this.b=e},
a_w(d,e){var w=0,v=A.n(x.e),u,t,s,r,q,p,o
var $async$a_w=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.ald(),$async$a_w)
case 3:t=$.Q()
s=t.b
s===$&&A.b()
w=4
return A.d(s.S("bookings").aj(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").V("id",d),$async$a_w)
case 4:r=g
w=5
return A.d(t.b.S("payments").aj(0,"booking_id, type, status, amount, paid_at, due_at, provider").V("booking_id",d).vA(0,"created_at"),$async$a_w)
case 5:q=g
t=J.a6(r)
if(t.gY(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.i(t.gJ(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
s=J.cv(s==null?"Parceiro":s)
p=s}else{s=E.cES(s.a(J.i(t.gJ(r),"events")))
p=s}}if(t.gY(r))o=""
else{s=x.Y.a(J.i(t.gJ(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
o=J.cv(s==null?"":s)}u=E.d_z(p,"Reserva "+(t.gY(r)?"":L.cIm(J.i(t.gJ(r),"booking_number"),o,J.i(t.gJ(r),"reference"))),r,q,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$a_w,v)}},D,E,F
J=c[1]
A=c[0]
B=c[2]
G=c[233]
H=c[405]
I=c[219]
K=c[206]
L=c[148]
M=c[404]
C=a.updateHolder(c[71],C)
D=c[403]
E=c[132]
F=c[190]
C.axt.prototype={}
C.a0R.prototype={}
C.BZ.prototype={
R(){return new C.aEk(new A.aL(B.ar,$.ab()))}}
C.aEk.prototype={
m(){var w=this.d
w.a0$=$.ab()
w.X$=0
this.a8()},
t(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a.r,e=f.a,d=f.b,a0=d!=null,a1=!a0||new A.aa(Date.now(),0,!1).f4(d),a2=f.c,a3=!a2,a4=!a3||h.a.e,a5=!h.a.e,a6=a5&&f.d&&e>0,a7=a5&&f.f&&!a1&&e>0,a8=!a4,a9=a8&&a5&&!a1&&e>0&&!a6&&!a7
a5=f.e
if(a5===B.l.hi(a5))w=B.l.a7(a5,0)
else{v=B.l.a7(a5,1)
w=A.b_(v,".",",")}u=a6?B.l.aL(e*a5)/100:0
if(a6)t=e-u
else t=a9?0:e
if(a2){s="J\xe1 est\xe1 pago"
r="Passaram 48 h desde o pagamento: esta reserva j\xe1 n\xe3o pode ser cancelada e o valor n\xe3o \xe9 devolvido. Se precisarem de mudar alguma coisa, falem na conversa."}else{a5=h.a
if(a5.e)if(a4){s="J\xe1 n\xe3o podes cancelar"
r="Depois de aceitares, a reserva s\xf3 pode ser cancelada pelo organizador. Podes propor outro dia ou pedir uma altera\xe7\xe3o."}else{r=e>0&&a0?"O sinal ainda est\xe1 cativo (at\xe9 "+C.dg_(d)+"). Se cancelares, o cliente recebe os "+A.aI(e,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
s="O cliente recebe tudo de volta"}else if(a6){s="Recebes "+A.aI(t,!0)+" de volta"
r="Pagaste h\xe1 mais de 48 h. Podes cancelar, mas a taxa de servi\xe7o n\xe3o \xe9 devolvida e "+w+" % do valor fica para "+h.a.f+" pelo cancelamento."}else if(a7){r="Cancelas dentro do prazo de "+a5.f+": recebes os "+A.aI(e,!0)+" de volta. A taxa de servi\xe7o n\xe3o \xe9 devolvida."
s="Ainda recebes o valor de volta"}else if(a9){s="Perdes o sinal de "+A.aI(e,!0)
r="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+h.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(e>0&&a0){r="Pagaste h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.dg_(d)+", recebes os "+A.aI(e,!0)+" de volta."
s="Ainda recebes tudo de volta"}else{r="Se cancelares, "+a5.f+" \xe9 avisado e a reserva fica sem efeito."
s="Ainda n\xe3o pagaste nada"}}q=!a8||a9?B.i0:B.eu
if(a4)p="Se n\xe3o conseguires mesmo fazer o evento, fala com a equipa \xc0 Nossa!."
else{d=h.a
if(d.e)p="O cliente \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
else{d=e>0&&a1&&a0?"Depois dessa hora, o sinal deixa de ser devolvido. Esta a\xe7\xe3o n\xe3o pode ser desfeita.":d.f+" \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
p=d}}d=A.a([],x.L)
a0=e>0
if(a0){if(!a3||a6||a7)a5="Pago"
else a5=h.a.e?"Sinal pago pelo cliente":"Sinal pago"
d.push(new A.W(a5,A.aI(e,!0)))}if(a6)d.push(new A.W("Para "+h.a.f+" ("+w+" %)","\u2212"+A.aI(u,!0)))
if(h.a.e&&a0)d.push(new A.W("Devolvido ao cliente",A.aI(e,!0)))
a5=h.a
if(!a5.e){v=a5.w
v=(v==null?0:v)>0}else v=!1
if(v){a5=a5.w
a5.toString
d.push(new A.W("Resto ("+A.aI(a5,!0)+")","J\xe1 n\xe3o pagas"))}a5=A.aP(b0,g,x.l).w
v=h.a
o=x.p
v=A.J(A.a([A.a_(A.w(A.a([A.h(v.c,g,g,g,g,B.b6,g,g),B.aL,A.h(v.d,g,g,g,g,B.L,g,g)],o),B.G,B.h,B.k),1),B.ae,B.a9],o),B.u,B.h,B.k,0,g)
n=A.a([A.qg(A.J(A.a([A.y(g,g,B.r,g,g,new A.S(A.wu(q),g,g,g,g,g,B.aq),g,8,B.ea,g,g,g,8),B.ae,A.a_(A.w(A.a([A.h(s,g,g,g,g,B.a5,g,g),B.aL,A.h(r,g,g,g,g,B.bP,g,g)],o),B.G,B.h,B.k),1)],o),B.G,B.h,B.k,0,g),B.t,B.fF,16,q)],o)
m=h.a
if(m.e)m=m.y!=null||m.z!=null
else m=!1
if(m){m=A.a5(22)
l=A.a([],o)
if(h.a.y!=null)l.push(new C.ada("Propor outro dia","O sinal fica para o dia novo",new C.bNy(h,b0),g))
k=h.a
if(k.y!=null&&k.z!=null)l.push(B.lG)
if(h.a.z!=null)l.push(new C.ada("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bNz(h,b0),g))
B.e.n(n,A.a([B.Z,D.cdK,B.M,A.y(g,A.w(l,B.u,B.h,B.k),B.r,g,g,new A.S(B.al,g,g,m,g,g,B.z),g,g,g,B.cJ,g,g,g)],o))}if(d.length!==0&&a8){m=A.a5(22)
l=A.a([],o)
for(j=0;k=d.length,j<k;++j){k=j===k-1?g:B.fZ
i=d[j]
l.push(A.y(g,A.J(A.a([new A.bC(1,B.am,A.h(i.a,g,g,g,g,B.L,g,g),g),A.h(i.b,g,g,g,g,B.bI,g,g)],o),B.u,B.h,B.k,0,g),B.r,g,g,new A.S(g,g,k,g,g,g,B.z),g,48,g,g,g,g,g))}d=A.a([B.Z,D.cd5,B.M,A.y(g,A.w(l,B.u,B.h,B.k),B.r,g,g,new A.S(B.al,g,g,m,g,g,B.z),g,g,g,B.cJ,g,g,g)],o)
if(!h.a.e&&a0&&a3)B.e.n(d,A.a([B.M,A.J(A.a([D.azC,A.h(A.aI(t,!0),g,g,g,g,B.cb,g,g)],o),B.eR,B.h,B.k,0,B.aP)],o))
B.e.n(n,d)}if(a8){d=h.a
a0=d.e
a3=A.h(a0?"PORQU\xca":"PORQU\xca (SE QUISERES)",g,g,g,g,B.aH,g,g)
a8=A.a5(26)
m=A.aY(B.y,1.5)
B.e.n(n,A.a([B.Z,a3,B.M,A.y(B.bl,A.cz(g,B.ab,!1,g,!0,B.x,g,A.cA(),h.d,g,g,g,g,g,2,A.j5(g,B.aM,g,g,g,g,g,g,!0,B.aM,g,g,g,g,g,g,!1,g,g,g,g,B.aM,g,g,g,g,g,g,g,g,B.la,a0?"Diz ao cliente porque cancelas":"Diz a "+d.f+" o que mudou",g,g,g,g,!0,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g),B.a1,!0,g,!0,g,!1,g,B.aE,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,B.ap,g,g,g,g,g,g,g,g,g,g,g,B.e2,!0,B.az,g,B.b7,g,g,g,g),B.r,g,g,new A.S(B.t,g,m,a8,g,g,B.z),g,52,g,B.fh,g,g,g)],o))}n.push(B.Z)
n.push(A.h(p,g,g,g,g,B.bP,g,g))
d=A.dZ(A.w(n,B.E,B.h,B.k),B.x,g,B.dY,g,B.av)
if(a4)a0="Falar com a equipa"
else a0=a9?"Cancelar e perder o sinal":"Cancelar reserva"
a0=A.a_(new C.agl(a0,!0,a4?new C.bNA(h,b0):new C.bNB(h,b0),g),1)
a3=a4?"OK":"Manter reserva"
return A.bF(!0,new A.P(new A.Z(0,0,0,a5.f.d),A.w(A.a([new A.P(K.kE,v,g),new A.d0(1,B.b5,d,g),new A.P(I.nB,A.J(A.a([a0,B.ac,A.a_(new C.agl(a3,!1,new C.bNC(b0),g),1)],o),B.u,B.h,B.k,0,g),g)],o),B.E,B.h,B.I),g),g,B.Y,!1)}}
C.ada.prototype={
t(d){var w=null,v=x.p
return A.fy(!1,w,!0,new A.dX(G.tN,A.J(A.a([A.a_(A.w(A.a([A.h(this.c,w,w,w,w,B.a5,w,w),A.h(this.d,w,w,w,w,B.L,w,w)],v),B.G,B.h,B.I),1),B.vD],v),B.u,B.h,B.k,0,w),w),w,!0,w,w,w,w,w,w,w,w,this.e,w,w,w,w,w,w,w)}}
C.agl.prototype={
t(d){var w,v=null,u=this.e,t=this.c
if(this.d){w=A.hl(v,v,B.t,v,v,v,v,v,v,B.y,v,v,B.i9,v,B.af,B.b9,v,v,B.d9,v)
w=new A.an(A.hw(A.h(t,2,v,v,v,v,B.a4,v),u,w),v)
u=w}else{w=A.cc(B.a2,v,v,B.t,v,B.i9,B.af,v,v,B.d9)
w=new A.an(A.bD(A.h(t,2,v,v,v,v,B.a4,v),u,w),v)
u=w}return A.aB(u,52,v)}}
C.Ou.prototype={
gNP(d){var w=this.b
return J.o(w==null?null:J.i(w,"status"),"open")}}
C.aq7.prototype={
b8(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.F($.d2i().$1(r.e),x.v),k=l.gv(l)
if(k==null)return B.a9
w=k.b
if(k.gNP(0)){l=D.a0P.h(0,w==null?q:J.i(w,"reason"))
return r.a11("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",B.h2,D.aC5,"Em disputa")}l=w!=null
v=!1
if(l)if(J.o(J.i(w,"status"),p))v=!(!k.gNP(0)&&D.a7E.u(0,k.a))
if(v){l=$.ay
v=J.a6(w)
u=D.a0R.h(0,v.h(w,o))
if(u==null)u=n
v=A.x(v.h(w,m))
return r.a11(v==null?"":v,l,B.hJ,u)}if(!(!k.gNP(0)&&D.a7E.u(0,k.a)))return B.a9
v=x.p
u=A.a([],v)
if(l&&J.o(J.i(w,"status"),p)){l=$.ay
t=J.a6(w)
s=D.a0R.h(0,t.h(w,o))
if(s==null)s=n
t=A.x(t.h(w,m))
B.e.n(u,A.a([r.a11(t==null?"":t,l,B.hJ,s),B.ad],v))}u.push(new A.an(A.Ny(D.aCM,D.cbC,new C.b36(r,d,e),A.jR(q,q,q,q,q,q,q,q,q,B.a_,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.w(u,B.E,B.h,B.k)},
a11(d,e,f,g){var w=null,v=A.lw(22),u=A.aZ(f,e,w,w,22),t=x.p,s=A.a([A.h(g,w,w,w,w,A.aM(w,w,e,w,w,w,w,w,w,w,w,14,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)B.e.n(s,A.a([B.aw,A.h(d,w,w,w,w,F.zk,w,w)],t))
return A.y(w,A.J(A.a([u,B.ag,A.a_(A.w(s,B.G,B.h,B.k),1)],t),B.G,B.h,B.k,0,w),B.r,w,w,v,w,w,w,B.bs,w,w,w)}}
C.Pc.prototype={
R(){return new C.afB(new A.aL(B.ar,$.ab()))}}
C.afB.prototype={
m(){var w=this.e
w.a0$=$.ab()
w.X$=0
this.a8()},
QY(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$QY=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(B.f.B(m.a.a).length<10){r.p(new C.cd3(r))
w=1
break}r.p(new C.cd4(r))
t=4
p=$.Q().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.aE("open_dispute",A.R(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",B.f.B(m.a.a)],x.N,o),o),$async$QY)
case 7:m=r.c
if(m!=null)A.ao(m,!1).ap(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.a9(l)
if(m instanceof A.cQ){q=m
r.p(new C.cd5(r,q))}else r.p(new C.cd6(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$QY,v)},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.d5(D.a0P,n,n)
m.K(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.eq(m,A.u(m).i("eq<1,2>")).gW(0);v.q();){u=v.d
t=A.h(u.b,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.ay
q=s?B.t:B.y
w.push(A.rT(o,t,new A.O(!0,q,o,o,o,o,o,B.bj,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new C.cd8(p,u),o,s,r,!1,o))}w=A.a([D.chz,B.aD,D.ceI,B.Z,A.eo(B.bk,w,B.r,B.br,8,8),B.aC,A.cz(o,B.ab,!1,o,!0,B.x,o,A.cA(),p.e,o,o,o,o,o,2,B.PE,B.a1,!0,o,!0,o,!1,o,B.aE,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ap,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.az,o,B.b7,o,o,o,o)],n)
v=p.r
if(v!=null)B.e.n(w,A.a([B.M,A.h(v,o,o,o,o,D.c4Q,o,o)],n))
w.push(B.Z)
n=p.f?o:p.gaXw()
v=A.cc(B.a2,o,o,o,B.eH,o,B.af,o,o,o)
w.push(new A.an(A.bD(A.h(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o),n,v),o))
return A.dZ(A.w(w,B.E,B.h,B.I),B.x,o,B.NE,o,B.av)}}
var z=a.updateTypes(["D<Ou?>(at,c)","Pc(M)","D<~>()"])
C.bNy.prototype={
$0(){A.ao(this.b,!1).bu()
this.a.a.y.$0()},
$S:0}
C.bNz.prototype={
$0(){A.ao(this.b,!1).bu()
this.a.a.z.$0()},
$S:0}
C.bNA.prototype={
$0(){A.ao(this.b,!1).bu()
this.a.a.x.$0()},
$S:0}
C.bNB.prototype={
$0(){return A.ao(this.b,!1).ap(B.f.B(this.a.d.a.a))},
$S:0}
C.bNC.prototype={
$0(){return A.ao(this.a,!1).bu()},
$S:0}
C.cF8.prototype={
$2(d,e){return this.aEM(d,e)},
aEM(d,e){var w=0,v=A.n(x.q),u,t=2,s=[],r,q,p,o,n,m
var $async$$2=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=$.Q().b
p===$&&A.b()
w=7
return A.d(p.S("bookings").aj(0,"status, disputes(id, status, reason, resolution, refund_amount, admin_note, created_at)").V("id",e).cb(),$async$$2)
case 7:r=g
if(r==null){u=null
w=1
break}p=x.g.a(J.i(r,"disputes"))
if(p==null)p=B.ai
o=J.bd(p,x.P)
o.cj(0,new C.cF7())
q=o
o=A.X(J.i(r,"status"))
p=J.aS(q)===0?null:J.fH(q)
u=new C.Ou(o,p)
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
C.cF7.prototype={
$2(d,e){var w="created_at"
return B.f.by(A.X(J.i(e,w)),A.X(J.i(d,w)))},
$S:496}
C.cF9.prototype={
$2(d,e){return null},
$S:1485}
C.b36.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bO(null,new C.b35(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.ak($.d2i().$1(t.e))
return A.l(null,v)}})
return A.m($async$$0,v)},
$S:1}
C.b35.prototype={
$1(d){var w=this.a
return new C.Pc(w.e,w.f,null)},
$S:z+1}
C.cd3.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
C.cd4.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
C.cd5.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
C.cd6.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
C.cd8.prototype={
$1(d){var w=this.a
return w.p(new C.cd7(w,this.b))},
$S:10}
C.cd7.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(C.afB.prototype,"gaXw","QY",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.N,[C.axt,C.a0R,C.Ou])
w(A.I,[C.BZ,C.Pc])
w(A.a2,[C.aEk,C.afB])
w(A.bS,[C.bNy,C.bNz,C.bNA,C.bNB,C.bNC,C.b36,C.cd3,C.cd4,C.cd5,C.cd6,C.cd7])
w(A.G,[C.ada,C.agl])
w(A.cI,[C.cF8,C.cF7,C.cF9])
v(C.aq7,A.eT)
w(A.bx,[C.b35,C.cd8])})()
A.bG(b.typeUniverse,JSON.parse('{"BZ":{"I":[],"e":[],"f":[]},"aEk":{"a2":["BZ"]},"ada":{"G":[],"e":[],"f":[]},"agl":{"G":[],"e":[],"f":[]},"Pc":{"I":[],"e":[],"f":[]},"aq7":{"I":[],"e":[],"f":[]},"afB":{"a2":["Pc"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.C
return{v:w("ax<Ou?>"),D:w("a0R"),w:w("c8<c,c>"),L:w("r<+(c,c)>"),p:w("r<e>"),j:w("t<@>"),P:w("a4<c,@>"),f:w("a4<@,@>"),l:w("dQ"),R:w("axt"),e:w("lR"),N:w("c"),y:w("B"),z:w("@"),g:w("t<@>?"),Y:w("a4<@,@>?"),q:w("Ou?"),H:w("~")}})();(function constants(){D.cdV=new A.E("Recebes de volta",null,B.L,null,null,null,null,null,null,null)
D.azC=new A.bC(1,B.am,D.cdV,null)
D.aC5=new A.b3(57450,"HeroiconsSolid",null,!1)
D.aCM=new A.b0(M.vr,18,null,null,null,null)
D.bHS={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a0P=new A.c8(D.bHS,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bHL={refund_full:0,refund_partial:1,partner_favor:2}
D.a0R=new A.c8(D.bHL,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bHX={confirmed:0,completed:1,payment_overdue:2}
D.a7E=new A.eh(D.bHX,3,A.C("eh<c>"))
D.c4Q=new A.O(!0,B.h2,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbC=new A.E("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.cd5=new A.E("AS CONTAS",null,B.aH,null,null,null,null,null,null,null)
D.cdK=new A.E("O QUE PODES FAZER",null,B.aH,null,null,null,null,null,null,null)
D.ceI=new A.E("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.zk,null,null,null,null,null,null,null)
D.chz=new A.E("Abrir disputa",null,B.t5,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"dX8","d2i",()=>B.bw.MQ(0,new C.cF8(),new C.cF9(),x.q,x.N))})()};
(a=>{a["umrbXhuT9xI/OzPF0NOQPdb/TAc="]=a.current})($__dart_deferred_initializers__);