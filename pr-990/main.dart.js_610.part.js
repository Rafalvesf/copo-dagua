((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,I,K,E,G,F,L,M,N,O,P,Q,R,S,H,C={
d2l(d,e){return C.e2D(d,e)},
e2D(d,e){var w=0,v=A.m(x.o),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$d2l=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d.w
if(g==null)throw A.q(D.c5H)
t=4
o=$.M().b
o===$&&A.b()
n=g.a
m=E.duD(d.d)
l=d.e
k=d.f
j=d.r?"each":"organizer"
i=x.z
w=7
return A.d(o.az("reserve_table",A.U(["p_partner_id",d.a,"p_wedding_id",n,"p_event_date",m,"p_time",l,"p_people",k,"p_payer_mode",j,"p_draft",d.bJp(e)],x.N,i),i),$async$d2l)
case 7:r=a1
if(!x.f.b(r))throw A.q(D.c5I)
o=A.x(J.h(r,"status"))
if(o==null)o="pending"
A.x(J.h(r,"booking_id"))
A.x(J.h(r,"quote_id"))
n=A.x(J.h(r,"payment_id"))
A.az(J.h(r,"amount"))
m=J.h(r,"pay_opens_on")
A.co(A.n(m==null?"":m))
m=J.h(r,"pay_until")
m=A.co(A.n(m==null?"":m))
if(m!=null)m.c1()
m=J.p(J.h(r,"pay_now"),!0)
l=J.h(r,"hold_until")
l=A.co(A.n(l==null?"":l))
l=l==null?null:l.c1()
u=new C.aDe(o,n,m,l)
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
o=A.af(f)
if(o instanceof A.cK){q=o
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
default:p=q.b==="PGRST202"||q.b==="42883"?"Falta atualizar a base de dados (migra\xe7\xe3o 274).":y.n
break}throw A.q(new C.Oh(p))}else throw f
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$d2l,v)},
aDe:function aDe(d,e,f,g){var _=this
_.a=d
_.d=e
_.w=f
_.x=g},
Oh:function Oh(d){this.a=d},
dOC(d){return new C.abJ(d,null)},
Pn:function Pn(d,e){this.a=d
this.b=e},
abJ:function abJ(d,e){this.d=d
this.a=e},
alp:function alp(d,e){var _=this
_.y=_.x=_.w=0
_.Q=_.z=!1
_.as=null
_.at=d
_.ax=!1
_.ay=e
_.d=$
_.c=_.a=null},
cLt:function cLt(d){this.a=d},
cLu:function cLu(d){this.a=d},
cL5:function cL5(){},
cLj:function cLj(d,e,f){this.a=d
this.b=e
this.c=f},
cLH:function cLH(d,e){this.a=d
this.b=e},
cLK:function cLK(d){this.a=d},
cLI:function cLI(d){this.a=d},
cLJ:function cLJ(d){this.a=d},
cLp:function cLp(d,e,f){this.a=d
this.b=e
this.c=f},
cLq:function cLq(d,e){this.a=d
this.b=e},
cLo:function cLo(d,e,f){this.a=d
this.b=e
this.c=f},
cLr:function cLr(d){this.a=d},
cLn:function cLn(d){this.a=d},
cLs:function cLs(d){this.a=d},
cLm:function cLm(d){this.a=d},
cL6:function cL6(d,e){this.a=d
this.b=e},
cL7:function cL7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cL8:function cL8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cL9:function cL9(d,e,f){this.a=d
this.b=e
this.c=f},
cKW:function cKW(d){this.a=d},
cKX:function cKX(){},
cKY:function cKY(){},
cKZ:function cKZ(d,e){this.a=d
this.b=e},
cLl:function cLl(d,e,f){this.a=d
this.b=e
this.c=f},
cLk:function cLk(d){this.a=d},
cL4:function cL4(d,e){this.a=d
this.b=e},
cL2:function cL2(d){this.a=d},
cL3:function cL3(d){this.a=d},
cL1:function cL1(d,e){this.a=d
this.b=e},
cL_:function cL_(d){this.a=d},
cL0:function cL0(d,e){this.a=d
this.b=e},
cLE:function cLE(d){this.a=d},
cLF:function cLF(d){this.a=d},
cLD:function cLD(d,e){this.a=d
this.b=e},
cLG:function cLG(d,e){this.a=d
this.b=e},
cLx:function cLx(d){this.a=d},
cLy:function cLy(){},
cLz:function cLz(d){this.a=d},
cLA:function cLA(){},
cLB:function cLB(d,e){this.a=d
this.b=e},
cLC:function cLC(d){this.a=d},
cLa:function cLa(d){this.a=d},
cLb:function cLb(d){this.a=d},
cLc:function cLc(d){this.a=d},
cLd:function cLd(){},
cLe:function cLe(d,e){this.a=d
this.b=e},
cLf:function cLf(d){this.a=d},
cLg:function cLg(d,e){this.a=d
this.b=e},
cLh:function cLh(d){this.a=d},
cLi:function cLi(d){this.a=d},
cLv:function cLv(){},
cLw:function cLw(d){this.a=d},
ajV:function ajV(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
al8:function al8(d,e,f){this.c=d
this.d=e
this.a=f},
Qp:function Qp(d,e,f){this.c=d
this.d=e
this.a=f},
Ia:function Ia(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
akR:function akR(d,e){this.c=d
this.a=e},
R1:function R1(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cJM:function cJM(d){this.a=d},
cJN:function cJN(d){this.a=d},
aFp:function aFp(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aix:function aix(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahg:function ahg(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
alQ:function alQ(d,e,f){this.c=d
this.d=e
this.a=f},
al6:function al6(d,e,f){this.c=d
this.d=e
this.a=f},
v2:function v2(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
It:function It(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aHB:function aHB(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aNL:function aNL(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
PW:function PW(d,e,f){this.c=d
this.d=e
this.a=f},
aJi:function aJi(d,e){this.c=d
this.a=e},
dif(d,e,f,g,h,i,j){return new C.a1D(f,h,d,e,g,i,j,null)},
dDW(d,e,f,g){var w=null
return A.bb(B.aj,A.a([A.bu(w,f,w,g,0,0,0,w),A.bu(w,d,w,e,w,w,w,w)],x.p),B.m,B.ao,w)},
a3d:function a3d(d,e){this.a=d
this.b=e},
a1D:function a1D(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.w=h
_.x=i
_.y=j
_.a=k},
aFv:function aFv(d,e){var _=this
_.f=_.e=_.d=$
_.dw$=d
_.bq$=e
_.c=_.a=null},
bM3:function bM3(d){this.a=d},
bM2:function bM2(){},
amw:function amw(){}},D
J=c[1]
A=c[0]
B=c[2]
I=c[313]
K=c[370]
E=c[208]
G=c[337]
F=c[240]
L=c[446]
M=c[243]
N=c[328]
O=c[308]
P=c[327]
Q=c[274]
R=c[347]
S=c[396]
H=c[237]
C=a.updateHolder(c[59],C)
D=c[445]
C.aDe.prototype={}
C.Oh.prototype={
j(d){return this.a},
$ibs:1}
C.Pn.prototype={
J(){return"_Done."+this.b}}
C.abJ.prototype={
R(){return new C.alp(new A.hP(0,!0,null,null,null,A.a([],x.F),$.ac()),D.KM)}}
C.alp.prototype={
bes(){var w,v=this,u=v.at.f
if(u.length===0)return
u=B.e.gcu(u).at
u.toString
w=v.ax
if(!w&&u>40)v.m(new C.cLt(v))
else if(w&&u<16)v.m(new C.cLu(v))},
gDv(){var w,v,u,t,s,r=A.a([],x.g)
for(w=this.a.d.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.G)(w),++u){t=w[u]
s=this.a.d.a.at.h(0,t.a)
if((s==null?0:s)>0)r.push(t)}return r},
aa(){var w=this
w.am()
w.a.d.a.ah(0,w.gakB())
w.at.ah(0,w.gber())},
p(){var w=this
w.a.d.a.a0(0,w.gakB())
w.at.p()
w.a8()},
aXZ(){if(this.c!=null)this.m(new C.cL5())},
gzx(){var w=new A.a8(Date.now(),0,!1)
return A.bi(A.aA(w),A.ah(w),A.as(w),0,0).ep(this.a.d.a.d.cr(-5184e9))},
gxl(){var w=new A.a8(Date.now(),0,!1)
return this.a.d.a.d.cr(-1728e8).ep(A.bi(A.aA(w),A.ah(w),A.as(w),0,0))},
ga8B(d){var w,v=this.a.d.a.e.split(":"),u=this.a.d.a.d,t=A.e3(B.e.gI(v),null)
if(t==null)t=20
if(v.length>1){w=A.e3(v[1],null)
if(w==null)w=0}else w=0
return A.bi(A.aA(u),A.ah(u),A.as(u),t,w)},
ga6S(){var w=this.ga8B(0).cr(-72e8),v=new A.a8(Date.now(),0,!1).cr(9e8)
return w.fN(v)?w:v},
gTV(){var w=this.a.d.a.Q
w=w==null?null:w.x
return w==null?new A.a8(Date.now(),0,!1).cr(9e8):w},
gakA(){var w,v=this.a.d.a.e.split(":"),u=this.a.d.a.d,t=A.e3(B.e.gI(v),null)
if(t==null)t=20
w=A.e3(B.e.ga7(v),null)
if(w==null)w=0
return A.bi(A.aA(u),A.ah(u),A.as(u),t,w).cr(-432e8)},
wU(d){return""+A.f1(d)+":"+B.f.aF(B.l.j(A.eX(d)),2,"0")},
Ms(d,e){return this.m(new C.cLj(this,d,e))},
a8A(d){return this.Ms(d,0)},
avB(){var w=this,v=w.w
if(v===2){v=w.a.d.a.giw()===1?0:1
return w.Ms(v,w.a.d.a.giw()===1?0:w.gDv().length-1)}if(v===1)return w.Ms(0,w.gDv().length-1)
v=w.x
if(v>0)return w.Ms(0,v-1)
v=w.c
v.toString
A.ag(v,!1).b9()},
bdA(){var w=this
if(w.w===0&&w.x<w.gDv().length-1)return w.Ms(0,w.x+1)
if(w.w===0&&w.a.d.a.giw()!==1)return w.a8A(1)
w.a8A(2)},
t(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null,a7=a5.gO(),a8=a7.E($.apq().$1(a5.a.d.a.a),x.U),a9=a8.gu(a8)
if(a9==null)a9=B.ju
a8=a7.E($.app().$1(a5.a.d.a.a),x.T)
w=a8.gu(a8)
a8=a7.E($.b_n().$1(a5.a.d.a.a),x.C)
v=a8.gu(a8)
if(v==null)v=B.mR
a8=w==null
u=a8?a6:w.a
if(u==null)u=B.pb
a8=a8?a6:w.b
t=new A.nM(a9,u,a8==null?B.lx:a8)
a7=a7.E($.tq().$1(a5.a.d.a.a),x.l)
s=a7.gu(a7)
a7=A.a([],x.Z)
for(a8=t.Ib(!0),u=a8.length,r=0;r<a8.length;a8.length===u||(0,A.G)(a8),++r){q=a8[r]
a7.push(new A.Q(q.c,q.gl3()))}p=a5.gDv()
if(p.length===0&&a5.ay===D.KM){$.aC.ry$.push(new C.cLH(a5,b0))
return D.bZ1}a8=a5.a.d
o=a8.a.aE7(a8.b)
a8=a5.a.d
n=o+a8.a.bAA(a8.b,a9,t,v)+a5.a.d.a.aNU(a9)
m=s==null||n<=0?0:s.pl(n,n)
a8=x.w
l=A.aE(b0,B.aI,a8).w.r.b
if(a5.ay!==D.KM)return a5.b0X(n+m,m)
switch(a5.w){case 0:a7=a5.bcJ(p[B.l.a5(a5.x,0,p.length-1)],a7,t,v)
break
case 1:a7=a5.bpk(a7)
break
default:a7=new A.Q(B.dG,a5.bq9(p,a9,t,v,n,m))
break}k=a7.b
u=a5.a.d.a.giw()
j=a5.a.d.a
i=j.f
if(j.gZ_()>0){j=a5.a.d.a.gZ_()
h=a5.a.d.a.gZ_()===1?"EXTRA":"EXTRAS"
h=", "+j+" "+h
j=h}else j=""
h=a5.x
g=p.length
f=a5.w===0&&h===0
e=x.p
d=A.a([],e)
a0=a5.w
a1=l+84
if(a0===2){a7=A.aE(b0,B.aI,a8).w
a8=a5.w
a0=a5.a.d.a.giw()
a2=a5.w
a3=a5.x
d.push(A.h7(0,A.d3(A.a([new C.al8(a8,a0===1,a6),new A.qn(""+a2+"-"+a3,a2*100+a3,A.u(k,B.B,a6,B.h,B.i),a6)],e),a6,new A.Y(0,a1,0,a7.r.d+150),a6,!1,!1)))}else{a1=A.ay(a6,a1,a6)
a2=a5.a.d.a.giw()
a7=A.hn(A.u(a7.a,B.B,a6,B.h,B.i),B.u,!0)
a8=A.aE(b0,B.aI,a8).w
a3=a5.w
a4=a5.x
a8=A.h7(0,A.d3(A.a([new A.qn(""+a3+"-"+a4,a3*100+a4,A.u(k,B.B,a6,B.h,B.i),a6)],e),a5.at,new A.Y(0,4,0,a8.r.d+190),a6,!1,!1))
d.push(A.h7(0,A.u(A.a([a1,new C.al8(a0,a2===1,a6),a7,A.S(A.bb(B.aj,A.a([a8,A.bu(a6,new A.ek(!0,A.r0(B.nA,B.aH,B.hD,a5.ax?1:0),a6),a6,a6,0,0,0,a6)],e),B.x,B.ao,a6),1)],e),B.B,a6,B.h,B.i)))}d.push(A.bu(a6,new C.ajV(a5.a.d.a,l,a5.gbq5(),a5.gaWx(),a6),a6,a6,0,0,0,a6))
if(a5.w<2){a7=n===B.j.dq(n)?A.ar(n,!1):A.ar(n,!0)
a8=a5.w===0
if(a8&&h<g-1)a8="Pr\xf3ximo menu"
else a8=a8&&a5.a.d.a.giw()!==1?"Para dividir":"Ver e pagar"
d.push(new C.aHB(""+u+" DE "+i+" MENUS"+j,a7,a8,a5.gbdz(),a6))}else{if(a5.a.d.a.x!=="ok")a7="Enviar pedido"
else a7=a5.gzx()?"Guardar e reservar":"Pagar"
a8=a5.a.d.a.x!=="ok"||a5.gzx()||a5.gxl()?a6:"Pagar mais tarde"
u=a5.a.d.a
if(u.x!=="ok")u="A "+u.b+" confirma se tem mesa. S\xf3 pagas depois."
else if(a5.gzx())u="Pagas a partir de "+E.ln(a5.a.d.a.d.cr(-5184e9))+", at\xe9 "+E.ln(a5.a.d.a.d.cr(-1728e8))
else u=a5.gxl()?"Guardada at\xe9 \xe0s "+a5.wU(a5.gTV()):a6
d.push(new C.aNL(a7,a8,u,a5.Q,new C.cLI(a5),new C.cLJ(a5),a6))}return A.azd(f,A.iK(a6,B.u,A.bb(B.aj,d,B.x,B.ao,a6),a6,!1,a6,a6),new C.cLK(a5),x.K)},
bcJ(d,e,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gDv()
if(h.a.d.a.giw()===1)w=e
else{v=A.a([],x.Z)
for(u=e.length,t=0;t<e.length;e.length===u||(0,A.G)(e),++t){s=e[t]
if(s.a!=="Entradas")v.push(s)}w=v}r=h.a.d.a.at.h(0,d.a)
if(r==null)r=0
v=w.length
q=v===0?g:w[B.l.a5(h.y,0,v-1)]
v=d.c
u=x.R
p=x.p
o=A.a([new A.cD(1,B.aQ,A.lH(A.dd(A.a([A.dd(g,g,g,g,g,g,g,g,g,B.dX,"Menu "+(h.x+1)+" de "+f.length),A.dd(g,g,g,g,g,g,g,g,g,g,", "+B.f.fD(v,A.b5("^Menu\\s+",!1,!1,!1),"")+", "+r)],u),g,g,g,g,g,g,g,g,g,g),g,g,B.G,g),g),new C.PW("Os extras de cada menu",new C.cLp(h,f,d),g),B.c2],p)
for(n=0;n<f.length;++n){m=A.a([],p)
if(n>0)m.push(B.b1)
m.push(A.t(g,g,B.m,g,g,new A.J(n<=h.x?B.P:B.bO,g,g,g,g,g,B.as),g,8,g,g,g,g,8))
B.e.n(o,m)}o=A.y(o,B.r,g,B.h,B.i,0,g)
m=h.ax?D.vL:D.Ds
l=d.as
k=A.S(A.f(v,g,1,B.M,g,g,B.Q,g,g),1)
j=E.dcM(d,h.a.d.a.gGL())
u=A.ay(A.y(A.a([new C.Qp(l,40,g),B.a0,k,B.a0,A.lH(A.dd(A.a([A.dd(g,g,g,g,g,g,g,g,g,g,j===B.j.dq(j)?A.ar(j,!1):A.ar(j,!0)),D.c6B],u),g,g,g,g,g,g,g,g,g,g),g,g,B.Q,g)],p),B.r,g,B.h,B.i,0,g),56,g)
v=A.f(v,g,g,g,g,g,B.Q,g,g)
i=B.e.gI(B.f.C(d.d).split("\n"))
if(i.length!==0)k=i
else{k=d.w
k=A.cL(k,0,A.d8(3,"count",x.S),A.a7(k).c).a_(0,", ")}k=A.u(A.a([v,B.an,A.f(k,g,2,B.M,g,g,B.cE,g,g)],p),B.A,g,B.h,B.i)
v=E.dcM(d,h.a.d.a.gGL())
v=A.a([new A.H(N.E_,o,g),C.dif(m,B.hD,new A.H(P.ro,E.dd_(k,new C.Qp(l,52,g),A.a([B.a0,A.u(A.a([A.f(v===B.j.dq(v)?A.ar(v,!1):A.ar(v,!0),g,g,g,g,g,B.Q,g,g),D.cln],p),B.cf,g,B.h,B.i)],p)),g),D.Rw,new A.H(H.w2,u,g),D.Rx,B.fo)],p)
if(w.length!==0){u=A.ay(g,h.ax?4:16,g)
o=A.a([],x.x)
for(m=w.length,t=0;l=w.length,t<l;w.length===m||(0,A.G)(w),++t)o.push(new A.dV(w[t].a,0,!1,!1))
u=A.a([u,A.m6(!0,32,20,new C.cLq(h,w),B.l.a5(h.y,0,l-1),o)],p)
if(h.a.d.a.giw()===1){o=h.z
u.push(new A.H(D.avl,A.y(A.a([new C.aix("Para ti",!o,new C.cLr(h),g),B.a7,new C.aix("Para dividir",o,new C.cLs(h),g)],p),B.r,g,B.h,B.i,0,g),g))}B.e.n(v,u)}u=A.a([],p)
if(q!=null){p=A.a([],p)
for(o=A.ch(q.b,0,x.i),m=J.a9(o.a),l=o.b,o=new A.aN(m,l,A.v(o).i("aN<1>"));o.q();){k=o.c
k=k>=0?new A.Q(l+k,m.gB(m)):A.ad(A.bk())
p.push(h.b2W(k.b,k.a===0,d,r,a0,a1))}p.push(B.cv)
u.push(new A.H(B.bs,A.u(p,B.r,g,B.h,B.i),g))}B.e.n(u,h.ajt())
return new A.Q(v,u)},
b2W(d,e,f,g,h,i){var w,v,u=this,t=null,s="Vem com o menu",r=d.a,q=f.a,p=h.ZL(r,q,i,u.a.d.a.gGL())
if(u.a.d.a.giw()===1&&u.z){q=d.e
q=q===B.j.dq(q)?A.ar(q,!1):A.ar(q,!0)
r=u.a.d.a.ch.h(0,r)
if(r==null)r=0
return new C.Ia(d,e,q,new C.R1(r,new C.cL6(u,d),d.c,t),t)}if(p!=null){q=u.a.d.a.ax.h(0,q)
w=q==null?t:J.h(q,r)
if(w==null)w=0
if(p==="open")return new C.Ia(d,e,s,D.cwU,t)
if(w>g){r=d.e
r="Vem com o menu, "+(r===B.j.dq(r)?A.ar(r,!1):A.ar(r,!0))+" cada a mais"}else r=s
return new C.Ia(d,e,r,w===0?A.ap(new C.akR("Inclu\xeddo, "+g,t),new C.cL7(u,f,d,g),t):new C.R1(w,new C.cL8(u,f,d,g),d.c,t),t)}v=d.e
v=v===B.j.dq(v)?A.ar(v,!1):A.ar(v,!0)
q=u.a.d.a.ax.h(0,q)
r=q==null?t:J.h(q,r)
if(r==null)r=0
return new C.Ia(d,e,v,new C.R1(r,new C.cL9(u,f,d),d.c,t),t)},
ajt(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.a([],x.u)
for(w=g.gDv(),v=w.length,u=!0,t=0;t<w.length;w.length===v||(0,A.G)(w),++t){s=w[t]
r=g.a.d.a.at.h(0,s.a)
if(r==null)r=0
if(u){q=s.c
e.push(new A.kq([q+", o teu",s,0,1]))
if(r>1){p=r-1
e.push(new A.kq([q+", "+p,s,1,p]))}u=!1}else{q=s.c
e.push(new A.kq([r===1?q:q+", "+r,s,0,r]))}}w=x.p
v=A.y(A.a([D.clY,new C.PW("Alergias ou intoler\xe2ncias",new C.cKW(g),f),B.c2],w),B.r,f,B.h,B.i,0,f)
q=A.a([],w)
for(p=A.ch(e,0,x.r),o=J.a9(p.a),n=p.b,p=new A.aN(o,n,A.v(p).i("aN<1>"));p.q();){m={}
l=p.c
l=l>=0?new A.Q(n+l,o.gB(o)):A.ad(A.bk())
m.a=null
k=l.b
m.a=k
j=k.a
i=j[0]
h=g.a.d.a.ay.h(0,j[1].a)
if(h==null)h=B.ae
q.push(new C.aFp(i,l.a===0,J.xu(h,j[2]).ig(0,j[3]).fX(0,new C.cKX(),new C.cKY()),new C.cKZ(m,g),f))}return A.a([new A.H(D.Pi,v,f),new A.H(B.bs,A.u(q,B.r,f,B.h,B.i),f)],w)},
TY(d,e,f){var w=this.c
w.toString
return A.bx(null,new C.cLl(d,e,f),!1,w,!0,!1,null,x.H)},
Rz(){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$Rz=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.a.d.a.gZ_()
r=t.c
r.toString
w=3
return A.d(A.bx(null,new C.cL4(t,s),!1,r,!0,!0,null,x.y),$async$Rz)
case 3:if(e!==!0||t.c==null){w=1
break}t.a.d.a.as=!0
r=t.c
r.toString
A.ag(r,!1).b9()
case 1:return A.k(u,v)}})
return A.l($async$Rz,v)},
aWu(d,e){var w=$.ac(),v=this.c
v.toString
return A.bx(null,new C.cL1(d,new A.aK(new A.bO(e,B.aL,B.aE),w)),!1,v,!0,!0,null,x.N)},
bpk(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=d.length,h=i===0?j:d[B.l.a5(k.y,0,i-1)]
i=x.p
w=A.y(A.a([D.coj,new C.PW("Para dividir",new C.cLE(k),j),B.c2],i),B.r,j,B.h,B.i,0,j)
w=A.a([new A.H(D.avO,w,j),C.dif(k.ax?D.vL:D.Ds,B.hD,D.bOg,D.Rw,D.c1B,D.Rx,B.fo)],i)
v=h!=null
if(v){u=A.a([],x.x)
for(t=d.length,s=0;r=d.length,s<r;d.length===t||(0,A.G)(d),++s)u.push(new A.dV(d[s].a,0,!1,!1))
w.push(A.m6(!0,32,20,new C.cLF(k),B.l.a5(k.y,0,r-1),u))}u=A.a([],i)
if(v){v=A.a([],i)
for(t=A.ch(h.b,0,x.i),r=J.a9(t.a),q=t.b,t=new A.aN(r,q,A.v(t).i("aN<1>"));t.q();){p={}
o=t.c
o=o>=0?new A.Q(q+o,r.gB(r)):A.ad(A.bk())
p.a=null
n=p.a=o.b
m=n.e
m=m===B.j.dq(m)?A.ar(m,!1):A.ar(m,!0)
l=k.a.d.a.ch.h(0,n.a)
if(l==null)l=0
v.push(new C.Ia(n,o.a===0,m,new C.R1(l,new C.cLG(p,k),n.c,j),j))}v.push(B.cv)
B.e.n(u,A.a([new A.H(B.bs,A.u(v,B.r,j,B.h,B.i),j)],i))}B.e.n(u,k.ajt())
return new A.Q(w,u)},
bq9(a5,a6,a7,a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=A.a([],x.P)
for(w=a5.length,v=J.bP(a6),u=x.s,t=0;t<a5.length;a5.length===w||(0,A.G)(a5),++t){s=a5[t]
r=s.a
q=a2.a.d.a.at.h(0,r)
if(q==null)q=0
p=A.a([],u)
for(o=v.gW(a6);o.q();){n=o.gB(o)
if(a7.ZL(n.a,r,a8,a2.a.d.a.gGL())!=null)p.push(n.c)}o=p.length
if(o===0)p=a3
else{o=o<=1?B.e.hD(p):B.e.a_(B.e.cv(p,0,o-1),", ")+" e "+B.e.ga7(p)
p=p.length===1?"inclu\xeddo":"inclu\xeddos"
p=o+" "+p}o=a2.a.d.a.gGL()
if(s.ax&&o&&s.ch!=null){o=s.ch
o.toString}else o=s.e
a4.push(new A.bU(s.c+", "+q,p,q*o))
p=a2.a.d.a.ax.h(0,r)
p=J.vs(p==null?M.pp:p)
p=p.gW(p)
while(p.q()){o=p.gB(p)
m=A.dy(v.bI(a6,new C.cLx(o)))
if(m==null||o.b<=0)continue
l=a7.ZL(m.a,r,a8,a2.a.d.a.gGL())
o=o.b
k=E.dpo(m,o,q,l)
if(k<=0)continue
n=m.c
if(l==="per_person")o-=q
a4.push(new A.bU(n+", "+o,"Por pessoa",k))}}j=B.e.bT(a4,0,new C.cLy())
w=A.a([],x.W)
for(u=a2.a.d.a.ch,u=new A.dZ(u,A.v(u).i("dZ<1,2>")).gW(0);u.q();){i=u.d
r=i.b
if(r>0){h=A.dy(v.bI(a6,new C.cLz(i)))
if(h!=null)w.push(new A.Q(h,r))}}g=B.e.bT(w,0,new C.cLA())
v=x.p
u=A.y(A.a([D.cgt,new C.PW("Condi\xe7\xf5es da reserva",new C.cLB(a2,w),a3),B.c2],v),B.r,a3,B.h,B.i,0,a3)
r=a2.a.d.a
r=A.a([new A.H(D.Pi,u,a3),new A.H(H.w2,A.f(r.b+", "+E.ln(r.d)+" "+a2.a.d.a.e,a3,a3,a3,a3,a3,B.cE,a3,a3),a3)],v)
if(a2.gxl()&&a2.a.d.a.x==="ok"){u=A.V(6)
r.push(new A.H(B.cW,A.t(a3,A.u(A.a([A.f("O jantar \xe9 "+E.ln(a2.a.d.a.d).toLowerCase()+": pagas j\xe1",a3,a3,a3,a3,a3,D.c92,a3,a3),B.an,A.f("A mesa fica guardada 15 min, at\xe9 \xe0s "+a2.wU(a2.gTV())+". Sem pagamento, fica livre.",a3,a3,a3,a3,a3,B.cE,a3,a3)],v),B.A,a3,B.h,B.i),B.m,a3,a3,new A.J(B.l0,a3,a3,u,a3,a3,B.y),a3,a3,a3,B.dE,a3,a3,a3),a3))}r.push(D.bOc)
u=A.a([],v)
for(p=A.ch(a4,0,x.q),o=J.a9(p.a),n=p.b,p=new A.aN(o,n,A.v(p).i("aN<1>"));p.q();){f=p.c
f=f>=0?new A.Q(n+f,o.gB(o)):A.ad(A.bk())
e=f.b
u.push(new C.ahg(e.a,e.b,e.c,f.a===0,!1,a3))}u.push(B.cv)
u.push(new C.alQ("Total",j,a3))
u.push(B.ak)
u.push(new A.cT(B.bb,a3,a3,new C.It("Mudar",new C.cLC(a2),!1,!0,a3),a3))
r.push(new A.H(B.bs,A.u(u,B.B,a3,B.h,B.i),a3))
if(w.length!==0){u=A.a([],v)
for(w=A.ch(w,0,x.c),p=J.a9(w.a),o=w.b,w=new A.aN(p,o,A.v(w).i("aN<1>"));w.q();){n=w.c
n=n>=0?new A.Q(o+n,p.gB(p)):A.ad(A.bk())
d=n.b
f=d.b
a0=d.a
a1=a0.c
if(f>1)a1=a1+", "+f
f=a0.e*f
u.push(new C.ahg(a1,"Pediste tu, "+(f===B.j.dq(f)?A.ar(f,!1):A.ar(f,!0))+": s\xf3 tu por agora",f,n.a===0,!0,a3))}u.push(B.cv)
u.push(new C.alQ("Total",g,a3))
B.e.n(r,A.a([D.bOw,new A.H(B.bs,A.u(u,B.B,a3,B.h,B.i),a3)],v))}if(a2.gzx()&&a2.a.d.a.x==="ok"){w=A.V(6)
u=A.aO(B.cu,B.K,1)
r.push(new A.H(B.cW,A.t(a3,A.y(A.a([D.bNP,B.af,A.S(A.u(A.a([A.f("Pagas a partir de "+E.ln(a2.a.d.a.d.cr(-5184e9)),a3,a3,a3,a3,a3,D.c9l,a3,a3),B.an,D.ci1],v),B.A,a3,B.h,B.i),1)],v),B.A,a3,B.h,B.i,0,a3),B.m,a3,a3,new A.J(B.ez,a3,u,w,a3,a3,B.y),a3,a3,a3,B.dE,a3,a3,a3),a3))}w=a2.as
if(w!=null)r.push(new A.H(B.fP,A.f(w,a3,a3,a3,a3,a3,G.aci,a3,a3),a3))
r.push(D.bOP)
w=A.a([A.f(A.ar(a9+b0,!0),a3,a3,a3,a3,a3,O.An,a3,a3)],v)
if(b0>0)w.push(A.f("Inclui "+A.ar(b0,!0)+" de taxa de servi\xe7o",a3,a3,a3,a3,a3,B.cE,a3,a3))
r.push(new A.H(B.cW,A.y(A.a([D.aCb,A.u(w,B.cf,a3,B.h,B.i)],v),B.cf,a3,B.h,B.i,0,a3),a3))
return r},
AF(d){var w=0,v=A.m(x.B),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$AF=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:p=r.gO()
o=p.Y(0,$.cI().gaW(),x.Y)
n=r.a.d.a
m=n.d
w=3
return A.d(J.di1(o,n.f,m,B.dQ,"Jantar na "+n.b),$async$AF)
case 3:l=f
t=5
w=8
return A.d(o.agC(l.a,A.a([B.dQ],x.h)),$async$AF)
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
n=$.M().b
n===$&&A.b()
m=x.z
w=13
return A.d(n.S("events").bd(0,A.U(["event_format","fora","ceremony_time",r.a.d.a.e],m,m)).V("id",l.a),$async$AF)
case 13:t=2
w=12
break
case 10:t=9
j=s.pop()
w=12
break
case 9:w=2
break
case 12:n=$.b8()
m=p.Y(0,n,x.D).b
w=(m==null?null:m.e)===B.fe?14:15
break
case 14:w=16
return A.d(p.Y(0,n.gaW(),x.A).AU(),$async$AF)
case 16:case 15:u=l
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$AF,v)},
uL(d){return this.b3t(d)},
b3t(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h
var $async$uL=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(q.Q){w=1
break}q.m(new C.cLa(q))
t=4
m=q.a.d.a
w=m.w==null?7:8
break
case 7:h=m
w=9
return A.d(q.AF(0),$async$uL)
case 9:h.w=f
case 8:m=q.a.d
w=10
return A.d(C.d2l(m.a,m.b),$async$uL)
case 10:p=f
m=q.a.d.a
m.Q=p
w=11
return A.d(A.aob(m.a),$async$uL)
case 11:m=q.gO()
m.a9($.iw())
if(q.c==null){r=[1]
w=5
break}w=p.a!=="confirmed"?12:14
break
case 12:q.m(new C.cLb(q))
w=13
break
case 14:w=q.gzx()?15:17
break
case 15:q.m(new C.cLc(q))
w=16
break
case 17:w=(d||p.w)&&p.d!=null?18:20
break
case 18:l=q.c
l.toString
k=p.d
k.toString
w=21
return A.d(A.qR(l,m,k,null,new C.cLd(),null),$async$uL)
case 21:o=f
if(q.c==null){r=[1]
w=5
break}q.m(new C.cLe(q,o))
w=19
break
case 20:q.m(new C.cLf(q))
case 19:case 16:case 13:m=q.c
w=m!=null?22:23
break
case 22:w=24
return A.d(E.a0w(m,"Lembramos os pagamentos e avisamos no dia.","Avisamos-te da reserva"),$async$uL)
case 24:case 23:r.push(6)
w=5
break
case 4:t=3
i=s.pop()
m=A.af(i)
if(m instanceof C.Oh){n=m
if(q.c!=null)q.m(new C.cLg(q,n))}else if(q.c!=null)q.m(new C.cLh(q))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.m(new C.cLi(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$uL,v)},
WL(){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$WL=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=t.a.d.a.Q
q=r==null?null:r.d
if(q==null){w=1
break}r=t.c
r.toString
w=3
return A.d(A.qR(r,t.gO(),q,null,new C.cLv(),null),$async$WL)
case 3:s=e
if(t.c!=null&&J.p(s,"paid"))t.m(new C.cLw(t))
case 1:return A.k(u,v)}})
return A.l($async$WL,v)},
baA(){var w,v=this.a.d.a.w
if(v!=null){w=this.c
w.toString
A.dfT(w,v)}},
bq7(){var w=this.c
w.toString
return A.ag(w,!1).b9()},
bfN(){var w=this.c
w.toString
A.ag(w,!1).b9()
w=this.c
w.toString
A.aa(w).ae("/bookings",null,x.X)},
b0X(b2,b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6="Mesa reservada",a7="Convidar",a8="Ver reserva",a9="Pagar agora",b0=-1728e8,b1=a4.c
b1.toString
w=x.w
v=A.aE(b1,B.aI,w).w.r.b
b1=a4.ay
u=b1===D.KN
t=b1===D.aef
s=b1===D.aee
r=a4.a.d.a.r
b1=!u
q=b1&&!t&&!s&&a4.gxl()
if(u)if(r){p=a4.a.d.a.giw()===1?"O teu menu est\xe1 pago":"Os teus menus est\xe3o pagos"
o=p}else o=a6
else if(t)o="Pedido enviado"
else{p=q?"Mesa guardada":a6
o=p}if(u)if(r){p=a4.a.d.a.giw()===1?"O teu. Faltam os outros convidados.":"O teu e os de quem trazes. Faltam os outros convidados."
n=p}else n="Os menus est\xe3o pagos. Agora convida quem vem."
else if(t){p=a4.a.d.a
p="S\xe3o "+p.f+" pessoas: "+p.b+" confirma se tem mesa. Ainda n\xe3o pagaste nada."
n=p}else{if(s)p=a4.a.d.a.b+" tem lugar: j\xe1 est\xe1 confirmada. Ainda n\xe3o pagaste nada."
else{p=a4.a
if(q)p=p.d.a.b+" tem lugar. Paga at\xe9 \xe0s "+a4.wU(a4.gTV())+" para a mesa ficar tua."
else{p=p.d.a
p=p.b+" tem lugar: j\xe1 est\xe1 confirmada. Pagas at\xe9 "+E.ln(p.d.cr(b0))+"."}}n=p}p=A.f(a4.a.d.a.gbAj(),a5,a5,a5,a5,a5,B.bn,a5,a5)
m=E.ln(a4.a.d.a.d)
l=a4.a.d.a
l=A.a([new A.Q("Evento",p),new A.Q("Quando",A.f(m+" "+l.e,a5,a5,a5,a5,a5,B.bn,a5,a5)),new A.Q("Pessoas",A.f(""+l.f+", contigo",a5,a5,a5,a5,a5,B.bn,a5,a5))],x.I)
if(!u||!r){if(t||q)p=new C.al6(q?"Guardada":"\xc0 espera",!0,a5)
else p=D.cwZ
l.push(new A.Q("Estado",p))}if(!u||!r)l.push(new A.Q("Quem paga",A.f(a4.a.d.a.r?"Cada um o seu":"Pagas tu",a5,a5,a5,a5,a5,B.bn,a5,a5)))
if(u)p=r?"Pagaste":"Pago"
else if(a4.a.d.a.r)p="A tua parte"
else p=s||t?"A pagar":"Por pagar"
if(b1&&!s&&!t){m=A.ar(b2,!0)
k=q?"at\xe9 \xe0s "+a4.wU(a4.gTV()):"at\xe9 "+E.ln(a4.a.d.a.d.cr(b0))
k=m+", "+k
m=k}else m=A.ar(b2,!0)
k=x.p
m=A.a([A.f(m,a5,a5,a5,a5,a5,A.aF(a5,a5,b1&&!s&&!t?B.i5:B.z,a5,a5,a5,a5,a5,a5,a5,B.cp,14,a5,a5,B.C,a5,a5,!0,a5,a5,a5,a5,a5,a5,a5,a5),a5,a5)],k)
if(b3>0){if(u&&r){j=a4.a.d.a.giw()
i=a4.a.d.a.giw()===1?"menu":"menus"
i=""+j+" "+i+", i"
j=i}else j="I"
m.push(A.f(j+"nclui "+A.ar(b3,!0)+" de taxa de servi\xe7o",a5,a5,a5,a5,a5,B.cE,a5,a5))}l.push(new A.Q(p,A.u(m,B.cf,a5,B.h,B.i)))
p=A.a([],x.L)
if(t){m=a4.a.d.a
p.push(new A.Q(m.b+" responde em 24 h","Grupos a partir de "+m.y+" pessoas. Avisamos-te quando aceitar."))}p.push(new A.Q("Convida quem vem",a4.a.d.a.r?"Cada um escolhe o seu menu na app.":"Cada um v\xea o menu que lhe calhou e pode mudar."))
if(a4.gzx())p.push(new A.Q("Pagas a partir de "+E.ln(a4.a.d.a.d.cr(-5184e9)),"60 dias antes do jantar. Avisamos-te nesse dia."))
m=a4.gxl()?"At\xe9 \xe0s "+a4.wU(a4.ga6S()):"At\xe9 "+E.ln(a4.a.d.a.d.cr(b0))
p.push(new A.Q(m,a4.a.d.a.r?"Quem n\xe3o pagar sai da reserva. Se ningu\xe9m pagar, a reserva cancela.":"Sem pagamento at\xe9 l\xe1, cancelamos a reserva."))
m=A.bX(new A.lx(!0,A.y8(u?B.fQ:B.lc,3,a5,120),a5),a5,a5)
j=A.f(o,a5,a5,a5,a5,a5,B.fJ,B.a4,a5)
i=A.f(n,a5,a5,a5,a5,a5,B.j0,B.a4,a5)
h=A.V(6)
g=A.a([],k)
for(l=A.ch(l,0,x.J),f=J.a9(l.a),e=l.b,l=new A.aN(f,e,A.v(l).i("aN<1>"));l.q();){d=l.c
d=d>=0?new A.Q(e+d,f.gB(f)):A.ad(A.bk())
a0=d.b
d=d.a===0?a5:B.uW
g.push(A.t(a5,A.y(A.a([A.f(a0.a,a5,a5,a5,a5,a5,B.G,a5,a5),B.a0,new A.b3(1,B.ad,new A.cT(B.e2,a5,a5,a0.b,a5),a5)],k),B.A,a5,B.h,B.i,0,a5),B.m,a5,B.iA,new A.J(a5,a5,d,a5,a5,a5,B.y),a5,a5,a5,B.bX,a5,a5,a5))}m=A.a([B.fY,m,B.R,j,B.av,i,B.bp,A.t(a5,A.u(g,B.r,a5,B.h,B.i),B.m,a5,a5,new A.J(B.ab,a5,a5,h,a5,a5,B.y),a5,a5,a5,B.d3,a5,a5,a5)],k)
if(u&&r){l=A.S(A.f(""+a4.a.d.a.giw()+" de "+a4.a.d.a.f+" menus pagos",a5,a5,a5,a5,a5,B.Q,a5,a5),1)
l=A.y(A.a([l,A.f(a4.gxl()?"at\xe9 \xe0s "+a4.wU(a4.ga6S()):"at\xe9 "+E.ln(a4.a.d.a.d.cr(b0)),a5,a5,a5,a5,a5,B.cE,a5,a5)],k),B.r,a5,B.h,B.i,0,a5)
j=a4.a
i=j.d.a
if(i.f===0){i=j
j=0}else{j=i.giw()
i=a4.a
j/=i.d.a.f}i=i.d.a
B.e.n(m,A.a([B.hn,D.clU,B.O,l,B.O,new A.jq(j,10,a5,a5,a5),B.O,A.f("Faltam "+(i.f-i.giw())+" convidados. Quem n\xe3o pagar at\xe9 l\xe1 sai da reserva; os outros v\xe3o na mesma.",a5,a5,a5,a5,a5,B.cE,a5,a5)],k))}if(b1)l=s||t
else l=!1
if(l){l=A.a([B.hn,D.co7,B.ak],k)
for(p=A.ch(p,0,x.O),j=J.a9(p.a),i=p.b,p=new A.aN(j,i,A.v(p).i("aN<1>"));p.q();){h=p.c
h=h>=0?new A.Q(i+h,j.gB(j)):A.ad(A.bk())
a1=h.a
a2=h.b
h=a1===0?a5:F.ee
l.push(A.t(a5,A.y(A.a([A.t(B.E,A.f(""+(a1+1),a5,a5,a5,a5,a5,D.acx,a5,a5),B.m,a5,a5,B.Mj,a5,28,a5,a5,a5,a5,28),B.a0,new A.b3(1,B.ad,A.u(A.a([A.f(a2.a,a5,a5,a5,a5,a5,B.Q,a5,a5),B.an,A.f(a2.b,a5,a5,a5,a5,a5,B.cE,a5,a5)],k),B.A,a5,B.h,B.i),a5)],k),B.A,a5,B.h,B.i,0,a5),B.m,a5,a5,new A.J(a5,a5,h,a5,a5,a5,B.y),a5,a5,a5,B.bX,a5,a5,a5))}l.push(B.O)
l.push(D.ciI)
B.e.n(m,l)}if(b1&&!s&&!t)B.e.n(m,A.a([B.R,A.f(q?"O jantar \xe9 "+E.ln(a4.a.d.a.d).toLowerCase()+": sem pagamento em 15 min, a mesa fica livre para outros.":"Sem pagamento at\xe9 l\xe1, cancelamos a reserva. Lembramos-te 7 dias antes, 3 dias antes e no \xfaltimo dia.",a5,a5,a5,a5,a5,B.cE,a5,a5)],k))
if(u)a3=A.a([new C.v2(a7,a4.ga6_(),!0,a5),B.ag,new C.It(a8,a4.ga6P(),!0,!1,a5)],k)
else if(s||t){b1=A.a([A.y(A.a([A.S(new C.It(a8,a4.ga6P(),!0,!1,a5),1),B.af,A.S(new C.v2(a7,a4.ga6_(),!0,a5),1)],k),B.r,a5,B.h,B.i,0,a5)],k)
a3=b1}else{b1=a4.gbq8()
b1=q?A.a([new C.v2(a9,b1,!0,a5)],k):A.a([new C.v2(a9,b1,!0,a5),B.ag,new C.It(a7,a4.ga6_(),!0,!1,a5),B.ak,A.bX(A.ap(D.bOH,a4.ga6P(),a5),a5,a5)],k)
a3=b1}b1=a4.c
b1.toString
b1=A.h7(0,A.d3(m,a5,new A.Y(20,v+84,20,A.aE(b1,B.aI,w).w.r.d+220),a5,!1,!1))
m=A.bu(a5,new C.ajV(a4.a.d.a,v,a5,a4.gbq6(),a5),a5,a5,0,0,0,a5)
p=a4.c
p.toString
if(A.aE(p,B.aI,w).w.r.d>20){p=a4.c
p.toString
w=A.aE(p,B.aI,w).w.r.d}else w=20
p=A.V(35)
return A.iK(a5,B.u,A.bb(B.aj,A.a([b1,m,A.bu(w,A.t(a5,A.u(a3,B.B,a5,B.h,B.I),B.m,a5,a5,new A.J(B.u,a5,a5,p,B.fx,a5,B.y),a5,a5,a5,B.en,a5,a5,a5),a5,a5,20,20,a5,a5)],k),B.x,B.ao,a5),a5,!1,a5,a5)}}
C.ajV.prototype={
t(d){var w,v,u,t=this,s=null,r=t.e,q=r==null,p=q?20:8,o=x.p,n=A.a([],o)
q=!q
if(q)n.push(A.bf(s,!0,s,A.ap(B.q2,r,s),!1,s,s,s,!1,s,!1,s,s,s,s,s,s,s,s,"Voltar",s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.a9,s))
if(q)n.push(B.cb)
r=t.c
n.push(new C.Qp(r.c,52,s))
n.push(B.a0)
q=A.f(r.b,s,1,B.M,s,s,B.Q,s,s)
w=E.ln(r.d)
v=r.e
r=r.f
u=r===1?"pessoa":"pessoas"
n.push(A.S(A.u(A.a([q,B.an,A.f(w+" "+v+", "+r+" "+u,s,1,B.M,s,s,B.cE,s,s)],o),B.A,s,B.h,B.i),1))
n.push(A.bf(s,!0,s,A.ap(D.c1l,t.f,s),!1,s,s,s,!1,s,!1,s,s,s,s,s,s,s,s,"Fechar",s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.a9,s))
return A.t(s,A.y(n,B.r,s,B.h,B.i,0,s),B.m,s,s,B.i2,s,s,s,new A.Y(p,t.d+10,8,10),s,s,s)}}
C.al8.prototype={
t(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([],n)
for(w=this.c,v=this.d,u=w>=1,t=0;t<3;++t){s=A.a([],n)
if(t>0)s.push(B.b1)
if(t>w)r=v&&t===1&&u
else r=!0
r=r?B.P:B.bO
q=new A.aY(2,2)
q=A.ei(o,o,o,B.aH,new A.J(r,o,o,new A.cb(q,q,q,q),o,o,B.y),B.i6,o,4,o,o,o)
r=D.bxy[t]
p=t<w||t===w?B.P:B.z
s.push(new A.b3(1,B.ad,A.u(A.a([q,B.av,A.f(r,o,o,o,o,o,new A.N(!0,p,o,o,o,o,11,B.C,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o)],n),B.A,o,B.h,B.i),o))
B.e.n(m,s)}return new A.H(B.cW,A.y(m,B.r,o,B.h,B.i,0,o),o)}}
C.Qp.prototype={
t(d){var w=null,v=this.d,u=A.V(6),t=this.c
t=t==null?w:A.fK(t,w,B.b5,w,w,w,w)
return A.t(w,t,B.cd,w,w,new A.J(B.ab,w,w,u,B.dV,w,B.y),w,v,w,w,w,w,v)}}
C.Ia.prototype={
t(d){var w=this,v=null,u=w.d?v:F.ee,t=w.c,s=x.p
return A.t(v,E.dd_(A.u(A.a([A.f(t.c,v,v,v,v,v,B.Q,v,v),B.an,A.f(w.e,v,v,v,v,v,B.cE,v,v)],s),B.A,v,B.h,B.i),new C.Qp(t.y,40,v),A.a([B.a7,w.f],s)),B.m,v,v,new A.J(v,v,u,v,v,v,B.y),v,v,v,B.bM,v,v,v)}}
C.akR.prototype={
t(d){var w=null,v=A.V(6)
return A.t(w,A.f(this.c,w,w,w,w,w,D.acx,w,w),B.m,w,w,new A.J(B.cu,w,w,v,w,w,B.y),w,w,w,D.Pc,w,w,w)}}
C.R1.prototype={
avC(d,e,f){var w=null,v=f==null?0.35:1
return A.bf(w,!0,w,A.ap(A.dj(A.t(w,A.b_(d,B.z,w,w,16),B.m,w,w,B.ef,w,32,w,w,w,w,32),v),f,w),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,e,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.a9,w)},
t(d){var w,v=this,u=null,t=v.e,s=v.c,r=s>0?new C.cJM(v):u
r=v.avC(B.hL,"Menos "+t,r)
w=A.ay(A.f(""+s,u,u,u,u,u,B.lV,B.a4,u),u,32)
s=s<99?new C.cJN(v):u
return A.y(A.a([r,w,v.avC(B.cX,"Mais "+t,s)],x.p),B.r,u,B.h,B.I,0,u)}}
C.aFp.prototype={
t(d){var w=this,v=null,u=w.d?v:F.ee,t=x.p,s=A.S(A.u(A.a([A.f(w.c,v,v,v,v,v,B.Q,v,v),B.an,D.cee],t),B.A,v,B.h,B.i),1),r=w.e,q=r.length===0,p=q?B.cu:B.l0,o=A.V(6)
if(q)r="Nenhuma"
return A.bf(v,!0,v,A.ap(A.t(v,A.y(A.a([s,B.a7,new A.dY(D.aic,A.t(v,A.f(r,v,1,B.M,v,v,A.aF(v,v,q?B.dN:B.i5,v,v,v,v,v,v,v,v,13,v,v,B.C,v,v,!0,v,v,v,v,v,v,v,v),v,v),B.m,v,v,new A.J(p,v,v,o,v,v,B.y),v,v,v,D.Pc,v,v,v),v)],t),B.r,v,B.h,B.i,0,v),B.m,v,v,new A.J(v,v,u,v,v,v,B.y),v,v,v,B.bX,v,v,v),w.f,v),!1,v,v,v,!1,v,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,B.a9,v)}}
C.aix.prototype={
t(d){var w=null,v=this.d,u=v?B.P:B.ab,t=A.V(6)
return A.S(A.bf(w,!0,w,A.ap(A.ei(B.E,A.f(this.c,w,w,w,w,w,A.aF(w,w,v?B.u:B.z,w,w,w,w,w,w,w,w,14,w,w,B.C,w,w,!0,w,w,w,w,w,w,w,w),w,w),w,B.aH,new A.J(u,w,w,t,w,w,B.y),B.eM,w,38,w,w,w),this.e,w),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v,w,w,w,w,w,w,B.a9,w),1)}}
C.ahg.prototype={
t(d){var w,v,u=this,t=null,s=u.f?t:F.ee,r=x.p,q=A.a([],r)
if(u.r)B.e.n(q,A.a([A.t(t,B.lp,B.m,t,t,B.nU,t,24,t,t,t,t,24),B.a0],r))
w=A.a([A.f(u.c,t,t,t,t,t,B.Q,t,t)],r)
v=u.d
if(v!=null)B.e.n(w,A.a([B.an,A.f(v,t,t,t,t,t,B.cE,t,t)],r))
q.push(A.S(A.u(w,B.A,t,B.h,B.i),1))
q.push(B.a0)
q.push(A.f(A.ar(u.e,!0),t,t,t,t,t,B.lV,t,t))
return A.t(t,A.y(q,B.r,t,B.h,B.i,0,t),B.m,t,t,new A.J(t,t,s,t,t,t,B.y),t,t,t,B.bX,t,t,t)}}
C.alQ.prototype={
t(d){var w=null
return new A.H(B.bM,A.y(A.a([A.S(A.f(this.c,w,w,w,w,w,B.G,w,w),1),A.f(A.ar(this.d,!0),w,w,w,w,w,B.lV,w,w)],x.p),B.r,w,B.h,B.i,0,w),w)}}
C.al6.prototype={
t(d){var w=null,v=this.d,u=v?B.l0:B.cu,t=A.V(4)
return A.t(w,A.f(this.c,w,w,w,w,w,A.aF(w,w,v?B.i5:B.dN,w,w,w,w,w,w,w,w,12,w,w,B.C,w,w,!0,w,w,w,w,w,w,w,w),w,w),B.m,w,w,new A.J(u,w,w,t,w,w,B.y),w,w,w,B.hF,w,w,w)}}
C.v2.prototype={
t(d){var w=null,v=this.e,u=v?52:44,t=A.c9(B.P,w,w,B.u,B.aW,B.Pw,A.e4(A.V(v?23:14),B.aa),w,w,B.cY)
return A.ay(new A.ao(A.bF(A.f(this.c,w,w,w,w,w,w,w,w),this.d,t),w),u,w)}}
C.It.prototype={
t(d){var w,v,u,t=this,s=null,r=t.f
if(r)w=32
else w=t.e?52:44
v=r?14:18
if(r)u=6
else u=t.e?23:14
u=A.e4(A.V(u),B.aa)
v=A.fj(s,s,s,s,s,s,s,s,s,B.z,s,B.aW,new A.Y(v,0,v,0),s,u,B.b4,s,s,A.aF(s,s,s,s,s,s,s,s,"LouisGeorgeCafe",B.cP,s,r?13:15,s,s,B.C,s,s,!0,s,s,s,s,s,s,s,s),s)
return A.ay(new A.ao(A.fp(A.f(t.c,s,s,s,s,s,s,s,s),t.d,v),s),w,s)}}
C.aHB.prototype={
t(d){var w=this,v=null,u=A.aE(d,B.aI,x.w).w.r.d,t=u>20?u:20,s=A.V(35),r=x.p
return A.bu(t,A.t(v,A.y(A.a([A.S(A.u(A.a([A.f(w.c,v,1,B.M,v,v,B.jP,v,v),A.f(w.d,v,v,v,v,v,B.Am,v,v)],r),B.A,v,B.h,B.I),1),B.a0,new C.v2(w.e,w.f,!0,v)],r),B.r,v,B.h,B.i,0,v),B.m,v,v,new A.J(B.u,v,v,s,B.fx,v,B.y),v,76,v,D.avQ,v,v,v),v,v,20,20,v,v)}}
C.aNL.prototype={
t(d){var w,v=this,u=null,t=A.aE(d,B.aI,x.w).w.r.d,s=t>20?t:20,r=A.V(35),q=v.f,p=q?"Um momento\u2026":v.c
p=A.a([new C.v2(p,q?u:v.r,!0,u)],x.p)
w=v.d
if(w!=null){q=q?u:v.w
p.push(A.ap(new A.H(B.rl,A.f(w,u,u,u,u,u,K.K9,B.a4,u),u),q,u))}q=v.e
if(q!=null)p.push(new A.H(D.awv,A.f(q,u,u,u,u,u,B.cE,B.a4,u),u))
return A.bu(s,A.t(u,A.u(p,B.B,u,B.h,B.I),B.m,u,u,new A.J(B.u,u,u,r,B.fx,u,B.y),u,u,u,D.aun,u,u,u),u,u,20,20,u,u)}}
C.PW.prototype={
t(d){var w=null
return A.bf(w,!0,w,A.ap(D.c1j,this.d,w),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,"Saber mais: "+this.c,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.a9,w)}}
C.aJi.prototype={
t(d){var w=null
return A.ay(new A.ao(A.fp(B.qj,this.c,A.fj(w,w,w,w,w,w,w,w,w,B.f2,w,B.aW,w,w,A.e4(A.V(23),B.aa),R.uT,w,w,B.cY,w)),w),52,w)}}
C.a3d.prototype={
J(){return"CrossFadeState."+this.b}}
C.a1D.prototype={
R(){return new C.aFv(null,null)},
bDC(d,e,f,g){return C.dYC().$4(d,e,f,g)}}
C.aFv.prototype={
aa(){var w,v=this
v.am()
w=A.ce(null,v.a.f,null,null,v)
v.d=w
if(v.a.e===D.vL)w.su(0,1)
w=v.a
v.e=v.TZ(w.w,!0)
v.f=v.TZ(w.x,!1)
w=v.d
w.bY()
w=w.dc$
w.b=!0
w.a.push(new C.bM3(v))},
TZ(d,e){var w,v,u=this.d
u===$&&A.b()
w=x.m
v=new A.b9(w.a(u),new A.iW(d),x.t.i("b9<bm.T>"))
if(e){u=x._
v=new A.b9(w.a(v),new A.bl(1,0,u),u.i("b9<bm.T>"))}return v},
p(){var w=this.d
w===$&&A.b()
w.p()
this.aSA()},
bh(d){var w,v,u,t=this
t.bz(d)
w=t.a
v=w.f
if(v.a!==d.f.a){u=t.d
u===$&&A.b()
u.e=v}v=w.w
if(v!==d.w)t.e=t.TZ(v,!0)
v=w.x
if(v!==d.x)t.f=t.TZ(v,!1)
w=w.e
if(w!==d.e)switch(w.a){case 0:w=t.d
w===$&&A.b()
w.e0(0)
break
case 1:w=t.d
w===$&&A.b()
w.cj(0)
break}},
t(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.d
k===$&&A.b()
w=k.gbn(0).gBT()
v=m.a
u=m.f
t=m.e
if(w){s=v.d
u===$&&A.b()
r=v.c
t===$&&A.b()
q=t
p=u
o=D.adA
n=D.adz}else{s=v.c
t===$&&A.b()
r=v.d
u===$&&A.b()
q=u
p=t
o=D.adz
n=D.adA}k=k.r
k=k!=null&&k.a!=null
w=v.f
u=v.y
return A.pJ(A.Jd(B.cF,v.bDC(new A.CN(!0,new A.ek(!1,new A.lx(!1,new A.AO(!1,new A.fP(p,!1,s,l),l),l),l),o),o,new A.CN(k,new A.ek(!0,new A.lx(!0,new A.AO(!0,new A.fP(q,!1,r,l),l),l),l),n),n),B.x,u,w,l),B.x,l)}}
C.amw.prototype={
bL(){this.c5()
this.co()
this.f4()},
p(){var w=this,v=w.bq$
if(v!=null)v.a0(0,w.geW())
w.bq$=null
w.a8()}}
var z=a.updateTypes(["~()","F<~>()","e(e,j9,e,j9)"])
C.cLt.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.cLu.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.cL5.prototype={
$0(){},
$S:0}
C.cLj.prototype={
$0(){var w,v=this.a
v.ax=!1
w=v.at
if(w.f.length!==0)w.fp(0)
w=this.b
v.w=w
v.x=this.c
v.y=w===1?0:v.y
v.as=null},
$S:0}
C.cLH.prototype={
$1(d){if(this.a.c!=null)A.ag(this.b,!1).b9()},
$S:5}
C.cLK.prototype={
$2(d,e){if(!d)this.a.avB()},
$S:161}
C.cLI.prototype={
$0(){var w=this.a
return w.uL(w.a.d.a.x==="ok"&&!w.gzx())},
$S:0}
C.cLJ.prototype={
$0(){return this.a.uL(!1)},
$S:0}
C.cLp.prototype={
$0(){var w=this.a,v=w.x,u=this.b.length,t=B.f.fD(this.c.c,A.b5("^Menu\\s+",!1,!1,!1),""),s=w.a.d.a.giw()===1?D.bzG:D.bvc
return w.TY("Os extras de cada menu","Menu "+(v+1)+" de "+u+", "+t,s)},
$S:0}
C.cLq.prototype={
$1(d){var w=this.a
return w.m(new C.cLo(w,d,this.b))},
$S:8}
C.cLo.prototype={
$0(){var w=this.a,v=this.b
w.y=v
if(w.a.d.a.giw()===1)w.z=this.c[v].a==="Entradas"},
$S:0}
C.cLr.prototype={
$0(){var w=this.a
return w.m(new C.cLn(w))},
$S:0}
C.cLn.prototype={
$0(){return this.a.z=!1},
$S:0}
C.cLs.prototype={
$0(){var w=this.a
return w.m(new C.cLm(w))},
$S:0}
C.cLm.prototype={
$0(){return this.a.z=!0},
$S:0}
C.cL6.prototype={
$1(d){return this.a.a.d.a.ah8(this.b.a,d)},
$S:8}
C.cL7.prototype={
$0(){var w=this
return w.a.a.d.a.a1P(w.b.a,w.c.a,w.d+1)},
$S:0}
C.cL8.prototype={
$1(d){var w=this,v=w.a.a.d,u=d<=w.d?0:d
return v.a.a1P(w.b.a,w.c.a,u)},
$S:8}
C.cL9.prototype={
$1(d){return this.a.a.d.a.a1P(this.b.a,this.c.a,d)},
$S:8}
C.cKW.prototype={
$0(){var w=this.a,v=A.a(["V\xe3o com o pedido para a cozinha da "+w.a.d.a.b+".","Toca numa linha para escrever, p.ex. sem gl\xfaten. \xabNenhuma\xbb fica por omiss\xe3o."],x.s),u=w.a.d.a
if(!u.r&&u.giw()>1)v.push("Quando os convidados entrarem, cada um v\xea o menu que lhe calhou, pode mudar e diz as suas.")
return w.TY("Alergias ou intoler\xe2ncias","De cada menu",v)},
$S:0}
C.cKX.prototype={
$1(d){return B.f.C(d).length!==0},
$S:7}
C.cKY.prototype={
$0(){return""},
$S:42}
C.cKZ.prototype={
$0(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:p=t.b
o=t.a
n=p.a.d.a.ay.h(0,o.a.a[1].a)
if(n==null)n=B.ae
s=A.dy(J.xu(n,o.a.a[2]))
if(s==null)s=""
w=3
return A.d(p.aWu(o.a.a[0],s),$async$$0)
case 3:r=e
if(r==null){w=1
break}for(q=o.a.a[2];n=o.a.a,q<n[2]+n[3];++q)p.a.d.a.aMM(n[1].a,q,r)
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:1}
C.cLl.prototype={
$1(d){var w,v,u,t,s,r=null,q=A.f(this.a,r,r,r,r,r,B.aP,r,r),p=A.f(this.b,r,r,r,r,r,B.cE,r,r),o=A.V(6),n=x.p,m=A.a([],n)
for(w=A.ch(this.c,0,x.N),v=J.a9(w.a),u=w.b,w=new A.aN(v,u,A.v(w).i("aN<1>"));w.q();){t=w.c
t=t>=0?new A.Q(u+t,v.gB(v)):A.ad(A.bk())
s=t.a===0?r:F.ee
m.push(A.t(r,A.f(t.b,r,r,r,r,r,L.uc,r,r),B.m,r,r,new A.J(r,r,s,r,r,r,B.y),r,r,r,B.bM,r,r,r))}return A.bL(!0,new A.H(G.E5,A.u(A.a([q,B.ak,p,B.Y,A.t(r,A.u(m,B.B,r,B.h,B.i),B.m,r,r,new A.J(B.ab,r,r,o,r,r,B.y),r,r,r,B.ch,r,r,r),B.bp,new C.v2("OK",new C.cLk(d),!0,r)],n),B.B,r,B.h,B.I),r),r,B.a5,!1)},
$S:27}
C.cLk.prototype={
$0(){return A.ag(this.a,!1).b9()},
$S:0}
C.cL4.prototype={
$1(d){var w,v,u,t,s,r=null,q=A.V(6),p=x.p,o=A.a([],p)
for(w=this.a,v=w.a.d.a,u=E.ln(v.d),t=w.a.d.a,w=A.ch(A.a([new A.Q(v.b,u+" "+t.e),new A.Q("Pessoas",""+t.f),new A.Q("Menus escolhidos",""+t.giw()+" de "+w.a.d.a.f),new A.Q("Extras",""+this.b)],x.L),0,x.O),t=J.a9(w.a),u=w.b,w=new A.aN(t,u,A.v(w).i("aN<1>"));w.q();){v=w.c
v=v>=0?new A.Q(u+v,t.gB(t)):A.ad(A.bk())
s=v.b
v=v.a===0?r:F.ee
o.push(A.t(r,A.y(A.a([new A.b3(1,B.ad,A.f(s.a,r,1,B.M,r,r,B.cE,r,r),r),A.f(s.b,r,r,r,r,r,B.bn,r,r)],p),B.r,r,B.h,B.i,0,r),B.m,r,r,new A.J(r,r,v,r,r,r,B.y),r,48,r,r,r,r,r))}return A.bL(!0,A.dW(A.u(A.a([D.alg,B.R,D.coP,B.ak,D.cfL,B.Y,A.t(r,A.u(o,B.r,r,B.h,B.i),B.m,r,r,new A.J(B.ab,r,r,q,r,r,B.y),r,r,r,B.ch,r,r,r),B.bp,A.y(A.a([A.S(new C.aJi(new C.cL2(d),r),1),B.af,A.S(new C.v2("Continuar",new C.cL3(d),!0,r),1)],p),B.r,r,B.h,B.i,0,r),B.R,D.ckD],p),B.B,r,B.h,B.I),B.x,r,r,D.avt,r,B.aw),r,B.a5,!1)},
$S:27}
C.cL2.prototype={
$0(){return A.ag(this.a,!1).ad(!0)},
$S:0}
C.cL3.prototype={
$0(){return A.ag(this.a,!1).ad(!1)},
$S:0}
C.cL1.prototype={
$1(d){var w=null,v=this.b,u=x.p
return A.bL(!0,new A.H(new A.Y(20,26,20,16+A.aE(d,B.fM,x.w).w.f.d),A.u(A.a([D.cgR,B.ak,A.f(this.a,w,w,w,w,w,B.cE,w,w),B.Y,A.ct(w,B.ae,!0,w,!0,B.x,w,A.cw(),v,w,w,w,w,w,2,D.aHV,B.a3,!0,w,!0,w,!1,w,B.aF,w,w,w,w,w,w,200,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,B.ar,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.aC,w,B.b2,w,w,w,w),B.R,A.y(A.a([A.S(new C.It("Nenhuma",new C.cL_(d),!1,!1,w),1),B.af,A.S(new C.v2("Guardar",new C.cL0(d,v),!1,w),1)],u),B.r,w,B.h,B.i,0,w)],u),B.B,w,B.h,B.I),w),w,B.a5,!1)},
$S:27}
C.cL_.prototype={
$0(){return A.ag(this.a,!1).ad("")},
$S:0}
C.cL0.prototype={
$0(){return A.ag(this.a,!1).ad(B.f.C(this.b.a.a))},
$S:0}
C.cLE.prototype={
$0(){return this.a.TY("Para dividir","Entradas, bebidas e sobremesas para a mesa",D.byc)},
$S:0}
C.cLF.prototype={
$1(d){var w=this.a
return w.m(new C.cLD(w,d))},
$S:8}
C.cLD.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.cLG.prototype={
$1(d){return this.b.a.d.a.ah8(this.a.a.a,d)},
$S:8}
C.cLx.prototype={
$1(d){return d.a===this.a.a},
$S:39}
C.cLy.prototype={
$2(d,e){return d+e.c},
$S:1513}
C.cLz.prototype={
$1(d){return d.a===this.a.a},
$S:39}
C.cLA.prototype={
$2(d,e){return d+e.a.e*e.b},
$S:1514}
C.cLB.prototype={
$0(){var w=-864e8,v=this.a,u=v.a.d.a,t=E.ln(u.d),s=v.a.d.a.e,r=A.a([],x.s)
if(!v.gxl())r.push("Podes mudar os menus at\xe9 12 h antes ("+E.ln(v.gakA())+" "+v.wU(v.gakA())+").")
if(!new A.a8(Date.now(),0,!1).fN(v.ga8B(0).cr(w)))r.push("Depois de pagares, tens 48 h para cancelar e receber tudo de volta.")
if(!new A.a8(Date.now(),0,!1).fN(v.ga8B(0).cr(w)))r.push("Depois disso, se cancelares, 20 % ficam para "+v.a.d.a.b+" e a taxa de servi\xe7o n\xe3o volta.")
r.push("A menos de 24 h do jantar j\xe1 n\xe3o h\xe1 reembolso.")
if(this.b.length!==0)r.push("O que \xe9 para dividir fica com quem o pede. Se ningu\xe9m o pagar "+(v.gxl()?"at\xe9 \xe0s "+v.wU(v.ga6S()):"at\xe9 "+E.ln(v.a.d.a.d.cr(-1728e8)))+", sai da reserva e podem pedi-lo \xe0 mesa.")
return v.TY("Condi\xe7\xf5es da reserva",u.b+", "+t+" "+s,r)},
$S:0}
C.cLC.prototype={
$0(){return this.a.a8A(0)},
$S:0}
C.cLa.prototype={
$0(){var w=this.a
w.Q=!0
w.as=null},
$S:0}
C.cLb.prototype={
$0(){return this.a.ay=D.aef},
$S:0}
C.cLc.prototype={
$0(){return this.a.ay=D.aee},
$S:0}
C.cLd.prototype={
$1(d){return A.ag(d,!1).ad("paid")},
$S:80}
C.cLe.prototype={
$0(){var w=J.p(this.b,"paid")?D.KN:D.aed
return this.a.ay=w},
$S:0}
C.cLf.prototype={
$0(){return this.a.ay=D.aed},
$S:0}
C.cLg.prototype={
$0(){return this.a.as=this.b.a},
$S:0}
C.cLh.prototype={
$0(){return this.a.as=y.n},
$S:0}
C.cLi.prototype={
$0(){return this.a.Q=!1},
$S:0}
C.cLv.prototype={
$1(d){return A.ag(d,!1).ad("paid")},
$S:80}
C.cLw.prototype={
$0(){return this.a.ay=D.KN},
$S:0}
C.cJM.prototype={
$0(){var w=this.a
return w.d.$1(w.c-1)},
$S:0}
C.cJN.prototype={
$0(){var w=this.a
return w.d.$1(w.c+1)},
$S:0}
C.bM3.prototype={
$1(d){var w=this.a
w.m(new C.bM2())
if(d===B.bN||d===B.bt)w.a.toString},
$S:17}
C.bM2.prototype={
$0(){},
$S:0};(function aliases(){var w=C.amw.prototype
w.aSA=w.p})();(function installTearOffs(){var w=a._instance_0u,v=a.installStaticTearOff
var u
w(u=C.alp.prototype,"gber","bes",0)
w(u,"gakB","aXZ",0)
w(u,"gbq5","avB",0)
w(u,"gbdz","bdA",0)
w(u,"gaWx","Rz",1)
w(u,"gbq8","WL",1)
w(u,"ga6_","baA",0)
w(u,"gbq6","bq7",0)
w(u,"ga6P","bfN",0)
v(C,"dYC",4,null,["$4"],["dDW"],2,0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.R,[C.aDe,C.Oh])
v(A.f9,[C.Pn,C.a3d])
u(C.abJ,A.dC)
u(C.alp,A.dx)
v(A.bN,[C.cLt,C.cLu,C.cL5,C.cLj,C.cLI,C.cLJ,C.cLp,C.cLo,C.cLr,C.cLn,C.cLs,C.cLm,C.cL7,C.cKW,C.cKY,C.cKZ,C.cLk,C.cL2,C.cL3,C.cL_,C.cL0,C.cLE,C.cLD,C.cLB,C.cLC,C.cLa,C.cLb,C.cLc,C.cLe,C.cLf,C.cLg,C.cLh,C.cLi,C.cLw,C.cJM,C.cJN,C.bM2])
v(A.bo,[C.cLH,C.cLq,C.cL6,C.cL8,C.cL9,C.cKX,C.cLl,C.cL4,C.cL1,C.cLF,C.cLG,C.cLx,C.cLz,C.cLd,C.cLv,C.bM3])
v(A.cf,[C.cLK,C.cLy,C.cLA])
v(A.C,[C.ajV,C.al8,C.Qp,C.Ia,C.akR,C.R1,C.aFp,C.aix,C.ahg,C.alQ,C.al6,C.v2,C.It,C.aHB,C.aNL,C.PW,C.aJi])
u(C.a1D,A.I)
u(C.amw,A.a_)
u(C.aFv,C.amw)
w(C.amw,A.fW)})()
A.bp(b.typeUniverse,JSON.parse('{"Oh":{"bs":[]},"abJ":{"I":[],"e":[]},"alp":{"a_":["abJ"]},"ajV":{"C":[],"e":[]},"al8":{"C":[],"e":[]},"Qp":{"C":[],"e":[]},"Ia":{"C":[],"e":[]},"akR":{"C":[],"e":[]},"R1":{"C":[],"e":[]},"aFp":{"C":[],"e":[]},"aix":{"C":[],"e":[]},"ahg":{"C":[],"e":[]},"alQ":{"C":[],"e":[]},"al6":{"C":[],"e":[]},"v2":{"C":[],"e":[]},"It":{"C":[],"e":[]},"aHB":{"C":[],"e":[]},"aNL":{"C":[],"e":[]},"PW":{"C":[],"e":[]},"aJi":{"C":[],"e":[]},"a1D":{"I":[],"e":[]},"aFv":{"a_":["a1D"]}}'))
var y={n:"N\xe3o foi poss\xedvel reservar a mesa. Tenta outra vez.",e:"O que vem com o menu j\xe1 est\xe1 escolhido (\xabInclu\xeddo\xbb).",l:"Vem para a mesa e divide-se s\xf3 por quem o escolher."}
var x=(function rtii(){var w=A.A
return{m:w("bB<T>"),l:w("aq<er>"),C:w("aq<r<jy>>"),U:w("aq<r<fk>>"),T:w("aq<+(r<ka>,r<fY>)>"),A:w("om"),D:w("cG"),t:w("iW"),B:w("fi"),Y:w("n6"),h:w("o<f5>"),R:w("o<iI>"),x:w("o<dV>"),W:w("o<+(fk,w)>"),Z:w("o<+(c,r<fk>)>"),L:w("o<+(c,c)>"),I:w("o<+(c,e)>"),P:w("o<+(c,c?,T)>"),u:w("o<+(c,fJ,w,w)>"),F:w("o<lF>"),g:w("o<fJ>"),s:w("o<c>"),p:w("o<e>"),f:w("a4<@,@>"),w:w("dr"),K:w("R"),c:w("+(fk,w)"),O:w("+(c,c)"),J:w("+(c,e)"),q:w("+(c,c?,T)"),r:w("+(c,fJ,w,w)"),i:w("fk"),N:w("c"),o:w("aDe"),_:w("bl<T>"),b:w("d4<a3d>"),y:w("B"),z:w("@"),S:w("w"),X:w("R?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aic=new A.aP(0,140,0,1/0)
D.awY=new A.mr(B.ld,96,3,null,null)
D.alg=new A.e6(B.E,null,null,D.awY,null)
D.Ds=new C.a3d(0,"showFirst")
D.vL=new C.a3d(1,"showSecond")
D.aun=new A.Y(12,12,12,8)
D.Pc=new A.Y(12,7,12,7)
D.Pi=new A.Y(20,14,8,0)
D.avl=new A.Y(20,16,20,4)
D.avt=new A.Y(20,22,20,16)
D.avO=new A.Y(20,8,8,0)
D.avQ=new A.Y(22,0,12,0)
D.awv=new A.Y(8,8,8,4)
D.ce6=new A.z("TOTAL",null,B.G,null,null,null,null,null,null,null)
D.aCb=new A.b3(1,B.ad,D.ce6,null)
D.aHV=new A.dE(null,null,null,null,null,null,null,null,null,null,"p.ex. sem gl\xfaten, sem lactose",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.Rw=new A.fS(0,0.5,B.c1)
D.Rx=new A.fS(0.5,1,B.eK)
D.bvc=w([y.e,"As bebidas e sobremesas que juntas aqui s\xe3o s\xf3 deste menu.","As entradas v\xeam para a mesa: escolhes no passo \xabDividir\xbb, depois dos menus."],x.s)
D.bxy=w(["Menus","Dividir","Pagar"],x.s)
D.byc=w([y.l,"Quem pede fica com ele; quem o escolher depois divide contigo.","O que ningu\xe9m pagar at\xe9 2 dias antes sai da reserva, sem d\xedvida de ningu\xe9m."],x.s)
D.bzG=w([y.e,"\xabPara ti\xbb \xe9 s\xf3 teu.","\xabPara dividir\xbb vem para a mesa e divide-se por quem o escolher."],x.s)
D.aGV=new A.aU(B.ha,16,B.dN,null,null,null)
D.bNP=new A.H(I.DQ,D.aGV,null)
D.cjM=new A.z("O TEU",null,B.aA,null,null,null,null,null,null,null)
D.bOc=new A.H(G.w1,D.cjM,null)
D.cgO=new A.z(y.l,null,B.cE,null,null,null,null,null,null,null)
D.bOg=new A.H(B.oo,D.cgO,null)
D.chJ=new A.z("PARA DIVIDIR",null,B.aA,null,null,null,null,null,null,null)
D.bOw=new A.H(G.w1,D.chJ,null)
D.cmn=new A.z("Ver reserva",null,B.qc,null,null,null,null,null,null,null)
D.bOH=new A.H(B.rl,D.cmn,null)
D.bOP=new A.H(Q.kd,B.cv,null)
D.bZ1=new A.rR(!1,null,null,null,B.u,null,null,null)
D.aEM=new A.b1(57493,"HeroiconsSolid",null,!1)
D.aGD=new A.aU(D.aEM,20,B.a_,null,null,null)
D.c1j=new A.bz(44,44,D.aGD,null)
D.c1l=new A.bz(44,44,S.R5,null)
D.c1B=new A.bz(1/0,4,null,null)
D.c5H=new C.Oh("Falta o evento.")
D.c5I=new C.Oh("N\xe3o foi poss\xedvel reservar a mesa.")
D.cdp=new A.N(!0,B.a_,null,null,null,null,13,B.ba,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c6B=new A.eD(" por pessoa",null,null,B.bv,null,null,null,null,null,null,D.cdp)
D.c92=new A.N(!0,B.i5,null,null,null,null,14,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c9l=new A.N(!0,B.dN,null,null,null,null,14,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.acx=new A.N(!0,B.dN,null,null,null,null,13,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cee=new A.z("Toca para escrever, p.ex. sem gl\xfaten",null,B.cE,null,null,null,null,null,null,null)
D.cfL=new A.z("A mesa ainda n\xe3o est\xe1 reservada. Se sa\xedres, o que escolheste n\xe3o fica guardado.",null,B.cE,B.a4,null,null,null,null,null,null)
D.cgt=new A.z("Est\xe1 tudo?",null,B.fJ,null,null,null,null,null,null,null)
D.cgR=new A.z("Alergias ou intoler\xe2ncias",null,B.aP,null,null,null,null,null,null,null)
D.ci1=new A.z("O pagamento abre 60 dias antes do jantar. Os menus ficam guardados e avisamos-te nesse dia.",null,B.cE,null,null,null,null,null,null,null)
D.ciI=new A.z("At\xe9 pagares, cancelas sem custos. Depois de pagar, tens 48 h para cancelar com tudo devolvido.",null,B.cE,null,null,null,null,null,null,null)
D.ckD=new A.z("Puxar para baixo ou tocar fora tamb\xe9m continua.",null,B.cE,B.a4,null,null,null,null,null,null)
D.cln=new A.z("por pessoa",null,B.cE,null,null,null,null,null,null,null)
D.clU=new A.z("OS OUTROS",null,B.aA,null,null,null,null,null,null,null)
D.clY=new A.z("ALERGIAS OU INTOLER\xc2NCIAS",null,B.aA,null,null,!1,null,1,null,null)
D.co7=new A.z("E AGORA",null,B.aA,null,null,null,null,null,null,null)
D.coj=new A.z("Para dividir",null,B.aP,null,null,null,null,null,null,null)
D.coP=new A.z("N\xe3o queres continuar?",null,B.aP,B.a4,null,null,null,null,null,null)
D.adz=new A.d4(D.Ds,x.b)
D.adA=new A.d4(D.vL,x.b)
D.KM=new C.Pn(0,"none")
D.KN=new C.Pn(1,"paid")
D.aed=new C.Pn(2,"later")
D.aee=new C.Pn(3,"saved")
D.aef=new C.Pn(4,"pending")
D.cwU=new C.akR("\xc0 discri\xe7\xe3o",null)
D.cwZ=new C.al6("Confirmada",!1,null)})()};
(a=>{a["+ygCFeOPZ3tFn34/oy1x4mOZI+o="]=a.current})($__dart_deferred_initializers__);