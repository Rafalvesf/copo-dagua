((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dJY(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d2h(d){var x
A:{if(C.a7k===d){x="fotografia"
break A}if(C.Hm===d){x="coment\xe1rio"
break A}if(C.Hn===d||C.rP===d){x="mensagem"
break A}x=null}return x},
wC(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wC=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a0(0,$.be(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bO(null,new B.cWs(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wC)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aVO(d,i,j),$async$wC)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aVs(d,e,g,u),$async$wC)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wC,w)},
aVO(d,e,f){return B.dLW(d,e,f)},
dLW(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVO=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bO(null,new B.cJb(e),!1,d,!0,!1,null,o),$async$aVO)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aF("report_content",A.R(["p_kind",B.dJY(e),"p_target",f,"p_reason",n],o,q),q),$async$aVO)
case 8:s="Obrigado. A equipa vai rever esta "+B.d2h(e)+" em menos de 24 horas."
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
return A.m($async$aVO,w)},
VA:function VA(d,e){this.a=d
this.b=e},
cWs:function cWs(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cWp:function cWp(d){this.a=d},
cWq:function cWq(d){this.a=d},
cWr:function cWr(d){this.a=d},
cJb:function cJb(d){this.a=d},
cJa:function cJa(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[152],B)
C=c[217]
E=c[259]
F=c[161]
G=c[401]
B.VA.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cWs.prototype={
$1(d){var x=this,w=null,v=A.a([A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.PF,w,w,w,w,new B.cWp(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d2h(x.a),w,w,w,w,C.c7N,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.aEp,w,w,w,w,new B.cWq(d),!1,w,w,w,w,w,C.caC,w,A.h("Bloquear "+x.d,w,w,w,w,D.fW,w,w),w,w,w))
v.push(A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.aE_,w,w,w,w,new B.cWr(d),!1,w,w,w,w,w,w,w,D.cY,w,w,w))
return A.bG(!0,new A.P(D.ck,A.w(v,D.u,D.h,D.I),w),w,D.a_,!0)},
$S:29}
B.cWp.prototype={
$0(){return A.an(this.a,!1).an("report")},
$S:0}
B.cWq.prototype={
$0(){return A.an(this.a,!1).an("block")},
$S:0}
B.cWr.prototype={
$0(){return A.an(this.a,!1).bv()},
$S:0}
B.cJb.prototype={
$1(d){var x,w,v=null,u=A.a([new A.P(C.aug,A.h("Porque queres denunciar esta "+B.d2h(this.a)+"?",v,v,v,v,E.aaZ,v,v),v),C.bMp],y.u)
for(x=0;x<6;++x){w=C.bvE[x]
u.push(A.jK(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cJa(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bG(!0,new A.P(D.ck,A.w(u,D.E,D.h,D.I),v),v,D.a_,!0)},
$S:29}
B.cJa.prototype={
$0(){return A.an(this.a,!1).an(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.VA,A.ft)
w(A.bE,[B.cWs,B.cJb])
w(A.bU,[B.cWp,B.cWq,B.cWr,B.cJa])})()
var y={e:A.C("cH"),u:A.C("r<e>"),w:A.C("c"),q:A.C("dl"),b:A.C("@"),v:A.C("~")};(function constants(){var x=a.makeConstList
C.NA=new A.a_(0,0,0,2)
C.aug=new A.a_(20,8,20,4)
C.PF=new A.aZ(G.vC,null,D.h7,null,null,null)
C.aE_=new A.aZ(D.ho,null,null,null,null,null)
C.aEp=new A.aZ(D.oi,null,D.y,null,null,null)
C.bTQ=new A.T("offensive","Ofensivo ou \xf3dio")
C.bSP=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bSc=new A.T("sexual","Conte\xfado sexual")
C.bTI=new A.T("violence","Viol\xeancia")
C.bTh=new A.T("spam","Spam ou burla")
C.bSL=new A.T("other","Outro motivo")
C.bvE=x([C.bTQ,C.bSP,C.bSc,C.bTI,C.bTh,C.bSL],A.C("r<+(c,c)>"))
C.atC=new A.a_(20,0,20,6)
C.cgy=new A.D("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.mX,null,null,null,null,null,null,null)
C.bMp=new A.P(C.atC,C.cgy,null)
C.a7k=new B.VA(0,"galleryPhoto")
C.Hm=new B.VA(1,"galleryComment")
C.Hn=new B.VA(2,"groupMessage")
C.rP=new B.VA(3,"message")
C.c7N=new A.N(!0,D.h7,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.caC=new A.D("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["EttRk5anK/pym59BBH9i97lA/9I="]=a.current})($__dart_deferred_initializers__);