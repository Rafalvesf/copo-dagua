((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,C={
cJa(d){return A.f.aP(A.k.k(B.aw(d)),2,"0")+"/"+A.f.aP(A.k.k(B.an(d)),2,"0")+"/"+B.aC(d)},
dUv(d){var x,w,v=A.k.aL(new B.aa(Date.now(),0,!1).cb(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.l.eS(v/30)+" meses"
x=A.l.eS(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
a8Y:function a8Y(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bvZ:function bvZ(d,e){this.a=d
this.b=e},
aO0:function aO0(d,e,f){this.c=d
this.d=e
this.a=f},
aPv:function aPv(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aPw:function aPw(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,G,H,I,F,E
B=c[0]
A=c[2]
C=a.updateHolder(c[182],C)
D=c[226]
G=c[423]
H=c[393]
I=c[392]
F=c[257]
E=c[439]
C.a8Y.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.dUv(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cJa(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.o(w)+" convidados")
v=A.e.Z(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gI(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(F.dH[B.an(w)-1]+" "+B.aC(w))
x=A.e.Z(x,", ")
v=x}else{x=C.cJa(i.f)
v=x}x=k.x
w=x?A.jS:A.bp
if(x)u=A.np
else{u=B.a5(22)
u=new B.R(A.t,j,B.aX(A.bd,1),u,j,j,A.z)}t=!h
s=t&&i.y!=null?new C.bvZ(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.cV(1,A.aZ,B.h(r,1,A.N,j,j,A.a3,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([I.a96,D.Pz],p))
s=B.a([B.X(B.aB(B.H(B.a([new B.cc(r,q,i.Q,!1,!0,j),A.af,B.X(B.w(B.a([B.H(o,A.u,A.h,A.j,0,j),B.h(v,j,j,j,j,A.J,j,j)],p),A.G,A.h,A.j),1)],p),A.u,A.h,A.j,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.ad,new C.aO0(i.d,x,j)],p))
s=B.a([B.H(s,A.u,A.h,A.j,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b2(n<=q?A.f4:A.eN,D.MQ,j,j,18))
if(h)A.e.n(r,B.a([A.ad,B.h(C.cJa(i.f),j,j,j,j,A.J,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bP.ck(0.12):A.ai
m=B.a5(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.ad,B.x(j,B.h(l,j,j,j,j,B.aM(j,j,q?A.bP:A.a_,j,j,j,j,j,j,j,j,10,j,j,A.F,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.q,j,j,new B.R(o,j,j,m,j,j,A.z),j,j,j,D.Oo,j,j,j)],p))}A.e.n(s,B.a([A.ae,B.H(r,A.u,A.h,A.j,0,j)],p))}r=i.e
if(r!=null&&A.f.B(r).length!==0){r=A.f.B(r)
q=x?A.i7:A.ay
A.e.n(s,B.a([A.ae,B.h(r,j,j,j,j,B.aM(j,j,x?A.y:A.c9,j,j,j,j,j,j,j,j,14,j,j,A.bn,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.B(r).length!==0){o=B.a([A.V],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aPw(t,m,A.f.B(r),l,j))
else o.push(new C.aPv(t,m,A.f.B(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.N3(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c4)
x=k.w
if(x!=null&&i.x==="published")h.push(B.aB(D.chC,x,j))
A.e.n(s,B.a([A.V,B.H(h,A.u,A.h,A.j,0,j)],p))}return B.x(j,B.w(s,A.G,A.h,A.j),A.q,j,j,u,j,j,j,w,j,j,j)}}
C.aO0.prototype={
t(d){var x=null,w=this.d,v=B.b2(A.f4,w?A.y:A.aou,x,x,13),u=B.aA(x,x,w?4:3)
return B.H(B.a([v,u,B.h(""+this.c+",0",x,x,x,x,B.aM(x,x,A.y,x,x,x,x,x,x,x,x,w?12:13,x,x,A.F,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.u,A.h,A.I,0,x)}}
C.aPv.prototype={
t(d){var x=this,w=null,v=B.x(w,w,A.q,w,w,new B.R(D.akB,w,w,B.a5(2),w,w,A.z),w,w,D.auf,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.cV(1,A.aZ,B.h(x.r?"A tua resposta":u,1,A.N,w,w,A.ia,w,w),w),A.be,B.b2(A.hW,$.aH,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.be,B.h(C.cJa(r),w,w,w,w,H.J8,w,w)],t))
return new B.ml(B.H(B.a([v,B.X(B.H(B.a([new B.cc(u,30,x.d,!1,!0,w),A.ad,B.X(B.x(w,B.w(B.a([B.H(s,A.u,A.h,A.j,0,w),A.kh,B.h(x.e,w,w,w,w,D.c9r,w,w)],t),A.G,A.h,A.j),A.q,w,w,D.ah_,w,w,w,D.asO,w,w,w),1)],t),A.G,A.h,A.j,0,w),1)],t),A.C,A.h,A.j,0,w),w)}}
C.aPw.prototype={
t(d){var x,w=this,v=null,u=B.a5(18),t=B.aX(A.bd,1),s=w.c,r=y.e
s=B.a([B.H(B.a([new B.cc(s,24,w.d,!1,!0,v),A.ad,new B.cV(1,A.aZ,B.h(s,1,A.N,v,v,A.dD,v,v),v),A.bYR,B.b2(A.hW,$.aH,"Verificado",v,16),A.ad,B.x(v,D.cd9,A.q,v,v,new B.R(A.dQ,v,v,B.a5(999),v,v,A.z),v,v,v,A.Dp,v,v,v)],r),A.u,A.h,A.j,0,v),A.aB,B.h(w.e,v,v,v,v,G.zB,A.i7,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.aB,B.h("Respondeu em "+F.dH[B.an(x)-1]+" "+B.aC(x),v,v,v,v,A.bF,v,v)],r))
return B.x(v,B.w(s,A.G,A.h,A.j),A.q,v,v,new B.R(A.t,v,t,u,v,v,A.z),v,v,v,A.fu,v,v,1/0)}}
var z=a.updateTypes([])
C.bvZ.prototype={
$0(){return B.af(this.a).ah("/u/"+B.o(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.F,[C.a8Y,C.aO0,C.aPv,C.aPw])
w(C.bvZ,B.bR)})()
B.bB(b.typeUniverse,JSON.parse('{"a8Y":{"F":[],"e":[],"f":[]},"aO0":{"F":[],"e":[],"f":[]},"aPv":{"F":[],"e":[],"f":[]},"aPw":{"F":[],"e":[],"f":[]}}'))
var y={h:B.B("r<c>"),e:B.B("r<e>"),a:B.B("O?")};(function constants(){D.afK=new B.cr(A.fB,E.lg,E.lg,E.lg)
D.ah_=new B.R(A.ai,null,null,D.afK,null,null,A.z)
D.akB=new B.a2(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.E)
D.MQ=new B.a2(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.E)
D.asO=new B.Y(12,9,12,10)
D.auf=new B.Y(21,0,12,18)
D.Oo=new B.Y(8,2,8,2)
D.Pz=new B.b0(A.f2,14,A.a_,null,null,null)
D.c9r=new B.P(!0,A.y,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cd9=new B.D("Parceiro",null,A.jw,null,null,null,null,null,null,null)
D.chC=new B.D("Denunciar",null,A.dD,null,null,null,null,null,null,null)})()};
(a=>{a["Rt76KuUFWLGVCMa/rzmwXmpOsUE="]=a.current})($__dart_deferred_initializers__);