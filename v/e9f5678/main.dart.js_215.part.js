((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
d1K(d,e,f,g){return new B.KN(d,e,f,g,null)},
bf1(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.az(0,e)
w=f.az(0,e)
return e.al(0,w.rj(A.aj(x.Ng(w)/t,0,1)))},
dzM(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.az(0,q),o=e.b,n=o.az(0,q),m=e.d,l=m.az(0,q),k=p.Ng(n),j=n.Ng(n),i=p.Ng(l),h=l.Ng(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bf1(d,q,o),B.bf1(d,o,x),B.bf1(d,x,m),B.bf1(d,m,q)]
v=A.dt()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bh()},
dGp(){var x=A.fZ()
return new B.aCT(x,$.ac())},
djj(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dkT(d,e){var x,w,v,u,t,s,r=new A.dm(new Float64Array(16))
r.ce(d)
r.l7(r)
x=e.a
w=e.b
v=new A.eu(new Float64Array(3))
v.hf(x,w,0)
v=r.mP(v)
u=e.c
t=new A.eu(new Float64Array(3))
t.hf(u,w,0)
t=r.mP(t)
w=e.d
s=new A.eu(new Float64Array(3))
s.hf(u,w,0)
s=r.mP(s)
u=new A.eu(new Float64Array(3))
u.hf(x,w,0)
u=r.mP(u)
x=new A.eu(new Float64Array(3))
x.ce(v)
w=new A.eu(new Float64Array(3))
w.ce(t)
v=new A.eu(new Float64Array(3))
v.ce(s)
t=new A.eu(new Float64Array(3))
t.ce(u)
return new B.a7X(x,w,v,t)},
dj7(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.T,w=0;w<4;++w){v=r[w]
u=B.dzM(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.M(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.M(x.a,t)}return B.d57(x)},
d57(d){return new A.M(A.ji(C.l.a5(d.a,9)),A.ji(C.l.a5(d.b,9)))},
dN0(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bJ:C.aw},
KN:function KN(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
afp:function afp(d,e,f,g){var _=this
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
c8l:function c8l(){},
aJP:function aJP(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aCT:function aCT(d,e){var _=this
_.a=d
_.X$=0
_.a0$=e
_.aF$=_.b7$=0},
aeL:function aeL(d,e){this.a=d
this.b=e},
bnd:function bnd(d,e){this.a=d
this.b=e},
alk:function alk(){},
a7X:function a7X(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[186],B)
D=c[454]
B.KN.prototype={
P(){var x=null,w=y.z
return new B.afp(new A.co(x,w),new A.co(x,w),x,x)}}
B.afp.prototype={
gdW(){var x=this.d
if(x===$){this.a.toString
x=B.dGp()
this.d=x}return x},
gQY(){var x,w=$.ay.a9$.x.h(0,this.e).gaN()
w.toString
x=y.g.a(w).gN(0)
return this.a.f.YF(new A.ad(0,0,0+x.a,0+x.b))},
gVZ(){var x=$.ay.a9$.x.h(0,this.f).gaN()
x.toString
x=y.g.a(x).gN(0)
return new A.ad(0,0,0+x.a,0+x.b)},
E0(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.T)){x=new A.dm(new Float64Array(16))
x.ce(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dm(new Float64Array(16))
w.ce(a0)
w.e9(a1.a,a1.b,0,1)
v=B.dkT(w,d.gVZ())
if(d.gQY().gaBj(0))return w
x=d.gQY()
u=d.ay
t=A.fZ()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.e9(q/2,o/2,0,1)
t.tK(u)
t.e9(-q/2,-o/2,0,1)
u=new A.eu(new Float64Array(3))
u.hf(r,x,0)
u=t.mP(u)
q=new A.eu(new Float64Array(3))
q.hf(s,x,0)
q=t.mP(q)
x=new A.eu(new Float64Array(3))
x.hf(s,p,0)
x=t.mP(x)
s=new A.eu(new Float64Array(3))
s.hf(r,p,0)
s=t.mP(s)
r=new Float64Array(3)
new A.eu(r).ce(u)
u=new Float64Array(3)
new A.eu(u).ce(q)
q=new Float64Array(3)
new A.eu(q).ce(x)
x=new Float64Array(3)
new A.eu(x).ce(s)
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
x.hf(m,l,0)
u=new A.eu(new Float64Array(3))
u.hf(k,l,0)
s=new A.eu(new Float64Array(3))
s.hf(k,j,0)
r=new A.eu(new Float64Array(3))
r.hf(m,j,0)
q=new A.eu(new Float64Array(3))
q.ce(x)
x=new A.eu(new Float64Array(3))
x.ce(u)
u=new A.eu(new Float64Array(3))
u.ce(s)
s=new A.eu(new Float64Array(3))
s.ce(r)
i=new B.a7X(q,x,u,s)
h=B.dj7(i,v)
if(h.l(0,C.T))return w
x=w.a0m().a
u=x[0]
x=x[1]
g=a0.CJ()
u-=h.a*g
x-=h.b*g
f=new A.dm(new Float64Array(16))
f.ce(a0)
s=new A.eu(new Float64Array(3))
s.hf(u,x,0)
f.afB(s)
e=B.dj7(i,B.dkT(f,d.gVZ()))
if(e.l(0,C.T))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dm(new Float64Array(16))
x.ce(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dm(new Float64Array(16))
s.ce(a0)
r=new A.eu(new Float64Array(3))
r.hf(u,x,0)
s.afB(r)
return s},
a52(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dm(new Float64Array(16))
x.ce(d)
return x}w=q.gdW().a.CJ()
x=q.gVZ()
v=q.gQY()
u=q.gVZ()
t=q.gQY()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.aj(s,t.ax,t.at)/w
x=new A.dm(new Float64Array(16))
x.ce(d)
x.mU(r,r,r,1)
return x},
b96(d,e,f){var x,w,v,u
if(e===0){x=new A.dm(new Float64Array(16))
x.ce(d)
return x}w=this.gdW().nz(f)
x=new A.dm(new Float64Array(16))
x.ce(d)
v=w.a
u=w.b
x.e9(v,u,0,1)
x.tK(-e)
x.e9(-v,-u,0,1)
return x},
Sm(d){var x
A:{x=!0
if(D.cp0===d){x=!1
break A}if(D.Ak===d){this.a.toString
break A}if(D.tR===d||d==null){this.a.toString
break A}x=null}return x},
amp(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.Ak
else return D.tR},
baT(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.d_(0)
x=v.y
x.su(0,x.a)
x=v.r
if(x!=null)x.a.a1(0,v.gSP())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.d_(0)
x=v.z
x.su(0,x.a)
x=v.w
if(x!=null)x.a.a1(0,v.gSV())
v.w=null}v.Q=v.ch=null
v.at=v.gdW().a.CJ()
v.as=v.gdW().nz(d.b)
v.ax=v.ay},
baV(d){var x,w,v,u,t,s,r=this,q=r.gdW().a.CJ(),p=r.x=d.c,o=r.gdW().nz(p),n=r.ch
if(n===D.tR)n=r.ch=r.amp(d)
else if(n==null){n=r.amp(d)
r.ch=n}if(!r.Sm(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdW().su(0,r.a52(r.gdW().a,n*d.d/q))
x=r.gdW().nz(p)
n=r.gdW()
w=r.gdW().a
v=r.as
v.toString
n.su(0,r.E0(w,x.az(0,v)))
u=r.gdW().nz(p)
p=r.as
p.toString
if(!B.d57(p).l(0,B.d57(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdW().su(0,r.b96(r.gdW().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dN0(n,o)}n=r.as
n.toString
s=o.az(0,n)
r.gdW().su(0,r.E0(r.gdW().a,s))
r.as=r.gdW().nz(p)
break}r.a.toString},
baR(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a1(0,l.gSP())
x=l.w
if(x!=null)x.a.a1(0,l.gSV())
x=l.y
x===$&&A.b()
x.su(0,x.a)
x=l.z
x===$&&A.b()
x.su(0,x.a)
x=l.ch
if(!l.Sm(x)){l.Q=null
return}A:{if(D.tR===x){x=d.a.a
if(x.gex()<50){l.Q=null
return}w=l.gdW().a.a0m().a
v=w[0]
w=w[1]
l.a.toString
u=A.asI(0.0000135,v,x.a,0,C.fG)
l.a.toString
t=A.asI(0.0000135,w,x.b,0,C.fG)
x=x.gex()
l.a.toString
s=B.djj(x,0.0000135,10)
x=u.gG8()
r=t.gG8()
q=y.A
p=q.i("fQ<bu.T>")
o=l.y
l.r=new A.bl(o,new A.fQ(new A.kt(C.nB),new A.bG(new A.M(v,w),new A.M(x,r),q),p),p.i("bl<bu.T>"))
o.e=A.dZ(0,0,0,C.l.aC(s*1000),0,0)
o.am(0,l.gSP())
l.y.cB(0)
break A}if(D.Ak===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdW().a.CJ()
l.a.toString
m=A.asI(0.0026999999999999997,n,x/10,0,C.fG)
l.a.toString
s=B.djj(w,0.0000135,0.1)
x=m.iz(0,s)
w=y.f
v=w.i("fQ<bu.T>")
r=l.z
l.w=new A.bl(r,new A.fQ(new A.kt(C.nB),new A.bG(n,x,w),v),v.i("bl<bu.T>"))
r.e=A.dZ(0,0,0,C.l.aC(s*1000),0,0)
r.am(0,l.gSV())
l.z.cB(0)
break A}break A}},
b7i(d){var x,w,v,u,t,s,r,q=this,p=d.gfX(),o=d.gbA(d)
if(y.l.b(d)){x=d.ge1(d)===C.fa
if(x)q.a.toString
if(x){q.a.toString
x=o.al(0,d.gu2())
w=d.gu2()
v=A.Mn(d.gdT(d),null,w,x)
if(!q.Sm(D.tR)){q.a.toString
return}u=q.gdW().nz(p)
t=q.gdW().nz(p.az(0,v))
q.gdW().su(0,q.E0(q.gdW().a,t.az(0,u)))
q.a.toString
return}if(d.gu2().b===0)return
x=d.gu2()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghL(d)
else return
q.a.toString
if(!q.Sm(D.Ak))return
u=q.gdW().nz(p)
q.gdW().su(0,q.a52(q.gdW().a,s))
r=q.gdW().nz(p)
q.gdW().su(0,q.E0(q.gdW().a,r.az(0,u)))
q.a.toString},
b44(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a1(0,r.gSP())
r.r=null
q=r.y
q.su(0,q.a)
return}q=r.gdW().a.a0m().a
x=q[0]
q=q[1]
w=r.gdW()
v=r.gdW().a
u=r.gdW()
t=r.r
s=t.b
t=t.a
w.su(0,r.E0(v,u.nz(s.aI(0,t.gu(t))).az(0,r.gdW().nz(new A.M(x,q)))))},
b5k(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a1(0,s.gSV())
s.w=null
r=s.z
r.su(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aI(0,r.gu(r))
r=s.gdW().a.CJ()
x=s.gdW()
v=s.x
v===$&&A.b()
u=x.nz(v)
s.gdW().su(0,s.a52(s.gdW().a,w/r))
t=s.gdW().nz(s.x)
s.gdW().su(0,s.E0(s.gdW().a,t.az(0,u)))},
b6o(){this.p(new B.c8l())},
af(){var x=this,w=null
x.ar()
x.y=A.cv(w,w,w,w,x)
x.z=A.cv(w,w,w,w,x)
x.gdW().am(0,x.ganT())},
bk(d){this.bD(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdW().a1(0,x.ganT())
x.a.toString
w=x.gdW()
w.a0$=$.ac()
w.X$=0
x.aQH()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdW().a
w=u.a.w
v=new B.aJP(w,u.e,C.x,!0,x,t,t)
return A.AP(C.fS,A.d_(C.bu,v,C.a2,!1,t,t,t,t,t,t,t,t,t,t,u.gbaQ(),u.gbaS(),u.gbaU(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.M(0,-0.005)),u.f,t,t,t,u.gb7h(),t)}}
B.aJP.prototype={
t(d){var x=this,w=A.C7(x.w,new A.fY(x.c,x.d),null,x.r,!0)
return A.qy(w,x.e,null)}}
B.aCT.prototype={
nz(d){var x=this.a,w=new A.dm(new Float64Array(16))
if(w.l7(x)===0)A.ai(A.h5(x,"other","Matrix cannot be inverted"))
x=new A.eu(new Float64Array(3))
x.hf(d.a,d.b,0)
x=w.mP(x).a
return new A.M(x[0],x[1])}}
B.aeL.prototype={
J(){return"_GestureType."+this.b}}
B.bnd.prototype={
J(){return"PanAxis."+this.b}}
B.alk.prototype={
bU(){this.cw()
this.cS()
this.fP()},
m(){var x=this,w=x.bH$
if(w!=null)w.a1(0,x.gfD())
x.bH$=null
x.a8()}}
B.a7X.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a7X&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a99)","~(a9a)","~(Wa)","~(mw)"])
B.c8l.prototype={
$0(){},
$S:0};(function aliases(){var x=B.alk.prototype
x.aQH=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.afp.prototype,"gbaS","baT",1)
x(v,"gbaU","baV",2)
x(v,"gbaQ","baR",3)
x(v,"gb7h","b7i",4)
w(v,"gSP","b44",0)
w(v,"gSV","b5k",0)
w(v,"ganT","b6o",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.KN,A.I)
w(B.alk,A.Z)
w(B.afp,B.alk)
w(B.c8l,A.bR)
w(B.aJP,A.F)
w(B.aCT,A.d8)
v(A.fn,[B.aeL,B.bnd])
w(B.a7X,A.O)
x(B.alk,A.hE)})()
A.bB(b.typeUniverse,JSON.parse('{"KN":{"I":[],"e":[],"f":[]},"afp":{"Z":["KN"]},"aJP":{"F":[],"e":[],"f":[]},"aCT":{"d8":["dm"],"aZ":[]}}'))
var y={z:A.B("co<Z<I>>"),B:A.B("Mr"),l:A.B("FL"),g:A.B("am"),A:A.B("bG<M>"),f:A.B("bG<U>")};(function constants(){D.csG=new B.bnd(3,"free")
D.tR=new B.aeL(0,"pan")
D.Ak=new B.aeL(1,"scale")
D.cp0=new B.aeL(2,"rotate")})()};
(a=>{a["g28IRSF+7qhYbcqcK1/snxCaR5s="]=a.current})($__dart_deferred_initializers__);