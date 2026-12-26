((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dsE(d,e,f){var x=e.i("@<0>").b7(f),w=new B.aU($.aW,x.i("aU<+(1,2)>")),v=new A.OM(d.a,e.i("OM<0>")),u=new A.OM(d.b,f.i("OM<0>"))
A.dCg(B.a([v,u],y.a),new A.b8p(new B.PU(w,x.i("PU<+(1,2)>")),v,u,e,f))
return w},
dCg(d,e){var x={},w=x.a=x.b=0,v=new A.bZw(x,d,e)
for(;w<2;++w)d[w].bm7(v)},
b8p:function b8p(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a5W:function a5W(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OM:function OM(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
bZx:function bZx(d,e){this.a=d
this.b=e},
bZy:function bZy(d,e){this.a=d
this.b=e},
bZw:function bZw(d,e,f){this.a=d
this.b=e
this.c=f},
al2(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$al2=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.alv(),$async$al2)
case 6:t=e
$.cJb=B.dn(J.h(t,"platform_commission_percentage"))
$.d_M=B.b6y(J.h(t,"organizer_fee_tiers"),$.cJb)
s=J.h(t,"partner_fee_tiers")
r=new A.cFk()
if(y.j.b(s)&&J.dM(s)){q=B.a([],y.s)
for(n=J.bd(s,y.f),m=B.u(n),n=new B.af(n,n.gA(n),m.i("af<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.h(p,"up_to")==null?B.p(r.$1(B.dn(J.h(p,"pct"))))+"% acima":B.p(r.$1(B.dn(J.h(p,"pct"))))+"% at\xe9 "+B.aH(B.dn(J.h(p,"up_to")),!1)
J.bf(q,l)}$.cJc=J.lz(q,", ")}else{k=B.aB(J.h(t,"partner_fee_percentage"))
o=k==null?0:k
$.cJc=o>0?B.p(r.$1(o))+"%":""}v=1
x=5
break
case 3:v=2
i=u.pop()
x=5
break
case 2:x=1
break
case 5:return B.l(null,w)
case 1:return B.k(u.at(-1),w)}})
return B.m($async$al2,w)},
d_e(d){var x
if(typeof d=="number")x=d
else{x=B.fc(B.p(d))
if(x==null)x=0}return x},
dd7(d){var x
if(d==null)x=null
else{x=B.cM(B.p(d))
x=x==null?null:x.cW()}return x},
cE1(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cv(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cv(x==null?"":x))],y.s),new A.cE8(),y.U).a2(0," & ")
return x.length===0?"Cliente":x},
cZH(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.E(g,y.c)
for(x=J.c7(a0),w=x.gW(a0);w.q();){v=w.gD(w)
f.j(0,B.X(J.h(v,"id")),v)}u=new A.cDs(a2)
t=new A.cDt()
w=B.a([],y.P)
for(v=J.c7(a1),s=v.gW(a1);s.q();)w.push(new A.cDr(f,s.gD(s),a2,d,t).$0())
r=B.E(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gD(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.X(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.fc(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gW(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a6(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.h(o,"business_name")
if(o==null)o=a2?d:""
o=H.cHy(p,J.cv(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cM(B.p(m))
m=m==null?h:m.cW()}l=x.a(s.h(v,"events"))
l=l==null?h:J.h(l,"location")
l=J.cv(l==null?"":l)
k=D.bFN.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fc(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.FX(o,p,n,m,l,k,j,v==null?0:v))}return new A.lQ(e,d,g,w,D.VY,D.VZ,h)},
cFk:function cFk(){},
FX:function FX(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
r6:function r6(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.z=n},
lQ:function lQ(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
btM:function btM(){},
btN:function btN(){},
btG:function btG(){},
btK:function btK(){},
btL:function btL(){},
btF:function btF(){},
btI:function btI(){},
btJ:function btJ(){},
btH:function btH(){},
cE8:function cE8(){},
cDs:function cDs(d){this.a=d},
cDt:function cDt(){},
cDr:function cDr(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
DQ:function DQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aGR:function aGR(){this.c=this.a=this.d=null},
bXJ:function bXJ(d,e){this.a=d
this.b=e},
bXK:function bXK(d){this.a=d},
bXO:function bXO(d,e){this.a=d
this.b=e},
bXN:function bXN(d){this.a=d},
bXP:function bXP(d,e){this.a=d
this.b=e},
bXM:function bXM(d){this.a=d},
bXQ:function bXQ(d,e){this.a=d
this.b=e},
bXL:function bXL(d){this.a=d},
Zh:function Zh(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i}},D,I
J=c[1]
B=c[0]
C=c[2]
G=c[292]
H=c[148]
E=c[69]
F=c[149]
A=a.updateHolder(c[132],A)
D=c[437]
I=c[428]
A.a5W.prototype={
k(d){var x,w,v="ParallelWaitError",u=this.c
if(u==null){u=this.d
x=u<=1
if(x)return v
return"ParallelWaitError("+u+" errors)"}x=this.d
w=x>1
if(w)x="("+x+" errors)"
else x=""
return v+x+": "+B.p(u.a)},
gmV(){var x=this.c
x=x==null?null:x.b
return x==null?B.f9.prototype.gmV.call(this):x}}
A.OM.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bm7(d){this.a.cC(new A.bZx(this,d),new A.bZy(this,d),y.d)}}
A.FX.prototype={
gFc(){var x=this.r-this.w
return x<0?0:x}}
A.r6.prototype={
gbwC(){return this.e==="Pago"},
gpT(d){var x=this.z
return x>0?x:this.f}}
A.lQ.prototype={
gaB7(){var x=this.d
return new B.a7(x,new A.btM(),B.a8(x).i("a7<1>")).cN(0,0,new A.btN())},
gaxQ(){return C.e.cN(this.c,0,new A.btG())},
gaB8(){var x=this.d
return new B.a7(x,new A.btK(),B.a8(x).i("a7<1>")).cN(0,0,new A.btL())},
gaxR(){return C.e.cN(this.c,0,new A.btF())},
gbzG(){var x=this.d
return new B.a7(x,new A.btI(),B.a8(x).i("a7<1>")).cN(0,0,new A.btJ())},
gay5(){return C.e.cN(this.e,0,new A.btH())}}
A.DQ.prototype={
R(){return new A.aGR()},
lV(d){return this.e.$0()}}
A.aGR.prototype={
zo(d,e){return this.bgk(d,e)},
bgk(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zo=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bXJ(r,d))
u=4
q=null
x=7
return B.d(A.dsE(new B.W(r.a.lV(0),B.d9("files","")),y.e,y.z),$async$zo)
case 7:p=g
q=p.a
x=8
return B.d(e.$1(q),$async$zo)
case 8:s.push(6)
x=5
break
case 4:u=3
m=t.pop()
n=r.c
if(n!=null)n.O(y.q).f.a4(D.bZB)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bXK(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zo,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.lv(22),t=x.a.c,s=x.d
return B.y(w,B.x(B.a([new A.Zh(I.OC,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bXO(x,v),w),G.Cv,new A.Zh(C.vt,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bXP(x,v),w),G.Cv,new A.Zh(C.qh,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bXQ(x,v),w)],y.p),C.G,C.h,C.k),C.r,w,w,u,w,w,w,C.ia,w,w,w)}}
A.Zh.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.y(C.H,B.b_(u.c,$.ay,t,t,20),C.r,t,t,new B.R(C.al,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.a1(B.x(B.a([B.i(u.d,t,t,t,t,C.by,t,t),B.i(u.e,t,t,t,t,C.ht,t,t)],x),C.G,C.h,C.k),1)
v=$.ay
return B.fo(!1,s,!0,new B.Q(C.lH,B.K(B.a([p,C.ah,w,r?B.aE(B.Rx(t,v,t,t,t,t,t,2,t,t),20,20):B.b_(C.vm,v,t,t,20)],x),C.u,C.h,C.k,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["C(r6)","T(T,r6)","D<~>(lQ)","T(T,FX)","T(T,Mz)","r6()"])
A.b8p.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dB(0,new B.W(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jE(new A.a5W(new B.W(x,w),t,d,v.d.i("@<0>").b7(v.e).i("a5W<+(1?,2?),+(hg?,hg?)>")))}},
$S:11}
A.bZx.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bo(1)")}}
A.bZy.prototype={
$2(d,e){this.a.c=new B.hg(d,e)
this.b.$1(1)},
$S:25}
A.bZw.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:11}
A.cFk.prototype={
$1(d){return C.l.aD(d,1)===0?C.l.a7(d,0):C.l.a7(d,1)},
$S:191}
A.btM.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.btN.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.btG.prototype={
$2(d,e){return d+e.gFc()},
$S:z+3}
A.btK.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.btL.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.lr(x,w>0?w:x))},
$S:z+1}
A.btF.prototype={
$2(d,e){var x=e.gFc()
return d+(x+F.lr(x,e.r))},
$S:z+3}
A.btI.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.btJ.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.lr(x,w>0?w:x)},
$S:z+1}
A.btH.prototype={
$2(d,e){return d+e.c},
$S:z+4}
A.cE8.prototype={
$1(d){return d.length!==0},
$S:7}
A.cDs.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.cE1(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.h(x,"business_name")
x=J.cv(x==null?"Parceiro":x)}return x},
$S:478}
A.cDt.prototype={
$1(d){var x=d==null?null:J.h(d,"proposals")
y.Y.a(x)
x=x==null?null:J.h(x,"title")
return J.cv(x==null?"":x)},
$S:478}
A.cDr.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.h(m,"events"),j=y.Y,i=A.cE1(j.a(k))
k=j.a(l?p:J.h(m,"partner_profiles"))
k=k==null?p:J.h(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cv(k)
k=l?p:J.h(m,"booking_number")
k=H.cHy(k,x,l?p:J.h(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bGi.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bGt.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.d_e(n.h(o,"amount"))
s=A.dd7(n.h(o,"paid_at"))
r=A.dd7(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cv(o==null?"":o)
n=q.e.$1(m)
return new A.r6(k,w,j,v,u,t,s,r,o,n,A.d_e(l?p:J.h(m,"total_amount")))},
$S:z+5}
A.bXJ.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bXK.prototype={
$0(){return this.a.d=null},
$S:0}
A.bXO.prototype={
$0(){return this.a.zo("pdf",new A.bXN(this.b))},
$S:0}
A.bXN.prototype={
$1(d){return this.aEj(d)},
aEj(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ch("files")
B.ch("files")
x=3
return B.d(E.cOI(d,u.a),$async$$1)
case 3:t=f
B.ch("files")
s=E.d09(d,"pdf")
B.ch("files")
v=B.a_d(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bXP.prototype={
$0(){return this.a.zo("xlsx",new A.bXM(this.b))},
$S:0}
A.bXM.prototype={
$1(d){return this.aEi(d)},
aEi(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ch("files")
B.ch("files")
t=E.dO1(d,u.a)
B.ch("files")
s=E.d09(d,"xlsx")
B.ch("files")
v=B.a_d(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bXQ.prototype={
$0(){return this.a.zo("rec",new A.bXL(this.b))},
$S:0}
A.bXL.prototype={
$1(d){return this.aEh(d)},
aEh(d){var x=0,w=B.n(y.H),v=this,u,t
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ch("files")
B.ch("files")
x=2
return B.d(E.cOu(d,v.a),$async$$1)
case 2:u=f
B.ch("files")
t=E.d09(new A.lQ("Comprovativos",d.b,d.c,d.d,D.VY,D.VZ,null),"pdf")
B.ch("files")
x=3
return B.d(B.a_d(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bx,[A.b8p,A.bZx,A.bZw,A.cFk,A.btM,A.btK,A.btI,A.cE8,A.cDs,A.cDt,A.bXN,A.bXM,A.bXL])
w(A.a5W,B.f9)
x(B.M,[A.OM,A.FX,A.r6,A.lQ])
x(B.cI,[A.bZy,A.btN,A.btG,A.btL,A.btF,A.btJ,A.btH])
x(B.bS,[A.cDr,A.bXJ,A.bXK,A.bXO,A.bXP,A.bXQ])
w(A.DQ,B.I)
w(A.aGR,B.a2)
w(A.Zh,B.G)})()
B.bG(b.typeUniverse,JSON.parse('{"a5W":{"f9":[]},"DQ":{"I":[],"e":[],"f":[]},"aGR":{"a2":["DQ"]},"Zh":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.B
return{w:x("c8<c,c>"),b:x("r<FX>"),P:x("r<r6>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OM<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bo"),e:x("lQ"),N:x("c"),U:x("a7<c>"),q:x("df"),i:x("T"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.VZ=x([],B.B("r<a82>"))
D.VY=x([],B.B("r<Mz>"))
D.bIo={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bFN=new B.c8(D.bIo,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bHZ={deposit:0,final_payment:1,guest_share:2}
D.bGi=new B.c8(D.bHZ,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bIe={paid:0,pending:1,failed:2,refunded:3}
D.bGt=new B.c8(D.bIe,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c89=new B.F("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.bZB=new B.bK(D.c89,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)})()};
(a=>{a["73gdE2HsItXjKR50CyKNW8vQ1XA="]=a.current})($__dart_deferred_initializers__);