((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,L,M,E,C={
aXg(d){return C.dRr(d)},
dRr(a4){var w=0,v=A.n(x.R),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$aXg=A.j(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0=30
a1=48
t=4
i=$.Q().b
i===$&&A.b()
w=7
return A.d(i.S("platform_settings").cD(0).U("id",1).eh(0),$async$aXg)
case 7:r=a6
i=A.ay(J.i(r,"cancellation_penalty_days"))
h=i==null?null:B.l.G(i)
a0=h==null?30:h
i=A.ay(J.i(r,"deposit_refund_window_hours"))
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
return A.d(i.S("bookings").ak(0,"proposals(deposit_refundable), payments(type, status, paid_at, updated_at)").U("id",a4).cg(),$async$aXg)
case 12:n=a6
i=n
m=i==null?null:J.i(i,"proposals")
if(x.j.b(m))e=J.dw(m)?null:J.eZ(m)
else e=m
l=e
i=x.Y.a(l)
i=A.dQ(i==null?null:J.i(i,"deposit_refundable"))
q=i!==!1
i=n
i=i==null?null:J.i(i,"payments")
x.g.a(i)
i=J.ag(i==null?B.aj:i)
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
case 11:u=new C.az6(p,a1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aXg,v)},
az6:function az6(d,e){this.b=d
this.e=e},
a0d(d,e){return C.dSZ(d,e)},
dSZ(d,a0){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a0d=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
p=$.Q()
o=p.b
o===$&&A.b()
n=x.N
m=x.z
w=7
return A.d(o.aG("booking_cancel_state",A.S(["p_booking_id",d],n,m),m),$async$a0d)
case 7:r=a2
q=!1
t=9
e=J
w=12
return A.d(p.b.aG("booking_cancel_locked",A.S(["p_booking_id",d],n,m),m),$async$a0d)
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
case 11:if(x.f.b(r)){p=A.ay(J.i(r,"paid"))
if(p==null)p=0
o=J.i(r,"held_until")
o=A.cP(A.p(o==null?"":o))
o=o==null?null:o.cX()
n=q
m=J.o(J.i(r,"partial"),!0)
k=A.ay(J.i(r,"partner_keep_pct"))
if(k==null)k=0
j=J.o(J.i(r,"free_refund"),!0)
u=new C.a1N(p,o,n,m,k,j)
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
return A.d(C.aXg(d),$async$a0d)
case 13:i=a2
h=i.b
p=h==null
if(p)o=0
else o=a0==null?0:a0
u=new C.a1N(o,p?null:h.cX().dv(A.e0(0,i.e,0,0,0,0).a),!1,!1,0,!1)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$a0d,v)},
dml(d){return H.Xq[A.dT(d)-1]+" "+A.aw(d)+" "+B.aX[A.aj(d)-1]+" \xe0s "+B.f.aP(B.k.k(A.hb(d)),2,"0")+":"+B.f.aP(B.k.k(A.fZ(d)),2,"0")},
dik(d,e,f,g,h,i,j,k,l){return new C.Cq(k,j,g,l,i,h,f,e,d,null)},
a1N:function a1N(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
Cq:function Cq(d,e,f,g,h,i,j,k,l,m){var _=this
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
aFY:function aFY(d){this.d=d
this.c=this.a=null},
bOW:function bOW(d,e){this.a=d
this.b=e},
bOX:function bOX(d,e){this.a=d
this.b=e},
bOY:function bOY(d,e){this.a=d
this.b=e},
bOZ:function bOZ(d,e){this.a=d
this.b=e},
bP_:function bP_(d){this.a=d},
aef:function aef(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahG:function ahG(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dbv(d,e){return new C.arF(d,e,null)},
OY:function OY(d,e){this.a=d
this.b=e},
cKn:function cKn(){},
cKm:function cKm(){},
cKo:function cKo(){},
arF:function arF(d,e,f){this.e=d
this.f=e
this.a=f},
b5a:function b5a(d,e,f){this.a=d
this.b=e
this.c=f},
b59:function b59(d){this.a=d},
PL:function PL(d,e,f){this.c=d
this.d=e
this.a=f},
agN:function agN(d){var _=this
_.d="service_different"
_.e=d
_.f=!1
_.c=_.a=_.r=null},
cfV:function cfV(d){this.a=d},
cfW:function cfW(d){this.a=d},
cfX:function cfX(d,e){this.a=d
this.b=e},
cfY:function cfY(d){this.a=d},
cg_:function cg_(d,e){this.a=d
this.b=e},
cfZ:function cfZ(d,e){this.a=d
this.b=e},
a0m(d,e){var w=0,v=A.n(x.e),u,t,s,r,q,p,o
var $async$a0m=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:w=3
return A.d(E.aWW(),$async$a0m)
case 3:t=$.Q()
s=t.b
s===$&&A.b()
w=4
return A.d(s.S("bookings").ak(0,"*, partner_profiles(business_name), events(partner_name_1, partner_name_2, location), proposals(title)").U("id",d),$async$a0m)
case 4:r=g
w=5
return A.d(t.b.S("payments").ak(0,"booking_id, type, status, amount, paid_at, due_at, provider").U("booking_id",d).BX(0,"created_at"),$async$a0m)
case 5:q=g
t=J.a7(r)
if(t.gZ(r))p=e?"Parceiro":"Organizador"
else{s=x.Y
if(e){s=s.a(J.i(t.gI(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
s=J.cL(s==null?"Parceiro":s)
p=s}else{s=E.d5Y(s.a(J.i(t.gI(r),"events")))
p=s}}if(t.gZ(r))o=""
else{s=x.Y.a(J.i(t.gI(r),"partner_profiles"))
s=s==null?null:J.i(s,"business_name")
o=J.cL(s==null?"":s)}u=E.djV(p,"Reserva "+(t.gZ(r)?"":L.cNG(J.i(t.gI(r),"booking_number"),o,J.i(t.gI(r),"reference"))),r,q,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$a0m,v)}},D,F
J=c[1]
A=c[0]
B=c[2]
G=c[229]
H=c[412]
I=c[213]
K=c[239]
L=c[154]
M=c[411]
E=c[133]
C=a.updateHolder(c[72],C)
D=c[410]
F=c[196]
C.az6.prototype={}
C.a1N.prototype={}
C.Cq.prototype={
P(){return new C.aFY(new A.aK(B.at,$.ab()))}}
C.aFY.prototype={
n(){var w=this.d
w.a0$=$.ab()
w.X$=0
this.a8()},
t(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a.r,e=f.a,d=f.b,a0=d!=null,a1=!a0||new A.aa(Date.now(),0,!1).f7(d),a2=f.c,a3=!a2,a4=!a3||h.a.e,a5=!h.a.e,a6=a5&&f.d&&e>0,a7=a5&&f.f&&!a1&&e>0,a8=!a4,a9=a8&&a5&&!a1&&e>0&&!a6&&!a7
a5=f.e
if(a5===B.l.fn(a5))w=B.l.a5(a5,0)
else{v=B.l.a5(a5,1)
w=A.aR(v,".",",")}u=a6?B.l.aC(e*a5)/100:0
if(a6)t=e-u
else t=a9?0:e
if(a2){s="J\xe1 est\xe1 pago"
r="Passaram 48 h desde o pagamento: esta reserva j\xe1 n\xe3o pode ser cancelada e o valor n\xe3o \xe9 devolvido. Se precisarem de mudar alguma coisa, falem na conversa."}else{a5=h.a
if(a5.e)if(a4){s="J\xe1 n\xe3o podes cancelar"
r="Depois de aceitares, a reserva s\xf3 pode ser cancelada pelo organizador. Podes propor outro dia ou pedir uma altera\xe7\xe3o."}else{r=e>0&&a0?"O sinal ainda est\xe1 cativo (at\xe9 "+C.dml(d)+"). Se cancelares, o cliente recebe os "+A.aD(e,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
s="O cliente recebe tudo de volta"}else if(a6){s="Recebes "+A.aD(t,!0)+" de volta"
r="Pagaste h\xe1 mais de 48 h. Podes cancelar, mas a taxa de servi\xe7o n\xe3o \xe9 devolvida e "+w+" % do valor fica para "+h.a.f+" pelo cancelamento."}else if(a7){r="Cancelas dentro do prazo de "+a5.f+": recebes os "+A.aD(e,!0)+" de volta. A taxa de servi\xe7o n\xe3o \xe9 devolvida."
s="Ainda recebes o valor de volta"}else if(a9){s="Perdes o sinal de "+A.aD(e,!0)
r="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+h.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(e>0&&a0){r="Pagaste h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.dml(d)+", recebes os "+A.aD(e,!0)+" de volta."
s="Ainda recebes tudo de volta"}else{r="Se cancelares, "+a5.f+" \xe9 avisado e a reserva fica sem efeito."
s="Ainda n\xe3o pagaste nada"}}q=!a8||a9?B.h9:B.f2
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
d.push(new A.T("Resto ("+A.aD(a5,!0)+")","J\xe1 n\xe3o pagas"))}a5=A.aO(b0,g,x.l).w
v=h.a
o=x.p
v=A.F(A.a([A.V(A.w(A.a([A.f(v.c,g,g,g,g,B.b1,g,g),B.aB,A.f(v.d,g,g,g,g,B.J,g,g)],o),B.G,B.h,B.j),1),B.af,B.a8],o),B.t,B.h,B.j,0,g)
n=A.a([A.uV(A.F(A.a([A.x(g,g,B.p,g,g,new A.R(A.rR(q),g,g,g,g,g,B.ar),g,8,B.e8,g,g,g,8),B.af,A.V(A.w(A.a([A.f(s,g,g,g,g,B.a0,g,g),B.aB,A.f(r,g,g,g,g,B.bU,g,g)],o),B.G,B.h,B.j),1)],o),B.G,B.h,B.j,0,g),B.u,B.ft,16,q)],o)
m=h.a
if(m.e)m=m.y!=null||m.z!=null
else m=!1
if(m){m=A.a2(22)
l=A.a([],o)
if(h.a.y!=null)l.push(new C.aef("Propor outro dia","O sinal fica para o dia novo",new C.bOW(h,b0),g))
k=h.a
if(k.y!=null&&k.z!=null)l.push(B.m3)
if(h.a.z!=null)l.push(new C.aef("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bOX(h,b0),g))
B.e.m(n,A.a([B.a_,D.cgI,B.M,A.x(g,A.w(l,B.t,B.h,B.j),B.p,g,g,new A.R(B.ah,g,g,m,g,g,B.z),g,g,g,B.cX,g,g,g)],o))}if(d.length!==0&&a8){m=A.a2(22)
l=A.a([],o)
for(j=0;k=d.length,j<k;++j){k=j===k-1?g:B.hb
i=d[j]
l.push(A.x(g,A.F(A.a([new A.bs(1,B.ak,A.f(i.a,g,g,g,g,B.J,g,g),g),A.f(i.b,g,g,g,g,B.bH,g,g)],o),B.t,B.h,B.j,0,g),B.p,g,g,new A.R(g,g,k,g,g,g,B.z),g,48,g,g,g,g,g))}d=A.a([B.a_,D.cg3,B.M,A.x(g,A.w(l,B.t,B.h,B.j),B.p,g,g,new A.R(B.ah,g,g,m,g,g,B.z),g,g,g,B.cX,g,g,g)],o)
if(!h.a.e&&a0&&a3)B.e.m(d,A.a([B.M,A.F(A.a([D.aAI,A.f(A.aD(t,!0),g,g,g,g,B.bY,g,g)],o),B.fM,B.h,B.j,0,B.aT)],o))
B.e.m(n,d)}if(a8){d=h.a
a0=d.e
a3=A.f(a0?"PORQU\xca":"PORQU\xca (SE QUISERES)",g,g,g,g,B.aI,g,g)
a8=A.a2(26)
m=A.aX(B.y,1.5)
B.e.m(n,A.a([B.a_,a3,B.M,A.x(B.ba,A.cw(g,B.a6,!1,g,!0,B.x,g,A.cC(),h.d,g,g,g,g,g,2,A.jo(g,B.aJ,g,g,g,g,g,g,!0,B.aJ,g,g,g,g,g,g,!1,g,g,g,g,B.aJ,g,g,g,g,g,g,g,g,B.lA,a0?"Diz ao cliente porque cancelas":"Diz a "+d.f+" o que mudou",g,g,g,g,!0,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g),B.a2,!0,g,!0,g,!1,g,B.aF,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,B.aq,g,g,g,g,g,g,g,g,g,g,g,B.dJ,!0,B.az,g,B.b8,g,g,g,g),B.p,g,g,new A.R(B.u,g,m,a8,g,g,B.z),g,52,g,B.fu,g,g,g)],o))}n.push(B.a_)
n.push(A.f(p,g,g,g,g,B.bU,g,g))
d=A.e3(A.w(n,B.C,B.h,B.j),B.x,g,B.du,g,B.aw)
if(a4)a0="Falar com a equipa"
else a0=a9?"Cancelar e perder o sinal":"Cancelar reserva"
a0=A.V(new C.ahG(a0,!0,a4?new C.bOY(h,b0):new C.bOZ(h,b0),g),1)
a3=a4?"OK":"Manter reserva"
return A.bJ(!0,new A.N(new A.Y(0,0,0,a5.f.d),A.w(A.a([new A.N(K.kW,v,g),new A.cX(1,B.b0,d,g),new A.N(I.nZ,A.F(A.a([a0,B.a9,A.V(new C.ahG(a3,!1,new C.bP_(b0),g),1)],o),B.t,B.h,B.j,0,g),g)],o),B.C,B.h,B.I),g),g,B.a3,!1)}}
C.aef.prototype={
t(d){var w=null,v=x.p
return A.fx(!1,w,!0,new A.e9(G.uh,A.F(A.a([A.V(A.w(A.a([A.f(this.c,w,w,w,w,B.a0,w,w),A.f(this.d,w,w,w,w,B.J,w,w)],v),B.G,B.h,B.I),1),B.w4],v),B.t,B.h,B.j,0,w),w),w,!0,w,w,w,w,w,w,w,w,this.e,w,w,w,w,w,w,w)}}
C.ahG.prototype={
t(d){var w,v=null,u=this.e,t=this.c
if(this.d){w=A.hm(v,v,B.u,v,v,v,v,v,v,B.y,v,v,B.iv,v,B.ag,B.bd,v,v,B.d2,v)
w=new A.ap(A.hA(A.f(t,2,v,v,v,v,B.a4,v),u,w),v)
u=w}else{w=A.ca(B.S,v,v,B.u,v,B.iv,B.ag,v,v,B.d2)
w=new A.ap(A.bH(A.f(t,2,v,v,v,v,B.a4,v),u,w),v)
u=w}return A.aB(u,52,v)}}
C.OY.prototype={
gOK(d){var w=this.b
return J.o(w==null?null:J.i(w,"status"),"open")}}
C.arF.prototype={
ba(d,e){var w,v,u,t,s,r=this,q=null,p="resolved",o="resolution",n="Disputa resolvida",m="admin_note",l=e.F($.d8F().$1(r.e),x.v),k=l.gu(l)
if(k==null)return B.a8
w=k.b
if(k.gOK(0)){l=D.a1z.h(0,w==null?q:J.i(w,"reason"))
return r.a1W("A equipa \xc0 Nossa! est\xe1 a analisar: "+(l==null?"disputa aberta":l)+". Recebes uma notifica\xe7\xe3o com a decis\xe3o.",B.hh,D.aD3,"Em disputa")}l=w!=null
v=!1
if(l)if(J.o(J.i(w,"status"),p))v=!(!k.gOK(0)&&D.a8r.v(0,k.a))
if(v){l=$.aI
v=J.a7(w)
u=D.a1B.h(0,v.h(w,o))
if(u==null)u=n
v=A.y(v.h(w,m))
return r.a1W(v==null?"":v,l,B.hZ,u)}if(!(!k.gOK(0)&&D.a8r.v(0,k.a)))return B.a8
v=x.p
u=A.a([],v)
if(l&&J.o(J.i(w,"status"),p)){l=$.aI
t=J.a7(w)
s=D.a1B.h(0,t.h(w,o))
if(s==null)s=n
t=A.y(t.h(w,m))
B.e.m(u,A.a([r.a1W(t==null?"":t,l,B.hZ,s),B.ac],v))}u.push(new A.ap(A.O_(D.aDJ,D.cer,new C.b5a(r,d,e),A.jT(q,q,q,q,q,q,q,q,q,B.Z,q,q,q,q,q,q,q,q,q,q,q)),q))
return A.w(u,B.C,B.h,B.j)},
a1W(d,e,f,g){var w=null,v=A.oh(22),u=A.b2(f,e,w,w,22),t=x.p,s=A.a([A.f(g,w,w,w,w,A.aJ(w,w,e,w,w,w,w,w,w,w,w,14,w,w,B.D,w,w,!0,w,w,w,w,w,w,w,w),w,w)],t)
if(d.length!==0)B.e.m(s,A.a([B.ao,A.f(d,w,w,w,w,F.zP,w,w)],t))
return A.x(w,A.F(A.a([u,B.a7,A.V(A.w(s,B.G,B.h,B.j),1)],t),B.G,B.h,B.j,0,w),B.p,w,w,v,w,w,w,B.bo,w,w,w)}}
C.PL.prototype={
P(){return new C.agN(new A.aK(B.at,$.ab()))}}
C.agN.prototype={
n(){var w=this.e
w.a0$=$.ab()
w.X$=0
this.a8()},
RT(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$RT=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.e
if(B.f.B(m.a.a).length<10){r.p(new C.cfV(r))
w=1
break}r.p(new C.cfW(r))
t=4
p=$.Q().b
p===$&&A.b()
o=x.z
w=7
return A.d(p.aG("open_dispute",A.S(["p_booking_id",r.a.c,"p_reason",r.d,"p_description",B.f.B(m.a.a)],x.N,o),o),$async$RT)
case 7:m=r.c
if(m!=null)A.al(m,!1).an(!0)
t=2
w=6
break
case 4:t=3
l=s.pop()
m=A.a9(l)
if(m instanceof A.cI){q=m
r.p(new C.cfX(r,q))}else r.p(new C.cfY(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$RT,v)},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.N,m=A.da(D.a1z,n,n)
m.M(0,p.a.d?"partner_no_show":"couple_no_show")
n=x.p
w=A.a([],n)
for(v=new A.ea(m,A.v(m).i("ea<1,2>")).gW(0);v.q();){u=v.d
t=A.f(u.b,o,o,o,o,o,o,o)
s=p.d===u.a
r=$.aI
q=s?B.u:B.y
w.push(A.t4(o,t,new A.P(!0,q,o,o,o,o,o,B.bn,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,new C.cg_(p,u),o,s,r,!1,o))}w=A.a([D.ckL,B.ax,D.chI,B.a_,A.ex(B.bq,w,B.p,B.bz,8,8),B.aE,A.cw(o,B.a6,!1,o,!0,B.x,o,A.cC(),p.e,o,o,o,o,o,2,B.Qm,B.a2,!0,o,!0,o,!1,o,B.aF,o,o,o,o,o,o,o,o,5,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.aq,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.az,o,B.b8,o,o,o,o)],n)
v=p.r
if(v!=null)B.e.m(w,A.a([B.M,A.f(v,o,o,o,o,D.c7i,o,o)],n))
w.push(B.a_)
n=p.f?o:p.gaZl()
v=A.ca(B.S,o,o,o,B.eX,o,B.ag,o,o,o)
w.push(new A.ap(A.bH(A.f(p.f?"A enviar\u2026":"Enviar disputa",o,o,o,o,o,o,o),n,v),o))
return A.e3(A.w(w,B.C,B.h,B.I),B.x,o,B.Ow,o,B.aw)}}
var z=a.updateTypes(["E<OY?>(aq,c)","PL(K)","E<~>()"])
C.bOW.prototype={
$0(){A.al(this.b,!1).bs()
this.a.a.y.$0()},
$S:0}
C.bOX.prototype={
$0(){A.al(this.b,!1).bs()
this.a.a.z.$0()},
$S:0}
C.bOY.prototype={
$0(){A.al(this.b,!1).bs()
this.a.a.x.$0()},
$S:0}
C.bOZ.prototype={
$0(){return A.al(this.b,!1).an(B.f.B(this.a.d.a.a))},
$S:0}
C.bP_.prototype={
$0(){return A.al(this.a,!1).bs()},
$S:0}
C.cKn.prototype={
$2(d,e){return this.aGa(d,e)},
aGa(d,e){var w=0,v=A.n(x.q),u,t=2,s=[],r,q,p,o,n,m
var $async$$2=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
p=$.Q().b
p===$&&A.b()
w=7
return A.d(p.S("bookings").ak(0,"status, disputes(id, status, reason, resolution, refund_amount, admin_note, created_at)").U("id",e).cg(),$async$$2)
case 7:r=g
if(r==null){u=null
w=1
break}p=x.g.a(J.i(r,"disputes"))
if(p==null)p=B.aj
o=J.bg(p,x.P)
o.ci(0,new C.cKm())
q=o
o=A.a_(J.i(r,"status"))
p=J.aS(q)===0?null:J.eZ(q)
u=new C.OY(o,p)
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
C.cKm.prototype={
$2(d,e){var w="created_at"
return B.f.bv(A.a_(J.i(e,w)),A.a_(J.i(d,w)))},
$S:401}
C.cKo.prototype={
$2(d,e){return null},
$S:1534}
C.b5a.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.d(A.bM(null,new C.b59(t),!1,u.b,!0,!0,null,x.y),$async$$0)
case 2:if(e===!0)u.c.ah($.d8F().$1(t.e))
return A.l(null,v)}})
return A.m($async$$0,v)},
$S:1}
C.b59.prototype={
$1(d){var w=this.a
return new C.PL(w.e,w.f,null)},
$S:z+1}
C.cfV.prototype={
$0(){return this.a.r="Explica o que aconteceu (m\xedn. 10 caracteres)."},
$S:0}
C.cfW.prototype={
$0(){var w=this.a
w.f=!0
w.r=null},
$S:0}
C.cfX.prototype={
$0(){var w=this.a
w.f=!1
w.r=this.b.b==="P0001"?"Esta reserva j\xe1 n\xe3o permite abrir disputa (ou j\xe1 tem uma aberta).":y.d},
$S:0}
C.cfY.prototype={
$0(){var w=this.a
w.f=!1
w.r=y.d},
$S:0}
C.cg_.prototype={
$1(d){var w=this.a
return w.p(new C.cfZ(w,this.b))},
$S:10}
C.cfZ.prototype={
$0(){return this.a.d=this.b.a},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(C.agN.prototype,"gaZl","RT",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.O,[C.az6,C.a1N,C.OY])
w(A.I,[C.Cq,C.PL])
w(A.Z,[C.aFY,C.agN])
w(A.bQ,[C.bOW,C.bOX,C.bOY,C.bOZ,C.bP_,C.b5a,C.cfV,C.cfW,C.cfX,C.cfY,C.cfZ])
w(A.G,[C.aef,C.ahG])
w(A.cy,[C.cKn,C.cKm,C.cKo])
v(C.arF,A.eT)
w(A.bz,[C.b59,C.cg_])})()
A.bD(b.typeUniverse,JSON.parse('{"Cq":{"I":[],"e":[],"h":[]},"aFY":{"Z":["Cq"]},"aef":{"G":[],"e":[],"h":[]},"ahG":{"G":[],"e":[],"h":[]},"PL":{"I":[],"e":[],"h":[]},"arF":{"I":[],"e":[],"h":[]},"agN":{"Z":["PL"]}}'))
var y={d:"N\xe3o foi poss\xedvel abrir a disputa. Tenta novamente."}
var x=(function rtii(){var w=A.D
return{v:w("au<OY?>"),D:w("a1N"),w:w("c3<c,c>"),L:w("r<+(c,c)>"),p:w("r<e>"),j:w("t<@>"),P:w("a4<c,@>"),f:w("a4<@,@>"),l:w("dK"),R:w("az6"),e:w("pU"),N:w("c"),y:w("B"),z:w("@"),g:w("t<@>?"),Y:w("a4<@,@>?"),q:w("OY?"),H:w("~")}})();(function constants(){D.cgR=new A.C("Recebes de volta",null,B.J,null,null,null,null,null,null,null)
D.aAI=new A.bs(1,B.ak,D.cgR,null)
D.aD3=new A.b5(57450,"HeroiconsSolid",null,!1)
D.aDJ=new A.aY(M.vX,18,null,null,null,null)
D.bJe={service_not_provided:0,service_different:1,partner_no_show:2,couple_no_show:3,payment_issue:4,other:5}
D.a1z=new A.c3(D.bJe,["Servi\xe7o n\xe3o prestado","Servi\xe7o diferente do combinado","O parceiro n\xe3o apareceu","O organizador n\xe3o apareceu","Problema com pagamento","Outro"],x.w)
D.bJ8={refund_full:0,refund_partial:1,partner_favor:2}
D.a1B=new A.c3(D.bJ8,["Reembolso total ao organizador","Reembolso parcial ao organizador","Decidido a favor do parceiro"],x.w)
D.bJj={confirmed:0,completed:1,payment_overdue:2}
D.a8r=new A.e5(D.bJj,3,A.D("e5<c>"))
D.c7i=new A.P(!0,B.hh,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cer=new A.C("H\xe1 um problema com esta reserva? Abrir disputa",null,null,null,null,null,null,null,null,null)
D.cg3=new A.C("AS CONTAS",null,B.aI,null,null,null,null,null,null,null)
D.cgI=new A.C("O QUE PODES FAZER",null,B.aI,null,null,null,null,null,null,null)
D.chI=new A.C("A equipa \xc0 Nossa! analisa e decide em poucos dias \xfateis. Enquanto isso, a reserva fica em disputa.",null,F.zP,null,null,null,null,null,null,null)
D.ckL=new A.C("Abrir disputa",null,B.tE,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"e3e","d8F",()=>B.bp.NI(0,new C.cKn(),new C.cKo(),x.q,x.N))})()};
(a=>{a["hGOshXIR4GrjvqAeFopcGmX0zqI="]=a.current})($__dart_deferred_initializers__);