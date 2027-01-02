((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,K,E,L,G,M,N,O,P,Q,H,R,A={
dOx(d){var x=B.eI(new B.ey(new B.a6(P.Xi,new A.cLu(d),y.A),new A.cLv(),y.U))
return x},
cLu:function cLu(d){this.a=d},
cLv:function cLv(){},
dDY(){return new A.aaL(null)},
aRN:function aRN(d,e){this.a=d
this.b=e},
aaL:function aaL(d){this.a=d},
aRM:function aRM(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cDh:function cDh(d){this.a=d},
cD5:function cD5(){},
cD6:function cD6(){},
cD7:function cD7(){},
cDg:function cDg(){},
cD8:function cD8(d,e){this.a=d
this.b=e},
cD9:function cD9(d){this.a=d},
cD4:function cD4(d){this.a=d},
cDa:function cDa(d){this.a=d},
cD3:function cD3(d){this.a=d},
cDb:function cDb(d,e){this.a=d
this.b=e},
cDc:function cDc(){},
cDd:function cDd(){},
cDe:function cDe(d,e){this.a=d
this.b=e},
cDf:function cDf(d,e){this.a=d
this.b=e},
cD2:function cD2(){},
aL4:function aL4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Pl:function Pl(d){this.a=d},
aL5:function aL5(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cdH:function cdH(d){this.a=d},
cdG:function cdG(d,e){this.a=d
this.b=e},
cdI:function cdI(d){this.a=d},
cdF:function cdF(d,e){this.a=d
this.b=e},
cdJ:function cdJ(d,e){this.a=d
this.b=e},
cdE:function cdE(d){this.a=d},
agF:function agF(d){this.a=d},
cmp:function cmp(){},
cmq:function cmq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cmo:function cmo(d){this.a=d},
dJV(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dOx(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dhK(d,e,f){var x,w=B.dr(e,0,null)
if(w.gdg(w)==="/partners"){x=w.gef().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ac(d).ad("/partners",new Q.AZ(x,!1),y.X)
return}B.ac(d).ad(e,null,y.X)},
QD(d,e,f){return A.dRx(d,e,f)},
dRx(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$QD=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.Z(0,$.uI().gb0(),y.I)
if(!f.ax)j.O5(f.a)
q=f.r
x=q==="parceiros"&&C.f.b1(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.Z(0,$.cB(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aX_(s,p),$async$QD)
case 11:r=h
if(d.e!=null){p=r.a
B.ac(d).ad("/chat/"+p,r,y.X)}x=1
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
return B.d(B.uA(d,e,p,null,null,null),$async$QD)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.Z(0,$.drT().gdB(),y.e),$async$QD)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dJV(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9Y||l==null?18:19
break
case 18:x=20
return B.d(B.bO(null,new A.cPG(f,l),!1,d,!0,!1,null,y.N),$async$QD)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Fl(f.a),$async$QD)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c0(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dhK(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9X)j.WY(f.a)
A.dhK(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$QD,w)},
cXQ:function cXQ(){},
cPG:function cPG(d,e){this.a=d
this.b=e},
cPD:function cPD(d){this.a=d},
cPE:function cPE(d){this.a=d},
cPF:function cPF(d){this.a=d},
aX_(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aX_=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").ap(0,"partner_id, partner_profiles(business_name, cover_photo_url)").W("id",e).eh(0),$async$aX_)
case 3:u=g
p=J.a7(u)
t=B.Y(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p8(d,t),$async$aX_)
case 4:r=g
p=s==null
q=B.x(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eC(r,q,t,B.x(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iv)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aX_,w)}},D
J=c[1]
B=c[0]
C=c[2]
F=c[140]
I=c[240]
K=c[163]
E=c[150]
L=c[177]
G=c[155]
M=c[327]
N=c[119]
O=c[110]
P=c[257]
Q=c[134]
H=c[81]
R=c[228]
A=a.updateHolder(c[52],A)
D=c[399]
A.aRN.prototype={
J(){return"_TasksTab."+this.b}}
A.aaL.prototype={
P(){return new A.aRM(D.AG)}}
A.aRM.prototype={
af(){this.ar()
B.k1(new A.cDh(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gR().F($.uI(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a6<1>")
C.e.n(e,new B.a6(d,new A.cD5(),a1))
C.e.ct(e,new A.cD6())
x=f.b
w=x.length+new B.a6(d,new A.cD7(),a1).gA(0)
v=w+e.length
u=new A.cDg()
t=y.p
s=B.a([new B.tu(new A.cD8(h,a2),"Nova tarefa",g)],t)
r=h.w
r=L.tv(B.a([new B.f8("Por fazer",r===D.AG,w,new A.cD9(h),g),new B.f8("Feito",r===D.ady,e.length,new A.cDa(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pC(s,g),D.aIu,r,B.KQ(g,g,"O vosso plano",C.l5,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.AG){e=B.a([D.cqv,D.aI7],t)
if(x.length===0)e.push(D.aHY)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9Z?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.eu(k,B.aV("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a0(k,", ")
i=n.ax?g:D.aIk
s.push(new B.iY(D.aHW,n.e,k,i,!0,new A.cDb(h,n),!1,g))}e.push(B.fh(s,0))}e.push(D.aI6)
e.push(D.bLI)
x=B.a([],t)
if(!new B.a6(d,new A.cDc(),a1).gV(0).q())x.push(D.aHZ)
else for(d=C.e.gV(d),a0=new B.fb(d,new A.cDd(),a0.i("fb<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.iY(new H.KP(!1,!1,new A.cDe(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.fh(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aI3)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.iY(R.Qe,n.e,new A.cDf(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aI5,B.fh(d,0)],t))}return B.cS(g,C.d7,B.nQ(D.bXv,40,q,g,!0,!1),!0,g)},
LE(d,e){return this.bks(d,e)},
bks(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$LE=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bO(null,new A.cD2(),!1,d,!0,!0,null,y.g),$async$LE)
case 3:q=g
if(q==null){x=1
break}u=e.Z(0,$.uI().gb0(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.MZ(q.d,s,r,t),$async$LE)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LE,w)}}
A.aL4.prototype={}
A.Pl.prototype={
P(){var x=$.ab()
return new A.aL5(new B.aJ(C.at,x),new B.aJ(C.at,x))}}
A.aL5.prototype={
m(){var x=this.d,w=$.ab()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a9()},
t(d){var x=this,w=null,v=B.aP(d,w,y.w).w
return B.dV(B.w(B.a([B.h("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.Z,G.zE(x.d,x.w,"T\xedtulo"),C.V,G.zE(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,N.d8a("Prazo (opcional)",new A.cdH(x),x.f),C.aB,new O.a24(x.r,new A.cdI(x),w),C.Z,new B.fJ("Adicionar",new A.cdJ(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.X(20,20,20,v.f.d+20),w,C.av)}}
A.agF.prototype={
LP(d,e,f,g){return this.bbs(0,e,f,g)},
bbs(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$LP=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cY7(g.a)
x=3
return B.d(f.Z(0,$.uG().$1(g.a).gdB(),y.B),$async$LP)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(K.UX(e,u,!1),$async$LP)
case 4:case 1:return B.l(v,w)}})
return B.m($async$LP,w)},
ba(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.F(B.cL($.cB(),new A.cmp(),y.v,r),r)
r=e.F($.cZ1().$1(new B.Zu(s,4,q)),y.F)
x=r.gv(r)
if(x==null||J.dC(x))return C.a9
r=B.a([],y.G)
for(w=J.c7(x),v=w.gV(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.uG().$1(t.a),u)
t=t.gv(t)
if(t!=null)r.push(t)}v=B.aN(y.N)
for(w=w.gV(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.N(C.CX,B.w(B.a([D.bLj,D.bLk,F.d0E(I.xY,s,v,s,new A.cmq(this,d,e,x),r,C.v)],y.p),C.E,C.h,C.k),s)}}
var z=a.updateTypes(["Pl(M)","B(nG)"])
A.cLu.prototype={
$1(d){return d.a===this.a},
$S:100}
A.cLv.prototype={
$1(d){return d.b},
$S:1558}
A.cDh.prototype={
$0(){return this.a.gR().Z(0,$.uI().gb0(),y.I).m2()},
$S:1}
A.cD5.prototype={
$1(d){return d.x===C.IE},
$S:102}
A.cD6.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bA(0,x==null?d.ch:x)},
$S:313}
A.cD7.prototype={
$1(d){return d.x===C.lo},
$S:102}
A.cDg.prototype={
$1(d){return C.f.aP(C.j.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ap(d)),2,"0")},
$S:151}
A.cD8.prototype={
$0(){var x=this.a
return x.LE(this.b,x.gR())},
$S:0}
A.cD9.prototype={
$0(){var x=this.a
return x.p(new A.cD4(x))},
$S:0}
A.cD4.prototype={
$0(){return this.a.w=D.AG},
$S:0}
A.cDa.prototype={
$0(){var x=this.a
return x.p(new A.cD3(x))},
$S:0}
A.cD3.prototype={
$0(){return this.a.w=D.ady},
$S:0}
A.cDb.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.QD(w,x.gR(),this.b)},
$S:0}
A.cDc.prototype={
$1(d){return d.x===C.lo},
$S:102}
A.cDd.prototype={
$1(d){return d.x===C.lo},
$S:102}
A.cDe.prototype={
$0(){return this.a.gR().Z(0,$.uI().gb0(),y.I).Fl(this.b.a)},
$S:0}
A.cDf.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cD2.prototype={
$1(d){return D.cqg},
$S:z+0}
A.cdH.prototype={
$1(d){var x=this.a
return x.p(new A.cdG(x,d))},
$S:503}
A.cdG.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cdI.prototype={
$1(d){var x=this.a
return x.p(new A.cdF(x,d))},
$S:87}
A.cdF.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cdJ.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cdE(u))
if(u.w!=null)return
x=B.an(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.an(new A.aL4(w,v,u.f,u.r))},
$S:0}
A.cdE.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cmp.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:44}
A.cmq.prototype={
$1(d){var x=this
return x.a.LP(0,x.b,x.c,J.cZw(x.d,new A.cmo(d)))},
$S:270}
A.cmo.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.cXQ.prototype={
$1(d){return this.aIh(d)},
aIh(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cC(0),$async$$1)
case 7:s=f
r=B.F(y.N,y.c)
for(p=J.ai(s),o=y.P;p.q();){q=p.gD(p)
J.b4(r,B.Y(J.i(o.a(q),"id")),B.dDX(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bHz
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1559}
A.cPG.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.ab6,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c7r,x,x)],v))}u.push(C.bz)
u.push(new B.ao(B.Aa(D.aEE,D.ciM,new A.cPD(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.ao(B.hb(M.abx,new A.cPE(d),x),x)],v))
u.push(C.aw)
u.push(new B.ao(B.cU(C.n4,x,x,new A.cPF(d),x,x),x))
return B.bG(!0,new B.N(C.O1,B.w(u,C.E,C.h,C.I),x),x,C.a0,!0)},
$S:29}
A.cPD.prototype={
$0(){return B.an(this.a,!1).an("done")},
$S:0}
A.cPE.prototype={
$0(){return B.an(this.a,!1).an("open")},
$S:0}
A.cPF.prototype={
$0(){return B.an(this.a,!1).bv()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bF,[A.cLu,A.cLv,A.cD5,A.cD7,A.cDg,A.cDc,A.cDd,A.cD2,A.cdH,A.cdI,A.cmp,A.cmq,A.cmo,A.cXQ,A.cPG])
w(A.aRN,B.fu)
w(A.aaL,B.dK)
w(A.aRM,B.dF)
x(B.bU,[A.cDh,A.cD8,A.cD9,A.cD4,A.cDa,A.cD3,A.cDb,A.cDe,A.cDf,A.cdG,A.cdF,A.cdJ,A.cdE,A.cPD,A.cPE,A.cPF])
w(A.cD6,B.cN)
w(A.aL4,B.P)
w(A.Pl,B.J)
w(A.aL5,B.a1)
w(A.agF,B.eT)})()
B.bI(b.typeUniverse,JSON.parse('{"aaL":{"J":[],"e":[],"f":[]},"Pl":{"J":[],"e":[],"f":[]},"aRM":{"a1":["aaL"]},"aL5":{"a1":["Pl"]},"agF":{"J":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("av<t<nG>?>"),D:x("av<dU?>"),R:x("eC"),v:x("eG"),Z:x("pq"),e:x("E<a4<c,BR>>"),B:x("E<dU?>"),E:x("r<f8>"),G:x("r<dU>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BR>"),P:x("a4<c,@>"),U:x("ey<+(c,c),c>"),w:x("dM"),N:x("c"),I:x("q_"),z:x("BQ"),c:x("BR"),A:x("a6<+(c,c)>"),g:x("aL4"),q:x("dm"),h:x("a4<c,@>?"),X:x("P?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEE=new B.aZ(C.cB,null,null,null,null,null)
D.aHW=new H.KP(!1,!1,null,null)
D.aI2=new B.iY(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bex=x([D.aI2],y.p)
D.aHY=new B.U2(D.bex,0,null)
D.aHZ=new B.iY(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aI3=new B.iY(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aI5=new E.EJ("Feito",null)
D.aI6=new E.EJ("As vossas tarefas",null)
D.aI7=new E.EJ("Pr\xf3ximas tarefas",null)
D.aIk=new B.ei("Nova",C.dd,null)
D.aIu=new B.lP("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bHz=new B.c1(C.cv,[],B.C("c1<c,BR>"))
D.bLj=new B.N(C.bF,C.abe,null)
D.aua=new B.X(20,2,20,10)
D.cad=new B.D("Com base no que tens procurado.",null,C.K,null,null,null,null,null,null,null)
D.bLk=new B.N(D.aua,D.cad,null)
D.ced=new B.D("Criadas por voc\xeas, sem limite.",null,C.K,null,null,null,null,null,null,null)
D.bLI=new B.N(C.kM,D.ced,null)
D.cmd=B.ca("agF")
D.bXv=new B.fg([D.cmd],B.C("fg<ls>"))
D.c7r=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ciM=new B.D("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cqg=new A.Pl(null)
D.cqv=new A.agF(null)
D.AG=new A.aRN(0,"todo")
D.ady=new A.aRN(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e5p","drT",()=>B.eh(new A.cXQ(),null,!1,null,null,y.r))})()};
(a=>{a["JUA9TkrqmWEdLYzc3zBVqFqxN9U="]=a.current})($__dart_deferred_initializers__);