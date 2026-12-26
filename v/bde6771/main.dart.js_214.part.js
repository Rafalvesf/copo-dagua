((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
cY4(d,e,f,g){return new B.KA(d,e,f,g,null)},
bdY(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.aA(0,e)
w=f.aA(0,e)
return e.al(0,w.rg(A.ak(x.MH(w)/t,0,1)))},
duQ(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.aA(0,q),o=e.b,n=o.aA(0,q),m=e.d,l=m.aA(0,q),k=p.MH(n),j=n.MH(n),i=p.MH(l),h=l.MH(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bdY(d,q,o),B.bdY(d,o,x),B.bdY(d,x,m),B.bdY(d,m,q)]
v=A.dr()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bd()},
dBq(){var x=A.fX()
return new B.aC1(x,$.aa())},
deJ(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dg8(d,e){var x,w,v,u,t,s,r=new A.dg(new Float64Array(16))
r.c5(d)
r.l7(r)
x=e.a
w=e.b
v=new A.eu(new Float64Array(3))
v.h7(x,w,0)
v=r.mS(v)
u=e.c
t=new A.eu(new Float64Array(3))
t.h7(u,w,0)
t=r.mS(t)
w=e.d
s=new A.eu(new Float64Array(3))
s.h7(u,w,0)
s=r.mS(s)
u=new A.eu(new Float64Array(3))
u.h7(x,w,0)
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
dey(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.R,w=0;w<4;++w){v=r[w]
u=B.duQ(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.L(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.L(x.a,t)}return B.d0q(x)},
d0q(d){return new A.L(A.ji(C.l.a9(d.a,9)),A.ji(C.l.a9(d.b,9)))},
dHZ(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bI:C.av},
KA:function KA(d,e,f,g,h){var _=this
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
c6W:function c6W(){},
aJ_:function aJ_(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aC1:function aC1(d,e){var _=this
_.a=d
_.X$=0
_.a0$=e
_.aG$=_.bu$=0},
aej:function aej(d,e){this.a=d
this.b=e},
bm5:function bm5(d,e){this.a=d
this.b=e},
akM:function akM(){},
a7z:function a7z(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[178],B)
D=c[453]
B.KA.prototype={
P(){var x=null,w=y.z
return new B.aeU(new A.cp(x,w),new A.cp(x,w),x,x)}}
B.aeU.prototype={
gdX(){var x=this.d
if(x===$){this.a.toString
x=B.dBq()
this.d=x}return x},
gQq(){var x,w=$.aA.a8$.x.h(0,this.e).gaN()
w.toString
x=y.g.a(w).gM(0)
return this.a.f.Ng(new A.ac(0,0,0+x.a,0+x.b))},
gVj(){var x=$.aA.a8$.x.h(0,this.f).gaN()
x.toString
x=y.g.a(x).gM(0)
return new A.ac(0,0,0+x.a,0+x.b)},
Dx(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.R)){x=new A.dg(new Float64Array(16))
x.c5(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dg(new Float64Array(16))
w.c5(a0)
w.e7(a1.a,a1.b,0,1)
v=B.dg8(w,d.gVj())
if(d.gQq().gaAc(0))return w
x=d.gQq()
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
u.h7(r,x,0)
u=t.mS(u)
q=new A.eu(new Float64Array(3))
q.h7(s,x,0)
q=t.mS(q)
x=new A.eu(new Float64Array(3))
x.h7(s,p,0)
x=t.mS(x)
s=new A.eu(new Float64Array(3))
s.h7(r,p,0)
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
i=new B.a7z(q,x,u,s)
h=B.dey(i,v)
if(h.l(0,C.R))return w
x=w.a_I().a
u=x[0]
x=x[1]
g=a0.Cf()
u-=h.a*g
x-=h.b*g
f=new A.dg(new Float64Array(16))
f.c5(a0)
s=new A.eu(new Float64Array(3))
s.h7(u,x,0)
f.aeO(s)
e=B.dey(i,B.dg8(f,d.gVj()))
if(e.l(0,C.R))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dg(new Float64Array(16))
x.c5(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dg(new Float64Array(16))
s.c5(a0)
r=new A.eu(new Float64Array(3))
r.h7(u,x,0)
s.aeO(r)
return s},
a4p(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dg(new Float64Array(16))
x.c5(d)
return x}w=q.gdX().a.Cf()
x=q.gVj()
v=q.gQq()
u=q.gVj()
t=q.gQq()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ak(s,t.ax,t.at)/w
x=new A.dg(new Float64Array(16))
x.c5(d)
x.mX(r,r,r,1)
return x},
b7E(d,e,f){var x,w,v,u
if(e===0){x=new A.dg(new Float64Array(16))
x.c5(d)
return x}w=this.gdX().nD(f)
x=new A.dg(new Float64Array(16))
x.c5(d)
v=w.a
u=w.b
x.e7(v,u,0,1)
x.tH(-e)
x.e7(-v,-u,0,1)
return x},
RM(d){var x
A:{x=!0
if(D.cn9===d){x=!1
break A}if(D.zT===d){this.a.toString
break A}if(D.tu===d||d==null){this.a.toString
break A}x=null}return x},
alz(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.zT
else return D.tu},
b9n(d){var x,w,v=this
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
v.at=v.gdX().a.Cf()
v.as=v.gdX().nD(d.b)
v.ax=v.ay},
b9p(d){var x,w,v,u,t,s,r=this,q=r.gdX().a.Cf(),p=r.x=d.c,o=r.gdX().nD(p),n=r.ch
if(n===D.tu)n=r.ch=r.alz(d)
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
n.sv(0,r.Dx(w,x.aA(0,v)))
u=r.gdX().nD(p)
p=r.as
p.toString
if(!B.d0q(p).l(0,B.d0q(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdX().sv(0,r.b7E(r.gdX().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dHZ(n,o)}n=r.as
n.toString
s=o.aA(0,n)
r.gdX().sv(0,r.Dx(r.gdX().a,s))
r.as=r.gdX().nD(p)
break}r.a.toString},
b9l(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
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
return}A:{if(D.tu===x){x=d.a.a
if(x.gez()<50){l.Q=null
return}w=l.gdX().a.a_I().a
v=w[0]
w=w[1]
l.a.toString
u=A.arZ(0.0000135,v,x.a,0,C.fq)
l.a.toString
t=A.arZ(0.0000135,w,x.b,0,C.fq)
x=x.gez()
l.a.toString
s=B.deJ(x,0.0000135,10)
x=u.gFy()
r=t.gFy()
q=y.A
p=q.i("fP<bs.T>")
o=l.y
l.r=new A.bk(o,new A.fP(new A.kq(C.nc),new A.bD(new A.L(v,w),new A.L(x,r),q),p),p.i("bk<bs.T>"))
o.e=A.ea(0,0,0,C.l.aO(s*1000),0,0)
o.am(0,l.gSe())
l.y.cX(0)
break A}if(D.zT===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdX().a.Cf()
l.a.toString
m=A.arZ(0.0026999999999999997,n,x/10,0,C.fq)
l.a.toString
s=B.deJ(w,0.0000135,0.1)
x=m.iz(0,s)
w=y.f
v=w.i("fP<bs.T>")
r=l.z
l.w=new A.bk(r,new A.fP(new A.kq(C.nc),new A.bD(n,x,w),v),v.i("bk<bs.T>"))
r.e=A.ea(0,0,0,C.l.aO(s*1000),0,0)
r.am(0,l.gSk())
l.z.cX(0)
break A}break A}},
b5V(d){var x,w,v,u,t,s,r,q=this,p=d.gh3(),o=d.gbz(d)
if(y.l.b(d)){x=d.ge_(d)===C.f3
if(x)q.a.toString
if(x){q.a.toString
x=o.al(0,d.gu_())
w=d.gu_()
v=A.Mb(d.gdT(d),null,w,x)
if(!q.RM(D.tu)){q.a.toString
return}u=q.gdX().nD(p)
t=q.gdX().nD(p.aA(0,v))
q.gdX().sv(0,q.Dx(q.gdX().a,t.aA(0,u)))
q.a.toString
return}if(d.gu_().b===0)return
x=d.gu_()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghG(d)
else return
q.a.toString
if(!q.RM(D.zT))return
u=q.gdX().nD(p)
q.gdX().sv(0,q.a4p(q.gdX().a,s))
r=q.gdX().nD(p)
q.gdX().sv(0,q.Dx(q.gdX().a,r.aA(0,u)))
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
w.sv(0,r.Dx(v,u.nD(s.aK(0,t.gv(t))).aA(0,r.gdX().nD(new A.L(x,q)))))},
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
w=x.aK(0,r.gv(r))
r=s.gdX().a.Cf()
x=s.gdX()
v=s.x
v===$&&A.b()
u=x.nD(v)
s.gdX().sv(0,s.a4p(s.gdX().a,w/r))
t=s.gdX().nD(s.x)
s.gdX().sv(0,s.Dx(s.gdX().a,t.aA(0,u)))},
b51(){this.p(new B.c6W())},
ae(){var x=this,w=null
x.ar()
x.y=A.cF(w,w,w,w,x)
x.z=A.cF(w,w,w,w,x)
x.gdX().am(0,x.gan3())},
bh(d){this.bC(d)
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
w.a0$=$.aa()
w.X$=0
x.aPq()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdX().a
w=u.a.w
v=new B.aJ_(w,u.e,C.x,!0,x,t,t)
return A.Ax(C.fF,A.d5(C.bB,v,C.a1,!1,t,t,t,t,t,t,t,t,t,t,u.gb9k(),u.gb9m(),u.gb9o(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.L(0,-0.005)),u.f,t,t,t,u.gb5U(),t)}}
B.aJ_.prototype={
t(d){var x=this,w=A.NT(x.w,new A.h7(x.c,x.d),null,x.r,!0)
return A.rX(w,x.e,null)}}
B.aC1.prototype={
nD(d){var x=this.a,w=new A.dg(new Float64Array(16))
if(w.l7(x)===0)A.aj(A.h2(x,"other","Matrix cannot be inverted"))
x=new A.eu(new Float64Array(3))
x.h7(d.a,d.b,0)
x=w.mS(x).a
return new A.L(x[0],x[1])}}
B.aej.prototype={
I(){return"_GestureType."+this.b}}
B.bm5.prototype={
I(){return"PanAxis."+this.b}}
B.akM.prototype={
bT(){this.cv()
this.cR()
this.fY()},
m(){var x=this,w=x.bG$
if(w!=null)w.a1(0,x.gfI())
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
B.c6W.prototype={
$0(){},
$S:0};(function aliases(){var x=B.akM.prototype
x.aPq=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.aeU.prototype,"gb9m","b9n",1)
x(v,"gb9o","b9p",2)
x(v,"gb9k","b9l",3)
x(v,"gb5U","b5V",4)
w(v,"gSe","b2G",0)
w(v,"gSk","b3Y",0)
w(v,"gan3","b51",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.KA,A.H)
w(B.akM,A.a_)
w(B.aeU,B.akM)
w(B.c6W,A.bR)
w(B.aJ_,A.G)
w(B.aC1,A.d_)
v(A.fm,[B.aej,B.bm5])
w(B.a7z,A.N)
x(B.akM,A.hQ)})()
A.bE(b.typeUniverse,JSON.parse('{"KA":{"H":[],"e":[],"f":[]},"aeU":{"a_":["KA"]},"aJ_":{"G":[],"e":[],"f":[]},"aC1":{"d_":["dg"],"aX":[]}}'))
var y={z:A.C("cp<a_<H>>"),B:A.C("Mf"),l:A.C("FB"),g:A.C("ah"),A:A.C("bD<L>"),f:A.C("bD<T>")};(function constants(){D.cqF=new B.bm5(3,"free")
D.tu=new B.aej(0,"pan")
D.zT=new B.aej(1,"scale")
D.cn9=new B.aej(2,"rotate")})()};
(a=>{a["oB+mw6z9Wo4WMIyKTGvxc6NTJN4="]=a.current})($__dart_deferred_initializers__);