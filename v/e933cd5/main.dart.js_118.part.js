((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,B={
dOv(d){var x,w,v=A.aU("/(q|entrada|pagar)/([A-Za-z0-9.]+)",!0,!1,!1).fA(C.f.B(d))
if(v==null)return null
x=v.b
w=x[1]==="pagar"?"pay":"person"
x=x[2]
x.toString
return new A.aNv(w,x)},
cKK(){var x=0,w=A.n(y.u),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$cKK=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
x=7
return A.d(p.hZ("partner_today",y.z),$async$cKK)
case 7:s=e
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.I)
o=y.g.a(J.i(s,"bookings"))
o=J.am(o==null?C.ai:o)
while(o.q()){q=o.gD(o)
if(p.b(q)){n=J.i(q,"event")
n=A.p(n==null?"Evento":n)
m=A.w(J.i(q,"booking_number"))
l=A.aC(J.i(q,"people"))
l=l==null?null:C.l.G(l)
k=A.aC(J.i(q,"arrived"))
k=k==null?null:C.l.G(k)
if(k==null)k=0
J.bg(r,new A.aNX([k,n,m,l]))}}p=A.aC(J.i(s,"charged_cents"))
p=p==null?null:C.l.G(p)
if(p==null)p=0
o=A.aC(J.i(s,"charged_count"))
o=o==null?null:C.l.G(o)
if(o==null)o=0
v=new B.awd(r,p,o)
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
return A.m($async$cKK,w)},
awd:function awd(d,e,f){this.a=d
this.b=e
this.c=f},
dwi(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=J.a6(d),i=j.h(d,"ticket"),h=A.p(j.h(d,"event_id")),g=j.h(d,"event")
g=A.p(g==null?"Evento":g)
x=j.h(d,"date")
x=A.cR(A.p(x==null?"":x))
w=A.w(j.h(d,"location"))
v=J.o(j.h(d,"role"),"organizer")
u=J.o(j.h(d,"is_paid"),!0)
t=y.f
s=t.b(i)
r=s?A.w(J.i(i,"status")):k
if(s){s=A.aC(J.i(i,"quantity"))
s=s==null?k:C.l.G(s)
if(s==null)s=1}else s=1
q=A.aC(j.h(d,"table"))
q=q==null?k:C.l.G(q)
p=j.h(d,"checked_in_at")
p=A.cR(A.p(p==null?"":p))
p=p==null?k:p.d6()
o=A.a([],y.S)
j=y.g.a(j.h(d,"arrivals"))
j=J.am(j==null?C.ai:j)
while(j.q()){n=j.gD(j)
if(t.b(n)&&A.cR(A.p(J.i(n,"at")))!=null){m=J.a6(n)
l=m.h(n,"partner")
l=A.p(l==null?"Parceiro":l)
o.push(new A.aNi(A.da(A.p(m.h(n,"at"))).d6(),l))}}return new B.Uh(h,g,x,w,v,u,r,s,q,p,o)},
cKI(){var x=0,w=A.n(y.t),v,u=2,t=[],s,r,q,p,o,n,m
var $async$cKI=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&A.b()
x=7
return A.d(p.hZ("my_entries",y.z),$async$cKI)
case 7:s=e
if(!y.j.b(s)){v=null
x=1
break}r=A.a([],y.G)
for(p=J.am(s),o=y.f;p.q();){q=p.gD(p)
if(o.b(q))J.bg(r,B.dwi(q))}v=r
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
return A.m($async$cKI,w)},
dNO(d){var x,w,v="public",u=$.O().b
u===$&&A.b()
x=u.gbs().e.a
x=x==null?null:x.r
w=x==null?null:x.a
if(w==null)return null
x=new B.cLV(w)
u=u.ch
u===$&&A.b()
return u.M_(0,"entries-"+w,C.yw).NV(new B.cLS(d),C.GX,x.$1("user_id"),v,"event_checkins").NV(new B.cLT(d),C.GX,x.$1("user_id"),v,"booking_arrivals").NV(new B.cLU(d),C.GY,x.$1("buyer_id"),v,"event_tickets").PL(0)},
Uh:function Uh(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cLV:function cLV(d){this.a=d},
cLS:function cLS(d){this.a=d},
cLT:function cLT(d){this.a=d},
cLU:function cLU(d){this.a=d},
dsR(){return new B.JB(null)},
df6(d){return C.f.aP(C.j.k(A.hZ(d)),2,"0")+":"+C.f.aP(C.j.k(A.hN(d)),2,"0")},
JB:function JB(d){this.a=d},
b5W:function b5W(){},
aft:function aft(d){this.a=d},
afu:function afu(){var _=this
_.d=!1
_.e=null
_.f=!1
_.c=_.a=_.w=_.r=null},
cbF:function cbF(d){this.a=d},
cbE:function cbE(d){this.a=d},
cbB:function cbB(d,e){this.a=d
this.b=e},
cbD:function cbD(d){this.a=d},
cbC:function cbC(d,e){this.a=d
this.b=e},
ag6:function ag6(d){this.a=d},
ag7:function ag7(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
chn:function chn(d,e){this.a=d
this.b=e},
cho:function cho(d){this.a=d},
adM:function adM(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bWr:function bWr(d){this.a=d},
aeF:function aeF(d,e){this.c=d
this.a=e},
ahW:function ahW(d,e){this.c=d
this.a=e},
ajC:function ajC(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajk:function ajk(d,e,f){this.c=d
this.d=e
this.a=f},
aH6:function aH6(d,e){this.c=d
this.a=e},
abX:function abX(d){this.a=d},
abY:function abY(d,e){var _=this
_.w=null
_.x=!0
_.y=d
_.z=e
_.as=_.Q=null
_.d=$
_.c=_.a=null},
bIq:function bIq(d){this.a=d},
bIp:function bIp(){},
bIo:function bIo(d,e){this.a=d
this.b=e},
aTG:function aTG(){},
aU1:function aU1(){},
aU6:function aU6(){},
Vh:function Vh(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agZ:function agZ(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.ed$=e
_.bE$=f
_.c=_.a=null},
crr:function crr(){},
crq:function crq(d,e){this.a=d
this.b=e},
crs:function crs(d){this.a=d},
XH:function XH(d){this.a=d},
aFw:function aFw(d){this.a=d},
aUa:function aUa(){},
akY:function akY(){},
aqa:function aqa(d,e,f){this.c=d
this.a=e
this.b=f},
dw8(d,e){},
a5i:function a5i(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
aK4:function aK4(){var _=this
_.d=$
_.c=_.a=_.f=_.e=null},
cbd:function cbd(d){this.a=d},
cbc:function cbc(d,e){this.a=d
this.b=e},
aU_:function aU_(){},
dw5(d,e){var x=null,w=d===D.aqE?250:0
return new B.a5l(d,w,e,new A.lr(x,x,y.J),new B.y0(x,C.Br,x,!1,!1,C.aT,C.jx,1),$.ab())},
a5l:function a5l(d,e,f,g,h,i){var _=this
_.y=d
_.z=e
_.as=f
_.ch=g
_.cy=_.cx=_.CW=null
_.db=!1
_.a=h
_.X$=0
_.a0$=i
_.aG$=_.bu$=0},
bj2:function bj2(d){this.a=d},
bj3:function bj3(d){this.a=d},
bj4:function bj4(d){this.a=d},
bj5:function bj5(d){this.a=d},
y0:function y0(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
az9:function az9(d){this.a=d},
bCe:function bCe(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bCf:function bCf(){}},D,G,E,H,I,K,L,M,N,O
J=c[1]
A=c[0]
C=c[2]
F=c[281]
B=a.updateHolder(c[13],B)
D=c[278]
G=c[87]
E=c[284]
H=c[191]
I=c[280]
K=c[125]
L=c[238]
M=c[282]
N=c[279]
O=c[283]
B.awd.prototype={}
B.Uh.prototype={}
B.JB.prototype={
b7(d,e){var x=y.E
return e.F(A.cB($.bc(),new B.b5W(),y.D,x),x)===C.dn?D.coM:D.cox}}
B.aft.prototype={
P(){return new B.afu()}}
B.afu.prototype={
af(){var x=this
x.ar()
$.aA.b3$.push(x)
x.kl()
x.r=B.dNO(new B.cbF(x))},
m(){var x,w,v=this
$.aA.ie(v)
x=v.w
if(x!=null)x.aJ(0)
x=v.r
if(x!=null){w=$.O().b
w===$&&A.b()
w=w.ch
w===$&&A.b()
w.y3(x)}v.a7()},
nk(d){if(d===C.ex)this.kl()},
D4(d){return this.b75(d)},
kl(){return this.D4(!1)},
b75(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o
var $async$D4=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:p=A.F(y.N,y.Y)
o=u.e
o=J.am(o==null?D.bzt:o)
while(o.q()){t=o.gD(o)
p.j(0,t.a,t)}x=3
return A.d(B.cKI(),$async$D4)
case 3:s=f
if(u.c==null){x=1
break}u.p(new B.cbB(u,s))
if(!d||s==null){x=1
break}for(o=J.am(s);o.q();){t=o.gD(o)
r=p.h(0,t.a)
if(r==null)continue
if(r.y==null&&t.y!=null)q="Entrada registada em "+t.b
else{t=t.z
q=t.length>r.z.length?"Chegada registada: "+C.e.ga5(t).b:null}if(q!=null){p=u.c.O(y.q).f
o=A.h(q,null,null,null,null,null,null,null)
p.a3(new A.bK(o,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null))
break}}case 1:return A.l(v,w)}})
return A.m($async$D4,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=q.e,o=q.gD3(),n=q.d,m=n?1:0
if(n)n=D.bfJ
else{n=y.p
x=A.a([D.clF,C.jl,D.ae1,C.aD],n)
w=p==null
if(w&&!q.f)x.push(N.a8M)
else if(w)x.push(new B.ahW(o,null))
else if(J.dG(p))x.push(D.bL5)
else{w=A.a([],n)
for(v=A.dw(p,0,y.Y),u=J.am(v.a),t=v.b,v=new A.bq(u,t,A.u(v).i("bq<1>"));v.q();){s=v.c
s=s>=0?new A.W(t+s,u.gD(u)):A.ah(A.bJ())
r=A.a([],n)
if(s.a>0)r.push(D.uR)
r.push(new B.aH6(s.b,null))
C.e.n(w,r)}C.e.n(x,w)}n=x}return new B.adM(o,D.bxw,m,new B.cbD(q),n,null)}}
B.ag6.prototype={
P(){return new B.ag7()}}
B.ag7.prototype={
af(){this.ar()
$.aA.b3$.push(this)
this.kl()},
m(){$.aA.ie(this)
this.a7()},
nk(d){if(d===C.ex)this.kl()},
kl(){var x=0,w=A.n(y.H),v,u=this,t
var $async$kl=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.cKK(),$async$kl)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.chn(u,t))
case 1:return A.l(v,w)}})
return A.m($async$kl,w)},
Qx(){var x=0,w=A.n(y.H),v=this,u
var $async$Qx=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(A.ae(u).ad("/cobrar",null,y.X),$async$Qx)
case 2:if(v.c!=null)v.kl()
return A.l(null,w)}})
return A.m($async$Qx,w)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.d,l=o.gD3(),k=y.p,j=A.a([D.cns,C.S,new B.Vh(290,!1,l,n),C.jl,D.ae_,C.aD],k),i=m==null
if(i&&!o.e)j.push(I.a8J)
else if(i)j.push(new B.ahW(l,n))
else{i=A.a([],k)
x=m.a
if(x.length===0)i.push(D.bLy)
for(w=x.length,v=y.s,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u].a
s=t[1]
r=A.a([],v)
q=t[2]
if(q!=null)r.push(q)
q=t[3]
if(q!=null)r.push(q===1?"1 pessoa":A.p(q)+" pessoas")
r=C.e.a1(r,", ")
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
t=p}C.e.n(i,A.a([D.uR,new B.ajC(s,r,t,q>0,n,n)],k))}i.push(D.uR)
k=m.c
k=k===1?"1 pagamento com QR":""+k+" pagamentos com QR"
i.push(new B.ajC("Cobrado hoje",k,n,!1,G.cK5(m.b),n))
i.push(D.uR)
C.e.n(j,i)}return new B.adM(l,D.by5,0,new B.cho(o),j,n)}}
B.adM.prototype={
t(d){var x=this,w=null,v=A.aS(d,C.b3,y.w).w
return A.cN(w,C.bz,A.bG(!0,A.Bb(A.d_(A.a([new A.Q(C.i9,new A.dd(C.bk,w,w,A.kD(C.fh,!1,new B.bWr(d),"Voltar"),w),w),D.bLH,C.ac,A.aud(x.f,x.e,x.d),C.bq,new A.Q(C.bx,A.x(x.r,C.E,C.h,C.k),w)],y.p),w,new A.a1(0,v.r.b+6,0,40),w,w,!1,!1),w,x.c),w,C.Z,!1),!0,w)}}
B.aeF.prototype={
t(d){var x=null
return A.h(this.c,x,x,x,x,C.L,x,x)}}
B.ahW.prototype={
t(d){var x=null
return new A.Q(C.q7,A.x(A.a([D.c93,new A.an(A.cT(C.tg,x,x,this.c,x,x),x)],y.p),C.u,C.h,C.k),x)}}
B.ajC.prototype={
t(d){var x=this,w=null,v=y.p,u=A.a([A.h(x.c,w,w,w,w,C.a6,w,w)],v),t=x.d
if(t.length!==0)u.push(A.h(t,w,w,w,w,C.L,w,w))
v=A.a([A.a2(A.x(u,C.G,C.h,C.k),1),C.af],v)
u=x.e
if(u!=null){t=x.f?$.ay:C.y
v.push(A.y(w,A.h(u,w,w,w,w,C.zf,w,w),C.r,t,w,w,w,w,w,C.dN,w,w,w))}u=x.r
if(u!=null)v.push(A.h(u,w,w,w,w,C.a6,w,w))
return new A.Q(C.cs,A.K(v,C.u,C.h,C.k,0,w),w)}}
B.ajk.prototype={
t(d){var x=null,w=this.d?$.ay:C.y
return A.y(x,A.h(this.c,x,x,x,x,C.zf,x,x),C.r,w,x,x,x,x,x,C.dN,x,x,x)}}
B.aH6.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.c,l=m.c,k=A.a([],y.s),j=l==null
if(!j)k.push(C.cp[A.ec(l)-1])
x=m.d
if(x!=null)k.push(x)
x=m.x
if(x!=null)k.push("Mesa "+A.p(x))
x=m.e
w=!x
if(w&&m.f&&m.r==="paid"){v=m.w
k.push(v===1?"bilhete para 1":"bilhete para "+v)}u=C.e.a1(k,", ")
k=m.z
t=k.length===0?n:C.e.ga5(k)
k=m.y
if(k!=null)s=new A.W("Entrou \xe0s "+B.df6(k),!0)
else if(t!=null){k=new A.W("Chegou \xe0s "+B.df6(t.a),!0)
s=k}else{if(w&&m.f&&m.r!=="paid")k=D.bT_
else if(x)k=D.bS1
else k=m.f?D.bRA:D.bSD
s=k}r=s.a
q=n
p=s.b
q=p
o=r
k=A.y(C.H,j?D.aE5:A.x(A.a([A.h(""+A.av(l),n,n,n,n,D.c3i,n,n),C.aN,A.h(C.b9[A.ao(l)-1].toUpperCase(),n,n,n,n,F.te,n,n)],y.p),C.u,C.h,C.J),C.r,C.an,n,n,n,52,n,n,n,n,52)
x=y.p
w=A.a([A.h(m.b,n,n,n,n,C.a6,n,n)],x)
if(u.length!==0)w.push(new A.Q(M.CT,A.h(u,n,n,n,n,C.L,n,n),n))
return new A.Q(C.fC,A.K(A.a([k,C.dQ,A.a2(A.x(w,C.G,C.h,C.k),1),C.af,new B.ajk(o,q,n)],x),C.u,C.h,C.k,0,n),n)}}
B.abX.prototype={
P(){return new B.abY(new A.aa(Date.now(),0,!1),C.lF)}}
B.abY.prototype={
af(){var x=this
x.ar()
$.aA.b3$.push(x)
x.kl()
x.as=A.rq(C.hF,new B.bIq(x))},
m(){var x,w=this
$.aA.ie(w)
x=w.Q
if(x!=null)x.aJ(0)
x=w.as
if(x!=null)x.aJ(0)
w.a7()},
nk(d){var x
if(d===C.ex)this.kl()
else if(d===C.mU){x=this.Q
if(x!=null)x.aJ(0)}},
kl(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$kl=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=u.Q
if(s!=null)s.aJ(0)
x=3
return A.d(A.aW0(),$async$kl)
case 3:t=e
if(u.c==null){x=1
break}u.p(new B.bIo(u,t))
s=t==null?null:t.b
if(s==null)s=C.kF
u.Q=A.dh(s,u.gD3())
case 1:return A.l(v,w)}})
return A.m($async$kl,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gS().F($.bc(),y.D).b,n=q.w,m=n==null
if(m)x=p
else{x=n.c
x=x==null?p:C.f.B(x).length!==0}if(x===!0){x=n.c
x.toString
w=C.f.B(x)}else{x=o==null?p:o.b
w=x==null?"":x}x=q.y.cd(new A.aa(Date.now(),0,!1)).a
v=x<0?0:C.l.eF(C.j.aM(x,1000)/1000)
u=C.l.ah(C.j.aM(x,1000)/C.j.aM(q.z.a,1000),0,1)
t=C.l.ah(A.aS(d,C.dq,y.w).w.a.a-40,0,300)
x=w.length===0?"?":w
s=o==null?p:o.go
r=y.p
s=A.K(A.a([new A.cl(x,52,s,!1,!0,p),C.ah,A.a2(A.x(A.a([A.h(w,1,C.T,p,p,C.cd,p,p),D.chT],r),C.G,C.h,C.k),1)],r),C.u,C.h,C.k,0,p)
m=!m
if(m)x=A.br3(C.t,A.kI("/q/"+n.a),C.H_,C.H0,C.Z,"C\xf3digo QR da conta",t)
else x=q.x?A.Bu(0,t,0,t):A.bX(A.x(A.a([C.aEj,C.aD,D.cg1,new A.an(A.cT(C.tg,p,p,q.gD3(),p,p),p)],r),C.u,C.h,C.J),p,p)
x=A.a([s,C.bq,A.bX(A.aF(x,t,t),p,p)],r)
if(m)C.e.n(x,A.a([C.bU,A.y(C.bk,A.arT(C.H,A.y(p,p,C.r,C.uh,p,p,p,p,p,p,p,p,p),p,u),C.r,C.bg,p,p,p,4,p,p,p,p,p),C.M,A.K(A.a([A.a2(A.h("Novo c\xf3digo em "+v+" s",p,p,p,p,D.c6A,p,p),1),D.cq1],r),C.u,C.h,C.k,0,p)],r))
return A.x(x,C.E,C.h,C.k)}}
B.aTG.prototype={}
B.aU1.prototype={}
B.aU6.prototype={}
B.Vh.prototype={
P(){return new B.agZ(B.dw5(D.aqD,D.bsw),null,null)}}
B.agZ.prototype={
gKm(){var x,w=this,v=w.e
if(v===$){x=A.cF(null,O.N6,null,null,w)
w.e!==$&&A.b2()
w.e=x
v=x}return v},
af(){this.ar()
$.aA.b3$.push(this)},
bX(){var x,w,v=this
v.dJ()
x=v.c
x.toString
if(A.aS(x,null,y.w).w.ax)v.gKm().cZ(0)
else{x=v.gKm()
w=x.r
if(!(w!=null&&w.a!=null))x.aCs(0,!0)}},
nk(d){if(this.f)return
if(d===C.ex)this.d.jZ(0)
else if(d===C.mU)this.d.cZ(0)},
m(){var x=this
$.aA.ie(x)
x.gKm().m()
x.d.m()
x.aPA()},
DF(d){return this.b9_(d)},
b9_(d){var x=0,w=A.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$DF=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}s=d.a
r=s.length
q=0
for(;;){if(!(q<r)){t=null
break}t=s[q].z
if(t!=null&&t.length!==0)break;++q}if(t==null){x=1
break}p=B.dOv(t)
if(p==null){s=u.c.O(y.q).f
s.XS()
s.a3(D.bZS)
x=1
break}u.f=!0
s=u.d
x=3
return A.d(s.cZ(0),$async$DF)
case 3:r=u.c
if(r==null){x=1
break}o=p.a
n=p.b
m=o==="pay"?"/pagar/"+n:"/q/"+n
x=4
return A.d(A.ae(r).ad(m,null,y.X),$async$DF)
case 4:if(u.c==null){x=1
break}u.f=!1
r=u.a.e
if(r!=null)r.$0()
x=5
return A.d(s.jZ(0),$async$DF)
case 5:case 1:return A.l(v,w)}})
return A.m($async$DF,w)},
t(d){var x=this,w=null,v=x.a.c,u=v>=380?230:180,t=A.a5(16),s=x.d,r=y.p,q=A.bX(A.aF(new A.br(C.au,w,C.az,C.x,A.a([D.bQd,A.eZ(x.gKm(),new B.crq(x,u),w)],r),w),u,u),w,w),p=A.a5(999)
r=A.a([A.hV(t,A.aF(new A.br(C.au,w,C.dR,C.x,A.a([C.iQ,new B.a5i(s,x.gb8Z(),new B.crr(),w),q,A.cd(16,A.bX(A.y(w,D.cgm,C.r,w,w,new A.R(C.t,w,A.aV(C.bg,1),p,w,w,C.z),w,w,w,C.dN,w,w,w),w,w),w,w,0,0,w,w)],r),w),v,w),C.bi)],r)
if(x.a.d)r.push(new A.kf(s,new B.crs(x),w,w,y.n))
return A.x(r,C.E,C.h,C.k)}}
B.XH.prototype={
t(d){return D.aph}}
B.aFw.prototype={
aZ(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=$.aE(),m=A.bf()
m.r=C.t.gv(0)
m.b=C.bR
m.c=4
m.d=C.jq
x=e.a
w=e.b
n=n.r
v=y.v
u=new A.cO(n,C.aS,o,o,A.a([],v))
u.au(new A.fa(2,44))
u.au(new A.cW(2,16))
u.Ai(D.bJJ,D.yn)
u.au(new A.cW(44,2))
d.e1(u,m)
u=new A.cO(n,C.aS,o,o,A.a([],v))
t=x-44
u.au(new A.fa(t,2))
s=x-16
u.au(new A.cW(s,2))
r=x-2
u.Ai(new A.L(r,16),D.yn)
u.au(new A.cW(r,44))
d.e1(u,m)
u=new A.cO(n,C.aS,o,o,A.a([],v))
q=w-44
u.au(new A.fa(r,q))
p=w-16
u.au(new A.cW(r,p))
r=w-2
u.Ai(new A.L(s,r),D.yn)
u.au(new A.cW(t,r))
d.e1(u,m)
v=new A.cO(n,C.aS,o,o,A.a([],v))
v.au(new A.fa(44,r))
v.au(new A.cW(16,r))
v.Ai(new A.L(2,p),D.yn)
v.au(new A.cW(2,q))
d.e1(v,m)},
dV(d){return!1}}
B.aUa.prototype={}
B.akY.prototype={
m(){var x=this,w=x.bE$
if(w!=null)w.a2(0,x.gfY())
x.bE$=null
x.a7()},
bT(){this.cv()
this.cR()
this.fZ()}}
B.aqa.prototype={
I(){return"DetectionSpeed."+this.b}}
B.a5i.prototype={
P(){return new B.aK4()}}
B.aK4.prototype={
b7U(d,e){this.a.toString
return},
t(d){var x=this.d
x===$&&A.b()
return new A.kf(x,new B.cbd(this),null,null,y.n)},
Y0(){var x=0,w=A.n(y.H),v=this,u,t,s
var $async$Y0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:s=v.a
s.toString
u=v.d
u===$&&A.b()
t=u.ch
v.f=new A.hc(t,A.u(t).i("hc<1>")).Yd(s.d,!1,B.dO8())
x=2
return A.d(u.jZ(0),$async$Y0)
case 2:return A.l(null,w)}})
return A.m($async$Y0,w)},
MG(){var x=0,w=A.n(y.H),v=this,u
var $async$MG=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:v.a.toString
u=v.f
u=u==null?null:u.aJ(0)
x=2
return A.d(y.r.b(u)?u:A.e9(u,y.H),$async$MG)
case 2:v.f=null
u=v.d
u===$&&A.b()
x=3
return A.d(u.cZ(0),$async$MG)
case 3:v.a.toString
return A.l(null,w)}})
return A.m($async$MG,w)},
af(){var x,w=this
w.ar()
x=w.a.c
w.d!==$&&A.by()
w.d=x
w.Y0()},
m(){this.a7()
this.MG()},
nk(d){var x,w=this.d
w===$&&A.b()
x=w.a
if(x.d){x=x.c
x=(x==null?null:x.a)!==C.xT}else x=!1
if(!x)return
switch(d.a){case 0:case 3:case 4:return
case 1:w.jZ(0)
break
case 2:w.cZ(0)
break}}}
B.aU_.prototype={}
B.a5l.prototype={
biF(){var x=this
x.CW=$.Ia().gavA().Yd(new B.bj2(x),!1,new B.bj3(x))
x.cx=$.Ia().gaD1().li(new B.bj4(x))
x.cy=$.Ia().gaE6().li(new B.bj5(x))},
b8b(){var x=this,w=x.a
if(!w.d||!w.e||x.db)return!1
w=x.CW
if(w!=null)w.aJ(0)
w=x.cx
if(w!=null)w.aJ(0)
w=x.cy
if(w!=null)w.aJ(0)
x.cy=x.cx=x.CW=null
w=x.a
x.sv(0,w.brd(!1,w.r===C.jx?C.jx:C.abp))
return!0},
jZ(d){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$jZ=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.db)throw A.q(A.y_(C.xS,A.xZ(null,null,C.xS.geT(0))))
if(s.a.e){x=1
break}r=C.Br
q=new B.bCe(r,null,s.y,s.z,s.as,!1,!1,!1)
u=4
s.biF()
x=7
return A.d($.Ia().ls(0,q),$async$jZ)
case 7:p=f
if(!s.db)s.sv(0,s.a.brz(p.b,r,!0,!0,p.c,p.a))
u=2
x=6
break
case 4:u=3
l=t.pop()
m=A.a9(l)
if(m instanceof A.tD){o=m
if(!s.db)s.sv(0,s.a.brB(C.Br,o,!0,!1,C.aT,C.jx,1))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$jZ,w)},
cZ(d){var x=0,w=A.n(y.H),v=this
var $async$cZ=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:x=v.b8b()?2:3
break
case 2:x=4
return A.d($.Ia().cZ(0),$async$cZ)
case 4:case 3:return A.l(null,w)}})
return A.m($async$cZ,w)},
tL(){var x=0,w=A.n(y.H),v,u=this,t
var $async$tL=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=u.a
if(!t.d)A.ah(A.y_(C.a1o,A.xZ(null,null,C.a1o.geT(0))))
if(u.db)A.ah(A.y_(C.xS,A.xZ(null,null,C.xS.geT(0))))
if(!t.e){x=1
break}if(t.r===C.jx){x=1
break}x=3
return A.d($.Ia().tL(),$async$tL)
case 3:case 1:return A.l(v,w)}})
return A.m($async$tL,w)},
m(){var x=0,w=A.n(y.H),v,u=this
var $async$m=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:if(u.db){x=1
break}u.db=!0
u.ch.aV(0)
u.hb()
x=3
return A.d($.Ia().m(),$async$m)
case 3:case 1:return A.l(v,w)}})
return A.m($async$m,w)}}
B.y0.prototype={
Me(d,e,f,g,h,i,j,k){var x=this,w=d==null?x.a:d,v=e==null?x.b:e,u=g==null?x.d:g,t=h==null?x.e:h,s=i==null?x.f:i,r=j==null?x.r:j
return new B.y0(w,v,f,u,t,s,r,k==null?x.w:k)},
brd(d,e){var x=null
return this.Me(x,x,x,x,d,x,e,x)},
brz(d,e,f,g,h,i){return this.Me(d,e,null,f,g,h,i,null)},
brB(d,e,f,g,h,i,j){return this.Me(null,d,e,f,g,h,i,j)},
bqY(d){var x=null
return this.Me(x,x,x,x,x,x,x,d)},
bqT(d){var x=null
return this.Me(x,x,x,x,x,x,d,x)}}
B.az9.prototype={
t(d){var x=null,w=A.a([D.bKT],y.p)
w.push(A.h(C.ka.geT(0),x,x,x,x,C.aa4,x,x))
return A.jZ(A.bX(A.x(w,C.u,C.h,C.J),x,x),C.ao,!0)}}
B.bCe.prototype={
ZT(){var x,w,v=this,u=A.F(y.N,y.X)
u.j(0,"facing",v.a.c)
x=v.e
if(x.length!==0){w=A.a8(x).i("al<1,v>")
x=A.V(new A.al(x,new B.bCf(),w),w.i("b_.E"))
u.j(0,"formats",x)}u.j(0,"returnImage",!1)
u.j(0,"speed",v.c.c)
u.j(0,"timeout",v.d)
u.j(0,"torch",!1)
u.j(0,"useNewCameraSelector",!1)
return u}}
var z=a.updateTypes(["D<~>()","D<~>({announce:C})","D<~>(mF)","XH(N,tD,e?)","ch(N,y0,e?)","e(N,y0,e?)","~(M,c7)"])
B.cLV.prototype={
$1(d){return new K.FH(L.yi,d,this.a)},
$S:1381}
B.cLS.prototype={
$1(d){return this.a.$0()},
$S:145}
B.cLT.prototype={
$1(d){return this.a.$0()},
$S:145}
B.cLU.prototype={
$1(d){return this.a.$0()},
$S:145}
B.b5W.prototype={
$1(d){var x=d.b
return x==null?null:x.e},
$S:155}
B.cbF.prototype={
$0(){var x=this.a,w=x.w
if(w!=null)w.aJ(0)
x.w=A.dh(C.e9,new B.cbE(x))},
$S:0}
B.cbE.prototype={
$0(){return this.a.D4(!0)},
$S:0}
B.cbB.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=v&&x.e==null
if(!v)x.e=w},
$S:0}
B.cbD.prototype={
$1(d){var x=this.a
return x.p(new B.cbC(x,d))},
$S:12}
B.cbC.prototype={
$0(){return this.a.d=this.b===1},
$S:0}
B.chn.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.e=v&&x.d==null
if(!v)x.d=w},
$S:0}
B.cho.prototype={
$1(d){if(d===1)this.a.Qx()},
$S:12}
B.bWr.prototype={
$0(){return A.i3(this.a,!1)},
$S:0}
B.bIq.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new B.bIp())},
$S:58}
B.bIp.prototype={
$0(){},
$S:0}
B.bIo.prototype={
$0(){var x,w,v,u=this.a
u.x=!1
x=this.b
if(x!=null){u.w=x
w=Date.now()
x=x.b
v=x.a
u.y=new A.aa(w,0,!1).dB(v)
u.z=v>3e7?x:C.lF}},
$S:0}
B.crr.prototype={
$3(d,e,f){return D.clO},
$S:z+3}
B.crq.prototype={
$2(d,e){var x=null,w=this.a.gKm().x
w===$&&A.b()
return A.cd(x,A.y(x,x,C.r,C.uh,x,x,x,2,x,x,x,x,x),x,x,16,16,16+w*(this.b-34),x)},
$S:247}
B.crs.prototype={
$3(d,e,f){var x,w,v,u=null,t=e.r
if(t===C.jx)return C.a7
x=t===C.abq
t=x?C.dt:C.eA
w=A.a5(999)
v=x?"Ligada":"Desligada"
return new A.Q(D.as5,A.bl(u,!0,u,A.f9(!1,u,!0,A.y(u,A.K(A.a([D.aAk,A.y(u,A.h(v,u,u,u,u,A.aI(u,u,x?C.dv:C.cr,u,u,u,u,u,u,u,u,12,u,u,C.F,u,u,!0,u,u,u,u,u,u,u,u),u,u),C.r,u,u,new A.R(t,u,u,w,u,u,C.z),u,u,u,C.dN,u,u,u)],y.p),C.u,C.h,C.k,0,u),C.r,u,H.kv,E.KF,u,u,u,u,u,u,u),u,!0,u,u,u,u,u,u,u,u,this.a.d.gbCW(),u,u,u,u,u,u,u),!1,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,"Lanterna",u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,C.a5,u),u)},
$S:z+4}
B.cbd.prototype={
$3(d,e,f){var x,w,v
if(!e.d){this.a.a.toString
return D.api}x=e.c
if(x!=null){w=new B.az9(null)
v=this.a.a.f.$3(d,x,f)
return v==null?w:v}return A.jM(new B.cbc(this.a,e))},
$S:z+5}
B.cbc.prototype={
$2(d,e){var x,w,v=this.a,u=this.b
v.b7U(u,e)
v.a.toString
x=u.f
v=A.ak(1/0,e.a,e.b)
u=A.ak(1/0,e.c,e.d)
w=A.rY(A.Gt(A.E3(C.H,A.aF($.Ia().avF(),x.b,x.a),C.r,C.bo),new A.ag(v,u)),C.x,null)
return w},
$S:113}
B.bj2.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0||d==null)return
x.C(0,d)},
$S:1382}
B.bj3.prototype={
$1(d){var x=this.a.ch
if((x.c&4)!==0)return
x.xd(d)},
$S:72}
B.bj4.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqT(d))},
$S:1383}
B.bj5.prototype={
$1(d){var x=this.a
if(x.db)return
x.sv(0,x.a.bqY(d))},
$S:111}
B.bCf.prototype={
$1(d){return d.c},
$S:1384};(function aliases(){var x=B.akY.prototype
x.aPA=x.m})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_0u,v=a._instance_1u,u=a._static_2
x(B.afu.prototype,"gD3",0,0,null,["$1$announce","$0"],["D4","kl"],1,0,0)
w(B.ag7.prototype,"gD3","kl",0)
w(B.abY.prototype,"gD3","kl",0)
v(B.agZ.prototype,"gb8Z","DF",2)
u(B,"dO8","dw8",6)
var t
w(t=B.a5l.prototype,"gbCW","tL",0)
w(t,"geG","m",0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.M,[B.awd,B.Uh,B.y0,B.bCe])
v(A.bw,[B.cLV,B.cLS,B.cLT,B.cLU,B.b5W,B.cbD,B.cho,B.bIq,B.crr,B.crs,B.cbd,B.bj2,B.bj3,B.bj4,B.bj5,B.bCf])
u(B.JB,A.eQ)
v(A.H,[B.aft,B.ag6,B.Vh,B.a5i])
v(A.a_,[B.aU1,B.aU6,B.aUa,B.aU_])
u(B.afu,B.aU1)
v(A.bQ,[B.cbF,B.cbE,B.cbB,B.cbC,B.chn,B.bWr,B.bIp,B.bIo])
u(B.ag7,B.aU6)
v(A.G,[B.adM,B.aeF,B.ahW,B.ajC,B.ajk,B.aH6,B.XH,B.az9])
u(B.abX,A.dH)
u(B.aTG,A.dC)
u(B.abY,B.aTG)
u(B.akY,B.aUa)
u(B.agZ,B.akY)
v(A.cJ,[B.crq,B.cbc])
u(B.aFw,A.t4)
u(B.aqa,A.fm)
u(B.aK4,B.aU_)
u(B.a5l,A.d0)
x(B.aTG,A.ep)
x(B.aU1,A.ep)
x(B.aU6,A.ep)
x(B.aUa,A.ep)
w(B.akY,A.i0)
x(B.aU_,A.ep)})()
A.bE(b.typeUniverse,JSON.parse('{"aft":{"H":[],"e":[],"f":[]},"ag6":{"H":[],"e":[],"f":[]},"abX":{"H":[],"e":[],"f":[]},"JB":{"H":[],"e":[],"f":[]},"afu":{"a_":["aft"],"ep":[]},"ag7":{"a_":["ag6"],"ep":[]},"adM":{"G":[],"e":[],"f":[]},"aeF":{"G":[],"e":[],"f":[]},"ahW":{"G":[],"e":[],"f":[]},"ajC":{"G":[],"e":[],"f":[]},"ajk":{"G":[],"e":[],"f":[]},"aH6":{"G":[],"e":[],"f":[]},"abY":{"a_":["abX"],"ep":[]},"Vh":{"H":[],"e":[],"f":[]},"XH":{"G":[],"e":[],"f":[]},"agZ":{"a_":["Vh"],"ep":[]},"aFw":{"aX":[]},"a5i":{"H":[],"e":[],"f":[]},"aK4":{"a_":["a5i"],"ep":[]},"a5l":{"d0":["y0"],"aX":[]},"az9":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{D:x("cH"),r:x("D<~>"),k:x("r<kN>"),x:x("r<ja>"),G:x("r<Uh>"),v:x("r<fY>"),S:x("r<+at,partner(aa,c)>"),I:x("r<+arrived,event,number,people(v,c,c?,v?)>"),s:x("r<c>"),p:x("r<e>"),j:x("t<@>"),f:x("a4<@,@>"),w:x("dU"),Y:x("Uh"),N:x("c"),n:x("kf<y0>"),J:x("lr<mF>"),q:x("dj"),z:x("@"),t:x("t<Uh>?"),g:x("t<@>?"),X:x("M?"),u:x("awd?"),E:x("ud?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ae_=new A.rO("Hoje",22,null)
D.ae1=new A.rO("D\xe1 entrada em",22,null)
D.c5H=new A.P(!0,C.t,null,null,null,null,14,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbL=new A.E("Sem acesso \xe0 c\xe2mara. D\xe1 permiss\xe3o \xe0 \xc0 Nossa! nas defini\xe7\xf5es do telem\xf3vel.",null,D.c5H,C.a3,null,null,null,null,null,null)
D.bLb=new A.Q(C.ic,D.cbL,null)
D.ajz=new A.eU(C.H,null,null,D.bLb,null)
D.aph=new A.nC(C.cr,!0,D.ajz,null)
D.api=new A.nC(C.ao,!0,null,null)
D.aqD=new B.aqa(0,0,"noDuplicates")
D.aqE=new B.aqa(1,1,"normal")
D.uR=new A.k1(0.5,0.5,null,null,C.bg,null)
D.as5=new A.a1(0,14,0,0)
D.chf=new A.E("Lanterna",null,C.bY,null,null,null,null,null,null,null)
D.aAk=new A.bH(1,C.ap,D.chf,null)
D.aE5=new A.b0(C.k3,22,C.y,null,null,null)
D.cnr=new B.aeF("Aponta a c\xe2mara para o QR que o parceiro te mostra.",null)
D.bQQ=new B.Vh(420,!0,null,null)
D.bfJ=x([D.cnr,C.S,D.bQQ],y.p)
D.bsw=x([C.tO],y.k)
D.aIO=new A.ja("O meu QR",0)
D.Q7=new A.ja("Scannear",0)
D.bxw=x([D.aIO,D.Q7],y.x)
D.aIM=new A.ja("Cobrar",0)
D.by5=x([D.Q7,D.aIM],y.x)
D.cqI=x([],y.k)
D.bzt=x([],y.G)
D.bJJ=new A.L(16,2)
D.aCU=new A.b3(57911,"MaterialIcons",null,!1)
D.aDj=new A.b0(D.aCU,null,C.t,null,null,null)
D.bKT=new A.Q(C.Nf,D.aDj,null)
D.cdS=new A.E("Ainda n\xe3o tens eventos. Quando entrares num, aparece aqui.",null,C.bY,null,null,null,null,null,null,null)
D.bL5=new A.Q(C.q7,D.cdS,null)
D.ci8=new A.E("Sem marca\xe7\xf5es para hoje.",null,C.bY,null,null,null,null,null,null,null)
D.bLy=new A.Q(C.fC,D.ci8,null)
D.cbT=new A.E("Entrada",null,C.hv,null,null,null,null,null,null,null)
D.bLH=new A.Q(E.NH,D.cbT,null)
D.cmr=new B.aFw(null)
D.aqd=new A.t3(D.cmr,null,C.aT,null,null)
D.bQd=new A.eN(0,0,0,0,null,null,D.aqd,null)
D.yn=new A.b8(14,14)
D.bRA=new A.W("Bilhete",!1)
D.bS1=new A.W("Organizas",!1)
D.bSD=new A.W("Por entrar",!1)
D.bT_=new A.W("Sem bilhete pago",!1)
D.ca1=new A.E("Este QR n\xe3o \xe9 da \xc0 Nossa!",null,null,null,null,null,null,null,null,null)
D.bZS=new A.bK(D.ca1,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null)
D.c3i=new A.P(!0,C.y,null,null,null,null,20,C.F,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c6A=new A.P(!0,C.Y,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.hM,null,null)
D.c93=new A.E("Sem liga\xe7\xe3o. Puxa para baixo para tentar outra vez.",null,C.bY,C.a3,null,null,null,null,null,null)
D.cg1=new A.E("Sem liga\xe7\xe3o",null,C.L,null,null,null,null,null,null,null)
D.cgm=new A.E("\xc0 procura de um QR\u2026",null,C.iA,null,null,null,null,null,null,null)
D.chT=new A.E("Um QR para todos os eventos",null,C.L,null,null,null,null,null,null,null)
D.clF=new B.abX(null)
D.clO=new B.XH(null)
D.cns=new B.aeF("L\xea o QR de um cliente para ver a marca\xe7\xe3o e registar a chegada.",null)
D.cox=new B.aft(null)
D.coM=new B.ag6(null)
D.cq1=new B.ajk("S\xf3 funciona na tua conta",!1,null)})()};
(a=>{a["VewlFBvS4QaXFN2scIVlV4KyzHk="]=a.current})($__dart_deferred_initializers__);