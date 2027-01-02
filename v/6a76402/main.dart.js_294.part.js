((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dGA(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d_4(d){var x
A:{if(C.a6I===d){x="fotografia"
break A}if(C.GV===d){x="coment\xe1rio"
break A}if(C.GW===d||C.rq===d){x="mensagem"
break A}x=null}return x},
wv(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wv=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.bc(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bO(null,new B.cTj(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wv)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aV0(d,i,j),$async$wv)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aUI(d,e,g,u),$async$wv)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wv,w)},
aV0(d,e,f){return B.dIy(d,e,f)},
dIy(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aV0=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bO(null,new B.cGl(e),!1,d,!0,!1,null,o),$async$aV0)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.P().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aE("report_content",A.S(["p_kind",B.dGA(e),"p_target",f,"p_reason",n],o,q),q),$async$aV0)
case 8:s="Obrigado. A equipa vai rever esta "+B.d_4(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a4(A.c6(null,null,null,null,null,D.x,null,A.i(s,null,null,null,null,null,null,null),null,D.T,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aV0,w)},
Vk:function Vk(d,e){this.a=d
this.b=e},
cTj:function cTj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTg:function cTg(d){this.a=d},
cTh:function cTh(d){this.a=d},
cTi:function cTi(d){this.a=d},
cGl:function cGl(d){this.a=d},
cGk:function cGk(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[155],B)
C=c[230]
E=c[266]
F=c[162]
G=c[407]
B.Vk.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cTj.prototype={
$1(d){var x=this,w=null,v=A.a([A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.P5,w,w,w,w,new B.cTg(d),!1,w,w,w,w,w,w,w,A.i("Denunciar "+B.d_4(x.a),w,w,w,w,C.c5H,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.aDj,w,w,w,w,new B.cTh(d),!1,w,w,w,w,w,C.c8t,w,A.i("Bloquear "+x.d,w,w,w,w,D.fT,w,w),w,w,w))
v.push(A.jo(!1,w,w,w,!0,w,w,w,!0,w,C.aCW,w,w,w,w,new B.cTi(d),!1,w,w,w,w,w,w,w,D.cX,w,w,w))
return A.bE(!0,new A.Q(D.cq,A.w(v,D.u,D.h,D.I),w),w,D.Y,!0)},
$S:29}
B.cTg.prototype={
$0(){return A.ao(this.a,!1).ap("report")},
$S:0}
B.cTh.prototype={
$0(){return A.ao(this.a,!1).ap("block")},
$S:0}
B.cTi.prototype={
$0(){return A.ao(this.a,!1).by()},
$S:0}
B.cGl.prototype={
$1(d){var x,w,v=null,u=A.a([new A.Q(C.ate,A.i("Porque queres denunciar esta "+B.d_4(this.a)+"?",v,v,v,v,E.aai,v,v),v),C.bL9],y.u)
for(x=0;x<6;++x){w=C.bun[x]
u.push(A.jo(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cGk(d,w),!1,v,v,v,v,v,v,v,A.i(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bE(!0,new A.Q(D.cq,A.w(u,D.E,D.h,D.I),v),v,D.Y,!0)},
$S:29}
B.cGk.prototype={
$0(){return A.ao(this.a,!1).ap(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Vk,A.fi)
w(A.bx,[B.cTj,B.cGl])
w(A.bS,[B.cTg,B.cTh,B.cTi,B.cGk])})()
var y={e:A.B("cG"),u:A.B("r<e>"),w:A.B("c"),q:A.B("df"),b:A.B("@"),v:A.B("~")};(function constants(){var x=a.makeConstList
C.MX=new A.Z(0,0,0,2)
C.ate=new A.Z(20,8,20,4)
C.P5=new A.b2(G.vo,null,D.fZ,null,null,null)
C.aCW=new A.b2(D.hd,null,null,null,null,null)
C.aDj=new A.b2(D.nX,null,D.y,null,null,null)
C.bSa=new A.V("offensive","Ofensivo ou \xf3dio")
C.bRk=new A.V("harassment","Ass\xe9dio ou amea\xe7as")
C.bQM=new A.V("sexual","Conte\xfado sexual")
C.bS3=new A.V("violence","Viol\xeancia")
C.bRH=new A.V("spam","Spam ou burla")
C.bRh=new A.V("other","Outro motivo")
C.bun=x([C.bSa,C.bRk,C.bQM,C.bS3,C.bRH,C.bRh],A.B("r<+(c,c)>"))
C.asD=new A.Z(20,0,20,6)
C.cec=new A.F("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.l5,null,null,null,null,null,null,null)
C.bL9=new A.Q(C.asD,C.cec,null)
C.a6I=new B.Vk(0,"galleryPhoto")
C.GV=new B.Vk(1,"galleryComment")
C.GW=new B.Vk(2,"groupMessage")
C.rq=new B.Vk(3,"message")
C.c5H=new A.O(!0,D.fZ,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c8t=new A.F("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["aqC7B1ttMW1m8IHtoEAHzlcBHik="]=a.current})($__dart_deferred_initializers__);