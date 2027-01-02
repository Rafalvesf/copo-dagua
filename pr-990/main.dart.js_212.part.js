((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,C={
cRA(d){return A.f.aF(A.l.j(B.as(d)),2,"0")+"/"+A.f.aF(A.l.j(B.ah(d)),2,"0")+"/"+B.aA(d)},
e2H(d){var x,w,v=A.l.aM(new B.a8(Date.now(),0,!1).cp(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.j.eo(v/30)+" meses"
x=A.j.eo(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
aa0:function aa0(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
by9:function by9(d,e){this.a=d
this.b=e},
aPp:function aPp(d,e,f){this.c=d
this.d=e
this.a=f},
aR1:function aR1(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aR2:function aR2(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,F,G,H,I,E
B=c[0]
A=c[2]
C=a.updateHolder(c[206],C)
D=c[432]
F=c[446]
G=c[438]
H=c[437]
I=c[259]
E=c[493]
C.aa0.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.e2H(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cRA(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.n(w)+" convidados")
v=A.e.a_(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gI(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(A.er[B.ah(w)-1]+" "+B.aA(w))
x=A.e.a_(x,", ")
v=x}else{x=C.cRA(i.f)
v=x}x=k.x
w=x?A.iL:A.bo
if(x)u=A.qG
else{u=B.V(22)
u=new B.J(A.u,j,B.aO(A.b9,A.K,1),u,j,j,A.y)}t=!h
s=t&&i.y!=null?new C.by9(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.cD(1,A.aQ,B.f(r,j,1,A.M,j,j,A.Q,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([H.aao,D.QL],p))
s=B.a([B.S(B.ap(B.y(B.a([new B.cm(r,q,i.Q,!1,!0,j),A.af,B.S(B.u(B.a([B.y(o,A.r,j,A.h,A.i,0,j),B.f(v,j,j,j,j,j,A.G,j,j)],p),A.A,j,A.h,A.i),1)],p),A.r,j,A.h,A.i,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.a7,new C.aPp(i.d,x,j)],p))
s=B.a([B.y(s,A.r,j,A.h,A.i,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b_(n<=q?A.dS:A.fU,D.O0,j,j,18))
if(h)A.e.n(r,B.a([A.a7,B.f(C.cRA(i.f),j,j,j,j,j,A.G,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bK.cl(0.12):A.ab
m=B.V(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.a7,B.t(j,B.f(l,j,j,j,j,j,B.aF(j,j,q?A.bK:A.a_,j,j,j,j,j,j,j,j,10,j,j,A.C,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.m,j,j,new B.J(o,j,j,m,j,j,A.y),j,j,j,I.Ee,j,j,j)],p))}A.e.n(s,B.a([A.ag,B.y(r,A.r,j,A.h,A.i,0,j)],p))}r=i.e
if(r!=null&&A.f.C(r).length!==0){r=A.f.C(r)
q=x?A.hY:A.aC
A.e.n(s,B.a([A.ag,B.f(r,j,j,j,j,j,B.aF(j,j,x?A.z:A.ce,j,j,j,j,j,j,j,j,14,j,j,A.bl,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.C(r).length!==0){o=B.a([A.R],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aR2(t,m,A.f.C(r),l,j))
else o.push(new C.aR1(t,m,A.f.C(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.NF(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c2)
x=k.w
if(x!=null&&i.x==="published")h.push(B.ap(D.cmT,x,j))
A.e.n(s,B.a([A.R,B.y(h,A.r,j,A.h,A.i,0,j)],p))}return B.t(j,B.u(s,A.A,j,A.h,A.i),A.m,j,j,u,j,j,j,w,j,j,j)}}
C.aPp.prototype={
t(d){var x=null,w=this.d,v=B.b_(A.dS,w?A.z:A.aq2,x,x,13),u=B.ay(x,x,w?4:3)
return B.y(B.a([v,u,B.f(""+this.c+",0",x,x,x,x,x,B.aF(x,x,A.z,x,x,x,x,x,x,x,x,w?12:13,x,x,A.C,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.r,x,A.h,A.I,0,x)}}
C.aR1.prototype={
t(d){var x=this,w=null,v=B.t(w,w,A.m,w,w,new B.J(D.aml,w,w,B.V(2),w,w,A.y),w,w,D.avP,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.cD(1,A.aQ,B.f(x.r?"A tua resposta":u,w,1,A.M,w,w,A.hs,w,w),w),A.b1,B.b_(A.ic,$.aJ,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.b1,B.f(C.cRA(r),w,w,w,w,w,G.K6,w,w)],t))
return new B.mt(B.y(B.a([v,B.S(B.y(B.a([new B.cm(u,30,x.d,!1,!0,w),A.a7,B.S(B.t(w,B.u(B.a([B.y(s,A.r,w,A.h,A.i,0,w),A.kA,B.f(x.e,w,w,w,w,w,D.cds,w,w)],t),A.A,w,A.h,A.i),A.m,w,w,D.aiI,w,w,w,D.aup,w,w,w),1)],t),A.A,w,A.h,A.i,0,w),1)],t),A.B,w,A.h,A.i,0,w),w)}}
C.aR2.prototype={
t(d){var x,w=this,v=null,u=B.V(18),t=B.aO(A.b9,A.K,1),s=w.c,r=y.e
s=B.a([B.y(B.a([new B.cm(s,24,w.d,!1,!0,v),A.a7,new B.cD(1,A.aQ,B.f(s,v,1,A.M,v,v,A.cZ,v,v),v),A.Jo,B.b_(A.ic,$.aJ,"Verificado",v,16),A.a7,B.t(v,D.chF,A.m,v,v,new B.J(A.e5,v,v,B.V(999),v,v,A.y),v,v,v,A.lb,v,v,v)],r),A.r,v,A.h,A.i,0,v),A.av,B.f(w.e,v,v,v,v,v,F.uc,A.hY,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.av,B.f("Respondeu em "+A.er[B.ah(x)-1]+" "+B.aA(x),v,v,v,v,v,A.bJ,v,v)],r))
return B.t(v,B.u(s,A.A,v,A.h,A.i),A.m,v,v,new B.J(A.u,v,t,u,v,v,A.y),v,v,v,A.dE,v,v,1/0)}}
var z=a.updateTypes([])
C.by9.prototype={
$0(){return B.aa(this.a).ae("/u/"+B.n(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.C,[C.aa0,C.aPp,C.aR1,C.aR2])
w(C.by9,B.bN)})()
B.bp(b.typeUniverse,JSON.parse('{"aa0":{"C":[],"e":[]},"aPp":{"C":[],"e":[]},"aR1":{"C":[],"e":[]},"aR2":{"C":[],"e":[]}}'))
var y={h:B.A("o<c>"),e:B.A("o<e>"),a:B.A("R?")};(function constants(){D.ahf=new B.cb(A.fW,E.lH,E.lH,E.lH)
D.aiI=new B.J(A.ab,null,null,D.ahf,null,null,A.y)
D.aml=new B.a5(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.J)
D.O0=new B.a5(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.J)
D.aup=new B.Y(12,9,12,10)
D.avP=new B.Y(21,0,12,18)
D.QL=new B.aU(A.eC,14,A.a_,null,null,null)
D.cds=new B.N(!0,A.z,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.chF=new B.z("Parceiro",null,A.jN,null,null,null,null,null,null,null)
D.cmT=new B.z("Denunciar",null,A.cZ,null,null,null,null,null,null,null)})()};
(a=>{a["3Btxci8D3qnfecvUqej6Ox7a6m8="]=a.current})($__dart_deferred_initializers__);