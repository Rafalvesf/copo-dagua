((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
d04(d,e,f,g){return new B.KF(d,e,f,g,null)},
beu(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.az(0,e)
w=f.az(0,e)
return e.ak(0,w.ri(A.aj(x.Ne(w)/t,0,1)))},
dy5(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.az(0,q),o=e.b,n=o.az(0,q),m=e.d,l=m.az(0,q),k=p.Ne(n),j=n.Ne(n),i=p.Ne(l),h=l.Ne(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.beu(d,q,o),B.beu(d,o,x),B.beu(d,x,m),B.beu(d,m,q)]
v=A.ds()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bh()},
dEJ(){var x=A.fZ()
return new B.aCE(x,$.ab())},
dhG(d,e,f){return Math.log(f/d)/Math.log(e/100)},
djd(d,e){var x,w,v,u,t,s,r=new A.dk(new Float64Array(16))
r.cc(d)
r.l7(r)
x=e.a
w=e.b
v=new A.eu(new Float64Array(3))
v.he(x,w,0)
v=r.mO(v)
u=e.c
t=new A.eu(new Float64Array(3))
t.he(u,w,0)
t=r.mO(t)
w=e.d
s=new A.eu(new Float64Array(3))
s.he(u,w,0)
s=r.mO(s)
u=new A.eu(new Float64Array(3))
u.he(x,w,0)
u=r.mO(u)
x=new A.eu(new Float64Array(3))
x.cc(v)
w=new A.eu(new Float64Array(3))
w.cc(t)
v=new A.eu(new Float64Array(3))
v.cc(s)
t=new A.eu(new Float64Array(3))
t.cc(u)
return new B.a7Q(x,w,v,t)},
dhu(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.S,w=0;w<4;++w){v=r[w]
u=B.dy5(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.L(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.L(x.a,t)}return B.d3t(x)},
d3t(d){return new A.L(A.jf(C.l.a5(d.a,9)),A.jf(C.l.a5(d.b,9)))},
dLh(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bK:C.av},
KF:function KF(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
afb:function afb(d,e,f,g){var _=this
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
c7H:function c7H(){},
aJv:function aJv(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aCE:function aCE(d,e){var _=this
_.a=d
_.X$=0
_.a_$=e
_.aF$=_.b7$=0},
aeB:function aeB(d,e){this.a=d
this.b=e},
bmG:function bmG(d,e){this.a=d
this.b=e},
al7:function al7(){},
a7Q:function a7Q(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[179],B)
D=c[438]
B.KF.prototype={
P(){var x=null,w=y.z
return new B.afb(new A.cp(x,w),new A.cp(x,w),x,x)}}
B.afb.prototype={
gdW(){var x=this.d
if(x===$){this.a.toString
x=B.dEJ()
this.d=x}return x},
gQV(){var x,w=$.ay.a8$.x.h(0,this.e).gaN()
w.toString
x=y.g.a(w).gN(0)
return this.a.f.YA(new A.ad(0,0,0+x.a,0+x.b))},
gVT(){var x=$.ay.a8$.x.h(0,this.f).gaN()
x.toString
x=y.g.a(x).gN(0)
return new A.ad(0,0,0+x.a,0+x.b)},
DZ(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.S)){x=new A.dk(new Float64Array(16))
x.cc(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dk(new Float64Array(16))
w.cc(a0)
w.e8(a1.a,a1.b,0,1)
v=B.djd(w,d.gVT())
if(d.gQV().gaBb(0))return w
x=d.gQV()
u=d.ay
t=A.fZ()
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
u=t.mO(u)
q=new A.eu(new Float64Array(3))
q.he(s,x,0)
q=t.mO(q)
x=new A.eu(new Float64Array(3))
x.he(s,p,0)
x=t.mO(x)
s=new A.eu(new Float64Array(3))
s.he(r,p,0)
s=t.mO(s)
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
i=new B.a7Q(q,x,u,s)
h=B.dhu(i,v)
if(h.l(0,C.S))return w
x=w.a0h().a
u=x[0]
x=x[1]
g=a0.CH()
u-=h.a*g
x-=h.b*g
f=new A.dk(new Float64Array(16))
f.cc(a0)
s=new A.eu(new Float64Array(3))
s.he(u,x,0)
f.afu(s)
e=B.dhu(i,B.djd(f,d.gVT()))
if(e.l(0,C.S))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dk(new Float64Array(16))
x.cc(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dk(new Float64Array(16))
s.cc(a0)
r=new A.eu(new Float64Array(3))
r.he(u,x,0)
s.afu(r)
return s},
a4Y(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dk(new Float64Array(16))
x.cc(d)
return x}w=q.gdW().a.CH()
x=q.gVT()
v=q.gQV()
u=q.gVT()
t=q.gQV()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.aj(s,t.ax,t.at)/w
x=new A.dk(new Float64Array(16))
x.cc(d)
x.mT(r,r,r,1)
return x},
b8X(d,e,f){var x,w,v,u
if(e===0){x=new A.dk(new Float64Array(16))
x.cc(d)
return x}w=this.gdW().ny(f)
x=new A.dk(new Float64Array(16))
x.cc(d)
v=w.a
u=w.b
x.e8(v,u,0,1)
x.tK(-e)
x.e8(-v,-u,0,1)
return x},
Si(d){var x
A:{x=!0
if(D.coX===d){x=!1
break A}if(D.Aa===d){this.a.toString
break A}if(D.tH===d||d==null){this.a.toString
break A}x=null}return x},
ami(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.Aa
else return D.tH},
baK(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.d_(0)
x=v.y
x.sv(0,x.a)
x=v.r
if(x!=null)x.a.a1(0,v.gSL())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.d_(0)
x=v.z
x.sv(0,x.a)
x=v.w
if(x!=null)x.a.a1(0,v.gSR())
v.w=null}v.Q=v.ch=null
v.at=v.gdW().a.CH()
v.as=v.gdW().ny(d.b)
v.ax=v.ay},
baM(d){var x,w,v,u,t,s,r=this,q=r.gdW().a.CH(),p=r.x=d.c,o=r.gdW().ny(p),n=r.ch
if(n===D.tH)n=r.ch=r.ami(d)
else if(n==null){n=r.ami(d)
r.ch=n}if(!r.Si(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdW().sv(0,r.a4Y(r.gdW().a,n*d.d/q))
x=r.gdW().ny(p)
n=r.gdW()
w=r.gdW().a
v=r.as
v.toString
n.sv(0,r.DZ(w,x.az(0,v)))
u=r.gdW().ny(p)
p=r.as
p.toString
if(!B.d3t(p).l(0,B.d3t(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdW().sv(0,r.b8X(r.gdW().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dLh(n,o)}n=r.as
n.toString
s=o.az(0,n)
r.gdW().sv(0,r.DZ(r.gdW().a,s))
r.as=r.gdW().ny(p)
break}r.a.toString},
baI(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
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
return}A:{if(D.tH===x){x=d.a.a
if(x.gew()<50){l.Q=null
return}w=l.gdW().a.a0h().a
v=w[0]
w=w[1]
l.a.toString
u=A.ass(0.0000135,v,x.a,0,C.fz)
l.a.toString
t=A.ass(0.0000135,w,x.b,0,C.fz)
x=x.gew()
l.a.toString
s=B.dhG(x,0.0000135,10)
x=u.gG6()
r=t.gG6()
q=y.A
p=q.i("fO<bs.T>")
o=l.y
l.r=new A.bm(o,new A.fO(new A.ko(C.nx),new A.bE(new A.L(v,w),new A.L(x,r),q),p),p.i("bm<bs.T>"))
o.e=A.eb(0,0,0,C.l.aE(s*1000),0,0)
o.al(0,l.gSL())
l.y.cA(0)
break A}if(D.Aa===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdW().a.CH()
l.a.toString
m=A.ass(0.0026999999999999997,n,x/10,0,C.fz)
l.a.toString
s=B.dhG(w,0.0000135,0.1)
x=m.iA(0,s)
w=y.f
v=w.i("fO<bs.T>")
r=l.z
l.w=new A.bm(r,new A.fO(new A.ko(C.nx),new A.bE(n,x,w),v),v.i("bm<bs.T>"))
r.e=A.eb(0,0,0,C.l.aE(s*1000),0,0)
r.al(0,l.gSR())
l.z.cA(0)
break A}break A}},
b78(d){var x,w,v,u,t,s,r,q=this,p=d.gfW(),o=d.gbz(d)
if(y.l.b(d)){x=d.ge0(d)===C.f6
if(x)q.a.toString
if(x){q.a.toString
x=o.ak(0,d.gu2())
w=d.gu2()
v=A.Mg(d.gdT(d),null,w,x)
if(!q.Si(D.tH)){q.a.toString
return}u=q.gdW().ny(p)
t=q.gdW().ny(p.az(0,v))
q.gdW().sv(0,q.DZ(q.gdW().a,t.az(0,u)))
q.a.toString
return}if(d.gu2().b===0)return
x=d.gu2()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghL(d)
else return
q.a.toString
if(!q.Si(D.Aa))return
u=q.gdW().ny(p)
q.gdW().sv(0,q.a4Y(q.gdW().a,s))
r=q.gdW().ny(p)
q.gdW().sv(0,q.DZ(q.gdW().a,r.az(0,u)))
q.a.toString},
b3V(){var x,w,v,u,t,s,r=this,q=r.y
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
w.sv(0,r.DZ(v,u.ny(s.aI(0,t.gv(t))).az(0,r.gdW().ny(new A.L(x,q)))))},
b5a(){var x,w,v,u,t,s=this,r=s.z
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
r=s.gdW().a.CH()
x=s.gdW()
v=s.x
v===$&&A.b()
u=x.ny(v)
s.gdW().sv(0,s.a4Y(s.gdW().a,w/r))
t=s.gdW().ny(s.x)
s.gdW().sv(0,s.DZ(s.gdW().a,t.az(0,u)))},
b6e(){this.p(new B.c7H())},
af(){var x=this,w=null
x.ar()
x.y=A.ct(w,w,w,w,x)
x.z=A.ct(w,w,w,w,x)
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
w.a_$=$.ab()
w.X$=0
x.aQz()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdW().a
w=u.a.w
v=new B.aJv(w,u.e,C.x,!0,x,t,t)
return A.AK(C.fL,A.d4(C.bw,v,C.a2,!1,t,t,t,t,t,t,t,t,t,t,u.gbaH(),u.gbaJ(),u.gbaL(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.L(0,-0.005)),u.f,t,t,t,u.gb77(),t)}}
B.aJv.prototype={
t(d){var x=this,w=A.C0(x.w,new A.fX(x.c,x.d),null,x.r,!0)
return A.qy(w,x.e,null)}}
B.aCE.prototype={
ny(d){var x=this.a,w=new A.dk(new Float64Array(16))
if(w.l7(x)===0)A.ah(A.h4(x,"other","Matrix cannot be inverted"))
x=new A.eu(new Float64Array(3))
x.he(d.a,d.b,0)
x=w.mO(x).a
return new A.L(x[0],x[1])}}
B.aeB.prototype={
J(){return"_GestureType."+this.b}}
B.bmG.prototype={
J(){return"PanAxis."+this.b}}
B.al7.prototype={
bT(){this.cv()
this.cR()
this.fP()},
m(){var x=this,w=x.bH$
if(w!=null)w.a1(0,x.gfE())
x.bH$=null
x.a9()}}
B.a7Q.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a7Q&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a92)","~(a93)","~(VX)","~(mp)"])
B.c7H.prototype={
$0(){},
$S:0};(function aliases(){var x=B.al7.prototype
x.aQz=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.afb.prototype,"gbaJ","baK",1)
x(v,"gbaL","baM",2)
x(v,"gbaH","baI",3)
x(v,"gb77","b78",4)
w(v,"gSL","b3V",0)
w(v,"gSR","b5a",0)
w(v,"ganM","b6e",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.KF,A.J)
w(B.al7,A.a1)
w(B.afb,B.al7)
w(B.c7H,A.bU)
w(B.aJv,A.G)
w(B.aCE,A.d5)
v(A.fu,[B.aeB,B.bmG])
w(B.a7Q,A.P)
x(B.al7,A.hE)})()
A.bI(b.typeUniverse,JSON.parse('{"KF":{"J":[],"e":[],"f":[]},"afb":{"a1":["KF"]},"aJv":{"G":[],"e":[],"f":[]},"aCE":{"d5":["dk"],"aY":[]}}'))
var y={z:A.C("cp<a1<J>>"),B:A.C("Mk"),l:A.C("FF"),g:A.C("al"),A:A.C("bE<L>"),f:A.C("bE<V>")};(function constants(){D.csu=new B.bmG(3,"free")
D.tH=new B.aeB(0,"pan")
D.Aa=new B.aeB(1,"scale")
D.coX=new B.aeB(2,"rotate")})()};
(a=>{a["2mgKsFjDLkr+LKGUeThF9NH1vbg="]=a.current})($__dart_deferred_initializers__);