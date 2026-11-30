((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dDb(d){var x,w,v=A.b4("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).mf(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aJY(w,x)},
cCO(){var x=0,w=A.m(y.t),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cCO=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
x=7
return A.d(p.hN("partner_today",y.z),$async$cCO)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.h(s,"bookings"))
o=J.an(o==null?C.ah:o)
while(o.t()){q=o.gD(o)
if(p.b(q)){n=J.h(q,"event")
n=A.p(n==null?"Evento":n)
m=A.w(J.h(q,"booking_number"))
l=A.aD(J.h(q,"people"))
l=l==null?null:C.l.G(l)
k=A.aD(J.h(q,"arrived"))
k=k==null?null:C.l.G(k)
if(k==null)k=0
J.bl(r,new A.aKo([k,n,m,l]))}}p=A.aD(J.h(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.aD(J.h(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.atn(r,p,o)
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
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cCO,w)},
atn:function atn(d,e,f){this.a=d
this.b=e
this.c=f},
dlO(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a4(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cT(A.p(x==null?"":x))
w=A.w(j.h(d,"location"))
v=J.n(j.h(d,"role"),"organizer")
u=J.n(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.w(J.h(i,"status")):k
if(s){s=A.aD(J.h(i,"quantity"))
s=s==null?k:C.l.G(s)
if(s==null)s=1}else s=1
q=A.aD(j.h(d,"table"))
q=q==null?k:C.l.G(q)
p=j.h(d,"checked_in_at")
p=A.cT(A.p(p==null?"":p))
p=p==null?k:p.dB()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.an(j==null?C.ah:j)
while(j.t()){n=j.gD(j)
if(t.b(n)&&A.cT(A.p(J.h(n,"at")))!=null){m=J.a4(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aJL(A.d7(A.p(m.h(n,"at"))).dB(),l))}}return new B.SJ(h,g,x,w,v,u,r,s,q,p,o)},
cCM(){var x=0,w=A.m(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cCM=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
x=7
return A.d(p.hN("my_entries",y.z),$async$cCM)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.an(s),o=y.f;p.t();){q=p.gD(p)
if(o.b(q))J.bl(r,B.dlO(q))}v=r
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
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cCM,w)},
dCv(d){var x,w,v="public",u=$.O().b
u===$&&A.b()
x=u.gbo().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cDX(w)
u=u.ch
u===$&&A.b()
return u.KX(0,"entries-"+w,C.y6).MR(new B.cDU(d),C.Gn,x.$1("user_id"),v,"event_checkins").MR(new B.cDV(d),C.Gn,x.$1("user_id"),v,"booking_arrivals").MR(new B.cDW(d),C.Go,x.$1("buyer_id"),v,"event_tickets").OE(0)},
SJ:function SJ(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cDX:function cDX(d){this.a=d},
cDU:function cDU(d){this.a=d},
cDV:function cDV(d){this.a=d},
cDW:function cDW(d){this.a=d},
diF(){return new B.Iv(null)},
d5H(d){return C.f.aJ(C.j.j(A.hR(d)),2,"0")+":"+C.f.aJ(C.j.j(A.hB(d)),2,"0")},
Iv:function Iv(d){this.a=d},
b1G:function b1G(){},
adx:function adx(d){this.a=d},
ady:function ady(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
c4k:function c4k(d){this.a=d},
c4j:function c4j(d){this.a=d},
c4e:function c4e(d,e){this.a=d
this.b=e},
c4h:function c4h(d){this.a=d},
c4g:function c4g(d){this.a=d},
c4i:function c4i(d){this.a=d},
c4f:function c4f(d){this.a=d},
aea:function aea(d){this.a=d},
aeb:function aeb(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
c9S:function c9S(d,e){this.a=d
this.b=e},
c9T:function c9T(){},
abQ:function abQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bPo:function bPo(d){this.a=d},
Of:function Of(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
acJ:function acJ(d,e){this.c=d
this.a=e},
aaA:function aaA(d,e){this.c=d
this.a=e},
afY:function afY(d,e){this.c=d
this.a=e},
ahA:function ahA(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ahj:function ahj(d,e,f){this.c=d
this.d=e
this.a=f},
aDE:function aDE(d,e){this.c=d
this.a=e},
aa_:function aa_(d){this.a=d},
aa0:function aa0(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bBn:function bBn(d){this.a=d},
bBm:function bBm(){},
bBl:function bBl(d,e){this.a=d
this.b=e},
aQ3:function aQ3(){},
aQp:function aQp(){},
aQu:function aQu(){},
TG:function TG(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
af1:function af1(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.e6$=e
_.bz$=f
_.c=_.a=null},
cjS:function cjS(){},
cjR:function cjR(d,e){this.a=d
this.b=e},
cjT:function cjT(d){this.a=d},
VY:function VY(d){this.a=d},
aC3:function aC3(d){this.a=d},
aQy:function aQy(){},
aiX:function aiX(){},
ao1:function ao1(d,e,f){this.c=d
this.a=e
this.b=f},
dlE(d,e){},
a3B:function a3B(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aGA:function aGA(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
c3R:function c3R(d){this.a=d},
c3Q:function c3Q(d,e){this.a=d
this.b=e},
aQn:function aQn(){},
dlB(d,e){var x=null,w=d===D.apu?250:0
return new B.a3E(d,w,e,new A.lb(x,x,y.J),new B.xf(x,C.AZ,x,!1,!1,C.aQ,C.jj,1),$.a8())},
a3E:function a3E(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.Y$=0
_.U$=i
_.b9$=_.bf$=0},
be4:function be4(d){this.a=d},
be5:function be5(d){this.a=d},
be6:function be6(d){this.a=d},
be7:function be7(d){this.a=d},
xf:function xf(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
awa:function awa(d){this.a=d},
bvF:function bvF(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bvG:function bvG(){}},D,E,F,G,H,I,K,L,M
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[13],B)
D=c[280]
E=c[87]
F=c[193]
G=c[282]
H=c[125]
I=c[239]
K=c[283]
L=c[281]
M=c[284]
B.atn.prototype={}
B.SJ.prototype={}
B.Iv.prototype={
b2(d,e){var x=y.E
return e.F(A.cw($.b6(),new B.b1G(),y.D,x),x)===C.dh?D.cmF:D.cmp}}
B.adx.prototype={
R(){return new B.ady()}}
B.ady.prototype={
ab(){var x=this
x.ap()
$.aA.cX$.push(x)
x.k0()
x.r=B.dCv(new B.c4k(x))},
m(){var x,w,v=this
$.aA.ik(v)
x=v.w
if(x!=null)x.aM(0)
x=v.r
if(x!=null){w=$.O().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.xq(x)}v.a6()},
nG(d){if(d===C.eG)this.k0()},
Cl(d){return this.b3K(d)},
k0(){return this.Cl(!1)},
b3K(d){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p,o
var $async$Cl=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:p=A.M(y.N,y.Y)
o=u.e
o=J.an(o==null?D.byD:o)
while(o.t()){t=o.gD(o)
p.k(0,t.a,t)}x=3
return A.d(B.cCM(),$async$Cl)
case 3:s=f
if(u.c==null){x=1
break}u.n(new B.c4e(u,s))
if(!d||s==null){x=1
break}for(o=J.an(s);o.t();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga5(t).b:null}if(q!=null){p=u.c.P(y.q).f
o=A.f(q,null,null,null,null,null,null,null)
p.a4(new A.bG(o,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.y,null))
break}}case 1:return A.k(v,w)}})
return A.l($async$Cl,w)},
q(d){var x,w,v,u=this,t=null,s=u.e,r=u.gCk(),q=u.d,p=y.p
q=A.a([new B.Of("QR code",C.q6,!q,new B.c4h(u),t),new B.Of("Scannear",C.vc,q,new B.c4i(u),t)],p)
if(u.d)p=D.beg
else{x=A.a([D.cjx,C.S,D.aik,C.bQ,D.ck6,C.ar],p)
w=s==null
if(w&&!u.f)x.push(L.a7Q)
else if(w)x.push(new B.afY(r,t))
else{w=J.a4(s)
if(w.gZ(s))x.push(D.bJk)
else{v=A.a([],p)
for(w=w.gX(s);w.t();)C.e.p(v,A.a([D.pF,new B.aDE(w.gD(w),t)],p))
v.push(D.pF)
C.e.p(x,v)}}p=x}return new B.abQ(r,q,p,t)}}
B.aea.prototype={
R(){return new B.aeb()}}
B.aeb.prototype={
ab(){this.ap()
$.aA.cX$.push(this)
this.k0()},
m(){$.aA.ik(this)
this.a6()},
nG(d){if(d===C.eG)this.k0()},
k0(){var x=0,w=A.m(y.H),v,u=this,t
var $async$k0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cCO(),$async$k0)
case 3:t=e
if(u.c==null){x=1
break}u.n(new B.c9S(u,t))
case 1:return A.k(v,w)}})
return A.l($async$k0,w)},
Pq(){var x=0,w=A.m(y.H),v=this,u
var $async$Pq=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ab(u).ac("/cobrar",null,y.X),$async$Pq)
case 2:if(v.c!=null)v.k0()
return A.k(null,w)}})
return A.l($async$Pq,w)},
q(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gCk(),k=y.p,j=A.a([new B.Of("Scannear",C.vc,!0,new B.c9T(),n),new B.Of("Cobrar",C.kw,!1,o.gaQY(),n)],k),i=A.a([D.clm,C.S,new B.TG(290,!1,l,n),C.bQ,D.ck7,C.ar],k),h=m==null
if(h&&!o.e)i.push(G.a7N)
else if(h)i.push(new B.afY(l,n))
else{h=A.a([],k)
x=m.a
if(x.length===0)h.push(D.bJN)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.p(q)+" pessoas")
r=C.e.a2(r,", ")
q=t[3]
if(q!=null){t=t[0]
q=A.p(q)
q=t>0?""+t+" de "+q+" chegaram":"0 de "+q
p=q
q=t
t=p}else{t=t[0]
q=t===1?"1 chegou":""+t+" chegaram"
p=q
q=t
t=p}C.e.p(h,A.a([D.pF,new B.ahA(s,r,t,q>0,n,n)],k))}h.push(D.pF)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
h.push(new B.ahA("Cobrado hoje",k,n,!1,E.cC9(m.b),n))
h.push(D.pF)
C.e.p(i,h)}return new B.abQ(l,j,i,n)}}
B.abQ.prototype={
q(d){var x=null,w=C.Cy.E(0,new A.a_(0,A.aO(d,C.b1,y.w).w.r.b,0,0)),v=A.a([new A.da(C.bk,x,x,A.kM(C.ku,!1,new B.bPo(d),"Voltar"),x),C.S,D.c9W,C.aD,A.e6(C.bj,this.d,C.r,C.bn,8,8),C.aD],y.p)
C.e.p(v,this.e)
return A.cG(x,C.bw,A.bE(!0,A.Ao(A.cV(v,x,w,x,x,!1,!1),x,this.c),x,C.Z,!1),!0,x)}}
B.Of.prototype={
q(d){var x=this,w=null,v=x.e,u=v?C.t:C.x,t=v?$.ax:C.t
return A.bd(w,!0,w,A.h6(!1,C.aK,!0,w,A.eV(!1,w,!0,A.aE(new A.P(C.c5,A.I(A.a([A.aT(x.d,u,w,w,16),C.be,A.f(x.c,w,w,w,w,A.aF(w,w,u,w,w,w,w,w,w,w,w,14,w,w,C.F,w,w,!0,w,w,w,w,w,w,w,w),w,w)],y.p),C.u,C.h,C.J,0,w),w),38,w),C.aa,!0,w,w,w,w,w,w,w,w,x.f,w,w,w,w,w,w,w),C.r,t,0,w,w,C.aa,w,w,C.cR),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,v,w,w,w,w,w,w,C.a4,w)}}
B.acJ.prototype={
q(d){var x=null
return A.f(this.c,x,x,x,x,C.L,x,x)}}
B.aaA.prototype={
q(d){var x=null
return A.f(this.c,x,x,x,x,C.aG,x,x)}}
B.afY.prototype={
q(d){var x=null
return new A.P(C.pN,A.v(A.a([D.c75,new A.aj(A.cM(C.rX,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.k),x)}}
B.ahA.prototype={
q(d){var x,w,v=this,u=null,t=y.p,s=A.a([A.f(v.c,u,u,u,u,C.a5,u,u)],t),r=v.d
if(r.length!==0)s.push(A.f(r,u,u,u,u,C.L,u,u))
t=A.a([A.a1(A.v(s,C.G,C.h,C.k),1),C.af],t)
s=v.e
if(s!=null){r=v.f
x=r?C.cZ:C.e0
w=A.a2(999)
t.push(A.x(u,A.f(s,u,u,u,u,A.aF(u,u,r?C.d_:C.co,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.Q(x,u,u,w,u,u,C.z),u,u,u,C.dC,u,u,u))}s=v.r
if(s!=null)t.push(A.f(s,u,u,u,u,C.a5,u,u))
return new A.P(C.ch,A.I(t,C.u,C.h,C.k,0,u),u)}}
B.ahj.prototype={
q(d){var x=null,w=this.d,v=w?C.cZ:C.e0,u=A.a2(999)
return A.x(x,A.f(this.c,x,x,x,x,A.aF(x,x,w?C.d_:C.co,x,x,x,x,x,x,x,x,12,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.r,x,x,new A.Q(v,x,x,u,x,x,C.z),x,x,x,C.dC,x,x,x)}}
B.aDE.prototype={
q(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s)
if(l!=null)k.push(C.cp[A.e4(l)-1]+" "+A.av(l)+" "+C.bd[A.am(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.p(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.a2(k,", ")
k=m.z
t=k.length===0?n:C.e.ga5(k)
k=m.y
if(k!=null)s=new A.Y("Entrou \xe0s "+B.d5H(k),!0)
else if(t!=null){k=new A.Y("Chegou \xe0s "+B.d5H(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bR7
else if(x)k=D.bQc
else k=m.f?D.bPL:D.bQL
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=y.p
x=A.a([A.f(m.b,n,n,n,n,C.a5,n,n)],k)
if(u.length!==0)x.push(new A.P(K.Cj,A.f(u,n,n,n,n,C.L,n,n),n))
return new A.P(C.ch,A.I(A.a([A.a1(A.v(x,C.G,C.h,C.k),1),C.af,new B.ahj(o,q,n)],k),C.G,C.h,C.k,0,n),n)}}
B.aa_.prototype={
R(){return new B.aa0(new A.aa(Date.now(),0,!1),C.nc)}}
B.aa0.prototype={
ab(){var x=this
x.ap()
$.aA.cX$.push(x)
x.k0()
x.as=A.qY(C.hw,new B.bBn(x))},
m(){var x,w=this
$.aA.ik(w)
x=w.Q
if(x!=null)x.aM(0)
x=w.as
if(x!=null)x.aM(0)
w.a6()},
nG(d){var x
if(d===C.eG)this.k0()
else if(d===C.mE){x=this.Q
if(x!=null)x.aM(0)}},
k0(){var x=0,w=A.m(y.H),v,u=this,t,s
var $async$k0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aM(0)
x=3
return A.d(A.aSn(),$async$k0)
case 3:t=e
if(u.c==null){x=1
break}u.n(new B.bBl(u,t))
s=t==null?null:t.b
if(s==null)s=C.lr
u.Q=A.dt(s,u.gCk())
case 1:return A.k(v,w)}})
return A.l($async$k0,w)},
q(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.gT().F($.b6(),y.D).b,l=o.w,k=l==null
if(k)x=n
else{x=l.c
x=x==null?n:C.f.B(x).length!==0}if(x===!0){x=l.c
x.toString
w=C.f.B(x)}else{x=m==null?n:m.b
w=x==null?"":x}x=o.y.cb(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eK(C.j.aL(x,1000)/1000)
u=C.l.af(C.j.aL(x,1000)/C.j.aL(o.z.a,1000),0,1)
x=A.a2(16)
t=A.aQ(C.bb,0.5)
s=A.a2(16)
r=A.aQ(C.bb,0.5)
k=!k
if(k)q=A.bm6(C.t,A.ku("/q/"+l.a),C.Gq,C.Gr,C.Z,"C\xf3digo QR da conta",186)
else q=o.x?D.bWB:A.bW(A.v(A.a([C.aCY,C.aB,D.ce0,new A.aj(A.cM(C.rX,n,n,o.gCk(),n,n),n)],y.p),C.u,C.h,C.J),n,n)
p=y.p
s=A.a([A.x(n,A.aE(q,186,186),C.r,n,n,new A.Q(C.t,n,r,s,n,n,C.z),n,n,n,C.cH,n,n,214)],p)
if(k){k=A.a2(2)
C.e.p(s,A.a([C.ac,A.x(C.bk,A.apy(C.H,A.x(n,n,C.r,n,n,new A.Q(C.u0,n,n,A.a2(2),n,n,C.z),n,n,n,n,n,n,n),n,u),C.r,n,n,new A.Q(C.bb,n,n,k,n,n,C.z),n,4,n,n,n,n,214),C.aB,A.bd(n,n,n,A.f("Novo c\xf3digo em "+v+" s",n,n,n,n,C.L,n,n),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,C.a4,n)],p))}s.push(C.S)
k=w.length===0?"?":w
r=m==null?n:m.go
s.push(A.I(A.a([new A.cg(k,32,r,!1,!0,n),C.af,new A.d3(1,C.b3,A.v(A.a([A.f(w,n,n,n,n,C.a5,n,n),D.cfR],p),C.G,C.h,C.k),n)],p),C.u,C.bS,C.k,0,n))
return A.x(n,A.v(s,C.u,C.h,C.k),C.r,n,n,new A.Q(C.t,n,t,x,n,n,C.z),n,n,n,C.cH,n,n,n)}}
B.aQ3.prototype={}
B.aQp.prototype={}
B.aQu.prototype={}
B.TG.prototype={
R(){return new B.af1(B.dlB(D.apt,D.br3),null,null)}}
B.af1.prototype={
gJo(){var x,w=this,v=w.e
if(v===$){x=A.cB(null,M.Mn,null,null,w)
w.e!==$&&A.aV()
w.e=x
v=x}return v},
ab(){this.ap()
$.aA.cX$.push(this)},
bT(){var x,w,v=this
v.dC()
x=v.c
x.toString
if(A.aO(x,null,y.w).w.ax)v.gJo().cR(0)
else{x=v.gJo()
w=x.r
if(!(w!=null&&w.a!=null))x.aAa(0,!0)}},
nG(d){if(this.f)return
if(d===C.eG)this.d.jZ(0)
else if(d===C.mE)this.d.cR(0)},
m(){var x=this
$.aA.ik(x)
x.gJo().m()
x.d.m()
x.aMD()},
CX(d){return this.b5v(d)},
b5v(d){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$CX=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dDb(t)
if(p==null){s=u.c.P(y.q).f
s.WE()
s.a4(D.bXV)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cR(0),$async$CX)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ab(r).ac(m,null,y.X),$async$CX)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jZ(0),$async$CX)
case 5:case 1:return A.k(v,w)}})
return A.l($async$CX,w)},
q(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a2(16),s=x.d,r=y.p,q=A.bW(A.aE(new A.bn(C.av,w,C.aA,C.y,A.a([D.bOp,A.eS(x.gJo(),new B.cjR(x,u),w)],r),w),u,u),w,w),p=A.a2(999)
r=A.a([A.hN(t,A.aE(new A.bn(C.av,w,C.dI,C.y,A.a([C.iE,new B.a3B(s,x.gb5u(),new B.cjS(),w),q,A.cc(16,A.bW(A.x(w,D.cel,C.r,w,w,new A.Q(C.t,w,A.aQ(C.bb,1),p,w,w,C.z),w,w,w,C.dC,w,w,w),w,w),w,w,0,0,w,w)],r),w),v,w),C.bg)],r)
if(x.a.d)r.push(new A.k0(s,new B.cjT(x),w,w,y.n))
return A.v(r,C.E,C.h,C.k)}}
B.VY.prototype={
q(d){return D.ao8}}
B.aC3.prototype={
aX(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aB(),m=A.b8()
m.r=C.t.gv(0)
m.b=C.bP
m.c=4
m.d=C.jc
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cJ(n,C.aP,o,o,A.a([],v))
u.aq(new A.f2(2,44))
u.aq(new A.cU(2,16))
u.zC(D.bI0,D.xY)
u.aq(new A.cU(44,2))
d.dW(u,m)
u=new A.cJ(n,C.aP,o,o,A.a([],v))
t=x-44
u.aq(new A.f2(t,2))
s=x-16
u.aq(new A.cU(s,2))
r=x-2
u.zC(new A.H(r,16),D.xY)
u.aq(new A.cU(r,44))
d.dW(u,m)
u=new A.cJ(n,C.aP,o,o,A.a([],v))
q=w-44
u.aq(new A.f2(r,q))
p=w-16
u.aq(new A.cU(r,p))
r=w-2
u.zC(new A.H(s,r),D.xY)
u.aq(new A.cU(t,r))
d.dW(u,m)
v=new A.cJ(n,C.aP,o,o,A.a([],v))
v.aq(new A.f2(44,r))
v.aq(new A.cU(16,r))
v.zC(new A.H(2,p),D.xY)
v.aq(new A.cU(2,q))
d.dW(v,m)},
dP(d){return!1}}
B.aQy.prototype={}
B.aiX.prototype={
m(){var x=this,w=x.bz$
if(w!=null)w.a1(0,x.gfK())
x.bz$=null
x.a6()},
bP(){this.cp()
this.cK()
this.fL()}}
B.ao1.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a3B.prototype={
R(){return new B.aGA()}}
B.aGA.prototype={
b4v(d,e){this.a.toString
return},
q(d){var x=this.d
x===$&&A.b()
return new A.k0(x,new B.c3R(this),null,null,y.n)},
WM(){var x=0,w=A.m(y.H),v=this,u,t,s
var $async$WM=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.h2(t,A.t(t).i("h2<1>")).WY(s.d,!1,B.dCP())
x=2
return A.d(u.jZ(0),$async$WM)
case 2:return A.k(null,w)}})
return A.l($async$WM,w)},
LA(){var x=0,w=A.m(y.H),v=this,u
var $async$LA=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aM(0)
x=2
return A.d(y.x.b(u)?u:A.fm(u,y.H),$async$LA)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cR(0),$async$LA)
case 3:v.a.toString
return A.k(null,w)}})
return A.l($async$LA,w)},
ab(){var x,w=this
w.ap()
x=w.a.c
w.d!==$&&A.bt()
w.d=x
w.WM()},
m(){this.a6()
this.LA()},
nG(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.xu}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jZ(0)
break
case 2:w.cR(0)
break}}}
B.aQn.prototype={}
B.a3E.prototype={
beU(){var x=this
x.CW=$.H7().gatc().WY(new B.be4(x),!1,new B.be5(x))
x.cx=$.H7().gaAF().nZ(new B.be6(x))
x.cy=$.H7().gaBH().nZ(new B.be7(x))},
b4J(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aM(0)
w=x.cx
if(w!=null)w.aM(0)
w=x.cy
if(w!=null)w.aM(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.bmW(!1,w.r===C.jj?C.jj:C.aar))
return!0},
jZ(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jZ=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.o(A.xe(C.xt,A.xd(null,null,C.xt.geF(0))))
if(s.a.e){x=1
break}r=C.AZ
q=new B.bvF(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.beU()
x=7
return A.d($.H7().l8(0,q),$async$jZ)
case 7:p=f
if(!s.db)s.sv(0,s.a.bnh(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.ad(l)
if(m instanceof A.t9){o=m
if(!s.db)s.sv(0,s.a.bnj(C.AZ,o,!0,!1,C.aQ,C.jj,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$jZ,w)},
cR(d){var x=0,w=A.m(y.H),v=this
var $async$cR=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=v.b4J()?2:3
break
case 2:x=4
return A.d($.H7().cR(0),$async$cR)
case 4:case 3:return A.k(null,w)}})
return A.l($async$cR,w)},
t1(){var x=0,w=A.m(y.H),v,u=this,t
var $async$t1=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ak(A.xe(C.a0A,A.xd(null,null,C.a0A.geF(0))))
if(u.db)A.ak(A.xe(C.xt,A.xd(null,null,C.xt.geF(0))))
if(!t.e){x=1
break}if(t.r===C.jj){x=1
break}x=3
return A.d($.H7().t1(),$async$t1)
case 3:case 1:return A.k(v,w)}})
return A.l($async$t1,w)},
m(){var x=0,w=A.m(y.H),v,u=this
var $async$m=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.bd(0)
u.h_()
x=3
return A.d($.H7().m(),$async$m)
case 3:case 1:return A.k(v,w)}})
return A.l($async$m,w)}}
B.xf.prototype={
Lb(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.xf(w,v,f,u,t,s,r,k==null?x.w:k)},
bnh(d,e,f,g,h,i){return this.Lb(d,e,null,f,g,h,i,null)},
bnj(d,e,f,g,h,i,j){return this.Lb(null,d,e,f,g,h,i,j)},
bmG(d){var x=null
return this.Lb(x,x,x,x,x,x,x,d)},
bmB(d){var x=null
return this.Lb(x,x,x,x,x,x,d,x)},
bmW(d,e){var x=null
return this.Lb(x,x,x,x,d,x,e,x)}}
B.awa.prototype={
q(d){var x=null,w=A.a([D.bJ8],y.p)
w.push(A.f(C.jW.geF(0),x,x,x,x,C.a98,x,x))
return A.jL(A.bW(A.v(w,C.u,C.h,C.J),x,x),C.am,!0)}}
B.bvF.prototype={
Yv(){var x,w,v=this,u=A.M(y.N,y.X)
u.k(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a7(x).i("at<1,u>")
x=A.W(new A.at(x,new B.bvG(),w),w.i("b1.E"))
u.k(0,"formats",x)}u.k(0,"returnImage",!1)
u.k(0,"speed",v.c.c)
u.k(0,"timeout",v.d)
u.k(0,"torch",!1)
u.k(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["F<~>()","F<~>({announce:B})","F<~>(me)","VY(K,t9,e?)","ce(K,xf,e?)","e(K,xf,e?)","~(L,cf)"])
B.cDX.prototype={
$1(d){return new H.EL(I.xT,d,this.a)},
$S:1297}
B.cDU.prototype={
$1(d){return this.a.$0()},
$S:148}
B.cDV.prototype={
$1(d){return this.a.$0()},
$S:148}
B.cDW.prototype={
$1(d){return this.a.$0()},
$S:148}
B.b1G.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:153}
B.c4k.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aM(0)
x.w=A.dt(C.ee,new B.c4j(x))},
$S:0}
B.c4j.prototype={
$0(){return this.a.Cl(!0)},
$S:0}
B.c4e.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.c4h.prototype={
$0(){var x=this.a
return x.n(new B.c4g(x))},
$S:0}
B.c4g.prototype={
$0(){return this.a.d=!1},
$S:0}
B.c4i.prototype={
$0(){var x=this.a
return x.n(new B.c4f(x))},
$S:0}
B.c4f.prototype={
$0(){return this.a.d=!0},
$S:0}
B.c9S.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.c9T.prototype={
$0(){},
$S:0}
B.bPo.prototype={
$0(){return A.al(this.a,!1).iY()},
$S:0}
B.bBn.prototype={
$1(d){var x=this.a
if(x.c!=null)x.n(new B.bBm())},
$S:58}
B.bBm.prototype={
$0(){},
$S:0}
B.bBl.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).ek(v)
u.z=v>3e7?x:C.nc}},
$S:0}
B.cjS.prototype={
$3(d,e,f){return D.cjG},
$S:z+3}
B.cjR.prototype={
$2(d,e){var x=null,w=this.a.gJo().x
w===$&&A.b()
return A.cc(x,A.x(x,x,C.r,C.u0,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:213}
B.cjT.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jj)return C.a9
x=t===C.aas
t=x?C.cZ:C.e0
w=A.a2(999)
v=x?"Ligada":"Desligada"
return new A.P(D.aqU,A.bd(u,!0,u,A.eV(!1,u,!0,A.x(u,A.I(A.a([D.az5,A.x(u,A.f(v,u,u,u,u,A.aF(u,u,x?C.d_:C.co,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.Q(t,u,u,w,u,u,C.z),u,u,u,C.dC,u,u,u)],y.p),C.u,C.h,C.k,0,u),C.r,u,F.kg,D.af8,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbyl(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a4,u),u)},
$S:z+4}
B.c3R.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.ao9}x=e.c
if(x!=null){w=new B.awa(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jw(new B.c3Q(this.a,e))},
$S:z+5}
B.c3Q.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b4v(u,e)
v.a.toString
x=u.f
v=A.ah(1/0,e.a,e.b)
u=A.ah(1/0,e.c,e.d)
w=A.rs(A.Fs(A.D8(C.H,A.aE($.H7().ati(),x.b,x.a),C.r,C.bo),new A.ae(v,u)),C.y,null)
return w},
$S:119}
B.be4.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.E(0,d)},
$S:1298}
B.be5.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.ww(d)},
$S:68}
B.be6.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bmB(d))},
$S:1299}
B.be7.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bmG(d))},
$S:116}
B.bvG.prototype={
$1(d){return d.c},
$S:1300};(function aliases(){var x=B.aiX.prototype
x.aMD=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.ady.prototype,"gCk",0,0,null,["$1$announce","$0"],["Cl","k0"],1,0,0)
var t
w(t=B.aeb.prototype,"gCk","k0",0)
w(t,"gaQY","Pq",0)
w(B.aa0.prototype,"gCk","k0",0)
v(B.af1.prototype,"gb5u","CX",2)
u(B,"dCP","dlE",6)
w(t=B.a3E.prototype,"gbyl","t1",0)
w(t,"gev","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.L,[B.atn,B.SJ,B.xf,B.bvF])
v(A.br,[B.cDX,B.cDU,B.cDV,B.cDW,B.b1G,B.bBn,B.cjS,B.cjT,B.c3R,B.be4,B.be5,B.be6,B.be7,B.bvG])
u(B.Iv,A.eD)
v(A.E,[B.adx,B.aea,B.TG,B.a3B])
v(A.X,[B.aQp,B.aQu,B.aQy,B.aQn])
u(B.ady,B.aQp)
v(A.bR,[B.c4k,B.c4j,B.c4e,B.c4h,B.c4g,B.c4i,B.c4f,B.c9S,B.c9T,B.bPo,B.bBm,B.bBl])
u(B.aeb,B.aQu)
v(A.D,[B.abQ,B.Of,B.acJ,B.aaA,B.afY,B.ahA,B.ahj,B.aDE,B.VY,B.awa])
u(B.aa_,A.dE)
u(B.aQ3,A.du)
u(B.aa0,B.aQ3)
u(B.aiX,B.aQy)
u(B.af1,B.aiX)
v(A.cF,[B.cjR,B.c3Q])
u(B.aC3,A.rz)
u(B.ao1,A.fe)
u(B.aGA,B.aQn)
u(B.a3E,A.d_)
x(B.aQ3,A.en)
x(B.aQp,A.en)
x(B.aQu,A.en)
x(B.aQy,A.en)
w(B.aiX,A.hT)
x(B.aQn,A.en)})()
A.bz(b.typeUniverse,JSON.parse('{"adx":{"E":[],"e":[]},"aea":{"E":[],"e":[]},"aa_":{"E":[],"e":[]},"Iv":{"E":[],"e":[]},"ady":{"X":["adx"],"en":[]},"aeb":{"X":["aea"],"en":[]},"abQ":{"D":[],"e":[]},"Of":{"D":[],"e":[]},"acJ":{"D":[],"e":[]},"aaA":{"D":[],"e":[]},"afY":{"D":[],"e":[]},"ahA":{"D":[],"e":[]},"ahj":{"D":[],"e":[]},"aDE":{"D":[],"e":[]},"aa0":{"X":["aa_"],"en":[]},"TG":{"E":[],"e":[]},"VY":{"D":[],"e":[]},"af1":{"X":["TG"],"en":[]},"aC3":{"aS":[]},"a3B":{"E":[],"e":[]},"aGA":{"X":["a3B"],"en":[]},"a3E":{"d_":["xf"],"aS":[]},"awa":{"D":[],"e":[]}}'))
var y=(function rtii(){var x=A.z
return{D:x("cD"),x:x("F<~>"),k:x("q<kz>"),G:x("q<SJ>"),v:x("q<fR>"),S:x("q<+at,partner(aa,c)>"),I:x("q<+arrived,event,number,people(u,c,c?,u?)>"),s:x("q<c>"),p:x("q<e>"),j:x("r<@>"),f:x("a5<@,@>"),w:x("dJ"),Y:x("SJ"),N:x("c"),n:x("k0<xf>"),J:x("lb<me>"),q:x("dj"),z:x("@"),r:x("r<SJ>?"),g:x("r<@>?"),X:x("L?"),t:x("atn?"),E:x("tH?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aen=new A.dr(C.mK,C.ad,C.mK,C.ad)
D.af8=new A.Q(null,null,D.aen,null,null,null,C.z)
D.cnX=new B.ahj("S\xf3 funciona na tua conta",!0,null)
D.aik=new A.eC(C.H,null,null,D.cnX,null)
D.c3I=new A.N(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c9N=new A.C("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c3I,C.a3,null,null,null,null,null,null)
D.bJq=new A.P(C.i4,D.c9N,null)
D.aio=new A.eC(C.H,null,null,D.bJq,null)
D.ao8=new A.n7(C.co,!0,D.aio,null)
D.ao9=new A.n7(C.am,!0,null,null)
D.apt=new B.ao1(0,0,"noDuplicates")
D.apu=new B.ao1(1,1,"normal")
D.pF=new A.kg(0.5,0.5,null,null,C.bb,null)
D.aqU=new A.a_(0,14,0,0)
D.cfe=new A.C("Lanterna",null,C.c_,null,null,null,null,null,null,null)
D.az5=new A.bH(1,C.at,D.cfe,null)
D.cll=new B.acJ("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bP1=new B.TG(420,!0,null,null)
D.beg=x([D.cll,C.S,D.bP1],y.p)
D.br3=x([C.tu],y.k)
D.coC=x([],y.k)
D.byD=x([],y.G)
D.bI0=new A.H(16,2)
D.aBC=new A.aW(57911,"MaterialIcons",null,!1)
D.aC0=new A.aY(D.aBC,null,C.t,null,null,null)
D.bJ8=new A.P(C.Mx,D.aC0,null)
D.cbV=new A.C("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.c_,null,null,null,null,null,null,null)
D.bJk=new A.P(C.pN,D.cbV,null)
D.cg5=new A.C("Sem marca\xe7\xf5es para hoje.",null,C.c_,null,null,null,null,null,null,null)
D.bJN=new A.P(C.fW,D.cg5,null)
D.ckl=new B.aC3(null)
D.ap4=new A.ry(D.ckl,null,C.aQ,null,null)
D.bOp=new A.eI(0,0,0,0,null,null,D.ap4,null)
D.xY=new A.b2(14,14)
D.bPL=new A.Y("Bilhete",!1)
D.bQc=new A.Y("Organizas",!1)
D.bQL=new A.Y("Por entrar",!1)
D.bR7=new A.Y("Sem bilhete pago",!1)
D.bWB=new A.km(186,186,8,C.fs,0,null)
D.c83=new A.C("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.bXV=new A.bG(D.c83,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.y,null)
D.c75=new A.C("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.c_,C.a3,null,null,null,null,null,null)
D.c9W=new A.C("Entrada",null,C.hn,null,null,null,null,null,null,null)
D.ce0=new A.C("Sem liga\xe7\xe3o",null,C.L,null,null,null,null,null,null,null)
D.cel=new A.C("\xc0 procura de um QR\u2026",null,C.jh,null,null,null,null,null,null,null)
D.cfR=new A.C("Um QR para todos os eventos",null,C.L,null,null,null,null,null,null,null)
D.cjx=new B.aa_(null)
D.cjG=new B.VY(null)
D.ck6=new B.aaA("D\xc1 ENTRADA EM",null)
D.ck7=new B.aaA("HOJE",null)
D.clm=new B.acJ("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cmp=new B.adx(null)
D.cmF=new B.aea(null)})()};
(a=>{a["pCIfV5hbRKc38KeOrtq9RMevu4E="]=a.current})($__dart_deferred_initializers__);