((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,G,H,I,K,C={NN:function NN(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.CW=q},d81:function d81(){},
dBj(d){return B.f.aJ(B.k.k(A.f7(d)),2,"0")+":"+B.f.aJ(B.k.k(A.f3(d)),2,"0")},
dEO(d,e){var x=B.c_[A.d7(d)-1],w=B.aJ[A.aj(d)-1],v=e?" "+A.aB(d):""
return x+" "+A.au(d)+" "+w+v},
dW5(d){return new C.Ot(d,null)},
Ot:function Ot(d,e){this.e=d
this.a=e},
bAi:function bAi(d,e,f){this.a=d
this.b=e
this.c=f},
bAh:function bAh(d){this.a=d},
aUi:function aUi(d,e){this.c=d
this.a=e},
cL8:function cL8(){},
aiA:function aiA(d,e,f,g,h){var _=this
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
C.NN.prototype={
gkB(d){var x=this.d
if(x==null)x=0
return this.c+x},
gaFY(){switch(this.b){case"deposit":var x="Sinal"
break
case"final_payment":x="O resto"
break
case"guest_share":x="A tua parte"
break
default:x="Pagamento"
break}return x}}
C.Ot.prototype={
b8(d,e){var x=null,w=e.E($.dLH().$1(this.e),y.l),v=w.gu(w),u=y.u,t=A.a([B.dx],u),s=v==null,r=!s
if(r)t.push(new C.aUi(v,x))
t.push(A.qq("Comprovativo","O que pagaste na \xc0 Nossa!."))
if(w.gib()!=null&&s)t.push(D.bPX)
else if(s)t.push(D.bPl)
else B.e.n(t,this.aZC(0,d,v))
u=A.a([A.jJ(B.dr,120,t,x,!0,!1)],u)
if(r)u.push(new A.v9(A.wS("Descarregar PDF",new C.bAi(this,d,v),!1),x,x))
return A.cx(x,B.cI,A.bi(B.aj,u,B.y,B.ao,x),!0,x)},
aZC(d,e,f){var x,w,v,u,t=this,s=null,r=f.e,q=f.c,p=y.u
p=A.a([D.aK9,t.a7t(f.gaFY(),A.at(q,!0)),new A.I(B.fc,A.z(A.a([D.cjh,B.c5,A.f(A.at(q,!0),s,s,s,s,s,B.Q,s,s)],p),B.r,s,B.h,B.i,0,s),s),A.v(s,A.z(A.a([D.cff,B.c5,A.f(A.at(f.gkB(0),!0),s,s,s,s,s,B.c0,s,s)],p),B.fT,s,B.h,B.i,0,B.aZ),B.m,s,s,D.ajf,s,s,B.iR,B.fc,s,s,s)],p)
x=f.d
w=x==null
if((w?0:x)>0){x.toString
p.push(new A.I(B.hK,new A.cX(B.e8,s,s,A.f("Inclui "+A.at(x,!0)+" de taxa de servi\xe7o",s,s,s,s,s,B.cQ,s,s),s),s))}v=f.r
if(v>0)p.push(new A.I(B.hK,new A.cX(B.e8,s,s,A.f("Devolvido: "+A.at(v,!0),s,s,s,s,s,B.cQ,s,s),s),s))
p.push(D.aKo)
if(r!=null)p.push(t.a7t("Quando",C.dEO(r,!0)+", "+C.dBj(r)))
p.push(t.a7t("Refer\xeancia",f.w))
v=f.x
u=v==null
p.push(t.asw("NIF na fatura",u?"Sem NIF":H.dmU(v),!0))
p.push(D.aKA)
v=f.z
if(v.length===0)v="O restaurante"
u=u?"":" com o teu NIF"
p.push(new C.aiA("Fatura da refei\xe7\xe3o",v+" passa-a"+u+".",A.at(q,!0),s,s))
if((w?0:x)>0){q=f.ay==="issued"
if(q){w=f.ch
w="Da \xc0 Nossa!"+(w==null?"":", "+w)}else w="Da \xc0 Nossa!, chega por email quando sair."
x.toString
x=A.at(x,!0)
p.push(new C.aiA("Fatura da taxa de servi\xe7o",w,x,q&&f.CW!=null?new C.bAh(f):s,s))}p.push(A.v(s,D.as5,B.m,s,s,new A.L(B.NR,s,s,A.W(6),s,s,B.x),s,s,B.iR,B.dK,s,s,s))
return p},
asw(d,e,f){var x=null,w=f?x:B.dp
return A.v(x,A.z(A.a([A.f(d,x,x,x,x,x,E.j5,x,x),B.a3,A.T(A.f(e,x,x,x,x,x,D.c9J,B.cP,x),1)],y.u),B.r,x,B.h,B.i,0,x),B.m,x,B.o2,new A.L(x,x,w,x,x,x,B.x),x,x,x,x,x,x,x)},
a7t(d,e){return this.asw(d,e,!1)},
Et(d,e){return this.b44(d,e)},
b44(d,e){var x=0,w=A.n(y.q),v=1,u=[],t,s,r,q
var $async$Et=A.j(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:r=d.S(y.v).f
v=3
x=6
return A.d(A.d3("xfiles",""),$async$Et)
case 6:A.bX("xfiles")
x=7
return A.d(K.d7X(e),$async$Et)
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
r.a2(D.c4W)
x=5
break
case 2:x=1
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Et,w)}}
C.aUi.prototype={
t(d){var x=null,w=this.c,v=w.e,u=A.W(6),t=w.Q
u=A.eV(u,A.v(x,t==null?x:A.kW(t,x,new C.cL8(),!1,B.b6,x,!1,x,x,x),B.m,B.ab,x,x,x,52,x,x,x,x,52))
t=y.u
w=A.a([A.f(w.z,x,1,B.M,x,x,B.Q,x,x)],t)
if(v!=null)w.push(A.f(C.dEO(v,!1)+" "+C.dBj(v),x,x,x,x,x,B.cQ,x,x))
return new A.I(B.hK,A.z(A.a([u,B.a3,A.T(A.x(w,B.A,x,B.h,B.i),1)],t),B.r,x,B.h,B.i,0,x),x)}}
C.aiA.prototype={
t(d){var x,w=this,v=null,u=w.c,t=y.u,s=A.a([A.T(A.x(A.a([A.f(u,v,v,v,v,v,B.Q,v,v),B.an,A.f(w.d,v,v,v,v,v,B.cQ,v,v)],t),B.A,v,B.h,B.i),1),B.a7,A.f(w.e,v,v,v,v,v,B.bp,v,v)],t),r=w.f,q=r==null
if(!q)B.e.n(s,A.a([B.af,D.aHi],t))
x=A.v(v,A.z(s,B.r,v,B.h,B.i,0,v),B.m,v,B.o1,B.d5,v,v,v,B.eG,v,v,v)
return q?x:A.ar(x,r,"Descarregar "+u)}}
var z=a.updateTypes(["E<NN?>(al,c)"])
C.d81.prototype={
$2(d,e){return this.aN7(d,e)},
aN7(d,a0){var x=0,w=A.n(y.a),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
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
t=A.az(e.h(0,"amount"))
if(t==null)t=null
if(t==null)t=0
o=A.az(e.h(0,"service_fee"))
if(o==null)o=null
n=e.h(0,"paid_at")
n=A.cq(A.o(n==null?"":n))
n=n==null?null:n.c6()
m=e.h(0,"status")
A.o(m==null?"":m)
m=A.az(e.h(0,"refunded_amount"))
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
e=A.az(e.h(0,"people"))
if(e!=null)B.j.H(e)
e=r==null
g=A.y(e?null:J.i(r,"status"))
f=A.y(e?null:J.i(r,"number"))
v=new C.NN(u,t,o,n,m,l,p,k,j,i,h,g,f,A.y(e?null:J.i(r,"url")))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
C.bAi.prototype={
$0(){return this.a.Et(this.b,this.c)},
$S:0}
C.bAh.prototype={
$0(){var x=this.a.CW
x.toString
return A.mI(A.df(x,0,null),B.hi,null)},
$S:0}
C.cL8.prototype={
$3(d,e,f){return B.kL},
$S:110};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.NN,A.P)
x(C.d81,A.ck)
x(C.Ot,A.ex)
w(A.bO,[C.bAi,C.bAh])
w(A.F,[C.aUi,C.aiA])
x(C.cL8,A.bs)})()
A.bt(b.typeUniverse,JSON.parse('{"Ot":{"K":[],"e":[],"h":[]},"aUi":{"F":[],"e":[],"h":[]},"aiA":{"F":[],"e":[],"h":[]}}'))
var y={l:A.B("as<NN?>"),u:A.B("p<e>"),B:A.B("a2<@,@>"),w:A.B("c"),v:A.B("dh"),b:A.B("@"),m:A.B("a2<@,@>?"),a:A.B("NN?"),q:A.B("~")};(function constants(){var x=a.makeConstList
D.aix=new A.dA(B.Mw,B.aa,B.aa,B.aa)
D.ajf=new A.L(null,null,D.aix,null,null,null,B.x)
D.c9_=new A.R(!0,B.Dw,null,null,null,null,14,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cmI=new A.A("N\xe3o \xe9 uma fatura",null,D.c9_,null,null,null,null,null,null,null)
D.c8J=new A.R(!0,B.Dw,null,null,null,null,13,B.bm,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ckj=new A.A("Serve para saberes o que pagaste. As faturas est\xe3o aqui em cima.",null,D.c8J,null,null,null,null,null,null,null)
D.bBm=x([D.cmI,B.an,D.ckj],y.u)
D.as5=new A.fl(B.aw,B.h,B.i,B.A,null,B.bX,null,0,D.bBm,null)
D.aHi=new A.b0(B.rP,22,B.z,null,null,null)
D.aK9=new A.fd("O que pagaste",24,null,!0,null)
D.aKo=new A.fd("Pagamento",24,null,!0,null)
D.aKA=new A.fd("Faturas",24,null,!0,null)
D.coN=new A.A("N\xe3o deu para abrir este comprovativo. Tenta outra vez.",null,B.cQ,null,null,null,null,null,null,null)
D.bPl=new A.I(F.rx,D.coN,null)
D.bPX=new A.I(G.kk,I.Nu,null)
D.clQ=new A.A("N\xe3o foi poss\xedvel criar o PDF. Tenta outra vez.",null,null,null,null,null,null,null,null,null)
D.c4W=new A.bM(D.clQ,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.y,null)
D.c9J=new A.R(!0,B.z,null,null,null,null,14,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.cr,null,null)
D.cff=new A.A("PAGASTE",null,B.aA,null,null,null,null,null,null,null)
D.cjh=new A.A("Total da refei\xe7\xe3o",null,B.cQ,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eqD","dLH",()=>B.bi.eq(0,new C.d81(),y.a,y.w))})()};
(a=>{a["XIpgG9GxpePfkrFs3gWcSo1mesw="]=a.current})($__dart_deferred_initializers__);