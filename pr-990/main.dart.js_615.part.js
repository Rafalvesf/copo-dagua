((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,F,G,H,I,K,L,C={
de4(d){return B.bY[A.d5(d)-1]+" "+A.as(d)+" "+B.aJ[A.ah(d)-1]},
dei(d){return B.f.aF(B.l.j(A.f1(d)),2,"0")+":"+B.f.aF(B.l.j(A.eX(d)),2,"0")},
dIi(d,e){return new C.L8(e,d,null)},
Jo:function Jo(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cYX:function cYX(){},
L8:function L8(d,e,f){this.e=d
this.f=e
this.a=f},
bdE:function bdE(d){this.a=d},
bdF:function bdF(d){this.a=d},
bdH:function bdH(){},
bdG:function bdG(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.z=n
_.Q=o},
bdy:function bdy(){},
bdz:function bdz(d,e){this.a=d
this.b=e},
bdA:function bdA(d,e){this.a=d
this.b=e},
bdB:function bdB(d,e){this.a=d
this.b=e},
bdC:function bdC(d,e){this.a=d
this.b=e},
bdD:function bdD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bdx:function bdx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
YD:function YD(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bPB:function bPB(d){this.a=d},
bPC:function bPC(d){this.a=d},
Dp:function Dp(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ZE:function ZE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},D,E
J=c[1]
A=c[0]
B=c[2]
F=c[247]
G=c[197]
H=c[347]
I=c[130]
K=c[346]
L=c[257]
C=a.updateHolder(c[60],C)
D=c[345]
E=c[227]
C.Jo.prototype={
gadE(){var x=this.f
return x!=null&&new A.a8(Date.now(),0,!1).fN(x)}}
C.L8.prototype={
b3(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=e.E($.to().$1(k.e),y.x)
i=i.gu(i)
if(i==null)i=B.kq
x=A.dy(J.dl(i,new C.bdE(k)))
i=k.f
w=e.E($.dhC().$1(i),y.w)
v=w.gu(w)
w=x==null
if(w)u=j
else{t=e.E($.qZ().$1(x.b),y.D)
u=t.gu(t)}t=e.E($.kx(),y.m)
t=t.gu(t)
if(t==null)t=B.kp
s=A.dy(J.dl(t,new C.bdF(k)))
i=e.E($.dhB().$1(i),y.t)
r=i.gu(i)
if(r==null)r=E.yt
q=s==null?j:A.fD(B.e.gI(s.b.split(" ")))
if(w)p=j
else{i=x.r
p=i==null?j:i.c1()}i=p==null
if(!i)o=A.f1(p)!==0||A.eX(p)!==0
else o=!1
if(i)n=""
else{i=C.de4(p)
n=i+(o?" "+C.dei(p):"")}i=v==null?j:v.b
m=(i==null?0:i)>0
l=A.a([E.a8w,D.bV_,new A.Q("Pago",m),new A.Q("Confirmado",m)],y.L)
i=u==null?j:B.e.gI(u.e.split(", "))
return A.cu(j,B.bu,A.aag(new C.bdG(k,u,x,n,s,q,m,v,l,r,new A.a2(A.a([i==null?"":i],y.s),new C.bdH(),y.U).a_(0,", "),e),j),!0,j)},
E7(d,e,f){return this.aXU(d,e,f)},
aXU(d,e,a0){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$E7=A.i(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:if(!a0.gadE()){p=a0.e
o=p!=null&&new A.a8(Date.now(),0,!1).ep(p)}else o=!1
if(o)n=0
else{p=a0.gadE()?1:0.2
n=(a0.b-a0.c)*p}m=a0.b
x=3
return A.d(A.bx(null,new C.bdx(a0,n,o?m:B.j.a5(m-a0.c-n,0,1/0),o),!1,d,!0,!1,null,y.y),$async$E7)
case 3:if(a2!==!0||d.e==null){x=1
break}r=d.T(y.q).f
q=A.aa(d)
u=5
p=$.M()
l=p.b
l===$&&A.b()
k=s.f
j=y.N
i=y.z
x=8
return A.d(l.az("cancel_my_share",A.U(["p_booking_id",k],j,i),i),$async$E7)
case 8:u=10
p=p.b.ax
p===$&&A.b()
x=13
return A.d(p.eY("refund-cancelled-booking",A.U(["booking_id",k,"share",!0],j,y.K)),$async$E7)
case 13:u=5
x=12
break
case 10:u=9
g=t.pop()
x=12
break
case 9:x=5
break
case 12:e.a9($.to().$1(s.e))
e.a9($.dhC().$1(k))
r.a2(D.c4_)
q.b9()
u=2
x=7
break
case 5:u=4
f=t.pop()
r.a2(D.c3O)
x=7
break
case 4:x=2
break
case 7:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$E7,w)}}
C.YD.prototype={
t(d){var x,w=this,v=null,u=w.e,t=A.f("Recebes "+A.ar(u,!0)+" de volta. Os outros v\xe3o na mesma.",v,v,v,v,v,B.G,v,v),s=A.V(6),r=y.p,q=A.a([new C.Dp("Pago",A.ar(w.c,!0),!1,v)],r),p=!w.f
if(p){x=u<=0?"Para o restaurante (a menos de 24 h)":"Para o restaurante (20 %)"
q.push(new C.Dp(x,A.ar(w.d,!0),!1,v))}if(p)q.push(D.cwC)
q.push(new C.Dp("Recebes de volta",A.ar(u,!0),!0,v))
return new A.H(F.l8,A.u(A.a([D.chx,B.an,t,B.Y,A.t(v,A.u(q,B.r,v,B.h,B.i),B.m,v,v,new A.J(B.ab,v,v,s,v,v,B.y),v,v,v,L.w_,v,v,v),B.bd,A.y(A.a([A.S(new A.ao(A.fp(K.Kf,new C.bPB(d),A.fj(v,v,v,v,v,v,v,v,v,v,v,B.cC,v,v,v,v,v,v,v,v)),v),1),B.af,A.S(new A.ao(A.bF(B.dh,new C.bPC(d),A.c9(B.f2,v,v,v,B.cC,v,v,v,v,v)),v),1)],r),B.r,v,B.h,B.i,0,v)],r),B.B,v,B.h,B.I),v)}}
C.Dp.prototype={
t(d){var x=null,w=this.e?x:B.dj
return A.t(x,A.y(A.a([A.S(A.f(this.c,x,x,x,x,x,B.G,x,x),1),A.f(this.d,x,x,x,x,x,B.bn,x,x)],y.p),B.r,x,B.h,B.i,0,x),B.m,x,B.nT,new A.J(x,x,w,x,x,x,B.y),x,x,x,x,x,x,x)}}
C.ZE.prototype={
t(d){var x=null,w=y.p
return A.ap(A.t(x,A.y(A.a([A.S(A.u(A.a([A.f(this.c,x,x,x,x,x,B.Q,x,x),A.f(this.d,x,x,x,x,x,B.G,x,x)],w),B.A,x,B.h,B.I),1),B.oY],w),B.r,x,B.h,B.i,0,x),B.m,x,B.co,B.d0,x,x,x,x,x,x,x),this.e,x)}}
var z=a.updateTypes(["F<Jo?>(ak,c)","YD(L)"])
C.cYX.prototype={
$2(d,e){return this.aJj(d,e)},
aJj(d,e){var x=0,w=A.m(y.J),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$$2=A.i(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
p=$.M().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.az("my_booking_share",A.U(["p_booking_id",e],y.N,o),o),$async$$2)
case 7:s=g
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.C)
o=y.g.a(J.h(s,"lines"))
p=J.ba(o==null?B.al:o,p)
o=A.v(p)
p=new A.ab(p,p.gA(p),o.i("ab<X.E>"))
o=o.i("X.E")
while(p.q()){n=p.d
q=n==null?o.a(n):n
n=A.x(J.h(q,"label"))
if(n==null)n="Menu"
m=A.az(J.h(q,"amount"))
if(m==null)m=null
if(m==null)m=0
J.b4(r,new A.Q(n,m))}p=A.az(J.h(s,"paid"))
if(p==null)p=null
if(p==null)p=0
o=A.az(J.h(s,"service_fee"))
if(o==null)o=null
if(o==null)o=0
n=A.x(J.h(s,"paid_at"))
n=A.co(n==null?"":n)
n=n==null?null:n.c1()
m=A.x(J.h(s,"full_refund_until"))
m=A.co(m==null?"":m)
m=m==null?null:m.c1()
l=A.x(J.h(s,"no_refund_from"))
l=A.co(l==null?"":l)
l=l==null?null:l.c1()
k=J.p(J.h(s,"can_cancel"),!0)
v=new C.Jo(r,p,o,n,m,l,k)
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
return A.l($async$$2,w)},
$S:z+0}
C.bdE.prototype={
$1(d){return d.a===this.a.f},
$S:81}
C.bdF.prototype={
$1(d){return d.a===this.a.e},
$S:121}
C.bdH.prototype={
$1(d){return d.length!==0},
$S:7}
C.bdG.prototype={
$2(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=A.aE(a6,B.aI,y.l).w,a3=A.V(6),a4=A.V(6),a5=a0.b
a3=A.t(a1,A.eN(a4,a5==null?B.vE:new G.uk(a5,16,a1)),B.m,a1,a1,new A.J(a1,a1,a1,a3,B.dV,a1,B.y),a1,52,a1,a1,a1,a1,52)
a4=a0.c
a5=a4==null
x=a5?a1:a4.c
x=A.f(A.fD(x==null?"":x),a1,1,B.M,a1,a1,B.Q,a1,a1)
w=y.s
v=A.a([a0.d],w)
u=a5?a1:a4.ax
if((u==null?1:u)>1){u=a4.ax
u.toString
v.push("vais com mais "+(u-1))}u=y.p
v=A.y(A.a([a3,B.a0,A.S(A.u(A.a([x,A.f(new A.a2(v,new C.bdy(),y.U).a_(0,", "),a1,a1,a1,a1,a1,B.G,a1,a1)],u),B.A,a1,B.h,B.i),1)],u),B.r,a1,B.h,B.i,0,a1)
x=A.a([],w)
a3=a0.e
t=a3!=null
if(t)x.push(A.fD(a3.gcq()))
a3=a0.f
s=a3==null
r=!s
if(r)x.push("da "+a3)
x=A.q1("A tua reserva",B.e.a_(x,", "))
q=a0.r
p=q?B.cu:B.l0
o=A.V(4)
n=q?"Paga":"Por pagar"
p=A.a([A.t(a1,A.f(n,a1,a1,a1,a1,a1,A.aF(a1,a1,q?B.dN:B.i5,a1,a1,a1,a1,a1,a1,a1,a1,12,a1,a1,B.C,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1),B.m,a1,a1,new A.J(p,a1,a1,o,a1,a1,B.y),a1,a1,a1,B.lb,a1,a1,a1)],u)
q=a0.w
o=q==null
if((o?a1:q.d)!=null){n=q.d
n.toString
B.e.n(p,A.a([B.a7,A.f("Pagaste a "+A.as(n)+" "+B.aJ[A.ah(n)-1],a1,a1,a1,a1,a1,B.G,a1,a1)],u))}p=A.y(p,B.r,a1,B.h,B.i,0,a1)
n=A.a([],u)
for(m=A.ch(a0.x,0,y.I),l=J.a9(m.a),k=m.b,m=new A.aN(l,k,A.v(m).i("aN<1>"));m.q();){j=m.c
j=j>=0?new A.Q(k+j,l.gB(l)):A.ad(A.bk())
i=j.b
h=i.b
g=A.a([],u)
if(j.a>0)g.push(B.b1)
j=h?B.P:B.bO
f=new A.aY(2,2)
f=A.t(a1,a1,B.m,a1,a1,new A.J(j,a1,a1,new A.cb(f,f,f,f),a1,a1,B.y),a1,4,a1,a1,a1,a1,a1)
j=h?B.dN:B.a_
g.push(new A.b3(1,B.ad,A.u(A.a([f,B.av,A.f(i.a,a1,a1,a1,a1,a1,new A.N(!0,j,a1,a1,a1,a1,11,B.C,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1)],u),B.A,a1,B.h,B.i),a1))
B.e.n(n,g)}x=A.a([B.dr,v,x,B.aB,p,B.R,A.y(n,B.r,a1,B.h,B.i,0,a1),new A.H(E.ms,A.f("A tua parte".toUpperCase(),a1,a1,a1,a1,a1,B.aA,a1,a1),a1)],u)
v=o?a1:q.a
if(v==null)v=D.bCO
p=v.length
e=0
for(;e<v.length;v.length===p||(0,A.G)(v),++e){n=v[e]
x.push(new C.Dp(n.a,A.ar(n.b,!0),!1,a1))}v=o?a1:q.b
x.push(new C.Dp("Pagaste",A.ar(v==null?0:v,!0),!0,a1))
v=o?a1:q.c
if((v==null?0:v)>0)x.push(new A.iG("Inclui "+A.ar(q.c,!0)+" de taxa de servi\xe7o.",8,a1))
for(v=a0.y,p=J.bP(v),n=p.gW(v);n.q();){d=n.gB(n)
B.e.n(x,A.a([B.R,new A.fZ("Ver o comprovativo"+(p.gA(v)>1?", "+I.dfv(d.a[3]).toLowerCase():""),new C.bdz(a6,d),!0,a1)],u))}x.push(new A.H(E.ms,A.f("Mais".toUpperCase(),a1,a1,a1,a1,a1,B.aA,a1,a1),a1))
if(!a5){a5=a4.w
a5=a5==null?"Ver o menu":"Trocas at\xe9 "+C.de4(a5.c1())+" "+C.dei(a5.c1())
x.push(new C.ZE("O teu menu",a5,new C.bdA(a0.a,a6),a1))}if(t)x.push(new C.ZE("Mensagem","Falar com "+(s?"os anfitri\xf5es":a3),new C.bdB(a0.a,a6),a1))
a5=a0.z
if(a5.length!==0)x.push(new C.ZE("Como chegar",a5,new C.bdC(a4,a5),a1))
a4=o?a1:q.r
if(a4===!0){a4=A.fp(D.chX,new C.bdD(a0.a,a6,a0.Q,q),A.fj(a1,a1,a1,a1,a1,a1,a1,a1,a1,B.f2,a1,B.q0,a1,a1,B.am,H.uT,a1,a1,B.jQ,a1))
a5=A.a([],w)
if(q.gadE())a5.push("A menos de 24 h do jantar j\xe1 n\xe3o h\xe1 reembolso.")
else{w=A.a([],w)
v=q.e
if(v!=null&&new A.a8(Date.now(),0,!1).ep(v))w.push("Tudo de volta at\xe9 "+C.de4(v)+" "+C.dei(v)+" (48 h depois de pagar).")
w.push("Depois, 20 % ficam para o restaurante; a menos de 24 h do jantar j\xe1 n\xe3o h\xe1 reembolso.")
B.e.n(a5,w)}if(r)a5.push("A "+a3+" e os outros v\xe3o na mesma.")
else a5.push("Os outros v\xe3o na mesma.")
B.e.n(x,A.a([B.cj,new A.ao(a4,a1),B.O,A.f(B.e.a_(a5," "),a1,a1,a1,a1,a1,B.G,B.a4,a1)],u))}return A.d3(x,a7,new A.Y(20,a2.r.b+12,20,60),a1,!1,!1)},
$S:147}
C.bdy.prototype={
$1(d){return d.length!==0},
$S:7}
C.bdz.prototype={
$0(){var x=this.b.a[1]
return A.aa(this.a).ae("/comprovativo/"+x,null,y.X)},
$S:0}
C.bdA.prototype={
$0(){return A.aa(this.b).ae("/guest-home/"+this.a.e,null,y.X)},
$S:0}
C.bdB.prototype={
$0(){return A.aa(this.b).ae("/guest-home/"+this.a.e,null,y.X)},
$S:0}
C.bdC.prototype={
$0(){var x=this.a
x=x==null?null:x.c
return A.ml(A.dS("https://www.google.com/maps/search/?api=1&query="+A.jm(2,(x==null?"":x)+" "+this.b,B.bc,!1),0,null),B.hc,null)},
$S:0}
C.bdD.prototype={
$0(){var x=this,w=x.d
w.toString
return x.a.E7(x.b,x.c,w)},
$S:0}
C.bdx.prototype={
$1(d){var x=this
return new C.YD(x.a.b,x.b,x.c,x.d,null)},
$S:z+1}
C.bPB.prototype={
$0(){return A.ag(this.a,!1).ad(!1)},
$S:0}
C.bPC.prototype={
$0(){return A.ag(this.a,!1).ad(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Jo,A.R)
w(A.cf,[C.cYX,C.bdG])
x(C.L8,A.eq)
w(A.bo,[C.bdE,C.bdF,C.bdH,C.bdy,C.bdx])
w(A.bN,[C.bdz,C.bdA,C.bdB,C.bdC,C.bdD,C.bPB,C.bPC])
w(A.C,[C.YD,C.Dp,C.ZE])})()
A.bp(b.typeUniverse,JSON.parse('{"YD":{"C":[],"e":[]},"L8":{"I":[],"e":[]},"Dp":{"C":[],"e":[]},"ZE":{"C":[],"e":[]}}'))
var y=(function rtii(){var x=A.A
return{x:x("aq<r<ov>>"),m:x("aq<r<h5>>"),t:x("aq<r<+amount,id,paidAt,type(T,c,a8?,c)>>"),w:x("aq<Jo?>"),D:x("aq<dv?>"),L:x("o<+(c,B)>"),C:x("o<+(c,T)>"),s:x("o<c>"),p:x("o<e>"),f:x("a4<@,@>"),l:x("dr"),K:x("R"),I:x("+(c,B)"),N:x("c"),U:x("a2<c>"),q:x("de"),y:x("B"),z:x("@"),J:x("Jo?"),g:x("r<@>?"),X:x("R?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bCO=x([],y.C)
D.bV_=new A.Q("Aceite",!0)
D.coU=new A.z("N\xe3o foi poss\xedvel cancelar. Tenta outra vez ou fala com a equipa.",null,null,null,null,null,null,null,null,null)
D.c3O=new A.bK(D.coU,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.x,null)
D.ckH=new A.z("Cancelaste a tua parte.",null,null,null,null,null,null,null,null,null)
D.c4_=new A.bK(D.ckH,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.x,null)
D.chx=new A.z("Cancelar a tua parte?",null,B.aP,null,null,null,null,null,null,null)
D.chX=new A.z("Cancelar a minha parte",null,null,null,null,null,null,null,null,null)
D.cwC=new C.Dp("Taxa de servi\xe7o","N\xe3o volta",!1,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eed","dhC",()=>B.bh.ek(0,new C.cYX(),y.J,y.N))})()};
(a=>{a["uhSbE5oUyigjMFeGeqiIAmPEKAc="]=a.current})($__dart_deferred_initializers__);