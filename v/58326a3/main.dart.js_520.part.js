((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dJO(d){var x=B.f9(new B.eA(new B.a7(Q.WS,new A.cHZ(d),y.A),new A.cI_(),y.U))
return x},
cHZ:function cHZ(d){this.a=d},
cI_:function cI_(){},
dzn(){return new A.aae(null)},
aQU:function aQU(d,e){this.a=d
this.b=e},
aae:function aae(d){this.a=d},
aQT:function aQT(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
czX:function czX(d){this.a=d},
czL:function czL(){},
czM:function czM(){},
czN:function czN(){},
czW:function czW(){},
czO:function czO(d,e){this.a=d
this.b=e},
czP:function czP(d){this.a=d},
czK:function czK(d){this.a=d},
czQ:function czQ(d){this.a=d},
czJ:function czJ(d){this.a=d},
czR:function czR(d,e){this.a=d
this.b=e},
czS:function czS(){},
czT:function czT(){},
czU:function czU(d,e){this.a=d
this.b=e},
czV:function czV(d,e){this.a=d
this.b=e},
czI:function czI(){},
aKf:function aKf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
P7:function P7(d){this.a=d},
aKg:function aKg(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cc5:function cc5(d){this.a=d},
cc4:function cc4(d,e){this.a=d
this.b=e},
cc6:function cc6(d){this.a=d},
cc3:function cc3(d,e){this.a=d
this.b=e},
cc7:function cc7(d,e){this.a=d
this.b=e},
cc2:function cc2(d){this.a=d},
ag9:function ag9(d){this.a=d},
ck_:function ck_(){},
ck0:function ck0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cjZ:function cjZ(d){this.a=d},
dFh(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dJO(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
ddz(d,e,f){var x,w=B.dA(e,0,null)
if(w.gdd(w)==="/partners"){x=w.gen().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ag("/partners",new N.Lx(x,!1),y.X)
return}B.ae(d).ag(e,null,y.X)},
Qt(d,e,f){return A.dMD(d,e,f)},
dMD(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qt=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a0(0,$.zk().gb1(),y.I)
if(!f.ax)j.Nz(f.a)
q=f.r
x=q==="parceiros"&&C.f.b2(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a0(0,$.cp(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aVY(s,p),$async$Qt)
case 11:r=h
if(d.e!=null){p=r.a
B.ae(d).ag("/chat/"+p,r,y.X)}x=1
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
return B.d(B.rH(d,e,p,null,null,null),$async$Qt)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a0(0,$.dnl().gdO(),y.e),$async$Qt)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dFh(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9p||l==null?18:19
break
case 18:x=20
return B.d(B.bQ(null,new A.cLU(f,l),!1,d,!0,!1,null,y.N),$async$Qt)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.EU(f.a),$async$Qt)
case 24:if(d.e!=null)d.O(y.q).f.a4(B.c7(null,null,null,null,null,C.y,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.ddz(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9o)j.Wh(f.a)
A.ddz(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qt,w)},
cTL:function cTL(){},
cLU:function cLU(d,e){this.a=d
this.b=e},
cLR:function cLR(d){this.a=d},
cLS:function cLS(d){this.a=d},
cLT:function cLT(d){this.a=d},
aVY(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aVY=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.P().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").al(0,"partner_id, partner_profiles(business_name, cover_photo_url)").V("id",e).e8(0),$async$aVY)
case 3:u=g
p=J.a6(u)
t=B.a_(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.qb(d,t),$async$aVY)
case 4:r=g
p=s==null
q=B.w(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eD(r,q,t,B.w(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.j1)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aVY,w)}},D,P,Q
J=c[1]
B=c[0]
C=c[2]
F=c[139]
I=c[166]
E=c[149]
K=c[183]
G=c[158]
L=c[124]
M=c[338]
N=c[136]
H=c[85]
O=c[251]
A=a.updateHolder(c[52],A)
D=c[409]
P=c[78]
Q=c[410]
A.aQU.prototype={
I(){return"_TasksTab."+this.b}}
A.aae.prototype={
P(){return new A.aQT(D.Af)}}
A.aQT.prototype={
ad(){this.aq()
B.jJ(new A.czX(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gS().G($.zk(),y.z),e=B.U(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.czL(),a1))
C.e.cu(e,new A.czM())
x=f.b
w=x.length+new B.a7(d,new A.czN(),a1).gA(0)
v=w+e.length
u=new A.czW()
t=y.p
s=B.a([new B.qO(new A.czO(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.eq("Por fazer",r===D.Af,w,new A.czP(h),g),new B.eq("Feito",r===D.acZ,e.length,new A.czQ(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pv(s,g),D.aHm,new K.mg(r,16,!1,g),B.vn(g,g,"O vosso plano",C.hH,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Af){e=B.a([D.cof,D.aGX],t)
if(x.length===0)e.push(D.aGN)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9q?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.C(C.e.gJ(C.f.eW(k,B.aU("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a1(k,", ")
i=n.ax?g:D.aHa
s.push(new B.im(D.aGL,n.e,k,i,!0,new A.czR(h,n),!1,g))}e.push(B.eQ(s,0))}e.push(D.aGW)
e.push(D.bKF)
x=B.a([],t)
if(!new B.a7(d,new A.czS(),a1).gW(0).q())x.push(D.aGO)
else for(d=C.e.gW(d),a0=new B.fE(d,new A.czT(),a0.i("fE<1>"));a0.q();){a1=d.gE(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.im(new H.Kz(!1,!1,new A.czU(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.eQ(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aGT)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.im(O.PT,n.e,new A.czV(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aGV,B.eQ(d,0)],t))}return B.cO(g,C.cS,B.nQ(D.bVX,40,q,g,!0,!1),!0,g)},
L1(d,e){return this.biV(d,e)},
biV(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$L1=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bQ(null,new A.czI(),!1,d,!0,!0,null,y.g),$async$L1)
case 3:q=g
if(q==null){x=1
break}u=e.a0(0,$.zk().gb1(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Mm(q.d,s,r,t),$async$L1)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L1,w)}}
A.aKf.prototype={}
A.P7.prototype={
P(){var x=$.ab()
return new A.aKg(new B.aI(C.ao,x),new B.aI(C.ao,x))}}
A.aKg.prototype={
m(){var x=this.d,w=$.ab()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=B.aT(d,w,y.w).w
return B.dU(B.x(B.a([B.h("Nova tarefa",w,w,w,w,B.az(d).ok.r,w,w),C.a_,G.zu(x.d,x.w,"T\xedtulo"),C.T,G.zu(x.e,w,"Descri\xe7\xe3o (opcional)"),C.T,L.d3Z("Prazo (opcional)",new A.cc5(x),x.f),C.aA,new P.a1J(x.r,new A.cc6(x),w),C.a_,new B.h_("Adicionar",new A.cc7(x,d),!1,w)],y.p),C.E,C.h,C.I),C.y,w,new B.a3(20,20,20,v.f.d+20),w,C.au)}}
A.ag9.prototype={
Lc(d,e,f,g){return this.b9Z(0,e,f,g)},
b9Z(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Lc=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cU1(g.a)
x=3
return B.d(f.a0(0,$.wH().$1(g.a).gdO(),y.B),$async$Lc)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.UA(e,u,!1),$async$Lc)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Lc,w)},
b8(d,e){var x,w,v,u,t,s=y.T,r=e.G(B.cz($.cp(),new A.ck_(),y.v,s),s)
s=e.G($.cUW().$1(new B.Zk(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dF(x))return C.a8
s=B.a([],y.G)
for(w=J.cb(x),v=w.gW(x),u=y.D;v.q();){t=v.gE(v)
t=e.G($.wH().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gE(w)
if(u.f)v.B(0,u.a)}return new B.S(C.CI,B.x(B.a([D.bKf,D.bKg,new F.Lt(s,new A.ck0(this,d,e,x),v,null)],y.p),C.E,C.h,C.l),null)}}
var z=a.updateTypes(["P7(M)","~(dq)","C(nH)"])
A.cHZ.prototype={
$1(d){return d.a===this.a},
$S:460}
A.cI_.prototype={
$1(d){return d.b},
$S:1535}
A.czX.prototype={
$0(){return this.a.gS().a0(0,$.zk().gb1(),y.I).nA()},
$S:1}
A.czL.prototype={
$1(d){return d.x===C.Ic},
$S:105}
A.czM.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bA(0,x==null?d.ch:x)},
$S:424}
A.czN.prototype={
$1(d){return d.x===C.l2},
$S:105}
A.czW.prototype={
$1(d){return C.f.aO(C.j.k(B.aw(d)),2,"0")+"/"+C.f.aO(C.j.k(B.aq(d)),2,"0")},
$S:147}
A.czO.prototype={
$0(){var x=this.a
return x.L1(this.b,x.gS())},
$S:0}
A.czP.prototype={
$0(){var x=this.a
return x.p(new A.czK(x))},
$S:0}
A.czK.prototype={
$0(){return this.a.w=D.Af},
$S:0}
A.czQ.prototype={
$0(){var x=this.a
return x.p(new A.czJ(x))},
$S:0}
A.czJ.prototype={
$0(){return this.a.w=D.acZ},
$S:0}
A.czR.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qt(w,x.gS(),this.b)},
$S:0}
A.czS.prototype={
$1(d){return d.x===C.l2},
$S:105}
A.czT.prototype={
$1(d){return d.x===C.l2},
$S:105}
A.czU.prototype={
$0(){return this.a.gS().a0(0,$.zk().gb1(),y.I).EU(this.b.a)},
$S:0}
A.czV.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.czI.prototype={
$1(d){return D.cnZ},
$S:z+0}
A.cc5.prototype={
$1(d){var x=this.a
return x.p(new A.cc4(x,d))},
$S:510}
A.cc4.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cc6.prototype={
$1(d){var x=this.a
return x.p(new A.cc3(x,d))},
$S:141}
A.cc3.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cc7.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cc2(u))
if(u.w!=null)return
x=B.ao(this.b,!1)
w=C.f.C(u.d.a.a)
v=C.f.C(u.e.a.a)
if(v.length===0)v=null
x.ao(new A.aKf(w,v,u.f,u.r))},
$S:0}
A.cc2.prototype={
$0(){var x=this.a
x.w=C.f.C(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.ck_.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:37}
A.ck0.prototype={
$1(d){var x=this
return x.a.Lc(0,x.b,x.c,J.cVn(x.d,new A.cjZ(d)))},
$S:z+1}
A.cjZ.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cTL.prototype={
$1(d){return this.aH7(d)},
aH7(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").ct(0),$async$$1)
case 7:s=f
r=B.E(y.N,y.c)
for(p=J.an(s),o=y.P;p.q();){q=p.gE(p)
J.b4(r,B.a_(J.i(o.a(q),"id")),B.dzm(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bGA
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1536}
A.cLU.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.aaz,x,x)],v)
w=w.f
if(C.f.C(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.C(w),x,x,x,x,D.c5y,x,x)],v))}u.push(C.bO)
u.push(new B.am(B.A_(D.aDG,D.cgv,new A.cLR(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.am(B.ht(M.aaY,new A.cLS(d),x),x)],v))
u.push(C.an)
u.push(new B.am(B.cR(C.mz,x,x,new A.cLT(d),x,x),x))
return B.bF(!0,new B.S(C.Nt,B.x(u,C.E,C.h,C.I),x),x,C.Y,!0)},
$S:33}
A.cLR.prototype={
$0(){return B.ao(this.a,!1).ao("done")},
$S:0}
A.cLS.prototype={
$0(){return B.ao(this.a,!1).ao("open")},
$S:0}
A.cLT.prototype={
$0(){return B.ao(this.a,!1).by()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bw,[A.cHZ,A.cI_,A.czL,A.czN,A.czW,A.czS,A.czT,A.czI,A.cc5,A.cc6,A.ck_,A.ck0,A.cjZ,A.cTL,A.cLU])
w(A.aQU,B.fj)
w(A.aae,B.dB)
w(A.aQT,B.dx)
x(B.bN,[A.czX,A.czO,A.czP,A.czK,A.czQ,A.czJ,A.czR,A.czU,A.czV,A.cc4,A.cc3,A.cc7,A.cc2,A.cLR,A.cLS,A.cLT])
w(A.czM,B.cL)
w(A.aKf,B.L)
w(A.P7,B.G)
w(A.aKg,B.Z)
w(A.ag9,B.ew)})()
B.br(b.typeUniverse,JSON.parse('{"aae":{"G":[],"e":[],"f":[]},"P7":{"G":[],"e":[],"f":[]},"aQT":{"Z":["aae"]},"aKg":{"Z":["P7"]},"ag9":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.A
return{F:x("ax<t<nH>?>"),D:x("ax<dq?>"),R:x("eD"),v:x("en"),Z:x("pl"),e:x("D<a5<c,BA>>"),B:x("D<dq?>"),E:x("r<eq>"),G:x("r<dq>"),s:x("r<c>"),p:x("r<e>"),r:x("a5<c,BA>"),P:x("a5<c,@>"),U:x("eA<+(c,c),c>"),w:x("dC"),N:x("c"),I:x("u3"),z:x("Bz"),c:x("BA"),A:x("a7<+(c,c)>"),g:x("aKf"),q:x("dj"),h:x("a5<c,@>?"),X:x("L?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDG=new B.bb(C.dv,null,null,null,null,null)
D.aGL=new H.Kz(!1,!1,null,null)
D.aGS=new B.im(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bdt=x([D.aGS],y.p)
D.aGN=new B.TH(D.bdt,0,null)
D.aGO=new B.im(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aGT=new B.im(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aGV=new E.EA("Feito",null)
D.aGW=new E.EA("As vossas tarefas",null)
D.aGX=new E.EA("Pr\xf3ximas tarefas",null)
D.aHa=new B.dX("Nova",C.cV,null)
D.aHm=new B.lj("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bGA=new B.c9(C.cJ,[],B.A("c9<c,BA>"))
D.cba=new B.F("Sugest\xf5es para ti",null,C.b3,null,null,null,null,null,null,null)
D.bKf=new B.S(C.by,D.cba,null)
D.atg=new B.a3(20,2,20,10)
D.c8g=new B.F("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bKg=new B.S(D.atg,D.c8g,null)
D.cc8=new B.F("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bKF=new B.S(C.kA,D.cc8,null)
D.cjW=B.cc("ag9")
D.bVX=new B.fe([D.cjW],B.A("fe<l1>"))
D.c5y=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cgv=new B.F("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cnZ=new A.P7(null)
D.cof=new A.ag9(null)
D.Af=new A.aQU(0,"todo")
D.acZ=new A.aQU(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0a","dnl",()=>B.ez(new A.cTL(),null,!1,null,null,y.r))})()};
(a=>{a["tNL/H1Z2bBho9pI+GLKRQttTsLk="]=a.current})($__dart_deferred_initializers__);