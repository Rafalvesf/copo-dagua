((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,F,C={
cED(d){return A.f.aO(A.j.k(B.aw(d)),2,"0")+"/"+A.f.aO(A.j.k(B.ap(d)),2,"0")+"/"+B.az(d)},
dOn(d){var x,w,v=A.j.aL(new B.aa(Date.now(),0,!1).cd(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.k.eO(v/30)+" meses"
x=A.k.eO(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
a8t:function a8t(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bv6:function bv6(d,e){this.a=d
this.b=e},
aMR:function aMR(d,e,f){this.c=d
this.d=e
this.a=f},
aOm:function aOm(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aOn:function aOn(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,G,H,I,K,E
B=c[0]
A=c[2]
F=c[263]
C=a.updateHolder(c[177],C)
D=c[236]
G=c[425]
H=c[455]
I=c[390]
K=c[196]
E=c[438]
C.a8t.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.dOn(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cED(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.p(w)+" convidados")
v=A.e.a2(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gJ(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(F.fH[B.ap(w)-1]+" "+B.az(w))
x=A.e.a2(x,", ")
v=x}else{x=C.cED(i.f)
v=x}x=k.x
w=x?A.i8:A.bv
if(x)u=A.mV
else{u=B.a5(22)
u=new B.R(A.t,j,B.aV(A.bc,1),u,j,j,A.z)}t=!h
s=t&&i.y!=null?new C.bv6(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.d6(1,A.b4,B.h(r,1,A.Y,j,j,A.a5,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([K.yS,D.OZ],p))
s=B.a([B.a3(B.aM(B.L(B.a([new B.ci(r,q,i.Q,!1,!0,j),A.af,B.a3(B.x(B.a([B.L(o,A.u,A.h,A.l,0,j),B.h(v,j,j,j,j,A.L,j,j)],p),A.G,A.h,A.l),1)],p),A.u,A.h,A.l,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.ab,new C.aMR(i.d,x,j)],p))
s=B.a([B.L(s,A.u,A.h,A.l,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.aY(n<=q?A.eW:A.eD,D.Mj,j,j,18))
if(h)A.e.n(r,B.a([A.ab,B.h(C.cED(i.f),j,j,j,j,A.L,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bW.c3(0.12):A.an
m=B.a5(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.ab,B.y(j,B.h(l,j,j,j,j,B.aH(j,j,q?A.bW:A.X,j,j,j,j,j,j,j,j,10,j,j,A.F,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.r,j,j,new B.R(o,j,j,m,j,j,A.z),j,j,j,D.NL,j,j,j)],p))}A.e.n(s,B.a([A.ac,B.L(r,A.u,A.h,A.l,0,j)],p))}r=i.e
if(r!=null&&A.f.B(r).length!==0){r=A.f.B(r)
q=x?A.hX:A.ax
A.e.n(s,B.a([A.ac,B.h(r,j,j,j,j,B.aH(j,j,x?A.x:A.cr,j,j,j,j,j,j,j,j,14,j,j,A.bm,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.B(r).length!==0){o=B.a([A.S],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aOn(t,m,A.f.B(r),l,j))
else o.push(new C.aOm(t,m,A.f.B(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.MM(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c5)
x=k.w
if(x!=null&&i.x==="published")h.push(B.aM(D.cf8,x,j))
A.e.n(s,B.a([A.S,B.L(h,A.u,A.h,A.l,0,j)],p))}return B.y(j,B.x(s,A.G,A.h,A.l),A.r,j,j,u,j,j,j,w,j,j,j)}}
C.aMR.prototype={
t(d){var x=null,w=this.d,v=B.aY(A.eW,w?A.x:H.anU,x,x,13),u=B.aG(x,x,w?4:3)
return B.L(B.a([v,u,B.h(""+this.c+",0",x,x,x,x,B.aH(x,x,A.x,x,x,x,x,x,x,x,x,w?12:13,x,x,A.F,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.u,A.h,A.J,0,x)}}
C.aOm.prototype={
t(d){var x=this,w=null,v=B.y(w,w,A.r,w,w,new B.R(D.ajX,w,w,B.a5(2),w,w,A.z),w,w,D.atE,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.d6(1,A.b4,B.h(x.r?"A tua resposta":u,1,A.Y,w,w,A.jo,w,w),w),A.bf,B.aY(A.hJ,$.ay,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.bf,B.h(C.cED(r),w,w,w,w,I.Iw,w,w)],t))
return new B.tn(B.L(B.a([v,B.a3(B.L(B.a([new B.ci(u,30,x.d,!1,!0,w),A.ab,B.a3(B.y(w,B.x(B.a([B.L(s,A.u,A.h,A.l,0,w),A.jg,B.h(x.e,w,w,w,w,D.c7i,w,w)],t),A.G,A.h,A.l),A.r,w,w,D.afX,w,w,w,D.asf,w,w,w),1)],t),A.G,A.h,A.l,0,w),1)],t),A.E,A.h,A.l,0,w),w)}}
C.aOn.prototype={
t(d){var x,w=this,v=null,u=B.a5(18),t=B.aV(A.bc,1),s=w.c,r=y.e
s=B.a([B.L(B.a([new B.ci(s,24,w.d,!1,!0,v),A.ab,new B.d6(1,A.b4,B.h(s,1,A.Y,v,v,A.dx,v,v),v),A.bXc,B.aY(A.hJ,$.ay,"Verificado",v,16),A.ab,B.y(v,D.cb_,A.r,v,v,new B.R(A.d4,v,v,B.a5(999),v,v,A.z),v,v,v,A.D7,v,v,v)],r),A.u,A.h,A.l,0,v),A.aB,B.h(w.e,v,v,v,v,G.Iu,A.hX,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.aB,B.h("Respondeu em "+F.fH[B.ap(x)-1]+" "+B.az(x),v,v,v,v,A.bj,v,v)],r))
return B.y(v,B.x(s,A.G,A.h,A.l),A.r,v,v,new B.R(A.t,v,t,u,v,v,A.z),v,v,v,A.eS,v,v,1/0)}}
var z=a.updateTypes([])
C.bv6.prototype={
$0(){return B.ae(this.a).ag("/u/"+B.p(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.G,[C.a8t,C.aMR,C.aOm,C.aOn])
w(C.bv6,B.bU)})()
B.bD(b.typeUniverse,JSON.parse('{"a8t":{"G":[],"e":[],"f":[]},"aMR":{"G":[],"e":[],"f":[]},"aOm":{"G":[],"e":[],"f":[]},"aOn":{"G":[],"e":[],"f":[]}}'))
var y={h:B.B("r<c>"),e:B.B("r<e>"),a:B.B("M?")};(function constants(){D.aeE=new B.cI(A.fN,E.kT,E.kT,E.kT)
D.afX=new B.R(A.an,null,null,D.aeE,null,null,A.z)
D.ajX=new B.W(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.C)
D.Mj=new B.W(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.C)
D.asf=new B.a1(12,9,12,10)
D.atE=new B.a1(21,0,12,18)
D.NL=new B.a1(8,2,8,2)
D.OZ=new B.b3(A.fD,14,A.X,null,null,null)
D.c7i=new B.O(!0,A.x,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cb_=new B.F("Parceiro",null,A.jn,null,null,null,null,null,null,null)
D.cf8=new B.F("Denunciar",null,A.dx,null,null,null,null,null,null,null)})()};
(a=>{a["aUBr+H1ryoAnFNKBMYICnGly3Tk="]=a.current})($__dart_deferred_initializers__);