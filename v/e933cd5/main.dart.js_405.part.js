((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,G,H,C={
aVF(d){return C.dL6(d)},
dL6(a3){var x=0,w=A.n(y.N),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$aVF=A.j(function(a4,a5){if(a4===1){t.push(a5)
x=u}for(;;)switch(x){case 0:d=30
a0=48
u=4
j=$.O().b
j===$&&A.b()
x=7
return A.d(j.R("platform_settings").cu(0).V("id",1).e8(0),$async$aVF)
case 7:s=a5
j=A.aC(J.i(s,"cancellation_penalty_days"))
i=j==null?null:B.l.G(j)
d=i==null?30:i
j=A.aC(J.i(s,"deposit_refund_window_hours"))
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
j=$.O().b
j===$&&A.b()
x=12
return A.d(j.R("bookings").aj(0,"proposals(deposit_refundable), payments(type, status, paid_at, updated_at)").V("id",a3).c8(),$async$aVF)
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
j=J.am(j==null?B.ai:j)
while(j.q()){l=j.gD(j)
if(!J.o(J.i(l,"status"),"paid"))continue
if(J.o(J.i(l,"type"),"deposit")){e=J.i(l,"paid_at")
if(e==null)e=J.i(l,"updated_at")
k=A.cR(A.X(e==null?"":e))
if(k!=null)q=k}else p=!0}u=2
x=11
break
case 9:u=8
a2=t.pop()
x=11
break
case 8:x=2
break
case 11:v=new C.axH(q,a0)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aVF,w)},
axH:function axH(d,e){this.b=d
this.e=e},
a_A(d,e){return C.dMy(d,e)},
dMy(d,e){var x=0,w=A.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$a_A=A.j(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:u=4
q=$.O()
p=q.b
p===$&&A.b()
o=y.R
n=y.z
x=7
return A.d(p.aE("booking_cancel_state",A.S(["p_booking_id",d],o,n),n),$async$a_A)
case 7:s=a1
r=!1
u=9
f=J
x=12
return A.d(q.b.aE("booking_cancel_locked",A.S(["p_booking_id",d],o,n),n),$async$a_A)
case 12:r=f.o(a1,!0)
u=4
x=11
break
case 9:u=8
h=t.pop()
x=11
break
case 8:x=4
break
case 11:if(y.f.b(s)){q=A.aC(J.i(s,"paid"))
if(q==null)q=0
p=J.i(s,"held_until")
p=A.cR(A.p(p==null?"":p))
p=p==null?null:p.d6()
o=r
n=J.o(J.i(s,"partial"),!0)
l=A.aC(J.i(s,"partner_keep_pct"))
if(l==null)l=0
k=J.o(J.i(s,"free_refund"),!0)
v=new C.a16(q,p,o,n,l,k)
x=1
break}u=2
x=6
break
case 4:u=3
g=t.pop()
x=6
break
case 3:x=2
break
case 6:x=13
return A.d(C.aVF(d),$async$a_A)
case 13:j=a1
i=j.b
q=i==null
if(q)p=0
else p=e==null?0:e
v=new C.a16(p,q?null:i.d6().dB(A.ea(0,j.e,0,0,0,0).a),!1,!1,0,!1)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$a_A,w)},
dgw(d){return F.WM[A.ec(d)-1]+" "+A.av(d)+" "+B.b9[A.ao(d)-1]+" \xe0s "+B.f.aP(B.j.k(A.hZ(d)),2,"0")+":"+B.f.aP(B.j.k(A.hN(d)),2,"0")},
dcE(d,e,f,g,h,i,j,k,l){return new C.C1(k,j,g,l,i,h,f,e,d,null)},
a16:function a16(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
C1:function C1(d,e,f,g,h,i,j,k,l,m){var _=this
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
aEA:function aEA(d){this.d=d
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
adn:function adn(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agz:function agz(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},D
J=c[1]
A=c[0]
B=c[2]
E=c[240]
F=c[416]
G=c[226]
H=c[214]
C=a.updateHolder(c[76],C)
D=c[415]
C.axH.prototype={}
C.a16.prototype={}
C.C1.prototype={
P(){return new C.aEA(new A.aJ(B.aq,$.ab()))}}
C.aEA.prototype={
m(){var x=this.d
x.a0$=$.ab()
x.X$=0
this.a7()},
t(a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.a.r,f=g.a,e=g.b,d=e!=null,a0=!d||new A.aa(Date.now(),0,!1).f4(e),a1=g.c,a2=!a1,a3=!a2||i.a.e,a4=!i.a.e,a5=a4&&g.d&&f>0,a6=a4&&g.f&&!a0&&f>0,a7=!a3,a8=a7&&a4&&!a0&&f>0&&!a5&&!a6
a4=g.e
if(a4===B.l.hk(a4))x=B.l.a9(a4,0)
else{w=B.l.a9(a4,1)
x=A.aY(w,".",",")}v=a5?B.l.aK(f*a4)/100:0
if(a5)u=f-v
else u=a8?0:f
if(a1){t="J\xe1 est\xe1 pago"
s="Passaram 48 h desde o pagamento: esta reserva j\xe1 n\xe3o pode ser cancelada e o valor n\xe3o \xe9 devolvido. Se precisarem de mudar alguma coisa, falem na conversa."}else{a4=i.a
if(a4.e)if(a3){t="J\xe1 n\xe3o podes cancelar"
s="Depois de aceitares, a reserva s\xf3 pode ser cancelada pelo organizador. Podes propor outro dia ou pedir uma altera\xe7\xe3o."}else{s=f>0&&d?"O sinal ainda est\xe1 cativo (at\xe9 "+C.dgw(e)+"). Se cancelares, o cliente recebe os "+A.aH(f,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
t="O cliente recebe tudo de volta"}else if(a5){t="Recebes "+A.aH(u,!0)+" de volta"
s="Pagaste h\xe1 mais de 48 h. Podes cancelar, mas a taxa de servi\xe7o n\xe3o \xe9 devolvida e "+x+" % do valor fica para "+i.a.f+" pelo cancelamento."}else if(a6){s="Cancelas dentro do prazo de "+a4.f+": recebes os "+A.aH(f,!0)+" de volta. A taxa de servi\xe7o n\xe3o \xe9 devolvida."
t="Ainda recebes o valor de volta"}else if(a8){t="Perdes o sinal de "+A.aH(f,!0)
s="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+i.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(f>0&&d){s="Pagaste h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.dgw(e)+", recebes os "+A.aH(f,!0)+" de volta."
t="Ainda recebes tudo de volta"}else{s="Se cancelares, "+a4.f+" \xe9 avisado e a reserva fica sem efeito."
t="Ainda n\xe3o pagaste nada"}}r=!a7||a8?B.fw:B.ew
if(a3)q="Se n\xe3o conseguires mesmo fazer o evento, fala com a equipa \xc0 Nossa!."
else{e=i.a
if(e.e)q="O cliente \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
else{e=f>0&&a0&&d?"Depois dessa hora, o sinal deixa de ser devolvido. Esta a\xe7\xe3o n\xe3o pode ser desfeita.":e.f+" \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
q=e}}e=A.a([],y.L)
d=f>0
if(d){if(!a2||a5||a6)a4="Pago"
else a4=i.a.e?"Sinal pago pelo cliente":"Sinal pago"
e.push(new A.W(a4,A.aH(f,!0)))}if(a5)e.push(new A.W("Para "+i.a.f+" ("+x+" %)","\u2212"+A.aH(v,!0)))
if(i.a.e&&d)e.push(new A.W("Devolvido ao cliente",A.aH(f,!0)))
a4=i.a
if(!a4.e){w=a4.w
w=(w==null?0:w)>0}else w=!1
if(w){a4=a4.w
a4.toString
e.push(new A.W("Resto ("+A.aH(a4,!0)+")","J\xe1 n\xe3o pagas"))}a4=A.aS(a9,h,y.w).w
w=i.a
p=y.p
w=A.K(A.a([A.a2(A.x(A.a([A.h(w.c,h,h,h,h,B.b7,h,h),B.aN,A.h(w.d,h,h,h,h,B.L,h,h)],p),B.G,B.h,B.k),1),B.af,B.a7],p),B.u,B.h,B.k,0,h)
o=A.a([A.oe(A.K(A.a([A.y(h,h,B.r,h,h,new A.R(A.I0(r),h,h,h,h,h,B.ar),h,8,B.eb,h,h,h,8),B.af,A.a2(A.x(A.a([A.h(t,h,h,h,h,B.a6,h,h),B.aN,A.h(s,h,h,h,h,B.bS,h,h)],p),B.G,B.h,B.k),1)],p),B.G,B.h,B.k,0,h),B.t,B.eT,16,r)],p)
n=i.a
if(n.e)n=n.y!=null||n.z!=null
else n=!1
if(n){n=A.a5(22)
m=A.a([],p)
if(i.a.y!=null)m.push(new C.adn("Propor outro dia","O sinal fica para o dia novo",new C.bOb(i,a9),h))
l=i.a
if(l.y!=null&&l.z!=null)m.push(B.lD)
if(i.a.z!=null)m.push(new C.adn("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bOc(i,a9),h))
B.e.n(o,A.a([B.a_,D.cei,B.M,A.y(h,A.x(m,B.u,B.h,B.k),B.r,h,h,new A.R(B.an,h,h,n,h,h,B.z),h,h,h,B.cM,h,h,h)],p))}if(e.length!==0&&a7){n=A.a5(22)
m=A.a([],p)
for(k=0;l=e.length,k<l;++k){l=k===l-1?h:B.h0
j=e[k]
m.push(A.y(h,A.K(A.a([new A.bH(1,B.ap,A.h(j.a,h,h,h,h,B.L,h,h),h),A.h(j.b,h,h,h,h,B.bC,h,h)],p),B.u,B.h,B.k,0,h),B.r,h,h,new A.R(h,h,l,h,h,h,B.z),h,48,h,h,h,h,h))}e=A.a([B.a_,D.cdD,B.M,A.y(h,A.x(m,B.u,B.h,B.k),B.r,h,h,new A.R(B.an,h,h,n,h,h,B.z),h,h,h,B.cM,h,h,h)],p)
if(!i.a.e&&d&&a2)B.e.n(e,A.a([B.M,A.K(A.a([D.aAa,A.h(A.aH(u,!0),h,h,h,h,B.cd,h,h)],p),B.em,B.h,B.k,0,B.aK)],p))
B.e.n(o,e)}if(a7){e=i.a
d=e.e
a2=A.h(d?"PORQU\xca":"PORQU\xca (SE QUISERES)",h,h,h,h,B.aH,h,h)
a7=A.a5(26)
n=A.aV(B.y,1.5)
B.e.n(o,A.a([B.a_,a2,B.M,A.y(B.bk,A.cr(h,B.aa,!1,h,!0,B.x,h,A.cv(),i.d,h,h,h,h,h,2,A.iX(h,B.aR,h,h,h,h,h,h,!0,B.aR,h,h,h,h,h,h,!1,h,h,h,h,B.aR,h,h,h,h,h,h,h,h,B.l8,d?"Diz ao cliente porque cancelas":"Diz a "+e.f+" o que mudou",h,h,h,h,!0,h,h,h,h,!0,!0,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h),B.a1,!0,h,!0,h,!1,h,B.aC,h,h,h,h,h,h,h,h,1,h,h,!1,"\u2022",h,h,h,h,h,!1,h,h,!1,h,!0,h,B.al,h,h,h,h,h,h,h,h,h,h,h,B.eg,!0,B.ay,h,B.b4,h,h,h,h),B.r,h,h,new A.R(B.t,h,n,a7,h,h,B.z),h,52,h,B.fe,h,h,h)],p))}o.push(B.a_)
o.push(A.h(q,h,h,h,h,B.bS,h,h))
e=A.dX(A.x(o,B.E,B.h,B.k),B.x,h,B.dZ,h,B.av)
if(a3)d="Falar com a equipa"
else d=a8?"Cancelar e perder o sinal":"Cancelar reserva"
d=A.a2(new C.agz(d,!0,a3?new C.bOd(i,a9):new C.bOe(i,a9),h),1)
a2=a3?"OK":"Manter reserva"
return A.bG(!0,new A.Q(new A.a1(0,0,0,a4.f.d),A.x(A.a([new A.Q(H.kH,w,h),new A.d4(1,B.b5,e,h),new A.Q(G.nF,A.K(A.a([d,B.ab,A.a2(new C.agz(a2,!1,new C.bOf(a9),h),1)],p),B.u,B.h,B.k,0,h),h)],p),B.E,B.h,B.J),h),h,B.Z,!1)}}
C.adn.prototype={
t(d){var x=null,w=y.p
return A.f9(!1,x,!0,new A.dW(E.Be,A.K(A.a([A.a2(A.x(A.a([A.h(this.c,x,x,x,x,B.a6,x,x),A.h(this.d,x,x,x,x,B.L,x,x)],w),B.G,B.h,B.J),1),B.vF],w),B.u,B.h,B.k,0,x),x),x,!0,x,x,x,x,x,x,x,x,this.e,x,x,x,x,x,x,x)}}
C.agz.prototype={
t(d){var x,w=null,v=this.e,u=this.c
if(this.d){x=A.h9(w,w,B.t,w,w,w,w,w,w,B.y,w,w,B.i9,w,B.ad,B.bj,w,w,B.da,w)
x=new A.an(A.hu(A.h(u,2,w,w,w,w,B.a3,w),v,x),w)
v=x}else{x=A.cc(B.a4,w,w,B.t,w,B.i9,B.ad,w,w,B.da)
x=new A.an(A.bF(A.h(u,2,w,w,w,w,B.a3,w),v,x),w)
v=x}return A.aF(v,52,w)}}
var z=a.updateTypes([])
C.bOb.prototype={
$0(){A.ap(this.b,!1).bz()
this.a.a.y.$0()},
$S:0}
C.bOc.prototype={
$0(){A.ap(this.b,!1).bz()
this.a.a.z.$0()},
$S:0}
C.bOd.prototype={
$0(){A.ap(this.b,!1).bz()
this.a.a.x.$0()},
$S:0}
C.bOe.prototype={
$0(){return A.ap(this.b,!1).ap(B.f.B(this.a.d.a.a))},
$S:0}
C.bOf.prototype={
$0(){return A.ap(this.a,!1).bz()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.M,[C.axH,C.a16])
w(C.C1,A.H)
w(C.aEA,A.a_)
x(A.bQ,[C.bOb,C.bOc,C.bOd,C.bOe,C.bOf])
x(A.G,[C.adn,C.agz])})()
A.bE(b.typeUniverse,JSON.parse('{"C1":{"H":[],"e":[],"f":[]},"aEA":{"a_":["C1"]},"adn":{"G":[],"e":[],"f":[]},"agz":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("a16"),L:x("r<+(c,c)>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dU"),N:x("axH"),R:x("c"),z:x("@"),g:x("t<@>?"),Y:x("a4<@,@>?")}})();(function constants(){D.cet=new A.E("Recebes de volta",null,B.L,null,null,null,null,null,null,null)
D.aAa=new A.bH(1,B.ap,D.cet,null)
D.cdD=new A.E("AS CONTAS",null,B.aH,null,null,null,null,null,null,null)
D.cei=new A.E("O QUE PODES FAZER",null,B.aH,null,null,null,null,null,null,null)})()};
(a=>{a["dbLCj/U4g42OzCwgNViCEe+rV00="]=a.current})($__dart_deferred_initializers__);