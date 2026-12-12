((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,G,C={
aV8(d){return C.dJo(d)},
dJo(a3){var x=0,w=A.n(y.N),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$aV8=A.j(function(a4,a5){if(a4===1){t.push(a5)
x=u}for(;;)switch(x){case 0:d=30
a0=48
u=4
j=$.P().b
j===$&&A.b()
x=7
return A.d(j.R("platform_settings").cu(0).V("id",1).e7(0),$async$aV8)
case 7:s=a5
j=A.aF(J.i(s,"cancellation_penalty_days"))
i=j==null?null:B.k.G(j)
d=i==null?30:i
j=A.aF(J.i(s,"deposit_refund_window_hours"))
h=j==null?null:B.k.G(j)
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
return A.d(j.R("bookings").al(0,"proposals(deposit_refundable), payments(type, status, paid_at, updated_at)").V("id",a3).c8(),$async$aV8)
case 12:o=a5
j=o
n=j==null?null:J.i(j,"proposals")
if(y.j.b(n))f=J.dC(n)?null:J.fG(n)
else f=n
m=f
j=y.Y.a(m)
j=A.dT(j==null?null:J.i(j,"deposit_refundable"))
r=j!==!1
j=o
j=j==null?null:J.i(j,"payments")
y.g.a(j)
j=J.ao(j==null?B.ah:j)
while(j.q()){l=j.gE(j)
if(!J.o(J.i(l,"status"),"paid"))continue
if(J.o(J.i(l,"type"),"deposit")){e=J.i(l,"paid_at")
if(e==null)e=J.i(l,"updated_at")
k=A.cV(A.Z(e==null?"":e))
if(k!=null)q=k}else p=!0}u=2
x=11
break
case 9:u=8
a2=t.pop()
x=11
break
case 8:x=2
break
case 11:v=new C.axm(q,a0)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aV8,w)},
axm:function axm(d,e){this.b=d
this.e=e},
a_p(d,e){return C.dKQ(d,e)},
dKQ(d,e){var x=0,w=A.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$a_p=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
q=$.P()
p=q.b
p===$&&A.b()
o=y.R
n=y.z
x=7
return A.d(p.aF("booking_cancel_state",A.R(["p_booking_id",d],o,n),n),$async$a_p)
case 7:s=g
r=!1
u=9
h=J
x=12
return A.d(q.b.aF("booking_cancel_locked",A.R(["p_booking_id",d],o,n),n),$async$a_p)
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
p=p==null?null:p.dI()
o=r
v=new C.a0T(q,p,o)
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
return A.d(C.aV8(d),$async$a_p)
case 13:l=g
k=l.b
q=k==null
if(q)p=0
else p=e==null?0:e
v=new C.a0T(p,q?null:k.dI().e8(A.e8(0,l.e,0,0,0,0).a),!1)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$a_p,w)},
deX(d){return F.WD[A.er(d)-1]+", "+A.aw(d)+" "+B.bc[A.aq(d)-1]+" \xe0s "+B.f.aO(B.j.k(A.hZ(d)),2,"0")+":"+B.f.aO(B.j.k(A.hN(d)),2,"0")},
db5(d,e,f,g,h,i,j,k,l){return new C.BR(k,j,g,l,i,h,f,e,d,null)},
a0T:function a0T(d,e,f){this.a=d
this.b=e
this.c=f},
BR:function BR(d,e,f,g,h,i,j,k,l,m){var _=this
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
aEd:function aEd(d){this.d=d
this.c=this.a=null},
bNJ:function bNJ(d,e){this.a=d
this.b=e},
bNK:function bNK(d,e){this.a=d
this.b=e},
bNL:function bNL(d,e){this.a=d
this.b=e},
bNM:function bNM(d,e){this.a=d
this.b=e},
bNN:function bNN(d){this.a=d},
adb:function adb(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agl:function agl(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},D
J=c[1]
A=c[0]
B=c[2]
E=c[233]
F=c[400]
G=c[218]
C=a.updateHolder(c[75],C)
D=c[399]
C.axm.prototype={}
C.a0T.prototype={}
C.BR.prototype={
P(){return new C.aEd(new A.aI(B.ao,$.ab()))}}
C.aEd.prototype={
m(){var x=this.d
x.a_$=$.ab()
x.X$=0
this.a7()},
t(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a.r,e=f.a,d=f.b,a0=d!=null,a1=!a0||new A.aa(Date.now(),0,!1).f4(d),a2=f.c,a3=!a2
if(a3)x=h.a.e&&!a1
else x=!0
w=!x
v=w&&!h.a.e&&!a1&&e>0
if(a2){u="J\xe1 est\xe1 pago"
t="Depois de pagar, esta reserva j\xe1 n\xe3o pode ser cancelada e o valor n\xe3o \xe9 devolvido. Se precisarem de mudar alguma coisa, falem na conversa."}else{s=h.a
if(s.e)if(x){u="O sinal j\xe1 \xe9 teu"
t="Passaram 48 h desde que o cliente pagou o sinal e ele deixou de estar cativo. A partir daqui, a reserva s\xf3 pode ser cancelada pelo organizador."}else{t=e>0&&a0?"O sinal ainda est\xe1 cativo (at\xe9 "+C.deX(d)+"). Se cancelares, o cliente recebe os "+A.aL(e,!0)+" de volta.":"O cliente ainda n\xe3o pagou nada. Se cancelares, a reserva fica sem efeito."
u="O cliente recebe tudo de volta"}else if(v){u="Perdes o sinal de "+A.aL(e,!0)
t="Pagaste o sinal h\xe1 mais de 48 h: j\xe1 \xe9 de "+h.a.f+". Se cancelares, n\xe3o \xe9 devolvido."}else if(e>0&&a0){t="Pagaste o sinal h\xe1 menos de 48 h. Se cancelares at\xe9 "+C.deX(d)+", recebes o sinal todo de volta."
u="O sinal ainda \xe9 devolvido"}else{t="Se cancelares, "+s.f+" \xe9 avisado e a reserva fica sem efeito."
u="Ainda n\xe3o pagaste nada"}}r=!w||v?B.f7:B.eK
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
d.push(new A.Y("Resto ("+A.aL(s,!0)+")","J\xe1 n\xe3o pagas"))}s=A.aT(a4,g,y.w).w
p=h.a
o=y.p
p=A.N(A.a([A.a4(A.x(A.a([A.h(p.c,g,g,g,g,B.b4,g,g),B.aP,A.h(p.d,g,g,g,g,B.L,g,g)],o),B.G,B.h,B.l),1),B.af,B.a8],o),B.u,B.h,B.l,0,g)
n=A.a([A.oe(A.N(A.a([A.A(g,g,B.r,g,g,new A.Q(A.HO(r),g,g,g,g,g,B.ap),g,8,B.e6,g,g,g,8),B.af,A.a4(A.x(A.a([A.h(u,g,g,g,g,B.ab,g,g),B.aP,A.h(t,g,g,g,g,B.bP,g,g)],o),B.G,B.h,B.l),1)],o),B.G,B.h,B.l,0,g),B.t,B.eS,16,r)],o)
m=h.a
if(m.e)m=m.y!=null||m.z!=null
else m=!1
if(m){m=A.a2(22)
l=A.a([],o)
if(h.a.y!=null)l.push(new C.adb("Propor outro dia","O sinal fica para o dia novo",new C.bNJ(h,a4),g))
k=h.a
if(k.y!=null&&k.z!=null)l.push(B.lA)
if(h.a.z!=null)l.push(new C.adb("Pedir altera\xe7\xe3o","Pessoas, hora ou o que est\xe1 inclu\xeddo",new C.bNK(h,a4),g))
B.e.n(n,A.a([B.a0,D.cd2,B.M,A.A(g,A.x(l,B.u,B.h,B.l),B.r,g,g,new A.Q(B.aq,g,g,m,g,g,B.z),g,g,g,B.cO,g,g,g)],o))}if(d.length!==0&&w){m=A.a2(22)
l=A.a([],o)
for(j=0;k=d.length,j<k;++j){k=j===k-1?g:B.fU
i=d[j]
l.push(A.A(g,A.N(A.a([new A.bI(1,B.at,A.h(i.a,g,g,g,g,B.L,g,g),g),A.h(i.b,g,g,g,g,B.bJ,g,g)],o),B.u,B.h,B.l,0,g),B.r,g,g,new A.Q(g,g,k,g,g,g,B.z),g,48,g,g,g,g,g))}d=A.a([B.a0,D.ccq,B.M,A.A(g,A.x(l,B.u,B.h,B.l),B.r,g,g,new A.Q(B.aq,g,g,m,g,g,B.z),g,g,g,B.cO,g,g,g)],o)
if(!h.a.e&&a0&&a3)B.e.n(d,A.a([B.M,A.N(A.a([D.azM,A.h(A.aL(v?0:e,!0),g,g,g,g,B.cb,g,g)],o),B.ex,B.h,B.l,0,B.aL)],o))
B.e.n(n,d)}if(w){d=h.a
a0=d.e
a3=A.h(a0?"PORQU\xca":"PORQU\xca (SE QUISERES)",g,g,g,g,B.aH,g,g)
w=A.a2(26)
m=A.aW(B.x,1.5)
B.e.n(n,A.a([B.a0,a3,B.M,A.A(B.bj,A.cr(g,B.a7,!1,g,!0,B.y,g,A.cu(),h.d,g,g,g,g,g,2,A.iU(g,B.aQ,g,g,g,g,g,g,!0,B.aQ,g,g,g,g,g,g,!1,g,g,g,g,B.aQ,g,g,g,g,g,g,g,g,B.l5,a0?"Diz ao cliente porque cancelas":"Diz a "+d.f+" o que mudou",g,g,g,g,!0,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g),B.a_,!0,g,!0,g,!1,g,B.aB,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,B.ak,g,g,g,g,g,g,g,g,g,g,g,B.eH,!0,B.ax,g,B.b2,g,g,g,g),B.r,g,g,new A.Q(B.t,g,m,w,g,g,B.z),g,52,g,B.fc,g,g,g)],o))}n.push(B.a0)
n.push(A.h(q,g,g,g,g,B.bP,g,g))
d=A.dU(A.x(n,B.E,B.h,B.l),B.y,g,B.ek,g,B.au)
if(x)a0="Falar com a equipa"
else a0=v?"Cancelar e perder o sinal":"Cancelar reserva"
a0=A.a4(new C.agl(a0,!0,x?new C.bNL(h,a4):new C.bNM(h,a4),g),1)
a3=x?"OK":"Manter reserva"
return A.bF(!0,new A.S(new A.a3(0,0,0,s.f.d),A.x(A.a([new A.S(B.jP,p,g),new A.dc(1,B.be,d,g),new A.S(G.nr,A.N(A.a([a0,B.a9,A.a4(new C.agl(a3,!1,new C.bNN(a4),g),1)],o),B.u,B.h,B.l,0,g),g)],o),B.E,B.h,B.I),g),g,B.Y,!1)}}
C.adb.prototype={
t(d){var x=null,w=y.p
return A.eZ(!1,x,!0,new A.e7(E.B1,A.N(A.a([A.a4(A.x(A.a([A.h(this.c,x,x,x,x,B.ab,x,x),A.h(this.d,x,x,x,x,B.L,x,x)],w),B.G,B.h,B.I),1),B.qm],w),B.u,B.h,B.l,0,x),x),x,!0,x,x,x,x,x,x,x,x,this.e,x,x,x,x,x,x,x)}}
C.agl.prototype={
t(d){var x,w=null,v=this.e,u=this.c
if(this.d){x=A.fY(w,w,B.t,w,w,w,w,w,w,B.x,w,w,B.iM,w,B.aa,B.bm,w,w,B.dg,w)
x=new A.am(A.ht(A.h(u,2,w,w,w,w,B.a3,w),v,x),w)
v=x}else{x=A.cd(B.x,w,w,B.t,w,B.iM,B.aa,w,w,B.dg)
x=new A.am(A.bD(A.h(u,2,w,w,w,w,B.a3,w),v,x),w)
v=x}return A.aG(v,52,w)}}
var z=a.updateTypes([])
C.bNJ.prototype={
$0(){A.an(this.b,!1).by()
this.a.a.y.$0()},
$S:0}
C.bNK.prototype={
$0(){A.an(this.b,!1).by()
this.a.a.z.$0()},
$S:0}
C.bNL.prototype={
$0(){A.an(this.b,!1).by()
this.a.a.x.$0()},
$S:0}
C.bNM.prototype={
$0(){return A.an(this.b,!1).ao(B.f.C(this.a.d.a.a))},
$S:0}
C.bNN.prototype={
$0(){return A.an(this.a,!1).by()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.M,[C.axm,C.a0T])
w(C.BR,A.G)
w(C.aEd,A.a0)
x(A.bX,[C.bNJ,C.bNK,C.bNL,C.bNM,C.bNN])
x(A.H,[C.adb,C.agl])})()
A.bE(b.typeUniverse,JSON.parse('{"BR":{"G":[],"e":[],"f":[]},"aEd":{"a0":["BR"]},"adb":{"H":[],"e":[],"f":[]},"agl":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("a0T"),L:x("r<+(c,c)>"),p:x("r<e>"),j:x("t<@>"),f:x("a5<@,@>"),w:x("dS"),N:x("axm"),R:x("c"),z:x("@"),g:x("t<@>?"),Y:x("a5<@,@>?")}})();(function constants(){D.cdd=new A.F("Recebes de volta",null,B.L,null,null,null,null,null,null,null)
D.azM=new A.bI(1,B.at,D.cdd,null)
D.ccq=new A.F("AS CONTAS",null,B.aH,null,null,null,null,null,null,null)
D.cd2=new A.F("O QUE PODES FAZER",null,B.aH,null,null,null,null,null,null,null)})()};
(a=>{a["51oTSmwqwqaIi0OfX1NnFgU2hCI="]=a.current})($__dart_deferred_initializers__);