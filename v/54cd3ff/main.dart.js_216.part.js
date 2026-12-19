((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
cYM(d,e,f,g){return new B.Ky(d,e,f,g,null)},
bdK(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.aA(0,e)
w=f.aA(0,e)
return e.al(0,w.rf(A.al(x.MF(w)/t,0,1)))},
dvx(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.aA(0,q),o=e.b,n=o.aA(0,q),m=e.d,l=m.aA(0,q),k=p.MF(n),j=n.MF(n),i=p.MF(l),h=l.MF(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bdK(d,q,o),B.bdK(d,o,x),B.bdK(d,x,m),B.bdK(d,m,q)]
v=A.dp()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bd()},
dCa(){var x=A.fV()
return new B.aC1(x,$.ab())},
dfp(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dgP(d,e){var x,w,v,u,t,s,r=new A.di(new Float64Array(16))
r.c5(d)
r.l3(r)
x=e.a
w=e.b
v=new A.es(new Float64Array(3))
v.h9(x,w,0)
v=r.mM(v)
u=e.c
t=new A.es(new Float64Array(3))
t.h9(u,w,0)
t=r.mM(t)
w=e.d
s=new A.es(new Float64Array(3))
s.h9(u,w,0)
s=r.mM(s)
u=new A.es(new Float64Array(3))
u.h9(x,w,0)
u=r.mM(u)
x=new A.es(new Float64Array(3))
x.c5(v)
w=new A.es(new Float64Array(3))
w.c5(t)
v=new A.es(new Float64Array(3))
v.c5(s)
t=new A.es(new Float64Array(3))
t.c5(u)
return new B.a7r(x,w,v,t)},
dfe(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.T,w=0;w<4;++w){v=r[w]
u=B.dvx(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.L(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.L(x.a,t)}return B.d18(x)},
d18(d){return new A.L(A.jg(C.l.a7(d.a,9)),A.jg(C.l.a7(d.b,9)))},
dII(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.by:C.av},
Ky:function Ky(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
aeK:function aeK(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.er$=f
_.bH$=g
_.c=_.a=null},
c72:function c72(){},
aIU:function aIU(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aC1:function aC1(d,e){var _=this
_.a=d
_.X$=0
_.a0$=e
_.aG$=_.bu$=0},
ae9:function ae9(d,e){this.a=d
this.b=e},
blW:function blW(d,e){this.a=d
this.b=e},
akD:function akD(){},
a7r:function a7r(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[181],B)
D=c[449]
B.Ky.prototype={
R(){var x=null,w=y.z
return new B.aeK(new A.cx(x,w),new A.cx(x,w),x,x)}}
B.aeK.prototype={
gdT(){var x=this.d
if(x===$){this.a.toString
x=B.dCa()
this.d=x}return x},
gQm(){var x,w=$.az.a9$.x.h(0,this.e).gaN()
w.toString
x=y.g.a(w).gM(0)
return this.a.f.Y1(new A.ac(0,0,0+x.a,0+x.b))},
gVk(){var x=$.az.a9$.x.h(0,this.f).gaN()
x.toString
x=y.g.a(x).gM(0)
return new A.ac(0,0,0+x.a,0+x.b)},
Dv(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.T)){x=new A.di(new Float64Array(16))
x.c5(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.di(new Float64Array(16))
w.c5(a0)
w.e5(a1.a,a1.b,0,1)
v=B.dgP(w,d.gVk())
if(d.gQm().gaAd(0))return w
x=d.gQm()
u=d.ay
t=A.fV()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.e5(q/2,o/2,0,1)
t.tD(u)
t.e5(-q/2,-o/2,0,1)
u=new A.es(new Float64Array(3))
u.h9(r,x,0)
u=t.mM(u)
q=new A.es(new Float64Array(3))
q.h9(s,x,0)
q=t.mM(q)
x=new A.es(new Float64Array(3))
x.h9(s,p,0)
x=t.mM(x)
s=new A.es(new Float64Array(3))
s.h9(r,p,0)
s=t.mM(s)
r=new Float64Array(3)
new A.es(r).c5(u)
u=new Float64Array(3)
new A.es(u).c5(q)
q=new Float64Array(3)
new A.es(q).c5(x)
x=new Float64Array(3)
new A.es(x).c5(s)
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
x=new A.es(new Float64Array(3))
x.h9(m,l,0)
u=new A.es(new Float64Array(3))
u.h9(k,l,0)
s=new A.es(new Float64Array(3))
s.h9(k,j,0)
r=new A.es(new Float64Array(3))
r.h9(m,j,0)
q=new A.es(new Float64Array(3))
q.c5(x)
x=new A.es(new Float64Array(3))
x.c5(u)
u=new A.es(new Float64Array(3))
u.c5(s)
s=new A.es(new Float64Array(3))
s.c5(r)
i=new B.a7r(q,x,u,s)
h=B.dfe(i,v)
if(h.l(0,C.T))return w
x=w.a_I().a
u=x[0]
x=x[1]
g=a0.Cd()
u-=h.a*g
x-=h.b*g
f=new A.di(new Float64Array(16))
f.c5(a0)
s=new A.es(new Float64Array(3))
s.h9(u,x,0)
f.aeM(s)
e=B.dfe(i,B.dgP(f,d.gVk()))
if(e.l(0,C.T))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.di(new Float64Array(16))
x.c5(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.di(new Float64Array(16))
s.c5(a0)
r=new A.es(new Float64Array(3))
r.h9(u,x,0)
s.aeM(r)
return s},
a4m(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.di(new Float64Array(16))
x.c5(d)
return x}w=q.gdT().a.Cd()
x=q.gVk()
v=q.gQm()
u=q.gVk()
t=q.gQm()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.al(s,t.ax,t.at)/w
x=new A.di(new Float64Array(16))
x.c5(d)
x.mR(r,r,r,1)
return x},
b7D(d,e,f){var x,w,v,u
if(e===0){x=new A.di(new Float64Array(16))
x.c5(d)
return x}w=this.gdT().nt(f)
x=new A.di(new Float64Array(16))
x.c5(d)
v=w.a
u=w.b
x.e5(v,u,0,1)
x.tD(-e)
x.e5(-v,-u,0,1)
return x},
RK(d){var x
A:{x=!0
if(D.cmY===d){x=!1
break A}if(D.zZ===d){this.a.toString
break A}if(D.tw===d||d==null){this.a.toString
break A}x=null}return x},
alx(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.zZ
else return D.tw},
b9r(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cX(0)
x=v.y
x.sv(0,x.a)
x=v.r
if(x!=null)x.a.a2(0,v.gSc())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cX(0)
x=v.z
x.sv(0,x.a)
x=v.w
if(x!=null)x.a.a2(0,v.gSi())
v.w=null}v.Q=v.ch=null
v.at=v.gdT().a.Cd()
v.as=v.gdT().nt(d.b)
v.ax=v.ay},
b9t(d){var x,w,v,u,t,s,r=this,q=r.gdT().a.Cd(),p=r.x=d.c,o=r.gdT().nt(p),n=r.ch
if(n===D.tw)n=r.ch=r.alx(d)
else if(n==null){n=r.alx(d)
r.ch=n}if(!r.RK(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdT().sv(0,r.a4m(r.gdT().a,n*d.d/q))
x=r.gdT().nt(p)
n=r.gdT()
w=r.gdT().a
v=r.as
v.toString
n.sv(0,r.Dv(w,x.aA(0,v)))
u=r.gdT().nt(p)
p=r.as
p.toString
if(!B.d18(p).l(0,B.d18(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdT().sv(0,r.b7D(r.gdT().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dII(n,o)}n=r.as
n.toString
s=o.aA(0,n)
r.gdT().sv(0,r.Dv(r.gdT().a,s))
r.as=r.gdT().nt(p)
break}r.a.toString},
b9p(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a2(0,l.gSc())
x=l.w
if(x!=null)x.a.a2(0,l.gSi())
x=l.y
x===$&&A.b()
x.sv(0,x.a)
x=l.z
x===$&&A.b()
x.sv(0,x.a)
x=l.ch
if(!l.RK(x)){l.Q=null
return}A:{if(D.tw===x){x=d.a.a
if(x.geq()<50){l.Q=null
return}w=l.gdT().a.a_I().a
v=w[0]
w=w[1]
l.a.toString
u=A.arV(0.0000135,v,x.a,0,C.fv)
l.a.toString
t=A.arV(0.0000135,w,x.b,0,C.fv)
x=x.geq()
l.a.toString
s=B.dfp(x,0.0000135,10)
x=u.gFy()
r=t.gFy()
q=y.A
p=q.i("fO<br.T>")
o=l.y
l.r=new A.bl(o,new A.fO(new A.kq(C.ng),new A.bE(new A.L(v,w),new A.L(x,r),q),p),p.i("bl<br.T>"))
o.e=A.eb(0,0,0,C.l.aL(s*1000),0,0)
o.am(0,l.gSc())
l.y.cV(0)
break A}if(D.zZ===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdT().a.Cd()
l.a.toString
m=A.arV(0.0026999999999999997,n,x/10,0,C.fv)
l.a.toString
s=B.dfp(w,0.0000135,0.1)
x=m.iy(0,s)
w=y.f
v=w.i("fO<br.T>")
r=l.z
l.w=new A.bl(r,new A.fO(new A.kq(C.ng),new A.bE(n,x,w),v),v.i("bl<br.T>"))
r.e=A.eb(0,0,0,C.l.aL(s*1000),0,0)
r.am(0,l.gSi())
l.z.cV(0)
break A}break A}},
b5Q(d){var x,w,v,u,t,s,r,q=this,p=d.gh5(),o=d.gbA(d)
if(y.l.b(d)){x=d.gdX(d)===C.f7
if(x)q.a.toString
if(x){q.a.toString
x=o.al(0,d.gtW())
w=d.gtW()
v=A.M7(d.gdP(d),null,w,x)
if(!q.RK(D.tw)){q.a.toString
return}u=q.gdT().nt(p)
t=q.gdT().nt(p.aA(0,v))
q.gdT().sv(0,q.Dv(q.gdT().a,t.aA(0,u)))
q.a.toString
return}if(d.gtW().b===0)return
x=d.gtW()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghF(d)
else return
q.a.toString
if(!q.RK(D.zZ))return
u=q.gdT().nt(p)
q.gdT().sv(0,q.a4m(q.gdT().a,s))
r=q.gdT().nt(p)
q.gdT().sv(0,q.Dv(q.gdT().a,r.aA(0,u)))
q.a.toString},
b2C(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a2(0,r.gSc())
r.r=null
q=r.y
q.sv(0,q.a)
return}q=r.gdT().a.a_I().a
x=q[0]
q=q[1]
w=r.gdT()
v=r.gdT().a
u=r.gdT()
t=r.r
s=t.b
t=t.a
w.sv(0,r.Dv(v,u.nt(s.aO(0,t.gv(t))).aA(0,r.gdT().nt(new A.L(x,q)))))},
b3S(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a2(0,s.gSi())
s.w=null
r=s.z
r.sv(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aO(0,r.gv(r))
r=s.gdT().a.Cd()
x=s.gdT()
v=s.x
v===$&&A.b()
u=x.nt(v)
s.gdT().sv(0,s.a4m(s.gdT().a,w/r))
t=s.gdT().nt(s.x)
s.gdT().sv(0,s.Dv(s.gdT().a,t.aA(0,u)))},
b4W(){this.p(new B.c72())},
ag(){var x=this,w=null
x.aq()
x.y=A.cG(w,w,w,w,x)
x.z=A.cG(w,w,w,w,x)
x.gdT().am(0,x.gan0())},
bi(d){this.bC(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdT().a2(0,x.gan0())
x.a.toString
w=x.gdT()
w.a0$=$.ab()
w.X$=0
x.aPp()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdT().a
w=u.a.w
v=new B.aIU(w,u.e,C.x,!0,x,t,t)
return A.Ay(C.fI,A.d4(C.bD,v,C.a1,!1,t,t,t,t,t,t,t,t,t,t,u.gb9o(),u.gb9q(),u.gb9s(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.L(0,-0.005)),u.f,t,t,t,u.gb5P(),t)}}
B.aIU.prototype={
t(d){var x=this,w=A.BQ(x.w,new A.hv(x.c,x.d),null,x.r,!0)
return A.qp(w,x.e,null)}}
B.aC1.prototype={
nt(d){var x=this.a,w=new A.di(new Float64Array(16))
if(w.l3(x)===0)A.ag(A.h1(x,"other","Matrix cannot be inverted"))
x=new A.es(new Float64Array(3))
x.h9(d.a,d.b,0)
x=w.mM(x).a
return new A.L(x[0],x[1])}}
B.ae9.prototype={
I(){return"_GestureType."+this.b}}
B.blW.prototype={
I(){return"PanAxis."+this.b}}
B.akD.prototype={
bT(){this.ct()
this.cO()
this.h_()},
m(){var x=this,w=x.bH$
if(w!=null)w.a2(0,x.gfJ())
x.bH$=null
x.a8()}}
B.a7r.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a7r&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a8F)","~(a8G)","~(VH)","~(mm)"])
B.c72.prototype={
$0(){},
$S:0};(function aliases(){var x=B.akD.prototype
x.aPp=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.aeK.prototype,"gb9q","b9r",1)
x(v,"gb9s","b9t",2)
x(v,"gb9o","b9p",3)
x(v,"gb5P","b5Q",4)
w(v,"gSc","b2C",0)
w(v,"gSi","b3S",0)
w(v,"gan0","b4W",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.Ky,A.J)
w(B.akD,A.a2)
w(B.aeK,B.akD)
w(B.c72,A.bS)
w(B.aIU,A.G)
w(B.aC1,A.d3)
v(A.fk,[B.ae9,B.blW])
w(B.a7r,A.N)
x(B.akD,A.hP)})()
A.bF(b.typeUniverse,JSON.parse('{"Ky":{"J":[],"e":[],"f":[]},"aeK":{"a2":["Ky"]},"aIU":{"G":[],"e":[],"f":[]},"aC1":{"d3":["di"],"aY":[]}}'))
var y={z:A.B("cx<a2<J>>"),B:A.B("Mb"),l:A.B("FE"),g:A.B("aj"),A:A.B("bE<L>"),f:A.B("bE<T>")};(function constants(){D.cqq=new B.blW(3,"free")
D.tw=new B.ae9(0,"pan")
D.zZ=new B.ae9(1,"scale")
D.cmY=new B.ae9(2,"rotate")})()};
(a=>{a["18gCf1VAV/NU/NzDUOCTJvMsu5I="]=a.current})($__dart_deferred_initializers__);