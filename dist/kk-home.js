(()=>{var We=Object.create;var ve=Object.defineProperty;var Ue=Object.getOwnPropertyDescriptor;var je=Object.getOwnPropertyNames;var Ye=Object.getPrototypeOf,Ve=Object.prototype.hasOwnProperty;var qe=(x,s)=>()=>(s||x((s={exports:{}}).exports,s),s.exports);var Ze=(x,s,k,m)=>{if(s&&typeof s=="object"||typeof s=="function")for(let M of je(s))!Ve.call(x,M)&&M!==k&&ve(x,M,{get:()=>s[M],enumerable:!(m=Ue(s,M))||m.enumerable});return x};var Je=(x,s,k)=>(k=x!=null?We(Ye(x)):{},Ze(s||!x||!x.__esModule?ve(k,"default",{value:x,enumerable:!0}):k,x));var Re=qe((_e,Pe)=>{var De=(function(){var x=function(v,w){var p=236,r=17,t=v,c=k[w],a=null,e=0,u=null,d=[],g={},R=function(o,i){e=t*4+17,a=(function(n){for(var l=new Array(n),h=0;h<n;h+=1){l[h]=new Array(n);for(var y=0;y<n;y+=1)l[h][y]=null}return l})(e),f(0,0),f(e-7,0),f(0,e-7),D(),T(),I(o,i),t>=7&&P(o),u==null&&(u=Q(t,c,d)),A(u,i)},f=function(o,i){for(var n=-1;n<=7;n+=1)if(!(o+n<=-1||e<=o+n))for(var l=-1;l<=7;l+=1)i+l<=-1||e<=i+l||(0<=n&&n<=6&&(l==0||l==6)||0<=l&&l<=6&&(n==0||n==6)||2<=n&&n<=4&&2<=l&&l<=4?a[o+n][i+l]=!0:a[o+n][i+l]=!1)},b=function(){for(var o=0,i=0,n=0;n<8;n+=1){R(!0,n);var l=M.getLostPoint(g);(n==0||o>l)&&(o=l,i=n)}return i},T=function(){for(var o=8;o<e-8;o+=1)a[o][6]==null&&(a[o][6]=o%2==0);for(var i=8;i<e-8;i+=1)a[6][i]==null&&(a[6][i]=i%2==0)},D=function(){for(var o=M.getPatternPosition(t),i=0;i<o.length;i+=1)for(var n=0;n<o.length;n+=1){var l=o[i],h=o[n];if(a[l][h]==null)for(var y=-2;y<=2;y+=1)for(var L=-2;L<=2;L+=1)y==-2||y==2||L==-2||L==2||y==0&&L==0?a[l+y][h+L]=!0:a[l+y][h+L]=!1}},P=function(o){for(var i=M.getBCHTypeNumber(t),n=0;n<18;n+=1){var l=!o&&(i>>n&1)==1;a[Math.floor(n/3)][n%3+e-8-3]=l}for(var n=0;n<18;n+=1){var l=!o&&(i>>n&1)==1;a[n%3+e-8-3][Math.floor(n/3)]=l}},I=function(o,i){for(var n=c<<3|i,l=M.getBCHTypeInfo(n),h=0;h<15;h+=1){var y=!o&&(l>>h&1)==1;h<6?a[h][8]=y:h<8?a[h+1][8]=y:a[e-15+h][8]=y}for(var h=0;h<15;h+=1){var y=!o&&(l>>h&1)==1;h<8?a[8][e-h-1]=y:h<9?a[8][15-h-1+1]=y:a[8][15-h-1]=y}a[e-8][8]=!o},A=function(o,i){for(var n=-1,l=e-1,h=7,y=0,L=M.getMaskFunction(i),B=e-1;B>0;B-=2)for(B==6&&(B-=1);;){for(var G=0;G<2;G+=1)if(a[l][B-G]==null){var j=!1;y<o.length&&(j=(o[y]>>>h&1)==1);var _=L(l,B-G);_&&(j=!j),a[l][B-G]=j,h-=1,h==-1&&(y+=1,h=7)}if(l+=n,l<0||e<=l){l-=n,n=-n;break}}},U=function(o,i){for(var n=0,l=0,h=0,y=new Array(i.length),L=new Array(i.length),B=0;B<i.length;B+=1){var G=i[B].dataCount,j=i[B].totalCount-G;l=Math.max(l,G),h=Math.max(h,j),y[B]=new Array(G);for(var _=0;_<y[B].length;_+=1)y[B][_]=255&o.getBuffer()[_+n];n+=G;var q=M.getErrorCorrectPolynomial(j),Z=S(y[B],q.getLength()-1),ke=Z.mod(q);L[B]=new Array(q.getLength()-1);for(var _=0;_<L[B].length;_+=1){var xe=_+ke.getLength()-L[B].length;L[B][_]=xe>=0?ke.getAt(xe):0}}for(var be=0,_=0;_<i.length;_+=1)be+=i[_].totalCount;for(var se=new Array(be),re=0,_=0;_<l;_+=1)for(var B=0;B<i.length;B+=1)_<y[B].length&&(se[re]=y[B][_],re+=1);for(var _=0;_<h;_+=1)for(var B=0;B<i.length;B+=1)_<L[B].length&&(se[re]=L[B][_],re+=1);return se},Q=function(o,i,n){for(var l=C.getRSBlocks(o,i),h=K(),y=0;y<n.length;y+=1){var L=n[y];h.put(L.getMode(),4),h.put(L.getLength(),M.getLengthInBits(L.getMode(),o)),L.write(h)}for(var B=0,y=0;y<l.length;y+=1)B+=l[y].dataCount;if(h.getLengthInBits()>B*8)throw"code length overflow. ("+h.getLengthInBits()+">"+B*8+")";for(h.getLengthInBits()+4<=B*8&&h.put(0,4);h.getLengthInBits()%8!=0;)h.putBit(!1);for(;!(h.getLengthInBits()>=B*8||(h.put(p,8),h.getLengthInBits()>=B*8));)h.put(r,8);return U(h,l)};g.addData=function(o,i){i=i||"Byte";var n=null;switch(i){case"Numeric":n=F(o);break;case"Alphanumeric":n=ee(o);break;case"Byte":n=z(o);break;case"Kanji":n=$(o);break;default:throw"mode:"+i}d.push(n),u=null},g.isDark=function(o,i){if(o<0||e<=o||i<0||e<=i)throw o+","+i;return a[o][i]},g.getModuleCount=function(){return e},g.make=function(){if(t<1){for(var o=1;o<40;o++){for(var i=C.getRSBlocks(o,c),n=K(),l=0;l<d.length;l++){var h=d[l];n.put(h.getMode(),4),n.put(h.getLength(),M.getLengthInBits(h.getMode(),o)),h.write(n)}for(var y=0,l=0;l<i.length;l++)y+=i[l].dataCount;if(n.getLengthInBits()<=y*8)break}t=o}R(!1,b())},g.createTableTag=function(o,i){o=o||2,i=typeof i>"u"?o*4:i;var n="";n+='<table style="',n+=" border-width: 0px; border-style: none;",n+=" border-collapse: collapse;",n+=" padding: 0px; margin: "+i+"px;",n+='">',n+="<tbody>";for(var l=0;l<g.getModuleCount();l+=1){n+="<tr>";for(var h=0;h<g.getModuleCount();h+=1)n+='<td style="',n+=" border-width: 0px; border-style: none;",n+=" border-collapse: collapse;",n+=" padding: 0px; margin: 0px;",n+=" width: "+o+"px;",n+=" height: "+o+"px;",n+=" background-color: ",n+=g.isDark(l,h)?"#000000":"#ffffff",n+=";",n+='"/>';n+="</tr>"}return n+="</tbody>",n+="</table>",n},g.createSvgTag=function(o,i,n,l){var h={};typeof arguments[0]=="object"&&(h=arguments[0],o=h.cellSize,i=h.margin,n=h.alt,l=h.title),o=o||2,i=typeof i>"u"?o*4:i,n=typeof n=="string"?{text:n}:n||{},n.text=n.text||null,n.id=n.text?n.id||"qrcode-description":null,l=typeof l=="string"?{text:l}:l||{},l.text=l.text||null,l.id=l.text?l.id||"qrcode-title":null;var y=g.getModuleCount()*o+i*2,L,B,G,j,_="",q;for(q="l"+o+",0 0,"+o+" -"+o+",0 0,-"+o+"z ",_+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',_+=h.scalable?"":' width="'+y+'px" height="'+y+'px"',_+=' viewBox="0 0 '+y+" "+y+'" ',_+=' preserveAspectRatio="xMinYMin meet"',_+=l.text||n.text?' role="img" aria-labelledby="'+H([l.id,n.id].join(" ").trim())+'"':"",_+=">",_+=l.text?'<title id="'+H(l.id)+'">'+H(l.text)+"</title>":"",_+=n.text?'<description id="'+H(n.id)+'">'+H(n.text)+"</description>":"",_+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',_+='<path d="',G=0;G<g.getModuleCount();G+=1)for(j=G*o+i,L=0;L<g.getModuleCount();L+=1)g.isDark(G,L)&&(B=L*o+i,_+="M"+B+","+j+q);return _+='" stroke="transparent" fill="black"/>',_+="</svg>",_},g.createDataURL=function(o,i){o=o||2,i=typeof i>"u"?o*4:i;var n=g.getModuleCount()*o+i*2,l=i,h=n-i;return V(n,n,function(y,L){if(l<=y&&y<h&&l<=L&&L<h){var B=Math.floor((y-l)/o),G=Math.floor((L-l)/o);return g.isDark(G,B)?0:1}else return 1})},g.createImgTag=function(o,i,n){o=o||2,i=typeof i>"u"?o*4:i;var l=g.getModuleCount()*o+i*2,h="";return h+="<img",h+=' src="',h+=g.createDataURL(o,i),h+='"',h+=' width="',h+=l,h+='"',h+=' height="',h+=l,h+='"',n&&(h+=' alt="',h+=H(n),h+='"'),h+="/>",h};var H=function(o){for(var i="",n=0;n<o.length;n+=1){var l=o.charAt(n);switch(l){case"<":i+="&lt;";break;case">":i+="&gt;";break;case"&":i+="&amp;";break;case'"':i+="&quot;";break;default:i+=l;break}}return i},O=function(o){var i=1;o=typeof o>"u"?i*2:o;var n=g.getModuleCount()*i+o*2,l=o,h=n-o,y,L,B,G,j,_={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},q={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},Z="";for(y=0;y<n;y+=2){for(B=Math.floor((y-l)/i),G=Math.floor((y+1-l)/i),L=0;L<n;L+=1)j="\u2588",l<=L&&L<h&&l<=y&&y<h&&g.isDark(B,Math.floor((L-l)/i))&&(j=" "),l<=L&&L<h&&l<=y+1&&y+1<h&&g.isDark(G,Math.floor((L-l)/i))?j+=" ":j+="\u2588",Z+=o<1&&y+1>=h?q[j]:_[j];Z+=`
`}return n%2&&o>0?Z.substring(0,Z.length-n-1)+Array(n+1).join("\u2580"):Z.substring(0,Z.length-1)};return g.createASCII=function(o,i){if(o=o||1,o<2)return O(i);o-=1,i=typeof i>"u"?o*2:i;var n=g.getModuleCount()*o+i*2,l=i,h=n-i,y,L,B,G,j=Array(o+1).join("\u2588\u2588"),_=Array(o+1).join("  "),q="",Z="";for(y=0;y<n;y+=1){for(B=Math.floor((y-l)/o),Z="",L=0;L<n;L+=1)G=1,l<=L&&L<h&&l<=y&&y<h&&g.isDark(B,Math.floor((L-l)/o))&&(G=0),Z+=G?j:_;for(B=0;B<o;B+=1)q+=Z+`
`}return q.substring(0,q.length-1)},g.renderTo2dContext=function(o,i){i=i||2;for(var n=g.getModuleCount(),l=0;l<n;l++)for(var h=0;h<n;h++)o.fillStyle=g.isDark(l,h)?"black":"white",o.fillRect(l*i,h*i,i,i)},g};x.stringToBytesFuncs={default:function(v){for(var w=[],p=0;p<v.length;p+=1){var r=v.charCodeAt(p);w.push(r&255)}return w}},x.stringToBytes=x.stringToBytesFuncs.default,x.createStringToBytes=function(v,w){var p=(function(){for(var t=J(v),c=function(){var T=t.read();if(T==-1)throw"eof";return T},a=0,e={};;){var u=t.read();if(u==-1)break;var d=c(),g=c(),R=c(),f=String.fromCharCode(u<<8|d),b=g<<8|R;e[f]=b,a+=1}if(a!=w)throw a+" != "+w;return e})(),r=63;return function(t){for(var c=[],a=0;a<t.length;a+=1){var e=t.charCodeAt(a);if(e<128)c.push(e);else{var u=p[t.charAt(a)];typeof u=="number"?(u&255)==u?c.push(u):(c.push(u>>>8),c.push(u&255)):c.push(r)}}return c}};var s={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},k={L:1,M:0,Q:3,H:2},m={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},M=(function(){var v=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],w=1335,p=7973,r=21522,t={},c=function(a){for(var e=0;a!=0;)e+=1,a>>>=1;return e};return t.getBCHTypeInfo=function(a){for(var e=a<<10;c(e)-c(w)>=0;)e^=w<<c(e)-c(w);return(a<<10|e)^r},t.getBCHTypeNumber=function(a){for(var e=a<<12;c(e)-c(p)>=0;)e^=p<<c(e)-c(p);return a<<12|e},t.getPatternPosition=function(a){return v[a-1]},t.getMaskFunction=function(a){switch(a){case m.PATTERN000:return function(e,u){return(e+u)%2==0};case m.PATTERN001:return function(e,u){return e%2==0};case m.PATTERN010:return function(e,u){return u%3==0};case m.PATTERN011:return function(e,u){return(e+u)%3==0};case m.PATTERN100:return function(e,u){return(Math.floor(e/2)+Math.floor(u/3))%2==0};case m.PATTERN101:return function(e,u){return e*u%2+e*u%3==0};case m.PATTERN110:return function(e,u){return(e*u%2+e*u%3)%2==0};case m.PATTERN111:return function(e,u){return(e*u%3+(e+u)%2)%2==0};default:throw"bad maskPattern:"+a}},t.getErrorCorrectPolynomial=function(a){for(var e=S([1],0),u=0;u<a;u+=1)e=e.multiply(S([1,E.gexp(u)],0));return e},t.getLengthInBits=function(a,e){if(1<=e&&e<10)switch(a){case s.MODE_NUMBER:return 10;case s.MODE_ALPHA_NUM:return 9;case s.MODE_8BIT_BYTE:return 8;case s.MODE_KANJI:return 8;default:throw"mode:"+a}else if(e<27)switch(a){case s.MODE_NUMBER:return 12;case s.MODE_ALPHA_NUM:return 11;case s.MODE_8BIT_BYTE:return 16;case s.MODE_KANJI:return 10;default:throw"mode:"+a}else if(e<41)switch(a){case s.MODE_NUMBER:return 14;case s.MODE_ALPHA_NUM:return 13;case s.MODE_8BIT_BYTE:return 16;case s.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+e},t.getLostPoint=function(a){for(var e=a.getModuleCount(),u=0,d=0;d<e;d+=1)for(var g=0;g<e;g+=1){for(var R=0,f=a.isDark(d,g),b=-1;b<=1;b+=1)if(!(d+b<0||e<=d+b))for(var T=-1;T<=1;T+=1)g+T<0||e<=g+T||b==0&&T==0||f==a.isDark(d+b,g+T)&&(R+=1);R>5&&(u+=3+R-5)}for(var d=0;d<e-1;d+=1)for(var g=0;g<e-1;g+=1){var D=0;a.isDark(d,g)&&(D+=1),a.isDark(d+1,g)&&(D+=1),a.isDark(d,g+1)&&(D+=1),a.isDark(d+1,g+1)&&(D+=1),(D==0||D==4)&&(u+=3)}for(var d=0;d<e;d+=1)for(var g=0;g<e-6;g+=1)a.isDark(d,g)&&!a.isDark(d,g+1)&&a.isDark(d,g+2)&&a.isDark(d,g+3)&&a.isDark(d,g+4)&&!a.isDark(d,g+5)&&a.isDark(d,g+6)&&(u+=40);for(var g=0;g<e;g+=1)for(var d=0;d<e-6;d+=1)a.isDark(d,g)&&!a.isDark(d+1,g)&&a.isDark(d+2,g)&&a.isDark(d+3,g)&&a.isDark(d+4,g)&&!a.isDark(d+5,g)&&a.isDark(d+6,g)&&(u+=40);for(var P=0,g=0;g<e;g+=1)for(var d=0;d<e;d+=1)a.isDark(d,g)&&(P+=1);var I=Math.abs(100*P/e/e-50)/5;return u+=I*10,u},t})(),E=(function(){for(var v=new Array(256),w=new Array(256),p=0;p<8;p+=1)v[p]=1<<p;for(var p=8;p<256;p+=1)v[p]=v[p-4]^v[p-5]^v[p-6]^v[p-8];for(var p=0;p<255;p+=1)w[v[p]]=p;var r={};return r.glog=function(t){if(t<1)throw"glog("+t+")";return w[t]},r.gexp=function(t){for(;t<0;)t+=255;for(;t>=256;)t-=255;return v[t]},r})();function S(v,w){if(typeof v.length>"u")throw v.length+"/"+w;var p=(function(){for(var t=0;t<v.length&&v[t]==0;)t+=1;for(var c=new Array(v.length-t+w),a=0;a<v.length-t;a+=1)c[a]=v[a+t];return c})(),r={};return r.getAt=function(t){return p[t]},r.getLength=function(){return p.length},r.multiply=function(t){for(var c=new Array(r.getLength()+t.getLength()-1),a=0;a<r.getLength();a+=1)for(var e=0;e<t.getLength();e+=1)c[a+e]^=E.gexp(E.glog(r.getAt(a))+E.glog(t.getAt(e)));return S(c,0)},r.mod=function(t){if(r.getLength()-t.getLength()<0)return r;for(var c=E.glog(r.getAt(0))-E.glog(t.getAt(0)),a=new Array(r.getLength()),e=0;e<r.getLength();e+=1)a[e]=r.getAt(e);for(var e=0;e<t.getLength();e+=1)a[e]^=E.gexp(E.glog(t.getAt(e))+c);return S(a,0).mod(t)},r}var C=(function(){var v=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],w=function(t,c){var a={};return a.totalCount=t,a.dataCount=c,a},p={},r=function(t,c){switch(c){case k.L:return v[(t-1)*4+0];case k.M:return v[(t-1)*4+1];case k.Q:return v[(t-1)*4+2];case k.H:return v[(t-1)*4+3];default:return}};return p.getRSBlocks=function(t,c){var a=r(t,c);if(typeof a>"u")throw"bad rs block @ typeNumber:"+t+"/errorCorrectionLevel:"+c;for(var e=a.length/3,u=[],d=0;d<e;d+=1)for(var g=a[d*3+0],R=a[d*3+1],f=a[d*3+2],b=0;b<g;b+=1)u.push(w(R,f));return u},p})(),K=function(){var v=[],w=0,p={};return p.getBuffer=function(){return v},p.getAt=function(r){var t=Math.floor(r/8);return(v[t]>>>7-r%8&1)==1},p.put=function(r,t){for(var c=0;c<t;c+=1)p.putBit((r>>>t-c-1&1)==1)},p.getLengthInBits=function(){return w},p.putBit=function(r){var t=Math.floor(w/8);v.length<=t&&v.push(0),r&&(v[t]|=128>>>w%8),w+=1},p},F=function(v){var w=s.MODE_NUMBER,p=v,r={};r.getMode=function(){return w},r.getLength=function(a){return p.length},r.write=function(a){for(var e=p,u=0;u+2<e.length;)a.put(t(e.substring(u,u+3)),10),u+=3;u<e.length&&(e.length-u==1?a.put(t(e.substring(u,u+1)),4):e.length-u==2&&a.put(t(e.substring(u,u+2)),7))};var t=function(a){for(var e=0,u=0;u<a.length;u+=1)e=e*10+c(a.charAt(u));return e},c=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return r},ee=function(v){var w=s.MODE_ALPHA_NUM,p=v,r={};r.getMode=function(){return w},r.getLength=function(c){return p.length},r.write=function(c){for(var a=p,e=0;e+1<a.length;)c.put(t(a.charAt(e))*45+t(a.charAt(e+1)),11),e+=2;e<a.length&&c.put(t(a.charAt(e)),6)};var t=function(c){if("0"<=c&&c<="9")return c.charCodeAt(0)-48;if("A"<=c&&c<="Z")return c.charCodeAt(0)-65+10;switch(c){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+c}};return r},z=function(v){var w=s.MODE_8BIT_BYTE,p=v,r=x.stringToBytes(v),t={};return t.getMode=function(){return w},t.getLength=function(c){return r.length},t.write=function(c){for(var a=0;a<r.length;a+=1)c.put(r[a],8)},t},$=function(v){var w=s.MODE_KANJI,p=v,r=x.stringToBytesFuncs.SJIS;if(!r)throw"sjis not supported.";(function(a,e){var u=r(a);if(u.length!=2||(u[0]<<8|u[1])!=e)throw"sjis not supported."})("\u53CB",38726);var t=r(v),c={};return c.getMode=function(){return w},c.getLength=function(a){return~~(t.length/2)},c.write=function(a){for(var e=t,u=0;u+1<e.length;){var d=(255&e[u])<<8|255&e[u+1];if(33088<=d&&d<=40956)d-=33088;else if(57408<=d&&d<=60351)d-=49472;else throw"illegal char at "+(u+1)+"/"+d;d=(d>>>8&255)*192+(d&255),a.put(d,13),u+=2}if(u<e.length)throw"illegal char at "+(u+1)},c},W=function(){var v=[],w={};return w.writeByte=function(p){v.push(p&255)},w.writeShort=function(p){w.writeByte(p),w.writeByte(p>>>8)},w.writeBytes=function(p,r,t){r=r||0,t=t||p.length;for(var c=0;c<t;c+=1)w.writeByte(p[c+r])},w.writeString=function(p){for(var r=0;r<p.length;r+=1)w.writeByte(p.charCodeAt(r))},w.toByteArray=function(){return v},w.toString=function(){var p="";p+="[";for(var r=0;r<v.length;r+=1)r>0&&(p+=","),p+=v[r];return p+="]",p},w},N=function(){var v=0,w=0,p=0,r="",t={},c=function(e){r+=String.fromCharCode(a(e&63))},a=function(e){if(!(e<0)){if(e<26)return 65+e;if(e<52)return 97+(e-26);if(e<62)return 48+(e-52);if(e==62)return 43;if(e==63)return 47}throw"n:"+e};return t.writeByte=function(e){for(v=v<<8|e&255,w+=8,p+=1;w>=6;)c(v>>>w-6),w-=6},t.flush=function(){if(w>0&&(c(v<<6-w),v=0,w=0),p%3!=0)for(var e=3-p%3,u=0;u<e;u+=1)r+="="},t.toString=function(){return r},t},J=function(v){var w=v,p=0,r=0,t=0,c={};c.read=function(){for(;t<8;){if(p>=w.length){if(t==0)return-1;throw"unexpected end of file./"+t}var e=w.charAt(p);if(p+=1,e=="=")return t=0,-1;if(e.match(/^\s$/))continue;r=r<<6|a(e.charCodeAt(0)),t+=6}var u=r>>>t-8&255;return t-=8,u};var a=function(e){if(65<=e&&e<=90)return e-65;if(97<=e&&e<=122)return e-97+26;if(48<=e&&e<=57)return e-48+52;if(e==43)return 62;if(e==47)return 63;throw"c:"+e};return c},X=function(v,w){var p=v,r=w,t=new Array(v*w),c={};c.setPixel=function(d,g,R){t[g*p+d]=R},c.write=function(d){d.writeString("GIF87a"),d.writeShort(p),d.writeShort(r),d.writeByte(128),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(0),d.writeByte(255),d.writeByte(255),d.writeByte(255),d.writeString(","),d.writeShort(0),d.writeShort(0),d.writeShort(p),d.writeShort(r),d.writeByte(0);var g=2,R=e(g);d.writeByte(g);for(var f=0;R.length-f>255;)d.writeByte(255),d.writeBytes(R,f,255),f+=255;d.writeByte(R.length-f),d.writeBytes(R,f,R.length-f),d.writeByte(0),d.writeString(";")};var a=function(d){var g=d,R=0,f=0,b={};return b.write=function(T,D){if(T>>>D)throw"length over";for(;R+D>=8;)g.writeByte(255&(T<<R|f)),D-=8-R,T>>>=8-R,f=0,R=0;f=T<<R|f,R=R+D},b.flush=function(){R>0&&g.writeByte(f)},b},e=function(d){for(var g=1<<d,R=(1<<d)+1,f=d+1,b=u(),T=0;T<g;T+=1)b.add(String.fromCharCode(T));b.add(String.fromCharCode(g)),b.add(String.fromCharCode(R));var D=W(),P=a(D);P.write(g,f);var I=0,A=String.fromCharCode(t[I]);for(I+=1;I<t.length;){var U=String.fromCharCode(t[I]);I+=1,b.contains(A+U)?A=A+U:(P.write(b.indexOf(A),f),b.size()<4095&&(b.size()==1<<f&&(f+=1),b.add(A+U)),A=U)}return P.write(b.indexOf(A),f),P.write(R,f),P.flush(),D.toByteArray()},u=function(){var d={},g=0,R={};return R.add=function(f){if(R.contains(f))throw"dup key:"+f;d[f]=g,g+=1},R.size=function(){return g},R.indexOf=function(f){return d[f]},R.contains=function(f){return typeof d[f]<"u"},R};return c},V=function(v,w,p){for(var r=X(v,w),t=0;t<w;t+=1)for(var c=0;c<v;c+=1)r.setPixel(c,t,p(c,t));var a=W();r.write(a);for(var e=N(),u=a.toByteArray(),d=0;d<u.length;d+=1)e.writeByte(u[d]);return e.flush(),"data:image/gif;base64,"+e};return x})();(function(){De.stringToBytesFuncs["UTF-8"]=function(x){function s(k){for(var m=[],M=0;M<k.length;M++){var E=k.charCodeAt(M);E<128?m.push(E):E<2048?m.push(192|E>>6,128|E&63):E<55296||E>=57344?m.push(224|E>>12,128|E>>6&63,128|E&63):(M++,E=65536+((E&1023)<<10|k.charCodeAt(M)&1023),m.push(240|E>>18,128|E>>12&63,128|E>>6&63,128|E&63))}return m}return s(x)}})();(function(x){typeof define=="function"&&define.amd?define([],x):typeof _e=="object"&&(Pe.exports=x())})(function(){return De})});var Xe="kk.shipTo",ne="kk:shipto",Qe=["US","PR","GU","VI","AS","MP","UM"],le=x=>Qe.includes(String(x||"").toUpperCase()),ut="AD AE AF AG AI AL AM AO AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" ");function et(){try{let x=JSON.parse(localStorage.getItem(Xe)||"null");return x&&/^[A-Z]{2}$/.test(x.c)?x.c:null}catch{return null}}var de=()=>et()||window.__kkShipTo||null;function ye(x){let s=k=>x(k.detail.country,k.detail.previous);return window.addEventListener(ne,s),()=>window.removeEventListener(ne,s)}function ce(x,s){if(!s)return Number(x);let k=Number(x)*(1+(s.dutyRate||0)+(s.extraRate||0))+(s.perItemAud||0),m=s.roundTo>0?s.roundTo:.01;return Math.round(Math.ceil(k/m-1e-9)*m*100)/100}var pe="AUD",tt=(()=>{let x={AED:"AE",AFN:"AF",ALL:"AL",AMD:"AM",AOA:"AO",ARS:"AR",AUD:"AU CC CX KI NF NR TV",AWG:"AW",AZN:"AZ",BAM:"BA",BBD:"BB",BDT:"BD",BGN:"BG",BHD:"BH",BIF:"BI",BMD:"BM",BND:"BN",BOB:"BO",BRL:"BR",BSD:"BS",BWP:"BW",BYN:"BY",BZD:"BZ",CAD:"CA",CDF:"CD",CHF:"CH LI",CLP:"CL",CNY:"CN",COP:"CO",CRC:"CR",CUP:"CU",CVE:"CV",CZK:"CZ",DJF:"DJ",DKK:"DK FO GL",DOP:"DO",DZD:"DZ",EGP:"EG",ERN:"ER",ETB:"ET",EUR:"AD AT AX BE BL CY DE EE ES FI FR GF GP GR HR IE IT LT LU LV MC ME MF MQ MT NL PM PT RE SI SK SM VA YT",FJD:"FJ",FKP:"FK",GBP:"GB GG IM JE",GEL:"GE",GHS:"GH",GIP:"GI",GMD:"GM",GNF:"GN",GTQ:"GT",GYD:"GY",HKD:"HK",HNL:"HN",HTG:"HT",HUF:"HU",IDR:"ID",ILS:"IL PS",INR:"BT IN",IQD:"IQ",IRR:"IR",ISK:"IS",JMD:"JM",JOD:"JO",JPY:"JP",KES:"KE",KGS:"KG",KHR:"KH",KMF:"KM",KPW:"KP",KRW:"KR",KWD:"KW",KYD:"KY",KZT:"KZ",LAK:"LA",LBP:"LB",LKR:"LK",LRD:"LR",LYD:"LY",MAD:"EH MA",MDL:"MD",MGA:"MG",MKD:"MK",MMK:"MM",MNT:"MN",MOP:"MO",MRU:"MR",MUR:"MU",MVR:"MV",MWK:"MW",MXN:"MX",MYR:"MY",MZN:"MZ",NGN:"NG",NIO:"NI",NOK:"NO SJ",NPR:"NP",NZD:"CK NU NZ PN TK",OMR:"OM",PAB:"PA",PEN:"PE",PGK:"PG",PHP:"PH",PKR:"PK",PLN:"PL",PYG:"PY",QAR:"QA",RON:"RO",RSD:"RS",RUB:"RU",RWF:"RW",SAR:"SA",SBD:"SB",SCR:"SC",SDG:"SD",SEK:"SE",SGD:"SG",SHP:"SH",SLE:"SL",SOS:"SO",SRD:"SR",SSP:"SS",STN:"ST",SYP:"SY",SZL:"SZ",THB:"TH",TJS:"TJ",TMT:"TM",TND:"TN",TOP:"TO",TRY:"TR",TTD:"TT",TWD:"TW",TZS:"TZ",UAH:"UA",UGX:"UG",USD:"AS BQ EC FM GU MH MP PR PW SV TC TL UM US VG VI ZW",UYU:"UY",UZS:"UZ",VES:"VE",VND:"VN",VUV:"VU",WST:"WS",XAF:"CF CG CM GA GQ TD",XCD:"AG AI DM GD KN LC MS VC",XCG:"CW SX",XOF:"BF BJ CI GW ML NE SN TG",XPF:"NC PF WF",YER:"YE",ZAR:"LS NA ZA",ZMW:"ZM"},s={};for(let[k,m]of Object.entries(x))m.split(" ").forEach(M=>{s[M]=k});return s})(),at=x=>tt[String(x||"").toUpperCase()]||pe,rt="kk.pricing",we="kk:pricing";function nt(){try{return JSON.parse(localStorage.getItem(rt)||"null")||{}}catch{return window.__kkPricing||{}}}var Ee=()=>window.__kkPricing||nt();function Ae(x){let s=()=>x(Ee());return window.addEventListener(we,s),window.addEventListener(ne,s),()=>{window.removeEventListener(we,s),window.removeEventListener(ne,s)}}function Me(x,s=de()){let k=Ee(),m=Number(x);le(s)&&k.us&&(m=ce(m,k.us));let M=at(s);return M!==pe&&k.rates&&k.rates[M]>0?{aud:m,value:m*k.rates[M],cur:M,converted:!0}:{aud:m,value:m,cur:pe,converted:!1}}var ot=new Set(["JPY","KRW","VND","IDR","CLP","ISK","HUF","TWD"]);function Te(x,s,{cents:k=!0}={}){let m=ot.has(s)||!k,M;try{M=new Intl.NumberFormat("en-AU",{style:"currency",currency:s,currencyDisplay:"narrowSymbol",minimumFractionDigits:m?0:2,maximumFractionDigits:m?0:2}).format(m?Math.round(x):x)}catch{M="$"+Number(x).toFixed(m?0:2)}return M.replace(/\.00(?!\d)/,"")}var Se=`kk-home[part="page"]{--ink:#060506;--card:#0F0A1C;--card2:#160E2A;--deep:#120A22;--line:rgba(159,125,232,.24);--line2:rgba(159,125,232,.45);--lav:#C9B4FF;--soft:#C8BFDB;--text:#E4DDF3;--btn:#8858ED;--pink:#FF7AB6;--gold:#FFC64D;--green:#6BE39A;
  --h:Montserrat,"Helvetica Neue",Arial,sans-serif;color-scheme:dark}
