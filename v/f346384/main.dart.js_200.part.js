((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,C={
cJ9(d){return A.f.aP(A.k.k(B.aw(d)),2,"0")+"/"+A.f.aP(A.k.k(B.an(d)),2,"0")+"/"+B.aB(d)},
dUw(d){var x,w,v=A.k.aJ(new B.aa(Date.now(),0,!1).c4(d).a,864e8)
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
C=a.updateHolder(c[183],C)
D=c[227]
G=c[422]
H=c[391]
I=c[390]
F=c[258]
E=c[439]
C.a8Y.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.dUw(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cJ9(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.o(w)+" convidados")
v=A.e.Z(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gI(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(F.dH[B.an(w)-1]+" "+B.aB(w))
x=A.e.Z(x,", ")
v=x}else{x=C.cJ9(i.f)
v=x}x=k.x
w=x?A.is:A.bq
if(x)u=A.ns
else{u=B.a5(22)
u=new B.R(A.t,j,B.aX(A.bb,1),u,j,j,A.z)}t=!h
s=t&&i.y!=null?new C.bvZ(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.cV(1,A.aY,B.h(r,1,A.N,j,j,A.a3,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([I.a98,D.Px],p))
s=B.a([B.X(B.aA(B.H(B.a([new B.cd(r,q,i.Q,!1,!0,j),A.af,B.X(B.w(B.a([B.H(o,A.u,A.h,A.j,0,j),B.h(v,j,j,j,j,A.J,j,j)],p),A.G,A.h,A.j),1)],p),A.u,A.h,A.j,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.ab,new C.aO0(i.d,x,j)],p))
s=B.a([B.H(s,A.u,A.h,A.j,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b2(n<=q?A.f4:A.eM,D.MN,j,j,18))
if(h)A.e.n(r,B.a([A.ab,B.h(C.cJ9(i.f),j,j,j,j,A.J,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bP.ck(0.12):A.ai
m=B.a5(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.ab,B.x(j,B.h(l,j,j,j,j,B.aM(j,j,q?A.bP:A.a_,j,j,j,j,j,j,j,j,10,j,j,A.F,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.q,j,j,new B.R(o,j,j,m,j,j,A.z),j,j,j,D.Ol,j,j,j)],p))}A.e.n(s,B.a([A.ae,B.H(r,A.u,A.h,A.j,0,j)],p))}r=i.e
if(r!=null&&A.f.B(r).length!==0){r=A.f.B(r)
q=x?A.i8:A.ax
A.e.n(s,B.a([A.ae,B.h(r,j,j,j,j,B.aM(j,j,x?A.y:A.ca,j,j,j,j,j,j,j,j,14,j,j,A.bn,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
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
if(x!=null)h.push(new B.N4(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c4)
x=k.w
if(x!=null&&i.x==="published")h.push(B.aA(D.cic,x,j))
A.e.n(s,B.a([A.V,B.H(h,A.u,A.h,A.j,0,j)],p))}return B.x(j,B.w(s,A.G,A.h,A.j),A.q,j,j,u,j,j,j,w,j,j,j)}}
C.aO0.prototype={
t(d){var x=null,w=this.d,v=B.b2(A.f4,w?A.y:A.aoI,x,x,13),u=B.aC(x,x,w?4:3)
return B.H(B.a([v,u,B.h(""+this.c+",0",x,x,x,x,B.aM(x,x,A.y,x,x,x,x,x,x,x,x,w?12:13,x,x,A.F,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.u,A.h,A.I,0,x)}}
C.aPv.prototype={
t(d){var x=this,w=null,v=B.x(w,w,A.q,w,w,new B.R(D.akF,w,w,B.a5(2),w,w,A.z),w,w,D.auD,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.cV(1,A.aY,B.h(x.r?"A tua resposta":u,1,A.N,w,w,A.ib,w,w),w),A.bc,B.b2(A.hW,$.aG,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.bc,B.h(C.cJ9(r),w,w,w,w,H.J2,w,w)],t))
return new B.mm(B.H(B.a([v,B.X(B.H(B.a([new B.cd(u,30,x.d,!1,!0,w),A.ab,B.X(B.x(w,B.w(B.a([B.H(s,A.u,A.h,A.j,0,w),A.kh,B.h(x.e,w,w,w,w,D.ca0,w,w)],t),A.G,A.h,A.j),A.q,w,w,D.ah4,w,w,w,D.ata,w,w,w),1)],t),A.G,A.h,A.j,0,w),1)],t),A.D,A.h,A.j,0,w),w)}}
C.aPw.prototype={
t(d){var x,w=this,v=null,u=B.a5(18),t=B.aX(A.bb,1),s=w.c,r=y.e
s=B.a([B.H(B.a([new B.cd(s,24,w.d,!1,!0,v),A.ab,new B.cV(1,A.aY,B.h(s,1,A.N,v,v,A.dp,v,v),v),A.bZs,B.b2(A.hW,$.aG,"Verificado",v,16),A.ab,B.x(v,D.cdI,A.q,v,v,new B.R(A.dQ,v,v,B.a5(999),v,v,A.z),v,v,v,A.Dl,v,v,v)],r),A.u,A.h,A.j,0,v),A.aB,B.h(w.e,v,v,v,v,G.zy,A.i8,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.aB,B.h("Respondeu em "+F.dH[B.an(x)-1]+" "+B.aB(x),v,v,v,v,A.bu,v,v)],r))
return B.x(v,B.w(s,A.G,A.h,A.j),A.q,v,v,new B.R(A.t,v,t,u,v,v,A.z),v,v,v,A.fs,v,v,1/0)}}
var z=a.updateTypes([])
C.bvZ.prototype={
$0(){return B.af(this.a).ah("/u/"+B.o(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.F,[C.a8Y,C.aO0,C.aPv,C.aPw])
w(C.bvZ,B.bR)})()
B.bC(b.typeUniverse,JSON.parse('{"a8Y":{"F":[],"e":[],"f":[]},"aO0":{"F":[],"e":[],"f":[]},"aPv":{"F":[],"e":[],"f":[]},"aPw":{"F":[],"e":[],"f":[]}}'))
var y={h:B.A("r<c>"),e:B.A("r<e>"),a:B.A("O?")};(function constants(){D.afO=new B.cr(A.fz,E.lj,E.lj,E.lj)
D.ah4=new B.R(A.ai,null,null,D.afO,null,null,A.z)
D.akF=new B.a_(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.B)
D.MN=new B.a_(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.B)
D.ata=new B.Y(12,9,12,10)
D.auD=new B.Y(21,0,12,18)
D.Ol=new B.Y(8,2,8,2)
D.Px=new B.aZ(A.f2,14,A.a_,null,null,null)
D.ca0=new B.P(!0,A.y,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cdI=new B.D("Parceiro",null,A.jv,null,null,null,null,null,null,null)
D.cic=new B.D("Denunciar",null,A.dp,null,null,null,null,null,null,null)})()};
(a=>{a["qr21A+rfmabd10Occiswg+iAwQ0="]=a.current})($__dart_deferred_initializers__);