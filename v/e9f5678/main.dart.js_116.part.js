((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dTs(d){var x,w,v=A.aV("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fv(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aOq(w,x)},
cOH(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cOH=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.iw("partner_today",y.z),$async$cOH)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.ag(o==null?C.aj:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.i(q,"event")
n=A.o(n==null?"Evento":n)
m=A.y(J.i(q,"booking_number"))
l=A.az(J.i(q,"people"))
l=l==null?null:C.l.G(l)
k=A.az(J.i(q,"arrived"))
k=k==null?null:C.l.G(k)
if(k==null)k=0
J.bc(r,new A.aOR([k,n,m,l]))}}p=A.az(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.az(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.ax2(r,p,o)
x=1
break
u=2
x=6
break
case 4:u=3
i=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cOH,w)},
ax2:function ax2(d,e,f){this.a=d
this.b=e
this.c=f},
dAX(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.o(j.h(d,"event_id")),g=j.h(d,"event")
g=A.o(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cR(A.o(x==null?"":x))
w=A.y(j.h(d,"location"))
v=J.p(j.h(d,"role"),"organizer")
u=J.p(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.y(J.i(i,"status")):k
if(s){s=A.az(J.i(i,"quantity"))
s=s==null?k:C.l.G(s)
if(s==null)s=1}else s=1
q=A.az(j.h(d,"table"))
q=q==null?k:C.l.G(q)
p=j.h(d,"checked_in_at")
p=A.cR(A.o(p==null?"":p))
p=p==null?k:p.cZ()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ag(j==null?C.aj:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cR(A.o(J.i(n,"at")))!=null){m=J.a7(n)
l=m.h(n,"partner")
l=A.o(l==null?"Parceiro":l)
o.push(new A.aOd(A.d6(A.o(m.h(n,"at"))).cZ(),l))}}return new B.UH(h,g,x,w,v,u,r,s,q,p,o)},
cOF(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cOF=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.iw("my_entries",y.z),$async$cOF)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ag(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bc(r,B.dAX(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$cOF,w)},
dSL(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbs().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cPS(w)
u=u.ch
u===$&&A.b()
return u.MC(0,"entries-"+w,C.yP).Ow(new B.cPP(d),C.Hm,x.$1("user_id"),v,"event_checkins").Ow(new B.cPQ(d),C.Hm,x.$1("user_id"),v,"booking_arrivals").Ow(new B.cPR(d),C.Hn,x.$1("buyer_id"),v,"event_tickets").Qk(0)},
UH:function UH(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
cPS:function cPS(d){this.a=d},
cPP:function cPP(d){this.a=d},
cPQ:function cPQ(d){this.a=d},
cPR:function cPR(d){this.a=d},
dxv(){return new B.JL(null)},
djq(d){return C.f.aP(C.k.k(A.h0(d)),2,"0")+":"+C.f.aP(C.k.k(A.fK(d)),2,"0")},
JL:function JL(d){this.a=d},
b72:function b72(){},
ag1:function ag1(d){this.a=d},
ag2:function ag2(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cdt:function cdt(d){this.a=d},
cds:function cds(d){this.a=d},
cdp:function cdp(d,e){this.a=d
this.b=e},
cdr:function cdr(d){this.a=d},
cdq:function cdq(d,e){this.a=d
this.b=e},
agI:function agI(d){this.a=d},
agJ:function agJ(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cjO:function cjO(d,e){this.a=d
this.b=e},
cjP:function cjP(d){this.a=d},
aeb:function aeb(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bWG:function bWG(d){this.a=d},
af9:function af9(d,e){this.c=d
this.a=e},
aiv:function aiv(d,e){this.c=d
this.a=e},
ak9:function ak9(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajS:function ajS(d,e,f){this.c=d
this.d=e
this.a=f},
aHS:function aHS(d,e){this.c=d
this.a=e},
acn:function acn(d){this.a=d},
aco:function aco(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bJd:function bJd(d){this.a=d},
bJc:function bJc(){},
bJb:function bJb(d,e){this.a=d
this.b=e},
aUF:function aUF(){},
aV0:function aV0(){},
aV5:function aV5(){},
VG:function VG(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahA:function ahA(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ec$=e
_.bG$=f
_.c=_.a=null},
cul:function cul(){},
cuk:function cuk(d,e){this.a=d
this.b=e},
cum:function cum(d){this.a=d},
Y0:function Y0(d){this.a=d},
aGj:function aGj(d){this.a=d},
aV9:function aV9(){},
alw:function alw(){},
aqT:function aqT(d,e,f){this.c=d
this.a=e
this.b=f},
dAN(d,e){},
a5D:function a5D(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aKW:function aKW(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cd2:function cd2(d){this.a=d},
cd1:function cd1(d,e){this.a=d
this.b=e},
aUZ:function aUZ(){},
dAK(d,e){var x=null,w=d===D.aqU?250:0
return new B.a5G(d,w,e,new A.lz(x,x,y.J),new B.y3(x,C.BJ,x,!1,!1,C.aV,C.jz,1),$.ac())},
a5G:function a5G(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.a0$=i
_.aF$=_.b7$=0},
bk0:function bk0(d){this.a=d},
bk1:function bk1(d){this.a=d},
bk2:function bk2(d){this.a=d},
bk3:function bk3(d){this.a=d},
y3:function y3(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
azY:function azY(d){this.a=d},
bD_:function bD_(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bD0:function bD0(){}},D,G,E,H,I,K,L,M,N
J=c[1]
A=c[0]
C=c[2]
F=c[278]
B=a.updateHolder(c[13],B)
D=c[275]
G=c[84]
E=c[281]
H=c[277]
I=c[123]
K=c[229]
L=c[279]
M=c[276]
N=c[280]
B.ax2.prototype={}
B.UH.prototype={}
B.JL.prototype={
b8(d,e){var x=y.E
return e.F(A.cG($.bb(),new B.b72(),y.D,x),x)===C.dp?D.cqv:D.cqf}}
B.ag1.prototype={
P(){return new B.ag2()}}
B.ag2.prototype={
af(){var x=this
x.ar()
$.ay.b0$.push(x)
x.kk()
x.r=B.dSL(new B.cdt(x))},
m(){var x,w,v=this
$.ay.iv(v)
x=v.w
if(x!=null)x.aM(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yh(x)}v.a8()},
ng(d){if(d===C.eC)this.kk()},
Dy(d){return this.b8v(d)},
kk(){return this.Dy(!1)},
b8v(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$Dy=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.G(y.N,y.Y)
o=u.e
o=J.ag(o==null?D.bzL:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cOF(),$async$Dy)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.cdp(u,s))
if(!d||s==null){x=1
break}for(o=J.ag(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.h(q,null,null,null,null,null,null,null)
p.a3(new A.bL(o,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$Dy,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDx(),n=q.d,m=n?1:0
if(n)n=D.bg0
else{n=y.p
x=A.a([D.cnl,C.jq,D.aeJ,C.aB],n)
w=p==null
if(w&&!q.f)x.push(M.a9h)
else if(w)x.push(new B.aiv(o,null))
else if(J.dL(p))x.push(D.bLd)
else{w=A.a([],n)
for(v=A.cZ(p,0,y.Y),u=J.ag(v.a),t=v.b,v=new A.b8(u,t,A.v(v).i("b8<1>"));v.q();){s=v.c
s=s>=0?new A.T(t+s,u.gD(u)):A.ai(A.bF())
r=A.a([],n)
if(s.a>0)r.push(D.v8)
r.push(new B.aHS(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.aeb(o,D.bxJ,m,new B.cdr(q),n,null)}}
B.agI.prototype={
P(){return new B.agJ()}}
B.agJ.prototype={
af(){this.ar()
$.ay.b0$.push(this)
this.kk()},
m(){$.ay.iv(this)
this.a8()},
ng(d){if(d===C.eC)this.kk()},
kk(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cOH(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.cjO(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
R4(){var x=0,w=A.n(y.H),v=this,u
var $async$R4=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.af(u).ah("/cobrar",null,y.X),$async$R4)
case 2:if(v.c!=null)v.kk()
return A.l(null,w)}})
return A.m($async$R4,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDx(),k=y.p,j=A.a([D.cp9,C.V,new B.VG(290,!1,l,n),C.jq,D.aeG,C.aB],k),i=m==null
if(i&&!o.e)j.push(H.a9e)
else if(i)j.push(new B.aiv(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bLE)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.o(q)+" pessoas")
r=C.e.Z(r,", ")
q=t[3]
if(q!=null){t=t[0]
q=A.o(q)
q=t>0?""+t+" de "+q+" chegaram":"0 de "+q
p=q
q=t
t=p}else{t=t[0]
q=t===1?"1 chegou":""+t+" chegaram"
p=q
q=t
t=p}C.e.n(i,A.a([D.v8,new B.ak9(s,r,t,q>0,n,n)],k))}i.push(D.v8)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.ak9("Cobrado hoje",k,n,!1,G.cO1(m.b),n))
i.push(D.v8)
C.e.n(j,i)}return new B.aeb(l,D.byj,0,new B.cjP(o),j,n)}}
B.aeb.prototype={
t(d){var x=this,w=null,v=A.aO(d,C.aW,y.w).w
return A.cP(w,C.bt,A.bI(!0,A.Bq(A.d7(A.a([new A.N(C.ir,new A.dj(C.bj,w,w,A.j0(C.fx,!1,new B.bWG(d),"Voltar"),w),w),D.bLN,C.ae,new A.nU(x.d,x.e,x.f,20,!1,w),C.bl,new A.N(C.bL,A.w(x.r,C.C,C.h,C.j),w)],y.p),w,new A.Y(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a0,!1),!0,w)}}
B.af9.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.J,x,x)}}
B.aiv.prototype={
t(d){var x=null
return new A.N(C.qD,A.w(A.a([D.cai,new A.ap(A.cY(C.tA,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.j),x)}}
B.ak9.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.h(x.c,w,w,w,w,C.a3,w,w)],v),t=x.d
if(t.length!==0)u.push(A.h(t,w,w,w,w,C.J,w,w))
v=A.a([A.X(A.w(u,C.G,C.h,C.j),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.aH:C.y
v.push(A.x(w,A.h(u,w,w,w,w,C.ts,w,w),C.q,t,w,w,w,w,w,C.dU,w,w,w))}u=x.r
if(u!=null)v.push(A.h(u,w,w,w,w,C.a3,w,w))
return new A.N(C.cl,A.H(v,C.u,C.h,C.j,0,w),w)}}
B.ajS.prototype={
t(d){var x=null,w=this.d?$.aH:C.y
return A.x(x,A.h(this.c,x,x,x,x,C.ts,x,x),C.q,w,x,x,x,x,x,C.dU,x,x,x)}}
B.aHS.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.cc[A.dW(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.o(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.Z(k,", ")
k=m.z
t=k.length===0?n:C.e.ga6(k)
k=m.y
if(k!=null)s=new A.T("Entrou \xe0s "+B.djq(k),!0)
else if(t!=null){k=new A.T("Chegou \xe0s "+B.djq(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bTA
else if(x)k=D.bSn
else k=m.f?D.bRR:D.bT8
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.x(C.H,j?D.aEh:A.w(A.a([A.h(""+A.aw(l),n,n,n,n,D.c4m,n,n),C.aE,A.h(C.b5[A.an(l)-1].toUpperCase(),n,n,n,n,F.ty,n,n)],y.p),C.u,C.h,C.I),C.q,C.ai,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.h(m.b,n,n,n,n,C.a3,n,n)],x)
if(u.length!==0)w.push(new A.N(L.NO,A.h(u,n,n,n,n,C.J,n,n),n))
return new A.N(C.cV,A.H(A.a([k,C.d6,A.X(A.w(w,C.G,C.h,C.j),1),C.af,new B.ajS(o,q,n)],x),C.u,C.h,C.j,0,n),n)}}
B.acn.prototype={
P(){return new B.aco(new A.aa(Date.now(),0,!1),C.m2)}}
B.aco.prototype={
af(){var x=this
x.ar()
$.ay.b0$.push(x)
x.kk()
x.as=A.q4(C.hR,new B.bJd(x))},
m(){var x,w=this
$.ay.iv(w)
x=w.Q
if(x!=null)x.aM(0)
x=w.as
if(x!=null)x.aM(0)
w.a8()},
ng(d){var x
if(d===C.eC)this.kk()
else if(d===C.nk){x=this.Q
if(x!=null)x.aM(0)}},
kk(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aM(0)
x=3
return A.d(A.aX6(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bJb(u,t))
s=t==null?null:t.b
if(s==null)s=C.kM
u.Q=A.dg(s,u.gDx())
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gR().F($.bb(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.cb(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eD(C.k.aL(x,1000)/1000)
u=C.l.ad(C.k.aL(x,1000)/C.k.aL(q.z.a,1000),0,1)
t=C.l.ad(A.aO(d,C.dt,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.H(A.a([new A.cc(x,52,s,!1,!0,p),C.a7,A.X(A.w(A.a([A.h(w,1,C.N,p,p,C.bX,p,p),D.cju],r),C.G,C.h,C.j),1)],r),C.u,C.h,C.j,0,p)
m=!m
if(m)x=A.brC(C.t,A.km("/q/"+n.a),C.yF,C.yG,C.a0,"C\xf3digo QR da conta",t)
else x=q.x?A.BK(0,t,0,t):A.c7(A.w(A.a([C.aEs,C.aB,D.chx,new A.ap(A.cY(C.tA,p,p,q.gDx(),p,p),p)],r),C.u,C.h,C.I),p,p)
x=A.a([s,C.bl,A.c7(A.aA(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bx,A.x(C.bj,A.asC(C.H,A.x(p,p,C.q,C.nK,p,p,p,p,p,p,p,p,p),p,u),C.q,C.bd,p,p,p,4,p,p,p,p,p),C.M,A.H(A.a([A.X(A.h("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c7O,p,p),1),D.crS],r),C.u,C.h,C.j,0,p)],r))
return A.w(x,C.C,C.h,C.j)}}
B.aUF.prototype={}
B.aV0.prototype={}
B.aV5.prototype={}
B.VG.prototype={
P(){return new B.ahA(B.dAK(D.aqT,D.bsO),null,null)}}
B.ahA.prototype={
gL0(){var x,w=this,v=w.e
if(v===$){x=A.cv(null,N.NA,null,null,w)
w.e!==$&&A.b_()
w.e=x
v=x}return v},
af(){this.ar()
$.ay.b0$.push(this)},
c_(){var x,w,v=this
v.dL()
x=v.c
x.toString
if(A.aO(x,null,y.w).w.ax)v.gL0().d_(0)
else{x=v.gL0()
w=x.r
if(!(w!=null&&w.a!=null))x.aDx(0,!0)}},
ng(d){if(this.f)return
if(d===C.eC)this.d.jC(0)
else if(d===C.nk)this.d.d_(0)},
m(){var x=this
$.ay.iv(x)
x.gL0().m()
x.d.m()
x.aQQ()},
E6(d){return this.bar(d)},
bar(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$E6=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dTs(t)
if(p==null){s=u.c.O(y.q).f
s.Yw()
s.a3(D.c_H)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.d_(0),$async$E6)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.af(r).ah(m,null,y.X),$async$E6)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jC(0),$async$E6)
case 5:case 1:return A.l(v,w)}})
return A.m($async$E6,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.c7(A.aA(A.bD(C.aq,A.a([D.bQk,A.eY(x.gL0(),new B.cuk(x,u),w)],r),C.x,C.ax,w),u,u),w,w),p=A.a5(999)
r=A.a([A.hV(t,A.aA(A.bD(C.aq,A.a([C.hh,new B.a5D(s,x.gbaq(),new B.cul(),w),q,A.c8(16,A.c7(A.x(w,D.chW,C.q,w,w,new A.R(C.t,w,A.aX(C.bd,1),p,w,w,C.z),w,w,w,C.dU,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.d8,w),v,w))],r)
if(x.a.d)r.push(new A.jz(s,new B.cum(x),w,w,y.n))
return A.w(r,C.C,C.h,C.j)}}
B.Y0.prototype={
t(d){return D.aps}}
B.aGj.prototype={
aZ(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aD(),m=A.ba()
m.r=C.t.gu(0)
m.b=C.bM
m.c=4
m.d=C.js
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cL(n,C.aO,o,o,A.a([],v))
u.ao(new A.fb(2,44))
u.ao(new A.cW(2,16))
u.Ax(D.bJM,C.lf)
u.ao(new A.cW(44,2))
d.dG(u,m)
u=new A.cL(n,C.aO,o,o,A.a([],v))
t=x-44
u.ao(new A.fb(t,2))
s=x-16
u.ao(new A.cW(s,2))
r=x-2
u.Ax(new A.M(r,16),C.lf)
u.ao(new A.cW(r,44))
d.dG(u,m)
u=new A.cL(n,C.aO,o,o,A.a([],v))
q=w-44
u.ao(new A.fb(r,q))
p=w-16
u.ao(new A.cW(r,p))
r=w-2
u.Ax(new A.M(s,r),C.lf)
u.ao(new A.cW(t,r))
d.dG(u,m)
v=new A.cL(n,C.aO,o,o,A.a([],v))
v.ao(new A.fb(44,r))
v.ao(new A.cW(16,r))
v.Ax(new A.M(2,p),C.lf)
v.ao(new A.cW(2,q))
d.dG(v,m)},
e3(d){return!1}}
B.aV9.prototype={}
B.alw.prototype={
m(){var x=this,w=x.bG$
if(w!=null)w.a1(0,x.gh4())
x.bG$=null
x.a8()},
bU(){this.cw()
this.cS()
this.h5()}}
B.aqT.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a5D.prototype={
P(){return new B.aKW()}}
B.aKW.prototype={
b9j(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jz(x,new B.cd2(this),null,null,y.n)},
YG(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$YG=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hg(t,A.v(t).i("hg<1>")).YU(s.d,!1,B.dT4())
x=2
return A.d(u.jC(0),$async$YG)
case 2:return A.l(null,w)}})
return A.m($async$YG,w)},
Nf(){var x=0,w=A.n(y.H),v=this,u
var $async$Nf=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aM(0)
x=2
return A.d(y.r.b(u)?u:A.e8(u,y.H),$async$Nf)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.d_(0),$async$Nf)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$Nf,w)},
af(){var x,w=this
w.ar()
x=w.a.c
w.d!==$&&A.bE()
w.d=x
w.YG()},
m(){this.a8()
this.Nf()},
ng(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.ye}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jC(0)
break
case 2:w.d_(0)
break}}}
B.aUZ.prototype={}
B.a5G.prototype={
bk9(){var x=this
x.CW=$.Ii().gawB().YU(new B.bk0(x),!1,new B.bk1(x))
x.cx=$.Ii().gaE6().le(new B.bk2(x))
x.cy=$.Ii().gaFa().le(new B.bk3(x))},
bln(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aM(0)
w=x.cx
if(w!=null)w.aM(0)
w=x.cy
if(w!=null)w.aM(0)
x.cy=x.cx=x.CW=null
w=x.a
x.su(0,w.bt0(!1,w.r===C.jz?C.jz:C.abU))
return!0},
jC(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jC=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.y2(C.yd,A.y1(null,null,C.yd.gf4(0))))
if(s.a.e){x=1
break}r=C.BJ
q=new B.bD_(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bk9()
x=7
return A.d($.Ii().ln(0,q),$async$jC)
case 7:p=f
if(!s.db)s.su(0,s.a.btm(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tF){o=m
if(!s.db)s.su(0,s.a.bto(C.BJ,o,!0,!1,C.aV,C.jz,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jC,w)},
d_(d){var x=0,w=A.n(y.H),v=this
var $async$d_=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.bln()?2:3
break
case 2:x=4
return A.d($.Ii().d_(0),$async$d_)
case 4:case 3:return A.l(null,w)}})
return A.m($async$d_,w)},
tO(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tO=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ai(A.y2(C.a1R,A.y1(null,null,C.a1R.gf4(0))))
if(u.db)A.ai(A.y2(C.yd,A.y1(null,null,C.yd.gf4(0))))
if(!t.e){x=1
break}if(t.r===C.jz){x=1
break}x=3
return A.d($.Ii().tO(),$async$tO)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tO,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hh()
x=3
return A.d($.Ii().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.y3.prototype={
MS(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.y3(w,v,f,u,t,s,r,k==null?x.w:k)},
bt0(d,e){var x=null
return this.MS(x,x,x,x,d,x,e,x)},
btm(d,e,f,g,h,i){return this.MS(d,e,null,f,g,h,i,null)},
bto(d,e,f,g,h,i,j){return this.MS(null,d,e,f,g,h,i,j)},
bsL(d){var x=null
return this.MS(x,x,x,x,x,x,x,d)},
bsF(d){var x=null
return this.MS(x,x,x,x,x,x,d,x)}}
B.azY.prototype={
t(d){var x=null,w=A.a([D.bKY],y.p)
w.push(A.h(C.ka.gf4(0),x,x,x,x,C.aaD,x,x))
return A.jI(A.c7(A.w(w,C.u,C.h,C.I),x,x),C.as,!0)}}
B.bD_.prototype={
a_w(){var x,w,v=this,u=A.G(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("ak<1,u>")
x=A.V(new A.ak(x,new B.bD0(),w),w.i("aP.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:C})","E<~>(mP)","Y0(K,tF,e?)","cq(K,y3,e?)","e(K,y3,e?)","~(O,cj)"])
B.cPS.prototype={
$1(d){return new I.FO(K.yA,d,this.a)},
$S:1434}
B.cPP.prototype={
$1(d){return this.a.$0()},
$S:144}
B.cPQ.prototype={
$1(d){return this.a.$0()},
$S:144}
B.cPR.prototype={
$1(d){return this.a.$0()},
$S:144}
B.b72.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:130}
B.cdt.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aM(0)
x.w=A.dg(C.e2,new B.cds(x))},
$S:0}
B.cds.prototype={
$0(){return this.a.Dy(!0)},
$S:0}
B.cdp.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cdr.prototype={
$1(d){var x=this.a
return x.p(new B.cdq(x,d))},
$S:10}
B.cdq.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.cjO.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cjP.prototype={
$1(d){if(d===1)this.a.R4()},
$S:10}
B.bWG.prototype={
$0(){return A.hQ(this.a,!1)},
$S:0}
B.bJd.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bJc())},
$S:50}
B.bJc.prototype={
$0(){},
$S:0}
B.bJb.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).di(v)
u.z=v>3e7?x:C.m2}},
$S:0}
B.cul.prototype={
$3(d,e,f){return D.cnx},
$S:z+3}
B.cuk.prototype={
$2(d,e){var x=null,w=this.a.gL0().x
w===$&&A.b()
return A.c8(x,A.x(x,x,C.q,C.nK,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:221}
B.cum.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jz)return C.a6
x=t===C.abV
t=x?C.dQ:C.eF
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.N(D.ask,A.bs(u,!0,u,A.fy(!1,u,!0,A.x(u,A.H(A.a([D.aAC,A.x(u,A.h(v,u,u,u,u,A.aM(u,u,x?C.dS:C.c9,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.q,u,u,new A.R(t,u,u,w,u,u,C.z),u,u,u,C.dU,u,u,u)],y.p),C.u,C.h,C.j,0,u),C.q,u,C.kz,E.L9,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbES(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a9,u),u)},
$S:z+4}
B.cd2.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.apt}x=e.c
if(x!=null){w=new B.azY(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jq(new B.cd1(this.a,e))},
$S:z+5}
B.cd1.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b9j(u,e)
v.a.toString
x=u.f
v=A.aj(1/0,e.a,e.b)
u=A.aj(1/0,e.c,e.d)
w=A.qy(A.Gv(A.tf(C.H,A.aA($.Ii().awG(),x.b,x.a),C.q,C.bh),new A.ah(v,u)),C.x,null)
return w},
$S:108}
B.bk0.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1435}
B.bk1.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xl(d)},
$S:73}
B.bk2.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bsF(d))},
$S:1436}
B.bk3.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bsL(d))},
$S:77}
B.bD0.prototype={
$1(d){return d.c},
$S:1437};(function aliases(){var x=B.alw.prototype
x.aQQ=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.ag2.prototype,"gDx",0,0,null,["$1$announce","$0"],["Dy","kk"],1,0,0)
w(B.agJ.prototype,"gDx","kk",0)
w(B.aco.prototype,"gDx","kk",0)
v(B.ahA.prototype,"gbaq","E6",2)
u(B,"dT4","dAN",6)
var t
w(t=B.a5G.prototype,"gbES","tO",0)
w(t,"geI","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.O,[B.ax2,B.UH,B.y3,B.bD_])
v(A.by,[B.cPS,B.cPP,B.cPQ,B.cPR,B.b72,B.cdr,B.cjP,B.bJd,B.cul,B.cum,B.cd2,B.bk0,B.bk1,B.bk2,B.bk3,B.bD0])
u(B.JL,A.eR)
v(A.I,[B.ag1,B.agI,B.VG,B.a5D])
v(A.Z,[B.aV0,B.aV5,B.aV9,B.aUZ])
u(B.ag2,B.aV0)
v(A.bR,[B.cdt,B.cds,B.cdp,B.cdq,B.cjO,B.bWG,B.bJc,B.bJb])
u(B.agJ,B.aV5)
v(A.F,[B.aeb,B.af9,B.aiv,B.ak9,B.ajS,B.aHS,B.Y0,B.azY])
u(B.acn,A.dG)
u(B.aUF,A.dz)
u(B.aco,B.aUF)
u(B.alw,B.aV9)
u(B.ahA,B.alw)
v(A.cz,[B.cuk,B.cd1])
u(B.aGj,A.v3)
u(B.aqT,A.fn)
u(B.aKW,B.aUZ)
u(B.a5G,A.d8)
x(B.aUF,A.ew)
x(B.aV0,A.ew)
x(B.aV5,A.ew)
x(B.aV9,A.ew)
w(B.alw,A.i2)
x(B.aUZ,A.ew)})()
A.bB(b.typeUniverse,JSON.parse('{"ag1":{"I":[],"e":[],"f":[]},"agI":{"I":[],"e":[],"f":[]},"acn":{"I":[],"e":[],"f":[]},"JL":{"I":[],"e":[],"f":[]},"ag2":{"Z":["ag1"],"ew":[]},"agJ":{"Z":["agI"],"ew":[]},"aeb":{"F":[],"e":[],"f":[]},"af9":{"F":[],"e":[],"f":[]},"aiv":{"F":[],"e":[],"f":[]},"ak9":{"F":[],"e":[],"f":[]},"ajS":{"F":[],"e":[],"f":[]},"aHS":{"F":[],"e":[],"f":[]},"aco":{"Z":["acn"],"ew":[]},"VG":{"I":[],"e":[],"f":[]},"Y0":{"F":[],"e":[],"f":[]},"ahA":{"Z":["VG"],"ew":[]},"aGj":{"aZ":[]},"a5D":{"I":[],"e":[],"f":[]},"aKW":{"Z":["a5D"],"ew":[]},"a5G":{"d8":["y3"],"aZ":[]},"azY":{"F":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cD"),r:x("E<~>"),k:x("r<kP>"),x:x("r<ex>"),G:x("r<UH>"),v:x("r<h_>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(u,c,c?,u?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dI"),Y:x("UH"),N:x("c"),n:x("jz<y3>"),J:x("lz<mP>"),q:x("dh"),z:x("@"),t:x("t<UH>?"),g:x("t<@>?"),X:x("O?"),u:x("ax2?"),E:x("rB?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aeG=new A.lh("Hoje",22,null)
D.aeJ=new A.lh("D\xe1 entrada em",22,null)
D.c6P=new A.P(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cd2=new A.D("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c6P,C.a4,null,null,null,null,null,null)
D.bLj=new A.N(C.is,D.cd2,null)
D.ajV=new A.eD(C.H,null,null,D.bLj,null)
D.aps=new A.lN(C.c9,!0,D.ajV,null)
D.apt=new A.lN(C.as,!0,null,null)
D.aqT=new B.aqT(0,0,"noDuplicates")
D.aqU=new B.aqT(1,1,"normal")
D.v8=new A.k1(0.5,0.5,null,null,C.bd,null)
D.ask=new A.Y(0,14,0,0)
D.ciQ=new A.D("Lanterna",null,C.bY,null,null,null,null,null,null,null)
D.aAC=new A.bw(1,C.ak,D.ciQ,null)
D.aEh=new A.b0(C.kZ,22,C.y,null,null,null)
D.cp8=new B.af9("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bQX=new B.VG(420,!0,null,null)
D.bg0=x([D.cp8,C.V,D.bQX],y.p)
D.bsO=x([C.u5],y.k)
D.aJ1=new A.ex("O meu QR",0)
D.Qu=new A.ex("Scannear",0)
D.bxJ=x([D.aJ1,D.Qu],y.x)
D.aIZ=new A.ex("Cobrar",0)
D.byj=x([D.Qu,D.aIZ],y.x)
D.csB=x([],y.k)
D.bzL=x([],y.G)
D.bJM=new A.M(16,2)
D.aD1=new A.b5(57911,"MaterialIcons",null,!1)
D.aDq=new A.b0(D.aD1,null,C.t,null,null,null)
D.bKY=new A.N(C.NL,D.aDq,null)
D.cfj=new A.D("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bY,null,null,null,null,null,null,null)
D.bLd=new A.N(C.qD,D.cfj,null)
D.cjK=new A.D("Sem marca\xe7\xf5es para hoje.",null,C.bY,null,null,null,null,null,null,null)
D.bLE=new A.N(C.cV,D.cjK,null)
D.cda=new A.D("Entrada",null,C.hK,null,null,null,null,null,null,null)
D.bLN=new A.N(E.Of,D.cda,null)
D.cob=new B.aGj(null)
D.aqs=new A.t5(D.cob,null,C.aV,null,null)
D.bQk=new A.ez(0,0,0,0,null,null,D.aqs,null)
D.bRR=new A.T("Bilhete",!1)
D.bSn=new A.T("Organizas",!1)
D.bT8=new A.T("Por entrar",!1)
D.bTA=new A.T("Sem bilhete pago",!1)
D.cbm=new A.D("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c_H=new A.bL(D.cbm,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null)
D.c4m=new A.P(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7O=new A.P(!0,C.a_,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.cX,null,null)
D.cai=new A.D("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bY,C.a4,null,null,null,null,null,null)
D.chx=new A.D("Sem liga\xe7\xe3o",null,C.J,null,null,null,null,null,null,null)
D.chW=new A.D("\xc0 procura de um QR\u2026",null,C.ia,null,null,null,null,null,null,null)
D.cju=new A.D("Um QR para todos os eventos",null,C.J,null,null,null,null,null,null,null)
D.cnl=new B.acn(null)
D.cnx=new B.Y0(null)
D.cp9=new B.af9("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cqf=new B.ag1(null)
D.cqv=new B.agI(null)
D.crS=new B.ajS("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["J4Dtc71iGgd24o49R/GHaJzAQU8="]=a.current})($__dart_deferred_initializers__);