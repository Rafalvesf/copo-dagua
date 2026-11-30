((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,G,C={
aVe(d){return C.dJs(d)},
dJs(a3){var x=0,w=A.n(y.N),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$aVe=A.j(function(a4,a5){if(a4===1){t.push(a5)
x=u}for(;;)switch(x){case 0:d=30
a0=48
u=4
j=$.P().b
j===$&&A.b()
x=7
return A.d(j.R("platform_settings").ct(0).V("id",1).e8(0),$async$aVe)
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
return A.d(j.R("bookings").al(0,"proposals(deposit_refundable), payments(type, status, paid_at, updated_at)").V("id",a3).c8(),$async$aVe)
case 12:o=a5
j=o
n=j==null?null:J.i(j,"proposals")
if(y.j.b(n))f=J.dF(n)?null:J.fG(n)
else f=n
m=f
j=y.Y.a(m)
j=A.dT(j==null?null:J.i(j,"deposit_refundable"))
r=j!==!1
j=o
j=j==null?null:J.i(j,"payments")
y.g.a(j)
j=J.an(j==null?B.ah:j)
while(j.q()){l=j.gE(j)
if(!J.o(J.i(l,"status"),"paid"))continue
if(J.o(J.i(l,"type"),"deposit")){e=J.i(l,"paid_at")
if(e==null)e=J.i(l,"updated_at")
k=A.cW(A.a_(e==null?"":e))
if(k!=null)q=k}else p=!0}u=2
x=11
break
case 9:u=8
a2=t.pop()
x=11
break
case 8:x=2
break
case 11:v=new C.axt(q,a0)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aVe,w)},
axt:function axt(d,e){this.b=d
this.e=e},
a_s(d,e){return C.dKU(d,e)},
dKU(d,e){var x=0,w=A.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$a_s=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
q=$.P()
p=q.b
p===$&&A.b()
o=y.R
n=y.z
x=7
return A.d(p.aF("booking_cancel_state",A.R(["p_booking_id",d],o,n),n),$async$a_s)
case 7:s=g
r=!1
u=9
h=J
x=12
return A.d(q.b.aF("booking_cancel_locked",A.R(["p_booking_id",d],o,n),n),$async$a_s)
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
p=A.cW(A.p(p==null?"":p))
p=p==null?null:p.dH()
o=r
v=new C.a0X(q,p,o)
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
return A.d(C.aVe(d),$async$a_s)
case 13:l=g
k=l.b
q=k==null
if(q)p=0
else p=e==null?0:e
v=new C.a0X(p,q?null:k.dH().e9(A.e8(0,l.e,0,0,0,0).a),!1)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$a_s,w)},
df0(d){return F.WI[A.es(d)-1]+", "+A.aw(d)+" "+B.bc[A.aq(d)-1]+" \xe0s "+B.f.aO(B.j.k(A.hZ(d)),2,"0")+":"+B.f.aO(B.j.k(A.hN(d)),2,"0")},
db9(d,e,f,g,h,i,j,k,l){return new C.BT(k,j,g,l,i,h,f,e,d,null)},
a0X:function a0X(d,e,f){this.a=d
this.b=e
this.c=f},
BT:function BT(d,e,f,g,h,i,j,k,l,m){var _=this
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
aEj:function aEj(d){this.d=d
this.c=this.a=null},
bNN:function bNN(d,e){this.a=d
this.b=e},
bNO:function bNO(d,e){this.a=d
this.b=e},
bNP:function bNP(d,e){this.a=d
this.b=e},
bNQ:function bNQ(d,e){this.a=d
this.b=e},
bNR:function bNR(d){this.a=d},
ade:function ade(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agq:function agq(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},D
J=c[1]
A=c[0]
B=c[2]
E=c[244]
F=c[415]
G=c[228]
C=a.updateHolder(c[75],C)
D=c[414]
C.axt.prototype={}
C.a0X.prototype={}
C.BT.prototype={
P(){return new C.aEj(new A.aI(B.ao,$.ab()))}}
C.aEj.prototype={
m(){var x=this.d
x.a_$=$.ab()
x.X$=0
this.a7()},
t(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a.r,e=f.a,d=f.b,a0=d!=null,a1=!a0||new A.aa(Date.now(),0,!1).f3(d),a2=f.c,a3=!a2
if(a3)x=h.a.e&&!a1
else x=!0
w=!x
v=w&&!h.a.e&&!a1&&e>0
if(a2){u="J\xe1 est\xe1 pago"
t="Depois de pagar, esta reserva j\xe1 n\xe3o pode ser cancelada e o valor n\xe3o \xe9 devolvido. Se precisarem de mudar alguma coisa, falem na conversa."}else{s=h.a
if(s.e)if(x){u="O sinal j\xe1 \xe9 teu"
t="Passaram 48 h desde que o cliente pagou o sinal e ele deixou de estar cativo. A partir daqui, a reserva s\xf3 pode ser cancelada pelo organizador."}else{t=e>0&&a0?"O sinal ainda est\xe1 cativo (at\xe9 "+C.df0(d)+"). Se cancelares, o cliente recebe os "+A.aL(e,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
u="O cliente recebe tudo de volta"}else if(v){u="Perdes o sinal de "+A.aL(e,!0)
t="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+h.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(e>0&&a0){t="Pagaste o sinal h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.df0(d)+", recebes o sinal todo de volta."
u="O sinal ainda \xe9 devolvido"}else{t="Se cancelares, "+s.f+" \xe9 avisado e a reserva fica sem efeito."
u="Ainda n\xe3o pagaste nada"}}r=!w||v?B.f9:B.eL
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
d.push(new A.W("Resto ("+A.aL(s,!0)+")","J\xe1 n\xe3o pagas"))}s=A.aT(a4,g,y.w).w
p=h.a
o=y.p
p=A.N(A.a([A.a4(A.x(A.a([A.h(p.c,g,g,g,g,B.b3,g,g),B.aR,A.h(p.d,g,g,g,g,B.L,g,g)],o),B.G,B.h,B.l),1),B.af,B.a8],o),B.u,B.h,B.l,0,g)
n=A.a([A.oe(A.N(A.a([A.B(g,g,B.r,g,g,new A.Q(A.HS(r),g,g,g,g,g,B.ap),g,8,B.e7,g,g,g,8),B.af,A.a4(A.x(A.a([A.h(u,g,g,g,g,B.aa,g,g),B.aR,A.h(t,g,g,g,g,B.bP,g,g)],o),B.G,B.h,B.l),1)],o),B.G,B.h,B.l,0,g),B.t,B.eT,16,r)],o)
m=h.a
if(m.e)m=m.y!=null||m.z!=null
else m=!1
if(m){m=A.a2(22)
l=A.a([],o)
if(h.a.y!=null)l.push(new C.ade("Propor outro dia","O sinal fica para o dia novo",new C.bNN(h,a4),g))
k=h.a
if(k.y!=null&&k.z!=null)l.push(B.lz)
if(h.a.z!=null)l.push(new C.ade("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bNO(h,a4),g))
B.e.n(n,A.a([B.a_,D.cdA,B.M,A.B(g,A.x(l,B.u,B.h,B.l),B.r,g,g,new A.Q(B.aq,g,g,m,g,g,B.z),g,g,g,B.cO,g,g,g)],o))}if(d.length!==0&&w){m=A.a2(22)
l=A.a([],o)
for(j=0;k=d.length,j<k;++j){k=j===k-1?g:B.fT
i=d[j]
l.push(A.B(g,A.N(A.a([new A.bJ(1,B.at,A.h(i.a,g,g,g,g,B.L,g,g),g),A.h(i.b,g,g,g,g,B.bJ,g,g)],o),B.u,B.h,B.l,0,g),B.r,g,g,new A.Q(g,g,k,g,g,g,B.z),g,48,g,g,g,g,g))}d=A.a([B.a_,D.ccY,B.M,A.B(g,A.x(l,B.u,B.h,B.l),B.r,g,g,new A.Q(B.aq,g,g,m,g,g,B.z),g,g,g,B.cO,g,g,g)],o)
if(!h.a.e&&a0&&a3)B.e.n(d,A.a([B.M,A.N(A.a([D.azN,A.h(A.aL(v?0:e,!0),g,g,g,g,B.cd,g,g)],o),B.ew,B.h,B.l,0,B.aK)],o))
B.e.n(n,d)}if(w){d=h.a
a0=d.e
a3=A.h(a0?"PORQU\xca":"PORQU\xca (SE QUISERES)",g,g,g,g,B.aG,g,g)
w=A.a2(26)
m=A.aW(B.x,1.5)
B.e.n(n,A.a([B.a_,a3,B.M,A.B(B.bj,A.cr(g,B.a7,!1,g,!0,B.y,g,A.ct(),h.d,g,g,g,g,g,2,A.iV(g,B.aS,g,g,g,g,g,g,!0,B.aS,g,g,g,g,g,g,!1,g,g,g,g,B.aS,g,g,g,g,g,g,g,g,B.l4,a0?"Diz ao cliente porque cancelas":"Diz a "+d.f+" o que mudou",g,g,g,g,!0,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g),B.a0,!0,g,!0,g,!1,g,B.aB,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,B.ak,g,g,g,g,g,g,g,g,g,g,g,B.eH,!0,B.ax,g,B.b1,g,g,g,g),B.r,g,g,new A.Q(B.t,g,m,w,g,g,B.z),g,52,g,B.ff,g,g,g)],o))}n.push(B.a_)
n.push(A.h(q,g,g,g,g,B.bP,g,g))
d=A.dU(A.x(n,B.E,B.h,B.l),B.y,g,B.ek,g,B.au)
if(x)a0="Falar com a equipa"
else a0=v?"Cancelar e perder o sinal":"Cancelar reserva"
a0=A.a4(new C.agq(a0,!0,x?new C.bNP(h,a4):new C.bNQ(h,a4),g),1)
a3=x?"OK":"Manter reserva"
return A.bF(!0,new A.S(new A.a3(0,0,0,s.f.d),A.x(A.a([new A.S(B.jO,p,g),new A.df(1,B.be,d,g),new A.S(G.nu,A.N(A.a([a0,B.a9,A.a4(new C.agq(a3,!1,new C.bNR(a4),g),1)],o),B.u,B.h,B.l,0,g),g)],o),B.E,B.h,B.I),g),g,B.Y,!1)}}
C.ade.prototype={
t(d){var x=null,w=y.p
return A.eZ(!1,x,!0,new A.e7(E.B3,A.N(A.a([A.a4(A.x(A.a([A.h(this.c,x,x,x,x,B.aa,x,x),A.h(this.d,x,x,x,x,B.L,x,x)],w),B.G,B.h,B.I),1),D.aDy],w),B.u,B.h,B.l,0,x),x),x,!0,x,x,x,x,x,x,x,x,this.e,x,x,x,x,x,x,x)}}
C.agq.prototype={
t(d){var x,w=null,v=this.e,u=this.c
if(this.d){x=A.fZ(w,w,B.t,w,w,w,w,w,w,B.x,w,w,B.iL,w,B.ab,B.bm,w,w,B.dg,w)
x=new A.am(A.ht(A.h(u,2,w,w,w,w,B.a3,w),v,x),w)
v=x}else{x=A.cd(B.x,w,w,B.t,w,B.iL,B.ab,w,w,B.dg)
x=new A.am(A.bE(A.h(u,2,w,w,w,w,B.a3,w),v,x),w)
v=x}return A.aG(v,52,w)}}
var z=a.updateTypes([])
C.bNN.prototype={
$0(){A.ao(this.b,!1).by()
this.a.a.y.$0()},
$S:0}
C.bNO.prototype={
$0(){A.ao(this.b,!1).by()
this.a.a.z.$0()},
$S:0}
C.bNP.prototype={
$0(){A.ao(this.b,!1).by()
this.a.a.x.$0()},
$S:0}
C.bNQ.prototype={
$0(){return A.ao(this.b,!1).ao(B.f.C(this.a.d.a.a))},
$S:0}
C.bNR.prototype={
$0(){return A.ao(this.a,!1).by()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.L,[C.axt,C.a0X])
w(C.BT,A.G)
w(C.aEj,A.Z)
x(A.bN,[C.bNN,C.bNO,C.bNP,C.bNQ,C.bNR])
x(A.H,[C.ade,C.agq])})()
A.br(b.typeUniverse,JSON.parse('{"BT":{"G":[],"e":[],"f":[]},"aEj":{"Z":["BT"]},"ade":{"H":[],"e":[],"f":[]},"agq":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.A
return{D:x("a0X"),L:x("r<+(c,c)>"),p:x("r<e>"),j:x("t<@>"),f:x("a5<@,@>"),w:x("dC"),N:x("axt"),R:x("c"),z:x("@"),g:x("t<@>?"),Y:x("a5<@,@>?")}})();(function constants(){D.cdL=new A.F("Recebes de volta",null,B.L,null,null,null,null,null,null,null)
D.azN=new A.bJ(1,B.at,D.cdL,null)
D.aDy=new A.bb(B.P_,null,B.V,null,null,null)
D.ccY=new A.F("AS CONTAS",null,B.aG,null,null,null,null,null,null,null)
D.cdA=new A.F("O QUE PODES FAZER",null,B.aG,null,null,null,null,null,null,null)})()};
(a=>{a["OTZ8a9BtOKV+yz2JWBqvI+wj/BI="]=a.current})($__dart_deferred_initializers__);