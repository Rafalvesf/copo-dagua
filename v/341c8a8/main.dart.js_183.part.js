((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,F,C={
cEj(d){return A.f.aO(A.j.k(B.aw(d)),2,"0")+"/"+A.f.aO(A.j.k(B.aq(d)),2,"0")+"/"+B.aC(d)},
dNS(d){var x,w,v=A.j.aL(new B.aa(Date.now(),0,!1).cd(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.k.eN(v/30)+" meses"
x=A.k.eN(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
a8o:function a8o(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bv2:function bv2(d,e){this.a=d
this.b=e},
aMJ:function aMJ(d,e,f){this.c=d
this.d=e
this.a=f},
aOf:function aOf(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aOg:function aOg(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,G,H,E
B=c[0]
A=c[2]
F=c[253]
C=a.updateHolder(c[170],C)
D=c[228]
G=c[373]
H=c[188]
E=c[420]
C.a8o.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.dNS(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cEj(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.p(w)+" convidados")
v=A.e.a1(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gJ(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(F.fG[B.aq(w)-1]+" "+B.aC(w))
x=A.e.a1(x,", ")
v=x}else{x=C.cEj(i.f)
v=x}x=k.x
w=x?A.hB:A.bu
if(x)u=A.mP
else{u=B.a3(22)
u=new B.Q(A.t,j,B.aW(A.bb,1),u,j,j,A.z)}t=!h
s=t&&i.y!=null?new C.bv2(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.dc(1,A.be,B.h(r,1,A.a1,j,j,A.ab,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([H.yK,D.P0],p))
s=B.a([B.a4(B.aO(B.N(B.a([new B.cg(r,q,i.Q,!1,!0,j),A.af,B.a4(B.x(B.a([B.N(o,A.u,A.h,A.l,0,j),B.h(v,j,j,j,j,A.L,j,j)],p),A.G,A.h,A.l),1)],p),A.u,A.h,A.l,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.a9,new C.aMJ(i.d,x,j)],p))
s=B.a([B.N(s,A.u,A.h,A.l,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b1(n<=q?A.fj:A.eB,D.Me,j,j,18))
if(h)A.e.n(r,B.a([A.a9,B.h(C.cEj(i.f),j,j,j,j,A.L,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bW.c3(0.12):A.aq
m=B.a3(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.a9,B.A(j,B.h(l,j,j,j,j,B.aH(j,j,q?A.bW:A.X,j,j,j,j,j,j,j,j,10,j,j,A.F,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.r,j,j,new B.Q(o,j,j,m,j,j,A.z),j,j,j,D.NP,j,j,j)],p))}A.e.n(s,B.a([A.ac,B.N(r,A.u,A.h,A.l,0,j)],p))}r=i.e
if(r!=null&&A.f.C(r).length!==0){r=A.f.C(r)
q=x?A.iq:A.ax
A.e.n(s,B.a([A.ac,B.h(r,j,j,j,j,B.aH(j,j,x?A.x:A.cx,j,j,j,j,j,j,j,j,14,j,j,A.bi,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.C(r).length!==0){o=B.a([A.S],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aOg(t,m,A.f.C(r),l,j))
else o.push(new C.aOf(t,m,A.f.C(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.ME(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c7)
x=k.w
if(x!=null&&i.x==="published")h.push(B.aO(D.ceQ,x,j))
A.e.n(s,B.a([A.S,B.N(h,A.u,A.h,A.l,0,j)],p))}return B.A(j,B.x(s,A.G,A.h,A.l),A.r,j,j,u,j,j,j,w,j,j,j)}}
C.aMJ.prototype={
t(d){var x=null,w=this.d,v=B.b1(A.fj,w?A.x:A.anT,x,x,13),u=B.aG(x,x,w?4:3)
return B.N(B.a([v,u,B.h(""+this.c+",0",x,x,x,x,B.aH(x,x,A.x,x,x,x,x,x,x,x,x,w?12:13,x,x,A.F,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.u,A.h,A.I,0,x)}}
C.aOf.prototype={
t(d){var x=this,w=null,v=B.A(w,w,A.r,w,w,new B.Q(D.ajV,w,w,B.a3(2),w,w,A.z),w,w,D.atu,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.dc(1,A.be,B.h(x.r?"A tua resposta":u,1,A.a1,w,w,A.kj,w,w),w),A.bg,B.b1(A.hG,$.ax,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.bg,B.h(C.cEj(r),w,w,w,w,G.Is,w,w)],t))
return new B.tl(B.N(B.a([v,B.a4(B.N(B.a([new B.cg(u,30,x.d,!1,!0,w),A.a9,B.a4(B.A(w,B.x(B.a([B.N(s,A.u,A.h,A.l,0,w),A.jg,B.h(x.e,w,w,w,w,D.c72,w,w)],t),A.G,A.h,A.l),A.r,w,w,D.afW,w,w,w,D.as8,w,w,w),1)],t),A.G,A.h,A.l,0,w),1)],t),A.E,A.h,A.l,0,w),w)}}
C.aOg.prototype={
t(d){var x,w=this,v=null,u=B.a3(18),t=B.aW(A.bb,1),s=w.c,r=y.e
s=B.a([B.N(B.a([new B.cg(s,24,w.d,!1,!0,v),A.a9,new B.dc(1,A.be,B.h(s,1,A.a1,v,v,A.dx,v,v),v),A.bWT,B.b1(A.hG,$.ax,"Verificado",v,16),A.a9,B.A(v,D.caI,A.r,v,v,new B.Q(A.cZ,v,v,B.a3(999),v,v,A.z),v,v,v,A.CZ,v,v,v)],r),A.u,A.h,A.l,0,v),A.aD,B.h(w.e,v,v,v,v,A.Ip,A.iq,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.aD,B.h("Respondeu em "+F.fG[B.aq(x)-1]+" "+B.aC(x),v,v,v,v,A.bk,v,v)],r))
return B.A(v,B.x(s,A.G,A.h,A.l),A.r,v,v,new B.Q(A.t,v,t,u,v,v,A.z),v,v,v,A.eS,v,v,1/0)}}
var z=a.updateTypes([])
C.bv2.prototype={
$0(){return B.ae(this.a).ag("/u/"+B.p(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.H,[C.a8o,C.aMJ,C.aOf,C.aOg])
w(C.bv2,B.bX)})()
B.bE(b.typeUniverse,JSON.parse('{"a8o":{"H":[],"e":[],"f":[]},"aMJ":{"H":[],"e":[],"f":[]},"aOf":{"H":[],"e":[],"f":[]},"aOg":{"H":[],"e":[],"f":[]}}'))
var y={h:B.C("r<c>"),e:B.C("r<e>"),a:B.C("M?")};(function constants(){D.aeD=new B.cH(A.fM,E.kU,E.kU,E.kU)
D.afW=new B.Q(A.aq,null,null,D.aeD,null,null,A.z)
D.ajV=new B.W(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.C)
D.Me=new B.W(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.C)
D.as8=new B.a2(12,9,12,10)
D.atu=new B.a2(21,0,12,18)
D.NP=new B.a2(8,2,8,2)
D.P0=new B.b8(A.fB,14,A.X,null,null,null)
D.c72=new B.O(!0,A.x,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.caI=new B.F("Parceiro",null,A.jn,null,null,null,null,null,null,null)
D.ceQ=new B.F("Denunciar",null,A.dx,null,null,null,null,null,null,null)})()};
(a=>{a["jbkMQ4gGfy8nbJKJm8ZNQOHLuyc="]=a.current})($__dart_deferred_initializers__);