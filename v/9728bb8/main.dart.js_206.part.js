((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
d8M(d,e,f,g){return new B.LN(d,e,f,g,null)},
bhW(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.ao(0,e)
w=f.ao(0,e)
return e.ai(0,w.rK(A.ao(x.O7(w)/t,0,1)))},
dHx(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.ao(0,q),o=e.b,n=o.ao(0,q),m=e.d,l=m.ao(0,q),k=p.O7(n),j=n.O7(n),i=p.O7(l),h=l.O7(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bhW(d,q,o),B.bhW(d,o,x),B.bhW(d,x,m),B.bhW(d,m,q)]
v=A.du()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bg()},
dOl(){var x=A.fQ()
return new B.aFn(x,$.ab())},
dqR(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dsq(d,e){var x,w,v,u,t,s,r=new A.dr(new Float64Array(16))
r.cg(d)
r.lg(r)
x=e.a
w=e.b
v=new A.ez(new Float64Array(3))
v.hj(x,w,0)
v=r.n0(v)
u=e.c
t=new A.ez(new Float64Array(3))
t.hj(u,w,0)
t=r.n0(t)
w=e.d
s=new A.ez(new Float64Array(3))
s.hj(u,w,0)
s=r.n0(s)
u=new A.ez(new Float64Array(3))
u.hj(x,w,0)
u=r.n0(u)
x=new A.ez(new Float64Array(3))
x.cg(v)
w=new A.ez(new Float64Array(3))
w.cg(t)
v=new A.ez(new Float64Array(3))
v.cg(s)
t=new A.ez(new Float64Array(3))
t.cg(u)
return new B.a9w(x,w,v,t)},
dqE(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.T,w=0;w<4;++w){v=r[w]
u=B.dHx(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.J(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.J(x.a,t)}return B.dcj(x)},
dcj(d){return new A.J(A.jp(C.k.a5(d.a,9)),A.jp(C.k.a5(d.b,9)))},
dV1(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bx:C.ax},
LN:function LN(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
ahe:function ahe(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.ed$=f
_.bA$=g
_.c=_.a=null},
cdl:function cdl(){},
aMl:function aMl(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aFn:function aFn(d,e){var _=this
_.a=d
_.X$=0
_.a0$=e
_.aF$=_.b9$=0},
agy:function agy(d,e){this.a=d
this.b=e},
bqT:function bqT(d,e){this.a=d
this.b=e},
anu:function anu(){},
a9w:function a9w(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[195],B)
D=c[465]
B.LN.prototype={
O(){var x=null,w=y.z
return new B.ahe(new A.cl(x,w),new A.cl(x,w),x,x)}}
B.ahe.prototype={
ge4(){var x=this.d
if(x===$){this.a.toString
x=B.dOl()
this.d=x}return x},
gRQ(){var x,w=$.aC.ae$.x.h(0,this.e).gaN()
w.toString
x=y.g.a(w).gN(0)
return this.a.f.ZA(new A.ae(0,0,0+x.a,0+x.b))},
gWR(){var x=$.aC.ae$.x.h(0,this.f).gaN()
x.toString
x=y.g.a(x).gN(0)
return new A.ae(0,0,0+x.a,0+x.b)},
Ev(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.T)){x=new A.dr(new Float64Array(16))
x.cg(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dr(new Float64Array(16))
w.cg(a0)
w.ea(a1.a,a1.b,0,1)
v=B.dsq(w,d.gWR())
if(d.gRQ().gaDm(0))return w
x=d.gRQ()
u=d.ay
t=A.fQ()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.ea(q/2,o/2,0,1)
t.rw(u)
t.ea(-q/2,-o/2,0,1)
u=new A.ez(new Float64Array(3))
u.hj(r,x,0)
u=t.n0(u)
q=new A.ez(new Float64Array(3))
q.hj(s,x,0)
q=t.n0(q)
x=new A.ez(new Float64Array(3))
x.hj(s,p,0)
x=t.n0(x)
s=new A.ez(new Float64Array(3))
s.hj(r,p,0)
s=t.n0(s)
r=new Float64Array(3)
new A.ez(r).cg(u)
u=new Float64Array(3)
new A.ez(u).cg(q)
q=new Float64Array(3)
new A.ez(q).cg(x)
x=new Float64Array(3)
new A.ez(x).cg(s)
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
x=new A.ez(new Float64Array(3))
x.hj(m,l,0)
u=new A.ez(new Float64Array(3))
u.hj(k,l,0)
s=new A.ez(new Float64Array(3))
s.hj(k,j,0)
r=new A.ez(new Float64Array(3))
r.hj(m,j,0)
q=new A.ez(new Float64Array(3))
q.cg(x)
x=new A.ez(new Float64Array(3))
x.cg(u)
u=new A.ez(new Float64Array(3))
u.cg(s)
s=new A.ez(new Float64Array(3))
s.cg(r)
i=new B.a9w(q,x,u,s)
h=B.dqE(i,v)
if(h.l(0,C.T))return w
x=w.a1q().a
u=x[0]
x=x[1]
g=a0.De()
u-=h.a*g
x-=h.b*g
f=new A.dr(new Float64Array(16))
f.cg(a0)
s=new A.ez(new Float64Array(3))
s.hj(u,x,0)
f.ah2(s)
e=B.dqE(i,B.dsq(f,d.gWR()))
if(e.l(0,C.T))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dr(new Float64Array(16))
x.cg(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dr(new Float64Array(16))
s.cg(a0)
r=new A.ez(new Float64Array(3))
r.hj(u,x,0)
s.ah2(r)
return s},
a6h(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dr(new Float64Array(16))
x.cg(d)
return x}w=q.ge4().a.De()
x=q.gWR()
v=q.gRQ()
u=q.gWR()
t=q.gRQ()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ao(s,t.ax,t.at)/w
x=new A.dr(new Float64Array(16))
x.cg(d)
x.n5(r,r,r,1)
return x},
bce(d,e,f){var x,w,v,u
if(e===0){x=new A.dr(new Float64Array(16))
x.cg(d)
return x}w=this.ge4().nK(f)
x=new A.dr(new Float64Array(16))
x.cg(d)
v=w.a
u=w.b
x.ea(v,u,0,1)
x.rw(-e)
x.ea(-v,-u,0,1)
return x},
Tg(d){var x
A:{x=!0
if(D.crO===d){x=!1
break A}if(D.AT===d){this.a.toString
break A}if(D.ug===d||d==null){this.a.toString
break A}x=null}return x},
ao0(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.AT
else return D.ug},
bes(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cW(0)
x=v.y
x.su(0,x.a)
x=v.r
if(x!=null)x.a.Y(0,v.gTJ())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cW(0)
x=v.z
x.su(0,x.a)
x=v.w
if(x!=null)x.a.Y(0,v.gTP())
v.w=null}v.Q=v.ch=null
v.at=v.ge4().a.De()
v.as=v.ge4().nK(d.b)
v.ax=v.ay},
beu(d){var x,w,v,u,t,s,r=this,q=r.ge4().a.De(),p=r.x=d.c,o=r.ge4().nK(p),n=r.ch
if(n===D.ug)n=r.ch=r.ao0(d)
else if(n==null){n=r.ao0(d)
r.ch=n}if(!r.Tg(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.ge4().su(0,r.a6h(r.ge4().a,n*d.d/q))
x=r.ge4().nK(p)
n=r.ge4()
w=r.ge4().a
v=r.as
v.toString
n.su(0,r.Ev(w,x.ao(0,v)))
u=r.ge4().nK(p)
p=r.as
p.toString
if(!B.dcj(p).l(0,B.dcj(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.ge4().su(0,r.bce(r.ge4().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dV1(n,o)}n=r.as
n.toString
s=o.ao(0,n)
r.ge4().su(0,r.Ev(r.ge4().a,s))
r.as=r.ge4().nK(p)
break}r.a.toString},
beq(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.Y(0,l.gTJ())
x=l.w
if(x!=null)x.a.Y(0,l.gTP())
x=l.y
x===$&&A.b()
x.su(0,x.a)
x=l.z
x===$&&A.b()
x.su(0,x.a)
x=l.ch
if(!l.Tg(x)){l.Q=null
return}A:{if(D.ug===x){x=d.a.a
if(x.gej()<50){l.Q=null
return}w=l.ge4().a.a1q().a
v=w[0]
w=w[1]
l.a.toString
u=A.auY(0.0000135,v,x.a,0,C.fI)
l.a.toString
t=A.auY(0.0000135,w,x.b,0,C.fI)
x=x.gej()
l.a.toString
s=B.dqR(x,0.0000135,10)
x=u.gGG()
r=t.gGG()
q=y.A
p=q.i("fe<bp.T>")
o=l.y
l.r=new A.bg(o,new A.fe(new A.jr(C.nS),new A.bj(new A.J(v,w),new A.J(x,r),q),p),p.i("bg<bp.T>"))
o.e=A.e1(0,0,0,C.k.aB(s*1000),0,0)
o.ak(0,l.gTJ())
l.y.ct(0)
break A}if(D.AT===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.ge4().a.De()
l.a.toString
m=A.auY(0.0026999999999999997,n,x/10,0,C.fI)
l.a.toString
s=B.dqR(w,0.0000135,0.1)
x=m.iG(0,s)
w=y.f
v=w.i("fe<bp.T>")
r=l.z
l.w=new A.bg(r,new A.fe(new A.jr(C.nS),new A.bj(n,x,w),v),v.i("bg<bp.T>"))
r.e=A.e1(0,0,0,C.k.aB(s*1000),0,0)
r.ak(0,l.gTP())
l.z.ct(0)
break A}break A}},
bak(d){var x,w,v,u,t,s,r,q=this,p=d.gf4(),o=d.gcl(d)
if(y.l.b(d)){x=d.gdR(d)===C.fn
if(x)q.a.toString
if(x){q.a.toString
x=o.ai(0,d.goN())
w=d.goN()
v=A.Np(d.ge0(d),null,w,x)
if(!q.Tg(D.ug)){q.a.toString
return}u=q.ge4().nK(p)
t=q.ge4().nK(p.ao(0,v))
q.ge4().su(0,q.Ev(q.ge4().a,t.ao(0,u)))
q.a.toString
return}if(d.goN().b===0)return
x=d.goN()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghN(d)
else return
q.a.toString
if(!q.Tg(D.AT))return
u=q.ge4().nK(p)
q.ge4().su(0,q.a6h(q.ge4().a,s))
r=q.ge4().nK(p)
q.ge4().su(0,q.Ev(q.ge4().a,r.ao(0,u)))
q.a.toString},
b6V(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.Y(0,r.gTJ())
r.r=null
q=r.y
q.su(0,q.a)
return}q=r.ge4().a.a1q().a
x=q[0]
q=q[1]
w=r.ge4()
v=r.ge4().a
u=r.ge4()
t=r.r
s=t.b
t=t.a
w.su(0,r.Ev(v,u.nK(s.aH(0,t.gu(t))).ao(0,r.ge4().nK(new A.J(x,q)))))},
b8c(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.Y(0,s.gTP())
s.w=null
r=s.z
r.su(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aH(0,r.gu(r))
r=s.ge4().a.De()
x=s.ge4()
v=s.x
v===$&&A.b()
u=x.nK(v)
s.ge4().su(0,s.a6h(s.ge4().a,w/r))
t=s.ge4().nK(s.x)
s.ge4().su(0,s.Ev(s.ge4().a,t.ao(0,u)))},
b9q(){this.p(new B.cdl())},
af(){var x=this,w=null
x.aq()
x.y=A.ci(w,w,w,w,x)
x.z=A.ci(w,w,w,w,x)
x.ge4().ak(0,x.gapy())},
bi(d){this.bC(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.ge4().Y(0,x.gapy())
x.a.toString
w=x.ge4()
w.a0$=$.ab()
w.X$=0
x.aTf()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.ge4().a
w=u.a.w
v=new B.aMl(w,u.e,C.x,!0,x,t,t)
return A.yL(C.fz,A.d2(C.bw,v,C.a3,!1,t,t,t,t,t,t,t,t,t,t,u.gbep(),u.gber(),u.gbet(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.J(0,-0.005)),u.f,t,t,t,t,t,u.gbaj(),t)}}
B.aMl.prototype={
t(d){var x=this,w=A.CR(x.w,new A.fK(x.c,x.d),null,x.r,!0)
return A.r3(w,x.e,null)}}
B.aFn.prototype={
nK(d){var x=this.a,w=new A.dr(new Float64Array(16))
if(w.lg(x)===0)A.ag(A.fW(x,"other","Matrix cannot be inverted"))
x=new A.ez(new Float64Array(3))
x.hj(d.a,d.b,0)
x=w.n0(x).a
return new A.J(x[0],x[1])}}
B.agy.prototype={
J(){return"_GestureType."+this.b}}
B.bqT.prototype={
J(){return"PanAxis."+this.b}}
B.anu.prototype={
bU(){this.cp()
this.cJ()
this.ft()},
m(){var x=this,w=x.bA$
if(w!=null)w.Y(0,x.gfh())
x.bA$=null
x.a8()}}
B.a9w.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a9w&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(O2)","~(O3)","~(H8)","~(lE)"])
B.cdl.prototype={
$0(){},
$S:0};(function aliases(){var x=B.anu.prototype
x.aTf=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.ahe.prototype,"gber","bes",1)
x(v,"gbet","beu",2)
x(v,"gbep","beq",3)
x(v,"gbaj","bak",4)
w(v,"gTJ","b6V",0)
w(v,"gTP","b8c",0)
w(v,"gapy","b9q",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.LN,A.I)
w(B.anu,A.Y)
w(B.ahe,B.anu)
w(B.cdl,A.bQ)
w(B.aMl,A.E)
w(B.aFn,A.cP)
v(A.fi,[B.agy,B.bqT])
w(B.a9w,A.O)
x(B.anu,A.h5)})()
A.bz(b.typeUniverse,JSON.parse('{"LN":{"I":[],"e":[],"h":[]},"ahe":{"Y":["LN"]},"aMl":{"E":[],"e":[],"h":[]},"aFn":{"cP":["dr"],"aZ":[]}}'))
var y={z:A.B("cl<Y<I>>"),B:A.B("Nt"),l:A.B("C3"),g:A.B("am"),A:A.B("bj<J>"),f:A.B("bj<U>")};(function constants(){D.cvx=new B.bqT(3,"free")
D.ug=new B.agy(0,"pan")
D.AT=new B.agy(1,"scale")
D.crO=new B.agy(2,"rotate")})()};
(a=>{a["/3/eADxrkC9XZopSt4Oxbw2whyY="]=a.current})($__dart_deferred_initializers__);