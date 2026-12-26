((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,F,C={
cEq(d){return A.f.aO(A.j.k(B.aw(d)),2,"0")+"/"+A.f.aO(A.j.k(B.aq(d)),2,"0")+"/"+B.aC(d)},
dO2(d){var x,w,v=A.j.aL(new B.ab(Date.now(),0,!1).cd(d).a,864e8)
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
bv_:function bv_(d,e){this.a=d
this.b=e},
aMO:function aMO(d,e,f){this.c=d
this.d=e
this.a=f},
aOj:function aOj(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aOk:function aOk(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,G,H,I,K,E
B=c[0]
A=c[2]
F=c[262]
C=a.updateHolder(c[175],C)
D=c[236]
G=c[423]
H=c[454]
I=c[387]
K=c[195]
E=c[437]
C.a8o.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.dO2(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cEq(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.p(w)+" convidados")
v=A.e.a0(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gJ(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(F.fG[B.aq(w)-1]+" "+B.aC(w))
x=A.e.a0(x,", ")
v=x}else{x=C.cEq(i.f)
v=x}x=k.x
w=x?A.hC:A.bu
if(x)u=A.mR
else{u=B.a2(22)
u=new B.Q(A.t,j,B.aV(A.be,1),u,j,j,A.z)}t=!h
s=t&&i.y!=null?new C.bv_(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.da(1,A.bc,B.h(r,1,A.a1,j,j,A.a6,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([K.yM,D.P5],p))
s=B.a([B.a5(B.aO(B.L(B.a([new B.ci(r,q,i.Q,!1,!0,j),A.ac,B.a5(B.x(B.a([B.L(o,A.u,A.h,A.l,0,j),B.h(v,j,j,j,j,A.L,j,j)],p),A.G,A.h,A.l),1)],p),A.u,A.h,A.l,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.ab,new C.aMO(i.d,x,j)],p))
s=B.a([B.L(s,A.u,A.h,A.l,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b_(n<=q?A.eW:A.eD,D.Mh,j,j,18))
if(h)A.e.n(r,B.a([A.ab,B.h(C.cEq(i.f),j,j,j,j,A.L,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bW.c3(0.12):A.ap
m=B.a2(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.ab,B.z(j,B.h(l,j,j,j,j,B.aH(j,j,q?A.bW:A.X,j,j,j,j,j,j,j,j,10,j,j,A.F,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.r,j,j,new B.Q(o,j,j,m,j,j,A.z),j,j,j,D.NT,j,j,j)],p))}A.e.n(s,B.a([A.ad,B.L(r,A.u,A.h,A.l,0,j)],p))}r=i.e
if(r!=null&&A.f.B(r).length!==0){r=A.f.B(r)
q=x?A.ir:A.ax
A.e.n(s,B.a([A.ad,B.h(r,j,j,j,j,B.aH(j,j,x?A.x:A.cr,j,j,j,j,j,j,j,j,14,j,j,A.bm,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.B(r).length!==0){o=B.a([A.S],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aOk(t,m,A.f.B(r),l,j))
else o.push(new C.aOj(t,m,A.f.B(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.MI(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c7)
x=k.w
if(x!=null&&i.x==="published")h.push(B.aO(D.ceL,x,j))
A.e.n(s,B.a([A.S,B.L(h,A.u,A.h,A.l,0,j)],p))}return B.z(j,B.x(s,A.G,A.h,A.l),A.r,j,j,u,j,j,j,w,j,j,j)}}
C.aMO.prototype={
t(d){var x=null,w=this.d,v=B.b_(A.eW,w?A.x:H.anS,x,x,13),u=B.aG(x,x,w?4:3)
return B.L(B.a([v,u,B.h(""+this.c+",0",x,x,x,x,B.aH(x,x,A.x,x,x,x,x,x,x,x,x,w?12:13,x,x,A.F,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.u,A.h,A.I,0,x)}}
C.aOj.prototype={
t(d){var x=this,w=null,v=B.z(w,w,A.r,w,w,new B.Q(D.ajV,w,w,B.a2(2),w,w,A.z),w,w,D.ats,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.da(1,A.bc,B.h(x.r?"A tua resposta":u,1,A.a1,w,w,A.jo,w,w),w),A.bf,B.b_(A.hH,$.ay,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.bf,B.h(C.cEq(r),w,w,w,w,I.Iu,w,w)],t))
return new B.to(B.L(B.a([v,B.a5(B.L(B.a([new B.ci(u,30,x.d,!1,!0,w),A.ab,B.a5(B.z(w,B.x(B.a([B.L(s,A.u,A.h,A.l,0,w),A.jg,B.h(x.e,w,w,w,w,D.c6Y,w,w)],t),A.G,A.h,A.l),A.r,w,w,D.afW,w,w,w,D.as6,w,w,w),1)],t),A.G,A.h,A.l,0,w),1)],t),A.E,A.h,A.l,0,w),w)}}
C.aOk.prototype={
t(d){var x,w=this,v=null,u=B.a2(18),t=B.aV(A.be,1),s=w.c,r=y.e
s=B.a([B.L(B.a([new B.ci(s,24,w.d,!1,!0,v),A.ab,new B.da(1,A.bc,B.h(s,1,A.a1,v,v,A.dn,v,v),v),A.bWQ,B.b_(A.hH,$.ay,"Verificado",v,16),A.ab,B.z(v,D.caD,A.r,v,v,new B.Q(A.d5,v,v,B.a2(999),v,v,A.z),v,v,v,A.CZ,v,v,v)],r),A.u,A.h,A.l,0,v),A.aA,B.h(w.e,v,v,v,v,G.Ir,A.ir,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.aA,B.h("Respondeu em "+F.fG[B.aq(x)-1]+" "+B.aC(x),v,v,v,v,A.bl,v,v)],r))
return B.z(v,B.x(s,A.G,A.h,A.l),A.r,v,v,new B.Q(A.t,v,t,u,v,v,A.z),v,v,v,A.eS,v,v,1/0)}}
var z=a.updateTypes([])
C.bv_.prototype={
$0(){return B.ae(this.a).ag("/u/"+B.p(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.G,[C.a8o,C.aMO,C.aOj,C.aOk])
w(C.bv_,B.bU)})()
B.bD(b.typeUniverse,JSON.parse('{"a8o":{"G":[],"e":[],"f":[]},"aMO":{"G":[],"e":[],"f":[]},"aOj":{"G":[],"e":[],"f":[]},"aOk":{"G":[],"e":[],"f":[]}}'))
var y={h:B.B("r<c>"),e:B.B("r<e>"),a:B.B("M?")};(function constants(){D.aeE=new B.cI(A.fM,E.kT,E.kT,E.kT)
D.afW=new B.Q(A.ap,null,null,D.aeE,null,null,A.z)
D.ajV=new B.X(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.C)
D.Mh=new B.X(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.C)
D.as6=new B.a3(12,9,12,10)
D.ats=new B.a3(21,0,12,18)
D.NT=new B.a3(8,2,8,2)
D.P5=new B.b6(A.fC,14,A.X,null,null,null)
D.c6Y=new B.O(!0,A.x,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.caD=new B.F("Parceiro",null,A.jn,null,null,null,null,null,null,null)
D.ceL=new B.F("Denunciar",null,A.dn,null,null,null,null,null,null,null)})()};
(a=>{a["YqtYlvgCKZzaDCWk2NcofGsFhOY="]=a.current})($__dart_deferred_initializers__);