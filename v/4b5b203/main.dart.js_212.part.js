((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,C={
cYz(d){return A.f.aJ(A.k.k(B.au(d)),2,"0")+"/"+A.f.aJ(A.k.k(B.aj(d)),2,"0")+"/"+B.aB(d)},
ecQ(d){var x,w,v=A.k.aQ(new B.a9(Date.now(),0,!1).cn(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.j.er(v/30)+" meses"
x=A.j.er(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
abH:function abH(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bCS:function bCS(d,e){this.a=d
this.b=e},
aSG:function aSG(d,e,f){this.c=d
this.d=e
this.a=f},
aUi:function aUi(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aUj:function aUj(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,F,G,H,I,E
B=c[0]
A=c[2]
C=a.updateHolder(c[206],C)
D=c[433]
F=c[447]
G=c[439]
H=c[438]
I=c[259]
E=c[494]
C.abH.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.ecQ(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cYz(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.o(w)+" convidados")
v=A.e.Z(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gI(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(A.ev[B.aj(w)-1]+" "+B.aB(w))
x=A.e.Z(x,", ")
v=x}else{x=C.cYz(i.f)
v=x}x=k.x
w=x?A.iS:A.bq
if(x)u=A.qU
else{u=B.W(22)
u=new B.L(A.u,j,B.aX(A.ba,A.K,1),u,j,j,A.y)}t=!h
s=t&&i.y!=null?new C.bCS(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.cH(1,A.aQ,B.f(r,j,1,A.M,j,j,A.Q,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([H.ab8,D.Rn],p))
s=B.a([B.T(B.ar(B.z(B.a([new B.co(r,q,i.Q,!1,!0,j),A.af,B.T(B.w(B.a([B.z(o,A.r,j,A.h,A.i,0,j),B.f(v,j,j,j,j,j,A.G,j,j)],p),A.A,j,A.h,A.i),1)],p),A.r,j,A.h,A.i,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.a7,new C.aSG(i.d,x,j)],p))
s=B.a([B.z(s,A.r,j,A.h,A.i,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b3(n<=q?A.dX:A.fZ,D.Oz,j,j,18))
if(h)A.e.n(r,B.a([A.a7,B.f(C.cYz(i.f),j,j,j,j,j,A.G,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bL.ct(0.12):A.ab
m=B.W(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.a7,B.v(j,B.f(l,j,j,j,j,j,B.aH(j,j,q?A.bL:A.a_,j,j,j,j,j,j,j,j,10,j,j,A.C,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.m,j,j,new B.L(o,j,j,m,j,j,A.y),j,j,j,I.EH,j,j,j)],p))}A.e.n(s,B.a([A.ag,B.z(r,A.r,j,A.h,A.i,0,j)],p))}r=i.e
if(r!=null&&A.f.C(r).length!==0){r=A.f.C(r)
q=x?A.i4:A.aC
A.e.n(s,B.a([A.ag,B.f(r,j,j,j,j,j,B.aH(j,j,x?A.z:A.cg,j,j,j,j,j,j,j,j,14,j,j,A.bm,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.C(r).length!==0){o=B.a([A.R],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aUj(t,m,A.f.C(r),l,j))
else o.push(new C.aUi(t,m,A.f.C(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.OO(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c5)
x=k.w
if(x!=null&&i.x==="published")h.push(B.ar(D.cnY,x,j))
A.e.n(s,B.a([A.R,B.z(h,A.r,j,A.h,A.i,0,j)],p))}return B.v(j,B.w(s,A.A,j,A.h,A.i),A.m,j,j,u,j,j,j,w,j,j,j)}}
C.aSG.prototype={
t(d){var x=null,w=this.d,v=B.b3(A.dX,w?A.z:A.aqW,x,x,13),u=B.az(x,x,w?4:3)
return B.z(B.a([v,u,B.f(""+this.c+",0",x,x,x,x,x,B.aH(x,x,A.z,x,x,x,x,x,x,x,x,w?12:13,x,x,A.C,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.r,x,A.h,A.I,0,x)}}
C.aUi.prototype={
t(d){var x=this,w=null,v=B.v(w,w,A.m,w,w,new B.L(D.ane,w,w,B.W(2),w,w,A.y),w,w,D.awM,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.cH(1,A.aQ,B.f(x.r?"A tua resposta":u,w,1,A.M,w,w,A.hy,w,w),w),A.b2,B.b3(A.il,$.aL,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.b2,B.f(C.cYz(r),w,w,w,w,w,G.KE,w,w)],t))
return new B.mQ(B.z(B.a([v,B.T(B.z(B.a([new B.co(u,30,x.d,!1,!0,w),A.a7,B.T(B.v(w,B.w(B.a([B.z(s,A.r,w,A.h,A.i,0,w),A.kK,B.f(x.e,w,w,w,w,w,D.cey,w,w)],t),A.A,w,A.h,A.i),A.m,w,w,D.ajv,w,w,w,D.avl,w,w,w),1)],t),A.A,w,A.h,A.i,0,w),1)],t),A.B,w,A.h,A.i,0,w),w)}}
C.aUj.prototype={
t(d){var x,w=this,v=null,u=B.W(18),t=B.aX(A.ba,A.K,1),s=w.c,r=y.e
s=B.a([B.z(B.a([new B.co(s,24,w.d,!1,!0,v),A.a7,new B.cH(1,A.aQ,B.f(s,v,1,A.M,v,v,A.d3,v,v),v),A.JW,B.b3(A.il,$.aL,"Verificado",v,16),A.a7,B.v(v,D.ciK,A.m,v,v,new B.L(A.eb,v,v,B.W(999),v,v,A.y),v,v,v,A.lm,v,v,v)],r),A.r,v,A.h,A.i,0,v),A.av,B.f(w.e,v,v,v,v,v,F.us,A.i4,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.av,B.f("Respondeu em "+A.ev[B.aj(x)-1]+" "+B.aB(x),v,v,v,v,v,A.bK,v,v)],r))
return B.v(v,B.w(s,A.A,v,A.h,A.i),A.m,v,v,new B.L(A.u,v,t,u,v,v,A.y),v,v,v,A.dK,v,v,1/0)}}
var z=a.updateTypes([])
C.bCS.prototype={
$0(){return B.ac(this.a).ah("/u/"+B.o(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.F,[C.abH,C.aSG,C.aUi,C.aUj])
w(C.bCS,B.bO)})()
B.bu(b.typeUniverse,JSON.parse('{"abH":{"F":[],"e":[],"h":[]},"aSG":{"F":[],"e":[],"h":[]},"aUi":{"F":[],"e":[],"h":[]},"aUj":{"F":[],"e":[],"h":[]}}'))
var y={h:B.B("p<c>"),e:B.B("p<e>"),a:B.B("P?")};(function constants(){D.ai2=new B.cc(A.h0,E.lS,E.lS,E.lS)
D.ajv=new B.L(A.ab,null,null,D.ai2,null,null,A.y)
D.ane=new B.a6(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.J)
D.Oz=new B.a6(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.J)
D.avl=new B.Z(12,9,12,10)
D.awM=new B.Z(21,0,12,18)
D.Rn=new B.b0(A.eI,14,A.a_,null,null,null)
D.cey=new B.Q(!0,A.z,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ciK=new B.A("Parceiro",null,A.jV,null,null,null,null,null,null,null)
D.cnY=new B.A("Denunciar",null,A.d3,null,null,null,null,null,null,null)})()};
(a=>{a["SoKtyz2SiCpDa+983/FiMwUblT8="]=a.current})($__dart_deferred_initializers__);