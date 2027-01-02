((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
e6y(d){var x
switch(d){case"paid":x=D.QW
break
case"cancelled":x=D.aEX
break
default:x=D.QV
break}return x},
dR3(d){var x,w,v,u,t,s=null,r=J.a7(d),q=y.Q.a(r.h(d,"guest_offers")),p=A.a1(r.h(d,"id"))
A.y(r.h(d,"offer_id"))
x=r.h(d,"offer_title")
if(x==null)x=q==null?s:J.i(q,"title")
A.y(x)
if(x==null)x=""
w=r.h(d,"kind")
if(w==null)w=q==null?s:J.i(q,"kind")
w=A.y(w)==="transport"?B.Fu:B.lp
A.y(r.h(d,"guest_name"))
A.y(r.h(d,"guest_avatar_url"))
v=A.az(r.h(d,"quantity"))
v=v==null?s:B.j.H(v)
if(v==null)v=1
u=A.az(r.h(d,"nights"))
u=u==null?s:B.j.H(u)
if(u==null)u=1
A.az(r.h(d,"amount"))
t=C.e6y(A.y(r.h(d,"status")))
r=A.y(r.h(d,"created_at"))
r=A.co(r==null?"":r)
r=r==null?s:r.c6()
return new C.rG(p,x,w,v,u,t,r==null?new A.a9(Date.now(),0,!1):r)},
d0H(d){var x=0,w=A.n(y.H),v,u
var $async$d0H=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=$.O().b
u===$&&A.b()
v=y.z
x=2
return A.d(u.aD("cancel_guest_reservation",A.U(["p_reservation_id",d],y.N,v),v),$async$d0H)
case 2:return A.l(null,w)}})
return A.m($async$d0H,w)},
d1C(d,e,f,g){return C.e8c(d,e,f,g)},
e8c(d,e,f,g){var x=0,w=A.n(y.N),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$d1C=A.j(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:m=A.jz("/guest-stay/"+d)
l=null
u=4
p=$.O().b
p===$&&A.b()
p=p.ax
p===$&&A.b()
x=7
return A.d(p.f5("create-guest-reservation-checkout",A.U(["offer_id",f,"quantity",g,"nights",e,"success_url",m,"cancel_url",m],y.N,y.K)),$async$d1C)
case 7:l=i
u=2
x=6
break
case 4:u=3
k=t.pop()
p=A.aa(k)
if(p instanceof A.p3){s=p
r=s.b
q=y.f.b(r)?A.y(J.i(r,"error")):null
if(q!=null)throw A.t(A.b7c(q))
throw k}else throw k
x=6
break
case 3:x=2
break
case 6:p=y.Q.a(l.a)
n=A.y(p==null?null:J.i(p,"url"))
if(n==null)throw A.t(A.eJ("Checkout sem URL devolvido"))
v=n
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$d1C,w)},
dDk(d){var x
A:{if("sold_out"===d){x="J\xe1 n\xe3o h\xe1 lugares suficientes. Tenta com menos."
break A}if("partner_not_onboarded"===d){x="O parceiro ainda n\xe3o ativou os pagamentos na app. Tenta mais tarde."
break A}if("offer_unavailable"===d||"not_found"===d){x="Esta op\xe7\xe3o j\xe1 n\xe3o est\xe1 dispon\xedvel."
break A}if("forbidden"===d){x="S\xf3 os convidados deste evento podem reservar."
break A}if("feature_locked"===d){x="As reservas de alojamento e transporte chegam em breve."
break A}x="N\xe3o foi poss\xedvel abrir o pagamento. Tenta novamente."
break A}return x},
a6B:function a6B(d,e){this.a=d
this.b=e},
rG:function rG(d,e,f,g,h,i,j){var _=this
_.a=d
_.c=e
_.d=f
_.r=g
_.w=h
_.y=i
_.z=j},
d4R:function d4R(){},
d4Q:function d4Q(){},
d85:function d85(){},
dR1(d){return new C.Ma(d,null)},
Ma:function Ma(d,e){this.e=d
this.a=e},
bi7:function bi7(d,e){this.a=d
this.b=e},
bi6:function bi6(){},
bi5:function bi5(){},
bi4:function bi4(d,e,f){this.a=d
this.b=e
this.c=f},
bi2:function bi2(d){this.a=d},
bi3:function bi3(d){this.a=d},
aQa:function aQa(d,e,f,g){var _=this
_.e=d
_.f=e
_.r=f
_.a=g},
cp5:function cp5(d,e,f){this.a=d
this.b=e
this.c=f},
cp4:function cp4(d,e){this.a=d
this.b=e},
RY:function RY(d,e,f){this.d=d
this.e=e
this.a=f},
alM:function alM(){var _=this
_.w=1
_.x=$
_.y=!1
_.d=$
_.c=_.a=null},
cKN:function cKN(d){this.a=d},
cKO:function cKO(d){this.a=d},
cKP:function cKP(d){this.a=d},
cKS:function cKS(d){this.a=d},
cKR:function cKR(d,e){this.a=d
this.b=e},
cKT:function cKT(d){this.a=d},
cKQ:function cKQ(d,e){this.a=d
this.b=e},
an2:function an2(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
cQn:function cQn(d){this.a=d},
cQo:function cQo(d,e){this.a=d
this.b=e},
aPL:function aPL(d,e,f){this.c=d
this.d=e
this.a=f},
col:function col(d){this.a=d},
d5h(){var x=A.W(22),w=$.aL.cv(0.45)
return new A.L(B.u,null,A.aX(w,B.K,1),x,B.d1,null,B.x)},
dde(d){return""+A.at(d)+" "+B.aJ[A.ag(d)-1]},
eaQ(d){var x,w,v
if(d.b===B.lp&&d.r!=null){x=d.w
w=d.r
if(x==null){w.toString
x="A partir de "+C.dde(w)}else{w.toString
x=C.dde(w)+" a "+C.dde(x)}return x}v=d.x
if(v==null)return null
return C.dde(v)+", "+B.f.aI(B.k.k(A.f4(v)),2,"0")+":"+B.f.aI(B.k.k(A.f0(v)),2,"0")},
aGV:function aGV(d,e){this.c=d
this.a=e},
aFZ:function aFZ(d){this.a=d},
azd:function azd(d){this.a=d}},D,F
J=c[1]
A=c[0]
B=c[2]
E=c[353]
C=a.updateHolder(c[24],C)
D=c[361]
F=c[110]
C.a6B.prototype={
J(){return"GuestReservationStatus."+this.b}}
C.rG.prototype={
gzT(){var x,w=this.d,v=this.r,u=""+v
if(w===B.lp){w=v===1?w.e:w.f
v=this.w
x=v===1?"noite":"noites"
x=u+" "+w+", "+v+" "+x
w=x}else{w=v===1?w.e:w.f
w=u+" "+w}return w}}
C.Ma.prototype={
b8(d,e){var x,w,v,u,t=null,s=A.kQ(e.E($.dgb(),y.e),y.y),r=s==null?t:s.b.a
if(r==null)r=!1
s=this.e
x=e.E($.b2z().$1(s),y.X)
s=A.kQ(e.E($.doZ().$1(s),y.E),y.h)
w=s==null?t:s.b.a
if(w==null)w=D.YO
s=new C.bi7(this,e)
v=A.a([A.aB(t,A.aK(d,B.aI,y.w).w.r.b,t),D.bQy],y.p)
u=!r
if(u)v.push(D.bOG)
return A.cx(t,B.bt,A.bM(!1,new A.pt(v,u?B.ae:A.CJ(A.iO(x,new C.bi4(this,w,s),new C.bi5(),new C.bi6(),!1,!0,!1),t,s),t),t,B.a4,!1),!0,B.rX)}}
C.aQa.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p=null,o="Esgotado",n=this.e,m=A.kQ(e.E($.dp9(),y.Z),y.i),l=m==null?p:m.b.a
if(l==null)l=0
x=C.eaQ(n)
w=n.gQJ()===0
m=n.b
v=m===B.lp
u=v?"/ noite":"/ lugar"
t=C.d5h()
s=v?B.mU:B.kr
s=A.ad7(s,v?-0.014:0.012)
r=A.f(n.c,p,p,p,p,B.bZ,p,p)
q=A.a([n.Q],y.s)
if(x!=null)q.push(x)
v=y.p
q=A.a([A.z(A.a([s,B.a3,A.T(A.x(A.a([r,B.an,A.f(B.e.Z(q,", "),p,p,p,p,B.bG,p,p)],v),B.A,B.h,B.i),1),B.a7,A.x(A.a([A.f(A.au(A.jw(n.f,l),!0),p,p,p,p,B.bZ,p,p),A.f(u,p,p,p,p,B.f0,p,p)],v),B.ch,B.h,B.i)],v),B.r,B.h,B.i,0,p)],v)
s=n.d
if(s!=null&&s.length!==0)B.e.n(q,A.a([B.ag,A.f(s,p,p,p,p,E.ad3,p,p)],v))
q.push(B.R)
v=n.e
q.push(new C.aGV(v===0?1:n.at/v,p))
q.push(B.au)
if(w)m=o
else{v=n.gQJ()
m=v===1?m.e:m.f
m=""+v+" "+m+" livres"}q.push(A.f(m,p,p,p,p,B.bG,p,p))
q.push(B.R)
m=w||!n.as?p:new C.cp5(this,d,n)
v=A.ca(B.P,p,p,p,B.ue,p,B.aj,p,p,p)
if(w)s=o
else s=n.as?"Reservar":"Pagamentos ainda indispon\xedveis"
q.push(new A.aq(A.bE(A.f(s,p,p,p,p,p,p,p),m,v),p))
return A.v(p,A.x(q,B.C,B.h,B.i),B.m,p,p,t,p,p,p,B.cD,p,p,p)}}
C.RY.prototype={
P(){return new C.alM()}}
C.alM.prototype={
ga80(){var x=this.x
return x===$?this.x=this.a.d.gbCJ():x},
L0(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$L0=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.m(new C.cKN(s))
u=4
o=s.a
n=o.e
o=o.d
m=s.w
x=7
return A.d(C.d1C(n,s.ga80(),o.a,m),$async$L0)
case 7:r=e
x=8
return A.d(A.mG(A.de(r,0,null),B.x4,"_self"),$async$L0)
case 8:q=e
o=s.c
if(o==null){x=1
break}if(!q)o.S(y.q).f.a2(B.abA)
o=s.c
o.toString
A.ah(o,!1).af(!0)
u=2
x=6
break
case 4:u=3
k=t.pop()
o=A.aa(k)
if(o instanceof A.F0){p=o
o=s.c
if(o==null){x=1
break}o.S(y.q).f.a2(A.c3(null,null,null,null,null,B.y,null,A.f(C.dDk(p.a),null,null,null,null,null,null,null),null,B.W,null,null,null,null,null,null,null,null,null,null))
s.m(new C.cKO(s))}else{o=s.c
if(o==null){x=1
break}o.S(y.q).f.a2(A.c3(null,null,null,null,null,B.y,null,A.f(C.dDk("unknown"),null,null,null,null,null,null,null),null,B.W,null,null,null,null,null,null,null,null,null,null))
s.m(new C.cKP(s))}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$L0,w)},
t(d){var x,w,v,u,t,s,r=this,q=null,p=r.a.d,o=A.kQ(r.gN().E($.dp9(),y.Z),y.i),n=o==null?q:o.b.a
if(n==null)n=0
x=p.b===B.lp
o=r.w
w=x?r.ga80():1
v=A.jw(p.f*o*w,n)
if(p.gQJ()<1)u=1
else u=p.gQJ()>20?20:p.gQJ()
o=A.bY(A.v(q,q,B.m,q,q,new A.L(B.bL,q,q,A.W(2),q,q,B.x),q,4,q,q,q,q,40),q,q)
w=y.p
t=A.z(A.a([A.ad7(x?B.mU:B.kr,-0.016),B.a3,A.T(A.f(p.c,q,q,q,q,B.aP,q,q),1)],w),B.r,B.h,B.i,0,q)
s=x?"Quartos":"Lugares"
s=A.a([o,B.Y,t,B.bd,new C.an2(s,r.w,1,u,new C.cKS(r),q)],w)
if(x)B.e.n(s,A.a([B.R,new C.an2("Noites",r.ga80(),1,30,new C.cKT(r),q)],w))
s.push(B.bd)
o=C.d5h()
s.push(A.v(q,A.z(A.a([D.aCZ,A.f(A.au(v,!0),q,q,q,q,B.hy,q,q)],w),B.r,B.h,B.i,0,q),B.m,q,q,o,q,q,q,B.cD,q,q,q))
s.push(B.N)
s.push(A.f("Inclui a taxa de servi\xe7o. Pagas com cart\xe3o num ecr\xe3 seguro.",q,q,q,q,A.aG(q,q,B.a_,q,q,q,q,q,q,q,q,12,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q))
s.push(B.bd)
o=r.y?q:r.gb8q()
w=A.ca(B.P,q,q,q,B.cH,q,B.aj,q,q,q)
s.push(new A.aq(A.bE(A.f(r.y?"A abrir pagamento\u2026":"Pagar "+A.au(v,!0),q,q,q,q,q,q,q),o,w),q))
return A.bM(!0,new A.I(D.awP,A.x(s,B.C,B.h,B.I),q),q,B.a4,!0)}}
C.an2.prototype={
t(d){var x=this,w=null,v=new C.cQn(x),u=A.T(A.f(x.c,w,w,w,w,B.kN,w,w),1),t=x.d,s=x.e,r=v.$3(B.hh,"Menos",t>s?t-1:w),q=x.f
return A.z(A.a([u,r,new A.A5(t,x.r,s,q,40,w),v.$3(B.cT,"Mais",t<q?t+1:w)],y.p),B.r,B.h,B.i,0,w)}}
C.aPL.prototype={
t(d){var x=null,w=this.c,v=w.y===D.QW,u=v?C.d5h():new A.L(D.ar9,x,x,A.W(20),x,x,B.x),t=A.ad7(w.d===B.lp?B.mU:B.kr,-0.016),s=A.f(w.c,x,x,x,x,B.bp,x,x),r=y.p
r=A.a([t,B.a3,A.T(A.x(A.a([s,B.an,A.f(v?w.gzT():w.gzT()+", a aguardar pagamento",x,x,x,x,B.bG,x,x)],r),B.A,B.h,B.i),1)],r)
if(v)r.push(D.c63)
else r.push(new A.aq(A.d2(B.dm,x,x,new C.col(this),x,x),x))
return A.v(x,A.z(r,B.r,B.h,B.i,0,x),B.m,x,x,u,x,x,x,B.cD,x,x,x)}}
C.aGV.prototype={
t(d){return new A.jA(this.c,6,null,null,null)}}
C.aFZ.prototype={
t(d){var x=null,w=$.aL,v=A.W(999)
return A.v(x,A.f("Pago",x,x,x,x,A.aG(x,x,B.u,x,x,x,x,x,x,x,x,11,x,x,B.B,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.m,x,x,new A.L(w,x,x,v,x,x,B.x),x,x,x,B.hN,x,x,x)}}
C.azd.prototype={
t(d){var x=null,w=C.d5h()
return A.v(x,A.x(A.a([D.c65,B.R,D.clI,B.au,A.f("Em breve vais poder reservar e pagar aqui o alojamento e o transporte que os anfitri\xf5es combinarem.",x,x,x,x,B.c1,B.a5,x)],y.p),B.r,B.h,B.i),B.m,x,x,w,x,x,x,B.d6,x,x,x)}}
var z=a.updateTypes(["E<r<rG>>(al,c)","C(rG)","RY(N)","E<~>()","rG(a2<c,@>)"])
C.d4R.prototype={
$2(d,e){return this.aLV(d,e)},
aLV(d,e){var x=0,w=A.n(y.h),v,u,t,s,r
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:s=$.O().b
s===$&&A.b()
u=s.gbh().e.a
u=u==null?null:u.r
t=u==null?null:u.a
if(t==null){v=D.YO
x=1
break}r=J
x=3
return A.d(s.R("guest_offer_reservations").aj(0,"id, offer_id, quantity, nights, amount, status, created_at, guest_offers(title, kind)").T("wedding_id",e).T("guest_id",t).CH("status","cancelled").cs(0,"created_at",!1),$async$$2)
case 3:s=r.da(g,C.e9G(),y.c).bK(0,new C.d4Q())
s=A.X(s,s.$ti.i("D.E"))
v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
C.d4Q.prototype={
$1(d){return!(d.y===D.QV&&new A.a9(Date.now(),0,!1).ca(d.z).a>21e8)},
$S:z+1}
C.d85.prototype={
$1(d){return this.aN5(d)},
aN5(d){var x=0,w=A.n(y.i),v,u,t
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A
t=J
x=3
return A.d(A.SO(),$async$$1)
case 3:v=u.dw(t.i(f,"platform_commission_percentage"))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:198}
C.bi7.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.b
t=v.a.e
u.ab($.b2z().$1(t))
u.ab($.doZ().$1(t))
return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.bi6.prototype={
$0(){return B.hv},
$S:73}
C.bi5.prototype={
$2(d,e){return A.d6(D.aMI,null,B.ar,null,!1,!1)},
$S:1498}
C.bi4.prototype={
$1(d){var x,w,v,u,t,s,r=this,q=null,p=y.p,o=A.a([A.f("Os anfitri\xf5es combinaram estas op\xe7\xf5es para ti. Reserva e paga aqui mesmo.",q,q,q,q,A.aG(q,q,B.a_,q,q,q,q,q,q,q,q,13,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),q,q)],p),n=r.b,m=J.a7(n)
if(m.gbH(n)){x=A.a([B.bd,D.chT,B.R],p)
for(n=m.gU(n),m=r.c;n.p();)B.e.n(x,A.a([new C.aPL(n.gB(n),m,q),B.ag],p))
B.e.n(o,x)}o.push(B.bd)
n=J.a7(d)
if(n.ga1(d))o.push(D.aIu)
else for(m=r.a.e,x=r.c,w=0;w<2;++w){v=D.bCa[w]
if(n.bO(d,new C.bi2(v))){u=A.a([A.f(v.d,q,q,q,q,B.hy,q,q),B.R],p)
for(t=n.bK(d,new C.bi3(v)),s=J.ab(t.a),t=new A.eQ(s,t.b,t.$ti.i("eQ<1>"));t.p();)B.e.n(u,A.a([new C.aQa(s.gB(s),m,x,q),B.R],p))
u.push(B.N)
B.e.n(o,u)}}return A.d6(o,q,D.awC,q,!1,!1)},
$S:1499}
C.bi2.prototype={
$1(d){return d.b===this.a},
$S:520}
C.bi3.prototype={
$1(d){return d.b===this.a},
$S:520}
C.cp5.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.a
x=4
return A.d(A.bA(B.u,new C.cp4(u,v.c),!1,v.b,!0,!0,B.q4,y.y),$async$$0)
case 4:x=e===!0?2:3
break
case 2:x=5
return A.d(u.r.$0(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.cp4.prototype={
$1(d){return new C.RY(this.b,this.a.f,null)},
$S:z+2}
C.cKN.prototype={
$0(){return this.a.y=!0},
$S:0}
C.cKO.prototype={
$0(){return this.a.y=!1},
$S:0}
C.cKP.prototype={
$0(){return this.a.y=!1},
$S:0}
C.cKS.prototype={
$1(d){var x=this.a
return x.m(new C.cKR(x,d))},
$S:8}
C.cKR.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cKT.prototype={
$1(d){var x=this.a
return x.m(new C.cKQ(x,d))},
$S:8}
C.cKQ.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.cQn.prototype={
$3(d,e,f){var x=null,w=A.z0(x,B.z,B.Oo,x,x,x,x,x,x,B.u,x,x,x,x,x,x,x,x,x),v=f==null?x:new C.cQo(this.a,f)
return new A.aq(F.dsA(A.b2(d,x,x,x,x),v,w,e),x)},
$S:521}
C.cQo.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0}
C.col.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.d(C.d0H(u.c.a),$async$$0)
case 2:x=3
return A.d(u.d.$0(),$async$$0)
case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"e9G","dR3",4)
w(C.alM.prototype,"gb8q","L0",3)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.a6B,A.fd)
x(C.rG,A.P)
w(A.ci,[C.d4R,C.bi5])
w(A.bs,[C.d4Q,C.d85,C.bi4,C.bi2,C.bi3,C.cp4,C.cKS,C.cKT,C.cQn])
w(A.ev,[C.Ma,C.aQa])
w(A.bN,[C.bi7,C.bi6,C.cp5,C.cKN,C.cKO,C.cKP,C.cKR,C.cKQ,C.cQo,C.col])
x(C.RY,A.dF)
x(C.alM,A.dB)
w(A.F,[C.an2,C.aPL,C.aGV,C.aFZ,C.azd])})()
A.bt(b.typeUniverse,JSON.parse('{"RY":{"K":[],"e":[],"h":[]},"Ma":{"K":[],"e":[],"h":[]},"aQa":{"K":[],"e":[],"h":[]},"alM":{"a0":["RY"]},"an2":{"F":[],"e":[],"h":[]},"aPL":{"F":[],"e":[],"h":[]},"aGV":{"F":[],"e":[],"h":[]},"aFZ":{"F":[],"e":[],"h":[]},"azd":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{X:x("as<r<nz>>"),E:x("as<r<rG>>"),e:x("as<C>"),Z:x("as<V>"),c:x("rG"),s:x("p<c>"),p:x("p<e>"),h:x("r<rG>"),f:x("a2<@,@>"),w:x("dv"),K:x("P"),N:x("c"),q:x("dh"),y:x("C"),i:x("V"),z:x("@"),Q:x("a2<c,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ar9=new A.a5(1,0.9647058823529412,0.8901960784313725,0.8745098039215686,B.J)
D.awC=new A.Z(20,8,20,60)
D.awP=new A.Z(24,12,24,24)
D.cox=new A.A("Total",null,B.c2,null,null,null,null,null,null,null)
D.aCZ=new A.b7(1,B.ac,D.cox,null)
D.QV=new C.a6B(0,"pendingPayment")
D.QW=new C.a6B(1,"paid")
D.aEX=new C.a6B(2,"cancelled")
D.aIu=new A.BW("Ainda n\xe3o h\xe1 op\xe7\xf5es de alojamento ou transporte.",B.p6,null)
D.ciq=new A.A("N\xe3o foi poss\xedvel carregar. Puxa para tentar de novo.",null,null,null,null,null,null,null,null,null)
D.aMI=x([D.ciq],y.p)
D.bCa=x([B.lp,B.Fu],A.B("p<a6z>"))
D.YO=x([],A.B("p<rG>"))
D.bIn=new C.azd(null)
D.bOG=new A.I(B.ar,D.bIn,null)
D.bQy=new A.mX("Alojamento e transporte",null,null,20,!0,null)
D.c63=new C.aFZ(null)
D.c65=new A.YR(B.mV,-0.016,48,null)
D.chT=new A.A("As tuas reservas",null,B.hy,null,null,null,null,null,null,null)
D.clI=new A.A("Em breve",null,B.hy,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eoN","doZ",()=>B.bk.ev(0,new C.d4R(),y.h,y.N))
x($,"eqd","dp9",()=>A.dW(new C.d85(),null,!1,null,null,y.i))})()};
(a=>{a["qLb1y6gC2M0YaUp/Ts7qG1oBrvU="]=a.current})($__dart_deferred_initializers__);