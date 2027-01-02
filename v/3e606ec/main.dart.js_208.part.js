((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
d3j(d,e,f,g){return new B.KZ(d,e,f,g,null)},
bfB(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.az(0,e)
w=f.az(0,e)
return e.al(0,w.rm(A.aj(x.Nt(w)/t,0,1)))},
dBo(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.az(0,q),o=e.b,n=o.az(0,q),m=e.d,l=m.az(0,q),k=p.Nt(n),j=n.Nt(n),i=p.Nt(l),h=l.Nt(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bfB(d,q,o),B.bfB(d,o,x),B.bfB(d,x,m),B.bfB(d,m,q)]
v=A.dt()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bh()},
dI3(){var x=A.fX()
return new B.aDp(x,$.ac())},
dkT(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dms(d,e){var x,w,v,u,t,s,r=new A.dm(new Float64Array(16))
r.cd(d)
r.l7(r)
x=e.a
w=e.b
v=new A.eu(new Float64Array(3))
v.he(x,w,0)
v=r.mS(v)
u=e.c
t=new A.eu(new Float64Array(3))
t.he(u,w,0)
t=r.mS(t)
w=e.d
s=new A.eu(new Float64Array(3))
s.he(u,w,0)
s=r.mS(s)
u=new A.eu(new Float64Array(3))
u.he(x,w,0)
u=r.mS(u)
x=new A.eu(new Float64Array(3))
x.cd(v)
w=new A.eu(new Float64Array(3))
w.cd(t)
v=new A.eu(new Float64Array(3))
v.cd(s)
t=new A.eu(new Float64Array(3))
t.cd(u)
return new B.a8j(x,w,v,t)},
dkH(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.U,w=0;w<4;++w){v=r[w]
u=B.dBo(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.M(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.M(x.a,t)}return B.d6I(x)},
d6I(d){return new A.M(A.jh(C.l.a5(d.a,9)),A.jh(C.l.a5(d.b,9)))},
dOG(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bB:C.av},
KZ:function KZ(d,e,f,g,h){var _=this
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
c8N:function c8N(){},
aKl:function aKl(d,e,f,g,h,i,j){var _=this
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
af9:function af9(d,e){this.a=d
this.b=e},
bnN:function bnN(d,e){this.a=d
this.b=e},
alR:function alR(){},
a8j:function a8j(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[185],B)
D=c[448]
B.KZ.prototype={
R(){var x=null,w=y.z
return new B.afO(new A.co(x,w),new A.co(x,w),x,x)}}
B.afO.prototype={
gdX(){var x=this.d
if(x===$){this.a.toString
x=B.dI3()
this.d=x}return x},
gRa(){var x,w=$.aC.a9$.x.h(0,this.e).gaN()
w.toString
x=y.g.a(w).gN(0)
return this.a.f.YP(new A.ae(0,0,0+x.a,0+x.b))},
gW8(){var x=$.aC.a9$.x.h(0,this.f).gaN()
x.toString
x=y.g.a(x).gN(0)
return new A.ae(0,0,0+x.a,0+x.b)},
E7(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.U)){x=new A.dm(new Float64Array(16))
x.cd(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dm(new Float64Array(16))
w.cd(a0)
w.e9(a1.a,a1.b,0,1)
v=B.dms(w,d.gW8())
if(d.gRa().gaBs(0))return w
x=d.gRa()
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
u=t.mS(u)
q=new A.eu(new Float64Array(3))
q.he(s,x,0)
q=t.mS(q)
x=new A.eu(new Float64Array(3))
x.he(s,p,0)
x=t.mS(x)
s=new A.eu(new Float64Array(3))
s.he(r,p,0)
s=t.mS(s)
r=new Float64Array(3)
new A.eu(r).cd(u)
u=new Float64Array(3)
new A.eu(u).cd(q)
q=new Float64Array(3)
new A.eu(q).cd(x)
x=new Float64Array(3)
new A.eu(x).cd(s)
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
q.cd(x)
x=new A.eu(new Float64Array(3))
x.cd(u)
u=new A.eu(new Float64Array(3))
u.cd(s)
s=new A.eu(new Float64Array(3))
s.cd(r)
i=new B.a8j(q,x,u,s)
h=B.dkH(i,v)
if(h.l(0,C.U))return w
x=w.a0w().a
u=x[0]
x=x[1]
g=a0.CO()
u-=h.a*g
x-=h.b*g
f=new A.dm(new Float64Array(16))
f.cd(a0)
s=new A.eu(new Float64Array(3))
s.he(u,x,0)
f.afJ(s)
e=B.dkH(i,B.dms(f,d.gW8()))
if(e.l(0,C.U))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dm(new Float64Array(16))
x.cd(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dm(new Float64Array(16))
s.cd(a0)
r=new A.eu(new Float64Array(3))
r.he(u,x,0)
s.afJ(r)
return s},
a5b(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dm(new Float64Array(16))
x.cd(d)
return x}w=q.gdX().a.CO()
x=q.gW8()
v=q.gRa()
u=q.gW8()
t=q.gRa()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.aj(s,t.ax,t.at)/w
x=new A.dm(new Float64Array(16))
x.cd(d)
x.mX(r,r,r,1)
return x},
b9n(d,e,f){var x,w,v,u
if(e===0){x=new A.dm(new Float64Array(16))
x.cd(d)
return x}w=this.gdX().nB(f)
x=new A.dm(new Float64Array(16))
x.cd(d)
v=w.a
u=w.b
x.e9(v,u,0,1)
x.tM(-e)
x.e9(-v,-u,0,1)
return x},
Sy(d){var x
A:{x=!0
if(D.cql===d){x=!1
break A}if(D.At===d){this.a.toString
break A}if(D.tU===d||d==null){this.a.toString
break A}x=null}return x},
amx(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.At
else return D.tU},
bba(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.d_(0)
x=v.y
x.su(0,x.a)
x=v.r
if(x!=null)x.a.a1(0,v.gT0())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.d_(0)
x=v.z
x.su(0,x.a)
x=v.w
if(x!=null)x.a.a1(0,v.gT6())
v.w=null}v.Q=v.ch=null
v.at=v.gdX().a.CO()
v.as=v.gdX().nB(d.b)
v.ax=v.ay},
bbc(d){var x,w,v,u,t,s,r=this,q=r.gdX().a.CO(),p=r.x=d.c,o=r.gdX().nB(p),n=r.ch
if(n===D.tU)n=r.ch=r.amx(d)
else if(n==null){n=r.amx(d)
r.ch=n}if(!r.Sy(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdX().su(0,r.a5b(r.gdX().a,n*d.d/q))
x=r.gdX().nB(p)
n=r.gdX()
w=r.gdX().a
v=r.as
v.toString
n.su(0,r.E7(w,x.az(0,v)))
u=r.gdX().nB(p)
p=r.as
p.toString
if(!B.d6I(p).l(0,B.d6I(u)))r.as=u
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
r.Q=B.dOG(n,o)}n=r.as
n.toString
s=o.az(0,n)
r.gdX().su(0,r.E7(r.gdX().a,s))
r.as=r.gdX().nB(p)
break}r.a.toString},
bb8(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a1(0,l.gT0())
x=l.w
if(x!=null)x.a.a1(0,l.gT6())
x=l.y
x===$&&A.b()
x.su(0,x.a)
x=l.z
x===$&&A.b()
x.su(0,x.a)
x=l.ch
if(!l.Sy(x)){l.Q=null
return}A:{if(D.tU===x){x=d.a.a
if(x.gey()<50){l.Q=null
return}w=l.gdX().a.a0w().a
v=w[0]
w=w[1]
l.a.toString
u=A.atf(0.0000135,v,x.a,0,C.fH)
l.a.toString
t=A.atf(0.0000135,w,x.b,0,C.fH)
x=x.gey()
l.a.toString
s=B.dkT(x,0.0000135,10)
x=u.gGg()
r=t.gGg()
q=y.A
p=q.i("fM<bv.T>")
o=l.y
l.r=new A.bm(o,new A.fM(new A.ks(C.nD),new A.bG(new A.M(v,w),new A.M(x,r),q),p),p.i("bm<bv.T>"))
o.e=A.e_(0,0,0,C.l.aC(s*1000),0,0)
o.am(0,l.gT0())
l.y.cB(0)
break A}if(D.At===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdX().a.CO()
l.a.toString
m=A.atf(0.0026999999999999997,n,x/10,0,C.fH)
l.a.toString
s=B.dkT(w,0.0000135,0.1)
x=m.iz(0,s)
w=y.f
v=w.i("fM<bv.T>")
r=l.z
l.w=new A.bm(r,new A.fM(new A.ks(C.nD),new A.bG(n,x,w),v),v.i("bm<bv.T>"))
r.e=A.e_(0,0,0,C.l.aC(s*1000),0,0)
r.am(0,l.gT6())
l.z.cB(0)
break A}break A}},
b7z(d){var x,w,v,u,t,s,r,q=this,p=d.gfY(),o=d.gbA(d)
if(y.l.b(d)){x=d.ge1(d)===C.ff
if(x)q.a.toString
if(x){q.a.toString
x=o.al(0,d.gu4())
w=d.gu4()
v=A.MB(d.gdU(d),null,w,x)
if(!q.Sy(D.tU)){q.a.toString
return}u=q.gdX().nB(p)
t=q.gdX().nB(p.az(0,v))
q.gdX().su(0,q.E7(q.gdX().a,t.az(0,u)))
q.a.toString
return}if(d.gu4().b===0)return
x=d.gu4()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghM(d)
else return
q.a.toString
if(!q.Sy(D.At))return
u=q.gdX().nB(p)
q.gdX().su(0,q.a5b(q.gdX().a,s))
r=q.gdX().nB(p)
q.gdX().su(0,q.E7(q.gdX().a,r.az(0,u)))
q.a.toString},
b4l(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a1(0,r.gT0())
r.r=null
q=r.y
q.su(0,q.a)
return}q=r.gdX().a.a0w().a
x=q[0]
q=q[1]
w=r.gdX()
v=r.gdX().a
u=r.gdX()
t=r.r
s=t.b
t=t.a
w.su(0,r.E7(v,u.nB(s.aI(0,t.gu(t))).az(0,r.gdX().nB(new A.M(x,q)))))},
b5B(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a1(0,s.gT6())
s.w=null
r=s.z
r.su(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aI(0,r.gu(r))
r=s.gdX().a.CO()
x=s.gdX()
v=s.x
v===$&&A.b()
u=x.nB(v)
s.gdX().su(0,s.a5b(s.gdX().a,w/r))
t=s.gdX().nB(s.x)
s.gdX().su(0,s.E7(s.gdX().a,t.az(0,u)))},
b6F(){this.p(new B.c8N())},
af(){var x=this,w=null
x.ar()
x.y=A.cw(w,w,w,w,x)
x.z=A.cw(w,w,w,w,x)
x.gdX().am(0,x.gao1())},
bk(d){this.bD(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdX().a1(0,x.gao1())
x.a.toString
w=x.gdX()
w.a0$=$.ac()
w.X$=0
x.aQX()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdX().a
w=u.a.w
v=new B.aKl(w,u.e,C.x,!0,x,t,t)
return A.AX(C.fX,A.d_(C.bv,v,C.a1,!1,t,t,t,t,t,t,t,t,t,t,u.gbb7(),u.gbb9(),u.gbbb(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.M(0,-0.005)),u.f,t,t,t,u.gb7y(),t)}}
B.aKl.prototype={
t(d){var x=this,w=A.Cf(x.w,new A.fW(x.c,x.d),null,x.r,!0)
return A.qD(w,x.e,null)}}
B.aDp.prototype={
nB(d){var x=this.a,w=new A.dm(new Float64Array(16))
if(w.l7(x)===0)A.ai(A.h3(x,"other","Matrix cannot be inverted"))
x=new A.eu(new Float64Array(3))
x.he(d.a,d.b,0)
x=w.mS(x).a
return new A.M(x[0],x[1])}}
B.af9.prototype={
J(){return"_GestureType."+this.b}}
B.bnN.prototype={
J(){return"PanAxis."+this.b}}
B.alR.prototype={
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
return A.av(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a9w)","~(a9x)","~(Ws)","~(mw)"])
B.c8N.prototype={
$0(){},
$S:0};(function aliases(){var x=B.alR.prototype
x.aQX=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.afO.prototype,"gbb9","bba",1)
x(v,"gbbb","bbc",2)
x(v,"gbb7","bb8",3)
x(v,"gb7y","b7z",4)
w(v,"gT0","b4l",0)
w(v,"gT6","b5B",0)
w(v,"gao1","b6F",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.KZ,A.I)
w(B.alR,A.Z)
w(B.afO,B.alR)
w(B.c8N,A.bQ)
w(B.aKl,A.F)
w(B.aDp,A.d8)
v(A.fs,[B.af9,B.bnN])
w(B.a8j,A.P)
x(B.alR,A.hD)})()
A.bC(b.typeUniverse,JSON.parse('{"KZ":{"I":[],"e":[],"h":[]},"afO":{"Z":["KZ"]},"aKl":{"F":[],"e":[],"h":[]},"aDp":{"d8":["dm"],"b_":[]}}'))
var y={z:A.D("co<Z<I>>"),B:A.D("MF"),l:A.D("G0"),g:A.D("an"),A:A.D("bG<M>"),f:A.D("bG<U>")};(function constants(){D.cu4=new B.bnN(3,"free")
D.tU=new B.af9(0,"pan")
D.At=new B.af9(1,"scale")
D.cql=new B.af9(2,"rotate")})()};
(a=>{a["SKoy+X3g8cj6PK84ww/6uDyIJdg="]=a.current})($__dart_deferred_initializers__);