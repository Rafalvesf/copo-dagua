((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,K,L,M,N,O,P,Q,R,S,T,F,E,G,H,I,A={
dC1(){return new A.a93(null)},
dit(d,e){var x,w=d.c,v=Math.min(w,(C.j.aM(d.gpD(),4)+1)*4),u=new A.cK3(e,d),t=y.X,s=B.a([],t)
for(x=0;x<v;++x)if(u.$1(x))s.push(x)
t=B.a([],t)
for(x=v;x<w;++x)if(u.$1(x))t.push(x)
return new B.aNK(t.length,s)},
dhm(d){var x=null,w=d===1?"mesa desbloqueia":"mesas desbloqueiam"
return new B.N(C.fG,B.h("+ "+d+" "+w+" quando estas estiverem completas",x,x,x,x,C.hD,C.a5,x),x)},
dhS(d){return new B.N(C.NB,new B.Ay("Ainda n\xe3o h\xe1 mesas "+E.NA(d).toLowerCase()+"s desbloqueadas.",C.oh,null),null)},
dKY(d){var x=C.f.ez(C.f.B(d),B.aV("\\s+",!0,!1,!1)),w=B.a8(x).i("a6<1>"),v=B.W(new B.a6(x,new A.cI5(),w),w.i("z.E"))
x=v.length
if(x===0)return"?"
if(x===1)return C.e.gI(v)[0].toUpperCase()
return(C.e.gI(v)[0]+C.e.ga6(v)[0]).toUpperCase()},
alK(d){var x=0,w=B.n(y.H),v,u,t,s,r,q,p,o,n,m
var $async$alK=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:p=B.mn(d,!0)
o=p.a0(0,$.wJ(),y.T).b
n=y.N
m=B.F(n,y.O)
for(u=p.a0(0,$.hS(),y.D).b,t=u.length,s=0;s<u.length;u.length===t||(0,B.I)(u),++s){r=u[s]
m.j(0,r.a,r)}x=3
return B.d(B.bO(C.t,new A.cJZ(o),!1,d,!0,!1,N.rQ,n),$async$alK)
case 3:q=f
if(d.e==null||q==null){x=1
break}x=q==="copy"?4:5
break
case 4:x=6
return B.d(A.aVx(d),$async$alK)
case 6:x=1
break
case 5:if(q!=="reset"){x=1
break}x=7
return B.d(A.aVT(d,p,o),$async$alK)
case 7:case 1:return B.l(v,w)}})
return B.m($async$alK,w)},
aVx(d){var x=0,w=B.n(y.H),v,u,t,s,r,q,p,o,n,m,l
var $async$aVx=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:n=B.mn(d,!0)
m=n.a0(0,$.wJ(),y.T).b
l=B.F(y.N,y.O)
for(v=n.a0(0,$.hS(),y.D).b,u=v.length,t=0;t<v.length;v.length===u||(0,B.I)(v),++t){s=v[t]
l.j(0,s.a,s)}r=new B.eJ("")
for(v=y.s,q=0,u="";q<m.length;++q){u=B.a([],v)
for(p=J.ai(m[q].c);p.q();){o=p.gD(p)
if(l.h(0,o)!=null)u.push(l.h(0,o).gvb(0))}p=m[q].e
if(p==null)p="Mesa "+(q+1)
o=u.length
p=p+" ("+o+")\n"
p=r.a+=p
for(t=0;t<o;++t){p+="  \u2022 "+u[t]+"\n"
r.a=p}u=p+"\n"
r.a=u}x=2
return B.d(B.jU(C.f.B(u.charCodeAt(0)==0?u:u)),$async$aVx)
case 2:if(d.e!=null)d.O(y.q).f.a3(D.c_g)
return B.l(null,w)}})
return B.m($async$aVx,w)},
aVT(d,e,f){return A.dMk(d,e,f)},
dMk(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVT=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:x=3
return B.d(B.h2(!0,new A.cJy(),d,y.z),$async$aVT)
case 3:if(h!==!0){x=1
break}s=e.a0(0,$.wJ().gb2(),y.t)
u=5
q=B.W(new B.d8(f,B.a8(f).i("d8<1>")),y.y)
p=q.length
o=0
case 8:if(!(o<q.length)){x=10
break}r=q[o]
x=11
return B.d(s.GZ(r.a),$async$aVT)
case 11:case 9:q.length===p||(0,B.I)(q),++o
x=8
break
case 10:u=2
x=7
break
case 5:u=4
m=t.pop()
if(d.e!=null)d.O(y.q).f.a3(D.c_S)
x=7
break
case 4:x=2
break
case 7:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$aVT,w)},
amd(d,e,f){return A.dS2(d,e,f)},
dS2(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n
var $async$amd=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=f.dx
if(o==null)o=""
r=$.ab()
q=new B.aJ(new B.bJ(o,C.aH,C.aA),r)
x=3
return B.d(B.h2(!0,new A.cSb(f,q),d,y.N),$async$amd)
case 3:s=h
q.Z$=r
q.X$=0
if(s==null){x=1
break}u=5
x=8
return B.d(e.a0(0,$.hS().gb2(),y.E).PZ(f.a,s),$async$amd)
case 8:u=2
x=7
break
case 5:u=4
n=t.pop()
if(d.e!=null)d.O(y.q).f.a3(D.c0z)
x=7
break
case 4:x=2
break
case 7:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$amd,w)},
aMg:function aMg(d,e){this.a=d
this.b=e},
a93:function a93(d){this.a=d},
aiy:function aiy(d){var _=this
_.w=d
_.y=_.x=null
_.d=$
_.c=_.a=null},
cyL:function cyL(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cyM:function cyM(d){this.a=d},
cyP:function cyP(d,e){this.a=d
this.b=e},
cyO:function cyO(d){this.a=d},
cyN:function cyN(d,e){this.a=d
this.b=e},
cz4:function cz4(){},
cz5:function cz5(d){this.a=d},
cz6:function cz6(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cyT:function cyT(d){this.a=d},
cyU:function cyU(d,e,f){this.a=d
this.b=e
this.c=f},
cyV:function cyV(d,e,f){this.a=d
this.b=e
this.c=f},
cyX:function cyX(d){this.a=d},
cyS:function cyS(d){this.a=d},
cyY:function cyY(d){this.a=d},
cyR:function cyR(d){this.a=d},
cyZ:function cyZ(d,e){this.a=d
this.b=e},
cz_:function cz_(d){this.a=d},
cyQ:function cyQ(d,e){this.a=d
this.b=e},
cz0:function cz0(d){this.a=d},
cz1:function cz1(d){this.a=d},
cz3:function cz3(d,e){this.a=d
this.b=e},
cz2:function cz2(d,e){this.a=d
this.b=e},
cyW:function cyW(d){this.a=d},
aQQ:function aQQ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
acK:function acK(d,e){this.a=d
this.b=e},
cK3:function cK3(d,e){this.a=d
this.b=e},
aMf:function aMf(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
cq8:function cq8(d,e,f){this.a=d
this.b=e
this.c=f},
cq7:function cq7(d){this.a=d},
cq6:function cq6(d,e){this.a=d
this.b=e},
cq5:function cq5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cq4:function cq4(d,e){this.a=d
this.b=e},
aQa:function aQa(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cA8:function cA8(d,e){this.a=d
this.b=e},
aQc:function aQc(d,e,f){this.b=d
this.c=e
this.a=f},
ZZ:function ZZ(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aRp:function aRp(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
aRo:function aRo(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
cCF:function cCF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cCE:function cCE(d){this.a=d},
cCD:function cCD(d,e){this.a=d
this.b=e},
cCC:function cCC(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cCB:function cCB(d,e){this.a=d
this.b=e},
aJH:function aJH(d){this.a=d},
cag:function cag(){},
cI5:function cI5(){},
OZ:function OZ(d,e,f){this.c=d
this.d=e
this.a=f},
aSX:function aSX(d,e,f){this.c=d
this.d=e
this.a=f},
cEO:function cEO(){},
cEN:function cEN(d){this.a=d},
cEM:function cEM(d,e){this.a=d
this.b=e},
aPS:function aPS(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
czj:function czj(d){this.a=d},
czk:function czk(d,e){this.a=d
this.b=e},
aKX:function aKX(d,e){this.c=d
this.a=e},
cdv:function cdv(d){this.a=d},
ajt:function ajt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Q4:function Q4(d,e,f,g,h,i,j,k,l){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.a=l},
aRn:function aRn(){var _=this
_.d=_.y=_.x=_.w=$
_.c=_.a=null},
cCp:function cCp(d,e){this.a=d
this.b=e},
cCw:function cCw(d){this.a=d},
cCx:function cCx(d){this.a=d},
cCv:function cCv(){},
cCy:function cCy(d,e){this.a=d
this.b=e},
cCu:function cCu(d,e){this.a=d
this.b=e},
cCz:function cCz(d,e){this.a=d
this.b=e},
cCq:function cCq(d,e){this.a=d
this.b=e},
cCr:function cCr(d,e){this.a=d
this.b=e},
cCs:function cCs(d,e){this.a=d
this.b=e},
cCt:function cCt(d,e,f){this.a=d
this.b=e
this.c=f},
cCA:function cCA(d,e){this.a=d
this.b=e},
Yj:function Yj(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
cJZ:function cJZ(d){this.a=d},
cJX:function cJX(d){this.a=d},
cJY:function cJY(d){this.a=d},
cJy:function cJy(){},
cJw:function cJw(d){this.a=d},
cJx:function cJx(d){this.a=d},
cSb:function cSb(d,e){this.a=d
this.b=e},
cS9:function cS9(d){this.a=d},
cSa:function cSa(d,e){this.a=d
this.b=e},
dNR(d,e,f){var x=e.gaO()
x.toString
return y.x.a(x).hd(f)},
d87(d,e,f,g){return new A.xj(d,f,e,null,g.i("xj<0>"))},
dhF(d,e){var x=B.a8(d).i("@<1>").b9(e.i("0?")).i("am<1,2>")
x=B.W(new B.am(d,new A.cIK(e),x),x.i("aS.E"))
return x},
DK:function DK(){},
L2:function L2(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0){var _=this
_.dy=d
_.fr=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.as=o
_.at=p
_.ax=q
_.ay=r
_.ch=s
_.CW=t
_.cx=u
_.cy=v
_.db=w
_.a=x
_.$ti=a0},
bfW:function bfW(d,e){this.a=d
this.b=e},
Y_:function Y_(d){var _=this
_.d=null
_.e=0
_.c=_.a=null
_.$ti=d},
bUn:function bUn(d){this.a=d},
bUo:function bUo(d){this.a=d},
bUp:function bUp(d){this.a=d},
bUm:function bUm(d){this.a=d},
xk:function xk(d,e,f){this.a=d
this.b=e
this.$ti=f},
xj:function xj(d,e,f,g,h){var _=this
_.c=d
_.e=e
_.r=f
_.a=g
_.$ti=h},
cIK:function cIK(d){this.a=d},
yZ:function yZ(d,e,f){var _=this
_.d=d
_.e=e
_.c=_.a=null
_.$ti=f},
bUb:function bUb(d,e){this.a=d
this.b=e},
bUc:function bUc(d,e){this.a=d
this.b=e},
bUd:function bUd(d,e){this.a=d
this.b=e},
bUa:function bUa(d,e){this.a=d
this.b=e},
aGZ:function aGZ(d,e){this.a=d
this.b=e},
Hf:function Hf(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=null
_.as=o
_.at=p
_.ax=null
_.ay=$
_.ch=null
_.$ti=q},
bU5:function bU5(d){this.a=d},
bU6:function bU6(){}},D,U
J=c[1]
B=c[0]
C=c[2]
K=c[286]
L=c[391]
M=c[335]
N=c[300]
O=c[176]
P=c[168]
Q=c[167]
R=c[146]
S=c[193]
T=c[349]
F=c[379]
E=c[106]
G=c[109]
H=c[250]
I=c[291]
A=a.updateHolder(c[53],A)
D=c[389]
U=c[390]
A.aMg.prototype={
J(){return"_PlanView."+this.b}}
A.a93.prototype={
P(){return new A.aiy(D.tI)}}
A.aiy.prototype={
x_(d,e,f,g){return this.bbR(d,e,f,g)},
bbR(d,e,f,g){var x=0,w=B.n(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$x_=B.j(function(h,a0){if(h===1)return B.k(a0,w)
for(;;)switch(x){case 0:l=d.a0(0,$.hS(),y.D)
k=y.T
j=d.a0(0,$.wJ(),k).b
i=B.aN(y.N)
for(t=j.length,s=e==null,r=0;r<j.length;j.length===t||(0,B.I)(j),++r){q=j[r]
p=s?null:e.a
if(q.a!==p)i.n(0,q.c)}t=$.wJ()
o=d.a0(0,t,k)
k=u.c
k.toString
x=3
return B.d(B.bO(null,new A.cyL(f,e,o,l.b,i,g),!1,k,!0,!0,null,y.n),$async$x_)
case 3:n=a0
if(n==null||u.c==null){x=1
break}m=d.a0(0,t.gb2(),y.t)
x=n.b?4:6
break
case 4:x=!s?7:8
break
case 7:x=9
return B.d(m.GZ(e.a),$async$x_)
case 9:case 8:if(u.c==null){x=1
break}u.p(new A.cyM(u))
x=5
break
case 6:x=g?10:12
break
case 10:x=13
return B.d(m.CL(n.a,n.c,n.d),$async$x_)
case 13:x=11
break
case 12:x=!s?14:15
break
case 14:x=16
return B.d(m.a_O(e.a,n.a,n.c,n.d),$async$x_)
case 16:case 15:case 11:case 5:case 1:return B.l(v,w)}})
return B.m($async$x_,w)},
biQ(d){return this.p(new A.cyP(this,d))},
ED(d,e){return this.biO(d,e)},
biO(d,e){var x=0,w=B.n(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$ED=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=u.gR()
o=$.wJ()
n=p.a0(0,o,y.T)
m=new A.cyO(u.c.O(y.q).f)
if(n.gpD()>=n.c){m.$1("J\xe1 n\xe3o h\xe1 mesas livres.")
x=1
break}t=n.gpD()
if(e<t){m.$1("A "+n.Gz(e)+" est\xe1 cheia.")
x=1
break}if(e>t){m.$1("Preenche primeiro a "+n.Gz(t)+".")
x=1
break}s=n.gac4()
r=B.a([],y.s)
q=s==null?null:s.c
if(q!=null)C.e.n(r,q)
r.push(d.a)
u.p(new A.cyN(u,t))
x=3
return B.d(p.a0(0,o.gb2(),y.t).aJu(r),$async$ED)
case 3:if(u.c==null){x=1
break}m.$1(d.gvb(0)+" j\xe1 tem lugar na "+n.Gz(t)+".")
case 1:return B.l(v,w)}})
return B.m($async$ED,w)},
t(d){var x,w,v,u,t,s,r=null,q=this.gR(),p=q.F($.wJ(),y.T),o=q.F($.hS(),y.D),n=q.F($.cB(),y.v).b,m=p.gpD(),l=p.c,k=p.a||n==null
q=B.aN(y.N)
for(x=p.b,w=x.length,v=0;v<x.length;x.length===w||(0,B.I)(x),++v)q.n(0,x[v].c)
x=o.b
w=B.a8(x).i("a6<1>")
u=B.W(new B.a6(x,new A.cz4(),w),w.i("z.E"))
x=B.a8(u).i("a6<1>")
t=B.W(new B.a6(u,new A.cz5(q),x),x.i("z.E"))
s=!k&&l===0
return B.cS(r,C.d7,k?D.bZI:B.bH(C.ar,B.a([B.bG(!1,B.azJ(new A.cz6(this,s,p,l,m,n,u,t,o),r),r,C.a0,!1)],y.p),C.x,C.ay,r),!0,r)}}
A.aQQ.prototype={
t(d){var x,w,v,u,t=this,s=t.c,r=t.d,q=s-r
if(q<0)q=0
x=s===1?"convidado":"convidados"
w=s===0?0:r/s
if(t.f){v=t.e
u=v===1?"mesa":"mesas"
u=""+v+" "+u
v=u}else v="Sem espa\xe7o reservado"
return B.KM(null,C.e.a_(B.a([v,q===0?"ningu\xe9m por sentar":""+q+" por sentar"],y.s),", "),"Lugares sentados",C.l3,w,"de "+s+" "+x,""+r)}}
A.acK.prototype={
J(){return"_CellState."+this.b}}
A.aMf.prototype={
t(d){var x,w,v,u,t={},s=this.c,r=s.gpD()
t.a=null
x=this.d
w=A.dit(s,x)
v=t.a=w.b
u=w.a
s=B.a([],y.p)
if(v.length===0&&x!=null)s.push(A.dhS(x))
s.push(Q.baI(D.c_6,new A.cq8(t,this,r),v.length,C.a0,C.e6,!0))
if(u>0)s.push(A.dhm(u))
return B.w(s,C.u,C.h,C.k)}}
A.aQa.prototype={
t(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=y.h,d=B.F(e,y.S)
for(x=0;x<3;++x)d.j(0,F.xq[x],0)
for(w=this.c,v=w.c,u=0;u<v;++u){t=w.yU(u)
s=d.h(0,w.yU(u))
s.toString
d.j(0,t,s+1)}w=y.p
v=B.a([],w)
for(e=B.d_(D.Vy,0,e),t=J.ai(e.a),s=e.b,e=new B.bb(t,s,B.u(e).i("bb<1>")),r=this.d;e.q();){q={}
p=e.c
p=p>=0?new B.T(s+p,t.gD(t)):B.ah(B.bF())
q.a=null
o=q.a=p.b
n=B.a([],w)
if(p.a>0)n.push(C.a9)
p=r===o
m=E.NA(o)
if(p){l=new B.b6(16,16)
l=new B.S($.aC,f,f,new B.cy(l,l,l,l),f,f,C.z)}else{l=new B.b6(16,16)
l=new B.S(C.t,f,f,new B.cy(l,l,l,l),C.cM,f,C.z)}k=p?C.t:$.aC
j=E.NA(o)
i=p?C.t:C.y
j=B.h(j,1,C.P,f,f,new B.O(!0,i,f,f,f,f,12,C.F,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),f,f)
i=d.h(0,o)
h=d.h(0,q.a)===1?"mesa":"mesas"
g=r===q.a?C.t.cg(0.8):C.a_
l=B.eY(f,B.w(B.a([new B.bK(26,22,new B.t3(new A.aQc(o,k,f),f,C.aW,f,f),f),C.aw,j,B.h(B.p(i)+" "+h,f,f,f,f,new B.O(!0,g,f,f,f,f,11,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),f,f)],w),C.u,C.h,C.k),f,C.aK,l,C.eX,f,f,f,H.Dd,f)
n.push(new B.bw(1,C.al,new B.kx(new B.pU(f,f,f,f,f,p,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Mostrar mesas "+m.toLowerCase()+"s",f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,C.a7,f,f,f,f),!1,!1,f,!1,!1,new B.hs(l,new A.cA8(q,this),f,f),f),f))
C.e.n(v,n)}return B.H(v,C.u,C.h,C.k,0,f)}}
A.aQc.prototype={
aZ(d,e){var x,w,v
$.aD()
x=B.b9()
x.r=this.c.gv(0)
x.b=C.bL
x.c=1.8
w=e.kp(C.S)
switch(this.b.a){case 0:d.fg(w,e.a*0.38,x)
break
case 2:v=e.a*0.72
d.dX(B.j_(B.yo(w,v,v),C.fu),x)
break
case 1:v=e.a
d.dX(B.j_(B.yo(w,v*0.5,v*0.9),C.fu),x)
break}},
e2(d){return d.b!==this.b||!d.c.l(0,this.c)}}
A.ZZ.prototype={
t(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.d,m=n===D.A3,l=$.aC,k=m||p.e===0?D.M6:l,j=n===D.acD?l.cg(0.16):C.t
n=p.r
x=n?1.05:1
w=n?l.cg(0.1):C.t
v=B.a5(20)
u=B.b0(p.f||n?l:C.as,2)
n=m?0.55:1
t=p.e
s=B.Z(B.h5(B.c9(m?C.a8:B.h(""+t+"/8",o,o,o,o,B.aL(o,o,k,o,o,o,o,o,o,o,o,12,o,o,C.F,o,o,!0,o,o,o,o,o,o,o,o),o,o),o,o),o,o,new A.aRp(8,t,k,j,p.w,o),C.aW),1)
r=B.h(p.c,1,C.P,o,o,B.aL(o,o,m?C.a_:C.y,o,o,o,o,o,o,o,o,13,o,o,C.F,o,o,!0,o,o,o,o,o,o,o,o),C.a5,o)
if(m)t="Bloqueada"
else t=t>=8?"Completa":""+t+" de 8"
q=B.aYx(B.y(o,B.fr(B.w(B.a([s,C.aw,r,B.h(t,1,o,o,o,C.bp,o,o)],y.p),C.u,C.h,C.k),n),C.q,o,o,new B.S(w,o,u,v,o,o,C.z),o,o,o,D.auU,o,o,o),C.aK,C.fF,x)
n=p.x
if(n==null)return q
return B.aF(q,n,o)},
gaq(d){return this.c}}
A.aRp.prototype={
aZ(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a5.kp(C.S),a3=a5.ghw()*0.28
$.aD()
x=B.b9()
w=a1.d
x.r=w.gv(0)
x.b=C.bL
x.c=1.5
v=B.b9()
v.r=a1.e.gv(0)
u=B.b9()
u.r=w.gv(0)
t=B.b9()
t.r=C.t.gv(0)
s=B.a([],y.g)
switch(a1.f.a){case 1:r=B.yo(a2,a3*1.3,a3*2.8)
a4.dX(B.j_(r,C.iB),v)
a4.dX(B.j_(r,C.iB),x)
w=a1.b
q=C.l.eC(w/2)
for(p=r.a,o=r.c-p,n=r.b-9,m=0;m<q;++m)s.push(new B.M(p+o*(m+0.5)/q,n))
for(w-=q,n=r.d+9,m=0;m<w;++m)s.push(new B.M(p+o*(m+0.5)/q,n))
break
case 2:w=a3*1.8
r=B.yo(a2,w,w)
a4.dX(B.j_(r,C.iB),v)
a4.dX(B.j_(r,C.iB),x)
q=C.l.eC(a1.b/4)
for(w=r.a,p=r.c,o=p-w,n=r.b,l=n-9,k=p+9,j=r.d,i=j-n,h=j+9,g=w-9,m=0;m<q;++m){f=(m+0.5)/q
e=o*f
s.push(new B.M(w+e,l))
d=i*f
s.push(new B.M(k,n+d))
s.push(new B.M(p-e,h))
s.push(new B.M(g,j-d))}break
case 0:a4.fg(a2,a3,v)
a4.fg(a2,a3,x)
for(w=a1.b,p=a2.a,o=a3+10,n=a2.b,m=0;m<w;++m){a0=6.283185307179586*m/w-1.5707963267948966
s.push(new B.M(p+o*Math.cos(a0),n+o*Math.sin(a0)))}break}w=a1.c
p=a1.b
m=0
for(;;){if(!(m<s.length&&m<p))break
o=s[m]
a4.fg(o,5,m<w?u:t)
o=s[m]
x.c=1.2
a4.fg(o,5,x);++m}},
e2(d){var x=this
return d.c!==x.c||!d.d.l(0,x.d)||!d.e.l(0,x.e)||d.f!==x.f||d.b!==x.b}}
A.aRo.prototype={
t(d){var x,w,v,u,t=null,s=this.c,r=s.gpD(),q=$.aC,p=this.d,o=A.dit(s,p),n=o.b,m=o.a
s=y.p
x=B.a([B.y(t,D.bVD,C.q,t,t,new B.S(q,t,t,B.a5(18),t,t,C.z),t,48,t,C.cd,t,t,t),C.ad],s)
if(n.length===0&&p!=null)x.push(A.dhS(p))
for(p=n.length,w=0;w<n.length;n.length===p||(0,B.I)(n),++w){v=n[w]
u=B.a([new B.fn(new A.cCF(this,v,r,q),t)],s)
if(v!==C.e.ga6(n))u.push(C.ad)
C.e.n(x,u)}if(m>0)x.push(A.dhm(m))
return B.w(x,C.u,C.h,C.k)}}
A.aJH.prototype={
t(d){var x=$.aC,w=new A.cag()
return B.ep(C.bl,B.a([w.$3("Completa",x.cg(0.16),x),w.$3("Com lugares",C.t,x),w.$3("Bloqueada",C.t,D.M6),w.$4$dashed("Selecionada",C.t,x,!0)],y.p),C.q,C.bt,8,14)}}
A.OZ.prototype={
t(d){var x=null,w=this.d
return B.y(C.H,B.h(A.dKY(this.c),x,x,x,x,B.aL(x,x,$.aC,x,x,x,x,x,x,x,x,w*0.3,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.q,x,x,D.agA,x,w,x,x,x,x,w)},
gaq(d){return this.c}}
A.aSX.prototype={
t(d){var x=this.c,w=B.a([new B.hy(x.length===0?"Est\xe3o todos sentados.":"Arrasta para uma mesa, ou toca para ir para a selecionada.",0,null)],y.p)
if(x.length!==0)w.push(C.ad)
x=x.length
if(x!==0)w.push(B.aA(B.KX(C.q,new A.cEN(this),x,null,C.ic,C.bK,new A.cEO()),82,null))
return B.w(w,C.G,C.h,C.k)}}
A.aPS.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.c,l=o.d,k=l.b,j=m<k.length?k[m]:n,i=j==null?n:j.c
if(i==null)i=C.ac
k=B.a([],y.L)
for(x=J.ai(i),w=o.e,v=B.a8(w).i("a6<1>");x.q();){u=new B.a6(w,new A.czj(x.gD(x)),v)
if(!u.gV(0).q())u=n
else{t=u.gV(0)
if(!t.q())B.ah(B.bF())
u=t.gD(0)}k.push(u)}x=y._
s=B.W(new B.dd(k,x),x.i("z.E"))
r=$.aC
k=y.p
m=B.H(B.a([B.Z(B.w(B.a([B.h(l.Gz(m),n,n,n,n,C.po,n,n),B.h(E.NA(l.yU(m))+", "+s.length+" de 8 lugares",n,n,n,n,C.bp,n,n)],k),C.G,C.h,C.k),1),new B.nH("Editar",o.f,!0,n)],k),C.u,C.h,C.k,0,n)
l=B.a([],k)
for(x=s.length,q=0;w=s.length,q<w;s.length===x||(0,B.I)(s),++q){p=s[q]
w=new B.b6(14,14)
l.push(new B.hs(B.y(n,B.H(B.a([new A.OZ(p.gvb(0),28,n),C.a9,new B.bw(1,C.al,B.h(p.gvb(0),1,C.P,n,n,D.c6w,n,n),n),U.PI],k),C.u,C.h,C.k,0,n),C.q,n,n,new B.S(C.t,n,n,new B.cy(w,w,w,w),C.cM,n,C.z),n,n,n,C.im,n,n,n),new A.czk(o,p),n,n))}if(w<8){x=B.a5(14)
w=B.b0(r,1.5)
l.push(B.y(C.H,B.h("Larga aqui um convidado",n,n,n,n,B.aL(n,n,r,n,n,n,n,n,n,n,n,11,n,n,C.F,n,n,!0,n,n,n,n,n,n,n,n),C.a5,n),C.q,n,n,new B.S(n,n,w,x,n,n,C.z),n,n,n,n,n,n,n))}return B.y(n,B.w(B.a([m,C.V,B.Tb(3.6,l,2,8,8,C.a0,C.e6,!0)],k),C.G,C.h,C.k),C.q,n,n,S.pN,n,n,C.ik,C.ik,n,n,n)}}
A.aKX.prototype={
t(d){var x=this.c,w=x?"Ainda sem mesas":"Ainda sem local reservado",v=x?"O local que reservaste ainda n\xe3o indicou as mesas. Assim que o fizer, aparecem aqui.":"Escolhe primeiro o local; as mesas v\xeam dele.",u=B.a([],y.p)
if(!x)u.push(new B.ff("Procurar espa\xe7os",new A.cdv(d),!1,null))
return B.T2(u,C.eH,v,w)}}
A.ajt.prototype={
M(d,e){return this.b.$1(e)},
gaq(d){return this.c}}
A.Q4.prototype={
P(){return new A.aRn()}}
A.aRn.prototype={
gV3(){var x,w=this,v=w.w
if(v===$){x=B.eI(w.a.w,y.N)
w.w!==$&&B.b_()
w.w=x
v=x}return v},
ga5c(){var x,w=this.x
if(w===$){x=this.a.e
w=this.x=new B.aJ(new B.bJ(x,C.aH,C.aA),$.ab())}return w},
gbk5(){var x=this.y
return x===$?this.y=this.a.f:x},
m(){var x=this.ga5c()
x.Z$=$.ab()
x.X$=0
this.a9()},
biR(d){this.p(new A.cCp(this,d))},
t(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.gR().F($.hS(),y.D),k=y.w,j=B.aP(d,m,k).w,i=n.ga5c(),h=C.f.B(i.a.a)
if(h.length===0)h="Mesa "+n.a.d
x=y.p
h=B.a([B.Z(B.h(h,m,m,m,m,B.aG(d).ok.r,m,m),1)],x)
if(n.a.y)h.push(new B.ao(B.cU(D.cbM,m,m,new A.cCw(d),m,m),m))
h=B.H(h,C.u,C.h,C.k,0,m)
i=B.cx(m,C.ac,!1,m,!0,C.x,m,B.cA(),i,m,m,m,m,m,2,B.jm(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,"Mesa "+n.a.d+" \u2014 ex: Amigos da faculdade",m,m,m,m,m,m,m,m,"Nome da mesa",!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m),C.a2,!0,m,!0,m,!1,m,C.aE,m,m,m,m,m,m,m,m,1,m,m,!1,"\u2022",m,new A.cCx(n),m,m,m,!1,m,m,!1,m,!0,m,C.ap,m,m,m,m,m,m,m,m,m,m,m,m,!0,C.az,m,C.hB,m,m,m,m)
w=B.a([],x)
for(v=0;v<3;++v){u=D.Vy[v]
t=B.h(E.NA(u),m,m,m,m,m,m,m)
s=n.y
if(s===$)s=n.y=n.a.f
w.push(B.rW(m,t,m,m,new A.cCy(n,u),m,s===u,m,m,m))}w=B.ep(C.bl,w,C.q,C.bt,0,8)
t=n.gV3()
r=B.h(""+t.a+"/8 convidados",m,m,m,m,C.tf,m,m)
q=n.a.z?"Esta mesa j\xe1 est\xe1 completa \u2014 mant\xe9m 8 convidados para guardar.":"S\xf3 fica marcada como conclu\xedda ao chegar aos 8 convidados. Podes guardar antes disso e continuar depois."
q=B.h(q,m,m,m,m,B.aL(m,m,C.a_,m,m,m,m,m,m,m,m,11,m,m,m,m,m,!0,m,m,m,m,m,m,m,m),m,m)
k=B.aP(d,m,k).w
p=n.a
o=p.r.length
l=o===0?D.bM7:B.auD(m,new A.cCz(n,l.b),o,C.a0,!1,!0)
p=p.z
t=t.a
t=(p?t===8:t!==0)?new A.cCA(n,d):m
return new B.N(new B.Y(20,20,20,j.f.d+20),B.w(B.a([h,C.ad,i,C.ad,w,C.ad,r,C.aJ,q,C.V,new B.e7(new B.aT(0,1/0,0,k.a.b*0.38),l,m),C.V,new B.fK("Guardar",t,!1,m)],x),C.E,C.h,C.I),m)}}
A.Yj.prototype={
t(d){var x,w=this,v=null,u=w.d,t=u?$.fI:C.t,s=B.a5(16),r=B.b0(u?I.uz:C.c9,1),q=w.c,p=q.gvb(0),o=y.p,n=B.a([B.h(q.gvb(0),v,v,v,v,C.lt,v,v)],o),m=q.c
if(q.gvb(0)!==m)n.push(B.h(m,v,v,v,v,B.aL(v,v,C.a_,v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v))
m=w.e
if(m)n.push(B.h("J\xe1 sentado noutra mesa",v,v,v,v,B.aL(v,v,C.a_,v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v))
else{q=q.f
if(q.length!==0)n.push(B.h(q,v,v,v,v,B.aL(v,v,C.a_,v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v))}q=B.a([new A.OZ(p,36,v),C.ag,B.Z(B.w(n,C.G,C.h,C.k),1)],o)
q.push(new B.ao(B.jk(v,v,D.aDU,v,v,w.r,v,v,"Nome nos Lugares",C.tv),v))
p=u?C.hQ:T.Pp
q.push(B.b1(p,u?I.uz:C.a_,v,v,v))
x=B.y(v,B.H(q,C.u,C.h,C.k,0,v),C.q,v,v,new B.S(t,v,r,s,v,v,C.z),v,v,C.en,C.D_,v,v,v)
u=m?0.45:1
t=w.f
return B.fr(t==null?x:B.aF(x,t,v),u)}}
A.DK.prototype={
P(){return new A.Y_(this.$ti.i("Y_<1>"))},
bv1(d,e,f){return this.x.$3(d,e,f)}}
A.L2.prototype={
bty(d){var x=G.due(this.db,null,this.fr)
x.f=new A.bfW(this,d)
return x}}
A.Y_.prototype={
ah(){var x=this
x.av()
x.d=x.a.bty(x.gaZi())},
m(){this.akL()
this.a9()},
bZ(){var x,w=this.d
w.toString
x=this.c
x.toString
x=B.cD(x,C.na)
w.b=x==null?null:x.cy
this.dK()},
akL(){if(this.e>0)return
this.d.m()
this.d=null},
bhU(d){this.a.toString
this.d.qz(d)},
aZj(d){var x,w,v,u,t,s,r,q=this,p=q.a
p.toString
x=q.c
x.toString
w=p.bv1(p,x,d)
q.p(new A.bUn(q))
x=q.c
x.toString
q.a.toString
v=B.EY(x,!1)
v.toString
x=q.a
p=x.c
u=x.d
t=x.r
x=x.w
s=q.c
s.toString
r=new A.Hf(p,u,w,t,x,new A.bUo(q),new A.bUp(q),v,!0,!0,B.we(s).a,B.a([],y.M),d,q.$ti.i("Hf<1>"))
s=B.AU(r.gaZg(),!1,!1)
r.ch=s
v.dd(0,s)
r.aEj(d)
q.a.toString
return r},
t(d){var x=null,w=this.a,v=this.e,u=w.cy
w=v===0?w.e:w.f
return B.AI(u,w,x,x,this.gbhT(),x,x,x)}}
A.xk.prototype={}
A.xj.prototype={
P(){var x=y.l
return new A.yZ(B.a([],x),B.a([],x),this.$ti.i("yZ<1>"))}}
A.yZ.prototype={
byy(d,e){var x
if(!(e===C.zI&&B.dI(this.$ti.c)===C.Ji))x=e===C.Ji&&B.dI(this.$ti.c)===C.zI
else x=!0
if(x)return!1
return this.$ti.i("1?").b(d)},
buq(d){var x,w,v,u=this,t=u.a,s=!0
t=t.e
x=u.$ti
w=x.c.a(d.a)
v=d.ax
v.toString
x=t.$1(new A.xk(w,v,x.i("xk<1>")))
t=x
s=t
if(s){u.p(new A.bUb(u,d))
return!0}else{u.p(new A.bUc(u,d))
return!1}},
bur(d){var x=this
if(x.c==null)return
x.p(new A.bUd(x,d))
x.a.toString},
bup(d){var x,w,v,u,t=this
if(t.c==null)return
t.p(new A.bUa(t,d))
x=t.a
x=x.r
w=t.$ti
v=w.c.a(d.a)
u=d.ax
u.toString
x.$1(new A.xk(v,u,w.i("xk<1>")))},
ayJ(d){var x=this.c
if(x==null)return
this.a.toString},
t(d){var x=this,w=x.a
w.toString
return new B.a5i(x,C.hk,w.c.$3(d,A.dhF(x.d,x.$ti.c),A.dhF(x.e,y.K)),null)}}
A.aGZ.prototype={
J(){return"_DragEndKind."+this.b}}
A.Hf.prototype={
bi(d,e){var x=this,w=x.at,v=w.ak(0,x.bhu(e.d))
x.at=v
x.aEj(v)
v=x.at.l(0,w)
if(!v)x.f.$1(e)},
FN(d,e){this.azD(D.acO,this.bhv(e.c))},
aL(d){this.bwd(D.coi)},
aEj(d){var x,w,v,u,t,s,r,q,p,o=this,n=o.c
o.ax=d.az(0,n)
x=o.w.c
if(x!=null){x=x.gaO()
x.toString
o.ay=y.x.a(x).hd(d).az(0,n)
o.ch.ed()}w=B.a40()
n=$.az
n.toString
n.Bt(w,d.ak(0,o.e),o.z)
n=o.b1g(w.a)
v=B.a(n.slice(0),B.a8(n))
n=v.length
x=o.as
u=x.length
t=!1
if(n>=u&&u!==0){u=B.a8(v)
s=new J.fR(v,n,u.i("fR<1>"))
n=u.c
r=0
for(;;){if(!(r<x.length)){t=!0
break}s.q()
u=s.d
if(u==null)u=n.a(u)
if(u!==x[r])break;++r}}if(t)n=o.Q!=null||v.length===x.length
else n=!1
if(n){for(n=x.length,q=0;q<x.length;x.length===n||(0,B.I)(x),++q)x[q].ayJ(o)
return}o.aoA()
n=new B.d3(v,B.a8(v).i("d3<1,yZ<P>?>"))
p=n.h8(n,new A.bU5(o),new A.bU6())
for(n=x.length,q=0;q<x.length;x.length===n||(0,B.I)(x),++q)x[q].ayJ(o)
o.Q=p},
b1g(d){var x,w,v,u,t,s,r=B.a([],y.M)
for(x=d.length,w=this.a,v=this.$ti.c,u=0;u<d.length;d.length===x||(0,B.I)(d),++u){t=d[u].a
if(t instanceof B.Vy){s=t.dY
if(s instanceof A.yZ)if(s.byy(w,B.dI(v)))r.push(s)}}return r},
aoA(){var x,w
for(x=this.as,w=0;w<x.length;++w)x[w].bur(this)
C.e.ag(x)},
azD(d,e){var x,w,v=this,u=d===D.acO&&v.Q!=null
if(u){v.Q.bup(v)
C.e.M(v.as,v.Q)}v.aoA()
v.Q=null
v.ch.ji(0)
v.ch.m()
v.ch=null
x=e==null?C.iG:e
w=v.ax
w.toString
v.r.$3(x,w,u)},
bwd(d){return this.azD(d,null)},
aZh(d){var x=null,w=this.ay
w===$&&B.b()
return B.ca(x,new B.nD(!0,new B.fq(!0,this.d,x),x),x,x,w.a,x,w.b,x)},
bhv(d){return d},
bhu(d){var x
switch(this.b){case C.bK:x=new B.M(d.a,0)
break
case C.av:x=new B.M(0,d.b)
break
case null:case void 0:x=d
break
default:x=null}return x}}
var z=a.updateTypes(["B(xk<dT>)","~(xk<dT>)","~(v)","Q4(L)","~(pY)","xj<dT>(L,v)","ZZ(L,t<dT?>,t<@>)","xj<dT>(L)","L2<dT>(L,v)","Yj(L,v)","~(vJ)","e(L)","B(yZ<P>?)","M(DK<P>,L,M)"])
A.cyL.prototype={
$1(d){var x,w=this,v=w.a,u=w.b,t=u==null,s=t?null:u.e
if(s==null)s=""
x=w.c.yU(v)
u=t?null:J.an9(u.c)
if(u==null)u=C.v
return new A.Q4(v+1,s,x,w.d,u,w.e,!t,!w.f,null)},
$S:z+3}
A.cyM.prototype={
$0(){return this.a.x=null},
$S:0}
A.cyP.prototype={
$0(){return this.a.x=this.b},
$S:0}
A.cyO.prototype={
$1(d){var x=null
return this.a.a3(B.c0(x,x,x,x,x,C.x,x,B.h(d,x,x,x,x,x,x,x),x,C.T,x,x,x,x,x,x,x,x,x,x))},
$S:3}
A.cyN.prototype={
$0(){return this.a.x=this.b},
$S:0}
A.cz4.prototype={
$1(d){return d.Q!==C.fW},
$S:20}
A.cz5.prototype={
$1(d){return!this.a.u(0,d.a)},
$S:20}
A.cz6.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=this,o=null,n="Por sentar",m=C.a0.C(0,new B.Y(0,B.aP(d,C.b2,y.w).w.r.b,0,0)),l=y.p,k=B.a([],l),j=p.b,i=!j
if(i)k.push(B.kb(C.j4,!1,new A.cyT(d),"Mais op\xe7\xf5es"))
x=p.c
k.push(new B.tt(x.gpD()>=x.c?new A.cyU(d,x,p.d):new A.cyV(p.a,p.e,x),"Nova mesa",o))
w=p.f.x
v=w==null?o:w.length!==0
k=B.a([new B.pB(k,o),B.AD("Mesas",v===!0?w:o)],l)
if(i){i=p.a
w=i.w===D.tI
k.push(O.tu(B.a([new B.f8("Planta",w,o,new A.cyX(i),o),new B.f8("Lista",!w,o,new A.cyY(i),o)],y.F),16))}k=B.w(k,C.E,C.h,C.k)
i=p.r
w=i.length
v=p.w
u=p.d
t=x.d
w=B.a([new A.aQQ(w,w-v.length,u,t,o)],l)
if(j)w.push(new B.c3("Mesas",o,B.a([new A.aKX(t,o)],l),16,o))
else{j=B.a([],l)
if(i.length!==0){i=v.length
i=i===0?n:"Por sentar ("+i+")"
j.push(new B.c3(i,o,B.a([new A.aSX(v,new A.cyZ(p.a,x),o)],l),16,o))}else j.push(new B.c3(n,o,D.btC,16,o))
i=p.a
v=B.a([new A.aQa(x,i.y,new A.cz_(i),o),C.V],l)
t=i.w
s=i.gbiP()
r=i.y
q=i.x
if(t===D.tI)v.push(new A.aMf(x,r,q,s,new A.cz0(i),o))
else v.push(new A.aRo(x,r,q,s,new A.cz1(i),o))
if(i.w===D.tI)C.e.n(v,B.a([C.V,D.cps],l))
t=i.x
if(t!=null)v.push(new A.aPS(t,x,p.x.b,new A.cz2(i,x),new A.cz3(i,d),o))
j.push(new B.c3("Mesas ("+u+")",o,v,16,o))
if(x.b.length!==0)j.push(new B.c3("Para o local",o,B.a([B.n4(!0,!1,o,new A.cyW(d),"Para enviar ao local ou ao catering","Copiar lista das mesas",o)],l),16,o))
C.e.n(w,j)}return B.db(B.a([new B.N(C.fI,k,o),new B.N(K.D4,B.w(w,C.E,C.h,C.k),o)],l),e,m,o,!1,!1)},
$S:184}
A.cyT.prototype={
$0(){return A.alK(this.a)},
$S:0}
A.cyU.prototype={
$0(){var x,w=null,v=this.a.O(y.q).f
if(!this.b.d)x="Escolhe primeiro o local do casamento."
else x=this.c===0?"O local ainda n\xe3o configurou mesas dispon\xedveis.":"J\xe1 criaste o n\xfamero m\xe1ximo de mesas."
return v.a3(B.c0(w,w,w,w,w,C.x,w,B.h(x,w,w,w,w,w,w,w),w,C.T,w,w,w,w,w,w,w,w,w,w))},
$S:0}
A.cyV.prototype={
$0(){var x=this.a
return x.x_(x.gR(),this.c.gac4(),this.b,!0)},
$S:0}
A.cyX.prototype={
$0(){var x=this.a
return x.p(new A.cyS(x))},
$S:0}
A.cyS.prototype={
$0(){return this.a.w=D.tI},
$S:0}
A.cyY.prototype={
$0(){var x=this.a
return x.p(new A.cyR(x))},
$S:0}
A.cyR.prototype={
$0(){return this.a.w=D.cqq},
$S:0}
A.cyZ.prototype={
$1(d){var x=this.a,w=x.x
return x.ED(d,w==null?this.b.gpD():w)},
$S:347}
A.cz_.prototype={
$1(d){var x=this.a
return x.p(new A.cyQ(x,d))},
$S:z+4}
A.cyQ.prototype={
$0(){var x=this.a,w=this.b
return x.y=x.y===w?null:w},
$S:0}
A.cz0.prototype={
$2(d,e){return this.a.ED(e,d)},
$S:331}
A.cz1.prototype={
$2(d,e){return this.a.ED(e,d)},
$S:331}
A.cz3.prototype={
$1(d){return A.amd(this.b,this.a.gR(),d)},
$S:347}
A.cz2.prototype={
$0(){var x,w,v,u=this.a,t=u.x
t.toString
x=this.b
w=x.gpD()
x=x.b
v=t<x.length?x[t]:null
u.x_(u.gR(),v,t,t===w)},
$S:0}
A.cyW.prototype={
$0(){return A.aVx(this.a)},
$S:0}
A.cK3.prototype={
$1(d){var x=this.a
return x==null||this.b.yU(d)===x},
$S:92}
A.cq8.prototype={
$2(d,e){var x,w=this.a.a[e],v=this.c,u=this.b,t=u.c.b,s=w<t.length?t[w]:null
if(w<v)x=D.acD
else x=w===v?D.cnO:D.A3
return A.d87(new A.cq5(u,w,x,s),new A.cq6(u,w),new A.cq7(x),y.O)},
$S:z+5}
A.cq7.prototype={
$1(d){return this.a!==D.A3},
$S:z+0}
A.cq6.prototype={
$1(d){return this.a.r.$2(this.b,d.a)},
$S:z+1}
A.cq5.prototype={
$3(d,e,f){var x,w,v=this,u=v.a,t=u.c,s=v.b,r=t.Gz(s),q=v.c,p=v.d
p=p==null?null:J.aR(p.c)
if(p==null)p=0
x=e.length
t=t.yU(s)
w=q===D.A3?null:new A.cq4(u,s)
return new A.ZZ(r,q,p,u.e===s,x!==0,t,w,null)},
$S:z+6}
A.cq4.prototype={
$0(){return this.a.f.$1(this.b)},
$S:0}
A.cA8.prototype={
$0(){return this.b.e.$1(this.a.a)},
$S:0}
A.cCF.prototype={
$1(d){var x,w=this,v=w.b,u=w.a,t=u.c.b,s=v<t.length?t[v]:null,r=s==null?null:J.aR(s.c)
if(r==null)r=0
x=v>w.c
return A.d87(new A.cCC(u,v,w.d,x,r),new A.cCD(u,v),new A.cCE(x),y.O)},
$S:z+7}
A.cCE.prototype={
$1(d){return!this.a},
$S:z+0}
A.cCD.prototype={
$1(d){return this.a.r.$2(this.b,d.a)},
$S:z+1}
A.cCC.prototype={
$3(d,e,f){var x,w,v,u,t=this,s=null,r=t.a,q=t.b,p=r.e!==q,o=!p||e.length!==0?t.c:s
o=R.cXZ(o,20,!p||e.length!==0?2:1)
x=C.Wq[C.j.aC(q,4)]
w=B.a5(14)
p=t.d
v=p?D.aDP:B.h(""+(q+1),s,s,s,s,B.aL(s,s,t.c,s,s,s,s,s,s,s,s,16,s,s,C.F,s,s,!0,s,s,s,s,s,s,s,s),s,s)
w=B.nm(C.H,x*6.283,B.y(C.H,v,C.q,s,s,new B.S(C.t,s,s,w,C.cM,s,C.z),s,40,s,s,s,s,40))
v=r.c
v=B.Z(B.h(v.Gz(q)+", "+E.NA(v.yU(q)),s,s,s,s,C.lt,s,s),1)
x=y.p
u=B.y(s,B.H(B.a([w,C.ae,B.Z(B.w(B.a([B.H(B.a([v,B.h(p?"Bloqueada":""+t.e+" de 8",s,s,s,s,C.bp,s,s)],x),C.u,C.h,C.k,0,s),C.aC,new B.kK(t.e/8,6,t.c,C.aom,s)],x),C.G,C.h,C.k),1)],x),C.u,C.h,C.k,0,s),C.q,s,s,o,s,s,s,C.fm,s,s,s)
if(p)return B.fr(u,0.6)
return B.aF(u,new A.cCB(r,q),s)},
$S:1556}
A.cCB.prototype={
$0(){return this.a.f.$1(this.b)},
$S:0}
A.cag.prototype={
$4$dashed(d,e,f,g){var x=null
return B.H(B.a([B.y(x,x,C.q,x,x,new B.S(e,x,B.b0(f,g?2:1.5),x,x,x,C.aq),x,10,x,x,x,x,10),C.b7,B.h(d,x,x,x,x,C.hD,x,x)],y.p),C.u,C.h,C.I,0,x)},
$3(d,e,f){return this.$4$dashed(d,e,f,!1)},
$S:1557}
A.cI5.prototype={
$1(d){return d.length!==0},
$S:6}
A.cEO.prototype={
$2(d,e){return C.b7},
$S:86}
A.cEN.prototype={
$2(d,e){var x,w,v=null,u=this.a,t=u.c[e],s=t.gvb(0),r=t.dx,q=B.aA(B.w(B.a([new A.OZ(s,48,v),C.aC,B.h((r==null?v:C.f.B(r).length!==0)===!0?t.gvb(0):C.e.gI(t.c.split(" ")),1,C.P,v,v,D.c7B,v,v)],y.p),C.u,C.h,C.k),v,64)
s=t.c
x=B.hY(!1,C.aS,!0,v,B.nm(C.H,-0.1,B.yK(new A.OZ(s,52,v),1.12,v)),C.q,C.as,0,v,v,v,v,v,C.dd)
w=B.fr(q,0.3)
return new A.L2(!0,C.cj,t,v,B.bq(v,!0,v,B.d5(v,q,C.a2,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new A.cEM(u,t),v,v,v,v,v,v,!1,C.b4),!1,v,v,v,!1,v,!1,v,v,v,v,v,v,v,v,"Sentar "+s,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,C.a7,v),w,x,C.S,A.dOK(),!0,!0,v,v,v,v,v,v,!1,C.fK,v,v,y.J)},
$S:z+8}
A.cEM.prototype={
$0(){return this.a.d.$1(this.b)},
$S:0}
A.czj.prototype={
$1(d){return d.a===this.a},
$S:20}
A.czk.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0}
A.cdv.prototype={
$0(){return B.ac(this.a).bQ(0,"/partners",null)},
$S:0}
A.cCp.prototype={
$0(){var x=this.a.gV3(),w=this.b
if(x.u(0,w))x.M(0,w)
else if(x.a<8)x.C(0,w)},
$S:0}
A.cCw.prototype={
$0(){return B.an(this.a,!1).an(D.crA)},
$S:0}
A.cCx.prototype={
$1(d){return this.a.p(new A.cCv())},
$S:3}
A.cCv.prototype={
$0(){},
$S:0}
A.cCy.prototype={
$1(d){var x=this.a
return x.p(new A.cCu(x,this.b))},
$S:10}
A.cCu.prototype={
$0(){return this.a.y=this.b},
$S:0}
A.cCz.prototype={
$2(d,e){var x=this.a,w=C.e.h8(this.b,new A.cCq(x,e),new A.cCr(x,e)),v=w.a,u=x.gV3().u(0,v),t=x.a.x.u(0,v)
v=t?null:new A.cCs(x,w)
return new A.Yj(w,u,t,v,new A.cCt(x,d,w),null)},
$S:z+9}
A.cCq.prototype={
$1(d){return d.a===this.a.a.r[this.b].a},
$S:20}
A.cCr.prototype={
$0(){return this.a.a.r[this.b]},
$S:1558}
A.cCs.prototype={
$0(){return this.a.biR(this.b.a)},
$S:0}
A.cCt.prototype={
$0(){return A.amd(this.b,this.a.gR(),this.c)},
$S:0}
A.cCA.prototype={
$0(){var x=B.an(this.b,!1),w=this.a,v=w.gV3()
v=B.W(v,B.u(v).c)
return x.an(new A.ajt(v,!1,w.ga5c().a.a,w.gbk5()))},
$S:0}
A.cJZ.prototype={
$1(d){var x=null,w=this.a.length!==0
return B.bG(!0,B.w(B.a([C.M,B.jK(!1,x,x,x,w,x,x,x,!0,x,D.aF3,x,x,x,x,new A.cJX(d),!1,x,x,x,x,x,D.ccx,x,D.cfZ,x,x,x),B.jK(!1,x,x,x,w,x,x,x,!0,x,D.aE3,x,x,x,x,new A.cJY(d),!1,x,x,x,x,x,D.cc4,x,D.cju,x,x,x),C.M],y.p),C.u,C.h,C.I),x,C.a0,!0)},
$S:29}
A.cJX.prototype={
$0(){return B.an(this.a,!1).an("copy")},
$S:0}
A.cJY.prototype={
$0(){return B.an(this.a,!1).an("reset")},
$S:0}
A.cJy.prototype={
$1(d){var x=null
return new B.eV(D.ccG,D.ccs,B.a([new B.ao(B.cU(C.cY,x,x,new A.cJw(d),x,x),x),new B.ao(B.bA(D.ch8,new A.cJx(d),x),x)],y.p),x)},
$S:19}
A.cJw.prototype={
$0(){return B.an(this.a,!1).an(!1)},
$S:0}
A.cJx.prototype={
$0(){return B.an(this.a,!1).an(!0)},
$S:0}
A.cSb.prototype={
$1(d){var x=null,w=this.b,v=y.p
return new B.eV(D.cdS,B.w(B.a([B.h('Aparece nos Lugares em vez de "'+this.a.c+'".',x,x,x,x,C.bp,x,x),C.V,B.cx(x,C.ac,!0,x,!0,C.x,x,B.cA(),w,x,x,x,x,x,2,D.aGy,C.a2,!0,x,!0,x,!1,x,C.aE,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.ap,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.az,x,C.pi,x,x,x,x)],v),C.G,C.h,C.I),B.a([new B.ao(B.cU(C.cY,x,x,new A.cS9(d),x,x),x),new B.ao(B.bA(C.dh,new A.cSa(d,w),x),x)],v),x)},
$S:19}
A.cS9.prototype={
$0(){return B.an(this.a,!1).bv()},
$S:0}
A.cSa.prototype={
$0(){return B.an(this.a,!1).an(this.b.a.a)},
$S:0}
A.bfW.prototype={
$1(d){var x=this.b.$1(d)
if(x!=null)B.Kl()
return x},
$S:338}
A.bUn.prototype={
$0(){++this.a.e},
$S:0}
A.bUo.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.toString},
$S:36}
A.bUp.prototype={
$3(d,e,f){var x=this.a
if(x.c!=null)x.p(new A.bUm(x))
else{--x.e
x.akL()}if(x.c!=null)x.a.toString
if(f)x.a.toString
if(!f)x.a.toString},
$S:1559}
A.bUm.prototype={
$0(){--this.a.e},
$S:0}
A.cIK.prototype={
$1(d){return this.a.i("0?").a(d.a)},
$S(){return this.a.i("0?(Hf<P>)")}}
A.bUb.prototype={
$0(){this.a.d.push(this.b)},
$S:0}
A.bUc.prototype={
$0(){this.a.e.push(this.b)},
$S:0}
A.bUd.prototype={
$0(){var x=this.a,w=this.b
C.e.M(x.d,w)
C.e.M(x.e,w)},
$S:0}
A.bUa.prototype={
$0(){C.e.M(this.a.d,this.b)},
$S:0}
A.bU5.prototype={
$1(d){var x
if(d==null)return!1
x=this.a
x.as.push(d)
return d.buq(x)},
$S:z+12}
A.bU6.prototype={
$0(){return null},
$S:15};(function installTearOffs(){var x=a._instance_1u,w=a.installStaticTearOff
x(A.aiy.prototype,"gbiP","biQ",2)
w(A,"dOK",3,null,["$3"],["dNR"],13,0)
var v
x(v=A.Y_.prototype,"gbhT","bhU",10)
x(v,"gaZi","aZj","Hf<1>?(M)")
x(A.Hf.prototype,"gaZg","aZh",11)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.ft,[A.aMg,A.acK,A.aGZ])
x(B.dK,[A.a93,A.Q4])
x(B.dF,[A.aiy,A.aRn])
x(B.bE,[A.cyL,A.cyO,A.cz4,A.cz5,A.cyZ,A.cz_,A.cz3,A.cK3,A.cq7,A.cq6,A.cq5,A.cCF,A.cCE,A.cCD,A.cCC,A.cag,A.cI5,A.czj,A.cCx,A.cCy,A.cCq,A.cJZ,A.cJy,A.cSb,A.bfW,A.bUo,A.bUp,A.cIK,A.bU5])
x(B.bU,[A.cyM,A.cyP,A.cyN,A.cyT,A.cyU,A.cyV,A.cyX,A.cyS,A.cyY,A.cyR,A.cyQ,A.cz2,A.cyW,A.cq4,A.cA8,A.cCB,A.cEM,A.czk,A.cdv,A.cCp,A.cCw,A.cCv,A.cCu,A.cCr,A.cCs,A.cCt,A.cCA,A.cJX,A.cJY,A.cJw,A.cJx,A.cS9,A.cSa,A.bUn,A.bUm,A.bUb,A.bUc,A.bUd,A.bUa,A.bU6])
x(B.cN,[A.cz6,A.cz0,A.cz1,A.cq8,A.cEO,A.cEN,A.cCz])
x(B.G,[A.aQQ,A.aMf,A.aQa,A.ZZ,A.aRo,A.aJH,A.OZ,A.aSX,A.aPS,A.aKX,A.Yj])
x(B.v0,[A.aQc,A.aRp])
x(B.P,[A.ajt,A.xk])
x(B.J,[A.DK,A.xj])
w(A.L2,A.DK)
x(B.a1,[A.Y_,A.yZ])
w(A.Hf,G.xi)})()
B.bI(b.typeUniverse,JSON.parse('{"a93":{"J":[],"e":[],"f":[]},"ZZ":{"G":[],"e":[],"f":[]},"Q4":{"J":[],"e":[],"f":[]},"Yj":{"G":[],"e":[],"f":[]},"aiy":{"a1":["a93"]},"aQQ":{"G":[],"e":[],"f":[]},"aMf":{"G":[],"e":[],"f":[]},"aQa":{"G":[],"e":[],"f":[]},"aQc":{"aY":[]},"aRp":{"aY":[]},"aRo":{"G":[],"e":[],"f":[]},"aJH":{"G":[],"e":[],"f":[]},"OZ":{"G":[],"e":[],"f":[]},"aSX":{"G":[],"e":[],"f":[]},"aPS":{"G":[],"e":[],"f":[]},"aKX":{"G":[],"e":[],"f":[]},"aRn":{"a1":["Q4"]},"DK":{"J":[],"e":[],"f":[]},"L2":{"DK":["1"],"J":[],"e":[],"f":[]},"xj":{"J":[],"e":[],"f":[]},"yZ":{"a1":["xj<1>"]},"Y_":{"a1":["DK<1>"]}}'))
var y=(function rtii(){var x=B.C
return{v:x("eF"),O:x("dT"),E:x("pw"),D:x("px"),F:x("r<f8>"),g:x("r<M>"),s:x("r<c>"),p:x("r<e>"),l:x("r<Hf<P>>"),M:x("r<yZ<P>>"),X:x("r<v>"),L:x("r<dT?>"),J:x("L2<dT>"),w:x("dM"),K:x("P"),x:x("al"),t:x("Bv"),T:x("vW"),y:x("tW"),N:x("c"),h:x("pY"),_:x("dd<dT>"),q:x("dl"),n:x("ajt"),z:x("B"),S:x("v"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.agA=new B.S(C.t,null,null,null,C.cM,null,C.aq)
D.M6=new B.a_(1,0.615686274509804,0.6901960784313725,0.596078431372549,C.B)
D.auU=new B.Y(6,6,6,8)
D.aDP=new B.aZ(C.mj,18,C.a_,null,null,null)
D.aDU=new B.aZ(M.qH,18,C.a_,null,null,null)
D.aE3=new B.aZ(C.Ed,null,C.bQ,null,null,null)
D.aF3=new B.aZ(C.jX,null,null,null,null,null)
D.aGy=new B.dL(null,null,null,null,null,null,null,null,null,null,"Ex: Av\xf3 Lurdes",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.Vy=x([F.pg,F.IA,F.ph],B.C("r<pY>"))
D.aC6=new B.hy("Quando os convidados disserem que v\xe3o, aparecem aqui para sentar.",0,null)
D.btC=x([D.aC6],y.p)
D.c9N=new B.D("Sem convidados ainda.",null,null,null,null,null,null,null,null,null)
D.bM7=new B.N(H.NE,D.c9N,null)
D.ciQ=new B.D("Mesa de Honra",null,L.IW,null,null,null,null,null,null,null)
D.aAn=new B.bw(1,C.al,D.ciQ,null)
D.bsw=x([D.aAn],y.p)
D.bVD=new B.lk(C.bK,C.h,C.k,C.u,null,C.cc,null,0,D.bsw,null)
D.bZI=new P.BC(8,2,null)
D.c_6=new B.BF(2,10,10,0.92,null)
D.ceA=new B.D("Lista das mesas copiada.",null,null,null,null,null,null,null,null,null)
D.c_g=new B.bL(D.ceA,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.cab=new B.D("N\xe3o foi poss\xedvel recome\xe7ar. Tenta outra vez.",null,null,null,null,null,null,null,null,null)
D.c_S=new B.bL(D.cab,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.cis=new B.D("N\xe3o foi poss\xedvel guardar o nome. Tenta outra vez.",null,null,null,null,null,null,null,null,null)
D.c0z=new B.bL(D.cis,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.c6w=new B.O(!0,null,null,null,null,null,12,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c7B=new B.O(!0,C.y,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbM=new B.D("Remover",null,C.IQ,null,null,null,null,null,null,null)
D.cc4=new B.D("Remove todas as mesas preenchidas.",null,null,null,null,null,null,null,null,null)
D.ccs=new B.D("Todas as mesas ficam vazias. Os convidados n\xe3o s\xe3o apagados.",null,null,null,null,null,null,null,null,null)
D.ccx=new B.D("Para enviar ao local ou ao catering.",null,null,null,null,null,null,null,null,null)
D.ccG=new B.D("Recome\xe7ar distribui\xe7\xe3o?",null,null,null,null,null,null,null,null,null)
D.cdS=new B.D("Como lhe chamam?",null,null,null,null,null,null,null,null,null)
D.cfZ=new B.D("Copiar lista das mesas",null,null,null,null,null,null,null,null,null)
D.ch8=new B.D("Recome\xe7ar",null,null,null,null,null,null,null,null,null)
D.cju=new B.D("Recome\xe7ar distribui\xe7\xe3o",null,C.IQ,null,null,null,null,null,null,null)
D.acD=new A.acK(0,"filled")
D.cnO=new A.acK(1,"next")
D.A3=new A.acK(2,"locked")
D.acO=new A.aGZ(0,"dropped")
D.coi=new A.aGZ(1,"canceled")
D.cps=new A.aJH(null)
D.tI=new A.aMg(0,"plan")
D.cqq=new A.aMg(1,"list")
D.crA=new A.ajt(C.ac,!0,null,null)})()};
(a=>{a["Xd1qG/jUzl6BVe25VmCB7kMLhiU="]=a.current})($__dart_deferred_initializers__);