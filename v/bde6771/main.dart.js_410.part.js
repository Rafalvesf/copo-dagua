((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dtP(d,e,f){var x=e.i("@<0>").b8(f),w=new B.aR($.aW,x.i("aR<+(1,2)>")),v=new A.OX(d.a,e.i("OX<0>")),u=new A.OX(d.b,f.i("OX<0>"))
A.dDq(B.a([v,u],y.a),new A.b92(new B.Q5(w,x.i("Q5<+(1,2)>")),v,u,e,f))
return w},
dDq(d,e){var x={},w=x.a=x.b=0,v=new A.c_j(x,d,e)
for(;w<2;++w)d[w].bmp(v)},
b92:function b92(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6k:function a6k(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OX:function OX(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
c_k:function c_k(d,e){this.a=d
this.b=e},
c_l:function c_l(d,e){this.a=d
this.b=e},
c_j:function c_j(d,e,f){this.a=d
this.b=e
this.c=f},
als(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$als=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.alV(),$async$als)
case 6:t=e
$.cKe=B.ds(J.i(t,"platform_commission_percentage"))
$.d0R=B.b7b(J.i(t,"organizer_fee_tiers"),$.cKe)
s=J.i(t,"partner_fee_tiers")
r=new A.cGk()
if(y.j.b(s)&&J.dP(s)){q=B.a([],y.s)
for(n=J.bf(s,y.f),m=B.u(n),n=new B.af(n,n.gA(n),m.i("af<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.ds(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.ds(J.i(p,"pct"))))+"% at\xe9 "+B.aK(B.ds(J.i(p,"up_to")),!1)
J.bh(q,l)}$.cKf=J.lD(q,", ")}else{k=B.aD(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cKf=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$als,w)},
d0j(d){var x
if(typeof d=="number")x=d
else{x=B.f4(B.p(d))
if(x==null)x=0}return x},
deh(d){var x
if(d==null)x=null
else{x=B.cR(B.p(d))
x=x==null?null:x.dd()}return x},
cF2(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cy(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cy(x==null?"":x))],y.s),new A.cF9(),y.U).a2(0," & ")
return x.length===0?"Cliente":x},
d_K(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.F(g,y.c)
for(x=J.c5(a0),w=x.gW(a0);w.q();){v=w.gD(w)
f.j(0,B.Y(J.i(v,"id")),v)}u=new A.cEt(a2)
t=new A.cEu()
w=B.a([],y.P)
for(v=J.c5(a1),s=v.gW(a1);s.q();)w.push(new A.cEs(f,s.gD(s),a2,d,t).$0())
r=B.F(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gD(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.Y(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.f4(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gW(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a6(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=H.cIz(p,J.cy(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cR(B.p(m))
m=m==null?h:m.dd()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cy(l==null?"":l)
k=D.bGN.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.f4(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.G1(o,p,n,m,l,k,j,v==null?0:v))}return new A.lV(e,d,g,w,D.Wg,D.Wh,h)},
cGk:function cGk(){},
G1:function G1(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
r7:function r7(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
lV:function lV(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
buC:function buC(){},
buD:function buD(){},
buw:function buw(){},
buA:function buA(){},
buB:function buB(){},
buv:function buv(){},
buy:function buy(){},
buz:function buz(){},
bux:function bux(){},
cF9:function cF9(){},
cEt:function cEt(d){this.a=d},
cEu:function cEu(){},
cEs:function cEs(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
DW:function DW(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHi:function aHi(){this.c=this.a=this.d=null},
bYw:function bYw(d,e){this.a=d
this.b=e},
bYx:function bYx(d){this.a=d},
bYB:function bYB(d,e){this.a=d
this.b=e},
bYA:function bYA(d){this.a=d},
bYC:function bYC(d,e){this.a=d
this.b=e},
bYz:function bYz(d){this.a=d},
bYD:function bYD(d,e){this.a=d
this.b=e},
bYy:function bYy(d){this.a=d},
ZE:function ZE(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i}},D,I
J=c[1]
B=c[0]
C=c[2]
G=c[298]
H=c[149]
E=c[69]
F=c[150]
A=a.updateHolder(c[132],A)
D=c[443]
I=c[434]
A.a6k.prototype={
k(d){var x,w,v="ParallelWaitError",u=this.c
if(u==null){u=this.d
x=u<=1
if(x)return v
return"ParallelWaitError("+u+" errors)"}x=this.d
w=x>1
if(w)x="("+x+" errors)"
else x=""
return v+x+": "+B.p(u.a)},
gn0(){var x=this.c
x=x==null?null:x.b
return x==null?B.fe.prototype.gn0.call(this):x}}
A.OX.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bmp(d){this.a.cI(new A.c_k(this,d),new A.c_l(this,d),y.d)}}
A.G1.prototype={
gFe(){var x=this.r-this.w
return x<0?0:x}}
A.r7.prototype={
gbwV(){return this.e==="Pago"},
gpZ(d){var x=this.z
return x>0?x:this.f}}
A.lV.prototype={
gaBo(){var x=this.d
return new B.a7(x,new A.buC(),B.a8(x).i("a7<1>")).cP(0,0,new A.buD())},
gay5(){return C.e.cP(this.c,0,new A.buw())},
gaBp(){var x=this.d
return new B.a7(x,new A.buA(),B.a8(x).i("a7<1>")).cP(0,0,new A.buB())},
gay6(){return C.e.cP(this.c,0,new A.buv())},
gbA_(){var x=this.d
return new B.a7(x,new A.buy(),B.a8(x).i("a7<1>")).cP(0,0,new A.buz())},
gayl(){return C.e.cP(this.e,0,new A.bux())}}
A.DW.prototype={
P(){return new A.aHi()},
m_(d){return this.e.$0()}}
A.aHi.prototype={
zr(d,e){return this.bgC(d,e)},
bgC(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zr=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bYw(r,d))
u=4
q=null
x=7
return B.d(A.dtP(new B.W(r.a.m_(0),B.db("files","")),y.e,y.z),$async$zr)
case 7:p=g
q=p.a
x=8
return B.d(e.$1(q),$async$zr)
case 8:s.push(6)
x=5
break
case 4:u=3
m=t.pop()
n=r.c
if(n!=null)n.O(y.q).f.a3(D.c_y)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bYx(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zr,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.lz(22),t=x.a.c,s=x.d
return B.y(w,B.x(B.a([new A.ZE(I.OT,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bYB(x,v),w),G.CA,new A.ZE(C.vw,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bYC(x,v),w),G.CA,new A.ZE(C.qn,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bYD(x,v),w)],y.p),C.G,C.h,C.k),C.r,w,w,u,w,w,w,C.ib,w,w,w)}}
A.ZE.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.y(C.H,B.aY(u.c,$.ay,t,t,20),C.r,t,t,new B.R(C.an,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.a2(B.x(B.a([B.h(u.d,t,t,t,t,C.bC,t,t),B.h(u.e,t,t,t,t,C.hu,t,t)],x),C.G,C.h,C.k),1)
v=$.ay
return B.f9(!1,s,!0,new B.Q(C.nC,B.K(B.a([p,C.ah,w,r?B.aF(B.RG(t,v,t,t,t,t,t,2,t,t),20,20):B.aY(C.vp,v,t,t,20)],x),C.u,C.h,C.k,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["B(r7)","T(T,r7)","D<~>(lV)","T(T,G1)","T(T,MJ)","r7()"])
A.b92.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dG(0,new B.W(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jG(new A.a6k(new B.W(x,w),t,d,v.d.i("@<0>").b8(v.e).i("a6k<+(1?,2?),+(hg?,hg?)>")))}},
$S:13}
A.c_k.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bn(1)")}}
A.c_l.prototype={
$2(d,e){this.a.c=new B.hg(d,e)
this.b.$1(1)},
$S:24}
A.c_j.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:13}
A.cGk.prototype={
$1(d){return C.l.aD(d,1)===0?C.l.a9(d,0):C.l.a9(d,1)},
$S:185}
A.buC.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buD.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.buw.prototype={
$2(d,e){return d+e.gFe()},
$S:z+3}
A.buA.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buB.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.lv(x,w>0?w:x))},
$S:z+1}
A.buv.prototype={
$2(d,e){var x=e.gFe()
return d+(x+F.lv(x,e.r))},
$S:z+3}
A.buy.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buz.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.lv(x,w>0?w:x)},
$S:z+1}
A.bux.prototype={
$2(d,e){return d+e.c},
$S:z+4}
A.cF9.prototype={
$1(d){return d.length!==0},
$S:7}
A.cEt.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.cF2(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cy(x==null?"Parceiro":x)}return x},
$S:477}
A.cEu.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cy(x==null?"":x)},
$S:477}
A.cEs.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.cF2(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cy(k)
k=l?p:J.i(m,"booking_number")
k=H.cIz(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bHj.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bHu.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.d0j(n.h(o,"amount"))
s=A.deh(n.h(o,"paid_at"))
r=A.deh(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cy(o==null?"":o)
n=q.e.$1(m)
return new A.r7(k,w,j,v,u,t,s,r,o,n,A.d0j(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bYw.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bYx.prototype={
$0(){return this.a.d=null},
$S:0}
A.bYB.prototype={
$0(){return this.a.zr("pdf",new A.bYA(this.b))},
$S:0}
A.bYA.prototype={
$1(d){return this.aEB(d)},
aEB(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cj("files")
B.cj("files")
x=3
return B.d(E.cPJ(d,u.a),$async$$1)
case 3:t=f
B.cj("files")
s=E.d1d(d,"pdf")
B.cj("files")
v=B.a_A(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYC.prototype={
$0(){return this.a.zr("xlsx",new A.bYz(this.b))},
$S:0}
A.bYz.prototype={
$1(d){return this.aEA(d)},
aEA(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cj("files")
B.cj("files")
t=E.dP8(d,u.a)
B.cj("files")
s=E.d1d(d,"xlsx")
B.cj("files")
v=B.a_A(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYD.prototype={
$0(){return this.a.zr("rec",new A.bYy(this.b))},
$S:0}
A.bYy.prototype={
$1(d){return this.aEz(d)},
aEz(d){var x=0,w=B.n(y.H),v=this,u,t
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cj("files")
B.cj("files")
x=2
return B.d(E.cPv(d,v.a),$async$$1)
case 2:u=f
B.cj("files")
t=E.d1d(new A.lV("Comprovativos",d.b,d.c,d.d,D.Wg,D.Wh,null),"pdf")
B.cj("files")
x=3
return B.d(B.a_A(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.by,[A.b92,A.c_k,A.c_j,A.cGk,A.buC,A.buA,A.buy,A.cF9,A.cEt,A.cEu,A.bYA,A.bYz,A.bYy])
w(A.a6k,B.fe)
x(B.N,[A.OX,A.G1,A.r7,A.lV])
x(B.cJ,[A.c_l,A.buD,A.buw,A.buB,A.buv,A.buz,A.bux])
x(B.bR,[A.cEs,A.bYw,A.bYx,A.bYB,A.bYC,A.bYD])
w(A.DW,B.H)
w(A.aHi,B.a_)
w(A.ZE,B.G)})()
B.bE(b.typeUniverse,JSON.parse('{"a6k":{"fe":[]},"DW":{"H":[],"e":[],"f":[]},"aHi":{"a_":["DW"]},"ZE":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{w:x("ca<c,c>"),b:x("r<G1>"),P:x("r<r7>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OX<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bn"),e:x("lV"),N:x("c"),U:x("a7<c>"),q:x("dk"),i:x("T"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Wh=x([],B.C("r<a8o>"))
D.Wg=x([],B.C("r<MJ>"))
D.bJp={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bGN=new B.ca(D.bJp,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bJ_={deposit:0,final_payment:1,guest_share:2}
D.bHj=new B.ca(D.bJ_,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bJf={paid:0,pending:1,failed:2,refunded:3}
D.bHu=new B.ca(D.bJf,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c9a=new B.E("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c_y=new B.bJ(D.c9a,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)})()};
(a=>{a["bxy4gsy3zs5fFAa/i0zuGL+PTt4="]=a.current})($__dart_deferred_initializers__);