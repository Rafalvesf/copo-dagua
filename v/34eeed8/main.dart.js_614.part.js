((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,K,L,M,E,F,G,N,O,P,H,Q,R,S,I,C={
d91(d,e){return C.eca(d,e)},
eca(d,e){var w=0,v=A.n(x.m),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$d91=A.j(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d.w
if(g==null)throw A.t(D.c6L)
t=4
o=$.O().b
o===$&&A.b()
n=g.a
m=E.dCv(d.d)
l=d.e
k=d.f
j=d.r?"each":"organizer"
i=x.z
w=7
return A.d(o.aD("reserve_table",A.U(["p_partner_id",d.a,"p_wedding_id",n,"p_event_date",m,"p_time",l,"p_people",k,"p_payer_mode",j,"p_draft",d.Ix(e)],x.N,i),i),$async$d91)
case 7:r=a1
if(!x.f.b(r))throw A.t(D.c6M)
o=A.y(J.i(r,"status"))
if(o==null)o="pending"
A.y(J.i(r,"booking_id"))
A.y(J.i(r,"quote_id"))
n=A.y(J.i(r,"payment_id"))
A.az(J.i(r,"amount"))
m=J.i(r,"pay_opens_on")
A.co(A.o(m==null?"":m))
m=J.i(r,"pay_until")
m=A.co(A.o(m==null?"":m))
if(m!=null)m.c6()
m=J.q(J.i(r,"pay_now"),!0)
l=J.i(r,"hold_until")
l=A.co(A.o(l==null?"":l))
l=l==null?null:l.c6()
u=new C.aGm(o,n,m,l)
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
o=A.aa(f)
if(o instanceof A.cP){q=o
p=null
switch(q.a){case"no_room":p="J\xe1 n\xe3o h\xe1 lugar a essa hora. Escolhe outra."
break
case"too_late":p="Reserva-se at\xe9 30 min antes. Escolhe outra hora."
break
case"closed":p="Os menus desta reserva j\xe1 fecharam."
break
case"group_only":p="H\xe1 um menu s\xf3 para grupos."
break
case"too_many_menus":p="H\xe1 mais menus do que pessoas."
break
case"needs_request":p="Com essas pessoas, a "+d.b+" tem de aceitar. Cancela e faz um pedido novo."
break
case"already_paid":p="J\xe1 h\xe1 pagamentos nesta reserva: o dia e as pessoas mudam-se na conversa."
break
case"no_menus":p="Este restaurante ainda n\xe3o tem menus."
break
case"partner_unavailable":p="Este restaurante n\xe3o est\xe1 dispon\xedvel."
break
default:p=q.b==="PGRST202"||q.b==="42883"?"Falta atualizar a base de dados (migra\xe7\xe3o 274).":y.b
break}throw A.t(new C.Pt(p))}else throw f
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$d91,v)},
aGm:function aGm(d,e,f,g){var _=this
_.a=d
_.d=e
_.w=f
_.x=g},
Pt:function Pt(d){this.a=d},
dXN(d){return new C.adr(d,null)},
QA:function QA(d,e){this.a=d
this.b=e},
adr:function adr(d,e){this.d=d
this.a=e},
anl:function anl(d){var _=this
_.y=_.x=_.w=0
_.Q=_.z=!1
_.as=null
_.at=d
_.d=$
_.c=_.a=null},
cRI:function cRI(){},
cRW:function cRW(d,e,f){this.a=d
this.b=e
this.c=f},
cSc:function cSc(d,e){this.a=d
this.b=e},
cSf:function cSf(d){this.a=d},
cSd:function cSd(d){this.a=d},
cSe:function cSe(d){this.a=d},
cS_:function cS_(d,e){this.a=d
this.b=e},
cRZ:function cRZ(d,e,f){this.a=d
this.b=e
this.c=f},
cS0:function cS0(d){this.a=d},
cRY:function cRY(d){this.a=d},
cS1:function cS1(d){this.a=d},
cRX:function cRX(d){this.a=d},
cRJ:function cRJ(d,e){this.a=d
this.b=e},
cRK:function cRK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cRL:function cRL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cRM:function cRM(d,e,f){this.a=d
this.b=e
this.c=f},
cRC:function cRC(){},
cRD:function cRD(){},
cRE:function cRE(d,e){this.a=d
this.b=e},
cRH:function cRH(d,e){this.a=d
this.b=e},
cRF:function cRF(d){this.a=d},
cRG:function cRG(d,e){this.a=d
this.b=e},
cSa:function cSa(d){this.a=d},
cS9:function cS9(d,e){this.a=d
this.b=e},
cSb:function cSb(d,e){this.a=d
this.b=e},
cS4:function cS4(d){this.a=d},
cS5:function cS5(){},
cS6:function cS6(d){this.a=d},
cS7:function cS7(){},
cS8:function cS8(d){this.a=d},
cRN:function cRN(d){this.a=d},
cRO:function cRO(d){this.a=d},
cRP:function cRP(d){this.a=d},
cRQ:function cRQ(){},
cRR:function cRR(d,e){this.a=d
this.b=e},
cRS:function cRS(d){this.a=d},
cRT:function cRT(d,e){this.a=d
this.b=e},
cRU:function cRU(d){this.a=d},
cRV:function cRV(d){this.a=d},
cS2:function cS2(){},
cS3:function cS3(d){this.a=d},
alO:function alO(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aWm:function aWm(d,e,f){this.c=d
this.d=e
this.a=f},
a0w:function a0w(d,e,f){this.c=d
this.d=e
this.a=f},
IY:function IY(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
amM:function amM(d,e){this.c=d
this.a=e},
Se:function Se(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cQr:function cQr(d){this.a=d},
cQs:function cQs(d){this.a=d},
aIA:function aIA(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
akq:function akq(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aja:function aja(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
anN:function anN(d,e,f){this.c=d
this.d=e
this.a=f},
an1:function an1(d,e,f){this.c=d
this.d=e
this.a=f},
Am:function Am(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Jh:function Jh(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aKI:function aKI(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aQW:function aQW(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j}},D
J=c[1]
A=c[0]
B=c[2]
K=c[429]
L=c[315]
M=c[373]
E=c[207]
F=c[340]
G=c[240]
N=c[243]
O=c[330]
P=c[310]
H=c[329]
Q=c[331]
R=c[274]
S=c[398]
I=c[237]
C=a.updateHolder(c[59],C)
D=c[448]
C.aGm.prototype={}
C.Pt.prototype={
k(d){return this.a},
$ibq:1}
C.QA.prototype={
J(){return"_Done."+this.b}}
C.adr.prototype={
P(){return new C.anl(D.Le)}}
C.anl.prototype={
gEc(){var w,v,u,t,s,r=A.a([],x.g)
for(w=this.a.d.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.G)(w),++u){t=w[u]
s=this.a.d.a.as.h(0,t.a)
if((s==null?0:s)>0)r.push(t)}return r},
ac(){this.an()
this.a.d.a.al(0,this.gamp())},
q(){this.a.d.a.a0(0,this.gamp())
this.a7()},
b_D(){if(this.c!=null)this.m(new C.cRI())},
gA7(){var w=new A.a9(Date.now(),0,!1)
return A.ba(A.aA(w),A.ag(w),A.at(w),0,0).ep(this.a.d.a.d.cm(-5184e9))},
gxZ(){var w=new A.a9(Date.now(),0,!1)
return this.a.d.a.d.cm(-1728e8).ep(A.ba(A.aA(w),A.ag(w),A.at(w),0,0))},
gaxD(d){var w,v=this.a.d.a.e.split(":"),u=this.a.d.a.d,t=A.e2(B.e.gI(v),null)
if(t==null)t=20
if(v.length>1){w=A.e2(v[1],null)
if(w==null)w=0}else w=0
return A.ba(A.aA(u),A.ag(u),A.at(u),t,w)},
ga8g(){var w=this.gaxD(0).cm(-72e8),v=new A.a9(Date.now(),0,!1).cm(9e8)
return w.fh(v)?w:v},
gUY(){var w=this.a.d.a.Q
w=w==null?null:w.x
return w==null?new A.a9(Date.now(),0,!1).cm(9e8):w},
gamo(){var w,v=this.a.d.a.e.split(":"),u=this.a.d.a.d,t=A.e2(B.e.gI(v),null)
if(t==null)t=20
w=A.e2(B.e.ga4(v),null)
if(w==null)w=0
return A.ba(A.aA(u),A.ag(u),A.at(u),t,w).cm(-432e8)},
xy(d){return""+A.f4(d)+":"+B.f.aI(B.k.k(A.f0(d)),2,"0")},
Nu(d,e){return this.m(new C.cRW(this,d,e))},
aa2(d){return this.Nu(d,0)},
alE(){var w=this,v=w.w
if(v===2){v=w.a.d.a.gjM()===1?0:1
return w.Nu(v,w.a.d.a.gjM()===1?0:w.gEc().length-1)}if(v===1)return w.Nu(0,w.gEc().length-1)
v=w.x
if(v>0)return w.Nu(0,v-1)
v=w.c
v.toString
A.ah(v,!1).bg()},
bgI(){var w=this
if(w.w===0&&w.x<w.gEc().length-1)return w.Nu(0,w.x+1)
if(w.w===0&&w.a.d.a.gjM()!==1)return w.aa2(1)
w.aa2(2)},
t(a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.gN(),a5=a4.E($.arj().$1(a2.a.d.a.a),x.U),a6=a5.gu(a5)
if(a6==null)a6=B.jC
a5=a4.E($.ari().$1(a2.a.d.a.a),x.T)
w=a5.gu(a5)
a5=a4.E($.b2I().$1(a2.a.d.a.a),x.C)
v=a5.gu(a5)
if(v==null)v=B.n4
a5=w==null
u=a5?a3:w.a
if(u==null)u=B.pr
a5=a5?a3:w.b
t=new A.oe(a6,u,a5==null?B.lF:a5)
a4=a4.E($.tP().$1(a2.a.d.a.a),x.l)
s=a4.gu(a4)
a4=A.a([],x.Y)
for(a5=t.J6(!0),u=a5.length,r=0;r<a5.length;a5.length===u||(0,A.G)(a5),++r){q=a5[r]
a4.push(new A.S(q.c,q.gli()))}p=a2.gEc()
if(p.length===0&&a2.at===D.Le){$.aD.k4$.push(new C.cSc(a2,a7))
return D.c_4}a5=a2.a.d
o=a5.a.aGh(a5.b)
a5=a2.a.d
n=o+a5.a.bEx(a5.b,a6,t,v)+a2.a.d.a.aQy(a6)
m=s==null||n<=0?0:s.pQ(n,n)
a5=x.w
l=A.aK(a7,B.aI,a5).w.r.b
if(a2.at!==D.Le)return a2.b3N(n+m,m)
switch(a2.w){case 0:a4=a2.bfO(p[B.k.a8(a2.x,0,p.length-1)],a4,t,v)
break
case 1:a4=a2.bsS(a4)
break
default:a4=a2.btI(p,a6,t,v,n,m)
break}u=a2.a.d.a.gjM()
k=a2.a.d.a
j=k.f
if(k.gadE()>0){k=a2.a.d.a.gadE()
i=a2.a.d.a.gadE()===1?"EXTRA":"EXTRAS"
i=", "+k+" "+i
k=i}else k=""
i=a2.x
h=p.length
g=a2.w===0&&i===0
a5=A.aK(a7,B.aI,a5).w
f=a2.w
e=a2.a.d.a.gjM()
d=a2.w
a0=a2.x
a1=x.p
a1=A.a([A.hY(0,A.d6(A.a([new C.aWm(f,e===1,a3),new A.tm(""+d+"-"+a0,d*100+a0,A.x(a4,B.C,B.h,B.i),a3)],a1),a3,new A.Z(0,l+84,0,a5.r.d+150),a3,!1,!1)),A.bR(a3,new C.alO(a2.a.d.a,l,a2.gaZl(),a3,a3),a3,a3,0,0,0,a3)],a1)
if(a2.w<2){a4=n===B.j.dJ(n)?A.au(n,!1):A.au(n,!0)
a5=a2.w===0
if(a5&&i<h-1)a5="Pr\xf3ximo menu"
else a5=a5&&a2.a.d.a.gjM()!==1?"Para dividir":"Ver e pagar"
a1.push(new C.aKI(""+u+" DE "+j+" MENUS"+k,a4,a5,a2.gbgH(),a3))}else{if(a2.a.d.a.x!=="ok")a4="Enviar pedido"
else a4=a2.gA7()?"Guardar e reservar":"Pagar"
a5=a2.a.d.a.x!=="ok"||a2.gA7()||a2.gxZ()?a3:"Pagar mais tarde"
u=a2.a.d.a
if(u.x!=="ok")u="A "+u.b+" confirma se tem mesa. S\xf3 pagas depois."
else if(a2.gA7())u="Pagas a partir de "+E.mH(a2.a.d.a.d.cm(-5184e9))+", at\xe9 "+E.mH(a2.a.d.a.d.cm(-1728e8))
else u=a2.gxZ()?"Guardada at\xe9 \xe0s "+a2.xy(a2.gUY()):a3
a1.push(new C.aQW(a4,a5,u,a2.Q,new C.cSd(a2),new C.cSe(a2),a3))}return A.aC2(g,A.iY(a3,B.u,A.bn(B.ak,a1,B.y,B.as,a3),a3,!1,a3,a3),new C.cSf(a2),x.K)},
bfO(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.gEc(),i=l.a.d.a.as.h(0,d.a)
if(i==null)i=0
w=e.length
v=w===0?k:e[B.k.a8(l.y,0,w-1)]
w=d.c
u=x.p
t=A.a([A.T(A.mB(A.dp(A.a([A.dp(k,k,k,k,k,k,k,k,k,B.e1,"Menu "+(l.x+1)+" de "+j.length),A.dp(k,k,k,k,k,k,k,k,k,k,", "+B.f.fj(w,A.aW("^Menu\\s+",!1,!1,!1),"")+", "+i)],x.R),k,k,k,k,k,k,k,k,k,k),k,k,B.G,k),1)],u)
for(s=0;s<j.length;++s){r=A.a([],u)
if(s>0)r.push(B.b6)
r.push(A.v(k,k,B.m,k,k,new A.L(s<=l.x?B.P:B.bL,k,k,k,k,k,B.aq),k,8,k,k,k,k,8))
B.e.n(t,r)}t=A.z(t,B.r,B.h,B.i,0,k)
w=A.f(w,k,k,k,k,B.Q,k,k)
q=B.e.gI(B.f.C(d.d).split("\n"))
if(q.length!==0)r=q
else{r=d.w
r=A.cL(r,0,A.df(3,"count",x.S),A.a8(r).c).Z(0,", ")}r=A.T(A.x(A.a([w,B.an,A.f(r,2,B.O,k,k,B.cz,k,k)],u),B.A,B.h,B.i),1)
w=E.dwZ(d,l.a.d.a.gPM())
w=A.a([new A.I(O.Er,t,k),new A.I(H.oE,A.z(A.a([new C.a0w(d.as,52,k),B.a3,r,B.a3,A.x(A.a([A.f(w===B.j.dJ(w)?A.au(w,!1):A.au(w,!0),k,k,k,k,B.Q,k,k),D.cms],u),B.ch,B.h,B.i)],u),B.r,B.h,B.i,0,k),k)],u)
if(e.length!==0){t=A.a([],x.x)
for(r=e.length,p=0;o=e.length,p<o;e.length===r||(0,A.G)(e),++p)t.push(new A.e6(e[p].a,0,!1,!1))
t=A.a([B.Y,A.nH(!0,32,20,new C.cS_(l,e),B.k.a8(l.y,0,o-1),t)],u)
if(l.a.d.a.gjM()===1){r=l.z
t.push(new A.I(D.awc,A.z(A.a([new C.akq("Para ti",!r,new C.cS0(l),k),B.a7,new C.akq("Para dividir",r,new C.cS1(l),k)],u),B.r,B.h,B.i,0,k),k))}u=A.a([],u)
for(r=A.cp(v.b,0,x.i),o=J.ab(r.a),n=r.b,r=new A.aS(o,n,A.w(r).i("aS<1>"));r.p();){m=r.c
m=m>=0?new A.S(n+m,o.gB(o)):A.af(A.bp())
u.push(l.b5P(m.b,m.a===0,d,i,f,g))}u.push(B.cC)
t.push(new A.I(B.bu,A.x(u,B.r,B.h,B.i),k))
t.push(new A.I(B.eD,A.f(l.a.d.a.gjM()===1?"O que vem com o menu j\xe1 est\xe1 escolhido. \xabPara ti\xbb \xe9 s\xf3 teu; \xabPara dividir\xbb vem para a mesa e divide-se por quem o escolher.":"O que vem com o menu j\xe1 est\xe1 escolhido. O resto juntas para este menu; o que \xe9 para a mesa juntas no passo \xabDividir\xbb, depois dos menus.",k,k,k,k,B.cz,k,k),k))
B.e.n(w,t)}B.e.n(w,l.alc())
return w},
b5P(d,e,f,g,h,i){var w,v,u=this,t=null,s="Vem com o menu",r=d.a,q=f.a,p=h.a_X(r,q,i,u.a.d.a.gPM())
if(u.a.d.a.gjM()===1&&u.z){q=d.e
q=q===B.j.dJ(q)?A.au(q,!1):A.au(q,!0)
r=u.a.d.a.ay.h(0,r)
if(r==null)r=0
return new C.IY(d,e,q,new C.Se(r,new C.cRJ(u,d),d.c,t),t)}if(p!=null){q=u.a.d.a.at.h(0,q)
w=q==null?t:J.i(q,r)
if(w==null)w=0
if(p==="open")return new C.IY(d,e,s,D.cy9,t)
if(w>g){r=d.e
r="Vem com o menu, "+(r===B.j.dJ(r)?A.au(r,!1):A.au(r,!0))+" cada a mais"}else r=s
return new C.IY(d,e,r,w===0?A.ar(new C.amM("Inclu\xeddo, "+g,t),new C.cRK(u,f,d,g),t):new C.Se(w,new C.cRL(u,f,d,g),d.c,t),t)}v=d.e
v=v===B.j.dJ(v)?A.au(v,!1):A.au(v,!0)
q=u.a.d.a.at.h(0,q)
r=q==null?t:J.i(q,r)
if(r==null)r=0
return new C.IY(d,e,v,new C.Se(r,new C.cRM(u,f,d),d.c,t),t)},
alc(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=A.a([],x.t)
for(w=h.gEc(),v=w.length,u=!0,t=0;t<w.length;w.length===v||(0,A.G)(w),++t){s=w[t]
r=h.a.d.a.as.h(0,s.a)
if(r==null)r=0
if(u){q=s.c
g.push(new A.kh([q+", o teu",s,0,1]))
if(r>1){p=r-1
g.push(new A.kh([q+", "+p,s,1,p]))}u=!1}else{q=s.c
g.push(new A.kh([r===1?q:q+", "+r,s,0,r]))}}w=x.p
v=A.a([],w)
for(q=A.cp(g,0,x.r),p=J.ab(q.a),o=q.b,q=new A.aS(p,o,A.w(q).i("aS<1>"));q.p();){n={}
m=q.c
m=m>=0?new A.S(o+m,p.gB(p)):A.af(A.bp())
n.a=null
l=m.b
n.a=l
k=l.a
j=k[0]
i=h.a.d.a.ax.h(0,k[1].a)
if(i==null)i=B.ad
v.push(new C.aIA(j,m.a===0,J.y0(i,k[2]).iI(0,k[3]).h2(0,new C.cRC(),new C.cRD()),new C.cRE(n,h),null))}w=A.a([D.bOZ,new A.I(B.bu,A.x(v,B.r,B.h,B.i),null)],w)
v=h.a.d.a
if(!v.r&&v.gjM()>1)w.push(D.bQa)
return w},
aZd(d,e){var w=$.ae(),v=this.c
v.toString
return A.bA(null,new C.cRH(d,new A.aO(new A.bO(e,B.aL,B.aE),w)),!1,v,!0,!0,null,x.N)},
bsS(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=d.length,h=i===0?j:d[B.k.a8(k.y,0,i-1)]
i=x.p
w=A.a([D.bPh,D.bP7],i)
if(h!=null){v=A.a([],x.x)
for(u=d.length,t=0;s=d.length,t<s;d.length===u||(0,A.G)(d),++t)v.push(new A.e6(d[t].a,0,!1,!1))
v=A.nH(!0,32,20,new C.cSa(k),B.k.a8(k.y,0,s-1),v)
u=A.a([],i)
for(s=A.cp(h.b,0,x.i),r=J.ab(s.a),q=s.b,s=new A.aS(r,q,A.w(s).i("aS<1>"));s.p();){p={}
o=s.c
o=o>=0?new A.S(q+o,r.gB(r)):A.af(A.bp())
p.a=null
n=p.a=o.b
m=n.e
m=m===B.j.dJ(m)?A.au(m,!1):A.au(m,!0)
l=k.a.d.a.ay.h(0,n.a)
if(l==null)l=0
u.push(new C.IY(n,o.a===0,m,new C.Se(l,new C.cSb(p,k),n.c,j),j))}u.push(B.cC)
B.e.n(w,A.a([B.R,v,new A.I(B.bu,A.x(u,B.r,B.h,B.i),j)],i))}w.push(D.bQr)
B.e.n(w,k.alc())
return w},
btI(a5,a6,a7,a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=A.a([],x.P)
for(w=a5.length,v=J.bP(a6),u=x.s,t=0;t<a5.length;a5.length===w||(0,A.G)(a5),++t){s=a5[t]
r=s.a
q=a2.a.d.a.as.h(0,r)
if(q==null)q=0
p=A.a([],u)
for(o=v.gU(a6);o.p();){n=o.gB(o)
if(a7.a_X(n.a,r,a8,a2.a.d.a.gPM())!=null)p.push(n.c)}o=p.length
if(o===0)p=a3
else{o=o<=1?B.e.h3(p):B.e.Z(B.e.cA(p,0,o-1),", ")+" e "+B.e.ga4(p)
p=p.length===1?"inclu\xeddo":"inclu\xeddos"
p=o+" "+p}o=a2.a.d.a.gPM()
if(s.ax&&o&&s.ch!=null){o=s.ch
o.toString}else o=s.e
a4.push(new A.bV(s.c+", "+q,p,q*o))
p=a2.a.d.a.at.h(0,r)
p=J.q2(p==null?N.pD:p)
p=p.gU(p)
while(p.p()){o=p.gB(p)
m=A.dI(v.bK(a6,new C.cS4(o)))
if(m==null||o.b<=0)continue
l=a7.a_X(m.a,r,a8,a2.a.d.a.gPM())
o=o.b
k=E.dwY(m,o,q,l)
if(k<=0)continue
n=m.c
if(l==="per_person")o-=q
a4.push(new A.bV(n+", "+o,"Por pessoa",k))}}j=B.e.bW(a4,0,new C.cS5())
w=A.a([],x.W)
for(u=a2.a.d.a.ay,u=new A.e1(u,A.w(u).i("e1<1,2>")).gU(0);u.p();){i=u.d
r=i.b
if(r>0){h=A.dI(v.bK(a6,new C.cS6(i)))
if(h!=null)w.push(new A.S(h,r))}}g=B.e.bW(w,0,new C.cS7())
v=A.f("Est\xe1 tudo?",a3,a3,a3,a3,B.fN,a3,a3)
u=a2.a.d.a
r=x.p
u=A.a([new A.I(D.awk,v,a3),new A.I(I.wi,A.f(u.b+", "+E.mH(u.d)+" "+a2.a.d.a.e,a3,a3,a3,a3,B.cz,a3,a3),a3)],r)
if(a2.gxZ()&&a2.a.d.a.x==="ok"){v=A.W(6)
u.push(new A.I(B.d0,A.v(a3,A.x(A.a([A.f("O jantar \xe9 "+E.mH(a2.a.d.a.d).toLowerCase()+": pagas j\xe1",a3,a3,a3,a3,D.ca5,a3,a3),B.an,A.f("A mesa fica guardada 15 min, at\xe9 \xe0s "+a2.xy(a2.gUY())+". Sem pagamento, fica livre.",a3,a3,a3,a3,B.cz,a3,a3)],r),B.A,B.h,B.i),B.m,a3,a3,new A.L(B.l8,a3,a3,v,a3,a3,B.x),a3,a3,a3,B.dx,a3,a3,a3),a3))}u.push(D.bPd)
v=A.a([],r)
for(p=A.cp(a4,0,x.q),o=J.ab(p.a),n=p.b,p=new A.aS(o,n,A.w(p).i("aS<1>"));p.p();){f=p.c
f=f>=0?new A.S(n+f,o.gB(o)):A.af(A.bp())
e=f.b
v.push(new C.aja(e.a,e.b,e.c,f.a===0,!1,a3))}v.push(B.cC)
v.push(new C.anN("Total",j,a3))
v.push(B.am)
v.push(new A.d0(B.b7,a3,a3,new C.Jh("Mudar",new C.cS8(a2),!1,!0,a3),a3))
u.push(new A.I(B.bu,A.x(v,B.C,B.h,B.i),a3))
if(w.length!==0){v=A.a([],r)
for(w=A.cp(w,0,x.c),p=J.ab(w.a),o=w.b,w=new A.aS(p,o,A.w(w).i("aS<1>"));w.p();){n=w.c
n=n>=0?new A.S(o+n,p.gB(p)):A.af(A.bp())
d=n.b
f=d.b
a0=d.a
a1=a0.c
if(f>1)a1=a1+", "+f
f=a0.e*f
v.push(new C.aja(a1,"Pediste tu, "+(f===B.j.dJ(f)?A.au(f,!1):A.au(f,!0))+": s\xf3 tu por agora",f,n.a===0,!0,a3))}v.push(B.cC)
v.push(new C.anN("Total",g,a3))
w=A.x(v,B.C,B.h,B.i)
B.e.n(u,A.a([D.bPx,new A.I(B.bu,w,a3),new A.I(Q.PZ,A.f("Quem pede fica com ele. Se ningu\xe9m o pagar "+(a2.gxZ()?"at\xe9 \xe0s "+a2.xy(a2.ga8g()):"at\xe9 "+E.mH(a2.a.d.a.d.cm(-1728e8)))+", sai da reserva e podem pedi-lo \xe0 mesa.",a3,a3,a3,a3,B.cz,a3,a3),a3)],r))}if(a2.gxZ())w=new A.a9(Date.now(),0,!1).fh(a2.gaxD(0).cm(-864e8))?"O jantar \xe9 daqui a menos de 24 h: depois de pagares, j\xe1 n\xe3o h\xe1 reembolso.":"O jantar \xe9 daqui a menos de 48 h: se cancelares depois de pagar, 20 % ficam para "+a2.a.d.a.b+". A menos de 24 h j\xe1 n\xe3o h\xe1 reembolso."
else w="Podes mudar at\xe9 12 h antes ("+E.mH(a2.gamo())+" "+a2.xy(a2.gamo())+"). Depois de pagares, tens 48 h para cancelar e receber tudo de volta. A menos de 24 h do jantar j\xe1 n\xe3o h\xe1 reembolso."
u.push(new A.I(B.eD,A.f(w,a3,a3,a3,a3,B.cz,a3,a3),a3))
if(a2.gA7()&&a2.a.d.a.x==="ok"){w=A.W(6)
v=A.aX(B.cx,B.K,1)
u.push(new A.I(B.d0,A.v(a3,A.z(A.a([D.bOO,B.af,A.T(A.x(A.a([A.f("Pagas a partir de "+E.mH(a2.a.d.a.d.cm(-5184e9)),a3,a3,a3,a3,D.cao,a3,a3),B.an,D.cj9],r),B.A,B.h,B.i),1)],r),B.A,B.h,B.i,0,a3),B.m,a3,a3,new A.L(B.eB,a3,v,w,a3,a3,B.x),a3,a3,a3,B.dx,a3,a3,a3),a3))}w=a2.as
if(w!=null)u.push(new A.I(B.eD,A.f(w,a3,a3,a3,a3,F.acW,a3,a3),a3))
u.push(D.bPQ)
w=A.a([A.f(A.au(a9+b0,!0),a3,a3,a3,a3,P.AI,a3,a3)],r)
if(b0>0)w.push(A.f("Inclui "+A.au(b0,!0)+" de taxa de servi\xe7o",a3,a3,a3,a3,B.cz,a3,a3))
u.push(new A.I(B.d0,A.z(A.a([D.aD1,A.x(w,B.ch,B.h,B.i)],r),B.ch,B.h,B.i,0,a3),a3))
return u},
Bf(d){var w=0,v=A.n(x.B),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$Bf=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:p=r.gN()
o=p.V(0,$.cG().gaZ(),x.Z)
n=r.a.d.a
m=n.d
w=3
return A.d(J.dpl(o,n.f,m,B.dW,"Jantar na "+n.b),$async$Bf)
case 3:l=f
t=5
w=8
return A.d(o.aif(l.a,A.a([B.dW],x.h)),$async$Bf)
case 8:t=2
w=7
break
case 5:t=4
k=s.pop()
w=7
break
case 4:w=2
break
case 7:t=10
n=$.O().b
n===$&&A.b()
m=x.z
w=13
return A.d(n.R("events").be(0,A.U(["event_format","fora","ceremony_time",r.a.d.a.e],m,m)).T("id",l.a),$async$Bf)
case 13:t=2
w=12
break
case 10:t=9
j=s.pop()
w=12
break
case 9:w=2
break
case 12:n=$.bc()
m=p.V(0,n,x.D).b
w=(m==null?null:m.e)===B.fk?14:15
break
case 14:w=16
return A.d(p.V(0,n.gaZ(),x.A).Bv(),$async$Bf)
case 16:case 15:u=l
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Bf,v)},
vq(d){return this.b6l(d)},
b6l(d){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h
var $async$vq=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(q.Q){w=1
break}q.m(new C.cRN(q))
t=4
m=q.a.d.a
w=m.w==null?7:8
break
case 7:h=m
w=9
return A.d(q.Bf(0),$async$vq)
case 9:h.w=f
case 8:m=q.a.d
w=10
return A.d(C.d91(m.a,m.b),$async$vq)
case 10:p=f
m=q.a.d.a
m.Q=p
w=11
return A.d(A.aq2(m.a),$async$vq)
case 11:m=q.gN()
m.ab($.iA())
if(q.c==null){r=[1]
w=5
break}w=p.a!=="confirmed"?12:14
break
case 12:q.m(new C.cRO(q))
w=13
break
case 14:w=q.gA7()?15:17
break
case 15:q.m(new C.cRP(q))
w=16
break
case 17:w=(d||p.w)&&p.d!=null?18:20
break
case 18:l=q.c
l.toString
k=p.d
k.toString
w=21
return A.d(A.ra(l,m,k,null,new C.cRQ(),null),$async$vq)
case 21:o=f
if(q.c==null){r=[1]
w=5
break}q.m(new C.cRR(q,o))
w=19
break
case 20:q.m(new C.cRS(q))
case 19:case 16:case 13:m=q.c
w=m!=null?22:23
break
case 22:w=24
return A.d(E.a27(m,"Lembramos os pagamentos e avisamos no dia.","Avisamos-te da reserva"),$async$vq)
case 24:case 23:r.push(6)
w=5
break
case 4:t=3
i=s.pop()
m=A.aa(i)
if(m instanceof C.Pt){n=m
if(q.c!=null)q.m(new C.cRT(q,n))}else if(q.c!=null)q.m(new C.cRU(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.m(new C.cRV(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$vq,v)},
XP(){var w=0,v=A.n(x.H),u,t=this,s,r,q
var $async$XP=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:r=t.a.d.a.Q
q=r==null?null:r.d
if(q==null){w=1
break}r=t.c
r.toString
w=3
return A.d(A.ra(r,t.gN(),q,null,new C.cS2(),null),$async$XP)
case 3:s=e
if(t.c!=null&&J.q(s,"paid"))t.m(new C.cS3(t))
case 1:return A.l(u,v)}})
return A.m($async$XP,v)},
bdC(){var w,v=this.a.d.a.w
if(v!=null){w=this.c
w.toString
A.dn6(w,v)}},
btG(){var w=this.c
w.toString
return A.ah(w,!1).bg()},
biZ(){var w=this.c
w.toString
A.ah(w,!1).bg()
w=this.c
w.toString
A.ac(w).ag("/bookings",null,x.X)},
b3N(b2,b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6="Mesa reservada",a7="Convidar",a8="Ver reserva",a9="Pagar agora",b0=-1728e8,b1=a4.c
b1.toString
w=x.w
v=A.aK(b1,B.aI,w).w.r.b
b1=a4.at
u=b1===D.Lf
t=b1===D.aeU
s=b1===D.aeT
r=a4.a.d.a.r
b1=!u
q=b1&&!t&&!s&&a4.gxZ()
if(u)if(r){p=a4.a.d.a.gjM()===1?"O teu menu est\xe1 pago":"Os teus menus est\xe3o pagos"
o=p}else o=a6
else if(t)o="Pedido enviado"
else{p=q?"Mesa guardada":a6
o=p}if(u)if(r){p=a4.a.d.a.gjM()===1?"O teu. Faltam os outros convidados.":"O teu e os de quem trazes. Faltam os outros convidados."
n=p}else n="Os menus est\xe3o pagos. Agora convida quem vem."
else if(t){p=a4.a.d.a
p="S\xe3o "+p.f+" pessoas: "+p.b+" confirma se tem mesa. Ainda n\xe3o pagaste nada."
n=p}else{if(s)p=a4.a.d.a.b+" tem lugar: j\xe1 est\xe1 confirmada. Ainda n\xe3o pagaste nada."
else{p=a4.a
if(q)p=p.d.a.b+" tem lugar. Paga at\xe9 \xe0s "+a4.xy(a4.gUY())+" para a mesa ficar tua."
else{p=p.d.a
p=p.b+" tem lugar: j\xe1 est\xe1 confirmada. Pagas at\xe9 "+E.mH(p.d.cm(b0))+"."}}n=p}p=A.f(a4.a.d.a.gbEf(),a5,a5,a5,a5,B.bp,a5,a5)
m=E.mH(a4.a.d.a.d)
l=a4.a.d.a
l=A.a([new A.S("Evento",p),new A.S("Quando",A.f(m+" "+l.e,a5,a5,a5,a5,B.bp,a5,a5)),new A.S("Pessoas",A.f(""+l.f+", contigo",a5,a5,a5,a5,B.bp,a5,a5))],x.I)
if(!u||!r){if(t||q)p=new C.an1(q?"Guardada":"\xc0 espera",!0,a5)
else p=D.cye
l.push(new A.S("Estado",p))}if(!u||!r)l.push(new A.S("Quem paga",A.f(a4.a.d.a.r?"Cada um o seu":"Pagas tu",a5,a5,a5,a5,B.bp,a5,a5)))
if(u)p=r?"Pagaste":"Pago"
else if(a4.a.d.a.r)p="A tua parte"
else p=s||t?"A pagar":"Por pagar"
if(b1&&!s&&!t){m=A.au(b2,!0)
k=q?"at\xe9 \xe0s "+a4.xy(a4.gUY()):"at\xe9 "+E.mH(a4.a.d.a.d.cm(b0))
k=m+", "+k
m=k}else m=A.au(b2,!0)
k=x.p
m=A.a([A.f(m,a5,a5,a5,a5,A.aG(a5,a5,b1&&!s&&!t?B.ie:B.z,a5,a5,a5,a5,a5,a5,a5,B.cq,14,a5,a5,B.B,a5,a5,!0,a5,a5,a5,a5,a5,a5,a5,a5),a5,a5)],k)
if(b3>0){if(u&&r){j=a4.a.d.a.gjM()
i=a4.a.d.a.gjM()===1?"menu":"menus"
i=""+j+" "+i+", i"
j=i}else j="I"
m.push(A.f(j+"nclui "+A.au(b3,!0)+" de taxa de servi\xe7o",a5,a5,a5,a5,B.cz,a5,a5))}l.push(new A.S(p,A.x(m,B.ch,B.h,B.i)))
p=A.a([],x.L)
if(t){m=a4.a.d.a
p.push(new A.S(m.b+" responde em 24 h","Grupos a partir de "+m.y+" pessoas. Avisamos-te quando aceitar."))}p.push(new A.S("Convida quem vem",a4.a.d.a.r?"Cada um escolhe o seu menu na app.":"Cada um v\xea o menu que lhe calhou e pode mudar."))
if(a4.gA7())p.push(new A.S("Pagas a partir de "+E.mH(a4.a.d.a.d.cm(-5184e9)),"60 dias antes do jantar. Avisamos-te nesse dia."))
m=a4.gxZ()?"At\xe9 \xe0s "+a4.xy(a4.ga8g()):"At\xe9 "+E.mH(a4.a.d.a.d.cm(b0))
p.push(new A.S(m,a4.a.d.a.r?"Quem n\xe3o pagar sai da reserva. Se ningu\xe9m pagar, a reserva cancela.":"Sem pagamento at\xe9 l\xe1, cancelamos a reserva."))
m=A.bY(new A.mO(!0,A.yH(u?B.fU:B.lm,3,a5,120),a5),a5,a5)
j=A.f(o,a5,a5,a5,a5,B.fN,B.a5,a5)
i=A.f(n,a5,a5,a5,a5,B.j7,B.a5,a5)
h=A.W(6)
g=A.a([],k)
for(l=A.cp(l,0,x.J),f=J.ab(l.a),e=l.b,l=new A.aS(f,e,A.w(l).i("aS<1>"));l.p();){d=l.c
d=d>=0?new A.S(e+d,f.gB(f)):A.af(A.bp())
a0=d.b
d=d.a===0?a5:B.va
g.push(A.v(a5,A.z(A.a([A.f(a0.a,a5,a5,a5,a5,B.G,a5,a5),B.a3,new A.b7(1,B.ac,new A.d0(B.dT,a5,a5,a0.b,a5),a5)],k),B.A,B.h,B.i,0,a5),B.m,a5,B.iK,new A.L(a5,a5,d,a5,a5,a5,B.x),a5,a5,a5,B.c_,a5,a5,a5))}m=A.a([B.h3,m,B.R,j,B.au,i,B.bs,A.v(a5,A.x(g,B.r,B.h,B.i),B.m,a5,a5,new A.L(B.ab,a5,a5,h,a5,a5,B.x),a5,a5,a5,B.d5,a5,a5,a5)],k)
if(u&&r){l=A.T(A.f(""+a4.a.d.a.gjM()+" de "+a4.a.d.a.f+" menus pagos",a5,a5,a5,a5,B.Q,a5,a5),1)
l=A.z(A.a([l,A.f(a4.gxZ()?"at\xe9 \xe0s "+a4.xy(a4.ga8g()):"at\xe9 "+E.mH(a4.a.d.a.d.cm(b0)),a5,a5,a5,a5,B.cz,a5,a5)],k),B.r,B.h,B.i,0,a5)
j=a4.a
i=j.d.a
if(i.f===0){i=j
j=0}else{j=i.gjM()
i=a4.a
j/=i.d.a.f}i=i.d.a
B.e.n(m,A.a([B.hu,D.cn_,B.N,l,B.N,new A.jA(j,10,a5,a5,a5),B.N,A.f("Faltam "+(i.f-i.gjM())+" convidados. Quem n\xe3o pagar at\xe9 l\xe1 sai da reserva; os outros v\xe3o na mesma.",a5,a5,a5,a5,B.cz,a5,a5)],k))}if(b1)l=s||t
else l=!1
if(l){l=A.a([B.hu,D.cpb,B.am],k)
for(p=A.cp(p,0,x.O),j=J.ab(p.a),i=p.b,p=new A.aS(j,i,A.w(p).i("aS<1>"));p.p();){h=p.c
h=h>=0?new A.S(i+h,j.gB(j)):A.af(A.bp())
a1=h.a
a2=h.b
h=a1===0?a5:G.eL
l.push(A.v(a5,A.z(A.a([A.v(B.E,A.f(""+(a1+1),a5,a5,a5,a5,D.ada,a5,a5),B.m,a5,a5,B.ML,a5,28,a5,a5,a5,a5,28),B.a3,new A.b7(1,B.ac,A.x(A.a([A.f(a2.a,a5,a5,a5,a5,B.Q,a5,a5),B.an,A.f(a2.b,a5,a5,a5,a5,B.cz,a5,a5)],k),B.A,B.h,B.i),a5)],k),B.A,B.h,B.i,0,a5),B.m,a5,a5,new A.L(a5,a5,h,a5,a5,a5,B.x),a5,a5,a5,B.c_,a5,a5,a5))}l.push(B.N)
l.push(D.cjP)
B.e.n(m,l)}if(b1&&!s&&!t)B.e.n(m,A.a([B.R,A.f(q?"O jantar \xe9 "+E.mH(a4.a.d.a.d).toLowerCase()+": sem pagamento em 15 min, a mesa fica livre para outros.":"Sem pagamento at\xe9 l\xe1, cancelamos a reserva. Lembramos-te 7 dias antes, 3 dias antes e no \xfaltimo dia.",a5,a5,a5,a5,B.cz,a5,a5)],k))
if(u)a3=A.a([new C.Am(a7,a4.ga7l(),!0,a5),B.ag,new C.Jh(a8,a4.ga8d(),!0,!1,a5)],k)
else if(s||t){b1=A.a([A.z(A.a([A.T(new C.Jh(a8,a4.ga8d(),!0,!1,a5),1),B.af,A.T(new C.Am(a7,a4.ga7l(),!0,a5),1)],k),B.r,B.h,B.i,0,a5)],k)
a3=b1}else{b1=a4.gbtH()
b1=q?A.a([new C.Am(a9,b1,!0,a5)],k):A.a([new C.Am(a9,b1,!0,a5),B.ag,new C.Jh(a7,a4.ga7l(),!0,!1,a5),B.am,A.bY(A.ar(D.bPI,a4.ga8d(),a5),a5,a5)],k)
a3=b1}b1=a4.c
b1.toString
b1=A.hY(0,A.d6(m,a5,new A.Z(20,v+84,20,A.aK(b1,B.aI,w).w.r.d+220),a5,!1,!1))
m=A.bR(a5,new C.alO(a4.a.d.a,v,a5,a4.gbtF(),a5),a5,a5,0,0,0,a5)
p=a4.c
p.toString
if(A.aK(p,B.aI,w).w.r.d>20){p=a4.c
p.toString
w=A.aK(p,B.aI,w).w.r.d}else w=20
p=A.W(35)
return A.iY(a5,B.u,A.bn(B.ak,A.a([b1,m,A.bR(w,A.v(a5,A.x(a3,B.C,B.h,B.I),B.m,a5,a5,new A.L(B.u,a5,a5,p,B.fB,a5,B.x),a5,a5,a5,B.es,a5,a5,a5),a5,a5,20,20,a5,a5)],k),B.y,B.as,a5),a5,!1,a5,a5)}}
C.alO.prototype={
t(d){var w,v,u,t=this,s=null,r=t.e,q=r==null,p=q?20:8,o=x.p,n=A.a([],o)
q=!q
if(q)n.push(A.bk(s,!0,s,A.ar(B.uf,r,s),!1,s,s,s,!1,s,!1,s,s,s,s,s,s,s,s,"Voltar",s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.aa,s))
if(q)n.push(B.cj)
r=t.c
n.push(new C.a0w(r.c,52,s))
n.push(B.a3)
q=A.f(r.b,1,B.O,s,s,B.Q,s,s)
w=E.mH(r.d)
v=r.e
r=r.f
u=r===1?"pessoa":"pessoas"
n.push(A.T(A.x(A.a([q,B.an,A.f(w+" "+v+", "+r+" "+u,1,B.O,s,s,B.cz,s,s)],o),B.A,B.h,B.i),1))
r=t.f
if(r!=null)n.push(A.bk(s,!0,s,A.ar(D.c2q,r,s),!1,s,s,s,!1,s,!1,s,s,s,s,s,s,s,s,"Fechar",s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.aa,s))
return A.v(s,A.z(n,B.r,B.h,B.i,0,s),B.m,s,s,B.ia,s,s,s,new A.Z(p,t.d+10,8,10),s,s,s)}}
C.aWm.prototype={
t(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([],n)
for(w=this.c,v=this.d,u=w>=1,t=0;t<3;++t){s=A.a([],n)
if(t>0)s.push(B.b6)
if(t>w)r=v&&t===1&&u
else r=!0
r=r?B.P:B.bL
q=new A.b3(2,2)
q=A.en(o,o,o,B.aH,new A.L(r,o,o,new A.cg(q,q,q,q),o,o,B.x),B.ig,o,4,o,o,o)
r=D.byq[t]
p=t<w||t===w?B.P:B.z
s.push(new A.b7(1,B.ac,A.x(A.a([q,B.au,A.f(r,o,o,o,o,new A.Q(!0,p,o,o,o,o,11,B.B,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o)],n),B.A,B.h,B.i),o))
B.e.n(m,s)}return new A.I(B.d0,A.z(m,B.r,B.h,B.i,0,o),o)}}
C.a0w.prototype={
t(d){var w=null,v=this.d,u=A.W(6),t=this.c
t=t==null?w:A.h5(t,w,B.ba,w,w,w,w)
return A.v(w,t,B.ce,w,w,new A.L(B.ab,w,w,u,B.ef,w,B.x),w,v,w,w,w,w,v)}}
C.IY.prototype={
t(d){var w=this,v=null,u=w.d?v:G.eL,t=w.c,s=x.p
return A.v(v,A.z(A.a([new C.a0w(t.y,40,v),B.a3,A.T(A.x(A.a([A.f(t.c,v,v,v,v,B.Q,v,v),B.an,A.f(w.e,v,v,v,v,B.cz,v,v)],s),B.A,B.h,B.i),1),B.a7,w.f],s),B.r,B.h,B.i,0,v),B.m,v,v,new A.L(v,v,u,v,v,v,B.x),v,v,v,B.bU,v,v,v)}}
C.amM.prototype={
t(d){var w=null,v=A.W(6)
return A.v(w,A.f(this.c,w,w,w,w,D.ada,w,w),B.m,w,w,new A.L(B.cx,w,w,v,w,w,B.x),w,w,w,D.PI,w,w,w)}}
C.Se.prototype={
axC(d,e,f){var w=null,v=f==null?0.35:1
return A.bk(w,!0,w,A.ar(A.eG(A.v(w,A.b2(d,B.z,w,w,16),B.m,w,w,B.em,w,32,w,w,w,w,32),v),f,w),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,e,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.aa,w)},
t(d){var w,v=this,u=null,t=v.e,s=v.c,r=s>0?new C.cQr(v):u
r=v.axC(B.hh,"Menos "+t,r)
w=A.aB(A.f(""+s,u,u,u,u,B.m5,B.a5,u),u,32)
s=s<99?new C.cQs(v):u
return A.z(A.a([r,w,v.axC(B.cT,"Mais "+t,s)],x.p),B.r,B.h,B.I,0,u)}}
C.aIA.prototype={
t(d){var w=this,v=null,u=w.d?v:G.eL,t=x.p,s=A.T(A.x(A.a([A.f(w.c,v,v,v,v,B.Q,v,v),B.an,D.cfk],t),B.A,B.h,B.i),1),r=w.e,q=r.length===0,p=q?B.cx:B.l8,o=A.W(6)
if(q)r="Nenhuma"
return A.bk(v,!0,v,A.ar(A.v(v,A.z(A.a([s,B.a7,new A.eb(D.aiS,A.v(v,A.f(r,1,B.O,v,v,A.aG(v,v,q?B.dV:B.ie,v,v,v,v,v,v,v,v,13,v,v,B.B,v,v,!0,v,v,v,v,v,v,v,v),v,v),B.m,v,v,new A.L(p,v,v,o,v,v,B.x),v,v,v,D.PI,v,v,v),v)],t),B.r,B.h,B.i,0,v),B.m,v,v,new A.L(v,v,u,v,v,v,B.x),v,v,v,B.c_,v,v,v),w.f,v),!1,v,v,v,!1,v,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,B.aa,v)}}
C.akq.prototype={
t(d){var w=null,v=this.d,u=v?B.P:B.ab,t=A.W(6)
return A.T(A.bk(w,!0,w,A.ar(A.en(B.E,A.f(this.c,w,w,w,w,A.aG(w,w,v?B.u:B.z,w,w,w,w,w,w,w,w,14,w,w,B.B,w,w,!0,w,w,w,w,w,w,w,w),w,w),w,B.aH,new A.L(u,w,w,t,w,w,B.x),B.eP,w,38,w,w,w),this.e,w),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v,w,w,w,w,w,w,B.aa,w),1)}}
C.aja.prototype={
t(d){var w,v,u=this,t=null,s=u.f?t:G.eL,r=x.p,q=A.a([],r)
if(u.r)B.e.n(q,A.a([A.v(t,B.ly,B.m,t,t,K.qV,t,24,t,t,t,t,24),B.a3],r))
w=A.a([A.f(u.c,t,t,t,t,B.Q,t,t)],r)
v=u.d
if(v!=null)B.e.n(w,A.a([B.an,A.f(v,t,t,t,t,B.cz,t,t)],r))
q.push(A.T(A.x(w,B.A,B.h,B.i),1))
q.push(B.a3)
q.push(A.f(A.au(u.e,!0),t,t,t,t,B.m5,t,t))
return A.v(t,A.z(q,B.r,B.h,B.i,0,t),B.m,t,t,new A.L(t,t,s,t,t,t,B.x),t,t,t,B.c_,t,t,t)}}
C.anN.prototype={
t(d){var w=null
return new A.I(B.bU,A.z(A.a([A.T(A.f(this.c,w,w,w,w,B.G,w,w),1),A.f(A.au(this.d,!0),w,w,w,w,B.m5,w,w)],x.p),B.r,B.h,B.i,0,w),w)}}
C.an1.prototype={
t(d){var w=null,v=this.d,u=v?B.l8:B.cx,t=A.W(4)
return A.v(w,A.f(this.c,w,w,w,w,A.aG(w,w,v?B.ie:B.dV,w,w,w,w,w,w,w,w,12,w,w,B.B,w,w,!0,w,w,w,w,w,w,w,w),w,w),B.m,w,w,new A.L(u,w,w,t,w,w,B.x),w,w,w,B.hN,w,w,w)}}
C.Am.prototype={
t(d){var w=null,v=this.e,u=v?52:44,t=A.ca(B.P,w,w,B.u,B.aX,B.Q3,A.e7(A.W(v?23:14),B.a8),w,w,B.d9)
return A.aB(new A.aq(A.bE(A.f(this.c,w,w,w,w,w,w,w),this.d,t),w),u,w)}}
C.Jh.prototype={
t(d){var w,v,u,t=this,s=null,r=t.f
if(r)w=32
else w=t.e?52:44
v=r?14:18
if(r)u=6
else u=t.e?23:14
u=A.e7(A.W(u),B.a8)
v=A.fu(s,s,s,s,s,s,s,s,s,B.z,s,B.aX,new A.Z(v,0,v,0),s,u,B.b9,s,s,A.aG(s,s,s,s,s,s,s,s,"LouisGeorgeCafe",B.cU,s,r?13:15,s,s,B.B,s,s,!0,s,s,s,s,s,s,s,s),s)
return A.aB(new A.aq(A.fG(A.f(t.c,s,s,s,s,s,s,s),t.d,v),s),w,s)}}
C.aKI.prototype={
t(d){var w=this,v=null,u=A.aK(d,B.aI,x.w).w.r.d,t=u>20?u:20,s=A.W(35),r=x.p
return A.bR(t,A.v(v,A.z(A.a([A.T(A.x(A.a([A.f(w.c,1,B.O,v,v,B.jW,v,v),A.f(w.d,v,v,v,v,B.AH,v,v)],r),B.A,B.h,B.I),1),B.a3,new C.Am(w.e,w.f,!0,v)],r),B.r,B.h,B.i,0,v),B.m,v,v,new A.L(B.u,v,v,s,B.fB,v,B.x),v,76,v,D.awF,v,v,v),v,v,20,20,v,v)}}
C.aQW.prototype={
t(d){var w,v=this,u=null,t=A.aK(d,B.aI,x.w).w.r.d,s=t>20?t:20,r=A.W(35),q=v.f,p=q?"Um momento\u2026":v.c
p=A.a([new C.Am(p,q?u:v.r,!0,u)],x.p)
w=v.d
if(w!=null){q=q?u:v.w
p.push(A.ar(new A.I(B.rB,A.f(w,u,u,u,u,M.KB,B.a5,u),u),q,u))}q=v.e
if(q!=null)p.push(new A.I(D.axk,A.f(q,u,u,u,u,B.cz,B.a5,u),u))
return A.bR(s,A.v(u,A.x(p,B.C,B.h,B.I),B.m,u,u,new A.L(B.u,u,u,r,B.fB,u,B.x),u,u,u,D.avf,u,u,u),u,u,20,20,u,u)}}
var z=a.updateTypes(["~()","E<~>()"])
C.cRI.prototype={
$0(){},
$S:0}
C.cRW.prototype={
$0(){var w=this.a,v=this.b
w.w=v
w.x=this.c
w.y=v===1?0:w.y
w.as=null},
$S:0}
C.cSc.prototype={
$1(d){if(this.a.c!=null)A.ah(this.b,!1).bg()},
$S:6}
C.cSf.prototype={
$2(d,e){if(!d)this.a.alE()},
$S:155}
C.cSd.prototype={
$0(){var w=this.a
return w.vq(w.a.d.a.x==="ok"&&!w.gA7())},
$S:0}
C.cSe.prototype={
$0(){return this.a.vq(!1)},
$S:0}
C.cS_.prototype={
$1(d){var w=this.a
return w.m(new C.cRZ(w,d,this.b))},
$S:8}
C.cRZ.prototype={
$0(){var w=this.a,v=this.b
w.y=v
if(w.a.d.a.gjM()===1)w.z=this.c[v].a==="Entradas"},
$S:0}
C.cS0.prototype={
$0(){var w=this.a
return w.m(new C.cRY(w))},
$S:0}
C.cRY.prototype={
$0(){return this.a.z=!1},
$S:0}
C.cS1.prototype={
$0(){var w=this.a
return w.m(new C.cRX(w))},
$S:0}
C.cRX.prototype={
$0(){return this.a.z=!0},
$S:0}
C.cRJ.prototype={
$1(d){return this.a.a.d.a.aiM(this.b.a,d)},
$S:8}
C.cRK.prototype={
$0(){var w=this
return w.a.a.d.a.a38(w.b.a,w.c.a,w.d+1)},
$S:0}
C.cRL.prototype={
$1(d){var w=this,v=w.a.a.d,u=d<=w.d?0:d
return v.a.a38(w.b.a,w.c.a,u)},
$S:8}
C.cRM.prototype={
$1(d){return this.a.a.d.a.a38(this.b.a,this.c.a,d)},
$S:8}
C.cRC.prototype={
$1(d){return B.f.C(d).length!==0},
$S:5}
C.cRD.prototype={
$0(){return""},
$S:18}
C.cRE.prototype={
$0(){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o,n
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:p=t.b
o=t.a
n=p.a.d.a.ax.h(0,o.a.a[1].a)
if(n==null)n=B.ad
s=A.dI(J.y0(n,o.a.a[2]))
if(s==null)s=""
w=3
return A.d(p.aZd(o.a.a[0],s),$async$$0)
case 3:r=e
if(r==null){w=1
break}for(q=o.a.a[2];n=o.a.a,q<n[2]+n[3];++q)p.a.d.a.aPn(n[1].a,q,r)
case 1:return A.l(u,v)}})
return A.m($async$$0,v)},
$S:1}
C.cRH.prototype={
$1(d){var w=null,v=this.b,u=x.p
return A.bM(!0,new A.I(new A.Z(20,26,20,16+A.aK(d,B.fQ,x.w).w.f.d),A.x(A.a([D.chX,B.am,A.f(this.a,w,w,w,w,B.cz,w,w),B.Y,A.cv(w,B.ad,!0,w,!0,B.y,w,A.cA(),v,w,w,w,w,w,2,D.aIM,B.a2,!0,w,!0,w,!1,w,B.aF,w,w,w,w,w,w,200,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,B.ar,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.aC,w,B.b2,w,w,w,w),B.R,A.z(A.a([A.T(new C.Jh("Nenhuma",new C.cRF(d),!1,!1,w),1),B.af,A.T(new C.Am("Guardar",new C.cRG(d,v),!1,w),1)],u),B.r,B.h,B.i,0,w)],u),B.C,B.h,B.I),w),w,B.a4,!1)},
$S:32}
C.cRF.prototype={
$0(){return A.ah(this.a,!1).af("")},
$S:0}
C.cRG.prototype={
$0(){return A.ah(this.a,!1).af(B.f.C(this.b.a.a))},
$S:0}
C.cSa.prototype={
$1(d){var w=this.a
return w.m(new C.cS9(w,d))},
$S:8}
C.cS9.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.cSb.prototype={
$1(d){return this.b.a.d.a.aiM(this.a.a.a,d)},
$S:8}
C.cS4.prototype={
$1(d){return d.a===this.a.a},
$S:40}
C.cS5.prototype={
$2(d,e){return d+e.c},
$S:1582}
C.cS6.prototype={
$1(d){return d.a===this.a.a},
$S:40}
C.cS7.prototype={
$2(d,e){return d+e.a.e*e.b},
$S:1583}
C.cS8.prototype={
$0(){return this.a.aa2(0)},
$S:0}
C.cRN.prototype={
$0(){var w=this.a
w.Q=!0
w.as=null},
$S:0}
C.cRO.prototype={
$0(){return this.a.at=D.aeU},
$S:0}
C.cRP.prototype={
$0(){return this.a.at=D.aeT},
$S:0}
C.cRQ.prototype={
$1(d){return A.ah(d,!1).af("paid")},
$S:75}
C.cRR.prototype={
$0(){var w=J.q(this.b,"paid")?D.Lf:D.aeS
return this.a.at=w},
$S:0}
C.cRS.prototype={
$0(){return this.a.at=D.aeS},
$S:0}
C.cRT.prototype={
$0(){return this.a.as=this.b.a},
$S:0}
C.cRU.prototype={
$0(){return this.a.as=y.b},
$S:0}
C.cRV.prototype={
$0(){return this.a.Q=!1},
$S:0}
C.cS2.prototype={
$1(d){return A.ah(d,!1).af("paid")},
$S:75}
C.cS3.prototype={
$0(){return this.a.at=D.Lf},
$S:0}
C.cQr.prototype={
$0(){var w=this.a
return w.d.$1(w.c-1)},
$S:0}
C.cQs.prototype={
$0(){var w=this.a
return w.d.$1(w.c+1)},
$S:0};(function installTearOffs(){var w=a._instance_0u
var v
w(v=C.anl.prototype,"gamp","b_D",0)
w(v,"gaZl","alE",0)
w(v,"gbgH","bgI",0)
w(v,"gbtH","XP",1)
w(v,"ga7l","bdC",0)
w(v,"gbtF","btG",0)
w(v,"ga8d","biZ",0)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.P,[C.aGm,C.Pt])
v(C.QA,A.fd)
v(C.adr,A.dF)
v(C.anl,A.dB)
w(A.bN,[C.cRI,C.cRW,C.cSd,C.cSe,C.cRZ,C.cS0,C.cRY,C.cS1,C.cRX,C.cRK,C.cRD,C.cRE,C.cRF,C.cRG,C.cS9,C.cS8,C.cRN,C.cRO,C.cRP,C.cRR,C.cRS,C.cRT,C.cRU,C.cRV,C.cS3,C.cQr,C.cQs])
w(A.bs,[C.cSc,C.cS_,C.cRJ,C.cRL,C.cRM,C.cRC,C.cRH,C.cSa,C.cSb,C.cS4,C.cS6,C.cRQ,C.cS2])
w(A.ci,[C.cSf,C.cS5,C.cS7])
w(A.F,[C.alO,C.aWm,C.a0w,C.IY,C.amM,C.Se,C.aIA,C.akq,C.aja,C.anN,C.an1,C.Am,C.Jh,C.aKI,C.aQW])})()
A.bt(b.typeUniverse,JSON.parse('{"Pt":{"bq":[]},"adr":{"K":[],"e":[],"h":[]},"anl":{"a0":["adr"]},"alO":{"F":[],"e":[],"h":[]},"aWm":{"F":[],"e":[],"h":[]},"a0w":{"F":[],"e":[],"h":[]},"IY":{"F":[],"e":[],"h":[]},"amM":{"F":[],"e":[],"h":[]},"Se":{"F":[],"e":[],"h":[]},"aIA":{"F":[],"e":[],"h":[]},"akq":{"F":[],"e":[],"h":[]},"aja":{"F":[],"e":[],"h":[]},"anN":{"F":[],"e":[],"h":[]},"an1":{"F":[],"e":[],"h":[]},"Am":{"F":[],"e":[],"h":[]},"Jh":{"F":[],"e":[],"h":[]},"aKI":{"F":[],"e":[],"h":[]},"aQW":{"F":[],"e":[],"h":[]}}'))
var y={b:"N\xe3o foi poss\xedvel reservar a mesa. Tenta outra vez."}
var x=(function rtii(){var w=A.B
return{l:w("as<ew>"),C:w("as<r<jL>>"),U:w("as<r<fo>>"),T:w("as<+(r<ko>,r<fZ>)>"),A:w("oT"),D:w("cJ"),B:w("fn"),Z:w("nw"),h:w("p<f9>"),R:w("p<iF>"),x:w("p<e6>"),W:w("p<+(fo,u)>"),Y:w("p<+(c,r<fo>)>"),L:w("p<+(c,c)>"),I:w("p<+(c,e)>"),P:w("p<+(c,c?,V)>"),t:w("p<+(c,fQ,u,u)>"),g:w("p<fQ>"),s:w("p<c>"),p:w("p<e>"),f:w("a2<@,@>"),w:w("dv"),K:w("P"),c:w("+(fo,u)"),O:w("+(c,c)"),J:w("+(c,e)"),q:w("+(c,c?,V)"),r:w("+(c,fQ,u,u)"),i:w("fo"),N:w("c"),m:w("aGm"),z:w("@"),S:w("u"),X:w("P?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aiS=new A.aY(0,140,0,1/0)
D.avf=new A.Z(12,12,12,8)
D.PI=new A.Z(12,7,12,7)
D.awc=new A.Z(20,16,20,4)
D.awk=new A.Z(20,22,20,0)
D.awF=new A.Z(22,0,12,0)
D.axk=new A.Z(8,8,8,4)
D.cfc=new A.A("TOTAL",null,B.G,null,null,null,null,null,null,null)
D.aD1=new A.b7(1,B.ac,D.cfc,null)
D.aIM=new A.dH(null,null,null,null,null,null,null,null,null,null,"p.ex. sem gl\xfaten, sem lactose",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.byq=w(["Menus","Dividir","Pagar"],x.s)
D.aHN=new A.b0(B.hf,16,B.dV,null,null,null)
D.bOO=new A.I(L.Eh,D.aHN,null)
D.cmC=new A.A("ALERGIAS OU INTOLER\xc2NCIAS",null,B.aA,null,null,null,null,null,null,null)
D.bOZ=new A.I(F.rF,D.cmC,null)
D.chU=new A.A("Vem para a mesa e divide-se s\xf3 por quem o escolher.",null,B.cz,null,null,null,null,null,null,null)
D.bP7=new A.I(I.wi,D.chU,null)
D.ckS=new A.A("O TEU",null,B.aA,null,null,null,null,null,null,null)
D.bPd=new A.I(F.rF,D.ckS,null)
D.cpn=new A.A("Para dividir",null,B.aP,null,null,null,null,null,null,null)
D.bPh=new A.I(H.oE,D.cpn,null)
D.ciR=new A.A("PARA DIVIDIR",null,B.aA,null,null,null,null,null,null,null)
D.bPx=new A.I(F.rF,D.ciR,null)
D.cns=new A.A("Ver reserva",null,B.qo,null,null,null,null,null,null,null)
D.bPI=new A.I(B.rB,D.cns,null)
D.bPQ=new A.I(R.kk,B.cC,null)
D.cr_=new A.A("Quando os convidados entrarem, cada um v\xea o menu que lhe calhou, pode mudar e diz as suas.",null,B.cz,null,null,null,null,null,null,null)
D.bQa=new A.I(B.eD,D.cr_,null)
D.cfA=new A.A("Quem pede fica com ele; quem o escolher depois divide contigo.",null,B.cz,null,null,null,null,null,null,null)
D.bQr=new A.I(B.eD,D.cfA,null)
D.c_4=new A.tf(!1,null,null,null,B.u,null,null,null)
D.c2q=new A.bG(44,44,S.RD,null)
D.c6L=new C.Pt("Falta o evento.")
D.c6M=new C.Pt("N\xe3o foi poss\xedvel reservar a mesa.")
D.ca5=new A.Q(!0,B.ie,null,null,null,null,14,B.B,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cao=new A.Q(!0,B.dV,null,null,null,null,14,B.B,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ada=new A.Q(!0,B.dV,null,null,null,null,13,B.B,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfk=new A.A("Toca para escrever, p.ex. sem gl\xfaten",null,B.cz,null,null,null,null,null,null,null)
D.chX=new A.A("Alergias ou intoler\xe2ncias",null,B.aP,null,null,null,null,null,null,null)
D.cj9=new A.A("O pagamento abre 60 dias antes do jantar. Os menus ficam guardados e avisamos-te nesse dia.",null,B.cz,null,null,null,null,null,null,null)
D.cjP=new A.A("At\xe9 pagares, cancelas sem custos. Depois de pagar, tens 48 h para cancelar com tudo devolvido.",null,B.cz,null,null,null,null,null,null,null)
D.cms=new A.A("por pessoa",null,B.cz,null,null,null,null,null,null,null)
D.cn_=new A.A("OS OUTROS",null,B.aA,null,null,null,null,null,null,null)
D.cpb=new A.A("E AGORA",null,B.aA,null,null,null,null,null,null,null)
D.Le=new C.QA(0,"none")
D.Lf=new C.QA(1,"paid")
D.aeS=new C.QA(2,"later")
D.aeT=new C.QA(3,"saved")
D.aeU=new C.QA(4,"pending")
D.cy9=new C.amM("\xc0 discri\xe7\xe3o",null)
D.cye=new C.an1("Confirmada",!1,null)})()};
(a=>{a["jWHsP+85afS8Ec62+XCYBovTKfE="]=a.current})($__dart_deferred_initializers__);