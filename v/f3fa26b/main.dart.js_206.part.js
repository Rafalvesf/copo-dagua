((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
d3L(d,e,f,g){return new B.L1(d,e,f,g,null)},
bfH(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.az(0,e)
w=f.az(0,e)
return e.an(0,w.rm(A.al(x.Nw(w)/t,0,1)))},
dBT(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.az(0,q),o=e.b,n=o.az(0,q),m=e.d,l=m.az(0,q),k=p.Nw(n),j=n.Nw(n),i=p.Nw(l),h=l.Nw(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bfH(d,q,o),B.bfH(d,o,x),B.bfH(d,x,m),B.bfH(d,m,q)]
v=A.du()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bh()},
dIy(){var x=A.fV()
return new B.aDy(x,$.ab())},
dlp(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dmY(d,e){var x,w,v,u,t,s,r=new A.dm(new Float64Array(16))
r.cc(d)
r.l7(r)
x=e.a
w=e.b
v=new A.ev(new Float64Array(3))
v.he(x,w,0)
v=r.mR(v)
u=e.c
t=new A.ev(new Float64Array(3))
t.he(u,w,0)
t=r.mR(t)
w=e.d
s=new A.ev(new Float64Array(3))
s.he(u,w,0)
s=r.mR(s)
u=new A.ev(new Float64Array(3))
u.he(x,w,0)
u=r.mR(u)
x=new A.ev(new Float64Array(3))
x.cc(v)
w=new A.ev(new Float64Array(3))
w.cc(t)
v=new A.ev(new Float64Array(3))
v.cc(s)
t=new A.ev(new Float64Array(3))
t.cc(u)
return new B.a8p(x,w,v,t)},
dld(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.T,w=0;w<4;++w){v=r[w]
u=B.dBT(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.N(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.N(x.a,t)}return B.d7a(x)},
d7a(d){return new A.N(A.jj(C.l.a5(d.a,9)),A.jj(C.l.a5(d.b,9)))},
dP9(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bw:C.aw},
L1:function L1(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
afW:function afW(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.es$=f
_.bH$=g
_.c=_.a=null},
c9o:function c9o(){},
aKv:function aKv(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aDy:function aDy(d,e){var _=this
_.a=d
_.X$=0
_.a_$=e
_.aF$=_.b7$=0},
afh:function afh(d,e){this.a=d
this.b=e},
bnU:function bnU(d,e){this.a=d
this.b=e},
am1:function am1(){},
a8p:function a8p(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[186],B)
D=c[450]
B.L1.prototype={
O(){var x=null,w=y.z
return new B.afW(new A.ci(x,w),new A.ci(x,w),x,x)}}
B.afW.prototype={
gdX(){var x=this.d
if(x===$){this.a.toString
x=B.dIy()
this.d=x}return x},
gRd(){var x,w=$.aA.a8$.x.h(0,this.e).gaM()
w.toString
x=y.g.a(w).gN(0)
return this.a.f.YW(new A.ad(0,0,0+x.a,0+x.b))},
gWd(){var x=$.aA.a8$.x.h(0,this.f).gaM()
x.toString
x=y.g.a(x).gN(0)
return new A.ad(0,0,0+x.a,0+x.b)},
E9(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.T)){x=new A.dm(new Float64Array(16))
x.cc(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dm(new Float64Array(16))
w.cc(a0)
w.e9(a1.a,a1.b,0,1)
v=B.dmY(w,d.gWd())
if(d.gRd().gaBA(0))return w
x=d.gRd()
u=d.ay
t=A.fV()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.e9(q/2,o/2,0,1)
t.tO(u)
t.e9(-q/2,-o/2,0,1)
u=new A.ev(new Float64Array(3))
u.he(r,x,0)
u=t.mR(u)
q=new A.ev(new Float64Array(3))
q.he(s,x,0)
q=t.mR(q)
x=new A.ev(new Float64Array(3))
x.he(s,p,0)
x=t.mR(x)
s=new A.ev(new Float64Array(3))
s.he(r,p,0)
s=t.mR(s)
r=new Float64Array(3)
new A.ev(r).cc(u)
u=new Float64Array(3)
new A.ev(u).cc(q)
q=new Float64Array(3)
new A.ev(q).cc(x)
x=new Float64Array(3)
new A.ev(x).cc(s)
s=r[0]
p=u[0]
o=q[0]
n=x[0]
m=Math.min(s,Math.min(p,Math.min(o,n)))
r=r[1]
u=u[1]
q=q[1]
x=x[1]
l=Math.min(r,Math.min(u,Math.min(q,x)))
k=Math.max(s,Math.max(p,Math.max(o,n)))
j=Math.max(r,Math.max(u,Math.max(q,x)))
x=new A.ev(new Float64Array(3))
x.he(m,l,0)
u=new A.ev(new Float64Array(3))
u.he(k,l,0)
s=new A.ev(new Float64Array(3))
s.he(k,j,0)
r=new A.ev(new Float64Array(3))
r.he(m,j,0)
q=new A.ev(new Float64Array(3))
q.cc(x)
x=new A.ev(new Float64Array(3))
x.cc(u)
u=new A.ev(new Float64Array(3))
u.cc(s)
s=new A.ev(new Float64Array(3))
s.cc(r)
i=new B.a8p(q,x,u,s)
h=B.dld(i,v)
if(h.l(0,C.T))return w
x=w.a0C().a
u=x[0]
x=x[1]
g=a0.CQ()
u-=h.a*g
x-=h.b*g
f=new A.dm(new Float64Array(16))
f.cc(a0)
s=new A.ev(new Float64Array(3))
s.he(u,x,0)
f.afQ(s)
e=B.dld(i,B.dmY(f,d.gWd()))
if(e.l(0,C.T))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dm(new Float64Array(16))
x.cc(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dm(new Float64Array(16))
s.cc(a0)
r=new A.ev(new Float64Array(3))
r.he(u,x,0)
s.afQ(r)
return s},
a5h(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dm(new Float64Array(16))
x.cc(d)
return x}w=q.gdX().a.CQ()
x=q.gWd()
v=q.gRd()
u=q.gWd()
t=q.gRd()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.al(s,t.ax,t.at)/w
x=new A.dm(new Float64Array(16))
x.cc(d)
x.mW(r,r,r,1)
return x},
b9t(d,e,f){var x,w,v,u
if(e===0){x=new A.dm(new Float64Array(16))
x.cc(d)
return x}w=this.gdX().nA(f)
x=new A.dm(new Float64Array(16))
x.cc(d)
v=w.a
u=w.b
x.e9(v,u,0,1)
x.tO(-e)
x.e9(-v,-u,0,1)
return x},
SC(d){var x
A:{x=!0
if(D.cqJ===d){x=!1
break A}if(D.As===d){this.a.toString
break A}if(D.tY===d||d==null){this.a.toString
break A}x=null}return x},
amJ(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.As
else return D.tY},
bbh(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cZ(0)
x=v.y
x.su(0,x.a)
x=v.r
if(x!=null)x.a.a1(0,v.gT4())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cZ(0)
x=v.z
x.su(0,x.a)
x=v.w
if(x!=null)x.a.a1(0,v.gTa())
v.w=null}v.Q=v.ch=null
v.at=v.gdX().a.CQ()
v.as=v.gdX().nA(d.b)
v.ax=v.ay},
bbj(d){var x,w,v,u,t,s,r=this,q=r.gdX().a.CQ(),p=r.x=d.c,o=r.gdX().nA(p),n=r.ch
if(n===D.tY)n=r.ch=r.amJ(d)
else if(n==null){n=r.amJ(d)
r.ch=n}if(!r.SC(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdX().su(0,r.a5h(r.gdX().a,n*d.d/q))
x=r.gdX().nA(p)
n=r.gdX()
w=r.gdX().a
v=r.as
v.toString
n.su(0,r.E9(w,x.az(0,v)))
u=r.gdX().nA(p)
p=r.as
p.toString
if(!B.d7a(p).l(0,B.d7a(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdX().su(0,r.b9t(r.gdX().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dP9(n,o)}n=r.as
n.toString
s=o.az(0,n)
r.gdX().su(0,r.E9(r.gdX().a,s))
r.as=r.gdX().nA(p)
break}r.a.toString},
bbf(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a1(0,l.gT4())
x=l.w
if(x!=null)x.a.a1(0,l.gTa())
x=l.y
x===$&&A.b()
x.su(0,x.a)
x=l.z
x===$&&A.b()
x.su(0,x.a)
x=l.ch
if(!l.SC(x)){l.Q=null
return}A:{if(D.tY===x){x=d.a.a
if(x.gex()<50){l.Q=null
return}w=l.gdX().a.a0C().a
v=w[0]
w=w[1]
l.a.toString
u=A.att(0.0000135,v,x.a,0,C.fE)
l.a.toString
t=A.att(0.0000135,w,x.b,0,C.fE)
x=x.gex()
l.a.toString
s=B.dlp(x,0.0000135,10)
x=u.gGi()
r=t.gGi()
q=y.A
p=q.i("fM<bv.T>")
o=l.y
l.r=new A.bm(o,new A.fM(new A.ku(C.nJ),new A.bI(new A.N(v,w),new A.N(x,r),q),p),p.i("bm<bv.T>"))
o.e=A.dZ(0,0,0,C.l.aC(s*1000),0,0)
o.al(0,l.gT4())
l.y.cB(0)
break A}if(D.As===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdX().a.CQ()
l.a.toString
m=A.att(0.0026999999999999997,n,x/10,0,C.fE)
l.a.toString
s=B.dlp(w,0.0000135,0.1)
x=m.iz(0,s)
w=y.f
v=w.i("fM<bv.T>")
r=l.z
l.w=new A.bm(r,new A.fM(new A.ku(C.nJ),new A.bI(n,x,w),v),v.i("bm<bv.T>"))
r.e=A.dZ(0,0,0,C.l.aC(s*1000),0,0)
r.al(0,l.gTa())
l.z.cB(0)
break A}break A}},
b7G(d){var x,w,v,u,t,s,r,q=this,p=d.gfY(),o=d.gbA(d)
if(y.l.b(d)){x=d.ge1(d)===C.fh
if(x)q.a.toString
if(x){q.a.toString
x=o.an(0,d.gu6())
w=d.gu6()
v=A.MC(d.gdT(d),null,w,x)
if(!q.SC(D.tY)){q.a.toString
return}u=q.gdX().nA(p)
t=q.gdX().nA(p.az(0,v))
q.gdX().su(0,q.E9(q.gdX().a,t.az(0,u)))
q.a.toString
return}if(d.gu6().b===0)return
x=d.gu6()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghK(d)
else return
q.a.toString
if(!q.SC(D.As))return
u=q.gdX().nA(p)
q.gdX().su(0,q.a5h(q.gdX().a,s))
r=q.gdX().nA(p)
q.gdX().su(0,q.E9(q.gdX().a,r.az(0,u)))
q.a.toString},
b4s(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a1(0,r.gT4())
r.r=null
q=r.y
q.su(0,q.a)
return}q=r.gdX().a.a0C().a
x=q[0]
q=q[1]
w=r.gdX()
v=r.gdX().a
u=r.gdX()
t=r.r
s=t.b
t=t.a
w.su(0,r.E9(v,u.nA(s.aH(0,t.gu(t))).az(0,r.gdX().nA(new A.N(x,q)))))},
b5I(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a1(0,s.gTa())
s.w=null
r=s.z
r.su(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aH(0,r.gu(r))
r=s.gdX().a.CQ()
x=s.gdX()
v=s.x
v===$&&A.b()
u=x.nA(v)
s.gdX().su(0,s.a5h(s.gdX().a,w/r))
t=s.gdX().nA(s.x)
s.gdX().su(0,s.E9(s.gdX().a,t.az(0,u)))},
b6M(){this.p(new B.c9o())},
af(){var x=this,w=null
x.ar()
x.y=A.cv(w,w,w,w,x)
x.z=A.cv(w,w,w,w,x)
x.gdX().al(0,x.gaod())},
bk(d){this.bD(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdX().a1(0,x.gaod())
x.a.toString
w=x.gdX()
w.a_$=$.ab()
w.X$=0
x.aR3()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdX().a
w=u.a.w
v=new B.aKv(w,u.e,C.x,!0,x,t,t)
return A.AZ(C.fT,A.d0(C.bv,v,C.a2,!1,t,t,t,t,t,t,t,t,t,t,u.gbbe(),u.gbbg(),u.gbbi(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.N(0,-0.005)),u.f,t,t,t,u.gb7F(),t)}}
B.aKv.prototype={
t(d){var x=this,w=A.Ce(x.w,new A.fF(x.c,x.d),null,x.r,!0)
return A.t5(w,x.e,null)}}
B.aDy.prototype={
nA(d){var x=this.a,w=new A.dm(new Float64Array(16))
if(w.l7(x)===0)A.ah(A.h2(x,"other","Matrix cannot be inverted"))
x=new A.ev(new Float64Array(3))
x.he(d.a,d.b,0)
x=w.mR(x).a
return new A.N(x[0],x[1])}}
B.afh.prototype={
J(){return"_GestureType."+this.b}}
B.bnU.prototype={
J(){return"PanAxis."+this.b}}
B.am1.prototype={
bU(){this.cv()
this.cS()
this.fR()},
m(){var x=this,w=x.bH$
if(w!=null)w.a1(0,x.gfF())
x.bH$=null
x.a9()}}
B.a8p.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a8p&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a9C)","~(a9D)","~(Ws)","~(mx)"])
B.c9o.prototype={
$0(){},
$S:0};(function aliases(){var x=B.am1.prototype
x.aR3=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.afW.prototype,"gbbg","bbh",1)
x(v,"gbbi","bbj",2)
x(v,"gbbe","bbf",3)
x(v,"gb7F","b7G",4)
w(v,"gT4","b4s",0)
w(v,"gTa","b5I",0)
w(v,"gaod","b6M",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.L1,A.I)
w(B.am1,A.Y)
w(B.afW,B.am1)
w(B.c9o,A.bQ)
w(B.aKv,A.G)
w(B.aDy,A.cU)
v(A.fo,[B.afh,B.bnU])
w(B.a8p,A.P)
x(B.am1,A.hF)})()
A.bC(b.typeUniverse,JSON.parse('{"L1":{"I":[],"e":[],"h":[]},"afW":{"Y":["L1"]},"aKv":{"G":[],"e":[],"h":[]},"aDy":{"cU":["dm"],"b_":[]}}'))
var y={z:A.D("ci<Y<I>>"),B:A.D("MG"),l:A.D("G_"),g:A.D("am"),A:A.D("bI<N>"),f:A.D("bI<V>")};(function constants(){D.cuo=new B.bnU(3,"free")
D.tY=new B.afh(0,"pan")
D.As=new B.afh(1,"scale")
D.cqJ=new B.afh(2,"rotate")})()};
(a=>{a["1PhryBmwu8Cmlv2pUj7m/WeIo+Q="]=a.current})($__dart_deferred_initializers__);