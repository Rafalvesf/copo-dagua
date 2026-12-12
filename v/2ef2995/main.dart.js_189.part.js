((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,F,C={
cEf(d){return A.f.aP(A.j.k(B.ax(d)),2,"0")+"/"+A.f.aP(A.j.k(B.ap(d)),2,"0")+"/"+B.aD(d)},
dNM(d){var x,w,v=A.j.aO(new B.ab(Date.now(),0,!1).cc(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.k.eO(v/30)+" meses"
x=A.k.eO(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
a8p:function a8p(d,e,f,g,h,i,j,k){var _=this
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
aMN:function aMN(d,e,f){this.c=d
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
F=c[264]
C=a.updateHolder(c[177],C)
D=c[238]
G=c[383]
H=c[196]
I=c[185]
K=c[229]
E=c[434]
C.a8p.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.dNM(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cEf(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.p(w)+" convidados")
v=A.e.a1(x," \xb7 ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gJ(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(F.fE[B.ap(w)-1]+" "+B.aD(w))
x=A.e.a1(x," \xb7 ")
v=x}else{x=C.cEf(i.f)
v=x}x=k.x
w=x?A.hx:A.bt
u=x?A.mQ:new B.O(A.t,j,j,B.X(22),j,j,A.y)
t=!h
s=t&&i.y!=null?new C.bv2(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.dg(1,A.bd,B.h(r,1,A.a1,j,j,A.ab,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([H.yM,D.P1],p))
s=B.a([B.a5(B.aO(B.N(B.a([new B.cg(r,q,i.Q,!1,!0,j),A.ag,B.a5(B.w(B.a([B.N(o,A.u,A.h,A.l,0,j),B.h(v,j,j,j,j,A.L,j,j)],p),A.G,A.h,A.l),1)],p),A.u,A.h,A.l,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.ac,new C.aMN(i.d,x,j)],p))
s=B.a([B.N(s,A.u,A.h,A.l,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b4(n<=q?A.fA:A.eB,D.Mb,j,j,18))
if(h)A.e.n(r,B.a([A.ac,B.h(C.cEf(i.f),j,j,j,j,A.L,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bW.c7(0.12):A.ad
m=B.X(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.ac,B.B(j,B.h(l,j,j,j,j,B.aI(j,j,q?A.bW:A.V,j,j,j,j,j,j,j,j,10,j,j,A.F,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.r,j,j,new B.O(o,j,j,m,j,j,A.y),j,j,j,D.NJ,j,j,j)],p))}A.e.n(s,B.a([A.af,B.N(r,A.u,A.h,A.l,0,j)],p))}r=i.e
if(r!=null&&A.f.C(r).length!==0){r=A.f.C(r)
q=x?A.ir:A.ay
A.e.n(s,B.a([A.af,B.h(r,j,j,j,j,B.aI(j,j,x?A.z:A.cn,j,j,j,j,j,j,j,j,14,j,j,A.bm,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.C(r).length!==0){o=B.a([A.U],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aOk(t,m,A.f.C(r),l,j))
else o.push(new C.aOj(t,m,A.f.C(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.MD(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.cc)
x=k.w
if(x!=null&&i.x==="published")h.push(B.aO(D.cff,x,j))
A.e.n(s,B.a([A.U,B.N(h,A.u,A.h,A.l,0,j)],p))}return B.B(j,B.w(s,A.G,A.h,A.l),A.r,j,j,u,j,j,j,w,j,j,j)}}
C.aMN.prototype={
t(d){var x=null,w=this.d,v=I.a4M("M12 2l3 6.5 7 .9-5.1 4.8 1.3 7L12 17.8 5.8 21.2l1.3-7L2 9.4l7-.9z",K.cQ,w?A.z:A.anS,!0,13,2),u=B.aG(x,x,w?4:3)
return B.N(B.a([v,u,B.h(""+this.c+",0",x,x,x,x,B.aI(x,x,A.z,x,x,x,x,x,x,x,x,w?12:13,x,x,A.F,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.u,A.h,A.I,0,x)}}
C.aOj.prototype={
t(d){var x=this,w=null,v=B.B(w,w,A.r,w,w,new B.O(D.ajU,w,w,B.X(2),w,w,A.y),w,w,D.att,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.dg(1,A.bd,B.h(x.r?"A tua resposta":u,1,A.a1,w,w,A.kh,w,w),w),A.bg,B.b4(A.hC,$.ay,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.bg,B.h(C.cEf(r),w,w,w,w,G.Is,w,w)],t))
return new B.tn(B.N(B.a([v,B.a5(B.N(B.a([new B.cg(u,30,x.d,!1,!0,w),A.ac,B.a5(B.B(w,B.w(B.a([B.N(s,A.u,A.h,A.l,0,w),A.je,B.h(x.e,w,w,w,w,D.c7r,w,w)],t),A.G,A.h,A.l),A.r,w,w,D.afW,w,w,w,D.as7,w,w,w),1)],t),A.G,A.h,A.l,0,w),1)],t),A.E,A.h,A.l,0,w),w)}}
C.aOk.prototype={
t(d){var x,w=this,v=null,u=B.X(18),t=w.c,s=y.e
t=B.a([B.N(B.a([new B.cg(t,24,w.d,!1,!0,v),A.ac,new B.dg(1,A.bd,B.h(t,1,A.a1,v,v,A.dx,v,v),v),A.bXh,B.b4(A.hC,$.ay,"Verificado",v,16),A.ac,B.B(v,D.cb7,A.r,v,v,new B.O(A.cL,v,v,B.X(999),v,v,A.y),v,v,v,A.D3,v,v,v)],s),A.u,A.h,A.l,0,v),A.aE,B.h(w.e,v,v,v,v,A.Iq,A.ir,v)],s)
x=w.f
if(x!=null)A.e.n(t,B.a([A.aE,B.h("Respondeu em "+F.fE[B.ap(x)-1]+" "+B.aD(x),v,v,v,v,A.bj,v,v)],s))
return B.B(v,B.w(t,A.G,A.h,A.l),A.r,v,v,new B.O(A.t,v,v,u,v,v,A.y),v,v,v,A.ff,v,v,1/0)}}
var z=a.updateTypes([])
C.bv2.prototype={
$0(){return B.ae(this.a).ag("/u/"+B.p(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.H,[C.a8p,C.aMN,C.aOj,C.aOk])
w(C.bv2,B.bN)})()
B.bq(b.typeUniverse,JSON.parse('{"a8p":{"H":[],"e":[],"f":[]},"aMN":{"H":[],"e":[],"f":[]},"aOj":{"H":[],"e":[],"f":[]},"aOk":{"H":[],"e":[],"f":[]}}'))
var y={h:B.A("r<c>"),e:B.A("r<e>"),a:B.A("L?")};(function constants(){D.aeD=new B.cI(A.fL,E.kS,E.kS,E.kS)
D.afW=new B.O(A.ad,null,null,D.aeD,null,null,A.y)
D.ajU=new B.Y(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.C)
D.Mb=new B.Y(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.C)
D.as7=new B.a3(12,9,12,10)
D.att=new B.a3(21,0,12,18)
D.NJ=new B.a3(8,2,8,2)
D.P1=new B.ba(A.h7,14,A.V,null,null,null)
D.c7r=new B.P(!0,A.z,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cb7=new B.E("Parceiro",null,A.jk,null,null,null,null,null,null,null)
D.cff=new B.E("Denunciar",null,A.dx,null,null,null,null,null,null,null)})()};
(a=>{a["6MqdhOegvoND4/+AibI7+4CgxOk="]=a.current})($__dart_deferred_initializers__);