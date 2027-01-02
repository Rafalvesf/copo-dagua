((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,C={
cQn(d){return A.f.aQ(A.l.k(B.aw(d)),2,"0")+"/"+A.f.aQ(A.l.k(B.ai(d)),2,"0")+"/"+B.aB(d)},
e2w(d){var x,w,v=A.l.aO(new B.aa(Date.now(),0,!1).cc(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.k.ek(v/30)+" meses"
x=A.k.ek(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
aaz:function aaz(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bzO:function bzO(d,e){this.a=d
this.b=e},
aQG:function aQG(d,e,f){this.c=d
this.d=e
this.a=f},
aSg:function aSg(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aSh:function aSh(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,F,G,H,E
B=c[0]
A=c[2]
C=a.updateHolder(c[191],C)
D=c[237]
F=c[439]
G=c[397]
H=c[406]
E=c[454]
C.aaz.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.e2w(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cQn(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.o(w)+" convidados")
v=A.e.Y(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gI(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(A.df[B.ai(w)-1]+" "+B.aB(w))
x=A.e.Y(x,", ")
v=x}else{x=C.cQn(i.f)
v=x}x=k.x
w=x?A.k1:A.bp
if(x)u=A.qr
else{u=B.Y(22)
u=new B.P(A.u,j,B.aY(A.be,A.K,1),u,j,j,A.y)}t=!h
s=t&&i.y!=null?new C.bzO(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.cY(1,A.b0,B.f(r,1,A.O,j,j,A.Z,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([H.aak,D.QI],p))
s=B.a([B.U(B.ax(B.E(B.a([new B.cm(r,q,i.Q,!1,!0,j),A.ag,B.U(B.x(B.a([B.E(o,A.t,A.h,A.i,0,j),B.f(v,j,j,j,j,A.J,j,j)],p),A.F,A.h,A.i),1)],p),A.t,A.h,A.i,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.a8,new C.aQG(i.d,x,j)],p))
s=B.a([B.E(s,A.t,A.h,A.i,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b1(n<=q?A.dM:A.fD,D.NW,j,j,18))
if(h)A.e.n(r,B.a([A.a8,B.f(C.cQn(i.f),j,j,j,j,A.J,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bK.cp(0.12):A.ah
m=B.Y(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.a8,B.w(j,B.f(l,j,j,j,j,B.aL(j,j,q?A.bK:A.a0,j,j,j,j,j,j,j,j,10,j,j,A.D,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.n,j,j,new B.P(o,j,j,m,j,j,A.y),j,j,j,D.Pw,j,j,j)],p))}A.e.n(s,B.a([A.ad,B.E(r,A.t,A.h,A.i,0,j)],p))}r=i.e
if(r!=null&&A.f.B(r).length!==0){r=A.f.B(r)
q=x?A.hS:A.aA
A.e.n(s,B.a([A.ad,B.f(r,j,j,j,j,B.aL(j,j,x?A.z:A.c9,j,j,j,j,j,j,j,j,14,j,j,A.bn,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.B(r).length!==0){o=B.a([A.V],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aSh(t,m,A.f.B(r),l,j))
else o.push(new C.aSg(t,m,A.f.B(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.O1(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c8)
x=k.w
if(x!=null&&i.x==="published")h.push(B.ax(D.ckk,x,j))
A.e.n(s,B.a([A.V,B.E(h,A.t,A.h,A.i,0,j)],p))}return B.w(j,B.x(s,A.F,A.h,A.i),A.n,j,j,u,j,j,j,w,j,j,j)}}
C.aQG.prototype={
t(d){var x=null,w=this.d,v=B.b1(A.dM,w?A.z:A.apQ,x,x,13),u=B.aA(x,x,w?4:3)
return B.E(B.a([v,u,B.f(""+this.c+",0",x,x,x,x,B.aL(x,x,A.z,x,x,x,x,x,x,x,x,w?12:13,x,x,A.D,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.t,A.h,A.I,0,x)}}
C.aSg.prototype={
t(d){var x=this,w=null,v=B.w(w,w,A.n,w,w,new B.P(D.am8,w,w,B.Y(2),w,w,A.y),w,w,D.avw,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.cY(1,A.b0,B.f(x.r?"A tua resposta":u,1,A.O,w,w,A.hf,w,w),w),A.bc,B.b1(A.i5,$.aJ,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.bc,B.f(C.cQn(r),w,w,w,w,G.Ad,w,w)],t))
return new B.md(B.E(B.a([v,B.U(B.E(B.a([new B.cm(u,30,x.d,!1,!0,w),A.a8,B.U(B.w(w,B.x(B.a([B.E(s,A.t,A.h,A.i,0,w),A.kq,B.f(x.e,w,w,w,w,D.cbQ,w,w)],t),A.F,A.h,A.i),A.n,w,w,D.aim,w,w,w,D.au9,w,w,w),1)],t),A.F,A.h,A.i,0,w),1)],t),A.B,A.h,A.i,0,w),w)}}
C.aSh.prototype={
t(d){var x,w=this,v=null,u=B.Y(18),t=B.aY(A.be,A.K,1),s=w.c,r=y.e
s=B.a([B.E(B.a([new B.cm(s,24,w.d,!1,!0,v),A.a8,new B.cY(1,A.b0,B.f(s,1,A.O,v,v,A.d9,v,v),v),A.Jh,B.b1(A.i5,$.aJ,"Verificado",v,16),A.a8,B.w(v,D.cfM,A.n,v,v,new B.P(A.dZ,v,v,B.Y(999),v,v,A.y),v,v,v,A.vT,v,v,v)],r),A.t,A.h,A.i,0,v),A.ax,B.f(w.e,v,v,v,v,F.Ac,A.hS,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.ax,B.f("Respondeu em "+A.df[B.ai(x)-1]+" "+B.aB(x),v,v,v,v,A.bC,v,v)],r))
return B.w(v,B.x(s,A.F,A.h,A.i),A.n,v,v,new B.P(A.u,v,t,u,v,v,A.y),v,v,v,A.eX,v,v,1/0)}}
var z=a.updateTypes([])
C.bzO.prototype={
$0(){return B.ad(this.a).ah("/u/"+B.o(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.F,[C.aaz,C.aQG,C.aSg,C.aSh])
w(C.bzO,B.bP)})()
B.bA(b.typeUniverse,JSON.parse('{"aaz":{"F":[],"e":[],"h":[]},"aQG":{"F":[],"e":[],"h":[]},"aSg":{"F":[],"e":[],"h":[]},"aSh":{"F":[],"e":[],"h":[]}}'))
var y={h:B.A("r<c>"),e:B.A("r<e>"),a:B.A("O?")};(function constants(){D.agZ=new B.cp(A.fF,E.ly,E.ly,E.ly)
D.aim=new B.P(A.ah,null,null,D.agZ,null,null,A.y)
D.am8=new B.a6(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.H)
D.NW=new B.a6(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.H)
D.au9=new B.a_(12,9,12,10)
D.avw=new B.a_(21,0,12,18)
D.Pw=new B.a_(8,2,8,2)
D.QI=new B.aZ(A.eZ,14,A.a0,null,null,null)
D.cbQ=new B.Q(!0,A.z,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfM=new B.C("Parceiro",null,A.jG,null,null,null,null,null,null,null)
D.ckk=new B.C("Denunciar",null,A.d9,null,null,null,null,null,null,null)})()};
(a=>{a["2bFyP95YIiL0G1sN6/2v09Hanb0="]=a.current})($__dart_deferred_initializers__);