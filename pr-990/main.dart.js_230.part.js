((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dbk(d,e,f,g){return new B.Lt(d,e,f,g,null)},
bgC(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.ao(0,e)
w=f.ao(0,e)
return e.al(0,w.rb(A.an(x.NW(w)/t,0,1)))},
dJ_(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.ao(0,q),o=e.b,n=o.ao(0,q),m=e.d,l=m.ao(0,q),k=p.NW(n),j=n.NW(n),i=p.NW(l),h=l.NW(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bgC(d,q,o),B.bgC(d,o,x),B.bgC(d,x,m),B.bgC(d,m,q)]
v=A.e_()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bu()},
dPm(){var x=A.h_()
return new B.aE3(x,$.ac())},
dsV(d,e,f){return Math.log(f/d)/Math.log(e/100)},
duv(d,e){var x,w,v,u,t,s,r=new A.dz(new Float64Array(16))
r.ce(d)
r.l7(r)
x=e.a
w=e.b
v=new A.ey(new Float64Array(3))
v.ha(x,w,0)
v=r.mL(v)
u=e.c
t=new A.ey(new Float64Array(3))
t.ha(u,w,0)
t=r.mL(t)
w=e.d
s=new A.ey(new Float64Array(3))
s.ha(u,w,0)
s=r.mL(s)
u=new A.ey(new Float64Array(3))
u.ha(x,w,0)
u=r.mL(u)
x=new A.ey(new Float64Array(3))
x.ce(v)
w=new A.ey(new Float64Array(3))
w.ce(t)
v=new A.ey(new Float64Array(3))
v.ce(s)
t=new A.ey(new Float64Array(3))
t.ce(u)
return new B.a9_(x,w,v,t)},
dsI(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.T,w=0;w<4;++w){v=r[w]
u=B.dJ_(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.K(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.K(x.a,t)}return B.deB(x)},
deB(d){return new A.K(A.iQ(C.j.a6(d.a,9)),A.iQ(C.j.a6(d.b,9)))},
dVV(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bB:C.aw},
Lt:function Lt(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
agy:function agy(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.dw$=f
_.bq$=g
_.c=_.a=null},
cb5:function cb5(){},
aLc:function aLc(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aE3:function aE3(d,e){var _=this
_.a=d
_.X$=0
_.U$=e
_.bb$=_.b_$=0},
afT:function afT(d,e){this.a=d
this.b=e},
bpu:function bpu(d,e){this.a=d
this.b=e},
an5:function an5(){},
a9_:function a9_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[212],B)
D=c[508]
B.Lt.prototype={
R(){var x=null,w=y.z
return new B.agy(new A.c0(x,w),new A.c0(x,w),x,x)}}
B.agy.prototype={
ge5(){var x=this.d
if(x===$){this.a.toString
x=B.dPm()
this.d=x}return x},
gRF(){var x,w=$.aC.aO$.x.h(0,this.e).gaG()
w.toString
x=y.g.a(w).gP(0)
return this.a.f.ZM(new A.ae(0,0,0+x.a,0+x.b))},
gX9(){var x=$.aC.aO$.x.h(0,this.f).gaG()
x.toString
x=y.g.a(x).gP(0)
return new A.ae(0,0,0+x.a,0+x.b)},
En(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.T)){x=new A.dz(new Float64Array(16))
x.ce(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dz(new Float64Array(16))
w.ce(a0)
w.eb(a1.a,a1.b,0,1)
v=B.duv(w,d.gX9())
if(d.gRF().gaDr(0))return w
x=d.gRF()
u=d.ay
t=A.h_()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.eb(q/2,o/2,0,1)
t.r1(u)
t.eb(-q/2,-o/2,0,1)
u=new A.ey(new Float64Array(3))
u.ha(r,x,0)
u=t.mL(u)
q=new A.ey(new Float64Array(3))
q.ha(s,x,0)
q=t.mL(q)
x=new A.ey(new Float64Array(3))
x.ha(s,p,0)
x=t.mL(x)
s=new A.ey(new Float64Array(3))
s.ha(r,p,0)
s=t.mL(s)
r=new Float64Array(3)
new A.ey(r).ce(u)
u=new Float64Array(3)
new A.ey(u).ce(q)
q=new Float64Array(3)
new A.ey(q).ce(x)
x=new Float64Array(3)
new A.ey(x).ce(s)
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
x=new A.ey(new Float64Array(3))
x.ha(m,l,0)
u=new A.ey(new Float64Array(3))
u.ha(k,l,0)
s=new A.ey(new Float64Array(3))
s.ha(k,j,0)
r=new A.ey(new Float64Array(3))
r.ha(m,j,0)
q=new A.ey(new Float64Array(3))
q.ce(x)
x=new A.ey(new Float64Array(3))
x.ce(u)
u=new A.ey(new Float64Array(3))
u.ce(s)
s=new A.ey(new Float64Array(3))
s.ce(r)
i=new B.a9_(q,x,u,s)
h=B.dsI(i,v)
if(h.l(0,C.T))return w
x=w.a1s().a
u=x[0]
x=x[1]
g=a0.D_()
u-=h.a*g
x-=h.b*g
f=new A.dz(new Float64Array(16))
f.ce(a0)
s=new A.ey(new Float64Array(3))
s.ha(u,x,0)
f.ah9(s)
e=B.dsI(i,B.duv(f,d.gX9()))
if(e.l(0,C.T))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dz(new Float64Array(16))
x.ce(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dz(new Float64Array(16))
s.ce(a0)
r=new A.ey(new Float64Array(3))
r.ha(u,x,0)
s.ah9(r)
return s},
a6i(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dz(new Float64Array(16))
x.ce(d)
return x}w=q.ge5().a.D_()
x=q.gX9()
v=q.gRF()
u=q.gX9()
t=q.gRF()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.an(s,t.ax,t.at)/w
x=new A.dz(new Float64Array(16))
x.ce(d)
x.mQ(r,r,r,1)
return x},
bcr(d,e,f){var x,w,v,u
if(e===0){x=new A.dz(new Float64Array(16))
x.ce(d)
return x}w=this.ge5().nr(f)
x=new A.dz(new Float64Array(16))
x.ce(d)
v=w.a
u=w.b
x.eb(v,u,0,1)
x.r1(-e)
x.eb(-v,-u,0,1)
return x},
Td(d){var x
A:{x=!0
if(D.cuF===d){x=!1
break A}if(D.B4===d){this.a.toString
break A}if(D.uA===d||d==null){this.a.toString
break A}x=null}return x},
ao7(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.B4
else return D.uA},
beT(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cN(0)
x=v.y
x.su(0,x.a)
x=v.r
if(x!=null)x.a.a0(0,v.gTJ())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cN(0)
x=v.z
x.su(0,x.a)
x=v.w
if(x!=null)x.a.a0(0,v.gTP())
v.w=null}v.Q=v.ch=null
v.at=v.ge5().a.D_()
v.as=v.ge5().nr(d.b)
v.ax=v.ay},
beV(d){var x,w,v,u,t,s,r=this,q=r.ge5().a.D_(),p=r.x=d.c,o=r.ge5().nr(p),n=r.ch
if(n===D.uA)n=r.ch=r.ao7(d)
else if(n==null){n=r.ao7(d)
r.ch=n}if(!r.Td(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.ge5().su(0,r.a6i(r.ge5().a,n*d.d/q))
x=r.ge5().nr(p)
n=r.ge5()
w=r.ge5().a
v=r.as
v.toString
n.su(0,r.En(w,x.ao(0,v)))
u=r.ge5().nr(p)
p=r.as
p.toString
if(!B.deB(p).l(0,B.deB(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.ge5().su(0,r.bcr(r.ge5().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dVV(n,o)}n=r.as
n.toString
s=o.ao(0,n)
r.ge5().su(0,r.En(r.ge5().a,s))
r.as=r.ge5().nr(p)
break}r.a.toString},
beR(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a0(0,l.gTJ())
x=l.w
if(x!=null)x.a.a0(0,l.gTP())
x=l.y
x===$&&A.b()
x.su(0,x.a)
x=l.z
x===$&&A.b()
x.su(0,x.a)
x=l.ch
if(!l.Td(x)){l.Q=null
return}A:{if(D.uA===x){x=d.a.a
if(x.gej()<50){l.Q=null
return}w=l.ge5().a.a1s().a
v=w[0]
w=w[1]
l.a.toString
u=A.aup(0.0000135,v,x.a,0,C.h_)
l.a.toString
t=A.aup(0.0000135,w,x.b,0,C.h_)
x=x.gej()
l.a.toString
s=B.dsV(x,0.0000135,10)
x=u.gGy()
r=t.gGy()
q=y.A
p=q.i("fe<bm.T>")
o=l.y
l.r=new A.b9(o,new A.fe(new A.iW(C.o4),new A.bl(new A.K(v,w),new A.K(x,r),q),p),p.i("b9<bm.T>"))
o.e=A.eO(0,0,0,C.j.aq(s*1000),0,0)
o.ah(0,l.gTJ())
l.y.cj(0)
break A}if(D.B4===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.ge5().a.D_()
l.a.toString
m=A.aup(0.0026999999999999997,n,x/10,0,C.h_)
l.a.toString
s=B.dsV(w,0.0000135,0.1)
x=m.iz(0,s)
w=y.f
v=w.i("fe<bm.T>")
r=l.z
l.w=new A.b9(r,new A.fe(new A.iW(C.o4),new A.bl(n,x,w),v),v.i("b9<bm.T>"))
r.e=A.eO(0,0,0,C.j.aq(s*1000),0,0)
r.ah(0,l.gTP())
l.z.cj(0)
break A}break A}},
bkW(d){var x,w,v,u,t,s,r,q=this,p=d.gf_(),o=d.gci(d)
if(y.l.b(d)){x=d.gdN(d)===C.fC
if(x)q.a.toString
if(x){q.a.toString
x=o.al(0,d.gou())
w=d.gou()
v=A.N2(d.ge1(d),null,w,x)
if(!q.Td(D.uA)){q.a.toString
return}u=q.ge5().nr(p)
t=q.ge5().nr(p.ao(0,v))
q.ge5().su(0,q.En(q.ge5().a,t.ao(0,u)))
q.a.toString
return}if(d.gou().b===0)return
x=d.gou()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghK(d)
else return
q.a.toString
if(!q.Td(D.B4))return
u=q.ge5().nr(p)
q.ge5().su(0,q.a6i(q.ge5().a,s))
r=q.ge5().nr(p)
q.ge5().su(0,q.En(q.ge5().a,r.ao(0,u)))
q.a.toString},
b74(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a0(0,r.gTJ())
r.r=null
q=r.y
q.su(0,q.a)
return}q=r.ge5().a.a1s().a
x=q[0]
q=q[1]
w=r.ge5()
v=r.ge5().a
u=r.ge5()
t=r.r
s=t.b
t=t.a
w.su(0,r.En(v,u.nr(s.aD(0,t.gu(t))).ao(0,r.ge5().nr(new A.K(x,q)))))},
b8m(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a0(0,s.gTP())
s.w=null
r=s.z
r.su(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aD(0,r.gu(r))
r=s.ge5().a.D_()
x=s.ge5()
v=s.x
v===$&&A.b()
u=x.nr(v)
s.ge5().su(0,s.a6i(s.ge5().a,w/r))
t=s.ge5().nr(s.x)
s.ge5().su(0,s.En(s.ge5().a,t.ao(0,u)))},
b9A(){this.m(new B.cb5())},
aa(){var x=this,w=null
x.am()
x.y=A.ce(w,w,w,w,x)
x.z=A.ce(w,w,w,w,x)
x.ge5().ah(0,x.gapE())},
bh(d){this.bz(d)
this.a.toString
return},
p(){var x=this,w=x.y
w===$&&A.b()
w.p()
w=x.z
w===$&&A.b()
w.p()
x.ge5().a0(0,x.gapE())
x.a.toString
w=x.ge5()
w.U$=$.ac()
w.X$=0
x.aT9()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.ge5().a
w=u.a.w
v=new B.aLc(w,u.e,C.x,!0,x,t,t)
return A.yF(C.fS,A.cU(C.bz,v,C.a3,!1,t,t,t,t,t,t,t,t,t,t,u.gbeQ(),u.gbeS(),u.gbeU(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.K(0,-0.005)),u.f,t,t,t,t,t,u.gbkV(),t)}}
B.aLc.prototype={
t(d){var x=this,w=A.CQ(x.w,new A.eB(x.c,x.d),null,x.r,!0)
return A.pJ(w,x.e,null)}}
B.aE3.prototype={
nr(d){var x=this.a,w=new A.dz(new Float64Array(16))
if(w.l7(x)===0)A.ad(A.hb(x,"other","Matrix cannot be inverted"))
x=new A.ey(new Float64Array(3))
x.ha(d.a,d.b,0)
x=w.mL(x).a
return new A.K(x[0],x[1])}}
B.afT.prototype={
J(){return"_GestureType."+this.b}}
B.bpu.prototype={
J(){return"PanAxis."+this.b}}
B.an5.prototype={
bL(){this.c5()
this.co()
this.f4()},
p(){var x=this,w=x.bq$
if(w!=null)w.a0(0,x.geW())
x.bq$=null
x.a8()}}
B.a9_.prototype={
j(d){var x=this
return"[0] "+x.a.j(0)+"\n[1] "+x.b.j(0)+"\n[2] "+x.c.j(0)+"\n[3] "+x.d.j(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a9_&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gF(d){var x=this
return A.ax(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(NG)","~(NH)","~(H_)","~(lE)"])
B.cb5.prototype={
$0(){},
$S:0};(function aliases(){var x=B.an5.prototype
x.aT9=x.p})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.agy.prototype,"gbeS","beT",1)
x(v,"gbeU","beV",2)
x(v,"gbeQ","beR",3)
x(v,"gbkV","bkW",4)
w(v,"gTJ","b74",0)
w(v,"gTP","b8m",0)
w(v,"gapE","b9A",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.Lt,A.I)
w(B.an5,A.a_)
w(B.agy,B.an5)
w(B.cb5,A.bN)
w(B.aLc,A.C)
w(B.aE3,A.cM)
v(A.f9,[B.afT,B.bpu])
w(B.a9_,A.R)
x(B.an5,A.fW)})()
A.bp(b.typeUniverse,JSON.parse('{"Lt":{"I":[],"e":[]},"agy":{"a_":["Lt"]},"aLc":{"C":[],"e":[]},"aE3":{"cM":["dz"],"aX":[]}}'))
var y={z:A.A("c0<a_<I>>"),B:A.A("N6"),l:A.A("BY"),g:A.A("al"),A:A.A("bl<K>"),f:A.A("bl<T>")};(function constants(){D.cyl=new B.bpu(3,"free")
D.uA=new B.afT(0,"pan")
D.B4=new B.afT(1,"scale")
D.cuF=new B.afT(2,"rotate")})()};
(a=>{a["/nkjgKtGPZ0DfrKkR8OAVSJfq8E="]=a.current})($__dart_deferred_initializers__);