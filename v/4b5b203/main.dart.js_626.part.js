((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,G,H,I,K,C={NP:function NP(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.ay=o
_.ch=p
_.CW=q},d89:function d89(){},
dBq(d){return B.f.aJ(B.k.k(A.f7(d)),2,"0")+":"+B.f.aJ(B.k.k(A.f3(d)),2,"0")},
dEV(d,e){var x=B.c_[A.d8(d)-1],w=B.aJ[A.aj(d)-1],v=e?" "+A.aB(d):""
return x+" "+A.au(d)+" "+w+v},
dWd(d){return new C.Ov(d,null)},
Ov:function Ov(d,e){this.e=d
this.a=e},
bAm:function bAm(d,e,f){this.a=d
this.b=e
this.c=f},
bAl:function bAl(d){this.a=d},
aUn:function aUn(d,e){this.c=d
this.a=e},
cLe:function cLe(){},
aiC:function aiC(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D
J=c[1]
A=c[0]
B=c[2]
E=c[409]
F=c[331]
G=c[238]
H=c[149]
I=c[450]
K=c[77]
C=a.updateHolder(c[64],C)
D=c[449]
C.NP.prototype={
gkB(d){var x=this.d
if(x==null)x=0
return this.c+x},
gaFX(){switch(this.b){case"deposit":var x="Sinal"
break
case"final_payment":x="O resto"
break
case"guest_share":x="A tua parte"
break
default:x="Pagamento"
break}return x}}
C.Ov.prototype={
b8(d,e){var x=null,w=e.E($.dLO().$1(this.e),y.l),v=w.gu(w),u=y.u,t=A.a([B.dx],u),s=v==null,r=!s
if(r)t.push(new C.aUn(v,x))
t.push(A.qr("Comprovativo","O que pagaste na \xc0 Nossa!."))
if(w.gib()!=null&&s)t.push(D.bQ1)
else if(s)t.push(D.bPq)
else B.e.n(t,this.aZB(0,d,v))
u=A.a([A.jK(B.dr,120,t,x,!0,!1)],u)
if(r)u.push(new A.v9(A.wS("Descarregar PDF",new C.bAm(this,d,v),!1),x,x))
return A.cx(x,B.cJ,A.bf(B.aj,u,B.x,B.ao,x),!0,x)},
aZB(d,e,f){var x,w,v,u,t=this,s=null,r=f.e,q=f.c,p=y.u
p=A.a([D.aKe,t.a7t(f.gaFX(),A.at(q,!0)),new A.I(B.fb,A.z(A.a([D.cjp,B.c5,A.f(A.at(q,!0),s,s,s,s,s,B.Q,s,s)],p),B.r,s,B.h,B.i,0,s),s),A.v(s,A.z(A.a([D.cfn,B.c5,A.f(A.at(f.gkB(0),!0),s,s,s,s,s,B.c0,s,s)],p),B.fU,s,B.h,B.i,0,B.aZ),B.m,s,s,D.ajl,s,s,B.iS,B.fb,s,s,s)],p)
x=f.d
w=x==null
if((w?0:x)>0){x.toString
p.push(new A.I(B.hL,new A.cX(B.e7,s,s,A.f("Inclui "+A.at(x,!0)+" de taxa de servi\xe7o",s,s,s,s,s,B.cR,s,s),s),s))}v=f.r
if(v>0)p.push(new A.I(B.hL,new A.cX(B.e7,s,s,A.f("Devolvido: "+A.at(v,!0),s,s,s,s,s,B.cR,s,s),s),s))
p.push(D.aKt)
if(r!=null)p.push(t.a7t("Quando",C.dEV(r,!0)+", "+C.dBq(r)))
p.push(t.a7t("Refer\xeancia",f.w))
v=f.x
u=v==null
p.push(t.asv("NIF na fatura",u?"Sem NIF":H.dn1(v),!0))
p.push(D.aKF)
v=f.z
if(v.length===0)v="O restaurante"
u=u?"":" com o teu NIF"
p.push(new C.aiC("Fatura da refei\xe7\xe3o",v+" passa-a"+u+".",A.at(q,!0),s,s))
if((w?0:x)>0){q=f.ay==="issued"
if(q){w=f.ch
w="Da \xc0 Nossa!"+(w==null?"":", "+w)}else w="Da \xc0 Nossa!, chega por email quando sair."
x.toString
x=A.at(x,!0)
p.push(new C.aiC("Fatura da taxa de servi\xe7o",w,x,q&&f.CW!=null?new C.bAl(f):s,s))}p.push(A.v(s,D.asb,B.m,s,s,new A.L(B.NT,s,s,A.W(6),s,s,B.y),s,s,B.iS,B.dK,s,s,s))
return p},
asv(d,e,f){var x=null,w=f?x:B.dp
return A.v(x,A.z(A.a([A.f(d,x,x,x,x,x,E.j6,x,x),B.a0,A.T(A.f(e,x,x,x,x,x,D.c9Q,B.cQ,x),1)],y.u),B.r,x,B.h,B.i,0,x),B.m,x,B.o3,new A.L(x,x,w,x,x,x,B.y),x,x,x,x,x,x,x)},
a7t(d,e){return this.asv(d,e,!1)},
Et(d,e){return this.b41(d,e)},
b41(d,e){var x=0,w=A.n(y.q),v=1,u=[],t,s,r,q
var $async$Et=A.j(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:r=d.S(y.v).f
v=3
x=6
return A.d(A.d3("xfiles",""),$async$Et)
case 6:A.bX("xfiles")
x=7
return A.d(K.d84(e),$async$Et)
case 7:t=g
A.bX("xfiles")
A.bX("xfiles")
x=8
return A.d(A.Ej(t,"comprovativo-"+e.w+".pdf","application/pdf"),$async$Et)
case 8:v=1
x=5
break
case 3:v=2
q=u.pop()
r.a2(D.c51)
x=5
break
case 2:x=1
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Et,w)}}
C.aUn.prototype={
t(d){var x=null,w=this.c,v=w.e,u=A.W(6),t=w.Q
u=A.eV(u,A.v(x,t==null?x:A.kX(t,x,new C.cLe(),!1,B.b6,x,!1,x,x,x),B.m,B.ab,x,x,x,52,x,x,x,x,52))
t=y.u
w=A.a([A.f(w.z,x,1,B.M,x,x,B.Q,x,x)],t)
if(v!=null)w.push(A.f(C.dEV(v,!1)+" "+C.dBq(v),x,x,x,x,x,B.cR,x,x))
return new A.I(B.hL,A.z(A.a([u,B.a0,A.T(A.w(w,B.A,x,B.h,B.i),1)],t),B.r,x,B.h,B.i,0,x),x)}}
C.aiC.prototype={
t(d){var x,w=this,v=null,u=w.c,t=y.u,s=A.a([A.T(A.w(A.a([A.f(u,v,v,v,v,v,B.Q,v,v),B.an,A.f(w.d,v,v,v,v,v,B.cR,v,v)],t),B.A,v,B.h,B.i),1),B.a7,A.f(w.e,v,v,v,v,v,B.bp,v,v)],t),r=w.f,q=r==null
if(!q)B.e.n(s,A.a([B.af,D.aHn],t))
x=A.v(v,A.z(s,B.r,v,B.h,B.i,0,v),B.m,v,B.o2,B.d5,v,v,v,B.eG,v,v,v)
return q?x:A.ar(x,r,"Descarregar "+u)}}
var z=a.updateTypes(["E<NP?>(al,c)"])
C.d89.prototype={
$2(d,e){return this.aN6(d,e)},
aN6(d,a0){var x=0,w=A.n(y.a),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$2=A.j(function(a1,a2){if(a1===1)return A.k(a2,w)
for(;;)switch(x){case 0:e=$.O().b
e===$&&A.b()
u=y.w
t=y.b
x=3
return A.d(e.aD("my_payment_receipt",A.U(["p_payment_id",a0],u,t),t),$async$$2)
case 3:s=a2
if(!y.B.b(s)){v=null
x=1
break}e=A.ea(s,u,t)
r=y.m.a(e.h(0,"fee_invoice"))
q=A.y(e.h(0,"invoice_nif_choice"))
if(q==="none")p=null
else{u=A.y(e.h(0,"invoice_nif"))
if(u==null){u=q==null?A.y(e.h(0,"account_nif")):null
p=u}else p=u}A.a1(e.h(0,"id"))
u=e.h(0,"type")
u=A.o(u==null?"":u)
t=A.aA(e.h(0,"amount"))
if(t==null)t=null
if(t==null)t=0
o=A.aA(e.h(0,"service_fee"))
if(o==null)o=null
n=e.h(0,"paid_at")
n=A.cq(A.o(n==null?"":n))
n=n==null?null:n.c6()
m=e.h(0,"status")
A.o(m==null?"":m)
m=A.aA(e.h(0,"refunded_amount"))
if(m==null)m=null
if(m==null)m=0
l=e.h(0,"reference")
l=A.o(l==null?"":l)
k=e.h(0,"payer_name")
k=A.o(k==null?"":k)
j=e.h(0,"partner_name")
j=A.o(j==null?"":j)
i=A.y(e.h(0,"partner_logo"))
i=(i==null?null:B.f.C(i).length===0)===!0?null:A.y(e.h(0,"partner_logo"))
h=e.h(0,"partner_address")
h=A.o(h==null?"":h)
g=e.h(0,"event_date")
A.cq(A.o(g==null?"":g))
e=A.aA(e.h(0,"people"))
if(e!=null)B.j.H(e)
e=r==null
g=A.y(e?null:J.i(r,"status"))
f=A.y(e?null:J.i(r,"number"))
v=new C.NP(u,t,o,n,m,l,p,k,j,i,h,g,f,A.y(e?null:J.i(r,"url")))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
C.bAm.prototype={
$0(){return this.a.Et(this.b,this.c)},
$S:0}
C.bAl.prototype={
$0(){var x=this.a.CW
x.toString
return A.mJ(A.dg(x,0,null),B.hi,null)},
$S:0}
C.cLe.prototype={
$3(d,e,f){return B.kL},
$S:108};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.NP,A.P)
x(C.d89,A.ck)
x(C.Ov,A.ey)
w(A.bO,[C.bAm,C.bAl])
w(A.F,[C.aUn,C.aiC])
x(C.cLe,A.bt)})()
A.bu(b.typeUniverse,JSON.parse('{"Ov":{"K":[],"e":[],"h":[]},"aUn":{"F":[],"e":[],"h":[]},"aiC":{"F":[],"e":[],"h":[]}}'))
var y={l:A.B("as<NP?>"),u:A.B("p<e>"),B:A.B("a2<@,@>"),w:A.B("c"),v:A.B("di"),b:A.B("@"),m:A.B("a2<@,@>?"),a:A.B("NP?"),q:A.B("~")};(function constants(){var x=a.makeConstList
D.aiD=new A.dA(B.My,B.aa,B.aa,B.aa)
D.ajl=new A.L(null,null,D.aiD,null,null,null,B.y)
D.c96=new A.Q(!0,B.Dx,null,null,null,null,14,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cmP=new A.A("N\xe3o \xe9 uma fatura",null,D.c96,null,null,null,null,null,null,null)
D.c8Q=new A.Q(!0,B.Dx,null,null,null,null,13,B.bm,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ckr=new A.A("Serve para saberes o que pagaste. As faturas est\xe3o aqui em cima.",null,D.c8Q,null,null,null,null,null,null,null)
D.bBr=x([D.cmP,B.an,D.ckr],y.u)
D.asb=new A.fl(B.aw,B.h,B.i,B.A,null,B.bX,null,0,D.bBr,null)
D.aHn=new A.b0(B.rP,22,B.z,null,null,null)
D.aKe=new A.fd("O que pagaste",24,null,!0,null)
D.aKt=new A.fd("Pagamento",24,null,!0,null)
D.aKF=new A.fd("Faturas",24,null,!0,null)
D.coV=new A.A("N\xe3o deu para abrir este comprovativo. Tenta outra vez.",null,B.cR,null,null,null,null,null,null,null)
D.bPq=new A.I(F.ry,D.coV,null)
D.bQ1=new A.I(G.kk,I.Nw,null)
D.clY=new A.A("N\xe3o foi poss\xedvel criar o PDF. Tenta outra vez.",null,null,null,null,null,null,null,null,null)
D.c51=new A.bM(D.clY,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.x,null)
D.c9Q=new A.Q(!0,B.z,null,null,null,null,14,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.cr,null,null)
D.cfn=new A.A("PAGASTE",null,B.aA,null,null,null,null,null,null,null)
D.cjp=new A.A("Total da refei\xe7\xe3o",null,B.cR,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eqM","dLO",()=>B.bi.eq(0,new C.d89(),y.a,y.w))})()};
(a=>{a["6vJ/h2VMzyI3WEfaGk8ZqsEfuKk="]=a.current})($__dart_deferred_initializers__);