((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,O,P,H,Q,A={
dM9(d){var x=B.eP(new B.ey(new B.a7(O.X9,new A.cJJ(d),y.A),new A.cJK(),y.U))
return x},
cJJ:function cJJ(d){this.a=d},
cJK:function cJK(){},
dBE(){return new A.aaq(null)},
aR9:function aR9(d,e){this.a=d
this.b=e},
aaq:function aaq(d){this.a=d},
aR8:function aR8(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cBC:function cBC(d){this.a=d},
cBq:function cBq(){},
cBr:function cBr(){},
cBs:function cBs(){},
cBB:function cBB(){},
cBt:function cBt(d,e){this.a=d
this.b=e},
cBu:function cBu(d){this.a=d},
cBp:function cBp(d){this.a=d},
cBv:function cBv(d){this.a=d},
cBo:function cBo(d){this.a=d},
cBw:function cBw(d,e){this.a=d
this.b=e},
cBx:function cBx(){},
cBy:function cBy(){},
cBz:function cBz(d,e){this.a=d
this.b=e},
cBA:function cBA(d,e){this.a=d
this.b=e},
cBn:function cBn(){},
aKt:function aKt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Pi:function Pi(d){this.a=d},
aKu:function aKu(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
ccj:function ccj(d){this.a=d},
cci:function cci(d,e){this.a=d
this.b=e},
cck:function cck(d){this.a=d},
cch:function cch(d,e){this.a=d
this.b=e},
ccl:function ccl(d,e){this.a=d
this.b=e},
ccg:function ccg(d){this.a=d},
agf:function agf(d){this.a=d},
cl0:function cl0(){},
cl1:function cl1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cl_:function cl_(d){this.a=d},
dHB(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dM9(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dfI(d,e,f){var x,w=B.dq(e,0,null)
if(w.gdg(w)==="/partners"){x=w.gel().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ah("/partners",new P.AQ(x,!1),y.X)
return}B.ae(d).ah(e,null,y.X)},
Qx(d,e,f){return A.dP5(d,e,f)},
dP5(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qx=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a0(0,$.uD().gb2(),y.I)
if(!f.ax)j.O_(f.a)
q=f.r
x=q==="parceiros"&&C.f.b3(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a0(0,$.cI(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aWl(s,p),$async$Qx)
case 11:r=h
if(d.e!=null){p=r.a
B.ae(d).ah("/chat/"+p,r,y.X)}x=1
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
return B.d(B.uv(d,e,p,null,null,null),$async$Qx)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a0(0,$.dpB().gdL(),y.e),$async$Qx)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dHB(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9N||l==null?18:19
break
case 18:x=20
return B.d(B.bN(null,new A.cNQ(f,l),!1,d,!0,!1,null,y.N),$async$Qx)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fa(f.a),$async$Qx)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c0(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dfI(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9M)j.WT(f.a)
A.dfI(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qx,w)},
cVQ:function cVQ(){},
cNQ:function cNQ(d,e){this.a=d
this.b=e},
cNN:function cNN(d){this.a=d},
cNO:function cNO(d){this.a=d},
cNP:function cNP(d){this.a=d},
aWl(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aWl=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ap(0,"partner_id, partner_profiles(business_name, cover_photo_url)").W("id",e).e8(0),$async$aWl)
case 3:u=g
p=J.a6(u)
t=B.a_(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p4(d,t),$async$aWl)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eB(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.it)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aWl,w)}},D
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
A.aR9.prototype={
I(){return"_TasksTab."+this.b}}
A.aaq.prototype={
P(){return new A.aR8(D.Av)}}
A.aR8.prototype={
af(){this.av()
B.k1(new A.cBC(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gR().G($.uD(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.cBq(),a1))
C.e.cs(e,new A.cBr())
x=f.b
w=x.length+new B.a7(d,new A.cBs(),a1).gA(0)
v=w+e.length
u=new A.cBB()
t=y.p
s=B.a([new B.tp(new A.cBt(h,a2),"Nova tarefa",g)],t)
r=h.w
r=K.vh(B.a([new B.fc("Por fazer",r===D.Av,w,new A.cBu(h),g),new B.fc("Feito",r===D.adn,e.length,new A.cBv(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pw(s,g),D.aHW,r,B.KM(g,g,"O vosso plano",C.kX,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Av){e=B.a([D.cpp,D.aHz],t)
if(x.length===0)e.push(D.aHp)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9O?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gJ(C.f.ez(k,B.aU("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a2(k,", ")
i=n.ax?g:D.aHM
s.push(new B.iW(D.aHn,n.e,k,i,!0,new A.cBw(h,n),!1,g))}e.push(B.fb(s,0))}e.push(D.aHy)
e.push(D.bKY)
x=B.a([],t)
if(!new B.a7(d,new A.cBx(),a1).gV(0).q())x.push(D.aHq)
else for(d=C.e.gV(d),a0=new B.fr(d,new A.cBy(),a0.i("fr<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.iW(new H.KL(!1,!1,new A.cBz(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.fb(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aHv)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.iW(Q.Q7,n.e,new A.cBA(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aHx,B.fb(d,0)],t))}return B.cS(g,C.d3,B.oo(D.bWF,40,q,g,!0,!1),!0,g)},
Lw(d,e){return this.bkf(d,e)},
bkf(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$Lw=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bN(null,new A.cBn(),!1,d,!0,!0,null,y.g),$async$Lw)
case 3:q=g
if(q==null){x=1
break}u=e.a0(0,$.uD().gb2(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.MS(q.d,s,r,t),$async$Lw)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Lw,w)}}
A.aKt.prototype={}
A.Pi.prototype={
P(){var x=$.ab()
return new A.aKu(new B.aJ(C.as,x),new B.aJ(C.as,x))}}
A.aKu.prototype={
m(){var x=this.d,w=$.ab()
x.Z$=w
x.X$=0
x=this.e
x.Z$=w
x.X$=0
this.a9()},
t(d){var x=this,w=null,v=B.aP(d,w,y.w).w
return B.dU(B.w(B.a([B.h("Nova tarefa",w,w,w,w,B.aF(d).ok.r,w,w),C.a0,G.zw(x.d,x.w,"T\xedtulo"),C.V,G.zw(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,M.d68("Prazo (opcional)",new A.ccj(x),x.f),C.aD,new N.a1Q(x.r,new A.cck(x),w),C.a0,new B.fZ("Adicionar",new A.ccl(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.a0(20,20,20,v.f.d+20),w,C.av)}}
A.agf.prototype={
LH(d,e,f,g){return this.bbh(0,e,f,g)},
bbh(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$LH=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cW6(g.a)
x=3
return B.d(f.a0(0,$.wB().$1(g.a).gdL(),y.B),$async$LH)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.UN(e,u,!1),$async$LH)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LH,w)},
bd(d,e){var x,w,v,u,t,s=y.T,r=e.G(B.cO($.cI(),new A.cl0(),y.v,s),s)
s=e.G($.cX0().$1(new B.Zi(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dB(x))return C.aa
s=B.a([],y.G)
for(w=J.c9(x),v=w.gV(x),u=y.D;v.q();){t=v.gD(v)
t=e.G($.wB().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gV(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.O(C.CR,B.w(B.a([D.bKz,D.bKA,new F.LG(s,new A.cl1(this,d,e,x),v,null)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["Pi(M)","~(dM)","B(nD)"])
A.cJJ.prototype={
$1(d){return d.a===this.a},
$S:123}
A.cJK.prototype={
$1(d){return d.b},
$S:1540}
A.cBC.prototype={
$0(){return this.a.gR().a0(0,$.uD().gb2(),y.I).m4()},
$S:1}
A.cBq.prototype={
$1(d){return d.x===C.Iu},
$S:105}
A.cBr.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bA(0,x==null?d.ch:x)},
$S:524}
A.cBs.prototype={
$1(d){return d.x===C.lh},
$S:105}
A.cBB.prototype={
$1(d){return C.f.aP(C.j.k(B.av(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ap(d)),2,"0")},
$S:155}
A.cBt.prototype={
$0(){var x=this.a
return x.Lw(this.b,x.gR())},
$S:0}
A.cBu.prototype={
$0(){var x=this.a
return x.p(new A.cBp(x))},
$S:0}
A.cBp.prototype={
$0(){return this.a.w=D.Av},
$S:0}
A.cBv.prototype={
$0(){var x=this.a
return x.p(new A.cBo(x))},
$S:0}
A.cBo.prototype={
$0(){return this.a.w=D.adn},
$S:0}
A.cBw.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qx(w,x.gR(),this.b)},
$S:0}
A.cBx.prototype={
$1(d){return d.x===C.lh},
$S:105}
A.cBy.prototype={
$1(d){return d.x===C.lh},
$S:105}
A.cBz.prototype={
$0(){return this.a.gR().a0(0,$.uD().gb2(),y.I).Fa(this.b.a)},
$S:0}
A.cBA.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cBn.prototype={
$1(d){return D.cpa},
$S:z+0}
A.ccj.prototype={
$1(d){var x=this.a
return x.p(new A.cci(x,d))},
$S:484}
A.cci.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cck.prototype={
$1(d){var x=this.a
return x.p(new A.cch(x,d))},
$S:126}
A.cch.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ccl.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ccg(u))
if(u.w!=null)return
x=B.ao(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ao(new A.aKt(w,v,u.f,u.r))},
$S:0}
A.ccg.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cl0.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:41}
A.cl1.prototype={
$1(d){var x=this
return x.a.LH(0,x.b,x.c,J.cXt(x.d,new A.cl_(d)))},
$S:z+1}
A.cl_.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cVQ.prototype={
$1(d){return this.aI4(d)},
aI4(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cB(0),$async$$1)
case 7:s=f
r=B.F(y.N,y.c)
for(p=J.am(s),o=y.P;p.q();){q=p.gD(p)
J.b4(r,B.a_(J.i(o.a(q),"id")),B.dBD(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bGT
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1541}
A.cNQ.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.aaW,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c6v,x,x)],v))}u.push(C.bJ)
u.push(new B.an(B.A2(D.aE5,D.chJ,new A.cNN(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.an(B.ha(L.abm,new A.cNO(d),x),x)],v))
u.push(C.aw)
u.push(new B.an(B.cT(C.mX,x,x,new A.cNP(d),x,x),x))
return B.bG(!0,new B.O(C.NS,B.w(u,C.E,C.h,C.I),x),x,C.a_,!0)},
$S:30}
A.cNN.prototype={
$0(){return B.ao(this.a,!1).ao("done")},
$S:0}
A.cNO.prototype={
$0(){return B.ao(this.a,!1).ao("open")},
$S:0}
A.cNP.prototype={
$0(){return B.ao(this.a,!1).bt()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bE,[A.cJJ,A.cJK,A.cBq,A.cBs,A.cBB,A.cBx,A.cBy,A.cBn,A.ccj,A.cck,A.cl0,A.cl1,A.cl_,A.cVQ,A.cNQ])
w(A.aR9,B.fs)
w(A.aaq,B.dJ)
w(A.aR8,B.dE)
x(B.bY,[A.cBC,A.cBt,A.cBu,A.cBp,A.cBv,A.cBo,A.cBw,A.cBz,A.cBA,A.cci,A.cch,A.ccl,A.ccg,A.cNN,A.cNO,A.cNP])
w(A.cBr,B.cM)
w(A.aKt,B.N)
w(A.Pi,B.J)
w(A.aKu,B.a2)
w(A.agf,B.eZ)})()
B.bI(b.typeUniverse,JSON.parse('{"aaq":{"J":[],"e":[],"f":[]},"Pi":{"J":[],"e":[],"f":[]},"aR8":{"a2":["aaq"]},"aKu":{"a2":["Pi"]},"agf":{"J":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("ax<t<nD>?>"),D:x("ax<dM?>"),R:x("eB"),v:x("eD"),Z:x("pl"),e:x("E<a4<c,BJ>>"),B:x("E<dM?>"),E:x("r<fc>"),G:x("r<dM>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BJ>"),P:x("a4<c,@>"),U:x("ey<+(c,c),c>"),w:x("dL"),N:x("c"),I:x("pV"),z:x("BI"),c:x("BJ"),A:x("a7<+(c,c)>"),g:x("aKt"),q:x("dl"),h:x("a4<c,@>?"),X:x("N?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aE5=new B.b0(C.cE,null,null,null,null,null)
D.aHn=new H.KL(!1,!1,null,null)
D.aHu=new B.iW(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bdS=x([D.aHu],y.p)
D.aHp=new B.TV(D.bdS,0,null)
D.aHq=new B.iW(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aHv=new B.iW(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aHx=new E.EC("Feito",null)
D.aHy=new E.EC("As vossas tarefas",null)
D.aHz=new E.EC("Pr\xf3ximas tarefas",null)
D.aHM=new B.eh("Nova",C.da,null)
D.aHW=new B.lL("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bGT=new B.cb(C.cG,[],B.C("cb<c,BJ>"))
D.bKz=new B.O(C.bx,C.ab3,null)
D.atE=new B.a0(20,2,20,10)
D.c9f=new B.D("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bKA=new B.O(D.atE,D.c9f,null)
D.cdc=new B.D("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bKY=new B.O(C.kH,D.cdc,null)
D.cl8=B.ca("agf")
D.bWF=new B.fa([D.cl8],B.C("fa<lo>"))
D.c6v=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.chJ=new B.D("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cpa=new A.Pi(null)
D.cpp=new A.agf(null)
D.Av=new A.aR9(0,"todo")
D.adn=new A.aR9(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e2N","dpB",()=>B.eo(new A.cVQ(),null,!1,null,null,y.r))})()};
(a=>{a["cFTASYR4tzLRhmwQVdc2LKwh024="]=a.current})($__dart_deferred_initializers__);