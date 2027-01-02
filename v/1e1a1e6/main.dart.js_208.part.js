((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
d2G(d,e,f,g){return new B.KV(d,e,f,g,null)},
bfs(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.az(0,e)
w=f.az(0,e)
return e.al(0,w.rl(A.aj(x.Nq(w)/t,0,1)))},
dAM(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.az(0,q),o=e.b,n=o.az(0,q),m=e.d,l=m.az(0,q),k=p.Nq(n),j=n.Nq(n),i=p.Nq(l),h=l.Nq(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bfs(d,q,o),B.bfs(d,o,x),B.bfs(d,x,m),B.bfs(d,m,q)]
v=A.dt()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bh()},
dHp(){var x=A.fX()
return new B.aDh(x,$.ac())},
dkf(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dlP(d,e){var x,w,v,u,t,s,r=new A.dm(new Float64Array(16))
r.cd(d)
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
x.cd(v)
w=new A.eu(new Float64Array(3))
w.cd(t)
v=new A.eu(new Float64Array(3))
v.cd(s)
t=new A.eu(new Float64Array(3))
t.cd(u)
return new B.a8e(x,w,v,t)},
dk3(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.U,w=0;w<4;++w){v=r[w]
u=B.dAM(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.M(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.M(x.a,t)}return B.d64(x)},
d64(d){return new A.M(A.jh(C.l.a5(d.a,9)),A.jh(C.l.a5(d.b,9)))},
dO0(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bB:C.aw},
KV:function KV(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
afJ:function afJ(d,e,f,g){var _=this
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
c8C:function c8C(){},
aKd:function aKd(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aDh:function aDh(d,e){var _=this
_.a=d
_.X$=0
_.a0$=e
_.aF$=_.b7$=0},
af3:function af3(d,e){this.a=d
this.b=e},
bnE:function bnE(d,e){this.a=d
this.b=e},
alL:function alL(){},
a8e:function a8e(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[185],B)
D=c[448]
B.KV.prototype={
R(){var x=null,w=y.z
return new B.afJ(new A.cn(x,w),new A.cn(x,w),x,x)}}
B.afJ.prototype={
gdW(){var x=this.d
if(x===$){this.a.toString
x=B.dHp()
this.d=x}return x},
gR6(){var x,w=$.aC.a9$.x.h(0,this.e).gaN()
w.toString
x=y.g.a(w).gN(0)
return this.a.f.YN(new A.ae(0,0,0+x.a,0+x.b))},
gW6(){var x=$.aC.a9$.x.h(0,this.f).gaN()
x.toString
x=y.g.a(x).gN(0)
return new A.ae(0,0,0+x.a,0+x.b)},
E5(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.U)){x=new A.dm(new Float64Array(16))
x.cd(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dm(new Float64Array(16))
w.cd(a0)
w.e9(a1.a,a1.b,0,1)
v=B.dlP(w,d.gW6())
if(d.gR6().gaBr(0))return w
x=d.gR6()
u=d.ay
t=A.fX()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.e9(q/2,o/2,0,1)
t.tL(u)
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
i=new B.a8e(q,x,u,s)
h=B.dk3(i,v)
if(h.l(0,C.U))return w
x=w.a0u().a
u=x[0]
x=x[1]
g=a0.CM()
u-=h.a*g
x-=h.b*g
f=new A.dm(new Float64Array(16))
f.cd(a0)
s=new A.eu(new Float64Array(3))
s.he(u,x,0)
f.afI(s)
e=B.dk3(i,B.dlP(f,d.gW6()))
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
s.afI(r)
return s},
a59(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dm(new Float64Array(16))
x.cd(d)
return x}w=q.gdW().a.CM()
x=q.gW6()
v=q.gR6()
u=q.gW6()
t=q.gR6()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.aj(s,t.ax,t.at)/w
x=new A.dm(new Float64Array(16))
x.cd(d)
x.mW(r,r,r,1)
return x},
b9l(d,e,f){var x,w,v,u
if(e===0){x=new A.dm(new Float64Array(16))
x.cd(d)
return x}w=this.gdW().nA(f)
x=new A.dm(new Float64Array(16))
x.cd(d)
v=w.a
u=w.b
x.e9(v,u,0,1)
x.tL(-e)
x.e9(-v,-u,0,1)
return x},
Sv(d){var x
A:{x=!0
if(D.cq2===d){x=!1
break A}if(D.Ar===d){this.a.toString
break A}if(D.tS===d||d==null){this.a.toString
break A}x=null}return x},
amw(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.Ar
else return D.tS},
bb8(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.d_(0)
x=v.y
x.su(0,x.a)
x=v.r
if(x!=null)x.a.a1(0,v.gSY())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.d_(0)
x=v.z
x.su(0,x.a)
x=v.w
if(x!=null)x.a.a1(0,v.gT3())
v.w=null}v.Q=v.ch=null
v.at=v.gdW().a.CM()
v.as=v.gdW().nA(d.b)
v.ax=v.ay},
bba(d){var x,w,v,u,t,s,r=this,q=r.gdW().a.CM(),p=r.x=d.c,o=r.gdW().nA(p),n=r.ch
if(n===D.tS)n=r.ch=r.amw(d)
else if(n==null){n=r.amw(d)
r.ch=n}if(!r.Sv(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdW().su(0,r.a59(r.gdW().a,n*d.d/q))
x=r.gdW().nA(p)
n=r.gdW()
w=r.gdW().a
v=r.as
v.toString
n.su(0,r.E5(w,x.az(0,v)))
u=r.gdW().nA(p)
p=r.as
p.toString
if(!B.d64(p).l(0,B.d64(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdW().su(0,r.b9l(r.gdW().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dO0(n,o)}n=r.as
n.toString
s=o.az(0,n)
r.gdW().su(0,r.E5(r.gdW().a,s))
r.as=r.gdW().nA(p)
break}r.a.toString},
bb6(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a1(0,l.gSY())
x=l.w
if(x!=null)x.a.a1(0,l.gT3())
x=l.y
x===$&&A.b()
x.su(0,x.a)
x=l.z
x===$&&A.b()
x.su(0,x.a)
x=l.ch
if(!l.Sv(x)){l.Q=null
return}A:{if(D.tS===x){x=d.a.a
if(x.gey()<50){l.Q=null
return}w=l.gdW().a.a0u().a
v=w[0]
w=w[1]
l.a.toString
u=A.at7(0.0000135,v,x.a,0,C.fH)
l.a.toString
t=A.at7(0.0000135,w,x.b,0,C.fH)
x=x.gey()
l.a.toString
s=B.dkf(x,0.0000135,10)
x=u.gGe()
r=t.gGe()
q=y.A
p=q.i("fM<bv.T>")
o=l.y
l.r=new A.bm(o,new A.fM(new A.kr(C.nA),new A.bG(new A.M(v,w),new A.M(x,r),q),p),p.i("bm<bv.T>"))
o.e=A.e_(0,0,0,C.l.aC(s*1000),0,0)
o.am(0,l.gSY())
l.y.cB(0)
break A}if(D.Ar===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdW().a.CM()
l.a.toString
m=A.at7(0.0026999999999999997,n,x/10,0,C.fH)
l.a.toString
s=B.dkf(w,0.0000135,0.1)
x=m.iz(0,s)
w=y.f
v=w.i("fM<bv.T>")
r=l.z
l.w=new A.bm(r,new A.fM(new A.kr(C.nA),new A.bG(n,x,w),v),v.i("bm<bv.T>"))
r.e=A.e_(0,0,0,C.l.aC(s*1000),0,0)
r.am(0,l.gT3())
l.z.cB(0)
break A}break A}},
b7x(d){var x,w,v,u,t,s,r,q=this,p=d.gfY(),o=d.gbA(d)
if(y.l.b(d)){x=d.ge1(d)===C.ff
if(x)q.a.toString
if(x){q.a.toString
x=o.al(0,d.gu3())
w=d.gu3()
v=A.Mw(d.gdT(d),null,w,x)
if(!q.Sv(D.tS)){q.a.toString
return}u=q.gdW().nA(p)
t=q.gdW().nA(p.az(0,v))
q.gdW().su(0,q.E5(q.gdW().a,t.az(0,u)))
q.a.toString
return}if(d.gu3().b===0)return
x=d.gu3()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghM(d)
else return
q.a.toString
if(!q.Sv(D.Ar))return
u=q.gdW().nA(p)
q.gdW().su(0,q.a59(q.gdW().a,s))
r=q.gdW().nA(p)
q.gdW().su(0,q.E5(q.gdW().a,r.az(0,u)))
q.a.toString},
b4j(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a1(0,r.gSY())
r.r=null
q=r.y
q.su(0,q.a)
return}q=r.gdW().a.a0u().a
x=q[0]
q=q[1]
w=r.gdW()
v=r.gdW().a
u=r.gdW()
t=r.r
s=t.b
t=t.a
w.su(0,r.E5(v,u.nA(s.aI(0,t.gu(t))).az(0,r.gdW().nA(new A.M(x,q)))))},
b5z(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a1(0,s.gT3())
s.w=null
r=s.z
r.su(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aI(0,r.gu(r))
r=s.gdW().a.CM()
x=s.gdW()
v=s.x
v===$&&A.b()
u=x.nA(v)
s.gdW().su(0,s.a59(s.gdW().a,w/r))
t=s.gdW().nA(s.x)
s.gdW().su(0,s.E5(s.gdW().a,t.az(0,u)))},
b6D(){this.p(new B.c8C())},
af(){var x=this,w=null
x.ar()
x.y=A.cv(w,w,w,w,x)
x.z=A.cv(w,w,w,w,x)
x.gdW().am(0,x.gao_())},
bk(d){this.bD(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdW().a1(0,x.gao_())
x.a.toString
w=x.gdW()
w.a0$=$.ac()
w.X$=0
x.aQW()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdW().a
w=u.a.w
v=new B.aKd(w,u.e,C.x,!0,x,t,t)
return A.AT(C.fU,A.d_(C.bw,v,C.a1,!1,t,t,t,t,t,t,t,t,t,t,u.gbb5(),u.gbb7(),u.gbb9(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.M(0,-0.005)),u.f,t,t,t,u.gb7w(),t)}}
B.aKd.prototype={
t(d){var x=this,w=A.Cc(x.w,new A.fW(x.c,x.d),null,x.r,!0)
return A.qD(w,x.e,null)}}
B.aDh.prototype={
nA(d){var x=this.a,w=new A.dm(new Float64Array(16))
if(w.l7(x)===0)A.ai(A.h3(x,"other","Matrix cannot be inverted"))
x=new A.eu(new Float64Array(3))
x.he(d.a,d.b,0)
x=w.mR(x).a
return new A.M(x[0],x[1])}}
B.af3.prototype={
J(){return"_GestureType."+this.b}}
B.bnE.prototype={
J(){return"PanAxis."+this.b}}
B.alL.prototype={
bU(){this.cw()
this.cS()
this.fQ()},
m(){var x=this,w=x.bH$
if(w!=null)w.a1(0,x.gfF())
x.bH$=null
x.a8()}}
B.a8e.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a8e&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.av(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a9r)","~(a9s)","~(Wm)","~(mw)"])
B.c8C.prototype={
$0(){},
$S:0};(function aliases(){var x=B.alL.prototype
x.aQW=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.afJ.prototype,"gbb7","bb8",1)
x(v,"gbb9","bba",2)
x(v,"gbb5","bb6",3)
x(v,"gb7w","b7x",4)
w(v,"gSY","b4j",0)
w(v,"gT3","b5z",0)
w(v,"gao_","b6D",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.KV,A.I)
w(B.alL,A.Z)
w(B.afJ,B.alL)
w(B.c8C,A.bQ)
w(B.aKd,A.F)
w(B.aDh,A.d8)
v(A.fs,[B.af3,B.bnE])
w(B.a8e,A.O)
x(B.alL,A.hD)})()
A.bC(b.typeUniverse,JSON.parse('{"KV":{"I":[],"e":[],"h":[]},"afJ":{"Z":["KV"]},"aKd":{"F":[],"e":[],"h":[]},"aDh":{"d8":["dm"],"b_":[]}}'))
var y={z:A.C("cn<Z<I>>"),B:A.C("MA"),l:A.C("FU"),g:A.C("an"),A:A.C("bG<M>"),f:A.C("bG<U>")};(function constants(){D.ctL=new B.bnE(3,"free")
D.tS=new B.af3(0,"pan")
D.Ar=new B.af3(1,"scale")
D.cq2=new B.af3(2,"rotate")})()};
(a=>{a["1+Py8fw9rOB4mwZAEvEXQp+qwbU="]=a.current})($__dart_deferred_initializers__);