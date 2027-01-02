((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
d32(d,e,f,g){return new B.KY(d,e,f,g,null)},
bfv(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.az(0,e)
w=f.az(0,e)
return e.al(0,w.rm(A.ak(x.Nu(w)/t,0,1)))},
dB7(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.az(0,q),o=e.b,n=o.az(0,q),m=e.d,l=m.az(0,q),k=p.Nu(n),j=n.Nu(n),i=p.Nu(l),h=l.Nu(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bfv(d,q,o),B.bfv(d,o,x),B.bfv(d,x,m),B.bfv(d,m,q)]
v=A.dt()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bh()},
dHN(){var x=A.fX()
return new B.aDr(x,$.ab())},
dkD(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dmb(d,e){var x,w,v,u,t,s,r=new A.dm(new Float64Array(16))
r.cc(d)
r.l7(r)
x=e.a
w=e.b
v=new A.eu(new Float64Array(3))
v.he(x,w,0)
v=r.mR(v)
u=e.c
t=new A.eu(new Float64Array(3))
t.he(u,w,0)
t=r.mR(t)
w=e.d
s=new A.eu(new Float64Array(3))
s.he(u,w,0)
s=r.mR(s)
u=new A.eu(new Float64Array(3))
u.he(x,w,0)
u=r.mR(u)
x=new A.eu(new Float64Array(3))
x.cc(v)
w=new A.eu(new Float64Array(3))
w.cc(t)
v=new A.eu(new Float64Array(3))
v.cc(s)
t=new A.eu(new Float64Array(3))
t.cc(u)
return new B.a8i(x,w,v,t)},
dkr(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.V,w=0;w<4;++w){v=r[w]
u=B.dB7(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.M(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.M(x.a,t)}return B.d6s(x)},
d6s(d){return new A.M(A.jh(C.l.a5(d.a,9)),A.jh(C.l.a5(d.b,9)))},
dOo(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bA:C.aw},
KY:function KY(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
afO:function afO(d,e,f,g){var _=this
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
c8R:function c8R(){},
aKo:function aKo(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aDr:function aDr(d,e){var _=this
_.a=d
_.X$=0
_.a0$=e
_.aF$=_.b7$=0},
af9:function af9(d,e){this.a=d
this.b=e},
bnH:function bnH(d,e){this.a=d
this.b=e},
alR:function alR(){},
a8i:function a8i(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[185],B)
D=c[448]
B.KY.prototype={
P(){var x=null,w=y.z
return new B.afO(new A.co(x,w),new A.co(x,w),x,x)}}
B.afO.prototype={
gdX(){var x=this.d
if(x===$){this.a.toString
x=B.dHN()
this.d=x}return x},
gRb(){var x,w=$.aC.a9$.x.h(0,this.e).gaM()
w.toString
x=y.g.a(w).gN(0)
return this.a.f.YR(new A.ad(0,0,0+x.a,0+x.b))},
gWa(){var x=$.aC.a9$.x.h(0,this.f).gaM()
x.toString
x=y.g.a(x).gN(0)
return new A.ad(0,0,0+x.a,0+x.b)},
E8(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.V)){x=new A.dm(new Float64Array(16))
x.cc(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dm(new Float64Array(16))
w.cc(a0)
w.e9(a1.a,a1.b,0,1)
v=B.dmb(w,d.gWa())
if(d.gRb().gaBu(0))return w
x=d.gRb()
u=d.ay
t=A.fX()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.e9(q/2,o/2,0,1)
t.tM(u)
t.e9(-q/2,-o/2,0,1)
u=new A.eu(new Float64Array(3))
u.he(r,x,0)
u=t.mR(u)
q=new A.eu(new Float64Array(3))
q.he(s,x,0)
q=t.mR(q)
x=new A.eu(new Float64Array(3))
x.he(s,p,0)
x=t.mR(x)
s=new A.eu(new Float64Array(3))
s.he(r,p,0)
s=t.mR(s)
r=new Float64Array(3)
new A.eu(r).cc(u)
u=new Float64Array(3)
new A.eu(u).cc(q)
q=new Float64Array(3)
new A.eu(q).cc(x)
x=new Float64Array(3)
new A.eu(x).cc(s)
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
x=new A.eu(new Float64Array(3))
x.he(m,l,0)
u=new A.eu(new Float64Array(3))
u.he(k,l,0)
s=new A.eu(new Float64Array(3))
s.he(k,j,0)
r=new A.eu(new Float64Array(3))
r.he(m,j,0)
q=new A.eu(new Float64Array(3))
q.cc(x)
x=new A.eu(new Float64Array(3))
x.cc(u)
u=new A.eu(new Float64Array(3))
u.cc(s)
s=new A.eu(new Float64Array(3))
s.cc(r)
i=new B.a8i(q,x,u,s)
h=B.dkr(i,v)
if(h.l(0,C.V))return w
x=w.a0x().a
u=x[0]
x=x[1]
g=a0.CP()
u-=h.a*g
x-=h.b*g
f=new A.dm(new Float64Array(16))
f.cc(a0)
s=new A.eu(new Float64Array(3))
s.he(u,x,0)
f.afL(s)
e=B.dkr(i,B.dmb(f,d.gWa()))
if(e.l(0,C.V))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dm(new Float64Array(16))
x.cc(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dm(new Float64Array(16))
s.cc(a0)
r=new A.eu(new Float64Array(3))
r.he(u,x,0)
s.afL(r)
return s},
a5c(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dm(new Float64Array(16))
x.cc(d)
return x}w=q.gdX().a.CP()
x=q.gWa()
v=q.gRb()
u=q.gWa()
t=q.gRb()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ak(s,t.ax,t.at)/w
x=new A.dm(new Float64Array(16))
x.cc(d)
x.mW(r,r,r,1)
return x},
b9o(d,e,f){var x,w,v,u
if(e===0){x=new A.dm(new Float64Array(16))
x.cc(d)
return x}w=this.gdX().nA(f)
x=new A.dm(new Float64Array(16))
x.cc(d)
v=w.a
u=w.b
x.e9(v,u,0,1)
x.tM(-e)
x.e9(-v,-u,0,1)
return x},
Sz(d){var x
A:{x=!0
if(D.cqd===d){x=!1
break A}if(D.Au===d){this.a.toString
break A}if(D.tX===d||d==null){this.a.toString
break A}x=null}return x},
amA(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.Au
else return D.tX},
bbb(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.d_(0)
x=v.y
x.su(0,x.a)
x=v.r
if(x!=null)x.a.a1(0,v.gT1())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.d_(0)
x=v.z
x.su(0,x.a)
x=v.w
if(x!=null)x.a.a1(0,v.gT7())
v.w=null}v.Q=v.ch=null
v.at=v.gdX().a.CP()
v.as=v.gdX().nA(d.b)
v.ax=v.ay},
bbd(d){var x,w,v,u,t,s,r=this,q=r.gdX().a.CP(),p=r.x=d.c,o=r.gdX().nA(p),n=r.ch
if(n===D.tX)n=r.ch=r.amA(d)
else if(n==null){n=r.amA(d)
r.ch=n}if(!r.Sz(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdX().su(0,r.a5c(r.gdX().a,n*d.d/q))
x=r.gdX().nA(p)
n=r.gdX()
w=r.gdX().a
v=r.as
v.toString
n.su(0,r.E8(w,x.az(0,v)))
u=r.gdX().nA(p)
p=r.as
p.toString
if(!B.d6s(p).l(0,B.d6s(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdX().su(0,r.b9o(r.gdX().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dOo(n,o)}n=r.as
n.toString
s=o.az(0,n)
r.gdX().su(0,r.E8(r.gdX().a,s))
r.as=r.gdX().nA(p)
break}r.a.toString},
bb9(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a1(0,l.gT1())
x=l.w
if(x!=null)x.a.a1(0,l.gT7())
x=l.y
x===$&&A.b()
x.su(0,x.a)
x=l.z
x===$&&A.b()
x.su(0,x.a)
x=l.ch
if(!l.Sz(x)){l.Q=null
return}A:{if(D.tX===x){x=d.a.a
if(x.gex()<50){l.Q=null
return}w=l.gdX().a.a0x().a
v=w[0]
w=w[1]
l.a.toString
u=A.ath(0.0000135,v,x.a,0,C.fE)
l.a.toString
t=A.ath(0.0000135,w,x.b,0,C.fE)
x=x.gex()
l.a.toString
s=B.dkD(x,0.0000135,10)
x=u.gGh()
r=t.gGh()
q=y.A
p=q.i("fM<bv.T>")
o=l.y
l.r=new A.bm(o,new A.fM(new A.kt(C.nD),new A.bG(new A.M(v,w),new A.M(x,r),q),p),p.i("bm<bv.T>"))
o.e=A.e0(0,0,0,C.l.aC(s*1000),0,0)
o.am(0,l.gT1())
l.y.cB(0)
break A}if(D.Au===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdX().a.CP()
l.a.toString
m=A.ath(0.0026999999999999997,n,x/10,0,C.fE)
l.a.toString
s=B.dkD(w,0.0000135,0.1)
x=m.iz(0,s)
w=y.f
v=w.i("fM<bv.T>")
r=l.z
l.w=new A.bm(r,new A.fM(new A.kt(C.nD),new A.bG(n,x,w),v),v.i("bm<bv.T>"))
r.e=A.e0(0,0,0,C.l.aC(s*1000),0,0)
r.am(0,l.gT7())
l.z.cB(0)
break A}break A}},
b7A(d){var x,w,v,u,t,s,r,q=this,p=d.gfY(),o=d.gbA(d)
if(y.l.b(d)){x=d.ge1(d)===C.ff
if(x)q.a.toString
if(x){q.a.toString
x=o.al(0,d.gu4())
w=d.gu4()
v=A.Mz(d.gdU(d),null,w,x)
if(!q.Sz(D.tX)){q.a.toString
return}u=q.gdX().nA(p)
t=q.gdX().nA(p.az(0,v))
q.gdX().su(0,q.E8(q.gdX().a,t.az(0,u)))
q.a.toString
return}if(d.gu4().b===0)return
x=d.gu4()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghM(d)
else return
q.a.toString
if(!q.Sz(D.Au))return
u=q.gdX().nA(p)
q.gdX().su(0,q.a5c(q.gdX().a,s))
r=q.gdX().nA(p)
q.gdX().su(0,q.E8(q.gdX().a,r.az(0,u)))
q.a.toString},
b4m(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a1(0,r.gT1())
r.r=null
q=r.y
q.su(0,q.a)
return}q=r.gdX().a.a0x().a
x=q[0]
q=q[1]
w=r.gdX()
v=r.gdX().a
u=r.gdX()
t=r.r
s=t.b
t=t.a
w.su(0,r.E8(v,u.nA(s.aI(0,t.gu(t))).az(0,r.gdX().nA(new A.M(x,q)))))},
b5C(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a1(0,s.gT7())
s.w=null
r=s.z
r.su(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aI(0,r.gu(r))
r=s.gdX().a.CP()
x=s.gdX()
v=s.x
v===$&&A.b()
u=x.nA(v)
s.gdX().su(0,s.a5c(s.gdX().a,w/r))
t=s.gdX().nA(s.x)
s.gdX().su(0,s.E8(s.gdX().a,t.az(0,u)))},
b6G(){this.p(new B.c8R())},
af(){var x=this,w=null
x.ar()
x.y=A.cx(w,w,w,w,x)
x.z=A.cx(w,w,w,w,x)
x.gdX().am(0,x.gao4())},
bk(d){this.bD(d)
this.a.toString
return},
n(){var x=this,w=x.y
w===$&&A.b()
w.n()
w=x.z
w===$&&A.b()
w.n()
x.gdX().a1(0,x.gao4())
x.a.toString
w=x.gdX()
w.a0$=$.ab()
w.X$=0
x.aQY()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdX().a
w=u.a.w
v=new B.aKo(w,u.e,C.x,!0,x,t,t)
return A.AZ(C.fS,A.d_(C.bv,v,C.a2,!1,t,t,t,t,t,t,t,t,t,t,u.gbb8(),u.gbba(),u.gbbc(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.M(0,-0.005)),u.f,t,t,t,u.gb7z(),t)}}
B.aKo.prototype={
t(d){var x=this,w=A.Cf(x.w,new A.fW(x.c,x.d),null,x.r,!0)
return A.qE(w,x.e,null)}}
B.aDr.prototype={
nA(d){var x=this.a,w=new A.dm(new Float64Array(16))
if(w.l7(x)===0)A.ai(A.h2(x,"other","Matrix cannot be inverted"))
x=new A.eu(new Float64Array(3))
x.he(d.a,d.b,0)
x=w.mR(x).a
return new A.M(x[0],x[1])}}
B.af9.prototype={
J(){return"_GestureType."+this.b}}
B.bnH.prototype={
J(){return"PanAxis."+this.b}}
B.alR.prototype={
bU(){this.cw()
this.cS()
this.fR()},
n(){var x=this,w=x.bH$
if(w!=null)w.a1(0,x.gfF())
x.bH$=null
x.a8()}}
B.a8i.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a8i&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a9v)","~(a9w)","~(Wq)","~(mw)"])
B.c8R.prototype={
$0(){},
$S:0};(function aliases(){var x=B.alR.prototype
x.aQY=x.n})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.afO.prototype,"gbba","bbb",1)
x(v,"gbbc","bbd",2)
x(v,"gbb8","bb9",3)
x(v,"gb7z","b7A",4)
w(v,"gT1","b4m",0)
w(v,"gT7","b5C",0)
w(v,"gao4","b6G",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.KY,A.I)
w(B.alR,A.Z)
w(B.afO,B.alR)
w(B.c8R,A.bQ)
w(B.aKo,A.G)
w(B.aDr,A.d7)
v(A.fn,[B.af9,B.bnH])
w(B.a8i,A.O)
x(B.alR,A.hD)})()
A.bD(b.typeUniverse,JSON.parse('{"KY":{"I":[],"e":[],"h":[]},"afO":{"Z":["KY"]},"aKo":{"G":[],"e":[],"h":[]},"aDr":{"d7":["dm"],"b_":[]}}'))
var y={z:A.D("co<Z<I>>"),B:A.D("MD"),l:A.D("FZ"),g:A.D("ao"),A:A.D("bG<M>"),f:A.D("bG<U>")};(function constants(){D.ctU=new B.bnH(3,"free")
D.tX=new B.af9(0,"pan")
D.Au=new B.af9(1,"scale")
D.cqd=new B.af9(2,"rotate")})()};
(a=>{a["Db4yy+iSAaewlwRtaWfRVQGwzcM="]=a.current})($__dart_deferred_initializers__);