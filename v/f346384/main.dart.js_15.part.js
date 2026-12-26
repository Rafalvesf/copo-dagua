((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dlR(d){if(D.bXs.u(0,d))return"no "+d
if(D.bXr.u(0,d))return"na "+d
if(D.bXZ.u(0,d))return"nos "+d
return"em "+d},
dTP(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="P\xf4r",i="Feito"
if(d.z)x="em todo o pa\xeds"
else{w=A.a([],y.s)
v=d.x
if(v.length!==0)w.push(B.dlR(v))
v=d.y
if(v!=null)w.push("at\xe9 "+A.o(v)+" km")
x=C.e.Z(w,", ")}w=d.Q
u=w.length===0?"":C.e.gI(w)
w=d.c
v=d.a
t=v?new A.a6(A.a([u,x],y.s),new B.cSI(),y.U).Z(0," "):"O nome, o que fazes e onde"
s=d.b
r=s?i:"O teu log\xf3tipo ou uma foto tua"
q=w>=3
if(q)w=""+w+" fotos"
else w=w===0?"A primeira \xe9 a capa do cart\xe3o":"Faltam "+(3-w)+" de 3 fotos"
p=d.d
o=p?i:"O que fazes, em 50 letras ou mais"
n=d.e
m=n?i:"Com pre\xe7o recebes mais pedidos"
l=d.f
if(l&&d.r)k=i
else k=l?"Falta o IBAN e ativar os pagamentos":"NIF e IBAN"
l=l&&d.r
return A.a([new A.lr("Nome, categoria e zona",t,v,j,C.yk),new A.lr("Foto de perfil",r,s,j,C.a2u),new A.lr("Fotos do teu trabalho",w,q,"Juntar",C.a2v),new A.lr("Descri\xe7\xe3o",o,p,j,C.yk),new A.lr("Pre\xe7os",m,n,j,C.GV),new A.lr("Dados banc\xe1rios",k,l,j,C.GW)],y.S)},
cSI:function cSI(){},
ddo(d){return new B.B8(d,null)},
B8:function B8(d,e){this.d=d
this.a=e},
agU:function agU(d,e,f,g){var _=this
_.w=$
_.x=!1
_.y=d
_.z=e
_.Q=f
_.as=g
_.at=null
_.ax="50 km"
_.ch=_.ay=null
_.d=$
_.c=_.a=null},
cnm:function cnm(d,e,f){this.a=d
this.b=e
this.c=f},
cnl:function cnl(d,e){this.a=d
this.b=e},
cnB:function cnB(d){this.a=d},
cnA:function cnA(d,e){this.a=d
this.b=e},
cny:function cny(d){this.a=d},
cnz:function cnz(){},
cnr:function cnr(d,e,f){this.a=d
this.b=e
this.c=f},
cni:function cni(d){this.a=d},
cnj:function cnj(d){this.a=d},
cnk:function cnk(d){this.a=d},
cno:function cno(d){this.a=d},
cnn:function cnn(){},
cnp:function cnp(d){this.a=d},
cnx:function cnx(d){this.a=d},
cnu:function cnu(d){this.a=d},
cnt:function cnt(d,e){this.a=d
this.b=e},
cnv:function cnv(d){this.a=d},
cns:function cns(d,e){this.a=d
this.b=e},
cnw:function cnw(d){this.a=d},
cnq:function cnq(d){this.a=d},
aEe:function aEe(d){this.a=d},
bKH:function bKH(d){this.a=d},
bKI:function bKI(d){this.a=d},
asd:function asd(d,e){this.c=d
this.a=e},
pw:function pw(d,e,f){this.c=d
this.d=e
this.a=f},
Ti:function Ti(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
b8T:function b8T(d){this.a=d},
b8S:function b8S(d,e){this.a=d
this.b=e}},D,E,F,G,H
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[441]
E=c[396]
F=c[151]
G=c[442]
H=c[256]
B.B8.prototype={
P(){var x=$.ac()
return new B.agU(new A.aJ(C.au,x),new A.aJ(C.au,x),E.WE,A.a([],y.s))}}
B.agU.prototype={
af(){var x,w,v,u=this
u.ar()
x=u.gR().a_(0,$.bc(),y.D).b
w=x==null
v=w?null:x.r
u.w=v===!0?3:C.k.ad(u.a.d,0,3)
v=w?null:x.x
if(v==null)v=""
u.y.sbx(0,v)
if(!w&&J.dM(x.as))u.z.sbx(0,J.fv(x.as))
A.k4(u.gb8z(),y.H)},
Te(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Te=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.gR()
x=7
return A.d(p.a_(0,$.uK().gb1(),y.r).O6(),$async$Te)
case 7:r=e
if(s.c==null){x=1
break}p=p.a_(0,$.bc(),y.D).b
o=p==null?null:p.Q
q=o==null?C.a9:o
s.p(new B.cnm(s,r,q))
u=2
x=6
break
case 4:u=3
m=t.pop()
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Te,w)},
m(){var x=this.y,w=$.ac()
x.a0$=w
x.X$=0
x=this.z
x.a0$=w
x.X$=0
this.a8()},
Jw(d){return this.p(new B.cnl(this,d))},
bml(d){this.p(new B.cnA(this,J.d0a(this.Q,new B.cnB(d))))},
gbfd(){if(this.as.length===0)return""
return J.d0b(this.Q,new B.cny(this),new B.cnz()).b},
gDg(){var x,w=this.at
if(w!=null){x=w.f
return x.length!==0?x:w.a}return C.f.B(this.z.a.a)},
KP(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$KP=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(new A.mk().pI(C.fx),$async$KP)
case 3:s=e
if(s==null){x=1
break}x=4
return A.d(s.jN(),$async$KP)
case 4:t=e
if(u.c==null){x=1
break}u.p(new B.cnr(u,s,t))
case 1:return A.l(v,w)}})
return A.m($async$KP,w)},
rJ(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$rJ=A.j(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:d=r.ay
if(d==null){x=1
break}r.p(new B.cni(r))
u=4
i=r.gR()
h=$.bc()
q=i.a_(0,h.gb1(),y.A)
x=q.x!=null?7:8
break
case 7:x=9
return A.d(q.pf(),$async$rJ)
case 9:case 8:p=C.f.B(r.y.a.a)
o=i.a_(0,$.uK().gb1(),y.r)
g=y.D
f=i.a_(0,h,g).b
f=f==null?null:f.b
x=C.f.B(f==null?"":f).length===0?10:11
break
case 10:x=12
return A.d(q.Ho(p),$async$rJ)
case 12:case 11:f=J.dY(r.Q,new B.cnj(r))
f=A.V(f,f.$ti.i("z.E"))
x=13
return A.d(o.yM(f),$async$rJ)
case 13:x=14
return A.d(o.yv(d),$async$rJ)
case 14:n=r.ax==="Todo o pa\xeds"
m=A.a([],y.s)
if(r.gDg().length!==0)J.ba(m,r.gDg())
f=n?null:A.e2(C.e.gI(r.ax.split(" ")),null)
x=15
return A.d(o.bFj(p,f,m,n),$async$rJ)
case 15:g=i.a_(0,h,g).b
l=g==null?null:g.a
k=r.at
x=l!=null&&k!=null?16:17
break
case 16:u=19
x=22
return A.d(F.aXE(l,k.aDZ()),$async$rJ)
case 22:i.ai($.anr())
u=4
x=21
break
case 19:u=18
a0=t.pop()
x=21
break
case 18:x=4
break
case 21:case 17:x=23
return A.d(q.X5(),$async$rJ)
case 23:i.ai($.Ra())
if(r.c!=null)r.Jw(3)
s.push(6)
x=5
break
case 4:u=3
a1=t.pop()
m=A.a9(a1)
if(m instanceof A.w_){j=m
m=r.c
if(m!=null)m.O(y.q).f.a3(A.c3(null,null,null,null,null,C.x,null,A.h(j.a,null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))}else{m=r.c
if(m!=null)m.O(y.q).f.a3(D.c0Q)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new B.cnk(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$rJ,w)},
t(d){var x,w=this,v=w.w
v===$&&A.b()
switch(v){case 0:x=w.b9R()
break
case 1:x=w.beS()
break
case 2:x=w.beu()
break
default:x=D.co1
break}return new A.w4(v,v,x,null)},
b9R(){var x,w,v,u=this,t=null,s=u.y,r=C.f.B(s.a.a).length!==0&&u.as.length!==0,q=A.aN(y.N)
for(x=J.ag(u.Q),w=u.as;x.q();){v=x.gD(x)
if(C.e.u(w,v.a))q.C(0,v.b)}s=A.xx(t,!1,s,t,"O nome que os clientes veem",t,!1,t,new B.cno(u),t,t)
if(J.dL(u.Q))q=D.c_6
else{x=A.a([],y.s)
for(w=J.ag(u.Q);w.q();)x.push(w.gD(w).b)
q=new B.Ti(x,q,3,u.gbmk(),t)}q=A.w(A.a([new B.pw("Nome do neg\xf3cio",s,t),C.iJ,new B.pw("O que fazes (at\xe9 3)",q,t)],y.p),C.D,C.h,C.j)
return A.qO(t,"\xc0 Nossa!",!1,q,new A.nL("Continuar",r?new B.cnp(u):t,!1,t),3,0,t,t,t,t,C.t,"Como se chama o teu neg\xf3cio?",t)},
beS(){var x,w=this,v=null,u=w.at,t=A.a0J(!0,w.z,v,!1,"Cidade ou morada",v,new B.cnu(w),"Onde est\xe1s?"),s=A.a5(22),r=u==null
if((r?v:u.w)!=null){x=(r?v:u.x)!=null
r=x}else r=!1
t=A.w(A.a([new B.pw("Onde est\xe1s",t,v),C.V,A.xc(s,r?new A.ud(w.gDg(),v,u.w,u.x,170,v):A.x(C.H,D.aEy,C.q,C.ai,v,v,v,170,v,v,v,v,v)),C.iJ,new B.pw("Deslocas-te at\xe9",new B.Ti(D.bE3,A.ex([w.ax],y.N),2,new B.cnv(w),v),v)],y.p),C.D,C.h,C.j)
return A.qO(v,"\xc0 Nossa!",!1,t,new A.nL("Continuar",w.gDg().length!==0?new B.cnw(w):v,!1,v),3,1,v,v,new B.cnx(w),v,C.t,"Onde trabalhas?",v)},
beu(){var x,w,v,u,t,s=this,r=null,q=C.f.B(s.y.a.a),p=s.ch,o=s.gbfd(),n=A.a([],y.s)
if(o.length!==0)n.push(o)
if(s.gDg().length!==0)n.push(B.dlR(s.gDg()))
x=C.e.Z(n," ")
n=A.aX(C.y,1.5)
w=p==null
v=w?r:A.dwj(C.bj,new A.AU(p,1),r)
u=w?D.aEW:r
t=y.p
n=A.aA(A.aC(A.bH(C.as,A.a([A.x(C.H,u,C.q,r,r,new A.R(C.t,v,n,r,r,r,C.aq),r,180,r,r,r,r,180),A.c9(4,A.x(C.H,H.vT,C.q,r,r,C.fp,r,44,r,r,r,r,44),r,r,r,4,r,r)],t),C.x,C.az,r),180,180),s.gbeC(),"Escolher foto de perfil")
v=A.eo(A.a5(22),C.b9)
u=A.a([],t)
if(!w)u.push(A.Sa(A.atQ(p,!1,C.bj,!1,44,44)))
else u.push(new A.cd(q.length===0?"?":q,44,r,!1,!0,r))
u.push(C.a7)
w=A.a([A.H(A.a([new A.cV(1,C.aY,A.h(q,1,C.N,r,r,C.a3,r,r),r),C.d6,A.b2(C.hW,$.aG,r,r,18)],t),C.u,C.h,C.j,0,r)],t)
if(x.length!==0)w.push(A.h(x,1,C.N,r,r,C.J,r,r))
u.push(A.X(A.w(w,C.G,C.h,C.I),1))
n=A.w(A.a([n,C.bz,A.x(r,A.H(u,C.u,C.h,C.j,0,r),C.q,r,r,new A.cB(C.t,r,r,r,v),r,r,r,C.fs,r,r,r)],t),C.u,C.h,C.I)
w=s.x
return A.qO(r,"\xc0 Nossa!",!0,n,new A.nL("Criar o meu perfil",s.ay==null?r:s.gbdC(),w,r),3,2,r,r,new B.cnq(s),r,C.t,"A tua foto de perfil",r)}}
B.aEe.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=e.F($.Ra(),y.i),k=l.gv(l)
if(k==null)x=D.bB2
else{l=A.a([],y.s)
for(w=B.dTP(k),v=0;v<6;++v){u=w[v]
if(!u.c)l.push(u.a)}x=l}t=x.length
l=t===0
if(l)w="O teu perfil est\xe1 criado e completo. J\xe1 podes pedir a verifica\xe7\xe3o."
else w="O teu perfil est\xe1 criado. Completa "+(t===1?"este passo":"estes "+t+" passos")+" e pede a verifica\xe7\xe3o."
s=y.p
r=A.a([],s)
if(t>0){q=A.eo(A.a5(18),C.b9)
p=A.a([],s)
for(o=x.length,v=0;v<x.length;x.length===o||(0,A.J)(x),++v){u=x[v]
n=new A.be(C.cU,2,C.ah,-1)
p.push(new A.bL(m,40,A.H(A.a([A.x(m,m,C.q,m,m,new A.R(m,m,new A.dF(n,n,n,n),m,m,m,C.aq),m,20,m,m,m,m,20),C.af,A.h(u,m,m,m,m,C.bS,m,m)],s),C.u,C.h,C.j,0,m),m))}C.e.n(r,A.a([A.x(m,A.w(p,C.u,C.h,C.j),C.q,m,m,new A.cB(C.t,m,m,m,q),m,m,m,G.NY,m,m,m),C.iJ],s))}l=l?"Pedir a verifica\xe7\xe3o":"Completar o perfil"
r.push(new A.nL(l,new B.bKH(d),!1,m))
return A.qO(w,"\xc0 Nossa!",!0,D.aBM,A.w(r,C.D,C.h,C.I),3,2,new A.th("Preferes fazer depois?","Ir para o In\xedcio",new B.bKI(d),m),m,m,m,C.t,"J\xe1 est\xe1 quase!",m)}}
B.asd.prototype={
t(d){var x=null
return A.h(this.c.toUpperCase(),x,x,x,x,C.aH,x,x)}}
B.pw.prototype={
t(d){return A.w(A.a([new B.asd(this.c,null),C.M,this.d],y.p),C.D,C.h,C.I)}}
B.Ti.prototype={
t(d){return A.jo(new B.b8T(this))}}
var z=a.updateTypes(["E<~>()","~(c)"])
B.cSI.prototype={
$1(d){return d.length!==0},
$S:6}
B.cnm.prototype={
$0(){var x,w,v=this.a,u=this.b
v.Q=u
for(u=J.ag(u),w=this.c,v=v.as;u.q();){x=u.gD(u)
if(C.e.u(w,x.b)&&v.length<3)v.push(x.a)}},
$S:0}
B.cnl.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.cnB.prototype={
$1(d){return d.b===this.a},
$S:86}
B.cnA.prototype={
$0(){var x=this.a,w=x.as,v=this.b.a
if(C.e.u(w,v))C.e.M(w,v)
else if(w.length<3)w.push(v)
else x.c.O(y.q).f.a3(D.c0I)},
$S:0}
B.cny.prototype={
$1(d){return d.a===C.e.gI(this.a.as)},
$S:86}
B.cnz.prototype={
$0(){return D.bNm},
$S:1555}
B.cnr.prototype={
$0(){var x=this.a
x.ay=this.b
x.ch=this.c},
$S:0}
B.cni.prototype={
$0(){return this.a.x=!0},
$S:0}
B.cnj.prototype={
$1(d){return C.e.u(this.a.as,d.a)},
$S:86}
B.cnk.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cno.prototype={
$1(d){return this.a.p(new B.cnn())},
$S:3}
B.cnn.prototype={
$0(){},
$S:0}
B.cnp.prototype={
$0(){return this.a.Jw(1)},
$S:0}
B.cnx.prototype={
$0(){return this.a.Jw(0)},
$S:0}
B.cnu.prototype={
$1(d){var x=this.a
return x.p(new B.cnt(x,d))},
$S:136}
B.cnt.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.cnv.prototype={
$1(d){var x=this.a
return x.p(new B.cns(x,d))},
$S:3}
B.cns.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.cnw.prototype={
$0(){return this.a.Jw(2)},
$S:0}
B.cnq.prototype={
$0(){return this.a.Jw(1)},
$S:0}
B.bKH.prototype={
$0(){return A.af(this.a).bR(0,"/partner-home",null)},
$S:0}
B.bKI.prototype={
$0(){return A.af(this.a).bR(0,"/partner-home",null)},
$S:0}
B.b8T.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.e,n=(e.b-8*(o-1))/o
o=A.a([],y.p)
for(x=p.c,w=x.length,v=p.d,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u]
s=v.u(0,t)?C.y:C.t
r=v.u(0,t)?C.t:C.y
o.push(new A.bL(n,q,new A.h1(A.eZ(C.H,A.h(t,1,C.N,q,q,new A.P(!0,r,q,q,q,q,14,C.F,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),C.a4,q),q,C.aL,new A.cB(s,q,q,q,C.pc),C.cl,q,44,q,C.jT,q),new B.b8S(p,t),t,q),q))}return A.eB(C.bp,o,C.q,C.bH,8,8)},
$S:218}
B.b8S.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=B.agU.prototype,"gb8z","Te",0)
w(v,"gbmk","bml",1)
x(v,"gbeC","KP",0)
x(v,"gbdC","rJ",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bx,[B.cSI,B.cnB,B.cny,B.cnj,B.cno,B.cnu,B.cnv])
w(B.B8,A.dG)
w(B.agU,A.dz)
x(A.bR,[B.cnm,B.cnl,B.cnA,B.cnz,B.cnr,B.cni,B.cnk,B.cnn,B.cnp,B.cnx,B.cnt,B.cns,B.cnw,B.cnq,B.bKH,B.bKI,B.b8S])
w(B.aEe,A.eR)
x(A.F,[B.asd,B.pw,B.Ti])
w(B.b8T,A.cz)})()
A.bC(b.typeUniverse,JSON.parse('{"B8":{"I":[],"e":[],"f":[]},"agU":{"Z":["B8"]},"aEe":{"I":[],"e":[],"f":[]},"asd":{"F":[],"e":[],"f":[]},"pw":{"F":[],"e":[],"f":[]},"Ti":{"F":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.A
return{i:x("av<Fk?>"),A:x("pj"),D:x("cD"),M:x("e4<c>"),S:x("r<lr>"),s:x("r<c>"),p:x("r<e>"),r:x("pN"),N:x("c"),U:x("a6<c>"),q:x("dh"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aBM=new A.Aj(C.fP,200,null)
D.aEy=new A.aZ(C.f3,32,C.a_,null,null,null)
D.aEW=new A.aZ(C.ix,40,C.a_,null,null,null)
D.bB2=x(["Fotos do teu trabalho","Pre\xe7os","Dados banc\xe1rios"],y.s)
D.bE3=x(["10 km","25 km","50 km","Todo o pa\xeds"],y.s)
D.bNm=new A.ie("","","")
D.bJG={Maia:0,Amadora:1,"Figueira da Foz":2,"P\xf3voa de Varzim":3,"Covilh\xe3":4,Guarda:5,"Nazar\xe9":6,Ericeira:7,Madeira:8,Trofa:9,"Lourinh\xe3":10,Batalha:11,"Goleg\xe3":12}
D.bXr=new A.e4(D.bJG,13,y.M)
D.bK0={Porto:0,Funchal:1,Algarve:2,Cartaxo:3,Entroncamento:4,Montijo:5,Seixal:6,Barreiro:7}
D.bXs=new A.e4(D.bK0,8,y.M)
D.bJP={"A\xe7ores":0}
D.bXZ=new A.e4(D.bJP,1,y.M)
D.c_6=new A.l2(null,148,20,C.hg,0,null)
D.cdX=new A.D("Escolhe at\xe9 3.",null,null,null,null,null,null,null,null,null)
D.c0I=new A.bM(D.cdX,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null)
D.caT=new A.D("N\xe3o foi poss\xedvel criar o perfil. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c0Q=new A.bM(D.caT,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null)
D.co1=new B.aEe(null)})()};
(a=>{a["gbRONd/R155cukKgN/lq+dE5QHw="]=a.current})($__dart_deferred_initializers__);