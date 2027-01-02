((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dIY(d){var x
switch(d){case"paid":x=D.Oq
break
case"cancelled":x=D.aBj
break
default:x=D.Op
break}return x},
dt2(d){var x,w,v,u,t,s=null,r=J.a6(d),q=y.Q.a(r.h(d,"guest_offers")),p=A.X(r.h(d,"id"))
A.w(r.h(d,"offer_id"))
x=r.h(d,"offer_title")
if(x==null)x=q==null?s:J.h(q,"title")
A.w(x)
if(x==null)x=""
w=r.h(d,"kind")
if(w==null)w=q==null?s:J.h(q,"kind")
w=A.w(w)==="transport"?B.DM:B.kG
A.w(r.h(d,"guest_name"))
A.w(r.h(d,"guest_avatar_url"))
v=A.aB(r.h(d,"quantity"))
v=v==null?s:B.k.F(v)
if(v==null)v=1
u=A.aB(r.h(d,"nights"))
u=u==null?s:B.k.F(u)
if(u==null)u=1
A.aB(r.h(d,"amount"))
t=C.dIY(A.w(r.h(d,"status")))
r=A.w(r.h(d,"created_at"))
r=A.cM(r==null?"":r)
r=r==null?s:r.cW()
return new C.qD(p,x,w,v,u,t,r==null?new A.aa(Date.now(),0,!1):r)},
cHJ(d){var x=0,w=A.n(y.H),v,u
var $async$cHJ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=$.P().b
u===$&&A.b()
v=y.z
x=2
return A.d(u.aE("cancel_guest_reservation",A.S(["p_reservation_id",d],y.N,v),v),$async$cHJ)
case 2:return A.l(null,w)}})
return A.m($async$cHJ,w)},
cIs(d,e,f,g){return C.dKu(d,e,f,g)},
dKu(d,e,f,g){var x=0,w=A.n(y.N),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$cIs=A.j(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:m=A.kE("/guest-stay/"+d)
l=null
u=4
p=$.P().b
p===$&&A.b()
p=p.ax
p===$&&A.b()
x=7
return A.d(p.f2("create-guest-reservation-checkout",A.S(["offer_id",f,"quantity",g,"nights",e,"success_url",m,"cancel_url",m],y.N,y.K)),$async$cIs)
case 7:l=i
u=2
x=6
break
case 4:u=3
k=t.pop()
p=A.a9(k)
if(p instanceof A.pq){s=p
r=s.b
q=y.f.b(r)?A.w(J.h(r,"error")):null
if(q!=null)throw A.q(A.b0h(q))
throw k}else throw k
x=6
break
case 3:x=2
break
case 6:p=y.Q.a(l.a)
n=A.w(p==null?null:J.h(p,"url"))
if(n==null)throw A.q(A.eH("Checkout sem URL devolvido"))
v=n
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cIs,w)},
dg1(d){var x
A:{if("sold_out"===d){x="J\xe1 n\xe3o h\xe1 lugares suficientes. Tenta com menos."
break A}if("partner_not_onboarded"===d){x="O parceiro ainda n\xe3o ativou os pagamentos na app. Tenta mais tarde."
break A}if("offer_unavailable"===d||"not_found"===d){x="Esta op\xe7\xe3o j\xe1 n\xe3o est\xe1 dispon\xedvel."
break A}if("forbidden"===d){x="S\xf3 os convidados deste evento podem reservar."
break A}if("feature_locked"===d){x="As reservas de alojamento e transporte chegam em breve."
break A}x="N\xe3o foi poss\xedvel abrir o pagamento. Tenta novamente."
break A}return x},
a3q:function a3q(d,e){this.a=d
this.b=e},
qD:function qD(d,e,f,g,h,i,j){var _=this
_.a=d
_.c=e
_.d=f
_.r=g
_.w=h
_.y=i
_.z=j},
cLr:function cLr(){},
cLq:function cLq(){},
cO0:function cO0(){},
dt0(d){return new C.K9(d,null)},
K9:function K9(d,e){this.e=d
this.a=e},
bas:function bas(d,e){this.a=d
this.b=e},
bar:function bar(){},
baq:function baq(){},
bap:function bap(d,e,f){this.a=d
this.b=e
this.c=f},
ban:function ban(d){this.a=d},
bao:function bao(d){this.a=d},
aKe:function aKe(d,e,f,g){var _=this
_.e=d
_.f=e
_.r=f
_.a=g},
cbD:function cbD(d,e,f){this.a=d
this.b=e
this.c=f},
cbC:function cbC(d,e){this.a=d
this.b=e},
PC:function PC(d,e,f){this.d=d
this.e=e
this.a=f},
ahu:function ahu(){var _=this
_.w=1
_.x=$
_.y=!1
_.d=$
_.c=_.a=null},
cuC:function cuC(d){this.a=d},
cuD:function cuD(d){this.a=d},
cuE:function cuE(d){this.a=d},
cuH:function cuH(d){this.a=d},
cuG:function cuG(d,e){this.a=d
this.b=e},
cuI:function cuI(d){this.a=d},
cuF:function cuF(d,e){this.a=d
this.b=e},
aiF:function aiF(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
cyv:function cyv(d){this.a=d},
cyw:function cyw(d,e){this.a=d
this.b=e},
aJQ:function aJQ(d,e,f){this.c=d
this.d=e
this.a=f},
caV:function caV(d){this.a=d},
cLT(){var x=A.a5(22),w=$.ay.cc(0.45)
return new A.R(B.t,null,A.aV(w,1),x,B.cM,null,B.z)},
cSF(d){return""+A.aw(d)+" "+B.b8[A.ao(d)-1]},
dMT(d){var x,w,v
if(d.b===B.kG&&d.r!=null){x=d.w
w=d.r
if(x==null){w.toString
x="A partir de "+C.cSF(w)}else{w.toString
x=C.cSF(w)+" a "+C.cSF(x)}return x}v=d.x
if(v==null)return null
return C.cSF(v)+", "+B.f.aP(B.j.k(A.hK(v)),2,"0")+":"+B.f.aP(B.j.k(A.hw(v)),2,"0")},
aBq:function aBq(d,e){this.c=d
this.a=e},
aAw:function aAw(d){this.a=d},
au_:function au_(d){this.a=d}},D,F,G
J=c[1]
A=c[0]
B=c[2]
E=c[302]
C=a.updateHolder(c[23],C)
D=c[310]
F=c[207]
G=c[100]
C.a3q.prototype={
I(){return"GuestReservationStatus."+this.b}}
C.qD.prototype={
gwe(){var x,w=this.d,v=this.r,u=""+v
if(w===B.kG){w=v===1?w.e:w.f
v=this.w
x=v===1?"noite":"noites"
x=u+" "+w+", "+v+" "+x
w=x}else{w=v===1?w.e:w.f
w=u+" "+w}return w}}
C.K9.prototype={
b8(d,e){var x,w,v,u,t=null,s=A.jT(e.G($.cV6(),y.e),y.y),r=s==null?t:s.b.a
if(r==null)r=!1
s=this.e
x=e.G($.aWJ().$1(s),y.X)
s=A.jT(e.G($.d2g().$1(s),y.E),y.h)
w=s==null?t:s.b.a
if(w==null)w=D.W5
s=new C.bas(this,e)
v=A.a([A.aF(t,A.aR(d,B.b3,y.w).w.r.b,t),D.bLh],y.p)
u=!r
if(u)v.push(D.bJN)
return A.cO(t,B.bv,A.bE(!1,new A.nW(v,u?B.a9:A.FS(A.hS(x,new C.bap(this,w,s),new C.baq(),new C.bar(),!1,!0,!1),t,s),t),t,B.Z,!1),!0,B.Eg)}}
C.aKe.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p=null,o="Esgotado",n=this.e,m=A.jT(e.G($.d2q(),y.Z),y.i),l=m==null?p:m.b.a
if(l==null)l=0
x=C.dMT(n)
w=n.gOa()===0
m=n.b
v=m===B.kG
u=v?"/ noite":"/ lugar"
t=C.cLT()
s=v?B.lZ:B.jV
s=A.a9E(s,v?-0.014:0.012)
r=A.i(n.c,p,p,p,p,B.bN,p,p)
q=A.a([n.Q],y.s)
if(x!=null)q.push(x)
v=y.p
q=A.a([A.K(A.a([s,B.ah,A.a1(A.x(A.a([r,B.aN,A.i(B.e.a2(q,", "),p,p,p,p,B.bo,p,p)],v),B.G,B.h,B.l),1),B.ab,A.x(A.a([A.i(A.aH(A.jd(n.f,l),!0),p,p,p,p,B.bN,p,p),A.i(u,p,p,p,p,B.hr,p,p)],v),B.dY,B.h,B.l)],v),B.u,B.h,B.l,0,p)],v)
s=n.d
if(s!=null&&s.length!==0)B.e.n(q,A.a([B.ac,A.i(s,p,p,p,p,E.aad,p,p)],v))
q.push(B.V)
v=n.e
q.push(new C.aBq(v===0?1:n.at/v,p))
q.push(B.aC)
if(w)m=o
else{v=n.gOa()
m=v===1?m.e:m.f
m=""+v+" "+m+" livres"}q.push(A.i(m,p,p,p,p,B.bo,p,p))
q.push(B.V)
m=w||!n.as?p:new C.cbD(this,d,n)
v=A.cb(B.a3,p,p,p,B.oT,p,B.ad,p,p,p)
if(w)s=o
else s=n.as?"Reservar":"Pagamentos ainda indispon\xedveis"
q.push(new A.an(A.bC(A.i(s,p,p,p,p,p,p,p),m,v),p))
return A.y(p,A.x(q,B.E,B.h,B.l),B.r,p,p,t,p,p,p,B.d1,p,p,p)}}
C.PC.prototype={
R(){return new C.ahu()}}
C.ahu.prototype={
ga4v(){var x=this.x
return x===$?this.x=this.a.d.gbs2():x},
IX(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$IX=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.p(new C.cuC(s))
u=4
o=s.a
n=o.e
o=o.d
m=s.w
x=7
return A.d(C.cIs(n,s.ga4v(),o.a,m),$async$IX)
case 7:r=e
x=8
return A.d(A.wq(A.dx(r,0,null),B.vI,"_self"),$async$IX)
case 8:q=e
o=s.c
if(o==null){x=1
break}if(!q)o.O(y.q).f.a4(B.a8H)
o=s.c
o.toString
A.ap(o,!1).ap(!0)
u=2
x=6
break
case 4:u=3
k=t.pop()
o=A.a9(k)
if(o instanceof A.Dq){p=o
o=s.c
if(o==null){x=1
break}o.O(y.q).f.a4(A.c6(null,null,null,null,null,B.x,null,A.i(C.dg1(p.a),null,null,null,null,null,null,null),null,B.S,null,null,null,null,null,null,null,null,null,null))
s.p(new C.cuD(s))}else{o=s.c
if(o==null){x=1
break}o.O(y.q).f.a4(A.c6(null,null,null,null,null,B.x,null,A.i(C.dg1("unknown"),null,null,null,null,null,null,null),null,B.S,null,null,null,null,null,null,null,null,null,null))
s.p(new C.cuE(s))}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$IX,w)},
t(d){var x,w,v,u,t,s,r=this,q=null,p=r.a.d,o=A.jT(r.gP().G($.d2q(),y.Z),y.i),n=o==null?q:o.b.a
if(n==null)n=0
x=p.b===B.kG
o=r.w
w=x?r.ga4v():1
v=A.jd(p.f*o*w,n)
if(p.gOa()<1)u=1
else u=p.gOa()>20?20:p.gOa()
o=A.bY(A.y(q,q,B.r,q,q,new A.R(B.cb,q,q,A.a5(2),q,q,B.z),q,4,q,q,q,q,40),q,q)
w=y.p
t=A.K(A.a([A.a9E(x?B.lZ:B.jV,-0.016),B.ah,A.a1(A.i(p.c,q,q,q,q,B.ba,q,q),1)],w),B.u,B.h,B.l,0,q)
s=x?"Quartos":"Lugares"
s=A.a([o,B.a_,t,B.bp,new C.aiF(s,r.w,1,u,new C.cuH(r),q)],w)
if(x)B.e.n(s,A.a([B.V,new C.aiF("Noites",r.ga4v(),1,30,new C.cuI(r),q)],w))
s.push(B.bp)
o=C.cLT()
s.push(A.y(q,A.K(A.a([D.azm,A.i(A.aH(v,!0),q,q,q,q,B.fT,q,q)],w),B.u,B.h,B.l,0,q),B.r,q,q,o,q,q,q,B.d1,q,q,q))
s.push(B.M)
s.push(A.i("Inclui a taxa de servi\xe7o. Pagas com cart\xe3o num ecr\xe3 seguro.",q,q,q,q,A.aM(q,q,B.Y,q,q,q,q,q,q,q,q,12,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q))
s.push(B.bp)
o=r.y?q:r.gb0E()
w=A.cb(B.a3,q,q,q,B.eo,q,B.ad,q,q,q)
s.push(new A.an(A.bC(A.i(r.y?"A abrir pagamento\u2026":"Pagar "+A.aH(v,!0),q,q,q,q,q,q,q),o,w),q))
return A.bE(!0,new A.Q(F.Ns,A.x(s,B.E,B.h,B.J),q),q,B.Z,!0)}}
C.aiF.prototype={
t(d){var x=this,w=null,v=new C.cyv(x),u=A.a1(A.i(x.c,w,w,w,w,B.mE,w,w),1),t=x.d,s=x.e,r=v.$3(B.jU,"Menos",t>s?t-1:w),q=x.f
return A.K(A.a([u,r,new A.yC(t,x.r,s,q,40,w),v.$3(B.dw,"Mais",t<q?t+1:w)],y.p),B.u,B.h,B.l,0,w)}}
C.aJQ.prototype={
t(d){var x=null,w=this.c,v=w.y===D.Oq,u=v?C.cLT():new A.R(D.anO,x,x,A.a5(20),x,x,B.z),t=A.a9E(w.d===B.kG?B.lZ:B.jV,-0.016),s=A.i(w.c,x,x,x,x,B.by,x,x),r=y.p
r=A.a([t,B.ah,A.a1(A.x(A.a([s,B.aN,A.i(v?w.gwe():w.gwe()+", a aguardar pagamento",x,x,x,x,B.bo,x,x)],r),B.G,B.h,B.l),1)],r)
if(v)r.push(D.c_a)
else r.push(new A.an(A.cT(B.cX,x,x,new C.caV(this),x,x),x))
return A.y(x,A.K(r,B.u,B.h,B.l,0,x),B.r,x,x,u,x,x,x,B.d1,x,x,x)}}
C.aBq.prototype={
t(d){return new A.lB(this.c,6,null,null,null)}}
C.aAw.prototype={
t(d){var x=null,w=$.ay,v=A.a5(999)
return A.y(x,A.i("Pago",x,x,x,x,A.aM(x,x,B.t,x,x,x,x,x,x,x,x,11,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.r,x,x,new A.R(w,x,x,v,x,x,B.z),x,x,x,B.iU,x,x,x)}}
C.au_.prototype={
t(d){var x=null,w=C.cLT()
return A.y(x,A.x(A.a([D.c_c,B.V,D.cd_,B.aC,A.i("Em breve vais poder reservar e pagar aqui o alojamento e o transporte que os anfitri\xf5es combinarem.",x,x,x,x,B.bQ,B.a4,x)],y.p),B.u,B.h,B.l),B.r,x,x,w,x,x,x,B.ck,x,x,x)}}
var z=a.updateTypes(["D<t<qD>>(at,c)","B(qD)","PC(N)","D<~>()","qD(a4<c,@>)"])
C.cLr.prototype={
$2(d,e){return this.aFP(d,e)},
aFP(d,e){var x=0,w=A.n(y.h),v,u,t,s,r
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:s=$.P().b
s===$&&A.b()
u=s.gbq().e.a
u=u==null?null:u.r
t=u==null?null:u.a
if(t==null){v=D.W5
x=1
break}r=J
x=3
return A.d(s.S("guest_offer_reservations").aj(0,"id, offer_id, quantity, nights, amount, status, created_at, guest_offers(title, kind)").V("wedding_id",e).V("guest_id",t).Bk("status","cancelled").cB(0,"created_at",!1),$async$$2)
case 3:s=r.dp(g,C.dLT(),y.c).cg(0,new C.cLq())
s=A.V(s,s.$ti.i("z.E"))
v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
C.cLq.prototype={
$1(d){return!(d.y===D.Op&&new A.aa(Date.now(),0,!1).cb(d.z).a>21e8)},
$S:z+1}
C.cO0.prototype={
$1(d){return this.aGI(d)},
aGI(d){var x=0,w=A.n(y.i),v,u,t
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A
t=J
x=3
return A.d(A.alw(),$async$$1)
case 3:v=u.dm(t.h(f,"platform_commission_percentage"))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:172}
C.bas.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.b
t=v.a.e
u.ak($.aWJ().$1(t))
u.ak($.d2g().$1(t))
return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.bar.prototype={
$0(){return B.fo},
$S:58}
C.baq.prototype={
$2(d,e){return A.d5(D.aIx,null,B.ao,null,!1,!1)},
$S:1407}
C.bap.prototype={
$1(d){var x,w,v,u,t,s,r=this,q=null,p=y.p,o=A.a([A.i("Os anfitri\xf5es combinaram estas op\xe7\xf5es para ti. Reserva e paga aqui mesmo.",q,q,q,q,A.aM(q,q,B.Y,q,q,q,q,q,q,q,q,13,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),q,q)],p),n=r.b,m=J.a6(n)
if(m.gbI(n)){x=A.a([B.bp,D.c9R,B.V],p)
for(n=m.gW(n),m=r.c;n.q();)B.e.n(x,A.a([new C.aJQ(n.gD(n),m,q),B.ac],p))
B.e.n(o,x)}o.push(B.bp)
n=J.a6(d)
if(n.gY(d))o.push(D.aEG)
else for(m=r.a.e,x=r.c,w=0;w<2;++w){v=D.bxD[w]
if(n.c7(d,new C.ban(v))){u=A.a([A.i(v.d,q,q,q,q,B.fT,q,q),B.V],p)
for(t=n.cg(d,new C.bao(v)),s=J.al(t.a),t=new A.fg(s,t.b,t.$ti.i("fg<1>"));t.q();)B.e.n(u,A.a([new C.aKe(s.gD(s),m,x,q),B.V],p))
u.push(B.M)
B.e.n(o,u)}}return A.d5(o,q,D.at6,q,!1,!1)},
$S:1408}
C.ban.prototype={
$1(d){return d.b===this.a},
$S:503}
C.bao.prototype={
$1(d){return d.b===this.a},
$S:503}
C.cbD.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.a
x=4
return A.d(A.bP(B.t,new C.cbC(u,v.c),!1,v.b,!0,!0,B.oL,y.y),$async$$0)
case 4:x=e===!0?2:3
break
case 2:x=5
return A.d(u.r.$0(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.cbC.prototype={
$1(d){return new C.PC(this.b,this.a.f,null)},
$S:z+2}
C.cuC.prototype={
$0(){return this.a.y=!0},
$S:0}
C.cuD.prototype={
$0(){return this.a.y=!1},
$S:0}
C.cuE.prototype={
$0(){return this.a.y=!1},
$S:0}
C.cuH.prototype={
$1(d){var x=this.a
return x.p(new C.cuG(x,d))},
$S:11}
C.cuG.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cuI.prototype={
$1(d){var x=this.a
return x.p(new C.cuF(x,d))},
$S:11}
C.cuF.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.cyv.prototype={
$3(d,e,f){var x=null,w=A.xy(x,B.y,B.LW,x,x,x,x,x,x,B.t,x,x,x,x,x,x,x,x,x),v=f==null?x:new C.cyw(this.a,f)
return new A.an(G.d5N(A.b_(d,x,x,x,x),v,w,e),x)},
$S:504}
C.cyw.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0}
C.caV.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.d(C.cHJ(u.c.a),$async$$0)
case 2:x=3
return A.d(u.d.$0(),$async$$0)
case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"dLT","dt2",4)
w(C.ahu.prototype,"gb0E","IX",3)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.a3q,A.fi)
x(C.qD,A.M)
w(A.cJ,[C.cLr,C.baq])
w(A.bx,[C.cLq,C.cO0,C.bap,C.ban,C.bao,C.cbC,C.cuH,C.cuI,C.cyv])
w(A.eT,[C.K9,C.aKe])
w(A.bS,[C.bas,C.bar,C.cbD,C.cuC,C.cuD,C.cuE,C.cuG,C.cuF,C.cyw,C.caV])
x(C.PC,A.dF)
x(C.ahu,A.dB)
w(A.G,[C.aiF,C.aJQ,C.aBq,C.aAw,C.au_])})()
A.bF(b.typeUniverse,JSON.parse('{"PC":{"I":[],"e":[],"f":[]},"K9":{"I":[],"e":[],"f":[]},"aKe":{"I":[],"e":[],"f":[]},"ahu":{"a2":["PC"]},"aiF":{"G":[],"e":[],"f":[]},"aJQ":{"G":[],"e":[],"f":[]},"aBq":{"G":[],"e":[],"f":[]},"aAw":{"G":[],"e":[],"f":[]},"au_":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{X:x("ax<t<mS>>"),E:x("ax<t<qD>>"),e:x("ax<B>"),Z:x("ax<T>"),c:x("qD"),s:x("r<c>"),p:x("r<e>"),h:x("t<qD>"),f:x("a4<@,@>"),w:x("dS"),K:x("M"),N:x("c"),q:x("df"),y:x("B"),i:x("T"),z:x("@"),Q:x("a4<c,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.anO=new A.Y(1,0.9647058823529412,0.8901960784313725,0.8745098039215686,B.C)
D.at6=new A.Z(20,8,20,60)
D.cfn=new A.F("Total",null,B.bW,null,null,null,null,null,null,null)
D.azm=new A.bG(1,B.ap,D.cfn,null)
D.Op=new C.a3q(0,"pendingPayment")
D.Oq=new C.a3q(1,"paid")
D.aBj=new C.a3q(2,"cancelled")
D.aEG=new A.xD("Ainda n\xe3o h\xe1 op\xe7\xf5es de alojamento ou transporte.",B.m_,null)
D.cak=new A.F("N\xe3o foi poss\xedvel carregar. Puxa para tentar de novo.",null,null,null,null,null,null,null,null,null)
D.aIx=x([D.cak],y.p)
D.bxD=x([B.kG,B.DM],A.C("r<a3o>"))
D.W5=x([],A.C("r<qD>"))
D.bDH=new C.au_(null)
D.bJN=new A.Q(B.ao,D.bDH,null)
D.bLh=new A.lM("Alojamento e transporte",null,!0,null,20,!0,null)
D.c_a=new C.aAw(null)
D.c_c=new A.Wa(B.m0,-0.016,48,null)
D.c9R=new A.F("As tuas reservas",null,B.fT,null,null,null,null,null,null,null)
D.cd_=new A.F("Em breve",null,B.fT,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_a","d2g",()=>B.bw.fn(0,new C.cLr(),y.h,y.N))
x($,"e0f","d2q",()=>A.et(new C.cO0(),null,!1,null,null,y.i))})()};
(a=>{a["K/ua1F+WdX1pqy1miDkHkX/H67A="]=a.current})($__dart_deferred_initializers__);