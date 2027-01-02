((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,G,H,I,K,C={MG:function MG(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.CW=q},d15:function d15(){},
dt4(d){return B.f.aF(B.l.j(A.f1(d)),2,"0")+":"+B.f.aF(B.l.j(A.eX(d)),2,"0")},
dwt(d,e){var x=B.bY[A.d5(d)-1],w=B.aJ[A.ah(d)-1],v=e?" "+A.aA(d):""
return x+" "+A.as(d)+" "+w+v},
dMP(d){return new C.Nm(d,null)},
Nm:function Nm(d,e){this.e=d
this.a=e},
bvJ:function bvJ(d,e,f){this.a=d
this.b=e
this.c=f},
bvI:function bvI(d){this.a=d},
aR6:function aR6(d,e){this.c=d
this.a=e},
cEl:function cEl(){},
agG:function agG(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D
J=c[1]
A=c[0]
B=c[2]
E=c[408]
F=c[330]
G=c[238]
H=c[149]
I=c[449]
K=c[77]
C=a.updateHolder(c[64],C)
D=c[448]
C.MG.prototype={
gkl(d){var x=this.d
if(x==null)x=0
return this.c+x},
gaDL(){switch(this.b){case"deposit":var x="Sinal"
break
case"final_payment":x="O resto"
break
case"guest_share":x="A tua parte"
break
default:x="Pagamento"
break}return x}}
C.Nm.prototype={
b3(d,e){var x=null,w=e.E($.dCO().$1(this.e),y.l),v=w.gu(w),u=y.u,t=A.a([B.dr],u),s=v==null,r=!s
if(r)t.push(new C.aR6(v,x))
t.push(A.q1("Comprovativo","O que pagaste na \xc0 Nossa!."))
if(w.gi0()!=null&&s)t.push(D.bOX)
else if(s)t.push(D.bOl)
else B.e.n(t,this.aWM(0,d,v))
u=A.a([A.jw(B.dl,120,t,x,!0,!1)],u)
if(r)u.push(new A.uG(A.wo("Descarregar PDF",new C.bvJ(this,d,v),!1),x,x))
return A.cu(x,B.cG,A.bb(B.aj,u,B.x,B.ao,x),!0,x)},
aWM(d,e,f){var x,w,v,u,t=this,s=null,r=f.e,q=f.c,p=y.u
p=A.a([D.aJg,t.a65(f.gaDL(),A.ar(q,!0)),new A.H(B.f5,A.y(A.a([D.cik,B.c2,A.f(A.ar(q,!0),s,s,s,s,s,B.Q,s,s)],p),B.r,s,B.h,B.i,0,s),s),A.t(s,A.y(A.a([D.ceh,B.c2,A.f(A.ar(f.gkl(0),!0),s,s,s,s,s,B.bZ,s,s)],p),B.fO,s,B.h,B.i,0,B.aY),B.m,s,s,D.aiy,s,s,B.iL,B.f5,s,s,s)],p)
x=f.d
w=x==null
if((w?0:x)>0){x.toString
p.push(new A.H(B.hE,new A.cT(B.e2,s,s,A.f("Inclui "+A.ar(x,!0)+" de taxa de servi\xe7o",s,s,s,s,s,B.cM,s,s),s),s))}v=f.r
if(v>0)p.push(new A.H(B.hE,new A.cT(B.e2,s,s,A.f("Devolvido: "+A.ar(v,!0),s,s,s,s,s,B.cM,s,s),s),s))
p.push(D.aJv)
if(r!=null)p.push(t.a65("Quando",C.dwt(r,!0)+", "+C.dt4(r)))
p.push(t.a65("Refer\xeancia",f.w))
v=f.x
u=v==null
p.push(t.aqv("NIF na fatura",u?"Sem NIF":H.dfp(v),!0))
p.push(D.aJH)
v=f.z
if(v.length===0)v="O restaurante"
u=u?"":" com o teu NIF"
p.push(new C.agG("Fatura da refei\xe7\xe3o",v+" passa-a"+u+".",A.ar(q,!0),s,s))
if((w?0:x)>0){q=f.ay==="issued"
if(q){w=f.ch
w="Da \xc0 Nossa!"+(w==null?"":", "+w)}else w="Da \xc0 Nossa!, chega por email quando sair."
x.toString
x=A.ar(x,!0)
p.push(new C.agG("Fatura da taxa de servi\xe7o",w,x,q&&f.CW!=null?new C.bvI(f):s,s))}p.push(A.t(s,D.ari,B.m,s,s,new A.J(B.Nk,s,s,A.V(6),s,s,B.y),s,s,B.iL,B.dE,s,s,s))
return p},
aqv(d,e,f){var x=null,w=f?x:B.dj
return A.t(x,A.y(A.a([A.f(d,x,x,x,x,x,E.j_,x,x),B.a0,A.S(A.f(e,x,x,x,x,x,D.c8K,B.cL,x),1)],y.u),B.r,x,B.h,B.i,0,x),B.m,x,B.nT,new A.J(x,x,w,x,x,x,B.y),x,x,x,x,x,x,x)},
a65(d,e){return this.aqv(d,e,!1)},
DM(d,e){return this.b14(d,e)},
b14(d,e){var x=0,w=A.m(y.q),v=1,u=[],t,s,r,q
var $async$DM=A.i(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:r=d.T(y.v).f
v=3
x=6
return A.d(A.d_("xfiles",""),$async$DM)
case 6:A.bV("xfiles")
x=7
return A.d(K.d10(e),$async$DM)
case 7:t=g
A.bV("xfiles")
A.bV("xfiles")
x=8
return A.d(A.DE(t,"comprovativo-"+e.w+".pdf","application/pdf"),$async$DM)
case 8:v=1
x=5
break
case 3:v=2
q=u.pop()
r.a2(D.c3W)
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$DM,w)}}
C.aR6.prototype={
t(d){var x=null,w=this.c,v=w.e,u=A.V(6),t=w.Q
u=A.eN(u,A.t(x,t==null?x:A.kI(t,x,new C.cEl(),!1,B.b5,x,!1,x,x,x),B.m,B.ab,x,x,x,52,x,x,x,x,52))
t=y.u
w=A.a([A.f(w.z,x,1,B.M,x,x,B.Q,x,x)],t)
if(v!=null)w.push(A.f(C.dwt(v,!1)+" "+C.dt4(v),x,x,x,x,x,B.cM,x,x))
return new A.H(B.hE,A.y(A.a([u,B.a0,A.S(A.u(w,B.A,x,B.h,B.i),1)],t),B.r,x,B.h,B.i,0,x),x)}}
C.agG.prototype={
t(d){var x,w=this,v=null,u=w.c,t=y.u,s=A.a([A.S(A.u(A.a([A.f(u,v,v,v,v,v,B.Q,v,v),B.an,A.f(w.d,v,v,v,v,v,B.cM,v,v)],t),B.A,v,B.h,B.i),1),B.a7,A.f(w.e,v,v,v,v,v,B.bn,v,v)],t),r=w.f,q=r==null
if(!q)B.e.n(s,A.a([B.af,D.aGp],t))
x=A.t(v,A.y(s,B.r,v,B.h,B.i,0,v),B.m,v,B.nS,B.d0,v,v,v,B.eA,v,v,v)
return q?x:A.ap(x,r,"Descarregar "+u)}}
var z=a.updateTypes(["F<MG?>(ak,c)"])
C.d15.prototype={
$2(d,e){return this.aKC(d,e)},
aKC(d,a0){var x=0,w=A.m(y.a),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$2=A.i(function(a1,a2){if(a1===1)return A.j(a2,w)
for(;;)switch(x){case 0:e=$.M().b
e===$&&A.b()
u=y.w
t=y.b
x=3
return A.d(e.az("my_payment_receipt",A.U(["p_payment_id",a0],u,t),t),$async$$2)
case 3:s=a2
if(!y.B.b(s)){v=null
x=1
break}e=A.f_(s,u,t)
r=y.m.a(e.h(0,"fee_invoice"))
q=A.x(e.h(0,"invoice_nif_choice"))
if(q==="none")p=null
else{u=A.x(e.h(0,"invoice_nif"))
if(u==null){u=q==null?A.x(e.h(0,"account_nif")):null
p=u}else p=u}A.a0(e.h(0,"id"))
u=e.h(0,"type")
u=A.n(u==null?"":u)
t=A.az(e.h(0,"amount"))
if(t==null)t=null
if(t==null)t=0
o=A.az(e.h(0,"service_fee"))
if(o==null)o=null
n=e.h(0,"paid_at")
n=A.co(A.n(n==null?"":n))
n=n==null?null:n.c1()
m=e.h(0,"status")
A.n(m==null?"":m)
m=A.az(e.h(0,"refunded_amount"))
if(m==null)m=null
if(m==null)m=0
l=e.h(0,"reference")
l=A.n(l==null?"":l)
k=e.h(0,"payer_name")
k=A.n(k==null?"":k)
j=e.h(0,"partner_name")
j=A.n(j==null?"":j)
i=A.x(e.h(0,"partner_logo"))
i=(i==null?null:B.f.C(i).length===0)===!0?null:A.x(e.h(0,"partner_logo"))
h=e.h(0,"partner_address")
h=A.n(h==null?"":h)
g=e.h(0,"event_date")
A.co(A.n(g==null?"":g))
e=A.az(e.h(0,"people"))
if(e!=null)B.j.G(e)
e=r==null
g=A.x(e?null:J.h(r,"status"))
f=A.x(e?null:J.h(r,"number"))
v=new C.MG(u,t,o,n,m,l,p,k,j,i,h,g,f,A.x(e?null:J.h(r,"url")))
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$2,w)},
$S:z+0}
C.bvJ.prototype={
$0(){return this.a.DM(this.b,this.c)},
$S:0}
C.bvI.prototype={
$0(){var x=this.a.CW
x.toString
return A.ml(A.dS(x,0,null),B.hc,null)},
$S:0}
C.cEl.prototype={
$3(d,e,f){return B.kB},
$S:104};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.MG,A.R)
x(C.d15,A.cf)
x(C.Nm,A.eq)
w(A.bN,[C.bvJ,C.bvI])
w(A.C,[C.aR6,C.agG])
x(C.cEl,A.bo)})()
A.bp(b.typeUniverse,JSON.parse('{"Nm":{"I":[],"e":[]},"aR6":{"C":[],"e":[]},"agG":{"C":[],"e":[]}}'))
var y={l:A.A("aq<MG?>"),u:A.A("o<e>"),B:A.A("a4<@,@>"),w:A.A("c"),v:A.A("de"),b:A.A("@"),m:A.A("a4<@,@>?"),a:A.A("MG?"),q:A.A("~")};(function constants(){var x=a.makeConstList
D.ahQ=new A.dw(B.M0,B.aa,B.aa,B.aa)
D.aiy=new A.J(null,null,D.ahQ,null,null,null,B.y)
D.c80=new A.N(!0,B.Da,null,null,null,null,14,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.clK=new A.z("N\xe3o \xe9 uma fatura",null,D.c80,null,null,null,null,null,null,null)
D.c7K=new A.N(!0,B.Da,null,null,null,null,13,B.bl,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cjm=new A.z("Serve para saberes o que pagaste. As faturas est\xe3o aqui em cima.",null,D.c7K,null,null,null,null,null,null,null)
D.bAt=x([D.clK,B.an,D.cjm],y.u)
D.ari=new A.ff(B.aw,B.h,B.i,B.A,null,B.bV,null,0,D.bAt,null)
D.aGp=new A.aU(B.rz,22,B.z,null,null,null)
D.aJg=new A.f6("O que pagaste",24,null,!0,null)
D.aJv=new A.f6("Pagamento",24,null,!0,null)
D.aJH=new A.f6("Faturas",24,null,!0,null)
D.cnQ=new A.z("N\xe3o deu para abrir este comprovativo. Tenta outra vez.",null,B.cM,null,null,null,null,null,null,null)
D.bOl=new A.H(F.ri,D.cnQ,null)
D.bOX=new A.H(G.kb,I.MY,null)
D.ckT=new A.z("N\xe3o foi poss\xedvel criar o PDF. Tenta outra vez.",null,null,null,null,null,null,null,null,null)
D.c3W=new A.bK(D.ckT,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.x,null)
D.c8K=new A.N(!0,B.z,null,null,null,null,14,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.cp,null,null)
D.ceh=new A.z("PAGASTE",null,B.aA,null,null,null,null,null,null,null)
D.cik=new A.z("Total da refei\xe7\xe3o",null,B.cM,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"efK","dCO",()=>B.bh.ek(0,new C.d15(),y.a,y.w))})()};
(a=>{a["teDeP5al56jlkInX8MDWUMKWxCI="]=a.current})($__dart_deferred_initializers__);