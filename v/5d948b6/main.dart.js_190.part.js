((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,C={
cKU(d){return A.f.aP(A.k.k(B.av(d)),2,"0")+"/"+A.f.aP(A.k.k(B.aj(d)),2,"0")+"/"+B.az(d)},
dWH(d){var x,w,v=A.k.aN(new B.aa(Date.now(),0,!1).c9(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.l.eV(v/30)+" meses"
x=A.l.eV(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
a9l:function a9l(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bwA:function bwA(d,e){this.a=d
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
C=a.updateHolder(c[186],C)
D=c[230]
F=c[426]
G=c[388]
H=c[397]
E=c[441]
C.a9l.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.dWH(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cKU(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.p(w)+" convidados")
v=A.e.Z(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gI(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(A.d8[B.aj(w)-1]+" "+B.az(w))
x=A.e.Z(x,", ")
v=x}else{x=C.cKU(i.f)
v=x}x=k.x
w=x?A.jX:A.bo
if(x)u=A.q4
else{u=B.a1(22)
u=new B.R(A.u,j,B.aX(A.bg,1),u,j,j,A.z)}t=!h
s=t&&i.y!=null?new C.bwA(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.cX(1,A.b1,B.f(r,1,A.N,j,j,A.a0,j,j),j)],p)
if(t&&i.y!=null)A.e.m(o,B.a([H.a9E,D.PX],p))
s=B.a([B.U(B.ay(B.F(B.a([new B.cj(r,q,i.Q,!1,!0,j),A.af,B.U(B.w(B.a([B.F(o,A.t,A.h,A.i,0,j),B.f(v,j,j,j,j,A.J,j,j)],p),A.H,A.h,A.i),1)],p),A.t,A.h,A.i,0,j),s,j),1)],p)
if(t)A.e.m(s,B.a([A.a7,new C.aOx(i.d,x,j)],p))
s=B.a([B.F(s,A.t,A.h,A.i,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b2(n<=q?A.eD:A.eW,D.Na,j,j,18))
if(h)A.e.m(r,B.a([A.a7,B.f(C.cKU(i.f),j,j,j,j,A.J,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bJ.cl(0.12):A.ag
m=B.a1(99)
l=q?"Denunciada":"Removida"
A.e.m(r,B.a([A.a7,B.x(j,B.f(l,j,j,j,j,B.aK(j,j,q?A.bJ:A.Z,j,j,j,j,j,j,j,j,10,j,j,A.D,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.o,j,j,new B.R(o,j,j,m,j,j,A.z),j,j,j,D.OL,j,j,j)],p))}A.e.m(s,B.a([A.ae,B.F(r,A.t,A.h,A.i,0,j)],p))}r=i.e
if(r!=null&&A.f.B(r).length!==0){r=A.f.B(r)
q=x?A.ie:A.az
A.e.m(s,B.a([A.ae,B.f(r,j,j,j,j,B.aK(j,j,x?A.y:A.c7,j,j,j,j,j,j,j,j,14,j,j,A.bn,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.B(r).length!==0){o=B.a([A.U],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aQ5(t,m,A.f.B(r),l,j))
else o.push(new C.aQ4(t,m,A.f.B(r),l,h,j))
A.e.m(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.Ni(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c6)
x=k.w
if(x!=null&&i.x==="published")h.push(B.ay(D.cj2,x,j))
A.e.m(s,B.a([A.U,B.F(h,A.t,A.h,A.i,0,j)],p))}return B.x(j,B.w(s,A.H,A.h,A.i),A.o,j,j,u,j,j,j,w,j,j,j)}}
C.aOx.prototype={
t(d){var x=null,w=this.d,v=B.b2(A.eD,w?A.y:A.ap8,x,x,13),u=B.aA(x,x,w?4:3)
return B.F(B.a([v,u,B.f(""+this.c+",0",x,x,x,x,B.aK(x,x,A.y,x,x,x,x,x,x,x,x,w?12:13,x,x,A.D,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.t,A.h,A.I,0,x)}}
C.aQ4.prototype={
t(d){var x=this,w=null,v=B.x(w,w,A.o,w,w,new B.R(D.alj,w,w,B.a1(2),w,w,A.z),w,w,D.auP,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.cX(1,A.b1,B.f(x.r?"A tua resposta":u,1,A.N,w,w,A.ii,w,w),w),A.ba,B.b2(A.i_,$.aI,w,w,14)],t),r=x.f
if(r!=null)A.e.m(s,B.a([A.ba,B.f(C.cKU(r),w,w,w,w,G.zJ,w,w)],t))
return new B.lW(B.F(B.a([v,B.U(B.F(B.a([new B.cj(u,30,x.d,!1,!0,w),A.a7,B.U(B.x(w,B.w(B.a([B.F(s,A.t,A.h,A.i,0,w),A.km,B.f(x.e,w,w,w,w,D.caD,w,w)],t),A.H,A.h,A.i),A.o,w,w,D.ahz,w,w,w,D.atr,w,w,w),1)],t),A.H,A.h,A.i,0,w),1)],t),A.B,A.h,A.i,0,w),w)}}
C.aQ5.prototype={
t(d){var x,w=this,v=null,u=B.a1(18),t=B.aX(A.bg,1),s=w.c,r=y.e
s=B.a([B.F(B.a([new B.cj(s,24,w.d,!1,!0,v),A.a7,new B.cX(1,A.b1,B.f(s,1,A.N,v,v,A.dc,v,v),v),A.bZO,B.b2(A.i_,$.aI,"Verificado",v,16),A.a7,B.x(v,D.cex,A.o,v,v,new B.R(A.dU,v,v,B.a1(999),v,v,A.z),v,v,v,A.DA,v,v,v)],r),A.t,A.h,A.i,0,v),A.ax,B.f(w.e,v,v,v,v,F.zI,A.ie,v)],r)
x=w.f
if(x!=null)A.e.m(s,B.a([A.ax,B.f("Respondeu em "+A.d8[B.aj(x)-1]+" "+B.az(x),v,v,v,v,A.bz,v,v)],r))
return B.x(v,B.w(s,A.H,A.h,A.i),A.o,v,v,new B.R(A.u,v,t,u,v,v,A.z),v,v,v,A.fu,v,v,1/0)}}
var z=a.updateTypes([])
C.bwA.prototype={
$0(){return B.ad(this.a).ag("/u/"+B.p(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.G,[C.a9l,C.aOx,C.aQ4,C.aQ5])
w(C.bwA,B.bP)})()
B.bz(b.typeUniverse,JSON.parse('{"a9l":{"G":[],"e":[],"h":[]},"aOx":{"G":[],"e":[],"h":[]},"aQ4":{"G":[],"e":[],"h":[]},"aQ5":{"G":[],"e":[],"h":[]}}'))
var y={h:B.A("r<c>"),e:B.A("r<e>"),a:B.A("O?")};(function constants(){D.agd=new B.cx(A.fA,E.lp,E.lp,E.lp)
D.ahz=new B.R(A.ag,null,null,D.agd,null,null,A.z)
D.alj=new B.a3(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.G)
D.Na=new B.a3(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.G)
D.atr=new B.Z(12,9,12,10)
D.auP=new B.Z(21,0,12,18)
D.OL=new B.Z(8,2,8,2)
D.PX=new B.aY(A.eV,14,A.Z,null,null,null)
D.caD=new B.P(!0,A.y,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cex=new B.D("Parceiro",null,A.jy,null,null,null,null,null,null,null)
D.cj2=new B.D("Denunciar",null,A.dc,null,null,null,null,null,null,null)})()};
(a=>{a["sg8L+fzybXnG65Zg/ercL+UP5IY="]=a.current})($__dart_deferred_initializers__);