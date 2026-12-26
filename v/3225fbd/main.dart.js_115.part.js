((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dQ3(d){var x,w,v=A.aU("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fu(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aND(w,x)},
cMb(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cMb=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i1("partner_today",y.z),$async$cMb)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.al(o==null?C.ai:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.i(q,"event")
n=A.p(n==null?"Evento":n)
m=A.x(J.i(q,"booking_number"))
l=A.ay(J.i(q,"people"))
l=l==null?null:C.l.G(l)
k=A.ay(J.i(q,"arrived"))
k=k==null?null:C.l.G(k)
if(k==null)k=0
J.bg(r,new A.aO4([k,n,m,l]))}}p=A.ay(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.ay(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.awp(r,p,o)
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
return A.m($async$cMb,w)},
awp:function awp(d,e,f){this.a=d
this.b=e
this.c=f},
dxK(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cO(A.p(x==null?"":x))
w=A.x(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.x(J.i(i,"status")):k
if(s){s=A.ay(J.i(i,"quantity"))
s=s==null?k:C.l.G(s)
if(s==null)s=1}else s=1
q=A.ay(j.h(d,"table"))
q=q==null?k:C.l.G(q)
p=j.h(d,"checked_in_at")
p=A.cO(A.p(p==null?"":p))
p=p==null?k:p.cX()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.al(j==null?C.ai:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cO(A.p(J.i(n,"at")))!=null){m=J.a6(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aNr(A.db(A.p(m.h(n,"at"))).cX(),l))}}return new B.Ul(h,g,x,w,v,u,r,s,q,p,o)},
cM9(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cM9=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.i1("my_entries",y.z),$async$cM9)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.al(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bg(r,B.dxK(q))}v=r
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
return A.m($async$cM9,w)},
dPl(d){var x,w,v="public",u=$.Q().b
u===$&&A.b()
x=u.gbv().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cNm(w)
u=u.ch
u===$&&A.b()
return u.Mu(0,"entries-"+w,C.yD).Oo(new B.cNj(d),C.H_,x.$1("user_id"),v,"event_checkins").Oo(new B.cNk(d),C.H_,x.$1("user_id"),v,"booking_arrivals").Oo(new B.cNl(d),C.H0,x.$1("buyer_id"),v,"event_tickets").Qd(0)},
Ul:function Ul(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cNm:function cNm(d){this.a=d},
cNj:function cNj(d){this.a=d},
cNk:function cNk(d){this.a=d},
cNl:function cNl(d){this.a=d},
dui(){return new B.JE(null)},
dgx(d){return C.f.aP(C.j.k(A.hp(d)),2,"0")+":"+C.f.aP(C.j.k(A.hb(d)),2,"0")},
JE:function JE(d){this.a=d},
b64:function b64(){},
afw:function afw(d){this.a=d},
afx:function afx(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
ccz:function ccz(d){this.a=d},
ccy:function ccy(d){this.a=d},
ccv:function ccv(d,e){this.a=d
this.b=e},
ccx:function ccx(d){this.a=d},
ccw:function ccw(d,e){this.a=d
this.b=e},
ag9:function ag9(d){this.a=d},
aga:function aga(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cij:function cij(d,e){this.a=d
this.b=e},
cik:function cik(d){this.a=d},
adM:function adM(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bWz:function bWz(d){this.a=d},
aeH:function aeH(d,e){this.c=d
this.a=e},
ahY:function ahY(d,e){this.c=d
this.a=e},
ajF:function ajF(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajn:function ajn(d,e,f){this.c=d
this.d=e
this.a=f},
aHg:function aHg(d,e){this.c=d
this.a=e},
ac1:function ac1(d){this.a=d},
ac2:function ac2(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bIN:function bIN(d){this.a=d},
bIM:function bIM(){},
bIL:function bIL(d,e){this.a=d
this.b=e},
aTP:function aTP(){},
aUa:function aUa(){},
aUf:function aUf(){},
Vk:function Vk(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ah1:function ah1(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ed$=e
_.bF$=f
_.c=_.a=null},
csx:function csx(){},
csw:function csw(d,e){this.a=d
this.b=e},
csy:function csy(d){this.a=d},
XG:function XG(d){this.a=d},
aFJ:function aFJ(d){this.a=d},
aUj:function aUj(){},
al0:function al0(){},
aqi:function aqi(d,e,f){this.c=d
this.a=e
this.b=f},
dxA(d,e){},
a5h:function a5h(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aKe:function aKe(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cc7:function cc7(d){this.a=d},
cc6:function cc6(d,e){this.a=d
this.b=e},
aU8:function aU8(){},
dxx(d,e){var x=null,w=d===D.aqE?250:0
return new B.a5k(d,w,e,new A.lq(x,x,y.J),new B.y0(x,C.Bu,x,!1,!1,C.aV,C.jx,1),$.ab())},
a5k:function a5k(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.a_$=i
_.aE$=_.b8$=0},
bj8:function bj8(d){this.a=d},
bj9:function bj9(d){this.a=d},
bja:function bja(d){this.a=d},
bjb:function bjb(d){this.a=d},
y0:function y0(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
azn:function azn(d){this.a=d},
bCA:function bCA(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bCB:function bCB(){}},D,G,E,H,I,K,L,M,N
J=c[1]
A=c[0]
C=c[2]
F=c[275]
B=a.updateHolder(c[13],B)
D=c[272]
G=c[85]
E=c[278]
H=c[274]
I=c[122]
K=c[232]
L=c[276]
M=c[273]
N=c[277]
B.awp.prototype={}
B.Ul.prototype={}
B.JE.prototype={
ba(d,e){var x=y.E
return e.F(A.cw($.be(),new B.b64(),y.D,x),x)===C.dw?D.cpt:D.cpe}}
B.afw.prototype={
R(){return new B.afx()}}
B.afx.prototype={
ag(){var x=this
x.av()
$.az.b0$.push(x)
x.kk()
x.r=B.dPl(new B.ccz(x))},
m(){var x,w,v=this
$.az.ix(v)
x=v.w
if(x!=null)x.aL(0)
x=v.r
if(x!=null){w=$.Q().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.yc(x)}v.a9()},
ne(d){if(d===C.ez)this.kk()},
Dp(d){return this.b8c(d)},
kk(){return this.Dp(!1)},
b8c(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$Dp=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.F(y.N,y.Y)
o=u.e
o=J.al(o==null?D.bzm:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cM9(),$async$Dp)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.ccv(u,s))
if(!d||s==null){x=1
break}for(o=J.al(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga6(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.h(q,null,null,null,null,null,null,null)
p.a3(new A.bL(o,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$Dp,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gDo(),n=q.d,m=n?1:0
if(n)n=D.bfC
else{n=y.p
x=A.a([D.cml,C.jl,D.aeu,C.aC],n)
w=p==null
if(w&&!q.f)x.push(M.a95)
else if(w)x.push(new B.ahY(o,null))
else if(J.dC(p))x.push(D.bKU)
else{w=A.a([],n)
for(v=A.d5(p,0,y.Y),u=J.al(v.a),t=v.b,v=new A.bh(u,t,A.u(v).i("bh<1>"));v.q();){s=v.c
s=s>=0?new A.U(t+s,u.gD(u)):A.ah(A.bI())
r=A.a([],n)
if(s.a>0)r.push(D.uU)
r.push(new B.aHg(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.adM(o,D.bxk,m,new B.ccx(q),n,null)}}
B.ag9.prototype={
R(){return new B.aga()}}
B.aga.prototype={
ag(){this.av()
$.az.b0$.push(this)
this.kk()},
m(){$.az.ix(this)
this.a9()},
ne(d){if(d===C.ez)this.kk()},
kk(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cMb(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.cij(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
QZ(){var x=0,w=A.n(y.H),v=this,u
var $async$QZ=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ad(u).ae("/cobrar",null,y.X),$async$QZ)
case 2:if(v.c!=null)v.kk()
return A.l(null,w)}})
return A.m($async$QZ,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gDo(),k=y.p,j=A.a([D.co8,C.V,new B.Vk(290,!1,l,n),C.jl,D.aes,C.aC],k),i=m==null
if(i&&!o.e)j.push(H.a92)
else if(i)j.push(new B.ahY(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bLm)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.G)(x),++u){t=x[u].a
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
t=p}C.e.n(i,A.a([D.uU,new B.ajF(s,r,t,q>0,n,n)],k))}i.push(D.uU)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.ajF("Cobrado hoje",k,n,!1,G.cLy(m.b),n))
i.push(D.uU)
C.e.n(j,i)}return new B.adM(l,D.bxV,0,new B.cik(o),j,n)}}
B.adM.prototype={
t(d){var x=this,w=null,v=A.aP(d,C.b3,y.w).w
return A.cQ(w,C.bv,A.bG(!0,A.G_(A.d8(A.a([new A.O(C.ig,new A.dv(C.bl,w,w,A.kA(C.fn,!1,new B.bWz(d),"Voltar"),w),w),D.bLw,C.ad,A.a4T(x.f,x.e,x.d),C.bn,new A.O(C.bx,A.w(x.r,C.E,C.h,C.k),w)],y.p),w,new A.a0(0,v.r.b+6,0,40),w,!1,!1),w,x.c),w,C.Z,!1),!0,w)}}
B.aeH.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.L,x,x)}}
B.ahY.prototype={
t(d){var x=null
return new A.O(C.qp,A.w(A.a([D.c9F,new A.an(A.cT(C.tl,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.k),x)}}
B.ajF.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.h(x.c,w,w,w,w,C.a4,w,w)],v),t=x.d
if(t.length!==0)u.push(A.h(t,w,w,w,w,C.L,w,w))
v=A.a([A.X(A.w(u,C.G,C.h,C.k),1),C.ae],v)
u=x.e
if(u!=null){t=x.f?$.aA:C.y
v.push(A.y(w,A.h(u,w,w,w,w,C.zn,w,w),C.r,t,w,w,w,w,w,C.dP,w,w,w))}u=x.r
if(u!=null)v.push(A.h(u,w,w,w,w,C.a4,w,w))
return new A.O(C.cn,A.I(v,C.u,C.h,C.k,0,w),w)}}
B.ajn.prototype={
t(d){var x=null,w=this.d?$.aA:C.y
return A.y(x,A.h(this.c,x,x,x,x,C.zn,x,x),C.r,w,x,x,x,x,x,C.dP,x,x,x)}}
B.aHg.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.ck[A.e3(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.p(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.a2(k,", ")
k=m.z
t=k.length===0?n:C.e.ga6(k)
k=m.y
if(k!=null)s=new A.U("Entrou \xe0s "+B.dgx(k),!0)
else if(t!=null){k=new A.U("Chegou \xe0s "+B.dgx(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bTc
else if(x)k=D.bS2
else k=m.f?D.bRw:D.bSM
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.y(C.H,j?D.aDZ:A.w(A.a([A.h(""+A.av(l),n,n,n,n,D.c3O,n,n),C.aP,A.h(C.b9[A.ap(l)-1].toUpperCase(),n,n,n,n,F.ti,n,n)],y.p),C.u,C.h,C.I),C.r,C.al,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.h(m.b,n,n,n,n,C.a4,n,n)],x)
if(u.length!==0)w.push(new A.O(L.CV,A.h(u,n,n,n,n,C.L,n,n),n))
return new A.O(C.ec,A.I(A.a([k,C.dq,A.X(A.w(w,C.G,C.h,C.k),1),C.ae,new B.ajn(o,q,n)],x),C.u,C.h,C.k,0,n),n)}}
B.ac1.prototype={
R(){return new B.ac2(new A.aa(Date.now(),0,!1),C.lQ)}}
B.ac2.prototype={
ag(){var x=this
x.av()
$.az.b0$.push(x)
x.kk()
x.as=A.rv(C.hI,new B.bIN(x))},
m(){var x,w=this
$.az.ix(w)
x=w.Q
if(x!=null)x.aL(0)
x=w.as
if(x!=null)x.aL(0)
w.a9()},
ne(d){var x
if(d===C.ez)this.kk()
else if(d===C.n6){x=this.Q
if(x!=null)x.aL(0)}},
kk(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kk=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aL(0)
x=3
return A.d(A.aWb(),$async$kk)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bIL(u,t))
s=t==null?null:t.b
if(s==null)s=C.kG
u.Q=A.de(s,u.gDo())
case 1:return A.l(v,w)}})
return A.m($async$kk,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gP().F($.be(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.c9(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eG(C.j.aM(x,1000)/1000)
u=C.l.ah(C.j.aM(x,1000)/C.j.aM(q.z.a,1000),0,1)
t=C.l.ah(A.aP(d,C.dh,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.I(A.a([new A.cd(x,52,s,!1,!0,p),C.ag,A.X(A.w(A.a([A.h(w,1,C.R,p,p,C.cc,p,p),D.ciy],r),C.G,C.h,C.k),1)],r),C.u,C.h,C.k,0,p)
m=!m
if(m)x=A.axz(C.t,A.jX("/q/"+n.a),C.yt,C.yu,C.Z,"C\xf3digo QR da conta",t)
else x=q.x?A.Bv(0,t,0,t):A.bW(A.w(A.a([C.aE9,C.aC,D.cgI,new A.an(A.cT(C.tl,p,p,q.gDo(),p,p),p)],r),C.u,C.h,C.I),p,p)
x=A.a([s,C.bn,A.bW(A.aC(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bQ,A.y(C.bl,A.as2(C.H,A.y(p,p,C.r,C.ur,p,p,p,p,p,p,p,p,p),p,u),C.r,C.be,p,p,p,4,p,p,p,p,p),C.M,A.I(A.a([A.X(A.h("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c78,p,p),1),D.cqL],r),C.u,C.h,C.k,0,p)],r))
return A.w(x,C.E,C.h,C.k)}}
B.aTP.prototype={}
B.aUa.prototype={}
B.aUf.prototype={}
B.Vk.prototype={
R(){return new B.ah1(B.dxx(D.aqD,D.bsp),null,null)}}
B.ah1.prototype={
gKS(){var x,w=this,v=w.e
if(v===$){x=A.ct(null,N.Nh,null,null,w)
w.e!==$&&A.b0()
w.e=x
v=x}return v},
ag(){this.av()
$.az.b0$.push(this)},
bZ(){var x,w,v=this
v.dK()
x=v.c
x.toString
if(A.aP(x,null,y.w).w.ax)v.gKS().cZ(0)
else{x=v.gKS()
w=x.r
if(!(w!=null&&w.a!=null))x.aDk(0,!0)}},
ne(d){if(this.f)return
if(d===C.ez)this.d.jA(0)
else if(d===C.n6)this.d.cZ(0)},
m(){var x=this
$.az.ix(x)
x.gKS().m()
x.d.m()
x.aQx()},
DY(d){return this.baa(d)},
baa(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$DY=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dQ3(t)
if(p==null){s=u.c.O(y.q).f
s.Yq()
s.a3(D.c_h)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cZ(0),$async$DY)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ad(r).ae(m,null,y.X),$async$DY)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jA(0),$async$DY)
case 5:case 1:return A.l(v,w)}})
return A.m($async$DY,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.bW(A.aC(A.bH(C.at,A.a([D.bQ2,A.f_(x.gKS(),new B.csw(x,u),w)],r),C.x,C.ay,w),u,u),w,w),p=A.a5(999)
r=A.a([A.i6(t,A.aC(A.bH(C.at,A.a([C.iU,new B.a5h(s,x.gba9(),new B.csx(),w),q,A.cc(16,A.bW(A.y(w,D.ch4,C.r,w,w,new A.S(C.t,w,A.b_(C.be,1),p,w,w,C.z),w,w,w,C.dP,w,w,w),w,w),w,w,0,0,w,w)],r),C.x,C.dU,w),v,w))],r)
if(x.a.d)r.push(new A.jA(s,new B.csy(x),w,w,y.n))
return A.w(r,C.E,C.h,C.k)}}
B.XG.prototype={
t(d){return D.aph}}
B.aFJ.prototype={
aZ(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aD(),m=A.b8()
m.r=C.t.gv(0)
m.b=C.bK
m.c=4
m.d=C.jq
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cI(n,C.aN,o,o,A.a([],v))
u.ao(new A.fb(2,44))
u.ao(new A.cV(2,16))
u.Ar(D.bJv,C.l2)
u.ao(new A.cV(44,2))
d.dF(u,m)
u=new A.cI(n,C.aN,o,o,A.a([],v))
t=x-44
u.ao(new A.fb(t,2))
s=x-16
u.ao(new A.cV(s,2))
r=x-2
u.Ar(new A.L(r,16),C.l2)
u.ao(new A.cV(r,44))
d.dF(u,m)
u=new A.cI(n,C.aN,o,o,A.a([],v))
q=w-44
u.ao(new A.fb(r,q))
p=w-16
u.ao(new A.cV(r,p))
r=w-2
u.Ar(new A.L(s,r),C.l2)
u.ao(new A.cV(t,r))
d.dF(u,m)
v=new A.cI(n,C.aN,o,o,A.a([],v))
v.ao(new A.fb(44,r))
v.ao(new A.cV(16,r))
v.Ar(new A.L(2,p),C.l2)
v.ao(new A.cV(2,q))
d.dF(v,m)},
e2(d){return!1}}
B.aUj.prototype={}
B.al0.prototype={
m(){var x=this,w=x.bF$
if(w!=null)w.a1(0,x.gh3())
x.bF$=null
x.a9()},
bS(){this.cu()
this.cT()
this.h4()}}
B.aqi.prototype={
I(){return"DetectionSpeed."+this.b}}
B.a5h.prototype={
R(){return new B.aKe()}}
B.aKe.prototype={
b90(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.jA(x,new B.cc7(this),null,null,y.n)},
YA(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$YA=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hf(t,A.u(t).i("hf<1>")).YO(s.d,!1,B.dPG())
x=2
return A.d(u.jA(0),$async$YA)
case 2:return A.l(null,w)}})
return A.m($async$YA,w)},
N7(){var x=0,w=A.n(y.H),v=this,u
var $async$N7=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aL(0)
x=2
return A.d(y.r.b(u)?u:A.ea(u,y.H),$async$N7)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cZ(0),$async$N7)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$N7,w)},
ag(){var x,w=this
w.av()
x=w.a.c
w.d!==$&&A.bC()
w.d=x
w.YA()},
m(){this.a9()
this.N7()},
ne(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.xY}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jA(0)
break
case 2:w.cZ(0)
break}}}
B.aU8.prototype={}
B.a5k.prototype={
bjT(){var x=this
x.CW=$.Ie().gawm().YO(new B.bj8(x),!1,new B.bj9(x))
x.cx=$.Ie().gaDU().le(new B.bja(x))
x.cy=$.Ie().gaEZ().le(new B.bjb(x))},
b9l(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aL(0)
w=x.cx
if(w!=null)w.aL(0)
w=x.cy
if(w!=null)w.aL(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.bsH(!1,w.r===C.jx?C.jx:C.abH))
return!0},
jA(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jA=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.y_(C.xX,A.xZ(null,null,C.xX.geV(0))))
if(s.a.e){x=1
break}r=C.Bu
q=new B.bCA(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.bjT()
x=7
return A.d($.Ie().lo(0,q),$async$jA)
case 7:p=f
if(!s.db)s.sv(0,s.a.bt2(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tE){o=m
if(!s.db)s.sv(0,s.a.bt4(C.Bu,o,!0,!1,C.aV,C.jx,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jA,w)},
cZ(d){var x=0,w=A.n(y.H),v=this
var $async$cZ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b9l()?2:3
break
case 2:x=4
return A.d($.Ie().cZ(0),$async$cZ)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cZ,w)},
tN(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tN=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ah(A.y_(C.a1G,A.xZ(null,null,C.a1G.geV(0))))
if(u.db)A.ah(A.y_(C.xX,A.xZ(null,null,C.xX.geV(0))))
if(!t.e){x=1
break}if(t.r===C.jx){x=1
break}x=3
return A.d($.Ie().tN(),$async$tN)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tN,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hf()
x=3
return A.d($.Ie().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.y0.prototype={
MK(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.y0(w,v,f,u,t,s,r,k==null?x.w:k)},
bsH(d,e){var x=null
return this.MK(x,x,x,x,d,x,e,x)},
bt2(d,e,f,g,h,i){return this.MK(d,e,null,f,g,h,i,null)},
bt4(d,e,f,g,h,i,j){return this.MK(null,d,e,f,g,h,i,j)},
bsr(d){var x=null
return this.MK(x,x,x,x,x,x,x,d)},
bsl(d){var x=null
return this.MK(x,x,x,x,x,x,d,x)}}
B.azn.prototype={
t(d){var x=null,w=A.a([D.bKG],y.p)
w.push(A.h(C.k6.geV(0),x,x,x,x,C.aan,x,x))
return A.k1(A.bW(A.w(w,C.u,C.h,C.I),x,x),C.ao,!0)}}
B.bCA.prototype={
a_q(){var x,w,v=this,u=A.F(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("am<1,v>")
x=A.W(new A.am(x,new B.bCB(),w),w.i("aW.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["D<~>()","D<~>({announce:B})","D<~>(mJ)","XG(M,tE,e?)","cm(M,y0,e?)","e(M,y0,e?)","~(N,cf)"])
B.cNm.prototype={
$1(d){return new I.FJ(K.yo,d,this.a)},
$S:1398}
B.cNj.prototype={
$1(d){return this.a.$0()},
$S:158}
B.cNk.prototype={
$1(d){return this.a.$0()},
$S:158}
B.cNl.prototype={
$1(d){return this.a.$0()},
$S:158}
B.b64.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:138}
B.ccz.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aL(0)
x.w=A.de(C.eq,new B.ccy(x))},
$S:0}
B.ccy.prototype={
$0(){return this.a.Dp(!0)},
$S:0}
B.ccv.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.ccx.prototype={
$1(d){var x=this.a
return x.p(new B.ccw(x,d))},
$S:11}
B.ccw.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.cij.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cik.prototype={
$1(d){if(d===1)this.a.QZ()},
$S:11}
B.bWz.prototype={
$0(){return A.i3(this.a,!1)},
$S:0}
B.bIN.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bIM())},
$S:60}
B.bIM.prototype={
$0(){},
$S:0}
B.bIL.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dP(v)
u.z=v>3e7?x:C.lQ}},
$S:0}
B.csx.prototype={
$3(d,e,f){return D.cmw},
$S:z+3}
B.csw.prototype={
$2(d,e){var x=null,w=this.a.gKS().x
w===$&&A.b()
return A.cc(x,A.y(x,x,C.r,C.ur,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:219}
B.csy.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jx)return C.a7
x=t===C.abI
t=x?C.dA:C.eC
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.O(D.as2,A.br(u,!0,u,A.fA(!1,u,!0,A.y(u,A.I(A.a([D.aAg,A.y(u,A.h(v,u,u,u,u,A.aL(u,u,x?C.dN:C.cb,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.S(t,u,u,w,u,u,C.z),u,u,u,C.dP,u,u,u)],y.p),C.u,C.h,C.k,0,u),C.r,u,C.ku,E.KP,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbEz(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a6,u),u)},
$S:z+4}
B.cc7.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.api}x=e.c
if(x!=null){w=new B.azn(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jp(new B.cc6(this.a,e))},
$S:z+5}
B.cc6.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b90(u,e)
v.a.toString
x=u.f
v=A.aj(1/0,e.a,e.b)
u=A.aj(1/0,e.c,e.d)
w=A.qs(A.Gu(A.E3(C.H,A.aC($.Ie().awr(),x.b,x.a),C.r,C.bm),new A.ag(v,u)),C.x,null)
return w},
$S:97}
B.bj8.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1399}
B.bj9.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xh(d)},
$S:73}
B.bja.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsl(d))},
$S:1400}
B.bjb.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bsr(d))},
$S:72}
B.bCB.prototype={
$1(d){return d.c},
$S:1401};(function aliases(){var x=B.al0.prototype
x.aQx=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afx.prototype,"gDo",0,0,null,["$1$announce","$0"],["Dp","kk"],1,0,0)
w(B.aga.prototype,"gDo","kk",0)
w(B.ac2.prototype,"gDo","kk",0)
v(B.ah1.prototype,"gba9","DY",2)
u(B,"dPG","dxA",6)
var t
w(t=B.a5k.prototype,"gbEz","tN",0)
w(t,"geH","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.N,[B.awp,B.Ul,B.y0,B.bCA])
v(A.by,[B.cNm,B.cNj,B.cNk,B.cNl,B.b64,B.ccx,B.cik,B.bIN,B.csx,B.csy,B.cc7,B.bj8,B.bj9,B.bja,B.bjb,B.bCB])
u(B.JE,A.eV)
v(A.J,[B.afw,B.ag9,B.Vk,B.a5h])
v(A.a2,[B.aUa,B.aUf,B.aUj,B.aU8])
u(B.afx,B.aUa)
v(A.bS,[B.ccz,B.ccy,B.ccv,B.ccw,B.cij,B.bWz,B.bIM,B.bIL])
u(B.aga,B.aUf)
v(A.H,[B.adM,B.aeH,B.ahY,B.ajF,B.ajn,B.aHg,B.XG,B.azn])
u(B.ac1,A.dF)
u(B.aTP,A.dx)
u(B.ac2,B.aTP)
u(B.al0,B.aUj)
u(B.ah1,B.al0)
v(A.cD,[B.csw,B.cc6])
u(B.aFJ,A.v_)
u(B.aqi,A.fm)
u(B.aKe,B.aU8)
u(B.a5k,A.d3)
x(B.aTP,A.ex)
x(B.aUa,A.ex)
x(B.aUf,A.ex)
x(B.aUj,A.ex)
w(B.al0,A.i1)
x(B.aU8,A.ex)})()
A.bF(b.typeUniverse,JSON.parse('{"afw":{"J":[],"e":[],"f":[]},"ag9":{"J":[],"e":[],"f":[]},"ac1":{"J":[],"e":[],"f":[]},"JE":{"J":[],"e":[],"f":[]},"afx":{"a2":["afw"],"ex":[]},"aga":{"a2":["ag9"],"ex":[]},"adM":{"H":[],"e":[],"f":[]},"aeH":{"H":[],"e":[],"f":[]},"ahY":{"H":[],"e":[],"f":[]},"ajF":{"H":[],"e":[],"f":[]},"ajn":{"H":[],"e":[],"f":[]},"aHg":{"H":[],"e":[],"f":[]},"ac2":{"a2":["ac1"],"ex":[]},"Vk":{"J":[],"e":[],"f":[]},"XG":{"H":[],"e":[],"f":[]},"ah1":{"a2":["Vk"],"ex":[]},"aFJ":{"aZ":[]},"a5h":{"J":[],"e":[],"f":[]},"aKe":{"a2":["a5h"],"ex":[]},"a5k":{"d3":["y0"],"aZ":[]},"azn":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{D:x("cL"),r:x("D<~>"),k:x("r<kL>"),x:x("r<ic>"),G:x("r<Ul>"),v:x("r<fY>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dL"),Y:x("Ul"),N:x("c"),n:x("jA<y0>"),J:x("lq<mJ>"),q:x("dg"),z:x("@"),t:x("t<Ul>?"),g:x("t<@>?"),X:x("N?"),u:x("awp?"),E:x("ua?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aes=new A.rT("Hoje",22,null)
D.aeu=new A.rT("D\xe1 entrada em",22,null)
D.c6d=new A.P(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccp=new A.E("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c6d,C.a5,null,null,null,null,null,null)
D.bL_=new A.O(C.ii,D.ccp,null)
D.ajv=new A.eL(C.H,null,null,D.bL_,null)
D.aph=new A.nE(C.cb,!0,D.ajv,null)
D.api=new A.nE(C.ao,!0,null,null)
D.aqD=new B.aqi(0,0,"noDuplicates")
D.aqE=new B.aqi(1,1,"normal")
D.uU=new A.k3(0.5,0.5,null,null,C.be,null)
D.as2=new A.a0(0,14,0,0)
D.chV=new A.E("Lanterna",null,C.bX,null,null,null,null,null,null,null)
D.aAg=new A.bA(1,C.am,D.chV,null)
D.aDZ=new A.b1(C.kQ,22,C.y,null,null,null)
D.co7=new B.aeH("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bQF=new B.Vk(420,!0,null,null)
D.bfC=x([D.co7,C.V,D.bQF],y.p)
D.bsp=x([C.tS],y.k)
D.aIM=new A.ic("O meu QR",0)
D.Qk=new A.ic("Scannear",0)
D.bxk=x([D.aIM,D.Qk],y.x)
D.aIL=new A.ic("Cobrar",0)
D.bxV=x([D.Qk,D.aIL],y.x)
D.crr=x([],y.k)
D.bzm=x([],y.G)
D.bJv=new A.L(16,2)
D.aCN=new A.b3(57911,"MaterialIcons",null,!1)
D.aDb=new A.b1(D.aCN,null,C.t,null,null,null)
D.bKG=new A.O(C.Ns,D.aDb,null)
D.cey=new A.E("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bX,null,null,null,null,null,null,null)
D.bKU=new A.O(C.qp,D.cey,null)
D.ciN=new A.E("Sem marca\xe7\xf5es para hoje.",null,C.bX,null,null,null,null,null,null,null)
D.bLm=new A.O(C.ec,D.ciN,null)
D.ccw=new A.E("Entrada",null,C.h0,null,null,null,null,null,null,null)
D.bLw=new A.O(E.NZ,D.ccw,null)
D.cn9=new B.aFJ(null)
D.aqd=new A.t7(D.cn9,null,C.aV,null,null)
D.bQ2=new A.eI(0,0,0,0,null,null,D.aqd,null)
D.bRw=new A.U("Bilhete",!1)
D.bS2=new A.U("Organizas",!1)
D.bSM=new A.U("Por entrar",!1)
D.bTc=new A.U("Sem bilhete pago",!1)
D.caH=new A.E("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.c_h=new A.bL(D.caH,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.c3O=new A.P(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c78=new A.P(!0,C.Y,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.dR,null,null)
D.c9F=new A.E("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bX,C.a5,null,null,null,null,null,null)
D.cgI=new A.E("Sem liga\xe7\xe3o",null,C.L,null,null,null,null,null,null,null)
D.ch4=new A.E("\xc0 procura de um QR\u2026",null,C.iE,null,null,null,null,null,null,null)
D.ciy=new A.E("Um QR para todos os eventos",null,C.L,null,null,null,null,null,null,null)
D.cml=new B.ac1(null)
D.cmw=new B.XG(null)
D.co8=new B.aeH("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cpe=new B.afw(null)
D.cpt=new B.ag9(null)
D.cqL=new B.ajn("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["LsYiZlE72UGEr41w94Fa5dYACvw="]=a.current})($__dart_deferred_initializers__);