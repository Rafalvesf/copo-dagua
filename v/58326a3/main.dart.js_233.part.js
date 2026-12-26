((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,D={mQ:function mQ(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x){var _=this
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
_.db=x},cJk:function cJk(){},
aVx(d){var x=d.e,w=d.f
if(w==null||w.l(0,x))return B.cG[A.es(x)-1]+", "+A.aw(x)+" "+B.bc[A.aq(x)-1]
return""+A.aw(x)+" "+B.bc[A.aq(x)-1]+" \u2013 "+A.aw(w)+" "+B.bc[A.aq(w)-1]},
d_H(d){var x
if(d.at)return C.bR8
x=d.ax
if(x!=null)return new A.W("DESDE",A.aL(x,!1))
return C.bQU},
dKN(d){var x
switch(d){case"concerto":x=E.hD
break
case"mercado":x=B.E6
break
case"feira":x=B.bU
break
case"festival":x=E.hD
break
case"desporto":x=B.vn
break
case"cultura":x=F.nS
break
default:x=B.bU
break}return x},
a3_:function a3_(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},C,E,F
J=c[1]
A=c[0]
B=c[2]
D=a.updateHolder(c[90],D)
C=c[286]
E=c[271]
F=c[273]
D.mQ.prototype={
ga87(){switch(this.c){case"concerto":var x="Concerto"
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
D.a3_.prototype={
t(d){var x,w=null,v=this.c,u=v.cy
if(u!=null){x=y.l
u=A.a([A.ju(u,w,B.bw,w,w,w,w)],x)
if(this.e&&v.db!=null)B.e.n(u,A.a([C.aqj,A.ca(8,A.h("Foto: "+A.p(v.db),1,B.a1,w,w,C.c72,w,w),w,w,12,60,w,w)],x))
v=new A.bC(B.av,w,B.e0,B.y,u,w)}else v=A.B(B.J,A.b5(D.dKN(v.c),B.t,w,w,this.d),B.r,B.cx,w,w,w,w,w,w,w,w,w)
return v}}
var z=a.updateTypes(["D<t<mQ>>(at)"])
D.cJk.prototype={
$1(d){return this.aFF(d)},
aFF(b0){var x=0,w=A.n(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$$1=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:a7=new A.aa(Date.now(),0,!1)
a8=""+A.aD(a7)+"-"+B.f.aO(B.j.k(A.aq(a7)),2,"0")+"-"+B.f.aO(B.j.k(A.aw(a7)),2,"0")
u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.R("external_events").ct(0).V("published",!0).NU("ends_on.gte."+A.p(a8)+",and(ends_on.is.null,starts_on.gte."+A.p(a8)+")").tw(0,"starts_on").hg(60),$async$$1)
case 7:s=b2
r=A.a([],y.a)
for(p=J.bj(s,y.i),o=A.u(p),p=new A.aj(p,p.gA(p),o.i("aj<V.E>")),o=o.i("V.E");p.q();){n=p.d
q=n==null?o.a(n):n
n=q
m=J.a6(n)
l=A.a_(m.h(n,"id"))
k=A.a_(m.h(n,"title"))
j=A.w(m.h(n,"category"))
if(j==null)j="festa"
i=A.w(m.h(n,"description"))
h=A.d9(A.a_(m.h(n,"starts_on")))
g=m.h(n,"ends_on")==null?null:A.d9(A.a_(m.h(n,"ends_on")))
f=A.w(m.h(n,"time_label"))
e=A.w(m.h(n,"venue"))
d=A.w(m.h(n,"address"))
a0=A.a_(m.h(n,"city"))
a1=A.w(m.h(n,"district"))
a2=A.aF(m.h(n,"latitude"))
if(a2==null)a2=null
a3=A.aF(m.h(n,"longitude"))
if(a3==null)a3=null
a4=A.dT(m.h(n,"is_free"))
a5=A.aF(m.h(n,"price_from"))
if(a5==null)a5=null
J.bo(r,new D.mQ(l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4!==!1,a5,A.w(m.h(n,"price_note")),A.w(m.h(n,"ticket_url")),A.w(m.h(n,"source_url")),A.w(m.h(n,"organizer")),A.w(m.h(n,"image_url")),A.w(m.h(n,"image_credit"))))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
v=C.Wk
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
x(D.mQ,A.L)
x(D.cJk,A.bw)
x(D.a3_,A.H)})()
A.br(b.typeUniverse,JSON.parse('{"a3_":{"H":[],"e":[],"f":[]}}'))
var y={a:A.A("r<mQ>"),l:A.A("r<e>"),e:A.A("t<mQ>"),i:A.A("a5<c,@>")};(function constants(){var x=a.makeConstList
C.bCx=x([B.as,B.ani],A.A("r<X>"))
C.aIh=new A.k2(B.J,B.fa,B.dA,C.bCx,null,null)
C.afD=new A.Q(null,null,null,null,null,C.aIh,B.z)
C.aqj=new A.mM(C.afD,B.cy,null,null)
C.Wk=x([],y.a)
C.bQU=new A.W("ENTRADA","Paga")
C.bR8=new A.W("ENTRADA","Gr\xe1tis")
C.c72=new A.O(!0,B.t,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dZ5","cUV",()=>A.ez(new D.cJk(),null,!1,null,null,y.e))})()};
(a=>{a["UbBDYxw9Wm7P7Ite/pqQN9Zn5Qc="]=a.current})($__dart_deferred_initializers__);