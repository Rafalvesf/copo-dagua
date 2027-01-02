((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
cX1(d,e,f,g){return new B.Ks(d,e,f,g,null)},
bdk(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.aA(0,e)
w=f.aA(0,e)
return e.al(0,w.rf(A.ak(x.MA(w)/t,0,1)))},
dtF(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.aA(0,q),o=e.b,n=o.aA(0,q),m=e.d,l=m.aA(0,q),k=p.MA(n),j=n.MA(n),i=p.MA(l),h=l.MA(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bdk(d,q,o),B.bdk(d,o,x),B.bdk(d,x,m),B.bdk(d,m,q)]
v=A.dm()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bd()},
dAg(){var x=A.fU()
return new B.aBF(x,$.ab())},
ddy(d,e,f){return Math.log(f/d)/Math.log(e/100)},
df_(d,e){var x,w,v,u,t,s,r=new A.dc(new Float64Array(16))
r.c3(d)
r.l3(r)
x=e.a
w=e.b
v=new A.er(new Float64Array(3))
v.h6(x,w,0)
v=r.mM(v)
u=e.c
t=new A.er(new Float64Array(3))
t.h6(u,w,0)
t=r.mM(t)
w=e.d
s=new A.er(new Float64Array(3))
s.h6(u,w,0)
s=r.mM(s)
u=new A.er(new Float64Array(3))
u.h6(x,w,0)
u=r.mM(u)
x=new A.er(new Float64Array(3))
x.c3(v)
w=new A.er(new Float64Array(3))
w.c3(t)
v=new A.er(new Float64Array(3))
v.c3(s)
t=new A.er(new Float64Array(3))
t.c3(u)
return new B.a7c(x,w,v,t)},
ddn(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.R,w=0;w<4;++w){v=r[w]
u=B.dtF(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.L(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.L(x.a,t)}return B.d_l(x)},
d_l(d){return new A.L(A.je(C.l.a7(d.a,9)),A.je(C.l.a7(d.b,9)))},
dGP(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bG:C.av},
Ks:function Ks(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
aew:function aew(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.er$=f
_.bG$=g
_.c=_.a=null},
c67:function c67(){},
aIw:function aIw(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aBF:function aBF(d,e){var _=this
_.a=d
_.X$=0
_.a0$=e
_.aG$=_.bt$=0},
adW:function adW(d,e){this.a=d
this.b=e},
blj:function blj(d,e){this.a=d
this.b=e},
akm:function akm(){},
a7c:function a7c(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[178],B)
D=c[447]
B.Ks.prototype={
R(){var x=null,w=y.z
return new B.aew(new A.cw(x,w),new A.cw(x,w),x,x)}}
B.aew.prototype={
gdT(){var x=this.d
if(x===$){this.a.toString
x=B.dAg()
this.d=x}return x},
gQh(){var x,w=$.aA.a8$.x.h(0,this.e).gaN()
w.toString
x=y.g.a(w).gM(0)
return this.a.f.XQ(new A.ac(0,0,0+x.a,0+x.b))},
gV9(){var x=$.aA.a8$.x.h(0,this.f).gaN()
x.toString
x=y.g.a(x).gM(0)
return new A.ac(0,0,0+x.a,0+x.b)},
Du(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.R)){x=new A.dc(new Float64Array(16))
x.c3(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dc(new Float64Array(16))
w.c3(a0)
w.e5(a1.a,a1.b,0,1)
v=B.df_(w,d.gV9())
if(d.gQh().gazX(0))return w
x=d.gQh()
u=d.ay
t=A.fU()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.e5(q/2,o/2,0,1)
t.tE(u)
t.e5(-q/2,-o/2,0,1)
u=new A.er(new Float64Array(3))
u.h6(r,x,0)
u=t.mM(u)
q=new A.er(new Float64Array(3))
q.h6(s,x,0)
q=t.mM(q)
x=new A.er(new Float64Array(3))
x.h6(s,p,0)
x=t.mM(x)
s=new A.er(new Float64Array(3))
s.h6(r,p,0)
s=t.mM(s)
r=new Float64Array(3)
new A.er(r).c3(u)
u=new Float64Array(3)
new A.er(u).c3(q)
q=new Float64Array(3)
new A.er(q).c3(x)
x=new Float64Array(3)
new A.er(x).c3(s)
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
x=new A.er(new Float64Array(3))
x.h6(m,l,0)
u=new A.er(new Float64Array(3))
u.h6(k,l,0)
s=new A.er(new Float64Array(3))
s.h6(k,j,0)
r=new A.er(new Float64Array(3))
r.h6(m,j,0)
q=new A.er(new Float64Array(3))
q.c3(x)
x=new A.er(new Float64Array(3))
x.c3(u)
u=new A.er(new Float64Array(3))
u.c3(s)
s=new A.er(new Float64Array(3))
s.c3(r)
i=new B.a7c(q,x,u,s)
h=B.ddn(i,v)
if(h.l(0,C.R))return w
x=w.a_x().a
u=x[0]
x=x[1]
g=a0.Cc()
u-=h.a*g
x-=h.b*g
f=new A.dc(new Float64Array(16))
f.c3(a0)
s=new A.er(new Float64Array(3))
s.h6(u,x,0)
f.aeA(s)
e=B.ddn(i,B.df_(f,d.gV9()))
if(e.l(0,C.R))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dc(new Float64Array(16))
x.c3(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dc(new Float64Array(16))
s.c3(a0)
r=new A.er(new Float64Array(3))
r.h6(u,x,0)
s.aeA(r)
return s},
a4c(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dc(new Float64Array(16))
x.c3(d)
return x}w=q.gdT().a.Cc()
x=q.gV9()
v=q.gQh()
u=q.gV9()
t=q.gQh()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ak(s,t.ax,t.at)/w
x=new A.dc(new Float64Array(16))
x.c3(d)
x.mR(r,r,r,1)
return x},
b7j(d,e,f){var x,w,v,u
if(e===0){x=new A.dc(new Float64Array(16))
x.c3(d)
return x}w=this.gdT().nt(f)
x=new A.dc(new Float64Array(16))
x.c3(d)
v=w.a
u=w.b
x.e5(v,u,0,1)
x.tE(-e)
x.e5(-v,-u,0,1)
return x},
RB(d){var x
A:{x=!0
if(D.cm3===d){x=!1
break A}if(D.zT===d){this.a.toString
break A}if(D.tn===d||d==null){this.a.toString
break A}x=null}return x},
alh(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.zT
else return D.tn},
b94(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cX(0)
x=v.y
x.sv(0,x.a)
x=v.r
if(x!=null)x.a.a1(0,v.gS4())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cX(0)
x=v.z
x.sv(0,x.a)
x=v.w
if(x!=null)x.a.a1(0,v.gSa())
v.w=null}v.Q=v.ch=null
v.at=v.gdT().a.Cc()
v.as=v.gdT().nt(d.b)
v.ax=v.ay},
b96(d){var x,w,v,u,t,s,r=this,q=r.gdT().a.Cc(),p=r.x=d.c,o=r.gdT().nt(p),n=r.ch
if(n===D.tn)n=r.ch=r.alh(d)
else if(n==null){n=r.alh(d)
r.ch=n}if(!r.RB(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdT().sv(0,r.a4c(r.gdT().a,n*d.d/q))
x=r.gdT().nt(p)
n=r.gdT()
w=r.gdT().a
v=r.as
v.toString
n.sv(0,r.Du(w,x.aA(0,v)))
u=r.gdT().nt(p)
p=r.as
p.toString
if(!B.d_l(p).l(0,B.d_l(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdT().sv(0,r.b7j(r.gdT().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dGP(n,o)}n=r.as
n.toString
s=o.aA(0,n)
r.gdT().sv(0,r.Du(r.gdT().a,s))
r.as=r.gdT().nt(p)
break}r.a.toString},
b92(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a1(0,l.gS4())
x=l.w
if(x!=null)x.a.a1(0,l.gSa())
x=l.y
x===$&&A.b()
x.sv(0,x.a)
x=l.z
x===$&&A.b()
x.sv(0,x.a)
x=l.ch
if(!l.RB(x)){l.Q=null
return}A:{if(D.tn===x){x=d.a.a
if(x.geq()<50){l.Q=null
return}w=l.gdT().a.a_x().a
v=w[0]
w=w[1]
l.a.toString
u=A.arB(0.0000135,v,x.a,0,C.fq)
l.a.toString
t=A.arB(0.0000135,w,x.b,0,C.fq)
x=x.geq()
l.a.toString
s=B.ddy(x,0.0000135,10)
x=u.gFw()
r=t.gFw()
q=y.A
p=q.i("fM<br.T>")
o=l.y
l.r=new A.bk(o,new A.fM(new A.km(C.nd),new A.bD(new A.L(v,w),new A.L(x,r),q),p),p.i("bk<br.T>"))
o.e=A.ea(0,0,0,C.l.aK(s*1000),0,0)
o.am(0,l.gS4())
l.y.cU(0)
break A}if(D.zT===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdT().a.Cc()
l.a.toString
m=A.arB(0.0026999999999999997,n,x/10,0,C.fq)
l.a.toString
s=B.ddy(w,0.0000135,0.1)
x=m.ix(0,s)
w=y.f
v=w.i("fM<br.T>")
r=l.z
l.w=new A.bk(r,new A.fM(new A.km(C.nd),new A.bD(n,x,w),v),v.i("bk<br.T>"))
r.e=A.ea(0,0,0,C.l.aK(s*1000),0,0)
r.am(0,l.gSa())
l.z.cU(0)
break A}break A}},
b5y(d){var x,w,v,u,t,s,r,q=this,p=d.gh3(),o=d.gbA(d)
if(y.l.b(d)){x=d.gdX(d)===C.f2
if(x)q.a.toString
if(x){q.a.toString
x=o.al(0,d.gtX())
w=d.gtX()
v=A.M1(d.gdP(d),null,w,x)
if(!q.RB(D.tn)){q.a.toString
return}u=q.gdT().nt(p)
t=q.gdT().nt(p.aA(0,v))
q.gdT().sv(0,q.Du(q.gdT().a,t.aA(0,u)))
q.a.toString
return}if(d.gtX().b===0)return
x=d.gtX()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghE(d)
else return
q.a.toString
if(!q.RB(D.zT))return
u=q.gdT().nt(p)
q.gdT().sv(0,q.a4c(q.gdT().a,s))
r=q.gdT().nt(p)
q.gdT().sv(0,q.Du(q.gdT().a,r.aA(0,u)))
q.a.toString},
b2k(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a1(0,r.gS4())
r.r=null
q=r.y
q.sv(0,q.a)
return}q=r.gdT().a.a_x().a
x=q[0]
q=q[1]
w=r.gdT()
v=r.gdT().a
u=r.gdT()
t=r.r
s=t.b
t=t.a
w.sv(0,r.Du(v,u.nt(s.aO(0,t.gv(t))).aA(0,r.gdT().nt(new A.L(x,q)))))},
b3A(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a1(0,s.gSa())
s.w=null
r=s.z
r.sv(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aO(0,r.gv(r))
r=s.gdT().a.Cc()
x=s.gdT()
v=s.x
v===$&&A.b()
u=x.nt(v)
s.gdT().sv(0,s.a4c(s.gdT().a,w/r))
t=s.gdT().nt(s.x)
s.gdT().sv(0,s.Du(s.gdT().a,t.aA(0,u)))},
b4E(){this.p(new B.c67())},
ag(){var x=this,w=null
x.av()
x.y=A.cE(w,w,w,w,x)
x.z=A.cE(w,w,w,w,x)
x.gdT().am(0,x.gamN())},
bk(d){this.bE(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdT().a1(0,x.gamN())
x.a.toString
w=x.gdT()
w.a0$=$.ab()
w.X$=0
x.aP8()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdT().a
w=u.a.w
v=new B.aIw(w,u.e,C.x,!0,x,t,t)
return A.Av(C.fE,A.d2(C.bD,v,C.a1,!1,t,t,t,t,t,t,t,t,t,t,u.gb91(),u.gb93(),u.gb95(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.L(0,-0.005)),u.f,t,t,t,u.gb5x(),t)}}
B.aIw.prototype={
t(d){var x=this,w=A.BM(x.w,new A.hi(x.c,x.d),null,x.r,!0)
return A.qk(w,x.e,null)}}
B.aBF.prototype={
nt(d){var x=this.a,w=new A.dc(new Float64Array(16))
if(w.l3(x)===0)A.ah(A.h0(x,"other","Matrix cannot be inverted"))
x=new A.er(new Float64Array(3))
x.h6(d.a,d.b,0)
x=w.mM(x).a
return new A.L(x[0],x[1])}}
B.adW.prototype={
I(){return"_GestureType."+this.b}}
B.blj.prototype={
I(){return"PanAxis."+this.b}}
B.akm.prototype={
bT(){this.ct()
this.cO()
this.fZ()},
m(){var x=this,w=x.bG$
if(w!=null)w.a1(0,x.gfI())
x.bG$=null
x.a9()}}
B.a7c.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a7c&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a8q)","~(a8r)","~(Vw)","~(mj)"])
B.c67.prototype={
$0(){},
$S:0};(function aliases(){var x=B.akm.prototype
x.aP8=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.aew.prototype,"gb93","b94",1)
x(v,"gb95","b96",2)
x(v,"gb91","b92",3)
x(v,"gb5x","b5y",4)
w(v,"gS4","b2k",0)
w(v,"gSa","b3A",0)
w(v,"gamN","b4E",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.Ks,A.I)
w(B.akm,A.a2)
w(B.aew,B.akm)
w(B.c67,A.bS)
w(B.aIw,A.G)
w(B.aBF,A.d1)
v(A.fh,[B.adW,B.blj])
w(B.a7c,A.M)
x(B.akm,A.hN)})()
A.bG(b.typeUniverse,JSON.parse('{"Ks":{"I":[],"e":[],"f":[]},"aew":{"a2":["Ks"]},"aIw":{"G":[],"e":[],"f":[]},"aBF":{"d1":["dc"],"aX":[]}}'))
var y={z:A.B("cw<a2<I>>"),B:A.B("M5"),l:A.B("Fv"),g:A.B("aj"),A:A.B("bD<L>"),f:A.B("bD<T>")};(function constants(){D.cpw=new B.blj(3,"free")
D.tn=new B.adW(0,"pan")
D.zT=new B.adW(1,"scale")
D.cm3=new B.adW(2,"rotate")})()};
(a=>{a["wVadReh4trp3PptkUlTSQSwFcNk="]=a.current})($__dart_deferred_initializers__);