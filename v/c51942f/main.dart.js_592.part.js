((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,F,G,H,I,K,L,C={
dhI(d){return B.bZ[A.de(d)-1]+" "+A.at(d)+" "+B.aI[A.aj(d)-1]},
dhY(d){return B.f.aP(B.l.k(A.fh(d)),2,"0")+":"+B.f.aP(B.l.k(A.f9(d)),2,"0")},
dNh(d,e){return new C.LX(e,d,null)},
K8:function K8(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
d1o:function d1o(){},
LX:function LX(d,e,f){this.e=d
this.f=e
this.a=f},
bgQ:function bgQ(d){this.a=d},
bgR:function bgR(d){this.a=d},
bgT:function bgT(){},
bgS:function bgS(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
bgK:function bgK(){},
bgL:function bgL(d,e){this.a=d
this.b=e},
bgM:function bgM(d,e){this.a=d
this.b=e},
bgN:function bgN(d,e){this.a=d
this.b=e},
bgO:function bgO(d,e){this.a=d
this.b=e},
bgP:function bgP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bgJ:function bgJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ZV:function ZV(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bVf:function bVf(d){this.a=d},
bVg:function bVg(d){this.a=d},
DP:function DP(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
a_W:function a_W(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},D,E
J=c[1]
A=c[0]
B=c[2]
F=c[205]
G=c[241]
H=c[341]
I=c[125]
K=c[251]
L=c[340]
C=a.updateHolder(c[58],C)
D=c[339]
E=c[221]
C.K8.prototype={}
C.LX.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=e.E($.vI().$1(k.e),y.x)
i=i.gu(i)
if(i==null)i=B.lB
x=A.e3(J.dp(i,new C.bgQ(k)))
i=k.f
w=e.E($.dll().$1(i),y.w)
v=w.gu(w)
w=x==null
if(w)u=j
else{t=e.E($.rd().$1(x.b),y.D)
u=t.gu(t)}t=e.E($.kJ(),y.m)
t=t.gu(t)
if(t==null)t=B.kq
s=A.e3(J.dp(t,new C.bgR(k)))
i=e.E($.dlk().$1(i),y.t)
r=i.gu(i)
if(r==null)r=E.yz
q=s==null?j:A.fP(B.e.gI(s.b.split(" ")))
if(w)p=j
else{i=x.r
p=i==null?j:i.ci()}i=p==null
if(!i)o=A.fh(p)!==0||A.f9(p)!==0
else o=!1
if(i)n=""
else{i=C.dhI(p)
n=i+(o?" "+C.dhY(p):"")}i=v==null?j:v.b
m=(i==null?0:i)>0
l=A.a([E.a8M,D.bVe,new A.S("Pago",m),new A.S("Confirmado",m)],y.L)
i=u==null?j:B.e.gI(u.e.split(", "))
return A.cu(j,B.br,A.abC(new C.bgS(k,u,x,n,s,q,m,v,l,r,new A.a3(A.a([i==null?"":i],y.s),new C.bgT(),y.U).Z(0,", "),e),j),!0,j)},
EC(d,e,f){return this.aZw(d,e,f)},
aZw(d,e,a0){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$EC=A.j(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:k=a0.e
j=k!=null&&new A.a9(Date.now(),0,!1).eO(k)
i=j?0:(a0.b-a0.c)*0.2
h=a0.b
x=3
return A.d(A.bH(null,new C.bgJ(a0,i,j?h:B.j.aa(h-a0.c-i,0,1/0),j),!1,d,!0,!1,null,y.y),$async$EC)
case 3:if(a2!==!0||d.e==null){x=1
break}r=d.S(y.q).f
q=A.ac(d)
u=5
k=$.Q()
p=k.b
p===$&&A.b()
o=s.f
n=y.N
m=y.z
x=8
return A.d(p.aF("cancel_my_share",A.T(["p_booking_id",o],n,m),m),$async$EC)
case 8:u=10
k=k.b.ax
k===$&&A.b()
x=13
return A.d(k.f5("refund-cancelled-booking",A.T(["booking_id",o,"share",!0],n,y.K)),$async$EC)
case 13:u=5
x=12
break
case 10:u=9
g=t.pop()
x=12
break
case 9:x=5
break
case 12:e.ac($.vI().$1(s.e))
e.ac($.dll().$1(o))
r.a2(D.c4c)
q.bk()
u=2
x=7
break
case 5:u=4
f=t.pop()
r.a2(D.c40)
x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$EC,w)}}
C.ZV.prototype={
t(d){var x=this,w=null,v=x.e,u=A.f("Recebes "+A.ay(v,!0)+" de volta. Os outros v\xe3o na mesma.",w,w,w,w,B.J,w,w),t=A.Y(6),s=y.p,r=A.a([new C.DP("Pago",A.ay(x.c,!0),!1,w)],s),q=!x.f
if(q)r.push(new C.DP("Para o restaurante (20 %)",A.ay(x.d,!0),!1,w))
if(q)r.push(D.cwi)
r.push(new C.DP("Recebes de volta",A.ay(v,!0),!0,w))
return new A.M(G.lc,A.x(A.a([D.chz,B.ay,u,B.a1,A.v(w,A.x(r,B.t,B.h,B.i),B.m,w,w,new A.N(B.ab,w,w,t,w,w,B.y),w,w,w,K.w4,w,w,w),B.bb,A.B(A.a([A.U(new A.aq(A.fL(L.ade,new C.bVf(d),A.fC(w,w,w,w,w,w,w,w,w,w,w,B.cB,w,w,w,w,w,w,w,w)),w),1),B.ag,A.U(new A.aq(A.bE(B.d1,new C.bVg(d),A.c8(B.h3,w,w,w,B.cB,w,w,w,w,w)),w),1)],s),B.t,B.h,B.i,0,w)],s),B.C,B.h,B.I),w)}}
C.DP.prototype={
t(d){var x=null,w=this.e?x:B.dk
return A.v(x,A.B(A.a([A.U(A.f(this.c,x,x,x,x,B.J,x,x),1),A.f(this.d,x,x,x,x,B.bs,x,x)],y.p),B.t,B.h,B.i,0,x),B.m,x,B.nU,new A.N(x,x,w,x,x,x,B.y),x,x,x,x,x,x,x)}}
C.a_W.prototype={
t(d){var x=null,w=y.p
return A.aw(A.v(x,A.B(A.a([A.U(A.x(A.a([A.f(this.c,x,x,x,x,B.S,x,x),A.f(this.d,x,x,x,x,B.J,x,x)],w),B.A,B.h,B.I),1),B.rF],w),B.t,B.h,B.i,0,x),B.m,x,B.cr,B.d5,x,x,x,x,x,x,x),this.e,x)}}
var z=a.updateTypes(["E<K8?>(al,c)","ZV(L)"])
C.d1o.prototype={
$2(d,e){return this.aKP(d,e)},
aKP(d,e){var x=0,w=A.n(y.J),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$$2=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&A.b()
o=y.z
x=7
return A.d(p.aF("my_booking_share",A.T(["p_booking_id",e],y.N,o),o),$async$$2)
case 7:s=g
p=y.f
if(!p.b(s)){v=null
x=1
break}r=A.a([],y.C)
o=y.g.a(J.i(s,"lines"))
p=J.bi(o==null?B.ak:o,p)
o=A.w(p)
p=new A.ae(p,p.gA(p),o.i("ae<X.E>"))
o=o.i("X.E")
while(p.q()){n=p.d
q=n==null?o.a(n):n
n=A.y(J.i(q,"label"))
if(n==null)n="Menu"
m=A.az(J.i(q,"amount"))
if(m==null)m=null
if(m==null)m=0
J.b6(r,new A.S(n,m))}p=A.az(J.i(s,"paid"))
if(p==null)p=null
if(p==null)p=0
o=A.az(J.i(s,"service_fee"))
if(o==null)o=null
if(o==null)o=0
n=A.y(J.i(s,"paid_at"))
n=A.cw(n==null?"":n)
n=n==null?null:n.ci()
m=A.y(J.i(s,"full_refund_until"))
m=A.cw(m==null?"":m)
m=m==null?null:m.ci()
l=J.p(J.i(s,"can_cancel"),!0)
v=new C.K8(r,p,o,n,m,l)
x=1
break
u=2
x=6
break
case 4:u=3
j=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$2,w)},
$S:z+0}
C.bgQ.prototype={
$1(d){return d.a===this.a.f},
$S:96}
C.bgR.prototype={
$1(d){return d.a===this.a.e},
$S:121}
C.bgT.prototype={
$1(d){return d.length!==0},
$S:5}
C.bgS.prototype={
$2(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=A.aN(a6,B.aO,y.l).w,a3=A.Y(6),a4=A.Y(6),a5=a0.b
a3=A.v(a1,A.fb(a4,a5==null?B.vF:new F.rV(a5,16,a1)),B.m,a1,a1,new A.N(a1,a1,a1,a3,B.fq,a1,B.y),a1,52,a1,a1,a1,a1,52)
a4=a0.c
a5=a4==null
x=a5?a1:a4.c
x=A.f(A.fP(x==null?"":x),1,B.O,a1,a1,B.S,a1,a1)
w=y.s
v=A.a([a0.d],w)
u=a5?a1:a4.ax
if((u==null?1:u)>1){u=a4.ax
u.toString
v.push("vais com mais "+(u-1))}u=y.p
v=A.B(A.a([a3,B.a5,A.U(A.x(A.a([x,A.f(new A.a3(v,new C.bgK(),y.U).Z(0,", "),a1,a1,a1,a1,B.J,a1,a1)],u),B.A,B.h,B.i),1)],u),B.t,B.h,B.i,0,a1)
x=A.a([],w)
a3=a0.e
t=a3!=null
if(t)x.push(A.fP(a3.gcC()))
a3=a0.f
s=a3==null
r=!s
if(r)x.push("da "+a3)
x=A.qk("A tua reserva",B.e.Z(x,", "))
q=a0.r
p=q?B.d8:B.r2
o=A.Y(4)
n=q?"Paga":"Por pagar"
p=A.a([A.v(a1,A.f(n,a1,a1,a1,a1,A.aK(a1,a1,q?B.fg:B.l4,a1,a1,a1,a1,a1,a1,a1,a1,12,a1,a1,B.D,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1),B.m,a1,a1,new A.N(p,a1,a1,o,a1,a1,B.y),a1,a1,a1,B.lg,a1,a1,a1)],u)
q=a0.w
o=q==null
if((o?a1:q.d)!=null){n=q.d
n.toString
B.e.m(p,A.a([B.a8,A.f("Pagaste a "+A.at(n)+" "+B.aI[A.aj(n)-1],a1,a1,a1,a1,B.J,a1,a1)],u))}p=A.B(p,B.t,B.h,B.i,0,a1)
n=A.a([],u)
for(m=A.cH(a0.x,0,y.I),l=J.ab(m.a),k=m.b,m=new A.b1(l,k,A.w(m).i("b1<1>"));m.q();){j=m.c
j=j>=0?new A.S(k+j,l.gC(l)):A.af(A.by())
i=j.b
h=i.b
g=A.a([],u)
if(j.a>0)g.push(B.b8)
j=h?B.P:B.bT
f=new A.b3(2,2)
f=A.v(a1,a1,B.m,a1,a1,new A.N(j,a1,a1,new A.ck(f,f,f,f),a1,a1,B.y),a1,4,a1,a1,a1,a1,a1)
j=h?B.fg:B.Z
g.push(new A.ba(1,B.ac,A.x(A.a([f,B.av,A.f(i.a,a1,a1,a1,a1,new A.R(!0,j,a1,a1,a1,a1,11,B.D,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1)],u),B.A,B.h,B.i),a1))
B.e.m(n,g)}x=A.a([B.dw,v,x,B.aB,p,B.V,A.B(n,B.t,B.h,B.i,0,a1),new A.M(E.my,A.f("A tua parte".toUpperCase(),a1,a1,a1,a1,B.aE,a1,a1),a1)],u)
v=o?a1:q.a
if(v==null)v=D.bD3
p=v.length
e=0
for(;e<v.length;v.length===p||(0,A.H)(v),++e){n=v[e]
x.push(new C.DP(n.a,A.ay(n.b,!0),!1,a1))}v=o?a1:q.b
x.push(new C.DP("Pagaste",A.ay(v==null?0:v,!0),!0,a1))
v=o?a1:q.c
if((v==null?0:v)>0)x.push(new A.iW("Inclui "+A.ay(q.c,!0)+" de taxa de servi\xe7o.",8,a1))
for(v=a0.y,p=J.bR(v),n=p.gU(v);n.q();){d=n.gC(n)
B.e.m(x,A.a([B.V,new A.fW("Ver o comprovativo"+(p.gA(v)>1?", "+I.djc(d.a[3]).toLowerCase():""),new C.bgL(a6,d),!0,a1)],u))}x.push(new A.M(E.my,A.f("Mais".toUpperCase(),a1,a1,a1,a1,B.aE,a1,a1),a1))
if(!a5){a5=a4.w
a5=a5==null?"Ver o menu":"Trocas at\xe9 "+C.dhI(a5.ci())+" "+C.dhY(a5.ci())
x.push(new C.a_W("O teu menu",a5,new C.bgM(a0.a,a6),a1))}if(t)x.push(new C.a_W("Mensagem","Falar com "+(s?"os anfitri\xf5es":a3),new C.bgN(a0.a,a6),a1))
a5=a0.z
if(a5.length!==0)x.push(new C.a_W("Como chegar",a5,new C.bgO(a4,a5),a1))
a4=o?a1:q.f
if(a4===!0){a4=A.fL(D.chY,new C.bgP(a0.a,a6,a0.Q,q),A.fC(a1,a1,a1,a1,a1,a1,a1,a1,a1,B.h3,a1,B.q5,a1,a1,B.aj,H.Cl,a1,a1,B.jQ,a1))
w=A.a([],w)
a5=q.e
if(a5!=null)w.push("Tudo de volta at\xe9 "+C.dhI(a5)+" "+C.dhY(a5)+" (48 h depois de pagar).")
w.push("Depois, 20 % ficam para o restaurante.")
if(r)w.push("A "+a3+" e os outros v\xe3o na mesma.")
else w.push("Os outros v\xe3o na mesma.")
B.e.m(x,A.a([B.cC,new A.aq(a4,a1),B.N,A.f(B.e.Z(w," "),a1,a1,a1,a1,B.J,B.a6,a1)],u))}return A.db(x,a7,new A.a1(20,a2.r.b+12,20,60),a1,!1,!1)},
$S:142}
C.bgK.prototype={
$1(d){return d.length!==0},
$S:5}
C.bgL.prototype={
$0(){var x=this.b.a[1]
return A.ac(this.a).ah("/comprovativo/"+x,null,y.X)},
$S:0}
C.bgM.prototype={
$0(){return A.ac(this.b).ah("/guest-home/"+this.a.e,null,y.X)},
$S:0}
C.bgN.prototype={
$0(){return A.ac(this.b).ah("/guest-home/"+this.a.e,null,y.X)},
$S:0}
C.bgO.prototype={
$0(){var x=this.a
x=x==null?null:x.c
return A.o_(A.dh("https://www.google.com/maps/search/?api=1&query="+A.kd(2,(x==null?"":x)+" "+this.b,B.bc,!1),0,null),B.ii,null)},
$S:0}
C.bgP.prototype={
$0(){var x=this,w=x.d
w.toString
return x.a.EC(x.b,x.c,w)},
$S:0}
C.bgJ.prototype={
$1(d){var x=this
return new C.ZV(x.a.b,x.b,x.c,x.d,null)},
$S:z+1}
C.bVf.prototype={
$0(){return A.ai(this.a,!1).ai(!1)},
$S:0}
C.bVg.prototype={
$0(){return A.ai(this.a,!1).ai(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.K8,A.O)
w(A.cj,[C.d1o,C.bgS])
x(C.LX,A.eu)
w(A.bt,[C.bgQ,C.bgR,C.bgT,C.bgK,C.bgJ])
w(A.bN,[C.bgL,C.bgM,C.bgN,C.bgO,C.bgP,C.bVf,C.bVg])
w(A.F,[C.ZV,C.DP,C.a_W])})()
A.bw(b.typeUniverse,JSON.parse('{"ZV":{"F":[],"e":[],"h":[]},"LX":{"J":[],"e":[],"h":[]},"DP":{"F":[],"e":[],"h":[]},"a_W":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.A
return{x:x("ar<r<oU>>"),m:x("ar<r<ha>>"),t:x("ar<r<+amount,id,paidAt,type(V,c,a9?,c)>>"),w:x("ar<K8?>"),D:x("ar<dw?>"),L:x("q<+(c,z)>"),C:x("q<+(c,V)>"),s:x("q<c>"),p:x("q<e>"),f:x("a2<@,@>"),l:x("dz"),K:x("O"),I:x("+(c,z)"),N:x("c"),U:x("a3<c>"),q:x("dj"),y:x("z"),z:x("@"),J:x("K8?"),g:x("r<@>?"),X:x("O?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bD3=x([],y.C)
D.bVe=new A.S("Aceite",!0)
D.cot=new A.C("N\xe3o foi poss\xedvel cancelar. Tenta outra vez ou fala com a equipa.",null,null,null,null,null,null,null,null,null)
D.c40=new A.bL(D.cot,null,null,null,null,null,null,null,null,null,null,null,null,B.X,!1,null,null,null,B.x,null)
D.ckx=new A.C("Cancelaste a tua parte.",null,null,null,null,null,null,null,null,null)
D.c4c=new A.bL(D.ckx,null,null,null,null,null,null,null,null,null,null,null,null,B.X,!1,null,null,null,B.x,null)
D.chz=new A.C("Cancelar a tua parte?",null,B.aY,null,null,null,null,null,null,null)
D.chY=new A.C("Cancelar a minha parte",null,null,null,null,null,null,null,null,null)
D.cwi=new C.DP("Taxa de servi\xe7o","N\xe3o volta",!1,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ekM","dll",()=>B.bl.eG(0,new C.d1o(),y.J,y.N))})()};
(a=>{a["jyjD8Gr+V6lOuCJ4EbWl3t89wdE="]=a.current})($__dart_deferred_initializers__);