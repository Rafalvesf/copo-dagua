((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
cXU(d,e,f,g){return new B.Kv(d,e,f,g,null)},
bdy(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.aA(0,e)
w=f.aA(0,e)
return e.al(0,w.rf(A.al(x.MB(w)/t,0,1)))},
duC(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.aA(0,q),o=e.b,n=o.aA(0,q),m=e.d,l=m.aA(0,q),k=p.MB(n),j=n.MB(n),i=p.MB(l),h=l.MB(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bdy(d,q,o),B.bdy(d,o,x),B.bdy(d,x,m),B.bdy(d,m,q)]
v=A.dp()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bd()},
dBf(){var x=A.fV()
return new B.aBQ(x,$.ab())},
des(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dfU(d,e){var x,w,v,u,t,s,r=new A.dg(new Float64Array(16))
r.c4(d)
r.l3(r)
x=e.a
w=e.b
v=new A.es(new Float64Array(3))
v.h8(x,w,0)
v=r.mM(v)
u=e.c
t=new A.es(new Float64Array(3))
t.h8(u,w,0)
t=r.mM(t)
w=e.d
s=new A.es(new Float64Array(3))
s.h8(u,w,0)
s=r.mM(s)
u=new A.es(new Float64Array(3))
u.h8(x,w,0)
u=r.mM(u)
x=new A.es(new Float64Array(3))
x.c4(v)
w=new A.es(new Float64Array(3))
w.c4(t)
v=new A.es(new Float64Array(3))
v.c4(s)
t=new A.es(new Float64Array(3))
t.c4(u)
return new B.a7k(x,w,v,t)},
deh(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.S,w=0;w<4;++w){v=r[w]
u=B.duC(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.L(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.L(x.a,t)}return B.d0d(x)},
d0d(d){return new A.L(A.jf(C.l.a7(d.a,9)),A.jf(C.l.a7(d.b,9)))},
dHN(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.by:C.av},
Kv:function Kv(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
aeE:function aeE(d,e,f,g){var _=this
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
c6l:function c6l(){},
aIH:function aIH(d,e,f,g,h,i,j){var _=this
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
_.a0$=e
_.aG$=_.bt$=0},
ae3:function ae3(d,e){this.a=d
this.b=e},
blv:function blv(d,e){this.a=d
this.b=e},
akx:function akx(){},
a7k:function a7k(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[179],B)
D=c[443]
B.Kv.prototype={
R(){var x=null,w=y.z
return new B.aeE(new A.cw(x,w),new A.cw(x,w),x,x)}}
B.aeE.prototype={
gdT(){var x=this.d
if(x===$){this.a.toString
x=B.dBf()
this.d=x}return x},
gQh(){var x,w=$.az.a9$.x.h(0,this.e).gaN()
w.toString
x=y.g.a(w).gM(0)
return this.a.f.XW(new A.ac(0,0,0+x.a,0+x.b))},
gVe(){var x=$.az.a9$.x.h(0,this.f).gaN()
x.toString
x=y.g.a(x).gM(0)
return new A.ac(0,0,0+x.a,0+x.b)},
Dv(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.S)){x=new A.dg(new Float64Array(16))
x.c4(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dg(new Float64Array(16))
w.c4(a0)
w.e5(a1.a,a1.b,0,1)
v=B.dfU(w,d.gVe())
if(d.gQh().gaA6(0))return w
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
t.tD(u)
t.e5(-q/2,-o/2,0,1)
u=new A.es(new Float64Array(3))
u.h8(r,x,0)
u=t.mM(u)
q=new A.es(new Float64Array(3))
q.h8(s,x,0)
q=t.mM(q)
x=new A.es(new Float64Array(3))
x.h8(s,p,0)
x=t.mM(x)
s=new A.es(new Float64Array(3))
s.h8(r,p,0)
s=t.mM(s)
r=new Float64Array(3)
new A.es(r).c4(u)
u=new Float64Array(3)
new A.es(u).c4(q)
q=new Float64Array(3)
new A.es(q).c4(x)
x=new Float64Array(3)
new A.es(x).c4(s)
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
x.h8(m,l,0)
u=new A.es(new Float64Array(3))
u.h8(k,l,0)
s=new A.es(new Float64Array(3))
s.h8(k,j,0)
r=new A.es(new Float64Array(3))
r.h8(m,j,0)
q=new A.es(new Float64Array(3))
q.c4(x)
x=new A.es(new Float64Array(3))
x.c4(u)
u=new A.es(new Float64Array(3))
u.c4(s)
s=new A.es(new Float64Array(3))
s.c4(r)
i=new B.a7k(q,x,u,s)
h=B.deh(i,v)
if(h.l(0,C.S))return w
x=w.a_E().a
u=x[0]
x=x[1]
g=a0.Cd()
u-=h.a*g
x-=h.b*g
f=new A.dg(new Float64Array(16))
f.c4(a0)
s=new A.es(new Float64Array(3))
s.h8(u,x,0)
f.aeI(s)
e=B.deh(i,B.dfU(f,d.gVe()))
if(e.l(0,C.S))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dg(new Float64Array(16))
x.c4(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dg(new Float64Array(16))
s.c4(a0)
r=new A.es(new Float64Array(3))
r.h8(u,x,0)
s.aeI(r)
return s},
a4k(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dg(new Float64Array(16))
x.c4(d)
return x}w=q.gdT().a.Cd()
x=q.gVe()
v=q.gQh()
u=q.gVe()
t=q.gQh()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.al(s,t.ax,t.at)/w
x=new A.dg(new Float64Array(16))
x.c4(d)
x.mR(r,r,r,1)
return x},
b7w(d,e,f){var x,w,v,u
if(e===0){x=new A.dg(new Float64Array(16))
x.c4(d)
return x}w=this.gdT().nt(f)
x=new A.dg(new Float64Array(16))
x.c4(d)
v=w.a
u=w.b
x.e5(v,u,0,1)
x.tD(-e)
x.e5(-v,-u,0,1)
return x},
RE(d){var x
A:{x=!0
if(D.cmH===d){x=!1
break A}if(D.zV===d){this.a.toString
break A}if(D.tp===d||d==null){this.a.toString
break A}x=null}return x},
alr(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.zV
else return D.tp},
b9j(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cX(0)
x=v.y
x.sv(0,x.a)
x=v.r
if(x!=null)x.a.a1(0,v.gS7())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cX(0)
x=v.z
x.sv(0,x.a)
x=v.w
if(x!=null)x.a.a1(0,v.gSd())
v.w=null}v.Q=v.ch=null
v.at=v.gdT().a.Cd()
v.as=v.gdT().nt(d.b)
v.ax=v.ay},
b9l(d){var x,w,v,u,t,s,r=this,q=r.gdT().a.Cd(),p=r.x=d.c,o=r.gdT().nt(p),n=r.ch
if(n===D.tp)n=r.ch=r.alr(d)
else if(n==null){n=r.alr(d)
r.ch=n}if(!r.RE(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdT().sv(0,r.a4k(r.gdT().a,n*d.d/q))
x=r.gdT().nt(p)
n=r.gdT()
w=r.gdT().a
v=r.as
v.toString
n.sv(0,r.Dv(w,x.aA(0,v)))
u=r.gdT().nt(p)
p=r.as
p.toString
if(!B.d0d(p).l(0,B.d0d(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdT().sv(0,r.b7w(r.gdT().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dHN(n,o)}n=r.as
n.toString
s=o.aA(0,n)
r.gdT().sv(0,r.Dv(r.gdT().a,s))
r.as=r.gdT().nt(p)
break}r.a.toString},
b9h(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a1(0,l.gS7())
x=l.w
if(x!=null)x.a.a1(0,l.gSd())
x=l.y
x===$&&A.b()
x.sv(0,x.a)
x=l.z
x===$&&A.b()
x.sv(0,x.a)
x=l.ch
if(!l.RE(x)){l.Q=null
return}A:{if(D.tp===x){x=d.a.a
if(x.geq()<50){l.Q=null
return}w=l.gdT().a.a_E().a
v=w[0]
w=w[1]
l.a.toString
u=A.arN(0.0000135,v,x.a,0,C.fs)
l.a.toString
t=A.arN(0.0000135,w,x.b,0,C.fs)
x=x.geq()
l.a.toString
s=B.des(x,0.0000135,10)
x=u.gFy()
r=t.gFy()
q=y.A
p=q.i("fO<br.T>")
o=l.y
l.r=new A.bk(o,new A.fO(new A.kp(C.nd),new A.bE(new A.L(v,w),new A.L(x,r),q),p),p.i("bk<br.T>"))
o.e=A.eb(0,0,0,C.l.aL(s*1000),0,0)
o.am(0,l.gS7())
l.y.cU(0)
break A}if(D.zV===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdT().a.Cd()
l.a.toString
m=A.arN(0.0026999999999999997,n,x/10,0,C.fs)
l.a.toString
s=B.des(w,0.0000135,0.1)
x=m.ix(0,s)
w=y.f
v=w.i("fO<br.T>")
r=l.z
l.w=new A.bk(r,new A.fO(new A.kp(C.nd),new A.bE(n,x,w),v),v.i("bk<br.T>"))
r.e=A.eb(0,0,0,C.l.aL(s*1000),0,0)
r.am(0,l.gSd())
l.z.cU(0)
break A}break A}},
b5J(d){var x,w,v,u,t,s,r,q=this,p=d.gh5(),o=d.gbA(d)
if(y.l.b(d)){x=d.gdX(d)===C.f5
if(x)q.a.toString
if(x){q.a.toString
x=o.al(0,d.gtW())
w=d.gtW()
v=A.M4(d.gdP(d),null,w,x)
if(!q.RE(D.tp)){q.a.toString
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
if(!q.RE(D.zV))return
u=q.gdT().nt(p)
q.gdT().sv(0,q.a4k(q.gdT().a,s))
r=q.gdT().nt(p)
q.gdT().sv(0,q.Dv(q.gdT().a,r.aA(0,u)))
q.a.toString},
b2v(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a1(0,r.gS7())
r.r=null
q=r.y
q.sv(0,q.a)
return}q=r.gdT().a.a_E().a
x=q[0]
q=q[1]
w=r.gdT()
v=r.gdT().a
u=r.gdT()
t=r.r
s=t.b
t=t.a
w.sv(0,r.Dv(v,u.nt(s.aO(0,t.gv(t))).aA(0,r.gdT().nt(new A.L(x,q)))))},
b3L(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a1(0,s.gSd())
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
s.gdT().sv(0,s.a4k(s.gdT().a,w/r))
t=s.gdT().nt(s.x)
s.gdT().sv(0,s.Dv(s.gdT().a,t.aA(0,u)))},
b4P(){this.p(new B.c6l())},
ag(){var x=this,w=null
x.aq()
x.y=A.cF(w,w,w,w,x)
x.z=A.cF(w,w,w,w,x)
x.gdT().am(0,x.gamW())},
bi(d){this.bC(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdT().a1(0,x.gamW())
x.a.toString
w=x.gdT()
w.a0$=$.ab()
w.X$=0
x.aPi()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdT().a
w=u.a.w
v=new B.aIH(w,u.e,C.x,!0,x,t,t)
return A.Ax(C.fH,A.d3(C.bD,v,C.a1,!1,t,t,t,t,t,t,t,t,t,t,u.gb9g(),u.gb9i(),u.gb9k(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.L(0,-0.005)),u.f,t,t,t,u.gb5I(),t)}}
B.aIH.prototype={
t(d){var x=this,w=A.BP(x.w,new A.hk(x.c,x.d),null,x.r,!0)
return A.ql(w,x.e,null)}}
B.aBQ.prototype={
nt(d){var x=this.a,w=new A.dg(new Float64Array(16))
if(w.l3(x)===0)A.ag(A.h0(x,"other","Matrix cannot be inverted"))
x=new A.es(new Float64Array(3))
x.h8(d.a,d.b,0)
x=w.mM(x).a
return new A.L(x[0],x[1])}}
B.ae3.prototype={
I(){return"_GestureType."+this.b}}
B.blv.prototype={
I(){return"PanAxis."+this.b}}
B.akx.prototype={
bT(){this.ct()
this.cO()
this.h_()},
m(){var x=this,w=x.bG$
if(w!=null)w.a1(0,x.gfJ())
x.bG$=null
x.a8()}}
B.a7k.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a7k&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a8y)","~(a8z)","~(VF)","~(mk)"])
B.c6l.prototype={
$0(){},
$S:0};(function aliases(){var x=B.akx.prototype
x.aPi=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.aeE.prototype,"gb9i","b9j",1)
x(v,"gb9k","b9l",2)
x(v,"gb9g","b9h",3)
x(v,"gb5I","b5J",4)
w(v,"gS7","b2v",0)
w(v,"gSd","b3L",0)
w(v,"gamW","b4P",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.Kv,A.I)
w(B.akx,A.a2)
w(B.aeE,B.akx)
w(B.c6l,A.bS)
w(B.aIH,A.G)
w(B.aBQ,A.d2)
v(A.fi,[B.ae3,B.blv])
w(B.a7k,A.N)
x(B.akx,A.hP)})()
A.bG(b.typeUniverse,JSON.parse('{"Kv":{"I":[],"e":[],"f":[]},"aeE":{"a2":["Kv"]},"aIH":{"G":[],"e":[],"f":[]},"aBQ":{"d2":["dg"],"aX":[]}}'))
var y={z:A.C("cw<a2<I>>"),B:A.C("M8"),l:A.C("FD"),g:A.C("aj"),A:A.C("bE<L>"),f:A.C("bE<T>")};(function constants(){D.cq9=new B.blv(3,"free")
D.tp=new B.ae3(0,"pan")
D.zV=new B.ae3(1,"scale")
D.cmH=new B.ae3(2,"rotate")})()};
(a=>{a["lEy4exsg3SDh0264y3phzD7+PaU="]=a.current})($__dart_deferred_initializers__);