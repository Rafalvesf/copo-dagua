((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
cYp(d,e,f,g){return new B.KB(d,e,f,g,null)},
be2(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.aA(0,e)
w=f.aA(0,e)
return e.al(0,w.rg(A.ak(x.MG(w)/t,0,1)))},
dvc(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.aA(0,q),o=e.b,n=o.aA(0,q),m=e.d,l=m.aA(0,q),k=p.MG(n),j=n.MG(n),i=p.MG(l),h=l.MG(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.be2(d,q,o),B.be2(d,o,x),B.be2(d,x,m),B.be2(d,m,q)]
v=A.dr()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bd()},
dBN(){var x=A.fX()
return new B.aC5(x,$.ab())},
df4(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dgv(d,e){var x,w,v,u,t,s,r=new A.df(new Float64Array(16))
r.c5(d)
r.l7(r)
x=e.a
w=e.b
v=new A.eu(new Float64Array(3))
v.h8(x,w,0)
v=r.mS(v)
u=e.c
t=new A.eu(new Float64Array(3))
t.h8(u,w,0)
t=r.mS(t)
w=e.d
s=new A.eu(new Float64Array(3))
s.h8(u,w,0)
s=r.mS(s)
u=new A.eu(new Float64Array(3))
u.h8(x,w,0)
u=r.mS(u)
x=new A.eu(new Float64Array(3))
x.c5(v)
w=new A.eu(new Float64Array(3))
w.c5(t)
v=new A.eu(new Float64Array(3))
v.c5(s)
t=new A.eu(new Float64Array(3))
t.c5(u)
return new B.a7z(x,w,v,t)},
deU(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.R,w=0;w<4;++w){v=r[w]
u=B.dvc(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.L(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.L(x.a,t)}return B.d0L(x)},
d0L(d){return new A.L(A.ji(C.l.a9(d.a,9)),A.ji(C.l.a9(d.b,9)))},
dIl(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bI:C.av},
KB:function KB(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
aeU:function aeU(d,e,f,g){var _=this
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
c7b:function c7b(){},
aJ4:function aJ4(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aC5:function aC5(d,e){var _=this
_.a=d
_.X$=0
_.a0$=e
_.aG$=_.bu$=0},
aej:function aej(d,e){this.a=d
this.b=e},
bm9:function bm9(d,e){this.a=d
this.b=e},
akN:function akN(){},
a7z:function a7z(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[179],B)
D=c[453]
B.KB.prototype={
P(){var x=null,w=y.z
return new B.aeU(new A.cp(x,w),new A.cp(x,w),x,x)}}
B.aeU.prototype={
gdX(){var x=this.d
if(x===$){this.a.toString
x=B.dBN()
this.d=x}return x},
gQp(){var x,w=$.aA.a8$.x.h(0,this.e).gaO()
w.toString
x=y.g.a(w).gM(0)
return this.a.f.Nf(new A.ac(0,0,0+x.a,0+x.b))},
gVj(){var x=$.aA.a8$.x.h(0,this.f).gaO()
x.toString
x=y.g.a(x).gM(0)
return new A.ac(0,0,0+x.a,0+x.b)},
Dy(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.R)){x=new A.df(new Float64Array(16))
x.c5(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.df(new Float64Array(16))
w.c5(a0)
w.e7(a1.a,a1.b,0,1)
v=B.dgv(w,d.gVj())
if(d.gQp().gaAc(0))return w
x=d.gQp()
u=d.ay
t=A.fX()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.e7(q/2,o/2,0,1)
t.tH(u)
t.e7(-q/2,-o/2,0,1)
u=new A.eu(new Float64Array(3))
u.h8(r,x,0)
u=t.mS(u)
q=new A.eu(new Float64Array(3))
q.h8(s,x,0)
q=t.mS(q)
x=new A.eu(new Float64Array(3))
x.h8(s,p,0)
x=t.mS(x)
s=new A.eu(new Float64Array(3))
s.h8(r,p,0)
s=t.mS(s)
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
x.h8(m,l,0)
u=new A.eu(new Float64Array(3))
u.h8(k,l,0)
s=new A.eu(new Float64Array(3))
s.h8(k,j,0)
r=new A.eu(new Float64Array(3))
r.h8(m,j,0)
q=new A.eu(new Float64Array(3))
q.c5(x)
x=new A.eu(new Float64Array(3))
x.c5(u)
u=new A.eu(new Float64Array(3))
u.c5(s)
s=new A.eu(new Float64Array(3))
s.c5(r)
i=new B.a7z(q,x,u,s)
h=B.deU(i,v)
if(h.l(0,C.R))return w
x=w.a_I().a
u=x[0]
x=x[1]
g=a0.Cg()
u-=h.a*g
x-=h.b*g
f=new A.df(new Float64Array(16))
f.c5(a0)
s=new A.eu(new Float64Array(3))
s.h8(u,x,0)
f.aeO(s)
e=B.deU(i,B.dgv(f,d.gVj()))
if(e.l(0,C.R))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.df(new Float64Array(16))
x.c5(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.df(new Float64Array(16))
s.c5(a0)
r=new A.eu(new Float64Array(3))
r.h8(u,x,0)
s.aeO(r)
return s},
a4p(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.df(new Float64Array(16))
x.c5(d)
return x}w=q.gdX().a.Cg()
x=q.gVj()
v=q.gQp()
u=q.gVj()
t=q.gQp()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ak(s,t.ax,t.at)/w
x=new A.df(new Float64Array(16))
x.c5(d)
x.mX(r,r,r,1)
return x},
b7G(d,e,f){var x,w,v,u
if(e===0){x=new A.df(new Float64Array(16))
x.c5(d)
return x}w=this.gdX().nD(f)
x=new A.df(new Float64Array(16))
x.c5(d)
v=w.a
u=w.b
x.e7(v,u,0,1)
x.tH(-e)
x.e7(-v,-u,0,1)
return x},
RM(d){var x
A:{x=!0
if(D.cng===d){x=!1
break A}if(D.zZ===d){this.a.toString
break A}if(D.tw===d||d==null){this.a.toString
break A}x=null}return x},
alz(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.zZ
else return D.tw},
b9q(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cZ(0)
x=v.y
x.sv(0,x.a)
x=v.r
if(x!=null)x.a.a1(0,v.gSe())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cZ(0)
x=v.z
x.sv(0,x.a)
x=v.w
if(x!=null)x.a.a1(0,v.gSk())
v.w=null}v.Q=v.ch=null
v.at=v.gdX().a.Cg()
v.as=v.gdX().nD(d.b)
v.ax=v.ay},
b9s(d){var x,w,v,u,t,s,r=this,q=r.gdX().a.Cg(),p=r.x=d.c,o=r.gdX().nD(p),n=r.ch
if(n===D.tw)n=r.ch=r.alz(d)
else if(n==null){n=r.alz(d)
r.ch=n}if(!r.RM(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdX().sv(0,r.a4p(r.gdX().a,n*d.d/q))
x=r.gdX().nD(p)
n=r.gdX()
w=r.gdX().a
v=r.as
v.toString
n.sv(0,r.Dy(w,x.aA(0,v)))
u=r.gdX().nD(p)
p=r.as
p.toString
if(!B.d0L(p).l(0,B.d0L(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdX().sv(0,r.b7G(r.gdX().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dIl(n,o)}n=r.as
n.toString
s=o.aA(0,n)
r.gdX().sv(0,r.Dy(r.gdX().a,s))
r.as=r.gdX().nD(p)
break}r.a.toString},
b9o(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a1(0,l.gSe())
x=l.w
if(x!=null)x.a.a1(0,l.gSk())
x=l.y
x===$&&A.b()
x.sv(0,x.a)
x=l.z
x===$&&A.b()
x.sv(0,x.a)
x=l.ch
if(!l.RM(x)){l.Q=null
return}A:{if(D.tw===x){x=d.a.a
if(x.gez()<50){l.Q=null
return}w=l.gdX().a.a_I().a
v=w[0]
w=w[1]
l.a.toString
u=A.as0(0.0000135,v,x.a,0,C.fq)
l.a.toString
t=A.as0(0.0000135,w,x.b,0,C.fq)
x=x.gez()
l.a.toString
s=B.df4(x,0.0000135,10)
x=u.gFz()
r=t.gFz()
q=y.A
p=q.i("fP<bt.T>")
o=l.y
l.r=new A.bk(o,new A.fP(new A.kr(C.ne),new A.bD(new A.L(v,w),new A.L(x,r),q),p),p.i("bk<bt.T>"))
o.e=A.ea(0,0,0,C.l.aK(s*1000),0,0)
o.am(0,l.gSe())
l.y.cX(0)
break A}if(D.zZ===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdX().a.Cg()
l.a.toString
m=A.as0(0.0026999999999999997,n,x/10,0,C.fq)
l.a.toString
s=B.df4(w,0.0000135,0.1)
x=m.iz(0,s)
w=y.f
v=w.i("fP<bt.T>")
r=l.z
l.w=new A.bk(r,new A.fP(new A.kr(C.ne),new A.bD(n,x,w),v),v.i("bk<bt.T>"))
r.e=A.ea(0,0,0,C.l.aK(s*1000),0,0)
r.am(0,l.gSk())
l.z.cX(0)
break A}break A}},
b5X(d){var x,w,v,u,t,s,r,q=this,p=d.gh4(),o=d.gbA(d)
if(y.l.b(d)){x=d.ge_(d)===C.f3
if(x)q.a.toString
if(x){q.a.toString
x=o.al(0,d.gu_())
w=d.gu_()
v=A.Mb(d.gdT(d),null,w,x)
if(!q.RM(D.tw)){q.a.toString
return}u=q.gdX().nD(p)
t=q.gdX().nD(p.aA(0,v))
q.gdX().sv(0,q.Dy(q.gdX().a,t.aA(0,u)))
q.a.toString
return}if(d.gu_().b===0)return
x=d.gu_()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghG(d)
else return
q.a.toString
if(!q.RM(D.zZ))return
u=q.gdX().nD(p)
q.gdX().sv(0,q.a4p(q.gdX().a,s))
r=q.gdX().nD(p)
q.gdX().sv(0,q.Dy(q.gdX().a,r.aA(0,u)))
q.a.toString},
b2G(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a1(0,r.gSe())
r.r=null
q=r.y
q.sv(0,q.a)
return}q=r.gdX().a.a_I().a
x=q[0]
q=q[1]
w=r.gdX()
v=r.gdX().a
u=r.gdX()
t=r.r
s=t.b
t=t.a
w.sv(0,r.Dy(v,u.nD(s.aL(0,t.gv(t))).aA(0,r.gdX().nD(new A.L(x,q)))))},
b3Y(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a1(0,s.gSk())
s.w=null
r=s.z
r.sv(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aL(0,r.gv(r))
r=s.gdX().a.Cg()
x=s.gdX()
v=s.x
v===$&&A.b()
u=x.nD(v)
s.gdX().sv(0,s.a4p(s.gdX().a,w/r))
t=s.gdX().nD(s.x)
s.gdX().sv(0,s.Dy(s.gdX().a,t.aA(0,u)))},
b51(){this.p(new B.c7b())},
af(){var x=this,w=null
x.ar()
x.y=A.cF(w,w,w,w,x)
x.z=A.cF(w,w,w,w,x)
x.gdX().am(0,x.gan3())},
bh(d){this.bD(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdX().a1(0,x.gan3())
x.a.toString
w=x.gdX()
w.a0$=$.ab()
w.X$=0
x.aPr()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdX().a
w=u.a.w
v=new B.aJ4(w,u.e,C.x,!0,x,t,t)
return A.AA(C.fF,A.d5(C.bC,v,C.a1,!1,t,t,t,t,t,t,t,t,t,t,u.gb9n(),u.gb9p(),u.gb9r(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.L(0,-0.005)),u.f,t,t,t,u.gb5W(),t)}}
B.aJ4.prototype={
t(d){var x=this,w=A.NT(x.w,new A.h8(x.c,x.d),null,x.r,!0)
return A.rZ(w,x.e,null)}}
B.aC5.prototype={
nD(d){var x=this.a,w=new A.df(new Float64Array(16))
if(w.l7(x)===0)A.ai(A.h2(x,"other","Matrix cannot be inverted"))
x=new A.eu(new Float64Array(3))
x.h8(d.a,d.b,0)
x=w.mS(x).a
return new A.L(x[0],x[1])}}
B.aej.prototype={
I(){return"_GestureType."+this.b}}
B.bm9.prototype={
I(){return"PanAxis."+this.b}}
B.akN.prototype={
bT(){this.cv()
this.cR()
this.h_()},
m(){var x=this,w=x.bG$
if(w!=null)w.a1(0,x.gfJ())
x.bG$=null
x.a7()}}
B.a7z.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a7z&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a8M)","~(a8N)","~(VP)","~(mm)"])
B.c7b.prototype={
$0(){},
$S:0};(function aliases(){var x=B.akN.prototype
x.aPr=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.aeU.prototype,"gb9p","b9q",1)
x(v,"gb9r","b9s",2)
x(v,"gb9n","b9o",3)
x(v,"gb5W","b5X",4)
w(v,"gSe","b2G",0)
w(v,"gSk","b3Y",0)
w(v,"gan3","b51",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.KB,A.I)
w(B.akN,A.a_)
w(B.aeU,B.akN)
w(B.c7b,A.bR)
w(B.aJ4,A.G)
w(B.aC5,A.d_)
v(A.fd,[B.aej,B.bm9])
w(B.a7z,A.M)
x(B.akN,A.hR)})()
A.bG(b.typeUniverse,JSON.parse('{"KB":{"I":[],"e":[],"f":[]},"aeU":{"a_":["KB"]},"aJ4":{"G":[],"e":[],"f":[]},"aC5":{"d_":["df"],"aX":[]}}'))
var y={z:A.C("cp<a_<I>>"),B:A.C("Mf"),l:A.C("FE"),g:A.C("ah"),A:A.C("bD<L>"),f:A.C("bD<T>")};(function constants(){D.cqK=new B.bm9(3,"free")
D.tw=new B.aej(0,"pan")
D.zZ=new B.aej(1,"scale")
D.cng=new B.aej(2,"rotate")})()};
(a=>{a["cgOM9k6IeCFrpJ7bJUTS/KS4weo="]=a.current})($__dart_deferred_initializers__);