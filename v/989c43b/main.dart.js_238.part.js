((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,F,D={mR:function mR(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=q
_.ax=r
_.ay=s
_.ch=t
_.CW=u
_.cx=v
_.cy=w
_.db=x},cJu:function cJu(){},
aVA(d){var x=d.e,w=d.f
if(w==null||w.l(0,x))return B.cB[A.em(x)-1]+", "+A.aw(x)+" "+B.b6[A.aq(x)-1]
return""+A.aw(x)+" "+B.b6[A.aq(x)-1]+" \u2013 "+A.aw(w)+" "+B.b6[A.aq(w)-1]},
d_U(d){var x
if(d.at)return C.bQP
x=d.ax
if(x!=null)return new A.W("DESDE",A.aL(x,!1))
return C.bQC},
dL2(d){var x
switch(d){case"concerto":x=E.ha
break
case"mercado":x=B.E3
break
case"feira":x=B.bR
break
case"festival":x=E.ha
break
case"desporto":x=B.vt
break
case"cultura":x=F.lP
break
default:x=B.bR
break}return x},
a2Y:function a2Y(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},C,E
J=c[1]
A=c[0]
B=c[2]
F=c[269]
D=a.updateHolder(c[91],D)
C=c[288]
E=c[268]
D.mR.prototype={
gLZ(){switch(this.c){case"concerto":var x="Concerto"
break
case"mercado":x="Mercado"
break
case"feira":x="Feira"
break
case"festival":x="Festival"
break
case"festa":x="Festa"
break
case"desporto":x="Desporto"
break
case"cultura":x="Cultura"
break
default:x="Evento"
break}return x}}
D.a2Y.prototype={
t(d){var x,w=null,v=this.c,u=v.cy
if(u!=null){x=y.l
u=A.a([A.j0(u,w,B.bq,w,w,w,w)],x)
if(this.e&&v.db!=null)B.e.n(u,A.a([C.aqg,A.cb(8,A.h("Foto: "+A.p(v.db),1,B.a1,w,w,C.c6t,w,w),w,w,12,60,w,w)],x))
v=new A.bx(B.av,w,B.dZ,B.y,u,w)}else v=A.z(B.J,A.b_(D.dL2(v.c),B.t,w,w,this.d),B.r,B.cr,w,w,w,w,w,w,w,w,w)
return v}}
var z=a.updateTypes(["D<t<mR>>(at)"])
D.cJu.prototype={
$1(d){return this.aFG(d)},
aFG(b0){var x=0,w=A.n(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$$1=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:a7=new A.ab(Date.now(),0,!1)
a8=""+A.aC(a7)+"-"+B.f.aO(B.j.k(A.aq(a7)),2,"0")+"-"+B.f.aO(B.j.k(A.aw(a7)),2,"0")
u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.R("external_events").ct(0).V("published",!0).NV("ends_on.gte."+A.p(a8)+",and(ends_on.is.null,starts_on.gte."+A.p(a8)+")").tx(0,"starts_on").hh(60),$async$$1)
case 7:s=b2
r=A.a([],y.a)
for(p=J.bj(s,y.i),o=A.u(p),p=new A.aj(p,p.gA(p),o.i("aj<V.E>")),o=o.i("V.E");p.q();){n=p.d
q=n==null?o.a(n):n
n=q
m=J.a6(n)
l=A.Z(m.h(n,"id"))
k=A.Z(m.h(n,"title"))
j=A.w(m.h(n,"category"))
if(j==null)j="festa"
i=A.w(m.h(n,"description"))
h=A.d9(A.Z(m.h(n,"starts_on")))
g=m.h(n,"ends_on")==null?null:A.d9(A.Z(m.h(n,"ends_on")))
f=A.w(m.h(n,"time_label"))
e=A.w(m.h(n,"venue"))
d=A.w(m.h(n,"address"))
a0=A.Z(m.h(n,"city"))
a1=A.w(m.h(n,"district"))
a2=A.aF(m.h(n,"latitude"))
if(a2==null)a2=null
a3=A.aF(m.h(n,"longitude"))
if(a3==null)a3=null
a4=A.dU(m.h(n,"is_free"))
a5=A.aF(m.h(n,"price_from"))
if(a5==null)a5=null
J.bo(r,new D.mR(l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4!==!1,a5,A.w(m.h(n,"price_note")),A.w(m.h(n,"ticket_url")),A.w(m.h(n,"source_url")),A.w(m.h(n,"organizer")),A.w(m.h(n,"image_url")),A.w(m.h(n,"image_credit"))))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
v=C.Ft
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$1,w)},
$S:z+0};(function inheritance(){var x=a.inherit
x(D.mR,A.M)
x(D.cJu,A.bt)
x(D.a2Y,A.G)})()
A.bD(b.typeUniverse,JSON.parse('{"a2Y":{"G":[],"e":[],"f":[]}}'))
var y={a:A.B("r<mR>"),l:A.B("r<e>"),e:A.B("t<mR>"),i:A.B("a4<c,@>")};(function constants(){var x=a.makeConstList
C.bCg=x([B.as,B.ang],A.B("r<X>"))
C.aI7=new A.kx(B.J,B.fv,B.dP,C.bCg,null,null)
C.afC=new A.Q(null,null,null,null,null,C.aI7,B.z)
C.aqg=new A.nE(C.afC,B.cG,null,null)
C.Ft=x([],y.a)
C.bQC=new A.W("ENTRADA","Paga")
C.bQP=new A.W("ENTRADA","Gr\xe1tis")
C.c6t=new A.O(!0,B.t,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dZl","cV5",()=>A.ez(new D.cJu(),null,!1,null,null,y.e))})()};
(a=>{a["uJ1P9Lox5IfRpc/dBtWlMkn+vNw="]=a.current})($__dart_deferred_initializers__);