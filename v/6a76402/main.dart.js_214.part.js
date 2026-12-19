((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
cXa(d,e,f,g){return new B.Ks(d,e,f,g,null)},
bdq(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.aA(0,e)
w=f.aA(0,e)
return e.al(0,w.rf(A.ak(x.MA(w)/t,0,1)))},
dtP(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.aA(0,q),o=e.b,n=o.aA(0,q),m=e.d,l=m.aA(0,q),k=p.MA(n),j=n.MA(n),i=p.MA(l),h=l.MA(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bdq(d,q,o),B.bdq(d,o,x),B.bdq(d,x,m),B.bdq(d,m,q)]
v=A.dm()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bd()},
dAs(){var x=A.fV()
return new B.aBJ(x,$.ab())},
ddG(d,e,f){return Math.log(f/d)/Math.log(e/100)},
df8(d,e){var x,w,v,u,t,s,r=new A.dc(new Float64Array(16))
r.c3(d)
r.l3(r)
x=e.a
w=e.b
v=new A.er(new Float64Array(3))
v.h8(x,w,0)
v=r.mM(v)
u=e.c
t=new A.er(new Float64Array(3))
t.h8(u,w,0)
t=r.mM(t)
w=e.d
s=new A.er(new Float64Array(3))
s.h8(u,w,0)
s=r.mM(s)
u=new A.er(new Float64Array(3))
u.h8(x,w,0)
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
ddv(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.R,w=0;w<4;++w){v=r[w]
u=B.dtP(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.L(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.L(x.a,t)}return B.d_u(x)},
d_u(d){return new A.L(A.je(C.l.a7(d.a,9)),A.je(C.l.a7(d.b,9)))},
dH0(d,e){if(d.l(0,e))return null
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
c6c:function c6c(){},
aIA:function aIA(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aBJ:function aBJ(d,e){var _=this
_.a=d
_.X$=0
_.a0$=e
_.aG$=_.bt$=0},
adW:function adW(d,e){this.a=d
this.b=e},
blo:function blo(d,e){this.a=d
this.b=e},
akn:function akn(){},
a7c:function a7c(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[179],B)
D=c[446]
B.Ks.prototype={
P(){var x=null,w=y.z
return new B.aew(new A.cw(x,w),new A.cw(x,w),x,x)}}
B.aew.prototype={
gdT(){var x=this.d
if(x===$){this.a.toString
x=B.dAs()
this.d=x}return x},
gQh(){var x,w=$.aA.a8$.x.h(0,this.e).gaN()
w.toString
x=y.g.a(w).gM(0)
return this.a.f.XQ(new A.ac(0,0,0+x.a,0+x.b))},
gV9(){var x=$.aA.a8$.x.h(0,this.f).gaN()
x.toString
x=y.g.a(x).gM(0)
return new A.ac(0,0,0+x.a,0+x.b)},
Dv(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.R)){x=new A.dc(new Float64Array(16))
x.c3(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dc(new Float64Array(16))
w.c3(a0)
w.e5(a1.a,a1.b,0,1)
v=B.df8(w,d.gV9())
if(d.gQh().gazY(0))return w
x=d.gQh()
u=d.ay
t=A.fV()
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
u.h8(r,x,0)
u=t.mM(u)
q=new A.er(new Float64Array(3))
q.h8(s,x,0)
q=t.mM(q)
x=new A.er(new Float64Array(3))
x.h8(s,p,0)
x=t.mM(x)
s=new A.er(new Float64Array(3))
s.h8(r,p,0)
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
x.h8(m,l,0)
u=new A.er(new Float64Array(3))
u.h8(k,l,0)
s=new A.er(new Float64Array(3))
s.h8(k,j,0)
r=new A.er(new Float64Array(3))
r.h8(m,j,0)
q=new A.er(new Float64Array(3))
q.c3(x)
x=new A.er(new Float64Array(3))
x.c3(u)
u=new A.er(new Float64Array(3))
u.c3(s)
s=new A.er(new Float64Array(3))
s.c3(r)
i=new B.a7c(q,x,u,s)
h=B.ddv(i,v)
if(h.l(0,C.R))return w
x=w.a_y().a
u=x[0]
x=x[1]
g=a0.Cd()
u-=h.a*g
x-=h.b*g
f=new A.dc(new Float64Array(16))
f.c3(a0)
s=new A.er(new Float64Array(3))
s.h8(u,x,0)
f.aeA(s)
e=B.ddv(i,B.df8(f,d.gV9()))
if(e.l(0,C.R))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dc(new Float64Array(16))
x.c3(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dc(new Float64Array(16))
s.c3(a0)
r=new A.er(new Float64Array(3))
r.h8(u,x,0)
s.aeA(r)
return s},
a4d(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dc(new Float64Array(16))
x.c3(d)
return x}w=q.gdT().a.Cd()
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
b7l(d,e,f){var x,w,v,u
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
if(D.cme===d){x=!1
break A}if(D.zS===d){this.a.toString
break A}if(D.tm===d||d==null){this.a.toString
break A}x=null}return x},
alh(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.zS
else return D.tm},
b96(d){var x,w,v=this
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
v.at=v.gdT().a.Cd()
v.as=v.gdT().nt(d.b)
v.ax=v.ay},
b98(d){var x,w,v,u,t,s,r=this,q=r.gdT().a.Cd(),p=r.x=d.c,o=r.gdT().nt(p),n=r.ch
if(n===D.tm)n=r.ch=r.alh(d)
else if(n==null){n=r.alh(d)
r.ch=n}if(!r.RB(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdT().sv(0,r.a4d(r.gdT().a,n*d.d/q))
x=r.gdT().nt(p)
n=r.gdT()
w=r.gdT().a
v=r.as
v.toString
n.sv(0,r.Dv(w,x.aA(0,v)))
u=r.gdT().nt(p)
p=r.as
p.toString
if(!B.d_u(p).l(0,B.d_u(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdT().sv(0,r.b7l(r.gdT().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dH0(n,o)}n=r.as
n.toString
s=o.aA(0,n)
r.gdT().sv(0,r.Dv(r.gdT().a,s))
r.as=r.gdT().nt(p)
break}r.a.toString},
b94(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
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
return}A:{if(D.tm===x){x=d.a.a
if(x.geq()<50){l.Q=null
return}w=l.gdT().a.a_y().a
v=w[0]
w=w[1]
l.a.toString
u=A.arD(0.0000135,v,x.a,0,C.fr)
l.a.toString
t=A.arD(0.0000135,w,x.b,0,C.fr)
x=x.geq()
l.a.toString
s=B.ddG(x,0.0000135,10)
x=u.gFw()
r=t.gFw()
q=y.A
p=q.i("fN<br.T>")
o=l.y
l.r=new A.bk(o,new A.fN(new A.kn(C.nc),new A.bD(new A.L(v,w),new A.L(x,r),q),p),p.i("bk<br.T>"))
o.e=A.ea(0,0,0,C.l.aK(s*1000),0,0)
o.am(0,l.gS4())
l.y.cU(0)
break A}if(D.zS===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdT().a.Cd()
l.a.toString
m=A.arD(0.0026999999999999997,n,x/10,0,C.fr)
l.a.toString
s=B.ddG(w,0.0000135,0.1)
x=m.ix(0,s)
w=y.f
v=w.i("fN<br.T>")
r=l.z
l.w=new A.bk(r,new A.fN(new A.kn(C.nc),new A.bD(n,x,w),v),v.i("bk<br.T>"))
r.e=A.ea(0,0,0,C.l.aK(s*1000),0,0)
r.am(0,l.gSa())
l.z.cU(0)
break A}break A}},
b5z(d){var x,w,v,u,t,s,r,q=this,p=d.gh5(),o=d.gbA(d)
if(y.l.b(d)){x=d.gdX(d)===C.f3
if(x)q.a.toString
if(x){q.a.toString
x=o.al(0,d.gtX())
w=d.gtX()
v=A.M1(d.gdP(d),null,w,x)
if(!q.RB(D.tm)){q.a.toString
return}u=q.gdT().nt(p)
t=q.gdT().nt(p.aA(0,v))
q.gdT().sv(0,q.Dv(q.gdT().a,t.aA(0,u)))
q.a.toString
return}if(d.gtX().b===0)return
x=d.gtX()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghE(d)
else return
q.a.toString
if(!q.RB(D.zS))return
u=q.gdT().nt(p)
q.gdT().sv(0,q.a4d(q.gdT().a,s))
r=q.gdT().nt(p)
q.gdT().sv(0,q.Dv(q.gdT().a,r.aA(0,u)))
q.a.toString},
b2l(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a1(0,r.gS4())
r.r=null
q=r.y
q.sv(0,q.a)
return}q=r.gdT().a.a_y().a
x=q[0]
q=q[1]
w=r.gdT()
v=r.gdT().a
u=r.gdT()
t=r.r
s=t.b
t=t.a
w.sv(0,r.Dv(v,u.nt(s.aO(0,t.gv(t))).aA(0,r.gdT().nt(new A.L(x,q)))))},
b3B(){var x,w,v,u,t,s=this,r=s.z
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
r=s.gdT().a.Cd()
x=s.gdT()
v=s.x
v===$&&A.b()
u=x.nt(v)
s.gdT().sv(0,s.a4d(s.gdT().a,w/r))
t=s.gdT().nt(s.x)
s.gdT().sv(0,s.Dv(s.gdT().a,t.aA(0,u)))},
b4F(){this.p(new B.c6c())},
ag(){var x=this,w=null
x.au()
x.y=A.cE(w,w,w,w,x)
x.z=A.cE(w,w,w,w,x)
x.gdT().am(0,x.gamN())},
bi(d){this.bC(d)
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
x.aP9()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdT().a
w=u.a.w
v=new B.aIA(w,u.e,C.x,!0,x,t,t)
return A.Av(C.fF,A.d2(C.bC,v,C.a1,!1,t,t,t,t,t,t,t,t,t,t,u.gb93(),u.gb95(),u.gb97(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.L(0,-0.005)),u.f,t,t,t,u.gb5y(),t)}}
B.aIA.prototype={
t(d){var x=this,w=A.BM(x.w,new A.hi(x.c,x.d),null,x.r,!0)
return A.qk(w,x.e,null)}}
B.aBJ.prototype={
nt(d){var x=this.a,w=new A.dc(new Float64Array(16))
if(w.l3(x)===0)A.ah(A.h0(x,"other","Matrix cannot be inverted"))
x=new A.er(new Float64Array(3))
x.h8(d.a,d.b,0)
x=w.mM(x).a
return new A.L(x[0],x[1])}}
B.adW.prototype={
I(){return"_GestureType."+this.b}}
B.blo.prototype={
I(){return"PanAxis."+this.b}}
B.akn.prototype={
bT(){this.ct()
this.cO()
this.h_()},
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
var z=a.updateTypes(["~()","~(a8q)","~(a8r)","~(Vx)","~(mj)"])
B.c6c.prototype={
$0(){},
$S:0};(function aliases(){var x=B.akn.prototype
x.aP9=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.aew.prototype,"gb95","b96",1)
x(v,"gb97","b98",2)
x(v,"gb93","b94",3)
x(v,"gb5y","b5z",4)
w(v,"gS4","b2l",0)
w(v,"gSa","b3B",0)
w(v,"gamN","b4F",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.Ks,A.I)
w(B.akn,A.a2)
w(B.aew,B.akn)
w(B.c6c,A.bS)
w(B.aIA,A.G)
w(B.aBJ,A.d1)
v(A.fi,[B.adW,B.blo])
w(B.a7c,A.M)
x(B.akn,A.hN)})()
A.bF(b.typeUniverse,JSON.parse('{"Ks":{"I":[],"e":[],"f":[]},"aew":{"a2":["Ks"]},"aIA":{"G":[],"e":[],"f":[]},"aBJ":{"d1":["dc"],"aX":[]}}'))
var y={z:A.B("cw<a2<I>>"),B:A.B("M5"),l:A.B("Fz"),g:A.B("aj"),A:A.B("bD<L>"),f:A.B("bD<T>")};(function constants(){D.cpH=new B.blo(3,"free")
D.tm=new B.adW(0,"pan")
D.zS=new B.adW(1,"scale")
D.cme=new B.adW(2,"rotate")})()};
(a=>{a["0k1LPbv8PYJ+s0uUBqhDeP8lzkQ="]=a.current})($__dart_deferred_initializers__);