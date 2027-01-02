((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dIT(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d1g(d){var x
A:{if(C.a7b===d){x="fotografia"
break A}if(C.Hi===d){x="coment\xe1rio"
break A}if(C.Hj===d||C.rJ===d){x="mensagem"
break A}x=null}return x},
wy(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wy=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.bd(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bM(null,new B.cVs(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wy)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aVx(d,i,j),$async$wy)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aVb(d,e,g,u),$async$wy)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wy,w)},
aVx(d,e,f){return B.dKQ(d,e,f)},
dKQ(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVx=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bM(null,new B.cIi(e),!1,d,!0,!1,null,o),$async$aVx)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aF("report_content",A.R(["p_kind",B.dIT(e),"p_target",f,"p_reason",n],o,q),q),$async$aVx)
case 8:s="Obrigado. A equipa vai rever esta "+B.d1g(e)+" em menos de 24 horas."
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
return A.m($async$aVx,w)},
VD:function VD(d,e){this.a=d
this.b=e},
cVs:function cVs(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cVp:function cVp(d){this.a=d},
cVq:function cVq(d){this.a=d},
cVr:function cVr(d){this.a=d},
cIi:function cIi(d){this.a=d},
cIh:function cIh(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[150],B)
C=c[216]
E=c[257]
F=c[159]
G=c[399]
B.VD.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cVs.prototype={
$1(d){var x=this,w=null,v=A.a([A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.PA,w,w,w,w,new B.cVp(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d1g(x.a),w,w,w,w,C.c7a,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.aE4,w,w,w,w,new B.cVq(d),!1,w,w,w,w,w,C.ca_,w,A.h("Bloquear "+x.d,w,w,w,w,D.fY,w,w),w,w,w))
v.push(A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.aDG,w,w,w,w,new B.cVr(d),!1,w,w,w,w,w,w,w,D.cX,w,w,w))
return A.bG(!0,new A.O(D.cn,A.w(v,D.u,D.h,D.I),w),w,D.a0,!0)},
$S:29}
B.cVp.prototype={
$0(){return A.ao(this.a,!1).ao("report")},
$S:0}
B.cVq.prototype={
$0(){return A.ao(this.a,!1).ao("block")},
$S:0}
B.cVr.prototype={
$0(){return A.ao(this.a,!1).bv()},
$S:0}
B.cIi.prototype={
$1(d){var x,w,v=null,u=A.a([new A.O(C.atX,A.h("Porque queres denunciar esta "+B.d1g(this.a)+"?",v,v,v,v,E.aaR,v,v),v),C.bLW],y.u)
for(x=0;x<6;++x){w=C.bve[x]
u.push(A.jK(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cIh(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bG(!0,new A.O(D.cn,A.w(u,D.E,D.h,D.I),v),v,D.a0,!0)},
$S:29}
B.cIh.prototype={
$0(){return A.ao(this.a,!1).ao(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.VD,A.fr)
w(A.bD,[B.cVs,B.cIi])
w(A.bY,[B.cVp,B.cVq,B.cVr,B.cIh])})()
var y={e:A.C("cJ"),u:A.C("r<e>"),w:A.C("c"),q:A.C("dl"),b:A.C("@"),v:A.C("~")};(function constants(){var x=a.makeConstList
C.Nv=new A.a_(0,0,0,2)
C.atX=new A.a_(20,8,20,4)
C.PA=new A.b0(G.vw,null,D.h8,null,null,null)
C.aDG=new A.b0(D.hm,null,null,null,null,null)
C.aE4=new A.b0(D.of,null,D.y,null,null,null)
C.bTh=new A.T("offensive","Ofensivo ou \xf3dio")
C.bSk=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bRH=new A.T("sexual","Conte\xfado sexual")
C.bTa=new A.T("violence","Viol\xeancia")
C.bSL=new A.T("spam","Spam ou burla")
C.bSg=new A.T("other","Outro motivo")
C.bve=x([C.bTh,C.bSk,C.bRH,C.bTa,C.bSL,C.bSg],A.C("r<+(c,c)>"))
C.atk=new A.a_(20,0,20,6)
C.cfS=new A.D("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.lk,null,null,null,null,null,null,null)
C.bLW=new A.O(C.atk,C.cfS,null)
C.a7b=new B.VD(0,"galleryPhoto")
C.Hi=new B.VD(1,"galleryComment")
C.Hj=new B.VD(2,"groupMessage")
C.rJ=new B.VD(3,"message")
C.c7a=new A.P(!0,D.h8,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ca_=new A.D("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["X8aHj9rux6VjJPWD5Zd1XZSX+Xo="]=a.current})($__dart_deferred_initializers__);