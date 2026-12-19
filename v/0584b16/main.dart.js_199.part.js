((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,F,C={
cFx(d){return A.f.aP(A.j.k(B.av(d)),2,"0")+"/"+A.f.aP(A.j.k(B.ap(d)),2,"0")+"/"+B.az(d)},
dPB(d){var x,w,v=A.j.aM(new B.aa(Date.now(),0,!1).cd(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.l.eO(v/30)+" meses"
x=A.l.eO(v/365)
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
aOF:function aOF(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aOG:function aOG(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,G,H,I,E
B=c[0]
A=c[2]
F=c[262]
C=a.updateHolder(c[176],C)
D=c[237]
G=c[424]
H=c[389]
I=c[388]
E=c[436]
C.a8A.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.dPB(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cFx(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.p(w)+" convidados")
v=A.e.a2(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gJ(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(F.fL[B.ap(w)-1]+" "+B.az(w))
x=A.e.a2(x,", ")
v=x}else{x=C.cFx(i.f)
v=x}x=k.x
w=x?A.i8:A.bw
if(x)u=A.n0
else{u=B.a5(22)
u=new B.R(A.t,j,B.aV(A.bg,1),u,j,j,A.z)}t=!h
s=t&&i.y!=null?new C.bvs(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.d3(1,A.b5,B.h(r,1,A.V,j,j,A.a6,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([I.HX,D.P8],p))
s=B.a([B.a2(B.aM(B.J(B.a([new B.cl(r,q,i.Q,!1,!0,j),A.af,B.a2(B.x(B.a([B.J(o,A.u,A.h,A.k,0,j),B.h(v,j,j,j,j,A.L,j,j)],p),A.G,A.h,A.k),1)],p),A.u,A.h,A.k,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.ab,new C.aN8(i.d,x,j)],p))
s=B.a([B.J(s,A.u,A.h,A.k,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.aZ(n<=q?A.eY:A.eG,D.Mq,j,j,18))
if(h)A.e.n(r,B.a([A.ab,B.h(C.cFx(i.f),j,j,j,j,A.L,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bT.c3(0.12):A.an
m=B.a5(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.ab,B.y(j,B.h(l,j,j,j,j,B.aI(j,j,q?A.bT:A.Y,j,j,j,j,j,j,j,j,10,j,j,A.F,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.r,j,j,new B.R(o,j,j,m,j,j,A.z),j,j,j,D.NU,j,j,j)],p))}A.e.n(s,B.a([A.ac,B.J(r,A.u,A.h,A.k,0,j)],p))}r=i.e
if(r!=null&&A.f.B(r).length!==0){r=A.f.B(r)
q=x?A.hX:A.ay
A.e.n(s,B.a([A.ac,B.h(r,j,j,j,j,B.aI(j,j,x?A.y:A.cE,j,j,j,j,j,j,j,j,14,j,j,A.bk,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.B(r).length!==0){o=B.a([A.S],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aOG(t,m,A.f.B(r),l,j))
else o.push(new C.aOF(t,m,A.f.B(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.MS(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c3)
x=k.w
if(x!=null&&i.x==="published")h.push(B.aM(D.cg2,x,j))
A.e.n(s,B.a([A.S,B.J(h,A.u,A.h,A.k,0,j)],p))}return B.y(j,B.x(s,A.G,A.h,A.k),A.r,j,j,u,j,j,j,w,j,j,j)}}
C.aN8.prototype={
t(d){var x=null,w=this.d,v=B.aZ(A.eY,w?A.y:A.aoa,x,x,13),u=B.aF(x,x,w?4:3)
return B.J(B.a([v,u,B.h(""+this.c+",0",x,x,x,x,B.aI(x,x,A.y,x,x,x,x,x,x,x,x,w?12:13,x,x,A.F,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.u,A.h,A.I,0,x)}}
C.aOF.prototype={
t(d){var x=this,w=null,v=B.y(w,w,A.r,w,w,new B.R(D.akd,w,w,B.a5(2),w,w,A.z),w,w,D.atW,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.d3(1,A.b5,B.h(x.r?"A tua resposta":u,1,A.V,w,w,A.iB,w,w),w),A.b7,B.aZ(A.hK,$.ay,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.b7,B.h(C.cFx(r),w,w,w,w,H.IB,w,w)],t))
return new B.ts(B.J(B.a([v,B.a2(B.J(B.a([new B.cl(u,30,x.d,!1,!0,w),A.ab,B.a2(B.y(w,B.x(B.a([B.J(s,A.u,A.h,A.k,0,w),A.jo,B.h(x.e,w,w,w,w,D.c88,w,w)],t),A.G,A.h,A.k),A.r,w,w,D.age,w,w,w,D.asx,w,w,w),1)],t),A.G,A.h,A.k,0,w),1)],t),A.E,A.h,A.k,0,w),w)}}
C.aOG.prototype={
t(d){var x,w=this,v=null,u=B.a5(18),t=B.aV(A.bg,1),s=w.c,r=y.e
s=B.a([B.J(B.a([new B.cl(s,24,w.d,!1,!0,v),A.ab,new B.d3(1,A.b5,B.h(s,1,A.V,v,v,A.dD,v,v),v),A.bY1,B.aZ(A.hK,$.ay,"Verificado",v,16),A.ab,B.y(v,D.cbP,A.r,v,v,new B.R(A.du,v,v,B.a5(999),v,v,A.z),v,v,v,A.Db,v,v,v)],r),A.u,A.h,A.k,0,v),A.aD,B.h(w.e,v,v,v,v,G.IA,A.hX,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.aD,B.h("Respondeu em "+F.fL[B.ap(x)-1]+" "+B.az(x),v,v,v,v,A.bl,v,v)],r))
return B.y(v,B.x(s,A.G,A.h,A.k),A.r,v,v,new B.R(A.t,v,t,u,v,v,A.z),v,v,v,A.eT,v,v,1/0)}}
var z=a.updateTypes([])
C.bvs.prototype={
$0(){return B.ae(this.a).ad("/u/"+B.p(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.G,[C.a8A,C.aN8,C.aOF,C.aOG])
w(C.bvs,B.bR)})()
B.bG(b.typeUniverse,JSON.parse('{"a8A":{"G":[],"e":[],"f":[]},"aN8":{"G":[],"e":[],"f":[]},"aOF":{"G":[],"e":[],"f":[]},"aOG":{"G":[],"e":[],"f":[]}}'))
var y={h:B.C("r<c>"),e:B.C("r<e>"),a:B.C("M?")};(function constants(){D.aeX=new B.cJ(A.fR,E.kX,E.kX,E.kX)
D.age=new B.R(A.an,null,null,D.aeX,null,null,A.z)
D.akd=new B.Y(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.C)
D.Mq=new B.Y(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.C)
D.asx=new B.a0(12,9,12,10)
D.atW=new B.a0(21,0,12,18)
D.NU=new B.a0(8,2,8,2)
D.P8=new B.b0(A.fI,14,A.Y,null,null,null)
D.c88=new B.P(!0,A.y,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbP=new B.E("Parceiro",null,A.jv,null,null,null,null,null,null,null)
D.cg2=new B.E("Denunciar",null,A.dD,null,null,null,null,null,null,null)})()};
(a=>{a["5xEGmtVemX0vnGbDaofzekDQl0U="]=a.current})($__dart_deferred_initializers__);