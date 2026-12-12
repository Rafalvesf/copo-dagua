((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dJM(d){var x=B.eV(new B.ey(new B.a7(Q.WD,new A.cHH(d),y.A),new A.cHI(),y.U))
return x},
cHH:function cHH(d){this.a=d},
cHI:function cHI(){},
dze(){return new A.aa3(null)},
aQE:function aQE(d,e){this.a=d
this.b=e},
aa3:function aa3(d){this.a=d},
aQD:function aQD(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
czx:function czx(d){this.a=d},
czl:function czl(){},
czm:function czm(){},
czn:function czn(){},
czw:function czw(){},
czo:function czo(d,e){this.a=d
this.b=e},
czp:function czp(d){this.a=d},
czk:function czk(d){this.a=d},
czq:function czq(d){this.a=d},
czj:function czj(d){this.a=d},
czr:function czr(d,e){this.a=d
this.b=e},
czs:function czs(){},
czt:function czt(){},
czu:function czu(d,e){this.a=d
this.b=e},
czv:function czv(d,e){this.a=d
this.b=e},
czi:function czi(){},
aJY:function aJY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
P8:function P8(d){this.a=d},
aJZ:function aJZ(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cbo:function cbo(d){this.a=d},
cbn:function cbn(d,e){this.a=d
this.b=e},
cbp:function cbp(d){this.a=d},
cbm:function cbm(d,e){this.a=d
this.b=e},
cbq:function cbq(d,e){this.a=d
this.b=e},
cbl:function cbl(d){this.a=d},
afP:function afP(d){this.a=d},
cjo:function cjo(){},
cjp:function cjp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cjn:function cjn(d){this.a=d},
dFc(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dJM(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
ddn(d,e,f){var x,w=B.dx(e,0,null)
if(w.gda(w)==="/partners"){x=w.gek().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ad("/partners",new N.Lz(x,!1),y.X)
return}B.ae(d).ad(e,null,y.X)},
Qo(d,e,f){return A.dMF(d,e,f)},
dMF(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qo=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.wD().gb2(),y.I)
if(!f.ax)j.Nt(f.a)
q=f.r
x=q==="parceiros"&&C.f.b1(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a_(0,$.cq(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aVK(s,p),$async$Qo)
case 11:r=h
if(d.e!=null){p=r.a
B.ae(d).ad("/chat/"+p,r,y.X)}x=1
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
return B.d(B.rz(d,e,p,null,null,null),$async$Qo)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.dnd().gdL(),y.e),$async$Qo)
case 17:n=h
p=f.c
m=p==null?null:J.h(n,p)
l=m==null?null:m.x
if(l==null)l=A.dFc(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a97||l==null?18:19
break
case 18:x=20
return B.d(B.bP(null,new A.cLG(f,l),!1,d,!0,!1,null,y.N),$async$Qo)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.EN(f.a),$async$Qo)
case 24:if(d.e!=null)d.O(y.q).f.a4(B.c6(null,null,null,null,null,C.x,null,B.i('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.S,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.ddn(d,l,m)
case 22:x=1
break
case 19:if(q===C.a96)j.Wb(f.a)
A.ddn(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qo,w)},
cTA:function cTA(){},
cLG:function cLG(d,e){this.a=d
this.b=e},
cLD:function cLD(d){this.a=d},
cLE:function cLE(d){this.a=d},
cLF:function cLF(d){this.a=d},
aVK(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aVK=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.P().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").aj(0,"partner_id, partner_profiles(business_name, cover_photo_url)").V("id",e).e7(0),$async$aVK)
case 3:u=g
p=J.a6(u)
t=B.X(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p7(d,t),$async$aVK)
case 4:r=g
p=s==null
q=B.w(p?null:J.h(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eA(r,q,t,B.w(p?null:J.h(s,"cover_photo_url")),d,t,null,null,0,null,null,C.ij)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aVK,w)}},D,P,Q
J=c[1]
B=c[0]
C=c[2]
F=c[137]
I=c[162]
E=c[146]
K=c[179]
G=c[156]
L=c[331]
M=c[122]
N=c[133]
H=c[84]
O=c[237]
A=a.updateHolder(c[52],A)
D=c[403]
P=c[77]
Q=c[404]
A.aQE.prototype={
I(){return"_TasksTab."+this.b}}
A.aa3.prototype={
P(){return new A.aQD(D.Aj)}}
A.aQD.prototype={
ag(){this.av()
B.jG(new A.czx(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gS().G($.wD(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.czl(),a1))
C.e.cl(e,new A.czm())
x=f.b
w=x.length+new B.a7(d,new A.czn(),a1).gA(0)
v=w+e.length
u=new A.czw()
t=y.p
s=B.a([new B.qJ(new A.czo(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.eE("Por fazer",r===D.Aj,w,new A.czp(h),g),new B.eE("Feito",r===D.acJ,e.length,new A.czq(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.op(s,g),D.aH0,new K.n0(r,16,!1,g),B.xJ(g,g,"O vosso plano",C.ik,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Aj){e=B.a([D.cnp,D.aGB],t)
if(x.length===0)e.push(D.aGr)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.H)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a98?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gJ(C.f.eA(k,B.aU("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a2(k,", ")
i=n.ax?g:D.aGP
s.push(new B.im(D.aGp,n.e,k,i,!0,new A.czr(h,n),!1,g))}e.push(B.eO(s,0))}e.push(D.aGA)
e.push(D.bK4)
x=B.a([],t)
if(!new B.a7(d,new A.czs(),a1).gW(0).q())x.push(D.aGs)
else for(d=C.e.gW(d),a0=new B.fg(d,new A.czt(),a0.i("fg<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.im(new H.KB(!1,!1,new A.czu(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.eO(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aGx)
else for(o=0;o<e.length;e.length===a0||(0,B.H)(e),++o){n=e[o]
d.push(new B.im(O.PC,n.e,new A.czv(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aGz,B.eO(d,0)],t))}return B.cO(g,C.cP,B.nO(D.bVg,40,q,g,!0,!1),!0,g)},
KW(d,e){return this.biB(d,e)},
biB(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$KW=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bP(null,new A.czi(),!1,d,!0,!0,null,y.g),$async$KW)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.wD().gb2(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Mh(q.d,s,r,t),$async$KW)
case 4:case 1:return B.l(v,w)}})
return B.m($async$KW,w)}}
A.aJY.prototype={}
A.P8.prototype={
P(){var x=$.ab()
return new A.aJZ(new B.aL(C.as,x),new B.aL(C.as,x))}}
A.aJZ.prototype={
m(){var x=this.d,w=$.ab()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a9()},
t(d){var x=this,w=null,v=B.aR(d,w,y.w).w
return B.e_(B.x(B.a([B.i("Nova tarefa",w,w,w,w,B.aF(d).ok.r,w,w),C.a0,G.zr(x.d,x.w,"T\xedtulo"),C.U,G.zr(x.e,w,"Descri\xe7\xe3o (opcional)"),C.U,M.d3P("Prazo (opcional)",new A.cbo(x),x.f),C.aE,new P.a1r(x.r,new A.cbp(x),w),C.a0,new B.fU("Adicionar",new A.cbq(x,d),!1,w)],y.p),C.E,C.h,C.J),C.x,w,new B.a_(20,20,20,v.f.d+20),w,C.av)}}
A.afP.prototype={
L6(d,e,f,g){return this.b9G(0,e,f,g)},
b9G(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$L6=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cTR(g.a)
x=3
return B.d(f.a_(0,$.wA().$1(g.a).gdL(),y.B),$async$L6)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.Uv(e,u,!1),$async$L6)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L6,w)},
b7(d,e){var x,w,v,u,t,s=y.T,r=e.G(B.cx($.cq(),new A.cjo(),y.v,s),s)
s=e.G($.cUL().$1(new B.Z2(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dE(x))return C.a9
s=B.a([],y.G)
for(w=J.c7(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.G($.wA().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aO(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.Q(C.CH,B.x(B.a([D.bJF,D.bJG,new F.Lv(s,new A.cjp(this,d,e,x),v,null)],y.p),C.E,C.h,C.l),null)}}
var z=a.updateTypes(["P8(N)","~(dG)","B(nE)"])
A.cHH.prototype={
$1(d){return d.a===this.a},
$S:250}
A.cHI.prototype={
$1(d){return d.b},
$S:1524}
A.czx.prototype={
$0(){return this.a.gS().a_(0,$.wD().gb2(),y.I).mF()},
$S:1}
A.czl.prototype={
$1(d){return d.x===C.I6},
$S:95}
A.czm.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.by(0,x==null?d.ch:x)},
$S:420}
A.czn.prototype={
$1(d){return d.x===C.l2},
$S:95}
A.czw.prototype={
$1(d){return C.f.aP(C.j.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ao(d)),2,"0")},
$S:133}
A.czo.prototype={
$0(){var x=this.a
return x.KW(this.b,x.gS())},
$S:0}
A.czp.prototype={
$0(){var x=this.a
return x.p(new A.czk(x))},
$S:0}
A.czk.prototype={
$0(){return this.a.w=D.Aj},
$S:0}
A.czq.prototype={
$0(){var x=this.a
return x.p(new A.czj(x))},
$S:0}
A.czj.prototype={
$0(){return this.a.w=D.acJ},
$S:0}
A.czr.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qo(w,x.gS(),this.b)},
$S:0}
A.czs.prototype={
$1(d){return d.x===C.l2},
$S:95}
A.czt.prototype={
$1(d){return d.x===C.l2},
$S:95}
A.czu.prototype={
$0(){return this.a.gS().a_(0,$.wD().gb2(),y.I).EN(this.b.a)},
$S:0}
A.czv.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.czi.prototype={
$1(d){return D.cna},
$S:z+0}
A.cbo.prototype={
$1(d){var x=this.a
return x.p(new A.cbn(x,d))},
$S:514}
A.cbn.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cbp.prototype={
$1(d){var x=this.a
return x.p(new A.cbm(x,d))},
$S:123}
A.cbm.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cbq.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cbl(u))
if(u.w!=null)return
x=B.ap(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ap(new A.aJY(w,v,u.f,u.r))},
$S:0}
A.cbl.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cjo.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:37}
A.cjp.prototype={
$1(d){var x=this
return x.a.L6(0,x.b,x.c,J.cVc(x.d,new A.cjn(d)))},
$S:z+1}
A.cjn.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cTA.prototype={
$1(d){return this.aGT(d)},
aGT(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").cs(0),$async$$1)
case 7:s=f
r=B.E(y.N,y.c)
for(p=J.al(s),o=y.P;p.q();){q=p.gD(p)
J.b6(r,B.X(J.h(o.a(q),"id")),B.dzd(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bFY
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1525}
A.cLG.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.i(w.e,x,x,x,x,C.aah,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.i(C.f.B(w),x,x,x,x,D.c4U,x,x)],v))}u.push(C.bS)
u.push(new B.an(B.zZ(D.aDf,D.cfN,new A.cLD(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.an(B.hs(L.aaJ,new A.cLE(d),x),x)],v))
u.push(C.aw)
u.push(new B.an(B.cT(C.mF,x,x,new A.cLF(d),x,x),x))
return B.bE(!0,new B.Q(C.Ng,B.x(u,C.E,C.h,C.J),x),x,C.Z,!0)},
$S:29}
A.cLD.prototype={
$0(){return B.ap(this.a,!1).ap("done")},
$S:0}
A.cLE.prototype={
$0(){return B.ap(this.a,!1).ap("open")},
$S:0}
A.cLF.prototype={
$0(){return B.ap(this.a,!1).bz()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bx,[A.cHH,A.cHI,A.czl,A.czn,A.czw,A.czs,A.czt,A.czi,A.cbo,A.cbp,A.cjo,A.cjp,A.cjn,A.cTA,A.cLG])
w(A.aQE,B.fi)
w(A.aa3,B.dF)
w(A.aQD,B.dB)
x(B.bS,[A.czx,A.czo,A.czp,A.czk,A.czq,A.czj,A.czr,A.czu,A.czv,A.cbn,A.cbm,A.cbq,A.cbl,A.cLD,A.cLE,A.cLF])
w(A.czm,B.cJ)
w(A.aJY,B.M)
w(A.P8,B.I)
w(A.aJZ,B.a2)
w(A.afP,B.eT)})()
B.bF(b.typeUniverse,JSON.parse('{"aa3":{"I":[],"e":[],"f":[]},"P8":{"I":[],"e":[],"f":[]},"aQD":{"a2":["aa3"]},"aJZ":{"a2":["P8"]},"afP":{"I":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("ax<t<nE>?>"),D:x("ax<dG?>"),R:x("eA"),v:x("ew"),Z:x("pm"),e:x("D<a4<c,BA>>"),B:x("D<dG?>"),E:x("r<eE>"),G:x("r<dG>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BA>"),P:x("a4<c,@>"),U:x("ey<+(c,c),c>"),w:x("dS"),N:x("c"),I:x("rf"),z:x("Bz"),c:x("BA"),A:x("a7<+(c,c)>"),g:x("aJY"),q:x("df"),h:x("a4<c,@>?"),X:x("M?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDf=new B.b2(C.cK,null,null,null,null,null)
D.aGp=new H.KB(!1,!1,null,null)
D.aGw=new B.im(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bcY=x([D.aGw],y.p)
D.aGr=new B.TF(D.bcY,0,null)
D.aGs=new B.im(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aGx=new B.im(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aGz=new E.Ex("Feito",null)
D.aGA=new E.Ex("As vossas tarefas",null)
D.aGB=new E.Ex("Pr\xf3ximas tarefas",null)
D.aGP=new B.dY("Nova",C.cS,null)
D.aH0=new B.ld("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bFY=new B.c8(C.cF,[],B.C("c8<c,BA>"))
D.bJF=new B.Q(C.bu,C.aar,null)
D.asK=new B.a_(20,2,20,10)
D.c7z=new B.F("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bJG=new B.Q(D.asK,D.c7z,null)
D.cbq=new B.F("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bK4=new B.Q(C.kB,D.cbq,null)
D.cj8=B.c9("afP")
D.bVg=new B.fb([D.cj8],B.C("fb<lm>"))
D.c4U=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfN=new B.F("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cna=new A.P8(null)
D.cnp=new A.afP(null)
D.Aj=new A.aQE(0,"todo")
D.acJ=new A.aQE(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0h","dnd",()=>B.et(new A.cTA(),null,!1,null,null,y.r))})()};
(a=>{a["3c02prIpvbNnb3cSP3D42hhkRK0="]=a.current})($__dart_deferred_initializers__);