kk-home[part="page"] *{box-sizing:border-box;min-width:0}
kk-home[part="page"]{scroll-behavior:smooth;}
kk-home[part="page"]{margin:0;background:var(--ink);color:#fff;font:17px/1.55 Assistant,"Helvetica Neue",Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:clip}
kk-home[part="page"] img{display:block;max-width:100%}
kk-home[part="page"] a{color:inherit}
kk-home[part="page"] button{font:inherit;color:inherit;cursor:pointer}
kk-home[part="page"] h1,kk-home[part="page"] h2,kk-home[part="page"] h3{font-family:var(--h);margin:0;line-height:1.05;text-wrap:balance}
kk-home[part="page"] h2{font-size:clamp(30px,4.2vw,48px);font-weight:900;text-transform:uppercase;letter-spacing:-.01em}
kk-home[part="page"] .wrap{max-width:1280px;margin:0 auto;padding:0 max(4vw,16px)}
kk-home[part="page"] .band{padding:clamp(56px,7vw,104px) 0}
kk-home[part="page"] .eyebrow{font-family:var(--h);font-weight:800;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--lav);margin:0 0 12px}
kk-home[part="page"] .lede{color:var(--soft);max-width:58ch;margin:14px 0 0}
kk-home[part="page"] .head{display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap;margin-bottom:32px}
kk-home[part="page"] .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 26px;border-radius:999px;border:0;background:var(--btn);color:#fff;font-family:var(--h);font-weight:800;font-size:15px;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;transition:transform .15s,background .15s}
kk-home[part="page"] .btn:hover{background:#9a6cff;transform:translateY(-2px)}
kk-home[part="page"] .btn.ghost{background:transparent;border:2px solid var(--line2)}
kk-home[part="page"] .btn.ghost:hover{border-color:var(--lav);background:rgba(136,88,237,.12)}
kk-home[part="page"] .btn:focus-visible,kk-home[part="page"] .chip:focus-visible,kk-home[part="page"] .sw:focus-visible,kk-home[part="page"] a:focus-visible,kk-home[part="page"] summary:focus-visible{outline:3px solid #fff;outline-offset:3px}
kk-home[part="page"] .link{font-family:var(--h);font-weight:800;font-size:14px;letter-spacing:.06em;text-transform:uppercase;color:var(--lav);text-decoration:none}
kk-home[part="page"] .link:hover{color:#fff}
kk-home[part="page"] .sample{font-size:13px;color:var(--soft)}
kk-home[part="page"] .strip{background:linear-gradient(90deg,#2a1260,#4B23A1 50%,#2a1260);font-size:14px;font-weight:600;color:#eee6ff}
kk-home[part="page"] .strip .wrap{display:flex;justify-content:center;gap:28px;flex-wrap:wrap;padding-block:8px}
kk-home[part="page"] .strip span{display:inline-flex;align-items:center;gap:8px;white-space:nowrap}
kk-home[part="page"] .strip svg{width:16px;height:16px;color:var(--gold)}
kk-home[part="page"] header.top{position:sticky;top:0;z-index:20;background:rgba(6,5,6,.86);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
kk-home[part="page"] header.top .wrap{display:flex;align-items:center;gap:28px;min-height:72px}
kk-home[part="page"] .logo img{height:34px;width:auto}
kk-home[part="page"] nav.main{display:flex;gap:22px;margin-left:auto;flex-wrap:wrap}
kk-home[part="page"] .brand{display:flex;flex-direction:column;gap:6px;padding-block:8px}
kk-home[part="page"] .soc{display:flex;gap:4px;flex-wrap:wrap}
kk-home[part="page"] .soc a{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;color:#fff;background:rgba(255,255,255,.08);transition:background .15s,transform .15s}
kk-home[part="page"] .soc a:hover{background:var(--btn);transform:translateY(-2px)}
kk-home[part="page"] .soc svg{width:15px;height:15px}
kk-home[part="page"] .soc.big{gap:8px;margin:2px 0 6px}
kk-home[part="page"] .soc.big a{width:44px;height:44px}
kk-home[part="page"] .soc.big svg{width:20px;height:20px}
kk-home[part="page"] .follow{margin:18px 0 8px;font-family:var(--h);font-weight:800;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--lav)}
kk-home[part="page"] nav.main a{text-decoration:none;font-weight:700;color:var(--text)}
kk-home[part="page"] nav.main a:hover{color:#fff}
kk-home[part="page"] .icons{display:flex;align-items:center;gap:6px}
kk-home[part="page"] .ib{width:44px;height:44px;border-radius:12px;border:1px solid transparent;background:none;display:grid;place-items:center;position:relative}
kk-home[part="page"] .ib:hover{border-color:var(--line2)}
kk-home[part="page"] .ib svg{width:22px;height:22px}
kk-home[part="page"] .ib b{position:absolute;top:4px;right:3px;min-width:18px;height:18px;border-radius:9px;background:var(--pink);color:#1a0820;font-size:11px;display:grid;place-items:center}
kk-home[part="page"] .aud{font-weight:700;font-size:14px;padding:6px 10px;border:1px solid var(--line2);border-radius:10px;white-space:nowrap}
kk-home[part="page"] .menu{display:none}
kk-home[part="page"] .hero{position:relative;overflow:hidden;background:radial-gradient(1200px 700px at 78% 40%,#3b1d86 0%,#1c0d3d 45%,var(--ink) 75%)}
kk-home[part="page"] .hero .wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);gap:clamp(24px,4vw,64px);align-items:center;padding-block:clamp(40px,6vw,80px)}
kk-home[part="page"] .hero h1{font-size:clamp(44px,6.4vw,84px);font-weight:900;text-transform:uppercase;letter-spacing:-.02em}
kk-home[part="page"] .hero h1 em{font-style:normal;color:transparent;background:linear-gradient(90deg,var(--lav),var(--pink));-webkit-background-clip:text;background-clip:text}
kk-home[part="page"] .hero .lede{font-size:clamp(17px,1.5vw,20px)}
kk-home[part="page"] .cta{display:flex;gap:14px;flex-wrap:wrap;margin-top:28px}
kk-home[part="page"] .proof{display:flex;align-items:center;gap:14px;margin-top:26px;flex-wrap:wrap}
kk-home[part="page"] .stars{color:var(--gold);letter-spacing:2px;font-size:18px}
kk-home[part="page"] .proof strong{font-family:var(--h);font-weight:900;font-size:20px}
kk-home[part="page"] .proof span{color:var(--soft)}
kk-home[part="page"] .proof .stars{color:var(--gold)}
kk-home[part="page"] .trust{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 22px;margin-top:30px;padding-top:26px;border-top:1px solid var(--line)}
kk-home[part="page"] .trust div{display:flex;gap:10px;align-items:center;font-weight:600;color:var(--text);font-size:15px}
kk-home[part="page"] .trust svg{flex:none;width:28px;height:28px;padding:5px;border-radius:9px;background:rgba(136,88,237,.18);color:var(--lav)}
kk-home[part="page"] .stagebox{position:relative;border-radius:28px;background:linear-gradient(180deg,rgba(28,13,61,.9),rgba(15,10,28,.95));border:1px solid var(--line2);box-shadow:0 30px 80px rgba(80,30,180,.35);overflow:hidden}
kk-home[part="page"] .stage{position:relative;height:clamp(380px,46vw,560px)}
kk-home[part="page"] .stage kk-toy-viewer{position:absolute;inset:0;min-height:0;--kk-accent:var(--pink)}
kk-home[part="page"] .tag3d{position:absolute;left:18px;top:18px;z-index:2;font-family:var(--h);font-weight:800;font-size:12px;letter-spacing:.12em;text-transform:uppercase;padding:8px 12px;border-radius:999px;background:rgba(6,5,6,.6);border:1px solid var(--line2)}
kk-home[part="page"] .nameplate{position:absolute;right:18px;top:18px;z-index:2;text-align:right}
kk-home[part="page"] .nameplate b{display:block;font-family:var(--h);font-weight:900;font-size:clamp(24px,2.6vw,34px);letter-spacing:-.01em;text-transform:uppercase;line-height:1}
kk-home[part="page"] .nameplate span{color:var(--lav);font-weight:700}
kk-home[part="page"] .nameplate a{display:inline-block;margin-top:10px}
kk-home[part="page"] .panel{padding:18px 20px 20px;border-top:1px solid var(--line);display:grid;gap:14px;background:rgba(6,5,6,.35)}
kk-home[part="page"] .prow{display:grid;grid-template-columns:92px minmax(0,1fr);gap:12px;align-items:center}
kk-home[part="page"] .plabel{font-family:var(--h);font-weight:800;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--soft)}
kk-home[part="page"] .chips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:2px}
kk-home[part="page"] .chips::-webkit-scrollbar{display:none}
kk-home[part="page"] .cscroll{display:flex;align-items:center;gap:6px;min-width:0}
kk-home[part="page"] .cscroll .chips{flex:1;min-width:0;cursor:grab;-webkit-mask:linear-gradient(90deg,transparent 0,#000 18px,#000 calc(100% - 18px),transparent 100%);mask:linear-gradient(90deg,transparent 0,#000 18px,#000 calc(100% - 18px),transparent 100%);padding:2px 10px}
kk-home[part="page"] .cscroll .chips.dragging{cursor:grabbing}
kk-home[part="page"] .cscroll .chips.dragging .chip{pointer-events:none}
kk-home[part="page"] .cs{flex:none;width:36px;height:36px;border-radius:50%;border:0;background:#fff;color:#2a1260;display:grid;place-items:center;box-shadow:0 4px 14px rgba(0,0,0,.45);transition:opacity .2s,transform .15s}
kk-home[part="page"] .cs:hover{transform:scale(1.08)}
kk-home[part="page"] .cs svg{width:18px;height:18px}
kk-home[part="page"] .cs[disabled]{opacity:.2;pointer-events:none}
@media (pointer:coarse){kk-home[part="page"] .cs{display:none}}
kk-home[part="page"] .chip{flex:none;min-height:40px;padding:0 14px;border-radius:999px;border:1.5px solid var(--line2);background:transparent;font-weight:700;font-size:15px;white-space:nowrap}
kk-home[part="page"] .chip:hover{border-color:var(--lav)}
kk-home[part="page"] .chip .ci{width:24px;height:22px;object-fit:contain;margin:0 7px 0 -4px;vertical-align:-6px}
kk-home[part="page"] .chip[aria-pressed="true"] .ci{filter:brightness(0) saturate(100%) invert(9%) sepia(42%) saturate(3000%) hue-rotate(245deg)}
kk-home[part="page"] .stchar{position:absolute;left:18px;bottom:16px;z-index:2;width:clamp(84px,11vw,132px);height:clamp(84px,11vw,132px);object-fit:contain;object-position:left bottom;pointer-events:none;filter:drop-shadow(0 6px 18px rgba(0,0,0,.45));opacity:.95}
kk-home[part="page"] .stchar.in{animation:stin .5s cubic-bezier(.2,.9,.3,1.3)}
@keyframes stin{from{opacity:0;transform:translateY(10px) scale(.9)}}
@media (prefers-reduced-motion:reduce){kk-home[part="page"] .stchar.in{animation:none}}
kk-home[part="page"] .card .meta{position:relative}
kk-home[part="page"] .card .kc{position:absolute;right:14px;bottom:14px;width:58px;height:58px;object-fit:contain;object-position:right bottom;opacity:.92;pointer-events:none}
kk-home[part="page"] .chip[aria-pressed="true"]{background:#fff;color:#150a33;border-color:#fff}
kk-home[part="page"] .sws{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
kk-home[part="page"] .sw{width:34px;height:34px;border-radius:50%;border:2px solid rgba(255,255,255,.25);padding:0;position:relative}
kk-home[part="page"] .sw[aria-pressed="true"]{border-color:#fff;box-shadow:0 0 0 3px rgba(255,255,255,.25)}
kk-home[part="page"] .sw.none{background:conic-gradient(from 45deg,#2a2240 0 25%,#3a3058 0 50%,#2a2240 0 75%,#3a3058 0)}
kk-home[part="page"] .sw.none::after{content:"";position:absolute;left:50%;top:4px;bottom:4px;width:2px;background:#ff7ab6;transform:rotate(45deg)}
kk-home[part="page"] .shuffle{min-height:40px;padding:0 14px;border-radius:999px;border:0;background:linear-gradient(90deg,#8858ED,#FF7AB6);font-weight:800;font-size:14px;display:inline-flex;gap:8px;align-items:center;margin-left:auto}
kk-home[part="page"] .shuffle svg{width:18px;height:18px}
kk-home[part="page"] .pourname{font-size:14px;color:var(--soft)}
kk-home[part="page"] .pourname b{color:#fff}
kk-home[part="page"] .cats{background:linear-gradient(180deg,var(--ink),#1a0b3a 50%,var(--ink))}
kk-home[part="page"] .archwrap{position:relative}
kk-home[part="page"] .arches{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(180px,1fr);gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;padding:8px 2px 8px;scrollbar-width:none;overscroll-behavior-x:contain}
kk-home[part="page"] .arches::-webkit-scrollbar{display:none}
kk-home[part="page"] .arches.dragging{scroll-snap-type:none;cursor:grabbing}
kk-home[part="page"] .arches.dragging .arch{pointer-events:none}
kk-home[part="page"] .arr{position:absolute;top:50%;z-index:4;width:52px;height:52px;margin-top:-26px;border-radius:50%;border:0;background:#fff;color:#2a1260;display:grid;place-items:center;box-shadow:0 8px 24px rgba(0,0,0,.5);transition:opacity .2s,transform .15s}
kk-home[part="page"] .arr:hover{transform:scale(1.08)}
kk-home[part="page"] .arr svg{width:24px;height:24px}
kk-home[part="page"] .arr.prev{left:-26px}
kk-home[part="page"] .arr.next{right:-26px}
kk-home[part="page"] .arr[disabled]{opacity:0;pointer-events:none}
kk-home[part="page"] .arch{scroll-snap-align:start;position:relative;display:flex;flex-direction:column;justify-content:space-between;aspect-ratio:3/4.6;border-radius:999px 999px 28px 28px;background:linear-gradient(180deg,#9b6dff,#6a3fd6 70%,#5430b8);text-decoration:none;overflow:hidden;isolation:isolate;transition:transform .2s}
kk-home[part="page"] .arch::before{content:"";position:absolute;inset:6px;border-radius:999px 999px 24px 24px;border:1.5px solid rgba(255,255,255,.28);z-index:2;pointer-events:none}
kk-home[part="page"] .arch:hover{transform:translateY(-6px)}
kk-home[part="page"] .arch img{position:absolute;inset:16% 6% 18%;width:88%;height:66%;object-fit:contain;filter:drop-shadow(0 14px 18px rgba(20,0,60,.55));transition:transform .3s}
kk-home[part="page"] .arch:hover img{transform:scale(1.07) rotate(-3deg)}
kk-home[part="page"] .arch b{position:relative;z-index:3;margin:auto 0 0;padding:14px 16px 18px;font-family:var(--h);font-weight:900;font-size:17px;text-transform:uppercase;letter-spacing:.02em;background:linear-gradient(0deg,rgba(40,14,100,.92),transparent)}
kk-home[part="page"] .arch small{display:block;font-family:Assistant,sans-serif;font-weight:600;font-size:13px;letter-spacing:0;text-transform:none;color:#eadfff}
kk-home[part="page"] .bento{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));grid-auto-rows:minmax(190px,auto);gap:16px}
kk-home[part="page"] .tile{position:relative;border-radius:24px;overflow:hidden;background:#111;border:1px solid var(--line);display:flex;flex-direction:column;justify-content:flex-end;padding:24px;text-decoration:none;isolation:isolate;min-height:240px}
kk-home[part="page"] .tile>img.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;transition:transform .5s}
kk-home[part="page"] .tile:hover>img.bg{transform:scale(1.04)}
kk-home[part="page"] .tile::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(0deg,rgba(6,5,6,.88) 8%,rgba(6,5,6,.15) 60%,transparent)}
kk-home[part="page"] .tile .rib{position:absolute;left:20px;top:20px;font-family:var(--h);font-weight:800;font-size:12px;letter-spacing:.1em;text-transform:uppercase;padding:7px 12px;border-radius:999px;background:var(--pink);color:#1a0820}
kk-home[part="page"] .tile .rib.gold{background:var(--gold)}
kk-home[part="page"] .tile .rib.green{background:var(--green)}
kk-home[part="page"] .tile h3{font-size:clamp(24px,2.6vw,36px);font-weight:900;text-transform:uppercase}
kk-home[part="page"] .tile p{margin:6px 0 12px;color:var(--text);max-width:44ch}
kk-home[part="page"] .t-knots{grid-column:span 4;grid-row:span 2;min-height:420px}
kk-home[part="page"] .t-knots>img.bg{object-position:50% 70%}
kk-home[part="page"] .t-cyber{grid-column:span 2;grid-row:span 2}
kk-home[part="page"] .t-cyber .fg{position:absolute;left:50%;top:5%;transform:translateX(-50%);height:52%;width:auto;max-width:none;z-index:-1;filter:drop-shadow(0 20px 24px #000);clip-path:inset(0 0 14% 0)}
kk-home[part="page"] .t-tiamat{grid-column:span 2}
kk-home[part="page"] .t-sole{grid-column:span 2}
kk-home[part="page"] .t-soda{grid-column:span 2}
kk-home[part="page"] .t-tiamat>img.bg{object-position:70% 50%}
kk-home[part="page"] .filters{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:26px}
kk-home[part="page"] .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:18px}
kk-home[part="page"] .card{position:relative;border-radius:22px;padding:2px;background:linear-gradient(160deg,var(--line2),rgba(159,125,232,.08) 50%,var(--line2));text-decoration:none;transition:transform .2s}
kk-home[part="page"] .card:hover{transform:translateY(-4px);background:linear-gradient(160deg,#ff7ab6,#8858ED 40%,#46e0ff 70%,#ffc64d)}
kk-home[part="page"] .card-in{border-radius:20px;background:var(--card);overflow:hidden;height:100%;display:flex;flex-direction:column}
kk-home[part="page"] .card .ph{position:relative;aspect-ratio:1;background:#0b0614}
kk-home[part="page"] .card .ph img{width:100%;height:100%;object-fit:cover}
kk-home[part="page"] .card .rb{position:absolute;left:12px;top:12px;font-family:var(--h);font-weight:800;font-size:11px;letter-spacing:.1em;text-transform:uppercase;padding:6px 10px;border-radius:999px;background:var(--pink);color:#1a0820}
kk-home[part="page"] .card .rb.gold{background:var(--gold)}
kk-home[part="page"] .card .rb.sale{background:var(--green)}
kk-home[part="page"] .card .ar{position:absolute;right:12px;top:12px;font-family:var(--h);font-weight:800;font-size:11px;letter-spacing:.08em;padding:6px 9px;border-radius:8px;background:rgba(6,5,6,.72);border:1px solid var(--line2)}
kk-home[part="page"] .card .meta{padding:16px 18px 18px;display:flex;flex-direction:column;gap:4px;flex:1}
kk-home[part="page"] .card b{font-family:var(--h);font-weight:900;font-size:20px;text-transform:uppercase;line-height:1.1}
kk-home[part="page"] .card .sub{color:var(--lav);font-weight:700}
kk-home[part="page"] .card .price{margin-top:auto;padding-top:10px;font-weight:700;color:var(--text)}
kk-home[part="page"] .card .price small{color:var(--soft);font-weight:600}
kk-home[part="page"] .empty{color:var(--soft)}
kk-home[part="page"] .scale{background:radial-gradient(900px 500px at 50% 100%,#2a1260,transparent 70%),var(--ink)}
kk-home[part="page"] .scalebar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:22px}
kk-home[part="page"] .lineup{position:relative;border-radius:24px;border:1px solid var(--line);background:linear-gradient(180deg,#0f0a1c,#160e2a);padding:28px 18px 0 62px;overflow-x:auto;scrollbar-width:none;overscroll-behavior-x:contain}
kk-home[part="page"] .lineup::-webkit-scrollbar{display:none}
kk-home[part="page"] .lineup.more{cursor:ew-resize}
kk-home[part="page"] .rows{position:relative;height:460px;display:flex;align-items:flex-end;gap:var(--gap,18px);padding:0 10px;width:max-content;min-width:100%}
kk-home[part="page"] .ruler{position:absolute;left:-50px;top:0;bottom:0;width:46px}
kk-home[part="page"] .ruler i{position:absolute;right:0;left:0;white-space:nowrap;border-top:1px solid rgba(201,180,255,.35);font-style:normal;font-size:12px;color:var(--soft);text-align:right;padding-right:6px;transform:translateY(-1px)}
kk-home[part="page"] .gridl{position:absolute;left:0;right:0;border-top:1px dashed rgba(159,125,232,.16)}
kk-home[part="page"] .toy{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;flex:none;height:100%;cursor:default}
kk-home[part="page"] .toy img{width:auto;filter:drop-shadow(0 0 1px rgba(255,255,255,.4));transition:height .45s cubic-bezier(.2,.8,.2,1),filter .2s}
kk-home[part="page"] .toy.g0 img{filter:drop-shadow(0 0 0 transparent) brightness(0) invert(78%) sepia(30%) saturate(900%) hue-rotate(215deg)}
kk-home[part="page"] .toy:hover img,kk-home[part="page"] .toy:focus-within img{filter:brightness(0) invert(70%) sepia(80%) saturate(2000%) hue-rotate(290deg) drop-shadow(0 0 12px rgba(255,122,182,.6))}
kk-home[part="page"] .can{width:calc(6.6 * var(--pc));height:calc(11.5 * var(--pc));border-radius:10px 10px 6px 6px;background:linear-gradient(90deg,#8d939c,#d7dbe1 40%,#9ea3ab);position:relative;transition:all .45s}
kk-home[part="page"] .can::before{content:"";position:absolute;left:12%;right:12%;top:-5px;height:7px;border-radius:4px;background:#b9bec6}
kk-home[part="page"] .lbl{position:absolute;bottom:-44px;left:50%;transform:translateX(-50%);text-align:center;white-space:nowrap;font-size:11.5px;line-height:1.25;color:var(--soft)}
kk-home[part="page"] .lbl b{display:block;font-family:var(--h);font-weight:800;color:#fff;font-size:12px;letter-spacing:.04em;text-transform:uppercase}
kk-home[part="page"] .floor{height:56px}
kk-home[part="page"] .scalenote{margin-top:14px;font-size:14px;color:var(--soft)}
kk-home[part="page"] .lab{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,4vw,56px);align-items:center}
kk-home[part="page"] .fam{display:grid;gap:18px;margin-top:26px}
kk-home[part="page"] .fam h3{font-size:14px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--lav);margin-bottom:8px}
kk-home[part="page"] .dots{display:flex;flex-wrap:wrap;gap:8px}
kk-home[part="page"] .dot{width:30px;height:30px;border-radius:50%;border:2px solid rgba(255,255,255,.18)}
kk-home[part="page"] .dot.gl{background-image:radial-gradient(rgba(255,255,255,.75) 1px,transparent 1.4px),radial-gradient(rgba(255,255,255,.5) 1px,transparent 1.4px);background-size:7px 7px,9px 9px;background-position:0 0,3px 4px}
kk-home[part="page"] .dot.uv{box-shadow:0 0 12px currentColor}
kk-home[part="page"] .chart{border-radius:22px;overflow:hidden;border:1px solid var(--line);transform:rotate(1.5deg);box-shadow:0 30px 60px rgba(0,0,0,.5)}
kk-home[part="page"] .split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,4vw,56px);align-items:center}
kk-home[part="page"] .phone{border-radius:28px;overflow:hidden;border:1px solid var(--line2);box-shadow:0 30px 70px rgba(70,30,160,.4)}
kk-home[part="page"] .steps{list-style:none;padding:0;margin:26px 0 0;display:grid;gap:14px;counter-reset:s}
kk-home[part="page"] .steps li{display:grid;grid-template-columns:44px minmax(0,1fr);gap:14px;align-items:start;color:var(--text)}
kk-home[part="page"] .steps li::before{counter-increment:s;content:counter(s);width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:var(--btn);font-family:var(--h);font-weight:900;font-size:18px;color:#fff}
kk-home[part="page"] .steps b{color:#fff}
kk-home[part="page"] .made{position:relative;background:#140a2c;overflow:hidden}
kk-home[part="page"] .made .drip{position:absolute;left:0;top:-2px;width:100%;height:auto;max-width:none;z-index:0;pointer-events:none}
kk-home[part="page"] .made .wrap{position:relative;z-index:1;padding-top:clamp(60px,9vw,130px)}
kk-home[part="page"] .made h2,kk-home[part="page"] .made .lede,kk-home[part="page"] .made .eyebrow{text-shadow:0 2px 14px rgba(20,8,50,.75)}
kk-home[part="page"] .made .eyebrow{color:#fff}
kk-home[part="page"] .facts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:34px}
kk-home[part="page"] .fact{border-radius:20px;background:rgba(6,5,6,.45);border:1px solid var(--line);padding:22px}
kk-home[part="page"] .fact svg{width:34px;height:34px;color:var(--gold);margin-bottom:42px}
@media (max-width:600px){kk-home[part="page"] .fact svg{margin-bottom:0}}
kk-home[part="page"] .fact b{display:block;font-family:var(--h);font-weight:900;font-size:19px;text-transform:uppercase;margin:12px 0 6px;line-height:1.1}
kk-home[part="page"] .fact p{margin:0;color:var(--soft);font-size:16px}
kk-home[part="page"] .score{display:flex;align-items:center;gap:16px}
kk-home[part="page"] .score .big{font-family:var(--h);font-weight:900;font-size:56px;line-height:1}
kk-home[part="page"] .revs{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(290px,360px);gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:16px;scrollbar-width:thin;scrollbar-color:var(--btn) transparent}
kk-home[part="page"] .rev{scroll-snap-align:start;border-radius:22px;background:var(--card);border:1px solid var(--line);padding:22px;display:flex;flex-direction:column;gap:10px}
kk-home[part="page"] .rev h3{font-size:18px;font-weight:800}
kk-home[part="page"] .rev p{margin:0;color:var(--text)}
kk-home[part="page"] .rev footer{margin-top:auto;display:flex;justify-content:space-between;gap:10px;font-size:14px;color:var(--soft);padding-top:8px;border-top:1px solid var(--line)}
kk-home[part="page"] .rev footer a{color:var(--lav);font-weight:700;text-decoration:none}
kk-home[part="page"] .ver{color:var(--green);font-weight:700;font-size:13px}
kk-home[part="page"] .navbtns{display:flex;gap:8px}
kk-home[part="page"] .navbtns button{width:48px;height:48px;border-radius:50%;border:1.5px solid var(--line2);background:none}
kk-home[part="page"] .navbtns button:hover{border-color:var(--lav)}
kk-home[part="page"] .duo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
kk-home[part="page"] .promo{position:relative;border-radius:26px;overflow:hidden;padding:clamp(26px,3vw,40px);background:linear-gradient(140deg,#4B23A1,#22104a);border:1px solid var(--line2);min-height:300px;display:flex;flex-direction:column;justify-content:flex-end;isolation:isolate}
kk-home[part="page"] .promo img{position:absolute;right:-10%;top:-16%;width:70%;z-index:-1;transform:rotate(-6deg);opacity:.55}
kk-home[part="page"] .promo.vote{background:linear-gradient(140deg,#1d4a3a,#0f1f1a)}
kk-home[part="page"] .promo.vote img{width:30%;right:4%;top:8%;transform:none;opacity:.9}
kk-home[part="page"] .promo.vote h3,kk-home[part="page"] .promo.vote p{max-width:62%}
kk-home[part="page"] .promo h3{font-size:clamp(26px,2.8vw,38px);font-weight:900;text-transform:uppercase}
kk-home[part="page"] .promo p{color:var(--text);max-width:40ch;margin:8px 0 18px}
kk-home[part="page"] .join{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
kk-home[part="page"] .jbox{border-radius:24px;border:1px solid var(--line);background:var(--card);padding:clamp(24px,3vw,36px)}
kk-home[part="page"] .jbox h3{font-size:clamp(22px,2.2vw,30px);font-weight:900;text-transform:uppercase}
kk-home[part="page"] .jbox p{color:var(--soft)}
kk-home[part="page"] form.sub{display:flex;gap:10px;flex-wrap:wrap;margin-top:8px}
kk-home[part="page"] form.sub label{flex:1 1 220px;display:flex;flex-direction:column;gap:6px;font-weight:700;font-size:14px;color:var(--text)}
kk-home[part="page"] form.sub input{min-height:52px;border-radius:14px;border:1.5px solid var(--line2);background:#0b0614;color:#fff;padding:0 16px;font:inherit;font-size:16px}
kk-home[part="page"] form.sub input:focus{outline:3px solid var(--lav);outline-offset:1px}
kk-home[part="page"] form.sub .btn{align-self:flex-end}
kk-home[part="page"] .thanks{color:var(--green);font-weight:700;margin:10px 0 0}
kk-home[part="page"] .faq{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(24px,4vw,64px)}
kk-home[part="page"] details{border-bottom:1px solid var(--line)}
kk-home[part="page"] summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;gap:16px;align-items:center;padding:20px 4px;font-family:var(--h);font-weight:800;font-size:18px}
kk-home[part="page"] summary::-webkit-details-marker{display:none}
kk-home[part="page"] summary::after{content:"+";flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;border:1.5px solid var(--line2);font-size:20px;color:var(--lav);transition:transform .2s}
kk-home[part="page"] details[open] summary::after{transform:rotate(45deg)}
kk-home[part="page"] details p{margin:0 4px 20px;color:var(--text);max-width:70ch}
kk-home[part="page"] footer.site{border-top:1px solid var(--line);background:#09060f;padding:56px 0 30px}
kk-home[part="page"] .fcols{display:grid;grid-template-columns:1.3fr repeat(3,minmax(0,1fr));gap:28px}
kk-home[part="page"] .fcols h4{font-family:var(--h);font-weight:800;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--lav);margin:0 0 12px}
kk-home[part="page"] .fcols ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
kk-home[part="page"] .fcols a{text-decoration:none;color:var(--text)}
kk-home[part="page"] .fcols a:hover{color:#fff}
kk-home[part="page"] .mono{width:88px;margin-bottom:14px}
kk-home[part="page"] .fine{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;padding-top:20px;font-size:14px;color:var(--soft)}
kk-home[part="page"] .fline{position:relative;height:3px;border-radius:3px;background:#8858ED;margin-top:40px}
kk-home[part="page"] .sleepy{position:absolute;right:3%;bottom:-2px;width:250px;height:auto;pointer-events:none;user-select:none}
@media (max-width:1100px){kk-home[part="page"] .fline{margin-top:150px}
kk-home[part="page"] .sleepy{width:220px;right:4%}}
@media (max-width:560px){kk-home[part="page"] .fline{margin-top:120px}
kk-home[part="page"] .sleepy{width:180px;right:2%}}
kk-home[part="page"] .ausmade{display:inline-flex;gap:12px;align-items:center;padding:8px 16px 8px 8px;border-radius:12px;border:1px solid var(--line2);font-weight:700;font-size:14px;margin-top:16px}
kk-home[part="page"] .aum{display:block;object-fit:contain;flex:none;filter:drop-shadow(0 3px 8px rgba(0,0,0,.35))}
kk-home[part="page"] .trust .aum{width:46px;height:41px}
kk-home[part="page"] .trust .t-au{grid-column:1/-1}
kk-home[part="page"] .fact.au .aum{width:80px;height:72px}
kk-home[part="page"] .ausmade .aum{width:54px;height:48px}
kk-home[part="page"] .rise{opacity:0;transform:translateY(18px);transition:opacity .6s,transform .6s}
kk-home[part="page"] .rise.in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){kk-home[part="page"] *{transition:none!important;scroll-behavior:auto!important}
kk-home[part="page"] .rise{opacity:1;transform:none}}
@media (max-width:1380px){kk-home[part="page"] .arr.prev{left:6px}
kk-home[part="page"] .arr.next{right:6px}}
@media (max-width:980px){kk-home[part="page"] .hero .wrap,kk-home[part="page"] .lab,kk-home[part="page"] .split,kk-home[part="page"] .faq{grid-template-columns:minmax(0,1fr)}
kk-home[part="page"] .bento{grid-template-columns:repeat(2,minmax(0,1fr))}
kk-home[part="page"] .t-knots{grid-column:span 2;min-height:340px}
kk-home[part="page"] .t-cyber{grid-column:span 2;grid-row:auto;min-height:300px}
kk-home[part="page"] .t-tiamat,kk-home[part="page"] .t-sole,kk-home[part="page"] .t-soda{grid-column:span 1}
kk-home[part="page"] .facts{grid-template-columns:repeat(2,minmax(0,1fr))}
kk-home[part="page"] .fcols{grid-template-columns:repeat(2,minmax(0,1fr))}
kk-home[part="page"] nav.main{display:none}
kk-home[part="page"] .menu{display:grid}
kk-home[part="page"] .brand .soc{display:none}
kk-home[part="page"] .icons{margin-left:auto}
kk-home[part="page"] .duo,kk-home[part="page"] .join{grid-template-columns:minmax(0,1fr)}

}
@media (max-width:600px){kk-home[part="page"]{font-size:16px}
kk-home[part="page"] .strip .wrap{gap:4px 16px;font-size:13px}
kk-home[part="page"] .strip span:nth-child(3){display:none}
kk-home[part="page"] .logo img{height:26px}
kk-home[part="page"] .aud{display:none}
kk-home[part="page"] .trust{grid-template-columns:minmax(0,1fr)}
kk-home[part="page"] .prow{grid-template-columns:minmax(0,1fr);gap:8px}
kk-home[part="page"] .stage{height:420px}
kk-home[part="page"] .nameplate b{font-size:22px}
kk-home[part="page"] .bento{grid-template-columns:minmax(0,1fr)}
kk-home[part="page"] .t-tiamat,kk-home[part="page"] .t-sole,kk-home[part="page"] .t-soda,kk-home[part="page"] .t-knots,kk-home[part="page"] .t-cyber{grid-column:span 1}
kk-home[part="page"] .grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
kk-home[part="page"] .card b{font-size:16px}
kk-home[part="page"] .card .meta{padding:12px}
kk-home[part="page"] .card .kc{width:40px;height:40px;right:10px;bottom:10px}
kk-home[part="page"] .facts{grid-template-columns:minmax(0,1fr)}
kk-home[part="page"] .fcols{grid-template-columns:minmax(0,1fr)}
kk-home[part="page"] .arches{grid-auto-columns:minmax(150px,46%)}
kk-home[part="page"] .arr{display:none}
kk-home[part="page"] .shuffle{margin-left:0}
kk-home[part="page"] .tag3d{top:auto;bottom:14px;left:14px;font-size:11px}
kk-home[part="page"] .nameplate{left:14px;right:14px;top:14px}
kk-home[part="page"] .card .ar{display:none}
kk-home[part="page"] .arch b{font-size:14px;padding:12px 12px 16px}

}
kk-home[part="page"] .score .big{flex:none}
kk-home[part="page"] .score>span:last-child{min-width:0}
@media (max-width:760px){kk-home[part="page"] .score{gap:12px}
kk-home[part="page"] .score .big{font-size:44px}}
@media (max-width:760px){kk-home[part="page"] summary{font-size:14px;padding:13px 2px;gap:12px}
kk-home[part="page"] summary::after{width:26px;height:26px;font-size:16px}
kk-home[part="page"] details p{font-size:14px;margin:0 2px 14px}}
kk-home[part="page"]{display:block;width:100%;position:relative}
kk-home[part="page"] [id]{scroll-margin-top:110px}

kk-home[part="page"] .panel .prow.choose{display:block;padding-top:6px}kk-home[part="page"] .panel .prow.choose .btn{display:flex;width:100%}@media (max-width:560px){kk-home[part="page"] .panel .prow.choose .btn{font-size:13px;padding:0 12px;white-space:nowrap;min-height:46px}}
kk-home[part="page"] .t-cyber .fg{top:3%;height:64%;clip-path:none}kk-home[part="page"] .t-soda{background:radial-gradient(circle at 78% 40%,#3a1626 0,#160f1d 55%,#0c0a10 100%)}kk-home[part="page"] .t-soda .fg{position:absolute;right:6%;top:8%;height:84%;width:auto;max-width:none;z-index:-1;filter:drop-shadow(0 18px 22px #000);transition:transform .5s}kk-home[part="page"] .t-soda:hover .fg{transform:scale(1.04)}kk-home[part="page"] .t-soda p{max-width:26ch}kk-home[part="page"] .t-cyber:hover .fg{transform:translateX(-50%) scale(1.03)}
kk-home[part="page"] .arstage{display:flex;align-items:center;justify-content:center;gap:28px;flex-wrap:wrap}kk-home[part="page"] .arphone{position:relative;flex:none;width:250px;height:480px;border-radius:42px;border:4px solid #fff;overflow:hidden;background:radial-gradient(ellipse at 50% 42%,#4B23A1 0%,#23104A 60%,#120A22 100%);box-shadow:0 30px 70px rgba(70,30,160,.45)}kk-home[part="page"] .arphone:before{content:"";position:absolute;top:12px;left:50%;transform:translateX(-50%);width:72px;height:10px;border-radius:999px;background:#0B0614;z-index:3}kk-home[part="page"] .arview{position:absolute;inset:34px 0 44px}kk-home[part="page"] .arview kk-toy-viewer{position:absolute;inset:0;min-height:0;--kk-bg:transparent;--kk-accent:var(--pink)}kk-home[part="page"] .arphone b{position:absolute;left:0;right:0;bottom:16px;text-align:center;font:800 11px/1 var(--h);letter-spacing:1px;color:#fff;z-index:3}kk-home[part="page"] .arqr{display:flex;flex-direction:column;align-items:center;gap:10px}kk-home[part="page"] .arqr .qr{width:140px;height:140px;border-radius:16px;background:#fff;padding:10px}kk-home[part="page"] .arqr svg{width:100%;height:100%;display:block}kk-home[part="page"] .arqr p{max-width:160px;text-align:center;font-size:13px;color:var(--text);margin:0}kk-home[part="page"] .arsel{margin-top:22px;display:flex;flex-direction:column;gap:12px;padding:14px 16px;border-radius:16px;background:rgba(6,5,6,.38);border:1px solid rgba(255,255,255,.18)}kk-home[part="page"] .arsel p{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:baseline;font-size:13px;color:#D9CFF2;margin:0}kk-home[part="page"] .arsel strong{font:900 16px/1.2 var(--h);letter-spacing:1px;color:#fff;text-transform:uppercase}kk-home[part="page"] .archips{display:flex;flex-wrap:wrap;gap:6px;max-height:166px;overflow-y:auto;padding:2px 4px 2px 0;scrollbar-width:thin;scrollbar-color:#8858ED transparent}kk-home[part="page"] .archips button{height:36px;padding:0 14px;border-radius:999px;border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:800 12px/1 var(--h);letter-spacing:1px;text-transform:uppercase;cursor:pointer}kk-home[part="page"] .archips button:hover{border-color:#fff}kk-home[part="page"] .archips button[aria-pressed="true"]{background:#fff;color:#0B0614;border-color:#fff}kk-home[part="page"] .argo{margin-top:16px;display:inline-flex;align-items:center;gap:10px;min-height:54px;padding:0 24px;border-radius:999px;border:0;background:#fff;color:#0B0614;font:800 14px/1 var(--h);letter-spacing:1px;text-transform:uppercase;cursor:pointer}kk-home[part="page"] .argo:hover{background:#E4DDF3}kk-home[part="page"] .argo svg{width:20px;height:20px;flex:none}kk-home[part="page"] .arnote{margin:10px 0 0;font-size:14px;color:var(--pink)}kk-home[part="page"] .artip{margin:12px 0 0;font-size:14px;color:var(--soft,#bdb3d6)}@media (pointer:coarse){kk-home[part="page"] .arqr{display:none}}@media (max-width:760px){kk-home[part="page"] .arqr{display:none}kk-home[part="page"] .arphone{width:200px;height:380px;border-radius:34px}kk-home[part="page"] .argo{width:100%;justify-content:center;font-size:13px;padding:0 14px}kk-home[part="page"] .archips{max-height:128px}}`,Ce=`

<!-- ================= HERO ================= -->
<section class="hero" aria-labelledby="h1">
  <div class="wrap">
    <div>
      <p class="eyebrow">Hand-poured fantasy toys \xB7 Brisbane, Australia</p>
      <h1 id="h1">Meet your next <em>Kreature.</em></h1>
      <p class="lede">Dragons, tentacles, wolves and unicorns \u2013 sculpted in-house, poured in body-safe platinum silicone and made to order in the colours you choose.</p>
      <div class="cta">
        <a class="btn" href="https://www.kinkykreatures.au/shop-kinky-kreatures">Shop the Kreatures</a>
        <a class="btn ghost" href="#scale">Find your size</a>
      </div>
      <div class="proof">
        <span class="stars" aria-hidden="true">\u2605\u2605\u2605\u2605\u2605</span><strong>4.9</strong><span>from 97 verified reviews</span>
      </div>
      <div class="trust">
        <div class="t-au"><img class="aum" src="__BASE__assets/home/img/australian-made.webp" alt="Australian Made logo" width="400" height="358">Australian Made Certified</div>
        <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3c3 4 6 7 6 11a6 6 0 01-12 0c0-4 3-7 6-11z"/></svg>Platinum-cured silicone \xB7 vegan</div>
        <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>Ships in 2\u20135 business days</div>
        <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M8 4v5"/></svg>3D &amp; AR on every toy</div>
      </div>
    </div>

    <div class="stagebox">
      <div class="stage">
        <span class="tag3d">Interactive 3D \xB7 drag to spin</span>
        <div class="nameplate" aria-live="polite"><b id="npName">Kraken</b><span id="npSub">The Tentacle \xB7 from <span data-aud="115">$115</span></span></div>
        <kk-toy-viewer id="hero3d" assets="__MODELS__" model="kraken" spin minimal></kk-toy-viewer>
      </div>
      <div class="panel">
        <div class="prow"><span class="plabel" id="lk">Kreature</span><div class="cscroll"><button class="cs prev" id="pprev" type="button" aria-label="Previous Kreatures"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><div class="chips" id="pick" role="group" aria-labelledby="lk"></div><button class="cs next" id="pnext" type="button" aria-label="More Kreatures"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div></div>
        <div class="prow choose"><a class="btn" id="npChoose" href="https://www.kinkykreatures.au/product-page/kraken-the-tentacle">Choose this Kreature \u2192</a></div>
      </div>
    </div>
  </div>
</section>

<!-- ================= CATEGORIES ================= -->
<section class="band cats" aria-labelledby="hc">
  <div class="wrap">
    <div class="head">
      <div><p class="eyebrow">Shop by type</p><h2 id="hc">Pick your poison</h2></div>
      <a class="link" href="https://www.kinkykreatures.au/shop-kinky-kreatures">See every Kreature \u2192</a>
    </div>
    <div class="archwrap"><button class="arr prev" type="button" id="aprev" aria-label="Previous types"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><div class="arches" id="arches"></div><button class="arr next" type="button" id="anext" aria-label="More types"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>
  </div>
</section>

<!-- ================= SPOTLIGHT ================= -->
<section class="band" aria-labelledby="hs" style="padding-top:20px">
  <div class="wrap">
    <div class="head">
      <div><p class="eyebrow">Fresh out of the mould</p><h2 id="hs">This month's favourites</h2></div>
    </div>
    <div class="bento">
      <a class="tile t-knots rise" href="https://www.kinkykreatures.au/product-page/cock-knots-wearable">
        <img class="bg" src="https://static.wixstatic.com/media/50feb9_3eba8b8c0e8340df90f1c4a1340b7726~mv2.jpg/v1/fill/w_1520,h_836,al_c,q_85/b-cock-knots.webp" alt="Six cock knot designs lined up" loading="lazy">
        <span class="rib gold">Most popular \xB7 \u2605 5.0</span>
        <h3>Cock Knots</h3>
        <p>Slip it on for a thrilling, canine-style knot \u2013 six designs, two fits, from <span data-aud="100">$100</span>.</p>
        <span class="link">Choose your knot \u2192</span>
      </a>
      <a class="tile t-cyber rise" href="https://www.kinkykreatures.au/product-page/cybertech-syndicatecollection" style="background:#1b1d22">
        <img class="bg" src="https://static.wixstatic.com/media/50feb9_764e10421d8b450aba402aa0aeccade4~mv2.jpg/v1/fill/w_760,h_836,al_c,q_85/b-cyber.webp" alt="" loading="lazy">
        <img class="fg" src="https://static.wixstatic.com/media/50feb9_93714c451d9343c7ae2d872c82137f20~mv2.png/v1/fit/w_800,h_700,q_85/cyber-tech-trio.webp" alt="Core Node, Matrix Root and Sub-Net" loading="lazy">
        <span class="rib green">New</span>
        <h3>Cyber Tech</h3>
        <p>Plug into the pleasure net \u2013 three cyberpunk pieces, from <span data-aud="100">$100</span>.</p>
        <span class="link">Jack in \u2192</span>
      </a>
      <a class="tile t-tiamat rise" href="https://www.kinkykreatures.au/product-page/tiamat-dragon-goddess-masturbator">
        <img class="bg" src="https://static.wixstatic.com/media/50feb9_950053525fb34c11a565df0cca2cb818~mv2.jpg/v1/crop/x_1532,y_110,w_1266,h_800/fill/w_760,h_480,al_c,q_85/b-tiamat.webp" alt="Tiamat dragon goddess" loading="lazy">
        <span class="rib">New goddess</span>
        <h3>Tiamat</h3>
        <p>The five-headed dragon queen, as a hand-held masturbator. <span data-aud="135">$135</span>.</p>
      </a>
      <a class="tile t-sole rise" href="https://www.kinkykreatures.au/product-page/foot-fetish-sole">
        <img class="bg" src="https://static.wixstatic.com/media/50feb9_cf07f121ad804ab98281b1f949d86213~mv2.jpg/v1/fill/w_760,h_480,al_c,q_85/b-sole.webp" alt="Sculpted silicone foot" loading="lazy">
        <span class="rib green">New</span>
        <h3>Sole &amp; Duo Sole</h3>
        <p>For the love of feet, toes, heels and arches. From <span data-aud="215">$215</span>.</p>
      </a>
      <a class="tile t-soda rise" href="https://www.kinkykreatures.au/product-page/coke-monster-soda-can">
        <img class="fg" src="https://static.wixstatic.com/media/50feb9_4c0bc7b08b2741e1a90f45971e02d4fe~mv2.png/v1/crop/x_170,y_40,w_660,h_920/fit/w_440,h_614,q_85/soda-cans.webp" alt="Red soda can and green Monster can toys in silicone" loading="lazy">
        <span class="rib green">New</span>
        <h3>Soda Toys</h3>
        <p>Quench your thirst \u2013 soda or Monster can, in silicone. From <span data-aud="115">$115</span>.</p>
      </a>
    </div>
  </div>
</section>

<!-- ================= BESTIARY ================= -->
<!-- ================= TO SCALE ================= -->
<section class="band scale" id="scale" style="padding-top:24px" aria-labelledby="hz">
  <div class="wrap">
    <div class="head">
      <div><p class="eyebrow">Size them up</p><h2 id="hz">Every Kreature, to scale</h2><p class="lede">Real outlines from our 3D files, all at the same scale next to a 375 ml soda can. Glide your mouse across (or swipe) to see them all.</p></div>
    </div>
    <div class="scalebar" role="group" aria-label="Size">
      <button class="chip" type="button" data-sz="small" aria-pressed="false">Smallest</button>
      <button class="chip" type="button" data-sz="medium" aria-pressed="true">Medium</button>
      <button class="chip" type="button" data-sz="large" aria-pressed="false">Biggest</button>
    </div>
    <div class="lineup"><div class="rows" id="rows"></div><div class="floor"></div></div>
    <p class="scalenote">Heights include the suction-cup base. Each product page has the exact length, width and diameters for every size.</p>
  </div>
</section>

<!-- ================= COLOUR LAB ================= -->
<section class="band" aria-labelledby="hl">
  <div class="wrap lab">
    <div>
      <p class="eyebrow">Made to order</p>
      <h2 id="hl">Pour it your way</h2>
      <p class="lede">Pick up to two colours or glitters for every toy \u2013 or leave it blank and we'll choose a stunning combo for you. Then choose your density: soft, or ultra soft.</p>
      <div class="fam" id="fam"></div>
      <div class="cta"><a class="btn" href="#top">Spin every Kreature in 3D</a></div>
    </div>
    <img class="chart" src="__BASE__assets/home/img/colour-chart.webp" alt="Kinky Kreatures colour and glitter chart" loading="lazy">
  </div>
</section>

<!-- ================= AR ================= -->
<section class="band" id="see-it" style="background:#0d0820" aria-labelledby="ha">
  <div class="wrap split">
    <div class="arstage"><div class="arphone"><div class="arview" id="arView" aria-hidden="true"></div><b id="arLen">TRUE SIZE</b></div><div class="arqr"><div class="qr" id="arQr"></div><p>On a computer? Scan to open it on your phone.</p></div></div>
    <div>
      <p class="eyebrow">Augmented reality</p>
      <h2 id="ha">See it in your room first</h2>
      <p class="lede">Fantasy toys are hard to judge from photos. Pick a Kreature, tap View in your room, and it appears through your phone's camera at its real size \u2013 on the bed, the desk, in your hand.</p><div class="arsel"><p>You'll see in AR: <strong id="arWhat">Kraken</strong><span id="arDims"></span></p><div class="archips" id="arChips" role="group" aria-label="Kreature to view in your room"></div></div><button class="argo" id="arGo" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l8 4.5v9L12 20l-8-4.5v-9z"/><path d="M12 11l8-4.5M12 11v9M12 11L4 6.5"/></svg><span id="arLabel">View Kraken in your room</span></button><p class="arnote" id="arNote" hidden></p><p class="artip">Point your phone at a flat surface \u2013 it lands at true size. Walk around it, then order the one that fits.</p>
    </div>
  </div>
</section>

<!-- ================= MADE IN BRISBANE ================= -->
<section class="band made" aria-labelledby="hm">
  <img class="drip" src="__BASE__assets/home/img/b-drip.webp" alt="" aria-hidden="true">
  <div class="wrap">
    <p class="eyebrow">Our story</p>
    <h2 id="hm">Sculpted, poured &amp; finished in Brisbane</h2>
    <p class="lede">Kinky Kreatures is an indie fantasy toy maker in Brisbane, Queensland, and Australia's only Australian Made Certified adult toy company. Every Kreature is designed in-house and hand-poured to order \u2013 a safe, inclusive space for our LGBTQ+ and kinky community to explore.</p>
    <div class="facts">
      <div class="fact rise au"><img class="aum" src="__BASE__assets/home/img/australian-made.webp" alt="Australian Made logo" width="400" height="358"><b>Australian Made &amp; Owned</b><p>Certified \u2013 look for the green kangaroo. Prices in AUD, no import fees.</p></div>
      <div class="fact rise"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3c3 4 6 7 6 11a6 6 0 01-12 0c0-4 3-7 6-11z"/></svg><b>Platinum silicone</b><p>100% platinum-cured, body-safe and vegan. No animal products, ever.</p></div>
      <div class="fact rise"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><b>Fast pours</b><p>Made to order and shipped in 2\u20135 business days \u2013 no months-long queue.</p></div>
      <div class="fact rise"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg><b>Discreet</b><p>Plain, unmarked packaging with a discreet sender name. Nobody knows what\u2019s inside.</p></div>
    </div>
  </div>
</section>

<!-- ================= REVIEWS ================= -->
<section class="band" aria-labelledby="hr">
  <div class="wrap">
    <div class="head">
      <div><p class="eyebrow">Reviews</p><h2 id="hr">Loved by 97 Kreature keepers</h2></div>
      <div class="score"><span class="big">4.9</span><span><span class="stars" aria-label="4.9 out of 5 stars">\u2605\u2605\u2605\u2605\u2605</span><br><span class="sample">92 five-star \xB7 94 verified buyers</span></span>
        <div class="navbtns"><button type="button" id="rp" aria-label="Previous reviews">\u2190</button><button type="button" id="rn" aria-label="Next reviews">\u2192</button></div></div>
    </div>
    <div class="revs" id="revs" tabindex="0" aria-label="Customer reviews"></div>
  </div>
</section>

<!-- ================= CARDS + VOTE ================= -->
<section class="band" style="padding-top:10px" aria-label="Collect and vote">
  <div class="wrap duo">
    <div class="promo rise">
      <img src="__BASE__assets/home/img/b-cards.webp" alt="" aria-hidden="true" loading="lazy">
      <p class="eyebrow">In every box</p>
      <h3>Collect the Kreature cards</h3>
      <p>Every order comes with a little catalogue and a Kreature trading card. Gotta collect 'em all.</p>
      <a class="btn ghost" href="https://www.kinkykreatures.au/shop-kinky-kreatures" style="align-self:flex-start">Start your collection</a>
    </div>
    <div class="promo vote rise">
      <img src="__BASE__assets/home/img/x-kraken.webp" alt="" aria-hidden="true" loading="lazy">
      <p class="eyebrow" style="color:var(--green)">Coming soon</p>
      <h3>What should we make next?</h3>
      <p>New Kreatures are always in the works. Vote for the next design and be first to know when it drops.</p>
      <a class="btn" href="#join" style="align-self:flex-start;background:#2fa36f">Cast your vote</a>
    </div>
  </div>
</section>

<!-- ================= JOIN ================= -->
<section class="band" id="join" style="padding-top:10px" aria-label="Stay in touch">
  <div class="wrap join">
    <div class="jbox">
      <p class="eyebrow">Newsletter</p>
      <h3>New Kreatures, first</h3>
      <p>Get new designs and special offers in your inbox. No spam, unsubscribe any time.</p>
      <form class="sub" id="news">
        <label for="em">Email address<input id="em" type="email" required autocomplete="email" placeholder="you@example.com"></label>
        <button class="btn" type="submit">Sign me up</button>
      </form>
      <p class="thanks" id="thx" hidden>Thanks \u2013 you're on the list!</p>
    </div>
    <div class="jbox">
      <p class="eyebrow">Affiliates &amp; influencers</p>
      <h3>Share Kreatures, get paid</h3>
      <p>Join our affiliate program and earn on every sale made through your link. Perfect for creators and reviewers.</p>
      <a class="btn ghost" href="#join">Join the affiliate program</a>
    </div>
  </div>
</section>

<!-- ================= FAQ ================= -->
<section class="band" id="faq" aria-labelledby="hf" style="background:#0d0820">
  <div class="wrap faq">
    <div>
      <p class="eyebrow">Good to know</p>
      <h2 id="hf">Questions, answered</h2>
      <p class="lede">Still stuck? Email <b>contact@kinkykreatures.au</b> and a real human in Brisbane will get back to you.</p>
    </div>
    <div>
      <details open><summary>Are these toys really made in Australia?</summary><p>Yes. Every Kinky Kreatures toy is designed and hand-poured locally in Brisbane, Queensland. We're 100% Australian Made and Owned Certified \u2013 look for the green kangaroo across the site \u2013 and the only Australian Made adult toy company in Australia.</p></details>
      <details><summary>How are you different from Bad Dragon?</summary><p>We're a Brisbane indie maker, priced in AUD, so Aussie and Kiwi buyers skip big international shipping, exchange rates and customs delays. Our range is tighter and our pours are fast \u2013 most orders ship in 2\u20135 business days. And every toy has 3D and AR sizing, so you can see its true size before you buy.</p></details>
      <details><summary>How do I pick the right size?</summary><p>Every toy page has a 3D model you can spin, measure with a ring gauge, and compare with a soda or Monster can. Tap \u201CView large in your room\u201D to see it at real size on your phone, and check the size table for exact lengths and diameters.</p></details>
      <details><summary>What are the toys made of? Are they vegan?</summary><p>100% platinum-cured, body-safe silicone. It contains no animal products or by-products, so every Kreature is vegan-friendly.</p></details>
      <details><summary>How is my order packaged?</summary><p>In plain, unmarked packaging with a discreet sender name \u2013 nothing on the box says what\u2019s inside. If you order from overseas, customs paperwork will carry a generic but honest description such as \u201Csilicone sculpture\u201D.</p></details>
      <details><summary>How do I care for my Kreature?</summary><p>Wash it with warm water and mild soap or a toy cleaner, let it dry fully and store it somewhere clean. Our Toy Care page has the full guide.</p></details>
    </div>
  </div>
</section>

`;function Be(x,s){let k="https://www.kinkykreatures.au/shop-kinky-kreatures",m={dildos:"https://www.kinkykreatures.au/fantasy-dildos",masturbators:"https://www.kinkykreatures.au/fantasy-masturbators","cock-knots":"https://www.kinkykreatures.au/fantasy-cock-knots",sheaths:"https://www.kinkykreatures.au/sheaths",grinders:"https://www.kinkykreatures.au/fantasy-grinding-matts","butt-plugs":"https://www.kinkykreatures.au/fantasy-butt-plugs","grinder-gloves":"https://www.kinkykreatures.au/fantasy-grinder-gloves",objects:"https://www.kinkykreatures.au/objects",merch:"https://www.kinkykreatures.au/kreature-merch"},M="https://www.kinkykreatures.au/product-page/",E=f=>String(f).replace(/[&<>"']/g,b=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[b]),S={"the-black-lotus-masturbator":"black-lotus","draco-the-lava-dragon":"draco","giga-the-cut-flared-dragon-dildo":"giga","horned-devil-the-katerpillar":"horned-devil","kaden-the-dragon-tail":"kaden","kaio-the-wolf":"kaio","kraken-the-tentacle":"kraken","krescent-the-unicorn":"krescent","kristal-the-dragon-egg":"kristal","saddleback-the-kataterpillar":"saddleback","zilla-the-dragon":"zilla"},C=f=>S[f]?`${x}assets/kreatures/${S[f]}.svg`:"",K=[["kraken-the-tentacle","Kraken","The Tentacle",115,"",["dildos","grinders"],1],["cock-knots-wearable","Cock Knots","Wearable",100,"Most popular",["wearables"],1],["zilla-the-dragon","Zilla","The Dragon",115,"",["dildos"],1],["kaio-the-wolf","Kaio","The Wolf",90,"",["dildos"],1],["krescent-the-unicorn","Krescent","The Unicorn",115,"",["dildos"],1],["giga-the-cut-flared-dragon-dildo","Giga","Cut & Flared Dragon",120,"",["dildos"],1],["draco-the-lava-dragon","Draco","The Lava Dragon",145,"",["dildos","grinders"],1],["kaden-the-dragon-tail","Kaden","The Dragon Tail",185,"",["dildos","masturbators"],1],["cybertech-syndicatecollection","Cyber Tech","Syndicate Collection",100,"New",["dildos","wearables"],1],["tiamat-dragon-goddess-masturbator","Tiamat","Dragon Goddess",135,"",["masturbators"],1],["the-black-lotus-masturbator","The Black Lotus","Masturbator",135,"",["masturbators"],1],["kristal-the-dragon-egg","Kristal","The Dragon Egg",135,"",["plugs"],1],["octoplug-butt-plug","Octoplug","Butt Plug",85,"",["plugs"],1],["slime-monster-knot","Slime","Monster Knot",115,"",["dildos"],1],["dragon-sheath-wearable","Dragon Sheath","Wearable",105,"",["wearables"],1],["horned-devil-the-katerpillar","Horned Devil","The Katerpillar",245,"",["grinders"],1],["saddleback-the-kataterpillar","Saddleback","The Katerpillar",200,"",["grinders"],1],["tentacle-vibe-wrap","Tentacle","Vibe Wrap",115,"",["wearables"],1],["tentacle-masturbator-glove","Tentacle","Grinding Glove",95,"",["grinders"],1],["foot-fetish-sole","Sole","Foot Fetish",215,"New",["dildos"],1],["silicone-feet-fetish","Duo Sole","Feet Fetish",250,"New",["dildos"],1],["coke-monster-soda-can","Soda or Monster","Drink Can",115,"New",["dildos"],0],["tentacle-hoodie-unisex","Tentacle Hoodie","Unisex",85,"Sale",["merch"],0],["kinky-octopus-t-shirt","Kinky Octopus","T-shirt",40,"Sale",["merch"],0],["play-pony-underwear-ladies","Ladies Underwear","3 pack \xB7 pick 3 designs",40,"",["merch"],0]],F=[["dildos","Dildos","Dragons, wolves & more"],["masturbators","Masturbators","Tiamat, Black Lotus"],["cock-knots","Cock Knots","6 designs"],["sheaths","Sheaths","Dragon Sheath"],["grinders","Grinders","Katerpillars & more"],["butt-plugs","Butt Plugs","Eggs & Octoplug"],["vibe-wraps","Vibe Wraps","Tentacle wrap"],["grinder-gloves","Grinder Gloves","Tentacle glove"],["objects","Objects","Soda & Monster"],["merch","Merch","Tees, hoodies, undies"]],ee={dildos:"dildos",masturbators:"masturbators","cock-knots":"wearables",sheaths:"wearables",grinders:"grinders","butt-plugs":"plugs","vibe-wraps":"wearables","grinder-gloves":"grinders",objects:"dildos",merch:"merch"},z=document.getElementById("arches");z.innerHTML=F.map(([f,b,T])=>`<a class="arch" href="${m[f]||k}" data-cat="${f}"><img src="${x}assets/home/img/cat-${f}.webp" alt="" loading="lazy"><b>${E(b)}<small>${E(T)}</small></b></a>`).join("");{let f=document.getElementById("aprev"),b=document.getElementById("anext"),T=()=>{let A=z.scrollWidth-z.clientWidth;f.disabled=z.scrollLeft<4,b.disabled=z.scrollLeft>A-4},D=A=>z.scrollBy({left:A*z.clientWidth*.8,behavior:"smooth"});f.addEventListener("click",()=>D(-1)),b.addEventListener("click",()=>D(1)),z.addEventListener("scroll",T,{passive:!0}),new ResizeObserver(T).observe(z),T();let P=null,I=!1;z.addEventListener("pointerdown",A=>{A.pointerType==="mouse"&&(P={x:A.clientX,l:z.scrollLeft},I=!1)}),window.addEventListener("pointermove",A=>{if(!P)return;let U=A.clientX-P.x;Math.abs(U)>5&&(I=!0,z.classList.add("dragging")),I&&(z.scrollLeft=P.l-U)}),window.addEventListener("pointerup",()=>{P&&(P=null,setTimeout(()=>z.classList.remove("dragging"),0))}),z.addEventListener("click",A=>{I&&(A.preventDefault(),A.stopImmediatePropagation(),I=!1)},!0),z.addEventListener("dragstart",A=>A.preventDefault())}let $=[["kraken","Kraken","The Tentacle",115,"kraken-the-tentacle"],["cock-knots","Cock Knots","Wearable",100,"cock-knots-wearable"],["zilla","Zilla","The Dragon",115,"zilla-the-dragon"],["kaio","Kaio","The Wolf",90,"kaio-the-wolf"],["krescent","Krescent","The Unicorn",115,"krescent-the-unicorn"],["giga","Giga","Cut & Flared Dragon",120,"giga-the-cut-flared-dragon-dildo"],["draco","Draco","The Lava Dragon",145,"draco-the-lava-dragon"],["cyber-tech","Cyber Tech","Syndicate Collection",100,"cybertech-syndicatecollection"],["tiamat","Tiamat","Dragon Goddess",135,"tiamat-dragon-goddess-masturbator"],["black-lotus","The Black Lotus","Masturbator",135,"the-black-lotus-masturbator"],["kristal","Kristal","The Dragon Egg",135,"kristal-the-dragon-egg"],["octoplug","Octoplug","Butt Plug",85,"octoplug-butt-plug"],["slime","Slime","Monster Knot",115,"slime-monster-knot"],["dragon-sheath","Dragon Sheath","Wearable",105,"dragon-sheath-wearable"],["horned-devil","Horned Devil","The Katerpillar",245,"horned-devil-the-katerpillar"],["saddleback","Saddleback","The Katerpillar",200,"saddleback-the-kataterpillar"],["vibe-wrap","Vibe Wrap","Tentacle",115,"tentacle-vibe-wrap"],["grinder-glove","Grinding Glove","Tentacle",95,"tentacle-masturbator-glove"],["sole","Sole","Foot Fetish",215,"foot-fetish-sole"],["duo-sole","Duo Sole","Feet Fetish",250,"silicone-feet-fetish"],["kaden","Kaden","The Dragon Tail",185,"kaden-the-dragon-tail"]],W=document.getElementById("hero3d"),N=document.getElementById("pick");N.innerHTML=$.map((f,b)=>`<button class="chip" type="button" data-h="${b}" aria-pressed="${b===0}">${E(f[1])}</button>`).join("");let J=()=>{};J($[0][4]);{let f=document.getElementById("pprev"),b=document.getElementById("pnext"),T=()=>{let A=N.scrollWidth-N.clientWidth;f.disabled=N.scrollLeft<4,b.disabled=N.scrollLeft>A-4},D=A=>N.scrollBy({left:A*N.clientWidth*.7,behavior:"smooth"});f.addEventListener("click",()=>D(-1)),b.addEventListener("click",()=>D(1)),N.addEventListener("scroll",T,{passive:!0}),new ResizeObserver(T).observe(N),T();let P=null,I=!1;N.addEventListener("pointerdown",A=>{A.pointerType==="mouse"&&(P={x:A.clientX,l:N.scrollLeft},I=!1)}),window.addEventListener("pointermove",A=>{if(!P)return;let U=A.clientX-P.x;Math.abs(U)>5&&(I=!0,N.classList.add("dragging")),I&&(N.scrollLeft=P.l-U)}),window.addEventListener("pointerup",()=>{P&&(P=null,setTimeout(()=>N.classList.remove("dragging"),0))}),N.addEventListener("click",A=>{I&&(A.preventDefault(),A.stopImmediatePropagation(),I=!1)},!0),N.addEventListener("dragstart",A=>A.preventDefault())}N.addEventListener("click",f=>{let b=f.target.closest("[data-h]");if(!b)return;let T=$[+b.dataset.h];N.querySelectorAll("[data-h]").forEach(D=>D.setAttribute("aria-pressed",String(D===b)));{let D=b.getBoundingClientRect().left-N.getBoundingClientRect().left+N.scrollLeft,P=D+b.offsetWidth;(D<N.scrollLeft||P>N.scrollLeft+N.clientWidth)&&N.scrollTo({left:D-(N.clientWidth-b.offsetWidth)/2,behavior:"smooth"})}W.setAttribute("model",T[0]),document.getElementById("npName").textContent=T[1],document.getElementById("npSub").innerHTML=`${E(T[2])} \xB7 from <span data-aud="${T[3]}">$${T[3]}</span>`,window.__kkLocalise&&window.__kkLocalise(),document.getElementById("npChoose").href=M+T[4],J(T[4])});let X={kraken:["Kraken",{small:"xsmall",medium:"medium",large:"large"}],krescent:["Krescent",{small:"small",medium:"medium",large:"large"}],giga:["Giga",{small:"small",medium:"medium",large:"large"}],kaio:["Kaio",{small:"xsmall",medium:"medium",large:"xlarge"}],"cyber-tech":["Core Node",{small:"core-node",medium:"core-node",large:"core-node"}],kaden:["Kaden",{small:"small",medium:"small",large:"large"}],draco:["Draco",{small:"small",medium:"medium",large:"large"}],zilla:["Zilla",{small:"small",medium:"medium",large:"large"}],slime:["Slime",{small:"main",medium:"main",large:"main"}],octoplug:["Octoplug",{small:"small",medium:"medium",large:"large"}],kristal:["Kristal",{small:"small",medium:"medium",large:"large"}]},V={"kraken-xsmall":[20.9,9.1],"kraken-medium":[29.7,11.3],"kraken-large":[30,11.4],"zilla-small":[14.9,8],"zilla-medium":[20.8,10.3],"zilla-large":[29.1,13.7],"kaio-xsmall":[17.7,9.1],"kaio-medium":[21.5,9.2],"kaio-xlarge":[30.3,12.3],"krescent-small":[20.1,8],"krescent-medium":[28,11.2],"krescent-large":[37.1,14.8],"draco-small":[22.3,13.2],"draco-medium":[25.7,15],"draco-large":[29.3,15.1],"giga-small":[20.5,8.4],"giga-medium":[27.7,11.7],"giga-large":[34.5,14.1],"kristal-small":[13.4,12.4],"kristal-medium":[15.3,12.5],"kristal-large":[17.7,12.4],"octoplug-small":[9.7,6.9],"octoplug-medium":[14.5,10.4],"octoplug-large":[19.6,13.9],"kaden-small":[29.7,11.5],"kaden-large":[29.7,11.4],"slime-main":[19.1,10.5],"cyber-tech-core-node":[23.5,10.5]},v=document.getElementById("rows"),w=40,p=v.parentElement;function r(f){let b=Object.entries(X).map(([H,[,O]])=>`${H}-${O[f]}`),T=6.6+b.reduce((H,O)=>H+V[O][1],0),D=18,P=b.length+1,I=p.clientWidth-62-18-60-D*(P-1),A=Math.max(7,Math.min(460/w,I/T)),U=Math.round(w*A);v.style.height=U+"px",v.style.setProperty("--pc",A+"px"),v.style.setProperty("--gap",D+"px");let Q='<div class="ruler" aria-hidden="true">'+[0,5,10,15,20,25,30,35,40].map(H=>`<i style="top:${U-H*A}px">${H} cm</i>`).join("")+"</div>";Q+=[10,20,30,40].map(H=>`<div class="gridl" style="top:${U-H*A}px" aria-hidden="true"></div>`).join(""),Q+='<div class="toy"><div class="can" role="img" aria-label="375 ml soda can, 11.5 cm"></div><span class="lbl"><b>Soda can</b>11.5 cm</span></div>',Q+=Object.entries(X).map(([H,[O,o]])=>{let i=`${H}-${o[f]}`,[n,l]=V[i];return`<div class="toy" tabindex="0" title="${E(O)} \u2013 ${n} cm tall"><img src="${x}assets/home/sil/${i}.png" alt="${E(O)} outline, ${n} cm tall" style="height:${n*A}px"><span class="lbl"><b>${E(O)}</b>${n} cm</span></div>`}).join(""),v.innerHTML=Q}let t="medium";document.querySelector(".scalebar").addEventListener("click",f=>{let b=f.target.closest("[data-sz]");b&&(t=b.dataset.sz,document.querySelectorAll("[data-sz]").forEach(T=>T.setAttribute("aria-pressed",String(T===b))),r(t))});let c=0;new ResizeObserver(()=>{p.clientWidth!==c&&(c=p.clientWidth,r(t))}).observe(p),r(t);{let f=0,b=0,T=()=>{let P=f-p.scrollLeft;p.scrollLeft+=P*.18,b=Math.abs(P)>.5?requestAnimationFrame(T):0},D=()=>p.classList.toggle("more",p.scrollWidth>p.clientWidth+2);new ResizeObserver(D).observe(p),D(),p.addEventListener("pointermove",P=>{if(P.pointerType!=="mouse")return;let I=p.scrollWidth-p.clientWidth;if(I<=0)return;let A=p.getBoundingClientRect();f=Math.min(1,Math.max(0,(P.clientX-A.left-60)/(A.width-120)))*I,b||(b=requestAnimationFrame(T))})}let e=[["Solid",[["Black","#1E1A26"],["White","#E8E2DA"],["Violet","#4B2BB8"],["Purple","#7A3FC9"],["Red","#B3202E"],["Blue","#1F4FD1"],["Aqua","#1A8FA3"],["Green","#2E9E4F"],["Pink","#F05497"],["Yellow","#F2C531"]],""],["Glitter",[["Black","#191723"],["White","#E8DBD3"],["Silver","#979296"],["Red","#AB2530"],["Blue","#142F9A"],["Aqua","#1A6372"],["Purple","#9E2F96"],["Hot pink","#941E58"],["Gold","#C6A627"],["Neon pink","#B10C6E"]],"gl"],["Fluorescent",[["Pink","#F05497"],["Yellow","#F9F25C"],["Orange","#FBA748"],["Green","#A1DD33"],["Blue","#34D0EF"]],""],["UV \xB7 glows in the dark",[["Pink","#FE447E"],["Yellow","#D5E020"],["Orange","#F6941E"],["Green","#89D600"],["Blue","#00AFF0"]],"uv"]];document.getElementById("fam").innerHTML=e.map(([f,b,T])=>`<div><h3>${E(f)}</h3><div class="dots">${b.map(([D,P])=>`<span class="dot ${T}" style="background-color:${P};color:${P}" role="img" aria-label="${E(f+" "+D)}" title="${E(f+" "+D)}"></span>`).join("")}</div></div>`).join("");let u=[["WOW WOW WOW!","For my first foray into fantasy toys, I decided to go with DRACO and to say I was not disappointed would be an understatement! Delivery was the fastest I think I\u2019ve ever received an item. Exactly 3 days from ordering to delivery.","Liam","Draco","draco-the-lava-dragon","Apr 2026"],["Fantastic!","Quality at every measure. Sizing options meant an excellent fit, silicone was perfect balance of flex & firm, anchor ring was snug without being constricting, internal ribbing on knot means no loss of sensation. Four thumbs up.","David","Cock Knots","cock-knots-wearable","May 2026"],["Beautiful design, great quality","It\u2019s very soft, which makes it comfortable and easy to enjoy. I ordered the Violet + Glitter Neon Pink in Medium (Soft), and the colour combination looks so beautiful.","Kristina","Kraken","kraken-the-tentacle","Jul 2026"],["Extremely impressed!","Large Giga in ultra-soft is basically the perfect big boy. Whilst the measurements may look a bit crazy, the combination of design and softness make him surprisingly easy to take.","Steven","Giga","giga-the-cut-flared-dragon-dildo","Nov 2025"],["I dig it!","Super quick turnaround time. I was initially intimidated by the price but when I saw the size in person I understood why! I also really enjoyed the little catalogue and trading cards included.","Ollie","Horned Devil","horned-devil-the-katerpillar","Jul 2026"],["Spectacular!","Just came in, it\u2019s just like I ordered. A translucent white with a light yellow stamen. Its feel is firm and flexible. The experience is definitely worth the price.","Steve","The Black Lotus","the-black-lotus-masturbator","Nov 2026"],["Absolutely delectable","Exceptional turn around time and super kind!!! Great quality product + fantastic feeling :) We both love it.","Georgia","Dragon Sheath","dragon-sheath-wearable","Sep 2026"],["Unique among my collection","Probably the smoothest in my collection, and the only one in the general horse-ish kind of design. Fun to use, and less friction makes it easier to use by hand.","David","Krescent","krescent-the-unicorn","Apr 2026"]],d=document.getElementById("revs");d.innerHTML=u.map(([f,b,T,D,P,I])=>`<article class="rev"><span class="stars" aria-label="5 out of 5 stars">\u2605\u2605\u2605\u2605\u2605</span><h3>${E(f)}</h3><p>${E(b)}</p><footer><span><b style="color:#fff">${E(T)}</b> \xB7 <span class="ver">Verified</span> \xB7 ${E(I)}</span><a href="${M+P}">${E(D)} \u2192</a></footer></article>`).join("");let g=f=>d.scrollBy({left:f*Math.min(d.clientWidth,740),behavior:"smooth"});document.getElementById("rp").addEventListener("click",()=>g(-1)),document.getElementById("rn").addEventListener("click",()=>g(1)),d.addEventListener("keydown",f=>{f.key==="ArrowRight"&&g(1),f.key==="ArrowLeft"&&g(-1)}),document.getElementById("news").addEventListener("submit",f=>{f.preventDefault(),s.subscribe(f.target)});let R=new IntersectionObserver(f=>f.forEach(b=>{b.isIntersecting&&(b.target.classList.add("in"),R.unobserve(b.target))}),{threshold:.12});document.querySelectorAll(".rise").forEach(f=>R.observe(f)),(()=>{let f=document.getElementById("arView");if(!f)return;let b=O=>document.getElementById(O),T=b("arChips"),D=b("arNote"),P=new URLSearchParams(location.search).get("ar-toy"),I=$.find(O=>O[4]===P)||$[0],A=null;T.innerHTML=$.map((O,o)=>`<button type="button" data-i="${o}" aria-pressed="${O===I}">${E(O[1])}</button>`).join("");let U=()=>window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,Q=()=>{b("arWhat").textContent=I[1],b("arLabel").textContent=`View ${I[1]} in your room`,b("arDims").textContent="",b("arLen").textContent="TRUE SIZE";let O=new URL(location.href);O.search="",O.hash="see-it",O.searchParams.set("ar-toy",I[4]);try{b("arQr").innerHTML=s.qr(O.toString())}catch{}A&&A.setAttribute("model",I[0]),D.hidden=!0},H=()=>{A||(A=document.createElement("kk-toy-viewer"),A.setAttribute("assets",b("hero3d")&&b("hero3d").getAttribute("assets")||""),A.setAttribute("minimal",""),A.setAttribute("spin",""),A.setAttribute("model",I[0]),A.addEventListener("kk-size",O=>{let o=A._manifest,i=O.detail||{},n=o&&o.sizes.find(h=>h.id===i.size&&(!i.base||h.base===i.base)),l=n&&n.chart&&n.chart.lengthCm;b("arDims").textContent=l?`${l} cm long`:"",b("arLen").textContent=l?`${Math.round(l)} cm \xB7 TRUE SIZE`:"TRUE SIZE"}),f.appendChild(A))};if("IntersectionObserver"in window){let O=new IntersectionObserver(o=>{o.some(i=>i.isIntersecting)&&(O.disconnect(),H())},{rootMargin:"600px"});O.observe(f)}else H();T.addEventListener("click",O=>{let o=O.target.closest("button[data-i]");o&&(I=$[+o.dataset.i],T.querySelectorAll("button").forEach(i=>i.setAttribute("aria-pressed",String(i===o))),Q())}),b("arGo").addEventListener("click",()=>{if(U()){if(H(),A.arReady&&A.openAR())return;D.textContent=`Getting ${I[1]} ready for your camera \u2013 tap again in a moment. (Some older phones can't show AR.)`}else D.textContent=`AR works on your phone. Scan the code to open ${I[1]} there, or visit this page on your phone.`;D.hidden=!1}),Q(),P&&I[4]===P&&setTimeout(()=>{let O=b("see-it");O&&O.scrollIntoView({block:"start"})},900)})()}function Le(){if(window.self===window.top||window.__kkSandboxFit)return;window.__kkSandboxFit=!0;let x=document.createElement("style");x.textContent="html,body{height:auto!important;min-height:0!important;margin:0}",(document.head||document.documentElement).appendChild(x)}var $e=Je(Re());function it(x){let s=(0,$e.default)(0,"M");s.addData(x),s.make();let k=s.getModuleCount(),m="";for(let M=0;M<k;M++)for(let E=0;E<k;E++)s.isDark(M,E)&&(m+=`M${E} ${M}h1v1h-1z`);return`<svg viewBox="-1 -1 ${k+2} ${k+2}" role="img" aria-label="QR code to open this on your phone" shape-rendering="crispEdges"><path d="${m}" fill="#0B0614"/></svg>`}Le();var Ne=document.currentScript&&document.currentScript.src||"",st="v51",te=/\/dist\/kk-home(\.min)?\.js(\?.*)?$/.test(Ne)?Ne.replace(/dist\/kk-home(\.min)?\.js(\?.*)?$/,""):"https://cdn.jsdelivr.net/gh/AusFlexDesigns/kinky-kreatures-3d@"+st+"/",pt=te+"dist/kk-viewer.js",Ie="https://www.kinkykreatures.au/product-page/",Y=x=>String(x).replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[s]),he={"the-black-lotus-masturbator":"black-lotus","draco-the-lava-dragon":"draco","giga-the-cut-flared-dragon-dildo":"giga","horned-devil-the-katerpillar":"horned-devil","kaden-the-dragon-tail":"kaden","kaio-the-wolf":"kaio","kraken-the-tentacle":"kraken","krescent-the-unicorn":"krescent","kristal-the-dragon-egg":"kristal","saddleback-the-kataterpillar":"saddleback","zilla-the-dragon":"zilla"},lt=[["kraken-the-tentacle","Kraken","The Tentacle",115,"",["dildos","grinders"],1],["cock-knots-wearable","Cock Knots","Wearable",100,"Most popular",["wearables"],1],["zilla-the-dragon","Zilla","The Dragon",115,"",["dildos"],1],["kaio-the-wolf","Kaio","The Wolf",90,"",["dildos"],1],["krescent-the-unicorn","Krescent","The Unicorn",115,"",["dildos"],1],["giga-the-cut-flared-dragon-dildo","Giga","Cut & Flared Dragon",120,"",["dildos"],1],["draco-the-lava-dragon","Draco","The Lava Dragon",145,"",["dildos","grinders"],1],["kaden-the-dragon-tail","Kaden","The Dragon Tail",185,"",["dildos","masturbators"],1],["cybertech-syndicatecollection","Cyber Tech","Syndicate Collection",100,"New",["dildos","wearables"],1],["tiamat-dragon-goddess-masturbator","Tiamat","Dragon Goddess",135,"",["masturbators"],1],["the-black-lotus-masturbator","The Black Lotus","Masturbator",135,"",["masturbators"],1],["kristal-the-dragon-egg","Kristal","The Dragon Egg",135,"",["plugs"],1],["octoplug-butt-plug","Octoplug","Butt Plug",85,"",["plugs"],1],["slime-monster-knot","Slime","Monster Knot",115,"",["dildos"],1],["dragon-sheath-wearable","Dragon Sheath","Wearable",105,"",["wearables"],1],["horned-devil-the-katerpillar","Horned Devil","The Katerpillar",245,"",["grinders"],1],["saddleback-the-kataterpillar","Saddleback","The Katerpillar",200,"",["grinders"],1],["tentacle-vibe-wrap","Tentacle","Vibe Wrap",115,"",["wearables"],1],["tentacle-masturbator-glove","Tentacle","Grinding Glove",95,"",["grinders"],1],["foot-fetish-sole","Sole","Foot Fetish",215,"New",["dildos"],1],["silicone-feet-fetish","Duo Sole","Feet Fetish",250,"New",["dildos"],1],["coke-monster-soda-can","Soda or Monster","Drink Can",115,"New",["dildos"],0],["tentacle-hoodie-unisex","Tentacle Hoodie","Unisex",85,"Sale",["merch"],0],["kinky-octopus-t-shirt","Kinky Octopus","T-shirt",40,"Sale",["merch"],0],["play-pony-underwear-ladies","Ladies Underwear","3 pack \xB7 pick 3 designs",40,"",["merch"],0]],dt=[["all","All"],["dildos","Dildos"],["masturbators","Masturbators"],["wearables","Knots, sheaths & wraps"],["grinders","Grinders"],["plugs","Plugs & eggs"],["merch","Merch"]],ge=[["kraken","Kraken","The Tentacle",115,"kraken-the-tentacle"],["zilla","Zilla","The Dragon",115,"zilla-the-dragon"],["kaio","Kaio","The Wolf",90,"kaio-the-wolf"],["krescent","Krescent","The Unicorn",115,"krescent-the-unicorn"],["draco","Draco","The Lava Dragon",145,"draco-the-lava-dragon"],["giga","Giga","Cut & Flared Dragon",120,"giga-the-cut-flared-dragon-dildo"],["kristal","Kristal","The Dragon Egg",135,"kristal-the-dragon-egg"],["tiamat","Tiamat","Dragon Goddess",135,"tiamat-dragon-goddess-masturbator"]],oe=[["Violet","#4B2BB8"],["Purple","#7A3FC9"],["Black","#1E1A26"],["Red","#B3202E"],["Blue","#1F4FD1"],["Aqua","#1A8FA3"],["Green","#2E9E4F"],["Pink","#F05497"],["Gold","#C6A627"],["White","#E8E2DA"]],ie=[["None",""],["Hot pink","#FF5FA2"],["UV yellow","#D5E020"],["UV blue","#00AFF0"],["UV green","#89D600"],["Neon orange","#F18004"],["Glitter silver","#B8B3BC"],["Glitter gold","#E0C04A"],["Black","#16131D"],["White","#F1ECE6"]],Fe={kraken:["Kraken",{small:"xsmall",medium:"medium",large:"large"}],krescent:["Krescent",{small:"small",medium:"medium",large:"large"}],giga:["Giga",{small:"small",medium:"medium",large:"large"}],kaio:["Kaio",{small:"xsmall",medium:"medium",large:"xlarge"}],"cyber-tech":["Core Node",{small:"core-node",medium:"core-node",large:"core-node"}],kaden:["Kaden",{small:"small",medium:"small",large:"large"}],draco:["Draco",{small:"small",medium:"medium",large:"large"}],zilla:["Zilla",{small:"small",medium:"medium",large:"large"}],slime:["Slime",{small:"main",medium:"main",large:"main"}],octoplug:["Octoplug",{small:"small",medium:"medium",large:"large"}],kristal:["Kristal",{small:"small",medium:"medium",large:"large"}]},ze={"kraken-xsmall":[20.9,9.1],"kraken-medium":[29.7,11.3],"kraken-large":[30,11.4],"zilla-small":[14.9,8],"zilla-medium":[20.8,10.3],"zilla-large":[29.1,13.7],"kaio-xsmall":[17.7,9.1],"kaio-medium":[21.5,9.2],"kaio-xlarge":[30.3,12.3],"krescent-small":[20.1,8],"krescent-medium":[28,11.2],"krescent-large":[37.1,14.8],"draco-small":[22.3,13.2],"draco-medium":[25.7,15],"draco-large":[29.3,15.1],"giga-small":[20.5,8.4],"giga-medium":[27.7,11.7],"giga-large":[34.5,14.1],"kristal-small":[13.4,12.4],"kristal-medium":[15.3,12.5],"kristal-large":[17.7,12.4],"octoplug-small":[9.7,6.9],"octoplug-medium":[14.5,10.4],"octoplug-large":[19.6,13.9],"kaden-small":[29.7,11.5],"kaden-large":[29.7,11.4],"slime-main":[19.1,10.5],"cyber-tech-core-node":[23.5,10.5]},ae=x=>he[x]?`${te}assets/kreatures/${he[x]}.${he[x]==="giga"?"gif":"svg"}`:"",ue=null;function Ke(){return customElements.get("kk-toy-viewer")?Promise.resolve():(ue||(ue=new Promise((x,s)=>{let k=document.createElement("script");k.src=pt,k.onload=x,k.onerror=s,document.head.appendChild(k)})),ue)}function He(x){let s=/^#(bestiary|scale|kreatures-[a-z]+)$/.exec(x||"");return s?document.querySelector(`kk-home[part="${s[1].startsWith("kreatures")?"bestiary":s[1]}"]`):null}function me(x){let s=x.getBoundingClientRect().top+window.scrollY-140;window.scrollTo({top:Math.max(0,s),behavior:"smooth"})}window.__kkHomeLinks||(window.__kkHomeLinks=!0,document.addEventListener("click",x=>{let s=x.target.closest&&x.target.closest('a[href*="#"]');if(!s)return;let k;try{k=new URL(s.href,location.href)}catch{return}let m=He(k.hash);!m||!(k.pathname.replace(/\/$/,"")===location.pathname.replace(/\/$/,"")||k.pathname==="/")&&!document.contains(m)||(x.preventDefault(),x.stopPropagation(),history.replaceState(null,"",k.hash),me(m),window.dispatchEvent(new HashChangeEvent("hashchange")))},!0));var ct="https://ausflexdesigns.github.io/kinky-kreatures-models/models/",Oe={vote:"https://www.kinkykreatures.au/blog",affiliate:"https://www.kinkykreatures.au/account/my-account"},Ge="kk-home-style";function ht(){if(document.getElementById(Ge))return;if(!document.querySelector("link[data-kk-fonts]")){let s=document.createElement("link");s.rel="stylesheet",s.dataset.kkFonts="1",s.href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&family=Assistant:wght@400;600;700&display=swap",document.head.appendChild(s)}let x=document.createElement("style");x.id=Ge,x.textContent=`
kk-home{display:block;width:100%;max-width:none;--ink:#060506;--card:#0F0A1C;--card2:#160E2A;--line:rgba(159,125,232,.24);--line2:rgba(159,125,232,.45);--lav:#C9B4FF;--soft:#C8BFDB;--text:#E4DDF3;--btn:#8858ED;--pink:#FF7AB6;--gold:#FFC64D;--green:#6BE39A;--h:Montserrat,"Helvetica Neue",Arial,sans-serif;color:#fff;font:17px/1.55 Assistant,"Helvetica Neue",Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;color-scheme:dark}
kk-home *{box-sizing:border-box;min-width:0}
kk-home img{display:block;max-width:100%}
kk-home a{color:inherit}
kk-home button{font:inherit;color:inherit;cursor:pointer}
kk-home h3{font-family:var(--h);margin:0;line-height:1.05}
kk-home .card{color:#fff}
kk-home .chip{color:#fff}
kk-home .chip[aria-pressed="true"]{color:#150a33}
kk-home .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 26px;border-radius:999px;border:0;background:var(--btn);color:#fff;font-family:var(--h);font-weight:800;font-size:15px;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;transition:transform .15s,background .15s}
kk-home .btn:hover{background:#9a6cff;transform:translateY(-2px)}
kk-home .btn.ghost{background:transparent;border:2px solid var(--line2)}
kk-home .btn.ghost:hover{border-color:var(--lav);background:rgba(136,88,237,.12)}
kk-home .btn:focus-visible,kk-home .chip:focus-visible,kk-home .sw:focus-visible,kk-home a:focus-visible,kk-home summary:focus-visible{outline:3px solid #fff;outline-offset:3px}
kk-home .link{font-family:var(--h);font-weight:800;font-size:14px;letter-spacing:.06em;text-transform:uppercase;color:var(--lav);text-decoration:none}
kk-home .link:hover{color:#fff}
kk-home .stagebox{position:relative;border-radius:28px;background:linear-gradient(180deg,rgba(28,13,61,.9),rgba(15,10,28,.95));border:1px solid var(--line2);box-shadow:0 30px 80px rgba(80,30,180,.35);overflow:hidden}
kk-home .stage{position:relative;height:clamp(380px,46vw,560px)}
kk-home .stage kk-toy-viewer{position:absolute;inset:0;min-height:0;--kk-accent:var(--pink)}
kk-home .tag3d{position:absolute;left:18px;top:18px;z-index:2;font-family:var(--h);font-weight:800;font-size:12px;letter-spacing:.12em;text-transform:uppercase;padding:8px 12px;border-radius:999px;background:rgba(6,5,6,.6);border:1px solid var(--line2)}
kk-home .nameplate{position:absolute;right:18px;top:18px;z-index:2;text-align:right}
kk-home .nameplate b{display:block;font-family:var(--h);font-weight:900;font-size:clamp(24px,2.6vw,34px);letter-spacing:-.01em;text-transform:uppercase;line-height:1}
kk-home .nameplate span{color:var(--lav);font-weight:700}
kk-home .nameplate a{display:inline-block;margin-top:10px}
kk-home .panel{padding:18px 20px 20px;border-top:1px solid var(--line);display:grid;gap:14px;background:rgba(6,5,6,.35)}
kk-home .prow{display:grid;grid-template-columns:92px minmax(0,1fr);gap:12px;align-items:center}
kk-home .plabel{font-family:var(--h);font-weight:800;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--soft)}
kk-home .chips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:2px}
kk-home .chips::-webkit-scrollbar{display:none}
kk-home .cscroll{display:flex;align-items:center;gap:6px;min-width:0}
kk-home .cscroll .chips{flex:1;min-width:0;cursor:grab;-webkit-mask:linear-gradient(90deg,transparent 0,#000 18px,#000 calc(100% - 18px),transparent 100%);mask:linear-gradient(90deg,transparent 0,#000 18px,#000 calc(100% - 18px),transparent 100%);padding:2px 10px}
kk-home .cscroll .chips.dragging{cursor:grabbing}
kk-home .cscroll .chips.dragging .chip{pointer-events:none}
kk-home .cs{flex:none;width:36px;height:36px;border-radius:50%;border:0;background:#fff;color:#2a1260;display:grid;place-items:center;box-shadow:0 4px 14px rgba(0,0,0,.45);transition:opacity .2s,transform .15s}
kk-home .cs:hover{transform:scale(1.08)}
kk-home .cs svg{width:18px;height:18px}
kk-home .cs[disabled]{opacity:.2;pointer-events:none}
kk-home .chip{flex:none;min-height:40px;padding:0 14px;border-radius:999px;border:1.5px solid var(--line2);background:transparent;font-weight:700;font-size:15px;white-space:nowrap}
kk-home .chip:hover{border-color:var(--lav)}
kk-home .chip .ci{width:24px;height:22px;object-fit:contain;margin:0 7px 0 -4px;vertical-align:-6px}
kk-home .chip[aria-pressed="true"] .ci{filter:brightness(0) saturate(100%) invert(9%) sepia(42%) saturate(3000%) hue-rotate(245deg)}
kk-home .stchar{position:absolute;left:18px;bottom:16px;z-index:2;width:clamp(84px,11vw,132px);height:clamp(84px,11vw,132px);object-fit:contain;object-position:left bottom;pointer-events:none;filter:drop-shadow(0 6px 18px rgba(0,0,0,.45));opacity:.95}
kk-home .stchar.in{animation:stin .5s cubic-bezier(.2,.9,.3,1.3)}
kk-home .card .meta{position:relative}
kk-home .card .kc{position:absolute;right:14px;bottom:14px;width:58px;height:58px;object-fit:contain;object-position:right bottom;opacity:.92;pointer-events:none}
kk-home .chip[aria-pressed="true"]{background:#fff;color:#150a33;border-color:#fff}
kk-home .sws{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
kk-home .sw{width:34px;height:34px;border-radius:50%;border:2px solid rgba(255,255,255,.25);padding:0;position:relative}
kk-home .sw[aria-pressed="true"]{border-color:#fff;box-shadow:0 0 0 3px rgba(255,255,255,.25)}
kk-home .sw.none{background:conic-gradient(from 45deg,#2a2240 0 25%,#3a3058 0 50%,#2a2240 0 75%,#3a3058 0)}
kk-home .sw.none::after{content:"";position:absolute;left:50%;top:4px;bottom:4px;width:2px;background:#ff7ab6;transform:rotate(45deg)}
kk-home .shuffle{min-height:40px;padding:0 14px;border-radius:999px;border:0;background:linear-gradient(90deg,#8858ED,#FF7AB6);font-weight:800;font-size:14px;display:inline-flex;gap:8px;align-items:center;margin-left:auto}
kk-home .shuffle svg{width:18px;height:18px}
kk-home .pourname{font-size:14px;color:var(--soft)}
kk-home .pourname b{color:#fff}
kk-home .filters{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:26px}
kk-home .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:18px}
kk-home .card{position:relative;border-radius:22px;padding:2px;background:linear-gradient(160deg,var(--line2),rgba(159,125,232,.08) 50%,var(--line2));text-decoration:none;transition:transform .2s}
kk-home .card:hover{transform:translateY(-4px);background:linear-gradient(160deg,#ff7ab6,#8858ED 40%,#46e0ff 70%,#ffc64d)}
kk-home .card-in{border-radius:20px;background:var(--card);overflow:hidden;height:100%;display:flex;flex-direction:column}
kk-home .card .ph{position:relative;aspect-ratio:1;background:#0b0614}
kk-home .card .ph img{width:100%;height:100%;object-fit:cover}
kk-home .card .rb{position:absolute;left:12px;top:12px;font-family:var(--h);font-weight:800;font-size:11px;letter-spacing:.1em;text-transform:uppercase;padding:6px 10px;border-radius:999px;background:var(--pink);color:#1a0820}
kk-home .card .rb.gold{background:var(--gold)}
kk-home .card .rb.sale{background:var(--green)}
kk-home .card .ar{position:absolute;right:12px;top:12px;font-family:var(--h);font-weight:800;font-size:11px;letter-spacing:.08em;padding:6px 9px;border-radius:8px;background:rgba(6,5,6,.72);border:1px solid var(--line2)}
kk-home .card .meta{padding:16px 18px 18px;display:flex;flex-direction:column;gap:4px;flex:1}
kk-home .card b{font-family:var(--h);font-weight:900;font-size:20px;text-transform:uppercase;line-height:1.1}
kk-home .card .sub{color:var(--lav);font-weight:700}
kk-home .card .price{margin-top:auto;padding-top:10px;font-weight:700;color:var(--text)}
kk-home .card .price small{color:var(--soft);font-weight:600}
kk-home .empty{color:var(--soft)}
kk-home /* ---------- to scale ---------- */
.scale{background:radial-gradient(900px 500px at 50% 100%,#2a1260,transparent 70%),var(--ink)}
kk-home .scalebar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:22px}
kk-home .lineup{position:relative;border-radius:24px;border:1px solid var(--line);background:linear-gradient(180deg,#0f0a1c,#160e2a);padding:28px 18px 0 62px;overflow-x:auto;scrollbar-width:none;overscroll-behavior-x:contain}
kk-home .lineup::-webkit-scrollbar{display:none}
kk-home .lineup.more{cursor:ew-resize}
kk-home .rows{position:relative;height:460px;display:flex;align-items:flex-end;gap:var(--gap,18px);padding:0 10px;width:max-content;min-width:100%}
kk-home .ruler{position:absolute;left:-50px;top:0;bottom:0;width:46px}
kk-home .ruler i{position:absolute;right:0;left:0;white-space:nowrap;border-top:1px solid rgba(201,180,255,.35);font-style:normal;font-size:12px;color:var(--soft);text-align:right;padding-right:6px;transform:translateY(-1px)}
kk-home .gridl{position:absolute;left:0;right:0;border-top:1px dashed rgba(159,125,232,.16)}
kk-home .toy{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;flex:none;height:100%;cursor:default}
kk-home .toy img{width:auto;filter:drop-shadow(0 0 1px rgba(255,255,255,.4));transition:height .45s cubic-bezier(.2,.8,.2,1),filter .2s}
kk-home .toy.g0 img{filter:drop-shadow(0 0 0 transparent) brightness(0) invert(78%) sepia(30%) saturate(900%) hue-rotate(215deg)}
kk-home .toy:hover img,kk-home .toy:focus-within img{filter:brightness(0) invert(70%) sepia(80%) saturate(2000%) hue-rotate(290deg) drop-shadow(0 0 12px rgba(255,122,182,.6))}
kk-home .can{width:calc(6.6 * var(--pc));height:calc(11.5 * var(--pc));border-radius:10px 10px 6px 6px;background:linear-gradient(90deg,#8d939c,#d7dbe1 40%,#9ea3ab);position:relative;transition:all .45s}
kk-home .can::before{content:"";position:absolute;left:12%;right:12%;top:-5px;height:7px;border-radius:4px;background:#b9bec6}
kk-home .lbl{position:absolute;bottom:-44px;left:50%;transform:translateX(-50%);text-align:center;white-space:nowrap;font-size:11.5px;line-height:1.25;color:var(--soft)}
kk-home .lbl b{display:block;font-family:var(--h);font-weight:800;color:#fff;font-size:12px;letter-spacing:.04em;text-transform:uppercase}
kk-home .floor{height:56px}
kk-home .scalenote{margin-top:14px;font-size:14px;color:var(--soft)}
@keyframes stin{from{opacity:0;transform:translateY(10px) scale(.9)}}
@media (pointer:coarse){kk-home .cs{display:none}}
@media (max-width:600px){kk-home .stage{height:420px}
kk-home .nameplate b{font-size:22px}
kk-home .grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
kk-home .card b{font-size:16px}
kk-home .card .meta{padding:12px}
kk-home .card .kc{width:40px;height:40px;right:10px;bottom:10px}
kk-home .shuffle{margin-left:0}
kk-home .tag3d{top:auto;bottom:14px;left:14px;font-size:11px}
kk-home .nameplate{left:14px;right:14px;top:14px}
kk-home .card .ar{display:none}}
`,document.head.appendChild(x)}var fe=class extends HTMLElement{static get observedAttributes(){return["us-pricing","subscribe-result"]}connectedCallback(){if(this._done)return;this._done=!0,ht();let s=this.getAttribute("part")||"stage";if(s==="page")return this._page();if(s==="stage"?this._stage():s==="bestiary"?this._bestiary():s==="scale"&&this._scale(),this._offC=ye(()=>this._prices()),this.hasAttribute("wide")){let k=()=>{let m=document.documentElement.clientWidth,M=Number(this.getAttribute("wide"))||1320,E=Math.min(m-(m<760?24:48),M);this.style.width=E+"px",this.style.marginLeft="0px";let S=this.getBoundingClientRect().left;this.style.marginLeft=(m-E)/2-S+"px"};k(),window.addEventListener("resize",k),this._fit=k}}disconnectedCallback(){this._offC&&this._offC()}attributeChangedCallback(s,k,m){if(s==="subscribe-result"){m&&this._subDone&&this._subDone(m.startsWith("ok"));return}this._prices()}get _usp(){try{return JSON.parse(this.getAttribute("us-pricing")||"null")}catch{return null}}_money(s){let k=this._usp,m=k&&le(de())?ce(s,k):s;return"$"+(Number.isInteger(m)?m:m.toFixed(2))}_prices(){this.querySelectorAll("[data-aud]").forEach(s=>{s.textContent=this._money(Number(s.dataset.aud))})}_page(){if(!document.getElementById("kk-home-page-style")){let S=document.createElement("style");S.id="kk-home-page-style",S.textContent=Se+`
/* the home page has its own reviews section; hide the review app's extra home-page carousel (it also adds a second H1) */
.fera-widget-targetSection--home.fera-testimonialCarousel-widget{display:none!important}`,document.head.appendChild(S)}this.innerHTML=Ce.split("__BASE__").join(te).split("__MODELS__").join(ct),this.id="top",this._retry||(this._retry=!0,this.addEventListener("error",S=>{let C=S.target;if(C&&C.tagName==="IMG"&&!C.dataset.retried){C.dataset.retried="1";let K=C.getAttribute("src");setTimeout(()=>{C.src=K+(K.includes("?")?"&":"?")+"retry=1"},700)}},!0)),this.querySelectorAll('a[href="#join"]').forEach(S=>{let C=S.textContent.toLowerCase();C.includes("vote")?S.href=Oe.vote:C.includes("affiliate")&&(S.href=Oe.affiliate)});let s=window.self!==window.top,k=()=>{if(s)return;let S=document.documentElement.clientWidth;this.style.width=S+"px",this.style.marginLeft="0px";let C=this.getBoundingClientRect().left;this.style.marginLeft=-C+"px"};k(),window.addEventListener("resize",k),new ResizeObserver(k).observe(document.documentElement);let m=()=>{this.style.minHeight="0px";let S=this.parentElement;for(let C=0;S&&C<8&&!(/^(BODY|HTML|MAIN)$/.test(S.tagName)||S.id==="PAGES_CONTAINER"||S.id==="SITE_PAGES");C++,S=S.parentElement)if(S.style.minHeight="0px",S.tagName==="SECTION"){S.style.height="auto";break}};m(),setTimeout(m,1500),Ke().catch(S=>console.warn("[kk-home] viewer failed",S));let M={qr:it,subscribe:S=>{let C=(S.querySelector("input[type=email]")||{}).value||"",K=this.querySelector("#thx"),F=S.querySelector("button");F&&(F.disabled=!0),this._subTimer=setTimeout(()=>{F&&(F.disabled=!1),K&&(K.textContent="Sorry, we couldn't sign you up just now. Please try again in a minute.",K.hidden=!1)},1e4),this.dispatchEvent(new CustomEvent("kk-subscribe",{detail:{email:C},bubbles:!0}))}};this._subDone=S=>{clearTimeout(this._subTimer);let C=this.querySelector("#thx"),K=this.querySelector("#news button");K&&(K.disabled=!1),C&&(C.textContent=S?"Thanks \u2013 you're on the list!":"Sorry, we couldn't sign you up just now. Please try again in a minute.",C.hidden=!1)};try{Be(te,M)}catch(S){console.warn("[kk-home] page script failed",S)}let E=()=>this.querySelectorAll("[data-aud]").forEach(S=>{let C=Me(Number(S.dataset.aud));S.textContent=Te(C.value,C.cur,{cents:!C.converted})+(C.converted?" "+C.cur:"")});window.__kkLocalise=E,E(),this._offP=Ae(E)}_stage(){this.innerHTML=`<div class="stagebox">
      <div class="stage">
        <span class="tag3d">Interactive 3D \xB7 drag to spin</span>
        <div class="nameplate" aria-live="polite"><b data-np></b><span data-nps></span><br><a class="link" data-npl href="#"></a></div>
        <img class="stchar" data-stchar alt="" aria-hidden="true" hidden>
        <kk-toy-viewer data-v assets="https://ausflexdesigns.github.io/kinky-kreatures-models/models/" model="kraken" spin minimal colour="#4B2BB8" colour2="#FF5FA2"></kk-toy-viewer>
      </div>
      <div class="panel">
        <div class="prow"><span class="plabel">Kreature</span><div class="cscroll"><button class="cs prev" data-prev type="button" aria-label="Previous Kreatures"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><div class="chips" data-pick role="group" aria-label="Kreature"></div><button class="cs next" data-next type="button" aria-label="More Kreatures"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div></div>
        <div class="prow"><span class="plabel">Colour</span><div class="sws" data-c1 role="group" aria-label="Colour"></div></div>
        <div class="prow"><span class="plabel">Swirl</span><div class="sws" data-c2 role="group" aria-label="Swirl"></div></div>
        <div class="prow"><span class="plabel">Your pour</span><div class="sws"><span class="pourname" data-pour></span><button class="shuffle" data-shuffle type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/></svg>Surprise me</button></div></div>
      </div>
    </div>`,Ke().catch(r=>console.warn("[kk-home] viewer failed",r));let s=r=>this.querySelector(r),k=s("[data-v]"),m=s("[data-pick]"),M=s("[data-stchar]");m.innerHTML=ge.map((r,t)=>`<button class="chip" type="button" data-h="${t}" aria-pressed="${t===0}">${ae(r[4])?`<img class="ci" src="${ae(r[4])}" alt="" aria-hidden="true">`:""}${Y(r[1])}</button>`).join("");let E=r=>{let t=ae(r);M.hidden=!t,t&&(M.classList.remove("in"),M.src=t,M.offsetWidth,M.classList.add("in"))},S=r=>{k.setAttribute("model",r[0]),s("[data-np]").textContent=r[1];let t=s("[data-nps]");t.innerHTML=`${Y(r[2])} \xB7 from <span data-aud="${r[3]}"></span>`;let c=s("[data-npl]");c.href=Ie+r[4],c.textContent=`Shop ${r[1]} \u2192`,E(r[4]),this._prices()};S(ge[0]);let C=s("[data-prev]"),K=s("[data-next]"),F=()=>{let r=m.scrollWidth-m.clientWidth;C.disabled=m.scrollLeft<4,K.disabled=m.scrollLeft>r-4},ee=r=>m.scrollBy({left:r*m.clientWidth*.7,behavior:"smooth"});C.addEventListener("click",()=>ee(-1)),K.addEventListener("click",()=>ee(1)),m.addEventListener("scroll",F,{passive:!0}),new ResizeObserver(F).observe(m),F();let z=null,$=!1;m.addEventListener("pointerdown",r=>{r.pointerType==="mouse"&&(z={x:r.clientX,s:m.scrollLeft},$=!1)}),window.addEventListener("pointermove",r=>{if(!z)return;let t=r.clientX-z.x;Math.abs(t)>5&&($=!0,m.classList.add("dragging")),m.scrollLeft=z.s-t}),window.addEventListener("pointerup",()=>{z=null,setTimeout(()=>m.classList.remove("dragging"),0)}),m.addEventListener("click",r=>{$&&(r.preventDefault(),r.stopImmediatePropagation(),$=!1)},!0),m.addEventListener("click",r=>{let t=r.target.closest("[data-h]");if(!t)return;m.querySelectorAll("[data-h]").forEach(e=>e.setAttribute("aria-pressed",String(e===t)));let c=t.offsetLeft,a=c+t.offsetWidth;(c<m.scrollLeft||a>m.scrollLeft+m.clientWidth)&&m.scrollTo({left:c-(m.clientWidth-t.offsetWidth)/2,behavior:"smooth"}),S(ge[+t.dataset.h])});let W="#4B2BB8",N="#FF5FA2",J=(r,t,c)=>{let a=s(r);return a.innerHTML=t.map(([e,u])=>`<button class="sw${u?"":" none"}" type="button" data-c="${u}" aria-pressed="${u===c}" title="${Y(e)}" aria-label="${Y(e)}"${u?` style="background:${u}"`:""}></button>`).join(""),a},X=(r,t)=>(r.find(c=>c[1]===t)||[""])[0],V=()=>{s("[data-pour]").innerHTML=`<b>${Y(X(oe,W))}</b>${N?" + <b>"+Y(X(ie,N))+"</b>":""}`},v=J("[data-c1]",oe,W),w=J("[data-c2]",ie,N),p=(r,t)=>{W=r,N=t,k.setAttribute("colour",W),N?k.setAttribute("colour2",N):k.removeAttribute("colour2"),v.querySelectorAll("[data-c]").forEach(c=>c.setAttribute("aria-pressed",String(c.dataset.c===W))),w.querySelectorAll("[data-c]").forEach(c=>c.setAttribute("aria-pressed",String(c.dataset.c===N))),V()};v.addEventListener("click",r=>{let t=r.target.closest("[data-c]");t&&p(t.dataset.c,N)}),w.addEventListener("click",r=>{let t=r.target.closest("[data-c]");t&&p(W,t.dataset.c)}),s("[data-shuffle]").addEventListener("click",()=>{let r=oe[Math.floor(Math.random()*oe.length)][1],t;do t=ie[1+Math.floor(Math.random()*(ie.length-1))][1];while(t===r);p(r,t)}),V()}_bestiary(){this.innerHTML='<div class="filters" data-filters role="group" aria-label="Filter Kreatures"></div><div class="grid" data-grid aria-live="polite"></div>';let s=C=>C?`<span class="rb ${C==="Most popular"?"gold":C==="Sale"?"sale":""}">${Y(C)}</span>`:"",k=this.querySelector("[data-grid]"),m=this.querySelector("[data-filters]"),M=C=>`${te}assets/home/p/${C}.webp`,E=C=>{let K=lt.filter(F=>C==="all"||F[5].includes(C));k.innerHTML=K.map(F=>`<a class="card" href="${Ie+F[0]}"><div class="card-in">
        <div class="ph"><img src="${M(F[0])}" alt="${Y(F[1]+" \u2013 "+F[2])}" loading="lazy" width="600" height="600">${s(F[4])}${F[6]?'<span class="ar">3D \xB7 AR</span>':""}</div>
        <div class="meta">${ae(F[0])?`<img class="kc" src="${ae(F[0])}" alt="" aria-hidden="true" loading="lazy">`:""}<b>${Y(F[1])}</b><span class="sub">${Y(F[2])}</span><span class="price">${F[5].includes("merch")&&F[3]===40?"":"<small>from </small>"}<span data-aud="${F[3]}"></span> <small>AUD</small></span></div></div></a>`).join("")||'<p class="empty">Nothing here yet.</p>',this._prices()};m.innerHTML=dt.map(([C,K],F)=>`<button class="chip" type="button" data-f="${C}" aria-pressed="${F===0}">${Y(K)}</button>`).join(""),m.addEventListener("click",C=>{let K=C.target.closest("[data-f]");K&&(m.querySelectorAll("[data-f]").forEach(F=>F.setAttribute("aria-pressed",String(F===K))),E(K.dataset.f))});let S=()=>{let C=/^#kreatures-([a-z]+)$/.exec(location.hash);if(C){let K=m.querySelector(`[data-f="${C[1]}"]`);K&&K.click()}};window.addEventListener("hashchange",S),E("all"),S(),He(location.hash)===this&&setTimeout(()=>me(this),600)}_scale(){this.innerHTML=`<div class="scalebar" role="group" aria-label="Size">
      <button class="chip" type="button" data-sz="small" aria-pressed="false">Smallest</button>
      <button class="chip" type="button" data-sz="medium" aria-pressed="true">Medium</button>
      <button class="chip" type="button" data-sz="large" aria-pressed="false">Biggest</button></div>
      <div class="lineup"><div class="rows" data-rows></div><div class="floor"></div></div>
      <p class="scalenote">Outlines traced from our 3D files. Every toy's page has its exact sizes, and you can see it at true size in your room with AR.</p>`;let s=this.querySelector("[data-rows]"),k=s.parentElement,m=40,M=z=>{let $=Object.entries(Fe).map(([p,[,r]])=>`${p}-${r[z]}`),W=6.6+$.reduce((p,r)=>p+ze[r][1],0),N=18,J=$.length+1,X=k.clientWidth-62-18-60-N*(J-1),V=Math.max(7,Math.min(460/m,X/W)),v=Math.round(m*V);s.style.height=v+"px",s.style.setProperty("--pc",V+"px"),s.style.setProperty("--gap",N+"px");let w='<div class="ruler" aria-hidden="true">'+[0,5,10,15,20,25,30,35,40].map(p=>`<i style="top:${v-p*V}px">${p} cm</i>`).join("")+"</div>";w+=[10,20,30,40].map(p=>`<div class="gridl" style="top:${v-p*V}px" aria-hidden="true"></div>`).join(""),w+='<div class="toy"><div class="can" role="img" aria-label="375 ml soda can, 11.5 cm"></div><span class="lbl"><b>Soda can</b>11.5 cm</span></div>',w+=Object.entries(Fe).map(([p,[r,t]])=>{let c=`${p}-${t[z]}`,[a]=ze[c];return`<div class="toy" tabindex="0" title="${Y(r)} \u2013 ${a} cm tall"><img src="${te}assets/home/sil/${c}.png" alt="${Y(r)} outline, ${a} cm tall" style="height:${a*V}px"><span class="lbl"><b>${Y(r)}</b>${a} cm</span></div>`}).join(""),s.innerHTML=w},E="medium";location.hash==="#scale"&&setTimeout(()=>me(this),600),this.querySelector(".scalebar").addEventListener("click",z=>{let $=z.target.closest("[data-sz]");$&&(E=$.dataset.sz,this.querySelectorAll("[data-sz]").forEach(W=>W.setAttribute("aria-pressed",String(W===$))),M(E))});let S=0;new ResizeObserver(()=>{k.clientWidth!==S&&(S=k.clientWidth,M(E))}).observe(k);let C=0,K=0,F=()=>{let z=C-k.scrollLeft;k.scrollLeft+=z*.18,K=Math.abs(z)>.5?requestAnimationFrame(F):0},ee=()=>k.classList.toggle("more",k.scrollWidth>k.clientWidth+2);new ResizeObserver(ee).observe(k),k.addEventListener("pointermove",z=>{if(z.pointerType!=="mouse")return;let $=k.scrollWidth-k.clientWidth;if($<=0)return;let W=k.getBoundingClientRect();C=Math.min(1,Math.max(0,(z.clientX-W.left-60)/(W.width-120)))*$,K||(K=requestAnimationFrame(F))})}};customElements.get("kk-home")||customElements.define("kk-home",fe);})();
