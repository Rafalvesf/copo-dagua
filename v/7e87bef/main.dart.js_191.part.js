((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,C={
cJS(d){return A.f.aP(A.k.k(B.aw(d)),2,"0")+"/"+A.f.aP(A.k.k(B.ak(d)),2,"0")+"/"+B.aA(d)},
dVp(d){var x,w,v=A.k.aM(new B.aa(Date.now(),0,!1).cf(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.l.eT(v/30)+" meses"
x=A.l.eT(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
a9d:function a9d(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bwn:function bwn(d,e){this.a=d
this.b=e},
aOj:function aOj(d,e,f){this.c=d
this.d=e
this.a=f},
aPR:function aPR(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aPS:function aPS(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,F,G,H,E
B=c[0]
A=c[2]
C=a.updateHolder(c[181],C)
D=c[224]
F=c[417]
G=c[377]
H=c[386]
E=c[434]
C.a9d.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.dVp(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cJS(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.o(w)+" convidados")
v=A.e.Z(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gI(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(A.dh[B.ak(w)-1]+" "+B.aA(w))
x=A.e.Z(x,", ")
v=x}else{x=C.cJS(i.f)
v=x}x=k.x
w=x?A.jU:A.bo
if(x)u=A.pY
else{u=B.a4(22)
u=new B.R(A.u,j,B.aX(A.bi,1),u,j,j,A.z)}t=!h
s=t&&i.y!=null?new C.bwn(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.cX(1,A.b1,B.f(r,1,A.N,j,j,A.a3,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([H.a9g,D.PG],p))
s=B.a([B.W(B.az(B.G(B.a([new B.cd(r,q,i.Q,!1,!0,j),A.af,B.W(B.w(B.a([B.G(o,A.t,A.h,A.j,0,j),B.f(v,j,j,j,j,A.J,j,j)],p),A.G,A.h,A.j),1)],p),A.t,A.h,A.j,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.aa,new C.aOj(i.d,x,j)],p))
s=B.a([B.G(s,A.t,A.h,A.j,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b2(n<=q?A.eB:A.eT,D.MW,j,j,18))
if(h)A.e.n(r,B.a([A.aa,B.f(C.cJS(i.f),j,j,j,j,A.J,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bP.ck(0.12):A.ah
m=B.a4(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.aa,B.x(j,B.f(l,j,j,j,j,B.aK(j,j,q?A.bP:A.a_,j,j,j,j,j,j,j,j,10,j,j,A.D,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.q,j,j,new B.R(o,j,j,m,j,j,A.z),j,j,j,D.Ov,j,j,j)],p))}A.e.n(s,B.a([A.ae,B.G(r,A.t,A.h,A.j,0,j)],p))}r=i.e
if(r!=null&&A.f.B(r).length!==0){r=A.f.B(r)
q=x?A.ib:A.az
A.e.n(s,B.a([A.ae,B.f(r,j,j,j,j,B.aK(j,j,x?A.y:A.ca,j,j,j,j,j,j,j,j,14,j,j,A.bp,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.B(r).length!==0){o=B.a([A.V],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aPS(t,m,A.f.B(r),l,j))
else o.push(new C.aPR(t,m,A.f.B(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.N9(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c2)
x=k.w
if(x!=null&&i.x==="published")h.push(B.az(D.cin,x,j))
A.e.n(s,B.a([A.V,B.G(h,A.t,A.h,A.j,0,j)],p))}return B.x(j,B.w(s,A.G,A.h,A.j),A.q,j,j,u,j,j,j,w,j,j,j)}}
C.aOj.prototype={
t(d){var x=null,w=this.d,v=B.b2(A.eB,w?A.y:A.aoG,x,x,13),u=B.aB(x,x,w?4:3)
return B.G(B.a([v,u,B.f(""+this.c+",0",x,x,x,x,B.aK(x,x,A.y,x,x,x,x,x,x,x,x,w?12:13,x,x,A.D,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.t,A.h,A.I,0,x)}}
C.aPR.prototype={
t(d){var x=this,w=null,v=B.x(w,w,A.q,w,w,new B.R(D.akP,w,w,B.a4(2),w,w,A.z),w,w,D.aup,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.cX(1,A.b1,B.f(x.r?"A tua resposta":u,1,A.N,w,w,A.ie,w,w),w),A.be,B.b2(A.hZ,$.aI,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.be,B.f(C.cJS(r),w,w,w,w,G.zJ,w,w)],t))
return new B.lX(B.G(B.a([v,B.W(B.G(B.a([new B.cd(u,30,x.d,!1,!0,w),A.aa,B.W(B.x(w,B.w(B.a([B.G(s,A.t,A.h,A.j,0,w),A.kj,B.f(x.e,w,w,w,w,D.ca3,w,w)],t),A.G,A.h,A.j),A.q,w,w,D.aha,w,w,w,D.asZ,w,w,w),1)],t),A.G,A.h,A.j,0,w),1)],t),A.C,A.h,A.j,0,w),w)}}
C.aPS.prototype={
t(d){var x,w=this,v=null,u=B.a4(18),t=B.aX(A.bi,1),s=w.c,r=y.e
s=B.a([B.G(B.a([new B.cd(s,24,w.d,!1,!0,v),A.aa,new B.cX(1,A.b1,B.f(s,1,A.N,v,v,A.dm,v,v),v),A.bZj,B.b2(A.hZ,$.aI,"Verificado",v,16),A.aa,B.x(v,D.cdU,A.q,v,v,new B.R(A.dO,v,v,B.a4(999),v,v,A.z),v,v,v,A.Ds,v,v,v)],r),A.t,A.h,A.j,0,v),A.ax,B.f(w.e,v,v,v,v,F.zH,A.ib,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.ax,B.f("Respondeu em "+A.dh[B.ak(x)-1]+" "+B.aA(x),v,v,v,v,A.by,v,v)],r))
return B.x(v,B.w(s,A.G,A.h,A.j),A.q,v,v,new B.R(A.u,v,t,u,v,v,A.z),v,v,v,A.fw,v,v,1/0)}}
var z=a.updateTypes([])
C.bwn.prototype={
$0(){return B.ad(this.a).ag("/u/"+B.o(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.F,[C.a9d,C.aOj,C.aPR,C.aPS])
w(C.bwn,B.bQ)})()
B.bD(b.typeUniverse,JSON.parse('{"a9d":{"F":[],"e":[],"h":[]},"aOj":{"F":[],"e":[],"h":[]},"aPR":{"F":[],"e":[],"h":[]},"aPS":{"F":[],"e":[],"h":[]}}'))
var y={h:B.C("r<c>"),e:B.C("r<e>"),a:B.C("P?")};(function constants(){D.afU=new B.cq(A.fD,E.lj,E.lj,E.lj)
D.aha=new B.R(A.ah,null,null,D.afU,null,null,A.z)
D.akP=new B.a2(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.F)
D.MW=new B.a2(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.F)
D.asZ=new B.Y(12,9,12,10)
D.aup=new B.Y(21,0,12,18)
D.Ov=new B.Y(8,2,8,2)
D.PG=new B.aY(A.f7,14,A.a_,null,null,null)
D.ca3=new B.O(!0,A.y,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cdU=new B.D("Parceiro",null,A.jz,null,null,null,null,null,null,null)
D.cin=new B.D("Denunciar",null,A.dm,null,null,null,null,null,null,null)})()};
(a=>{a["goVwc7/SICgfSKg5QkGvaHkbVcg="]=a.current})($__dart_deferred_initializers__);