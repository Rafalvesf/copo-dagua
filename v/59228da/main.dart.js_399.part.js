((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,G,H,C={
aVw(d){return C.dKl(d)},
dKl(a3){var x=0,w=A.n(y.N),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$aVw=A.j(function(a4,a5){if(a4===1){t.push(a5)
x=u}for(;;)switch(x){case 0:d=30
a0=48
u=4
j=$.P().b
j===$&&A.b()
x=7
return A.d(j.R("platform_settings").ct(0).V("id",1).e7(0),$async$aVw)
case 7:s=a5
j=A.aE(J.i(s,"cancellation_penalty_days"))
i=j==null?null:B.k.F(j)
d=i==null?30:i
j=A.aE(J.i(s,"deposit_refund_window_hours"))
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
return A.d(j.R("bookings").al(0,"proposals(deposit_refundable), payments(type, status, paid_at, updated_at)").V("id",a3).c8(),$async$aVw)
case 12:o=a5
j=o
n=j==null?null:J.i(j,"proposals")
if(y.j.b(n))f=J.dF(n)?null:J.fJ(n)
else f=n
m=f
j=y.Y.a(m)
j=A.dU(j==null?null:J.i(j,"deposit_refundable"))
r=j!==!1
j=o
j=j==null?null:J.i(j,"payments")
y.g.a(j)
j=J.an(j==null?B.ah:j)
while(j.q()){l=j.gD(j)
if(!J.o(J.i(l,"status"),"paid"))continue
if(J.o(J.i(l,"type"),"deposit")){e=J.i(l,"paid_at")
if(e==null)e=J.i(l,"updated_at")
k=A.cU(A.Y(e==null?"":e))
if(k!=null)q=k}else p=!0}u=2
x=11
break
case 9:u=8
a2=t.pop()
x=11
break
case 8:x=2
break
case 11:v=new C.axB(q,a0)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aVw,w)},
axB:function axB(d,e){this.b=d
this.e=e},
a_z(d,e){return C.dLN(d,e)},
dLN(d,e){var x=0,w=A.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$a_z=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
q=$.P()
p=q.b
p===$&&A.b()
o=y.R
n=y.z
x=7
return A.d(p.aE("booking_cancel_state",A.S(["p_booking_id",d],o,n),n),$async$a_z)
case 7:s=g
r=!1
u=9
h=J
x=12
return A.d(q.b.aE("booking_cancel_locked",A.S(["p_booking_id",d],o,n),n),$async$a_z)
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
case 11:if(y.f.b(s)){q=A.aE(J.i(s,"paid"))
if(q==null)q=0
p=J.i(s,"held_until")
p=A.cU(A.p(p==null?"":p))
p=p==null?null:p.dH()
o=r
v=new C.a15(q,p,o)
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
return A.d(C.aVw(d),$async$a_z)
case 13:l=g
k=l.b
q=k==null
if(q)p=0
else p=e==null?0:e
v=new C.a15(p,q?null:k.dH().e8(A.ea(0,l.e,0,0,0,0).a),!1)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$a_z,w)},
dfP(d){return F.WI[A.ek(d)-1]+" "+A.av(d)+" "+B.be[A.ao(d)-1]+" \xe0s "+B.f.aO(B.j.k(A.hZ(d)),2,"0")+":"+B.f.aO(B.j.k(A.hN(d)),2,"0")},
dbX(d,e,f,g,h,i,j,k,l){return new C.BX(k,j,g,l,i,h,f,e,d,null)},
a15:function a15(d,e,f){this.a=d
this.b=e
this.c=f},
BX:function BX(d,e,f,g,h,i,j,k,l,m){var _=this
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
aEu:function aEu(d){this.d=d
this.c=this.a=null},
bO4:function bO4(d,e){this.a=d
this.b=e},
bO5:function bO5(d,e){this.a=d
this.b=e},
bO6:function bO6(d,e){this.a=d
this.b=e},
bO7:function bO7(d,e){this.a=d
this.b=e},
bO8:function bO8(d){this.a=d},
adn:function adn(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agy:function agy(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},D
J=c[1]
A=c[0]
B=c[2]
E=c[238]
F=c[414]
G=c[223]
H=c[211]
C=a.updateHolder(c[75],C)
D=c[413]
C.axB.prototype={}
C.a15.prototype={}
C.BX.prototype={
P(){return new C.aEu(new A.aH(B.ap,$.ab()))}}
C.aEu.prototype={
m(){var x=this.d
x.a_$=$.ab()
x.X$=0
this.a7()},
t(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a.r,e=f.a,d=f.b,a0=d!=null,a1=!a0||new A.aa(Date.now(),0,!1).fg(d),a2=f.c,a3=!a2
if(a3)x=h.a.e&&!a1
else x=!0
w=!x
v=w&&!h.a.e&&!a1&&e>0
if(a2){u="J\xe1 est\xe1 pago"
t="Depois de pagar, esta reserva j\xe1 n\xe3o pode ser cancelada e o valor n\xe3o \xe9 devolvido. Se precisarem de mudar alguma coisa, falem na conversa."}else{s=h.a
if(s.e)if(x){u="O sinal j\xe1 \xe9 teu"
t="Passaram 48 h desde que o cliente pagou o sinal e ele deixou de estar cativo. A partir daqui, a reserva s\xf3 pode ser cancelada pelo organizador."}else{t=e>0&&a0?"O sinal ainda est\xe1 cativo (at\xe9 "+C.dfP(d)+"). Se cancelares, o cliente recebe os "+A.aL(e,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
u="O cliente recebe tudo de volta"}else if(v){u="Perdes o sinal de "+A.aL(e,!0)
t="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+h.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(e>0&&a0){t="Pagaste o sinal h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.dfP(d)+", recebes o sinal todo de volta."
u="O sinal ainda \xe9 devolvido"}else{t="Se cancelares, "+s.f+" \xe9 avisado e a reserva fica sem efeito."
u="Ainda n\xe3o pagaste nada"}}r=!w||v?B.fa:B.et
if(x)q="Se n\xe3o conseguires mesmo fazer o evento, fala com a equipa \xc0 Nossa!."
else{d=h.a
if(d.e)q="O cliente \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
else{d=e>0&&a1&&a0?"Depois dessa hora, o sinal deixa de ser devolvido. Esta a\xe7\xe3o n\xe3o pode ser desfeita.":d.f+" \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
q=d}}d=A.a([],y.L)
a0=e>0
if(a0){if(a2)s="Pago"
else s=h.a.e?"Sinal pago pelo cliente":"Sinal pago"
d.push(new A.W(s,A.aL(e,!0)))}if(h.a.e&&a0)d.push(new A.W("Devolvido ao cliente",A.aL(e,!0)))
s=h.a
if(!s.e){p=s.w
p=(p==null?0:p)>0}else p=!1
if(p){s=s.w
s.toString
d.push(new A.W("Resto ("+A.aL(s,!0)+")","J\xe1 n\xe3o pagas"))}s=A.aS(a4,g,y.w).w
p=h.a
o=y.p
p=A.L(A.a([A.a3(A.x(A.a([A.h(p.c,g,g,g,g,B.b6,g,g),B.aQ,A.h(p.d,g,g,g,g,B.L,g,g)],o),B.G,B.h,B.l),1),B.ag,B.a7],o),B.u,B.h,B.l,0,g)
n=A.a([A.od(A.L(A.a([A.y(g,g,B.r,g,g,new A.R(A.HW(r),g,g,g,g,g,B.aq),g,8,B.e7,g,g,g,8),B.ag,A.a3(A.x(A.a([A.h(u,g,g,g,g,B.a6,g,g),B.aQ,A.h(t,g,g,g,g,B.bS,g,g)],o),B.G,B.h,B.l),1)],o),B.G,B.h,B.l,0,g),B.t,B.eS,16,r)],o)
m=h.a
if(m.e)m=m.y!=null||m.z!=null
else m=!1
if(m){m=A.a5(22)
l=A.a([],o)
if(h.a.y!=null)l.push(new C.adn("Propor outro dia","O sinal fica para o dia novo",new C.bO4(h,a4),g))
k=h.a
if(k.y!=null&&k.z!=null)l.push(B.lz)
if(h.a.z!=null)l.push(new C.adn("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bO5(h,a4),g))
B.e.n(n,A.a([B.a0,D.cdR,B.M,A.y(g,A.x(l,B.u,B.h,B.l),B.r,g,g,new A.R(B.ao,g,g,m,g,g,B.z),g,g,g,B.cM,g,g,g)],o))}if(d.length!==0&&w){m=A.a5(22)
l=A.a([],o)
for(j=0;k=d.length,j<k;++j){k=j===k-1?g:B.fY
i=d[j]
l.push(A.y(g,A.L(A.a([new A.bJ(1,B.as,A.h(i.a,g,g,g,g,B.L,g,g),g),A.h(i.b,g,g,g,g,B.bC,g,g)],o),B.u,B.h,B.l,0,g),B.r,g,g,new A.R(g,g,k,g,g,g,B.z),g,48,g,g,g,g,g))}d=A.a([B.a0,D.cdb,B.M,A.y(g,A.x(l,B.u,B.h,B.l),B.r,g,g,new A.R(B.ao,g,g,m,g,g,B.z),g,g,g,B.cM,g,g,g)],o)
if(!h.a.e&&a0&&a3)B.e.n(d,A.a([B.M,A.L(A.a([D.aA0,A.h(A.aL(v?0:e,!0),g,g,g,g,B.ce,g,g)],o),B.ei,B.h,B.l,0,B.aK)],o))
B.e.n(n,d)}if(w){d=h.a
a0=d.e
a3=A.h(a0?"PORQU\xca":"PORQU\xca (SE QUISERES)",g,g,g,g,B.aH,g,g)
w=A.a5(26)
m=A.aV(B.y,1.5)
B.e.n(n,A.a([B.a0,a3,B.M,A.y(B.bl,A.cs(g,B.aa,!1,g,!0,B.x,g,A.cv(),h.d,g,g,g,g,g,2,A.iX(g,B.aR,g,g,g,g,g,g,!0,B.aR,g,g,g,g,g,g,!1,g,g,g,g,B.aR,g,g,g,g,g,g,g,g,B.l3,a0?"Diz ao cliente porque cancelas":"Diz a "+d.f+" o que mudou",g,g,g,g,!0,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g),B.a1,!0,g,!0,g,!1,g,B.aD,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,B.al,g,g,g,g,g,g,g,g,g,g,g,B.eb,!0,B.ay,g,B.b3,g,g,g,g),B.r,g,g,new A.R(B.t,g,m,w,g,g,B.z),g,52,g,B.ff,g,g,g)],o))}n.push(B.a0)
n.push(A.h(q,g,g,g,g,B.bS,g,g))
d=A.dW(A.x(n,B.E,B.h,B.l),B.x,g,B.dY,g,B.au)
if(x)a0="Falar com a equipa"
else a0=v?"Cancelar e perder o sinal":"Cancelar reserva"
a0=A.a3(new C.agy(a0,!0,x?new C.bO6(h,a4):new C.bO7(h,a4),g),1)
a3=x?"OK":"Manter reserva"
return A.bF(!0,new A.Q(new A.a1(0,0,0,s.f.d),A.x(A.a([new A.Q(H.kD,p,g),new A.d6(1,B.b5,d,g),new A.Q(G.nz,A.L(A.a([a0,B.ac,A.a3(new C.agy(a3,!1,new C.bO8(a4),g),1)],o),B.u,B.h,B.l,0,g),g)],o),B.E,B.h,B.J),g),g,B.Z,!1)}}
C.adn.prototype={
t(d){var x=null,w=y.p
return A.f8(!1,x,!0,new A.dZ(E.Ba,A.L(A.a([A.a3(A.x(A.a([A.h(this.c,x,x,x,x,B.a6,x,x),A.h(this.d,x,x,x,x,B.L,x,x)],w),B.G,B.h,B.J),1),B.vC],w),B.u,B.h,B.l,0,x),x),x,!0,x,x,x,x,x,x,x,x,this.e,x,x,x,x,x,x,x)}}
C.agy.prototype={
t(d){var x,w=null,v=this.e,u=this.c
if(this.d){x=A.fY(w,w,B.t,w,w,w,w,w,w,B.y,w,w,B.ia,w,B.ab,B.bj,w,w,B.db,w)
x=new A.am(A.hu(A.h(u,2,w,w,w,w,B.a3,w),v,x),w)
v=x}else{x=A.cc(B.a4,w,w,B.t,w,B.ia,B.ab,w,w,B.db)
x=new A.am(A.bE(A.h(u,2,w,w,w,w,B.a3,w),v,x),w)
v=x}return A.aG(v,52,w)}}
var z=a.updateTypes([])
C.bO4.prototype={
$0(){A.ap(this.b,!1).bz()
this.a.a.y.$0()},
$S:0}
C.bO5.prototype={
$0(){A.ap(this.b,!1).bz()
this.a.a.z.$0()},
$S:0}
C.bO6.prototype={
$0(){A.ap(this.b,!1).bz()
this.a.a.x.$0()},
$S:0}
C.bO7.prototype={
$0(){return A.ap(this.b,!1).ao(B.f.B(this.a.d.a.a))},
$S:0}
C.bO8.prototype={
$0(){return A.ap(this.a,!1).bz()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.N,[C.axB,C.a15])
w(C.BX,A.H)
w(C.aEu,A.a_)
x(A.bQ,[C.bO4,C.bO5,C.bO6,C.bO7,C.bO8])
x(A.G,[C.adn,C.agy])})()
A.bD(b.typeUniverse,JSON.parse('{"BX":{"H":[],"e":[],"f":[]},"aEu":{"a_":["BX"]},"adn":{"G":[],"e":[],"f":[]},"agy":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("a15"),L:x("r<+(c,c)>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dT"),N:x("axB"),R:x("c"),z:x("@"),g:x("t<@>?"),Y:x("a4<@,@>?")}})();(function constants(){D.ce1=new A.E("Recebes de volta",null,B.L,null,null,null,null,null,null,null)
D.aA0=new A.bJ(1,B.as,D.ce1,null)
D.cdb=new A.E("AS CONTAS",null,B.aH,null,null,null,null,null,null,null)
D.cdR=new A.E("O QUE PODES FAZER",null,B.aH,null,null,null,null,null,null,null)})()};
(a=>{a["K6aXP1CZA7rPUtD+OmkgeYi5y40="]=a.current})($__dart_deferred_initializers__);