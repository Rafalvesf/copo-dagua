((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,F,C={
cFu(d){return A.f.aP(A.j.k(B.av(d)),2,"0")+"/"+A.f.aP(A.j.k(B.ap(d)),2,"0")+"/"+B.aA(d)},
dPE(d){var x,w,v=A.j.aK(new B.aa(Date.now(),0,!1).c1(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.l.eN(v/30)+" meses"
x=A.l.eN(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
a8q:function a8q(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bva:function bva(d,e){this.a=d
this.b=e},
aMV:function aMV(d,e,f){this.c=d
this.d=e
this.a=f},
aOp:function aOp(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aOq:function aOq(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,G,H,I,E
B=c[0]
A=c[2]
F=c[254]
C=a.updateHolder(c[176],C)
D=c[230]
G=c[416]
H=c[382]
I=c[381]
E=c[428]
C.a8q.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.dPE(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cFu(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.p(w)+" convidados")
v=A.e.a2(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gJ(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(F.fO[B.ap(w)-1]+" "+B.aA(w))
x=A.e.a2(x,", ")
v=x}else{x=C.cFu(i.f)
v=x}x=k.x
w=x?A.iY:A.bs
if(x)u=A.n0
else{u=B.a5(22)
u=new B.S(A.t,j,B.b_(A.bg,1),u,j,j,A.z)}t=!h
s=t&&i.y!=null?new C.bva(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.d0(1,A.b6,B.h(r,1,A.R,j,j,A.a5,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([I.a8v,D.P5],p))
s=B.a([B.Z(B.aH(B.J(B.a([new B.cg(r,q,i.Q,!1,!0,j),A.ae,B.Z(B.w(B.a([B.J(o,A.u,A.h,A.k,0,j),B.h(v,j,j,j,j,A.L,j,j)],p),A.G,A.h,A.k),1)],p),A.u,A.h,A.k,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.ac,new C.aMV(i.d,x,j)],p))
s=B.a([B.J(s,A.u,A.h,A.k,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.aX(n<=q?A.f_:A.eG,D.Mi,j,j,18))
if(h)A.e.n(r,B.a([A.ac,B.h(C.cFu(i.f),j,j,j,j,A.L,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bT.cc(0.12):A.al
m=B.a5(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.ac,B.y(j,B.h(l,j,j,j,j,B.aM(j,j,q?A.bT:A.a_,j,j,j,j,j,j,j,j,10,j,j,A.F,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.r,j,j,new B.S(o,j,j,m,j,j,A.z),j,j,j,D.NR,j,j,j)],p))}A.e.n(s,B.a([A.ad,B.J(r,A.u,A.h,A.k,0,j)],p))}r=i.e
if(r!=null&&A.f.B(r).length!==0){r=A.f.B(r)
q=x?A.hV:A.az
A.e.n(s,B.a([A.ad,B.h(r,j,j,j,j,B.aM(j,j,x?A.y:A.cb,j,j,j,j,j,j,j,j,14,j,j,A.bj,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.B(r).length!==0){o=B.a([A.V],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aOq(t,m,A.f.B(r),l,j))
else o.push(new C.aOp(t,m,A.f.B(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.MO(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c0)
x=k.w
if(x!=null&&i.x==="published")h.push(B.aH(D.cfF,x,j))
A.e.n(s,B.a([A.V,B.J(h,A.u,A.h,A.k,0,j)],p))}return B.y(j,B.w(s,A.G,A.h,A.k),A.r,j,j,u,j,j,j,w,j,j,j)}}
C.aMV.prototype={
t(d){var x=null,w=this.d,v=B.aX(A.f_,w?A.y:A.anM,x,x,13),u=B.aB(x,x,w?4:3)
return B.J(B.a([v,u,B.h(""+this.c+",0",x,x,x,x,B.aM(x,x,A.y,x,x,x,x,x,x,x,x,w?12:13,x,x,A.F,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.u,A.h,A.I,0,x)}}
C.aOp.prototype={
t(d){var x=this,w=null,v=B.y(w,w,A.r,w,w,new B.S(D.ajK,w,w,B.a5(2),w,w,A.z),w,w,D.atr,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.d0(1,A.b6,B.h(x.r?"A tua resposta":u,1,A.R,w,w,A.iD,w,w),w),A.b5,B.aX(A.hK,$.ay,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.b5,B.h(C.cFu(r),w,w,w,w,H.Iu,w,w)],t))
return new B.qO(B.J(B.a([v,B.Z(B.J(B.a([new B.cg(u,30,x.d,!1,!0,w),A.ac,B.Z(B.y(w,B.w(B.a([B.J(s,A.u,A.h,A.k,0,w),A.jn,B.h(x.e,w,w,w,w,D.c7M,w,w)],t),A.G,A.h,A.k),A.r,w,w,D.agg,w,w,w,D.as3,w,w,w),1)],t),A.G,A.h,A.k,0,w),1)],t),A.E,A.h,A.k,0,w),w)}}
C.aOq.prototype={
t(d){var x,w=this,v=null,u=B.a5(18),t=B.b_(A.bg,1),s=w.c,r=y.e
s=B.a([B.J(B.a([new B.cg(s,24,w.d,!1,!0,v),A.ac,new B.d0(1,A.b6,B.h(s,1,A.R,v,v,A.dE,v,v),v),A.bXx,B.aX(A.hK,$.ay,"Verificado",v,16),A.ac,B.y(v,D.cbt,A.r,v,v,new B.S(A.dt,v,v,B.a5(999),v,v,A.z),v,v,v,A.D7,v,v,v)],r),A.u,A.h,A.k,0,v),A.aD,B.h(w.e,v,v,v,v,G.It,A.hV,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.aD,B.h("Respondeu em "+F.fO[B.ap(x)-1]+" "+B.aA(x),v,v,v,v,A.bp,v,v)],r))
return B.y(v,B.w(s,A.G,A.h,A.k),A.r,v,v,new B.S(A.t,v,t,u,v,v,A.z),v,v,v,A.fG,v,v,1/0)}}
var z=a.updateTypes([])
C.bva.prototype={
$0(){return B.ae(this.a).ad("/u/"+B.p(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.G,[C.a8q,C.aMV,C.aOp,C.aOq])
w(C.bva,B.bS)})()
B.bH(b.typeUniverse,JSON.parse('{"a8q":{"G":[],"e":[],"f":[]},"aMV":{"G":[],"e":[],"f":[]},"aOp":{"G":[],"e":[],"f":[]},"aOq":{"G":[],"e":[],"f":[]}}'))
var y={h:B.B("r<c>"),e:B.B("r<e>"),a:B.B("N?")};(function constants(){D.af3=new B.cA(A.fV,E.l0,E.l0,E.l0)
D.agg=new B.S(A.al,null,null,D.af3,null,null,A.z)
D.ajK=new B.Y(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.B)
D.Mi=new B.Y(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.B)
D.as3=new B.a_(12,9,12,10)
D.atr=new B.a_(21,0,12,18)
D.NR=new B.a_(8,2,8,2)
D.P5=new B.b0(A.eq,14,A.a_,null,null,null)
D.c7M=new B.P(!0,A.y,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbt=new B.F("Parceiro",null,A.ju,null,null,null,null,null,null,null)
D.cfF=new B.F("Denunciar",null,A.dE,null,null,null,null,null,null,null)})()};
(a=>{a["wiH4OV8qHDNb652jv6eXm/EbPww="]=a.current})($__dart_deferred_initializers__);