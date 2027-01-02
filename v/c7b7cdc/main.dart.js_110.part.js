((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
ebn(d){var x,w,v=A.aW("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fe(C.f.C(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aT7(w,x)},
d3_(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$d3_=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
x=7
return A.d(p.hL("partner_today",y.z),$async$d3_)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.ab(o==null?C.al:o)
while(o.p()){q=o.gB(o)
if(p.b(q)){n=J.i(q,"event")
n=A.o(n==null?"Evento":n)
m=A.y(J.i(q,"booking_number"))
l=A.az(J.i(q,"people"))
l=l==null?null:C.j.H(l)
k=A.az(J.i(q,"arrived"))
k=k==null?null:C.j.H(k)
if(k==null)k=0
J.b4(r,new A.aTE([k,n,m,l]))}}p=A.az(J.i(s,"charged_cents"))
p=p==null?null:C.j.H(p)
if(p==null)p=0
o=A.az(J.i(s,"charged_count"))
o=o==null?null:C.j.H(o)
if(o==null)o=0
v=new B.aBk(r,p,o)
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
return A.m($async$d3_,w)},
aBk:function aBk(d,e,f){this.a=d
this.b=e
this.c=f},
dTj(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a7(d),i=j.h(d,"ticket"),h=A.o(j.h(d,"event_id")),g=j.h(d,"event")
g=A.o(g==null?"Evento":g)
x=j.h(d,"date")
x=A.co(A.o(x==null?"":x))
w=A.y(j.h(d,"location"))
v=J.r(j.h(d,"role"),"organizer")
u=J.r(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.y(J.i(i,"status")):k
if(s){s=A.az(J.i(i,"quantity"))
s=s==null?k:C.j.H(s)
if(s==null)s=1}else s=1
q=A.az(j.h(d,"table"))
q=q==null?k:C.j.H(q)
p=j.h(d,"checked_in_at")
p=A.co(A.o(p==null?"":p))
p=p==null?k:p.c6()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.ab(j==null?C.al:j)
while(j.p()){n=j.gB(j)
if(t.b(n)&&A.co(A.o(J.i(n,"at")))!=null){m=J.a7(n)
l=m.h(n,"partner")
l=A.o(l==null?"Parceiro":l)
o.push(new A.aSU(A.dn(A.o(m.h(n,"at"))).c6(),l))}}return new B.WG(h,g,x,w,v,u,r,s,q,p,o)},
d2Y(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$d2Y=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
x=7
return A.d(p.hL("my_entries",y.z),$async$d2Y)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.ab(s),o=y.f;p.p();){q=p.gB(p)
if(o.b(q))J.b4(r,B.dTj(q))}v=r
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
return A.m($async$d2Y,w)},
eaB(d){var x,w,v="public",u=$.O().b
u===$&&A.b()
x=u.gbh().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.d4d(w)
u=u.ch
u===$&&A.b()
return u.Ol(0,"entries-"+w,C.zQ).Qk(new B.d4a(d),C.IP,x.$1("user_id"),v,"event_checkins").Qk(new B.d4b(d),C.IP,x.$1("user_id"),v,"booking_arrivals").Qk(new B.d4c(d),C.IQ,x.$1("buyer_id"),v,"event_tickets").S9(0)},
WG:function WG(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
d4d:function d4d(d){this.a=d},
d4a:function d4a(d){this.a=d},
d4b:function d4b(d){this.a=d},
d4c:function d4c(d){this.a=d},
dPH(){return new B.Lq(null)},
dB7(d){return C.f.aI(C.k.k(A.f5(d)),2,"0")+":"+C.f.aI(C.k.k(A.f0(d)),2,"0")},
Lq:function Lq(d){this.a=d},
bcC:function bcC(){},
aje:function aje(d){this.a=d},
ajf:function ajf(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
coa:function coa(d){this.a=d},
co9:function co9(d){this.a=d},
co6:function co6(d,e){this.a=d
this.b=e},
co8:function co8(d){this.a=d},
co7:function co7(d,e){this.a=d
this.b=e},
ajY:function ajY(d){this.a=d},
ajZ:function ajZ(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cv4:function cv4(d,e){this.a=d
this.b=e},
cv5:function cv5(d){this.a=d},
ah9:function ah9(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
c3t:function c3t(d){this.a=d},
aid:function aid(d,e){this.c=d
this.a=e},
alU:function alU(d,e){this.c=d
this.a=e},
anN:function anN(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ans:function ans(d,e,f){this.c=d
this.d=e
this.a=f},
aMn:function aMn(d,e){this.c=d
this.a=e},
afd:function afd(d){this.a=d},
afe:function afe(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bR4:function bR4(d){this.a=d},
bR3:function bR3(){},
bR2:function bR2(d,e){this.a=d
this.b=e},
aZA:function aZA(){},
aZW:function aZW(){},
b_1:function b_1(){},
XJ:function XJ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
akW:function akW(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.eo$=e
_.bD$=f
_.c=_.a=null},
cGv:function cGv(){},
cGu:function cGu(d,e){this.a=d
this.b=e},
cGw:function cGw(d){this.a=d},
a_b:function a_b(d){this.a=d},
aKN:function aKN(d){this.a=d},
b_5:function b_5(){},
apg:function apg(){},
auX:function auX(d,e,f){this.c=d
this.a=e
this.b=f},
dT9(d,e){},
a8h:function a8h(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aPB:function aPB(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cnJ:function cnJ(d){this.a=d},
cnI:function cnI(d,e){this.a=d
this.b=e},
aZU:function aZU(){},
dT6(d,e){var x=null,w=d===D.atn?250:0
return new B.a8k(d,w,e,new A.l5(x,x,y.J),new B.zk(x,C.CO,x,!1,!1,C.aX,C.jZ,1),$.ae())},
a8k:function a8k(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.a_$=i
_.aG$=_.ba$=0},
bqC:function bqC(d){this.a=d},
bqD:function bqD(d){this.a=d},
bqE:function bqE(d){this.a=d},
bqF:function bqF(d){this.a=d},
zk:function zk(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aEi:function aEi(d){this.a=d},
bK4:function bK4(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bK5:function bK5(){}},D,E,F,G,H,I,K,L,M,N,O,P
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[13],B)
D=c[311]
E=c[94]
F=c[318]
G=c[302]
H=c[317]
I=c[313]
K=c[314]
L=c[137]
M=c[262]
N=c[315]
O=c[312]
P=c[316]
B.aBk.prototype={}
B.WG.prototype={}
B.Lq.prototype={
b7(d,e){var x=y.E
return e.E(A.cI($.bc(),new B.bcC(),y.D,x),x)===C.dH?D.cxt:D.cxe}}
B.aje.prototype={
P(){return new B.ajf()}}
B.ajf.prototype={
ac(){var x=this
x.an()
$.aD.b3$.push(x)
x.kF()
x.r=B.eaB(new B.coa(x))},
q(){var x,w,v=this
$.aD.iI(v)
x=v.w
if(x!=null)x.aw(0)
x=v.r
if(x!=null){w=$.O().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yZ(x)}v.a7()},
nw(d){if(d===C.f3)this.kF()},
Ez(d){return this.beS(d)},
kF(){return this.Ez(!1)},
beS(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$Ez=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.J(y.N,y.Y)
o=u.e
o=J.ab(o==null?D.bD5:o)
while(o.p()){t=o.gB(o)
p.j(0,t.a,t)}x=3
return A.d(B.d2Y(),$async$Ez)
case 3:s=f
if(u.c==null){x=1
break}u.m(new B.co6(u,s))
if(!d||s==null){x=1
break}for(o=J.ab(s);o.p();){t=o.gB(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga4(t).b:null}if(q!=null){p=u.c.S(y.q).f
o=A.f(q,null,null,null,null,null,null,null)
p.a2(new A.bL(o,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.y,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$Ez,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gEy(),n=q.d,m=n?1:0
if(n)n=D.bj3
else{n=y.p
x=A.a([D.ctZ,C.jP,D.agU,C.au],n)
w=p==null
if(w&&!q.f)x.push(O.abg)
else if(w)x.push(new B.alU(o,null))
else if(J.dr(p))x.push(D.bP0)
else{w=A.a([],n)
for(v=A.cp(p,0,y.Y),u=J.ab(v.a),t=v.b,v=new A.aS(u,t,A.w(v).i("aS<1>"));v.p();){s=v.c
s=s>=0?new A.S(t+s,u.gB(u)):A.af(A.bp())
r=A.a([],n)
if(s.a>0)r.push(D.w9)
r.push(new B.aMn(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.ah9(o,D.biK,m,new B.co8(q),n,null)}}
B.ajY.prototype={
P(){return new B.ajZ()}}
B.ajZ.prototype={
ac(){this.an()
$.aD.b3$.push(this)
this.kF()},
q(){$.aD.iI(this)
this.a7()},
nw(d){if(d===C.f3)this.kF()},
kF(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kF=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.d3_(),$async$kF)
case 3:t=e
if(u.c==null){x=1
break}u.m(new B.cv4(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kF,w)},
SS(){var x=0,w=A.n(y.H),v=this,u
var $async$SS=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ac(u).ag("/cobrar",null,y.X),$async$SS)
case 2:if(v.c!=null)v.kF()
return A.l(null,w)}})
return A.m($async$SS,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gEy(),k=y.p,j=A.a([D.cw3,C.R,new B.XJ(290,!1,l,n),C.jP,I.Mg,C.au],k),i=m==null
if(i&&!o.e)j.push(K.abd)
else if(i)j.push(new B.alU(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bPD)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.G)(x),++u){t=x[u].a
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
t=p}C.e.n(i,A.a([D.w9,new B.anN(s,r,t,q>0,n,n)],k))}i.push(D.w9)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.anN("Cobrado hoje",k,n,!1,E.d2j(m.b),n))
i.push(D.w9)
C.e.n(j,i)}return new B.ah9(l,D.bHm,0,new B.cv5(o),j,n)}}
B.ah9.prototype={
t(d){var x=this,w=null,v=A.aK(d,C.aI,y.w).w
return A.cx(w,C.bt,A.bM(!0,A.CK(A.d6(A.a([new A.I(C.iT,new A.cY(C.b7,w,w,A.j_(C.fY,!1,new B.c3t(d),"Voltar"),w),w),D.bPN,C.ag,A.nH(!1,32,20,x.f,x.e,x.d),C.bd,new A.I(C.bu,A.x(x.r,C.C,C.h,C.i),w)],y.p),w,new A.Z(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.a4,!1),!0,w)}}
B.aid.prototype={
t(d){var x=null
return A.f(this.c,x,x,x,x,C.G,x,x)}}
B.alU.prototype={
t(d){var x=null
return new A.I(C.rx,A.x(A.a([D.cfw,new A.aq(A.d2(C.uz,x,x,this.c,x,x),x)],y.p),C.r,C.h,C.i),x)}}
B.anN.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.f(x.c,w,w,w,w,C.Q,w,w)],v),t=x.d
if(t.length!==0)u.push(A.f(t,w,w,w,w,C.G,w,w))
v=A.a([A.T(A.x(u,C.A,C.h,C.i),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.aL:C.z
v.push(A.u(w,A.f(u,w,w,w,w,C.nJ,w,w),C.m,t,w,w,w,w,w,C.eg,w,w,w))}u=x.r
if(u!=null)v.push(A.f(u,w,w,w,w,C.Q,w,w))
return new A.I(C.c_,A.z(v,C.r,C.h,C.i,0,w),w)}}
B.ans.prototype={
t(d){var x=null,w=this.d?$.aL:C.z
return A.u(x,A.f(this.c,x,x,x,x,C.nJ,x,x),C.m,w,x,x,x,x,x,C.eg,x,x,x)}}
B.aMn.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.bY[A.d5(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.o(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.Z(k,", ")
k=m.z
t=k.length===0?n:C.e.ga4(k)
k=m.y
if(k!=null)s=new A.S("Entrou \xe0s "+B.dB7(k),!0)
else if(t!=null){k=new A.S("Chegou \xe0s "+B.dB7(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bXU
else if(x)k=D.bWE
else k=m.f?D.bW8:D.bXr
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.u(C.E,j?D.aH_:A.x(A.a([A.f(""+A.at(l),n,n,n,n,D.c9j,n,n),C.an,A.f(C.aJ[A.ag(l)-1].toUpperCase(),n,n,n,n,C.qv,n,n)],y.p),C.r,C.h,C.I),C.m,C.ab,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.f(m.b,n,n,n,n,C.Q,n,n)],x)
if(u.length!==0)w.push(new A.I(N.Ej,A.f(u,n,n,n,n,C.G,n,n),n))
return new A.I(C.bQ,A.z(A.a([k,C.dE,A.T(A.x(w,C.A,C.h,C.i),1),C.af,new B.ans(o,q,n)],x),C.r,C.h,C.i,0,n),n)}}
B.afd.prototype={
P(){return new B.afe(new A.a9(Date.now(),0,!1),C.mA)}}
B.afe.prototype={
ac(){var x=this
x.an()
$.aD.b3$.push(x)
x.kF()
x.as=A.qQ(C.hK,new B.bR4(x))},
q(){var x,w=this
$.aD.iI(w)
x=w.Q
if(x!=null)x.aw(0)
x=w.as
if(x!=null)x.aw(0)
w.a7()},
nw(d){var x
if(d===C.f3)this.kF()
else if(d===C.nZ){x=this.Q
if(x!=null)x.aw(0)}},
kF(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kF=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aw(0)
x=3
return A.d(A.b16(),$async$kF)
case 3:t=e
if(u.c==null){x=1
break}u.m(new B.bR2(u,t))
s=t==null?null:t.b
if(s==null)s=C.lh
u.Q=A.dk(s,u.gEy())
case 1:return A.l(v,w)}})
return A.m($async$kF,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gN().E($.bc(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.C(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.C(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.ca(new A.a9(Date.now(),0,!1)).a
v=x<0?0:C.j.el(C.k.aO(x,1000)/1000)
u=C.j.a8(C.k.aO(x,1000)/C.k.aO(q.z.a,1000),0,1)
t=C.j.a8(A.aK(d,C.dS,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.z(A.a([new A.cm(x,52,s,!1,!0,p),C.a3,A.T(A.x(A.a([A.f(w,1,C.O,p,p,C.c0,p,p),D.cq1],r),C.A,C.h,C.i),1)],r),C.r,C.h,C.i,0,p)
m=!m
if(m)x=A.aCv(C.u,A.jz("/q/"+n.a),C.tV,C.tW,C.a4,"C\xf3digo QR da conta",t)
else x=q.x?A.zP(0,t,0,t):A.bY(A.x(A.a([C.aHa,C.au,D.cnT,new A.aq(A.d2(C.uz,p,p,q.gEy(),p,p),p)],r),C.r,C.h,C.I),p,p)
x=A.a([s,C.bd,A.bY(A.aB(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bs,A.u(C.b7,A.awG(C.E,A.u(p,p,C.m,C.or,p,p,p,p,p,p,p,p,p),u),C.m,C.bf,p,p,p,4,p,p,p,p,p),C.N,A.z(A.a([A.T(A.f("Novo c\xf3digo em "+v+" s",p,p,p,p,D.ccU,p,p),1),D.cyO],r),C.r,C.h,C.i,0,p)],r))
return A.x(x,C.C,C.h,C.i)}}
B.aZA.prototype={}
B.aZW.prototype={}
B.b_1.prototype={}
B.XJ.prototype={
P(){return new B.akW(B.dT6(D.atm,D.bvQ),null,null)}}
B.akW.prototype={
gMB(){var x,w=this,v=w.e
if(v===$){x=A.cj(null,P.Ph,null,null,w)
w.e!==$&&A.b_()
w.e=x
v=x}return v},
ac(){this.an()
$.aD.b3$.push(this)},
c0(){var x,w,v=this
v.dO()
x=v.c
x.toString
if(A.aK(x,null,y.w).w.ax)v.gMB().cW(0)
else{x=v.gMB()
w=x.r
if(!(w!=null&&w.a!=null))x.aHX(0,!0)}},
nw(d){if(this.f)return
if(d===C.f3)this.d.jz(0)
else if(d===C.nZ)this.d.cW(0)},
q(){var x=this
$.aD.iI(x)
x.gMB().q()
x.d.q()
x.aW3()},
Fc(d){return this.bhd(d)},
bhd(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$Fc=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.ebn(t)
if(p==null){s=u.c.S(y.q).f
s.a_O()
s.a2(D.c4i)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cW(0),$async$Fc)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ac(r).ag(m,null,y.X),$async$Fc)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jz(0),$async$Fc)
case 5:case 1:return A.l(v,w)}})
return A.m($async$Fc,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.W(16),s=x.d,r=y.p,q=A.bY(A.aB(A.bn(C.ak,A.a([D.bUx,A.eR(x.gMB(),new B.cGu(x,u),w)],r),C.y,C.as,w),u,u),w,w),p=A.W(999)
r=A.a([A.f2(t,A.aB(A.bn(C.ak,A.a([C.jp,new B.a8h(s,x.gbhc(),new B.cGv(),w),q,A.bR(16,A.bY(A.u(w,D.cok,C.m,w,w,new A.L(C.u,w,A.aX(C.bf,C.K,1),p,w,w,C.x),w,w,w,C.eg,w,w,w),w,w),w,w,0,0,w,w)],r),C.y,C.dk,w),v,w))],r)
if(x.a.d)r.push(new A.ix(s,new B.cGw(x),w,w,y.n))
return A.x(r,C.C,C.h,C.i)}}
B.a_b.prototype={
t(d){return D.arL}}
B.aKN.prototype={
b_(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aE(),m=A.be()
m.r=C.u.gu(0)
m.b=C.bN
m.c=4
m.d=C.jR
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cM(n,C.aS,o,o,A.a([],v))
u.av(new A.eZ(2,44))
u.av(new A.cW(2,16))
u.Bs(D.bNv,C.lR)
u.av(new A.cW(44,2))
d.dF(u,m)
u=new A.cM(n,C.aS,o,o,A.a([],v))
t=x-44
u.av(new A.eZ(t,2))
s=x-16
u.av(new A.cW(s,2))
r=x-2
u.Bs(new A.M(r,16),C.lR)
u.av(new A.cW(r,44))
d.dF(u,m)
u=new A.cM(n,C.aS,o,o,A.a([],v))
q=w-44
u.av(new A.eZ(r,q))
p=w-16
u.av(new A.cW(r,p))
r=w-2
u.Bs(new A.M(s,r),C.lR)
u.av(new A.cW(t,r))
d.dF(u,m)
v=new A.cM(n,C.aS,o,o,A.a([],v))
v.av(new A.eZ(44,r))
v.av(new A.cW(16,r))
v.Bs(new A.M(2,p),C.lR)
v.av(new A.cW(2,q))
d.dF(v,m)},
e5(d){return!1}}
B.b_5.prototype={}
B.apg.prototype={
q(){var x=this,w=x.bD$
if(w!=null)w.a0(0,x.gh_())
x.bD$=null
x.a7()},
bU(){this.cq()
this.cD()
this.h0()}}
B.auX.prototype={
J(){return"DetectionSpeed."+this.b}}
B.a8h.prototype={
P(){return new B.aPB()}}
B.aPB.prototype={
bfM(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.ix(x,new B.cnJ(this),null,null,y.n)},
a_Z(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$a_Z=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.fS(t,A.w(t).i("fS<1>")).a0d(s.d,!1,B.eaW())
x=2
return A.d(u.jz(0),$async$a_Z)
case 2:return A.l(null,w)}})
return A.m($async$a_Z,w)},
P0(){var x=0,w=A.n(y.H),v=this,u
var $async$P0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aw(0)
x=2
return A.d(y.r.b(u)?u:A.dT(u,y.H),$async$P0)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cW(0),$async$P0)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$P0,w)},
ac(){var x,w=this
w.an()
x=w.a.c
w.d!==$&&A.bJ()
w.d=x
w.a_Z()},
q(){this.a7()
this.P0()},
nw(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.zi}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jz(0)
break
case 2:w.cW(0)
break}}}
B.aZU.prototype={}
B.a8k.prototype={
brZ(){var x=this
x.CW=$.JU().gaAN().a0d(new B.bqC(x),!1,new B.bqD(x))
x.cx=$.JU().gaIB().hg(new B.bqE(x))
x.cy=$.JU().gaJI().hg(new B.bqF(x))},
bgg(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aw(0)
w=x.cx
if(w!=null)w.aw(0)
w=x.cy
if(w!=null)w.aw(0)
x.cy=x.cx=x.CW=null
w=x.a
x.su(0,w.bBt(!1,w.r===C.jZ?C.jZ:C.adT))
return!0},
jz(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jz=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.t(A.zj(C.zh,A.zi(null,null,C.zh.geI(0))))
if(s.a.e){x=1
break}r=C.CO
q=new B.bK4(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.brZ()
x=7
return A.d($.JU().lH(0,q),$async$jz)
case 7:p=f
if(!s.db)s.su(0,s.a.bBP(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.aa(l)
if(m instanceof A.uD){o=m
if(!s.db)s.su(0,s.a.bBR(C.CO,o,!0,!1,C.aX,C.jZ,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jz,w)},
cW(d){var x=0,w=A.n(y.H),v=this
var $async$cW=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.bgg()?2:3
break
case 2:x=4
return A.d($.JU().cW(0),$async$cW)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cW,w)},
um(){var x=0,w=A.n(y.H),v,u=this,t
var $async$um=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.af(A.zj(C.a3T,A.zi(null,null,C.a3T.geI(0))))
if(u.db)A.af(A.zj(C.zh,A.zi(null,null,C.zh.geI(0))))
if(!t.e){x=1
break}if(t.r===C.jZ){x=1
break}x=3
return A.d($.JU().um(),$async$um)
case 3:case 1:return A.l(v,w)}})
return A.m($async$um,w)},
q(){var x=0,w=A.n(y.H),v,u=this
var $async$q=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aM(0)
u.fN()
x=3
return A.d($.JU().q(),$async$q)
case 3:case 1:return A.l(v,w)}})
return A.m($async$q,w)}}
B.zk.prototype={
OB(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.zk(w,v,f,u,t,s,r,k==null?x.w:k)},
bBt(d,e){var x=null
return this.OB(x,x,x,x,d,x,e,x)},
bBP(d,e,f,g,h,i){return this.OB(d,e,null,f,g,h,i,null)},
bBR(d,e,f,g,h,i,j){return this.OB(null,d,e,f,g,h,i,j)},
bBc(d){var x=null
return this.OB(x,x,x,x,x,x,x,d)},
bB6(d){var x=null
return this.OB(x,x,x,x,x,x,d,x)}}
B.aEi.prototype={
t(d){var x=null,w=A.a([D.bOD],y.p)
w.push(A.f(C.kA.geI(0),x,x,x,x,C.acw,x,x))
return A.iC(A.bY(A.x(w,C.r,C.h,C.I),x,x),C.at,!0)}}
B.bK4.prototype={
a1R(){var x,w,v=this,u=A.J(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,v>")
x=A.X(new A.am(x,new B.bK5(),w),w.i("aT.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["E<~>()","E<~>({announce:C})","E<~>(nn)","a_b(N,uD,e?)","cz(N,zk,e?)","e(N,zk,e?)","~(P,ce)"])
B.d4d.prototype={
$1(d){return new L.Hj(M.zF,d,this.a)},
$S:1470}
B.d4a.prototype={
$1(d){return this.a.$0()},
$S:164}
B.d4b.prototype={
$1(d){return this.a.$0()},
$S:164}
B.d4c.prototype={
$1(d){return this.a.$0()},
$S:164}
B.bcC.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:129}
B.coa.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aw(0)
x.w=A.dk(C.er,new B.co9(x))},
$S:0}
B.co9.prototype={
$0(){return this.a.Ez(!0)},
$S:0}
B.co6.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.co8.prototype={
$1(d){var x=this.a
return x.m(new B.co7(x,d))},
$S:8}
B.co7.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.cv4.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cv5.prototype={
$1(d){if(d===1)this.a.SS()},
$S:8}
B.c3t.prototype={
$0(){return A.i2(this.a,!1)},
$S:0}
B.bR4.prototype={
$1(d){var x=this.a
if(x.c!=null)x.m(new B.bR3())},
$S:58}
B.bR3.prototype={
$0(){},
$S:0}
B.bR2.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.a9(w,0,!1).cm(v)
u.z=v>3e7?x:C.mA}},
$S:0}
B.cGv.prototype={
$3(d,e,f){return D.cub},
$S:z+3}
B.cGu.prototype={
$2(d,e){var x=null,w=this.a.gMB().x
w===$&&A.b()
return A.bR(x,A.u(x,x,C.m,C.or,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:253}
B.cGw.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jZ)return C.ae
x=t===C.adU
t=x?C.eb:C.f7
w=A.W(999)
v=x?"Ligada":"Desligada"
return new A.I(G.Pt,A.bk(u,!0,u,A.fN(!1,u,!0,A.u(u,A.z(A.a([D.aDf,A.u(u,A.f(v,u,u,u,u,A.aG(u,u,x?C.ed:C.cf,u,u,u,u,u,u,u,u,12,u,u,C.B,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.m,u,u,new A.L(t,u,u,w,u,u,C.x),u,u,u,C.eg,u,u,u)],y.p),C.r,C.h,C.i,0,u),C.m,u,C.iK,H.ve,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbNG(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.aa,u),u)},
$S:z+4}
B.cnJ.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.arM}x=e.c
if(x!=null){w=new B.aEi(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jn(new B.cnI(this.a,e))},
$S:z+5}
B.cnI.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.bfM(u,e)
v.a.toString
x=u.f
v=A.ap(1/0,e.a,e.b)
u=A.ap(1/0,e.c,e.d)
w=A.rp(A.I2(A.rC(C.E,A.aB($.JU().aAS(),x.b,x.a),C.m,C.b8),new A.ak(v,u)),C.y,null)
return w},
$S:121}
B.bqC.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.D(0,d)},
$S:1471}
B.bqD.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.ps(d)},
$S:80}
B.bqE.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bB6(d))},
$S:1472}
B.bqF.prototype={
$1(d){var x=this.a
if(x.db)return
x.su(0,x.a.bBc(d))},
$S:79}
B.bK5.prototype={
$1(d){return d.c},
$S:1473};(function aliases(){var x=B.apg.prototype
x.aW3=x.q})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.ajf.prototype,"gEy",0,0,null,["$1$announce","$0"],["Ez","kF"],1,0,0)
w(B.ajZ.prototype,"gEy","kF",0)
w(B.afe.prototype,"gEy","kF",0)
v(B.akW.prototype,"gbhc","Fc",2)
u(B,"eaW","dT9",6)
var t
w(t=B.a8k.prototype,"gbNG","um",0)
w(t,"geR","q",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.P,[B.aBk,B.WG,B.zk,B.bK4])
v(A.bs,[B.d4d,B.d4a,B.d4b,B.d4c,B.bcC,B.co8,B.cv5,B.bR4,B.cGv,B.cGw,B.cnJ,B.bqC,B.bqD,B.bqE,B.bqF,B.bK5])
u(B.Lq,A.ev)
v(A.K,[B.aje,B.ajY,B.XJ,B.a8h])
v(A.a1,[B.aZW,B.b_1,B.b_5,B.aZU])
u(B.ajf,B.aZW)
v(A.bN,[B.coa,B.co9,B.co6,B.co7,B.cv4,B.c3t,B.bR3,B.bR2])
u(B.ajZ,B.b_1)
v(A.F,[B.ah9,B.aid,B.alU,B.anN,B.ans,B.aMn,B.a_b,B.aEi])
u(B.afd,A.dG)
u(B.aZA,A.dB)
u(B.afe,B.aZA)
u(B.apg,B.b_5)
u(B.akW,B.apg)
v(A.ci,[B.cGu,B.cnI])
u(B.aKN,A.u9)
u(B.auX,A.fe)
u(B.aPB,B.aZU)
u(B.a8k,A.cT)
x(B.aZA,A.eI)
x(B.aZW,A.eI)
x(B.b_1,A.eI)
x(B.b_5,A.eI)
w(B.apg,A.i0)
x(B.aZU,A.eI)})()
A.bt(b.typeUniverse,JSON.parse('{"aje":{"K":[],"e":[],"h":[]},"ajY":{"K":[],"e":[],"h":[]},"afd":{"K":[],"e":[],"h":[]},"Lq":{"K":[],"e":[],"h":[]},"ajf":{"a1":["aje"],"eI":[]},"ajZ":{"a1":["ajY"],"eI":[]},"ah9":{"F":[],"e":[],"h":[]},"aid":{"F":[],"e":[],"h":[]},"alU":{"F":[],"e":[],"h":[]},"anN":{"F":[],"e":[],"h":[]},"ans":{"F":[],"e":[],"h":[]},"aMn":{"F":[],"e":[],"h":[]},"afe":{"a1":["afd"],"eI":[]},"XJ":{"K":[],"e":[],"h":[]},"a_b":{"F":[],"e":[],"h":[]},"akW":{"a1":["XJ"],"eI":[]},"aKN":{"b1":[]},"a8h":{"K":[],"e":[],"h":[]},"aPB":{"a1":["a8h"],"eI":[]},"a8k":{"cT":["zk"],"b1":[]},"aEi":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cJ"),r:x("E<~>"),k:x("p<lc>"),x:x("p<e6>"),G:x("p<WG>"),v:x("p<h2>"),S:x("p<+at,partner(a9,c)>"),I:x("p<+arrived,event,number,people(v,c,c?,v?)>"),s:x("p<c>"),p:x("p<e>"),j:x("q<@>"),f:x("a2<@,@>"),w:x("dv"),Y:x("WG"),N:x("c"),n:x("ix<zk>"),J:x("l5<nn>"),q:x("dh"),z:x("@"),t:x("q<WG>?"),g:x("q<@>?"),X:x("P?"),u:x("aBk?"),E:x("tz?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.agU=new A.lD("D\xe1 entrada em",null)
D.cbW=new A.Q(!0,C.u,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ciH=new A.A("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.cbW,C.a5,null,null,null,null,null,null)
D.bP9=new A.I(C.jv,D.ciH,null)
D.amp=new A.ej(C.E,null,null,D.bP9,null)
D.arL=new A.mL(C.cf,!0,D.amp,null)
D.arM=new A.mL(C.at,!0,null,null)
D.atm=new B.auX(0,0,"noDuplicates")
D.atn=new B.auX(1,1,"normal")
D.w9=new A.kn(0.5,0.5,null,null,C.bf,null)
D.cpj=new A.A("Lanterna",null,C.c2,null,null,null,null,null,null,null)
D.aDf=new A.b5(1,C.ac,D.cpj,null)
D.aH_=new A.b0(C.ly,22,C.z,null,null,null)
D.aLY=new A.e6("O meu QR",0,!1,!1)
D.Sk=new A.e6("Scannear",0,!1,!1)
D.biK=x([D.aLY,D.Sk],y.x)
D.cw2=new B.aid("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bV6=new B.XJ(420,!0,null,null)
D.bj3=x([D.cw2,C.R,D.bV6],y.p)
D.bvQ=x([C.v6],y.k)
D.czA=x([],y.k)
D.bD5=x([],y.G)
D.aLZ=new A.e6("Cobrar",0,!1,!1)
D.bHm=x([D.Sk,D.aLZ],y.x)
D.bNv=new A.M(16,2)
D.aFI=new A.b8(57911,"MaterialIcons",null,!1)
D.aG7=new A.b0(D.aFI,null,C.u,null,null,null)
D.bOD=new A.I(C.Pr,D.aG7,null)
D.cln=new A.A("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.c2,null,null,null,null,null,null,null)
D.bP0=new A.I(C.rx,D.cln,null)
D.cqk=new A.A("Sem marca\xe7\xf5es para hoje.",null,C.c2,null,null,null,null,null,null,null)
D.bPD=new A.I(C.bQ,D.cqk,null)
D.ciP=new A.A("Entrada",null,C.fN,null,null,null,null,null,null,null)
D.bPN=new A.I(F.PY,D.ciP,null)
D.cv2=new B.aKN(null)
D.asT=new A.u8(D.cv2,null,C.aX,null,null)
D.bUx=new A.es(0,0,0,0,null,null,D.asT,null)
D.bW8=new A.S("Bilhete",!1)
D.bWE=new A.S("Organizas",!1)
D.bXr=new A.S("Por entrar",!1)
D.bXU=new A.S("Sem bilhete pago",!1)
D.cgP=new A.A("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c4i=new A.bL(D.cgP,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.y,null)
D.c9j=new A.Q(!0,C.z,null,null,null,null,20,C.B,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccU=new A.Q(!0,C.a_,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.cq,null,null)
D.cfw=new A.A("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.c2,C.a5,null,null,null,null,null,null)
D.cnT=new A.A("Sem liga\xe7\xe3o",null,C.G,null,null,null,null,null,null,null)
D.cok=new A.A("\xc0 procura de um QR\u2026",null,C.hz,null,null,null,null,null,null,null)
D.cq1=new A.A("Um QR para todos os eventos",null,C.G,null,null,null,null,null,null,null)
D.ctZ=new B.afd(null)
D.cub=new B.a_b(null)
D.cw3=new B.aid("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cxe=new B.aje(null)
D.cxt=new B.ajY(null)
D.cyO=new B.ans("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["+X6QQwDrtJi1w9S4lpSZ20WjSFc="]=a.current})($__dart_deferred_initializers__);