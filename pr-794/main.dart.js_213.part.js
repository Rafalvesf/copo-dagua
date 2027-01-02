((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
cRu(d,e,f,g){return new B.JA(d,e,f,g,null)},
b9f(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.au(0,e)
w=f.au(0,e)
return e.al(0,w.qL(A.ah(x.M3(w)/t,0,1)))},
dmh(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.au(0,q),o=e.b,n=o.au(0,q),m=e.d,l=m.au(0,q),k=p.M3(n),j=n.M3(n),i=p.M3(l),h=l.M3(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.b9f(d,q,o),B.b9f(d,o,x),B.b9f(d,x,m),B.b9f(d,m,q)]
v=A.dP()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bp()},
dsn(){var x=A.fO()
return new B.ayZ(x,$.a8())},
d77(d,e,f){return Math.log(f/d)/Math.log(e/100)},
d8w(d,e){var x,w,v,u,t,s,r=new A.dd(new Float64Array(16))
r.c4(d)
r.kQ(r)
x=e.a
w=e.b
v=new A.el(new Float64Array(3))
v.h1(x,w,0)
v=r.mt(v)
u=e.c
t=new A.el(new Float64Array(3))
t.h1(u,w,0)
t=r.mt(t)
w=e.d
s=new A.el(new Float64Array(3))
s.h1(u,w,0)
s=r.mt(s)
u=new A.el(new Float64Array(3))
u.h1(x,w,0)
u=r.mt(u)
x=new A.el(new Float64Array(3))
x.c4(v)
w=new A.el(new Float64Array(3))
w.c4(t)
v=new A.el(new Float64Array(3))
v.c4(s)
t=new A.el(new Float64Array(3))
t.c4(u)
return new B.a5Q(x,w,v,t)},
d6W(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.S,w=0;w<4;++w){v=r[w]
u=B.dmh(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.J(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.J(x.a,t)}return B.cUB(x)},
cUB(d){return new A.J(A.j1(C.l.a5(d.a,9)),A.j1(C.l.a5(d.b,9)))},
dyH(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bx:C.av},
JA:function JA(d,e,f,g,h){var _=this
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
_.e_$=f
_.bB$=g
_.c=_.a=null},
c_K:function c_K(){},
aFF:function aFF(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
ayZ:function ayZ(d,e){var _=this
_.a=d
_.W$=0
_.U$=e
_.b9$=_.aZ$=0},
acm:function acm(d,e){this.a=d
this.b=e},
bhl:function bhl(d,e){this.a=d
this.b=e},
aiQ:function aiQ(){},
a5Q:function a5Q(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[178],B)
D=c[435]
B.JA.prototype={
R(){var x=null,w=y.z
return new B.acW(new A.cu(x,w),new A.cu(x,w),x,x)}}
B.acW.prototype={
gdR(){var x=this.d
if(x===$){this.a.toString
x=B.dsn()
this.d=x}return x},
gPJ(){var x,w=$.ay.aP$.x.h(0,this.e).gaJ()
w.toString
x=y.g.a(w).gO(0)
return this.a.f.Xi(new A.a9(0,0,0+x.a,0+x.b))},
gUG(){var x=$.ay.aP$.x.h(0,this.f).gaJ()
x.toString
x=y.g.a(x).gO(0)
return new A.a9(0,0,0+x.a,0+x.b)},
D5(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.S)){x=new A.dd(new Float64Array(16))
x.c4(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dd(new Float64Array(16))
w.c4(a0)
w.e3(a1.a,a1.b,0,1)
v=B.d8w(w,d.gUG())
if(d.gPJ().gayQ(0))return w
x=d.gPJ()
u=d.ay
t=A.fO()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.e3(q/2,o/2,0,1)
t.rX(u)
t.e3(-q/2,-o/2,0,1)
u=new A.el(new Float64Array(3))
u.h1(r,x,0)
u=t.mt(u)
q=new A.el(new Float64Array(3))
q.h1(s,x,0)
q=t.mt(q)
x=new A.el(new Float64Array(3))
x.h1(s,p,0)
x=t.mt(x)
s=new A.el(new Float64Array(3))
s.h1(r,p,0)
s=t.mt(s)
r=new Float64Array(3)
new A.el(r).c4(u)
u=new Float64Array(3)
new A.el(u).c4(q)
q=new Float64Array(3)
new A.el(q).c4(x)
x=new Float64Array(3)
new A.el(x).c4(s)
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
x=new A.el(new Float64Array(3))
x.h1(m,l,0)
u=new A.el(new Float64Array(3))
u.h1(k,l,0)
s=new A.el(new Float64Array(3))
s.h1(k,j,0)
r=new A.el(new Float64Array(3))
r.h1(m,j,0)
q=new A.el(new Float64Array(3))
q.c4(x)
x=new A.el(new Float64Array(3))
x.c4(u)
u=new A.el(new Float64Array(3))
u.c4(s)
s=new A.el(new Float64Array(3))
s.c4(r)
i=new B.a5Q(q,x,u,s)
h=B.d6W(i,v)
if(h.l(0,C.S))return w
x=w.ZR().a
u=x[0]
x=x[1]
g=a0.BN()
u-=h.a*g
x-=h.b*g
f=new A.dd(new Float64Array(16))
f.c4(a0)
s=new A.el(new Float64Array(3))
s.h1(u,x,0)
f.adG(s)
e=B.d6W(i,B.d8w(f,d.gUG()))
if(e.l(0,C.S))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dd(new Float64Array(16))
x.c4(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dd(new Float64Array(16))
s.c4(a0)
r=new A.el(new Float64Array(3))
r.h1(u,x,0)
s.adG(r)
return s},
a3q(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dd(new Float64Array(16))
x.c4(d)
return x}w=q.gdR().a.BN()
x=q.gUG()
v=q.gPJ()
u=q.gUG()
t=q.gPJ()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ah(s,t.ax,t.at)/w
x=new A.dd(new Float64Array(16))
x.c4(d)
x.my(r,r,r,1)
return x},
b5r(d,e,f){var x,w,v,u
if(e===0){x=new A.dd(new Float64Array(16))
x.c4(d)
return x}w=this.gdR().n9(f)
x=new A.dd(new Float64Array(16))
x.c4(d)
v=w.a
u=w.b
x.e3(v,u,0,1)
x.rX(-e)
x.e3(-v,-u,0,1)
return x},
R7(d){var x
A:{x=!0
if(D.cmF===d){x=!1
break A}if(D.zC===d){this.a.toString
break A}if(D.tl===d||d==null){this.a.toString
break A}x=null}return x},
aka(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.zC
else return D.tl},
b7a(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cR(0)
x=v.y
x.su(0,x.a)
x=v.r
if(x!=null)x.a.a_(0,v.gRA())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cR(0)
x=v.z
x.su(0,x.a)
x=v.w
if(x!=null)x.a.a_(0,v.gRH())
v.w=null}v.Q=v.ch=null
v.at=v.gdR().a.BN()
v.as=v.gdR().n9(d.b)
v.ax=v.ay},
b7c(d){var x,w,v,u,t,s,r=this,q=r.gdR().a.BN(),p=r.x=d.c,o=r.gdR().n9(p),n=r.ch
if(n===D.tl)n=r.ch=r.aka(d)
else if(n==null){n=r.aka(d)
r.ch=n}if(!r.R7(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdR().su(0,r.a3q(r.gdR().a,n*d.d/q))
x=r.gdR().n9(p)
n=r.gdR()
w=r.gdR().a
v=r.as
v.toString
n.su(0,r.D5(w,x.au(0,v)))
u=r.gdR().n9(p)
p=r.as
p.toString
if(!B.cUB(p).l(0,B.cUB(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdR().su(0,r.b5r(r.gdR().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dyH(n,o)}n=r.as
n.toString
s=o.au(0,n)
r.gdR().su(0,r.D5(r.gdR().a,s))
r.as=r.gdR().n9(p)
break}r.a.toString},
b78(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a_(0,l.gRA())
x=l.w
if(x!=null)x.a.a_(0,l.gRH())
x=l.y
x===$&&A.b()
x.su(0,x.a)
x=l.z
x===$&&A.b()
x.su(0,x.a)
x=l.ch
if(!l.R7(x)){l.Q=null
return}A:{if(D.tl===x){x=d.a.a
if(x.gem()<50){l.Q=null
return}w=l.gdR().a.ZR().a
v=w[0]
w=w[1]
l.a.toString
u=A.apI(0.0000135,v,x.a,0,C.fo)
l.a.toString
t=A.apI(0.0000135,w,x.b,0,C.fo)
x=x.gem()
l.a.toString
s=B.d77(x,0.0000135,10)
x=u.gF9()
r=t.gF9()
q=y.A
p=q.i("fG<bo.T>")
o=l.y
l.r=new A.bh(o,new A.fG(new A.ka(C.nf),new A.bz(new A.J(v,w),new A.J(x,r),q),p),p.i("bh<bo.T>"))
o.e=A.eL(0,0,0,C.l.aF(s*1000),0,0)
o.ai(0,l.gRA())
l.y.cq(0)
break A}if(D.zC===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdR().a.BN()
l.a.toString
m=A.apI(0.0026999999999999997,n,x/10,0,C.fo)
l.a.toString
s=B.d77(w,0.0000135,0.1)
x=m.im(0,s)
w=y.f
v=w.i("fG<bo.T>")
r=l.z
l.w=new A.bh(r,new A.fG(new A.ka(C.nf),new A.bz(n,x,w),v),v.i("bh<bo.T>"))
r.e=A.eL(0,0,0,C.l.aF(s*1000),0,0)
r.ai(0,l.gRH())
l.z.cq(0)
break A}break A}},
b3K(d){var x,w,v,u,t,s,r,q=this,p=d.gfM(),o=d.gbv(d)
if(y.l.b(d)){x=d.gdV(d)===C.f1
if(x)q.a.toString
if(x){q.a.toString
x=o.al(0,d.gtf())
w=d.gtf()
v=A.L4(d.gdO(d),null,w,x)
if(!q.R7(D.tl)){q.a.toString
return}u=q.gdR().n9(p)
t=q.gdR().n9(p.au(0,v))
q.gdR().su(0,q.D5(q.gdR().a,t.au(0,u)))
q.a.toString
return}if(d.gtf().b===0)return
x=d.gtf()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghC(d)
else return
q.a.toString
if(!q.R7(D.zC))return
u=q.gdR().n9(p)
q.gdR().su(0,q.a3q(q.gdR().a,s))
r=q.gdR().n9(p)
q.gdR().su(0,q.D5(q.gdR().a,r.au(0,u)))
q.a.toString},
b0u(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a_(0,r.gRA())
r.r=null
q=r.y
q.su(0,q.a)
return}q=r.gdR().a.ZR().a
x=q[0]
q=q[1]
w=r.gdR()
v=r.gdR().a
u=r.gdR()
t=r.r
s=t.b
t=t.a
w.su(0,r.D5(v,u.n9(s.aC(0,t.gu(t))).au(0,r.gdR().n9(new A.J(x,q)))))},
b1K(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a_(0,s.gRH())
s.w=null
r=s.z
r.su(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aC(0,r.gu(r))
r=s.gdR().a.BN()
x=s.gdR()
v=s.x
v===$&&A.b()
u=x.n9(v)
s.gdR().su(0,s.a3q(s.gdR().a,w/r))
t=s.gdR().n9(s.x)
s.gdR().su(0,s.D5(s.gdR().a,t.au(0,u)))},
b2O(){this.n(new B.c_K())},
ad(){var x=this,w=null
x.aq()
x.y=A.cp(w,w,w,w,x)
x.z=A.cp(w,w,w,w,x)
x.gdR().ai(0,x.galD())},
bf(d){this.bz(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdR().a_(0,x.galD())
x.a.toString
w=x.gdR()
w.U$=$.a8()
w.W$=0
x.aNw()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdR().a
w=u.a.w
v=new B.aFF(w,u.e,C.x,!0,x,t,t)
return A.zT(C.fC,A.d1(C.bD,v,C.a2,!1,t,t,t,t,t,t,t,t,t,t,u.gb77(),u.gb79(),u.gb7b(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.J(0,-0.005)),u.f,t,t,t,u.gb3J(),t)}}
B.aFF.prototype={
t(d){var x=this,w=A.Bd(x.w,new A.hk(x.c,x.d),null,x.r,!0)
return A.q6(w,x.e,null)}}
B.ayZ.prototype={
n9(d){var x=this.a,w=new A.dd(new Float64Array(16))
if(w.kQ(x)===0)A.ai(A.hJ(x,"other","Matrix cannot be inverted"))
x=new A.el(new Float64Array(3))
x.h1(d.a,d.b,0)
x=w.mt(x).a
return new A.J(x[0],x[1])}}
B.acm.prototype={
K(){return"_GestureType."+this.b}}
B.bhl.prototype={
K(){return"PanAxis."+this.b}}
B.aiQ.prototype={
bP(){this.cp()
this.cJ()
this.fH()},
m(){var x=this,w=x.bB$
if(w!=null)w.a_(0,x.gfp())
x.bB$=null
x.a7()}}
B.a5Q.prototype={
j(d){var x=this
return"[0] "+x.a.j(0)+"\n[1] "+x.b.j(0)+"\n[2] "+x.c.j(0)+"\n[3] "+x.d.j(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a5Q&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.as(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a72)","~(a73)","~(Uf)","~(lW)"])
B.c_K.prototype={
$0(){},
$S:0};(function aliases(){var x=B.aiQ.prototype
x.aNw=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.acW.prototype,"gb79","b7a",1)
x(v,"gb7b","b7c",2)
x(v,"gb77","b78",3)
x(v,"gb3J","b3K",4)
w(v,"gRA","b0u",0)
w(v,"gRH","b1K",0)
w(v,"galD","b2O",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.JA,A.G)
w(B.aiQ,A.a0)
w(B.acW,B.aiQ)
w(B.c_K,A.bW)
w(B.aFF,A.E)
w(B.ayZ,A.d3)
v(A.fj,[B.acm,B.bhl])
w(B.a5Q,A.O)
x(B.aiQ,A.hp)})()
A.bH(b.typeUniverse,JSON.parse('{"JA":{"G":[],"e":[]},"acW":{"a0":["JA"]},"aFF":{"E":[],"e":[]},"ayZ":{"d3":["dd"],"aQ":[]}}'))
var y={z:A.A("cu<a0<G>>"),B:A.A("L8"),l:A.A("EM"),g:A.A("aj"),A:A.A("bz<J>"),f:A.A("bz<V>")};(function constants(){D.cq8=new B.bhl(3,"free")
D.tl=new B.acm(0,"pan")
D.zC=new B.acm(1,"scale")
D.cmF=new B.acm(2,"rotate")})()};
(a=>{a["RWwsvtibo16MZQL7yb8ps+VT5nU="]=a.current})($__dart_deferred_initializers__);