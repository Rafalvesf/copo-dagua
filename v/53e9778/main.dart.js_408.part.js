((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dso(d,e,f){var x=e.i("@<0>").b8(f),w=new B.aT($.aW,x.i("aT<+(1,2)>")),v=new A.OL(d.a,e.i("OL<0>")),u=new A.OL(d.b,f.i("OL<0>"))
A.dC0(B.a([v,u],y.a),new A.b8k(new B.PT(w,x.i("PT<+(1,2)>")),v,u,e,f))
return w},
dC0(d,e){var x={},w=x.a=x.b=0,v=new A.bZr(x,d,e)
for(;w<2;++w)d[w].bm3(v)},
b8k:function b8k(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a5U:function a5U(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OL:function OL(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
bZs:function bZs(d,e){this.a=d
this.b=e},
bZt:function bZt(d,e){this.a=d
this.b=e},
bZr:function bZr(d,e,f){this.a=d
this.b=e
this.c=f},
akY(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$akY=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.alq(),$async$akY)
case 6:t=e
$.cIW=B.dk(J.h(t,"platform_commission_percentage"))
$.d_w=B.b6t(J.h(t,"organizer_fee_tiers"),$.cIW)
s=J.h(t,"partner_fee_tiers")
r=new A.cF4()
if(y.j.b(s)&&J.dM(s)){q=B.a([],y.s)
for(n=J.bd(s,y.f),m=B.u(n),n=new B.af(n,n.gA(n),m.i("af<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.h(p,"up_to")==null?B.p(r.$1(B.dk(J.h(p,"pct"))))+"% acima":B.p(r.$1(B.dk(J.h(p,"pct"))))+"% at\xe9 "+B.aH(B.dk(J.h(p,"up_to")),!1)
J.bf(q,l)}$.cIX=J.lz(q,", ")}else{k=B.aB(J.h(t,"partner_fee_percentage"))
o=k==null?0:k
$.cIX=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$akY,w)},
cZZ(d){var x
if(typeof d=="number")x=d
else{x=B.fd(B.p(d))
if(x==null)x=0}return x},
dcU(d){var x
if(d==null)x=null
else{x=B.cM(B.p(d))
x=x==null?null:x.cW()}return x},
cDM(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cu(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cu(x==null?"":x))],y.s),new A.cDT(),y.U).a2(0," & ")
return x.length===0?"Cliente":x},
cZr(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.E(g,y.c)
for(x=J.c7(a0),w=x.gW(a0);w.q();){v=w.gD(w)
f.j(0,B.X(J.h(v,"id")),v)}u=new A.cDc(a2)
t=new A.cDd()
w=B.a([],y.P)
for(v=J.c7(a1),s=v.gW(a1);s.q();)w.push(new A.cDb(f,s.gD(s),a2,d,t).$0())
r=B.E(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gD(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.X(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.fd(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gW(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a6(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.h(o,"business_name")
if(o==null)o=a2?d:""
o=H.cHi(p,J.cu(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cM(B.p(m))
m=m==null?h:m.cW()}l=x.a(s.h(v,"events"))
l=l==null?h:J.h(l,"location")
l=J.cu(l==null?"":l)
k=D.bFM.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fd(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.FW(o,p,n,m,l,k,j,v==null?0:v))}return new A.lQ(e,d,g,w,D.VY,D.VZ,h)},
cF4:function cF4(){},
FW:function FW(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
r4:function r4(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
btL:function btL(){},
btM:function btM(){},
btF:function btF(){},
btJ:function btJ(){},
btK:function btK(){},
btE:function btE(){},
btH:function btH(){},
btI:function btI(){},
btG:function btG(){},
cDT:function cDT(){},
cDc:function cDc(d){this.a=d},
cDd:function cDd(){},
cDb:function cDb(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
DO:function DO(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aGM:function aGM(){this.c=this.a=this.d=null},
bXE:function bXE(d,e){this.a=d
this.b=e},
bXF:function bXF(d){this.a=d},
bXJ:function bXJ(d,e){this.a=d
this.b=e},
bXI:function bXI(d){this.a=d},
bXK:function bXK(d,e){this.a=d
this.b=e},
bXH:function bXH(d){this.a=d},
bXL:function bXL(d,e){this.a=d
this.b=e},
bXG:function bXG(d){this.a=d},
Zf:function Zf(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i}},D,I
J=c[1]
B=c[0]
C=c[2]
G=c[291]
H=c[147]
E=c[69]
F=c[148]
A=a.updateHolder(c[131],A)
D=c[436]
I=c[427]
A.a5U.prototype={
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
return x==null?B.fa.prototype.gmV.call(this):x}}
A.OL.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bm3(d){this.a.cC(new A.bZs(this,d),new A.bZt(this,d),y.d)}}
A.FW.prototype={
gFc(){var x=this.r-this.w
return x<0?0:x}}
A.r4.prototype={
gbwx(){return this.e==="Pago"},
gpT(d){var x=this.z
return x>0?x:this.f}}
A.lQ.prototype={
gaB5(){var x=this.d
return new B.a7(x,new A.btL(),B.a8(x).i("a7<1>")).cN(0,0,new A.btM())},
gaxO(){return C.e.cN(this.c,0,new A.btF())},
gaB6(){var x=this.d
return new B.a7(x,new A.btJ(),B.a8(x).i("a7<1>")).cN(0,0,new A.btK())},
gaxP(){return C.e.cN(this.c,0,new A.btE())},
gbzB(){var x=this.d
return new B.a7(x,new A.btH(),B.a8(x).i("a7<1>")).cN(0,0,new A.btI())},
gay3(){return C.e.cN(this.e,0,new A.btG())}}
A.DO.prototype={
P(){return new A.aGM()},
lV(d){return this.e.$0()}}
A.aGM.prototype={
zo(d,e){return this.bgi(d,e)},
bgi(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zo=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bXE(r,d))
u=4
q=null
x=7
return B.d(A.dso(new B.W(r.a.lV(0),B.d9("files","")),y.e,y.z),$async$zo)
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
if(n!=null)n.O(y.q).f.a4(D.bZA)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bXF(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zo,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.lv(22),t=x.a.c,s=x.d
return B.y(w,B.x(B.a([new A.Zf(I.OC,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bXJ(x,v),w),G.Ct,new A.Zf(C.vt,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bXK(x,v),w),G.Ct,new A.Zf(C.qh,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bXL(x,v),w)],y.p),C.G,C.h,C.l),C.r,w,w,u,w,w,w,C.i7,w,w,w)}}
A.Zf.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.y(C.H,B.aZ(u.c,$.ay,t,t,20),C.r,t,t,new B.R(C.am,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.a1(B.x(B.a([B.i(u.d,t,t,t,t,C.by,t,t),B.i(u.e,t,t,t,t,C.hq,t,t)],x),C.G,C.h,C.l),1)
v=$.ay
return B.fp(!1,s,!0,new B.Q(C.lE,B.K(B.a([p,C.ai,w,r?B.aG(B.Rw(t,v,t,t,t,t,t,2,t,t),20,20):B.aZ(C.vl,v,t,t,20)],x),C.u,C.h,C.l,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["B(r4)","T(T,r4)","D<~>(lQ)","T(T,FW)","T(T,My)","r4()"])
A.b8k.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dB(0,new B.W(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jE(new A.a5U(new B.W(x,w),t,d,v.d.i("@<0>").b8(v.e).i("a5U<+(1?,2?),+(hg?,hg?)>")))}},
$S:12}
A.bZs.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bn(1)")}}
A.bZt.prototype={
$2(d,e){this.a.c=new B.hg(d,e)
this.b.$1(1)},
$S:24}
A.bZr.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:12}
A.cF4.prototype={
$1(d){return C.k.aD(d,1)===0?C.k.a7(d,0):C.k.a7(d,1)},
$S:161}
A.btL.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.btM.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.btF.prototype={
$2(d,e){return d+e.gFc()},
$S:z+3}
A.btJ.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.btK.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.lr(x,w>0?w:x))},
$S:z+1}
A.btE.prototype={
$2(d,e){var x=e.gFc()
return d+(x+F.lr(x,e.r))},
$S:z+3}
A.btH.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.btI.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.lr(x,w>0?w:x)},
$S:z+1}
A.btG.prototype={
$2(d,e){return d+e.c},
$S:z+4}
A.cDT.prototype={
$1(d){return d.length!==0},
$S:7}
A.cDc.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.cDM(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.h(x,"business_name")
x=J.cu(x==null?"Parceiro":x)}return x},
$S:488}
A.cDd.prototype={
$1(d){var x=d==null?null:J.h(d,"proposals")
y.Y.a(x)
x=x==null?null:J.h(x,"title")
return J.cu(x==null?"":x)},
$S:488}
A.cDb.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.h(m,"events"),j=y.Y,i=A.cDM(j.a(k))
k=j.a(l?p:J.h(m,"partner_profiles"))
k=k==null?p:J.h(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cu(k)
k=l?p:J.h(m,"booking_number")
k=H.cHi(k,x,l?p:J.h(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bGh.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bGs.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.cZZ(n.h(o,"amount"))
s=A.dcU(n.h(o,"paid_at"))
r=A.dcU(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cu(o==null?"":o)
n=q.e.$1(m)
return new A.r4(k,w,j,v,u,t,s,r,o,n,A.cZZ(l?p:J.h(m,"total_amount")))},
$S:z+5}
A.bXE.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bXF.prototype={
$0(){return this.a.d=null},
$S:0}
A.bXJ.prototype={
$0(){return this.a.zo("pdf",new A.bXI(this.b))},
$S:0}
A.bXI.prototype={
$1(d){return this.aEh(d)},
aEh(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ch("files")
B.ch("files")
x=3
return B.d(E.cOs(d,u.a),$async$$1)
case 3:t=f
B.ch("files")
s=E.d_U(d,"pdf")
B.ch("files")
v=B.a_a(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bXK.prototype={
$0(){return this.a.zo("xlsx",new A.bXH(this.b))},
$S:0}
A.bXH.prototype={
$1(d){return this.aEg(d)},
aEg(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ch("files")
B.ch("files")
t=E.dNL(d,u.a)
B.ch("files")
s=E.d_U(d,"xlsx")
B.ch("files")
v=B.a_a(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bXL.prototype={
$0(){return this.a.zo("rec",new A.bXG(this.b))},
$S:0}
A.bXG.prototype={
$1(d){return this.aEf(d)},
aEf(d){var x=0,w=B.n(y.H),v=this,u,t
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ch("files")
B.ch("files")
x=2
return B.d(E.cOe(d,v.a),$async$$1)
case 2:u=f
B.ch("files")
t=E.d_U(new A.lQ("Comprovativos",d.b,d.c,d.d,D.VY,D.VZ,null),"pdf")
B.ch("files")
x=3
return B.d(B.a_a(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bx,[A.b8k,A.bZs,A.bZr,A.cF4,A.btL,A.btJ,A.btH,A.cDT,A.cDc,A.cDd,A.bXI,A.bXH,A.bXG])
w(A.a5U,B.fa)
x(B.M,[A.OL,A.FW,A.r4,A.lQ])
x(B.cJ,[A.bZt,A.btM,A.btF,A.btK,A.btE,A.btI,A.btG])
x(B.bS,[A.cDb,A.bXE,A.bXF,A.bXJ,A.bXK,A.bXL])
w(A.DO,B.I)
w(A.aGM,B.a2)
w(A.Zf,B.G)})()
B.bF(b.typeUniverse,JSON.parse('{"a5U":{"fa":[]},"DO":{"I":[],"e":[],"f":[]},"aGM":{"a2":["DO"]},"Zf":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{w:x("c8<c,c>"),b:x("r<FW>"),P:x("r<r4>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OL<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bn"),e:x("lQ"),N:x("c"),U:x("a7<c>"),q:x("df"),i:x("T"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.VZ=x([],B.C("r<a80>"))
D.VY=x([],B.C("r<My>"))
D.bIn={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bFM=new B.c8(D.bIn,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bHY={deposit:0,final_payment:1,guest_share:2}
D.bGh=new B.c8(D.bHY,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bId={paid:0,pending:1,failed:2,refunded:3}
D.bGs=new B.c8(D.bId,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c89=new B.F("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.bZA=new B.bJ(D.c89,null,null,null,null,null,null,null,null,null,null,null,null,C.S,!1,null,null,null,C.x,null)})()};
(a=>{a["PsQcwVhkR+fwiXNwtcZHFPrsq4g="]=a.current})($__dart_deferred_initializers__);