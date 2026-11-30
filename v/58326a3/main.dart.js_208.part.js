((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
cWY(d,e,f,g){return new B.Kq(d,e,f,g,null)},
bdy(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.aA(0,e)
w=f.aA(0,e)
return e.aj(0,w.rh(A.ai(x.MF(w)/t,0,1)))},
dtx(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.aA(0,q),o=e.b,n=o.aA(0,q),m=e.d,l=m.aA(0,q),k=p.MF(n),j=n.MF(n),i=p.MF(l),h=l.MF(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bdy(d,q,o),B.bdy(d,o,x),B.bdy(d,x,m),B.bdy(d,m,q)]
v=A.dr()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bd()},
dA7(){var x=A.fY()
return new B.aBM(x,$.ab())},
ddv(d,e,f){return Math.log(f/d)/Math.log(e/100)},
deV(d,e){var x,w,v,u,t,s,r=new A.dh(new Float64Array(16))
r.c5(d)
r.l7(r)
x=e.a
w=e.b
v=new A.eu(new Float64Array(3))
v.h7(x,w,0)
v=r.mR(v)
u=e.c
t=new A.eu(new Float64Array(3))
t.h7(u,w,0)
t=r.mR(t)
w=e.d
s=new A.eu(new Float64Array(3))
s.h7(u,w,0)
s=r.mR(s)
u=new A.eu(new Float64Array(3))
u.h7(x,w,0)
u=r.mR(u)
x=new A.eu(new Float64Array(3))
x.c5(v)
w=new A.eu(new Float64Array(3))
w.c5(t)
v=new A.eu(new Float64Array(3))
v.c5(s)
t=new A.eu(new Float64Array(3))
t.c5(u)
return new B.a7p(x,w,v,t)},
ddk(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.R,w=0;w<4;++w){v=r[w]
u=B.dtx(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.K(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.K(x.a,t)}return B.d_f(x)},
d_f(d){return new A.K(A.j1(C.k.a9(d.a,9)),A.j1(C.k.a9(d.b,9)))},
dGD(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bQ:C.au},
Kq:function Kq(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
aeL:function aeL(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.eu$=f
_.bG$=g
_.c=_.a=null},
c6p:function c6p(){},
aIL:function aIL(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aBM:function aBM(d,e){var _=this
_.a=d
_.X$=0
_.a_$=e
_.aG$=_.bt$=0},
ae9:function ae9(d,e){this.a=d
this.b=e},
blL:function blL(d,e){this.a=d
this.b=e},
aky:function aky(){},
a7p:function a7p(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[180],B)
D=c[453]
B.Kq.prototype={
P(){var x=null,w=y.z
return new B.aeL(new A.cm(x,w),new A.cm(x,w),x,x)}}
B.aeL.prototype={
gdW(){var x=this.d
if(x===$){this.a.toString
x=B.dA7()
this.d=x}return x},
gQn(){var x,w=$.aA.a8$.x.h(0,this.e).gaN()
w.toString
x=y.g.a(w).gM(0)
return this.a.f.Ne(new A.ac(0,0,0+x.a,0+x.b))},
gVd(){var x=$.aA.a8$.x.h(0,this.f).gaN()
x.toString
x=y.g.a(x).gM(0)
return new A.ac(0,0,0+x.a,0+x.b)},
Dz(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.R)){x=new A.dh(new Float64Array(16))
x.c5(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dh(new Float64Array(16))
w.c5(a0)
w.e7(a1.a,a1.b,0,1)
v=B.deV(w,d.gVd())
if(d.gQn().gaA9(0))return w
x=d.gQn()
u=d.ay
t=A.fY()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.e7(q/2,o/2,0,1)
t.tG(u)
t.e7(-q/2,-o/2,0,1)
u=new A.eu(new Float64Array(3))
u.h7(r,x,0)
u=t.mR(u)
q=new A.eu(new Float64Array(3))
q.h7(s,x,0)
q=t.mR(q)
x=new A.eu(new Float64Array(3))
x.h7(s,p,0)
x=t.mR(x)
s=new A.eu(new Float64Array(3))
s.h7(r,p,0)
s=t.mR(s)
r=new Float64Array(3)
new A.eu(r).c5(u)
u=new Float64Array(3)
new A.eu(u).c5(q)
q=new Float64Array(3)
new A.eu(q).c5(x)
x=new Float64Array(3)
new A.eu(x).c5(s)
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
x.h7(m,l,0)
u=new A.eu(new Float64Array(3))
u.h7(k,l,0)
s=new A.eu(new Float64Array(3))
s.h7(k,j,0)
r=new A.eu(new Float64Array(3))
r.h7(m,j,0)
q=new A.eu(new Float64Array(3))
q.c5(x)
x=new A.eu(new Float64Array(3))
x.c5(u)
u=new A.eu(new Float64Array(3))
u.c5(s)
s=new A.eu(new Float64Array(3))
s.c5(r)
i=new B.a7p(q,x,u,s)
h=B.ddk(i,v)
if(h.l(0,C.R))return w
x=w.a_E().a
u=x[0]
x=x[1]
g=a0.Ch()
u-=h.a*g
x-=h.b*g
f=new A.dh(new Float64Array(16))
f.c5(a0)
s=new A.eu(new Float64Array(3))
s.h7(u,x,0)
f.aeJ(s)
e=B.ddk(i,B.deV(f,d.gVd()))
if(e.l(0,C.R))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dh(new Float64Array(16))
x.c5(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dh(new Float64Array(16))
s.c5(a0)
r=new A.eu(new Float64Array(3))
r.h7(u,x,0)
s.aeJ(r)
return s},
a4l(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dh(new Float64Array(16))
x.c5(d)
return x}w=q.gdW().a.Ch()
x=q.gVd()
v=q.gQn()
u=q.gVd()
t=q.gQn()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ai(s,t.ax,t.at)/w
x=new A.dh(new Float64Array(16))
x.c5(d)
x.mW(r,r,r,1)
return x},
b7w(d,e,f){var x,w,v,u
if(e===0){x=new A.dh(new Float64Array(16))
x.c5(d)
return x}w=this.gdW().nD(f)
x=new A.dh(new Float64Array(16))
x.c5(d)
v=w.a
u=w.b
x.e7(v,u,0,1)
x.tG(-e)
x.e7(-v,-u,0,1)
return x},
RI(d){var x
A:{x=!0
if(D.cmF===d){x=!1
break A}if(D.zL===d){this.a.toString
break A}if(D.tl===d||d==null){this.a.toString
break A}x=null}return x},
alu(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.zL
else return D.tl},
b9f(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cZ(0)
x=v.y
x.sv(0,x.a)
x=v.r
if(x!=null)x.a.a2(0,v.gSb())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cZ(0)
x=v.z
x.sv(0,x.a)
x=v.w
if(x!=null)x.a.a2(0,v.gSh())
v.w=null}v.Q=v.ch=null
v.at=v.gdW().a.Ch()
v.as=v.gdW().nD(d.b)
v.ax=v.ay},
b9h(d){var x,w,v,u,t,s,r=this,q=r.gdW().a.Ch(),p=r.x=d.c,o=r.gdW().nD(p),n=r.ch
if(n===D.tl)n=r.ch=r.alu(d)
else if(n==null){n=r.alu(d)
r.ch=n}if(!r.RI(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdW().sv(0,r.a4l(r.gdW().a,n*d.d/q))
x=r.gdW().nD(p)
n=r.gdW()
w=r.gdW().a
v=r.as
v.toString
n.sv(0,r.Dz(w,x.aA(0,v)))
u=r.gdW().nD(p)
p=r.as
p.toString
if(!B.d_f(p).l(0,B.d_f(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdW().sv(0,r.b7w(r.gdW().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dGD(n,o)}n=r.as
n.toString
s=o.aA(0,n)
r.gdW().sv(0,r.Dz(r.gdW().a,s))
r.as=r.gdW().nD(p)
break}r.a.toString},
b9d(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a2(0,l.gSb())
x=l.w
if(x!=null)x.a.a2(0,l.gSh())
x=l.y
x===$&&A.b()
x.sv(0,x.a)
x=l.z
x===$&&A.b()
x.sv(0,x.a)
x=l.ch
if(!l.RI(x)){l.Q=null
return}A:{if(D.tl===x){x=d.a.a
if(x.gez()<50){l.Q=null
return}w=l.gdW().a.a_E().a
v=w[0]
w=w[1]
l.a.toString
u=A.arM(0.0000135,v,x.a,0,C.fn)
l.a.toString
t=A.arM(0.0000135,w,x.b,0,C.fn)
x=x.gez()
l.a.toString
s=B.ddv(x,0.0000135,10)
x=u.gFB()
r=t.gFB()
q=y.A
p=q.i("fS<bs.T>")
o=l.y
l.r=new A.bl(o,new A.fS(new A.kv(C.n3),new A.bD(new A.K(v,w),new A.K(x,r),q),p),p.i("bl<bs.T>"))
o.e=A.e8(0,0,0,C.k.aP(s*1000),0,0)
o.am(0,l.gSb())
l.y.cX(0)
break A}if(D.zL===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdW().a.Ch()
l.a.toString
m=A.arM(0.0026999999999999997,n,x/10,0,C.fn)
l.a.toString
s=B.ddv(w,0.0000135,0.1)
x=m.iA(0,s)
w=y.f
v=w.i("fS<bs.T>")
r=l.z
l.w=new A.bl(r,new A.fS(new A.kv(C.n3),new A.bD(n,x,w),v),v.i("bl<bs.T>"))
r.e=A.e8(0,0,0,C.k.aP(s*1000),0,0)
r.am(0,l.gSh())
l.z.cX(0)
break A}break A}},
b5O(d){var x,w,v,u,t,s,r,q=this,p=d.gh2(),o=d.gbz(d)
if(y.l.b(d)){x=d.ge_(d)===C.f0
if(x)q.a.toString
if(x){q.a.toString
x=o.aj(0,d.gtZ())
w=d.gtZ()
v=A.M_(d.gdS(d),null,w,x)
if(!q.RI(D.tl)){q.a.toString
return}u=q.gdW().nD(p)
t=q.gdW().nD(p.aA(0,v))
q.gdW().sv(0,q.Dz(q.gdW().a,t.aA(0,u)))
q.a.toString
return}if(d.gtZ().b===0)return
x=d.gtZ()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghG(d)
else return
q.a.toString
if(!q.RI(D.zL))return
u=q.gdW().nD(p)
q.gdW().sv(0,q.a4l(q.gdW().a,s))
r=q.gdW().nD(p)
q.gdW().sv(0,q.Dz(q.gdW().a,r.aA(0,u)))
q.a.toString},
b2z(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a2(0,r.gSb())
r.r=null
q=r.y
q.sv(0,q.a)
return}q=r.gdW().a.a_E().a
x=q[0]
q=q[1]
w=r.gdW()
v=r.gdW().a
u=r.gdW()
t=r.r
s=t.b
t=t.a
w.sv(0,r.Dz(v,u.nD(s.aK(0,t.gv(t))).aA(0,r.gdW().nD(new A.K(x,q)))))},
b3R(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a2(0,s.gSh())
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
s.gdW().sv(0,s.a4l(s.gdW().a,w/r))
t=s.gdW().nD(s.x)
s.gdW().sv(0,s.Dz(s.gdW().a,t.aA(0,u)))},
b4V(){this.p(new B.c6p())},
ad(){var x=this,w=null
x.aq()
x.y=A.cF(w,w,w,w,x)
x.z=A.cF(w,w,w,w,x)
x.gdW().am(0,x.gamZ())},
bh(d){this.bD(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdW().a2(0,x.gamZ())
x.a.toString
w=x.gdW()
w.a_$=$.ab()
w.X$=0
x.aPi()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdW().a
w=u.a.w
v=new B.aIL(w,u.e,C.y,!0,x,t,t)
return A.Au(C.fx,A.d5(C.bz,v,C.a0,!1,t,t,t,t,t,t,t,t,t,t,u.gb9c(),u.gb9e(),u.gb9g(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.K(0,-0.005)),u.f,t,t,t,u.gb5N(),t)}}
B.aIL.prototype={
t(d){var x=this,w=A.NG(x.w,new A.h9(x.c,x.d),null,x.r,!0)
return A.uX(w,x.e,null)}}
B.aBM.prototype={
nD(d){var x=this.a,w=new A.dh(new Float64Array(16))
if(w.l7(x)===0)A.al(A.h3(x,"other","Matrix cannot be inverted"))
x=new A.eu(new Float64Array(3))
x.h7(d.a,d.b,0)
x=w.mR(x).a
return new A.K(x[0],x[1])}}
B.ae9.prototype={
I(){return"_GestureType."+this.b}}
B.blL.prototype={
I(){return"PanAxis."+this.b}}
B.aky.prototype={
bT(){this.cv()
this.cQ()
this.fW()},
m(){var x=this,w=x.bG$
if(w!=null)w.a2(0,x.gfI())
x.bG$=null
x.a7()}}
B.a7p.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a7p&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gD(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a8C)","~(a8D)","~(VE)","~(mp)"])
B.c6p.prototype={
$0(){},
$S:0};(function aliases(){var x=B.aky.prototype
x.aPi=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.aeL.prototype,"gb9e","b9f",1)
x(v,"gb9g","b9h",2)
x(v,"gb9c","b9d",3)
x(v,"gb5N","b5O",4)
w(v,"gSb","b2z",0)
w(v,"gSh","b3R",0)
w(v,"gamZ","b4V",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.Kq,A.G)
w(B.aky,A.Z)
w(B.aeL,B.aky)
w(B.c6p,A.bN)
w(B.aIL,A.H)
w(B.aBM,A.cZ)
v(A.fj,[B.ae9,B.blL])
w(B.a7p,A.L)
x(B.aky,A.hQ)})()
A.br(b.typeUniverse,JSON.parse('{"Kq":{"G":[],"e":[],"f":[]},"aeL":{"Z":["Kq"]},"aIL":{"H":[],"e":[],"f":[]},"aBM":{"cZ":["dh"],"aX":[]}}'))
var y={z:A.A("cm<Z<G>>"),B:A.A("M3"),l:A.A("Fv"),g:A.A("ag"),A:A.A("bD<K>"),f:A.A("bD<T>")};(function constants(){D.cqb=new B.blL(3,"free")
D.tl=new B.ae9(0,"pan")
D.zL=new B.ae9(1,"scale")
D.cmF=new B.ae9(2,"rotate")})()};
(a=>{a["qhvLrsP3Bn+HGUhDW2Ap4MtAvJs="]=a.current})($__dart_deferred_initializers__);