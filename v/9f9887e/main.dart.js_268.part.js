((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dID(d){var x
switch(d){case"paid":x=D.vd
break
case"cancelled":x=D.aBC
break
default:x=D.OB
break}return x},
d5q(d){var x,w,v,u,t,s,r,q=null,p=J.a6(d),o=y.k.a(p.h(d,"guest_offers")),n=A.a0(p.h(d,"id"))
A.w(p.h(d,"offer_id"))
x=p.h(d,"offer_title")
if(x==null)x=o==null?q:J.i(o,"title")
A.w(x)
if(x==null)x=""
w=p.h(d,"kind")
if(w==null)w=o==null?q:J.i(o,"kind")
w=A.w(w)==="transport"?C.q9:C.el
v=A.w(p.h(d,"guest_name"))
u=A.w(p.h(d,"guest_avatar_url"))
t=A.aF(p.h(d,"quantity"))
t=t==null?q:C.k.F(t)
if(t==null)t=1
s=A.aF(p.h(d,"nights"))
s=s==null?q:C.k.F(s)
if(s==null)s=1
A.aF(p.h(d,"amount"))
r=B.dID(A.w(p.h(d,"status")))
p=A.w(p.h(d,"created_at"))
p=A.cZ(p==null?"":p)
p=p==null?q:p.dH()
return new B.jK(n,x,w,v,u,t,s,r,p==null?new A.aa(Date.now(),0,!1):p)},
a3H:function a3H(d,e){this.a=d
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
cNS:function cNS(){},
alG(){var x=A.X(22),w=$.ay.c3(0.45)
return new A.O(C.t,null,A.bE(w,1),x,C.bu,null,C.z)},
alT(d){return""+A.aw(d)+" "+C.bc[A.aq(d)-1]},
dgd(d){var x,w,v
if(d.b===C.el&&d.r!=null){x=d.w
w=d.r
if(x==null){w.toString
x="A partir de "+B.alT(w)}else{w.toString
x=B.alT(w)+" a "+B.alT(x)}return x}v=d.x
if(v==null)return null
return B.alT(v)+" \xb7 "+C.f.aO(C.j.k(A.hZ(v)),2,"0")+":"+C.f.aO(C.j.k(A.hN(v)),2,"0")},
aaz:function aaz(d,e){this.c=d
this.a=e},
a9K:function a9K(d,e,f){this.c=d
this.d=e
this.a=f},
a4W:function a4W(d,e){this.c=d
this.a=e}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[74],B)
D=c[198]
B.a3H.prototype={
I(){return"GuestReservationStatus."+this.b}}
B.jK.prototype={
gu7(){var x,w=this.d,v=this.r,u=""+v
if(w===C.el){w=v===1?w.e:w.f
v=this.w
x=v===1?"noite":"noites"
x=u+" "+w+" \xb7 "+v+" "+x
w=x}else{w=v===1?w.e:w.f
w=u+" "+w}return w}}
B.aaz.prototype={
t(d){return new A.lb(this.c,6,null,null,null)}}
B.a9K.prototype={
t(d){var x=null,w=$.ay,v=this.d,u=v?w:w.c3(0.14),t=A.X(999)
return A.B(x,A.h(this.c,x,x,x,x,A.aH(x,x,v?C.t:w,x,x,x,x,x,x,x,x,11,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.r,x,x,new A.O(u,x,x,t,x,x,C.z),x,x,x,C.i4,x,x,x)}}
B.a4W.prototype={
t(d){var x=null,w=B.alG()
return A.B(x,A.x(A.a([D.c_B,C.T,D.cdu,C.aC,A.h(this.c,x,x,x,x,C.bP,C.a3,x)],y.e),C.u,C.h,C.l),C.r,x,x,w,x,x,x,C.ck,x,x,x)}}
var z=a.updateTypes([])
B.cNS.prototype={
$1(d){return this.aGX(d)},
aGX(d){var x=0,w=A.n(y.b),v,u,t
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A
t=J
x=3
return A.d(A.alJ(),$async$$1)
case 3:v=u.dt(t.i(f,"platform_commission_percentage"))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:184};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a3H,A.fj)
x(B.jK,A.L)
x(B.cNS,A.bv)
w(A.H,[B.aaz,B.a9K,B.a4W])})()
A.bq(b.typeUniverse,JSON.parse('{"aaz":{"H":[],"e":[],"f":[]},"a9K":{"H":[],"e":[],"f":[]},"a4W":{"H":[],"e":[],"f":[]}}'))
var y={e:A.A("r<e>"),b:A.A("T"),k:A.A("a4<c,@>?")};(function constants(){var x=a.makeConstList
D.BY=new A.Y(1,0.9647058823529412,0.8901960784313725,0.8745098039215686,C.C)
D.OB=new B.a3H(0,"pendingPayment")
D.vd=new B.a3H(1,"paid")
D.aBC=new B.a3H(2,"cancelled")
D.Fr=x([],A.A("r<jK>"))
D.c_B=new A.Wi(C.nU,-0.016,48,null)
D.cdu=new A.F("Em breve",null,C.fR,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_M","cVd",()=>A.ez(new B.cNS(),null,!1,null,null,y.b))})()};
(a=>{a["VLa4FpOUqi8PeV5EPnkDlZC2MKI="]=a.current})($__dart_deferred_initializers__);