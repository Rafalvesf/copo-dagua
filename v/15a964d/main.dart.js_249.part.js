((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dIG(d){var x
switch(d){case"paid":x=D.vj
break
case"cancelled":x=D.aBD
break
default:x=D.OD
break}return x},
d5r(d){var x,w,v,u,t,s,r,q=null,p=J.a6(d),o=y.k.a(p.h(d,"guest_offers")),n=A.Z(p.h(d,"id"))
A.w(p.h(d,"offer_id"))
x=p.h(d,"offer_title")
if(x==null)x=o==null?q:J.i(o,"title")
A.w(x)
if(x==null)x=""
w=p.h(d,"kind")
if(w==null)w=o==null?q:J.i(o,"kind")
w=A.w(w)==="transport"?C.qd:C.em
v=A.w(p.h(d,"guest_name"))
u=A.w(p.h(d,"guest_avatar_url"))
t=A.aF(p.h(d,"quantity"))
t=t==null?q:C.k.G(t)
if(t==null)t=1
s=A.aF(p.h(d,"nights"))
s=s==null?q:C.k.G(s)
if(s==null)s=1
A.aF(p.h(d,"amount"))
r=B.dIG(A.w(p.h(d,"status")))
p=A.w(p.h(d,"created_at"))
p=A.cV(p==null?"":p)
p=p==null?q:p.dI()
return new B.jK(n,x,w,v,u,t,s,r,p==null?new A.aa(Date.now(),0,!1):p)},
a3G:function a3G(d,e){this.a=d
this.b=e},
jK:function jK(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.y=k
_.z=l},
cNQ:function cNQ(){},
alD(){var x=A.a3(22),w=$.ax.c3(0.45)
return new A.Q(C.t,null,A.aW(w,1),x,C.cI,null,C.z)},
alQ(d){return""+A.aw(d)+" "+C.bc[A.aq(d)-1]},
dgg(d){var x,w,v
if(d.b===C.em&&d.r!=null){x=d.w
w=d.r
if(x==null){w.toString
x="A partir de "+B.alQ(w)}else{w.toString
x=B.alQ(w)+" a "+B.alQ(x)}return x}v=d.x
if(v==null)return null
return B.alQ(v)+", "+C.f.aO(C.j.k(A.hZ(v)),2,"0")+":"+C.f.aO(C.j.k(A.hN(v)),2,"0")},
aaz:function aaz(d,e){this.c=d
this.a=e},
a9K:function a9K(d,e,f){this.c=d
this.d=e
this.a=f},
a4U:function a4U(d,e){this.c=d
this.a=e}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[74],B)
D=c[190]
B.a3G.prototype={
I(){return"GuestReservationStatus."+this.b}}
B.jK.prototype={
gu8(){var x,w=this.d,v=this.r,u=""+v
if(w===C.em){w=v===1?w.e:w.f
v=this.w
x=v===1?"noite":"noites"
x=u+" "+w+", "+v+" "+x
w=x}else{w=v===1?w.e:w.f
w=u+" "+w}return w}}
B.aaz.prototype={
t(d){return new A.lb(this.c,6,null,null,null)}}
B.a9K.prototype={
t(d){var x=null,w=$.ax,v=this.d,u=v?w:w.c3(0.14),t=A.a3(999)
return A.A(x,A.h(this.c,x,x,x,x,A.aH(x,x,v?C.t:w,x,x,x,x,x,x,x,x,11,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.r,x,x,new A.Q(u,x,x,t,x,x,C.z),x,x,x,C.i8,x,x,x)}}
B.a4U.prototype={
t(d){var x=null,w=B.alD()
return A.A(x,A.x(A.a([D.c_8,C.S,D.cd0,C.aC,A.h(this.c,x,x,x,x,C.bP,C.a3,x)],y.e),C.u,C.h,C.l),C.r,x,x,w,x,x,x,C.cn,x,x,x)}}
var z=a.updateTypes([])
B.cNQ.prototype={
$1(d){return this.aGW(d)},
aGW(d){var x=0,w=A.n(y.b),v,u,t
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A
t=J
x=3
return A.d(A.alG(),$async$$1)
case 3:v=u.dr(t.i(f,"platform_commission_percentage"))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:180};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a3G,A.fi)
x(B.jK,A.M)
x(B.cNQ,A.bC)
w(A.H,[B.aaz,B.a9K,B.a4U])})()
A.bE(b.typeUniverse,JSON.parse('{"aaz":{"H":[],"e":[],"f":[]},"a9K":{"H":[],"e":[],"f":[]},"a4U":{"H":[],"e":[],"f":[]}}'))
var y={e:A.C("r<e>"),b:A.C("T"),k:A.C("a5<c,@>?")};(function constants(){var x=a.makeConstList
D.BT=new A.W(1,0.9647058823529412,0.8901960784313725,0.8745098039215686,C.C)
D.OD=new B.a3G(0,"pendingPayment")
D.vj=new B.a3G(1,"paid")
D.aBD=new B.a3G(2,"cancelled")
D.Fq=x([],A.C("r<jK>"))
D.c_8=new A.Wf(C.nQ,-0.016,48,null)
D.cd0=new A.F("Em breve",null,C.fS,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_Q","cVd",()=>A.ey(new B.cNQ(),null,!1,null,null,y.b))})()};
(a=>{a["9mxUSTr3VfgWhSKyrfceG+UStGs="]=a.current})($__dart_deferred_initializers__);