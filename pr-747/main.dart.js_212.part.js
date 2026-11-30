((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
cPZ(d,e,f,g){return new B.Jt(d,e,f,g,null)},
b97(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.av(0,e)
w=f.av(0,e)
return e.ak(0,w.qI(A.ah(x.LB(w)/t,0,1)))},
dkG(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.av(0,q),o=e.b,n=o.av(0,q),m=e.d,l=m.av(0,q),k=p.LB(n),j=n.LB(n),i=p.LB(l),h=l.LB(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.b97(d,q,o),B.b97(d,o,x),B.b97(d,x,m),B.b97(d,m,q)]
v=A.dQ()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bn()},
dqI(){var x=A.fP()
return new B.ayI(x,$.a8())},
d5A(d,e,f){return Math.log(f/d)/Math.log(e/100)},
d6Y(d,e){var x,w,v,u,t,s,r=new A.dd(new Float64Array(16))
r.c1(d)
r.kR(r)
x=e.a
w=e.b
v=new A.em(new Float64Array(3))
v.fX(x,w,0)
v=r.mu(v)
u=e.c
t=new A.em(new Float64Array(3))
t.fX(u,w,0)
t=r.mu(t)
w=e.d
s=new A.em(new Float64Array(3))
s.fX(u,w,0)
s=r.mu(s)
u=new A.em(new Float64Array(3))
u.fX(x,w,0)
u=r.mu(u)
x=new A.em(new Float64Array(3))
x.c1(v)
w=new A.em(new Float64Array(3))
w.c1(t)
v=new A.em(new Float64Array(3))
v.c1(s)
t=new A.em(new Float64Array(3))
t.c1(u)
return new B.a5L(x,w,v,t)},
d5p(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.R,w=0;w<4;++w){v=r[w]
u=B.dkG(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.H(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.H(x.a,t)}return B.cT1(x)},
cT1(d){return new A.H(A.j2(C.l.a7(d.a,9)),A.j2(C.l.a7(d.b,9)))},
dx0(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bN:C.au},
Jt:function Jt(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
acW:function acW(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.dZ$=f
_.bD$=g
_.c=_.a=null},
c_M:function c_M(){},
aFz:function aFz(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
ayI:function ayI(d,e){var _=this
_.a=d
_.Y$=0
_.U$=e
_.b9$=_.bf$=0},
acm:function acm(d,e){this.a=d
this.b=e},
bh9:function bh9(d,e){this.a=d
this.b=e},
aiL:function aiL(){},
a5L:function a5L(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[180],B)
D=c[457]
B.Jt.prototype={
R(){var x=null,w=y.z
return new B.acW(new A.cr(x,w),new A.cr(x,w),x,x)}}
B.acW.prototype={
gdR(){var x=this.d
if(x===$){this.a.toString
x=B.dqI()
this.d=x}return x},
gPj(){var x,w=$.aA.aP$.x.h(0,this.e).gaH()
w.toString
x=y.g.a(w).gN(0)
return this.a.f.Mc(new A.a9(0,0,0+x.a,0+x.b))},
gU8(){var x=$.aA.aP$.x.h(0,this.f).gaH()
x.toString
x=y.g.a(x).gN(0)
return new A.a9(0,0,0+x.a,0+x.b)},
CO(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.R)){x=new A.dd(new Float64Array(16))
x.c1(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dd(new Float64Array(16))
w.c1(a0)
w.e1(a1.a,a1.b,0,1)
v=B.d6Y(w,d.gU8())
if(d.gPj().gaxZ(0))return w
x=d.gPj()
u=d.ay
t=A.fP()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.e1(q/2,o/2,0,1)
t.rY(u)
t.e1(-q/2,-o/2,0,1)
u=new A.em(new Float64Array(3))
u.fX(r,x,0)
u=t.mu(u)
q=new A.em(new Float64Array(3))
q.fX(s,x,0)
q=t.mu(q)
x=new A.em(new Float64Array(3))
x.fX(s,p,0)
x=t.mu(x)
s=new A.em(new Float64Array(3))
s.fX(r,p,0)
s=t.mu(s)
r=new Float64Array(3)
new A.em(r).c1(u)
u=new Float64Array(3)
new A.em(u).c1(q)
q=new Float64Array(3)
new A.em(q).c1(x)
x=new Float64Array(3)
new A.em(x).c1(s)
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
x=new A.em(new Float64Array(3))
x.fX(m,l,0)
u=new A.em(new Float64Array(3))
u.fX(k,l,0)
s=new A.em(new Float64Array(3))
s.fX(k,j,0)
r=new A.em(new Float64Array(3))
r.fX(m,j,0)
q=new A.em(new Float64Array(3))
q.c1(x)
x=new A.em(new Float64Array(3))
x.c1(u)
u=new A.em(new Float64Array(3))
u.c1(s)
s=new A.em(new Float64Array(3))
s.c1(r)
i=new B.a5L(q,x,u,s)
h=B.d5p(i,v)
if(h.l(0,C.R))return w
x=w.Zj().a
u=x[0]
x=x[1]
g=a0.Bw()
u-=h.a*g
x-=h.b*g
f=new A.dd(new Float64Array(16))
f.c1(a0)
s=new A.em(new Float64Array(3))
s.fX(u,x,0)
f.acZ(s)
e=B.d5p(i,B.d6Y(f,d.gU8()))
if(e.l(0,C.R))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dd(new Float64Array(16))
x.c1(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dd(new Float64Array(16))
s.c1(a0)
r=new A.em(new Float64Array(3))
r.fX(u,x,0)
s.acZ(r)
return s},
a2Q(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dd(new Float64Array(16))
x.c1(d)
return x}w=q.gdR().a.Bw()
x=q.gU8()
v=q.gPj()
u=q.gU8()
t=q.gPj()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ah(s,t.ax,t.at)/w
x=new A.dd(new Float64Array(16))
x.c1(d)
x.mz(r,r,r,1)
return x},
b4h(d,e,f){var x,w,v,u
if(e===0){x=new A.dd(new Float64Array(16))
x.c1(d)
return x}w=this.gdR().ng(f)
x=new A.dd(new Float64Array(16))
x.c1(d)
v=w.a
u=w.b
x.e1(v,u,0,1)
x.rY(-e)
x.e1(-v,-u,0,1)
return x},
QG(d){var x
A:{x=!0
if(D.cld===d){x=!1
break A}if(D.zu===d){this.a.toString
break A}if(D.td===d||d==null){this.a.toString
break A}x=null}return x},
aju(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.zu
else return D.td},
b5W(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cR(0)
x=v.y
x.sv(0,x.a)
x=v.r
if(x!=null)x.a.a1(0,v.gR9())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cR(0)
x=v.z
x.sv(0,x.a)
x=v.w
if(x!=null)x.a.a1(0,v.gRf())
v.w=null}v.Q=v.ch=null
v.at=v.gdR().a.Bw()
v.as=v.gdR().ng(d.b)
v.ax=v.ay},
b5Y(d){var x,w,v,u,t,s,r=this,q=r.gdR().a.Bw(),p=r.x=d.c,o=r.gdR().ng(p),n=r.ch
if(n===D.td)n=r.ch=r.aju(d)
else if(n==null){n=r.aju(d)
r.ch=n}if(!r.QG(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdR().sv(0,r.a2Q(r.gdR().a,n*d.d/q))
x=r.gdR().ng(p)
n=r.gdR()
w=r.gdR().a
v=r.as
v.toString
n.sv(0,r.CO(w,x.av(0,v)))
u=r.gdR().ng(p)
p=r.as
p.toString
if(!B.cT1(p).l(0,B.cT1(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdR().sv(0,r.b4h(r.gdR().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dx0(n,o)}n=r.as
n.toString
s=o.av(0,n)
r.gdR().sv(0,r.CO(r.gdR().a,s))
r.as=r.gdR().ng(p)
break}r.a.toString},
b5U(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a1(0,l.gR9())
x=l.w
if(x!=null)x.a.a1(0,l.gRf())
x=l.y
x===$&&A.b()
x.sv(0,x.a)
x=l.z
x===$&&A.b()
x.sv(0,x.a)
x=l.ch
if(!l.QG(x)){l.Q=null
return}A:{if(D.td===x){x=d.a.a
if(x.geo()<50){l.Q=null
return}w=l.gdR().a.Zj().a
v=w[0]
w=w[1]
l.a.toString
u=A.apC(0.0000135,v,x.a,0,C.fj)
l.a.toString
t=A.apC(0.0000135,w,x.b,0,C.fj)
x=x.geo()
l.a.toString
s=B.d5A(x,0.0000135,10)
x=u.gEN()
r=t.gEN()
q=y.A
p=q.i("fJ<bo.T>")
o=l.y
l.r=new A.be(o,new A.fJ(new A.kc(C.mX),new A.by(new A.H(v,w),new A.H(x,r),q),p),p.i("be<bo.T>"))
o.e=A.eO(0,0,0,C.l.aK(s*1000),0,0)
o.al(0,l.gR9())
l.y.cP(0)
break A}if(D.zu===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdR().a.Bw()
l.a.toString
m=A.apC(0.0026999999999999997,n,x/10,0,C.fj)
l.a.toString
s=B.d5A(w,0.0000135,0.1)
x=m.io(0,s)
w=y.f
v=w.i("fJ<bo.T>")
r=l.z
l.w=new A.be(r,new A.fJ(new A.kc(C.mX),new A.by(n,x,w),v),v.i("be<bo.T>"))
r.e=A.eO(0,0,0,C.l.aK(s*1000),0,0)
r.al(0,l.gRf())
l.z.cP(0)
break A}break A}},
b2G(d){var x,w,v,u,t,s,r,q=this,p=d.gfU(),o=d.gbw(d)
if(y.l.b(d)){x=d.gdU(d)===C.eX
if(x)q.a.toString
if(x){q.a.toString
x=o.ak(0,d.gtg())
w=d.gtg()
v=A.L_(d.gdN(d),null,w,x)
if(!q.QG(D.td)){q.a.toString
return}u=q.gdR().ng(p)
t=q.gdR().ng(p.av(0,v))
q.gdR().sv(0,q.CO(q.gdR().a,t.av(0,u)))
q.a.toString
return}if(d.gtg().b===0)return
x=d.gtg()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghw(d)
else return
q.a.toString
if(!q.QG(D.zu))return
u=q.gdR().ng(p)
q.gdR().sv(0,q.a2Q(q.gdR().a,s))
r=q.gdR().ng(p)
q.gdR().sv(0,q.CO(q.gdR().a,r.av(0,u)))
q.a.toString},
b_p(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a1(0,r.gR9())
r.r=null
q=r.y
q.sv(0,q.a)
return}q=r.gdR().a.Zj().a
x=q[0]
q=q[1]
w=r.gdR()
v=r.gdR().a
u=r.gdR()
t=r.r
s=t.b
t=t.a
w.sv(0,r.CO(v,u.ng(s.aF(0,t.gv(t))).av(0,r.gdR().ng(new A.H(x,q)))))},
b0H(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a1(0,s.gRf())
s.w=null
r=s.z
r.sv(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aF(0,r.gv(r))
r=s.gdR().a.Bw()
x=s.gdR()
v=s.x
v===$&&A.b()
u=x.ng(v)
s.gdR().sv(0,s.a2Q(s.gdR().a,w/r))
t=s.gdR().ng(s.x)
s.gdR().sv(0,s.CO(s.gdR().a,t.av(0,u)))},
b1L(){this.n(new B.c_M())},
ab(){var x=this,w=null
x.ap()
x.y=A.cB(w,w,w,w,x)
x.z=A.cB(w,w,w,w,x)
x.gdR().al(0,x.gakV())},
be(d){this.by(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdR().a1(0,x.gakV())
x.a.toString
w=x.gdR()
w.U$=$.a8()
w.Y$=0
x.aMu()},
q(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdR().a
w=u.a.w
v=new B.aFz(w,u.e,C.y,!0,x,t,t)
return A.zK(C.fv,A.d1(C.by,v,C.a1,!1,t,t,t,t,t,t,t,t,t,t,u.gb5T(),u.gb5V(),u.gb5X(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.H(0,-0.005)),u.f,t,t,t,u.gb2F(),t)}}
B.aFz.prototype={
q(d){var x=this,w=A.MB(x.w,new A.fZ(x.c,x.d),null,x.r,!0)
return A.rs(w,x.e,null)}}
B.ayI.prototype={
ng(d){var x=this.a,w=new A.dd(new Float64Array(16))
if(w.kR(x)===0)A.ak(A.hK(x,"other","Matrix cannot be inverted"))
x=new A.em(new Float64Array(3))
x.fX(d.a,d.b,0)
x=w.mu(x).a
return new A.H(x[0],x[1])}}
B.acm.prototype={
J(){return"_GestureType."+this.b}}
B.bh9.prototype={
J(){return"PanAxis."+this.b}}
B.aiL.prototype={
bP(){this.cp()
this.cK()
this.fM()},
m(){var x=this,w=x.bD$
if(w!=null)w.a1(0,x.gfu())
x.bD$=null
x.a6()}}
B.a5L.prototype={
j(d){var x=this
return"[0] "+x.a.j(0)+"\n[1] "+x.b.j(0)+"\n[2] "+x.c.j(0)+"\n[3] "+x.d.j(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a5L&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gC(d){var x=this
return A.as(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a6Y)","~(a6Z)","~(Ub)","~(lY)"])
B.c_M.prototype={
$0(){},
$S:0};(function aliases(){var x=B.aiL.prototype
x.aMu=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.acW.prototype,"gb5V","b5W",1)
x(v,"gb5X","b5Y",2)
x(v,"gb5T","b5U",3)
x(v,"gb2F","b2G",4)
w(v,"gR9","b_p",0)
w(v,"gRf","b0H",0)
w(v,"gakV","b1L",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.Jt,A.E)
w(B.aiL,A.X)
w(B.acW,B.aiL)
w(B.c_M,A.bR)
w(B.aFz,A.D)
w(B.ayI,A.d_)
v(A.fe,[B.acm,B.bh9])
w(B.a5L,A.L)
x(B.aiL,A.hE)})()
A.bz(b.typeUniverse,JSON.parse('{"Jt":{"E":[],"e":[]},"acW":{"X":["Jt"]},"aFz":{"D":[],"e":[]},"ayI":{"d_":["dd"],"aS":[]}}'))
var y={z:A.z("cr<X<E>>"),B:A.z("L3"),l:A.z("EI"),g:A.z("af"),A:A.z("by<H>"),f:A.z("by<S>")};(function constants(){D.coG=new B.bh9(3,"free")
D.td=new B.acm(0,"pan")
D.zu=new B.acm(1,"scale")
D.cld=new B.acm(2,"rotate")})()};
(a=>{a["J8GZBTzUTaTiZZZ37FkV7pxOqXU="]=a.current})($__dart_deferred_initializers__);