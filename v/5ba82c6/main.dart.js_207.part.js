((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
d3a(d,e,f,g){return new B.KX(d,e,f,g,null)},
bfx(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.az(0,e)
w=f.az(0,e)
return e.al(0,w.rm(A.ak(x.Nv(w)/t,0,1)))},
dBe(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.az(0,q),o=e.b,n=o.az(0,q),m=e.d,l=m.az(0,q),k=p.Nv(n),j=n.Nv(n),i=p.Nv(l),h=l.Nv(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bfx(d,q,o),B.bfx(d,o,x),B.bfx(d,x,m),B.bfx(d,m,q)]
v=A.du()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bh()},
dHU(){var x=A.fV()
return new B.aDs(x,$.ab())},
dkL(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dmj(d,e){var x,w,v,u,t,s,r=new A.dm(new Float64Array(16))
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
return new B.a8j(x,w,v,t)},
dkz(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.T,w=0;w<4;++w){v=r[w]
u=B.dBe(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.M(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.M(x.a,t)}return B.d6A(x)},
d6A(d){return new A.M(A.jh(C.l.a5(d.a,9)),A.jh(C.l.a5(d.b,9)))},
dOv(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bA:C.aw},
KX:function KX(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
afP:function afP(d,e,f,g){var _=this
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
aKp:function aKp(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aDs:function aDs(d,e){var _=this
_.a=d
_.X$=0
_.a0$=e
_.aF$=_.b7$=0},
afa:function afa(d,e){this.a=d
this.b=e},
bnJ:function bnJ(d,e){this.a=d
this.b=e},
alT:function alT(){},
a8j:function a8j(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[185],B)
D=c[449]
B.KX.prototype={
O(){var x=null,w=y.z
return new B.afP(new A.cl(x,w),new A.cl(x,w),x,x)}}
B.afP.prototype={
gdX(){var x=this.d
if(x===$){this.a.toString
x=B.dHU()
this.d=x}return x},
gRc(){var x,w=$.aB.a9$.x.h(0,this.e).gaM()
w.toString
x=y.g.a(w).gN(0)
return this.a.f.YT(new A.ad(0,0,0+x.a,0+x.b))},
gWb(){var x=$.aB.a9$.x.h(0,this.f).gaM()
x.toString
x=y.g.a(x).gN(0)
return new A.ad(0,0,0+x.a,0+x.b)},
E8(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.T)){x=new A.dm(new Float64Array(16))
x.cc(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dm(new Float64Array(16))
w.cc(a0)
w.e9(a1.a,a1.b,0,1)
v=B.dmj(w,d.gWb())
if(d.gRc().gaBv(0))return w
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
t.tN(u)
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
i=new B.a8j(q,x,u,s)
h=B.dkz(i,v)
if(h.l(0,C.T))return w
x=w.a0z().a
u=x[0]
x=x[1]
g=a0.CP()
u-=h.a*g
x-=h.b*g
f=new A.dm(new Float64Array(16))
f.cc(a0)
s=new A.eu(new Float64Array(3))
s.he(u,x,0)
f.afN(s)
e=B.dkz(i,B.dmj(f,d.gWb()))
if(e.l(0,C.T))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dm(new Float64Array(16))
x.cc(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dm(new Float64Array(16))
s.cc(a0)
r=new A.eu(new Float64Array(3))
r.he(u,x,0)
s.afN(r)
return s},
a5e(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dm(new Float64Array(16))
x.cc(d)
return x}w=q.gdX().a.CP()
x=q.gWb()
v=q.gRc()
u=q.gWb()
t=q.gRc()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ak(s,t.ax,t.at)/w
x=new A.dm(new Float64Array(16))
x.cc(d)
x.mW(r,r,r,1)
return x},
b9n(d,e,f){var x,w,v,u
if(e===0){x=new A.dm(new Float64Array(16))
x.cc(d)
return x}w=this.gdX().nA(f)
x=new A.dm(new Float64Array(16))
x.cc(d)
v=w.a
u=w.b
x.e9(v,u,0,1)
x.tN(-e)
x.e9(-v,-u,0,1)
return x},
SA(d){var x
A:{x=!0
if(D.cqb===d){x=!1
break A}if(D.As===d){this.a.toString
break A}if(D.tY===d||d==null){this.a.toString
break A}x=null}return x},
amD(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.As
else return D.tY},
bba(d){var x,w,v=this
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
bbc(d){var x,w,v,u,t,s,r=this,q=r.gdX().a.CP(),p=r.x=d.c,o=r.gdX().nA(p),n=r.ch
if(n===D.tY)n=r.ch=r.amD(d)
else if(n==null){n=r.amD(d)
r.ch=n}if(!r.SA(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdX().su(0,r.a5e(r.gdX().a,n*d.d/q))
x=r.gdX().nA(p)
n=r.gdX()
w=r.gdX().a
v=r.as
v.toString
n.su(0,r.E8(w,x.az(0,v)))
u=r.gdX().nA(p)
p=r.as
p.toString
if(!B.d6A(p).l(0,B.d6A(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdX().su(0,r.b9n(r.gdX().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dOv(n,o)}n=r.as
n.toString
s=o.az(0,n)
r.gdX().su(0,r.E8(r.gdX().a,s))
r.as=r.gdX().nA(p)
break}r.a.toString},
bb8(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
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
return}A:{if(D.tY===x){x=d.a.a
if(x.gex()<50){l.Q=null
return}w=l.gdX().a.a0z().a
v=w[0]
w=w[1]
l.a.toString
u=A.atk(0.0000135,v,x.a,0,C.fE)
l.a.toString
t=A.atk(0.0000135,w,x.b,0,C.fE)
x=x.gex()
l.a.toString
s=B.dkL(x,0.0000135,10)
x=u.gGh()
r=t.gGh()
q=y.A
p=q.i("fM<bv.T>")
o=l.y
l.r=new A.bm(o,new A.fM(new A.kt(C.nE),new A.bG(new A.M(v,w),new A.M(x,r),q),p),p.i("bm<bv.T>"))
o.e=A.e0(0,0,0,C.l.aC(s*1000),0,0)
o.am(0,l.gT2())
l.y.cB(0)
break A}if(D.As===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdX().a.CP()
l.a.toString
m=A.atk(0.0026999999999999997,n,x/10,0,C.fE)
l.a.toString
s=B.dkL(w,0.0000135,0.1)
x=m.iz(0,s)
w=y.f
v=w.i("fM<bv.T>")
r=l.z
l.w=new A.bm(r,new A.fM(new A.kt(C.nE),new A.bG(n,x,w),v),v.i("bm<bv.T>"))
r.e=A.e0(0,0,0,C.l.aC(s*1000),0,0)
r.am(0,l.gT8())
l.z.cB(0)
break A}break A}},
b7z(d){var x,w,v,u,t,s,r,q=this,p=d.gfY(),o=d.gbA(d)
if(y.l.b(d)){x=d.ge1(d)===C.ff
if(x)q.a.toString
if(x){q.a.toString
x=o.al(0,d.gu5())
w=d.gu5()
v=A.My(d.gdU(d),null,w,x)
if(!q.SA(D.tY)){q.a.toString
return}u=q.gdX().nA(p)
t=q.gdX().nA(p.az(0,v))
q.gdX().su(0,q.E8(q.gdX().a,t.az(0,u)))
q.a.toString
return}if(d.gu5().b===0)return
x=d.gu5()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghK(d)
else return
q.a.toString
if(!q.SA(D.As))return
u=q.gdX().nA(p)
q.gdX().su(0,q.a5e(q.gdX().a,s))
r=q.gdX().nA(p)
q.gdX().su(0,q.E8(q.gdX().a,r.az(0,u)))
q.a.toString},
b4l(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a1(0,r.gT2())
r.r=null
q=r.y
q.su(0,q.a)
return}q=r.gdX().a.a0z().a
x=q[0]
q=q[1]
w=r.gdX()
v=r.gdX().a
u=r.gdX()
t=r.r
s=t.b
t=t.a
w.su(0,r.E8(v,u.nA(s.aI(0,t.gu(t))).az(0,r.gdX().nA(new A.M(x,q)))))},
b5B(){var x,w,v,u,t,s=this,r=s.z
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
s.gdX().su(0,s.a5e(s.gdX().a,w/r))
t=s.gdX().nA(s.x)
s.gdX().su(0,s.E8(s.gdX().a,t.az(0,u)))},
b6F(){this.p(new B.c8R())},
af(){var x=this,w=null
x.ar()
x.y=A.cx(w,w,w,w,x)
x.z=A.cx(w,w,w,w,x)
x.gdX().am(0,x.gao7())},
bk(d){this.bD(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdX().a1(0,x.gao7())
x.a.toString
w=x.gdX()
w.a0$=$.ab()
w.X$=0
x.aQX()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdX().a
w=u.a.w
v=new B.aKp(w,u.e,C.x,!0,x,t,t)
return A.AZ(C.fT,A.d_(C.bv,v,C.a2,!1,t,t,t,t,t,t,t,t,t,t,u.gbb7(),u.gbb9(),u.gbbb(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.M(0,-0.005)),u.f,t,t,t,u.gb7y(),t)}}
B.aKp.prototype={
t(d){var x=this,w=A.Cf(x.w,new A.fH(x.c,x.d),null,x.r,!0)
return A.qD(w,x.e,null)}}
B.aDs.prototype={
nA(d){var x=this.a,w=new A.dm(new Float64Array(16))
if(w.l7(x)===0)A.ai(A.h2(x,"other","Matrix cannot be inverted"))
x=new A.eu(new Float64Array(3))
x.he(d.a,d.b,0)
x=w.mR(x).a
return new A.M(x[0],x[1])}}
B.afa.prototype={
J(){return"_GestureType."+this.b}}
B.bnJ.prototype={
J(){return"PanAxis."+this.b}}
B.alT.prototype={
bU(){this.cw()
this.cS()
this.fQ()},
m(){var x=this,w=x.bH$
if(w!=null)w.a1(0,x.gfF())
x.bH$=null
x.a8()}}
B.a8j.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a8j&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a9w)","~(a9x)","~(Wp)","~(mw)"])
B.c8R.prototype={
$0(){},
$S:0};(function aliases(){var x=B.alT.prototype
x.aQX=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.afP.prototype,"gbb9","bba",1)
x(v,"gbbb","bbc",2)
x(v,"gbb7","bb8",3)
x(v,"gb7y","b7z",4)
w(v,"gT2","b4l",0)
w(v,"gT8","b5B",0)
w(v,"gao7","b6F",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.KX,A.I)
w(B.alT,A.Y)
w(B.afP,B.alT)
w(B.c8R,A.bQ)
w(B.aKp,A.G)
w(B.aDs,A.d7)
v(A.fn,[B.afa,B.bnJ])
w(B.a8j,A.O)
x(B.alT,A.hD)})()
A.bD(b.typeUniverse,JSON.parse('{"KX":{"I":[],"e":[],"h":[]},"afP":{"Y":["KX"]},"aKp":{"G":[],"e":[],"h":[]},"aDs":{"d7":["dm"],"b_":[]}}'))
var y={z:A.D("cl<Y<I>>"),B:A.D("MC"),l:A.D("FZ"),g:A.D("am"),A:A.D("bG<M>"),f:A.D("bG<U>")};(function constants(){D.ctS=new B.bnJ(3,"free")
D.tY=new B.afa(0,"pan")
D.As=new B.afa(1,"scale")
D.cqb=new B.afa(2,"rotate")})()};
(a=>{a["DAtqOeCFu4OYgomYp0VYM3iPctU="]=a.current})($__dart_deferred_initializers__);