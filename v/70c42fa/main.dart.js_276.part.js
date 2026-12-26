((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dQu(d){var x
switch(d){case"paid":x=D.Pm
break
case"cancelled":x=D.aCu
break
default:x=D.Pl
break}return x},
dAp(d){var x,w,v,u,t,s=null,r=J.a7(d),q=y.Q.a(r.h(d,"guest_offers")),p=A.a_(r.h(d,"id"))
A.y(r.h(d,"offer_id"))
x=r.h(d,"offer_title")
if(x==null)x=q==null?s:J.i(q,"title")
A.y(x)
if(x==null)x=""
w=r.h(d,"kind")
if(w==null)w=q==null?s:J.i(q,"kind")
w=A.y(w)==="transport"?B.Ej:B.kX
A.y(r.h(d,"guest_name"))
A.y(r.h(d,"guest_avatar_url"))
v=A.aA(r.h(d,"quantity"))
v=v==null?s:B.l.G(v)
if(v==null)v=1
u=A.aA(r.h(d,"nights"))
u=u==null?s:B.l.G(u)
if(u==null)u=1
A.aA(r.h(d,"amount"))
t=C.dQu(A.y(r.h(d,"status")))
r=A.y(r.h(d,"created_at"))
r=A.cS(r==null?"":r)
r=r==null?s:r.d2()
return new C.qV(p,x,w,v,u,t,r==null?new A.aa(Date.now(),0,!1):r)},
cNN(d){var x=0,w=A.n(y.H),v,u
var $async$cNN=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=$.Q().b
u===$&&A.b()
v=y.z
x=2
return A.d(u.aG("cancel_guest_reservation",A.S(["p_reservation_id",d],y.N,v),v),$async$cNN)
case 2:return A.l(null,w)}})
return A.m($async$cNN,w)},
cOx(d,e,f,g){return C.dS6(d,e,f,g)},
dS6(d,e,f,g){var x=0,w=A.n(y.N),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$cOx=A.j(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:m=A.kl("/guest-stay/"+d)
l=null
u=4
p=$.Q().b
p===$&&A.b()
p=p.ax
p===$&&A.b()
x=7
return A.d(p.f5("create-guest-reservation-checkout",A.S(["offer_id",f,"quantity",g,"nights",e,"success_url",m,"cancel_url",m],y.N,y.K)),$async$cOx)
case 7:l=i
u=2
x=6
break
case 4:u=3
k=t.pop()
p=A.a9(k)
if(p instanceof A.os){s=p
r=s.b
q=y.f.b(r)?A.y(J.i(r,"error")):null
if(q!=null)throw A.q(A.b2v(q))
throw k}else throw k
x=6
break
case 3:x=2
break
case 6:p=y.Q.a(l.a)
n=A.y(p==null?null:J.i(p,"url"))
if(n==null)throw A.q(A.eO("Checkout sem URL devolvido"))
v=n
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cOx,w)},
dn4(d){var x
A:{if("sold_out"===d){x="J\xe1 n\xe3o h\xe1 lugares suficientes. Tenta com menos."
break A}if("partner_not_onboarded"===d){x="O parceiro ainda n\xe3o ativou os pagamentos na app. Tenta mais tarde."
break A}if("offer_unavailable"===d||"not_found"===d){x="Esta op\xe7\xe3o j\xe1 n\xe3o est\xe1 dispon\xedvel."
break A}if("forbidden"===d){x="S\xf3 os convidados deste evento podem reservar."
break A}if("feature_locked"===d){x="As reservas de alojamento e transporte chegam em breve."
break A}x="N\xe3o foi poss\xedvel abrir o pagamento. Tenta novamente."
break A}return x},
a4v:function a4v(d,e){this.a=d
this.b=e},
qV:function qV(d,e,f,g,h,i,j){var _=this
_.a=d
_.c=e
_.d=f
_.r=g
_.w=h
_.y=i
_.z=j},
cRH:function cRH(){},
cRG:function cRG(){},
cUt:function cUt(){},
dAn(d){return new C.KF(d,null)},
KF:function KF(d,e){this.e=d
this.a=e},
bcB:function bcB(d,e){this.a=d
this.b=e},
bcA:function bcA(){},
bcz:function bcz(){},
bcy:function bcy(d,e,f){this.a=d
this.b=e
this.c=f},
bcw:function bcw(d){this.a=d},
bcx:function bcx(d){this.a=d},
aM8:function aM8(d,e,f,g){var _=this
_.e=d
_.f=e
_.r=f
_.a=g},
cf2:function cf2(d,e,f){this.a=d
this.b=e
this.c=f},
cf1:function cf1(d,e){this.a=d
this.b=e},
Qb:function Qb(d,e,f){this.d=d
this.e=e
this.a=f},
aiW:function aiW(){var _=this
_.w=1
_.x=$
_.y=!1
_.d=$
_.c=_.a=null},
czT:function czT(d){this.a=d},
czU:function czU(d){this.a=d},
czV:function czV(d){this.a=d},
czY:function czY(d){this.a=d},
czX:function czX(d,e){this.a=d
this.b=e},
czZ:function czZ(d){this.a=d},
czW:function czW(d,e){this.a=d
this.b=e},
ak5:function ak5(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
cE9:function cE9(d){this.a=d},
cEa:function cEa(d,e){this.a=d
this.b=e},
aLK:function aLK(d,e,f){this.c=d
this.d=e
this.a=f},
cek:function cek(d){this.a=d},
cS6(){var x=A.a3(22),w=$.aI.ck(0.45)
return new A.R(B.u,null,A.aX(w,1),x,B.cQ,null,B.z)},
cZn(d){return""+A.aw(d)+" "+B.aX[A.aj(d)-1]},
dUB(d){var x,w,v
if(d.b===B.kX&&d.r!=null){x=d.w
w=d.r
if(x==null){w.toString
x="A partir de "+C.cZn(w)}else{w.toString
x=C.cZn(w)+" a "+C.cZn(x)}return x}v=d.x
if(v==null)return null
return C.cZn(v)+", "+B.f.aP(B.k.k(A.hb(v)),2,"0")+":"+B.f.aP(B.k.k(A.fX(v)),2,"0")},
aDc:function aDc(d,e){this.c=d
this.a=e},
aCg:function aCg(d){this.a=d},
avK:function avK(d){this.a=d}},D,F
J=c[1]
A=c[0]
B=c[2]
E=c[306]
C=a.updateHolder(c[23],C)
D=c[313]
F=c[98]
C.a4v.prototype={
J(){return"GuestReservationStatus."+this.b}}
C.qV.prototype={
gza(){var x,w=this.d,v=this.r,u=""+v
if(w===B.kX){w=v===1?w.e:w.f
v=this.w
x=v===1?"noite":"noites"
x=u+" "+w+", "+v+" "+x
w=x}else{w=v===1?w.e:w.f
w=u+" "+w}return w}}
C.KF.prototype={
ba(d,e){var x,w,v,u,t=null,s=A.kq(e.F($.d13(),y.e),y.y),r=s==null?t:s.b.a
if(r==null)r=!1
s=this.e
x=e.F($.aYY().$1(s),y.X)
s=A.kq(e.F($.d9k().$1(s),y.E),y.h)
w=s==null?t:s.b.a
if(w==null)w=D.X2
s=new C.bcB(this,e)
v=A.a([A.aB(t,A.aO(d,B.aU,y.w).w.r.b,t),D.bMS],y.p)
u=!r
if(u)v.push(D.bLm)
return A.cq(t,B.bs,A.bJ(!1,new A.oO(v,u?B.a8:A.Bx(A.i8(x,new C.bcy(this,w,s),new C.bcz(),new C.bcA(),!1,!0,!1),t,s),t),t,B.a3,!1),!0,B.wb)}}
C.aM8.prototype={
ba(d,e){var x,w,v,u,t,s,r,q,p=null,o="Esgotado",n=this.e,m=A.kq(e.F($.d9s(),y.Z),y.i),l=m==null?p:m.b.a
if(l==null)l=0
x=C.dUB(n)
w=n.gP7()===0
m=n.b
v=m===B.kX
u=v?"/ noite":"/ lugar"
t=C.cS6()
s=v?B.mo:B.k5
s=A.aaJ(s,v?-0.014:0.012)
r=A.f(n.c,p,p,p,p,B.bT,p,p)
q=A.a([n.Q],y.s)
if(x!=null)q.push(x)
v=y.p
q=A.a([A.F(A.a([s,B.a6,A.V(A.w(A.a([r,B.aB,A.f(B.e.Z(q,", "),p,p,p,p,B.by,p,p)],v),B.G,B.h,B.j),1),B.aa,A.w(A.a([A.f(A.aD(A.jg(n.f,l),!0),p,p,p,p,B.bT,p,p),A.f(u,p,p,p,p,B.eG,p,p)],v),B.ct,B.h,B.j)],v),B.t,B.h,B.j,0,p)],v)
s=n.d
if(s!=null&&s.length!==0)B.e.n(q,A.a([B.ac,A.f(s,p,p,p,p,E.abk,p,p)],v))
q.push(B.V)
v=n.e
q.push(new C.aDc(v===0?1:n.at/v,p))
q.push(B.ay)
if(w)m=o
else{v=n.gP7()
m=v===1?m.e:m.f
m=""+v+" "+m+" livres"}q.push(A.f(m,p,p,p,p,B.by,p,p))
q.push(B.V)
m=w||!n.as?p:new C.cf2(this,d,n)
v=A.cc(B.S,p,p,p,B.tl,p,B.ag,p,p,p)
if(w)s=o
else s=n.as?"Reservar":"Pagamentos ainda indispon\xedveis"
q.push(new A.ap(A.bH(A.f(s,p,p,p,p,p,p,p),m,v),p))
return A.x(p,A.w(q,B.C,B.h,B.j),B.p,p,p,t,p,p,p,B.cu,p,p,p)}}
C.Qb.prototype={
P(){return new C.aiW()}}
C.aiW.prototype={
ga5x(){var x=this.x
return x===$?this.x=this.a.d.gbuF():x},
JH(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$JH=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.p(new C.czT(s))
u=4
o=s.a
n=o.e
o=o.d
m=s.w
x=7
return A.d(C.cOx(n,s.ga5x(),o.a,m),$async$JH)
case 7:r=e
x=8
return A.d(A.qo(A.dn(r,0,null),B.wa,"_self"),$async$JH)
case 8:q=e
o=s.c
if(o==null){x=1
break}if(!q)o.O(y.q).f.a3(B.a9R)
o=s.c
o.toString
A.al(o,!1).an(!0)
u=2
x=6
break
case 4:u=3
k=t.pop()
o=A.a9(k)
if(o instanceof A.DR){p=o
o=s.c
if(o==null){x=1
break}o.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.f(C.dn4(p.a),null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))
s.p(new C.czU(s))}else{o=s.c
if(o==null){x=1
break}o.O(y.q).f.a3(A.c0(null,null,null,null,null,B.x,null,A.f(C.dn4("unknown"),null,null,null,null,null,null,null),null,B.T,null,null,null,null,null,null,null,null,null,null))
s.p(new C.czV(s))}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$JH,w)},
t(d){var x,w,v,u,t,s,r=this,q=null,p=r.a.d,o=A.kq(r.gR().F($.d9s(),y.Z),y.i),n=o==null?q:o.b.a
if(n==null)n=0
x=p.b===B.kX
o=r.w
w=x?r.ga5x():1
v=A.jg(p.f*o*w,n)
if(p.gP7()<1)u=1
else u=p.gP7()>20?20:p.gP7()
o=A.c2(A.x(q,q,B.p,q,q,new A.R(B.ca,q,q,A.a3(2),q,q,B.z),q,4,q,q,q,q,40),q,q)
w=y.p
t=A.F(A.a([A.aaJ(x?B.mo:B.k5,-0.016),B.a6,A.V(A.f(p.c,q,q,q,q,B.b1,q,q),1)],w),B.t,B.h,B.j,0,q)
s=x?"Quartos":"Lugares"
s=A.a([o,B.a_,t,B.bg,new C.ak5(s,r.w,1,u,new C.czY(r),q)],w)
if(x)B.e.n(s,A.a([B.V,new C.ak5("Noites",r.ga5x(),1,30,new C.czZ(r),q)],w))
s.push(B.bg)
o=C.cS6()
s.push(A.x(q,A.F(A.a([D.aAC,A.f(A.aD(v,!0),q,q,q,q,B.h7,q,q)],w),B.t,B.h,B.j,0,q),B.p,q,q,o,q,q,q,B.cu,q,q,q))
s.push(B.M)
s.push(A.f("Inclui a taxa de servi\xe7o. Pagas com cart\xe3o num ecr\xe3 seguro.",q,q,q,q,A.aK(q,q,B.Z,q,q,q,q,q,q,q,q,12,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q))
s.push(B.bg)
o=r.y?q:r.gb2F()
w=A.cc(B.S,q,q,q,B.dB,q,B.ag,q,q,q)
s.push(new A.ap(A.bH(A.f(r.y?"A abrir pagamento\u2026":"Pagar "+A.aD(v,!0),q,q,q,q,q,q,q),o,w),q))
return A.bJ(!0,new A.N(D.auz,A.w(s,B.C,B.h,B.I),q),q,B.a3,!0)}}
C.ak5.prototype={
t(d){var x=this,w=null,v=new C.cE9(x),u=A.V(A.f(x.c,w,w,w,w,B.lC,w,w),1),t=x.d,s=x.e,r=v.$3(B.jb,"Menos",t>s?t-1:w),q=x.f
return A.F(A.a([u,r,new A.z2(t,x.r,s,q,40,w),v.$3(B.dh,"Mais",t<q?t+1:w)],y.p),B.t,B.h,B.j,0,w)}}
C.aLK.prototype={
t(d){var x=null,w=this.c,v=w.y===D.Pm,u=v?C.cS6():new A.R(D.ap0,x,x,A.a3(20),x,x,B.z),t=A.aaJ(w.d===B.kX?B.mo:B.k5,-0.016),s=A.f(w.c,x,x,x,x,B.bH,x,x),r=y.p
r=A.a([t,B.a6,A.V(A.w(A.a([s,B.aB,A.f(v?w.gza():w.gza()+", a aguardar pagamento",x,x,x,x,B.by,x,x)],r),B.G,B.h,B.j),1)],r)
if(v)r.push(D.c1W)
else r.push(new A.ap(A.cW(B.d3,x,x,new C.cek(this),x,x),x))
return A.x(x,A.F(r,B.t,B.h,B.j,0,x),B.p,x,x,u,x,x,x,B.cu,x,x,x)}}
C.aDc.prototype={
t(d){return new A.jF(this.c,6,null,null,null)}}
C.aCg.prototype={
t(d){var x=null,w=$.aI,v=A.a3(999)
return A.x(x,A.f("Pago",x,x,x,x,A.aK(x,x,B.u,x,x,x,x,x,x,x,x,11,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.p,x,x,new A.R(w,x,x,v,x,x,B.z),x,x,x,B.ix,x,x,x)}}
C.avK.prototype={
t(d){var x=null,w=C.cS6()
return A.x(x,A.w(A.a([D.c1Y,B.V,D.cgx,B.ay,A.f("Em breve vais poder reservar e pagar aqui o alojamento e o transporte que os anfitri\xf5es combinarem.",x,x,x,x,B.bV,B.a4,x)],y.p),B.t,B.h,B.j),B.p,x,x,w,x,x,x,B.cX,x,x,x)}}
var z=a.updateTypes(["E<t<qV>>(aq,c)","B(qV)","Qb(K)","E<~>()","qV(a4<c,@>)"])
C.cRH.prototype={
$2(d,e){return this.aHr(d,e)},
aHr(d,e){var x=0,w=A.n(y.h),v,u,t,s,r
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:s=$.Q().b
s===$&&A.b()
u=s.gbo().e.a
u=u==null?null:u.r
t=u==null?null:u.a
if(t==null){v=D.X2
x=1
break}r=J
x=3
return A.d(s.S("guest_offer_reservations").ak(0,"id, offer_id, quantity, nights, amount, status, created_at, guest_offers(title, kind)").U("wedding_id",e).U("guest_id",t).BQ("status","cancelled").cJ(0,"created_at",!1),$async$$2)
case 3:s=r.dw(g,C.dTA(),y.c).bS(0,new C.cRG())
s=A.W(s,s.$ti.i("z.E"))
v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
C.cRG.prototype={
$1(d){return!(d.y===D.Pl&&new A.aa(Date.now(),0,!1).ce(d.z).a>21e8)},
$S:z+1}
C.cUt.prototype={
$1(d){return this.aIm(d)},
aIm(d){var x=0,w=A.n(y.i),v,u,t
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A
t=J
x=3
return A.d(A.R4(),$async$$1)
case 3:v=u.du(t.i(f,"platform_commission_percentage"))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:204}
C.bcB.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.b
t=v.a.e
u.ah($.aYY().$1(t))
u.ah($.d9k().$1(t))
return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.bcA.prototype={
$0(){return B.h3},
$S:74}
C.bcz.prototype={
$2(d,e){return A.d6(D.aK1,null,B.ap,null,!1,!1)},
$S:1466}
C.bcy.prototype={
$1(d){var x,w,v,u,t,s,r=this,q=null,p=y.p,o=A.a([A.f("Os anfitri\xf5es combinaram estas op\xe7\xf5es para ti. Reserva e paga aqui mesmo.",q,q,q,q,A.aK(q,q,B.Z,q,q,q,q,q,q,q,q,13,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),q,q)],p),n=r.b,m=J.a7(n)
if(m.gbE(n)){x=A.a([B.bg,D.cd9,B.V],p)
for(n=m.gW(n),m=r.c;n.q();)B.e.n(x,A.a([new C.aLK(n.gD(n),m,q),B.ac],p))
B.e.n(o,x)}o.push(B.bg)
n=J.a7(d)
if(n.gY(d))o.push(D.aFU)
else for(m=r.a.e,x=r.c,w=0;w<2;++w){v=D.bzh[w]
if(n.bP(d,new C.bcw(v))){u=A.a([A.f(v.d,q,q,q,q,B.h7,q,q),B.V],p)
for(t=n.bS(d,new C.bcx(v)),s=J.ag(t.a),t=new A.eG(s,t.b,t.$ti.i("eG<1>"));t.q();)B.e.n(u,A.a([new C.aM8(s.gD(s),m,x,q),B.V],p))
u.push(B.M)
B.e.n(o,u)}}return A.d6(o,q,D.aum,q,!1,!1)},
$S:1467}
C.bcw.prototype={
$1(d){return d.b===this.a},
$S:520}
C.bcx.prototype={
$1(d){return d.b===this.a},
$S:520}
C.cf2.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.a
x=4
return A.d(A.bM(B.u,new C.cf1(u,v.c),!1,v.b,!0,!0,B.pd,y.y),$async$$0)
case 4:x=e===!0?2:3
break
case 2:x=5
return A.d(u.r.$0(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.cf1.prototype={
$1(d){return new C.Qb(this.b,this.a.f,null)},
$S:z+2}
C.czT.prototype={
$0(){return this.a.y=!0},
$S:0}
C.czU.prototype={
$0(){return this.a.y=!1},
$S:0}
C.czV.prototype={
$0(){return this.a.y=!1},
$S:0}
C.czY.prototype={
$1(d){var x=this.a
return x.p(new C.czX(x,d))},
$S:11}
C.czX.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.czZ.prototype={
$1(d){var x=this.a
return x.p(new C.czW(x,d))},
$S:11}
C.czW.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.cE9.prototype={
$3(d,e,f){var x=null,w=A.xW(x,B.y,B.MT,x,x,x,x,x,x,B.u,x,x,x,x,x,x,x,x,x),v=f==null?x:new C.cEa(this.a,f)
return new A.ap(F.dcK(A.b2(d,x,x,x,x),v,w,e),x)},
$S:521}
C.cEa.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0}
C.cek.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.d(C.cNN(u.c.a),$async$$0)
case 2:x=3
return A.d(u.d.$0(),$async$$0)
case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"dTA","dAp",4)
w(C.aiW.prototype,"gb2F","JH",3)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.a4v,A.fn)
x(C.qV,A.O)
w(A.cy,[C.cRH,C.bcz])
w(A.bz,[C.cRG,C.cUt,C.bcy,C.bcw,C.bcx,C.cf1,C.czY,C.czZ,C.cE9])
w(A.eT,[C.KF,C.aM8])
w(A.bQ,[C.bcB,C.bcA,C.cf2,C.czT,C.czU,C.czV,C.czX,C.czW,C.cEa,C.cek])
x(C.Qb,A.dI)
x(C.aiW,A.dA)
w(A.G,[C.ak5,C.aLK,C.aDc,C.aCg,C.avK])})()
A.bD(b.typeUniverse,JSON.parse('{"Qb":{"I":[],"e":[],"h":[]},"KF":{"I":[],"e":[],"h":[]},"aM8":{"I":[],"e":[],"h":[]},"aiW":{"Y":["Qb"]},"ak5":{"G":[],"e":[],"h":[]},"aLK":{"G":[],"e":[],"h":[]},"aDc":{"G":[],"e":[],"h":[]},"aCg":{"G":[],"e":[],"h":[]},"avK":{"G":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{X:x("av<t<n2>>"),E:x("av<t<qV>>"),e:x("av<B>"),Z:x("av<U>"),c:x("qV"),s:x("r<c>"),p:x("r<e>"),h:x("t<qV>"),f:x("a4<@,@>"),w:x("dK"),K:x("O"),N:x("c"),q:x("di"),y:x("B"),i:x("U"),z:x("@"),Q:x("a4<c,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ap0=new A.a2(1,0.9647058823529412,0.8901960784313725,0.8745098039215686,B.F)
D.aum=new A.Z(20,8,20,60)
D.auz=new A.Z(24,12,24,24)
D.cj2=new A.C("Total",null,B.bW,null,null,null,null,null,null,null)
D.aAC=new A.bs(1,B.ak,D.cj2,null)
D.Pl=new C.a4v(0,"pendingPayment")
D.Pm=new C.a4v(1,"paid")
D.aCu=new C.a4v(2,"cancelled")
D.aFU=new A.AP("Ainda n\xe3o h\xe1 op\xe7\xf5es de alojamento ou transporte.",B.os,null)
D.cdD=new A.C("N\xe3o foi poss\xedvel carregar. Puxa para tentar de novo.",null,null,null,null,null,null,null,null,null)
D.aK1=x([D.cdD],y.p)
D.bzh=x([B.kX,B.Ej],A.D("r<a4t>"))
D.X2=x([],A.D("r<qV>"))
D.bFl=new C.avK(null)
D.bLm=new A.N(B.ap,D.bFl,null)
D.bMS=new A.mt("Alojamento e transporte",null,null,20,!0,null)
D.c1W=new C.aCg(null)
D.c1Y=new A.X2(B.mp,-0.016,48,null)
D.cd9=new A.C("As tuas reservas",null,B.h7,null,null,null,null,null,null,null)
D.cgx=new A.C("Em breve",null,B.h7,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e78","d9k",()=>B.bp.f2(0,new C.cRH(),y.h,y.N))
x($,"e8h","d9s",()=>A.en(new C.cUt(),null,!1,null,null,y.i))})()};
(a=>{a["bcCe7PRrDjpmKeYH1E7WF+waT7s="]=a.current})($__dart_deferred_initializers__);