((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
dZ8(d){var x=B.et(new B.eH(new B.a4(P.YE,new A.cUd(d),y.A),new A.cUe(),y.U))
return x},
cUd:function cUd(d){this.a=d},
cUe:function cUe(){},
dOg(){return new A.acs(null)},
aV1:function aV1(d,e){this.a=d
this.b=e},
acs:function acs(d){this.a=d},
aV0:function aV0(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cLL:function cLL(d){this.a=d},
cLz:function cLz(){},
cLA:function cLA(){},
cLB:function cLB(){},
cLK:function cLK(){},
cLC:function cLC(d,e){this.a=d
this.b=e},
cLD:function cLD(d){this.a=d},
cLy:function cLy(d){this.a=d},
cLE:function cLE(d){this.a=d},
cLx:function cLx(d){this.a=d},
cLF:function cLF(d,e){this.a=d
this.b=e},
cLG:function cLG(){},
cLH:function cLH(){},
cLI:function cLI(d,e){this.a=d
this.b=e},
cLJ:function cLJ(d,e){this.a=d
this.b=e},
cLw:function cLw(){},
aO5:function aO5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
QA:function QA(d){this.a=d},
aO6:function aO6(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cjL:function cjL(d){this.a=d},
cjK:function cjK(d,e){this.a=d
this.b=e},
cjM:function cjM(d){this.a=d},
cjJ:function cjJ(d,e){this.a=d
this.b=e},
cjN:function cjN(d,e){this.a=d
this.b=e},
cjI:function cjI(d){this.a=d},
aiT:function aiT(d){this.a=d},
ctl:function ctl(){},
ctm:function ctm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ctk:function ctk(d){this.a=d},
dUm(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dZ8(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
drC(d,e,f){var x,w=B.dq(e,0,null)
if(w.gdq(w)==="/partners"){x=w.gdT().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ad(d).ah("/partners",new Q.BR(x,!1),y.X)
return}B.ad(d).ah(e,null,y.X)},
RY(d,e,f){return A.e1h(d,e,f)},
e1h(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$RY=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a1(0,$.vv().gb0(),y.I)
if(!f.ax)j.P3(f.a)
q=f.r
x=q==="parceiros"&&C.f.aZ(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a1(0,$.cG(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.b_o(s,p),$async$RY)
case 11:r=h
if(d.e!=null){p=r.a
B.ad(d).ah("/chat/"+p,r,y.X)}x=1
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
return B.d(B.vm(d,e,p,null,null,null),$async$RY)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a1(0,$.dBX().gd6(),y.e),$async$RY)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dUm(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.abf||l==null?18:19
break
case 18:x=20
return B.d(B.bN(null,new A.cYy(f,l),!1,d,!0,!1,null,y.N),$async$RY)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.FZ(f.a),$async$RY)
case 24:if(d.e!=null)d.R(y.q).f.a2(B.c5(null,null,null,null,null,C.x,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.W,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.drC(d,l,m)
case 22:x=1
break
case 19:if(q===C.abe)j.XZ(f.a)
A.drC(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$RY,w)},
d63:function d63(){},
cYy:function cYy(d,e){this.a=d
this.b=e},
cYv:function cYv(d){this.a=d},
cYw:function cYw(d){this.a=d},
cYx:function cYx(d){this.a=d},
b_o(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$b_o=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.R().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").am(0,"partner_id, partner_profiles(business_name, cover_photo_url)").U("id",e).ew(0),$async$b_o)
case 3:u=g
p=J.a7(u)
t=B.a1(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.pC(d,t),$async$b_o)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eO(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iI)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$b_o,w)}},D
J=c[1]
B=c[0]
C=c[2]
G=c[167]
K=c[259]
L=c[182]
E=c[160]
F=c[185]
H=c[166]
M=c[352]
N=c[123]
O=c[115]
P=c[275]
Q=c[141]
I=c[86]
R=c[247]
A=a.updateHolder(c[53],A)
D=c[429]
A.aV1.prototype={
J(){return"_TasksTab."+this.b}}
A.acs.prototype={
O(){return new A.aV0(D.Bm)}}
A.aV0.prototype={
ad(){this.aq()
B.kf(new A.cLL(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gP().F($.vv(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a4<1>")
C.e.n(e,new B.a4(d,new A.cLz(),a1))
C.e.c5(e,new A.cLA())
x=f.b
w=x.length+new B.a4(d,new A.cLB(),a1).gA(0)
v=w+e.length
u=new A.cLK()
t=y.p
s=B.a([new B.u4(new A.cLC(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.FM(B.a([new F.ik("Por fazer",r===D.Bm,w,new A.cLD(h),g),new F.ik("Feito",r===D.aeQ,e.length,new A.cLE(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.q5(s,g),D.aJL,r,B.LZ(g,g,"O vosso plano",C.lp,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Bm){e=B.a([D.ctH,D.aJm],t)
if(x.length===0)e.push(D.aJc)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.K)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.abg?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.eH(k,B.aX("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.Y(k,", ")
i=n.ax?g:D.aJz
s.push(new B.kj(D.aJa,n.e,k,i,!0,new A.cLF(h,n),!1,g))}e.push(B.hi(s,0))}e.push(D.aJl)
e.push(D.bNm)
x=B.a([],t)
if(!new B.a4(d,new A.cLG(),a1).gV(0).q())x.push(D.aJd)
else for(d=C.e.gV(d),a0=new B.eD(d,new A.cLH(),a0.i("eD<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.o(u.$1(s))
x.push(new B.kj(new I.LY(!1,!1,new A.cLI(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.hi(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aJi)
else for(o=0;o<e.length;e.length===a0||(0,B.K)(e),++o){n=e[o]
d.push(new B.kj(R.Rx,n.e,new A.cLJ(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aJk,B.hi(d,0)],t))}return B.cw(g,C.cF,B.jY(D.bZn,40,q,g,!0,!1),!0,g)},
Mt(d,e){return this.boI(d,e)},
boI(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$Mt=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bN(null,new A.cLw(),!1,d,!0,!0,null,y.g),$async$Mt)
case 3:q=g
if(q==null){x=1
break}u=e.a1(0,$.vv().gb0(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.NT(q.d,s,r,t),$async$Mt)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Mt,w)}}
A.aO5.prototype={}
A.QA.prototype={
O(){var x=$.ab()
return new A.aO6(new B.aK(C.at,x),new B.aK(C.at,x))}}
A.aO6.prototype={
m(){var x=this.d,w=$.ab()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a8()},
t(d){var x=this,w=null,v=B.aN(d,w,y.w).w
return B.e7(B.x(B.a([B.f("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a1,H.At(x.d,x.w,"T\xedtulo"),C.V,H.At(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,N.dhT("Prazo (opcional)",new A.cjL(x),x.f),C.aE,new O.a3C(x.r,new A.cjM(x),w),C.a1,new B.hk("Adicionar",new A.cjN(x,d),!1,w)],y.p),C.B,C.h,C.I),C.x,w,new B.a_(20,20,20,v.f.d+20),w,C.ay)}}
A.aiT.prototype={
MG(d,e,f,g){return this.bfq(0,e,f,g)},
bfq(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$MG=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.d6l(g.a)
x=3
return B.d(f.a1(0,$.tp().$1(g.a).gd6(),y.B),$async$MG)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.Wj(e,u,!1),$async$MG)
case 4:case 1:return B.l(v,w)}})
return B.m($async$MG,w)},
b8(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.F(B.cF($.cG(),new A.ctl(),y.v,r),r)
r=e.F($.d7n().$1(new B.a_Z(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dN(x))return C.aa
r=B.a([],y.G)
for(w=J.c3(x),v=w.gV(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.tp().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aP(y.N)
for(w=w.gV(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.M(C.DH,B.x(B.a([D.bMX,D.bMY,G.da5(K.yG,s,v,s,new A.ctm(this,d,e,x),r,C.v)],y.p),C.B,C.h,C.i),s)}}
var z=a.updateTypes(["QA(L)","B(o0)"])
A.cUd.prototype={
$1(d){return d.a===this.a},
$S:97}
A.cUe.prototype={
$1(d){return d.b},
$S:1598}
A.cLL.prototype={
$0(){return this.a.gP().a1(0,$.vv().gb0(),y.I).mb()},
$S:1}
A.cLz.prototype={
$1(d){return d.x===C.JJ},
$S:102}
A.cLA.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bk(0,x==null?d.ch:x)},
$S:321}
A.cLB.prototype={
$1(d){return d.x===C.lJ},
$S:102}
A.cLK.prototype={
$1(d){return C.f.aQ(C.l.k(B.aw(d)),2,"0")+"/"+C.f.aQ(C.l.k(B.ai(d)),2,"0")},
$S:201}
A.cLC.prototype={
$0(){var x=this.a
return x.Mt(this.b,x.gP())},
$S:0}
A.cLD.prototype={
$0(){var x=this.a
return x.p(new A.cLy(x))},
$S:0}
A.cLy.prototype={
$0(){return this.a.w=D.Bm},
$S:0}
A.cLE.prototype={
$0(){var x=this.a
return x.p(new A.cLx(x))},
$S:0}
A.cLx.prototype={
$0(){return this.a.w=D.aeQ},
$S:0}
A.cLF.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.RY(w,x.gP(),this.b)},
$S:0}
A.cLG.prototype={
$1(d){return d.x===C.lJ},
$S:102}
A.cLH.prototype={
$1(d){return d.x===C.lJ},
$S:102}
A.cLI.prototype={
$0(){return this.a.gP().a1(0,$.vv().gb0(),y.I).FZ(this.b.a)},
$S:0}
A.cLJ.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.o(this.b.$1(v))},
$S:18}
A.cLw.prototype={
$1(d){return D.cts},
$S:z+0}
A.cjL.prototype={
$1(d){var x=this.a
return x.p(new A.cjK(x,d))},
$S:510}
A.cjK.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cjM.prototype={
$1(d){var x=this.a
return x.p(new A.cjJ(x,d))},
$S:82}
A.cjJ.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cjN.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cjI(u))
if(u.w!=null)return
x=B.ak(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.al(new A.aO5(w,v,u.f,u.r))},
$S:0}
A.cjI.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.ctl.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:45}
A.ctm.prototype={
$1(d){var x=this
return x.a.MG(0,x.b,x.c,J.d7Q(x.d,new A.ctk(d)))},
$S:279}
A.ctk.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.d63.prototype={
$1(d){return this.aKQ(d)},
aKQ(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.R().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cA(0),$async$$1)
case 7:s=f
r=B.H(y.N,y.c)
for(p=J.ag(s),o=y.P;p.q();){q=p.gD(p)
J.b4(r,B.a1(J.i(o.a(q),"id")),B.dOf(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bJj
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1599}
A.cYy.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.acj,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.N,B.f(C.f.B(w),x,x,x,x,D.c9N,x,x)],v))}u.push(C.br)
u.push(new B.ap(B.F7(D.aFT,D.clv,new A.cYv(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.N,new B.ap(B.hj(M.acK,new A.cYw(d),x),x)],v))
u.push(C.ao)
u.push(new B.ap(B.d0(C.nt,x,x,new A.cYx(d),x,x),x))
return B.bL(!0,new B.M(C.Ph,B.x(u,C.B,C.h,C.I),x),x,C.a4,!0)},
$S:31}
A.cYv.prototype={
$0(){return B.ak(this.a,!1).al("done")},
$S:0}
A.cYw.prototype={
$0(){return B.ak(this.a,!1).al("open")},
$S:0}
A.cYx.prototype={
$0(){return B.ak(this.a,!1).bl()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.by,[A.cUd,A.cUe,A.cLz,A.cLB,A.cLK,A.cLG,A.cLH,A.cLw,A.cjL,A.cjM,A.ctl,A.ctm,A.ctk,A.d63,A.cYy])
w(A.aV1,B.fi)
w(A.acs,B.dD)
w(A.aV0,B.dy)
x(B.bP,[A.cLL,A.cLC,A.cLD,A.cLy,A.cLE,A.cLx,A.cLF,A.cLI,A.cLJ,A.cjK,A.cjJ,A.cjN,A.cjI,A.cYv,A.cYw,A.cYx])
w(A.cLA,B.cr)
w(A.aO5,B.O)
w(A.QA,B.I)
w(A.aO6,B.Z)
w(A.aiT,B.eF)})()
B.bA(b.typeUniverse,JSON.parse('{"acs":{"I":[],"e":[],"h":[]},"QA":{"I":[],"e":[],"h":[]},"aV0":{"Z":["acs"]},"aO6":{"Z":["QA"]},"aiT":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.A
return{F:x("au<t<o0>?>"),D:x("au<dt?>"),R:x("eO"),v:x("eQ"),Z:x("pT"),e:x("G<a3<c,CJ>>"),B:x("G<dt?>"),E:x("r<ik>"),G:x("r<dt>"),s:x("r<c>"),p:x("r<e>"),r:x("a3<c,CJ>"),P:x("a3<c,@>"),U:x("eH<+(c,c),c>"),w:x("dF"),N:x("c"),I:x("qs"),z:x("CI"),c:x("CJ"),A:x("a4<+(c,c)>"),g:x("aO5"),q:x("dm"),h:x("a3<c,@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aFT=new B.aZ(C.cy,null,null,null,null,null)
D.aJa=new I.LY(!1,!1,null,null)
D.aJh=new B.kj(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bfY=x([D.aJh],y.p)
D.aJc=new B.Vk(D.bfY,0,null)
D.aJd=new B.kj(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aJi=new B.kj(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aJk=new E.FN("Feito",null)
D.aJl=new E.FN("As vossas tarefas",null)
D.aJm=new E.FN("Pr\xf3ximas tarefas",null)
D.aJz=new B.eL("Nova",C.e4,null)
D.aJL=new B.jy("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bJj=new B.c8(C.cB,[],B.A("c8<c,CJ>"))
D.bMX=new B.M(C.bH,C.acu,null)
D.avj=new B.a_(20,2,20,10)
D.ccz=new B.C("Com base no que tens procurado.",null,C.J,null,null,null,null,null,null,null)
D.bMY=new B.M(D.avj,D.ccz,null)
D.cgQ=new B.C("Criadas por voc\xeas, sem limite.",null,C.J,null,null,null,null,null,null,null)
D.bNm=new B.M(C.kY,D.cgQ,null)
D.cp_=B.cf("aiT")
D.bZn=new B.fm([D.cp_],B.A("fm<ll>"))
D.c9N=new B.Q(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.clv=new B.C("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cts=new A.QA(null)
D.ctH=new A.aiT(null)
D.Bm=new A.aV1(0,"todo")
D.aeQ=new A.aV1(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"egy","dBX",()=>B.es(new A.d63(),null,!1,null,null,y.r))})()};
(a=>{a["FVRDh5aaYczCGfwePPg6YVHnEm4="]=a.current})($__dart_deferred_initializers__);