((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
diF(d,e,f,g){return new B.Mw(d,e,f,g,null)},
bl7(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.ap(0,e)
w=f.ap(0,e)
return e.am(0,w.rN(A.ap(x.P_(w)/t,0,1)))},
dSk(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.ap(0,q),o=e.b,n=o.ap(0,q),m=e.d,l=m.ap(0,q),k=p.P_(n),j=n.P_(n),i=p.P_(l),h=l.P_(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bl7(d,q,o),B.bl7(d,o,x),B.bl7(d,x,m),B.bl7(d,m,q)]
v=A.dE()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bk()},
dZd(){var x=A.h5()
return new B.aHi(x,$.ae())},
dBg(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dCT(d,e){var x,w,v,u,t,s,r=new A.dD(new Float64Array(16))
r.cl(d)
r.ln(r)
x=e.a
w=e.b
v=new A.eG(new Float64Array(3))
v.hl(x,w,0)
v=r.n4(v)
u=e.c
t=new A.eG(new Float64Array(3))
t.hl(u,w,0)
t=r.n4(t)
w=e.d
s=new A.eG(new Float64Array(3))
s.hl(u,w,0)
s=r.n4(s)
u=new A.eG(new Float64Array(3))
u.hl(x,w,0)
u=r.n4(u)
x=new A.eG(new Float64Array(3))
x.cl(v)
w=new A.eG(new Float64Array(3))
w.cl(t)
v=new A.eG(new Float64Array(3))
v.cl(s)
t=new A.eG(new Float64Array(3))
t.cl(u)
return new B.aaH(x,w,v,t)},
dB3(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.T,w=0;w<4;++w){v=r[w]
u=B.dSk(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.M(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.M(x.a,t)}return B.dmc(x)},
dmc(d){return new A.M(A.j3(C.j.a7(d.a,9)),A.j3(C.j.a7(d.b,9)))},
e5_(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bC:C.aw},
Mw:function Mw(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
aiu:function aiu(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.e2$=f
_.bv$=g
_.c=_.a=null},
chV:function chV(){},
aOs:function aOs(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aHi:function aHi(d,e){var _=this
_.a=d
_.W$=0
_.a0$=e
_.aH$=_.ba$=0},
ahO:function ahO(d,e){this.a=d
this.b=e},
bu4:function bu4(d,e){this.a=d
this.b=e},
ap2:function ap2(){},
aaH:function aaH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[212],B)
D=c[509]
B.Mw.prototype={
P(){var x=null,w=y.z
return new B.aiu(new A.c_(x,w),new A.c_(x,w),x,x)}}
B.aiu.prototype={
gea(){var x=this.d
if(x===$){this.a.toString
x=B.dZd()
this.d=x}return x},
gSK(){var x,w=$.aD.ae$.x.h(0,this.e).gaK()
w.toString
x=y.g.a(w).gO(0)
return this.a.f.a_Y(new A.ag(0,0,0+x.a,0+x.b))},
gYe(){var x=$.aD.ae$.x.h(0,this.f).gaK()
x.toString
x=y.g.a(x).gO(0)
return new A.ag(0,0,0+x.a,0+x.b)},
F4(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.T)){x=new A.dD(new Float64Array(16))
x.cl(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dD(new Float64Array(16))
w.cl(a0)
w.eh(a1.a,a1.b,0,1)
v=B.dCT(w,d.gYe())
if(d.gSK().gaFC(0))return w
x=d.gSK()
u=d.ay
t=A.h5()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.eh(q/2,o/2,0,1)
t.rB(u)
t.eh(-q/2,-o/2,0,1)
u=new A.eG(new Float64Array(3))
u.hl(r,x,0)
u=t.n4(u)
q=new A.eG(new Float64Array(3))
q.hl(s,x,0)
q=t.n4(q)
x=new A.eG(new Float64Array(3))
x.hl(s,p,0)
x=t.n4(x)
s=new A.eG(new Float64Array(3))
s.hl(r,p,0)
s=t.n4(s)
r=new Float64Array(3)
new A.eG(r).cl(u)
u=new Float64Array(3)
new A.eG(u).cl(q)
q=new Float64Array(3)
new A.eG(q).cl(x)
x=new Float64Array(3)
new A.eG(x).cl(s)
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
x=new A.eG(new Float64Array(3))
x.hl(m,l,0)
u=new A.eG(new Float64Array(3))
u.hl(k,l,0)
s=new A.eG(new Float64Array(3))
s.hl(k,j,0)
r=new A.eG(new Float64Array(3))
r.hl(m,j,0)
q=new A.eG(new Float64Array(3))
q.cl(x)
x=new A.eG(new Float64Array(3))
x.cl(u)
u=new A.eG(new Float64Array(3))
u.cl(s)
s=new A.eG(new Float64Array(3))
s.cl(r)
i=new B.aaH(q,x,u,s)
h=B.dB3(i,v)
if(h.l(0,C.T))return w
x=w.a2M().a
u=x[0]
x=x[1]
g=a0.DH()
u-=h.a*g
x-=h.b*g
f=new A.dD(new Float64Array(16))
f.cl(a0)
s=new A.eG(new Float64Array(3))
s.hl(u,x,0)
f.aiP(s)
e=B.dB3(i,B.dCT(f,d.gYe()))
if(e.l(0,C.T))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dD(new Float64Array(16))
x.cl(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dD(new Float64Array(16))
s.cl(a0)
r=new A.eG(new Float64Array(3))
r.hl(u,x,0)
s.aiP(r)
return s},
a7H(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dD(new Float64Array(16))
x.cl(d)
return x}w=q.gea().a.DH()
x=q.gYe()
v=q.gSK()
u=q.gYe()
t=q.gSK()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ap(s,t.ax,t.at)/w
x=new A.dD(new Float64Array(16))
x.cl(d)
x.n9(r,r,r,1)
return x},
bfI(d,e,f){var x,w,v,u
if(e===0){x=new A.dD(new Float64Array(16))
x.cl(d)
return x}w=this.gea().nP(f)
x=new A.dD(new Float64Array(16))
x.cl(d)
v=w.a
u=w.b
x.eh(v,u,0,1)
x.rB(-e)
x.eh(-v,-u,0,1)
return x},
Ue(d){var x
A:{x=!0
if(D.cvQ===d){x=!1
break A}if(D.Bs===d){this.a.toString
break A}if(D.uQ===d||d==null){this.a.toString
break A}x=null}return x},
aq1(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.Bs
else return D.uQ},
bih(d){var x,w,v=this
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
v.at=v.gea().a.DH()
v.as=v.gea().nP(d.b)
v.ax=v.ay},
bij(d){var x,w,v,u,t,s,r=this,q=r.gea().a.DH(),p=r.x=d.c,o=r.gea().nP(p),n=r.ch
if(n===D.uQ)n=r.ch=r.aq1(d)
else if(n==null){n=r.aq1(d)
r.ch=n}if(!r.Ue(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gea().su(0,r.a7H(r.gea().a,n*d.d/q))
x=r.gea().nP(p)
n=r.gea()
w=r.gea().a
v=r.as
v.toString
n.su(0,r.F4(w,x.ap(0,v)))
u=r.gea().nP(p)
p=r.as
p.toString
if(!B.dmc(p).l(0,B.dmc(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gea().su(0,r.bfI(r.gea().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.e5_(n,o)}n=r.as
n.toString
s=o.ap(0,n)
r.gea().su(0,r.F4(r.gea().a,s))
r.as=r.gea().nP(p)
break}r.a.toString},
bie(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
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
return}w=l.gea().a.a2M().a
v=w[0]
w=w[1]
l.a.toString
u=A.awL(0.0000135,v,x.a,0,C.h5)
l.a.toString
t=A.awL(0.0000135,w,x.b,0,C.h5)
x=x.gep()
l.a.toString
s=B.dBg(x,0.0000135,10)
x=u.gHi()
r=t.gHi()
q=y.A
p=q.i("fk<bq.T>")
o=l.y
l.r=new A.bd(o,new A.fk(new A.j9(C.og),new A.bo(new A.M(v,w),new A.M(x,r),q),p),p.i("bd<bq.T>"))
o.e=A.ed(0,0,0,C.j.aq(s*1000),0,0)
o.aj(0,l.gUL())
l.y.cr(0)
break A}if(D.Bs===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gea().a.DH()
l.a.toString
m=A.awL(0.0026999999999999997,n,x/10,0,C.h5)
l.a.toString
s=B.dBg(w,0.0000135,0.1)
x=m.iM(0,s)
w=y.f
v=w.i("fk<bq.T>")
r=l.z
l.w=new A.bd(r,new A.fk(new A.j9(C.og),new A.bo(n,x,w),v),v.i("bd<bq.T>"))
r.e=A.ed(0,0,0,C.j.aq(s*1000),0,0)
r.aj(0,l.gUR())
l.z.cr(0)
break A}break A}},
bdI(d){var x,w,v,u,t,s,r,q=this,p=d.gf8(),o=d.gcp(d)
if(y.l.b(d)){x=d.gdT(d)===C.fI
if(x)q.a.toString
if(x){q.a.toString
x=o.am(0,d.goU())
w=d.goU()
v=A.Ob(d.ge6(d),null,w,x)
if(!q.Ue(D.uQ)){q.a.toString
return}u=q.gea().nP(p)
t=q.gea().nP(p.ap(0,v))
q.gea().su(0,q.F4(q.gea().a,t.ap(0,u)))
q.a.toString
return}if(d.goU().b===0)return
x=d.goU()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghS(d)
else return
q.a.toString
if(!q.Ue(D.Bs))return
u=q.gea().nP(p)
q.gea().su(0,q.a7H(q.gea().a,s))
r=q.gea().nP(p)
q.gea().su(0,q.F4(q.gea().a,r.ap(0,u)))
q.a.toString},
baf(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a_(0,r.gUL())
r.r=null
q=r.y
q.su(0,q.a)
return}q=r.gea().a.a2M().a
x=q[0]
q=q[1]
w=r.gea()
v=r.gea().a
u=r.gea()
t=r.r
s=t.b
t=t.a
w.su(0,r.F4(v,u.nP(s.aG(0,t.gu(t))).ap(0,r.gea().nP(new A.M(x,q)))))},
bbx(){var x,w,v,u,t,s=this,r=s.z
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
r=s.gea().a.DH()
x=s.gea()
v=s.x
v===$&&A.b()
u=x.nP(v)
s.gea().su(0,s.a7H(s.gea().a,w/r))
t=s.gea().nP(s.x)
s.gea().su(0,s.F4(s.gea().a,t.ap(0,u)))},
bcL(){this.m(new B.chV())},
ac(){var x=this,w=null
x.an()
x.y=A.ch(w,w,w,w,x)
x.z=A.ch(w,w,w,w,x)
x.gea().aj(0,x.garC())},
bl(d){this.bD(d)
this.a.toString
return},
q(){var x=this,w=x.y
w===$&&A.b()
w.q()
w=x.z
w===$&&A.b()
w.q()
x.gea().a_(0,x.garC())
x.a.toString
w=x.gea()
w.a0$=$.ae()
w.W$=0
x.aVY()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gea().a
w=u.a.w
v=new B.aOs(w,u.e,C.x,!0,x,t,t)
return A.zd(C.fX,A.cZ(C.bA,v,C.a3,!1,t,t,t,t,t,t,t,t,t,t,u.gbid(),u.gbif(),u.gbii(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.M(0,-0.005)),u.f,t,t,t,t,t,u.gbdH(),t)}}
B.aOs.prototype={
t(d){var x=this,w=A.Dq(x.w,new A.eN(x.c,x.d),null,x.r,!0)
return A.q9(w,x.e,null)}}
B.aHi.prototype={
nP(d){var x=this.a,w=new A.dD(new Float64Array(16))
if(w.ln(x)===0)A.af(A.fX(x,"other","Matrix cannot be inverted"))
x=new A.eG(new Float64Array(3))
x.hl(d.a,d.b,0)
x=w.n4(x).a
return new A.M(x[0],x[1])}}
B.ahO.prototype={
J(){return"_GestureType."+this.b}}
B.bu4.prototype={
J(){return"PanAxis."+this.b}}
B.ap2.prototype={
bR(){this.cb()
this.cw()
this.fd()},
q(){var x=this,w=x.bv$
if(w!=null)w.a_(0,x.gf3())
x.bv$=null
x.a8()}}
B.aaH.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.aaH&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gF(d){var x=this
return A.ay(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(OP)","~(OQ)","~(HM)","~(lR)"])
B.chV.prototype={
$0(){},
$S:0};(function aliases(){var x=B.ap2.prototype
x.aVY=x.q})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.aiu.prototype,"gbif","bih",1)
x(v,"gbii","bij",2)
x(v,"gbid","bie",3)
x(v,"gbdH","bdI",4)
w(v,"gUL","baf",0)
w(v,"gUR","bbx",0)
w(v,"garC","bcL",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.Mw,A.K)
w(B.ap2,A.a0)
w(B.aiu,B.ap2)
w(B.chV,A.bO)
w(B.aOs,A.F)
w(B.aHi,A.cM)
v(A.ff,[B.ahO,B.bu4])
w(B.aaH,A.P)
x(B.ap2,A.h1)})()
A.bu(b.typeUniverse,JSON.parse('{"Mw":{"K":[],"e":[],"h":[]},"aiu":{"a0":["Mw"]},"aOs":{"F":[],"e":[],"h":[]},"aHi":{"cM":["dD"],"b1":[]}}'))
var y={z:A.B("c_<a0<K>>"),B:A.B("Of"),l:A.B("CA"),g:A.B("an"),A:A.B("bo<M>"),f:A.B("bo<V>")};(function constants(){D.czz=new B.bu4(3,"free")
D.uQ=new B.ahO(0,"pan")
D.Bs=new B.ahO(1,"scale")
D.cvQ=new B.ahO(2,"rotate")})()};
(a=>{a["t+JvwRogR7vyof0MVRjoyg2ueE0="]=a.current})($__dart_deferred_initializers__);