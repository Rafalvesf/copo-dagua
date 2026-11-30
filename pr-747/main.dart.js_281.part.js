((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dz5(d){var x
switch(d){case"paid":x=D.v2
break
case"cancelled":x=D.aAO
break
default:x=D.NY
break}return x},
cZ3(d){var x,w,v,u,t,s,r,q=null,p=J.a4(d),o=y.k.a(p.h(d,"guest_offers")),n=A.Z(p.h(d,"id"))
A.w(p.h(d,"offer_id"))
x=p.h(d,"offer_title")
if(x==null)x=o==null?q:J.h(o,"title")
A.w(x)
if(x==null)x=""
w=p.h(d,"kind")
if(w==null)w=o==null?q:J.h(o,"kind")
w=A.w(w)==="transport"?C.q_:C.eh
v=A.w(p.h(d,"guest_name"))
u=A.w(p.h(d,"guest_avatar_url"))
t=A.aD(p.h(d,"quantity"))
t=t==null?q:C.l.G(t)
if(t==null)t=1
s=A.aD(p.h(d,"nights"))
s=s==null?q:C.l.G(s)
if(s==null)s=1
A.aD(p.h(d,"amount"))
r=B.dz5(A.w(p.h(d,"status")))
p=A.w(p.h(d,"created_at"))
p=A.cT(p==null?"":p)
p=p==null?q:p.dB()
return new B.ju(n,x,w,v,u,t,s,r,p==null?new A.aa(Date.now(),0,!1):p)},
a27:function a27(d,e){this.a=d
this.b=e},
ju:function ju(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.y=k
_.z=l},
cH8:function cH8(){},
ajT(){var x=A.a2(22),w=$.ax.c_(0.45)
return new A.Q(C.t,null,A.aQ(w,1),x,C.cC,null,C.z)},
ak6(d){return""+A.av(d)+" "+C.bd[A.am(d)-1]},
d8h(d){var x,w,v
if(d.b===C.eh&&d.r!=null){x=d.w
w=d.r
if(x==null){w.toString
x="A partir de "+B.ak6(w)}else{w.toString
x=B.ak6(w)+" a "+B.ak6(x)}return x}v=d.x
if(v==null)return null
return B.ak6(v)+", "+C.f.aJ(C.j.j(A.hR(v)),2,"0")+":"+C.f.aJ(C.j.j(A.hB(v)),2,"0")},
a8T:function a8T(d,e){this.c=d
this.a=e},
a82:function a82(d,e,f){this.c=d
this.d=e
this.a=f},
a3k:function a3k(d,e){this.c=d
this.a=e}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[74],B)
D=c[198]
B.a27.prototype={
J(){return"GuestReservationStatus."+this.b}}
B.ju.prototype={
gtq(){var x,w=this.d,v=this.r,u=""+v
if(w===C.eh){w=v===1?w.e:w.f
v=this.w
x=v===1?"noite":"noites"
x=u+" "+w+", "+v+" "+x
w=x}else{w=v===1?w.e:w.f
w=u+" "+w}return w}}
B.a8T.prototype={
q(d){return new A.kW(this.c,6,null,null,null)}}
B.a82.prototype={
q(d){var x=null,w=$.ax,v=this.d,u=v?w:w.c_(0.14),t=A.a2(999)
return A.x(x,A.f(this.c,x,x,x,x,A.aF(x,x,v?C.t:w,x,x,x,x,x,x,x,x,11,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.r,x,x,new A.Q(u,x,x,t,x,x,C.z),x,x,x,C.i2,x,x,x)}}
B.a3k.prototype={
q(d){var x=null,w=B.ajT()
return A.x(x,A.v(A.a([D.bZm,C.S,D.ccd,C.aB,A.f(this.c,x,x,x,x,C.bM,C.a3,x)],y.e),C.u,C.h,C.k),C.r,x,x,w,x,x,x,C.ck,x,x,x)}}
var z=a.updateTypes([])
B.cH8.prototype={
$1(d){return this.aEs(d)},
aEs(d){var x=0,w=A.m(y.b),v,u,t
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=A
t=J
x=3
return A.d(A.ajW(),$async$$1)
case 3:v=u.dk(t.h(f,"platform_commission_percentage"))
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$1,w)},
$S:178};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a27,A.fe)
x(B.ju,A.L)
x(B.cH8,A.br)
w(A.D,[B.a8T,B.a82,B.a3k])})()
A.bz(b.typeUniverse,JSON.parse('{"a8T":{"D":[],"e":[]},"a82":{"D":[],"e":[]},"a3k":{"D":[],"e":[]}}'))
var y={e:A.z("q<e>"),b:A.z("S"),k:A.z("a5<c,@>?")};(function constants(){var x=a.makeConstList
D.BC=new A.V(1,0.9647058823529412,0.8901960784313725,0.8745098039215686,C.C)
D.NY=new B.a27(0,"pendingPayment")
D.v2=new B.a27(1,"paid")
D.aAO=new B.a27(2,"cancelled")
D.F1=x([],A.z("q<ju>"))
D.bZm=new A.UL(C.nJ,-0.016,48,null)
D.ccd=new A.C("Em breve",null,C.fN,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dQm","cOp",()=>A.ep(new B.cH8(),null,!1,null,null,y.b))})()};
(a=>{a["ZCFDecvlRBETiYoq6CiwKpmZQ5Y="]=a.current})($__dart_deferred_initializers__);