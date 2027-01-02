((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
dXy(d){var x
switch(d){case"paid":x=D.Qd
break
case"cancelled":x=D.aDz
break
default:x=D.Qc
break}return x},
dHe(d){var x,w,v,u,t,s=null,r=J.a7(d),q=y.Q.a(r.h(d,"guest_offers")),p=A.a1(r.h(d,"id"))
A.y(r.h(d,"offer_id"))
x=r.h(d,"offer_title")
if(x==null)x=q==null?s:J.i(q,"title")
A.y(x)
if(x==null)x=""
w=r.h(d,"kind")
if(w==null)w=q==null?s:J.i(q,"kind")
w=A.y(w)==="transport"?B.ET:B.l6
A.y(r.h(d,"guest_name"))
A.y(r.h(d,"guest_avatar_url"))
v=A.aB(r.h(d,"quantity"))
v=v==null?s:B.k.G(v)
if(v==null)v=1
u=A.aB(r.h(d,"nights"))
u=u==null?s:B.k.G(u)
if(u==null)u=1
A.aB(r.h(d,"amount"))
t=C.dXy(A.y(r.h(d,"status")))
r=A.y(r.h(d,"created_at"))
r=A.cV(r==null?"":r)
r=r==null?s:r.d8()
return new C.rm(p,x,w,v,u,t,r==null?new A.aa(Date.now(),0,!1):r)},
cTD(d){var x=0,w=A.n(y.H),v,u
var $async$cTD=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=$.R().b
u===$&&A.b()
v=y.z
x=2
return A.d(u.aI("cancel_guest_reservation",A.S(["p_reservation_id",d],y.N,v),v),$async$cTD)
case 2:return A.l(null,w)}})
return A.m($async$cTD,w)},
cUp(d,e,f,g){return C.dZd(d,e,f,g)},
dZd(d,e,f,g){var x=0,w=A.n(y.N),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$cUp=A.j(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:m=A.kz("/guest-stay/"+d)
l=null
u=4
p=$.R().b
p===$&&A.b()
p=p.ax
p===$&&A.b()
x=7
return A.d(p.fd("create-guest-reservation-checkout",A.S(["offer_id",f,"quantity",g,"nights",e,"success_url",m,"cancel_url",m],y.N,y.K)),$async$cUp)
case 7:l=i
u=2
x=6
break
case 4:u=3
k=t.pop()
p=A.a9(k)
if(p instanceof A.oI){s=p
r=s.b
q=y.f.b(r)?A.y(J.i(r,"error")):null
if(q!=null)throw A.q(A.b4P(q))
throw k}else throw k
x=6
break
case 3:x=2
break
case 6:p=y.Q.a(l.a)
n=A.y(p==null?null:J.i(p,"url"))
if(n==null)throw A.q(A.eG("Checkout sem URL devolvido"))
v=n
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cUp,w)},
dtI(d){var x
A:{if("sold_out"===d){x="J\xe1 n\xe3o h\xe1 lugares suficientes. Tenta com menos."
break A}if("partner_not_onboarded"===d){x="O parceiro ainda n\xe3o ativou os pagamentos na app. Tenta mais tarde."
break A}if("offer_unavailable"===d||"not_found"===d){x="Esta op\xe7\xe3o j\xe1 n\xe3o est\xe1 dispon\xedvel."
break A}if("forbidden"===d){x="S\xf3 os convidados deste evento podem reservar."
break A}if("feature_locked"===d){x="As reservas de alojamento e transporte chegam em breve."
break A}x="N\xe3o foi poss\xedvel abrir o pagamento. Tenta novamente."
break A}return x},
a5z:function a5z(d,e){this.a=d
this.b=e},
rm:function rm(d,e,f,g,h,i,j){var _=this
_.a=d
_.c=e
_.d=f
_.r=g
_.w=h
_.y=i
_.z=j},
cXz:function cXz(){},
cXy:function cXy(){},
d_p:function d_p(){},
dHc(d){return new C.Lu(d,null)},
Lu:function Lu(d,e){this.e=d
this.a=e},
bfa:function bfa(d,e){this.a=d
this.b=e},
bf9:function bf9(){},
bf8:function bf8(){},
bf7:function bf7(d,e,f){this.a=d
this.b=e
this.c=f},
bf5:function bf5(d){this.a=d},
bf6:function bf6(d){this.a=d},
aOh:function aOh(d,e,f,g){var _=this
_.e=d
_.f=e
_.r=f
_.a=g},
cjQ:function cjQ(d,e,f){this.a=d
this.b=e
this.c=f},
cjP:function cjP(d,e){this.a=d
this.b=e},
R6:function R6(d,e,f){this.d=d
this.e=e
this.a=f},
aku:function aku(){var _=this
_.w=1
_.x=$
_.y=!1
_.d=$
_.c=_.a=null},
cFg:function cFg(d){this.a=d},
cFh:function cFh(d){this.a=d},
cFi:function cFi(d){this.a=d},
cFl:function cFl(d){this.a=d},
cFk:function cFk(d,e){this.a=d
this.b=e},
cFm:function cFm(d){this.a=d},
cFj:function cFj(d,e){this.a=d
this.b=e},
alF:function alF(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
cJM:function cJM(d){this.a=d},
cJN:function cJN(d,e){this.a=d
this.b=e},
aNT:function aNT(d,e,f){this.c=d
this.d=e
this.a=f},
cj7:function cj7(d){this.a=d},
cXZ(){var x=A.Z(22),w=$.aJ.cp(0.45)
return new A.Q(B.u,null,A.aY(w,B.J,1),x,B.cR,null,B.z)},
d4m(d){return""+A.aw(d)+" "+B.aU[A.aj(d)-1]},
e0Q(d){var x,w,v
if(d.b===B.l6&&d.r!=null){x=d.w
w=d.r
if(x==null){w.toString
x="A partir de "+C.d4m(w)}else{w.toString
x=C.d4m(w)+" a "+C.d4m(x)}return x}v=d.x
if(v==null)return null
return C.d4m(v)+", "+B.f.aQ(B.l.k(A.fS(v)),2,"0")+":"+B.f.aQ(B.l.k(A.fN(v)),2,"0")},
aFd:function aFd(d,e){this.c=d
this.a=e},
aEi:function aEi(d){this.a=d},
axy:function axy(d){this.a=d}},D,F
J=c[1]
A=c[0]
B=c[2]
E=c[319]
C=a.updateHolder(c[23],C)
D=c[326]
F=c[100]
C.a5z.prototype={
J(){return"GuestReservationStatus."+this.b}}
C.rm.prototype={
gzw(){var x,w=this.d,v=this.r,u=""+v
if(w===B.l6){w=v===1?w.e:w.f
v=this.w
x=v===1?"noite":"noites"
x=u+" "+w+", "+v+" "+x
w=x}else{w=v===1?w.e:w.f
w=u+" "+w}return w}}
C.Lu.prototype={
bb(d,e){var x,w,v,u,t=null,s=A.kG(e.F($.d76(),y.e),y.y),r=s==null?t:s.b.a
if(r==null)r=!1
s=this.e
x=e.F($.b0g().$1(s),y.X)
s=A.kG(e.F($.dfG().$1(s),y.E),y.h)
w=s==null?t:s.b.a
if(w==null)w=D.XW
s=new C.bfa(this,e)
v=A.a([A.az(t,A.aN(d,B.aT,y.w).w.r.b,t),D.bOf],y.p)
u=!r
if(u)v.push(D.bMI)
return A.cv(t,B.bt,A.bK(!1,new A.p5(v,u?B.aa:A.Ce(A.iv(x,new C.bf7(this,w,s),new C.bf8(),new C.bf9(),!1,!0,!1),t,s),t),t,B.a4,!1),!0,B.wx)}}
C.aOh.prototype={
bb(d,e){var x,w,v,u,t,s,r,q,p=null,o="Esgotado",n=this.e,m=A.kG(e.F($.dfP(),y.Z),y.i),l=m==null?p:m.b.a
if(l==null)l=0
x=C.e0Q(n)
w=n.gPP()===0
m=n.b
v=m===B.l6
u=v?"/ noite":"/ lugar"
t=C.cXZ()
s=v?B.mE:B.k9
s=A.ac_(s,v?-0.014:0.012)
r=A.f(n.c,p,p,p,p,B.bU,p,p)
q=A.a([n.Q],y.s)
if(x!=null)q.push(x)
v=y.p
q=A.a([A.G(A.a([s,B.a7,A.V(A.w(A.a([r,B.aB,A.f(B.e.a_(q,", "),p,p,p,p,B.bB,p,p)],v),B.F,B.h,B.i),1),B.a8,A.w(A.a([A.f(A.aD(A.jo(n.f,l),!0),p,p,p,p,B.bU,p,p),A.f(u,p,p,p,p,B.eL,p,p)],v),B.co,B.h,B.i)],v),B.t,B.h,B.i,0,p)],v)
s=n.d
if(s!=null&&s.length!==0)B.e.n(q,A.a([B.af,A.f(s,p,p,p,p,E.ac7,p,p)],v))
q.push(B.V)
v=n.e
q.push(new C.aFd(v===0?1:n.at/v,p))
q.push(B.ay)
if(w)m=o
else{v=n.gPP()
m=v===1?m.e:m.f
m=""+v+" "+m+" livres"}q.push(A.f(m,p,p,p,p,B.bB,p,p))
q.push(B.V)
m=w||!n.as?p:new C.cjQ(this,d,n)
v=A.cc(B.P,p,p,p,B.tI,p,B.ai,p,p,p)
if(w)s=o
else s=n.as?"Reservar":"Pagamentos ainda indispon\xedveis"
q.push(new A.ap(A.bG(A.f(s,p,p,p,p,p,p,p),m,v),p))
return A.x(p,A.w(q,B.B,B.h,B.i),B.n,p,p,t,p,p,p,B.cw,p,p,p)}}
C.R6.prototype={
O(){return new C.aku()}}
C.aku.prototype={
ga6D(){var x=this.x
return x===$?this.x=this.a.d.gbyJ():x},
Kg(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$Kg=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.p(new C.cFg(s))
u=4
o=s.a
n=o.e
o=o.d
m=s.w
x=7
return A.d(C.cUp(n,s.ga6D(),o.a,m),$async$Kg)
case 7:r=e
x=8
return A.d(A.qP(A.dp(r,0,null),B.ww,"_self"),$async$Kg)
case 8:q=e
o=s.c
if(o==null){x=1
break}if(!q)o.R(y.q).f.a3(B.aaF)
o=s.c
o.toString
A.ak(o,!1).am(!0)
u=2
x=6
break
case 4:u=3
k=t.pop()
o=A.a9(k)
if(o instanceof A.Ew){p=o
o=s.c
if(o==null){x=1
break}o.R(y.q).f.a3(A.c5(null,null,null,null,null,B.x,null,A.f(C.dtI(p.a),null,null,null,null,null,null,null),null,B.W,null,null,null,null,null,null,null,null,null,null))
s.p(new C.cFh(s))}else{o=s.c
if(o==null){x=1
break}o.R(y.q).f.a3(A.c5(null,null,null,null,null,B.x,null,A.f(C.dtI("unknown"),null,null,null,null,null,null,null),null,B.W,null,null,null,null,null,null,null,null,null,null))
s.p(new C.cFi(s))}x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Kg,w)},
t(d){var x,w,v,u,t,s,r=this,q=null,p=r.a.d,o=A.kG(r.gP().F($.dfP(),y.Z),y.i),n=o==null?q:o.b.a
if(n==null)n=0
x=p.b===B.l6
o=r.w
w=x?r.ga6D():1
v=A.jo(p.f*o*w,n)
if(p.gPP()<1)u=1
else u=p.gPP()>20?20:p.gPP()
o=A.c7(A.x(q,q,B.n,q,q,new A.Q(B.bV,q,q,A.Z(2),q,q,B.z),q,4,q,q,q,q,40),q,q)
w=y.p
t=A.G(A.a([A.ac_(x?B.mE:B.k9,-0.016),B.a7,A.V(A.f(p.c,q,q,q,q,B.b0,q,q),1)],w),B.t,B.h,B.i,0,q)
s=x?"Quartos":"Lugares"
s=A.a([o,B.a0,t,B.be,new C.alF(s,r.w,1,u,new C.cFl(r),q)],w)
if(x)B.e.n(s,A.a([B.V,new C.alF("Noites",r.ga6D(),1,30,new C.cFm(r),q)],w))
s.push(B.be)
o=C.cXZ()
s.push(A.x(q,A.G(A.a([D.aBG,A.f(A.aD(v,!0),q,q,q,q,B.hc,q,q)],w),B.t,B.h,B.i,0,q),B.n,q,q,o,q,q,q,B.cw,q,q,q))
s.push(B.N)
s.push(A.f("Inclui a taxa de servi\xe7o. Pagas com cart\xe3o num ecr\xe3 seguro.",q,q,q,q,A.aK(q,q,B.a_,q,q,q,q,q,q,q,q,12,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q))
s.push(B.be)
o=r.y?q:r.gb5j()
w=A.cc(B.P,q,q,q,B.de,q,B.ai,q,q,q)
s.push(new A.ap(A.bG(A.f(r.y?"A abrir pagamento\u2026":"Pagar "+A.aD(v,!0),q,q,q,q,q,q,q),o,w),q))
return A.bK(!0,new A.M(D.avC,A.w(s,B.B,B.h,B.I),q),q,B.a4,!0)}}
C.alF.prototype={
t(d){var x=this,w=null,v=new C.cJM(x),u=A.V(A.f(x.c,w,w,w,w,B.lN,w,w),1),t=x.d,s=x.e,r=v.$3(B.jl,"Menos",t>s?t-1:w),q=x.f
return A.G(A.a([u,r,new A.zG(t,x.r,s,q,40,w),v.$3(B.dm,"Mais",t<q?t+1:w)],y.p),B.t,B.h,B.i,0,w)}}
C.aNT.prototype={
t(d){var x=null,w=this.c,v=w.y===D.Qd,u=v?C.cXZ():new A.Q(D.aq8,x,x,A.Z(20),x,x,B.z),t=A.ac_(w.d===B.l6?B.mE:B.k9,-0.016),s=A.f(w.c,x,x,x,x,B.bI,x,x),r=y.p
r=A.a([t,B.a7,A.V(A.w(A.a([s,B.aB,A.f(v?w.gzw():w.gzw()+", a aguardar pagamento",x,x,x,x,B.bB,x,x)],r),B.F,B.h,B.i),1)],r)
if(v)r.push(D.c3p)
else r.push(new A.ap(A.d_(B.d8,x,x,new C.cj7(this),x,x),x))
return A.x(x,A.G(r,B.t,B.h,B.i,0,x),B.n,x,x,u,x,x,x,B.cw,x,x,x)}}
C.aFd.prototype={
t(d){return new A.jQ(this.c,6,null,null,null)}}
C.aEi.prototype={
t(d){var x=null,w=$.aJ,v=A.Z(999)
return A.x(x,A.f("Pago",x,x,x,x,A.aK(x,x,B.u,x,x,x,x,x,x,x,x,11,x,x,B.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.n,x,x,new A.Q(w,x,x,v,x,x,B.z),x,x,x,B.iz,x,x,x)}}
C.axy.prototype={
t(d){var x=null,w=C.cXZ()
return A.x(x,A.w(A.a([D.c3r,B.V,D.ci8,B.ay,A.f("Em breve vais poder reservar e pagar aqui o alojamento e o transporte que os anfitri\xf5es combinarem.",x,x,x,x,B.bW,B.a5,x)],y.p),B.t,B.h,B.i),B.n,x,x,w,x,x,x,B.d1,x,x,x)}}
var z=a.updateTypes(["F<t<rm>>(aq,c)","A(rm)","R6(L)","F<~>()","rm(a3<c,@>)"])
C.cXz.prototype={
$2(d,e){return this.aJB(d,e)},
aJB(d,e){var x=0,w=A.n(y.h),v,u,t,s,r
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:s=$.R().b
s===$&&A.b()
u=s.gbr().e.a
u=u==null?null:u.r
t=u==null?null:u.a
if(t==null){v=D.XW
x=1
break}r=J
x=3
return A.d(s.S("guest_offer_reservations").al(0,"id, offer_id, quantity, nights, amount, status, created_at, guest_offers(title, kind)").U("wedding_id",e).U("guest_id",t).Ch("status","cancelled").cP(0,"created_at",!1),$async$$2)
case 3:s=r.dC(g,C.e_H(),y.c).bQ(0,new C.cXy())
s=A.W(s,s.$ti.i("z.E"))
v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
C.cXy.prototype={
$1(d){return!(d.y===D.Qc&&new A.aa(Date.now(),0,!1).cc(d.z).a>21e8)},
$S:z+1}
C.d_p.prototype={
$1(d){return this.aKw(d)},
aKw(d){var x=0,w=A.n(y.i),v,u,t
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A
t=J
x=3
return A.d(A.RX(),$async$$1)
case 3:v=u.dA(t.i(f,"platform_commission_percentage"))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:194}
C.bfa.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.b
t=v.a.e
u.aj($.b0g().$1(t))
u.aj($.dfG().$1(t))
return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.bf9.prototype={
$0(){return B.h9},
$S:73}
C.bf8.prototype={
$2(d,e){return A.dc(D.aLc,null,B.as,null,!1,!1)},
$S:1481}
C.bf7.prototype={
$1(d){var x,w,v,u,t,s,r=this,q=null,p=y.p,o=A.a([A.f("Os anfitri\xf5es combinaram estas op\xe7\xf5es para ti. Reserva e paga aqui mesmo.",q,q,q,q,A.aK(q,q,B.a_,q,q,q,q,q,q,q,q,13,q,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),q,q)],p),n=r.b,m=J.a7(n)
if(m.gbF(n)){x=A.a([B.be,D.ceK,B.V],p)
for(n=m.gW(n),m=r.c;n.q();)B.e.n(x,A.a([new C.aNT(n.gD(n),m,q),B.af],p))
B.e.n(o,x)}o.push(B.be)
n=J.a7(d)
if(n.gZ(d))o.push(D.aH1)
else for(m=r.a.e,x=r.c,w=0;w<2;++w){v=D.bAw[w]
if(n.bP(d,new C.bf5(v))){u=A.a([A.f(v.d,q,q,q,q,B.hc,q,q),B.V],p)
for(t=n.bQ(d,new C.bf6(v)),s=J.ah(t.a),t=new A.eC(s,t.b,t.$ti.i("eC<1>"));t.q();)B.e.n(u,A.a([new C.aOh(s.gD(s),m,x,q),B.V],p))
u.push(B.N)
B.e.n(o,u)}}return A.dc(o,q,D.avp,q,!1,!1)},
$S:1482}
C.bf5.prototype={
$1(d){return d.b===this.a},
$S:526}
C.bf6.prototype={
$1(d){return d.b===this.a},
$S:526}
C.cjQ.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.a
x=4
return A.d(A.bN(B.u,new C.cjP(u,v.c),!1,v.b,!0,!0,B.pC,y.y),$async$$0)
case 4:x=e===!0?2:3
break
case 2:x=5
return A.d(u.r.$0(),$async$$0)
case 5:case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1}
C.cjP.prototype={
$1(d){return new C.R6(this.b,this.a.f,null)},
$S:z+2}
C.cFg.prototype={
$0(){return this.a.y=!0},
$S:0}
C.cFh.prototype={
$0(){return this.a.y=!1},
$S:0}
C.cFi.prototype={
$0(){return this.a.y=!1},
$S:0}
C.cFl.prototype={
$1(d){var x=this.a
return x.p(new C.cFk(x,d))},
$S:10}
C.cFk.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cFm.prototype={
$1(d){var x=this.a
return x.p(new C.cFj(x,d))},
$S:10}
C.cFj.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.cJM.prototype={
$3(d,e,f){var x=null,w=A.yC(x,B.y,B.NH,x,x,x,x,x,x,B.u,x,x,x,x,x,x,x,x,x),v=f==null?x:new C.cJN(this.a,f)
return new A.ap(F.djd(A.b1(d,x,x,x,x),v,w,e),x)},
$S:527}
C.cJN.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0}
C.cj7.prototype={
$0(){var x=0,w=A.n(y.H),v=this,u
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.d(C.cTD(u.c.a),$async$$0)
case 2:x=3
return A.d(u.d.$0(),$async$$0)
case 3:return A.l(null,w)}})
return A.m($async$$0,w)},
$S:1};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"e_H","dHe",4)
w(C.aku.prototype,"gb5j","Kg",3)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.a5z,A.fi)
x(C.rm,A.O)
w(A.cs,[C.cXz,C.bf8])
w(A.bz,[C.cXy,C.d_p,C.bf7,C.bf5,C.bf6,C.cjP,C.cFl,C.cFm,C.cJM])
w(A.eF,[C.Lu,C.aOh])
w(A.bQ,[C.bfa,C.bf9,C.cjQ,C.cFg,C.cFh,C.cFi,C.cFk,C.cFj,C.cJN,C.cj7])
x(C.R6,A.dD)
x(C.aku,A.dx)
w(A.E,[C.alF,C.aNT,C.aFd,C.aEi,C.axy])})()
A.bB(b.typeUniverse,JSON.parse('{"R6":{"I":[],"e":[],"h":[]},"Lu":{"I":[],"e":[],"h":[]},"aOh":{"I":[],"e":[],"h":[]},"aku":{"Y":["R6"]},"alF":{"E":[],"e":[],"h":[]},"aNT":{"E":[],"e":[],"h":[]},"aFd":{"E":[],"e":[],"h":[]},"aEi":{"E":[],"e":[],"h":[]},"axy":{"E":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{X:x("av<t<nm>>"),E:x("av<t<rm>>"),e:x("av<A>"),Z:x("av<U>"),c:x("rm"),s:x("r<c>"),p:x("r<e>"),h:x("t<rm>"),f:x("a3<@,@>"),w:x("dJ"),K:x("O"),N:x("c"),q:x("dm"),y:x("A"),i:x("U"),z:x("@"),Q:x("a3<c,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aq8=new A.a4(1,0.9647058823529412,0.8901960784313725,0.8745098039215686,B.H)
D.avp=new A.a0(20,8,20,60)
D.avC=new A.a0(24,12,24,24)
D.ckF=new A.D("Total",null,B.bX,null,null,null,null,null,null,null)
D.aBG=new A.bv(1,B.ak,D.ckF,null)
D.Qc=new C.a5z(0,"pendingPayment")
D.Qd=new C.a5z(1,"paid")
D.aDz=new C.a5z(2,"cancelled")
D.aH1=new A.Br("Ainda n\xe3o h\xe1 op\xe7\xf5es de alojamento ou transporte.",B.oL,null)
D.cfd=new A.D("N\xe3o foi poss\xedvel carregar. Puxa para tentar de novo.",null,null,null,null,null,null,null,null,null)
D.aLc=x([D.cfd],y.p)
D.bAw=x([B.l6,B.ET],A.B("r<a5x>"))
D.XW=x([],A.B("r<rm>"))
D.bGB=new C.axy(null)
D.bMI=new A.M(B.as,D.bGB,null)
D.bOf=new A.mM("Alojamento e transporte",null,null,20,!0,null)
D.c3p=new C.aEi(null)
D.c3r=new A.XZ(B.mF,-0.016,48,null)
D.ceK=new A.D("As tuas reservas",null,B.hc,null,null,null,null,null,null,null)
D.ci8=new A.D("Em breve",null,B.hc,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eey","dfG",()=>B.bp.fa(0,new C.cXz(),y.h,y.N))
x($,"efJ","dfP",()=>A.es(new C.d_p(),null,!1,null,null,y.i))})()};
(a=>{a["uZd9ZpTgopwIlfHI1ya0Kh1IB4k="]=a.current})($__dart_deferred_initializers__);