((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,E,G,H,I,F,K,C={
dvM(d){var x,w
if(d>=1000){x=d/1000
if(x===B.l.hr(x))w=B.l.a7(x,0)
else{w=B.l.a7(x,1)
w=A.bb(w,".",",")}return w+"k"}return B.l.a7(d,0)},
dwa(d,e){if(e===0)return d===0?0:null
return(d-e)/e*100},
dmI(){return new C.Et(null)},
d3k(d,e){var x,w=d-e
if(w===0)return"igual a antes"
x=w>0?"+":"\u2212"
return x+Math.abs(w)+" que antes"},
d3l(d){var x=B.l.aK(d)
if(x===0)return null
return""+B.l.aK(Math.abs(d))+"%"},
Et:function Et(d){this.a=d},
aHX:function aHX(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cde:function cde(d){this.a=d},
cdd:function cdd(d,e){this.a=d
this.b=e},
cdh:function cdh(){},
cdg:function cdg(d){this.a=d},
cdc:function cdc(d){this.a=d},
cdf:function cdf(){},
aIc:function aIc(d,e,f){this.c=d
this.d=e
this.a=f},
cgo:function cgo(d,e){this.a=d
this.b=e},
W9:function W9(d,e){this.c=d
this.a=e},
bMp:function bMp(d){this.a=d},
bMq:function bMq(d){this.a=d},
ada:function ada(d,e,f){this.c=d
this.d=e
this.a=f},
Wy:function Wy(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aJa:function aJa(d){this.a=d},
ci0:function ci0(d){this.a=d},
ci2:function ci2(d){this.a=d},
ci1:function ci1(d){this.a=d},
d8f(d){var x,w,v,u,t
if(d<=0)return 1
x=Math.pow(10,B.l.eL(Math.log(d)/2.302585092994046))
for(w=[1,2,2.5,5,10],v=w.length,u=0;u<v;++u){t=w[u]*x
if(t>=d)return t}return 10*x},
d1J(d,e,f){return new C.a7H(f,e,d,null)},
a39:function a39(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aG_:function aG_(){this.c=this.a=this.d=null},
c27:function c27(d,e,f){this.a=d
this.b=e
this.c=f},
c2d:function c2d(d,e){this.a=d
this.b=e},
c2b:function c2b(d,e){this.a=d
this.b=e},
c2a:function c2a(d,e){this.a=d
this.b=e},
c29:function c29(d){this.a=d},
c28:function c28(d){this.a=d},
c2c:function c2c(){},
aOi:function aOi(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aG0:function aG0(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
c2e:function c2e(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a7H:function a7H(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aMr:function aMr(){this.c=this.a=this.d=null},
cr1:function cr1(d,e){this.a=d
this.b=e},
cr0:function cr0(d,e){this.a=d
this.b=e}},D,L
A=c[0]
B=c[2]
E=c[210]
G=c[390]
H=c[196]
I=c[294]
F=c[291]
K=c[183]
C=a.updateHolder(c[41],C)
D=c[389]
L=c[275]
C.Et.prototype={
R(){return new C.aHX(B.p5)}}
C.aHX.prototype={
q(d){var x=this,w=null,v=x.gT().F($.akI().$1(x.w),y.B),u=B.pK.E(0,new A.a_(0,A.aO(d,B.b1,y.w).w.r.b,0,0))
return A.cG(w,B.bw,A.bE(!1,A.cV(A.a([D.bKs,new A.P(I.uF,new C.aIc(x.w,new C.cde(x),w),w),A.hq(v,new C.cdf(),new C.cdg(x),new C.cdh(),!1,!0,!1),D.cmR],y.p),w,u,w,w,!1,!1),w,B.Z,!1),!0,w)}}
C.aIc.prototype={
q(d){var x,w,v,u=A.a([],y.D)
for(x=this.c,w=0;w<3;++w){v=D.bts[w]
u.push(new A.ek(v.c,v===x,null,new C.cgo(this,v),null))}return new K.lQ(u,0,!1,null)}}
C.W9.prototype={
afN(d){return this.c.a===B.mD?B.bd[A.am(d)-1]+" "+A.ay(d):""+A.av(d)+" "+B.bd[A.am(d)-1]},
biY(){var x,w,v=this.c,u=v.d,t=u.length,s=A.er([0,t/3|0,B.j.aL(2*t,3),t-1],y.S),r=A.a([],y.s)
for(v=v.a===B.mD,x=0;x<t;++x){if(s.u(0,x))if(v)w=B.bd[A.am(u[x].a)-1]
else{w=u[x].a
w=""+A.av(w)+"/"+A.am(w)}else w=""
r.push(w)}return r},
q(d){var x,w,v,u,t,s,r,q=this,p=null,o="Reservas",n=q.c,m=n.b,l=n.c,k=C.dwa(m,l),j=m===0&&n.x===0&&n.f===0,i=A.a2(22),h=A.aQ(B.bb,1),g=A.f(A.aJ(m,!1),p,p,p,p,B.mm,p,p),f=y.p,e=A.a([],f)
if(k!=null&&C.d3l(k)!=null){x=k>=0
w=x?"+":"\u2212"
v=C.d3l(k)
x=x?B.cL:B.d2
e.push(new A.dN(w+A.p(v),x,p))}e.push(new A.dN("vs. "+A.aJ(l,!1)+" antes",B.d2,p))
l=A.x(p,A.v(A.a([D.ccT,B.ar,g,B.ac,A.e6(B.bj,e,B.r,B.bn,6,6)],f),B.G,B.h,B.k),B.r,p,p,new A.Q(B.t,p,h,i,p,p,B.z),p,p,p,B.ck,p,p,1/0)
i=y.n
h=A.a([],i)
for(g=n.d,e=g.length,u=0;u<g.length;g.length===e||(0,A.J)(g),++u)h.push(g[u].b)
g=A.a([],i)
for(e=n.e,x=e.length,u=0;u<e.length;e.length===x||(0,A.J)(e),++u)g.push(e[u].b)
h=A.a([new C.a39(h,g,q.biY(),C.dDG(),new C.bMp(q),p),B.aB,D.bSY],f)
if(j)h.push(D.aAy)
g=n.f
e=C.d3k(g,n.r)
x=n.x
w=""+x
v=C.d3k(x,n.y)
t=B.l.aK((x===0?0:n.as/x)*100)
s=n.as
m=A.a([new A.Dh(A.a([new A.l_(o,""+g,e,p),new A.l_("Pedidos",w,v,p),new A.l_("Convers\xe3o",""+t+" %",""+s+" de "+w+" pedidos",p),new A.l_("Valor m\xe9dio",A.aJ(g===0?0:m/g,!1),"por reserva",p)],y.Q),p)],f)
i=A.a([],i)
for(g=n.at,e=g.length,u=0;u<g.length;g.length===e||(0,A.J)(g),++u)i.push(g[u].b)
e=A.a([],y.s)
for(w=g.length,u=0;u<g.length;g.length===w||(0,A.J)(g),++u){v=g[u].a
e.push(""+A.av(v)+"/"+A.am(v))}i=A.a([C.d1J(new C.bMq(q),e,i),D.aAx],f)
x=A.a([new C.Wy("Pedidos recebidos",x,x,p),B.aD,new C.Wy("Propostas enviadas",n.Q,x,p),B.aD,new C.Wy(o,s,x,p)],f)
g=n.ax
e=g==null
if(e)w="\u2014"
else{w=B.l.a7(g,1)
w=A.bb(w,".",",")}w=A.f(w,p,p,p,p,B.hn,p,p)
v=A.a([],f)
for(r=1;r<=5;++r){t=e?0:g
v.push(A.aT(t>=r-0.25?B.eR:B.ex,B.x,p,p,18))}g=A.I(v,B.u,B.h,B.k,0,p)
n=n.ay
if(n===0)n="Ainda sem avalia\xe7\xf5es"
else{e=n===1?"avalia\xe7\xe3o":"avalia\xe7\xf5es"
e=""+n+" "+e
n=e}return new A.P(B.jG,A.v(A.a([l,new A.c_("Receita",p,h,16,p),new A.c_("N\xfameros",p,m,16,p),new A.c_("Pedidos por semana",p,i,16,p),new A.c_("Do pedido \xe0 reserva",p,x,16,p),new A.c_("Avalia\xe7\xf5es",p,A.a([A.I(A.a([w,B.e6,A.a1(A.v(A.a([g,B.aR,A.f(n,p,p,p,p,B.L,p,p)],f),B.G,B.h,B.k),1)],f),B.u,B.h,B.k,0,p)],f),16,p)],f),B.G,B.h,B.k),p)}}
C.ada.prototype={
q(d){var x,w,v,u,t=null
if(this.c){x=y.p
w=A.a([],x)
for(v=0;v<3;++v){u=A.a([A.x(t,t,B.r,E.u_,t,t,t,2,t,t,t,t,4)],x)
if(v<2)u.push(H.yv)
B.e.p(w,u)}x=A.I(w,B.u,B.h,B.k,0,t)}else x=A.x(t,t,B.r,$.ax,t,t,t,t,t,t,t,t,t)
return A.I(A.a([A.aE(x,2,16),B.be,A.f(this.d,t,t,t,t,B.bi,t,t)],y.p),B.u,B.h,B.J,0,t)}}
C.Wy.prototype={
q(d){var x,w,v,u=this,t=null,s=u.e,r=s===0?0:u.d/s
s=u.c
x=""+u.d
w=""+B.l.aK(r*100)
v=y.p
return A.bd(t,t,t,A.v(A.a([A.I(A.a([A.a1(A.f(s,t,t,t,t,E.yT,t,t),1),A.f(x,t,t,t,t,B.ds,t,t),A.f(", "+w+"%",t,t,t,t,B.L,t,t)],v),B.u,B.h,B.k,0,t),B.aB,new A.kW(r,10,t,B.ca,t)],v),B.G,B.h,B.k),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,s+": "+x+", "+w+"%",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a4,t)}}
C.aJa.prototype={
b2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=e.F($.yz(),y.h),h=i.gv(i)
if(h!=null)i=!h.a&&!h.b
else i=!0
if(i)return B.a9
x=$.ax
if(!h.b){i=A.a2(22)
w=A.a2(22)
v=A.aQ(B.bb,1)
return new A.P(F.Cv,A.eV(!1,i,!0,A.x(j,A.I(A.a([A.aT(B.nJ,x,j,j,j),B.aj,D.ayI,B.vh],y.p),B.u,B.h,B.k,0,j),B.r,j,j,new A.Q(B.t,j,v,w,j,j,B.z),j,j,j,B.bu,j,j,j),j,!0,j,j,j,j,j,j,j,j,new C.ci0(d),j,j,j,j,j,j,j),j)}i=e.F($.cVR(),y.H)
u=i.gv(i)
if(u==null||!u.a)return B.a9
i=u.c
t=i===0?j:B.l.aK((u.b-i)/i*100)
i=u.b
s=i===0?j:B.l.aK(u.e/i*100)
r=new C.ci2(x)
w=y.p
v=A.I(A.a([A.aT(B.vb,x,j,j,18),B.be,D.c8d],w),B.u,B.h,B.k,0,j)
if(t==null)q=j
else{q=t>=0?"+":""
q=q+A.p(t)+"% vs. 30 dias antes"}q=A.I(A.a([r.$3("Visitas ao perfil",""+i,q),B.af,r.$2("Come\xe7aram um pedido",""+u.d)],w),B.u,B.h,B.k,0,j)
i=u.e
p=s==null?j:A.p(s)+"% das visitas"
p=A.a([v,B.S,q,B.ac,A.I(A.a([r.$3("Pedidos recebidos",""+i,p),B.af,r.$2("Cliques no destaque",""+u.f)],w),B.u,B.h,B.k,0,j)],w)
i=u.r
if(i.length!==0){v=A.a2(22)
q=A.aQ(B.bb,1)
o=A.a([],y.n)
for(n=i.length,m=0;m<i.length;i.length===n||(0,A.J)(i),++m)o.push(i[m].b)
n=A.a([],y.s)
for(l=i.length,m=0;m<i.length;i.length===l||(0,A.J)(i),++m){k=i[m].a
n.push(""+A.av(k)+"/"+A.am(k))}B.e.p(p,A.a([B.S,A.x(j,C.d1J(new C.ci1(u),n,o),B.r,j,j,new A.Q(B.t,j,q,v,j,j,B.z),j,j,j,D.arr,j,j,j)],w))}return new A.P(F.Cv,A.v(p,B.G,B.h,B.k),j)}}
C.a39.prototype={
R(){return new C.aG_()},
awJ(d){return this.f.$1(d)},
boj(d){return this.r.$1(d)}}
C.aG_.prototype={
agf(d,e){var x=this.a.c.length
if(x<2)return
this.n(new C.c27(this,B.l.af((d.a-40)/(e-40-8),0,1),x))},
q(d){return A.jw(new C.c2d(this,this.d))}}
C.aOi.prototype={
q(d){var x=null,w=A.a2(12),v=A.f(this.d,x,x,x,x,B.k7,x,x),u=this.e,t=this.c
return A.x(x,A.v(A.a([v,A.f(u==null?t:t+", antes "+u,x,x,x,x,D.c3h,x,x)],y.p),B.G,B.h,B.J),B.r,x,x,new A.Q(B.x,x,x,w,x,x,B.z),x,x,x,D.arb,x,x,x)}}
C.aG0.prototype={
aX(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=e.b,a1=a0.length,a2=A.W(a0,y.i),a3=e.c
B.e.p(a2,a3)
x=C.d8f(B.e.d0(a2,0,B.mO))
a2=a5.a
w=a5.b
v=w-10-22
u=new C.c2e(a1,a2-40-8,v,x)
$.aB()
t=A.b8()
t.r=B.ca.gv(0)
t.c=1
for(s=[0,0.5,1],r=s.length,q=a2-8,p=e.e,o=0;o<r;++o){n=s[o]
m=10+v*(1-n)
a4.lr(new A.H(40,m),new A.H(q,m),t)
e.agg(a4,p.$1(x*n),new A.H(34,m),B.dJ)}s=e.d
w-=8
l=0
for(;;){if(!(l<s.length&&l<a1))break
A:{r=s[l]
if(r.length===0)break A
e.agg(a4,r,new A.H(u.$2(l,0).a,w),B.a3)}++l}if(a1<2)return
w=a3.length
if(w===a1){w=$.aB()
s=A.a([],y.v)
k=new A.cJ(w.r,B.aP,d,d,s)
k.aq(new A.f2(u.$2(0,a3[0]).a,u.$2(0,a3[0]).b))
for(l=1;l<a1;++l){w=new A.cU(u.$2(l,a3[l]).a,u.$2(l,a3[l]).b)
s.push(w)
r=k.f
if(r!=null)w.eJ(r)
k.lc()}$.aB()
a3=A.b8()
a3.r=E.u_.gv(0)
a3.c=2
a3.b=B.bP
a3.d=B.jc
e.aT8(a4,k,a3)}a3=$.aB()
w=A.a([],y.v)
j=new A.cJ(a3.r,B.aP,d,d,w)
j.aq(new A.f2(u.$2(0,a0[0]).a,u.$2(0,a0[0]).b))
for(l=1;l<a1;++l){a3=new A.cU(u.$2(l,a0[l]).a,u.$2(l,a0[l]).b)
w.push(a3)
s=j.f
if(s!=null)a3.eJ(s)
j.lc()}i=A.aoF(j)
h=a1-1
i.aq(new A.cU(u.$2(h,0).a,u.$2(h,0).b))
i.aq(new A.cU(u.$2(0,0).a,u.$2(0,0).b))
i.aq(new A.mi())
$.aB()
a3=A.b8()
w=10+v
a3.sqO(new A.ki(B.dx,B.fp,B.dL,A.a([$.ax.c_(0.18),$.ax.c_(0)],y.O),d,d).Vs(0,new A.a9(0,10,0+a2,w)))
a4.dW(i,a3)
a3=A.b8()
a3.r=$.ax.gv(0)
a3.c=2
a3.b=B.bP
a3.e=B.mj
a3.d=B.jc
a4.dW(j,a3)
g=e.f
a2=g==null
h=a2?h:g
f=u.$2(h,a0[h])
if(!a2){a0=f.a
a2=A.b8()
a2.r=B.X.c_(0.4).gv(0)
a2.c=1
a4.lr(new A.H(a0,10),new A.H(a0,w),a2)}a0=A.b8()
a0.r=B.t.gv(0)
a4.fz(f,6,a0)
a0=A.b8()
a0.r=$.ax.gv(0)
a4.fz(f,4,a0)},
aT8(d,e,f){var x,w,v,u,t,s,r,q,p
for(x=A.aoF(e),w=A.a([],y.L),v=new A.a1a(x,!1,w),u=x.a,t=y.v;v.t();){s=v.c
if(s===0||v.f)A.ak(A.iX('PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".'));--s
r=new A.Ra(v,s)
q=0
for(;;){v.DW()
p=w[s].b
p===$&&A.b()
if(!(q<p.a.length()))break
v.DW()
p=w[s].b
p===$&&A.b()
p=Math.min(q+4,p.a.length())
d.dW(new A.cJ(u,x.b,null,new A.kq([r,q,p,!0]),A.a([],t)),f)
q+=8}}},
agg(d,e,f,g){var x,w,v=null,u=A.Mp(v,B.i7,v,v,v,A.dM(v,v,v,v,v,v,v,v,v,D.c0T,e),B.ax,B.bX,v,B.mZ,B.cV)
u.Mr()
x=f.a
switch(g.a){case 1:x-=u.b.c
break
case 2:x-=u.b.c/2
break
default:break}w=u.b.a.c
u.aX(d,new A.H(x,f.b-w.gaW(w)/2))},
dP(d){return d.b!==this.b||d.c!==this.c||d.f!=this.f}}
C.a7H.prototype={
R(){return new C.aMr()},
Lu(d){return this.e.$1(d)}}
C.aMr.prototype={
q(d){var x,w,v,u,t,s,r,q=this,p=null,o=C.d8f(B.e.d0(q.a.c,0,B.mO)),n=q.d
if(n==null)n=q.a.c.length-1
q.a.toString
x=y.p
w=A.a([],x)
for(v=0;u=q.a,v<u.c.length;++v){u=u.Lu(v)
t=A.a([],x)
s=v===n
if(s)t.push(new A.P(B.nf,A.f(B.l.a7(q.a.c[v],0),p,p,p,p,D.c34,p,p),p))
r=Math.max(3,80*q.a.c[v]/o)
t.push(A.fg(p,p,p,B.aJ,new A.Q(s?$.ax:D.aiX,p,p,B.AH,p,p,B.z),B.kp,p,r,p,p,p))
t.push(B.aB)
t.push(A.f(q.a.d[v],p,p,p,p,G.HZ,p,p))
t=A.d1(B.by,new A.P(B.CC,A.v(t,B.u,B.jU,B.k),p),B.a1,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.cr1(q,v),p,p,p,p,p,p,!1,B.aY)
w.push(new A.bH(1,B.at,new A.jU(new A.pt(p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,u,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.a4,p,p,p,p),!1,!1,p,!1,!1,t,p),p))}return A.aE(A.I(w,B.dR,B.h,B.k,0,p),120,p)}}
var z=a.updateTypes(["W9(v3)","c(S)"])
C.cde.prototype={
$1(d){var x=this.a
return x.n(new C.cdd(x,d))},
$S:1450}
C.cdd.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cdh.prototype={
$0(){return D.bK5},
$S:88}
C.cdg.prototype={
$2(d,e){return new A.P(B.MC,new A.j4("N\xe3o foi poss\xedvel carregar os resultados.",new C.cdc(this.a),null),null)},
$S:267}
C.cdc.prototype={
$0(){var x=this.a
return x.gT().ai($.akI().$1(x.w))},
$S:0}
C.cdf.prototype={
$1(d){return new C.W9(d,null)},
$S:z+0}
C.cgo.prototype={
$0(){return this.a.d.$1(this.b)},
$S:0}
C.bMp.prototype={
$1(d){var x=this.a
return x.afN(x.c.d[d].a)},
$S:30}
C.bMq.prototype={
$1(d){var x=this.a,w=x.c.at
return"Semana de "+x.afN(w[d].a)+": "+B.l.aK(w[d].b)+" pedidos"},
$S:30}
C.ci0.prototype={
$0(){return A.ab(this.a).ac("/partner-pro",null,y.X)},
$S:0}
C.ci2.prototype={
$3(d,e,f){var x=null,w=A.a2(22),v=A.aQ(B.bb,1),u=A.a([A.f(d,x,x,x,x,B.k9,x,x),B.ar,A.f(e,x,x,x,x,D.c3M,x,x)],y.p)
if(f!=null)u.push(A.f(f,x,x,x,x,A.aF(x,x,this.a,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x))
return A.a1(A.x(x,A.v(u,B.G,B.h,B.k),B.r,x,x,new A.Q(B.t,x,v,w,x,x,B.z),x,x,x,B.cH,x,x,x),1)},
$2(d,e){return this.$3(d,e,null)},
$S:1451}
C.ci1.prototype={
$1(d){var x=this.a.r[d],w=x.a
return"Semana de "+A.av(w)+"/"+A.am(w)+": "+x.b+" visitas"},
$S:30}
C.c27.prototype={
$0(){return this.a.d=B.l.aK(this.b*(this.c-1))},
$S:0}
C.c2d.prototype={
$2(d,e){var x,w,v,u,t=null,s=e.b,r=this.a,q=r.a,p=this.b
q=A.a([A.fL(t,t,t,new C.aG0(q.c,q.d,q.e,q.f,p,t),new A.ae(s,170))],y.p)
if(p!=null){x=r.a
w=x.c.length
w=w<2?0:-1+2*p/(w-1)
x=x.boj(p)
v=r.a
v=v.awJ(v.c[p])
u=r.a
p=u.awJ(u.d[p])
q.push(A.cc(t,new A.da(new A.iO(w,-1),t,t,new C.aOi(x,v,p,t),t),t,t,0,0,0,t))}return A.bd(t,t,t,A.d1(t,new A.bn(B.av,t,B.aA,B.r,q,t),B.a1,!1,t,t,t,t,new C.c29(r),t,new C.c2a(r,s),t,t,t,t,t,t,t,t,t,t,t,t,new C.c2b(r,s),new C.c2c(),t,t,t,!1,B.aY),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Gr\xe1fico de linha",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a4,t)},
$S:1452}
C.c2b.prototype={
$1(d){return this.a.agf(d.b,this.b)},
$S:54}
C.c2a.prototype={
$1(d){return this.a.agf(d.b,this.b)},
$S:37}
C.c29.prototype={
$1(d){var x=this.a
return x.n(new C.c28(x))},
$S:49}
C.c28.prototype={
$0(){return this.a.d=null},
$S:0}
C.c2c.prototype={
$1(d){},
$S:114}
C.c2e.prototype={
$2(d,e){var x=this,w=x.a
return new A.H(40+(w<2?0:x.b*d/(w-1)),10+x.c*(1-e/x.d))},
$S:1453}
C.cr1.prototype={
$0(){var x=this.a
return x.n(new C.cr0(x,this.b))},
$S:0}
C.cr0.prototype={
$0(){return this.a.d=this.b},
$S:0};(function installTearOffs(){var x=a._static_1
x(C,"dDG","dvM",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Et,A.dE)
x(C.aHX,A.du)
w(A.br,[C.cde,C.cdf,C.bMp,C.bMq,C.ci2,C.ci1,C.c2b,C.c2a,C.c29,C.c2c])
w(A.bR,[C.cdd,C.cdh,C.cdc,C.cgo,C.ci0,C.c27,C.c28,C.cr1,C.cr0])
w(A.cF,[C.cdg,C.c2d,C.c2e])
w(A.D,[C.aIc,C.W9,C.ada,C.Wy,C.aOi])
x(C.aJa,A.eD)
w(A.E,[C.a39,C.a7H])
w(A.X,[C.aG_,C.aMr])
x(C.aG0,A.rz)})()
A.bz(b.typeUniverse,JSON.parse('{"W9":{"D":[],"e":[]},"Et":{"E":[],"e":[]},"aHX":{"X":["Et"]},"aIc":{"D":[],"e":[]},"ada":{"D":[],"e":[]},"Wy":{"D":[],"e":[]},"aJa":{"E":[],"e":[]},"a39":{"E":[],"e":[]},"a7H":{"E":[],"e":[]},"aG_":{"X":["a39"]},"aOi":{"D":[],"e":[]},"aG0":{"aS":[]},"aMr":{"X":["a7H"]}}'))
var y=(function rtii(){var x=A.z
return{B:x("aw<v3>"),h:x("aw<v4>"),H:x("aw<EO>"),L:x("q<cOR>"),O:x("q<V>"),Q:x("q<l_>"),D:x("q<ek>"),v:x("q<fR>"),s:x("q<c>"),p:x("q<e>"),n:x("q<S>"),w:x("dJ"),i:x("S"),S:x("u"),X:x("L?")}})();(function constants(){var x=a.makeConstList
D.aiX=new A.V(1,0.788235294117647,0.8274509803921568,0.6901960784313725,B.C)
D.arb=new A.a_(10,6,10,6)
D.arr=new A.a_(14,16,14,10)
D.c2r=new A.N(!0,B.x,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cgk=new A.C("Com o Premium v\xeas as visitas ao teu perfil por semana, quantos come\xe7aram um pedido e a convers\xe3o.",null,D.c2r,null,null,null,null,null,null,null)
D.ayI=new A.bH(1,B.at,D.cgk,null)
D.aAx=new A.fG("\xdaltimas 8 semanas.",8,null)
D.aAy=new A.fG("Ainda sem pedidos nem reservas neste per\xedodo.",10,null)
D.acr=new A.ud("7 dias",7,0,"week")
D.bts=x([D.acr,B.p5,B.mD],A.z("q<ud>"))
D.bWE=new A.km(null,180,20,B.fs,0,null)
D.bsG=x([B.rH,B.S,B.rH,B.br,D.bWE],y.p)
D.aoi=new A.hO(B.au,B.h,B.k,B.u,null,B.cb,null,0,D.bsG,null)
D.bK5=new A.P(B.ak,D.aoi,null)
D.bKs=new A.lx("Resultados",null,!0,null,20,!0,null)
D.clP=new C.ada(!1,"Este per\xedodo",null)
D.clO=new C.ada(!0,"Per\xedodo anterior",null)
D.buM=x([D.clP,B.mg,D.clO],y.p)
D.bSY=new A.ns(B.bN,B.h,B.k,B.u,null,B.cb,null,0,D.buM,null)
D.c0T=new A.N(!0,B.X,null,"LouisGeorgeCafe",B.cB,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c34=new A.N(!0,B.x,null,null,null,null,11,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c3h=new A.N(!0,L.Lh,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c3M=new A.N(!0,B.x,null,null,null,null,24,B.dn,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c8d=new A.C("Premium, \xfaltimos 30 dias",null,B.b4,null,null,null,null,null,null,null)
D.ccT=new A.C("RECEITA, RESERVAS CONFIRMADAS",null,B.aG,null,null,null,null,null,null,null)
D.cmR=new C.aJa(null)})()};
(a=>{a["WbEKcrng4wfnz5HgTK/G+DLl9DA="]=a.current})($__dart_deferred_initializers__);