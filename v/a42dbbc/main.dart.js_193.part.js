((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,F,C={
cGD(d){return A.f.aP(A.j.k(B.av(d)),2,"0")+"/"+A.f.aP(A.j.k(B.ap(d)),2,"0")+"/"+B.aA(d)},
dR7(d){var x,w,v=A.j.aM(new B.aa(Date.now(),0,!1).c3(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.l.eS(v/30)+" meses"
x=A.l.eS(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
a8A:function a8A(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bvs:function bvs(d,e){this.a=d
this.b=e},
aN8:function aN8(d,e,f){this.c=d
this.d=e
this.a=f},
aOE:function aOE(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aOF:function aOF(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,G,H,I,E
B=c[0]
A=c[2]
F=c[243]
C=a.updateHolder(c[172],C)
D=c[214]
G=c[405]
H=c[375]
I=c[374]
E=c[418]
C.a8A.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.dR7(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cGD(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.p(w)+" convidados")
v=A.e.a0(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gI(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(F.fP[B.ap(w)-1]+" "+B.aA(w))
x=A.e.a0(x,", ")
v=x}else{x=C.cGD(i.f)
v=x}x=k.x
w=x?A.ij:A.bs
if(x)u=A.nh
else{u=B.a5(22)
u=new B.S(A.t,j,B.b_(A.be,1),u,j,j,A.z)}t=!h
s=t&&i.y!=null?new C.bvs(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.cP(1,A.aU,B.h(r,1,A.Q,j,j,A.a3,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([I.a8X,D.Pq],p))
s=B.a([B.Y(B.aH(B.G(B.a([new B.cd(r,q,i.Q,!1,!0,j),A.ag,B.Y(B.w(B.a([B.G(o,A.u,A.h,A.k,0,j),B.h(v,j,j,j,j,A.K,j,j)],p),A.G,A.h,A.k),1)],p),A.u,A.h,A.k,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.aa,new C.aN8(i.d,x,j)],p))
s=B.a([B.G(s,A.u,A.h,A.k,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b1(n<=q?A.f0:A.eJ,D.MC,j,j,18))
if(h)A.e.n(r,B.a([A.aa,B.h(C.cGD(i.f),j,j,j,j,A.K,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bQ.cf(0.12):A.am
m=B.a5(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.aa,B.x(j,B.h(l,j,j,j,j,B.aL(j,j,q?A.bQ:A.a0,j,j,j,j,j,j,j,j,10,j,j,A.F,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.q,j,j,new B.S(o,j,j,m,j,j,A.z),j,j,j,D.Ob,j,j,j)],p))}A.e.n(s,B.a([A.ac,B.G(r,A.u,A.h,A.k,0,j)],p))}r=i.e
if(r!=null&&A.f.B(r).length!==0){r=A.f.B(r)
q=x?A.i0:A.az
A.e.n(s,B.a([A.ac,B.h(r,j,j,j,j,B.aL(j,j,x?A.y:A.c8,j,j,j,j,j,j,j,j,14,j,j,A.bm,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.B(r).length!==0){o=B.a([A.V],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aOF(t,m,A.f.B(r),l,j))
else o.push(new C.aOE(t,m,A.f.B(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.MW(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c1)
x=k.w
if(x!=null&&i.x==="published")h.push(B.aH(D.ch3,x,j))
A.e.n(s,B.a([A.V,B.G(h,A.u,A.h,A.k,0,j)],p))}return B.x(j,B.w(s,A.G,A.h,A.k),A.q,j,j,u,j,j,j,w,j,j,j)}}
C.aN8.prototype={
t(d){var x=null,w=this.d,v=B.b1(A.f0,w?A.y:A.aoj,x,x,13),u=B.aD(x,x,w?4:3)
return B.G(B.a([v,u,B.h(""+this.c+",0",x,x,x,x,B.aL(x,x,A.y,x,x,x,x,x,x,x,x,w?12:13,x,x,A.F,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.u,A.h,A.I,0,x)}}
C.aOE.prototype={
t(d){var x=this,w=null,v=B.x(w,w,A.q,w,w,new B.S(D.aki,w,w,B.a5(2),w,w,A.z),w,w,D.au4,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.cP(1,A.aU,B.h(x.r?"A tua resposta":u,1,A.Q,w,w,A.iG,w,w),w),A.b8,B.b1(A.hP,$.aB,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.b8,B.h(C.cGD(r),w,w,w,w,H.IP,w,w)],t))
return new B.n0(B.G(B.a([v,B.Y(B.G(B.a([new B.cd(u,30,x.d,!1,!0,w),A.aa,B.Y(B.x(w,B.w(B.a([B.G(s,A.u,A.h,A.k,0,w),A.ke,B.h(x.e,w,w,w,w,D.c8Y,w,w)],t),A.G,A.h,A.k),A.q,w,w,D.agJ,w,w,w,D.asE,w,w,w),1)],t),A.G,A.h,A.k,0,w),1)],t),A.E,A.h,A.k,0,w),w)}}
C.aOF.prototype={
t(d){var x,w=this,v=null,u=B.a5(18),t=B.b_(A.be,1),s=w.c,r=y.e
s=B.a([B.G(B.a([new B.cd(s,24,w.d,!1,!0,v),A.aa,new B.cP(1,A.aU,B.h(s,1,A.Q,v,v,A.dG,v,v),v),A.bYz,B.b1(A.hP,$.aB,"Verificado",v,16),A.aa,B.x(v,D.ccH,A.q,v,v,new B.S(A.dB,v,v,B.a5(999),v,v,A.z),v,v,v,A.Dd,v,v,v)],r),A.u,A.h,A.k,0,v),A.aB,B.h(w.e,v,v,v,v,G.zl,A.i0,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.aB,B.h("Respondeu em "+F.fP[B.ap(x)-1]+" "+B.aA(x),v,v,v,v,A.bp,v,v)],r))
return B.x(v,B.w(s,A.G,A.h,A.k),A.q,v,v,new B.S(A.t,v,t,u,v,v,A.z),v,v,v,A.fk,v,v,1/0)}}
var z=a.updateTypes([])
C.bvs.prototype={
$0(){return B.ac(this.a).ad("/u/"+B.p(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.H,[C.a8A,C.aN8,C.aOE,C.aOF])
w(C.bvs,B.bY)})()
B.bI(b.typeUniverse,JSON.parse('{"a8A":{"H":[],"e":[],"f":[]},"aN8":{"H":[],"e":[],"f":[]},"aOE":{"H":[],"e":[],"f":[]},"aOF":{"H":[],"e":[],"f":[]}}'))
var y={h:B.D("r<c>"),e:B.D("r<e>"),a:B.D("P?")};(function constants(){D.aft=new B.cz(A.fr,E.l9,E.l9,E.l9)
D.agJ=new B.S(A.am,null,null,D.aft,null,null,A.z)
D.aki=new B.a0(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.B)
D.MC=new B.a0(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.B)
D.asE=new B.X(12,9,12,10)
D.au4=new B.X(21,0,12,18)
D.Ob=new B.X(8,2,8,2)
D.Pq=new B.b0(A.eZ,14,A.a0,null,null,null)
D.c8Y=new B.O(!0,A.y,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ccH=new B.C("Parceiro",null,A.jt,null,null,null,null,null,null,null)
D.ch3=new B.C("Denunciar",null,A.dG,null,null,null,null,null,null,null)})()};
(a=>{a["OLhGtbFcf2ff2Dc1V7Cubu3TmKg="]=a.current})($__dart_deferred_initializers__);