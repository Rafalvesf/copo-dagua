((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
d31(d,e,f,g){return new B.KX(d,e,f,g,null)},
bfu(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.az(0,e)
w=f.az(0,e)
return e.al(0,w.rm(A.ak(x.Nv(w)/t,0,1)))},
dB5(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.az(0,q),o=e.b,n=o.az(0,q),m=e.d,l=m.az(0,q),k=p.Nv(n),j=n.Nv(n),i=p.Nv(l),h=l.Nv(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bfu(d,q,o),B.bfu(d,o,x),B.bfu(d,x,m),B.bfu(d,m,q)]
v=A.dt()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bh()},
dHL(){var x=A.fV()
return new B.aDp(x,$.ab())},
dkC(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dma(d,e){var x,w,v,u,t,s,r=new A.dm(new Float64Array(16))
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
return new B.a8h(x,w,v,t)},
dkq(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.U,w=0;w<4;++w){v=r[w]
u=B.dB5(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.M(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.M(x.a,t)}return B.d6r(x)},
d6r(d){return new A.M(A.jh(C.l.a5(d.a,9)),A.jh(C.l.a5(d.b,9)))},
dOm(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bA:C.aw},
KX:function KX(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
afN:function afN(d,e,f,g){var _=this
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
c8O:function c8O(){},
aKm:function aKm(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aDp:function aDp(d,e){var _=this
_.a=d
_.X$=0
_.a0$=e
_.aF$=_.b7$=0},
af8:function af8(d,e){this.a=d
this.b=e},
bnG:function bnG(d,e){this.a=d
this.b=e},
alQ:function alQ(){},
a8h:function a8h(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[185],B)
D=c[449]
B.KX.prototype={
P(){var x=null,w=y.z
return new B.afN(new A.co(x,w),new A.co(x,w),x,x)}}
B.afN.prototype={
gdX(){var x=this.d
if(x===$){this.a.toString
x=B.dHL()
this.d=x}return x},
gRc(){var x,w=$.aC.a9$.x.h(0,this.e).gaM()
w.toString
x=y.g.a(w).gN(0)
return this.a.f.YS(new A.ad(0,0,0+x.a,0+x.b))},
gWa(){var x=$.aC.a9$.x.h(0,this.f).gaM()
x.toString
x=y.g.a(x).gN(0)
return new A.ad(0,0,0+x.a,0+x.b)},
E8(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.U)){x=new A.dm(new Float64Array(16))
x.cc(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dm(new Float64Array(16))
w.cc(a0)
w.e9(a1.a,a1.b,0,1)
v=B.dma(w,d.gWa())
if(d.gRc().gaBu(0))return w
x=d.gRc()
u=d.ay
t=A.fV()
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
i=new B.a8h(q,x,u,s)
h=B.dkq(i,v)
if(h.l(0,C.U))return w
x=w.a0y().a
u=x[0]
x=x[1]
g=a0.CP()
u-=h.a*g
x-=h.b*g
f=new A.dm(new Float64Array(16))
f.cc(a0)
s=new A.eu(new Float64Array(3))
s.he(u,x,0)
f.afM(s)
e=B.dkq(i,B.dma(f,d.gWa()))
if(e.l(0,C.U))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dm(new Float64Array(16))
x.cc(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dm(new Float64Array(16))
s.cc(a0)
r=new A.eu(new Float64Array(3))
r.he(u,x,0)
s.afM(r)
return s},
a5d(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dm(new Float64Array(16))
x.cc(d)
return x}w=q.gdX().a.CP()
x=q.gWa()
v=q.gRc()
u=q.gWa()
t=q.gRc()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ak(s,t.ax,t.at)/w
x=new A.dm(new Float64Array(16))
x.cc(d)
x.mW(r,r,r,1)
return x},
b9m(d,e,f){var x,w,v,u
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
SA(d){var x
A:{x=!0
if(D.cq8===d){x=!1
break A}if(D.As===d){this.a.toString
break A}if(D.tV===d||d==null){this.a.toString
break A}x=null}return x},
amC(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.As
else return D.tV},
bb9(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cZ(0)
x=v.y
x.su(0,x.a)
x=v.r
if(x!=null)x.a.a1(0,v.gT2())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cZ(0)
x=v.z
x.su(0,x.a)
x=v.w
if(x!=null)x.a.a1(0,v.gT8())
v.w=null}v.Q=v.ch=null
v.at=v.gdX().a.CP()
v.as=v.gdX().nA(d.b)
v.ax=v.ay},
bbb(d){var x,w,v,u,t,s,r=this,q=r.gdX().a.CP(),p=r.x=d.c,o=r.gdX().nA(p),n=r.ch
if(n===D.tV)n=r.ch=r.amC(d)
else if(n==null){n=r.amC(d)
r.ch=n}if(!r.SA(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdX().su(0,r.a5d(r.gdX().a,n*d.d/q))
x=r.gdX().nA(p)
n=r.gdX()
w=r.gdX().a
v=r.as
v.toString
n.su(0,r.E8(w,x.az(0,v)))
u=r.gdX().nA(p)
p=r.as
p.toString
if(!B.d6r(p).l(0,B.d6r(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdX().su(0,r.b9m(r.gdX().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dOm(n,o)}n=r.as
n.toString
s=o.az(0,n)
r.gdX().su(0,r.E8(r.gdX().a,s))
r.as=r.gdX().nA(p)
break}r.a.toString},
bb7(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a1(0,l.gT2())
x=l.w
if(x!=null)x.a.a1(0,l.gT8())
x=l.y
x===$&&A.b()
x.su(0,x.a)
x=l.z
x===$&&A.b()
x.su(0,x.a)
x=l.ch
if(!l.SA(x)){l.Q=null
return}A:{if(D.tV===x){x=d.a.a
if(x.gex()<50){l.Q=null
return}w=l.gdX().a.a0y().a
v=w[0]
w=w[1]
l.a.toString
u=A.atg(0.0000135,v,x.a,0,C.fE)
l.a.toString
t=A.atg(0.0000135,w,x.b,0,C.fE)
x=x.gex()
l.a.toString
s=B.dkC(x,0.0000135,10)
x=u.gGh()
r=t.gGh()
q=y.A
p=q.i("fL<bv.T>")
o=l.y
l.r=new A.bm(o,new A.fL(new A.kt(C.nE),new A.bG(new A.M(v,w),new A.M(x,r),q),p),p.i("bm<bv.T>"))
o.e=A.e0(0,0,0,C.l.aC(s*1000),0,0)
o.am(0,l.gT2())
l.y.cB(0)
break A}if(D.As===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdX().a.CP()
l.a.toString
m=A.atg(0.0026999999999999997,n,x/10,0,C.fE)
l.a.toString
s=B.dkC(w,0.0000135,0.1)
x=m.iz(0,s)
w=y.f
v=w.i("fL<bv.T>")
r=l.z
l.w=new A.bm(r,new A.fL(new A.kt(C.nE),new A.bG(n,x,w),v),v.i("bm<bv.T>"))
r.e=A.e0(0,0,0,C.l.aC(s*1000),0,0)
r.am(0,l.gT8())
l.z.cB(0)
break A}break A}},
b7y(d){var x,w,v,u,t,s,r,q=this,p=d.gfY(),o=d.gbA(d)
if(y.l.b(d)){x=d.ge1(d)===C.ff
if(x)q.a.toString
if(x){q.a.toString
x=o.al(0,d.gu4())
w=d.gu4()
v=A.My(d.gdU(d),null,w,x)
if(!q.SA(D.tV)){q.a.toString
return}u=q.gdX().nA(p)
t=q.gdX().nA(p.az(0,v))
q.gdX().su(0,q.E8(q.gdX().a,t.az(0,u)))
q.a.toString
return}if(d.gu4().b===0)return
x=d.gu4()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghK(d)
else return
q.a.toString
if(!q.SA(D.As))return
u=q.gdX().nA(p)
q.gdX().su(0,q.a5d(q.gdX().a,s))
r=q.gdX().nA(p)
q.gdX().su(0,q.E8(q.gdX().a,r.az(0,u)))
q.a.toString},
b4k(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a1(0,r.gT2())
r.r=null
q=r.y
q.su(0,q.a)
return}q=r.gdX().a.a0y().a
x=q[0]
q=q[1]
w=r.gdX()
v=r.gdX().a
u=r.gdX()
t=r.r
s=t.b
t=t.a
w.su(0,r.E8(v,u.nA(s.aI(0,t.gu(t))).az(0,r.gdX().nA(new A.M(x,q)))))},
b5A(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a1(0,s.gT8())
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
s.gdX().su(0,s.a5d(s.gdX().a,w/r))
t=s.gdX().nA(s.x)
s.gdX().su(0,s.E8(s.gdX().a,t.az(0,u)))},
b6E(){this.p(new B.c8O())},
af(){var x=this,w=null
x.ar()
x.y=A.cx(w,w,w,w,x)
x.z=A.cx(w,w,w,w,x)
x.gdX().am(0,x.gao6())},
bk(d){this.bD(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdX().a1(0,x.gao6())
x.a.toString
w=x.gdX()
w.a0$=$.ab()
w.X$=0
x.aQW()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdX().a
w=u.a.w
v=new B.aKm(w,u.e,C.x,!0,x,t,t)
return A.AY(C.fT,A.d_(C.bv,v,C.a2,!1,t,t,t,t,t,t,t,t,t,t,u.gbb6(),u.gbb8(),u.gbba(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.M(0,-0.005)),u.f,t,t,t,u.gb7x(),t)}}
B.aKm.prototype={
t(d){var x=this,w=A.Ce(x.w,new A.fU(x.c,x.d),null,x.r,!0)
return A.qD(w,x.e,null)}}
B.aDp.prototype={
nA(d){var x=this.a,w=new A.dm(new Float64Array(16))
if(w.l7(x)===0)A.ai(A.h2(x,"other","Matrix cannot be inverted"))
x=new A.eu(new Float64Array(3))
x.he(d.a,d.b,0)
x=w.mR(x).a
return new A.M(x[0],x[1])}}
B.af8.prototype={
J(){return"_GestureType."+this.b}}
B.bnG.prototype={
J(){return"PanAxis."+this.b}}
B.alQ.prototype={
bU(){this.cw()
this.cS()
this.fQ()},
m(){var x=this,w=x.bH$
if(w!=null)w.a1(0,x.gfF())
x.bH$=null
x.a8()}}
B.a8h.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a8h&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a9u)","~(a9v)","~(Wn)","~(mw)"])
B.c8O.prototype={
$0(){},
$S:0};(function aliases(){var x=B.alQ.prototype
x.aQW=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.afN.prototype,"gbb8","bb9",1)
x(v,"gbba","bbb",2)
x(v,"gbb6","bb7",3)
x(v,"gb7x","b7y",4)
w(v,"gT2","b4k",0)
w(v,"gT8","b5A",0)
w(v,"gao6","b6E",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.KX,A.I)
w(B.alQ,A.Y)
w(B.afN,B.alQ)
w(B.c8O,A.bQ)
w(B.aKm,A.G)
w(B.aDp,A.d7)
v(A.fn,[B.af8,B.bnG])
w(B.a8h,A.O)
x(B.alQ,A.hD)})()
A.bD(b.typeUniverse,JSON.parse('{"KX":{"I":[],"e":[],"h":[]},"afN":{"Y":["KX"]},"aKm":{"G":[],"e":[],"h":[]},"aDp":{"d7":["dm"],"b_":[]}}'))
var y={z:A.D("co<Y<I>>"),B:A.D("MC"),l:A.D("FY"),g:A.D("ao"),A:A.D("bG<M>"),f:A.D("bG<U>")};(function constants(){D.ctP=new B.bnG(3,"free")
D.tV=new B.af8(0,"pan")
D.As=new B.af8(1,"scale")
D.cq8=new B.af8(2,"rotate")})()};
(a=>{a["Q9co/QDrw33vzzbtjb/6lu5A6HE="]=a.current})($__dart_deferred_initializers__);