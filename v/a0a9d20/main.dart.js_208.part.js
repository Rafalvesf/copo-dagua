((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
d9u(d,e,f,g){return new B.LO(d,e,f,g,null)},
bi8(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.ao(0,e)
w=f.ao(0,e)
return e.aj(0,w.rK(A.ao(x.Oa(w)/t,0,1)))},
dId(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.ao(0,q),o=e.b,n=o.ao(0,q),m=e.d,l=m.ao(0,q),k=p.Oa(n),j=n.Oa(n),i=p.Oa(l),h=l.Oa(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bi8(d,q,o),B.bi8(d,o,x),B.bi8(d,x,m),B.bi8(d,m,q)]
v=A.dv()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bg()},
dP2(){var x=A.fR()
return new B.aFw(x,$.ab())},
dry(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dt7(d,e){var x,w,v,u,t,s,r=new A.ds(new Float64Array(16))
r.cg(d)
r.lh(r)
x=e.a
w=e.b
v=new A.ez(new Float64Array(3))
v.hj(x,w,0)
v=r.n0(v)
u=e.c
t=new A.ez(new Float64Array(3))
t.hj(u,w,0)
t=r.n0(t)
w=e.d
s=new A.ez(new Float64Array(3))
s.hj(u,w,0)
s=r.n0(s)
u=new A.ez(new Float64Array(3))
u.hj(x,w,0)
u=r.n0(u)
x=new A.ez(new Float64Array(3))
x.cg(v)
w=new A.ez(new Float64Array(3))
w.cg(t)
v=new A.ez(new Float64Array(3))
v.cg(s)
t=new A.ez(new Float64Array(3))
t.cg(u)
return new B.a9z(x,w,v,t)},
drl(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.S,w=0;w<4;++w){v=r[w]
u=B.dId(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.J(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.J(x.a,t)}return B.dd_(x)},
dd_(d){return new A.J(A.jp(C.k.a5(d.a,9)),A.jp(C.k.a5(d.b,9)))},
dVK(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bx:C.ay},
LO:function LO(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
ahg:function ahg(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.e8$=f
_.bw$=g
_.c=_.a=null},
cdv:function cdv(){},
aMu:function aMu(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aFw:function aFw(d,e){var _=this
_.a=d
_.X$=0
_.a0$=e
_.aF$=_.ba$=0},
agA:function agA(d,e){this.a=d
this.b=e},
br4:function br4(d,e){this.a=d
this.b=e},
anz:function anz(){},
a9z:function a9z(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[196],B)
D=c[469]
B.LO.prototype={
O(){var x=null,w=y.z
return new B.ahg(new A.ck(x,w),new A.ck(x,w),x,x)}}
B.ahg.prototype={
ge5(){var x=this.d
if(x===$){this.a.toString
x=B.dP2()
this.d=x}return x},
gRT(){var x,w=$.aC.af$.x.h(0,this.e).gaN()
w.toString
x=y.g.a(w).gN(0)
return this.a.f.ZE(new A.ae(0,0,0+x.a,0+x.b))},
gWV(){var x=$.aC.af$.x.h(0,this.f).gaN()
x.toString
x=y.g.a(x).gN(0)
return new A.ae(0,0,0+x.a,0+x.b)},
Ex(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.S)){x=new A.ds(new Float64Array(16))
x.cg(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.ds(new Float64Array(16))
w.cg(a0)
w.eb(a1.a,a1.b,0,1)
v=B.dt7(w,d.gWV())
if(d.gRT().gaDq(0))return w
x=d.gRT()
u=d.ay
t=A.fR()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.eb(q/2,o/2,0,1)
t.rw(u)
t.eb(-q/2,-o/2,0,1)
u=new A.ez(new Float64Array(3))
u.hj(r,x,0)
u=t.n0(u)
q=new A.ez(new Float64Array(3))
q.hj(s,x,0)
q=t.n0(q)
x=new A.ez(new Float64Array(3))
x.hj(s,p,0)
x=t.n0(x)
s=new A.ez(new Float64Array(3))
s.hj(r,p,0)
s=t.n0(s)
r=new Float64Array(3)
new A.ez(r).cg(u)
u=new Float64Array(3)
new A.ez(u).cg(q)
q=new Float64Array(3)
new A.ez(q).cg(x)
x=new Float64Array(3)
new A.ez(x).cg(s)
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
x=new A.ez(new Float64Array(3))
x.hj(m,l,0)
u=new A.ez(new Float64Array(3))
u.hj(k,l,0)
s=new A.ez(new Float64Array(3))
s.hj(k,j,0)
r=new A.ez(new Float64Array(3))
r.hj(m,j,0)
q=new A.ez(new Float64Array(3))
q.cg(x)
x=new A.ez(new Float64Array(3))
x.cg(u)
u=new A.ez(new Float64Array(3))
u.cg(s)
s=new A.ez(new Float64Array(3))
s.cg(r)
i=new B.a9z(q,x,u,s)
h=B.drl(i,v)
if(h.l(0,C.S))return w
x=w.a1t().a
u=x[0]
x=x[1]
g=a0.Dg()
u-=h.a*g
x-=h.b*g
f=new A.ds(new Float64Array(16))
f.cg(a0)
s=new A.ez(new Float64Array(3))
s.hj(u,x,0)
f.ah5(s)
e=B.drl(i,B.dt7(f,d.gWV()))
if(e.l(0,C.S))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.ds(new Float64Array(16))
x.cg(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.ds(new Float64Array(16))
s.cg(a0)
r=new A.ez(new Float64Array(3))
r.hj(u,x,0)
s.ah5(r)
return s},
a6i(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.ds(new Float64Array(16))
x.cg(d)
return x}w=q.ge5().a.Dg()
x=q.gWV()
v=q.gRT()
u=q.gWV()
t=q.gRT()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ao(s,t.ax,t.at)/w
x=new A.ds(new Float64Array(16))
x.cg(d)
x.n5(r,r,r,1)
return x},
bcl(d,e,f){var x,w,v,u
if(e===0){x=new A.ds(new Float64Array(16))
x.cg(d)
return x}w=this.ge5().nK(f)
x=new A.ds(new Float64Array(16))
x.cg(d)
v=w.a
u=w.b
x.eb(v,u,0,1)
x.rw(-e)
x.eb(-v,-u,0,1)
return x},
Tj(d){var x
A:{x=!0
if(D.cs3===d){x=!1
break A}if(D.AW===d){this.a.toString
break A}if(D.ul===d||d==null){this.a.toString
break A}x=null}return x},
ao5(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.AW
else return D.ul},
bez(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cR(0)
x=v.y
x.su(0,x.a)
x=v.r
if(x!=null)x.a.Z(0,v.gTM())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cR(0)
x=v.z
x.su(0,x.a)
x=v.w
if(x!=null)x.a.Z(0,v.gTS())
v.w=null}v.Q=v.ch=null
v.at=v.ge5().a.Dg()
v.as=v.ge5().nK(d.b)
v.ax=v.ay},
beB(d){var x,w,v,u,t,s,r=this,q=r.ge5().a.Dg(),p=r.x=d.c,o=r.ge5().nK(p),n=r.ch
if(n===D.ul)n=r.ch=r.ao5(d)
else if(n==null){n=r.ao5(d)
r.ch=n}if(!r.Tj(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.ge5().su(0,r.a6i(r.ge5().a,n*d.d/q))
x=r.ge5().nK(p)
n=r.ge5()
w=r.ge5().a
v=r.as
v.toString
n.su(0,r.Ex(w,x.ao(0,v)))
u=r.ge5().nK(p)
p=r.as
p.toString
if(!B.dd_(p).l(0,B.dd_(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.ge5().su(0,r.bcl(r.ge5().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dVK(n,o)}n=r.as
n.toString
s=o.ao(0,n)
r.ge5().su(0,r.Ex(r.ge5().a,s))
r.as=r.ge5().nK(p)
break}r.a.toString},
bex(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.Z(0,l.gTM())
x=l.w
if(x!=null)x.a.Z(0,l.gTS())
x=l.y
x===$&&A.b()
x.su(0,x.a)
x=l.z
x===$&&A.b()
x.su(0,x.a)
x=l.ch
if(!l.Tj(x)){l.Q=null
return}A:{if(D.ul===x){x=d.a.a
if(x.gej()<50){l.Q=null
return}w=l.ge5().a.a1t().a
v=w[0]
w=w[1]
l.a.toString
u=A.av2(0.0000135,v,x.a,0,C.fK)
l.a.toString
t=A.av2(0.0000135,w,x.b,0,C.fK)
x=x.gej()
l.a.toString
s=B.dry(x,0.0000135,10)
x=u.gGK()
r=t.gGK()
q=y.A
p=q.i("fe<bo.T>")
o=l.y
l.r=new A.bf(o,new A.fe(new A.jr(C.nW),new A.bj(new A.J(v,w),new A.J(x,r),q),p),p.i("bf<bo.T>"))
o.e=A.e2(0,0,0,C.k.aB(s*1000),0,0)
o.ak(0,l.gTM())
l.y.ct(0)
break A}if(D.AW===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.ge5().a.Dg()
l.a.toString
m=A.av2(0.0026999999999999997,n,x/10,0,C.fK)
l.a.toString
s=B.dry(w,0.0000135,0.1)
x=m.iH(0,s)
w=y.f
v=w.i("fe<bo.T>")
r=l.z
l.w=new A.bf(r,new A.fe(new A.jr(C.nW),new A.bj(n,x,w),v),v.i("bf<bo.T>"))
r.e=A.e2(0,0,0,C.k.aB(s*1000),0,0)
r.ak(0,l.gTS())
l.z.ct(0)
break A}break A}},
bar(d){var x,w,v,u,t,s,r,q=this,p=d.gf5(),o=d.gcl(d)
if(y.l.b(d)){x=d.gdR(d)===C.fo
if(x)q.a.toString
if(x){q.a.toString
x=o.aj(0,d.goN())
w=d.goN()
v=A.Nq(d.ge1(d),null,w,x)
if(!q.Tj(D.ul)){q.a.toString
return}u=q.ge5().nK(p)
t=q.ge5().nK(p.ao(0,v))
q.ge5().su(0,q.Ex(q.ge5().a,t.ao(0,u)))
q.a.toString
return}if(d.goN().b===0)return
x=d.goN()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghO(d)
else return
q.a.toString
if(!q.Tj(D.AW))return
u=q.ge5().nK(p)
q.ge5().su(0,q.a6i(q.ge5().a,s))
r=q.ge5().nK(p)
q.ge5().su(0,q.Ex(q.ge5().a,r.ao(0,u)))
q.a.toString},
b71(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.Z(0,r.gTM())
r.r=null
q=r.y
q.su(0,q.a)
return}q=r.ge5().a.a1t().a
x=q[0]
q=q[1]
w=r.ge5()
v=r.ge5().a
u=r.ge5()
t=r.r
s=t.b
t=t.a
w.su(0,r.Ex(v,u.nK(s.aI(0,t.gu(t))).ao(0,r.ge5().nK(new A.J(x,q)))))},
b8j(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.Z(0,s.gTS())
s.w=null
r=s.z
r.su(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aI(0,r.gu(r))
r=s.ge5().a.Dg()
x=s.ge5()
v=s.x
v===$&&A.b()
u=x.nK(v)
s.ge5().su(0,s.a6i(s.ge5().a,w/r))
t=s.ge5().nK(s.x)
s.ge5().su(0,s.Ex(s.ge5().a,t.ao(0,u)))},
b9x(){this.p(new B.cdv())},
ad(){var x=this,w=null
x.aq()
x.y=A.ci(w,w,w,w,x)
x.z=A.ci(w,w,w,w,x)
x.ge5().ak(0,x.gapD())},
bi(d){this.bC(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.ge5().Z(0,x.gapD())
x.a.toString
w=x.ge5()
w.a0$=$.ab()
w.X$=0
x.aTj()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.ge5().a
w=u.a.w
v=new B.aMu(w,u.e,C.x,!0,x,t,t)
return A.yP(C.fB,A.d_(C.bw,v,C.a2,!1,t,t,t,t,t,t,t,t,t,t,u.gbew(),u.gbey(),u.gbeA(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.J(0,-0.005)),u.f,t,t,t,t,t,u.gbaq(),t)}}
B.aMu.prototype={
t(d){var x=this,w=A.CS(x.w,new A.fE(x.c,x.d),null,x.r,!0)
return A.r4(w,x.e,null)}}
B.aFw.prototype={
nK(d){var x=this.a,w=new A.ds(new Float64Array(16))
if(w.lh(x)===0)A.ah(A.fL(x,"other","Matrix cannot be inverted"))
x=new A.ez(new Float64Array(3))
x.hj(d.a,d.b,0)
x=w.n0(x).a
return new A.J(x[0],x[1])}}
B.agA.prototype={
J(){return"_GestureType."+this.b}}
B.br4.prototype={
J(){return"PanAxis."+this.b}}
B.anz.prototype={
bT(){this.cn()
this.cC()
this.fi()},
m(){var x=this,w=x.bw$
if(w!=null)w.Z(0,x.gf9())
x.bw$=null
x.a8()}}
B.a9z.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a9z&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.av(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(O2)","~(O3)","~(Ha)","~(lG)"])
B.cdv.prototype={
$0(){},
$S:0};(function aliases(){var x=B.anz.prototype
x.aTj=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.ahg.prototype,"gbey","bez",1)
x(v,"gbeA","beB",2)
x(v,"gbew","bex",3)
x(v,"gbaq","bar",4)
w(v,"gTM","b71",0)
w(v,"gTS","b8j",0)
w(v,"gapD","b9x",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.LO,A.I)
w(B.anz,A.Z)
w(B.ahg,B.anz)
w(B.cdv,A.bP)
w(B.aMu,A.F)
w(B.aFw,A.cP)
v(A.fi,[B.agA,B.br4])
w(B.a9z,A.O)
x(B.anz,A.fW)})()
A.bA(b.typeUniverse,JSON.parse('{"LO":{"I":[],"e":[],"h":[]},"ahg":{"Z":["LO"]},"aMu":{"F":[],"e":[],"h":[]},"aFw":{"cP":["ds"],"b_":[]}}'))
var y={z:A.A("ck<Z<I>>"),B:A.A("Nu"),l:A.A("C3"),g:A.A("am"),A:A.A("bj<J>"),f:A.A("bj<V>")};(function constants(){D.cvN=new B.br4(3,"free")
D.ul=new B.agA(0,"pan")
D.AW=new B.agA(1,"scale")
D.cs3=new B.agA(2,"rotate")})()};
(a=>{a["x/KuI9BiPIA/P/PKBMpJOfkU88c="]=a.current})($__dart_deferred_initializers__);