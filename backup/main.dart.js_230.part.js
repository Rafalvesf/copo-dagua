((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dix(d,e,f,g){return new B.Mu(d,e,f,g,null)},
bl3(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.ap(0,e)
w=f.ap(0,e)
return e.am(0,w.rO(A.ap(x.P_(w)/t,0,1)))},
dSc(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.ap(0,q),o=e.b,n=o.ap(0,q),m=e.d,l=m.ap(0,q),k=p.P_(n),j=n.P_(n),i=p.P_(l),h=l.P_(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bl3(d,q,o),B.bl3(d,o,x),B.bl3(d,x,m),B.bl3(d,m,q)]
v=A.dE()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bk()},
dZ5(){var x=A.h2()
return new B.aHe(x,$.ae())},
dB9(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dCM(d,e){var x,w,v,u,t,s,r=new A.dD(new Float64Array(16))
r.ck(d)
r.ln(r)
x=e.a
w=e.b
v=new A.eF(new Float64Array(3))
v.hk(x,w,0)
v=r.n4(v)
u=e.c
t=new A.eF(new Float64Array(3))
t.hk(u,w,0)
t=r.n4(t)
w=e.d
s=new A.eF(new Float64Array(3))
s.hk(u,w,0)
s=r.n4(s)
u=new A.eF(new Float64Array(3))
u.hk(x,w,0)
u=r.n4(u)
x=new A.eF(new Float64Array(3))
x.ck(v)
w=new A.eF(new Float64Array(3))
w.ck(t)
v=new A.eF(new Float64Array(3))
v.ck(s)
t=new A.eF(new Float64Array(3))
t.ck(u)
return new B.aaE(x,w,v,t)},
dAX(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.T,w=0;w<4;++w){v=r[w]
u=B.dSc(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.M(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.M(x.a,t)}return B.dm4(x)},
dm4(d){return new A.M(A.j3(C.j.a7(d.a,9)),A.j3(C.j.a7(d.b,9)))},
e4S(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bC:C.aw},
Mu:function Mu(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
ais:function ais(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.eb$=f
_.bz$=g
_.c=_.a=null},
chP:function chP(){},
aOn:function aOn(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aHe:function aHe(d,e){var _=this
_.a=d
_.W$=0
_.a0$=e
_.aH$=_.ba$=0},
ahM:function ahM(d,e){this.a=d
this.b=e},
bu0:function bu0(d,e){this.a=d
this.b=e},
aoZ:function aoZ(){},
aaE:function aaE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[212],B)
D=c[509]
B.Mu.prototype={
P(){var x=null,w=y.z
return new B.ais(new A.c_(x,w),new A.c_(x,w),x,x)}}
B.ais.prototype={
ge8(){var x=this.d
if(x===$){this.a.toString
x=B.dZ5()
this.d=x}return x},
gSL(){var x,w=$.aD.ae$.x.h(0,this.e).gaK()
w.toString
x=y.g.a(w).gO(0)
return this.a.f.a_X(new A.ag(0,0,0+x.a,0+x.b))},
gYd(){var x=$.aD.ae$.x.h(0,this.f).gaK()
x.toString
x=y.g.a(x).gO(0)
return new A.ag(0,0,0+x.a,0+x.b)},
F4(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.T)){x=new A.dD(new Float64Array(16))
x.ck(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dD(new Float64Array(16))
w.ck(a0)
w.eh(a1.a,a1.b,0,1)
v=B.dCM(w,d.gYd())
if(d.gSL().gaFD(0))return w
x=d.gSL()
u=d.ay
t=A.h2()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.eh(q/2,o/2,0,1)
t.rC(u)
t.eh(-q/2,-o/2,0,1)
u=new A.eF(new Float64Array(3))
u.hk(r,x,0)
u=t.n4(u)
q=new A.eF(new Float64Array(3))
q.hk(s,x,0)
q=t.n4(q)
x=new A.eF(new Float64Array(3))
x.hk(s,p,0)
x=t.n4(x)
s=new A.eF(new Float64Array(3))
s.hk(r,p,0)
s=t.n4(s)
r=new Float64Array(3)
new A.eF(r).ck(u)
u=new Float64Array(3)
new A.eF(u).ck(q)
q=new Float64Array(3)
new A.eF(q).ck(x)
x=new Float64Array(3)
new A.eF(x).ck(s)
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
x=new A.eF(new Float64Array(3))
x.hk(m,l,0)
u=new A.eF(new Float64Array(3))
u.hk(k,l,0)
s=new A.eF(new Float64Array(3))
s.hk(k,j,0)
r=new A.eF(new Float64Array(3))
r.hk(m,j,0)
q=new A.eF(new Float64Array(3))
q.ck(x)
x=new A.eF(new Float64Array(3))
x.ck(u)
u=new A.eF(new Float64Array(3))
u.ck(s)
s=new A.eF(new Float64Array(3))
s.ck(r)
i=new B.aaE(q,x,u,s)
h=B.dAX(i,v)
if(h.l(0,C.T))return w
x=w.a2L().a
u=x[0]
x=x[1]
g=a0.DH()
u-=h.a*g
x-=h.b*g
f=new A.dD(new Float64Array(16))
f.ck(a0)
s=new A.eF(new Float64Array(3))
s.hk(u,x,0)
f.aiQ(s)
e=B.dAX(i,B.dCM(f,d.gYd()))
if(e.l(0,C.T))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dD(new Float64Array(16))
x.ck(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dD(new Float64Array(16))
s.ck(a0)
r=new A.eF(new Float64Array(3))
r.hk(u,x,0)
s.aiQ(r)
return s},
a7H(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dD(new Float64Array(16))
x.ck(d)
return x}w=q.ge8().a.DH()
x=q.gYd()
v=q.gSL()
u=q.gYd()
t=q.gSL()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ap(s,t.ax,t.at)/w
x=new A.dD(new Float64Array(16))
x.ck(d)
x.n9(r,r,r,1)
return x},
bfK(d,e,f){var x,w,v,u
if(e===0){x=new A.dD(new Float64Array(16))
x.ck(d)
return x}w=this.ge8().nP(f)
x=new A.dD(new Float64Array(16))
x.ck(d)
v=w.a
u=w.b
x.eh(v,u,0,1)
x.rC(-e)
x.eh(-v,-u,0,1)
return x},
Ue(d){var x
A:{x=!0
if(D.cvI===d){x=!1
break A}if(D.Br===d){this.a.toString
break A}if(D.uQ===d||d==null){this.a.toString
break A}x=null}return x},
aq2(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.Br
else return D.uQ},
bii(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cX(0)
x=v.y
x.su(0,x.a)
x=v.r
if(x!=null)x.a.a_(0,v.gUL())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cX(0)
x=v.z
x.su(0,x.a)
x=v.w
if(x!=null)x.a.a_(0,v.gUR())
v.w=null}v.Q=v.ch=null
v.at=v.ge8().a.DH()
v.as=v.ge8().nP(d.b)
v.ax=v.ay},
bik(d){var x,w,v,u,t,s,r=this,q=r.ge8().a.DH(),p=r.x=d.c,o=r.ge8().nP(p),n=r.ch
if(n===D.uQ)n=r.ch=r.aq2(d)
else if(n==null){n=r.aq2(d)
r.ch=n}if(!r.Ue(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.ge8().su(0,r.a7H(r.ge8().a,n*d.d/q))
x=r.ge8().nP(p)
n=r.ge8()
w=r.ge8().a
v=r.as
v.toString
n.su(0,r.F4(w,x.ap(0,v)))
u=r.ge8().nP(p)
p=r.as
p.toString
if(!B.dm4(p).l(0,B.dm4(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.ge8().su(0,r.bfK(r.ge8().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.e4S(n,o)}n=r.as
n.toString
s=o.ap(0,n)
r.ge8().su(0,r.F4(r.ge8().a,s))
r.as=r.ge8().nP(p)
break}r.a.toString},
bif(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a_(0,l.gUL())
x=l.w
if(x!=null)x.a.a_(0,l.gUR())
x=l.y
x===$&&A.b()
x.su(0,x.a)
x=l.z
x===$&&A.b()
x.su(0,x.a)
x=l.ch
if(!l.Ue(x)){l.Q=null
return}A:{if(D.uQ===x){x=d.a.a
if(x.gep()<50){l.Q=null
return}w=l.ge8().a.a2L().a
v=w[0]
w=w[1]
l.a.toString
u=A.awH(0.0000135,v,x.a,0,C.h4)
l.a.toString
t=A.awH(0.0000135,w,x.b,0,C.h4)
x=x.gep()
l.a.toString
s=B.dB9(x,0.0000135,10)
x=u.gHi()
r=t.gHi()
q=y.A
p=q.i("fk<bv.T>")
o=l.y
l.r=new A.bj(o,new A.fk(new A.jC(C.of),new A.bp(new A.M(v,w),new A.M(x,r),q),p),p.i("bj<bv.T>"))
o.e=A.ed(0,0,0,C.j.aq(s*1000),0,0)
o.aj(0,l.gUL())
l.y.cw(0)
break A}if(D.Br===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.ge8().a.DH()
l.a.toString
m=A.awH(0.0026999999999999997,n,x/10,0,C.h4)
l.a.toString
s=B.dB9(w,0.0000135,0.1)
x=m.iL(0,s)
w=y.f
v=w.i("fk<bv.T>")
r=l.z
l.w=new A.bj(r,new A.fk(new A.jC(C.of),new A.bp(n,x,w),v),v.i("bj<bv.T>"))
r.e=A.ed(0,0,0,C.j.aq(s*1000),0,0)
r.aj(0,l.gUR())
l.z.cw(0)
break A}break A}},
bdL(d){var x,w,v,u,t,s,r,q=this,p=d.gf7(),o=d.gcp(d)
if(y.l.b(d)){x=d.gdT(d)===C.fH
if(x)q.a.toString
if(x){q.a.toString
x=o.am(0,d.goV())
w=d.goV()
v=A.O9(d.ge4(d),null,w,x)
if(!q.Ue(D.uQ)){q.a.toString
return}u=q.ge8().nP(p)
t=q.ge8().nP(p.ap(0,v))
q.ge8().su(0,q.F4(q.ge8().a,t.ap(0,u)))
q.a.toString
return}if(d.goV().b===0)return
x=d.goV()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghS(d)
else return
q.a.toString
if(!q.Ue(D.Br))return
u=q.ge8().nP(p)
q.ge8().su(0,q.a7H(q.ge8().a,s))
r=q.ge8().nP(p)
q.ge8().su(0,q.F4(q.ge8().a,r.ap(0,u)))
q.a.toString},
bai(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a_(0,r.gUL())
r.r=null
q=r.y
q.su(0,q.a)
return}q=r.ge8().a.a2L().a
x=q[0]
q=q[1]
w=r.ge8()
v=r.ge8().a
u=r.ge8()
t=r.r
s=t.b
t=t.a
w.su(0,r.F4(v,u.nP(s.aG(0,t.gu(t))).ap(0,r.ge8().nP(new A.M(x,q)))))},
bbA(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a_(0,s.gUR())
s.w=null
r=s.z
r.su(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aG(0,r.gu(r))
r=s.ge8().a.DH()
x=s.ge8()
v=s.x
v===$&&A.b()
u=x.nP(v)
s.ge8().su(0,s.a7H(s.ge8().a,w/r))
t=s.ge8().nP(s.x)
s.ge8().su(0,s.F4(s.ge8().a,t.ap(0,u)))},
bcO(){this.m(new B.chP())},
ac(){var x=this,w=null
x.an()
x.y=A.ci(w,w,w,w,x)
x.z=A.ci(w,w,w,w,x)
x.ge8().aj(0,x.garD())},
bl(d){this.bD(d)
this.a.toString
return},
q(){var x=this,w=x.y
w===$&&A.b()
w.q()
w=x.z
w===$&&A.b()
w.q()
x.ge8().a_(0,x.garD())
x.a.toString
w=x.ge8()
w.a0$=$.ae()
w.W$=0
x.aVY()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.ge8().a
w=u.a.w
v=new B.aOn(w,u.e,C.y,!0,x,t,t)
return A.zd(C.fW,A.cZ(C.bA,v,C.a2,!1,t,t,t,t,t,t,t,t,t,t,u.gbie(),u.gbih(),u.gbij(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.M(0,-0.005)),u.f,t,t,t,t,t,u.gbdK(),t)}}
B.aOn.prototype={
t(d){var x=this,w=A.Dp(x.w,new A.eN(x.c,x.d),null,x.r,!0)
return A.rs(w,x.e,null)}}
B.aHe.prototype={
nP(d){var x=this.a,w=new A.dD(new Float64Array(16))
if(w.ln(x)===0)A.af(A.fX(x,"other","Matrix cannot be inverted"))
x=new A.eF(new Float64Array(3))
x.hk(d.a,d.b,0)
x=w.n4(x).a
return new A.M(x[0],x[1])}}
B.ahM.prototype={
J(){return"_GestureType."+this.b}}
B.bu0.prototype={
J(){return"PanAxis."+this.b}}
B.aoZ.prototype={
bT(){this.cl()
this.cz()
this.fl()},
q(){var x=this,w=x.bz$
if(w!=null)w.a_(0,x.gfc())
x.bz$=null
x.a8()}}
B.aaE.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.aaE&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gF(d){var x=this
return A.ay(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(ON)","~(OO)","~(HL)","~(lQ)"])
B.chP.prototype={
$0(){},
$S:0};(function aliases(){var x=B.aoZ.prototype
x.aVY=x.q})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.ais.prototype,"gbih","bii",1)
x(v,"gbij","bik",2)
x(v,"gbie","bif",3)
x(v,"gbdK","bdL",4)
w(v,"gUL","bai",0)
w(v,"gUR","bbA",0)
w(v,"garD","bcO",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.Mu,A.K)
w(B.aoZ,A.a0)
w(B.ais,B.aoZ)
w(B.chP,A.bO)
w(B.aOn,A.F)
w(B.aHe,A.cM)
v(A.ff,[B.ahM,B.bu0])
w(B.aaE,A.P)
x(B.aoZ,A.h6)})()
A.bt(b.typeUniverse,JSON.parse('{"Mu":{"K":[],"e":[],"h":[]},"ais":{"a0":["Mu"]},"aOn":{"F":[],"e":[],"h":[]},"aHe":{"cM":["dD"],"b1":[]}}'))
var y={z:A.B("c_<a0<K>>"),B:A.B("Od"),l:A.B("CA"),g:A.B("an"),A:A.B("bp<M>"),f:A.B("bp<V>")};(function constants(){D.czr=new B.bu0(3,"free")
D.uQ=new B.ahM(0,"pan")
D.Br=new B.ahM(1,"scale")
D.cvI=new B.ahM(2,"rotate")})()};
(a=>{a["d3pAwlXfzTHXUUWCUt2kBbvCZPM="]=a.current})($__dart_deferred_initializers__);