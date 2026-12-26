((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
cZO(d,e,f,g){return new B.KD(d,e,f,g,null)},
bdZ(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.az(0,e)
w=f.az(0,e)
return e.ak(0,w.rg(A.ai(x.Nc(w)/t,0,1)))},
dwB(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.az(0,q),o=e.b,n=o.az(0,q),m=e.d,l=m.az(0,q),k=p.Nc(n),j=n.Nc(n),i=p.Nc(l),h=l.Nc(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bdZ(d,q,o),B.bdZ(d,o,x),B.bdZ(d,x,m),B.bdZ(d,m,q)]
v=A.ds()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bh()},
dDf(){var x=A.fY()
return new B.aCe(x,$.ab())},
dgn(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dhQ(d,e){var x,w,v,u,t,s,r=new A.dj(new Float64Array(16))
r.cc(d)
r.l6(r)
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
return new B.a7z(x,w,v,t)},
dgb(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.S,w=0;w<4;++w){v=r[w]
u=B.dwB(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.L(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.L(x.a,t)}return B.d2a(x)},
d2a(d){return new A.L(A.jf(C.l.a5(d.a,9)),A.jf(C.l.a5(d.b,9)))},
dJN(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bK:C.av},
KD:function KD(d,e,f,g,h){var _=this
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
_.bH$=g
_.c=_.a=null},
c70:function c70(){},
aJ3:function aJ3(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aCe:function aCe(d,e){var _=this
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
B=a.updateHolder(c[177],B)
D=c[435]
B.KD.prototype={
R(){var x=null,w=y.z
return new B.aeT(new A.cu(x,w),new A.cu(x,w),x,x)}}
B.aeT.prototype={
gdW(){var x=this.d
if(x===$){this.a.toString
x=B.dDf()
this.d=x}return x},
gQT(){var x,w=$.az.a8$.x.h(0,this.e).gaO()
w.toString
x=y.g.a(w).gN(0)
return this.a.f.Yx(new A.ad(0,0,0+x.a,0+x.b))},
gVQ(){var x=$.az.a8$.x.h(0,this.f).gaO()
x.toString
x=y.g.a(x).gN(0)
return new A.ad(0,0,0+x.a,0+x.b)},
DW(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.S)){x=new A.dj(new Float64Array(16))
x.cc(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dj(new Float64Array(16))
w.cc(a0)
w.e7(a1.a,a1.b,0,1)
v=B.dhQ(w,d.gVQ())
if(d.gQT().gaB8(0))return w
x=d.gQT()
u=d.ay
t=A.fY()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.e7(q/2,o/2,0,1)
t.tI(u)
t.e7(-q/2,-o/2,0,1)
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
i=new B.a7z(q,x,u,s)
h=B.dgb(i,v)
if(h.l(0,C.S))return w
x=w.a0e().a
u=x[0]
x=x[1]
g=a0.CD()
u-=h.a*g
x-=h.b*g
f=new A.dj(new Float64Array(16))
f.cc(a0)
s=new A.eu(new Float64Array(3))
s.he(u,x,0)
f.afr(s)
e=B.dgb(i,B.dhQ(f,d.gVQ()))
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
s.afr(r)
return s},
a4V(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dj(new Float64Array(16))
x.cc(d)
return x}w=q.gdW().a.CD()
x=q.gVQ()
v=q.gQT()
u=q.gVQ()
t=q.gQT()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ai(s,t.ax,t.at)/w
x=new A.dj(new Float64Array(16))
x.cc(d)
x.mS(r,r,r,1)
return x},
b8R(d,e,f){var x,w,v,u
if(e===0){x=new A.dj(new Float64Array(16))
x.cc(d)
return x}w=this.gdW().nw(f)
x=new A.dj(new Float64Array(16))
x.cc(d)
v=w.a
u=w.b
x.e7(v,u,0,1)
x.tI(-e)
x.e7(-v,-u,0,1)
return x},
Sg(d){var x
A:{x=!0
if(D.col===d){x=!1
break A}if(D.A2===d){this.a.toString
break A}if(D.tC===d||d==null){this.a.toString
break A}x=null}return x},
ame(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.A2
else return D.tC},
baE(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cZ(0)
x=v.y
x.sv(0,x.a)
x=v.r
if(x!=null)x.a.a1(0,v.gSJ())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cZ(0)
x=v.z
x.sv(0,x.a)
x=v.w
if(x!=null)x.a.a1(0,v.gSP())
v.w=null}v.Q=v.ch=null
v.at=v.gdW().a.CD()
v.as=v.gdW().nw(d.b)
v.ax=v.ay},
baG(d){var x,w,v,u,t,s,r=this,q=r.gdW().a.CD(),p=r.x=d.c,o=r.gdW().nw(p),n=r.ch
if(n===D.tC)n=r.ch=r.ame(d)
else if(n==null){n=r.ame(d)
r.ch=n}if(!r.Sg(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdW().sv(0,r.a4V(r.gdW().a,n*d.d/q))
x=r.gdW().nw(p)
n=r.gdW()
w=r.gdW().a
v=r.as
v.toString
n.sv(0,r.DW(w,x.az(0,v)))
u=r.gdW().nw(p)
p=r.as
p.toString
if(!B.d2a(p).l(0,B.d2a(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdW().sv(0,r.b8R(r.gdW().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dJN(n,o)}n=r.as
n.toString
s=o.az(0,n)
r.gdW().sv(0,r.DW(r.gdW().a,s))
r.as=r.gdW().nw(p)
break}r.a.toString},
baC(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a1(0,l.gSJ())
x=l.w
if(x!=null)x.a.a1(0,l.gSP())
x=l.y
x===$&&A.b()
x.sv(0,x.a)
x=l.z
x===$&&A.b()
x.sv(0,x.a)
x=l.ch
if(!l.Sg(x)){l.Q=null
return}A:{if(D.tC===x){x=d.a.a
if(x.geu()<50){l.Q=null
return}w=l.gdW().a.a0e().a
v=w[0]
w=w[1]
l.a.toString
u=A.as3(0.0000135,v,x.a,0,C.fx)
l.a.toString
t=A.as3(0.0000135,w,x.b,0,C.fx)
x=x.geu()
l.a.toString
s=B.dgn(x,0.0000135,10)
x=u.gG2()
r=t.gG2()
q=y.A
p=q.i("fP<bs.T>")
o=l.y
l.r=new A.bm(o,new A.fP(new A.ko(C.nt),new A.bD(new A.L(v,w),new A.L(x,r),q),p),p.i("bm<bs.T>"))
o.e=A.ea(0,0,0,C.l.aG(s*1000),0,0)
o.al(0,l.gSJ())
l.y.cz(0)
break A}if(D.A2===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdW().a.CD()
l.a.toString
m=A.as3(0.0026999999999999997,n,x/10,0,C.fx)
l.a.toString
s=B.dgn(w,0.0000135,0.1)
x=m.iz(0,s)
w=y.f
v=w.i("fP<bs.T>")
r=l.z
l.w=new A.bm(r,new A.fP(new A.ko(C.nt),new A.bD(n,x,w),v),v.i("bm<bs.T>"))
r.e=A.ea(0,0,0,C.l.aG(s*1000),0,0)
r.al(0,l.gSP())
l.z.cz(0)
break A}break A}},
b72(d){var x,w,v,u,t,s,r,q=this,p=d.gfX(),o=d.gbA(d)
if(y.l.b(d)){x=d.ge0(d)===C.f6
if(x)q.a.toString
if(x){q.a.toString
x=o.ak(0,d.gu0())
w=d.gu0()
v=A.Mf(d.gdT(d),null,w,x)
if(!q.Sg(D.tC)){q.a.toString
return}u=q.gdW().nw(p)
t=q.gdW().nw(p.az(0,v))
q.gdW().sv(0,q.DW(q.gdW().a,t.az(0,u)))
q.a.toString
return}if(d.gu0().b===0)return
x=d.gu0()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghK(d)
else return
q.a.toString
if(!q.Sg(D.A2))return
u=q.gdW().nw(p)
q.gdW().sv(0,q.a4V(q.gdW().a,s))
r=q.gdW().nw(p)
q.gdW().sv(0,q.DW(q.gdW().a,r.az(0,u)))
q.a.toString},
b3P(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a1(0,r.gSJ())
r.r=null
q=r.y
q.sv(0,q.a)
return}q=r.gdW().a.a0e().a
x=q[0]
q=q[1]
w=r.gdW()
v=r.gdW().a
u=r.gdW()
t=r.r
s=t.b
t=t.a
w.sv(0,r.DW(v,u.nw(s.aI(0,t.gv(t))).az(0,r.gdW().nw(new A.L(x,q)))))},
b54(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a1(0,s.gSP())
s.w=null
r=s.z
r.sv(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aI(0,r.gv(r))
r=s.gdW().a.CD()
x=s.gdW()
v=s.x
v===$&&A.b()
u=x.nw(v)
s.gdW().sv(0,s.a4V(s.gdW().a,w/r))
t=s.gdW().nw(s.x)
s.gdW().sv(0,s.DW(s.gdW().a,t.az(0,u)))},
b68(){this.p(new B.c70())},
ag(){var x=this,w=null
x.av()
x.y=A.cs(w,w,w,w,x)
x.z=A.cs(w,w,w,w,x)
x.gdW().al(0,x.ganI())},
bl(d){this.bE(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdW().a1(0,x.ganI())
x.a.toString
w=x.gdW()
w.Z$=$.ab()
w.X$=0
x.aQt()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdW().a
w=u.a.w
v=new B.aJ3(w,u.e,C.x,!0,x,t,t)
return A.AE(C.fL,A.d5(C.bE,v,C.a2,!1,t,t,t,t,t,t,t,t,t,t,u.gbaB(),u.gbaD(),u.gbaF(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.L(0,-0.005)),u.f,t,t,t,u.gb71(),t)}}
B.aJ3.prototype={
t(d){var x=this,w=A.BW(x.w,new A.hn(x.c,x.d),null,x.r,!0)
return A.qu(w,x.e,null)}}
B.aCe.prototype={
nw(d){var x=this.a,w=new A.dj(new Float64Array(16))
if(w.l6(x)===0)A.ah(A.h4(x,"other","Matrix cannot be inverted"))
x=new A.eu(new Float64Array(3))
x.he(d.a,d.b,0)
x=w.mN(x).a
return new A.L(x[0],x[1])}}
B.aei.prototype={
J(){return"_GestureType."+this.b}}
B.bm9.prototype={
J(){return"PanAxis."+this.b}}
B.akO.prototype={
bS(){this.cu()
this.cR()
this.fP()},
m(){var x=this,w=x.bH$
if(w!=null)w.a1(0,x.gfE())
x.bH$=null
x.a9()}}
B.a7z.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a7z&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a8M)","~(a8N)","~(VS)","~(ml)"])
B.c70.prototype={
$0(){},
$S:0};(function aliases(){var x=B.akO.prototype
x.aQt=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.aeT.prototype,"gbaD","baE",1)
x(v,"gbaF","baG",2)
x(v,"gbaB","baC",3)
x(v,"gb71","b72",4)
w(v,"gSJ","b3P",0)
w(v,"gSP","b54",0)
w(v,"ganI","b68",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.KD,A.J)
w(B.akO,A.a2)
w(B.aeT,B.akO)
w(B.c70,A.bY)
w(B.aJ3,A.H)
w(B.aCe,A.d4)
v(A.ft,[B.aei,B.bm9])
w(B.a7z,A.P)
x(B.akO,A.hD)})()
A.bI(b.typeUniverse,JSON.parse('{"KD":{"J":[],"e":[],"f":[]},"aeT":{"a2":["KD"]},"aJ3":{"H":[],"e":[],"f":[]},"aCe":{"d4":["dj"],"aY":[]}}'))
var y={z:A.D("cu<a2<J>>"),B:A.D("Mj"),l:A.D("FB"),g:A.D("al"),A:A.D("bD<L>"),f:A.D("bD<W>")};(function constants(){D.crT=new B.bm9(3,"free")
D.tC=new B.aei(0,"pan")
D.A2=new B.aei(1,"scale")
D.col=new B.aei(2,"rotate")})()};
(a=>{a["caNuv+dqLWMWR3CutX32i3su6tE="]=a.current})($__dart_deferred_initializers__);