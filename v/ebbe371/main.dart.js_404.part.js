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
t(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.a.r,h=i.a,g=i.b,f=g!=null,e=!f||new A.ab(Date.now(),0,!1).fg(g),d=i.c,a0=!d,a1=!a0||k.a.e,a2=!a1,a3=a2&&!k.a.e&&!e&&h>0
if(d){x="J\xe1 est\xe1 pago"
w="Passaram 48 h desde o pagamento: esta reserva j\xe1 n\xe3o pode ser cancelada e o valor n\xe3o \xe9 devolvido. Se precisarem de mudar alguma coisa, falem na conversa."}else{v=k.a
if(v.e)if(a1){x="J\xe1 n\xe3o podes cancelar"
w="Depois de aceitares, a reserva s\xf3 pode ser cancelada pelo organizador. Podes propor outro dia ou pedir uma altera\xe7\xe3o."}else{w=h>0&&f?"O sinal ainda est\xe1 cativo (at\xe9 "+C.dge(g)+"). Se cancelares, o cliente recebe os "+A.aJ(h,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
x="O cliente recebe tudo de volta"}else if(a3){x="Perdes o sinal de "+A.aJ(h,!0)
w="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+k.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(h>0&&f){w="Pagaste h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.dge(g)+", recebes os "+A.aJ(h,!0)+" de volta."
x="Ainda recebes tudo de volta"}else{w="Se cancelares, "+v.f+" \xe9 avisado e a reserva fica sem efeito."
x="Ainda n\xe3o pagaste nada"}}u=!a2||a3?B.fw:B.ev
if(a1)t="Se n\xe3o conseguires mesmo fazer o evento, fala com a equipa \xc0 Nossa!."
else{g=k.a
if(g.e)t="O cliente \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
else{g=h>0&&e&&f?"Depois dessa hora, o sinal deixa de ser devolvido. Esta a\xe7\xe3o n\xe3o pode ser desfeita.":g.f+" \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
t=g}}g=A.a([],y.L)
f=h>0
if(f){if(d)v="Pago"
else v=k.a.e?"Sinal pago pelo cliente":"Sinal pago"
g.push(new A.W(v,A.aJ(h,!0)))}if(k.a.e&&f)g.push(new A.W("Devolvido ao cliente",A.aJ(h,!0)))
v=k.a
if(!v.e){s=v.w
s=(s==null?0:s)>0}else s=!1
if(s){v=v.w
v.toString
g.push(new A.W("Resto ("+A.aJ(v,!0)+")","J\xe1 n\xe3o pagas"))}v=A.aS(a4,j,y.w).w
s=k.a
r=y.p
s=A.K(A.a([A.a2(A.x(A.a([A.h(s.c,j,j,j,j,B.b6,j,j),B.aN,A.h(s.d,j,j,j,j,B.L,j,j)],r),B.G,B.h,B.k),1),B.af,B.a7],r),B.u,B.h,B.k,0,j)
q=A.a([A.oe(A.K(A.a([A.y(j,j,B.r,j,j,new A.R(A.I_(u),j,j,j,j,j,B.aq),j,8,B.e9,j,j,j,8),B.af,A.a2(A.x(A.a([A.h(x,j,j,j,j,B.a6,j,j),B.aN,A.h(w,j,j,j,j,B.bS,j,j)],r),B.G,B.h,B.k),1)],r),B.G,B.h,B.k,0,j),B.t,B.eT,16,u)],r)
p=k.a
if(p.e)p=p.y!=null||p.z!=null
else p=!1
if(p){p=A.a5(22)
o=A.a([],r)
if(k.a.y!=null)o.push(new C.ado("Propor outro dia","O sinal fica para o dia novo",new C.bOb(k,a4),j))
n=k.a
if(n.y!=null&&n.z!=null)o.push(B.lC)
if(k.a.z!=null)o.push(new C.ado("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bOc(k,a4),j))
B.e.n(q,A.a([B.a_,D.cea,B.M,A.y(j,A.x(o,B.u,B.h,B.k),B.r,j,j,new A.R(B.an,j,j,p,j,j,B.z),j,j,j,B.cM,j,j,j)],r))}if(g.length!==0&&a2){p=A.a5(22)
o=A.a([],r)
for(m=0;n=g.length,m<n;++m){n=m===n-1?j:B.h0
l=g[m]
o.push(A.y(j,A.K(A.a([new A.bI(1,B.as,A.h(l.a,j,j,j,j,B.L,j,j),j),A.h(l.b,j,j,j,j,B.bC,j,j)],r),B.u,B.h,B.k,0,j),B.r,j,j,new A.R(j,j,n,j,j,j,B.z),j,48,j,j,j,j,j))}g=A.a([B.a_,D.cdv,B.M,A.y(j,A.x(o,B.u,B.h,B.k),B.r,j,j,new A.R(B.an,j,j,p,j,j,B.z),j,j,j,B.cM,j,j,j)],r)
if(!k.a.e&&f&&a0)B.e.n(g,A.a([B.M,A.K(A.a([D.aA9,A.h(A.aJ(a3?0:h,!0),j,j,j,j,B.cd,j,j)],r),B.el,B.h,B.k,0,B.aK)],r))
B.e.n(q,g)}if(a2){g=k.a
f=g.e
a0=A.h(f?"PORQU\xca":"PORQU\xca (SE QUISERES)",j,j,j,j,B.aH,j,j)
a2=A.a5(26)
p=A.aV(B.y,1.5)
B.e.n(q,A.a([B.a_,a0,B.M,A.y(B.bk,A.cr(j,B.aa,!1,j,!0,B.x,j,A.cv(),k.d,j,j,j,j,j,2,A.iX(j,B.aR,j,j,j,j,j,j,!0,B.aR,j,j,j,j,j,j,!1,j,j,j,j,B.aR,j,j,j,j,j,j,j,j,B.l6,f?"Diz ao cliente porque cancelas":"Diz a "+g.f+" o que mudou",j,j,j,j,!0,j,j,j,j,!0,!0,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j),B.a1,!0,j,!0,j,!1,j,B.aC,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,B.al,j,j,j,j,j,j,j,j,j,j,j,B.ee,!0,B.ay,j,B.b4,j,j,j,j),B.r,j,j,new A.R(B.t,j,p,a2,j,j,B.z),j,52,j,B.fe,j,j,j)],r))}q.push(B.a_)
q.push(A.h(t,j,j,j,j,B.bS,j,j))
g=A.dW(A.x(q,B.E,B.h,B.k),B.x,j,B.dY,j,B.av)
if(a1)f="Falar com a equipa"
else f=a3?"Cancelar e perder o sinal":"Cancelar reserva"
f=A.a2(new C.agA(f,!0,a1?new C.bOd(k,a4):new C.bOe(k,a4),j),1)
a0=a1?"OK":"Manter reserva"
return A.bG(!0,new A.Q(new A.a0(0,0,0,v.f.d),A.x(A.a([new A.Q(H.kE,s,j),new A.d4(1,B.b5,g,j),new A.Q(G.nE,A.K(A.a([f,B.ab,A.a2(new C.agA(a0,!1,new C.bOf(a4),j),1)],r),B.u,B.h,B.k,0,j),j)],r),B.E,B.h,B.J),j),j,B.Z,!1)}}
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
(a=>{a["sWGHqjSdr6rliSjcWtN21gynbC4="]=a.current})($__dart_deferred_initializers__);