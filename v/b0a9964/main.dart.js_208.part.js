((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
d2D(d,e,f,g){return new B.KT(d,e,f,g,null)},
bfs(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.az(0,e)
w=f.az(0,e)
return e.al(0,w.rk(A.aj(x.Np(w)/t,0,1)))},
dAF(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.az(0,q),o=e.b,n=o.az(0,q),m=e.d,l=m.az(0,q),k=p.Np(n),j=n.Np(n),i=p.Np(l),h=l.Np(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bfs(d,q,o),B.bfs(d,o,x),B.bfs(d,x,m),B.bfs(d,m,q)]
v=A.dt()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bh()},
dHi(){var x=A.fX()
return new B.aDf(x,$.ac())},
dk9(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dlJ(d,e){var x,w,v,u,t,s,r=new A.dm(new Float64Array(16))
r.cd(d)
r.l7(r)
x=e.a
w=e.b
v=new A.et(new Float64Array(3))
v.he(x,w,0)
v=r.mQ(v)
u=e.c
t=new A.et(new Float64Array(3))
t.he(u,w,0)
t=r.mQ(t)
w=e.d
s=new A.et(new Float64Array(3))
s.he(u,w,0)
s=r.mQ(s)
u=new A.et(new Float64Array(3))
u.he(x,w,0)
u=r.mQ(u)
x=new A.et(new Float64Array(3))
x.cd(v)
w=new A.et(new Float64Array(3))
w.cd(t)
v=new A.et(new Float64Array(3))
v.cd(s)
t=new A.et(new Float64Array(3))
t.cd(u)
return new B.a8c(x,w,v,t)},
djY(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.U,w=0;w<4;++w){v=r[w]
u=B.dAF(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.M(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.M(x.a,t)}return B.d61(x)},
d61(d){return new A.M(A.jh(C.l.a5(d.a,9)),A.jh(C.l.a5(d.b,9)))},
dNU(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bB:C.aw},
KT:function KT(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
afH:function afH(d,e,f,g){var _=this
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
c8B:function c8B(){},
aKb:function aKb(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aDf:function aDf(d,e){var _=this
_.a=d
_.X$=0
_.a0$=e
_.aF$=_.b7$=0},
af1:function af1(d,e){this.a=d
this.b=e},
bnE:function bnE(d,e){this.a=d
this.b=e},
alJ:function alJ(){},
a8c:function a8c(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[185],B)
D=c[448]
B.KT.prototype={
P(){var x=null,w=y.z
return new B.afH(new A.cn(x,w),new A.cn(x,w),x,x)}}
B.afH.prototype={
gdW(){var x=this.d
if(x===$){this.a.toString
x=B.dHi()
this.d=x}return x},
gR5(){var x,w=$.aC.a9$.x.h(0,this.e).gaN()
w.toString
x=y.g.a(w).gN(0)
return this.a.f.YM(new A.ae(0,0,0+x.a,0+x.b))},
gW5(){var x=$.aC.a9$.x.h(0,this.f).gaN()
x.toString
x=y.g.a(x).gN(0)
return new A.ae(0,0,0+x.a,0+x.b)},
E3(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.U)){x=new A.dm(new Float64Array(16))
x.cd(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dm(new Float64Array(16))
w.cd(a0)
w.e9(a1.a,a1.b,0,1)
v=B.dlJ(w,d.gW5())
if(d.gR5().gaBq(0))return w
x=d.gR5()
u=d.ay
t=A.fX()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.e9(q/2,o/2,0,1)
t.tJ(u)
t.e9(-q/2,-o/2,0,1)
u=new A.et(new Float64Array(3))
u.he(r,x,0)
u=t.mQ(u)
q=new A.et(new Float64Array(3))
q.he(s,x,0)
q=t.mQ(q)
x=new A.et(new Float64Array(3))
x.he(s,p,0)
x=t.mQ(x)
s=new A.et(new Float64Array(3))
s.he(r,p,0)
s=t.mQ(s)
r=new Float64Array(3)
new A.et(r).cd(u)
u=new Float64Array(3)
new A.et(u).cd(q)
q=new Float64Array(3)
new A.et(q).cd(x)
x=new Float64Array(3)
new A.et(x).cd(s)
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
x=new A.et(new Float64Array(3))
x.he(m,l,0)
u=new A.et(new Float64Array(3))
u.he(k,l,0)
s=new A.et(new Float64Array(3))
s.he(k,j,0)
r=new A.et(new Float64Array(3))
r.he(m,j,0)
q=new A.et(new Float64Array(3))
q.cd(x)
x=new A.et(new Float64Array(3))
x.cd(u)
u=new A.et(new Float64Array(3))
u.cd(s)
s=new A.et(new Float64Array(3))
s.cd(r)
i=new B.a8c(q,x,u,s)
h=B.djY(i,v)
if(h.l(0,C.U))return w
x=w.a0t().a
u=x[0]
x=x[1]
g=a0.CK()
u-=h.a*g
x-=h.b*g
f=new A.dm(new Float64Array(16))
f.cd(a0)
s=new A.et(new Float64Array(3))
s.he(u,x,0)
f.afH(s)
e=B.djY(i,B.dlJ(f,d.gW5()))
if(e.l(0,C.U))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dm(new Float64Array(16))
x.cd(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dm(new Float64Array(16))
s.cd(a0)
r=new A.et(new Float64Array(3))
r.he(u,x,0)
s.afH(r)
return s},
a58(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dm(new Float64Array(16))
x.cd(d)
return x}w=q.gdW().a.CK()
x=q.gW5()
v=q.gR5()
u=q.gW5()
t=q.gR5()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.aj(s,t.ax,t.at)/w
x=new A.dm(new Float64Array(16))
x.cd(d)
x.mV(r,r,r,1)
return x},
b9j(d,e,f){var x,w,v,u
if(e===0){x=new A.dm(new Float64Array(16))
x.cd(d)
return x}w=this.gdW().nz(f)
x=new A.dm(new Float64Array(16))
x.cd(d)
v=w.a
u=w.b
x.e9(v,u,0,1)
x.tJ(-e)
x.e9(-v,-u,0,1)
return x},
Su(d){var x
A:{x=!0
if(D.cq1===d){x=!1
break A}if(D.Ar===d){this.a.toString
break A}if(D.tS===d||d==null){this.a.toString
break A}x=null}return x},
amv(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.Ar
else return D.tS},
bb6(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.d_(0)
x=v.y
x.su(0,x.a)
x=v.r
if(x!=null)x.a.a1(0,v.gSX())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.d_(0)
x=v.z
x.su(0,x.a)
x=v.w
if(x!=null)x.a.a1(0,v.gT2())
v.w=null}v.Q=v.ch=null
v.at=v.gdW().a.CK()
v.as=v.gdW().nz(d.b)
v.ax=v.ay},
bb8(d){var x,w,v,u,t,s,r=this,q=r.gdW().a.CK(),p=r.x=d.c,o=r.gdW().nz(p),n=r.ch
if(n===D.tS)n=r.ch=r.amv(d)
else if(n==null){n=r.amv(d)
r.ch=n}if(!r.Su(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdW().su(0,r.a58(r.gdW().a,n*d.d/q))
x=r.gdW().nz(p)
n=r.gdW()
w=r.gdW().a
v=r.as
v.toString
n.su(0,r.E3(w,x.az(0,v)))
u=r.gdW().nz(p)
p=r.as
p.toString
if(!B.d61(p).l(0,B.d61(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdW().su(0,r.b9j(r.gdW().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dNU(n,o)}n=r.as
n.toString
s=o.az(0,n)
r.gdW().su(0,r.E3(r.gdW().a,s))
r.as=r.gdW().nz(p)
break}r.a.toString},
bb4(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a1(0,l.gSX())
x=l.w
if(x!=null)x.a.a1(0,l.gT2())
x=l.y
x===$&&A.b()
x.su(0,x.a)
x=l.z
x===$&&A.b()
x.su(0,x.a)
x=l.ch
if(!l.Su(x)){l.Q=null
return}A:{if(D.tS===x){x=d.a.a
if(x.gey()<50){l.Q=null
return}w=l.gdW().a.a0t().a
v=w[0]
w=w[1]
l.a.toString
u=A.at5(0.0000135,v,x.a,0,C.fH)
l.a.toString
t=A.at5(0.0000135,w,x.b,0,C.fH)
x=x.gey()
l.a.toString
s=B.dk9(x,0.0000135,10)
x=u.gGc()
r=t.gGc()
q=y.A
p=q.i("fM<bv.T>")
o=l.y
l.r=new A.bm(o,new A.fM(new A.kr(C.nA),new A.bG(new A.M(v,w),new A.M(x,r),q),p),p.i("bm<bv.T>"))
o.e=A.dZ(0,0,0,C.l.aC(s*1000),0,0)
o.am(0,l.gSX())
l.y.cB(0)
break A}if(D.Ar===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdW().a.CK()
l.a.toString
m=A.at5(0.0026999999999999997,n,x/10,0,C.fH)
l.a.toString
s=B.dk9(w,0.0000135,0.1)
x=m.iz(0,s)
w=y.f
v=w.i("fM<bv.T>")
r=l.z
l.w=new A.bm(r,new A.fM(new A.kr(C.nA),new A.bG(n,x,w),v),v.i("bm<bv.T>"))
r.e=A.dZ(0,0,0,C.l.aC(s*1000),0,0)
r.am(0,l.gT2())
l.z.cB(0)
break A}break A}},
b7v(d){var x,w,v,u,t,s,r,q=this,p=d.gfY(),o=d.gbA(d)
if(y.l.b(d)){x=d.ge1(d)===C.ff
if(x)q.a.toString
if(x){q.a.toString
x=o.al(0,d.gu1())
w=d.gu1()
v=A.Mu(d.gdT(d),null,w,x)
if(!q.Su(D.tS)){q.a.toString
return}u=q.gdW().nz(p)
t=q.gdW().nz(p.az(0,v))
q.gdW().su(0,q.E3(q.gdW().a,t.az(0,u)))
q.a.toString
return}if(d.gu1().b===0)return
x=d.gu1()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghM(d)
else return
q.a.toString
if(!q.Su(D.Ar))return
u=q.gdW().nz(p)
q.gdW().su(0,q.a58(q.gdW().a,s))
r=q.gdW().nz(p)
q.gdW().su(0,q.E3(q.gdW().a,r.az(0,u)))
q.a.toString},
b4h(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a1(0,r.gSX())
r.r=null
q=r.y
q.su(0,q.a)
return}q=r.gdW().a.a0t().a
x=q[0]
q=q[1]
w=r.gdW()
v=r.gdW().a
u=r.gdW()
t=r.r
s=t.b
t=t.a
w.su(0,r.E3(v,u.nz(s.aI(0,t.gu(t))).az(0,r.gdW().nz(new A.M(x,q)))))},
b5x(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a1(0,s.gT2())
s.w=null
r=s.z
r.su(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aI(0,r.gu(r))
r=s.gdW().a.CK()
x=s.gdW()
v=s.x
v===$&&A.b()
u=x.nz(v)
s.gdW().su(0,s.a58(s.gdW().a,w/r))
t=s.gdW().nz(s.x)
s.gdW().su(0,s.E3(s.gdW().a,t.az(0,u)))},
b6B(){this.p(new B.c8B())},
af(){var x=this,w=null
x.ar()
x.y=A.cv(w,w,w,w,x)
x.z=A.cv(w,w,w,w,x)
x.gdW().am(0,x.ganZ())},
bk(d){this.bD(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdW().a1(0,x.ganZ())
x.a.toString
w=x.gdW()
w.a0$=$.ac()
w.X$=0
x.aQU()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdW().a
w=u.a.w
v=new B.aKb(w,u.e,C.x,!0,x,t,t)
return A.AS(C.fU,A.d_(C.bw,v,C.a1,!1,t,t,t,t,t,t,t,t,t,t,u.gbb3(),u.gbb5(),u.gbb7(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.M(0,-0.005)),u.f,t,t,t,u.gb7u(),t)}}
B.aKb.prototype={
t(d){var x=this,w=A.Cb(x.w,new A.fW(x.c,x.d),null,x.r,!0)
return A.qC(w,x.e,null)}}
B.aDf.prototype={
nz(d){var x=this.a,w=new A.dm(new Float64Array(16))
if(w.l7(x)===0)A.ai(A.h3(x,"other","Matrix cannot be inverted"))
x=new A.et(new Float64Array(3))
x.he(d.a,d.b,0)
x=w.mQ(x).a
return new A.M(x[0],x[1])}}
B.af1.prototype={
J(){return"_GestureType."+this.b}}
B.bnE.prototype={
J(){return"PanAxis."+this.b}}
B.alJ.prototype={
bU(){this.cw()
this.cS()
this.fQ()},
m(){var x=this,w=x.bH$
if(w!=null)w.a1(0,x.gfF())
x.bH$=null
x.a8()}}
B.a8c.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a8c&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.av(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a9p)","~(a9q)","~(Wk)","~(mx)"])
B.c8B.prototype={
$0(){},
$S:0};(function aliases(){var x=B.alJ.prototype
x.aQU=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.afH.prototype,"gbb5","bb6",1)
x(v,"gbb7","bb8",2)
x(v,"gbb3","bb4",3)
x(v,"gb7u","b7v",4)
w(v,"gSX","b4h",0)
w(v,"gT2","b5x",0)
w(v,"ganZ","b6B",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.KT,A.I)
w(B.alJ,A.Z)
w(B.afH,B.alJ)
w(B.c8B,A.bQ)
w(B.aKb,A.F)
w(B.aDf,A.d8)
v(A.fs,[B.af1,B.bnE])
w(B.a8c,A.P)
x(B.alJ,A.hD)})()
A.bC(b.typeUniverse,JSON.parse('{"KT":{"I":[],"e":[],"h":[]},"afH":{"Z":["KT"]},"aKb":{"F":[],"e":[],"h":[]},"aDf":{"d8":["dm"],"b_":[]}}'))
var y={z:A.C("cn<Z<I>>"),B:A.C("My"),l:A.C("FS"),g:A.C("an"),A:A.C("bG<M>"),f:A.C("bG<U>")};(function constants(){D.ctK=new B.bnE(3,"free")
D.tS=new B.af1(0,"pan")
D.Ar=new B.af1(1,"scale")
D.cq1=new B.af1(2,"rotate")})()};
(a=>{a["DG9lfQJFzhXeOPGFEGVruLXhDpY="]=a.current})($__dart_deferred_initializers__);