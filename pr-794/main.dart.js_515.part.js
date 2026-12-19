((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,O,P,H,Q,A={
dBW(d){var x=B.eD(new B.f4(new B.a6(O.Ww,new A.cCy(d),y.A),new A.cCz(),y.U))
return x},
cCy:function cCy(d){this.a=d},
cCz:function cCz(){},
drJ(){return new A.a8F(null)},
aNN:function aNN(d,e){this.a=d
this.b=e},
a8F:function a8F(d){this.a=d},
aNM:function aNM(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cuw:function cuw(d){this.a=d},
cuk:function cuk(){},
cul:function cul(){},
cum:function cum(){},
cuv:function cuv(){},
cun:function cun(d,e){this.a=d
this.b=e},
cuo:function cuo(d){this.a=d},
cuj:function cuj(d){this.a=d},
cup:function cup(d){this.a=d},
cui:function cui(d){this.a=d},
cuq:function cuq(d,e){this.a=d
this.b=e},
cur:function cur(){},
cus:function cus(){},
cut:function cut(d,e){this.a=d
this.b=e},
cuu:function cuu(d,e){this.a=d
this.b=e},
cuh:function cuh(){},
aHa:function aHa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
O6:function O6(d){this.a=d},
aHb:function aHb(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
c5o:function c5o(d){this.a=d},
c5n:function c5n(d,e){this.a=d
this.b=e},
c5p:function c5p(d){this.a=d},
c5m:function c5m(d,e){this.a=d
this.b=e},
c5q:function c5q(d,e){this.a=d
this.b=e},
c5l:function c5l(d){this.a=d},
aen:function aen(d){this.a=d},
cdZ:function cdZ(){},
ce_:function ce_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cdY:function cdY(d){this.a=d},
dxn(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dBW(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
d7b(d,e,f){var x,w=B.e1(e,0,null)
if(w.gdv(w)==="/partners"){x=w.gef().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ab(d).af("/partners",new P.A8(x,!1),y.X)
return}B.ab(d).af(e,null,y.X)},
Pj(d,e,f){return A.dEN(d,e,f)},
dEN(d,e,f){var x=0,w=B.m(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Pj=B.i(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a0(0,$.u9().gaY(),y.I)
if(!f.ax)j.MY(f.a)
q=f.r
x=q==="parceiros"&&C.f.b4(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a0(0,$.cE(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aSW(s,p),$async$Pj)
case 11:r=h
if(d.e!=null){p=r.a
B.ab(d).af("/chat/"+p,r,y.X)}x=1
break
u=2
x=10
break
case 8:u=7
i=t.pop()
x=10
break
case 7:x=2
break
case 10:case 6:case 4:p=f.ay
x=q==="pagamentos"&&p!=null?12:13
break
case 12:x=d.e!=null?14:15
break
case 14:x=16
return B.d(B.u2(d,e,p,null,null,null),$async$Pj)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a0(0,$.dgr().gdF(),y.e),$async$Pj)
case 17:n=h
p=f.c
m=p==null?null:J.h(n,p)
l=m==null?null:m.x
if(l==null)l=A.dxn(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a92||l==null?18:19
break
case 18:x=20
return B.d(B.bM(null,new A.cGz(f,l),!1,d,!0,!1,null,y.N),$async$Pj)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Ep(f.a),$async$Pj)
case 24:if(d.e!=null)d.P(y.q).f.a2(B.bY(null,null,null,null,null,C.x,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.d7b(d,l,m)
case 22:x=1
break
case 19:if(q===C.a91)j.VH(f.a)
A.d7b(d,l,m)
case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$Pj,w)},
cOw:function cOw(){},
cGz:function cGz(d,e){this.a=d
this.b=e},
cGw:function cGw(d){this.a=d},
cGx:function cGx(d){this.a=d},
cGy:function cGy(d){this.a=d},
aSW(d,e){var x=0,w=B.m(y.R),v,u,t,s,r,q,p
var $async$aSW=B.i(function(f,g){if(f===1)return B.j(g,w)
for(;;)switch(x){case 0:p=$.P().b
p===$&&B.b()
x=3
return B.d(p.T("proposals").ao(0,"partner_id, partner_profiles(business_name, cover_photo_url)").X("id",e).eb(0),$async$aSW)
case 3:u=g
p=J.a4(u)
t=B.Z(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.oH(d,t),$async$aSW)
case 4:r=g
p=s==null
q=B.x(p?null:J.h(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.ep(r,q,t,B.x(p?null:J.h(s,"cover_photo_url")),d,t,null,null,0,null,null,C.il)
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$aSW,w)}},D
J=c[1]
B=c[0]
C=c[2]
F=c[139]
I=c[161]
E=c[148]
K=c[175]
G=c[153]
L=c[325]
M=c[118]
N=c[109]
O=c[253]
P=c[133]
H=c[81]
Q=c[226]
A=a.updateHolder(c[52],A)
D=c[396]
A.aNN.prototype={
K(){return"_TasksTab."+this.b}}
A.a8F.prototype={
R(){return new A.aNM(D.A7)}}
A.aNM.prototype={
ad(){this.aq()
B.jO(new A.cuw(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gS().F($.u9(),y.z),e=B.a_(f.c,y.Z),d=f.d,a0=B.a7(d),a1=a0.i("a6<1>")
C.e.p(e,new B.a6(d,new A.cuk(),a1))
C.e.cn(e,new A.cul())
x=f.b
w=x.length+new B.a6(d,new A.cum(),a1).gA(0)
v=w+e.length
u=new A.cuv()
t=y.p
s=B.a([new B.rZ(new A.cun(h,a2),"Nova tarefa",g)],t)
r=h.w
r=K.uL(B.a([new B.f3("Por fazer",r===D.A7,w,new A.cuo(h),g),new B.f3("Feito",r===D.acA,e.length,new A.cup(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pa(s,g),D.aGZ,r,B.JK(g,g,"O vosso plano",C.kL,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.A7){e=B.a([D.cob,D.aGC],t)
if(x.length===0)e.push(D.aGs)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a93?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gN(C.f.eD(k,B.b5("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a3(k,", ")
i=n.ax?g:D.aGP
s.push(new B.iE(D.aGq,n.e,k,i,!0,new A.cuq(h,n),!1,g))}e.push(B.f2(s,0))}e.push(D.aGB)
e.push(D.bJU)
x=B.a([],t)
if(!new B.a6(d,new A.cur(),a1).gY(0).q())x.push(D.aGt)
else for(d=C.e.gY(d),a0=new B.fi(d,new A.cus(),a0.i("fi<1>"));a0.q();){a1=d.gC(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.o(u.$1(s))
x.push(new B.iE(new H.JJ(!1,!1,new A.cut(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.f2(x,0))
C.e.p(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aGy)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.iE(Q.Pv,n.e,new A.cuu(n,u).$0(),g,!1,g,!0,g))}C.e.p(q,B.a([D.aGA,B.f2(d,0)],t))}return B.cN(g,C.cY,B.nW(D.bVA,40,q,g,!0,!1),!0,g)},
Ky(d,e){return this.bgE(d,e)},
bgE(d,e){var x=0,w=B.m(y.H),v,u,t,s,r,q
var $async$Ky=B.i(function(f,g){if(f===1)return B.j(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bM(null,new A.cuh(),!1,d,!0,!0,null,y.g),$async$Ky)
case 3:q=g
if(q==null){x=1
break}u=e.a0(0,$.u9().gaY(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.LQ(q.d,s,r,t),$async$Ky)
case 4:case 1:return B.k(v,w)}})
return B.l($async$Ky,w)}}
A.aHa.prototype={}
A.O6.prototype={
R(){var x=$.a8()
return new A.aHb(new B.aG(C.as,x),new B.aG(C.as,x))}}
A.aHb.prototype={
m(){var x=this.d,w=$.a8()
x.U$=w
x.W$=0
x=this.e
x.U$=w
x.W$=0
this.a7()},
t(d){var x=this,w=null,v=B.aM(d,w,y.w).w
return B.dM(B.v(B.a([B.f("Nova tarefa",w,w,w,w,B.aD(d).ok.r,w,w),C.a0,G.yQ(x.d,x.w,"T\xedtulo"),C.V,G.yQ(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,M.cZc("Prazo (opcional)",new A.c5o(x),x.f),C.aD,new N.a0f(x.r,new A.c5p(x),w),C.a0,new B.fR("Adicionar",new A.c5q(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.Y(20,20,20,v.f.d+20),w,C.av)}}
A.aen.prototype={
KJ(d,e,f,g){return this.b7P(0,e,f,g)},
b7P(d,e,f,g){var x=0,w=B.m(y.H),v,u
var $async$KJ=B.i(function(h,i){if(h===1)return B.j(i,w)
for(;;)switch(x){case 0:if(g.f)F.cON(g.a)
x=3
return B.d(f.a0(0,$.w2().$1(g.a).gdF(),y.B),$async$KJ)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.Th(e,u,!1),$async$KJ)
case 4:case 1:return B.k(v,w)}})
return B.l($async$KJ,w)},
b8(d,e){var x,w,v,u,t,s=y.T,r=e.F(B.cH($.cE(),new A.cdZ(),y.v,s),s)
s=e.F($.cPD().$1(new B.XF(null,4,r)),y.F)
x=s.gu(s)
if(x==null||J.du(x))return C.aa
s=B.a([],y.G)
for(w=J.c9(x),v=w.gY(x),u=y.D;v.q();){t=v.gC(v)
t=e.F($.w2().$1(t.a),u)
t=t.gu(t)
if(t!=null)s.push(t)}v=B.aL(y.N)
for(w=w.gY(x);w.q();){u=w.gC(w)
if(u.f)v.D(0,u.a)}return new B.N(C.Co,B.v(B.a([D.bJv,D.bJw,new F.Ky(s,new A.ce_(this,d,e,x),v,null)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["O6(K)","~(dD)","C(nb)"])
A.cCy.prototype={
$1(d){return d.a===this.a},
$S:110}
A.cCz.prototype={
$1(d){return d.b},
$S:1465}
A.cuw.prototype={
$0(){return this.a.gS().a0(0,$.u9().gaY(),y.I).lJ()},
$S:1}
A.cuk.prototype={
$1(d){return d.x===C.HX},
$S:101}
A.cul.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bw(0,x==null?d.ch:x)},
$S:295}
A.cum.prototype={
$1(d){return d.x===C.l3},
$S:101}
A.cuv.prototype={
$1(d){return C.f.aM(C.j.j(B.av(d)),2,"0")+"/"+C.f.aM(C.j.j(B.an(d)),2,"0")},
$S:146}
A.cun.prototype={
$0(){var x=this.a
return x.Ky(this.b,x.gS())},
$S:0}
A.cuo.prototype={
$0(){var x=this.a
return x.n(new A.cuj(x))},
$S:0}
A.cuj.prototype={
$0(){return this.a.w=D.A7},
$S:0}
A.cup.prototype={
$0(){var x=this.a
return x.n(new A.cui(x))},
$S:0}
A.cui.prototype={
$0(){return this.a.w=D.acA},
$S:0}
A.cuq.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Pj(w,x.gS(),this.b)},
$S:0}
A.cur.prototype={
$1(d){return d.x===C.l3},
$S:101}
A.cus.prototype={
$1(d){return d.x===C.l3},
$S:101}
A.cut.prototype={
$0(){return this.a.gS().a0(0,$.u9().gaY(),y.I).Ep(this.b.a)},
$S:0}
A.cuu.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.o(this.b.$1(v))},
$S:38}
A.cuh.prototype={
$1(d){return D.cnX},
$S:z+0}
A.c5o.prototype={
$1(d){var x=this.a
return x.n(new A.c5n(x,d))},
$S:473}
A.c5n.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.c5p.prototype={
$1(d){var x=this.a
return x.n(new A.c5m(x,d))},
$S:121}
A.c5m.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.c5q.prototype={
$0(){var x,w,v,u=this.a
u.n(new A.c5l(u))
if(u.w!=null)return
x=B.am(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.an(new A.aHa(w,v,u.f,u.r))},
$S:0}
A.c5l.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cdZ.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:39}
A.ce_.prototype={
$1(d){var x=this
return x.a.KJ(0,x.b,x.c,J.cQ3(x.d,new A.cdY(d)))},
$S:z+1}
A.cdY.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cOw.prototype={
$1(d){return this.aFx(d)},
aFx(d){var x=0,w=B.m(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.T("task_templates").cv(0),$async$$1)
case 7:s=f
r=B.L(y.N,y.c)
for(p=J.al(s),o=y.P;p.q();){q=p.gC(p)
J.be(r,B.Z(J.h(o.a(q),"id")),B.drI(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bFZ
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$$1,w)},
$S:1466}
A.cGz.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.aab,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.p(u,B.a([C.M,B.f(C.f.B(w),x,x,x,x,D.c5p,x,x)],v))}u.push(C.bI)
u.push(new B.ak(B.zm(D.aD8,D.cgD,new A.cGw(d),x),x))
if(this.b!=null)C.e.p(u,B.a([C.M,new B.ak(B.h0(L.aaC,new A.cGx(d),x),x)],v))
u.push(C.aw)
u.push(new B.ak(B.cO(C.mL,x,x,new A.cGy(d),x,x),x))
return B.bE(!0,new B.N(C.Nh,B.v(u,C.E,C.h,C.I),x),x,C.a_,!0)},
$S:29}
A.cGw.prototype={
$0(){return B.am(this.a,!1).an("done")},
$S:0}
A.cGx.prototype={
$0(){return B.am(this.a,!1).an("open")},
$S:0}
A.cGy.prototype={
$0(){return B.am(this.a,!1).bo()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bA,[A.cCy,A.cCz,A.cuk,A.cum,A.cuv,A.cur,A.cus,A.cuh,A.c5o,A.c5p,A.cdZ,A.ce_,A.cdY,A.cOw,A.cGz])
w(A.aNN,B.fj)
w(A.a8F,B.dA)
w(A.aNM,B.dx)
x(B.bW,[A.cuw,A.cun,A.cuo,A.cuj,A.cup,A.cui,A.cuq,A.cut,A.cuu,A.c5n,A.c5m,A.c5q,A.c5l,A.cGw,A.cGx,A.cGy])
w(A.cul,B.cG)
w(A.aHa,B.O)
w(A.O6,B.G)
w(A.aHb,B.a0)
w(A.aen,B.eS)})()
B.bH(b.typeUniverse,JSON.parse('{"a8F":{"G":[],"e":[]},"O6":{"G":[],"e":[]},"aNM":{"a0":["a8F"]},"aHb":{"a0":["O6"]},"aen":{"G":[],"e":[]}}'))
var y=(function rtii(){var x=B.A
return{F:x("aw<r<nb>?>"),D:x("aw<dD?>"),R:x("ep"),v:x("es"),Z:x("oZ"),e:x("F<a5<c,B4>>"),B:x("F<dD?>"),E:x("q<f3>"),G:x("q<dD>"),s:x("q<c>"),p:x("q<e>"),r:x("a5<c,B4>"),P:x("a5<c,@>"),U:x("f4<+(c,c),c>"),w:x("dC"),N:x("c"),I:x("py"),z:x("B3"),c:x("B4"),A:x("a6<+(c,c)>"),g:x("aHa"),q:x("dh"),h:x("a5<c,@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aD8=new B.aT(C.cz,null,null,null,null,null)
D.aGq=new H.JJ(!1,!1,null,null)
D.aGx=new B.iE(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bcV=x([D.aGx],y.p)
D.aGs=new B.Su(D.bcV,0,null)
D.aGt=new B.iE(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aGy=new B.iE(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aGA=new E.DQ("Feito",null)
D.aGB=new E.DQ("As vossas tarefas",null)
D.aGC=new E.DQ("Pr\xf3ximas tarefas",null)
D.aGP=new B.e4("Nova",C.d4,null)
D.aGZ=new B.lr("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bFZ=new B.cd(C.cI,[],B.A("cd<c,B4>"))
D.bJv=new B.N(C.bw,C.aaj,null)
D.asI=new B.Y(20,2,20,10)
D.c89=new B.B("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bJw=new B.N(D.asI,D.c89,null)
D.cc6=new B.B("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bJU=new B.N(C.kw,D.cc6,null)
D.cjY=B.cl("aen")
D.bVA=new B.fp([D.cjY],B.A("fp<l6>"))
D.c5p=new B.M(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cgD=new B.B("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cnX=new A.O6(null)
D.cob=new A.aen(null)
D.A7=new A.aNN(0,"todo")
D.acA=new A.aNN(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dSA","dgr",()=>B.eh(new A.cOw(),null,!1,null,null,y.r))})()};
(a=>{a["USqBqXdaYx14PCqcMIf4zBh1h1o="]=a.current})($__dart_deferred_initializers__);