((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,G,H,C={
aVD(d){return C.dKP(d)},
dKP(a3){var x=0,w=A.n(y.N),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$aVD=A.j(function(a4,a5){if(a4===1){t.push(a5)
x=u}for(;;)switch(x){case 0:d=30
a0=48
u=4
j=$.P().b
j===$&&A.b()
x=7
return A.d(j.R("platform_settings").ct(0).V("id",1).e8(0),$async$aVD)
case 7:s=a5
j=A.aD(J.i(s,"cancellation_penalty_days"))
i=j==null?null:B.l.G(j)
d=i==null?30:i
j=A.aD(J.i(s,"deposit_refund_window_hours"))
h=j==null?null:B.l.G(j)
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
return A.d(j.R("bookings").ak(0,"proposals(deposit_refundable), payments(type, status, paid_at, updated_at)").V("id",a3).c8(),$async$aVD)
case 12:o=a5
j=o
n=j==null?null:J.i(j,"proposals")
if(y.j.b(n))f=J.dG(n)?null:J.fJ(n)
else f=n
m=f
j=y.Y.a(m)
j=A.dV(j==null?null:J.i(j,"deposit_refundable"))
r=j!==!1
j=o
j=j==null?null:J.i(j,"payments")
y.g.a(j)
j=J.an(j==null?B.ai:j)
while(j.q()){l=j.gD(j)
if(!J.o(J.i(l,"status"),"paid"))continue
if(J.o(J.i(l,"type"),"deposit")){e=J.i(l,"paid_at")
if(e==null)e=J.i(l,"updated_at")
k=A.cR(A.Y(e==null?"":e))
if(k!=null)q=k}else p=!0}u=2
x=11
break
case 9:u=8
a2=t.pop()
x=11
break
case 8:x=2
break
case 11:v=new C.axF(q,a0)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aVD,w)},
axF:function axF(d,e){this.b=d
this.e=e},
a_B(d,e){return C.dMg(d,e)},
dMg(d,e){var x=0,w=A.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$a_B=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
q=$.P()
p=q.b
p===$&&A.b()
o=y.R
n=y.z
x=7
return A.d(p.aE("booking_cancel_state",A.S(["p_booking_id",d],o,n),n),$async$a_B)
case 7:s=g
r=!1
u=9
h=J
x=12
return A.d(q.b.aE("booking_cancel_locked",A.S(["p_booking_id",d],o,n),n),$async$a_B)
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
case 11:if(y.f.b(s)){q=A.aD(J.i(s,"paid"))
if(q==null)q=0
p=J.i(s,"held_until")
p=A.cR(A.p(p==null?"":p))
p=p==null?null:p.dd()
o=r
v=new C.a17(q,p,o)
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
return A.d(C.aVD(d),$async$a_B)
case 13:l=g
k=l.b
q=k==null
if(q)p=0
else p=e==null?0:e
v=new C.a17(p,q?null:k.dd().dE(A.ea(0,l.e,0,0,0,0).a),!1)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$a_B,w)},
dge(d){return F.WL[A.ec(d)-1]+" "+A.av(d)+" "+B.b8[A.ao(d)-1]+" \xe0s "+B.f.aP(B.j.k(A.hZ(d)),2,"0")+":"+B.f.aP(B.j.k(A.hN(d)),2,"0")},
dcm(d,e,f,g,h,i,j,k,l){return new C.BZ(k,j,g,l,i,h,f,e,d,null)},
a17:function a17(d,e,f){this.a=d
this.b=e
this.c=f},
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
aEy:function aEy(d){this.d=d
this.c=this.a=null},
bOb:function bOb(d,e){this.a=d
this.b=e},
bOc:function bOc(d,e){this.a=d
this.b=e},
bOd:function bOd(d,e){this.a=d
this.b=e},
bOe:function bOe(d,e){this.a=d
this.b=e},
bOf:function bOf(d){this.a=d},
ado:function ado(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agA:function agA(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},D
J=c[1]
A=c[0]
B=c[2]
E=c[238]
F=c[415]
G=c[224]
H=c[212]
C=a.updateHolder(c[75],C)
D=c[414]
C.axF.prototype={}
C.a17.prototype={}
C.BZ.prototype={
P(){return new C.aEy(new A.aI(B.ap,$.aa()))}}
C.aEy.prototype={
m(){var x=this.d
x.a0$=$.aa()
x.X$=0
this.a7()},
t(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a.r,e=f.a,d=f.b,a0=d!=null,a1=!a0||new A.ab(Date.now(),0,!1).fg(d),a2=f.c,a3=!a2
if(a3)x=h.a.e&&!a1
else x=!0
w=!x
v=w&&!h.a.e&&!a1&&e>0
if(a2){u="J\xe1 est\xe1 pago"
t="Depois de pagar, esta reserva j\xe1 n\xe3o pode ser cancelada e o valor n\xe3o \xe9 devolvido. Se precisarem de mudar alguma coisa, falem na conversa."}else{s=h.a
if(s.e)if(x){u="O sinal j\xe1 \xe9 teu"
t="Passaram 48 h desde que o cliente pagou o sinal e ele deixou de estar cativo. A partir daqui, a reserva s\xf3 pode ser cancelada pelo organizador."}else{t=e>0&&a0?"O sinal ainda est\xe1 cativo (at\xe9 "+C.dge(d)+"). Se cancelares, o cliente recebe os "+A.aK(e,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
u="O cliente recebe tudo de volta"}else if(v){u="Perdes o sinal de "+A.aK(e,!0)
t="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+h.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(e>0&&a0){t="Pagaste o sinal h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.dge(d)+", recebes o sinal todo de volta."
u="O sinal ainda \xe9 devolvido"}else{t="Se cancelares, "+s.f+" \xe9 avisado e a reserva fica sem efeito."
u="Ainda n\xe3o pagaste nada"}}r=!w||v?B.fw:B.ev
if(x)q="Se n\xe3o conseguires mesmo fazer o evento, fala com a equipa \xc0 Nossa!."
else{d=h.a
if(d.e)q="O cliente \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
else{d=e>0&&a1&&a0?"Depois dessa hora, o sinal deixa de ser devolvido. Esta a\xe7\xe3o n\xe3o pode ser desfeita.":d.f+" \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
q=d}}d=A.a([],y.L)
a0=e>0
if(a0){if(a2)s="Pago"
else s=h.a.e?"Sinal pago pelo cliente":"Sinal pago"
d.push(new A.W(s,A.aK(e,!0)))}if(h.a.e&&a0)d.push(new A.W("Devolvido ao cliente",A.aK(e,!0)))
s=h.a
if(!s.e){p=s.w
p=(p==null?0:p)>0}else p=!1
if(p){s=s.w
s.toString
d.push(new A.W("Resto ("+A.aK(s,!0)+")","J\xe1 n\xe3o pagas"))}s=A.aS(a4,g,y.w).w
p=h.a
o=y.p
p=A.K(A.a([A.a2(A.x(A.a([A.h(p.c,g,g,g,g,B.b6,g,g),B.aN,A.h(p.d,g,g,g,g,B.L,g,g)],o),B.G,B.h,B.k),1),B.af,B.a7],o),B.u,B.h,B.k,0,g)
n=A.a([A.oe(A.K(A.a([A.y(g,g,B.r,g,g,new A.R(A.I_(r),g,g,g,g,g,B.aq),g,8,B.e9,g,g,g,8),B.af,A.a2(A.x(A.a([A.h(u,g,g,g,g,B.a6,g,g),B.aN,A.h(t,g,g,g,g,B.bS,g,g)],o),B.G,B.h,B.k),1)],o),B.G,B.h,B.k,0,g),B.t,B.eT,16,r)],o)
m=h.a
if(m.e)m=m.y!=null||m.z!=null
else m=!1
if(m){m=A.a5(22)
l=A.a([],o)
if(h.a.y!=null)l.push(new C.ado("Propor outro dia","O sinal fica para o dia novo",new C.bOb(h,a4),g))
k=h.a
if(k.y!=null&&k.z!=null)l.push(B.lC)
if(h.a.z!=null)l.push(new C.ado("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bOc(h,a4),g))
B.e.n(n,A.a([B.a_,D.cea,B.M,A.y(g,A.x(l,B.u,B.h,B.k),B.r,g,g,new A.R(B.an,g,g,m,g,g,B.z),g,g,g,B.cM,g,g,g)],o))}if(d.length!==0&&w){m=A.a5(22)
l=A.a([],o)
for(j=0;k=d.length,j<k;++j){k=j===k-1?g:B.h0
i=d[j]
l.push(A.y(g,A.K(A.a([new A.bI(1,B.as,A.h(i.a,g,g,g,g,B.L,g,g),g),A.h(i.b,g,g,g,g,B.bC,g,g)],o),B.u,B.h,B.k,0,g),B.r,g,g,new A.R(g,g,k,g,g,g,B.z),g,48,g,g,g,g,g))}d=A.a([B.a_,D.cdv,B.M,A.y(g,A.x(l,B.u,B.h,B.k),B.r,g,g,new A.R(B.an,g,g,m,g,g,B.z),g,g,g,B.cM,g,g,g)],o)
if(!h.a.e&&a0&&a3)B.e.n(d,A.a([B.M,A.K(A.a([D.aA9,A.h(A.aK(v?0:e,!0),g,g,g,g,B.cd,g,g)],o),B.el,B.h,B.k,0,B.aK)],o))
B.e.n(n,d)}if(w){d=h.a
a0=d.e
a3=A.h(a0?"PORQU\xca":"PORQU\xca (SE QUISERES)",g,g,g,g,B.aH,g,g)
w=A.a5(26)
m=A.aV(B.y,1.5)
B.e.n(n,A.a([B.a_,a3,B.M,A.y(B.bk,A.cr(g,B.aa,!1,g,!0,B.x,g,A.cv(),h.d,g,g,g,g,g,2,A.iX(g,B.aR,g,g,g,g,g,g,!0,B.aR,g,g,g,g,g,g,!1,g,g,g,g,B.aR,g,g,g,g,g,g,g,g,B.l6,a0?"Diz ao cliente porque cancelas":"Diz a "+d.f+" o que mudou",g,g,g,g,!0,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g),B.a1,!0,g,!0,g,!1,g,B.aC,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,B.al,g,g,g,g,g,g,g,g,g,g,g,B.ee,!0,B.ay,g,B.b4,g,g,g,g),B.r,g,g,new A.R(B.t,g,m,w,g,g,B.z),g,52,g,B.fe,g,g,g)],o))}n.push(B.a_)
n.push(A.h(q,g,g,g,g,B.bS,g,g))
d=A.dW(A.x(n,B.E,B.h,B.k),B.x,g,B.dY,g,B.av)
if(x)a0="Falar com a equipa"
else a0=v?"Cancelar e perder o sinal":"Cancelar reserva"
a0=A.a2(new C.agA(a0,!0,x?new C.bOd(h,a4):new C.bOe(h,a4),g),1)
a3=x?"OK":"Manter reserva"
return A.bG(!0,new A.Q(new A.a0(0,0,0,s.f.d),A.x(A.a([new A.Q(H.kE,p,g),new A.d4(1,B.b5,d,g),new A.Q(G.nE,A.K(A.a([a0,B.ab,A.a2(new C.agA(a3,!1,new C.bOf(a4),g),1)],o),B.u,B.h,B.k,0,g),g)],o),B.E,B.h,B.J),g),g,B.Z,!1)}}
C.ado.prototype={
t(d){var x=null,w=y.p
return A.f9(!1,x,!0,new A.dZ(E.Ba,A.K(A.a([A.a2(A.x(A.a([A.h(this.c,x,x,x,x,B.a6,x,x),A.h(this.d,x,x,x,x,B.L,x,x)],w),B.G,B.h,B.J),1),B.vC],w),B.u,B.h,B.k,0,x),x),x,!0,x,x,x,x,x,x,x,x,this.e,x,x,x,x,x,x,x)}}
C.agA.prototype={
t(d){var x,w=null,v=this.e,u=this.c
if(this.d){x=A.h9(w,w,B.t,w,w,w,w,w,w,B.y,w,w,B.i9,w,B.ad,B.bj,w,w,B.da,w)
x=new A.am(A.hu(A.h(u,2,w,w,w,w,B.a3,w),v,x),w)
v=x}else{x=A.cc(B.a4,w,w,B.t,w,B.i9,B.ad,w,w,B.da)
x=new A.am(A.bF(A.h(u,2,w,w,w,w,B.a3,w),v,x),w)
v=x}return A.aF(v,52,w)}}
var z=a.updateTypes([])
C.bOb.prototype={
$0(){A.ap(this.b,!1).bA()
this.a.a.y.$0()},
$S:0}
C.bOc.prototype={
$0(){A.ap(this.b,!1).bA()
this.a.a.z.$0()},
$S:0}
C.bOd.prototype={
$0(){A.ap(this.b,!1).bA()
this.a.a.x.$0()},
$S:0}
C.bOe.prototype={
$0(){return A.ap(this.b,!1).ap(B.f.B(this.a.d.a.a))},
$S:0}
C.bOf.prototype={
$0(){return A.ap(this.a,!1).bA()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.N,[C.axF,C.a17])
w(C.BZ,A.H)
w(C.aEy,A.a_)
x(A.bR,[C.bOb,C.bOc,C.bOd,C.bOe,C.bOf])
x(A.G,[C.ado,C.agA])})()
A.bE(b.typeUniverse,JSON.parse('{"BZ":{"H":[],"e":[],"f":[]},"aEy":{"a_":["BZ"]},"ado":{"G":[],"e":[],"f":[]},"agA":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("a17"),L:x("r<+(c,c)>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dU"),N:x("axF"),R:x("c"),z:x("@"),g:x("t<@>?"),Y:x("a4<@,@>?")}})();(function constants(){D.cel=new A.E("Recebes de volta",null,B.L,null,null,null,null,null,null,null)
D.aA9=new A.bI(1,B.as,D.cel,null)
D.cdv=new A.E("AS CONTAS",null,B.aH,null,null,null,null,null,null,null)
D.cea=new A.E("O QUE PODES FAZER",null,B.aH,null,null,null,null,null,null,null)})()};
(a=>{a["jA1GPbvm4jn4RX/E+KivEK+0woI="]=a.current})($__dart_deferred_initializers__);