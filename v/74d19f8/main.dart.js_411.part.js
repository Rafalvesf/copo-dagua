((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,G,C={
aVn(d){return C.dJW(d)},
dJW(a3){var x=0,w=A.n(y.N),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$aVn=A.j(function(a4,a5){if(a4===1){t.push(a5)
x=u}for(;;)switch(x){case 0:d=30
a0=48
u=4
j=$.P().b
j===$&&A.b()
x=7
return A.d(j.R("platform_settings").ct(0).V("id",1).e7(0),$async$aVn)
case 7:s=a5
j=A.aF(J.i(s,"cancellation_penalty_days"))
i=j==null?null:B.k.F(j)
d=i==null?30:i
j=A.aF(J.i(s,"deposit_refund_window_hours"))
h=j==null?null:B.k.F(j)
a0=h==null?48:h
u=2
x=6
break
case 4:u=3
a1=t.pop()
x=6
break
case 3:x=2
break
case 6:r=!0
q=null
p=!1
u=9
j=$.P().b
j===$&&A.b()
x=12
return A.d(j.R("bookings").al(0,"proposals(deposit_refundable), payments(type, status, paid_at, updated_at)").V("id",a3).c8(),$async$aVn)
case 12:o=a5
j=o
n=j==null?null:J.i(j,"proposals")
if(y.j.b(n))f=J.dE(n)?null:J.fJ(n)
else f=n
m=f
j=y.Y.a(m)
j=A.dT(j==null?null:J.i(j,"deposit_refundable"))
r=j!==!1
j=o
j=j==null?null:J.i(j,"payments")
y.g.a(j)
j=J.an(j==null?B.ai:j)
while(j.q()){l=j.gD(j)
if(!J.o(J.i(l,"status"),"paid"))continue
if(J.o(J.i(l,"type"),"deposit")){e=J.i(l,"paid_at")
if(e==null)e=J.i(l,"updated_at")
k=A.cV(A.a_(e==null?"":e))
if(k!=null)q=k}else p=!0}u=2
x=11
break
case 9:u=8
a2=t.pop()
x=11
break
case 8:x=2
break
case 11:v=new C.axu(q,a0)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aVn,w)},
axu:function axu(d,e){this.b=d
this.e=e},
a_u(d,e){return C.dLn(d,e)},
dLn(d,e){var x=0,w=A.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$a_u=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
q=$.P()
p=q.b
p===$&&A.b()
o=y.R
n=y.z
x=7
return A.d(p.aF("booking_cancel_state",A.S(["p_booking_id",d],o,n),n),$async$a_u)
case 7:s=g
r=!1
u=9
h=J
x=12
return A.d(q.b.aF("booking_cancel_locked",A.S(["p_booking_id",d],o,n),n),$async$a_u)
case 12:r=h.o(g,!0)
u=4
x=11
break
case 9:u=8
j=t.pop()
x=11
break
case 8:x=4
break
case 11:if(y.f.b(s)){q=A.aF(J.i(s,"paid"))
if(q==null)q=0
p=J.i(s,"held_until")
p=A.cV(A.p(p==null?"":p))
p=p==null?null:p.dH()
o=r
v=new C.a1_(q,p,o)
x=1
break}u=2
x=6
break
case 4:u=3
i=t.pop()
x=6
break
case 3:x=2
break
case 6:x=13
return A.d(C.aVn(d),$async$a_u)
case 13:l=g
k=l.b
q=k==null
if(q)p=0
else p=e==null?0:e
v=new C.a1_(p,q?null:k.dH().e8(A.ea(0,l.e,0,0,0,0).a),!1)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$a_u,w)},
dfr(d){return F.WF[A.ej(d)-1]+" "+A.aw(d)+" "+B.be[A.ao(d)-1]+" \xe0s "+B.f.aO(B.j.k(A.hZ(d)),2,"0")+":"+B.f.aO(B.j.k(A.hN(d)),2,"0")},
dby(d,e,f,g,h,i,j,k,l){return new C.BW(k,j,g,l,i,h,f,e,d,null)},
a1_:function a1_(d,e,f){this.a=d
this.b=e
this.c=f},
BW:function BW(d,e,f,g,h,i,j,k,l,m){var _=this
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
aEn:function aEn(d){this.d=d
this.c=this.a=null},
bNR:function bNR(d,e){this.a=d
this.b=e},
bNS:function bNS(d,e){this.a=d
this.b=e},
bNT:function bNT(d,e){this.a=d
this.b=e},
bNU:function bNU(d,e){this.a=d
this.b=e},
bNV:function bNV(d){this.a=d},
adh:function adh(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ags:function ags(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},D
J=c[1]
A=c[0]
B=c[2]
E=c[242]
F=c[421]
G=c[227]
C=a.updateHolder(c[75],C)
D=c[420]
C.axu.prototype={}
C.a1_.prototype={}
C.BW.prototype={
P(){return new C.aEn(new A.aI(B.ap,$.ab()))}}
C.aEn.prototype={
m(){var x=this.d
x.a_$=$.ab()
x.X$=0
this.a7()},
t(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a.r,e=f.a,d=f.b,a0=d!=null,a1=!a0||new A.aa(Date.now(),0,!1).ff(d),a2=f.c,a3=!a2
if(a3)x=h.a.e&&!a1
else x=!0
w=!x
v=w&&!h.a.e&&!a1&&e>0
if(a2){u="J\xe1 est\xe1 pago"
t="Depois de pagar, esta reserva j\xe1 n\xe3o pode ser cancelada e o valor n\xe3o \xe9 devolvido. Se precisarem de mudar alguma coisa, falem na conversa."}else{s=h.a
if(s.e)if(x){u="O sinal j\xe1 \xe9 teu"
t="Passaram 48 h desde que o cliente pagou o sinal e ele deixou de estar cativo. A partir daqui, a reserva s\xf3 pode ser cancelada pelo organizador."}else{t=e>0&&a0?"O sinal ainda est\xe1 cativo (at\xe9 "+C.dfr(d)+"). Se cancelares, o cliente recebe os "+A.aL(e,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
u="O cliente recebe tudo de volta"}else if(v){u="Perdes o sinal de "+A.aL(e,!0)
t="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+h.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(e>0&&a0){t="Pagaste o sinal h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.dfr(d)+", recebes o sinal todo de volta."
u="O sinal ainda \xe9 devolvido"}else{t="Se cancelares, "+s.f+" \xe9 avisado e a reserva fica sem efeito."
u="Ainda n\xe3o pagaste nada"}}r=!w||v?B.f9:B.es
if(x)q="Se n\xe3o conseguires mesmo fazer o evento, fala com a equipa \xc0 Nossa!."
else{d=h.a
if(d.e)q="O cliente \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
else{d=e>0&&a1&&a0?"Depois dessa hora, o sinal deixa de ser devolvido. Esta a\xe7\xe3o n\xe3o pode ser desfeita.":d.f+" \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
q=d}}d=A.a([],y.L)
a0=e>0
if(a0){if(a2)s="Pago"
else s=h.a.e?"Sinal pago pelo cliente":"Sinal pago"
d.push(new A.Y(s,A.aL(e,!0)))}if(h.a.e&&a0)d.push(new A.Y("Devolvido ao cliente",A.aL(e,!0)))
s=h.a
if(!s.e){p=s.w
p=(p==null?0:p)>0}else p=!1
if(p){s=s.w
s.toString
d.push(new A.Y("Resto ("+A.aL(s,!0)+")","J\xe1 n\xe3o pagas"))}s=A.aS(a4,g,y.w).w
p=h.a
o=y.p
p=A.L(A.a([A.a2(A.w(A.a([A.h(p.c,g,g,g,g,B.b5,g,g),B.aQ,A.h(p.d,g,g,g,g,B.L,g,g)],o),B.G,B.h,B.l),1),B.ag,B.aa],o),B.u,B.h,B.l,0,g)
n=A.a([A.oc(A.L(A.a([A.z(g,g,B.r,g,g,new A.R(A.HS(r),g,g,g,g,g,B.ar),g,8,B.e7,g,g,g,8),B.ag,A.a2(A.w(A.a([A.h(u,g,g,g,g,B.a6,g,g),B.aQ,A.h(t,g,g,g,g,B.bO,g,g)],o),B.G,B.h,B.l),1)],o),B.G,B.h,B.l,0,g),B.t,B.eS,16,r)],o)
m=h.a
if(m.e)m=m.y!=null||m.z!=null
else m=!1
if(m){m=A.a5(22)
l=A.a([],o)
if(h.a.y!=null)l.push(new C.adh("Propor outro dia","O sinal fica para o dia novo",new C.bNR(h,a4),g))
k=h.a
if(k.y!=null&&k.z!=null)l.push(B.lA)
if(h.a.z!=null)l.push(new C.adh("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bNS(h,a4),g))
B.e.n(n,A.a([B.a0,D.cdy,B.M,A.z(g,A.w(l,B.u,B.h,B.l),B.r,g,g,new A.R(B.an,g,g,m,g,g,B.z),g,g,g,B.cM,g,g,g)],o))}if(d.length!==0&&w){m=A.a5(22)
l=A.a([],o)
for(j=0;k=d.length,j<k;++j){k=j===k-1?g:B.fV
i=d[j]
l.push(A.z(g,A.L(A.a([new A.bJ(1,B.at,A.h(i.a,g,g,g,g,B.L,g,g),g),A.h(i.b,g,g,g,g,B.bB,g,g)],o),B.u,B.h,B.l,0,g),B.r,g,g,new A.R(g,g,k,g,g,g,B.z),g,48,g,g,g,g,g))}d=A.a([B.a0,D.ccV,B.M,A.z(g,A.w(l,B.u,B.h,B.l),B.r,g,g,new A.R(B.an,g,g,m,g,g,B.z),g,g,g,B.cM,g,g,g)],o)
if(!h.a.e&&a0&&a3)B.e.n(d,A.a([B.M,A.L(A.a([D.azW,A.h(A.aL(v?0:e,!0),g,g,g,g,B.cd,g,g)],o),B.ex,B.h,B.l,0,B.aM)],o))
B.e.n(n,d)}if(w){d=h.a
a0=d.e
a3=A.h(a0?"PORQU\xca":"PORQU\xca (SE QUISERES)",g,g,g,g,B.aH,g,g)
w=A.a5(26)
m=A.aV(B.y,1.5)
B.e.n(n,A.a([B.a0,a3,B.M,A.z(B.bl,A.cs(g,B.a9,!1,g,!0,B.x,g,A.cv(),h.d,g,g,g,g,g,2,A.iW(g,B.aR,g,g,g,g,g,g,!0,B.aR,g,g,g,g,g,g,!1,g,g,g,g,B.aR,g,g,g,g,g,g,g,g,B.l3,a0?"Diz ao cliente porque cancelas":"Diz a "+d.f+" o que mudou",g,g,g,g,!0,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g),B.a1,!0,g,!0,g,!1,g,B.aD,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,B.al,g,g,g,g,g,g,g,g,g,g,g,B.eb,!0,B.ay,g,B.b3,g,g,g,g),B.r,g,g,new A.R(B.t,g,m,w,g,g,B.z),g,52,g,B.fe,g,g,g)],o))}n.push(B.a0)
n.push(A.h(q,g,g,g,g,B.bO,g,g))
d=A.dW(A.w(n,B.E,B.h,B.l),B.x,g,B.dK,g,B.au)
if(x)a0="Falar com a equipa"
else a0=v?"Cancelar e perder o sinal":"Cancelar reserva"
a0=A.a2(new C.ags(a0,!0,x?new C.bNT(h,a4):new C.bNU(h,a4),g),1)
a3=x?"OK":"Manter reserva"
return A.bF(!0,new A.Q(new A.a1(0,0,0,s.f.d),A.w(A.a([new A.Q(B.jP,p,g),new A.da(1,B.b7,d,g),new A.Q(G.ny,A.L(A.a([a0,B.ab,A.a2(new C.ags(a3,!1,new C.bNV(a4),g),1)],o),B.u,B.h,B.l,0,g),g)],o),B.E,B.h,B.J),g),g,B.Z,!1)}}
C.adh.prototype={
t(d){var x=null,w=y.p
return A.f8(!1,x,!0,new A.dZ(E.B9,A.L(A.a([A.a2(A.w(A.a([A.h(this.c,x,x,x,x,B.a6,x,x),A.h(this.d,x,x,x,x,B.L,x,x)],w),B.G,B.h,B.J),1),B.vC],w),B.u,B.h,B.l,0,x),x),x,!0,x,x,x,x,x,x,x,x,this.e,x,x,x,x,x,x,x)}}
C.ags.prototype={
t(d){var x,w=null,v=this.e,u=this.c
if(this.d){x=A.fY(w,w,B.t,w,w,w,w,w,w,B.y,w,w,B.i9,w,B.ac,B.bj,w,w,B.db,w)
x=new A.am(A.hu(A.h(u,2,w,w,w,w,B.a3,w),v,x),w)
v=x}else{x=A.cc(B.a4,w,w,B.t,w,B.i9,B.ac,w,w,B.db)
x=new A.am(A.bE(A.h(u,2,w,w,w,w,B.a3,w),v,x),w)
v=x}return A.aG(v,52,w)}}
var z=a.updateTypes([])
C.bNR.prototype={
$0(){A.ap(this.b,!1).bz()
this.a.a.y.$0()},
$S:0}
C.bNS.prototype={
$0(){A.ap(this.b,!1).bz()
this.a.a.z.$0()},
$S:0}
C.bNT.prototype={
$0(){A.ap(this.b,!1).bz()
this.a.a.x.$0()},
$S:0}
C.bNU.prototype={
$0(){return A.ap(this.b,!1).ao(B.f.B(this.a.d.a.a))},
$S:0}
C.bNV.prototype={
$0(){return A.ap(this.a,!1).bz()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.M,[C.axu,C.a1_])
w(C.BW,A.H)
w(C.aEn,A.Z)
x(A.bQ,[C.bNR,C.bNS,C.bNT,C.bNU,C.bNV])
x(A.G,[C.adh,C.ags])})()
A.bC(b.typeUniverse,JSON.parse('{"BW":{"H":[],"e":[],"f":[]},"aEn":{"Z":["BW"]},"adh":{"G":[],"e":[],"f":[]},"ags":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("a1_"),L:x("r<+(c,c)>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dS"),N:x("axu"),R:x("c"),z:x("@"),g:x("t<@>?"),Y:x("a4<@,@>?")}})();(function constants(){D.cdJ=new A.F("Recebes de volta",null,B.L,null,null,null,null,null,null,null)
D.azW=new A.bJ(1,B.at,D.cdJ,null)
D.ccV=new A.F("AS CONTAS",null,B.aH,null,null,null,null,null,null,null)
D.cdy=new A.F("O QUE PODES FAZER",null,B.aH,null,null,null,null,null,null,null)})()};
(a=>{a["ENWfFFd6flF2eY/CNgfCSlycYO0="]=a.current})($__dart_deferred_initializers__);