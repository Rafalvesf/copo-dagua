((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,F,D={mq:function mq(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x){var _=this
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
_.db=x},cCA:function cCA(){},
d7A(d){var x
if(d.at)return C.bQ6
x=d.ax
if(x!=null)return new A.Y("DESDE",A.aJ(x,!1))
return C.bPU},
dBc(d){var x
switch(d){case"concerto":x=E.h7
break
case"mercado":x=B.DK
break
case"feira":x=B.bO
break
case"festival":x=E.h7
break
case"desporto":x=B.vb
break
case"cultura":x=F.lF
break
default:x=B.bO
break}return x},
II:function II(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},C,E
J=c[1]
A=c[0]
B=c[2]
F=c[270]
D=a.updateHolder(c[92],D)
C=c[289]
E=c[269]
D.mq.prototype={
gatK(){switch(this.c){case"concerto":var x="Concerto"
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
D.II.prototype={
q(d){var x,w=null,v=this.c,u=v.cy
if(u!=null){x=y.l
u=A.a([A.iK(u,w,B.bo,w,w,w,w)],x)
if(this.e&&v.db!=null)B.e.p(u,A.a([C.apr,A.cc(8,A.f("Foto: "+A.p(v.db),1,B.Y,w,w,C.c5J,w,w),w,w,12,60,w,w)],x))
v=new A.bn(B.av,w,B.dI,B.y,u,w)}else v=A.x(B.H,A.aT(D.dBc(v.c),B.t,w,w,this.d),B.r,B.co,w,w,w,w,w,w,w,w,w)
return v}}
var z=a.updateTypes(["F<r<mq>>(ar)"])
D.cCA.prototype={
$1(d){return this.aD8(d)},
aD8(b0){var x=0,w=A.m(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$$1=A.i(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:a7=new A.aa(Date.now(),0,!1)
a8=""+A.ay(a7)+"-"+B.f.aJ(B.j.j(A.am(a7)),2,"0")+"-"+B.f.aJ(B.j.j(A.av(a7)),2,"0")
u=4
p=$.O().b
p===$&&A.b()
x=7
return A.d(p.S("external_events").co(0).W("published",!0).MT("ends_on.gte."+A.p(a8)+",and(ends_on.is.null,starts_on.gte."+A.p(a8)+")").rP(0,"starts_on").h6(60),$async$$1)
case 7:s=b2
r=A.a([],y.a)
for(p=J.bg(s,y.i),o=A.t(p),p=new A.ai(p,p.gA(p),o.i("ai<U.E>")),o=o.i("U.E");p.t();){n=p.d
q=n==null?o.a(n):n
n=q
m=J.a4(n)
l=A.Z(m.h(n,"id"))
k=A.Z(m.h(n,"title"))
j=A.w(m.h(n,"category"))
if(j==null)j="festa"
i=A.w(m.h(n,"description"))
h=A.d7(A.Z(m.h(n,"starts_on")))
g=m.h(n,"ends_on")==null?null:A.d7(A.Z(m.h(n,"ends_on")))
f=A.w(m.h(n,"time_label"))
e=A.w(m.h(n,"venue"))
d=A.w(m.h(n,"address"))
a0=A.Z(m.h(n,"city"))
a1=A.w(m.h(n,"district"))
a2=A.aD(m.h(n,"latitude"))
if(a2==null)a2=null
a3=A.aD(m.h(n,"longitude"))
if(a3==null)a3=null
a4=A.dK(m.h(n,"is_free"))
a5=A.aD(m.h(n,"price_from"))
if(a5==null)a5=null
J.bl(r,new D.mq(l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4!==!1,a5,A.w(m.h(n,"price_note")),A.w(m.h(n,"ticket_url")),A.w(m.h(n,"source_url")),A.w(m.h(n,"organizer")),A.w(m.h(n,"image_url")),A.w(m.h(n,"image_credit"))))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
a9=t.pop()
v=C.F5
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$$1,w)},
$S:z+0};(function inheritance(){var x=a.inherit
x(D.mq,A.L)
x(D.cCA,A.br)
x(D.II,A.D)})()
A.bz(b.typeUniverse,JSON.parse('{"II":{"D":[],"e":[]}}'))
var y={a:A.z("q<mq>"),l:A.z("q<e>"),e:A.z("r<mq>"),i:A.z("a5<c,@>")};(function constants(){var x=a.makeConstList
C.bBE=x([B.as,B.amp],A.z("q<V>"))
C.aHr=new A.ki(B.H,B.fp,B.dL,C.bBE,null,null)
C.aeP=new A.Q(null,null,null,null,null,C.aHr,B.z)
C.apr=new A.na(C.aeP,B.cA,null,null)
C.F5=x([],y.a)
C.bPU=new A.Y("ENTRADA","Paga")
C.bQ6=new A.Y("ENTRADA","Gr\xe1tis")
C.c5J=new A.N(!0,B.t,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dOC","cO4",()=>A.ep(new D.cCA(),null,!1,null,null,y.e))})()};
(a=>{a["vEeVAkK0zX3n8q8kIQ8r0QpSjkA="]=a.current})($__dart_deferred_initializers__);