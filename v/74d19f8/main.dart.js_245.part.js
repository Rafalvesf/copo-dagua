((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,F,D={mQ:function mQ(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x){var _=this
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
_.db=x},cJB:function cJB(){},
dg_(d){var x
if(d.at)return C.bRj
x=d.ax
if(x!=null)return new A.Y("DESDE",A.aL(x,!1))
return C.bR6},
dLg(d){var x
switch(d){case"concerto":x=E.he
break
case"mercado":x=B.Eb
break
case"feira":x=B.bQ
break
case"festival":x=E.he
break
case"desporto":x=B.vx
break
case"cultura":x=F.lR
break
default:x=B.bQ
break}return x},
JF:function JF(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},C,E
J=c[1]
A=c[0]
B=c[2]
F=c[272]
D=a.updateHolder(c[92],D)
C=c[293]
E=c[271]
D.mQ.prototype={
gaw3(){switch(this.c){case"concerto":var x="Concerto"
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
D.JF.prototype={
t(d){var x,w=null,v=this.c,u=v.cy
if(u!=null){x=y.l
u=A.a([A.j0(u,w,B.bs,w,w,w,w)],x)
if(this.e&&v.db!=null)B.e.n(u,A.a([C.aqp,A.cf(8,A.h("Foto: "+A.p(v.db),1,B.Y,w,w,C.c6Y,w,w),w,w,12,60,w,w)],x))
v=new A.br(B.aw,w,B.dP,B.x,u,w)}else v=A.z(B.H,A.aZ(D.dLg(v.c),B.t,w,w,this.d),B.r,B.cE,w,w,w,w,w,w,w,w,w)
return v}}
var z=a.updateTypes(["D<t<mQ>>(at)"])
D.cJB.prototype={
$1(d){return this.aFF(d)},
aFF(b0){var x=0,w=A.n(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$$1=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:a7=new A.aa(Date.now(),0,!1)
a8=""+A.az(a7)+"-"+B.f.aO(B.j.k(A.ao(a7)),2,"0")+"-"+B.f.aO(B.j.k(A.aw(a7)),2,"0")
u=4
p=$.P().b
p===$&&A.b()
x=7
return A.d(p.R("external_events").ct(0).V("published",!0).NW("ends_on.gte."+A.p(a8)+",and(ends_on.is.null,starts_on.gte."+A.p(a8)+")").tx(0,"starts_on").hh(60),$async$$1)
case 7:s=b2
r=A.a([],y.a)
for(p=J.bi(s,y.i),o=A.u(p),p=new A.ah(p,p.gA(p),o.i("ah<U.E>")),o=o.i("U.E");p.q();){n=p.d
q=n==null?o.a(n):n
n=q
m=J.a6(n)
l=A.a_(m.h(n,"id"))
k=A.a_(m.h(n,"title"))
j=A.x(m.h(n,"category"))
if(j==null)j="festa"
i=A.x(m.h(n,"description"))
h=A.d9(A.a_(m.h(n,"starts_on")))
g=m.h(n,"ends_on")==null?null:A.d9(A.a_(m.h(n,"ends_on")))
f=A.x(m.h(n,"time_label"))
e=A.x(m.h(n,"venue"))
d=A.x(m.h(n,"address"))
a0=A.a_(m.h(n,"city"))
a1=A.x(m.h(n,"district"))
a2=A.aF(m.h(n,"latitude"))
if(a2==null)a2=null
a3=A.aF(m.h(n,"longitude"))
if(a3==null)a3=null
a4=A.dT(m.h(n,"is_free"))
a5=A.aF(m.h(n,"price_from"))
if(a5==null)a5=null
J.bo(r,new D.mQ(l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4!==!1,a5,A.x(m.h(n,"price_note")),A.x(m.h(n,"ticket_url")),A.x(m.h(n,"source_url")),A.x(m.h(n,"organizer")),A.x(m.h(n,"image_url")),A.x(m.h(n,"image_credit"))))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
v=C.Fy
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
x(D.mQ,A.M)
x(D.cJB,A.bv)
x(D.JF,A.G)})()
A.bC(b.typeUniverse,JSON.parse('{"JF":{"G":[],"e":[],"f":[]}}'))
var y={a:A.B("r<mQ>"),l:A.B("r<e>"),e:A.B("t<mQ>"),i:A.B("a4<c,@>")};(function constants(){var x=a.makeConstList
C.bCJ=x([B.as,B.anm],A.B("r<W>"))
C.aIu=new A.kx(B.H,B.fw,B.dS,C.bCJ,null,null)
C.afH=new A.R(null,null,null,null,null,C.aIu,B.z)
C.aqp=new A.nB(C.afH,B.cF,null,null)
C.Fy=x([],y.a)
C.bR6=new A.Y("ENTRADA","Paga")
C.bRj=new A.Y("ENTRADA","Gr\xe1tis")
C.c6Y=new A.O(!0,B.t,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dZB","cVg",()=>A.ez(new D.cJB(),null,!1,null,null,y.e))})()};
(a=>{a["BxjqE0Em+1nJHGTIlsPJE4ZSkBU="]=a.current})($__dart_deferred_initializers__);