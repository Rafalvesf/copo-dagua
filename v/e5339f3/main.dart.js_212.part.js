((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
cXo(d,e,f,g){return new B.Ks(d,e,f,g,null)},
bdI(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.aA(0,e)
w=f.aA(0,e)
return e.aj(0,w.rg(A.aj(x.MG(w)/t,0,1)))},
du2(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.aA(0,q),o=e.b,n=o.aA(0,q),m=e.d,l=m.aA(0,q),k=p.MG(n),j=n.MG(n),i=p.MG(l),h=l.MG(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bdI(d,q,o),B.bdI(d,o,x),B.bdI(d,x,m),B.bdI(d,m,q)]
v=A.dq()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bd()},
dAD(){var x=A.fX()
return new B.aBT(x,$.ab())},
ddZ(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dfo(d,e){var x,w,v,u,t,s,r=new A.dg(new Float64Array(16))
r.c5(d)
r.l7(r)
x=e.a
w=e.b
v=new A.ev(new Float64Array(3))
v.h7(x,w,0)
v=r.mR(v)
u=e.c
t=new A.ev(new Float64Array(3))
t.h7(u,w,0)
t=r.mR(t)
w=e.d
s=new A.ev(new Float64Array(3))
s.h7(u,w,0)
s=r.mR(s)
u=new A.ev(new Float64Array(3))
u.h7(x,w,0)
u=r.mR(u)
x=new A.ev(new Float64Array(3))
x.c5(v)
w=new A.ev(new Float64Array(3))
w.c5(t)
v=new A.ev(new Float64Array(3))
v.c5(s)
t=new A.ev(new Float64Array(3))
t.c5(u)
return new B.a7s(x,w,v,t)},
ddO(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.R,w=0;w<4;++w){v=r[w]
u=B.du2(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.K(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.K(x.a,t)}return B.d_H(x)},
d_H(d){return new A.K(A.jh(C.k.a9(d.a,9)),A.jh(C.k.a9(d.b,9)))},
dH9(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bP:C.au},
Ks:function Ks(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
aeP:function aeP(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.es$=f
_.bG$=g
_.c=_.a=null},
c6E:function c6E(){},
aIR:function aIR(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aBT:function aBT(d,e){var _=this
_.a=d
_.X$=0
_.a_$=e
_.aG$=_.bt$=0},
aee:function aee(d,e){this.a=d
this.b=e},
blP:function blP(d,e){this.a=d
this.b=e},
akE:function akE(){},
a7s:function a7s(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[180],B)
D=c[457]
B.Ks.prototype={
P(){var x=null,w=y.z
return new B.aeP(new A.cp(x,w),new A.cp(x,w),x,x)}}
B.aeP.prototype={
gdW(){var x=this.d
if(x===$){this.a.toString
x=B.dAD()
this.d=x}return x},
gQp(){var x,w=$.aB.a8$.x.h(0,this.e).gaN()
w.toString
x=y.g.a(w).gM(0)
return this.a.f.Nf(new A.ac(0,0,0+x.a,0+x.b))},
gVg(){var x=$.aB.a8$.x.h(0,this.f).gaN()
x.toString
x=y.g.a(x).gM(0)
return new A.ac(0,0,0+x.a,0+x.b)},
Dy(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.R)){x=new A.dg(new Float64Array(16))
x.c5(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dg(new Float64Array(16))
w.c5(a0)
w.e6(a1.a,a1.b,0,1)
v=B.dfo(w,d.gVg())
if(d.gQp().gaAb(0))return w
x=d.gQp()
u=d.ay
t=A.fX()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.e6(q/2,o/2,0,1)
t.tH(u)
t.e6(-q/2,-o/2,0,1)
u=new A.ev(new Float64Array(3))
u.h7(r,x,0)
u=t.mR(u)
q=new A.ev(new Float64Array(3))
q.h7(s,x,0)
q=t.mR(q)
x=new A.ev(new Float64Array(3))
x.h7(s,p,0)
x=t.mR(x)
s=new A.ev(new Float64Array(3))
s.h7(r,p,0)
s=t.mR(s)
r=new Float64Array(3)
new A.ev(r).c5(u)
u=new Float64Array(3)
new A.ev(u).c5(q)
q=new Float64Array(3)
new A.ev(q).c5(x)
x=new Float64Array(3)
new A.ev(x).c5(s)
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
x.h7(m,l,0)
u=new A.ev(new Float64Array(3))
u.h7(k,l,0)
s=new A.ev(new Float64Array(3))
s.h7(k,j,0)
r=new A.ev(new Float64Array(3))
r.h7(m,j,0)
q=new A.ev(new Float64Array(3))
q.c5(x)
x=new A.ev(new Float64Array(3))
x.c5(u)
u=new A.ev(new Float64Array(3))
u.c5(s)
s=new A.ev(new Float64Array(3))
s.c5(r)
i=new B.a7s(q,x,u,s)
h=B.ddO(i,v)
if(h.l(0,C.R))return w
x=w.a_G().a
u=x[0]
x=x[1]
g=a0.Cg()
u-=h.a*g
x-=h.b*g
f=new A.dg(new Float64Array(16))
f.c5(a0)
s=new A.ev(new Float64Array(3))
s.h7(u,x,0)
f.aeL(s)
e=B.ddO(i,B.dfo(f,d.gVg()))
if(e.l(0,C.R))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dg(new Float64Array(16))
x.c5(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dg(new Float64Array(16))
s.c5(a0)
r=new A.ev(new Float64Array(3))
r.h7(u,x,0)
s.aeL(r)
return s},
a4n(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dg(new Float64Array(16))
x.c5(d)
return x}w=q.gdW().a.Cg()
x=q.gVg()
v=q.gQp()
u=q.gVg()
t=q.gQp()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.aj(s,t.ax,t.at)/w
x=new A.dg(new Float64Array(16))
x.c5(d)
x.mW(r,r,r,1)
return x},
b7y(d,e,f){var x,w,v,u
if(e===0){x=new A.dg(new Float64Array(16))
x.c5(d)
return x}w=this.gdW().nD(f)
x=new A.dg(new Float64Array(16))
x.c5(d)
v=w.a
u=w.b
x.e6(v,u,0,1)
x.tH(-e)
x.e6(-v,-u,0,1)
return x},
RL(d){var x
A:{x=!0
if(D.cmo===d){x=!1
break A}if(D.zS===d){this.a.toString
break A}if(D.tu===d||d==null){this.a.toString
break A}x=null}return x},
alw(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.zS
else return D.tu},
b9h(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cZ(0)
x=v.y
x.sv(0,x.a)
x=v.r
if(x!=null)x.a.a1(0,v.gSe())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cZ(0)
x=v.z
x.sv(0,x.a)
x=v.w
if(x!=null)x.a.a1(0,v.gSk())
v.w=null}v.Q=v.ch=null
v.at=v.gdW().a.Cg()
v.as=v.gdW().nD(d.b)
v.ax=v.ay},
b9j(d){var x,w,v,u,t,s,r=this,q=r.gdW().a.Cg(),p=r.x=d.c,o=r.gdW().nD(p),n=r.ch
if(n===D.tu)n=r.ch=r.alw(d)
else if(n==null){n=r.alw(d)
r.ch=n}if(!r.RL(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdW().sv(0,r.a4n(r.gdW().a,n*d.d/q))
x=r.gdW().nD(p)
n=r.gdW()
w=r.gdW().a
v=r.as
v.toString
n.sv(0,r.Dy(w,x.aA(0,v)))
u=r.gdW().nD(p)
p=r.as
p.toString
if(!B.d_H(p).l(0,B.d_H(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdW().sv(0,r.b7y(r.gdW().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dH9(n,o)}n=r.as
n.toString
s=o.aA(0,n)
r.gdW().sv(0,r.Dy(r.gdW().a,s))
r.as=r.gdW().nD(p)
break}r.a.toString},
b9f(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a1(0,l.gSe())
x=l.w
if(x!=null)x.a.a1(0,l.gSk())
x=l.y
x===$&&A.b()
x.sv(0,x.a)
x=l.z
x===$&&A.b()
x.sv(0,x.a)
x=l.ch
if(!l.RL(x)){l.Q=null
return}A:{if(D.tu===x){x=d.a.a
if(x.gey()<50){l.Q=null
return}w=l.gdW().a.a_G().a
v=w[0]
w=w[1]
l.a.toString
u=A.arS(0.0000135,v,x.a,0,C.fp)
l.a.toString
t=A.arS(0.0000135,w,x.b,0,C.fp)
x=x.gey()
l.a.toString
s=B.ddZ(x,0.0000135,10)
x=u.gFz()
r=t.gFz()
q=y.A
p=q.i("fQ<bs.T>")
o=l.y
l.r=new A.bk(o,new A.fQ(new A.kq(C.n7),new A.bC(new A.K(v,w),new A.K(x,r),q),p),p.i("bk<bs.T>"))
o.e=A.ea(0,0,0,C.k.aP(s*1000),0,0)
o.am(0,l.gSe())
l.y.cX(0)
break A}if(D.zS===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdW().a.Cg()
l.a.toString
m=A.arS(0.0026999999999999997,n,x/10,0,C.fp)
l.a.toString
s=B.ddZ(w,0.0000135,0.1)
x=m.iz(0,s)
w=y.f
v=w.i("fQ<bs.T>")
r=l.z
l.w=new A.bk(r,new A.fQ(new A.kq(C.n7),new A.bC(n,x,w),v),v.i("bk<bs.T>"))
r.e=A.ea(0,0,0,C.k.aP(s*1000),0,0)
r.am(0,l.gSk())
l.z.cX(0)
break A}break A}},
b5Q(d){var x,w,v,u,t,s,r,q=this,p=d.gh3(),o=d.gbA(d)
if(y.l.b(d)){x=d.gdZ(d)===C.f1
if(x)q.a.toString
if(x){q.a.toString
x=o.aj(0,d.gu_())
w=d.gu_()
v=A.M5(d.gdS(d),null,w,x)
if(!q.RL(D.tu)){q.a.toString
return}u=q.gdW().nD(p)
t=q.gdW().nD(p.aA(0,v))
q.gdW().sv(0,q.Dy(q.gdW().a,t.aA(0,u)))
q.a.toString
return}if(d.gu_().b===0)return
x=d.gu_()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghG(d)
else return
q.a.toString
if(!q.RL(D.zS))return
u=q.gdW().nD(p)
q.gdW().sv(0,q.a4n(q.gdW().a,s))
r=q.gdW().nD(p)
q.gdW().sv(0,q.Dy(q.gdW().a,r.aA(0,u)))
q.a.toString},
b2B(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a1(0,r.gSe())
r.r=null
q=r.y
q.sv(0,q.a)
return}q=r.gdW().a.a_G().a
x=q[0]
q=q[1]
w=r.gdW()
v=r.gdW().a
u=r.gdW()
t=r.r
s=t.b
t=t.a
w.sv(0,r.Dy(v,u.nD(s.aK(0,t.gv(t))).aA(0,r.gdW().nD(new A.K(x,q)))))},
b3T(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a1(0,s.gSk())
s.w=null
r=s.z
r.sv(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aK(0,r.gv(r))
r=s.gdW().a.Cg()
x=s.gdW()
v=s.x
v===$&&A.b()
u=x.nD(v)
s.gdW().sv(0,s.a4n(s.gdW().a,w/r))
t=s.gdW().nD(s.x)
s.gdW().sv(0,s.Dy(s.gdW().a,t.aA(0,u)))},
b4X(){this.p(new B.c6E())},
ae(){var x=this,w=null
x.ar()
x.y=A.cF(w,w,w,w,x)
x.z=A.cF(w,w,w,w,x)
x.gdW().am(0,x.gan0())},
bh(d){this.bD(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdW().a1(0,x.gan0())
x.a.toString
w=x.gdW()
w.a_$=$.ab()
w.X$=0
x.aPk()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdW().a
w=u.a.w
v=new B.aIR(w,u.e,C.y,!0,x,t,t)
return A.As(C.fB,A.d4(C.bz,v,C.a1,!1,t,t,t,t,t,t,t,t,t,t,u.gb9e(),u.gb9g(),u.gb9i(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.K(0,-0.005)),u.f,t,t,t,u.gb5P(),t)}}
B.aIR.prototype={
t(d){var x=this,w=A.NO(x.w,new A.h9(x.c,x.d),null,x.r,!0)
return A.rT(w,x.e,null)}}
B.aBT.prototype={
nD(d){var x=this.a,w=new A.dg(new Float64Array(16))
if(w.l7(x)===0)A.ak(A.h3(x,"other","Matrix cannot be inverted"))
x=new A.ev(new Float64Array(3))
x.h7(d.a,d.b,0)
x=w.mR(x).a
return new A.K(x[0],x[1])}}
B.aee.prototype={
I(){return"_GestureType."+this.b}}
B.blP.prototype={
I(){return"PanAxis."+this.b}}
B.akE.prototype={
bT(){this.cu()
this.cQ()
this.fX()},
m(){var x=this,w=x.bG$
if(w!=null)w.a1(0,x.gfH())
x.bG$=null
x.a7()}}
B.a7s.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a7s&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a8F)","~(a8G)","~(VJ)","~(mn)"])
B.c6E.prototype={
$0(){},
$S:0};(function aliases(){var x=B.akE.prototype
x.aPk=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.aeP.prototype,"gb9g","b9h",1)
x(v,"gb9i","b9j",2)
x(v,"gb9e","b9f",3)
x(v,"gb5P","b5Q",4)
w(v,"gSe","b2B",0)
w(v,"gSk","b3T",0)
w(v,"gan0","b4X",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.Ks,A.H)
w(B.akE,A.Z)
w(B.aeP,B.akE)
w(B.c6E,A.bU)
w(B.aIR,A.G)
w(B.aBT,A.d_)
v(A.fm,[B.aee,B.blP])
w(B.a7s,A.M)
x(B.akE,A.hQ)})()
A.bD(b.typeUniverse,JSON.parse('{"Ks":{"H":[],"e":[],"f":[]},"aeP":{"Z":["Ks"]},"aIR":{"G":[],"e":[],"f":[]},"aBT":{"d_":["dg"],"aX":[]}}'))
var y={z:A.B("cp<Z<H>>"),B:A.B("M9"),l:A.B("Fv"),g:A.B("ag"),A:A.B("bC<K>"),f:A.B("bC<T>")};(function constants(){D.cpU=new B.blP(3,"free")
D.tu=new B.aee(0,"pan")
D.zS=new B.aee(1,"scale")
D.cmo=new B.aee(2,"rotate")})()};
(a=>{a["26I1oVBZC2DrKZVfVFzthqovOAE="]=a.current})($__dart_deferred_initializers__);