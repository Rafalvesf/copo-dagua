((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,F,C={
cET(d){return A.f.aO(A.j.k(B.av(d)),2,"0")+"/"+A.f.aO(A.j.k(B.ao(d)),2,"0")+"/"+B.az(d)},
dOK(d){var x,w,v=A.j.aL(new B.aa(Date.now(),0,!1).cd(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.k.eO(v/30)+" meses"
x=A.k.eO(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
a8y:function a8y(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bvi:function bvi(d,e){this.a=d
this.b=e},
aMX:function aMX(d,e,f){this.c=d
this.d=e
this.a=f},
aOt:function aOt(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aOu:function aOu(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,G,H,I,E
B=c[0]
A=c[2]
F=c[260]
C=a.updateHolder(c[175],C)
D=c[233]
G=c[423]
H=c[386]
I=c[193]
E=c[435]
C.a8y.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.dOK(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cET(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.p(w)+" convidados")
v=A.e.a2(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gJ(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(F.fJ[B.ao(w)-1]+" "+B.az(w))
x=A.e.a2(x,", ")
v=x}else{x=C.cET(i.f)
v=x}x=k.x
w=x?A.i9:A.bw
if(x)u=A.mV
else{u=B.a5(22)
u=new B.R(A.t,j,B.aV(A.bf,1),u,j,j,A.z)}t=!h
s=t&&i.y!=null?new C.bvi(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.d6(1,A.b5,B.h(r,1,A.X,j,j,A.a6,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([I.yS,D.P2],p))
s=B.a([B.a3(B.aM(B.L(B.a([new B.cg(r,q,i.Q,!1,!0,j),A.ag,B.a3(B.x(B.a([B.L(o,A.u,A.h,A.l,0,j),B.h(v,j,j,j,j,A.L,j,j)],p),A.G,A.h,A.l),1)],p),A.u,A.h,A.l,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.ac,new C.aMX(i.d,x,j)],p))
s=B.a([B.L(s,A.u,A.h,A.l,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.aY(n<=q?A.eX:A.eD,D.Mk,j,j,18))
if(h)A.e.n(r,B.a([A.ac,B.h(C.cET(i.f),j,j,j,j,A.L,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bT.c3(0.12):A.ao
m=B.a5(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.ac,B.y(j,B.h(l,j,j,j,j,B.aI(j,j,q?A.bT:A.Y,j,j,j,j,j,j,j,j,10,j,j,A.F,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.r,j,j,new B.R(o,j,j,m,j,j,A.z),j,j,j,D.NO,j,j,j)],p))}A.e.n(s,B.a([A.ad,B.L(r,A.u,A.h,A.l,0,j)],p))}r=i.e
if(r!=null&&A.f.B(r).length!==0){r=A.f.B(r)
q=x?A.hX:A.ay
A.e.n(s,B.a([A.ad,B.h(r,j,j,j,j,B.aI(j,j,x?A.y:A.cD,j,j,j,j,j,j,j,j,14,j,j,A.bn,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.B(r).length!==0){o=B.a([A.U],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aOu(t,m,A.f.B(r),l,j))
else o.push(new C.aOt(t,m,A.f.B(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.MP(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c3)
x=k.w
if(x!=null&&i.x==="published")h.push(B.aM(D.cfC,x,j))
A.e.n(s,B.a([A.U,B.L(h,A.u,A.h,A.l,0,j)],p))}return B.y(j,B.x(s,A.G,A.h,A.l),A.r,j,j,u,j,j,j,w,j,j,j)}}
C.aMX.prototype={
t(d){var x=null,w=this.d,v=B.aY(A.eX,w?A.y:A.ao0,x,x,13),u=B.aG(x,x,w?4:3)
return B.L(B.a([v,u,B.h(""+this.c+",0",x,x,x,x,B.aI(x,x,A.y,x,x,x,x,x,x,x,x,w?12:13,x,x,A.F,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.u,A.h,A.J,0,x)}}
C.aOt.prototype={
t(d){var x=this,w=null,v=B.y(w,w,A.r,w,w,new B.R(D.ak3,w,w,B.a5(2),w,w,A.z),w,w,D.atL,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.d6(1,A.b5,B.h(x.r?"A tua resposta":u,1,A.X,w,w,A.jr,w,w),w),A.bg,B.aY(A.hJ,$.ay,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.bg,B.h(C.cET(r),w,w,w,w,H.Iw,w,w)],t))
return new B.to(B.L(B.a([v,B.a3(B.L(B.a([new B.cg(u,30,x.d,!1,!0,w),A.ac,B.a3(B.y(w,B.x(B.a([B.L(s,A.u,A.h,A.l,0,w),A.jj,B.h(x.e,w,w,w,w,D.c7I,w,w)],t),A.G,A.h,A.l),A.r,w,w,D.ag4,w,w,w,D.asl,w,w,w),1)],t),A.G,A.h,A.l,0,w),1)],t),A.E,A.h,A.l,0,w),w)}}
C.aOu.prototype={
t(d){var x,w=this,v=null,u=B.a5(18),t=B.aV(A.bf,1),s=w.c,r=y.e
s=B.a([B.L(B.a([new B.cg(s,24,w.d,!1,!0,v),A.ac,new B.d6(1,A.b5,B.h(s,1,A.X,v,v,A.dy,v,v),v),A.bXB,B.aY(A.hJ,$.ay,"Verificado",v,16),A.ac,B.y(v,D.cbq,A.r,v,v,new B.R(A.dq,v,v,B.a5(999),v,v,A.z),v,v,v,A.D7,v,v,v)],r),A.u,A.h,A.l,0,v),A.aC,B.h(w.e,v,v,v,v,G.Iv,A.hX,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.aC,B.h("Respondeu em "+F.fJ[B.ao(x)-1]+" "+B.az(x),v,v,v,v,A.bk,v,v)],r))
return B.y(v,B.x(s,A.G,A.h,A.l),A.r,v,v,new B.R(A.t,v,t,u,v,v,A.z),v,v,v,A.eS,v,v,1/0)}}
var z=a.updateTypes([])
C.bvi.prototype={
$0(){return B.ae(this.a).ag("/u/"+B.p(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.G,[C.a8y,C.aMX,C.aOt,C.aOu])
w(C.bvi,B.bQ)})()
B.bD(b.typeUniverse,JSON.parse('{"a8y":{"G":[],"e":[],"f":[]},"aMX":{"G":[],"e":[],"f":[]},"aOt":{"G":[],"e":[],"f":[]},"aOu":{"G":[],"e":[],"f":[]}}'))
var y={h:B.B("r<c>"),e:B.B("r<e>"),a:B.B("N?")};(function constants(){D.aeN=new B.cI(A.fP,E.kT,E.kT,E.kT)
D.ag4=new B.R(A.ao,null,null,D.aeN,null,null,A.z)
D.ak3=new B.X(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.C)
D.Mk=new B.X(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.C)
D.asl=new B.a1(12,9,12,10)
D.atL=new B.a1(21,0,12,18)
D.NO=new B.a1(8,2,8,2)
D.P2=new B.b3(A.fF,14,A.Y,null,null,null)
D.c7I=new B.O(!0,A.y,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbq=new B.E("Parceiro",null,A.jq,null,null,null,null,null,null,null)
D.cfC=new B.E("Denunciar",null,A.dy,null,null,null,null,null,null,null)})()};
(a=>{a["JSEstx4C/Ai+1X/WW4WdCBVasr0="]=a.current})($__dart_deferred_initializers__);