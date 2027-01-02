((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,F,C={
cEg(d){return A.f.aP(A.j.k(B.aw(d)),2,"0")+"/"+A.f.aP(A.j.k(B.ao(d)),2,"0")+"/"+B.az(d)},
dO9(d){var x,w,v=A.j.aL(new B.aa(Date.now(),0,!1).cb(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.k.eN(v/30)+" meses"
x=A.k.eN(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
a8g:function a8g(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
buD:function buD(d,e){this.a=d
this.b=e},
aMz:function aMz(d,e,f){this.c=d
this.d=e
this.a=f},
aO3:function aO3(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aO4:function aO4(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,G,H,I,E
B=c[0]
A=c[2]
F=c[253]
C=a.updateHolder(c[174],C)
D=c[227]
G=c[417]
H=c[382]
I=c[381]
E=c[429]
C.a8g.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.dO9(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cEg(w))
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
v=x}else{x=C.cEg(i.f)
v=x}x=k.x
w=x?A.i7:A.bt
if(x)u=A.mZ
else{u=B.a5(22)
u=new B.R(A.t,j,B.aV(A.bg,1),u,j,j,A.z)}t=!h
s=t&&i.y!=null?new C.buD(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.cW(1,A.b4,B.i(r,1,A.U,j,j,A.a5,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([I.HE,D.OQ],p))
s=B.a([B.a1(B.aK(B.K(B.a([new B.cn(r,q,i.Q,!1,!0,j),A.ae,B.a1(B.x(B.a([B.K(o,A.u,A.h,A.l,0,j),B.i(v,j,j,j,j,A.L,j,j)],p),A.G,A.h,A.l),1)],p),A.u,A.h,A.l,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.ab,new C.aMz(i.d,x,j)],p))
s=B.a([B.K(s,A.u,A.h,A.l,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b_(n<=q?A.eY:A.eE,D.M4,j,j,18))
if(h)A.e.n(r,B.a([A.ab,B.i(C.cEg(i.f),j,j,j,j,A.L,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bR.cc(0.12):A.am
m=B.a5(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.ab,B.y(j,B.i(l,j,j,j,j,B.aM(j,j,q?A.bR:A.Y,j,j,j,j,j,j,j,j,10,j,j,A.F,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.r,j,j,new B.R(o,j,j,m,j,j,A.z),j,j,j,D.Nz,j,j,j)],p))}A.e.n(s,B.a([A.ac,B.K(r,A.u,A.h,A.l,0,j)],p))}r=i.e
if(r!=null&&A.f.B(r).length!==0){r=A.f.B(r)
q=x?A.hS:A.aA
A.e.n(s,B.a([A.ac,B.i(r,j,j,j,j,B.aM(j,j,x?A.y:A.cC,j,j,j,j,j,j,j,j,14,j,j,A.bk,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.B(r).length!==0){o=B.a([A.V],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aO4(t,m,A.f.B(r),l,j))
else o.push(new C.aO3(t,m,A.f.B(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.MJ(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c0)
x=k.w
if(x!=null&&i.x==="published")h.push(B.aK(D.ceS,x,j))
A.e.n(s,B.a([A.V,B.K(h,A.u,A.h,A.l,0,j)],p))}return B.y(j,B.x(s,A.G,A.h,A.l),A.r,j,j,u,j,j,j,w,j,j,j)}}
C.aMz.prototype={
t(d){var x=null,w=this.d,v=B.b_(A.eY,w?A.y:A.ano,x,x,13),u=B.aF(x,x,w?4:3)
return B.K(B.a([v,u,B.i(""+this.c+",0",x,x,x,x,B.aM(x,x,A.y,x,x,x,x,x,x,x,x,w?12:13,x,x,A.F,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.u,A.h,A.J,0,x)}}
C.aO3.prototype={
t(d){var x=this,w=null,v=B.y(w,w,A.r,w,w,new B.R(D.ajp,w,w,B.a5(2),w,w,A.z),w,w,D.at8,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.cW(1,A.b4,B.i(x.r?"A tua resposta":u,1,A.U,w,w,A.ix,w,w),w),A.b5,B.b_(A.hG,$.ay,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.b5,B.i(C.cEg(r),w,w,w,w,H.Ij,w,w)],t))
return new B.ti(B.K(B.a([v,B.a1(B.K(B.a([new B.cn(u,30,x.d,!1,!0,w),A.ab,B.a1(B.y(w,B.x(B.a([B.K(s,A.u,A.h,A.l,0,w),A.jj,B.i(x.e,w,w,w,w,D.c72,w,w)],t),A.G,A.h,A.l),A.r,w,w,D.afX,w,w,w,D.arK,w,w,w),1)],t),A.G,A.h,A.l,0,w),1)],t),A.E,A.h,A.l,0,w),w)}}
C.aO4.prototype={
t(d){var x,w=this,v=null,u=B.a5(18),t=B.aV(A.bg,1),s=w.c,r=y.e
s=B.a([B.K(B.a([new B.cn(s,24,w.d,!1,!0,v),A.ab,new B.cW(1,A.b4,B.i(s,1,A.U,v,v,A.dB,v,v),v),A.bWY,B.b_(A.hG,$.ay,"Verificado",v,16),A.ab,B.y(v,D.caH,A.r,v,v,new B.R(A.dr,v,v,B.a5(999),v,v,A.z),v,v,v,A.CX,v,v,v)],r),A.u,A.h,A.l,0,v),A.aC,B.i(w.e,v,v,v,v,G.Ii,A.hS,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.aC,B.i("Respondeu em "+F.fJ[B.ao(x)-1]+" "+B.az(x),v,v,v,v,A.bo,v,v)],r))
return B.y(v,B.x(s,A.G,A.h,A.l),A.r,v,v,new B.R(A.t,v,t,u,v,v,A.z),v,v,v,A.eT,v,v,1/0)}}
var z=a.updateTypes([])
C.buD.prototype={
$0(){return B.ac(this.a).aa("/u/"+B.p(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.G,[C.a8g,C.aMz,C.aO3,C.aO4])
w(C.buD,B.bS)})()
B.bF(b.typeUniverse,JSON.parse('{"a8g":{"G":[],"e":[],"f":[]},"aMz":{"G":[],"e":[],"f":[]},"aO3":{"G":[],"e":[],"f":[]},"aO4":{"G":[],"e":[],"f":[]}}'))
var y={h:B.C("r<c>"),e:B.C("r<e>"),a:B.C("M?")};(function constants(){D.aeJ=new B.cI(A.fQ,E.kT,E.kT,E.kT)
D.afX=new B.R(A.am,null,null,D.aeJ,null,null,A.z)
D.ajp=new B.Y(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.C)
D.M4=new B.Y(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.C)
D.arK=new B.Z(12,9,12,10)
D.at8=new B.Z(21,0,12,18)
D.Nz=new B.Z(8,2,8,2)
D.OQ=new B.b2(A.fF,14,A.Y,null,null,null)
D.c72=new B.O(!0,A.y,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.caH=new B.F("Parceiro",null,A.jq,null,null,null,null,null,null,null)
D.ceS=new B.F("Denunciar",null,A.dB,null,null,null,null,null,null,null)})()};
(a=>{a["ZRVFO31LhHV2sGN7vkGcuQ+zHaU="]=a.current})($__dart_deferred_initializers__);