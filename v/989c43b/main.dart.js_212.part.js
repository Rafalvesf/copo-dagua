((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
cX9(d,e,f,g){return new B.Kp(d,e,f,g,null)},
bdB(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.aA(0,e)
w=f.aA(0,e)
return e.aj(0,w.rg(A.ai(x.MG(w)/t,0,1)))},
dtN(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.aA(0,q),o=e.b,n=o.aA(0,q),m=e.d,l=m.aA(0,q),k=p.MG(n),j=n.MG(n),i=p.MG(l),h=l.MG(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bdB(d,q,o),B.bdB(d,o,x),B.bdB(d,x,m),B.bdB(d,m,q)]
v=A.dr()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bd()},
dAn(){var x=A.fX()
return new B.aBQ(x,$.aa())},
ddK(d,e,f){return Math.log(f/d)/Math.log(e/100)},
df9(d,e){var x,w,v,u,t,s,r=new A.dg(new Float64Array(16))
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
return new B.a7o(x,w,v,t)},
ddz(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.R,w=0;w<4;++w){v=r[w]
u=B.dtN(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.K(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.K(x.a,t)}return B.d_s(x)},
d_s(d){return new A.K(A.jh(C.k.a9(d.a,9)),A.jh(C.k.a9(d.b,9)))},
dGT(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bQ:C.at},
Kp:function Kp(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
aeM:function aeM(d,e,f,g){var _=this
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
c6A:function c6A(){},
aIO:function aIO(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aBQ:function aBQ(d,e){var _=this
_.a=d
_.X$=0
_.a_$=e
_.aG$=_.bu$=0},
aea:function aea(d,e){this.a=d
this.b=e},
blH:function blH(d,e){this.a=d
this.b=e},
akA:function akA(){},
a7o:function a7o(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[179],B)
D=c[455]
B.Kp.prototype={
P(){var x=null,w=y.z
return new B.aeM(new A.co(x,w),new A.co(x,w),x,x)}}
B.aeM.prototype={
gdW(){var x=this.d
if(x===$){this.a.toString
x=B.dAn()
this.d=x}return x},
gQo(){var x,w=$.aA.a8$.x.h(0,this.e).gaN()
w.toString
x=y.g.a(w).gM(0)
return this.a.f.Nf(new A.ac(0,0,0+x.a,0+x.b))},
gVe(){var x=$.aA.a8$.x.h(0,this.f).gaN()
x.toString
x=y.g.a(x).gM(0)
return new A.ac(0,0,0+x.a,0+x.b)},
Dz(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.R)){x=new A.dg(new Float64Array(16))
x.c5(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dg(new Float64Array(16))
w.c5(a0)
w.e6(a1.a,a1.b,0,1)
v=B.df9(w,d.gVe())
if(d.gQo().gaAb(0))return w
x=d.gQo()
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
i=new B.a7o(q,x,u,s)
h=B.ddz(i,v)
if(h.l(0,C.R))return w
x=w.a_F().a
u=x[0]
x=x[1]
g=a0.Ch()
u-=h.a*g
x-=h.b*g
f=new A.dg(new Float64Array(16))
f.c5(a0)
s=new A.ev(new Float64Array(3))
s.h7(u,x,0)
f.aeK(s)
e=B.ddz(i,B.df9(f,d.gVe()))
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
s.aeK(r)
return s},
a4m(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dg(new Float64Array(16))
x.c5(d)
return x}w=q.gdW().a.Ch()
x=q.gVe()
v=q.gQo()
u=q.gVe()
t=q.gQo()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ai(s,t.ax,t.at)/w
x=new A.dg(new Float64Array(16))
x.c5(d)
x.mW(r,r,r,1)
return x},
b7x(d,e,f){var x,w,v,u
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
RJ(d){var x
A:{x=!0
if(D.cm2===d){x=!1
break A}if(D.zM===d){this.a.toString
break A}if(D.tr===d||d==null){this.a.toString
break A}x=null}return x},
alv(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.zM
else return D.tr},
b9g(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cZ(0)
x=v.y
x.sv(0,x.a)
x=v.r
if(x!=null)x.a.a2(0,v.gSc())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cZ(0)
x=v.z
x.sv(0,x.a)
x=v.w
if(x!=null)x.a.a2(0,v.gSi())
v.w=null}v.Q=v.ch=null
v.at=v.gdW().a.Ch()
v.as=v.gdW().nD(d.b)
v.ax=v.ay},
b9i(d){var x,w,v,u,t,s,r=this,q=r.gdW().a.Ch(),p=r.x=d.c,o=r.gdW().nD(p),n=r.ch
if(n===D.tr)n=r.ch=r.alv(d)
else if(n==null){n=r.alv(d)
r.ch=n}if(!r.RJ(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdW().sv(0,r.a4m(r.gdW().a,n*d.d/q))
x=r.gdW().nD(p)
n=r.gdW()
w=r.gdW().a
v=r.as
v.toString
n.sv(0,r.Dz(w,x.aA(0,v)))
u=r.gdW().nD(p)
p=r.as
p.toString
if(!B.d_s(p).l(0,B.d_s(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdW().sv(0,r.b7x(r.gdW().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dGT(n,o)}n=r.as
n.toString
s=o.aA(0,n)
r.gdW().sv(0,r.Dz(r.gdW().a,s))
r.as=r.gdW().nD(p)
break}r.a.toString},
b9e(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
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
if(!l.RJ(x)){l.Q=null
return}A:{if(D.tr===x){x=d.a.a
if(x.gey()<50){l.Q=null
return}w=l.gdW().a.a_F().a
v=w[0]
w=w[1]
l.a.toString
u=A.arQ(0.0000135,v,x.a,0,C.fp)
l.a.toString
t=A.arQ(0.0000135,w,x.b,0,C.fp)
x=x.gey()
l.a.toString
s=B.ddK(x,0.0000135,10)
x=u.gFC()
r=t.gFC()
q=y.A
p=q.i("fQ<bq.T>")
o=l.y
l.r=new A.bi(o,new A.fQ(new A.kq(C.n3),new A.bC(new A.K(v,w),new A.K(x,r),q),p),p.i("bi<bq.T>"))
o.e=A.e8(0,0,0,C.k.aP(s*1000),0,0)
o.am(0,l.gSc())
l.y.cX(0)
break A}if(D.zM===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdW().a.Ch()
l.a.toString
m=A.arQ(0.0026999999999999997,n,x/10,0,C.fp)
l.a.toString
s=B.ddK(w,0.0000135,0.1)
x=m.iA(0,s)
w=y.f
v=w.i("fQ<bq.T>")
r=l.z
l.w=new A.bi(r,new A.fQ(new A.kq(C.n3),new A.bC(n,x,w),v),v.i("bi<bq.T>"))
r.e=A.e8(0,0,0,C.k.aP(s*1000),0,0)
r.am(0,l.gSi())
l.z.cX(0)
break A}break A}},
b5P(d){var x,w,v,u,t,s,r,q=this,p=d.gh3(),o=d.gbz(d)
if(y.l.b(d)){x=d.gdZ(d)===C.f1
if(x)q.a.toString
if(x){q.a.toString
x=o.aj(0,d.gu_())
w=d.gu_()
v=A.M_(d.gdS(d),null,w,x)
if(!q.RJ(D.tr)){q.a.toString
return}u=q.gdW().nD(p)
t=q.gdW().nD(p.aA(0,v))
q.gdW().sv(0,q.Dz(q.gdW().a,t.aA(0,u)))
q.a.toString
return}if(d.gu_().b===0)return
x=d.gu_()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghG(d)
else return
q.a.toString
if(!q.RJ(D.zM))return
u=q.gdW().nD(p)
q.gdW().sv(0,q.a4m(q.gdW().a,s))
r=q.gdW().nD(p)
q.gdW().sv(0,q.Dz(q.gdW().a,r.aA(0,u)))
q.a.toString},
b2A(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a2(0,r.gSc())
r.r=null
q=r.y
q.sv(0,q.a)
return}q=r.gdW().a.a_F().a
x=q[0]
q=q[1]
w=r.gdW()
v=r.gdW().a
u=r.gdW()
t=r.r
s=t.b
t=t.a
w.sv(0,r.Dz(v,u.nD(s.aK(0,t.gv(t))).aA(0,r.gdW().nD(new A.K(x,q)))))},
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
w=x.aK(0,r.gv(r))
r=s.gdW().a.Ch()
x=s.gdW()
v=s.x
v===$&&A.b()
u=x.nD(v)
s.gdW().sv(0,s.a4m(s.gdW().a,w/r))
t=s.gdW().nD(s.x)
s.gdW().sv(0,s.Dz(s.gdW().a,t.aA(0,u)))},
b4W(){this.p(new B.c6A())},
ae(){var x=this,w=null
x.aq()
x.y=A.cF(w,w,w,w,x)
x.z=A.cF(w,w,w,w,x)
x.gdW().am(0,x.gan_())},
bh(d){this.bD(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdW().a2(0,x.gan_())
x.a.toString
w=x.gdW()
w.a_$=$.aa()
w.X$=0
x.aPk()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdW().a
w=u.a.w
v=new B.aIO(w,u.e,C.y,!0,x,t,t)
return A.At(C.fB,A.d4(C.by,v,C.a0,!1,t,t,t,t,t,t,t,t,t,t,u.gb9d(),u.gb9f(),u.gb9h(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.K(0,-0.005)),u.f,t,t,t,u.gb5O(),t)}}
B.aIO.prototype={
t(d){var x=this,w=A.NJ(x.w,new A.h9(x.c,x.d),null,x.r,!0)
return A.rU(w,x.e,null)}}
B.aBQ.prototype={
nD(d){var x=this.a,w=new A.dg(new Float64Array(16))
if(w.l7(x)===0)A.ak(A.h3(x,"other","Matrix cannot be inverted"))
x=new A.ev(new Float64Array(3))
x.h7(d.a,d.b,0)
x=w.mR(x).a
return new A.K(x[0],x[1])}}
B.aea.prototype={
I(){return"_GestureType."+this.b}}
B.blH.prototype={
I(){return"PanAxis."+this.b}}
B.akA.prototype={
bT(){this.cu()
this.cQ()
this.fX()},
m(){var x=this,w=x.bG$
if(w!=null)w.a2(0,x.gfH())
x.bG$=null
x.a7()}}
B.a7o.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a7o&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a8B)","~(a8C)","~(VD)","~(mo)"])
B.c6A.prototype={
$0(){},
$S:0};(function aliases(){var x=B.akA.prototype
x.aPk=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.aeM.prototype,"gb9f","b9g",1)
x(v,"gb9h","b9i",2)
x(v,"gb9d","b9e",3)
x(v,"gb5O","b5P",4)
w(v,"gSc","b2A",0)
w(v,"gSi","b3S",0)
w(v,"gan_","b4W",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.Kp,A.H)
w(B.akA,A.a0)
w(B.aeM,B.akA)
w(B.c6A,A.bU)
w(B.aIO,A.G)
w(B.aBQ,A.d_)
v(A.fk,[B.aea,B.blH])
w(B.a7o,A.M)
x(B.akA,A.hR)})()
A.bD(b.typeUniverse,JSON.parse('{"Kp":{"H":[],"e":[],"f":[]},"aeM":{"a0":["Kp"]},"aIO":{"G":[],"e":[],"f":[]},"aBQ":{"d_":["dg"],"aX":[]}}'))
var y={z:A.B("co<a0<H>>"),B:A.B("M3"),l:A.B("Ft"),g:A.B("ag"),A:A.B("bC<K>"),f:A.B("bC<T>")};(function constants(){D.cpy=new B.blH(3,"free")
D.tr=new B.aea(0,"pan")
D.zM=new B.aea(1,"scale")
D.cm2=new B.aea(2,"rotate")})()};
(a=>{a["dH4/rNksYH0r29xskXXG/ZDMLT4="]=a.current})($__dart_deferred_initializers__);