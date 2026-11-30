((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,G,C={
aS1(d){return C.dzT(d)},
dzT(a3){var x=0,w=A.m(y.N),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$aS1=A.i(function(a4,a5){if(a4===1){t.push(a5)
x=u}for(;;)switch(x){case 0:d=30
a0=48
u=4
j=$.O().b
j===$&&A.b()
x=7
return A.d(j.S("platform_settings").co(0).W("id",1).e2(0),$async$aS1)
case 7:s=a5
j=A.aD(J.h(s,"cancellation_penalty_days"))
i=j==null?null:B.l.G(j)
d=i==null?30:i
j=A.aD(J.h(s,"deposit_refund_window_hours"))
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
return A.d(j.S("bookings").aj(0,"proposals(deposit_refundable), payments(type, status, paid_at, updated_at)").W("id",a3).c4(),$async$aS1)
case 12:o=a5
j=o
n=j==null?null:J.h(j,"proposals")
if(y.j.b(n))f=J.dD(n)?null:J.fE(n)
else f=n
m=f
j=y.Y.a(m)
j=A.dK(j==null?null:J.h(j,"deposit_refundable"))
r=j!==!1
j=o
j=j==null?null:J.h(j,"payments")
y.g.a(j)
j=J.an(j==null?B.ah:j)
while(j.t()){l=j.gD(j)
if(!J.n(J.h(l,"status"),"paid"))continue
if(J.n(J.h(l,"type"),"deposit")){e=J.h(l,"paid_at")
if(e==null)e=J.h(l,"updated_at")
k=A.cT(A.Z(e==null?"":e))
if(k!=null)q=k}else p=!0}u=2
x=11
break
case 9:u=8
a2=t.pop()
x=11
break
case 8:x=2
break
case 11:v=new C.auJ(q,a0)
x=1
break
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$aS1,w)},
auJ:function auJ(d,e){this.b=d
this.e=e},
YS(d,e){return C.dBj(d,e)},
dBj(d,e){var x=0,w=A.m(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$YS=A.i(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
q=$.O()
p=q.b
p===$&&A.b()
o=y.R
n=y.z
x=7
return A.d(p.aB("booking_cancel_state",A.T(["p_booking_id",d],o,n),n),$async$YS)
case 7:s=g
r=!1
u=9
h=J
x=12
return A.d(q.b.aB("booking_cancel_locked",A.T(["p_booking_id",d],o,n),n),$async$YS)
case 12:r=h.n(g,!0)
u=4
x=11
break
case 9:u=8
j=t.pop()
x=11
break
case 8:x=4
break
case 11:if(y.f.b(s)){q=A.aD(J.h(s,"paid"))
if(q==null)q=0
p=J.h(s,"held_until")
p=A.cT(A.p(p==null?"":p))
p=p==null?null:p.dB()
o=r
v=new C.a_q(q,p,o)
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
return A.d(C.aS1(d),$async$YS)
case 13:l=g
k=l.b
q=k==null
if(q)p=0
else p=e==null?0:e
v=new C.a_q(p,q?null:k.dB().ek(A.eO(0,l.e,0,0,0,0).a),!1)
x=1
break
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$YS,w)},
d73(d){return F.VZ[A.e4(d)-1]+" "+A.av(d)+" "+B.bd[A.am(d)-1]+" \xe0s "+B.f.aJ(B.j.j(A.hR(d)),2,"0")+":"+B.f.aJ(B.j.j(A.hB(d)),2,"0")},
d3g(d,e,f,g,h,i,j,k,l){return new C.Bd(k,j,g,l,i,h,f,e,d,null)},
a_q:function a_q(d,e,f){this.a=d
this.b=e
this.c=f},
Bd:function Bd(d,e,f,g,h,i,j,k,l,m){var _=this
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
aB7:function aB7(d){this.d=d
this.c=this.a=null},
bH7:function bH7(d,e){this.a=d
this.b=e},
bH8:function bH8(d,e){this.a=d
this.b=e},
bH9:function bH9(d,e){this.a=d
this.b=e},
bHa:function bHa(d,e){this.a=d
this.b=e},
bHb:function bHb(d){this.a=d},
abr:function abr(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeC:function aeC(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},D
J=c[1]
A=c[0]
B=c[2]
E=c[241]
F=c[417]
G=c[226]
C=a.updateHolder(c[75],C)
D=c[416]
C.auJ.prototype={}
C.a_q.prototype={}
C.Bd.prototype={
R(){return new C.aB7(new A.aG(B.ao,$.a8()))}}
C.aB7.prototype={
m(){var x=this.d
x.U$=$.a8()
x.Y$=0
this.a6()},
q(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a.r,e=f.a,d=f.b,a0=d!=null,a1=!a0||new A.aa(Date.now(),0,!1).fb(d),a2=f.c,a3=!a2
if(a3)x=h.a.e&&!a1
else x=!0
w=!x
v=w&&!h.a.e&&!a1&&e>0
if(a2){u="J\xe1 est\xe1 pago"
t="Depois de pagar, esta reserva j\xe1 n\xe3o pode ser cancelada e o valor n\xe3o \xe9 devolvido. Se precisarem de mudar alguma coisa, falem na conversa."}else{s=h.a
if(s.e)if(x){u="O sinal j\xe1 \xe9 teu"
t="Passaram 48 h desde que o cliente pagou o sinal e ele deixou de estar cativo. A partir daqui, a reserva s\xf3 pode ser cancelada pelo organizador."}else{t=e>0&&a0?"O sinal ainda est\xe1 cativo (at\xe9 "+C.d73(d)+"). Se cancelares, o cliente recebe os "+A.aJ(e,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
u="O cliente recebe tudo de volta"}else if(v){u="Perdes o sinal de "+A.aJ(e,!0)
t="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+h.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(e>0&&a0){t="Pagaste o sinal h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.d73(d)+", recebes o sinal todo de volta."
u="O sinal ainda \xe9 devolvido"}else{t="Se cancelares, "+s.f+" \xe9 avisado e a reserva fica sem efeito."
u="Ainda n\xe3o pagaste nada"}}r=!w||v?B.f4:B.eo
if(x)q="Se n\xe3o conseguires mesmo fazer o evento, fala com a equipa \xc0 Nossa!."
else{d=h.a
if(d.e)q="O cliente \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
else{d=e>0&&a1&&a0?"Depois dessa hora, o sinal deixa de ser devolvido. Esta a\xe7\xe3o n\xe3o pode ser desfeita.":d.f+" \xe9 avisado na conversa. Esta a\xe7\xe3o n\xe3o pode ser desfeita."
q=d}}d=A.a([],y.L)
a0=e>0
if(a0){if(a2)s="Pago"
else s=h.a.e?"Sinal pago pelo cliente":"Sinal pago"
d.push(new A.Y(s,A.aJ(e,!0)))}if(h.a.e&&a0)d.push(new A.Y("Devolvido ao cliente",A.aJ(e,!0)))
s=h.a
if(!s.e){p=s.w
p=(p==null?0:p)>0}else p=!1
if(p){s=s.w
s.toString
d.push(new A.Y("Resto ("+A.aJ(s,!0)+")","J\xe1 n\xe3o pagas"))}s=A.aO(a4,g,y.w).w
p=h.a
o=y.p
p=A.I(A.a([A.a1(A.v(A.a([A.f(p.c,g,g,g,g,B.b4,g,g),B.aR,A.f(p.d,g,g,g,g,B.L,g,g)],o),B.G,B.h,B.k),1),B.af,B.a9],o),B.u,B.h,B.k,0,g)
n=A.a([A.nI(A.I(A.a([A.x(g,g,B.r,g,g,new A.Q(A.GY(r),g,g,g,g,g,B.aq),g,8,B.e2,g,g,g,8),B.af,A.a1(A.v(A.a([A.f(u,g,g,g,g,B.a5,g,g),B.aR,A.f(t,g,g,g,g,B.bM,g,g)],o),B.G,B.h,B.k),1)],o),B.G,B.h,B.k,0,g),B.t,B.eN,16,r)],o)
m=h.a
if(m.e)m=m.y!=null||m.z!=null
else m=!1
if(m){m=A.a2(22)
l=A.a([],o)
if(h.a.y!=null)l.push(new C.abr("Propor outro dia","O sinal fica para o dia novo",new C.bH7(h,a4),g))
k=h.a
if(k.y!=null&&k.z!=null)l.push(B.lp)
if(h.a.z!=null)l.push(new C.abr("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bH8(h,a4),g))
B.e.p(n,A.a([B.a0,D.ccj,B.M,A.x(g,A.v(l,B.u,B.h,B.k),B.r,g,g,new A.Q(B.an,g,g,m,g,g,B.z),g,g,g,B.cI,g,g,g)],o))}if(d.length!==0&&w){m=A.a2(22)
l=A.a([],o)
for(j=0;k=d.length,j<k;++j){k=j===k-1?g:B.fP
i=d[j]
l.push(A.x(g,A.I(A.a([new A.bH(1,B.at,A.f(i.a,g,g,g,g,B.L,g,g),g),A.f(i.b,g,g,g,g,B.bz,g,g)],o),B.u,B.h,B.k,0,g),B.r,g,g,new A.Q(g,g,k,g,g,g,B.z),g,48,g,g,g,g,g))}d=A.a([B.a0,D.cbG,B.M,A.x(g,A.v(l,B.u,B.h,B.k),B.r,g,g,new A.Q(B.an,g,g,m,g,g,B.z),g,g,g,B.cI,g,g,g)],o)
if(!h.a.e&&a0&&a3)B.e.p(d,A.a([B.M,A.I(A.a([D.ayX,A.f(A.aJ(v?0:e,!0),g,g,g,g,B.cd,g,g)],o),B.er,B.h,B.k,0,B.aL)],o))
B.e.p(n,d)}if(w){d=h.a
a0=d.e
a3=A.f(a0?"PORQU\xca":"PORQU\xca (SE QUISERES)",g,g,g,g,B.aG,g,g)
w=A.a2(26)
m=A.aQ(B.x,1.5)
B.e.p(n,A.a([B.a0,a3,B.M,A.x(B.bk,A.cn(g,B.a8,!1,g,!0,B.y,g,A.cs(),h.d,g,g,g,g,g,2,A.iF(g,B.aO,g,g,g,g,g,g,!0,B.aO,g,g,g,g,g,g,!1,g,g,g,g,B.aO,g,g,g,g,g,g,g,g,B.kT,a0?"Diz ao cliente porque cancelas":"Diz a "+d.f+" o que mudou",g,g,g,g,!0,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g),B.a1,!0,g,!0,g,!1,g,B.aC,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,B.ak,g,g,g,g,g,g,g,g,g,g,g,B.e7,!0,B.ax,g,B.b0,g,g,g,g),B.r,g,g,new A.Q(B.t,g,m,w,g,g,B.z),g,52,g,B.f9,g,g,g)],o))}n.push(B.a0)
n.push(A.f(q,g,g,g,g,B.bM,g,g))
d=A.dO(A.v(n,B.E,B.h,B.k),B.y,g,B.dD,g,B.au)
if(x)a0="Falar com a equipa"
else a0=v?"Cancelar e perder o sinal":"Cancelar reserva"
a0=A.a1(new C.aeC(a0,!0,x?new C.bH9(h,a4):new C.bHa(h,a4),g),1)
a3=x?"OK":"Manter reserva"
return A.bE(!0,new A.P(new A.a_(0,0,0,s.f.d),A.v(A.a([new A.P(B.jG,p,g),new A.d3(1,B.b3,d,g),new A.P(G.nk,A.I(A.a([a0,B.ab,A.a1(new C.aeC(a3,!1,new C.bHb(a4),g),1)],o),B.u,B.h,B.k,0,g),g)],o),B.E,B.h,B.J),g),g,B.Z,!1)}}
C.abr.prototype={
q(d){var x=null,w=y.p
return A.eV(!1,x,!0,new A.dS(E.AM,A.I(A.a([A.a1(A.v(A.a([A.f(this.c,x,x,x,x,B.a5,x,x),A.f(this.d,x,x,x,x,B.L,x,x)],w),B.G,B.h,B.J),1),B.vh],w),B.u,B.h,B.k,0,x),x),x,!0,x,x,x,x,x,x,x,x,this.e,x,x,x,x,x,x,x)}}
C.aeC.prototype={
q(d){var x,w=null,v=this.e,u=this.c
if(this.d){x=A.fQ(w,w,B.t,w,w,w,w,w,w,B.x,w,w,B.iJ,w,B.aa,B.bh,w,w,B.d7,w)
x=new A.aj(A.hi(A.f(u,2,w,w,w,w,B.a3,w),v,x),w)
v=x}else{x=A.c7(B.x,w,w,B.t,w,B.iJ,B.aa,w,w,B.d7)
x=new A.aj(A.bB(A.f(u,2,w,w,w,w,B.a3,w),v,x),w)
v=x}return A.aE(v,52,w)}}
var z=a.updateTypes([])
C.bH7.prototype={
$0(){A.al(this.b,!1).bv()
this.a.a.y.$0()},
$S:0}
C.bH8.prototype={
$0(){A.al(this.b,!1).bv()
this.a.a.z.$0()},
$S:0}
C.bH9.prototype={
$0(){A.al(this.b,!1).bv()
this.a.a.x.$0()},
$S:0}
C.bHa.prototype={
$0(){return A.al(this.b,!1).an(B.f.B(this.a.d.a.a))},
$S:0}
C.bHb.prototype={
$0(){return A.al(this.a,!1).bv()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.L,[C.auJ,C.a_q])
w(C.Bd,A.E)
w(C.aB7,A.X)
x(A.bR,[C.bH7,C.bH8,C.bH9,C.bHa,C.bHb])
x(A.D,[C.abr,C.aeC])})()
A.bz(b.typeUniverse,JSON.parse('{"Bd":{"E":[],"e":[]},"aB7":{"X":["Bd"]},"abr":{"D":[],"e":[]},"aeC":{"D":[],"e":[]}}'))
var y=(function rtii(){var x=A.z
return{D:x("a_q"),L:x("q<+(c,c)>"),p:x("q<e>"),j:x("r<@>"),f:x("a5<@,@>"),w:x("dJ"),N:x("auJ"),R:x("c"),z:x("@"),g:x("r<@>?"),Y:x("a5<@,@>?")}})();(function constants(){D.ccu=new A.C("Recebes de volta",null,B.L,null,null,null,null,null,null,null)
D.ayX=new A.bH(1,B.at,D.ccu,null)
D.cbG=new A.C("AS CONTAS",null,B.aG,null,null,null,null,null,null,null)
D.ccj=new A.C("O QUE PODES FAZER",null,B.aG,null,null,null,null,null,null,null)})()};
(a=>{a["Bm2DzAtvsEYxhQgkWnyLfHfbOpc="]=a.current})($__dart_deferred_initializers__);