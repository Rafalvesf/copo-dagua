((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dIS(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d1h(d){var x
A:{if(C.a7d===d){x="fotografia"
break A}if(C.Hi===d){x="coment\xe1rio"
break A}if(C.Hj===d||C.rK===d){x="mensagem"
break A}x=null}return x},
wy(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wy=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.bd(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bN(null,new B.cVu(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wy)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aVB(d,i,j),$async$wy)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aVf(d,e,g,u),$async$wy)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wy,w)},
aVB(d,e,f){return B.dKQ(d,e,f)},
dKQ(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVB=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bN(null,new B.cIm(e),!1,d,!0,!1,null,o),$async$aVB)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aF("report_content",A.R(["p_kind",B.dIS(e),"p_target",f,"p_reason",n],o,q),q),$async$aVB)
case 8:s="Obrigado. A equipa vai rever esta "+B.d1h(e)+" em menos de 24 horas."
u=2
x=7
break
case 5:u=4
m=t.pop()
s="N\xe3o foi poss\xedvel enviar a den\xfancia. Tenta outra vez."
x=7
break
case 4:x=2
break
case 7:if(d.e!=null)d.O(y.q).f.a3(A.c0(null,null,null,null,null,D.x,null,A.h(s,null,null,null,null,null,null,null),null,D.T,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aVB,w)},
VB:function VB(d,e){this.a=d
this.b=e},
cVu:function cVu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cVr:function cVr(d){this.a=d},
cVs:function cVs(d){this.a=d},
cVt:function cVt(d){this.a=d},
cIm:function cIm(d){this.a=d},
cIl:function cIl(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[151],B)
C=c[217]
E=c[259]
F=c[161]
G=c[401]
B.VB.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cVu.prototype={
$1(d){var x=this,w=null,v=A.a([A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.PC,w,w,w,w,new B.cVr(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d1h(x.a),w,w,w,w,C.c7a,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.aE2,w,w,w,w,new B.cVs(d),!1,w,w,w,w,w,C.ca_,w,A.h("Bloquear "+x.d,w,w,w,w,D.fZ,w,w),w,w,w))
v.push(A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.aDE,w,w,w,w,new B.cVt(d),!1,w,w,w,w,w,w,w,D.cX,w,w,w))
return A.bG(!0,new A.O(D.cn,A.w(v,D.u,D.h,D.I),w),w,D.a0,!0)},
$S:29}
B.cVr.prototype={
$0(){return A.ao(this.a,!1).ao("report")},
$S:0}
B.cVs.prototype={
$0(){return A.ao(this.a,!1).ao("block")},
$S:0}
B.cVt.prototype={
$0(){return A.ao(this.a,!1).bt()},
$S:0}
B.cIm.prototype={
$1(d){var x,w,v=null,u=A.a([new A.O(C.atW,A.h("Porque queres denunciar esta "+B.d1h(this.a)+"?",v,v,v,v,E.aaT,v,v),v),C.bLX],y.u)
for(x=0;x<6;++x){w=C.bvb[x]
u.push(A.jK(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cIl(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bG(!0,new A.O(D.cn,A.w(u,D.E,D.h,D.I),v),v,D.a0,!0)},
$S:29}
B.cIl.prototype={
$0(){return A.ao(this.a,!1).ao(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.VB,A.fs)
w(A.bD,[B.cVu,B.cIm])
w(A.bY,[B.cVr,B.cVs,B.cVt,B.cIl])})()
var y={e:A.C("cJ"),u:A.C("r<e>"),w:A.C("c"),q:A.C("dl"),b:A.C("@"),v:A.C("~")};(function constants(){var x=a.makeConstList
C.Nv=new A.a_(0,0,0,2)
C.atW=new A.a_(20,8,20,4)
C.PC=new A.b_(G.vx,null,D.h9,null,null,null)
C.aDE=new A.b_(D.hm,null,null,null,null,null)
C.aE2=new A.b_(D.og,null,D.y,null,null,null)
C.bTi=new A.T("offensive","Ofensivo ou \xf3dio")
C.bSl=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bRI=new A.T("sexual","Conte\xfado sexual")
C.bTb=new A.T("violence","Viol\xeancia")
C.bSM=new A.T("spam","Spam ou burla")
C.bSh=new A.T("other","Outro motivo")
C.bvb=x([C.bTi,C.bSl,C.bRI,C.bTb,C.bSM,C.bSh],A.C("r<+(c,c)>"))
C.atk=new A.a_(20,0,20,6)
C.cfU=new A.D("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.lk,null,null,null,null,null,null,null)
C.bLX=new A.O(C.atk,C.cfU,null)
C.a7d=new B.VB(0,"galleryPhoto")
C.Hi=new B.VB(1,"galleryComment")
C.Hj=new B.VB(2,"groupMessage")
C.rK=new B.VB(3,"message")
C.c7a=new A.P(!0,D.h9,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ca_=new A.D("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["kPh38muQ5bBZKcQDGRw57RIRfKs="]=a.current})($__dart_deferred_initializers__);