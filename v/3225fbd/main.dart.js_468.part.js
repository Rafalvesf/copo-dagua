((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,E,G,H,I,K,F,L,M,C={
dIv(d){var x,w
if(d>=1000){x=d/1000
if(x===B.l.fB(x))w=B.l.a5(x,0)
else{w=B.l.a5(x,1)
w=A.aT(w,".",",")}return w+"k"}return B.l.a5(d,0)},
dIV(d,e){if(e===0)return d===0?0:null
return(d-e)/e*100},
dyF(){return new C.Fr(null)},
de5(d,e){var x,w=d-e
if(w===0)return"igual a antes"
x=w>0?"+":"\u2212"
return x+Math.abs(w)+" que antes"},
de6(d){var x=B.l.aF(d)
if(x===0)return null
return""+B.l.aF(Math.abs(d))+"%"},
Fr:function Fr(d){this.a=d},
aLA:function aLA(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
clI:function clI(d){this.a=d},
clH:function clH(d,e){this.a=d
this.b=e},
clL:function clL(){},
clK:function clK(d){this.a=d},
clG:function clG(d){this.a=d},
clJ:function clJ(){},
aLT:function aLT(d,e,f){this.c=d
this.d=e
this.a=f},
cp3:function cp3(d,e){this.a=d
this.b=e},
XS:function XS(d,e){this.c=d
this.a=e},
bTQ:function bTQ(d){this.a=d},
bTR:function bTR(d){this.a=d},
afa:function afa(d,e,f){this.c=d
this.d=e
this.a=f},
Yb:function Yb(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aMR:function aMR(d){this.a=d},
cqG:function cqG(d){this.a=d},
cqI:function cqI(d){this.a=d},
cqH:function cqH(d){this.a=d},
dja(d){var x,w,v,u,t
if(d<=0)return 1
x=Math.pow(10,B.l.eR(Math.log(d)/2.302585092994046))
for(w=[1,2,2.5,5,10],v=w.length,u=0;u<v;++u){t=w[u]*x
if(t>=d)return t}return 10*x},
dcg(d,e,f){return new C.a9F(f,e,d,null)},
a4Q:function a4Q(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aJC:function aJC(){this.c=this.a=this.d=null},
cak:function cak(d,e,f){this.a=d
this.b=e
this.c=f},
caq:function caq(d,e){this.a=d
this.b=e},
cao:function cao(d,e){this.a=d
this.b=e},
can:function can(d,e){this.a=d
this.b=e},
cam:function cam(d){this.a=d},
cal:function cal(d){this.a=d},
cap:function cap(){},
aS2:function aS2(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aJD:function aJD(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
car:function car(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a9F:function a9F(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aQb:function aQb(){this.c=this.a=this.d=null},
czL:function czL(d,e){this.a=d
this.b=e},
czK:function czK(d,e){this.a=d
this.b=e}},D,N
A=c[0]
B=c[2]
E=c[383]
G=c[385]
H=c[384]
I=c[287]
K=c[206]
F=c[285]
L=c[183]
M=c[248]
C=a.updateHolder(c[41],C)
D=c[382]
N=c[267]
C.Fr.prototype={
R(){return new C.aLA(B.pC)}}
C.aLA.prototype={
t(d){var x=this,w=null,v=x.gP().F($.amQ().$1(x.w),y.B),u=B.qn.C(0,new A.a0(0,A.aP(d,B.b3,y.w).w.r.b,0,0))
return A.cQ(w,B.bv,A.bG(!1,A.d8(A.a([D.bM4,new A.O(I.v6,new C.aLT(x.w,new C.clI(x),w),w),A.hV(v,new C.clJ(),new C.clK(x),new C.clL(),!1,!0,!1),D.cpF],y.p),w,u,w,!1,!1),w,B.Z,!1),!0,w)}}
C.aLT.prototype={
t(d){var x,w,v,u=A.a([],y.D)
for(x=this.c,w=0;w<3;++w){v=D.buK[w]
u.push(new A.eG(v.c,v===x,null,new C.cp3(this,v),null))}return new L.n6(u,0,!1,null)}}
C.XS.prototype={
aim(d){return this.c.a===B.n5?B.b9[A.ap(d)-1]+" "+A.aB(d):""+A.av(d)+" "+B.b9[A.ap(d)-1]},
boi(){var x,w,v=this.c,u=v.d,t=u.length,s=A.ev([0,t/3|0,B.j.aM(2*t,3),t-1],y.S),r=A.a([],y.s)
for(v=v.a===B.n5,x=0;x<t;++x){if(s.u(0,x))if(v)w=B.b9[A.ap(u[x].a)-1]
else{w=u[x].a
w=""+A.av(w)+"/"+A.ap(w)}else w=""
r.push(w)}return r},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o="Reservas",n=q.c,m=n.b,l=n.c,k=C.dIV(m,l),j=m===0&&n.x===0&&n.f===0,i=A.a5(22),h=A.b_(B.be,1),g=A.h(A.aI(m,!1),p,p,p,p,B.mR,p,p),f=y.p,e=A.a([],f)
if(k!=null&&C.de6(k)!=null){x=k>=0
w=x?"+":"\u2212"
v=C.de6(k)
x=x?B.d0:B.dD
e.push(new A.e7(w+A.p(v),x,p))}e.push(new A.e7("vs. "+A.aI(l,!1)+" antes",B.dD,p))
l=A.y(p,A.w(A.a([D.cfA,B.av,g,B.ad,A.ek(B.bj,e,B.r,B.bq,6,6)],f),B.G,B.h,B.k),B.r,p,p,new A.S(B.t,p,h,i,p,p,B.z),p,p,p,B.co,p,p,1/0)
i=y.n
h=A.a([],i)
for(g=n.d,e=g.length,u=0;u<g.length;g.length===e||(0,A.G)(g),++u)h.push(g[u].b)
g=A.a([],i)
for(e=n.e,x=e.length,u=0;u<e.length;e.length===x||(0,A.G)(e),++u)g.push(e[u].b)
h=A.a([new C.a4Q(h,g,q.boi(),C.dQy(),new C.bTQ(q),p),B.aC,D.bV9],f)
if(j)h.push(D.aBM)
g=n.f
e=C.de5(g,n.r)
x=n.x
w=""+x
v=C.de5(x,n.y)
t=B.l.aF((x===0?0:n.as/x)*100)
s=n.as
m=A.a([new A.Ea(A.a([new A.ld(o,""+g,e,p),new A.ld("Pedidos",w,v,p),new A.ld("Convers\xe3o",""+t+" %",""+s+" de "+w+" pedidos",p),new A.ld("Valor m\xe9dio",A.aI(g===0?0:m/g,!1),"por reserva",p)],y.Q),p)],f)
i=A.a([],i)
for(g=n.at,e=g.length,u=0;u<g.length;g.length===e||(0,A.G)(g),++u)i.push(g[u].b)
e=A.a([],y.s)
for(w=g.length,u=0;u<g.length;g.length===w||(0,A.G)(g),++u){v=g[u].a
e.push(""+A.av(v)+"/"+A.ap(v))}i=A.a([C.dcg(new C.bTR(q),e,i),D.aBL],f)
x=A.a([new C.Yb("Pedidos recebidos",x,x,p),B.aD,new C.Yb("Propostas enviadas",n.Q,x,p),B.aD,new C.Yb(o,s,x,p)],f)
g=n.ax
e=g==null
if(e)w="\u2014"
else{w=B.l.a5(g,1)
w=A.aT(w,".",",")}w=A.h(w,p,p,p,p,B.h0,p,p)
v=A.a([],f)
for(r=1;r<=5;++r){t=e?0:g
v.push(A.aX(t>=r-0.25?B.f2:B.eH,B.y,p,p,18))}g=A.I(v,B.u,B.h,B.k,0,p)
n=n.ay
if(n===0)n="Ainda sem avalia\xe7\xf5es"
else{e=n===1?"avalia\xe7\xe3o":"avalia\xe7\xf5es"
e=""+n+" "+e
n=e}return new A.O(K.kJ,A.w(A.a([l,new A.bU("Receita",p,h,16,p),new A.bU("N\xfameros",p,m,16,p),new A.bU("Pedidos por semana",p,i,16,p),new A.bU("Do pedido \xe0 reserva",p,x,16,p),new A.bU("Avalia\xe7\xf5es",p,A.a([A.I(A.a([w,B.dq,A.X(A.w(A.a([g,B.aP,A.h(n,p,p,p,p,B.L,p,p)],f),B.G,B.h,B.k),1)],f),B.u,B.h,B.k,0,p)],f),16,p)],f),B.G,B.h,B.k),p)}}
C.afa.prototype={
t(d){var x,w,v,u,t=null
if(this.c){x=y.p
w=A.a([],x)
for(v=0;v<3;++v){u=A.a([A.y(t,t,B.r,E.uj,t,t,t,2,t,t,t,t,4)],x)
if(v<2)u.push(H.a8V)
B.e.n(w,u)}x=A.I(w,B.u,B.h,B.k,0,t)}else x=A.y(t,t,B.r,$.aA,t,t,t,t,t,t,t,t,t)
return A.I(A.a([A.aC(x,2,16),B.b6,A.h(this.d,t,t,t,t,B.bp,t,t)],y.p),B.u,B.h,B.I,0,t)}}
C.Yb.prototype={
t(d){var x,w,v,u=this,t=null,s=u.e,r=s===0?0:u.d/s
s=u.c
x=""+u.d
w=""+B.l.aF(r*100)
v=y.p
return A.br(t,t,t,A.w(A.a([A.I(A.a([A.X(A.h(s,t,t,t,t,B.zs,t,t),1),A.h(x,t,t,t,t,B.dG,t,t),A.h(", "+w+"%",t,t,t,t,B.L,t,t)],v),B.u,B.h,B.k,0,t),B.aC,new A.lD(r,10,t,B.c8,t)],v),B.G,B.h,B.k),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,s+": "+x+", "+w+"%",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a6,t)}}
C.aMR.prototype={
ba(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=e.F($.zp(),y.h),h=i.gv(i)
if(h!=null)i=!h.a&&!h.b
else i=!0
if(i)return B.a7
x=$.aA
if(!h.b){i=A.a5(22)
w=A.a5(22)
v=A.b_(B.be,1)
return new A.O(F.D5,A.fA(!1,i,!0,A.y(j,A.I(A.a([A.aX(B.mc,x,j,j,j),B.ag,D.azR,B.vJ],y.p),B.u,B.h,B.k,0,j),B.r,j,j,new A.S(B.t,j,v,w,j,j,B.z),j,j,j,B.bt,j,j,j),j,!0,j,j,j,j,j,j,j,j,new C.cqG(d),j,j,j,j,j,j,j),j)}i=e.F($.d5a(),y.H)
u=i.gv(i)
if(u==null||!u.a)return B.a7
i=u.c
t=i===0?j:B.l.aF((u.b-i)/i*100)
i=u.b
s=i===0?j:B.l.aF(u.e/i*100)
r=new C.cqI(x)
w=y.p
v=A.I(A.a([A.aX(B.vD,x,j,j,18),B.b6,D.caR],w),B.u,B.h,B.k,0,j)
if(t==null)q=j
else{q=t>=0?"+":""
q=q+A.p(t)+"% vs. 30 dias antes"}q=A.I(A.a([r.$3("Visitas ao perfil",""+i,q),B.ae,r.$2("Come\xe7aram um pedido",""+u.d)],w),B.u,B.h,B.k,0,j)
i=u.e
p=s==null?j:A.p(s)+"% das visitas"
p=A.a([v,B.V,q,B.ad,A.I(A.a([r.$3("Pedidos recebidos",""+i,p),B.ae,r.$2("Cliques no destaque",""+u.f)],w),B.u,B.h,B.k,0,j)],w)
i=u.r
if(i.length!==0){v=A.a5(22)
q=A.b_(B.be,1)
o=A.a([],y.n)
for(n=i.length,m=0;m<i.length;i.length===n||(0,A.G)(i),++m)o.push(i[m].b)
n=A.a([],y.s)
for(l=i.length,m=0;m<i.length;i.length===l||(0,A.G)(i),++m){k=i[m].a
n.push(""+A.av(k)+"/"+A.ap(k))}B.e.n(p,A.a([B.V,A.y(j,C.dcg(new C.cqH(u),n,o),B.r,j,j,new A.S(B.t,j,q,v,j,j,B.z),j,j,j,D.asB,j,j,j)],w))}return new A.O(F.D5,A.w(p,B.G,B.h,B.k),j)}}
C.a4Q.prototype={
R(){return new C.aJC()},
azT(d){return this.f.$1(d)},
bu6(d){return this.r.$1(d)}}
C.aJC.prototype={
aiT(d,e){var x=this.a.c.length
if(x<2)return
this.p(new C.cak(this,B.l.ah((d.a-40)/(e-40-8),0,1),x))},
t(d){return A.jp(new C.caq(this,this.d))}}
C.aS2.prototype={
t(d){var x=null,w=A.a5(12),v=A.h(this.d,x,x,x,x,B.lj,x,x),u=this.e,t=this.c
return A.y(x,A.w(A.a([v,A.h(u==null?t:t+", antes "+u,x,x,x,x,D.c5L,x,x)],y.p),B.G,B.h,B.I),B.r,x,x,new A.S(B.y,x,x,w,x,x,B.z),x,x,x,D.asl,x,x,x)}}
C.aJD.prototype={
aZ(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=e.b,a1=a0.length,a2=A.W(a0,y.i),a3=e.c
B.e.n(a2,a3)
x=C.dja(B.e.cC(a2,0,B.kx))
a2=a5.a
w=a5.b
v=w-10-22
u=new C.car(a1,a2-40-8,v,x)
$.aD()
t=A.b8()
t.r=B.c8.gv(0)
t.c=1
for(s=[0,0.5,1],r=s.length,q=a2-8,p=e.e,o=0;o<r;++o){n=s[o]
m=10+v*(1-n)
a4.lI(new A.L(40,m),new A.L(q,m),t)
e.aiU(a4,p.$1(x*n),new A.L(34,m),B.cV)}s=e.d
w-=8
l=0
for(;;){if(!(l<s.length&&l<a1))break
A:{r=s[l]
if(r.length===0)break A
e.aiU(a4,r,new A.L(u.$2(l,0).a,w),B.a5)}++l}if(a1<2)return
w=a3.length
if(w===a1){w=$.aD()
s=A.a([],y.v)
k=new A.cI(w.r,B.aN,d,d,s)
k.ao(new A.fb(u.$2(0,a3[0]).a,u.$2(0,a3[0]).b))
for(l=1;l<a1;++l){w=new A.cV(u.$2(l,a3[l]).a,u.$2(l,a3[l]).b)
s.push(w)
r=k.f
if(r!=null)w.f_(r)
k.lt()}$.aD()
a3=A.b8()
a3.r=E.uj.gv(0)
a3.c=2
a3.b=B.bK
a3.d=B.jq
e.aXb(a4,k,a3)}a3=$.aD()
w=A.a([],y.v)
j=new A.cI(a3.r,B.aN,d,d,w)
j.ao(new A.fb(u.$2(0,a0[0]).a,u.$2(0,a0[0]).b))
for(l=1;l<a1;++l){a3=new A.cV(u.$2(l,a0[l]).a,u.$2(l,a0[l]).b)
w.push(a3)
s=j.f
if(s!=null)a3.f_(s)
j.lt()}i=A.aqZ(j)
h=a1-1
i.ao(new A.cV(u.$2(h,0).a,u.$2(h,0).b))
i.ao(new A.cV(u.$2(0,0).a,u.$2(0,0).b))
i.ao(new A.lG())
$.aD()
a3=A.b8()
w=10+v
a3.srq(new A.kw(B.dK,B.fC,B.dX,A.a([$.aA.ce(0.18),$.aA.ce(0)],y.O),d,d).Xh(0,new A.ac(0,10,0+a2,w)))
a4.dF(i,a3)
a3=A.b8()
a3.r=$.aA.gv(0)
a3.c=2
a3.b=B.bK
a3.e=B.mN
a3.d=B.jq
a4.dF(j,a3)
g=e.f
a2=g==null
h=a2?h:g
f=u.$2(h,a0[h])
if(!a2){a0=f.a
a2=A.b8()
a2.r=B.Y.ce(0.4).gv(0)
a2.c=1
a4.lI(new A.L(a0,10),new A.L(a0,w),a2)}a0=A.b8()
a0.r=B.t.gv(0)
a4.fe(f,6,a0)
a0=A.b8()
a0.r=$.aA.gv(0)
a4.fe(f,4,a0)},
aXb(d,e,f){var x,w,v,u,t,s,r,q,p
for(x=A.aqZ(e),w=A.a([],y.L),v=new A.a2R(x,!1,w),u=x.a,t=y.v;v.q();){s=v.c
if(s===0||v.f)A.ah(A.jd('PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".'));--s
r=new A.SI(v,s)
q=0
for(;;){v.F0()
p=w[s].b
p===$&&A.b()
if(!(q<p.a.length()))break
v.F0()
p=w[s].b
p===$&&A.b()
p=Math.min(q+4,p.a.length())
d.dF(new A.cI(u,x.b,null,new A.l7([r,q,p,!0]),A.a([],t)),f)
q+=8}}},
aiU(d,e,f,g){var x,w,v=null,u=A.GG(v,B.hN,v,v,v,A.dH(v,v,v,v,v,v,v,v,v,D.c3n,e),B.az,B.bU,v,B.lI,B.dd)
u.Gm()
x=f.a
switch(g.a){case 1:x-=u.b.c
break
case 2:x-=u.b.c/2
break
default:break}w=u.b.a.c
u.aZ(d,new A.L(x,f.b-w.gaY(w)/2))},
e2(d){return d.b!==this.b||d.c!==this.c||d.f!=this.f}}
C.a9F.prototype={
R(){return new C.aQb()},
Xx(d){return this.e.$1(d)}}
C.aQb.prototype={
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=C.dja(B.e.cC(q.a.c,0,B.kx)),n=q.d
if(n==null)n=q.a.c.length-1
q.a.toString
x=y.p
w=A.a([],x)
for(v=0;u=q.a,v<u.c.length;++v){u=u.Xx(v)
t=A.a([],x)
s=v===n
if(s)t.push(new A.O(B.nH,A.h(B.l.a5(q.a.c[v],0),p,p,p,p,D.c5y,p,p),p))
r=Math.max(3,80*q.a.c[v]/o)
t.push(A.eT(p,p,p,B.aJ,new A.S(s?$.aA:D.ak3,p,p,B.Be,p,p,B.z),B.jQ,p,r,p,p,p))
t.push(B.aC)
t.push(A.h(q.a.d[v],p,p,p,p,G.IJ,p,p))
t=A.d4(B.bE,new A.O(M.Dc,A.w(t,B.u,B.k4,B.k),p),B.a2,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.czL(q,v),p,p,p,p,p,p,!1,B.b1)
w.push(new A.bA(1,B.am,new A.kb(new A.oL(p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,u,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.a6,p,p,p,p),!1,!1,p,!1,!1,t,p),p))}return A.aC(A.I(w,B.dj,B.h,B.k,0,p),120,p)}}
var z=a.updateTypes(["XS(vB)","c(T)"])
C.clI.prototype={
$1(d){var x=this.a
return x.p(new C.clH(x,d))},
$S:1540}
C.clH.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.clL.prototype={
$0(){return D.bLG},
$S:87}
C.clK.prototype={
$2(d,e){return new A.O(B.Ny,new A.jk("N\xe3o foi poss\xedvel carregar os resultados.",new C.clG(this.a),null),null)},
$S:281}
C.clG.prototype={
$0(){var x=this.a
return x.gP().ak($.amQ().$1(x.w))},
$S:0}
C.clJ.prototype={
$1(d){return new C.XS(d,null)},
$S:z+0}
C.cp3.prototype={
$0(){return this.a.d.$1(this.b)},
$S:0}
C.bTQ.prototype={
$1(d){var x=this.a
return x.aim(x.c.d[d].a)},
$S:31}
C.bTR.prototype={
$1(d){var x=this.a,w=x.c.at
return"Semana de "+x.aim(w[d].a)+": "+B.l.aF(w[d].b)+" pedidos"},
$S:31}
C.cqG.prototype={
$0(){return A.ad(this.a).ae("/partner-pro",null,y.X)},
$S:0}
C.cqI.prototype={
$3(d,e,f){var x=null,w=A.a5(22),v=A.b_(B.be,1),u=A.a([A.h(d,x,x,x,x,B.kj,x,x),B.av,A.h(e,x,x,x,x,D.c6h,x,x)],y.p)
if(f!=null)u.push(A.h(f,x,x,x,x,A.aL(x,x,this.a,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x))
return A.X(A.y(x,A.w(u,B.G,B.h,B.k),B.r,x,x,new A.S(B.t,x,v,w,x,x,B.z),x,x,x,B.d6,x,x,x),1)},
$2(d,e){return this.$3(d,e,null)},
$S:1541}
C.cqH.prototype={
$1(d){var x=this.a.r[d],w=x.a
return"Semana de "+A.av(w)+"/"+A.ap(w)+": "+x.b+" visitas"},
$S:31}
C.cak.prototype={
$0(){return this.a.d=B.l.aF(this.b*(this.c-1))},
$S:0}
C.caq.prototype={
$2(d,e){var x,w,v,u,t=null,s=e.b,r=this.a,q=r.a,p=this.b
q=A.a([A.h4(t,t,t,new C.aJD(q.c,q.d,q.e,q.f,p,t),new A.ag(s,170))],y.p)
if(p!=null){x=r.a
w=x.c.length
w=w<2?0:-1+2*p/(w-1)
x=x.bu6(p)
v=r.a
v=v.azT(v.c[p])
u=r.a
p=u.azT(u.d[p])
q.push(A.cc(t,new A.dv(new A.fG(w,-1),t,t,new C.aS2(x,v,p,t),t),t,t,0,0,0,t))}return A.br(t,t,t,A.d4(t,A.bH(B.at,q,B.r,B.ay,t),B.a2,!1,t,t,t,t,new C.cam(r),t,new C.can(r,s),t,t,t,t,t,t,t,t,t,t,t,t,new C.cao(r,s),new C.cap(),t,t,t,!1,B.b1),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Gr\xe1fico de linha",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a6,t)},
$S:1542}
C.cao.prototype={
$1(d){return this.a.aiT(d.b,this.b)},
$S:52}
C.can.prototype={
$1(d){return this.a.aiT(d.b,this.b)},
$S:35}
C.cam.prototype={
$1(d){var x=this.a
return x.p(new C.cal(x))},
$S:48}
C.cal.prototype={
$0(){return this.a.d=null},
$S:0}
C.cap.prototype={
$1(d){},
$S:100}
C.car.prototype={
$2(d,e){var x=this,w=x.a
return new A.L(40+(w<2?0:x.b*d/(w-1)),10+x.c*(1-e/x.d))},
$S:1543}
C.czL.prototype={
$0(){var x=this.a
return x.p(new C.czK(x,this.b))},
$S:0}
C.czK.prototype={
$0(){return this.a.d=this.b},
$S:0};(function installTearOffs(){var x=a._static_1
x(C,"dQy","dIv",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Fr,A.dF)
x(C.aLA,A.dx)
w(A.by,[C.clI,C.clJ,C.bTQ,C.bTR,C.cqI,C.cqH,C.cao,C.can,C.cam,C.cap])
w(A.bS,[C.clH,C.clL,C.clG,C.cp3,C.cqG,C.cak,C.cal,C.czL,C.czK])
w(A.cD,[C.clK,C.caq,C.car])
w(A.H,[C.aLT,C.XS,C.afa,C.Yb,C.aS2])
x(C.aMR,A.eV)
w(A.J,[C.a4Q,C.a9F])
w(A.a2,[C.aJC,C.aQb])
x(C.aJD,A.v_)})()
A.bF(b.typeUniverse,JSON.parse('{"XS":{"H":[],"e":[],"f":[]},"Fr":{"J":[],"e":[],"f":[]},"aLA":{"a2":["Fr"]},"aLT":{"H":[],"e":[],"f":[]},"afa":{"H":[],"e":[],"f":[]},"Yb":{"H":[],"e":[],"f":[]},"aMR":{"J":[],"e":[],"f":[]},"a4Q":{"J":[],"e":[],"f":[]},"a9F":{"J":[],"e":[],"f":[]},"aJC":{"a2":["a4Q"]},"aS2":{"H":[],"e":[],"f":[]},"aJD":{"aZ":[]},"aQb":{"a2":["a9F"]}}'))
var y=(function rtii(){var x=A.C
return{B:x("ax<vB>"),h:x("ax<vC>"),H:x("ax<FM>"),L:x("r<cYG>"),O:x("r<Y>"),Q:x("r<ld>"),D:x("r<eG>"),v:x("r<fY>"),s:x("r<c>"),p:x("r<e>"),n:x("r<T>"),w:x("dL"),i:x("T"),S:x("v"),X:x("N?")}})();(function constants(){var x=a.makeConstList
D.ak3=new A.Y(1,0.788235294117647,0.8274509803921568,0.6901960784313725,B.B)
D.asl=new A.a0(10,6,10,6)
D.asB=new A.a0(14,16,14,10)
D.c4X=new A.P(!0,B.y,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cj0=new A.E("Com o Premium v\xeas as visitas ao teu perfil por semana, quantos come\xe7aram um pedido e a convers\xe3o.",null,D.c4X,null,null,null,null,null,null,null)
D.azR=new A.bA(1,B.am,D.cj0,null)
D.aBL=new A.fI("\xdaltimas 8 semanas.",8,null)
D.aBM=new A.fI("Ainda sem pedidos nem reservas neste per\xedodo.",10,null)
D.adW=new A.uK("7 dias",7,0,"week")
D.buK=x([D.adW,B.pC,B.n5],A.C("r<uK>"))
D.bYZ=new A.kZ(null,180,20,B.h9,0,null)
D.bu0=x([B.t3,B.V,B.t3,B.bn,D.bYZ],y.p)
D.aps=new A.i7(B.aw,B.h,B.k,B.u,null,B.c6,null,0,D.bu0,null)
D.bLG=new A.O(B.ap,D.aps,null)
D.bM4=new A.lQ("Resultados",null,!0,null,20,!0,null)
D.coC=new C.afa(!1,"Este per\xedodo",null)
D.coB=new C.afa(!0,"Per\xedodo anterior",null)
D.bw5=x([D.coC,B.kd,D.coB],y.p)
D.bV9=new A.kW(B.by,B.h,B.k,B.u,null,B.c6,null,0,D.bw5,null)
D.c3n=new A.P(!0,B.Y,null,"LouisGeorgeCafe",B.cF,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5y=new A.P(!0,B.y,null,null,null,null,11,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c5L=new A.P(!0,N.M7,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c6h=new A.P(!0,B.y,null,null,null,null,24,B.dC,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.caR=new A.E("Premium, \xfaltimos 30 dias",null,B.b2,null,null,null,null,null,null,null)
D.cfA=new A.E("RECEITA, RESERVAS CONFIRMADAS",null,B.aF,null,null,null,null,null,null,null)
D.cpF=new C.aMR(null)})()};
(a=>{a["beG0eyDPwDYf2fmUdZ9vNQh8Vf8="]=a.current})($__dart_deferred_initializers__);