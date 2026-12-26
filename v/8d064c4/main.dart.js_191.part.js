((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,C={
cKf(d){return A.f.aP(A.k.k(B.aw(d)),2,"0")+"/"+A.f.aP(A.k.k(B.aj(d)),2,"0")+"/"+B.aA(d)},
dVY(d){var x,w,v=A.k.aO(new B.aa(Date.now(),0,!1).ce(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.l.eT(v/30)+" meses"
x=A.l.eT(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
a9j:function a9j(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bwt:function bwt(d,e){this.a=d
this.b=e},
aOu:function aOu(d,e,f){this.c=d
this.d=e
this.a=f},
aQ1:function aQ1(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aQ2:function aQ2(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,F,G,H,E
B=c[0]
A=c[2]
C=a.updateHolder(c[181],C)
D=c[224]
F=c[417]
G=c[378]
H=c[387]
E=c[434]
C.a9j.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.dVY(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cKf(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.p(w)+" convidados")
v=A.e.Z(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gI(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(A.d7[B.aj(w)-1]+" "+B.aA(w))
x=A.e.Z(x,", ")
v=x}else{x=C.cKf(i.f)
v=x}x=k.x
w=x?A.jV:A.bo
if(x)u=A.q_
else{u=B.a2(22)
u=new B.R(A.u,j,B.aX(A.bf,1),u,j,j,A.z)}t=!h
s=t&&i.y!=null?new C.bwt(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.cX(1,A.b0,B.f(r,1,A.N,j,j,A.a0,j,j),j)],p)
if(t&&i.y!=null)A.e.m(o,B.a([H.a9m,D.PL],p))
s=B.a([B.V(B.az(B.F(B.a([new B.cf(r,q,i.Q,!1,!0,j),A.af,B.V(B.w(B.a([B.F(o,A.t,A.h,A.j,0,j),B.f(v,j,j,j,j,A.J,j,j)],p),A.G,A.h,A.j),1)],p),A.t,A.h,A.j,0,j),s,j),1)],p)
if(t)A.e.m(s,B.a([A.a9,new C.aOu(i.d,x,j)],p))
s=B.a([B.F(s,A.t,A.h,A.j,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b2(n<=q?A.eB:A.eV,D.N1,j,j,18))
if(h)A.e.m(r,B.a([A.a9,B.f(C.cKf(i.f),j,j,j,j,A.J,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bP.ck(0.12):A.ah
m=B.a2(99)
l=q?"Denunciada":"Removida"
A.e.m(r,B.a([A.a9,B.x(j,B.f(l,j,j,j,j,B.aJ(j,j,q?A.bP:A.Z,j,j,j,j,j,j,j,j,10,j,j,A.D,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.p,j,j,new B.R(o,j,j,m,j,j,A.z),j,j,j,D.OA,j,j,j)],p))}A.e.m(s,B.a([A.ac,B.F(r,A.t,A.h,A.j,0,j)],p))}r=i.e
if(r!=null&&A.f.B(r).length!==0){r=A.f.B(r)
q=x?A.ic:A.az
A.e.m(s,B.a([A.ac,B.f(r,j,j,j,j,B.aJ(j,j,x?A.y:A.c9,j,j,j,j,j,j,j,j,14,j,j,A.bn,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.B(r).length!==0){o=B.a([A.T],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aQ2(t,m,A.f.B(r),l,j))
else o.push(new C.aQ1(t,m,A.f.B(r),l,h,j))
A.e.m(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.Ne(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c3)
x=k.w
if(x!=null&&i.x==="published")h.push(B.az(D.ciz,x,j))
A.e.m(s,B.a([A.T,B.F(h,A.t,A.h,A.j,0,j)],p))}return B.x(j,B.w(s,A.G,A.h,A.j),A.p,j,j,u,j,j,j,w,j,j,j)}}
C.aOu.prototype={
t(d){var x=null,w=this.d,v=B.b2(A.eB,w?A.y:A.aoG,x,x,13),u=B.aB(x,x,w?4:3)
return B.F(B.a([v,u,B.f(""+this.c+",0",x,x,x,x,B.aJ(x,x,A.y,x,x,x,x,x,x,x,x,w?12:13,x,x,A.D,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.t,A.h,A.I,0,x)}}
C.aQ1.prototype={
t(d){var x=this,w=null,v=B.x(w,w,A.p,w,w,new B.R(D.akR,w,w,B.a2(2),w,w,A.z),w,w,D.aur,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.cX(1,A.b0,B.f(x.r?"A tua resposta":u,1,A.N,w,w,A.ig,w,w),w),A.b9,B.b2(A.hZ,$.aI,w,w,14)],t),r=x.f
if(r!=null)A.e.m(s,B.a([A.b9,B.f(C.cKf(r),w,w,w,w,G.zO,w,w)],t))
return new B.lX(B.F(B.a([v,B.V(B.F(B.a([new B.cf(u,30,x.d,!1,!0,w),A.a9,B.V(B.x(w,B.w(B.a([B.F(s,A.t,A.h,A.j,0,w),A.kk,B.f(x.e,w,w,w,w,D.caa,w,w)],t),A.G,A.h,A.j),A.p,w,w,D.ahc,w,w,w,D.at0,w,w,w),1)],t),A.G,A.h,A.j,0,w),1)],t),A.C,A.h,A.j,0,w),w)}}
C.aQ2.prototype={
t(d){var x,w=this,v=null,u=B.a2(18),t=B.aX(A.bf,1),s=w.c,r=y.e
s=B.a([B.F(B.a([new B.cf(s,24,w.d,!1,!0,v),A.a9,new B.cX(1,A.b0,B.f(s,1,A.N,v,v,A.dC,v,v),v),A.bZq,B.b2(A.hZ,$.aI,"Verificado",v,16),A.a9,B.x(v,D.ce4,A.p,v,v,new B.R(A.dR,v,v,B.a2(999),v,v,A.z),v,v,v,A.Dx,v,v,v)],r),A.t,A.h,A.j,0,v),A.ax,B.f(w.e,v,v,v,v,F.zN,A.ic,v)],r)
x=w.f
if(x!=null)A.e.m(s,B.a([A.ax,B.f("Respondeu em "+A.d7[B.aj(x)-1]+" "+B.aA(x),v,v,v,v,A.by,v,v)],r))
return B.x(v,B.w(s,A.G,A.h,A.j),A.p,v,v,new B.R(A.u,v,t,u,v,v,A.z),v,v,v,A.ft,v,v,1/0)}}
var z=a.updateTypes([])
C.bwt.prototype={
$0(){return B.af(this.a).ai("/u/"+B.p(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.G,[C.a9j,C.aOu,C.aQ1,C.aQ2])
w(C.bwt,B.bQ)})()
B.bD(b.typeUniverse,JSON.parse('{"a9j":{"G":[],"e":[],"h":[]},"aOu":{"G":[],"e":[],"h":[]},"aQ1":{"G":[],"e":[],"h":[]},"aQ2":{"G":[],"e":[],"h":[]}}'))
var y={h:B.D("r<c>"),e:B.D("r<e>"),a:B.D("O?")};(function constants(){D.afX=new B.cq(A.fA,E.lm,E.lm,E.lm)
D.ahc=new B.R(A.ah,null,null,D.afX,null,null,A.z)
D.akR=new B.a3(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.F)
D.N1=new B.a3(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.F)
D.at0=new B.Y(12,9,12,10)
D.aur=new B.Y(21,0,12,18)
D.OA=new B.Y(8,2,8,2)
D.PL=new B.aY(A.f8,14,A.Z,null,null,null)
D.caa=new B.P(!0,A.y,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ce4=new B.C("Parceiro",null,A.jz,null,null,null,null,null,null,null)
D.ciz=new B.C("Denunciar",null,A.dC,null,null,null,null,null,null,null)})()};
(a=>{a["Gwi18f71je/0PNQWYEDF163dBUs="]=a.current})($__dart_deferred_initializers__);