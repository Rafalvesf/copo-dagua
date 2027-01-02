((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
cZq(d,e,f,g){return new B.KC(d,e,f,g,null)},
bdZ(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.az(0,e)
w=f.az(0,e)
return e.ak(0,w.rk(A.aj(x.N9(w)/t,0,1)))},
dwa(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.az(0,q),o=e.b,n=o.az(0,q),m=e.d,l=m.az(0,q),k=p.N9(n),j=n.N9(n),i=p.N9(l),h=l.N9(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bdZ(d,q,o),B.bdZ(d,o,x),B.bdZ(d,x,m),B.bdZ(d,m,q)]
v=A.dr()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bg()},
dCP(){var x=A.fW()
return new B.aCg(x,$.ab())},
dg1(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dhs(d,e){var x,w,v,u,t,s,r=new A.dj(new Float64Array(16))
r.cc(d)
r.l6(r)
x=e.a
w=e.b
v=new A.et(new Float64Array(3))
v.hd(x,w,0)
v=r.mP(v)
u=e.c
t=new A.et(new Float64Array(3))
t.hd(u,w,0)
t=r.mP(t)
w=e.d
s=new A.et(new Float64Array(3))
s.hd(u,w,0)
s=r.mP(s)
u=new A.et(new Float64Array(3))
u.hd(x,w,0)
u=r.mP(u)
x=new A.et(new Float64Array(3))
x.cc(v)
w=new A.et(new Float64Array(3))
w.cc(t)
v=new A.et(new Float64Array(3))
v.cc(s)
t=new A.et(new Float64Array(3))
t.cc(u)
return new B.a7z(x,w,v,t)},
dfQ(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.S,w=0;w<4;++w){v=r[w]
u=B.dwa(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.L(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.L(x.a,t)}return B.d1N(x)},
d1N(d){return new A.L(A.jh(C.l.a5(d.a,9)),A.jh(C.l.a5(d.b,9)))},
dJm(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bH:C.av},
KC:function KC(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
aeT:function aeT(d,e,f,g){var _=this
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
c6V:function c6V(){},
aJ4:function aJ4(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aCg:function aCg(d,e){var _=this
_.a=d
_.X$=0
_.Z$=e
_.aE$=_.b7$=0},
aei:function aei(d,e){this.a=d
this.b=e},
bm9:function bm9(d,e){this.a=d
this.b=e},
akO:function akO(){},
a7z:function a7z(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[179],B)
D=c[438]
B.KC.prototype={
R(){var x=null,w=y.z
return new B.aeT(new A.cu(x,w),new A.cu(x,w),x,x)}}
B.aeT.prototype={
gdW(){var x=this.d
if(x===$){this.a.toString
x=B.dCP()
this.d=x}return x},
gQQ(){var x,w=$.ay.a8$.x.h(0,this.e).gaO()
w.toString
x=y.g.a(w).gN(0)
return this.a.f.Yw(new A.ac(0,0,0+x.a,0+x.b))},
gVO(){var x=$.ay.a8$.x.h(0,this.f).gaO()
x.toString
x=y.g.a(x).gN(0)
return new A.ac(0,0,0+x.a,0+x.b)},
DU(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.S)){x=new A.dj(new Float64Array(16))
x.cc(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dj(new Float64Array(16))
w.cc(a0)
w.e7(a1.a,a1.b,0,1)
v=B.dhs(w,d.gVO())
if(d.gQQ().gaB2(0))return w
x=d.gQQ()
u=d.ay
t=A.fW()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.e7(q/2,o/2,0,1)
t.tJ(u)
t.e7(-q/2,-o/2,0,1)
u=new A.et(new Float64Array(3))
u.hd(r,x,0)
u=t.mP(u)
q=new A.et(new Float64Array(3))
q.hd(s,x,0)
q=t.mP(q)
x=new A.et(new Float64Array(3))
x.hd(s,p,0)
x=t.mP(x)
s=new A.et(new Float64Array(3))
s.hd(r,p,0)
s=t.mP(s)
r=new Float64Array(3)
new A.et(r).cc(u)
u=new Float64Array(3)
new A.et(u).cc(q)
q=new Float64Array(3)
new A.et(q).cc(x)
x=new Float64Array(3)
new A.et(x).cc(s)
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
x.hd(m,l,0)
u=new A.et(new Float64Array(3))
u.hd(k,l,0)
s=new A.et(new Float64Array(3))
s.hd(k,j,0)
r=new A.et(new Float64Array(3))
r.hd(m,j,0)
q=new A.et(new Float64Array(3))
q.cc(x)
x=new A.et(new Float64Array(3))
x.cc(u)
u=new A.et(new Float64Array(3))
u.cc(s)
s=new A.et(new Float64Array(3))
s.cc(r)
i=new B.a7z(q,x,u,s)
h=B.dfQ(i,v)
if(h.l(0,C.S))return w
x=w.a0d().a
u=x[0]
x=x[1]
g=a0.CA()
u-=h.a*g
x-=h.b*g
f=new A.dj(new Float64Array(16))
f.cc(a0)
s=new A.et(new Float64Array(3))
s.hd(u,x,0)
f.afq(s)
e=B.dfQ(i,B.dhs(f,d.gVO()))
if(e.l(0,C.S))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dj(new Float64Array(16))
x.cc(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dj(new Float64Array(16))
s.cc(a0)
r=new A.et(new Float64Array(3))
r.hd(u,x,0)
s.afq(r)
return s},
a4U(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dj(new Float64Array(16))
x.cc(d)
return x}w=q.gdW().a.CA()
x=q.gVO()
v=q.gQQ()
u=q.gVO()
t=q.gQQ()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.aj(s,t.ax,t.at)/w
x=new A.dj(new Float64Array(16))
x.cc(d)
x.mU(r,r,r,1)
return x},
b8J(d,e,f){var x,w,v,u
if(e===0){x=new A.dj(new Float64Array(16))
x.cc(d)
return x}w=this.gdW().nw(f)
x=new A.dj(new Float64Array(16))
x.cc(d)
v=w.a
u=w.b
x.e7(v,u,0,1)
x.tJ(-e)
x.e7(-v,-u,0,1)
return x},
Sd(d){var x
A:{x=!0
if(D.co1===d){x=!1
break A}if(D.A0===d){this.a.toString
break A}if(D.tB===d||d==null){this.a.toString
break A}x=null}return x},
amc(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.A0
else return D.tB},
bax(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cZ(0)
x=v.y
x.sv(0,x.a)
x=v.r
if(x!=null)x.a.a0(0,v.gSG())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cZ(0)
x=v.z
x.sv(0,x.a)
x=v.w
if(x!=null)x.a.a0(0,v.gSM())
v.w=null}v.Q=v.ch=null
v.at=v.gdW().a.CA()
v.as=v.gdW().nw(d.b)
v.ax=v.ay},
baz(d){var x,w,v,u,t,s,r=this,q=r.gdW().a.CA(),p=r.x=d.c,o=r.gdW().nw(p),n=r.ch
if(n===D.tB)n=r.ch=r.amc(d)
else if(n==null){n=r.amc(d)
r.ch=n}if(!r.Sd(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdW().sv(0,r.a4U(r.gdW().a,n*d.d/q))
x=r.gdW().nw(p)
n=r.gdW()
w=r.gdW().a
v=r.as
v.toString
n.sv(0,r.DU(w,x.az(0,v)))
u=r.gdW().nw(p)
p=r.as
p.toString
if(!B.d1N(p).l(0,B.d1N(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdW().sv(0,r.b8J(r.gdW().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dJm(n,o)}n=r.as
n.toString
s=o.az(0,n)
r.gdW().sv(0,r.DU(r.gdW().a,s))
r.as=r.gdW().nw(p)
break}r.a.toString},
bav(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a0(0,l.gSG())
x=l.w
if(x!=null)x.a.a0(0,l.gSM())
x=l.y
x===$&&A.b()
x.sv(0,x.a)
x=l.z
x===$&&A.b()
x.sv(0,x.a)
x=l.ch
if(!l.Sd(x)){l.Q=null
return}A:{if(D.tB===x){x=d.a.a
if(x.geu()<50){l.Q=null
return}w=l.gdW().a.a0d().a
v=w[0]
w=w[1]
l.a.toString
u=A.as3(0.0000135,v,x.a,0,C.fw)
l.a.toString
t=A.as3(0.0000135,w,x.b,0,C.fw)
x=x.geu()
l.a.toString
s=B.dg1(x,0.0000135,10)
x=u.gG_()
r=t.gG_()
q=y.A
p=q.i("fN<bs.T>")
o=l.y
l.r=new A.bm(o,new A.fN(new A.ko(C.nt),new A.bE(new A.L(v,w),new A.L(x,r),q),p),p.i("bm<bs.T>"))
o.e=A.ea(0,0,0,C.l.aG(s*1000),0,0)
o.al(0,l.gSG())
l.y.cz(0)
break A}if(D.A0===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdW().a.CA()
l.a.toString
m=A.as3(0.0026999999999999997,n,x/10,0,C.fw)
l.a.toString
s=B.dg1(w,0.0000135,0.1)
x=m.iA(0,s)
w=y.f
v=w.i("fN<bs.T>")
r=l.z
l.w=new A.bm(r,new A.fN(new A.ko(C.nt),new A.bE(n,x,w),v),v.i("bm<bs.T>"))
r.e=A.ea(0,0,0,C.l.aG(s*1000),0,0)
r.al(0,l.gSM())
l.z.cz(0)
break A}break A}},
b6V(d){var x,w,v,u,t,s,r,q=this,p=d.gfX(),o=d.gbA(d)
if(y.l.b(d)){x=d.ge0(d)===C.f6
if(x)q.a.toString
if(x){q.a.toString
x=o.ak(0,d.gu1())
w=d.gu1()
v=A.Md(d.gdT(d),null,w,x)
if(!q.Sd(D.tB)){q.a.toString
return}u=q.gdW().nw(p)
t=q.gdW().nw(p.az(0,v))
q.gdW().sv(0,q.DU(q.gdW().a,t.az(0,u)))
q.a.toString
return}if(d.gu1().b===0)return
x=d.gu1()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghM(d)
else return
q.a.toString
if(!q.Sd(D.A0))return
u=q.gdW().nw(p)
q.gdW().sv(0,q.a4U(q.gdW().a,s))
r=q.gdW().nw(p)
q.gdW().sv(0,q.DU(q.gdW().a,r.az(0,u)))
q.a.toString},
b3H(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a0(0,r.gSG())
r.r=null
q=r.y
q.sv(0,q.a)
return}q=r.gdW().a.a0d().a
x=q[0]
q=q[1]
w=r.gdW()
v=r.gdW().a
u=r.gdW()
t=r.r
s=t.b
t=t.a
w.sv(0,r.DU(v,u.nw(s.aI(0,t.gv(t))).az(0,r.gdW().nw(new A.L(x,q)))))},
b4X(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a0(0,s.gSM())
s.w=null
r=s.z
r.sv(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aI(0,r.gv(r))
r=s.gdW().a.CA()
x=s.gdW()
v=s.x
v===$&&A.b()
u=x.nw(v)
s.gdW().sv(0,s.a4U(s.gdW().a,w/r))
t=s.gdW().nw(s.x)
s.gdW().sv(0,s.DU(s.gdW().a,t.az(0,u)))},
b60(){this.p(new B.c6V())},
ag(){var x=this,w=null
x.av()
x.y=A.cs(w,w,w,w,x)
x.z=A.cs(w,w,w,w,x)
x.gdW().al(0,x.ganG())},
bl(d){this.bE(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdW().a0(0,x.ganG())
x.a.toString
w=x.gdW()
w.Z$=$.ab()
w.X$=0
x.aQl()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdW().a
w=u.a.w
v=new B.aJ4(w,u.e,C.x,!0,x,t,t)
return A.AC(C.fL,A.d5(C.bD,v,C.a2,!1,t,t,t,t,t,t,t,t,t,t,u.gbau(),u.gbaw(),u.gbay(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.L(0,-0.005)),u.f,t,t,t,u.gb6U(),t)}}
B.aJ4.prototype={
t(d){var x=this,w=A.BU(x.w,new A.hx(x.c,x.d),null,x.r,!0)
return A.qv(w,x.e,null)}}
B.aCg.prototype={
nw(d){var x=this.a,w=new A.dj(new Float64Array(16))
if(w.l6(x)===0)A.ah(A.h3(x,"other","Matrix cannot be inverted"))
x=new A.et(new Float64Array(3))
x.hd(d.a,d.b,0)
x=w.mP(x).a
return new A.L(x[0],x[1])}}
B.aei.prototype={
J(){return"_GestureType."+this.b}}
B.bm9.prototype={
J(){return"PanAxis."+this.b}}
B.akO.prototype={
bS(){this.cu()
this.cR()
this.fP()},
m(){var x=this,w=x.bG$
if(w!=null)w.a0(0,x.gfE())
x.bG$=null
x.a9()}}
B.a7z.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a7z&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a8M)","~(a8N)","~(VP)","~(ml)"])
B.c6V.prototype={
$0(){},
$S:0};(function aliases(){var x=B.akO.prototype
x.aQl=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.aeT.prototype,"gbaw","bax",1)
x(v,"gbay","baz",2)
x(v,"gbau","bav",3)
x(v,"gb6U","b6V",4)
w(v,"gSG","b3H",0)
w(v,"gSM","b4X",0)
w(v,"ganG","b60",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.KC,A.J)
w(B.akO,A.a2)
w(B.aeT,B.akO)
w(B.c6V,A.bY)
w(B.aJ4,A.H)
w(B.aCg,A.d4)
v(A.fs,[B.aei,B.bm9])
w(B.a7z,A.N)
x(B.akO,A.hB)})()
A.bI(b.typeUniverse,JSON.parse('{"KC":{"J":[],"e":[],"f":[]},"aeT":{"a2":["KC"]},"aJ4":{"H":[],"e":[],"f":[]},"aCg":{"d4":["dj"],"aY":[]}}'))
var y={z:A.C("cu<a2<J>>"),B:A.C("Mh"),l:A.C("FA"),g:A.C("ak"),A:A.C("bE<L>"),f:A.C("bE<W>")};(function constants(){D.crz=new B.bm9(3,"free")
D.tB=new B.aei(0,"pan")
D.A0=new B.aei(1,"scale")
D.co1=new B.aei(2,"rotate")})()};
(a=>{a["I9XcQ5NsMbY1lenvPz4Thj+uGuw="]=a.current})($__dart_deferred_initializers__);