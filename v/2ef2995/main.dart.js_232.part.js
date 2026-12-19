((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,D={mP:function mP(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x){var _=this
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
_.db=x},cJi:function cJi(){},
aVy(d){var x=d.e,w=d.f
if(w==null||w.l(0,x))return B.cP[A.eA(x)-1]+", "+A.ax(x)+" "+B.be[A.ap(x)-1]
return""+A.ax(x)+" "+B.be[A.ap(x)-1]+" \u2013 "+A.ax(w)+" "+B.be[A.ap(w)-1]},
d_G(d){var x
if(d.at)return C.bR2
x=d.ax
if(x!=null)return new A.W("DESDE",A.aL(x,!1))
return C.bQO},
dKK(d){var x
switch(d){case"concerto":x=E.hD
break
case"mercado":x=B.E7
break
case"feira":x=B.bU
break
case"festival":x=E.hD
break
case"desporto":x=B.vo
break
case"cultura":x=F.nQ
break
default:x=B.bU
break}return x},
a2Z:function a2Z(d,e,f,g){var _=this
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
D.mP.prototype={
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
D.a2Z.prototype={
t(d){var x,w=null,v=this.c,u=v.cy
if(u!=null){x=y.l
u=A.a([A.jv(u,w,B.bx,w,w,w,w)],x)
if(this.e&&v.db!=null)B.e.n(u,A.a([C.aqg,A.ca(8,A.h("Foto: "+A.p(v.db),1,B.a1,w,w,C.c6W,w,w),w,w,12,60,w,w)],x))
v=new A.by(B.aw,w,B.e0,B.x,u,w)}else v=A.B(B.J,A.b4(D.dKK(v.c),B.t,w,w,this.d),B.r,B.cn,w,w,w,w,w,w,w,w,w)
return v}}
var z=a.updateTypes(["D<t<mP>>(at)"])
D.cJi.prototype={
$1(d){return this.aFK(d)},
aFK(b0){var x=0,w=A.n(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$$1=A.j(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:a7=new A.ab(Date.now(),0,!1)
a8=""+A.aD(a7)+"-"+B.f.aP(B.j.k(A.ap(a7)),2,"0")+"-"+B.f.aP(B.j.k(A.ax(a7)),2,"0")
u=4
p=$.Q().b
p===$&&A.b()
x=7
return A.d(p.R("external_events").cu(0).V("published",!0).NW("ends_on.gte."+A.p(a8)+",and(ends_on.is.null,starts_on.gte."+A.p(a8)+")").tv(0,"starts_on").hg(60),$async$$1)
case 7:s=b2
r=A.a([],y.a)
for(p=J.bi(s,y.i),o=A.u(p),p=new A.aj(p,p.gA(p),o.i("aj<V.E>")),o=o.i("V.E");p.q();){n=p.d
q=n==null?o.a(n):n
n=q
m=J.a6(n)
l=A.a0(m.h(n,"id"))
k=A.a0(m.h(n,"title"))
j=A.x(m.h(n,"category"))
if(j==null)j="festa"
i=A.x(m.h(n,"description"))
h=A.d9(A.a0(m.h(n,"starts_on")))
g=m.h(n,"ends_on")==null?null:A.d9(A.a0(m.h(n,"ends_on")))
f=A.x(m.h(n,"time_label"))
e=A.x(m.h(n,"venue"))
d=A.x(m.h(n,"address"))
a0=A.a0(m.h(n,"city"))
a1=A.x(m.h(n,"district"))
a2=A.aF(m.h(n,"latitude"))
if(a2==null)a2=null
a3=A.aF(m.h(n,"longitude"))
if(a3==null)a3=null
a4=A.dT(m.h(n,"is_free"))
a5=A.aF(m.h(n,"price_from"))
if(a5==null)a5=null
J.bn(r,new D.mP(l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4!==!1,a5,A.x(m.h(n,"price_note")),A.x(m.h(n,"ticket_url")),A.x(m.h(n,"source_url")),A.x(m.h(n,"organizer")),A.x(m.h(n,"image_url")),A.x(m.h(n,"image_credit"))))}v=r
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
x(D.mP,A.L)
x(D.cJi,A.bv)
x(D.a2Z,A.H)})()
A.bq(b.typeUniverse,JSON.parse('{"a2Z":{"H":[],"e":[],"f":[]}}'))
var y={a:A.A("r<mP>"),l:A.A("r<e>"),e:A.A("t<mP>"),i:A.A("a4<c,@>")};(function constants(){var x=a.makeConstList
C.bCu=x([B.at,B.ang],A.A("r<Y>"))
C.aId=new A.k1(B.J,B.f9,B.dz,C.bCu,null,null)
C.afB=new A.O(null,null,null,null,null,C.aId,B.y)
C.aqg=new A.mL(C.afB,B.cz,null,null)
C.Wk=x([],y.a)
C.bQO=new A.W("ENTRADA","Paga")
C.bR2=new A.W("ENTRADA","Gr\xe1tis")
C.c6W=new A.P(!0,B.t,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dZ_","cUS",()=>A.ey(new D.cJi(),null,!1,null,null,y.e))})()};
(a=>{a["raDNxUZb1rPs2h1y/68YhjZaUxk="]=a.current})($__dart_deferred_initializers__);