((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
cYk(d,e,f,g){return new B.KA(d,e,f,g,null)},
be_(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.aA(0,e)
w=f.aA(0,e)
return e.al(0,w.rg(A.ak(x.MH(w)/t,0,1)))},
dv7(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.aA(0,q),o=e.b,n=o.aA(0,q),m=e.d,l=m.aA(0,q),k=p.MH(n),j=n.MH(n),i=p.MH(l),h=l.MH(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.be_(d,q,o),B.be_(d,o,x),B.be_(d,x,m),B.be_(d,m,q)]
v=A.dr()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bd()},
dBI(){var x=A.fX()
return new B.aC3(x,$.ab())},
df_(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dgq(d,e){var x,w,v,u,t,s,r=new A.dg(new Float64Array(16))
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
return new B.a7y(x,w,v,t)},
deP(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.R,w=0;w<4;++w){v=r[w]
u=B.dv7(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.L(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.L(x.a,t)}return B.d0I(x)},
d0I(d){return new A.L(A.jj(C.l.a9(d.a,9)),A.jj(C.l.a9(d.b,9)))},
dIg(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bD:C.av},
KA:function KA(d,e,f,g,h){var _=this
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
_.es$=f
_.bG$=g
_.c=_.a=null},
c72:function c72(){},
aJ1:function aJ1(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aC3:function aC3(d,e){var _=this
_.a=d
_.X$=0
_.a0$=e
_.aG$=_.bu$=0},
aei:function aei(d,e){this.a=d
this.b=e},
bm6:function bm6(d,e){this.a=d
this.b=e},
akM:function akM(){},
a7y:function a7y(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[179],B)
D=c[454]
B.KA.prototype={
P(){var x=null,w=y.z
return new B.aeT(new A.cp(x,w),new A.cp(x,w),x,x)}}
B.aeT.prototype={
gdX(){var x=this.d
if(x===$){this.a.toString
x=B.dBI()
this.d=x}return x},
gQq(){var x,w=$.aA.a8$.x.h(0,this.e).gaO()
w.toString
x=y.g.a(w).gM(0)
return this.a.f.Ng(new A.ac(0,0,0+x.a,0+x.b))},
gVj(){var x=$.aA.a8$.x.h(0,this.f).gaO()
x.toString
x=y.g.a(x).gM(0)
return new A.ac(0,0,0+x.a,0+x.b)},
Dy(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.R)){x=new A.dg(new Float64Array(16))
x.c5(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dg(new Float64Array(16))
w.c5(a0)
w.e7(a1.a,a1.b,0,1)
v=B.dgq(w,d.gVj())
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
i=new B.a7y(q,x,u,s)
h=B.deP(i,v)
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
s.h8(u,x,0)
f.aeO(s)
e=B.deP(i,B.dgq(f,d.gVj()))
if(e.l(0,C.R))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dg(new Float64Array(16))
x.c5(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dg(new Float64Array(16))
s.c5(a0)
r=new A.eu(new Float64Array(3))
r.h8(u,x,0)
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
b7H(d,e,f){var x,w,v,u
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
if(D.cnj===d){x=!1
break A}if(D.zX===d){this.a.toString
break A}if(D.tx===d||d==null){this.a.toString
break A}x=null}return x},
alz(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.zX
else return D.tx},
b9q(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cZ(0)
x=v.y
x.sv(0,x.a)
x=v.r
if(x!=null)x.a.a2(0,v.gSe())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cZ(0)
x=v.z
x.sv(0,x.a)
x=v.w
if(x!=null)x.a.a2(0,v.gSk())
v.w=null}v.Q=v.ch=null
v.at=v.gdX().a.Cf()
v.as=v.gdX().nD(d.b)
v.ax=v.ay},
b9s(d){var x,w,v,u,t,s,r=this,q=r.gdX().a.Cf(),p=r.x=d.c,o=r.gdX().nD(p),n=r.ch
if(n===D.tx)n=r.ch=r.alz(d)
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
if(!B.d0I(p).l(0,B.d0I(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdX().sv(0,r.b7H(r.gdX().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dIg(n,o)}n=r.as
n.toString
s=o.aA(0,n)
r.gdX().sv(0,r.Dy(r.gdX().a,s))
r.as=r.gdX().nD(p)
break}r.a.toString},
b9o(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a2(0,l.gSe())
x=l.w
if(x!=null)x.a.a2(0,l.gSk())
x=l.y
x===$&&A.b()
x.sv(0,x.a)
x=l.z
x===$&&A.b()
x.sv(0,x.a)
x=l.ch
if(!l.RM(x)){l.Q=null
return}A:{if(D.tx===x){x=d.a.a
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
s=B.df_(x,0.0000135,10)
x=u.gFz()
r=t.gFz()
q=y.A
p=q.i("fP<bt.T>")
o=l.y
l.r=new A.bk(o,new A.fP(new A.kr(C.nf),new A.bD(new A.L(v,w),new A.L(x,r),q),p),p.i("bk<bt.T>"))
o.e=A.ea(0,0,0,C.l.aK(s*1000),0,0)
o.am(0,l.gSe())
l.y.cX(0)
break A}if(D.zX===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdX().a.Cf()
l.a.toString
m=A.arZ(0.0026999999999999997,n,x/10,0,C.fq)
l.a.toString
s=B.df_(w,0.0000135,0.1)
x=m.iz(0,s)
w=y.f
v=w.i("fP<bt.T>")
r=l.z
l.w=new A.bk(r,new A.fP(new A.kr(C.nf),new A.bD(n,x,w),v),v.i("bk<bt.T>"))
r.e=A.ea(0,0,0,C.l.aK(s*1000),0,0)
r.am(0,l.gSk())
l.z.cX(0)
break A}break A}},
b5Y(d){var x,w,v,u,t,s,r,q=this,p=d.gh4(),o=d.gbA(d)
if(y.l.b(d)){x=d.ge_(d)===C.f3
if(x)q.a.toString
if(x){q.a.toString
x=o.al(0,d.gu_())
w=d.gu_()
v=A.Ma(d.gdT(d),null,w,x)
if(!q.RM(D.tx)){q.a.toString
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
if(!q.RM(D.zX))return
u=q.gdX().nD(p)
q.gdX().sv(0,q.a4p(q.gdX().a,s))
r=q.gdX().nD(p)
q.gdX().sv(0,q.Dy(q.gdX().a,r.aA(0,u)))
q.a.toString},
b2H(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a2(0,r.gSe())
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
b3Z(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a2(0,s.gSk())
s.w=null
r=s.z
r.sv(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aL(0,r.gv(r))
r=s.gdX().a.Cf()
x=s.gdX()
v=s.x
v===$&&A.b()
u=x.nD(v)
s.gdX().sv(0,s.a4p(s.gdX().a,w/r))
t=s.gdX().nD(s.x)
s.gdX().sv(0,s.Dy(s.gdX().a,t.aA(0,u)))},
b52(){this.p(new B.c72())},
af(){var x=this,w=null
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
x.gdX().a2(0,x.gan3())
x.a.toString
w=x.gdX()
w.a0$=$.ab()
w.X$=0
x.aPr()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdX().a
w=u.a.w
v=new B.aJ1(w,u.e,C.x,!0,x,t,t)
return A.AA(C.fF,A.d5(C.bB,v,C.a1,!1,t,t,t,t,t,t,t,t,t,t,u.gb9n(),u.gb9p(),u.gb9r(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.L(0,-0.005)),u.f,t,t,t,u.gb5X(),t)}}
B.aJ1.prototype={
t(d){var x=this,w=A.NS(x.w,new A.h7(x.c,x.d),null,x.r,!0)
return A.rY(w,x.e,null)}}
B.aC3.prototype={
nD(d){var x=this.a,w=new A.dg(new Float64Array(16))
if(w.l7(x)===0)A.ah(A.h2(x,"other","Matrix cannot be inverted"))
x=new A.eu(new Float64Array(3))
x.h8(d.a,d.b,0)
x=w.mS(x).a
return new A.L(x[0],x[1])}}
B.aei.prototype={
I(){return"_GestureType."+this.b}}
B.bm6.prototype={
I(){return"PanAxis."+this.b}}
B.akM.prototype={
bT(){this.cv()
this.cR()
this.h_()},
m(){var x=this,w=x.bG$
if(w!=null)w.a2(0,x.gfI())
x.bG$=null
x.a7()}}
B.a7y.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a7y&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a8L)","~(a8M)","~(VO)","~(mn)"])
B.c72.prototype={
$0(){},
$S:0};(function aliases(){var x=B.akM.prototype
x.aPr=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.aeT.prototype,"gb9p","b9q",1)
x(v,"gb9r","b9s",2)
x(v,"gb9n","b9o",3)
x(v,"gb5X","b5Y",4)
w(v,"gSe","b2H",0)
w(v,"gSk","b3Z",0)
w(v,"gan3","b52",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.KA,A.H)
w(B.akM,A.a_)
w(B.aeT,B.akM)
w(B.c72,A.bQ)
w(B.aJ1,A.G)
w(B.aC3,A.d0)
v(A.fm,[B.aei,B.bm6])
w(B.a7y,A.M)
x(B.akM,A.hQ)})()
A.bE(b.typeUniverse,JSON.parse('{"KA":{"H":[],"e":[],"f":[]},"aeT":{"a_":["KA"]},"aJ1":{"G":[],"e":[],"f":[]},"aC3":{"d0":["dg"],"aX":[]}}'))
var y={z:A.B("cp<a_<H>>"),B:A.B("Me"),l:A.B("FE"),g:A.B("ai"),A:A.B("bD<L>"),f:A.B("bD<T>")};(function constants(){D.cqN=new B.bm6(3,"free")
D.tx=new B.aei(0,"pan")
D.zX=new B.aei(1,"scale")
D.cnj=new B.aei(2,"rotate")})()};
(a=>{a["TxmBoYpcUnqQbkA8yr0jBieYr/g="]=a.current})($__dart_deferred_initializers__);