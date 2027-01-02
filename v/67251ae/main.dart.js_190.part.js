((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,C={
cKv(d){return A.f.aP(A.k.k(B.aw(d)),2,"0")+"/"+A.f.aP(A.k.k(B.aj(d)),2,"0")+"/"+B.az(d)},
dWd(d){var x,w,v=A.k.aO(new B.aa(Date.now(),0,!1).ce(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.l.eT(v/30)+" meses"
x=A.l.eT(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
a9m:function a9m(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bwx:function bwx(d,e){this.a=d
this.b=e},
aOx:function aOx(d,e,f){this.c=d
this.d=e
this.a=f},
aQ4:function aQ4(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aQ5:function aQ5(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,F,G,H,E
B=c[0]
A=c[2]
C=a.updateHolder(c[181],C)
D=c[225]
F=c[419]
G=c[380]
H=c[389]
E=c[435]
C.a9m.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.dWd(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cKv(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.p(w)+" convidados")
v=A.e.Y(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gI(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(A.d8[B.aj(w)-1]+" "+B.az(w))
x=A.e.Y(x,", ")
v=x}else{x=C.cKv(i.f)
v=x}x=k.x
w=x?A.jX:A.bo
if(x)u=A.q1
else{u=B.a2(22)
u=new B.R(A.u,j,B.aX(A.bg,1),u,j,j,A.z)}t=!h
s=t&&i.y!=null?new C.bwx(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.cY(1,A.b1,B.f(r,1,A.N,j,j,A.a0,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([H.a9r,D.PO],p))
s=B.a([B.V(B.ay(B.F(B.a([new B.ch(r,q,i.Q,!1,!0,j),A.af,B.V(B.w(B.a([B.F(o,A.t,A.h,A.j,0,j),B.f(v,j,j,j,j,A.J,j,j)],p),A.G,A.h,A.j),1)],p),A.t,A.h,A.j,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.aa,new C.aOx(i.d,x,j)],p))
s=B.a([B.F(s,A.t,A.h,A.j,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b2(n<=q?A.eC:A.eW,D.N4,j,j,18))
if(h)A.e.n(r,B.a([A.aa,B.f(C.cKv(i.f),j,j,j,j,A.J,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bP.cm(0.12):A.ah
m=B.a2(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.aa,B.x(j,B.f(l,j,j,j,j,B.aK(j,j,q?A.bP:A.Z,j,j,j,j,j,j,j,j,10,j,j,A.D,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.p,j,j,new B.R(o,j,j,m,j,j,A.z),j,j,j,D.OD,j,j,j)],p))}A.e.n(s,B.a([A.ac,B.F(r,A.t,A.h,A.j,0,j)],p))}r=i.e
if(r!=null&&A.f.B(r).length!==0){r=A.f.B(r)
q=x?A.id:A.az
A.e.n(s,B.a([A.ac,B.f(r,j,j,j,j,B.aK(j,j,x?A.y:A.c9,j,j,j,j,j,j,j,j,14,j,j,A.bn,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.B(r).length!==0){o=B.a([A.V],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aQ5(t,m,A.f.B(r),l,j))
else o.push(new C.aQ4(t,m,A.f.B(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.Ne(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c3)
x=k.w
if(x!=null&&i.x==="published")h.push(B.ay(D.ciO,x,j))
A.e.n(s,B.a([A.V,B.F(h,A.t,A.h,A.j,0,j)],p))}return B.x(j,B.w(s,A.G,A.h,A.j),A.p,j,j,u,j,j,j,w,j,j,j)}}
C.aOx.prototype={
t(d){var x=null,w=this.d,v=B.b2(A.eC,w?A.y:A.aoO,x,x,13),u=B.aC(x,x,w?4:3)
return B.F(B.a([v,u,B.f(""+this.c+",0",x,x,x,x,B.aK(x,x,A.y,x,x,x,x,x,x,x,x,w?12:13,x,x,A.D,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.t,A.h,A.I,0,x)}}
C.aQ4.prototype={
t(d){var x=this,w=null,v=B.x(w,w,A.p,w,w,new B.R(D.akZ,w,w,B.a2(2),w,w,A.z),w,w,D.auA,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.cY(1,A.b1,B.f(x.r?"A tua resposta":u,1,A.N,w,w,A.ih,w,w),w),A.bc,B.b2(A.hZ,$.aI,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.bc,B.f(C.cKv(r),w,w,w,w,G.zI,w,w)],t))
return new B.lV(B.F(B.a([v,B.V(B.F(B.a([new B.ch(u,30,x.d,!1,!0,w),A.aa,B.V(B.x(w,B.w(B.a([B.F(s,A.t,A.h,A.j,0,w),A.kl,B.f(x.e,w,w,w,w,D.cap,w,w)],t),A.G,A.h,A.j),A.p,w,w,D.ahg,w,w,w,D.at9,w,w,w),1)],t),A.G,A.h,A.j,0,w),1)],t),A.B,A.h,A.j,0,w),w)}}
C.aQ5.prototype={
t(d){var x,w=this,v=null,u=B.a2(18),t=B.aX(A.bg,1),s=w.c,r=y.e
s=B.a([B.F(B.a([new B.ch(s,24,w.d,!1,!0,v),A.aa,new B.cY(1,A.b1,B.f(s,1,A.N,v,v,A.db,v,v),v),A.bZC,B.b2(A.hZ,$.aI,"Verificado",v,16),A.aa,B.x(v,D.cej,A.p,v,v,new B.R(A.dT,v,v,B.a2(999),v,v,A.z),v,v,v,A.Dt,v,v,v)],r),A.t,A.h,A.j,0,v),A.ax,B.f(w.e,v,v,v,v,F.zH,A.id,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.ax,B.f("Respondeu em "+A.d8[B.aj(x)-1]+" "+B.az(x),v,v,v,v,A.by,v,v)],r))
return B.x(v,B.w(s,A.G,A.h,A.j),A.p,v,v,new B.R(A.u,v,t,u,v,v,A.z),v,v,v,A.ft,v,v,1/0)}}
var z=a.updateTypes([])
C.bwx.prototype={
$0(){return B.af(this.a).ai("/u/"+B.p(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.G,[C.a9m,C.aOx,C.aQ4,C.aQ5])
w(C.bwx,B.bQ)})()
B.bD(b.typeUniverse,JSON.parse('{"a9m":{"G":[],"e":[],"h":[]},"aOx":{"G":[],"e":[],"h":[]},"aQ4":{"G":[],"e":[],"h":[]},"aQ5":{"G":[],"e":[],"h":[]}}'))
var y={h:B.D("r<c>"),e:B.D("r<e>"),a:B.D("P?")};(function constants(){D.afY=new B.cw(A.fA,E.ln,E.ln,E.ln)
D.ahg=new B.R(A.ah,null,null,D.afY,null,null,A.z)
D.akZ=new B.a3(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.F)
D.N4=new B.a3(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.F)
D.at9=new B.Z(12,9,12,10)
D.auA=new B.Z(21,0,12,18)
D.OD=new B.Z(8,2,8,2)
D.PO=new B.aY(A.f9,14,A.Z,null,null,null)
D.cap=new B.O(!0,A.y,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cej=new B.C("Parceiro",null,A.jy,null,null,null,null,null,null,null)
D.ciO=new B.C("Denunciar",null,A.db,null,null,null,null,null,null,null)})()};
(a=>{a["U9ZWFmyI7Es70WdKYuqwejtrrfI="]=a.current})($__dart_deferred_initializers__);