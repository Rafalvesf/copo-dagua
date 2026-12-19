((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dK1(d){var x=B.eU(new B.ey(new B.a7(Q.WD,new A.cHX(d),y.A),new A.cHY(),y.U))
return x},
cHX:function cHX(d){this.a=d},
cHY:function cHY(){},
dzv(){return new A.aa7(null)},
aQH:function aQH(d,e){this.a=d
this.b=e},
aa7:function aa7(d){this.a=d},
aQG:function aQG(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
czN:function czN(d){this.a=d},
czB:function czB(){},
czC:function czC(){},
czD:function czD(){},
czM:function czM(){},
czE:function czE(d,e){this.a=d
this.b=e},
czF:function czF(d){this.a=d},
czA:function czA(d){this.a=d},
czG:function czG(d){this.a=d},
czz:function czz(d){this.a=d},
czH:function czH(d,e){this.a=d
this.b=e},
czI:function czI(){},
czJ:function czJ(){},
czK:function czK(d,e){this.a=d
this.b=e},
czL:function czL(d,e){this.a=d
this.b=e},
czy:function czy(){},
aK0:function aK0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
P7:function P7(d){this.a=d},
aK1:function aK1(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cbt:function cbt(d){this.a=d},
cbs:function cbs(d,e){this.a=d
this.b=e},
cbu:function cbu(d){this.a=d},
cbr:function cbr(d,e){this.a=d
this.b=e},
cbv:function cbv(d,e){this.a=d
this.b=e},
cbq:function cbq(d){this.a=d},
afV:function afV(d){this.a=d},
cjB:function cjB(){},
cjC:function cjC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cjA:function cjA(d){this.a=d},
dFt(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dK1(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
ddD(d,e,f){var x,w=B.dx(e,0,null)
if(w.gda(w)==="/partners"){x=w.gek().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ac("/partners",new N.Lz(x,!1),y.X)
return}B.ae(d).ac(e,null,y.X)},
Qo(d,e,f){return A.dMV(d,e,f)},
dMV(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qo=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.wD().gb2(),y.I)
if(!f.ax)j.Nu(f.a)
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
return B.d(A.aVN(s,p),$async$Qo)
case 11:r=h
if(d.e!=null){p=r.a
B.ae(d).ac("/chat/"+p,r,y.X)}x=1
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
return B.d(B.rB(d,e,p,null,null,null),$async$Qo)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.dnu().gdL(),y.e),$async$Qo)
case 17:n=h
p=f.c
m=p==null?null:J.h(n,p)
l=m==null?null:m.x
if(l==null)l=A.dFt(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a97||l==null?18:19
break
case 18:x=20
return B.d(B.bP(null,new A.cLW(f,l),!1,d,!0,!1,null,y.N),$async$Qo)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.EO(f.a),$async$Qo)
case 24:if(d.e!=null)d.O(y.q).f.a4(B.c6(null,null,null,null,null,C.x,null,B.i('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.S,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.ddD(d,l,m)
case 22:x=1
break
case 19:if(q===C.a96)j.Wc(f.a)
A.ddD(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qo,w)},
cTQ:function cTQ(){},
cLW:function cLW(d,e){this.a=d
this.b=e},
cLT:function cLT(d){this.a=d},
cLU:function cLU(d){this.a=d},
cLV:function cLV(d){this.a=d},
aVN(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aVN=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.P().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").aj(0,"partner_id, partner_profiles(business_name, cover_photo_url)").V("id",e).e7(0),$async$aVN)
case 3:u=g
p=J.a6(u)
t=B.X(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p5(d,t),$async$aVN)
case 4:r=g
p=s==null
q=B.w(p?null:J.h(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eA(r,q,t,B.w(p?null:J.h(s,"cover_photo_url")),d,t,null,null,0,null,null,C.il)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aVN,w)}},D,P,Q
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
A.aQH.prototype={
I(){return"_TasksTab."+this.b}}
A.aa7.prototype={
R(){return new A.aQG(D.Aj)}}
A.aQG.prototype={
ag(){this.av()
B.jH(new A.czN(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gP().G($.wD(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.czB(),a1))
C.e.cl(e,new A.czC())
x=f.b
w=x.length+new B.a7(d,new A.czD(),a1).gA(0)
v=w+e.length
u=new A.czM()
t=y.p
s=B.a([new B.qL(new A.czE(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.eE("Por fazer",r===D.Aj,w,new A.czF(h),g),new B.eE("Feito",r===D.acK,e.length,new A.czG(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.oo(s,g),D.aHc,new K.n2(r,16,!1,g),B.xK(g,g,"O vosso plano",C.im,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Aj){e=B.a([D.cnz,D.aGN],t)
if(x.length===0)e.push(D.aGD)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.H)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a98?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gJ(C.f.ew(k,B.aT("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a2(k,", ")
i=n.ax?g:D.aH0
s.push(new B.im(D.aGB,n.e,k,i,!0,new A.czH(h,n),!1,g))}e.push(B.eV(s,0))}e.push(D.aGM)
e.push(D.bKg)
x=B.a([],t)
if(!new B.a7(d,new A.czI(),a1).gW(0).q())x.push(D.aGE)
else for(d=C.e.gW(d),a0=new B.fg(d,new A.czJ(),a0.i("fg<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.im(new H.KB(!1,!1,new A.czK(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.eV(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aGJ)
else for(o=0;o<e.length;e.length===a0||(0,B.H)(e),++o){n=e[o]
d.push(new B.im(O.PC,n.e,new A.czL(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aGL,B.eV(d,0)],t))}return B.cO(g,C.cP,B.nO(D.bVs,40,q,g,!0,!1),!0,g)},
KX(d,e){return this.biH(d,e)},
biH(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$KX=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bP(null,new A.czy(),!1,d,!0,!0,null,y.g),$async$KX)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.wD().gb2(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Mi(q.d,s,r,t),$async$KX)
case 4:case 1:return B.l(v,w)}})
return B.m($async$KX,w)}}
A.aK0.prototype={}
A.P7.prototype={
R(){var x=$.ab()
return new A.aK1(new B.aL(C.as,x),new B.aL(C.as,x))}}
A.aK1.prototype={
m(){var x=this.d,w=$.ab()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a9()},
t(d){var x=this,w=null,v=B.aR(d,w,y.w).w
return B.e_(B.x(B.a([B.i("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a_,G.zs(x.d,x.w,"T\xedtulo"),C.V,G.zs(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,M.d43("Prazo (opcional)",new A.cbt(x),x.f),C.aE,new P.a1t(x.r,new A.cbu(x),w),C.a_,new B.fW("Adicionar",new A.cbv(x,d),!1,w)],y.p),C.E,C.h,C.J),C.x,w,new B.Z(20,20,20,v.f.d+20),w,C.av)}}
A.afV.prototype={
L7(d,e,f,g){return this.b9M(0,e,f,g)},
b9M(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$L7=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cU6(g.a)
x=3
return B.d(f.a_(0,$.wA().$1(g.a).gdL(),y.B),$async$L7)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.Uw(e,u,!1),$async$L7)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L7,w)},
b8(d,e){var x,w,v,u,t,s=y.T,r=e.G(B.cy($.cq(),new A.cjB(),y.v,s),s)
s=e.G($.cV0().$1(new B.Z3(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dE(x))return C.a9
s=B.a([],y.G)
for(w=J.c7(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.G($.wA().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aO(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.Q(C.CG,B.x(B.a([D.bJR,D.bJS,new F.Lv(s,new A.cjC(this,d,e,x),v,null)],y.p),C.E,C.h,C.l),null)}}
var z=a.updateTypes(["P7(N)","~(dH)","B(nF)"])
A.cHX.prototype={
$1(d){return d.a===this.a},
$S:269}
A.cHY.prototype={
$1(d){return d.b},
$S:1525}
A.czN.prototype={
$0(){return this.a.gP().a_(0,$.wD().gb2(),y.I).mG()},
$S:1}
A.czB.prototype={
$1(d){return d.x===C.I4},
$S:98}
A.czC.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.by(0,x==null?d.ch:x)},
$S:309}
A.czD.prototype={
$1(d){return d.x===C.l3},
$S:98}
A.czM.prototype={
$1(d){return C.f.aP(C.j.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ao(d)),2,"0")},
$S:156}
A.czE.prototype={
$0(){var x=this.a
return x.KX(this.b,x.gP())},
$S:0}
A.czF.prototype={
$0(){var x=this.a
return x.p(new A.czA(x))},
$S:0}
A.czA.prototype={
$0(){return this.a.w=D.Aj},
$S:0}
A.czG.prototype={
$0(){var x=this.a
return x.p(new A.czz(x))},
$S:0}
A.czz.prototype={
$0(){return this.a.w=D.acK},
$S:0}
A.czH.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qo(w,x.gP(),this.b)},
$S:0}
A.czI.prototype={
$1(d){return d.x===C.l3},
$S:98}
A.czJ.prototype={
$1(d){return d.x===C.l3},
$S:98}
A.czK.prototype={
$0(){return this.a.gP().a_(0,$.wD().gb2(),y.I).EO(this.b.a)},
$S:0}
A.czL.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.czy.prototype={
$1(d){return D.cnk},
$S:z+0}
A.cbt.prototype={
$1(d){var x=this.a
return x.p(new A.cbs(x,d))},
$S:518}
A.cbs.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cbu.prototype={
$1(d){var x=this.a
return x.p(new A.cbr(x,d))},
$S:125}
A.cbr.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cbv.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cbq(u))
if(u.w!=null)return
x=B.ap(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ap(new A.aK0(w,v,u.f,u.r))},
$S:0}
A.cbq.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cjB.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:37}
A.cjC.prototype={
$1(d){var x=this
return x.a.L7(0,x.b,x.c,J.cVs(x.d,new A.cjA(d)))},
$S:z+1}
A.cjA.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cTQ.prototype={
$1(d){return this.aGU(d)},
aGU(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cs(0),$async$$1)
case 7:s=f
r=B.E(y.N,y.c)
for(p=J.al(s),o=y.P;p.q();){q=p.gD(p)
J.b6(r,B.X(J.h(o.a(q),"id")),B.dzu(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bG9
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1526}
A.cLW.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.i(w.e,x,x,x,x,C.aah,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.i(C.f.B(w),x,x,x,x,D.c55,x,x)],v))}u.push(C.bS)
u.push(new B.an(B.zZ(D.aDr,D.cfZ,new A.cLT(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.an(B.ht(L.aaJ,new A.cLU(d),x),x)],v))
u.push(C.aw)
u.push(new B.an(B.cT(C.mH,x,x,new A.cLV(d),x,x),x))
return B.bE(!0,new B.Q(C.Ng,B.x(u,C.E,C.h,C.J),x),x,C.Z,!0)},
$S:29}
A.cLT.prototype={
$0(){return B.ap(this.a,!1).ap("done")},
$S:0}
A.cLU.prototype={
$0(){return B.ap(this.a,!1).ap("open")},
$S:0}
A.cLV.prototype={
$0(){return B.ap(this.a,!1).bz()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bx,[A.cHX,A.cHY,A.czB,A.czD,A.czM,A.czI,A.czJ,A.czy,A.cbt,A.cbu,A.cjB,A.cjC,A.cjA,A.cTQ,A.cLW])
w(A.aQH,B.fi)
w(A.aa7,B.dF)
w(A.aQG,B.dB)
x(B.bS,[A.czN,A.czE,A.czF,A.czA,A.czG,A.czz,A.czH,A.czK,A.czL,A.cbs,A.cbr,A.cbv,A.cbq,A.cLT,A.cLU,A.cLV])
w(A.czC,B.cJ)
w(A.aK0,B.M)
w(A.P7,B.I)
w(A.aK1,B.a2)
w(A.afV,B.eS)})()
B.bF(b.typeUniverse,JSON.parse('{"aa7":{"I":[],"e":[],"f":[]},"P7":{"I":[],"e":[],"f":[]},"aQG":{"a2":["aa7"]},"aK1":{"a2":["P7"]},"afV":{"I":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("ax<t<nF>?>"),D:x("ax<dH?>"),R:x("eA"),v:x("ew"),Z:x("pl"),e:x("D<a4<c,BC>>"),B:x("D<dH?>"),E:x("r<eE>"),G:x("r<dH>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BC>"),P:x("a4<c,@>"),U:x("ey<+(c,c),c>"),w:x("dS"),N:x("c"),I:x("rh"),z:x("BB"),c:x("BC"),A:x("a7<+(c,c)>"),g:x("aK0"),q:x("df"),h:x("a4<c,@>?"),X:x("M?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDr=new B.b2(C.cK,null,null,null,null,null)
D.aGB=new H.KB(!1,!1,null,null)
D.aGI=new B.im(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bd9=x([D.aGI],y.p)
D.aGD=new B.TG(D.bd9,0,null)
D.aGE=new B.im(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aGJ=new B.im(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aGL=new E.Ez("Feito",null)
D.aGM=new E.Ez("As vossas tarefas",null)
D.aGN=new E.Ez("Pr\xf3ximas tarefas",null)
D.aH0=new B.dY("Nova",C.cS,null)
D.aHc=new B.ld("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bG9=new B.c8(C.cF,[],B.C("c8<c,BC>"))
D.bJR=new B.Q(C.bx,C.aar,null)
D.asW=new B.Z(20,2,20,10)
D.c7L=new B.F("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bJS=new B.Q(D.asW,D.c7L,null)
D.cbC=new B.F("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bKg=new B.Q(C.kB,D.cbC,null)
D.cjk=B.c9("afV")
D.bVs=new B.fb([D.cjk],B.C("fb<lm>"))
D.c55=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfZ=new B.F("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cnk=new A.P7(null)
D.cnz=new A.afV(null)
D.Aj=new A.aQH(0,"todo")
D.acK=new A.aQH(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0x","dnu",()=>B.et(new A.cTQ(),null,!1,null,null,y.r))})()};
(a=>{a["UbNQvZQc1hPMZJObWuV0i1eMK+s="]=a.current})($__dart_deferred_initializers__);