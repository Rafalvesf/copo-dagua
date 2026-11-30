((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,F,C={
cxA(d){return A.f.aJ(A.j.j(B.av(d)),2,"0")+"/"+A.f.aJ(A.j.j(B.am(d)),2,"0")+"/"+B.ay(d)},
dEb(d){var x,w,v=A.j.aL(new B.aa(Date.now(),0,!1).cb(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.l.eL(v/30)+" meses"
x=A.l.eL(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
a6N:function a6N(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bqj:function bqj(d,e){this.a=d
this.b=e},
aJy:function aJy(d,e,f){this.c=d
this.d=e
this.a=f},
aL3:function aL3(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aL4:function aL4(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,G,H,I,K,E
B=c[0]
A=c[2]
F=c[263]
C=a.updateHolder(c[177],C)
D=c[236]
G=c[425]
H=c[455]
I=c[390]
K=c[196]
E=c[438]
C.a6N.prototype={
q(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.dEb(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cxA(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.p(w)+" convidados")
v=A.e.a2(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gM(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(F.fB[B.am(w)-1]+" "+B.ay(w))
x=A.e.a2(x,", ")
v=x}else{x=C.cxA(i.f)
v=x}x=k.x
w=x?A.i1:A.bu
if(x)u=A.mL
else{u=B.a2(22)
u=new B.Q(A.t,j,B.aQ(A.bb,1),u,j,j,A.z)}t=!h
s=t&&i.y!=null?new C.bqj(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.d3(1,A.b3,B.f(r,1,A.Y,j,j,A.a5,j,j),j)],p)
if(t&&i.y!=null)A.e.p(o,B.a([K.yv,D.Om],p))
s=B.a([B.a1(B.aK(B.I(B.a([new B.cg(r,q,i.Q,!1,!0,j),A.af,B.a1(B.v(B.a([B.I(o,A.u,A.h,A.k,0,j),B.f(v,j,j,j,j,A.L,j,j)],p),A.G,A.h,A.k),1)],p),A.u,A.h,A.k,0,j),s,j),1)],p)
if(t)A.e.p(s,B.a([A.ab,new C.aJy(i.d,x,j)],p))
s=B.a([B.I(s,A.u,A.h,A.k,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.aT(n<=q?A.eR:A.ex,D.LL,j,j,18))
if(h)A.e.p(r,B.a([A.ab,B.f(C.cxA(i.f),j,j,j,j,A.L,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bU.c_(0.12):A.an
m=B.a2(99)
l=q?"Denunciada":"Removida"
A.e.p(r,B.a([A.ab,B.x(j,B.f(l,j,j,j,j,B.aF(j,j,q?A.bU:A.X,j,j,j,j,j,j,j,j,10,j,j,A.F,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.r,j,j,new B.Q(o,j,j,m,j,j,A.z),j,j,j,D.Na,j,j,j)],p))}A.e.p(s,B.a([A.ac,B.I(r,A.u,A.h,A.k,0,j)],p))}r=i.e
if(r!=null&&A.f.B(r).length!==0){r=A.f.B(r)
q=x?A.hP:A.ax
A.e.p(s,B.a([A.ac,B.f(r,j,j,j,j,B.aF(j,j,x?A.x:A.co,j,j,j,j,j,j,j,j,14,j,j,A.bl,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.B(r).length!==0){o=B.a([A.S],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aL4(t,m,A.f.B(r),l,j))
else o.push(new C.aL3(t,m,A.f.B(r),l,h,j))
A.e.p(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.LG(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c3)
x=k.w
if(x!=null&&i.x==="published")h.push(B.aK(D.ce3,x,j))
A.e.p(s,B.a([A.S,B.I(h,A.u,A.h,A.k,0,j)],p))}return B.x(j,B.v(s,A.G,A.h,A.k),A.r,j,j,u,j,j,j,w,j,j,j)}}
C.aJy.prototype={
q(d){var x=null,w=this.d,v=B.aT(A.eR,w?A.x:H.an0,x,x,13),u=B.aE(x,x,w?4:3)
return B.I(B.a([v,u,B.f(""+this.c+",0",x,x,x,x,B.aF(x,x,A.x,x,x,x,x,x,x,x,x,w?12:13,x,x,A.F,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.u,A.h,A.J,0,x)}}
C.aL3.prototype={
q(d){var x=this,w=null,v=B.x(w,w,A.r,w,w,new B.Q(D.aj3,w,w,B.a2(2),w,w,A.z),w,w,D.asI,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.d3(1,A.b3,B.f(x.r?"A tua resposta":u,1,A.Y,w,w,A.jh,w,w),w),A.be,B.aT(A.hB,$.ax,w,w,14)],t),r=x.f
if(r!=null)A.e.p(s,B.a([A.be,B.f(C.cxA(r),w,w,w,w,I.HZ,w,w)],t))
return new B.rX(B.I(B.a([v,B.a1(B.I(B.a([new B.cg(u,30,x.d,!1,!0,w),A.ab,B.a1(B.x(w,B.v(B.a([B.I(s,A.u,A.h,A.k,0,w),A.j9,B.f(x.e,w,w,w,w,D.c6d,w,w)],t),A.G,A.h,A.k),A.r,w,w,D.af9,w,w,w,D.arj,w,w,w),1)],t),A.G,A.h,A.k,0,w),1)],t),A.E,A.h,A.k,0,w),w)}}
C.aL4.prototype={
q(d){var x,w=this,v=null,u=B.a2(18),t=B.aQ(A.bb,1),s=w.c,r=y.e
s=B.a([B.I(B.a([new B.cg(s,24,w.d,!1,!0,v),A.ab,new B.d3(1,A.b3,B.f(s,1,A.Y,v,v,A.ds,v,v),v),A.bW7,B.aT(A.hB,$.ax,"Verificado",v,16),A.ab,B.x(v,D.c9V,A.r,v,v,new B.Q(A.cZ,v,v,B.a2(999),v,v,A.z),v,v,v,A.CF,v,v,v)],r),A.u,A.h,A.k,0,v),A.aB,B.f(w.e,v,v,v,v,G.HX,A.hP,v)],r)
x=w.f
if(x!=null)A.e.p(s,B.a([A.aB,B.f("Respondeu em "+F.fB[B.am(x)-1]+" "+B.ay(x),v,v,v,v,A.bi,v,v)],r))
return B.x(v,B.v(s,A.G,A.h,A.k),A.r,v,v,new B.Q(A.t,v,t,u,v,v,A.z),v,v,v,A.eN,v,v,1/0)}}
var z=a.updateTypes([])
C.bqj.prototype={
$0(){return B.ab(this.a).ac("/u/"+B.p(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.D,[C.a6N,C.aJy,C.aL3,C.aL4])
w(C.bqj,B.bR)})()
B.bz(b.typeUniverse,JSON.parse('{"a6N":{"D":[],"e":[]},"aJy":{"D":[],"e":[]},"aL3":{"D":[],"e":[]},"aL4":{"D":[],"e":[]}}'))
var y={h:B.z("q<c>"),e:B.z("q<e>"),a:B.z("L?")};(function constants(){D.adR=new B.cE(A.fH,E.kI,E.kI,E.kI)
D.af9=new B.Q(A.an,null,null,D.adR,null,null,A.z)
D.aj3=new B.V(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.C)
D.LL=new B.V(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.C)
D.arj=new B.a_(12,9,12,10)
D.asI=new B.a_(21,0,12,18)
D.Na=new B.a_(8,2,8,2)
D.Om=new B.aY(A.fx,14,A.X,null,null,null)
D.c6d=new B.N(!0,A.x,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c9V=new B.C("Parceiro",null,A.jg,null,null,null,null,null,null,null)
D.ce3=new B.C("Denunciar",null,A.ds,null,null,null,null,null,null,null)})()};
(a=>{a["fVtoUJ8QZJjwyacg9zZ5vEAG+aw="]=a.current})($__dart_deferred_initializers__);