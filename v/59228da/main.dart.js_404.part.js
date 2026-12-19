((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dtn(d,e,f){var x=e.i("@<0>").b7(f),w=new B.aR($.aW,x.i("aR<+(1,2)>")),v=new A.OV(d.a,e.i("OV<0>")),u=new A.OV(d.b,f.i("OV<0>"))
A.dCZ(B.a([v,u],y.a),new A.b8X(new B.Q3(w,x.i("Q3<+(1,2)>")),v,u,e,f))
return w},
dCZ(d,e){var x={},w=x.a=x.b=0,v=new A.c_e(x,d,e)
for(;w<2;++w)d[w].bmn(v)},
b8X:function b8X(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6i:function a6i(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OV:function OV(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
c_f:function c_f(d,e){this.a=d
this.b=e},
c_g:function c_g(d,e){this.a=d
this.b=e},
c_e:function c_e(d,e,f){this.a=d
this.b=e
this.c=f},
alp(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$alp=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.alS(),$async$alp)
case 6:t=e
$.cJS=B.ds(J.i(t,"platform_commission_percentage"))
$.d0q=B.b75(J.i(t,"organizer_fee_tiers"),$.cJS)
s=J.i(t,"partner_fee_tiers")
r=new A.cFZ()
if(y.j.b(s)&&J.dO(s)){q=B.a([],y.s)
for(n=J.bf(s,y.f),m=B.u(n),n=new B.af(n,n.gA(n),m.i("af<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.ds(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.ds(J.i(p,"pct"))))+"% at\xe9 "+B.aL(B.ds(J.i(p,"up_to")),!1)
J.bk(q,l)}$.cJT=J.m2(q,", ")}else{k=B.aE(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cJT=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$alp,w)},
d_T(d){var x
if(typeof d=="number")x=d
else{x=B.f3(B.p(d))
if(x==null)x=0}return x},
ddS(d){var x
if(d==null)x=null
else{x=B.cU(B.p(d))
x=x==null?null:x.dH()}return x},
cEH(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cy(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cy(x==null?"":x))],y.s),new A.cEO(),y.U).a2(0," & ")
return x.length===0?"Cliente":x},
d_l(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.F(g,y.c)
for(x=J.c9(a0),w=x.gW(a0);w.q();){v=w.gD(w)
f.j(0,B.Y(J.i(v,"id")),v)}u=new A.cE7(a2)
t=new A.cE8()
w=B.a([],y.P)
for(v=J.c9(a1),s=v.gW(a1);s.q();)w.push(new A.cE6(f,s.gD(s),a2,d,t).$0())
r=B.F(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gD(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.Y(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.f3(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gW(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a6(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=H.cIc(p,J.cy(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cU(B.p(m))
m=m==null?h:m.dH()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cy(l==null?"":l)
k=D.bGv.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.f3(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.G_(o,p,n,m,l,k,j,v==null?0:v))}return new A.lU(e,d,g,w,D.Wd,D.We,h)},
cFZ:function cFZ(){},
G_:function G_(d,e,f,g,h,i,j,k){var _=this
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
lU:function lU(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
buv:function buv(){},
buw:function buw(){},
bup:function bup(){},
but:function but(){},
buu:function buu(){},
buo:function buo(){},
bur:function bur(){},
bus:function bus(){},
buq:function buq(){},
cEO:function cEO(){},
cE7:function cE7(d){this.a=d},
cE8:function cE8(){},
cE6:function cE6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
DU:function DU(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHe:function aHe(){this.c=this.a=this.d=null},
bYr:function bYr(d,e){this.a=d
this.b=e},
bYs:function bYs(d){this.a=d},
bYw:function bYw(d,e){this.a=d
this.b=e},
bYv:function bYv(d){this.a=d},
bYx:function bYx(d,e){this.a=d
this.b=e},
bYu:function bYu(d){this.a=d},
bYy:function bYy(d,e){this.a=d
this.b=e},
bYt:function bYt(d){this.a=d},
ZD:function ZD(d,e,f,g,h,i){var _=this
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
D=c[442]
I=c[433]
A.a6i.prototype={
k(d){var x,w,v="ParallelWaitError",u=this.c
if(u==null){u=this.d
x=u<=1
if(x)return v
return"ParallelWaitError("+u+" errors)"}x=this.d
w=x>1
if(w)x="("+x+" errors)"
else x=""
return v+x+": "+B.p(u.a)},
gn_(){var x=this.c
x=x==null?null:x.b
return x==null?B.ff.prototype.gn_.call(this):x}}
A.OV.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bmn(d){this.a.cH(new A.c_f(this,d),new A.c_g(this,d),y.d)}}
A.G_.prototype={
gFf(){var x=this.r-this.w
return x<0?0:x}}
A.r7.prototype={
gbwR(){return this.e==="Pago"},
gpZ(d){var x=this.z
return x>0?x:this.f}}
A.lU.prototype={
gaBo(){var x=this.d
return new B.a7(x,new A.buv(),B.a8(x).i("a7<1>")).cR(0,0,new A.buw())},
gay4(){return C.e.cR(this.c,0,new A.bup())},
gaBp(){var x=this.d
return new B.a7(x,new A.but(),B.a8(x).i("a7<1>")).cR(0,0,new A.buu())},
gay5(){return C.e.cR(this.c,0,new A.buo())},
gbzW(){var x=this.d
return new B.a7(x,new A.bur(),B.a8(x).i("a7<1>")).cR(0,0,new A.bus())},
gayk(){return C.e.cR(this.e,0,new A.buq())}}
A.DU.prototype={
P(){return new A.aHe()},
m_(d){return this.e.$0()}}
A.aHe.prototype={
zr(d,e){return this.bgA(d,e)},
bgA(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zr=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bYr(r,d))
u=4
q=null
x=7
return B.d(A.dtn(new B.W(r.a.m_(0),B.db("files","")),y.e,y.z),$async$zr)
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
if(n!=null)n.O(y.q).f.a3(D.c_d)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bYs(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zr,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.lA(22),t=x.a.c,s=x.d
return B.y(w,B.x(B.a([new A.ZD(I.OP,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bYw(x,v),w),G.CA,new A.ZD(C.vw,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bYx(x,v),w),G.CA,new A.ZD(C.qk,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bYy(x,v),w)],y.p),C.G,C.h,C.l),C.r,w,w,u,w,w,w,C.ic,w,w,w)}}
A.ZD.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.y(C.H,B.aY(u.c,$.ay,t,t,20),C.r,t,t,new B.R(C.ao,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.a3(B.x(B.a([B.h(u.d,t,t,t,t,C.bC,t,t),B.h(u.e,t,t,t,t,C.ht,t,t)],x),C.G,C.h,C.l),1)
v=$.ay
return B.f8(!1,s,!0,new B.Q(C.nx,B.L(B.a([p,C.ai,w,r?B.aG(B.RE(t,v,t,t,t,t,t,2,t,t),20,20):B.aY(C.vp,v,t,t,20)],x),C.u,C.h,C.l,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["C(r7)","T(T,r7)","D<~>(lU)","T(T,G_)","T(T,MG)","r7()"])
A.b8X.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dD(0,new B.W(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jG(new A.a6i(new B.W(x,w),t,d,v.d.i("@<0>").b7(v.e).i("a6i<+(1?,2?),+(hh?,hh?)>")))}},
$S:13}
A.c_f.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bn(1)")}}
A.c_g.prototype={
$2(d,e){this.a.c=new B.hh(d,e)
this.b.$1(1)},
$S:24}
A.c_e.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:13}
A.cFZ.prototype={
$1(d){return C.k.aD(d,1)===0?C.k.a9(d,0):C.k.a9(d,1)},
$S:190}
A.buv.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buw.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.bup.prototype={
$2(d,e){return d+e.gFf()},
$S:z+3}
A.but.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buu.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.lw(x,w>0?w:x))},
$S:z+1}
A.buo.prototype={
$2(d,e){var x=e.gFf()
return d+(x+F.lw(x,e.r))},
$S:z+3}
A.bur.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bus.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.lw(x,w>0?w:x)},
$S:z+1}
A.buq.prototype={
$2(d,e){return d+e.c},
$S:z+4}
A.cEO.prototype={
$1(d){return d.length!==0},
$S:7}
A.cE7.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.cEH(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cy(x==null?"Parceiro":x)}return x},
$S:475}
A.cE8.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cy(x==null?"":x)},
$S:475}
A.cE6.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.cEH(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cy(k)
k=l?p:J.i(m,"booking_number")
k=H.cIc(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bH1.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bHc.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.d_T(n.h(o,"amount"))
s=A.ddS(n.h(o,"paid_at"))
r=A.ddS(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cy(o==null?"":o)
n=q.e.$1(m)
return new A.r7(k,w,j,v,u,t,s,r,o,n,A.d_T(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bYr.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bYs.prototype={
$0(){return this.a.d=null},
$S:0}
A.bYw.prototype={
$0(){return this.a.zr("pdf",new A.bYv(this.b))},
$S:0}
A.bYv.prototype={
$1(d){return this.aEA(d)},
aEA(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
x=3
return B.d(E.cPj(d,u.a),$async$$1)
case 3:t=f
B.ck("files")
s=E.d0N(d,"pdf")
B.ck("files")
v=B.a_y(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYx.prototype={
$0(){return this.a.zr("xlsx",new A.bYu(this.b))},
$S:0}
A.bYu.prototype={
$1(d){return this.aEz(d)},
aEz(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
t=E.dOF(d,u.a)
B.ck("files")
s=E.d0N(d,"xlsx")
B.ck("files")
v=B.a_y(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYy.prototype={
$0(){return this.a.zr("rec",new A.bYt(this.b))},
$S:0}
A.bYt.prototype={
$1(d){return this.aEy(d)},
aEy(d){var x=0,w=B.n(y.H),v=this,u,t
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ck("files")
B.ck("files")
x=2
return B.d(E.cP5(d,v.a),$async$$1)
case 2:u=f
B.ck("files")
t=E.d0N(new A.lU("Comprovativos",d.b,d.c,d.d,D.Wd,D.We,null),"pdf")
B.ck("files")
x=3
return B.d(B.a_y(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bx,[A.b8X,A.c_f,A.c_e,A.cFZ,A.buv,A.but,A.bur,A.cEO,A.cE7,A.cE8,A.bYv,A.bYu,A.bYt])
w(A.a6i,B.ff)
x(B.N,[A.OV,A.G_,A.r7,A.lU])
x(B.cJ,[A.c_g,A.buw,A.bup,A.buu,A.buo,A.bus,A.buq])
x(B.bQ,[A.cE6,A.bYr,A.bYs,A.bYw,A.bYx,A.bYy])
w(A.DU,B.H)
w(A.aHe,B.a_)
w(A.ZD,B.G)})()
B.bD(b.typeUniverse,JSON.parse('{"a6i":{"ff":[]},"DU":{"H":[],"e":[],"f":[]},"aHe":{"a_":["DU"]},"ZD":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.B
return{w:x("ca<c,c>"),b:x("r<G_>"),P:x("r<r7>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OV<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bn"),e:x("lU"),N:x("c"),U:x("a7<c>"),q:x("dk"),i:x("T"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.We=x([],B.B("r<a8m>"))
D.Wd=x([],B.B("r<MG>"))
D.bJ7={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bGv=new B.ca(D.bJ7,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bII={deposit:0,final_payment:1,guest_share:2}
D.bH1=new B.ca(D.bII,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bIY={paid:0,pending:1,failed:2,refunded:3}
D.bHc=new B.ca(D.bIY,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c8Q=new B.E("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c_d=new B.bI(D.c8Q,null,null,null,null,null,null,null,null,null,null,null,null,C.S,!1,null,null,null,C.x,null)})()};
(a=>{a["wVJWRET7hb7wIdkylQkYIvPP0i0="]=a.current})($__dart_deferred_initializers__);