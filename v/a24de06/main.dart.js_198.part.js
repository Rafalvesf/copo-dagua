((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,F,C={
cDX(d){return A.f.aP(A.j.k(B.aw(d)),2,"0")+"/"+A.f.aP(A.j.k(B.ao(d)),2,"0")+"/"+B.az(d)},
dNQ(d){var x,w,v=A.j.aL(new B.aa(Date.now(),0,!1).cb(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.k.eN(v/30)+" meses"
x=A.k.eN(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
a8d:function a8d(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
buz:function buz(d,e){this.a=d
this.b=e},
aMv:function aMv(d,e,f){this.c=d
this.d=e
this.a=f},
aO_:function aO_(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aO0:function aO0(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,G,H,I,E
B=c[0]
A=c[2]
F=c[252]
C=a.updateHolder(c[174],C)
D=c[227]
G=c[417]
H=c[382]
I=c[381]
E=c[429]
C.a8d.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.dNQ(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cDX(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.p(w)+" convidados")
v=A.e.a2(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gJ(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(F.fH[B.ao(w)-1]+" "+B.az(w))
x=A.e.a2(x,", ")
v=x}else{x=C.cDX(i.f)
v=x}x=k.x
w=x?A.i5:A.bt
if(x)u=A.mX
else{u=B.a5(22)
u=new B.R(A.t,j,B.aV(A.bg,1),u,j,j,A.z)}t=!h
s=t&&i.y!=null?new C.buz(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.d_(1,A.b4,B.i(r,1,A.V,j,j,A.a5,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([I.HG,D.OQ],p))
s=B.a([B.a1(B.aK(B.K(B.a([new B.cj(r,q,i.Q,!1,!0,j),A.ae,B.a1(B.x(B.a([B.K(o,A.u,A.h,A.l,0,j),B.i(v,j,j,j,j,A.L,j,j)],p),A.G,A.h,A.l),1)],p),A.u,A.h,A.l,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.ab,new C.aMv(i.d,x,j)],p))
s=B.a([B.K(s,A.u,A.h,A.l,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.aZ(n<=q?A.eX:A.eE,D.M5,j,j,18))
if(h)A.e.n(r,B.a([A.ab,B.i(C.cDX(i.f),j,j,j,j,A.L,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bR.cc(0.12):A.am
m=B.a5(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.ab,B.y(j,B.i(l,j,j,j,j,B.aM(j,j,q?A.bR:A.Y,j,j,j,j,j,j,j,j,10,j,j,A.F,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.r,j,j,new B.R(o,j,j,m,j,j,A.z),j,j,j,D.Nz,j,j,j)],p))}A.e.n(s,B.a([A.ac,B.K(r,A.u,A.h,A.l,0,j)],p))}r=i.e
if(r!=null&&A.f.B(r).length!==0){r=A.f.B(r)
q=x?A.hR:A.aA
A.e.n(s,B.a([A.ac,B.i(r,j,j,j,j,B.aM(j,j,x?A.y:A.cC,j,j,j,j,j,j,j,j,14,j,j,A.bj,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.B(r).length!==0){o=B.a([A.U],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aO0(t,m,A.f.B(r),l,j))
else o.push(new C.aO_(t,m,A.f.B(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.MJ(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c1)
x=k.w
if(x!=null&&i.x==="published")h.push(B.aK(D.ceG,x,j))
A.e.n(s,B.a([A.U,B.K(h,A.u,A.h,A.l,0,j)],p))}return B.y(j,B.x(s,A.G,A.h,A.l),A.r,j,j,u,j,j,j,w,j,j,j)}}
C.aMv.prototype={
t(d){var x=null,w=this.d,v=B.aZ(A.eX,w?A.y:A.anc,x,x,13),u=B.aG(x,x,w?4:3)
return B.K(B.a([v,u,B.i(""+this.c+",0",x,x,x,x,B.aM(x,x,A.y,x,x,x,x,x,x,x,x,w?12:13,x,x,A.F,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.u,A.h,A.J,0,x)}}
C.aO_.prototype={
t(d){var x=this,w=null,v=B.y(w,w,A.r,w,w,new B.R(D.ajd,w,w,B.a5(2),w,w,A.z),w,w,D.asX,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.d_(1,A.b4,B.i(x.r?"A tua resposta":u,1,A.V,w,w,A.iw,w,w),w),A.b5,B.aZ(A.hE,$.ay,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.b5,B.i(C.cDX(r),w,w,w,w,H.Il,w,w)],t))
return new B.ti(B.K(B.a([v,B.a1(B.K(B.a([new B.cj(u,30,x.d,!1,!0,w),A.ab,B.a1(B.y(w,B.x(B.a([B.K(s,A.u,A.h,A.l,0,w),A.ji,B.i(x.e,w,w,w,w,D.c6R,w,w)],t),A.G,A.h,A.l),A.r,w,w,D.afL,w,w,w,D.ary,w,w,w),1)],t),A.G,A.h,A.l,0,w),1)],t),A.E,A.h,A.l,0,w),w)}}
C.aO0.prototype={
t(d){var x,w=this,v=null,u=B.a5(18),t=B.aV(A.bg,1),s=w.c,r=y.e
s=B.a([B.K(B.a([new B.cj(s,24,w.d,!1,!0,v),A.ab,new B.d_(1,A.b4,B.i(s,1,A.V,v,v,A.dB,v,v),v),A.bWM,B.aZ(A.hE,$.ay,"Verificado",v,16),A.ab,B.y(v,D.cav,A.r,v,v,new B.R(A.ds,v,v,B.a5(999),v,v,A.z),v,v,v,A.CZ,v,v,v)],r),A.u,A.h,A.l,0,v),A.aC,B.i(w.e,v,v,v,v,G.Ik,A.hR,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.aC,B.i("Respondeu em "+F.fH[B.ao(x)-1]+" "+B.az(x),v,v,v,v,A.bo,v,v)],r))
return B.y(v,B.x(s,A.G,A.h,A.l),A.r,v,v,new B.R(A.t,v,t,u,v,v,A.z),v,v,v,A.eS,v,v,1/0)}}
var z=a.updateTypes([])
C.buz.prototype={
$0(){return B.ae(this.a).ad("/u/"+B.p(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.G,[C.a8d,C.aMv,C.aO_,C.aO0])
w(C.buz,B.bS)})()
B.bF(b.typeUniverse,JSON.parse('{"a8d":{"G":[],"e":[],"f":[]},"aMv":{"G":[],"e":[],"f":[]},"aO_":{"G":[],"e":[],"f":[]},"aO0":{"G":[],"e":[],"f":[]}}'))
var y={h:B.C("r<c>"),e:B.C("r<e>"),a:B.C("M?")};(function constants(){D.aex=new B.cI(A.fO,E.kT,E.kT,E.kT)
D.afL=new B.R(A.am,null,null,D.aex,null,null,A.z)
D.ajd=new B.Y(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.C)
D.M5=new B.Y(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.C)
D.ary=new B.a_(12,9,12,10)
D.asX=new B.a_(21,0,12,18)
D.Nz=new B.a_(8,2,8,2)
D.OQ=new B.b2(A.fD,14,A.Y,null,null,null)
D.c6R=new B.O(!0,A.y,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cav=new B.F("Parceiro",null,A.jp,null,null,null,null,null,null,null)
D.ceG=new B.F("Denunciar",null,A.dB,null,null,null,null,null,null,null)})()};
(a=>{a["GyGqfJVUK+L7NM1sQOijq81ju28="]=a.current})($__dart_deferred_initializers__);