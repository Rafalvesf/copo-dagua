((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,F,C={
cHG(d){return A.f.aP(A.j.k(B.aw(d)),2,"0")+"/"+A.f.aP(A.j.k(B.ap(d)),2,"0")+"/"+B.aB(d)},
dSJ(d){var x,w,v=A.j.aM(new B.aa(Date.now(),0,!1).c9(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.l.eR(v/30)+" meses"
x=A.l.eR(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
a8Q:function a8Q(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bvY:function bvY(d,e){this.a=d
this.b=e},
aNA:function aNA(d,e,f){this.c=d
this.d=e
this.a=f},
aP5:function aP5(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aP6:function aP6(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,G,H,I,E
B=c[0]
A=c[2]
F=c[248]
C=a.updateHolder(c[175],C)
D=c[217]
G=c[409]
H=c[378]
I=c[377]
E=c[423]
C.a8Q.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.dSJ(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cHG(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.p(w)+" convidados")
v=A.e.a0(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gI(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(F.fP[B.ap(w)-1]+" "+B.aB(w))
x=A.e.a0(x,", ")
v=x}else{x=C.cHG(i.f)
v=x}x=k.x
w=x?A.il:A.bs
if(x)u=A.nl
else{u=B.a5(22)
u=new B.S(A.t,j,B.b_(A.be,1),u,j,j,A.z)}t=!h
s=t&&i.y!=null?new C.bvY(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.cR(1,A.aU,B.h(r,1,A.P,j,j,A.a3,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([I.a93,D.Pv],p))
s=B.a([B.Z(B.aF(B.H(B.a([new B.ce(r,q,i.Q,!1,!0,j),A.ag,B.Z(B.w(B.a([B.H(o,A.u,A.h,A.k,0,j),B.h(v,j,j,j,j,A.K,j,j)],p),A.G,A.h,A.k),1)],p),A.u,A.h,A.k,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.aa,new C.aNA(i.d,x,j)],p))
s=B.a([B.H(s,A.u,A.h,A.k,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b1(n<=q?A.f0:A.eJ,D.MJ,j,j,18))
if(h)A.e.n(r,B.a([A.aa,B.h(C.cHG(i.f),j,j,j,j,A.K,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bQ.cg(0.12):A.ak
m=B.a5(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.aa,B.y(j,B.h(l,j,j,j,j,B.aL(j,j,q?A.bQ:A.a_,j,j,j,j,j,j,j,j,10,j,j,A.F,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.q,j,j,new B.S(o,j,j,m,j,j,A.z),j,j,j,D.Oi,j,j,j)],p))}A.e.n(s,B.a([A.ad,B.H(r,A.u,A.h,A.k,0,j)],p))}r=i.e
if(r!=null&&A.f.B(r).length!==0){r=A.f.B(r)
q=x?A.i1:A.az
A.e.n(s,B.a([A.ad,B.h(r,j,j,j,j,B.aL(j,j,x?A.y:A.c8,j,j,j,j,j,j,j,j,14,j,j,A.bn,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.B(r).length!==0){o=B.a([A.V],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aP6(t,m,A.f.B(r),l,j))
else o.push(new C.aP5(t,m,A.f.B(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.MX(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c1)
x=k.w
if(x!=null&&i.x==="published")h.push(B.aF(D.chD,x,j))
A.e.n(s,B.a([A.V,B.H(h,A.u,A.h,A.k,0,j)],p))}return B.y(j,B.w(s,A.G,A.h,A.k),A.q,j,j,u,j,j,j,w,j,j,j)}}
C.aNA.prototype={
t(d){var x=null,w=this.d,v=B.b1(A.f0,w?A.y:A.aox,x,x,13),u=B.aA(x,x,w?4:3)
return B.H(B.a([v,u,B.h(""+this.c+",0",x,x,x,x,B.aL(x,x,A.y,x,x,x,x,x,x,x,x,w?12:13,x,x,A.F,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.u,A.h,A.I,0,x)}}
C.aP5.prototype={
t(d){var x=this,w=null,v=B.y(w,w,A.q,w,w,new B.S(D.akv,w,w,B.a5(2),w,w,A.z),w,w,D.auo,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.cR(1,A.aU,B.h(x.r?"A tua resposta":u,1,A.P,w,w,A.i5,w,w),w),A.b7,B.b1(A.hP,$.aC,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.b7,B.h(C.cHG(r),w,w,w,w,H.IW,w,w)],t))
return new B.n4(B.H(B.a([v,B.Z(B.H(B.a([new B.ce(u,30,x.d,!1,!0,w),A.aa,B.Z(B.y(w,B.w(B.a([B.H(s,A.u,A.h,A.k,0,w),A.kf,B.h(x.e,w,w,w,w,D.c9u,w,w)],t),A.G,A.h,A.k),A.q,w,w,D.agV,w,w,w,D.asX,w,w,w),1)],t),A.G,A.h,A.k,0,w),1)],t),A.E,A.h,A.k,0,w),w)}}
C.aP6.prototype={
t(d){var x,w=this,v=null,u=B.a5(18),t=B.b_(A.be,1),s=w.c,r=y.e
s=B.a([B.H(B.a([new B.ce(s,24,w.d,!1,!0,v),A.aa,new B.cR(1,A.aU,B.h(s,1,A.P,v,v,A.dA,v,v),v),A.bZ2,B.b1(A.hP,$.aC,"Verificado",v,16),A.aa,B.y(v,D.cdd,A.q,v,v,new B.S(A.dF,v,v,B.a5(999),v,v,A.z),v,v,v,A.Di,v,v,v)],r),A.u,A.h,A.k,0,v),A.aC,B.h(w.e,v,v,v,v,G.zv,A.i1,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.aC,B.h("Respondeu em "+F.fP[B.ap(x)-1]+" "+B.aB(x),v,v,v,v,A.bp,v,v)],r))
return B.y(v,B.w(s,A.G,A.h,A.k),A.q,v,v,new B.S(A.t,v,t,u,v,v,A.z),v,v,v,A.fm,v,v,1/0)}}
var z=a.updateTypes([])
C.bvY.prototype={
$0(){return B.ac(this.a).ad("/u/"+B.p(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.G,[C.a8Q,C.aNA,C.aP5,C.aP6])
w(C.bvY,B.bU)})()
B.bI(b.typeUniverse,JSON.parse('{"a8Q":{"G":[],"e":[],"f":[]},"aNA":{"G":[],"e":[],"f":[]},"aP5":{"G":[],"e":[],"f":[]},"aP6":{"G":[],"e":[],"f":[]}}'))
var y={h:B.C("r<c>"),e:B.C("r<e>"),a:B.C("P?")};(function constants(){D.afE=new B.cy(A.fu,E.lf,E.lf,E.lf)
D.agV=new B.S(A.ak,null,null,D.afE,null,null,A.z)
D.akv=new B.a_(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.B)
D.MJ=new B.a_(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.B)
D.asX=new B.X(12,9,12,10)
D.auo=new B.X(21,0,12,18)
D.Oi=new B.X(8,2,8,2)
D.Pv=new B.aZ(A.eZ,14,A.a_,null,null,null)
D.c9u=new B.O(!0,A.y,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cdd=new B.D("Parceiro",null,A.jv,null,null,null,null,null,null,null)
D.chD=new B.D("Denunciar",null,A.dA,null,null,null,null,null,null,null)})()};
(a=>{a["0SIQfLMXYDnd0GNaRuxaVeIjCTo="]=a.current})($__dart_deferred_initializers__);