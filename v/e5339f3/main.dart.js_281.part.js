((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dJd(d){var x
switch(d){case"paid":x=D.vo
break
case"cancelled":x=D.aBL
break
default:x=D.OA
break}return x},
d5S(d){var x,w,v,u,t,s,r,q=null,p=J.a6(d),o=y.k.a(p.h(d,"guest_offers")),n=A.a_(p.h(d,"id"))
A.w(p.h(d,"offer_id"))
x=p.h(d,"offer_title")
if(x==null)x=o==null?q:J.i(o,"title")
A.w(x)
if(x==null)x=""
w=p.h(d,"kind")
if(w==null)w=o==null?q:J.i(o,"kind")
w=A.w(w)==="transport"?C.qh:C.em
v=A.w(p.h(d,"guest_name"))
u=A.w(p.h(d,"guest_avatar_url"))
t=A.aF(p.h(d,"quantity"))
t=t==null?q:C.k.F(t)
if(t==null)t=1
s=A.aF(p.h(d,"nights"))
s=s==null?q:C.k.F(s)
if(s==null)s=1
A.aF(p.h(d,"amount"))
r=B.dJd(A.w(p.h(d,"status")))
p=A.w(p.h(d,"created_at"))
p=A.cV(p==null?"":p)
p=p==null?q:p.dH()
return new B.jJ(n,x,w,v,u,t,s,r,p==null?new A.aa(Date.now(),0,!1):p)},
a3K:function a3K(d,e){this.a=d
this.b=e},
jJ:function jJ(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.y=k
_.z=l},
cOi:function cOi(){},
alK(){var x=A.a5(22),w=$.ay.c3(0.45)
return new A.R(C.t,null,A.aV(w,1),x,C.cH,null,C.z)},
alX(d){return""+A.aw(d)+" "+C.be[A.ap(d)-1]},
dgM(d){var x,w,v
if(d.b===C.em&&d.r!=null){x=d.w
w=d.r
if(x==null){w.toString
x="A partir de "+B.alX(w)}else{w.toString
x=B.alX(w)+" a "+B.alX(x)}return x}v=d.x
if(v==null)return null
return B.alX(v)+", "+C.f.aO(C.j.k(A.hZ(v)),2,"0")+":"+C.f.aO(C.j.k(A.hN(v)),2,"0")},
aaE:function aaE(d,e){this.c=d
this.a=e},
a9P:function a9P(d,e,f){this.c=d
this.d=e
this.a=f},
a4X:function a4X(d,e){this.c=d
this.a=e}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[74],B)
D=c[198]
B.a3K.prototype={
I(){return"GuestReservationStatus."+this.b}}
B.jJ.prototype={
gu8(){var x,w=this.d,v=this.r,u=""+v
if(w===C.em){w=v===1?w.e:w.f
v=this.w
x=v===1?"noite":"noites"
x=u+" "+w+", "+v+" "+x
w=x}else{w=v===1?w.e:w.f
w=u+" "+w}return w}}
B.aaE.prototype={
t(d){return new A.la(this.c,6,null,null,null)}}
B.a9P.prototype={
t(d){var x=null,w=$.ay,v=this.d,u=v?w:w.c3(0.14),t=A.a5(999)
return A.y(x,A.h(this.c,x,x,x,x,A.aH(x,x,v?C.t:w,x,x,x,x,x,x,x,x,11,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.r,x,x,new A.R(u,x,x,t,x,x,C.z),x,x,x,C.i9,x,x,x)}}
B.a4X.prototype={
t(d){var x=null,w=B.alK()
return A.y(x,A.x(A.a([D.c_r,C.S,D.cdi,C.aB,A.h(this.c,x,x,x,x,C.bO,C.a3,x)],y.e),C.u,C.h,C.l),C.r,x,x,w,x,x,x,C.cn,x,x,x)}}
var z=a.updateTypes([])
B.cOi.prototype={
$1(d){return this.aGZ(d)},
aGZ(d){var x=0,w=A.n(y.b),v,u,t
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A
t=J
x=3
return A.d(A.alN(),$async$$1)
case 3:v=u.ds(t.i(f,"platform_commission_percentage"))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:160};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a3K,A.fm)
x(B.jJ,A.M)
x(B.cOi,A.bv)
w(A.G,[B.aaE,B.a9P,B.a4X])})()
A.bD(b.typeUniverse,JSON.parse('{"aaE":{"G":[],"e":[],"f":[]},"a9P":{"G":[],"e":[],"f":[]},"a4X":{"G":[],"e":[],"f":[]}}'))
var y={e:A.B("r<e>"),b:A.B("T"),k:A.B("a4<c,@>?")};(function constants(){var x=a.makeConstList
D.BZ=new A.W(1,0.9647058823529412,0.8901960784313725,0.8745098039215686,C.C)
D.OA=new B.a3K(0,"pendingPayment")
D.vo=new B.a3K(1,"paid")
D.aBL=new B.a3K(2,"cancelled")
D.Fv=x([],A.B("r<jJ>"))
D.c_r=new A.Wn(C.nX,-0.016,48,null)
D.cdi=new A.F("Em breve",null,C.fT,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0r","cVG",()=>A.ez(new B.cOi(),null,!1,null,null,y.b))})()};
(a=>{a["iixEWmb8drdkRf393az3hGqlCGQ="]=a.current})($__dart_deferred_initializers__);