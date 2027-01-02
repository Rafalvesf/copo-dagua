((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,C={
cQ5(d){return A.f.aQ(A.l.k(B.aw(d)),2,"0")+"/"+A.f.aQ(A.l.k(B.aj(d)),2,"0")+"/"+B.aA(d)},
e2b(d){var x,w,v=A.l.aO(new B.aa(Date.now(),0,!1).cc(d).a,864e8)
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
bzS:function bzS(d,e){this.a=d
this.b=e},
aQE:function aQE(d,e,f){this.c=d
this.d=e
this.a=f},
aSe:function aSe(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aSf:function aSf(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,F,G,H,E
B=c[0]
A=c[2]
C=a.updateHolder(c[189],C)
D=c[233]
F=c[431]
G=c[393]
H=c[402]
E=c[447]
C.aaz.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.e2b(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cQ5(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.p(w)+" convidados")
v=A.e.a_(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gI(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(A.dd[B.aj(w)-1]+" "+B.aA(w))
x=A.e.a_(x,", ")
v=x}else{x=C.cQ5(i.f)
v=x}x=k.x
w=x?A.k1:A.bo
if(x)u=A.qn
else{u=B.Z(22)
u=new B.Q(A.u,j,B.aY(A.bd,A.J,1),u,j,j,A.z)}t=!h
s=t&&i.y!=null?new C.bzS(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.cY(1,A.b_,B.f(r,1,A.O,j,j,A.a1,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([H.aaa,D.QB],p))
s=B.a([B.V(B.ax(B.G(B.a([new B.co(r,q,i.Q,!1,!0,j),A.ag,B.V(B.w(B.a([B.G(o,A.t,A.h,A.i,0,j),B.f(v,j,j,j,j,A.K,j,j)],p),A.F,A.h,A.i),1)],p),A.t,A.h,A.i,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.a8,new C.aQE(i.d,x,j)],p))
s=B.a([B.G(s,A.t,A.h,A.i,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b1(n<=q?A.eg:A.f_,D.NO,j,j,18))
if(h)A.e.n(r,B.a([A.a8,B.f(C.cQ5(i.f),j,j,j,j,A.K,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bJ.cp(0.12):A.ah
m=B.Z(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.a8,B.x(j,B.f(l,j,j,j,j,B.aK(j,j,q?A.bJ:A.a_,j,j,j,j,j,j,j,j,10,j,j,A.D,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.n,j,j,new B.Q(o,j,j,m,j,j,A.z),j,j,j,D.Pp,j,j,j)],p))}A.e.n(s,B.a([A.af,B.G(r,A.t,A.h,A.i,0,j)],p))}r=i.e
if(r!=null&&A.f.B(r).length!==0){r=A.f.B(r)
q=x?A.ih:A.az
A.e.n(s,B.a([A.af,B.f(r,j,j,j,j,B.aK(j,j,x?A.y:A.c9,j,j,j,j,j,j,j,j,14,j,j,A.bn,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.B(r).length!==0){o=B.a([A.V],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aSf(t,m,A.f.B(r),l,j))
else o.push(new C.aSe(t,m,A.f.B(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.O0(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c8)
x=k.w
if(x!=null&&i.x==="published")h.push(B.ax(D.ck5,x,j))
A.e.n(s,B.a([A.V,B.G(h,A.t,A.h,A.i,0,j)],p))}return B.x(j,B.w(s,A.F,A.h,A.i),A.n,j,j,u,j,j,j,w,j,j,j)}}
C.aQE.prototype={
t(d){var x=null,w=this.d,v=B.b1(A.eg,w?A.y:A.apL,x,x,13),u=B.az(x,x,w?4:3)
return B.G(B.a([v,u,B.f(""+this.c+",0",x,x,x,x,B.aK(x,x,A.y,x,x,x,x,x,x,x,x,w?12:13,x,x,A.D,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.t,A.h,A.I,0,x)}}
C.aSe.prototype={
t(d){var x=this,w=null,v=B.x(w,w,A.n,w,w,new B.Q(D.alW,w,w,B.Z(2),w,w,A.z),w,w,D.avr,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.cY(1,A.b_,B.f(x.r?"A tua resposta":u,1,A.O,w,w,A.ik,w,w),w),A.b8,B.b1(A.i0,$.aJ,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.b8,B.f(C.cQ5(r),w,w,w,w,G.Ab,w,w)],t))
return new B.mc(B.G(B.a([v,B.V(B.G(B.a([new B.co(u,30,x.d,!1,!0,w),A.a8,B.V(B.x(w,B.w(B.a([B.G(s,A.t,A.h,A.i,0,w),A.kq,B.f(x.e,w,w,w,w,D.cbG,w,w)],t),A.F,A.h,A.i),A.n,w,w,D.aia,w,w,w,D.au4,w,w,w),1)],t),A.F,A.h,A.i,0,w),1)],t),A.B,A.h,A.i,0,w),w)}}
C.aSf.prototype={
t(d){var x,w=this,v=null,u=B.Z(18),t=B.aY(A.bd,A.J,1),s=w.c,r=y.e
s=B.a([B.G(B.a([new B.co(s,24,w.d,!1,!0,v),A.a8,new B.cY(1,A.b_,B.f(s,1,A.O,v,v,A.d7,v,v),v),A.c_N,B.b1(A.i0,$.aJ,"Verificado",v,16),A.a8,B.x(v,D.cfA,A.n,v,v,new B.Q(A.dW,v,v,B.Z(999),v,v,A.z),v,v,v,A.vQ,v,v,v)],r),A.t,A.h,A.i,0,v),A.ay,B.f(w.e,v,v,v,v,F.Aa,A.ih,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.ay,B.f("Respondeu em "+A.dd[B.aj(x)-1]+" "+B.aA(x),v,v,v,v,A.bB,v,v)],r))
return B.x(v,B.w(s,A.F,A.h,A.i),A.n,v,v,new B.Q(A.u,v,t,u,v,v,A.z),v,v,v,A.fe,v,v,1/0)}}
var z=a.updateTypes([])
C.bzS.prototype={
$0(){return B.ad(this.a).ah("/u/"+B.p(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.E,[C.aaz,C.aQE,C.aSe,C.aSf])
w(C.bzS,B.bQ)})()
B.bB(b.typeUniverse,JSON.parse('{"aaz":{"E":[],"e":[],"h":[]},"aQE":{"E":[],"e":[],"h":[]},"aSe":{"E":[],"e":[],"h":[]},"aSf":{"E":[],"e":[],"h":[]}}'))
var y={h:B.B("r<c>"),e:B.B("r<e>"),a:B.B("O?")};(function constants(){D.agN=new B.cA(A.fE,E.ly,E.ly,E.ly)
D.aia=new B.Q(A.ah,null,null,D.agN,null,null,A.z)
D.alW=new B.a4(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.H)
D.NO=new B.a4(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.H)
D.au4=new B.a0(12,9,12,10)
D.avr=new B.a0(21,0,12,18)
D.Pp=new B.a0(8,2,8,2)
D.QB=new B.b_(A.eZ,14,A.a_,null,null,null)
D.cbG=new B.P(!0,A.y,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfA=new B.D("Parceiro",null,A.jG,null,null,null,null,null,null,null)
D.ck5=new B.D("Denunciar",null,A.d7,null,null,null,null,null,null,null)})()};
(a=>{a["Xq3u2MG4aDzkii17LQWY8KIzHZY="]=a.current})($__dart_deferred_initializers__);