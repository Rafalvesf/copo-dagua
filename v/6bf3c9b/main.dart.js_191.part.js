((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,F,C={
cEk(d){return A.f.aO(A.j.k(B.aw(d)),2,"0")+"/"+A.f.aO(A.j.k(B.aq(d)),2,"0")+"/"+B.aC(d)},
dNU(d){var x,w,v=A.j.aL(new B.ab(Date.now(),0,!1).cd(d).a,864e8)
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
buW:function buW(d,e){this.a=d
this.b=e},
aMJ:function aMJ(d,e,f){this.c=d
this.d=e
this.a=f},
aOe:function aOe(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aOf:function aOf(d,e,f,g,h){var _=this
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
if(h){x=B.a([C.dNU(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cEk(w))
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
v=x}else{x=C.cEk(i.f)
v=x}x=k.x
w=x?A.hC:A.bu
if(x)u=A.mQ
else{u=B.a4(22)
u=new B.Q(A.t,j,B.aW(A.bd,1),u,j,j,A.z)}t=!h
s=t&&i.y!=null?new C.buW(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.dc(1,A.be,B.h(r,1,A.a1,j,j,A.a8,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([K.yM,D.P3],p))
s=B.a([B.a5(B.aO(B.M(B.a([new B.cg(r,q,i.Q,!1,!0,j),A.ac,B.a5(B.x(B.a([B.M(o,A.u,A.h,A.l,0,j),B.h(v,j,j,j,j,A.L,j,j)],p),A.G,A.h,A.l),1)],p),A.u,A.h,A.l,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.ab,new C.aMJ(i.d,x,j)],p))
s=B.a([B.M(s,A.u,A.h,A.l,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b_(n<=q?A.fi:A.eC,D.Mf,j,j,18))
if(h)A.e.n(r,B.a([A.ab,B.h(C.cEk(i.f),j,j,j,j,A.L,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bW.c3(0.12):A.ap
m=B.a4(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.ab,B.A(j,B.h(l,j,j,j,j,B.aH(j,j,q?A.bW:A.X,j,j,j,j,j,j,j,j,10,j,j,A.F,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.r,j,j,new B.Q(o,j,j,m,j,j,A.z),j,j,j,D.NS,j,j,j)],p))}A.e.n(s,B.a([A.ad,B.M(r,A.u,A.h,A.l,0,j)],p))}r=i.e
if(r!=null&&A.f.C(r).length!==0){r=A.f.C(r)
q=x?A.ip:A.ax
A.e.n(s,B.a([A.ad,B.h(r,j,j,j,j,B.aH(j,j,x?A.x:A.cx,j,j,j,j,j,j,j,j,14,j,j,A.bm,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.C(r).length!==0){o=B.a([A.S],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aOf(t,m,A.f.C(r),l,j))
else o.push(new C.aOe(t,m,A.f.C(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.MH(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c7)
x=k.w
if(x!=null&&i.x==="published")h.push(B.aO(D.ceF,x,j))
A.e.n(s,B.a([A.S,B.M(h,A.u,A.h,A.l,0,j)],p))}return B.A(j,B.x(s,A.G,A.h,A.l),A.r,j,j,u,j,j,j,w,j,j,j)}}
C.aMJ.prototype={
t(d){var x=null,w=this.d,v=B.b_(A.fi,w?A.x:H.anS,x,x,13),u=B.aG(x,x,w?4:3)
return B.M(B.a([v,u,B.h(""+this.c+",0",x,x,x,x,B.aH(x,x,A.x,x,x,x,x,x,x,x,x,w?12:13,x,x,A.F,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.u,A.h,A.I,0,x)}}
C.aOe.prototype={
t(d){var x=this,w=null,v=B.A(w,w,A.r,w,w,new B.Q(D.ajV,w,w,B.a4(2),w,w,A.z),w,w,D.atr,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.dc(1,A.be,B.h(x.r?"A tua resposta":u,1,A.a1,w,w,A.jp,w,w),w),A.bf,B.b_(A.hH,$.ay,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.bf,B.h(C.cEk(r),w,w,w,w,I.Is,w,w)],t))
return new B.tm(B.M(B.a([v,B.a5(B.M(B.a([new B.cg(u,30,x.d,!1,!0,w),A.ab,B.a5(B.A(w,B.x(B.a([B.M(s,A.u,A.h,A.l,0,w),A.jh,B.h(x.e,w,w,w,w,D.c6S,w,w)],t),A.G,A.h,A.l),A.r,w,w,D.afW,w,w,w,D.as5,w,w,w),1)],t),A.G,A.h,A.l,0,w),1)],t),A.E,A.h,A.l,0,w),w)}}
C.aOf.prototype={
t(d){var x,w=this,v=null,u=B.a4(18),t=B.aW(A.bd,1),s=w.c,r=y.e
s=B.a([B.M(B.a([new B.cg(s,24,w.d,!1,!0,v),A.ab,new B.dc(1,A.be,B.h(s,1,A.a1,v,v,A.dy,v,v),v),A.bWL,B.b_(A.hH,$.ay,"Verificado",v,16),A.ab,B.A(v,D.cax,A.r,v,v,new B.Q(A.d5,v,v,B.a4(999),v,v,A.z),v,v,v,A.CY,v,v,v)],r),A.u,A.h,A.l,0,v),A.aD,B.h(w.e,v,v,v,v,G.Ip,A.ip,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.aD,B.h("Respondeu em "+F.fG[B.aq(x)-1]+" "+B.aC(x),v,v,v,v,A.bk,v,v)],r))
return B.A(v,B.x(s,A.G,A.h,A.l),A.r,v,v,new B.Q(A.t,v,t,u,v,v,A.z),v,v,v,A.eR,v,v,1/0)}}
var z=a.updateTypes([])
C.buW.prototype={
$0(){return B.ae(this.a).ag("/u/"+B.p(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.G,[C.a8o,C.aMJ,C.aOe,C.aOf])
w(C.buW,B.bT)})()
B.bD(b.typeUniverse,JSON.parse('{"a8o":{"G":[],"e":[],"f":[]},"aMJ":{"G":[],"e":[],"f":[]},"aOe":{"G":[],"e":[],"f":[]},"aOf":{"G":[],"e":[],"f":[]}}'))
var y={h:B.B("r<c>"),e:B.B("r<e>"),a:B.B("L?")};(function constants(){D.aeE=new B.cI(A.fM,E.kT,E.kT,E.kT)
D.afW=new B.Q(A.ap,null,null,D.aeE,null,null,A.z)
D.ajV=new B.W(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.C)
D.Mf=new B.W(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.C)
D.as5=new B.a2(12,9,12,10)
D.atr=new B.a2(21,0,12,18)
D.NS=new B.a2(8,2,8,2)
D.P3=new B.b8(A.fB,14,A.X,null,null,null)
D.c6S=new B.O(!0,A.x,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cax=new B.F("Parceiro",null,A.jo,null,null,null,null,null,null,null)
D.ceF=new B.F("Denunciar",null,A.dy,null,null,null,null,null,null,null)})()};
(a=>{a["TnenCZz9LiEf0Unzwv8k2H6UArs="]=a.current})($__dart_deferred_initializers__);