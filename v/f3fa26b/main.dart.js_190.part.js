((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,C={
cKY(d){return A.f.aP(A.k.k(B.aw(d)),2,"0")+"/"+A.f.aP(A.k.k(B.aj(d)),2,"0")+"/"+B.aC(d)},
dWJ(d){var x,w,v=A.k.aO(new B.aa(Date.now(),0,!1).ce(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.l.eT(v/30)+" meses"
x=A.l.eT(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
a9q:function a9q(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bwE:function bwE(d,e){this.a=d
this.b=e},
aOC:function aOC(d,e,f){this.c=d
this.d=e
this.a=f},
aQ9:function aQ9(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aQa:function aQa(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,F,G,H,E
B=c[0]
A=c[2]
C=a.updateHolder(c[182],C)
D=c[226]
F=c[420]
G=c[381]
H=c[390]
E=c[436]
C.a9q.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.dWJ(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cKY(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.p(w)+" convidados")
v=A.e.Y(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gI(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(A.d8[B.aj(w)-1]+" "+B.aC(w))
x=A.e.Y(x,", ")
v=x}else{x=C.cKY(i.f)
v=x}x=k.x
w=x?A.jX:A.bo
if(x)u=A.q1
else{u=B.a1(22)
u=new B.R(A.u,j,B.aX(A.bg,1),u,j,j,A.z)}t=!h
s=t&&i.y!=null?new C.bwE(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.cZ(1,A.b4,B.f(r,1,A.N,j,j,A.a0,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([H.a9D,D.PU],p))
s=B.a([B.U(B.ay(B.F(B.a([new B.ch(r,q,i.Q,!1,!0,j),A.af,B.U(B.w(B.a([B.F(o,A.t,A.h,A.j,0,j),B.f(v,j,j,j,j,A.J,j,j)],p),A.H,A.h,A.j),1)],p),A.t,A.h,A.j,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.a7,new C.aOC(i.d,x,j)],p))
s=B.a([B.F(s,A.t,A.h,A.j,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b2(n<=q?A.eD:A.eX,D.N9,j,j,18))
if(h)A.e.n(r,B.a([A.a7,B.f(C.cKY(i.f),j,j,j,j,A.J,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bJ.cm(0.12):A.ag
m=B.a1(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.a7,B.x(j,B.f(l,j,j,j,j,B.aK(j,j,q?A.bJ:A.Z,j,j,j,j,j,j,j,j,10,j,j,A.D,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.o,j,j,new B.R(o,j,j,m,j,j,A.z),j,j,j,D.OJ,j,j,j)],p))}A.e.n(s,B.a([A.ac,B.F(r,A.t,A.h,A.j,0,j)],p))}r=i.e
if(r!=null&&A.f.B(r).length!==0){r=A.f.B(r)
q=x?A.ie:A.az
A.e.n(s,B.a([A.ac,B.f(r,j,j,j,j,B.aK(j,j,x?A.y:A.cb,j,j,j,j,j,j,j,j,14,j,j,A.bn,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.B(r).length!==0){o=B.a([A.V],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aQa(t,m,A.f.B(r),l,j))
else o.push(new C.aQ9(t,m,A.f.B(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.Nh(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c3)
x=k.w
if(x!=null&&i.x==="published")h.push(B.ay(D.cj4,x,j))
A.e.n(s,B.a([A.V,B.F(h,A.t,A.h,A.j,0,j)],p))}return B.x(j,B.w(s,A.H,A.h,A.j),A.o,j,j,u,j,j,j,w,j,j,j)}}
C.aOC.prototype={
t(d){var x=null,w=this.d,v=B.b2(A.eD,w?A.y:A.ap7,x,x,13),u=B.az(x,x,w?4:3)
return B.F(B.a([v,u,B.f(""+this.c+",0",x,x,x,x,B.aK(x,x,A.y,x,x,x,x,x,x,x,x,w?12:13,x,x,A.D,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.t,A.h,A.I,0,x)}}
C.aQ9.prototype={
t(d){var x=this,w=null,v=B.x(w,w,A.o,w,w,new B.R(D.ali,w,w,B.a1(2),w,w,A.z),w,w,D.auQ,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.cZ(1,A.b4,B.f(x.r?"A tua resposta":u,1,A.N,w,w,A.ii,w,w),w),A.bc,B.b2(A.i_,$.aI,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.bc,B.f(C.cKY(r),w,w,w,w,G.zK,w,w)],t))
return new B.lV(B.F(B.a([v,B.U(B.F(B.a([new B.ch(u,30,x.d,!1,!0,w),A.a7,B.U(B.x(w,B.w(B.a([B.F(s,A.t,A.h,A.j,0,w),A.kl,B.f(x.e,w,w,w,w,D.caF,w,w)],t),A.H,A.h,A.j),A.o,w,w,D.ahx,w,w,w,D.atr,w,w,w),1)],t),A.H,A.h,A.j,0,w),1)],t),A.B,A.h,A.j,0,w),w)}}
C.aQa.prototype={
t(d){var x,w=this,v=null,u=B.a1(18),t=B.aX(A.bg,1),s=w.c,r=y.e
s=B.a([B.F(B.a([new B.ch(s,24,w.d,!1,!0,v),A.a7,new B.cZ(1,A.b4,B.f(s,1,A.N,v,v,A.dc,v,v),v),A.bZR,B.b2(A.i_,$.aI,"Verificado",v,16),A.a7,B.x(v,D.cez,A.o,v,v,new B.R(A.dT,v,v,B.a1(999),v,v,A.z),v,v,v,A.Dz,v,v,v)],r),A.t,A.h,A.j,0,v),A.ax,B.f(w.e,v,v,v,v,F.zJ,A.ie,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.ax,B.f("Respondeu em "+A.d8[B.aj(x)-1]+" "+B.aC(x),v,v,v,v,A.bz,v,v)],r))
return B.x(v,B.w(s,A.H,A.h,A.j),A.o,v,v,new B.R(A.u,v,t,u,v,v,A.z),v,v,v,A.fu,v,v,1/0)}}
var z=a.updateTypes([])
C.bwE.prototype={
$0(){return B.af(this.a).ai("/u/"+B.p(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.G,[C.a9q,C.aOC,C.aQ9,C.aQa])
w(C.bwE,B.bQ)})()
B.bC(b.typeUniverse,JSON.parse('{"a9q":{"G":[],"e":[],"h":[]},"aOC":{"G":[],"e":[],"h":[]},"aQ9":{"G":[],"e":[],"h":[]},"aQa":{"G":[],"e":[],"h":[]}}'))
var y={h:B.D("r<c>"),e:B.D("r<e>"),a:B.D("P?")};(function constants(){D.agd=new B.cw(A.fA,E.lo,E.lo,E.lo)
D.ahx=new B.R(A.ag,null,null,D.agd,null,null,A.z)
D.ali=new B.a3(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.G)
D.N9=new B.a3(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.G)
D.atr=new B.Z(12,9,12,10)
D.auQ=new B.Z(21,0,12,18)
D.OJ=new B.Z(8,2,8,2)
D.PU=new B.aY(A.eW,14,A.Z,null,null,null)
D.caF=new B.O(!0,A.y,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cez=new B.C("Parceiro",null,A.jy,null,null,null,null,null,null,null)
D.cj4=new B.C("Denunciar",null,A.dc,null,null,null,null,null,null,null)})()};
(a=>{a["bNWfB8Br6TGxnXt2VUEwzwphL0M="]=a.current})($__dart_deferred_initializers__);