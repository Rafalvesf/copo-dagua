((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,E,G,H,I,K,F,L,M,C={
dJR(d){var x,w
if(d>=1000){x=d/1000
if(x===B.l.fB(x))w=B.l.a5(x,0)
else{w=B.l.a5(x,1)
w=A.aU(w,".",",")}return w+"k"}return B.l.a5(d,0)},
dKg(d,e){if(e===0)return d===0?0:null
return(d-e)/e*100},
dA1(){return new C.Fp(null)},
dfe(d,e){var x,w=d-e
if(w===0)return"igual a antes"
x=w>0?"+":"\u2212"
return x+Math.abs(w)+" que antes"},
dff(d){var x=B.l.aE(d)
if(x===0)return null
return""+B.l.aE(Math.abs(d))+"%"},
Fp:function Fp(d){this.a=d},
aLT:function aLT(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cmg:function cmg(d){this.a=d},
cmf:function cmf(d,e){this.a=d
this.b=e},
cmj:function cmj(){},
cmi:function cmi(d){this.a=d},
cme:function cme(d){this.a=d},
cmh:function cmh(){},
aMb:function aMb(d,e,f){this.c=d
this.d=e
this.a=f},
cpK:function cpK(d,e){this.a=d
this.b=e},
XX:function XX(d,e){this.c=d
this.a=e},
bTB:function bTB(d){this.a=d},
bTC:function bTC(d){this.a=d},
afp:function afp(d,e,f){this.c=d
this.d=e
this.a=f},
Yf:function Yf(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aNa:function aNa(d){this.a=d},
crr:function crr(d){this.a=d},
crt:function crt(d){this.a=d},
crs:function crs(d){this.a=d},
dkp(d){var x,w,v,u,t
if(d<=0)return 1
x=Math.pow(10,B.l.eR(Math.log(d)/2.302585092994046))
for(w=[1,2,2.5,5,10],v=w.length,u=0;u<v;++u){t=w[u]*x
if(t>=d)return t}return 10*x},
ddq(d,e,f){return new C.a9Q(f,e,d,null)},
a5_:function a5_(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aJX:function aJX(){this.c=this.a=this.d=null},
cau:function cau(d,e,f){this.a=d
this.b=e
this.c=f},
caA:function caA(d,e){this.a=d
this.b=e},
cay:function cay(d,e){this.a=d
this.b=e},
cax:function cax(d,e){this.a=d
this.b=e},
caw:function caw(d){this.a=d},
cav:function cav(d){this.a=d},
caz:function caz(){},
aSn:function aSn(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aJY:function aJY(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
caB:function caB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a9Q:function a9Q(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aQx:function aQx(){this.c=this.a=this.d=null},
cAz:function cAz(d,e){this.a=d
this.b=e},
cAy:function cAy(d,e){this.a=d
this.b=e}},D,N
A=c[0]
B=c[2]
E=c[375]
G=c[377]
H=c[376]
I=c[280]
K=c[231]
F=c[278]
L=c[176]
M=c[241]
C=a.updateHolder(c[41],C)
D=c[374]
N=c[259]
C.Fp.prototype={
P(){return new C.aLT(B.pI)}}
C.aLT.prototype={
t(d){var x=this,w=null,v=x.gR().F($.an7().$1(x.w),y.B),u=B.qv.C(0,new A.X(0,A.aP(d,B.b3,y.w).w.r.b,0,0))
return A.cS(w,B.bu,A.bG(!1,A.db(A.a([D.bMC,new A.N(I.v9,new C.aMb(x.w,new C.cmg(x),w),w),A.i8(v,new C.cmh(),new C.cmi(x),new C.cmj(),!1,!0,!1),D.cqA],y.p),w,u,w,!1,!1),w,B.a0,!1),!0,w)}}
C.aMb.prototype={
t(d){var x,w,v,u=A.a([],y.D)
for(x=this.c,w=0;w<3;++w){v=D.bvj[w]
u.push(new A.f8(v.c,v===x,null,new C.cpK(this,v),null))}return L.tv(u,0)}}
C.XX.prototype={
aip(d){return this.c.a===B.nf?B.b8[A.ap(d)-1]+" "+A.aB(d):""+A.aw(d)+" "+B.b8[A.ap(d)-1]},
bot(){var x,w,v=this.c,u=v.d,t=u.length,s=A.ex([0,t/3|0,B.j.aM(2*t,3),t-1],y.S),r=A.a([],y.s)
for(v=v.a===B.nf,x=0;x<t;++x){if(s.u(0,x))if(v)w=B.b8[A.ap(u[x].a)-1]
else{w=u[x].a
w=""+A.aw(w)+"/"+A.ap(w)}else w=""
r.push(w)}return r},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o="Reservas",n=q.c,m=n.b,l=n.c,k=C.dKg(m,l),j=m===0&&n.x===0&&n.f===0,i=A.a5(22),h=A.b_(B.be,1),g=A.h(A.aM(m,!1),p,p,p,p,B.n_,p,p),f=y.p,e=A.a([],f)
if(k!=null&&C.dff(k)!=null){x=k>=0
w=x?"+":"\u2212"
v=C.dff(k)
x=x?B.dd:B.dG
e.push(new A.ei(w+A.p(v),x,p))}e.push(new A.ei("vs. "+A.aM(l,!1)+" antes",B.dG,p))
l=A.y(p,A.w(A.a([D.cgl,B.aw,g,B.ad,A.ep(B.bm,e,B.q,B.bt,6,6)],f),B.G,B.h,B.k),B.q,p,p,new A.S(B.t,p,h,i,p,p,B.z),p,p,p,B.cp,p,p,1/0)
i=y.n
h=A.a([],i)
for(g=n.d,e=g.length,u=0;u<g.length;g.length===e||(0,A.I)(g),++u)h.push(g[u].b)
g=A.a([],i)
for(e=n.e,x=e.length,u=0;u<e.length;e.length===x||(0,A.I)(e),++u)g.push(e[u].b)
h=A.a([new C.a5_(h,g,q.bot(),C.dS1(),new C.bTB(q),p),B.aC,D.bVM],f)
if(j)h.push(D.aCg)
g=n.f
e=C.dfe(g,n.r)
x=n.x
w=""+x
v=C.dfe(x,n.y)
t=B.l.aE((x===0?0:n.as/x)*100)
s=n.as
m=A.a([new A.T6(A.a([new A.ol(o,""+g,e,p),new A.ol("Pedidos",w,v,p),new A.ol("Convers\xe3o",""+t+" %",""+s+" de "+w+" pedidos",p),new A.ol("Valor m\xe9dio",A.aM(g===0?0:m/g,!1),"por reserva",p)],y.Q),p)],f)
i=A.a([],i)
for(g=n.at,e=g.length,u=0;u<g.length;g.length===e||(0,A.I)(g),++u)i.push(g[u].b)
e=A.a([],y.s)
for(w=g.length,u=0;u<g.length;g.length===w||(0,A.I)(g),++u){v=g[u].a
e.push(""+A.aw(v)+"/"+A.ap(v))}i=A.a([C.ddq(new C.bTC(q),e,i),D.aCf],f)
x=A.a([new C.Yf("Pedidos recebidos",x,x,p),B.aB,new C.Yf("Propostas enviadas",n.Q,x,p),B.aB,new C.Yf(o,s,x,p)],f)
g=n.ax
e=g==null
if(e)w="\u2014"
else{w=B.l.a5(g,1)
w=A.aU(w,".",",")}w=A.h(w,p,p,p,p,B.h_,p,p)
v=A.a([],f)
for(r=1;r<=5;++r){t=e?0:g
v.push(A.b1(t>=r-0.25?B.f0:B.eJ,B.y,p,p,18))}g=A.H(v,B.u,B.h,B.k,0,p)
n=n.ay
if(n===0)n="Ainda sem avalia\xe7\xf5es"
else{e=n===1?"avalia\xe7\xe3o":"avalia\xe7\xf5es"
e=""+n+" "+e
n=e}return new A.N(K.kP,A.w(A.a([l,new A.c3("Receita",p,h,16,p),new A.c3("N\xfameros",p,m,16,p),new A.c3("Pedidos por semana",p,i,16,p),new A.c3("Do pedido \xe0 reserva",p,x,16,p),new A.c3("Avalia\xe7\xf5es",p,A.a([A.H(A.a([w,B.d3,A.Z(A.w(A.a([g,B.aJ,A.h(n,p,p,p,p,B.K,p,p)],f),B.G,B.h,B.k),1)],f),B.u,B.h,B.k,0,p)],f),16,p)],f),B.G,B.h,B.k),p)}}
C.afp.prototype={
t(d){var x,w,v,u,t=null
if(this.c){x=y.p
w=A.a([],x)
for(v=0;v<3;++v){u=A.a([A.y(t,t,B.q,E.up,t,t,t,2,t,t,t,t,4)],x)
if(v<2)u.push(H.a93)
B.e.n(w,u)}x=A.H(w,B.u,B.h,B.k,0,t)}else x=A.y(t,t,B.q,$.aC,t,t,t,t,t,t,t,t,t)
return A.H(A.a([A.aA(x,2,16),B.b7,A.h(this.d,t,t,t,t,B.bp,t,t)],y.p),B.u,B.h,B.I,0,t)}}
C.Yf.prototype={
t(d){var x,w,v,u=this,t=null,s=u.e,r=s===0?0:u.d/s
s=u.c
x=""+u.d
w=""+B.l.aE(r*100)
v=y.p
return A.bq(t,t,t,A.w(A.a([A.H(A.a([A.Z(A.h(s,t,t,t,t,B.zB,t,t),1),A.h(x,t,t,t,t,B.dA,t,t),A.h(", "+w+"%",t,t,t,t,B.K,t,t)],v),B.u,B.h,B.k,0,t),B.aC,new A.kL(r,10,t,B.c9,t)],v),B.G,B.h,B.k),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,s+": "+x+", "+w+"%",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a8,t)}}
C.aNa.prototype={
ba(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=e.F($.zu(),y.h),h=i.gv(i)
if(h!=null)i=!h.a&&!h.b
else i=!0
if(i)return B.a7
x=$.aC
if(!h.b){i=A.a5(22)
w=A.a5(22)
v=A.b_(B.be,1)
return new A.N(F.qA,A.fy(!1,i,!0,A.y(j,A.H(A.a([A.b1(B.mk,x,j,j,j),B.ae,D.aAo,B.vQ],y.p),B.u,B.h,B.k,0,j),B.q,j,j,new A.S(B.t,j,v,w,j,j,B.z),j,j,j,B.bs,j,j,j),j,!0,j,j,j,j,j,j,j,j,new C.crr(d),j,j,j,j,j,j,j),j)}i=e.F($.d6j(),y.H)
u=i.gv(i)
if(u==null||!u.a)return B.a7
i=u.c
t=i===0?j:B.l.aE((u.b-i)/i*100)
i=u.b
s=i===0?j:B.l.aE(u.e/i*100)
r=new C.crt(x)
w=y.p
v=A.H(A.a([A.b1(B.vK,x,j,j,18),B.b7,D.cbx],w),B.u,B.h,B.k,0,j)
if(t==null)q=j
else{q=t>=0?"+":""
q=q+A.p(t)+"% vs. 30 dias antes"}q=A.H(A.a([r.$3("Visitas ao perfil",""+i,q),B.ag,r.$2("Come\xe7aram um pedido",""+u.d)],w),B.u,B.h,B.k,0,j)
i=u.e
p=s==null?j:A.p(s)+"% das visitas"
p=A.a([v,B.V,q,B.ad,A.H(A.a([r.$3("Pedidos recebidos",""+i,p),B.ag,r.$2("Cliques no destaque",""+u.f)],w),B.u,B.h,B.k,0,j)],w)
i=u.r
if(i.length!==0){v=A.a5(22)
q=A.b_(B.be,1)
o=A.a([],y.n)
for(n=i.length,m=0;m<i.length;i.length===n||(0,A.I)(i),++m)o.push(i[m].b)
n=A.a([],y.s)
for(l=i.length,m=0;m<i.length;i.length===l||(0,A.I)(i),++m){k=i[m].a
n.push(""+A.aw(k)+"/"+A.ap(k))}B.e.n(p,A.a([B.V,A.y(j,C.ddq(new C.crs(u),n,o),B.q,j,j,new A.S(B.t,j,q,v,j,j,B.z),j,j,j,D.at3,j,j,j)],w))}return new A.N(F.qA,A.w(p,B.G,B.h,B.k),j)}}
C.a5_.prototype={
P(){return new C.aJX()},
azZ(d){return this.f.$1(d)},
buj(d){return this.r.$1(d)}}
C.aJX.prototype={
aiV(d,e){var x=this.a.c.length
if(x<2)return
this.p(new C.cau(this,B.l.ag((d.a-40)/(e-40-8),0,1),x))},
t(d){return A.jo(new C.caA(this,this.d))}}
C.aSn.prototype={
t(d){var x=null,w=A.a5(12),v=A.h(this.d,x,x,x,x,B.lt,x,x),u=this.e,t=this.c
return A.y(x,A.w(A.a([v,A.h(u==null?t:t+", antes "+u,x,x,x,x,D.c6n,x,x)],y.p),B.G,B.h,B.I),B.q,x,x,new A.S(B.y,x,x,w,x,x,B.z),x,x,x,D.asO,x,x,x)}}
C.aJY.prototype={
aZ(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=e.b,a1=a0.length,a2=A.W(a0,y.i),a3=e.c
B.e.n(a2,a3)
x=C.dkp(B.e.cV(a2,0,B.kC))
a2=a5.a
w=a5.b
v=w-10-22
u=new C.caB(a1,a2-40-8,v,x)
$.aD()
t=A.b9()
t.r=B.c9.gv(0)
t.c=1
for(s=[0,0.5,1],r=s.length,q=a2-8,p=e.e,o=0;o<r;++o){n=s[o]
m=10+v*(1-n)
a4.lH(new A.M(40,m),new A.M(q,m),t)
e.aiW(a4,p.$1(x*n),new A.M(34,m),B.cV)}s=e.d
w-=8
l=0
for(;;){if(!(l<s.length&&l<a1))break
A:{r=s[l]
if(r.length===0)break A
e.aiW(a4,r,new A.M(u.$2(l,0).a,w),B.a4)}++l}if(a1<2)return
w=a3.length
if(w===a1){w=$.aD()
s=A.a([],y.v)
k=new A.cI(w.r,B.aO,d,d,s)
k.ao(new A.f9(u.$2(0,a3[0]).a,u.$2(0,a3[0]).b))
for(l=1;l<a1;++l){w=new A.cW(u.$2(l,a3[l]).a,u.$2(l,a3[l]).b)
s.push(w)
r=k.f
if(r!=null)w.f0(r)
k.ls()}$.aD()
a3=A.b9()
a3.r=E.up.gv(0)
a3.c=2
a3.b=B.bL
a3.d=B.jr
e.aXk(a4,k,a3)}a3=$.aD()
w=A.a([],y.v)
j=new A.cI(a3.r,B.aO,d,d,w)
j.ao(new A.f9(u.$2(0,a0[0]).a,u.$2(0,a0[0]).b))
for(l=1;l<a1;++l){a3=new A.cW(u.$2(l,a0[l]).a,u.$2(l,a0[l]).b)
w.push(a3)
s=j.f
if(s!=null)a3.f0(s)
j.ls()}i=A.arf(j)
h=a1-1
i.ao(new A.cW(u.$2(h,0).a,u.$2(h,0).b))
i.ao(new A.cW(u.$2(0,0).a,u.$2(0,0).b))
i.ao(new A.lI())
$.aD()
a3=A.b9()
w=10+v
a3.su9(new A.ku(B.dC,B.fg,B.dY,A.a([$.aC.cg(0.18),$.aC.cg(0)],y.O),d,d).a9I(0,new A.ad(0,10,0+a2,w)))
a4.dF(i,a3)
a3=A.b9()
a3.r=$.aC.gv(0)
a3.c=2
a3.b=B.bL
a3.e=B.mV
a3.d=B.jr
a4.dF(j,a3)
g=e.f
a2=g==null
h=a2?h:g
f=u.$2(h,a0[h])
if(!a2){a0=f.a
a2=A.b9()
a2.r=B.a_.cg(0.4).gv(0)
a2.c=1
a4.lH(new A.M(a0,10),new A.M(a0,w),a2)}a0=A.b9()
a0.r=B.t.gv(0)
a4.fh(f,6,a0)
a0=A.b9()
a0.r=$.aC.gv(0)
a4.fh(f,4,a0)},
aXk(d,e,f){var x,w,v,u,t,s,r,q,p
for(x=A.arf(e),w=A.a([],y.L),v=new A.a32(x,!1,w),u=x.a,t=y.v;v.q();){s=v.c
if(s===0||v.f)A.ah(A.ja('PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".'));--s
r=new A.SH(v,s)
q=0
for(;;){v.F8()
p=w[s].b
p===$&&A.b()
if(!(q<p.a.length()))break
v.F8()
p=w[s].b
p===$&&A.b()
p=Math.min(q+4,p.a.length())
d.dF(new A.cI(u,x.b,null,new A.l8([r,q,p,!0]),A.a([],t)),f)
q+=8}}},
aiW(d,e,f,g){var x,w,v=null,u=A.GD(v,B.hm,v,v,v,A.dH(v,v,v,v,v,v,v,v,v,D.c3Y,e),B.az,B.bT,v,B.kD,B.d4)
u.BF()
x=f.a
switch(g.a){case 1:x-=u.b.c
break
case 2:x-=u.b.c/2
break
default:break}w=u.b.a.c
u.aZ(d,new A.M(x,f.b-w.gaY(w)/2))},
e2(d){return d.b!==this.b||d.c!==this.c||d.f!=this.f}}
C.a9Q.prototype={
P(){return new C.aQx()},
Xy(d){return this.e.$1(d)}}
C.aQx.prototype={
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=C.dkp(B.e.cV(q.a.c,0,B.kC)),n=q.d
if(n==null)n=q.a.c.length-1
q.a.toString
x=y.p
w=A.a([],x)
for(v=0;u=q.a,v<u.c.length;++v){u=u.Xy(v)
t=A.a([],x)
s=v===n
if(s)t.push(new A.N(B.nQ,A.h(B.l.a5(q.a.c[v],0),p,p,p,p,D.c6a,p,p),p))
r=Math.max(3,80*q.a.c[v]/o)
t.push(A.eY(p,p,p,B.aK,new A.S(s?$.aC:D.ako,p,p,B.Bm,p,p,B.z),B.jQ,p,r,p,p,p))
t.push(B.aC)
t.push(A.h(q.a.d[v],p,p,p,p,G.IW,p,p))
t=A.d4(B.by,new A.N(M.Df,A.w(t,B.u,B.k5,B.k),p),B.a2,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.cAz(q,v),p,p,p,p,p,p,!1,B.b1)
w.push(new A.bx(1,B.al,new A.kx(new A.pV(p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,u,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.a8,p,p,p,p),!1,!1,p,!1,!1,t,p),p))}return A.aA(A.H(w,B.d_,B.h,B.k,0,p),120,p)}}
var z=a.updateTypes(["XX(vF)","c(V)"])
C.cmg.prototype={
$1(d){var x=this.a
return x.p(new C.cmf(x,d))},
$S:1551}
C.cmf.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cmj.prototype={
$0(){return D.bMb},
$S:102}
C.cmi.prototype={
$2(d,e){return new A.N(B.NI,new A.jh("N\xe3o foi poss\xedvel carregar os resultados.",new C.cme(this.a),null),null)},
$S:286}
C.cme.prototype={
$0(){var x=this.a
return x.gR().aj($.an7().$1(x.w))},
$S:0}
C.cmh.prototype={
$1(d){return new C.XX(d,null)},
$S:z+0}
C.cpK.prototype={
$0(){return this.a.d.$1(this.b)},
$S:0}
C.bTB.prototype={
$1(d){var x=this.a
return x.aip(x.c.d[d].a)},
$S:31}
C.bTC.prototype={
$1(d){var x=this.a,w=x.c.at
return"Semana de "+x.aip(w[d].a)+": "+B.l.aE(w[d].b)+" pedidos"},
$S:31}
C.crr.prototype={
$0(){return A.ac(this.a).ad("/partner-pro",null,y.X)},
$S:0}
C.crt.prototype={
$3(d,e,f){var x=null,w=A.a5(22),v=A.b_(B.be,1),u=A.a([A.h(d,x,x,x,x,B.km,x,x),B.aw,A.h(e,x,x,x,x,D.c6U,x,x)],y.p)
if(f!=null)u.push(A.h(f,x,x,x,x,A.aL(x,x,this.a,x,x,x,x,x,x,x,x,12,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x))
return A.Z(A.y(x,A.w(u,B.G,B.h,B.k),B.q,x,x,new A.S(B.t,x,v,w,x,x,B.z),x,x,x,B.d0,x,x,x),1)},
$2(d,e){return this.$3(d,e,null)},
$S:1552}
C.crs.prototype={
$1(d){var x=this.a.r[d],w=x.a
return"Semana de "+A.aw(w)+"/"+A.ap(w)+": "+x.b+" visitas"},
$S:31}
C.cau.prototype={
$0(){return this.a.d=B.l.aE(this.b*(this.c-1))},
$S:0}
C.caA.prototype={
$2(d,e){var x,w,v,u,t=null,s=e.b,r=this.a,q=r.a,p=this.b
q=A.a([A.h6(t,t,t,new C.aJY(q.c,q.d,q.e,q.f,p,t),new A.ag(s,170))],y.p)
if(p!=null){x=r.a
w=x.c.length
w=w<2?0:-1+2*p/(w-1)
x=x.buj(p)
v=r.a
v=v.azZ(v.c[p])
u=r.a
p=u.azZ(u.d[p])
q.push(A.ca(t,new A.dn(new A.fF(w,-1),t,t,new C.aSn(x,v,p,t),t),t,t,0,0,0,t))}return A.bq(t,t,t,A.d4(t,A.bH(B.ar,q,B.q,B.ay,t),B.a2,!1,t,t,t,t,new C.caw(r),t,new C.cax(r,s),t,t,t,t,t,t,t,t,t,t,t,t,new C.cay(r,s),new C.caz(),t,t,t,!1,B.b1),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,"Gr\xe1fico de linha",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a8,t)},
$S:1553}
C.cay.prototype={
$1(d){return this.a.aiV(d.b,this.b)},
$S:55}
C.cax.prototype={
$1(d){return this.a.aiV(d.b,this.b)},
$S:35}
C.caw.prototype={
$1(d){var x=this.a
return x.p(new C.cav(x))},
$S:49}
C.cav.prototype={
$0(){return this.a.d=null},
$S:0}
C.caz.prototype={
$1(d){},
$S:101}
C.caB.prototype={
$2(d,e){var x=this,w=x.a
return new A.M(40+(w<2?0:x.b*d/(w-1)),10+x.c*(1-e/x.d))},
$S:1554}
C.cAz.prototype={
$0(){var x=this.a
return x.p(new C.cAy(x,this.b))},
$S:0}
C.cAy.prototype={
$0(){return this.a.d=this.b},
$S:0};(function installTearOffs(){var x=a._static_1
x(C,"dS1","dJR",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Fp,A.dK)
x(C.aLT,A.dF)
w(A.bE,[C.cmg,C.cmh,C.bTB,C.bTC,C.crt,C.crs,C.cay,C.cax,C.caw,C.caz])
w(A.bU,[C.cmf,C.cmj,C.cme,C.cpK,C.crr,C.cau,C.cav,C.cAz,C.cAy])
w(A.cN,[C.cmi,C.caA,C.caB])
w(A.G,[C.aMb,C.XX,C.afp,C.Yf,C.aSn])
x(C.aNa,A.eT)
w(A.J,[C.a5_,C.a9Q])
w(A.a1,[C.aJX,C.aQx])
x(C.aJY,A.v1)})()
A.bI(b.typeUniverse,JSON.parse('{"XX":{"G":[],"e":[],"f":[]},"Fp":{"J":[],"e":[],"f":[]},"aLT":{"a1":["Fp"]},"aMb":{"G":[],"e":[],"f":[]},"afp":{"G":[],"e":[],"f":[]},"Yf":{"G":[],"e":[],"f":[]},"aNa":{"J":[],"e":[],"f":[]},"a5_":{"J":[],"e":[],"f":[]},"a9Q":{"J":[],"e":[],"f":[]},"aJX":{"a1":["a5_"]},"aSn":{"G":[],"e":[],"f":[]},"aJY":{"aY":[]},"aQx":{"a1":["a9Q"]}}'))
var y=(function rtii(){var x=A.C
return{B:x("av<vF>"),h:x("av<vG>"),H:x("av<FK>"),L:x("r<cZP>"),O:x("r<a_>"),Q:x("r<ol>"),D:x("r<f8>"),v:x("r<h1>"),s:x("r<c>"),p:x("r<e>"),n:x("r<V>"),w:x("dM"),i:x("V"),S:x("v"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.ako=new A.a_(1,0.788235294117647,0.8274509803921568,0.6901960784313725,B.B)
D.asO=new A.X(10,6,10,6)
D.at3=new A.X(14,16,14,10)
D.c5A=new A.O(!0,B.y,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cjV=new A.D("Com o Premium v\xeas as visitas ao teu perfil por semana, quantos come\xe7aram um pedido e a convers\xe3o.",null,D.c5A,null,null,null,null,null,null,null)
D.aAo=new A.bx(1,B.al,D.cjV,null)
D.aCf=new A.hy("\xdaltimas 8 semanas.",8,null)
D.aCg=new A.hy("Ainda sem pedidos nem reservas neste per\xedodo.",10,null)
D.ae4=new A.uM("7 dias",7,0,"week")
D.bvj=x([D.ae4,B.pI,B.nf],A.C("r<uM>"))
D.bZA=new A.l_(null,180,20,B.hb,0,null)
D.buA=x([B.zc,B.V,B.zc,B.bo,D.bZA],y.p)
D.apP=new A.iB(B.av,B.h,B.k,B.u,null,B.cc,null,0,D.buA,null)
D.bMb=new A.N(B.ap,D.apP,null)
D.bMC=new A.lU("Resultados",null,!0,null,20,!0,null)
D.cpx=new C.afp(!1,"Este per\xedodo",null)
D.cpw=new C.afp(!0,"Per\xedodo anterior",null)
D.bwF=x([D.cpx,B.iC,D.cpw],y.p)
D.bVM=new A.lm(B.bK,B.h,B.k,B.u,null,B.cc,null,0,D.bwF,null)
D.c3Y=new A.O(!0,B.a_,null,"LouisGeorgeCafe",B.cH,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c6a=new A.O(!0,B.y,null,null,null,null,11,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c6n=new A.O(!0,N.Mh,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c6U=new A.O(!0,B.y,null,null,null,null,24,B.ed,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbx=new A.D("Premium, \xfaltimos 30 dias",null,B.b2,null,null,null,null,null,null,null)
D.cgl=new A.D("RECEITA, RESERVAS CONFIRMADAS",null,B.aF,null,null,null,null,null,null,null)
D.cqA=new C.aNa(null)})()};
(a=>{a["fiUOm4/Zo623vMEKDhmGPL6ndjI="]=a.current})($__dart_deferred_initializers__);