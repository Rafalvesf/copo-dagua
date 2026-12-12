((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,F,C={
cEg(d){return A.f.aO(A.j.k(B.aw(d)),2,"0")+"/"+A.f.aO(A.j.k(B.aq(d)),2,"0")+"/"+B.aD(d)},
dNP(d){var x,w,v=A.j.aL(new B.aa(Date.now(),0,!1).cd(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.k.eO(v/30)+" meses"
x=A.k.eO(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
a8q:function a8q(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bv1:function bv1(d,e){this.a=d
this.b=e},
aML:function aML(d,e,f){this.c=d
this.d=e
this.a=f},
aOh:function aOh(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aOi:function aOi(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,G,H,I,K,E
B=c[0]
A=c[2]
F=c[264]
C=a.updateHolder(c[177],C)
D=c[238]
G=c[384]
H=c[196]
I=c[185]
K=c[229]
E=c[435]
C.a8q.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.dNP(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cEg(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.p(w)+" convidados")
v=A.e.a1(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gJ(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(F.fE[B.aq(w)-1]+" "+B.aD(w))
x=A.e.a1(x,", ")
v=x}else{x=C.cEg(i.f)
v=x}x=k.x
w=x?A.hx:A.bu
if(x)u=A.mR
else{u=B.a2(22)
u=new B.Q(A.t,j,B.aW(A.bb,1),u,j,j,A.z)}t=!h
s=t&&i.y!=null?new C.bv1(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.df(1,A.be,B.h(r,1,A.a1,j,j,A.aa,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([H.yL,D.P2],p))
s=B.a([B.a4(B.aO(B.N(B.a([new B.cg(r,q,i.Q,!1,!0,j),A.af,B.a4(B.x(B.a([B.N(o,A.u,A.h,A.l,0,j),B.h(v,j,j,j,j,A.L,j,j)],p),A.G,A.h,A.l),1)],p),A.u,A.h,A.l,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.a9,new C.aML(i.d,x,j)],p))
s=B.a([B.N(s,A.u,A.h,A.l,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b5(n<=q?A.fA:A.eB,D.Mc,j,j,18))
if(h)A.e.n(r,B.a([A.a9,B.h(C.cEg(i.f),j,j,j,j,A.L,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bW.c3(0.12):A.aq
m=B.a2(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.a9,B.B(j,B.h(l,j,j,j,j,B.aH(j,j,q?A.bW:A.V,j,j,j,j,j,j,j,j,10,j,j,A.F,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.r,j,j,new B.Q(o,j,j,m,j,j,A.z),j,j,j,D.NK,j,j,j)],p))}A.e.n(s,B.a([A.ad,B.N(r,A.u,A.h,A.l,0,j)],p))}r=i.e
if(r!=null&&A.f.C(r).length!==0){r=A.f.C(r)
q=x?A.ip:A.ax
A.e.n(s,B.a([A.ad,B.h(r,j,j,j,j,B.aH(j,j,x?A.x:A.cx,j,j,j,j,j,j,j,j,14,j,j,A.bi,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.C(r).length!==0){o=B.a([A.T],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aOi(t,m,A.f.C(r),l,j))
else o.push(new C.aOh(t,m,A.f.C(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.MG(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.cc)
x=k.w
if(x!=null&&i.x==="published")h.push(B.aO(D.cfl,x,j))
A.e.n(s,B.a([A.T,B.N(h,A.u,A.h,A.l,0,j)],p))}return B.B(j,B.x(s,A.G,A.h,A.l),A.r,j,j,u,j,j,j,w,j,j,j)}}
C.aML.prototype={
t(d){var x=null,w=this.d,v=I.a4N("M12 2l3 6.5 7 .9-5.1 4.8 1.3 7L12 17.8 5.8 21.2l1.3-7L2 9.4l7-.9z",K.cQ,w?A.x:A.anU,!0,13,2),u=B.aG(x,x,w?4:3)
return B.N(B.a([v,u,B.h(""+this.c+",0",x,x,x,x,B.aH(x,x,A.x,x,x,x,x,x,x,x,x,w?12:13,x,x,A.F,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.u,A.h,A.I,0,x)}}
C.aOh.prototype={
t(d){var x=this,w=null,v=B.B(w,w,A.r,w,w,new B.Q(D.ajW,w,w,B.a2(2),w,w,A.z),w,w,D.atw,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.df(1,A.be,B.h(x.r?"A tua resposta":u,1,A.a1,w,w,A.kj,w,w),w),A.bg,B.b5(A.hC,$.ay,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.bg,B.h(C.cEg(r),w,w,w,w,G.Is,w,w)],t))
return new B.tp(B.N(B.a([v,B.a4(B.N(B.a([new B.cg(u,30,x.d,!1,!0,w),A.a9,B.a4(B.B(w,B.x(B.a([B.N(s,A.u,A.h,A.l,0,w),A.je,B.h(x.e,w,w,w,w,D.c7y,w,w)],t),A.G,A.h,A.l),A.r,w,w,D.afY,w,w,w,D.asa,w,w,w),1)],t),A.G,A.h,A.l,0,w),1)],t),A.E,A.h,A.l,0,w),w)}}
C.aOi.prototype={
t(d){var x,w=this,v=null,u=B.a2(18),t=B.aW(A.bb,1),s=w.c,r=y.e
s=B.a([B.N(B.a([new B.cg(s,24,w.d,!1,!0,v),A.a9,new B.df(1,A.be,B.h(s,1,A.a1,v,v,A.dy,v,v),v),A.bXo,B.b5(A.hC,$.ay,"Verificado",v,16),A.a9,B.B(v,D.cbd,A.r,v,v,new B.Q(A.cZ,v,v,B.a2(999),v,v,A.z),v,v,v,A.D2,v,v,v)],r),A.u,A.h,A.l,0,v),A.aC,B.h(w.e,v,v,v,v,A.Iq,A.ip,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.aC,B.h("Respondeu em "+F.fE[B.aq(x)-1]+" "+B.aD(x),v,v,v,v,A.bk,v,v)],r))
return B.B(v,B.x(s,A.G,A.h,A.l),A.r,v,v,new B.Q(A.t,v,t,u,v,v,A.z),v,v,v,A.eT,v,v,1/0)}}
var z=a.updateTypes([])
C.bv1.prototype={
$0(){return B.ae(this.a).ag("/u/"+B.p(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.H,[C.a8q,C.aML,C.aOh,C.aOi])
w(C.bv1,B.bN)})()
B.br(b.typeUniverse,JSON.parse('{"a8q":{"H":[],"e":[],"f":[]},"aML":{"H":[],"e":[],"f":[]},"aOh":{"H":[],"e":[],"f":[]},"aOi":{"H":[],"e":[],"f":[]}}'))
var y={h:B.A("r<c>"),e:B.A("r<e>"),a:B.A("L?")};(function constants(){D.aeF=new B.cI(A.fL,E.kT,E.kT,E.kT)
D.afY=new B.Q(A.aq,null,null,D.aeF,null,null,A.z)
D.ajW=new B.X(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.C)
D.Mc=new B.X(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.C)
D.asa=new B.a3(12,9,12,10)
D.atw=new B.a3(21,0,12,18)
D.NK=new B.a3(8,2,8,2)
D.P2=new B.bb(A.h7,14,A.V,null,null,null)
D.c7y=new B.O(!0,A.x,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbd=new B.F("Parceiro",null,A.jk,null,null,null,null,null,null,null)
D.cfl=new B.F("Denunciar",null,A.dy,null,null,null,null,null,null,null)})()};
(a=>{a["uQIxjaN0Nj0jED+FYLq6pRFEj+Q="]=a.current})($__dart_deferred_initializers__);