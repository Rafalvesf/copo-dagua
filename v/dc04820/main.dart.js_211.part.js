((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
d_L(d,e,f,g){return new B.KB(d,e,f,g,null)},
bei(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.az(0,e)
w=f.az(0,e)
return e.ak(0,w.rh(A.aj(x.Ne(w)/t,0,1)))},
dxD(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.az(0,q),o=e.b,n=o.az(0,q),m=e.d,l=m.az(0,q),k=p.Ne(n),j=n.Ne(n),i=p.Ne(l),h=l.Ne(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bei(d,q,o),B.bei(d,o,x),B.bei(d,x,m),B.bei(d,m,q)]
v=A.ds()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bh()},
dEg(){var x=A.fY()
return new B.aCv(x,$.ab())},
dhi(d,e,f){return Math.log(f/d)/Math.log(e/100)},
diN(d,e){var x,w,v,u,t,s,r=new A.dj(new Float64Array(16))
r.cc(d)
r.l7(r)
x=e.a
w=e.b
v=new A.eu(new Float64Array(3))
v.he(x,w,0)
v=r.mN(v)
u=e.c
t=new A.eu(new Float64Array(3))
t.he(u,w,0)
t=r.mN(t)
w=e.d
s=new A.eu(new Float64Array(3))
s.he(u,w,0)
s=r.mN(s)
u=new A.eu(new Float64Array(3))
u.he(x,w,0)
u=r.mN(u)
x=new A.eu(new Float64Array(3))
x.cc(v)
w=new A.eu(new Float64Array(3))
w.cc(t)
v=new A.eu(new Float64Array(3))
v.cc(s)
t=new A.eu(new Float64Array(3))
t.cc(u)
return new B.a7G(x,w,v,t)},
dh6(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.S,w=0;w<4;++w){v=r[w]
u=B.dxD(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.M(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.M(x.a,t)}return B.d39(x)},
d39(d){return new A.M(A.jf(C.l.a5(d.a,9)),A.jf(C.l.a5(d.b,9)))},
dKP(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bK:C.av},
KB:function KB(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
af1:function af1(d,e,f,g){var _=this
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
c7t:function c7t(){},
aJk:function aJk(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aCv:function aCv(d,e){var _=this
_.a=d
_.X$=0
_.Z$=e
_.aE$=_.b7$=0},
aer:function aer(d,e){this.a=d
this.b=e},
bmu:function bmu(d,e){this.a=d
this.b=e},
akY:function akY(){},
a7G:function a7G(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[178],B)
D=c[436]
B.KB.prototype={
P(){var x=null,w=y.z
return new B.af1(new A.cu(x,w),new A.cu(x,w),x,x)}}
B.af1.prototype={
gdW(){var x=this.d
if(x===$){this.a.toString
x=B.dEg()
this.d=x}return x},
gQV(){var x,w=$.az.a8$.x.h(0,this.e).gaO()
w.toString
x=y.g.a(w).gN(0)
return this.a.f.YA(new A.ad(0,0,0+x.a,0+x.b))},
gVT(){var x=$.az.a8$.x.h(0,this.f).gaO()
x.toString
x=y.g.a(x).gN(0)
return new A.ad(0,0,0+x.a,0+x.b)},
DY(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.S)){x=new A.dj(new Float64Array(16))
x.cc(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dj(new Float64Array(16))
w.cc(a0)
w.e8(a1.a,a1.b,0,1)
v=B.diN(w,d.gVT())
if(d.gQV().gaBb(0))return w
x=d.gQV()
u=d.ay
t=A.fY()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.e8(q/2,o/2,0,1)
t.tK(u)
t.e8(-q/2,-o/2,0,1)
u=new A.eu(new Float64Array(3))
u.he(r,x,0)
u=t.mN(u)
q=new A.eu(new Float64Array(3))
q.he(s,x,0)
q=t.mN(q)
x=new A.eu(new Float64Array(3))
x.he(s,p,0)
x=t.mN(x)
s=new A.eu(new Float64Array(3))
s.he(r,p,0)
s=t.mN(s)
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
i=new B.a7G(q,x,u,s)
h=B.dh6(i,v)
if(h.l(0,C.S))return w
x=w.a0h().a
u=x[0]
x=x[1]
g=a0.CG()
u-=h.a*g
x-=h.b*g
f=new A.dj(new Float64Array(16))
f.cc(a0)
s=new A.eu(new Float64Array(3))
s.he(u,x,0)
f.afu(s)
e=B.dh6(i,B.diN(f,d.gVT()))
if(e.l(0,C.S))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dj(new Float64Array(16))
x.cc(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dj(new Float64Array(16))
s.cc(a0)
r=new A.eu(new Float64Array(3))
r.he(u,x,0)
s.afu(r)
return s},
a4Y(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dj(new Float64Array(16))
x.cc(d)
return x}w=q.gdW().a.CG()
x=q.gVT()
v=q.gQV()
u=q.gVT()
t=q.gQV()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.aj(s,t.ax,t.at)/w
x=new A.dj(new Float64Array(16))
x.cc(d)
x.mS(r,r,r,1)
return x},
b8W(d,e,f){var x,w,v,u
if(e===0){x=new A.dj(new Float64Array(16))
x.cc(d)
return x}w=this.gdW().nw(f)
x=new A.dj(new Float64Array(16))
x.cc(d)
v=w.a
u=w.b
x.e8(v,u,0,1)
x.tK(-e)
x.e8(-v,-u,0,1)
return x},
Si(d){var x
A:{x=!0
if(D.coQ===d){x=!1
break A}if(D.Ab===d){this.a.toString
break A}if(D.tG===d||d==null){this.a.toString
break A}x=null}return x},
ami(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.Ab
else return D.tG},
baJ(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cZ(0)
x=v.y
x.sv(0,x.a)
x=v.r
if(x!=null)x.a.a1(0,v.gSL())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cZ(0)
x=v.z
x.sv(0,x.a)
x=v.w
if(x!=null)x.a.a1(0,v.gSR())
v.w=null}v.Q=v.ch=null
v.at=v.gdW().a.CG()
v.as=v.gdW().nw(d.b)
v.ax=v.ay},
baL(d){var x,w,v,u,t,s,r=this,q=r.gdW().a.CG(),p=r.x=d.c,o=r.gdW().nw(p),n=r.ch
if(n===D.tG)n=r.ch=r.ami(d)
else if(n==null){n=r.ami(d)
r.ch=n}if(!r.Si(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdW().sv(0,r.a4Y(r.gdW().a,n*d.d/q))
x=r.gdW().nw(p)
n=r.gdW()
w=r.gdW().a
v=r.as
v.toString
n.sv(0,r.DY(w,x.az(0,v)))
u=r.gdW().nw(p)
p=r.as
p.toString
if(!B.d39(p).l(0,B.d39(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdW().sv(0,r.b8W(r.gdW().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dKP(n,o)}n=r.as
n.toString
s=o.az(0,n)
r.gdW().sv(0,r.DY(r.gdW().a,s))
r.as=r.gdW().nw(p)
break}r.a.toString},
baH(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a1(0,l.gSL())
x=l.w
if(x!=null)x.a.a1(0,l.gSR())
x=l.y
x===$&&A.b()
x.sv(0,x.a)
x=l.z
x===$&&A.b()
x.sv(0,x.a)
x=l.ch
if(!l.Si(x)){l.Q=null
return}A:{if(D.tG===x){x=d.a.a
if(x.geu()<50){l.Q=null
return}w=l.gdW().a.a0h().a
v=w[0]
w=w[1]
l.a.toString
u=A.ash(0.0000135,v,x.a,0,C.fz)
l.a.toString
t=A.ash(0.0000135,w,x.b,0,C.fz)
x=x.geu()
l.a.toString
s=B.dhi(x,0.0000135,10)
x=u.gG5()
r=t.gG5()
q=y.A
p=q.i("fP<bs.T>")
o=l.y
l.r=new A.bm(o,new A.fP(new A.ko(C.nx),new A.bD(new A.M(v,w),new A.M(x,r),q),p),p.i("bm<bs.T>"))
o.e=A.ea(0,0,0,C.l.aG(s*1000),0,0)
o.al(0,l.gSL())
l.y.cA(0)
break A}if(D.Ab===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdW().a.CG()
l.a.toString
m=A.ash(0.0026999999999999997,n,x/10,0,C.fz)
l.a.toString
s=B.dhi(w,0.0000135,0.1)
x=m.iz(0,s)
w=y.f
v=w.i("fP<bs.T>")
r=l.z
l.w=new A.bm(r,new A.fP(new A.ko(C.nx),new A.bD(n,x,w),v),v.i("bm<bs.T>"))
r.e=A.ea(0,0,0,C.l.aG(s*1000),0,0)
r.al(0,l.gSR())
l.z.cA(0)
break A}break A}},
b77(d){var x,w,v,u,t,s,r,q=this,p=d.gfW(),o=d.gbz(d)
if(y.l.b(d)){x=d.ge0(d)===C.f6
if(x)q.a.toString
if(x){q.a.toString
x=o.ak(0,d.gu2())
w=d.gu2()
v=A.Mc(d.gdT(d),null,w,x)
if(!q.Si(D.tG)){q.a.toString
return}u=q.gdW().nw(p)
t=q.gdW().nw(p.az(0,v))
q.gdW().sv(0,q.DY(q.gdW().a,t.az(0,u)))
q.a.toString
return}if(d.gu2().b===0)return
x=d.gu2()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghL(d)
else return
q.a.toString
if(!q.Si(D.Ab))return
u=q.gdW().nw(p)
q.gdW().sv(0,q.a4Y(q.gdW().a,s))
r=q.gdW().nw(p)
q.gdW().sv(0,q.DY(q.gdW().a,r.az(0,u)))
q.a.toString},
b3U(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a1(0,r.gSL())
r.r=null
q=r.y
q.sv(0,q.a)
return}q=r.gdW().a.a0h().a
x=q[0]
q=q[1]
w=r.gdW()
v=r.gdW().a
u=r.gdW()
t=r.r
s=t.b
t=t.a
w.sv(0,r.DY(v,u.nw(s.aI(0,t.gv(t))).az(0,r.gdW().nw(new A.M(x,q)))))},
b59(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a1(0,s.gSR())
s.w=null
r=s.z
r.sv(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aI(0,r.gv(r))
r=s.gdW().a.CG()
x=s.gdW()
v=s.x
v===$&&A.b()
u=x.nw(v)
s.gdW().sv(0,s.a4Y(s.gdW().a,w/r))
t=s.gdW().nw(s.x)
s.gdW().sv(0,s.DY(s.gdW().a,t.az(0,u)))},
b6d(){this.p(new B.c7t())},
ah(){var x=this,w=null
x.av()
x.y=A.cs(w,w,w,w,x)
x.z=A.cs(w,w,w,w,x)
x.gdW().al(0,x.ganM())},
bj(d){this.bC(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdW().a1(0,x.ganM())
x.a.toString
w=x.gdW()
w.Z$=$.ab()
w.X$=0
x.aQy()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdW().a
w=u.a.w
v=new B.aJk(w,u.e,C.x,!0,x,t,t)
return A.AI(C.fL,A.d5(C.bF,v,C.a2,!1,t,t,t,t,t,t,t,t,t,t,u.gbaG(),u.gbaI(),u.gbaK(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.M(0,-0.005)),u.f,t,t,t,u.gb76(),t)}}
B.aJk.prototype={
t(d){var x=this,w=A.BZ(x.w,new A.hm(x.c,x.d),null,x.r,!0)
return A.qw(w,x.e,null)}}
B.aCv.prototype={
nw(d){var x=this.a,w=new A.dj(new Float64Array(16))
if(w.l7(x)===0)A.ah(A.h4(x,"other","Matrix cannot be inverted"))
x=new A.eu(new Float64Array(3))
x.he(d.a,d.b,0)
x=w.mN(x).a
return new A.M(x[0],x[1])}}
B.aer.prototype={
J(){return"_GestureType."+this.b}}
B.bmu.prototype={
J(){return"PanAxis."+this.b}}
B.akY.prototype={
bT(){this.cv()
this.cR()
this.fP()},
m(){var x=this,w=x.bH$
if(w!=null)w.a1(0,x.gfE())
x.bH$=null
x.a9()}}
B.a7G.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a7G&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a8T)","~(a8U)","~(VR)","~(mn)"])
B.c7t.prototype={
$0(){},
$S:0};(function aliases(){var x=B.akY.prototype
x.aQy=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.af1.prototype,"gbaI","baJ",1)
x(v,"gbaK","baL",2)
x(v,"gbaG","baH",3)
x(v,"gb76","b77",4)
w(v,"gSL","b3U",0)
w(v,"gSR","b59",0)
w(v,"ganM","b6d",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.KB,A.J)
w(B.akY,A.a1)
w(B.af1,B.akY)
w(B.c7t,A.bU)
w(B.aJk,A.G)
w(B.aCv,A.d4)
v(A.ft,[B.aer,B.bmu])
w(B.a7G,A.P)
x(B.akY,A.hE)})()
A.bI(b.typeUniverse,JSON.parse('{"KB":{"J":[],"e":[],"f":[]},"af1":{"a1":["KB"]},"aJk":{"G":[],"e":[],"f":[]},"aCv":{"d4":["dj"],"aY":[]}}'))
var y={z:A.C("cu<a1<J>>"),B:A.C("Mg"),l:A.C("FB"),g:A.C("al"),A:A.C("bD<M>"),f:A.C("bD<V>")};(function constants(){D.csn=new B.bmu(3,"free")
D.tG=new B.aer(0,"pan")
D.Ab=new B.aer(1,"scale")
D.coQ=new B.aer(2,"rotate")})()};
(a=>{a["/yJAEEayYBBh4Gc9woWgYAWOlnc="]=a.current})($__dart_deferred_initializers__);