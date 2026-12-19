/* Offline UI translations. Scene data and user-written preset names stay untouched. */
(() => {
 'use strict';
 const KEY='formakim-lighting-v2-language';
 const en={
  '사용 안내':'User guide','PNG 저장':'Save PNG',
  '조명 배치도':'Light map','3D 조명 배치도':'3D lighting layout','입체 시점 초기화':'Reset 3D view','평면':'Top',
  '조명 드래그로 이동, 빈 곳 드래그 또는 방향키로 배치도 회전':'Drag lights to move them. Drag empty space or use arrow keys to orbit the map.',
  '카메라 기준 · 번호를 끌어 조명 이동':'Camera relative · Drag numbers to move lights',
  '빈 곳을 끌어 배치도 회전':'Drag empty space to orbit',
  '왼쪽':'Left','오른쪽':'Right','정면 기준':'Center','후면 기준':'Rear','위':'Up','아래':'Down','수평':'Level','방향광':'Directional','꺼짐':'Off',
  '되돌리기':'Undo','되돌리기 (Ctrl+Z / ⌘Z)':'Undo (Ctrl+Z / ⌘Z)',
  '이전 설정으로 되돌렸어요.':'Previous settings restored.',
  '초기화':'Reset','PNG 저장 ↗':'Save PNG ↗',
  '상상한 빛을, 이미지로.':'Turn your lighting ideas into images.',
  '프리셋으로 시작하고, 나만의 조명 레퍼런스를 만드세요.':'Start with a preset and create your own lighting reference.',
  '조명 레퍼런스. 드래그로 시점 회전, 스크롤로 확대, 방향키로 회전':'Lighting reference. Drag to orbit, scroll to zoom, or use the arrow keys to rotate.',
  '드래그 회전':'Drag to orbit','스크롤 확대':'Scroll to zoom','정면':'Front','45도':'45°','측면':'Side','위에서':'Top',
  '기본 시점 ↺':'Reset view ↺','빛의 분위기를 골라보세요.':'Choose a lighting mood.',
  '＋ 내 프리셋 저장':'＋ Save my preset','프리셋 분류':'Preset categories',
  '전체':'All','제품':'Product','인물':'Portrait','스튜디오':'Studio','내 프리셋':'My presets',
  '프리셋은 조명과 배경을 설정합니다. 선택한 피사체 · 시점 · 출력 크기는 유지됩니다.':'Presets set the lighting and background. Your subject, view and output size stay the same.',
  '프리셋 이름':'Preset name','예: 부드러운 오후빛':'e.g. Soft afternoon light','저장':'Save','취소':'Cancel',
  '장면 설정':'Scene settings','피사체':'Subject',
  '제품의 크기와 앞뒤 라벨은 미리보기 위에서 조절합니다.':'Adjust product size and front/back labels above the preview.',
  '제품 설정':'Product settings','제품 형태':'Product shape','병':'Bottle','튜브':'Tube','직육면체':'Box','후면':'Back',
  '제품형 · 튜브':'Product · Squeeze tube','제품형 · 직육면체':'Product · Rectangular box',
  '앞뒤 라벨':'Front/back labels','라벨을 켜면 저장한 PNG에도 표시됩니다.':'Enabled labels appear in the exported PNG.',
  '제품 크기':'Product size','비율 조절':'Proportions','크기 초기화':'Reset size','가로':'Width','높이':'Height','깊이':'Depth',
  '조명':'Lighting','선택광 초기화':'Reset light','메인광':'Key light','보조광':'Fill light','윤곽광':'Rim light','후광':'Backlight',
  '{light} 켜기':'Enable {light}','이 조명의 그림자 만들기':'Cast shadows from this light',
  '현재 시점 뒤로 후광 배치':'Place backlight behind the current view',
  '광 종류':'Light source','기본광':'Standard','자연광 · 햇빛':'Natural light · Sun','소프트박스':'Softbox','핀 라이트 · 스포트':'Pin light · Spot',
  '화장품 광고':'Beauty Commercial','대형 옥타박스':'Large Octabox','스트립 소프트박스':'Strip Softbox','하이라이트 보호':'Highlight protection',
  '클린 뷰티':'Clean Beauty','듀이 글로우':'Dewy Glow','럭셔리 스킨케어':'Luxury Skincare',
  '내추럴 뷰티':'Natural Beauty','클리니컬 뷰티':'Clinical Beauty','에디토리얼 뷰티':'Editorial Beauty',
  '화장품 · 라벨 강조':'Cosmetics · Label Clarity','화장품 · 유리병 윤곽':'Cosmetics · Glass Edges','화장품 · 메탈 광택':'Cosmetics · Metallic Shine',
  '소프트박스 + 확산 패널':'Softbox + Diffusion Panel',
  '확산 패널을 한 겹 더해 패키지 정면의 강한 반사를 부드럽게 줄입니다.':'An extra diffuser softens bright reflections across the front of packaging.',
  '넓은 팔각형 확산광으로 곡면에 부드러운 하이라이트를 만듭니다.':'A large octagonal diffuser creates soft highlights on curved surfaces.',
  '세로로 긴 4:1 면광원으로 윤곽과 패키지 가장자리를 밝힙니다.':'A tall 4:1 area light defines contours and package edges.',
  '빛 색상 방식':'Light color mode','색온도 · Kelvin':'Temperature · Kelvin','직접 색상 · HEX':'Custom color · HEX',
  '조명 색상 · HEX':'Light color · HEX','조명 컬러 피커':'Light color picker',
  '컬러 피커 또는 HEX 입력 후 Enter · 모드를 바꿔도 각 값은 유지됩니다.':'Use the picker or enter a HEX code and press Enter. Each mode remembers its value.',
  '방향은 장면 기준입니다. 시점을 돌려도 조명은 고정됩니다.':'Light directions are relative to the scene. Orbiting the view does not move the lights.',
  '그림자':'Shadows','그림자 켜기':'Enable shadows','그림자 풀림 · 선택한 조명':'Soft shadows · Selected light',
  '바닥 반사':'Floor reflection','바닥 반사 켜기':'Enable floor reflection',
  '피사체가 바닥에 거울처럼 비치는 정도입니다. 그림자와 독립적으로 켜고 끌 수 있습니다. 표면 광택은 피사체 설정에서 조절합니다.':'Controls the mirror image on the floor, independently of shadows. Adjust surface gloss in Subject settings.',
  '환경':'Environment','배경 세부 설정':'Background details','이미지 저장':'Export image',
  '화면 비율':'Aspect ratio','1:1 정사각형':'1:1 Square','16:9 가로':'16:9 Landscape','3:4 세로':'3:4 Portrait','9:16 세로':'9:16 Portrait',
  '긴 변 해상도':'Long-edge resolution','PNG 이미지 저장':'Save PNG image','이미지 클립보드 복사':'Copy image',
  'UI 없이 장면만 저장 · 불투명 배경':'Scene only, without UI · Opaque background',
  'S 저장 · R 초기화 / 설정은 이 브라우저에 자동 저장됩니다.':'S to save · R to reset / Settings are saved in this browser.',
  '라이팅 프롬프트':'Lighting prompt','현재 조명 설정에서 자동 생성':'Generated from your current lighting settings',
  '프롬프트 복사':'Copy prompt',
  '카메라 기준 빛의 방향 · 색온도 또는 HEX 색상 · 상대 밝기 · 그림자를 반영합니다. 피사체, 재질, 화풍은 포함하지 않습니다.':'Includes camera-relative light directions, temperature or HEX color, relative intensity and shadows. Excludes the subject, material and artistic style.',
  '소프트 스튜디오':'Soft studio','실루엣':'Silhouette','클린 스튜디오':'Clean studio','로우키':'Low key',
  '따뜻하고 부드럽게':'Warm and soft','창가의 빛':'Window light','강한 측면 명암':'Strong side lighting','차가운 영화 분위기':'Cool cinematic mood',
  '노을 역광':'Sunset backlight','선명한 명암':'Hard light','밝고 가벼운 빛':'High key','상부 집중광':'Overhead light',
  '설정 자동 저장을 사용할 수 없습니다. 현재 장면은 계속 편집할 수 있습니다.':'Auto-save is unavailable. You can still edit the current scene.',
  '피사체 형태':'Subject shape','구체':'Sphere','제품형 · 와인병':'Product · Wine bottle','인물형 · 미니멀 흉상':'Portrait · Minimal bust',
  '피사체 색상':'Subject color','기본 회색 {color}':'Default gray {color}',
  '피사체 색상을 기본 회색으로 되돌리기':'Restore the default gray subject color','기본색':'Default',
  '피사체 색상만 기본 회색으로 되돌렸습니다.':'Subject color restored to the default gray.',
  '표면 재질':'Surface material','기본 · 부드러운 표면':'Basic · Soft surface','Glossy · 유광 코팅':'Glossy · Coated surface',
  '광택 강도':'Gloss intensity','색온도':'Color temperature','밝기':'Intensity','수평 방향':'Horizontal direction','높이 각도':'Elevation',
  '피사체와 거리':'Distance to subject','빛이 퍼지는 각도':'Beam angle','햇빛 퍼짐 · 그림자 부드러움':'Sun spread · Shadow softness',
  'HEX는 #8B5CF6처럼 3자리 또는 6자리 색상 코드로 입력해주세요.':'Enter a 3- or 6-digit HEX color code, such as #8B5CF6.',
  'HEX는 #8B5CF6처럼 3자리 또는 6자리로 입력해주세요.':'Enter a 3- or 6-digit HEX code, such as #8B5CF6.',
  '배경 색상 방식':'Background color mode','개별 설정':'Independent','조명과 연동':'Link to light','연동할 조명':'Linked light',
  '배경 색상 입력':'Background color input','배경 HEX':'Background HEX','배경 색온도':'Background temperature','배경색':'Background color',
  '배경 밝기':'Background brightness','전체 노출':'Overall exposure','주변광':'Ambient light','배경 그라데이션':'Background gradient',
  '반사 강도':'Reflection strength','그림자 강도':'Shadow strength','선택광 크기 · 그림자 부드러움':'Light size · Shadow softness',
  '빛의 색과 광원 형태가 선명한 하이라이트로 비칩니다. 0%는 반짝임 없음, 100%는 강한 유광입니다.':'Reflects the light color and source shape in crisp highlights. 0% has no gloss; 100% has strong gloss.',
  '현재의 부드러운 표면입니다. 재질을 바꿔도 각각의 광택 강도는 기억됩니다.':'A soft surface. Each material remembers its own gloss intensity.',
  '{light}의 {mode} 색상만 따라갑니다. 배경 밝기는 별도로 조절합니다.':'Follows only the {mode} color of {light}. Background brightness remains independent.',
  '배경색을 따로 설정합니다. 조명과 연동해도 이 색은 기억됩니다.':'Set the background color independently. This color is remembered while linked to a light.',
  '기존 광원입니다. 크기와 거리를 직접 조절합니다.':'A standard light with adjustable size and distance.',
  '멀리서 같은 방향으로 들어오는 햇빛입니다. 거리는 적용되지 않으며 그림자 패널에서 퍼짐을 조절합니다.':'Distant, nearly parallel sunlight. Distance does not apply. Adjust its spread in Shadows.',
  '피사체를 향한 넓은 면광원입니다. 광원 크기로 빛과 그림자의 부드러움을 조절합니다.':'A broad area light facing the subject. Its size controls lighting and shadow softness.',
  '피사체 중심에 집중되는 빛입니다. 퍼지는 각도로 비추는 범위를 조절합니다.':'A focused light aimed at the subject center. Adjust the beam angle to control coverage.',
  '사용자 설정':'Custom settings',' · 수정됨':' · Modified',
  '{light} 선택 중 · 강도 100%는 바닥 그림자 중심을 검정으로 만듭니다. 풀림은 경계의 부드러움을 별도로 조절합니다. 광원 크기 또는 햇빛 퍼짐은 표면 명암에도 영향을 줍니다.':'Selected: {light}. At 100%, the floor shadow core is black. Softness controls its edges separately. Light size or sun spread also affects surface shading.',
  '시점 {yaw}° / 높이 {pitch}°':'View {yaw}° / Elevation {pitch}°',
  '마음에 드는 설정을 내 프리셋으로 저장해보세요.':'Save a lighting setup to create your first custom preset.',
  '{name} 조명 미리보기':'Lighting preview: {name}','{name} 삭제':'Delete {name}',
  '내 프리셋을 삭제했습니다. 현재 장면은 유지됩니다.':'Preset deleted. The current scene is unchanged.',
  '프리셋 삭제를 저장할 수 없습니다.':'Could not save the preset deletion.',
  '내 프리셋은 최대 24개입니다. 사용하지 않는 프리셋을 삭제해주세요.':'You can save up to 24 custom presets. Delete an unused preset first.',
  '내 프리셋을 저장했습니다.':'Custom preset saved.','이 브라우저에서 프리셋 저장을 사용할 수 없습니다.':'Preset storage is unavailable in this browser.',
  '장면을 기본 설정으로 되돌렸습니다. 내 프리셋은 유지됩니다.':'Scene reset to defaults. Your custom presets are preserved.',
  '이 기기에서는 선택한 해상도를 지원하지 않습니다. 해상도를 낮춰주세요.':'This device does not support the selected resolution. Choose a lower resolution.',
  '선택한 해상도로 만들 수 없습니다. 해상도를 낮춰주세요.':'Could not render at this resolution. Choose a lower resolution.',
  '이미지 생성에 실패했습니다. 해상도를 낮춰주세요.':'Image export failed. Choose a lower resolution.',
  '이 브라우저는 이미지 복사를 지원하지 않습니다. PNG 저장을 이용해주세요.':'This browser cannot copy images. Use Save PNG instead.',
  '이미지를 복사하는 중입니다…':'Copying image…','PNG 이미지를 만드는 중입니다…':'Creating PNG image…',
  '이미지 복사 완료 · Ctrl+V 또는 ⌘V로 붙여넣으세요.':'Image copied. Paste with Ctrl+V or ⌘V.',
  'PNG 저장을 요청했습니다. 브라우저 다운로드를 확인해주세요.':'PNG download requested. Check your browser downloads.',
  '클립보드 권한이 필요합니다. PNG 저장을 이용하거나 브라우저 권한을 확인해주세요.':'Clipboard permission is required. Save a PNG or check your browser permissions.',
  '이미지를 만들지 못했습니다.':'Could not create the image.','라이팅 프롬프트를 복사했습니다.':'Lighting prompt copied.',
  '자동 복사가 허용되지 않았습니다. 선택된 문장을 Ctrl+C 또는 ⌘C로 복사해주세요.':'Automatic copying is unavailable. Copy the selected text with Ctrl+C or ⌘C.',
  '그래픽 연결을 복구하는 중입니다. 복구되지 않으면 페이지를 다시 열어주세요.':'Restoring the graphics context. Reopen the page if it does not recover.',
  'WebGL을 사용할 수 없습니다. 브라우저의 그래픽 가속을 켜고 다시 열어주세요.':'WebGL is unavailable. Enable graphics acceleration in your browser and reopen the page.',
  '그래픽 연결이 끊겼습니다. 잠시 후 다시 시도해주세요.':'The graphics context was lost. Please try again shortly.'
 };
 let language='ko';
 try{if(localStorage.getItem(KEY)==='en')language='en';}catch(_){}
 const t=(key,params={})=>String(language==='en'?(en[key]??key):key).replace(/\{(\w+)\}/g,(match,name)=>Object.hasOwn(params,name)?String(params[name]):match);
 const originals=new WeakMap();
 // Remember each UI node's source, so repeated toggles never translate a translation.
 // Inputs and explicitly marked user content are never rewritten.
 function translateValue(node,slot,value){
  let record=originals.get(node);if(!record){record={};originals.set(node,record);}
  let item=record[slot];if(!item||item.output!==value)item={source:value};
  const key=item.source.trim();
  item.output=Object.hasOwn(en,key)?item.source.replace(key,()=>t(key)):item.source;
  record[slot]=item;return item.output;
 }
 function apply(root=document.body){
  document.documentElement.lang=language;
  function walk(node){
   if(node.nodeType===3){const next=translateValue(node,'text',node.nodeValue);if(next!==node.nodeValue)node.nodeValue=next;return;}
   if(node.nodeType!==1||node.hasAttribute('data-i18n-ignore')||/^(SCRIPT|STYLE|TEXTAREA)$/.test(node.tagName))return;
   for(const attr of ['aria-label','placeholder','title','alt'])if(node.hasAttribute(attr)){
    const value=node.getAttribute(attr),next=translateValue(node,attr,value);if(value!==next)node.setAttribute(attr,next);
   }
   if(node.tagName!=='INPUT')for(const child of node.childNodes)walk(child);
  }
  walk(root);
 }
 function setLanguage(value){language=value==='en'?'en':'ko';try{localStorage.setItem(KEY,language);}catch(_){}return language;}
 window.StudioI18n={t,apply,setLanguage,get language(){return language;}};
})();

;
/* Local, dependency-free reference renderer. Smooth implicit solids, sampled area lights,
   approximate gloss and a single floor reflection; not a calibrated light meter. */
(() => {
 'use strict';
 const fragment = `precision highp float;
 uniform vec2 uResolution;
 uniform vec3 uLightPos[4],uLightColor[4];
 uniform vec3 uObjectColor,uBackground;
 uniform float uPower[4],uSize[4],uCastShadow[4],uType[4],uBeam[4];
 uniform float uShape,uGloss,uMaterial,uAmbient,uBackgroundPower,uGradient,uReflection,uShadows,uExposure;
 uniform float uYaw,uPitch,uZoom,uProtect;
 uniform vec3 uProductScale;
 uniform float uLabel;
 uniform sampler2D uDecal;
 vec3 linear(vec3 c){return pow(c,vec3(2.2));}
 // Smooth implicit solids: shared by primary rays, shadows and reflections.
 float blend(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
 float ellipsoid(vec3 p,vec3 r){float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/max(k1,.0001);}
 float roundedCylinder(vec3 p,float radius,float halfHeight,float rounding){
  vec2 q=vec2(length(p.xz)-radius,abs(p.y)-halfHeight);
  return min(max(q.x,q.y),0.)+length(max(q,0.))-rounding;
 }
 float roundedBox(vec3 p,vec3 halfSize,float radius){
  vec3 q=abs(p)-halfSize+radius;
  return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-radius;
 }
 float squeezeTube(vec3 p){
  // A circular opening blends into a flattened section at the sealed end.
  float h=clamp((p.y-.42)/2.04,0.,1.);
  float width=.397+.213*h,depth=mix(.395,.027,smoothstep(.03,1.,h));
  vec2 section=vec2(max(abs(p.x)-width+depth,0.),p.z);
  vec2 q=vec2(length(section)-depth+.018,abs(p.y-1.44)-1.002);
  float wall=length(max(q,0.))+min(max(q.x,q.y),0.)-.018;
  float seam=roundedBox(p-vec3(0.,2.492,0.),vec3(.615,.055,.036),.012);
  float cap=roundedCylinder(p-vec3(0.,.174,0.),.363,.151,.023);
  float collar=roundedCylinder(p-vec3(0.,.388,0.),.371,.032,.01);
  return min(min(wall,seam),min(cap,collar))*.86;
 }
 float localDistance(vec3 p){
  if(uShape<.5)return length(p-vec3(0.,1.05,0.))-1.;
  if(uShape>3.5)return roundedBox(p-vec3(0.,1.15,0.),vec3(.68,1.15,.42),.035);
  if(uShape>2.5)return squeezeTube(p);
  if(uShape<1.5){
   // Bordeaux silhouette: straight barrel, eased shoulders and a long neck.
   float shoulder=smoothstep(1.48,2.04,p.y);
   float radius=mix(.52,.185,shoulder);
   vec2 q=vec2(length(p.xz)-radius+.045,abs(p.y-1.325)-1.28);
   float body=min(max(q.x,q.y),0.)+length(max(q,0.))-.045;
   float lip=roundedCylinder(p-vec3(0.,2.53,0.),.19,.055,.018);
   return blend(body,lip,.018)*.72;
  }
  // Featureless anatomical bust: a full cranium, forward lower face and
  // rounded mandibular plane. The chin sits in front of the shorter neck.
  vec3 h=p-vec3(0.,1.94,-.025);
  float lower=1.-smoothstep(-.48,.12,h.y);
  float head=ellipsoid(vec3(h.x,h.y,h.z-.065*lower),vec3(mix(.455,.39,lower),.61,.435));
  // A gently flattened face keeps the side profile upright and avoids a snout.
  head=-blend(-head,.40-p.z,.12);
  // The jaw rises toward the back of the head rather than tapering to an egg tip.
  float jawPlane=(1.51-.30*p.z-p.y)/1.044;
  head=-blend(-head,-jawPlane,.095);
  float neck=ellipsoid(p-vec3(0.,1.29,-.13),vec3(.26,.36,.27));
  // Broad shoulders, tapered chest and softly rounded flat base.
  float height=clamp(p.y/1.23,0.,1.);
  float width=mix(.55,.93,height);
  vec2 section=vec2(p.x/width,(p.z+.045)/.40);
  float side=(length(section)-1.)*.38;
  float top=p.y-(1.23-.22*pow(abs(p.x)/.93,2.));
  // Round the rim while keeping a broad, planar cut at the bottom.
  float torso=-blend(-side,-top,.25);
  torso=-blend(-torso,p.y-.018,.08);
  return blend(head,blend(neck,torso,.22),.075)*.72;
 }
 float objectDistance(vec3 p){
  // Scale from the floor, using the shortest axis for conservative ray steps.
  return localDistance(p/uProductScale)*min(uProductScale.x,min(uProductScale.y,uProductScale.z));
 }
 vec2 objectBounds(vec3 ro,vec3 rd){
  vec3 safe=vec3(rd.x<0.?min(rd.x,-.00001):max(rd.x,.00001),rd.y<0.?min(rd.y,-.00001):max(rd.y,.00001),rd.z<0.?min(rd.z,-.00001):max(rd.z,.00001));
  vec3 a=(vec3(-1.06,0.,-1.06)*uProductScale-ro)/safe,b=(vec3(1.06,2.84,1.06)*uProductScale-ro)/safe;
  vec3 lo=min(a,b),hi=max(a,b);return vec2(max(max(lo.x,lo.y),lo.z),min(min(hi.x,hi.y),hi.z));
 }
 float traceObject(vec3 ro,vec3 rd){
  if(uShape<.5){vec3 oc=ro-vec3(0.,1.05,0.);float b=dot(oc,rd),disc=b*b-dot(oc,oc)+1.;
   if(disc>=0.){float t=-b-sqrt(disc);if(t>.002)return t;}return 1.e5;
  }
  vec2 bounds=objectBounds(ro,rd);float t=max(.002,bounds.x);
  if(bounds.y<t)return 1.e5;
  for(int i=0;i<88;i++){
   float d=objectDistance(ro+rd*t);
   if(d<.0003)return t;
   t+=max(d,.0003);if(t>bounds.y)break;
  }return 1.e5;
 }
 float hit(vec3 ro,vec3 rd,out vec3 normal){
  float t=traceObject(ro,rd);normal=vec3(0.,1.,0.);
  if(uShape<.5){if(t<1.e4)normal=normalize(ro+rd*t-vec3(0.,1.05,0.));return t;}
  if(t<1.e4){vec3 p=ro+rd*t;vec2 e=vec2(.0012,0.);
   normal=normalize(vec3(objectDistance(p+e.xyy)-objectDistance(p-e.xyy),objectDistance(p+e.yxy)-objectDistance(p-e.yxy),objectDistance(p+e.yyx)-objectDistance(p-e.yyx)));
  }return t;
 }
 float floorVisibility(vec3 p,vec3 lp,float size){
  vec3 delta=lp-p;float dl=length(delta);vec3 rd=delta/dl;
  if(uShape<.5){
   // Keep the original sphere's angular-disk shadow unchanged.
   vec3 v=vec3(0.,1.05,0.)-p;float ds=length(v);
   if(ds>=dl||dot(v,delta)<=0.)return 1.;
   float b=asin(clamp(1./ds,0.,1.)),a=max(.0001,atan(size/dl));
   float d=acos(clamp(dot(v/ds,rd),-1.,1.));
   if(d<=abs(a-b))return 0.;
   if(d>=a+b)return 1.;
   float x=clamp((d*d+a*a-b*b)/(2.*d*a),-1.,1.),y=clamp((d*d+b*b-a*a)/(2.*d*b),-1.,1.);
   float area=a*a*acos(x)+b*b*acos(y)-.5*sqrt(max(0.,(-d+a+b)*(d+a-b)*(d-a+b)*(d+a+b)));
   return clamp(1.-area/(3.14159265*min(a*a,b*b)),0.,1.);
  }
  // Start outside the receiver, not at the solid's bounding box: the penumbra
  // extends past that box and must not acquire a straight clipping edge.
  float t=.018,end=min(dl,length(p-vec3(0.,1.4*uProductScale.y,0.))+2.*max(uProductScale.x,max(uProductScale.y,uProductScale.z))),visibility=1.;
  for(int i=0;i<88;i++){
   float d=objectDistance(p+rd*t);
   if(d<.0008)return 0.;
   visibility=min(visibility,d*dl/(max(size,.0001)*max(t,.008)));
   t+=max(d,.006);if(t>end)break;
  }
  return smoothstep(0.,1.,visibility);
 }
 // Artistic shadow mask: full overlap is opaque regardless of ambient or fill.
 // Rays intersect the same solid as the visible subject, retaining a black core.
 float beamWeight(vec3 p,vec3 lp,float kind,float angle){
  vec3 axis=normalize(vec3(0.,1.,0.)-lp),ray=normalize(p-lp);
  if(kind>2.5&&kind<3.5)return smoothstep(cos(angle*.5),cos(angle*.375),dot(axis,ray));
  if(kind>1.5)return max(0.,dot(axis,ray));
  return 1.;
 }
 float floorShadowMask(vec3 p){
  float mask=0.,hasCaster=0.;
  for(int i=0;i<4;i++){
   if(uPower[i]>.001 && uCastShadow[i]>.5 && uLightPos[i].y>p.y){
    float beam=beamWeight(p,uLightPos[i],uType[i],uBeam[i]);
    float radius=uSize[i]*(uType[i]>4.5&&uType[i]<5.5?.5:1.);
    hasCaster=max(hasCaster,beam);mask=max(mask,beam*(1.-floorVisibility(p,uLightPos[i],radius)));}
  }
  vec2 ground=p.xz/uProductScale.xz;
  return max(mask,hasCaster*.20*exp(-dot(ground,ground)*2.));
 }
 vec4 finishAt(vec3 p){
  if(uLabel<.5)return vec4(uObjectColor,1.);
  vec3 q=p/uProductScale;
  float width=uShape>3.5?1.02:uShape>2.5?.76:.81;
  float center=uShape>3.5?1.15:uShape>2.5?1.43:.87;
  // Object-space projection. Reverse the rear X axis for readable back print.
  vec2 uv=vec2(q.x*sign(q.z)/width,(center-q.y)*uProductScale.y/(width*.5*uProductScale.x))+.5;
  if(max(abs(uv.x-.5),abs(uv.y-.5))>.5)return vec4(uObjectColor,1.);
  uv.y=uv.y*.5+(q.z<0.?.5:0.);
  // Satin paper should remain readable even on a high-gloss package.
  return vec4(texture2D(uDecal,uv).rgb,.08);
 }
 vec3 lighting(vec3 p,vec3 n,vec3 view,bool floorSurface){
  vec3 total=vec3(0.);
  bool coated=uMaterial>.5 && !floorSurface;
  vec4 finish=coated?finishAt(p):vec4(1.);
  vec3 tint=linear(finish.rgb);
  for(int i=0;i<4;i++){
   if(uPower[i]>.001){
    vec3 axis=normalize(uLightPos[i]-vec3(0.,1.,0.));
    vec3 right=normalize(cross(axis,vec3(0.,1.,.001))),up=cross(right,axis);
    bool octagon=uType[i]>3.5&&uType[i]<4.5,strip=uType[i]>4.5&&uType[i]<5.5,panel=uType[i]>5.5;
    for(int s=0;s<8;s++){
     if(s>=4&&!octagon)break;
     float x=(s==0||s==2)?-.58:.58;float y=(s<2)?-.58:.58;
     if(octagon){float angle=float(s)*.78539816;x=.64*cos(angle);y=.64*sin(angle);}
     if(strip)x*=.25;
     if(panel){x*=1.18;y*=.85;}
     vec3 lp=uLightPos[i]+(right*x+up*y)*uSize[i];vec3 delta=lp-p;float dist=length(delta);vec3 l=delta/dist;
     float visibility=1.;
     if(!floorSurface && uCastShadow[i]>.5 && uShadows>0. && traceObject(p+n*.007,l)<dist)visibility=0.;
     visibility=mix(1.,visibility,uShadows);
     float diffuse=max(0.,dot(n,l));
     vec3 halfv=normalize(l+view);float gloss=(floorSurface||coated)?0.:uGloss;
     float spec=pow(max(0.,dot(n,halfv)),mix(14.,150.,gloss))*gloss*1.3;
     total+=tint*linear(uLightColor[i])*uPower[i]*(diffuse+spec)*visibility*(octagon?.125:.25)*beamWeight(p,uLightPos[i],uType[i],uBeam[i]);
    }
    if(coated && uGloss>0.){
     // Reflect the source footprint as one continuous highlight, avoiding four sample dots.
     vec3 ray=reflect(-view,n),toLight=uLightPos[i]-p,l=normalize(toLight);
     float highlight=0.,denom=dot(ray,axis),dist=length(toLight);
     if(uSize[i]>.08 && (uType[i]<.5 || (uType[i]>1.5 && uType[i]<2.5) || strip || octagon || panel)){
      if(denom>.001){float t=dot(toLight,axis)/denom;
       if(t>0.){vec3 offset=p+ray*t-uLightPos[i];float edge=max(.025,t*.018);
        vec2 q=abs(vec2(dot(offset,right),dot(offset,up)));
        if(panel){
         // A second diffuser spreads the reflected source into a low-contrast gradient.
         vec2 uv=q/(uSize[i]*vec2(1.18,.85));
         highlight=.085*exp(-1.8*dot(uv,uv));
        }else if(octagon){
         float d=max(max(q.x,q.y),(q.x+q.y)*.70710678)/uSize[i];
         highlight=(1.-smoothstep(.76,.94,d))*.43;
        }else{
         vec2 radius=uSize[i]*vec2(strip?.2125:.85,.85);
         vec2 falloff=1.-smoothstep(radius,radius+vec2(edge),q);
         highlight=falloff.x*falloff.y;
        }}
      }
     }else highlight=pow(max(0.,dot(n,normalize(l+view))),220.);
     float visibility=1.;vec3 unused;
     if(uCastShadow[i]>.5 && uShadows>0. && traceObject(p+n*.007,l)<dist)visibility=1.-uShadows;
     float edgeBoost=.65+.35*pow(1.-max(0.,dot(n,view)),5.);
     total+=linear(uLightColor[i])*uPower[i]*uGloss*2.4*finish.a*edgeBoost*highlight*visibility*beamWeight(p,uLightPos[i],uType[i],uBeam[i])*step(0.,dot(n,l));
    }
   }
  }return total;
 }
 vec3 surface(vec3 p,vec3 n,vec3 view){
  vec3 lit=lighting(p,n,view,false);
  vec3 pigment=linear(finishAt(p).rgb);
  return uMaterial>.5?pigment*uAmbient+lit:pigment*(vec3(uAmbient)+lit);
 }
 vec3 render(vec2 pixel){
  vec2 uv=(pixel/uResolution-.5)*vec2(uResolution.x/uResolution.y,1.);
  vec3 forward=-vec3(sin(uYaw)*cos(uPitch),sin(uPitch),cos(uYaw)*cos(uPitch));
  vec3 right=normalize(cross(forward,vec3(0.,1.,0.))),up=cross(right,forward);
  vec3 target=vec3(0.,uShape<.5?1.:1.22*uProductScale.y,0.);
  vec3 ro=target-forward*25.+(uv.x*right+uv.y*up)*4.5/uZoom,rd=forward;
  vec3 normal;float t=hit(ro,rd,normal);float plane=-ro.y/rd.y;
  vec3 bg=linear(uBackground)*uBackgroundPower;
  vec3 color;float floorMask=0.;
  if(t<min(plane,1.e4)&&t>0.)color=surface(ro+rd*t,normal,-rd);
  else if(plane>0.){
   vec3 p=ro+rd*plane,n=vec3(0.,1.,0.);
   float grad=1.+uGradient*(.7*exp(-dot(p.xz,p.xz)*.025)-.25);
   vec3 lit=lighting(p,n,-rd,true);
   color=bg*grad*(.72+lit*.28);
   if(uShadows>0.)floorMask=floorShadowMask(p);
   if(uReflection>.001){vec3 reflected=reflect(rd,n),rn;float rt=hit(p+vec3(0.,.008,0.),reflected,rn);
    if(rt<1.e4){vec3 rc=surface(p+vec3(0.,.008,0.)+reflected*rt,rn,-reflected);color=mix(color,rc,uReflection);}
   }
  }else color=bg;
  color*=pow(2.,uExposure);
  if(uProtect>.5){
   // Continuous shoulder above 0.64 in linear light. Keep the midtones unchanged.
   vec3 h=max(color-.64,vec3(0.));
   color=min(color,vec3(.64))+.36*h/(.36+h);
  }
  return pow(clamp(color,0.,1.),vec3(1./2.2))*(1.-uShadows*floorMask);
 }
 void main(){vec2 p=gl_FragCoord.xy;vec3 c=render(p+vec2(-.25,-.25))+render(p+vec2(.25,.25));gl_FragColor=vec4(c*.5,1.);}`;
 function temperature(k){
  const t=k/100,clip=x=>Math.max(0,Math.min(255,x))/255;
  return [clip(t<=66?255:329.698727446*Math.pow(t-60,-.1332047592)),clip(t<=66?99.4708025861*Math.log(t)-161.1195681661:288.1221695283*Math.pow(t-60,-.0755148492)),clip(t>=66?255:t<=19?0:138.5177312231*Math.log(t-10)-305.0447927307)];
 }
 function createDecal(gl){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=512;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#f6f5ef';ctx.fillRect(0,0,512,512);
  ctx.fillStyle='#20232a';ctx.textAlign='center';ctx.font='bold 112px Arial, sans-serif';
  ['FRONT','BACK'].forEach((word,i)=>{
   const y=i*256;
   ctx.fillText(word,256,y+168,421);
   ctx.fillRect(44,y+39,424,5);ctx.fillRect(44,y+212,424,5);
  });
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,canvas);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
 }
 class ReferenceRenderer{
  static lightGeometry(light){
   const rad=Math.PI/180,kind=Math.max(0,['basic','sun','softbox','spot','octabox','strip','panel'].indexOf(light.sourceType)),distance=kind===1?1000:light.distance,az=light.direction*rad,e=light.elevation*rad;
   return {kind,position:[Math.sin(az)*Math.cos(e)*distance,1+Math.sin(e)*distance,Math.cos(az)*Math.cos(e)*distance],size:light.softShadow===false?0:kind===1?Math.tan((light.sunAngle??.53)*rad*.5)*distance:light.size,beam:(light.beamAngle??24)*rad};
  }
  static lightRGB(light){return light.colorMode==='hex'?[1,3,5].map(i=>parseInt(light.color.slice(i,i+2),16)/255):temperature(light.temperature);}
  static backgroundRGB(scene){return scene.backgroundMode==='light'?ReferenceRenderer.lightRGB(scene.lights[scene.backgroundLight??0]):scene.backgroundColorMode==='temperature'?temperature(scene.backgroundTemperature):[1,3,5].map(i=>parseInt(scene.background.slice(i,i+2),16)/255);}
  constructor(canvas){this.canvas=canvas;this.init();}
  init(){
   const gl=this.canvas.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true});if(!gl)throw Error('WebGL을 사용할 수 없습니다. 브라우저의 그래픽 가속을 켜고 다시 열어주세요.');this.gl=gl;
   const compile=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;};
   const vs=compile(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'),fs=compile(gl.FRAGMENT_SHADER,fragment),p=gl.createProgram();gl.attachShader(p,vs);gl.attachShader(p,fs);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));gl.deleteShader(vs);gl.deleteShader(fs);gl.useProgram(p);this.program=p;
   const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
   createDecal(gl);
   this.locations={};for(const name of ['Resolution','LightPos[0]','LightColor[0]','Power[0]','Size[0]','CastShadow[0]','Type[0]','Beam[0]','ObjectColor','Background','Shape','Gloss','Material','Ambient','BackgroundPower','Gradient','Reflection','Shadows','Exposure','Yaw','Pitch','Zoom','Protect','ProductScale','Label'])this.locations[name]=gl.getUniformLocation(p,'u'+name);
  }
  draw(s,w,h){
   const gl=this.gl;if(gl.isContextLost())throw Error('그래픽 연결이 끊겼습니다. 잠시 후 다시 시도해주세요.');
   if(this.canvas.width!==w)this.canvas.width=w;if(this.canvas.height!==h)this.canvas.height=h;gl.viewport(0,0,w,h);gl.useProgram(this.program);
   const loc=this.locations,rad=Math.PI/180;gl.uniform2f(loc.Resolution,w,h);
   const geometry=s.lights.map(l=>ReferenceRenderer.lightGeometry(l)),positions=geometry.flatMap(l=>l.position);
   const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255);
   gl.uniform3fv(loc['LightPos[0]'],positions);gl.uniform3fv(loc['LightColor[0]'],s.lights.flatMap(l=>ReferenceRenderer.lightRGB(l)));gl.uniform1fv(loc['CastShadow[0]'],s.lights.map(l=>l.castsShadow?1:0));gl.uniform1fv(loc['Power[0]'],s.lights.map(l=>l.enabled&&!(l.colorMode==='hex'&&l.color.toLowerCase()==='#000000')?l.power:0));gl.uniform1fv(loc['Size[0]'],geometry.map(l=>l.size));
   gl.uniform1fv(loc['Type[0]'],geometry.map(l=>l.kind));gl.uniform1fv(loc['Beam[0]'],geometry.map(l=>l.beam));
   gl.uniform3fv(loc.ObjectColor,rgb(s.objectColor));gl.uniform3fv(loc.Background,ReferenceRenderer.backgroundRGB(s));
   const size=s.productSizes?.[s.shape];
   const scale=size?size.scale:1;
   gl.uniform3f(loc.ProductScale,scale*(size?.width??1),scale*(size?.height??1),scale*(size?.depth??1));
   gl.uniform1f(loc.Label,size&&s.productLabel?1:0);
   for(const [k,v] of Object.entries({Shape:['sphere','bottle','bust','tube','box'].indexOf(s.shape),Gloss:s.material==='glossy'?(s.glossyStrength??.65):s.gloss,Material:s.material==='glossy'?1:0,Ambient:s.ambient,BackgroundPower:s.backgroundPower,Gradient:s.gradient,Reflection:s.reflectionEnabled===false?0:s.reflection,Shadows:s.shadows?(s.shadowStrength??1):0,Exposure:s.exposure,Yaw:s.yaw*rad,Pitch:s.pitch*rad,Zoom:s.zoom}))gl.uniform1f(loc[k],v);
   gl.uniform1f(loc.Protect,s.highlightProtection?1:0);
   gl.drawArrays(gl.TRIANGLES,0,6);
  }
 }
 window.ReferenceRenderer=ReferenceRenderer;
})();

;
/* Lighting-only description of the current renderer inputs. No network or AI API. */
(() => {
 'use strict';
 function cameraAngles(light, scene) {
  const rad=Math.PI/180,d=(light.direction-scene.yaw)*rad,e=light.elevation*rad,p=scene.pitch*rad;
  // The same right/up/view basis as the renderer, relative to its lighting origin.
  const x=Math.sin(d)*Math.cos(e),y=Math.sin(e)*Math.cos(p)-Math.cos(e)*Math.cos(d)*Math.sin(p),z=Math.cos(e)*Math.cos(d)*Math.cos(p)+Math.sin(e)*Math.sin(p);
  const horizontal=Math.hypot(x,z),az=Math.atan2(x,z)*180/Math.PI,el=Math.atan2(y,horizontal)*180/Math.PI;
  return {az,el};
 }
 // Inverse of cameraAngles. Resolve the rig once, then orbit normally around fixed lights.
 function sceneAngles(az,el,scene){
  const r=Math.PI/180,p=scene.pitch*r,x=Math.sin(az*r)*Math.cos(el*r),y=Math.sin(el*r),z=Math.cos(az*r)*Math.cos(el*r);
  const worldZ=z*Math.cos(p)-y*Math.sin(p),worldY=y*Math.cos(p)+z*Math.sin(p);
  return {direction:(Math.round(scene.yaw+Math.atan2(x,worldZ)/r)+360)%360,elevation:Math.round(Math.atan2(worldY,Math.hypot(x,worldZ))/r)};
 }
 function direction(light,scene){
  const {az,el}=cameraAngles(light,scene);
  const side=Math.abs(az)<22.5?'front':Math.abs(az)<67.5?(az<0?'front-left':'front-right'):Math.abs(az)<112.5?(az<0?'left side':'right side'):Math.abs(az)<157.5?(az<0?'back-left':'back-right'):'behind';
  if(el>70)return 'from above the viewing direction';
  if(el<-70)return 'from below the viewing direction';
  return `from ${side==='behind'?'behind':'the '+side}${el>15?', above camera level':el<-15?', below camera level':', near camera level'}`;
 }
 function softness(l){
  const angular=l.softShadow===false?0:l.sourceType==='sun'?Math.tan((l.sunAngle??.53)*Math.PI/360):l.size/l.distance;
  if(angular<.035)return 'hard, concentrated';
  if(l.sourceType==='strip')return angular<.16?'moderately soft, narrow':'soft, vertically diffused';
  if(angular>=.48&&['octabox','softbox','panel'].includes(l.sourceType))return 'very soft, broadly diffused';
  return angular<.16?'moderately soft':'soft, broad';
 }
 function colorDescription(l){
  if(l.colorMode!=='hex')return `${l.temperature<4500?'warm':l.temperature<=6500?'neutral daylight':'cool'} illumination (${Math.round(l.temperature)} K)`;
  const hex=l.color.toUpperCase(),[r,g,b]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255),max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min;
  if(max===0)return 'black RGB setting (#000000; no emitted light)';
  let name='neutral white';
  if(d/max<.12)name=max<.9?'neutral gray':'neutral white';
  else{let h=(max===r?(g-b)/d:max===g?(b-r)/d+2:(r-g)/d+4)*60;h=(h+360)%360;name=h<15||h>=345?'red':h<45?'orange':h<70?'yellow':h<165?'green':h<195?'cyan':h<255?'blue':h<290?'purple':h<330?'magenta':'pink';}
  return `${name} colored illumination (HEX ${hex})`;
 }
 // Only describe an art direction while its original lighting settings are intact.
 const campaignIntent={
  'beauty-clean':'Use airy, softly graduated light with a gentle wrap and a clean separation at the edges.',
  'beauty-dewy':'Concentrate luminous highlights on raised contours, with a soft transition into the midtones. Avoid an all-over glossy sheen.',
  'beauty-luxury':'Balance a warm, sculpting key with a fine amber rim and deep, softly graduated shadows.',
  'beauty-natural':'Combine warm directional sunlight with cool diffuse bounce. Retain a distinct, slightly softened sun shadow.',
  'beauty-clinical':'Balance broad, near-frontal sources for even illumination, minimal shadow density and neutral, restrained highlights.',
  'beauty-editorial':'Use a concentrated key for a crisp graphic shadow, with a cool accent along the opposite edge.',
  'pack-label':'Keep the front evenly readable with broad, low-contrast reflections. Place the narrow highlight clear of the label area.',
  'pack-glass':'Trace both outer edges with elongated cool reflections and keep the center free of glare.',
  'pack-metal':'Contrast a long warm reflection with a narrower cool accent and a distinct upper highlight. Preserve dark intervals between reflections.'
 };
 function generate(s){
  const active=s.lights.map((l,i)=>({...l,index:i+1})).filter(l=>l.enabled&&l.power>.001&&!(l.colorMode==='hex'&&l.color.toLowerCase()==='#000000'));
  const casting=active.filter(l=>l.castsShadow!==false);
  const sentences=['Lighting only; directions are relative to the current camera view.'];
  if(!s.modified&&Object.hasOwn(campaignIntent,s.preset))sentences.push(campaignIntent[s.preset]);
  const key=active.find(l=>l.index===1),fill=active.find(l=>l.index===2);
  const a=key&&cameraAngles(key,s),b=fill&&cameraAngles(fill,s);
  if(key?.sourceType==='octabox'&&['softbox','panel'].includes(fill?.sourceType)&&a.el>15&&Math.abs(a.az)<46&&b.el<-15&&Math.abs(b.az)<25&&fill.power<key.power&&key.softShadow&&fill.softShadow)
   sentences.push('Use clamshell lighting. Let the upper key define form and the lower fill lift shadows gently. Keep catchlights natural.');
  if(active.length){
   const max=Math.max(...active.map(l=>l.power));
   for(const l of active){
    const source=l.sourceType==='sun'?'Directional sunlight with nearly parallel rays':l.sourceType==='softbox'?'A subject-facing softbox area light':l.sourceType==='spot'?`A focused spotlight aimed at the subject center, with a ${Math.round(l.beamAngle??24)}-degree full beam angle`:'';

    sentences.push(`Light ${l.index}: ${softness(l)} ${colorDescription(l)}, ${direction(l,s)}, intensity ${l.power.toFixed(2)}× (${Math.round(l.power/max*100)}% of the strongest active light's intensity), ${!s.shadows||s.shadowStrength===0||l.castsShadow===false?'without cast shadows':'with cast shadows'}.`);
    const modifier={panel:'Softbox through a diffusion panel with feathered reflections',octabox:'Large Octabox',strip:'Strip Softbox (vertical, 4:1)'}[l.sourceType]||source;
    if(['octabox','strip','panel'].includes(l.sourceType)){
     const {az,el}=cameraAngles(l,s);
     const name={octabox:'Large Octabox',strip:'Strip Softbox',panel:'Softbox through a diffusion panel'}[l.sourceType];
     const form=l.softShadow===false?name+', reduced to a point source':modifier;
     sentences.push(['Key','Fill','Rim','Backlight'][l.index-1]+' modifier: '+form+' (camera azimuth '+Math.round(az)+'°, elevation '+Math.round(el)+'°, distance '+l.distance.toFixed(1)+' m).');
    }else if(modifier)sentences.push(modifier+(l.softShadow===false&&l.sourceType==='softbox'?', reduced to a point source':'')+'.');
   }
  }else sentences.push('No active direct lights.');
  sentences.push(s.ambient===0?'No ambient fill light.':`${s.ambient<.06?'Minimal':s.ambient<.2?'Subtle':s.ambient<.4?'Moderate':'Strong'} neutral ambient fill light.`);
  if(!active.length&&s.ambient===0)sentences.push('No direct or ambient illumination on the subject.');
  else if(!s.shadows||s.shadowStrength===0)sentences.push('Cast shadows and contact shadows disabled; retain directional surface shading.');
  else if(casting.length){
   const kinds=[...new Set(casting.map(l=>softness(l).split(',')[0]))];
   const edge=kinds.length===1?(kinds[0]==='hard'?'crisp shadow edges':kinds[0]==='moderately soft'?'moderately softened shadow edges':'soft shadow edges'):'mixed shadow softness from the different light sources';
   const strength=s.shadowStrength??1;
   sentences.push(`Cast shadows enabled at ${Math.round(strength*100)}% strength, with ${edge} and contact shading.`);
   if(strength===1)sentences.push('Fully black cast-shadow cores, unaffected by ambient or fill light, with edge softness controlled separately.');
  }else sentences.push(active.length?'All active lights have cast shadows disabled.':'Ambient illumination only, with no direct-light cast shadows.');
  if(s.exposure!==0)sentences.push(`Overall exposure ${s.exposure>0?'+':''}${s.exposure.toFixed(1)} EV.`);
  if(s.highlightProtection)sentences.push('Use gentle highlight roll-off. Preserve natural color and fine texture, with controlled reflections that keep printed details clear.');
  return sentences.join(' ');
 }
 const api={generate,direction,cameraAngles,sceneAngles};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
 else window.LightingPrompt=api;
})();

;
// Orthographic view of the same light coordinates as the WebGL scene.
// The camera and sun sit on the outer ring since neither has a local working distance.
(() => {
 'use strict';
 const rad=Math.PI/180,$=id=>document.getElementById(id);
 const fmt=x=>Number(x.toFixed(2));
 const pair=p=>fmt(p[0])+','+fmt(p[1]);
 function project([x,y,z],yaw,tilt){
  const a=yaw*rad,b=tilt*rad,d=x*Math.sin(a)+z*Math.cos(a);
  return [120+x*Math.cos(a)-z*Math.sin(a),104-y*Math.cos(b)+d*Math.sin(b),d*Math.cos(b)+y*Math.sin(b)];
 }
 function line(a,b,color,width=1,dash=''){
  return '<path d="M'+pair(a)+' L'+pair(b)+'" stroke="'+color+'" stroke-width="'+width+'" stroke-dasharray="'+dash+'" fill="none"/>';
 }
 function points(list,color,fill){
  return '<polygon points="'+list.map(pair).join(' ')+'" stroke="'+color+'" fill="'+fill+'" stroke-linejoin="round"/>';
 }
 const on=l=>l.enabled&&l.power>.001&&!(l.colorMode==='hex'&&l.color.toLowerCase()==='#000000');
 // Invert the orthographic projection at the picked lamp's depth. In Top
 // view this is a horizontal work plane, independent of camera heading.
 function moveOnPlane(d,dx,dy){
  const {start,scale,depth,a,b,sun}=d;
  if(!dx&&!dy)return start;
  const u=d.pos[0]-120+dx,v=d.pos[1]-104+dy;
  // Directional lights live on a sphere instead of a distance slider.
  const w=sun?(depth<0?-1:1)*Math.sqrt(Math.max(0,82*82-u*u-v*v)):depth;
  const forward=v*Math.sin(b)+w*Math.cos(b),y=w*Math.sin(b)-v*Math.cos(b);
  const horizontal=Math.hypot(u,forward);
  const direction=horizontal<1e-6?start.direction:(Math.round(a+Math.atan2(u,forward)/rad)+360)%360;
  let elevation=Math.round(Math.atan2(y,horizontal)/rad);
  let distance=sun?start.distance:Math.round(Math.hypot(horizontal,y)/scale*10)/10;
  if(!sun&&d.top){
   // At the distance limits, stop at the reachable radius instead of
   // tilting a lamp up or down as the pointer continues beyond it.
   const [near,far]=d.limits.distance;
   const height=y/scale,limit=d.limits.elevation[height<0?0:1];
   const closest=height/Math.sin(limit*rad);
   distance=Math.max(near,Math.round(closest*10)/10,Math.min(far,distance));
   elevation=Math.round(Math.asin(Math.max(-1,Math.min(1,height/distance)))/rad);
  }
  return {direction,elevation,distance};
 }
 window.createLightMap=(names,limits,select,move)=>{
  const svg=$('rigMap'),panel=$('rigPanel'),toggle=$('rigToggle'),{t}=StudioI18n;
  const drawing=$('rigDrawing'),locations=[];
  let scene,selected,rotation=34,tilt=30,drag=null;
  const markers=names.map((name,i)=>{
   const button=document.createElement('button');
   button.type='button';button.textContent=i+1;button.title=name;button.setAttribute('aria-label',name);
   button.dataset.lamp=i;button.onclick=()=>select(i);drawing.append(button);return button;
  });
  const keys=names.map((name,i)=>{
   const b=document.createElement('button');b.type='button';
   const n=document.createElement('span');n.textContent=i+1;
   b.append(n,name);b.onclick=()=>select(i);$('rigKeys').append(b);return b;
  });
  function paint(){
   if(!scene||panel.hidden)return;
   const lights=scene.lights,origin=[120,104],yaw=scene.yaw+rotation;
   const extent=Math.max(6,...lights.filter(l=>l.sourceType!=='sun').map(l=>l.distance)),scale=drag?.scale??82/extent;
   const proj=v=>project(v,yaw,tilt),grid=(x,z)=>proj([x,-scale,z]);
   const top=tilt===90;
   $('rigHome').setAttribute('aria-pressed',!top);$('rigTop').setAttribute('aria-pressed',top);
   let base='<defs><radialGradient id="rigOrb" cx=".3" cy=".2" r=".8"><stop stop-color="#f0ecff"/><stop offset="1" stop-color="#736b93"/></radialGradient></defs>';
   for(let i=-4;i<=4;i++){
    const s=i*18,m=Math.sqrt(82*82-s*s),color=i===0?'#475268':'#2a3447';
    base+=line(grid(-m,s),grid(m,s),color)+line(grid(s,-m),grid(s,m),color);
   }
   base+='<ellipse cx="120" cy="'+fmt(grid(0,0)[1])+'" rx="82" ry="'+fmt(82*Math.sin(rad*tilt))+'" fill="none" stroke="#475169"/>';
   const camera=proj([Math.sin(scene.yaw*rad)*88*Math.cos(scene.pitch*rad),88*Math.sin(scene.pitch*rad),Math.cos(scene.yaw*rad)*88*Math.cos(scene.pitch*rad)]);
   base+=line(camera,origin,'#70d4d1',1.2,'3 3');
   let marks='',labels='',hits='';
   const devices=lights.map((l,i)=>{
    const {position,kind}=ReferenceRenderer.lightGeometry(l),k=kind===1?82/1000:scale;
    const v=position.map((c,j)=>(c-(j===1?1:0))*k);
    return {l,i,v,pos:proj(v)};
   }).sort((a,b)=>a.pos[2]-b.pos[2]);
   const taken=[origin,camera];
   for(const {l,i,v,pos} of devices){
    const enabled=on(l),chosen=i===selected;
    const color=enabled?'rgb('+ReferenceRenderer.lightRGB(l).map(c=>Math.round(c*255)).join(',')+')':'#81899d';
    const ink=chosen?'#d3b8ff':color;
    const [x,y]=pos,angle=Math.atan2(104-y,120-x),len=Math.hypot(120-x,104-y);
    hits+='<circle data-lamp="'+i+'" cx="'+x+'" cy="'+y+'" r="11" fill="transparent"/>';
    const arrow=(u,w)=>[x+u*Math.cos(angle)-w*Math.sin(angle),y+u*Math.sin(angle)+w*Math.cos(angle)];
    base+=line(pos,grid(v[0],v[2]),chosen?'#9380b8':'#424e63',.9,'2 3');
    if(enabled){
     base+=line(pos,origin,ink,chosen?2:1,chosen?'':'4 2');
     if(len>24)base+=points([arrow(len*.66,0),arrow(len*.66-6,2.7),arrow(len*.66-6,-2.7)],ink,ink);
    }
    const az=l.direction*rad,el=l.elevation*rad;
    const right=[Math.cos(az),0,-Math.sin(az)],up=[-Math.sin(az)*Math.sin(el),Math.cos(el),-Math.cos(az)*Math.sin(el)];
    const size=l.softShadow?Math.max(5,Math.min(14,l.size*4)):3;
    const vertex=(u,w)=>proj(v.map((a,j)=>a+size*(right[j]*u+up[j]*w)));
    const poly=l.sourceType==='octabox'?Array.from({length:8},(_,j)=>vertex(Math.cos((j+.5)*Math.PI/4),Math.sin((j+.5)*Math.PI/4))):
      [[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,w])=>l.sourceType==='panel'?vertex(u*1.18,w*.85):vertex(l.sourceType==='strip'?u*.25:u,w));
    marks+='<g data-lamp="'+i+'" opacity="'+(enabled?1:.52)+'">'+(l.sourceType==='sun'?'<circle r="7" fill="'+color+'" cx="'+x+'" cy="'+y+'"/>':points(poly,ink,enabled?color:'#222c40'))+'</g>';
    let best,score=-Infinity;
    for(let j=0;j<16;j++){
     const a=angle+Math.PI+j*Math.PI/8;
     const q=[Math.max(13,Math.min(227,x+21*Math.cos(a))),Math.max(13,Math.min(199,y+21*Math.sin(a)))];
     const room=Math.min(...taken.map(p=>Math.hypot(p[0]-q[0],p[1]-q[1])));
     const value=Math.min(29,room)+2*Math.cos(a-angle-Math.PI)+Math.hypot(q[0]-x,q[1]-y)*.4;
     if(value>score){best=q;score=value;}
    }
    // Keep the grabbed badge under the pointer while other labels reflow.
    if(drag?.i===i)best=[Math.max(13,Math.min(227,x+drag.offset[0])),Math.max(13,Math.min(199,y+drag.offset[1]))];
    locations[i]={pos,scale,offset:[best[0]-x,best[1]-y]};
    taken.push(best);
    labels+=line(pos,best,ink,.8);
    const marker=markers[i];
    marker.style.left=best[0]/240*100+'%';marker.style.top=best[1]/212*100+'%';
    marker.style.setProperty('--ink',ink);marker.setAttribute('aria-pressed',chosen);
    marker.classList.toggle('inactive',!enabled);
    keys[i].setAttribute('aria-pressed',chosen);
    keys[i].classList.toggle('inactive',!enabled);
    keys[i].querySelector('span').style.borderColor=color;
   }
   const cam='<g transform="translate('+pair(camera)+')" fill="#81dad8"><rect x="-10" y="-6" width="15" height="12" rx="2"/><path d="M6 -3L12 -6V6L6 3Z"/><text text-anchor="middle" font-size="9" y="17">CAM</text></g>';
   svg.innerHTML=base+marks+'<circle cx="120" cy="104" r="10" fill="url(#rigOrb)" stroke="#d5d1ee"/>'+cam+labels+hits;
   const light=lights[selected],{az,el}=LightingPrompt.cameraAngles(light,scene);
   const a=Math.round(az),e=Math.round(el);
   const horizontal=!a?t('정면 기준'):Math.abs(a)===180?t('후면 기준'):t(a<0?'왼쪽':'오른쪽')+' '+Math.abs(a)+'°';
   const vertical=!e?t('수평'):t(e>0?'위':'아래')+' '+Math.abs(e)+'°';
   const distance=light.sourceType==='sun'?t('방향광'):light.distance.toFixed(1)+' m';
   $('rigReadout').textContent=[horizontal,vertical,distance,...(on(light)?[]:[t('꺼짐')])].join(' · ');
  }
  const set=(a,b)=>{rotation=a;tilt=Math.max(6,Math.min(90,b));paint();};
  $('rigHome').onclick=()=>set(34,30);
  $('rigTop').onclick=()=>set(0,90);
  toggle.onclick=()=>{panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',!panel.hidden);paint();};
  drawing.addEventListener('pointerdown',e=>{
   if(drag||e.button!==0||toggle.disabled)return;
   const target=e.target.closest('[data-lamp]');
   const base={x:e.clientX,y:e.clientY,pointer:e.pointerId};
   if(!target){
    drag={...base,a:rotation,b:tilt};
    svg.setPointerCapture(e.pointerId);return;
   }
   const i=Number(target.dataset.lamp),l=scene.lights[i],loc=locations[i];
   const {direction,elevation,distance}=l;
   const width=svg.getBoundingClientRect().width;
   if(!width)return;
   drag={...base,...loc,i,depth:loc.pos[2],a:scene.yaw+rotation,b:tilt*rad,units:240/width,
    sun:l.sourceType==='sun',top:tilt===90,limits,start:{direction,elevation,distance}};
   // Capture on a persistent element, since paint replaces the SVG children.
   (target===markers[i]?target:svg).setPointerCapture(e.pointerId);
   drawing.classList.add('moving');
   select(i);
  });
  drawing.addEventListener('pointermove',e=>{
   if(!drag||drag.pointer!==e.pointerId)return;
   const x=e.clientX-drag.x,y=e.clientY-drag.y;
   if(!drag.moved&&Math.hypot(x,y)<=3)return;
   drag.moved=true;
   if(drag.i===undefined)set(drag.a-x*.75,drag.b+y*.6);
   else move(drag.i,moveOnPlane(drag,x*drag.units,y*drag.units),markers[drag.i]);
  });
  function finish(e){
   if(!drag||(e&&drag.pointer!==e.pointerId))return;
   const wasLamp=drag.i!==undefined;
   drag=null;drawing.classList.remove('moving');
   if(wasLamp)paint();
  }
  for(const event of ['pointerup','pointercancel','lostpointercapture'])drawing.addEventListener(event,finish);
  svg.addEventListener('keydown',e=>{
   if(drag)return;
   const d={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,10],ArrowDown:[0,-10]}[e.key];
   if(d){e.preventDefault();set(rotation+d[0],tilt+d[1]);}
  });
  return {update(s,i){
   if(drag&&(scene!==s||(drag.i!==undefined&&drag.i!==i)))finish();
   scene=s;selected=i;paint();
  }};
 };
})();

;
(() => {
 'use strict';
const pick=s=>document.querySelector(s);
// Position against the actually visible part of the anchor, including the
// inspector's own scrollport and the two sticky headings.
function position(root,anchor,center){
 const card=root.querySelector('.tour-card'),ring=root.querySelector('.tour-ring');
 const inspector=anchor.closest('.inspector'),header=pick('.header');
 const inner=inspector&&getComputedStyle(inspector).position==='sticky';
 const fixed=getComputedStyle(header).position==='sticky';
 const preview=pick('#preview');
 const top=inner?pick('.inspector-heading').getBoundingClientRect().bottom:fixed?header.getBoundingClientRect().bottom:0;
 const width=document.documentElement.clientWidth,height=window.innerHeight;
 let r=anchor.getBoundingClientRect();
 const beside=Math.max(r.left,width-r.right)-36;
 card.style.maxWidth=beside>=254&&r.height>height-top-260?Math.min(352,beside)+'px':'';
 const cw=card.offsetWidth,ch=card.offsetHeight;
 const clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
 const edge=anchor.closest('.header')?0:top;
 const gap=18,room=height-edge,side=r.left>cw+30||width-r.right>cw+30;
 const stack=inner&&room>=r.height+ch+gap+30;
 if(center&&inner){
  const bounds=preview.getBoundingClientRect(),headerBottom=header.getBoundingClientRect().bottom;
  const offset=stack?0:Math.min(90,Math.max(0,(height-headerBottom-bounds.height)/2-12));
  window.scrollBy({top:bounds.top-(height+headerBottom-bounds.height)/2+offset,behavior:'instant'});
 }
 if(center&&!(fixed&&anchor.closest('.header'))){
  const space=side&&!stack?room:Math.max(80,room-ch-gap-12);
  const y=edge+Math.max(14,(space-r.height)/2);
  const dest=inner?inspector:window;
  const delta=anchor.closest('.header')?-scrollY:r.top-y;
  if(Math.abs(delta)>2){
   dest.scrollBy({top:delta,behavior:'instant'});
   r=anchor.getBoundingClientRect();
  }
 }
 const x1=clamp(r.left-5,4,width-8),x2=clamp(r.right+5,x1+4,width-4);
 const y1=clamp(r.top-5,Math.min(edge+3,height-10),height-8),y2=clamp(r.bottom+5,y1+4,height-4);
 Object.assign(ring.style,{left:x1+'px',top:y1+'px',width:x2-x1+'px',height:y2-y1+'px'});
 // Keep the live lighting result visible while the inspector is highlighted.
 ring.style.clipPath='';
 let previewBounds;
 if(inner){
  previewBounds=preview.getBoundingClientRect();
  const l=previewBounds.left-x1-2,t=Math.max(previewBounds.top,header.getBoundingClientRect().bottom)-y1-2;
  const right=previewBounds.right-x1-2,b=previewBounds.bottom-y1-2;
  if(b>t)ring.style.clipPath=`polygon(evenodd,-200vmax -200vmax,200vmax -200vmax,200vmax 200vmax,-200vmax 200vmax,-200vmax -200vmax,${l}px ${t}px,${l}px ${b}px,${right}px ${b}px,${right}px ${t}px,${l}px ${t}px)`;
 }
 // The surrounding shield intercepts clicks, while the real control stays interactive.
 root.querySelector('.tour-shield').style.clipPath=`polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,${x1}px ${y1}px,${x1}px ${y2}px,${x2}px ${y2}px,${x2}px ${y1}px,${x1}px ${y1}px)`;
 let x=(x1+x2-cw)/2,y;
 if(y2+gap+ch<=height-10)y=y2+gap;
 else if(y1-ch-gap>=edge+8)y=y1-ch-gap;
 else if(side){
  x=x1>cw+24?x1-gap-cw:x2+gap;
  y=(y1+y2-ch)/2;
  if(inner&&x<previewBounds.right)y=height-ch-10;
 }else y=y1-edge>height-y2?10:height-ch-10;
 Object.assign(card.style,{left:clamp(x,10,width-cw-10)+'px',top:clamp(y,10,height-ch-10)+'px'});
}

const chapters=[
 ['기본 사용법','Getting started',[
  ['#subjectTabs','피사체를 골라보세요','Choose a subject','구체로 빛의 방향을, 인물로 얼굴의 명암을 살펴보세요. 제품을 누르면 병, 튜브, 직육면체를 고를 수 있어요.','Use the sphere to see light direction or the bust for facial shading. Choose Product for a bottle, squeeze tube or box.'],
  ['#preview','원하는 각도 찾기','Find a viewing angle','미리보기를 드래그해 시점을 돌리고 휠로 확대해 보세요. 아래 버튼으로 정면이나 측면으로 돌아올 수 있어요.','Drag to orbit and scroll to zoom. Use the buttons below to return to a front or side view.'],
  ['#filters','프리셋 찾기','Browse presets','제품이나 인물처럼 원하는 분류를 고르세요. 아래에 해당 조명의 미리보기가 나타나요.','Choose a category such as Product or Portrait. The thumbnails below show matching lighting setups.'],
  ['#presetGrid .preset','조명 적용하기','Apply a preset','미리보기를 눌러 조명과 배경을 함께 적용하세요. 피사체와 시점은 그대로예요.','Select the thumbnail to apply its lighting and background. Your subject and view stay the same.'],
  ['#views','빛과 그림자 확인하기','Check the result','정면과 45도를 비교해 보세요. 조명은 고정되고 시점만 달라져요.','Compare Front and 45°. The lights stay in place while the view changes.']
 ]],
 ['피사체와 재질','Subject & material',[
  ['#shape','형태 바꾸기','Change the shape','제품을 선택하면 미리보기 위에서 크기와 비율을 조절할 수 있어요. 앞뒤 라벨을 켜면 정면과 후면을 구분할 수 있고 저장한 PNG에도 표시돼요.','Choose a product to adjust its size and proportions above the preview. Enable front/back labels to identify each face in the preview and saved PNG.'],
  ['.subject-color-control','피사체 색상 고르기','Choose a subject color','색상칸을 눌러 원하는 색을 지정하세요. 빛의 색만 비교하려면 기본색으로 회색을 복원하세요.','Select the swatch to set the color. Choose Default to return to neutral gray when comparing lights.'],
  ['#material','광택 표현 선택하기','Choose a finish','Glossy를 선택하면 조명의 모양이 표면에 선명하게 비쳐요.','Choose Glossy to see the shape of a light reflected on the surface.'],
  ['#subjectControls .control:not([hidden])','광택 강도 조절하기','Adjust gloss intensity','강도를 올려 하이라이트를 확인하세요. 재질마다 마지막 강도가 따로 저장돼요.','Increase the intensity to see stronger highlights. Each material remembers its own value.']
 ]],
 ['조명과 색상','Lighting & color',[
  ['#lightTabs','조명 선택하기','Select a light','메인광은 주된 명암을 만들고, 보조광은 어두운 면을 밝혀요. 윤곽광과 후광은 가장자리를 살려줘요.','Key sets the main shading. Fill lifts dark areas. Rim and backlight help separate the edges from the background.'],
  ['#lightingPanel .switch-row','선택한 조명 켜기','Enable the light','불이 꺼진 조명은 여기서 켜세요. 바로 아래에서 이 조명이 그림자를 만들지도 따로 정할 수 있어요.','Turn on the selected light here. The next switch controls whether this light casts a shadow.'],
  ['#lightType','빛의 종류 바꾸기','Choose the source','부드러운 제품 사진에는 소프트박스, 좁은 영역을 밝힐 때는 핀 라이트를 골라보세요. 자연광은 먼 햇빛을 표현해요.','Try Softbox for soft product lighting or Spot for a narrow beam. Sun simulates distant sunlight.'],
  ['#lightColorMode','색온도 또는 HEX','Temperature or HEX','따뜻하거나 시원한 느낌은 색온도로, 특정 색은 HEX로 정하세요. 아래 색상 입력에서 값을 바꿀 수 있어요.','Choose temperature for warmer or cooler light, or HEX for a specific color. Adjust the value in the color controls below.'],
  ['#temperatureControls:not([hidden]),#hexControls:not([hidden])','빛의 색 맞추기','Set the light color','색온도를 낮추면 따뜻해지고 높이면 푸른빛이 돌아요. 3,200 K와 6,500 K를 비교해 보세요.','Lower values look warmer and higher values look cooler. Compare 3,200 K and 6,500 K.'],
  ['.background-link','배경색 연결하기','Link the background color','조명과 연동을 누르고 따라갈 조명을 고르세요. 색만 연결되고 배경 밝기는 따로 조절돼요.','Choose Link to light and pick a light. Only its color is linked. Background brightness stays independent.'],
  ['#lightControls','방향과 밝기 맞추기','Aim the light','수평 방향을 바꾸면서 그림자가 어디로 움직이는지 보세요. 높이 각도와 밝기로 명암을 다듬으세요.','Change horizontal direction and watch the shadow move. Refine the result with elevation and intensity.']
 ]],
 ['그림자와 반사','Shadows & reflection',[
  ['#lightingPanel .switch-row + .switch-row','그림자 개수 정하기','Choose which lights cast shadows','그림자가 여러 개라면 메인광만 그림자를 만들게 하고 다른 조명의 이 옵션을 꺼보세요.','For a single shadow, enable this option for the key light and disable it for the other lights.'],
  ['#shadowsPanel','강도와 풀림 나누기','Set strength and softness','강도 100%는 그림자 중심을 검게 만들어요. 풀림을 켜고 광원 크기나 햇빛 퍼짐을 높이면 가장자리가 부드러워져요.','At 100% the shadow core is black. Enable soft shadows and increase light size or sun spread to soften the edges.'],
  ['#reflectionPanel','바닥에 비치는 모습','Reflect the subject','바닥 반사를 켜고 강도를 조절하세요. 표면의 Glossy와 별개로 조절할 수 있어요.','Enable floor reflection and adjust its strength. It works independently of the glossy surface.'],
  ['#environmentControls .control:has(#scene-backgroundPower)','배경 밝기 정하기','Set background brightness','배경색을 조명과 연결했어도 이 슬라이더로 배경 밝기만 조절할 수 있어요.','This slider changes only the background brightness, even when the color follows a light.']
 ]],
 ['프롬프트와 PNG','Prompt & PNG',[
  ['#promptPanel','영문 프롬프트 복사하기','Copy the English prompt','현재 조명의 방향, 색과 그림자가 자동으로 반영돼요. 프롬프트 복사를 누르세요. 피사체나 화풍은 별도로 설명하면 돼요.','Copy the prompt describing your light directions, colors and shadows. Describe the subject and style separately.'],
  ['.export-fields','이미지 크기 고르기','Choose the image size','만들 이미지에 맞춰 화면 비율과 긴 변의 해상도를 선택하세요.','Select an aspect ratio and resolution for the longer edge of the reference image.'],
  ['#saveTop','조명 레퍼런스 활용하기','Use your lighting reference','PNG 저장을 누르세요. 이미지 생성 도구에 원본과 저장한 PNG를 첨부하고, 복사한 프롬프트와 함께 “원본의 구도와 인물은 유지하고 참고 이미지의 조명만 적용해 줘”라고 요청해 보세요.','Save the PNG. Attach it and your original image to your image generator. Paste the prompt and ask it to keep the subject and composition while applying only the reference lighting.']
 ]]
];
const seenKey='formakim-lighting-v2-tour-basic-v1';
const english=()=>document.documentElement.lang==='en';
const tr=(ko,en)=>english()?en:ko;
const byId=id=>document.getElementById(id);
const set=(id,ko,en)=>{byId(id).textContent=tr(ko,en);};

window.installLightingTours=({beginPractice,canStart,isBusy})=>{
 const help=byId('helpDialog'),root=byId('studioTour'),card=pick('.tour-card'),menu=pick('.tour-menu');
 const next=byId('tourNext'),prev=byId('tourPrev'),skip=byId('tourSkip'),jump=byId('tourJump');
 let chapter=0,index=0,anchor,origin,restore=null,frame=0;
 const active=()=>!root.hidden;
 // The short introduction also covers the two outputs, without repeating them in the full tour.
 const basics=[...chapters[0][2],chapters[4][2][0],chapters[4][2][2]];
 const currentSteps=()=>chapter===0&&!restore?basics:chapters[chapter][2];
 function paintHelp(){
  set('helpTitle','Lighting Studio 사용 안내','Lighting Studio guide');
  set('helpClose','닫기','Close');
  menu.replaceChildren();
  const label=document.createElement('strong');
  label.textContent=tr('단계별 튜토리얼','Guided tours');menu.setAttribute('aria-label',label.textContent);menu.append(label);
  for(let i=-1;i<chapters.length;i++){
   const b=document.createElement('button');b.type='button';b.dataset.tour=i<0?'all':String(i);
   b.textContent=i<0?tr('전체 튜토리얼 시작하기 →','Start full tour →'):(i+1)+'. '+tr(...chapters[i].slice(0,2))+' ↗';
   b.onclick=()=>{help.close();start(i)};menu.append(b);
  }
  const list=pick('.help-list');list.replaceChildren();
  for(const [ko,en,desc,translation] of [
   ['피사체와 조명을 고르세요.','Choose a subject and preset.','구체·제품·인물 중 하나를 고른 뒤 미리보기 아래의 프리셋을 눌러 보세요.','Select a sphere, product or portrait, then choose a preset below the preview.'],
   ['원하는 빛을 만드세요.','Shape the light.','배치도에서 번호나 조명을 끌어 위치를 옮기세요. 빈 곳을 끌면 배치도가 회전해요. 평면에서는 앞뒤와 좌우를 조절하기 편해요. 색, 그림자와 반사를 다듬고 내 프리셋으로 저장하세요.','Drag a number or light to move it. Drag empty space to orbit the map. Use Top to move lights across the floor plane. Adjust color, shadows and reflections, then save a custom preset.'],
   ['이미지 제작에 활용하세요.','Use the result in your image request.','원본과 조명 참고 PNG를 함께 첨부하고 영문 프롬프트를 붙여 넣으세요. 원본에서 유지할 부분도 적어 주세요.','Attach your original and the lighting PNG, paste the English prompt and specify what to keep from the original.']
  ]){
   const item=document.createElement('li'),title=document.createElement('strong');title.textContent=tr(ko,en);
   item.append(title,document.createElement('br'),tr(desc,translation));list.append(item);
  }
  set('practiceNote','전체 튜토리얼은 연습용 장면에서 진행해요. 종료하면 원래 장면으로 돌아와요. 개별 안내에서는 현재 장면을 직접 수정해요.','The full tour uses a practice scene and restores your original on exit. Individual tours edit your current scene.');
  set('offlineNote','인터넷 없이 사용할 수 있어요. 설정과 내 프리셋은 이 브라우저에 저장돼요. 장면 설정의 되돌리기 또는 Ctrl+Z (Mac은 ⌘Z)로 최근 30단계까지 되돌릴 수 있어요. S로 PNG 저장, R로 장면 초기화, Esc로 안내를 종료하세요.','Works offline. Settings and presets are stored in this browser. Use Undo in Scene settings or Ctrl+Z (⌘Z on Mac) to undo up to 30 edits. Press S to save PNG, R to reset the scene and Esc to exit the guide.');
 }
 function show(center=true){
  const [ko,en]=chapters[chapter],steps=currentSteps(),last=index===steps.length-1;
  let [selector,title,titleEn,body,bodyEn]=steps[index];
  anchor=pick(selector);
  if(!anchor){
   anchor=byId('filters');title='기본 프리셋 보기';titleEn='Find a built-in preset';
   body='전체를 눌러 프리셋을 표시한 뒤 다음을 누르세요.';bodyEn='Select All to show the built-in presets, then choose Next.';
  }
  if(anchor.id==='hexControls'){
   body='색상칸을 누르거나 HEX 코드 여섯 자리를 입력하고 Enter를 누르세요. 예를 들어 #FFD5B5는 따뜻한 살구색이에요.';
   bodyEn='Use the color picker or enter a six-digit HEX code and press Enter. Try #FFD5B5 for a warm peach light.';
  }
  if(anchor.matches('#lightType,#lightColorMode,#lightControls,#temperatureControls,#hexControls')&&!byId('lightEnabled').checked){
   anchor=pick('#lightingPanel .switch-row');body='선택한 조명이 꺼져 있어요. 여기서 켜면 해당 설정으로 이어져요.';bodyEn='This light is off. Turn it on here to continue with this setting.';
  }
  root.hidden=false;
  byId('tourStep').textContent=restore?(chapter+1)+' / '+chapters.length+' · '+tr(ko,en):tr(ko,en)+' · '+(index+1)+' / '+steps.length;
  byId('tourChapter').hidden=!restore;
  pick('#tourChapter span').textContent=tr('연습 중','Practice')+' · '+(index+1)+' / '+steps.length;
  jump.hidden=last||chapter===chapters.length-1;
  set('tourJump','이번 장 건너뛰기 →','Skip chapter →');
  set('tourTitle',title,titleEn);set('tourText',body,bodyEn);
  set('tourLanguage','EN','한국어');
  byId('tourLanguage').setAttribute('aria-label',tr('Switch to English','한국어로 변경'));
  skip.textContent=restore?tr('전체 종료','Exit tour'):tr('건너뛰기','Skip');
  prev.hidden=index===0&&(!restore||chapter===0);set('tourPrev','이전','Back');
  next.textContent=last?(restore&&chapter<chapters.length-1?tr('다음 장','Next chapter'):tr('완료','Done')):tr('다음 →','Next →');
  byId('tourFull').hidden=!!restore||chapter!==0||!last;
  set('tourFull','전체 기능 둘러보기 →','Start full tour →');
  byId('tourDots').innerHTML=steps.map((_,n)=>n===index?'<i class="current"></i>':'<i></i>').join('');
  card.scrollTop=0;position(root,anchor,center);
  if(center)next.focus({preventScroll:true});
 }
 function remember(){try{localStorage.setItem(seenKey,'1')}catch{}}
 function start(id){
  if(active()||isBusy())return;
  origin={focus:document.activeElement,y:scrollY,panel:byId('inspector').scrollTop};
  chapter=Math.max(0,id);index=0;
  if(id<0)restore=beginPractice();
  show();
 }
 function close(){
  if(!active()||isBusy())return;
  if(!chapter||restore)remember();
  root.hidden=true;
  if(restore){restore();restore=null;}
  origin.focus?.focus({preventScroll:true});
  window.scrollTo({top:origin.y,behavior:'instant'});byId('inspector').scrollTop=origin.panel;
 }
 function advance(){
  if(isBusy())return;
  if(index<currentSteps().length-1)index++;
  else if(restore&&chapter<chapters.length-1){chapter++;index=0;}
  else return close();
  show();
 }
 next.onclick=advance;skip.onclick=close;
 jump.onclick=()=>{chapter++;index=0;show()};
 prev.onclick=()=>{if(index)index--;else if(restore&&chapter>0){chapter--;index=chapters[chapter][2].length-1;}show()};
 byId('tourFull').onclick=()=>{close();start(-1)};
 byId('tourLanguage').onclick=()=>{
  const language=byId('language');language.value=english()?'ko':'en';language.dispatchEvent(new Event('change'));
 };
 byId('language').addEventListener('change',()=>{paintHelp();if(active())show()});
 byId('helpButton').onclick=()=>{paintHelp();help.showModal();help.scrollTop=0;};
 byId('helpClose').onclick=()=>help.close();
 help.addEventListener('click',e=>{if(e.target===help){const r=help.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)help.close();}});
 function layout(){
  if(!active()||frame)return;
  frame=requestAnimationFrame(()=>{frame=0;if(active())position(root,anchor,false)});
 }
 window.addEventListener('scroll',layout,true);
 window.addEventListener('resize',()=>{if(active())position(root,anchor,true)});
 document.addEventListener('keydown',e=>{
  if(!active())return;
  if(e.key==='Escape'){e.preventDefault();close();return;}
  if(e.key==='Tab'){
   const items=[...card.querySelectorAll('button'),anchor,...anchor.querySelectorAll('button,input,select,textarea,canvas,summary')].filter(el=>el.tabIndex>=0&&!el.disabled&&el.getClientRects().length);
   const at=items.indexOf(document.activeElement);
   if(items.length){e.preventDefault();items[(at+(e.shiftKey?-1:1)+items.length)%items.length].focus({preventScroll:true});}
  }else if(card.contains(e.target)){
   if(e.key==='ArrowRight')advance();
   if(e.key==='ArrowLeft'&&!prev.hidden)prev.click();
  }
 });
 document.addEventListener('click',e=>{
  if(!active()||!anchor.contains(e.target))return;
  if(anchor.id==='filters'&&currentSteps()[index][0]!=='#filters')show();
  else if(anchor.matches('#subjectTabs,#views,#filters,.preset')&&e.target.closest('button'))advance();
  else layout();
 });
 document.addEventListener('change',e=>{
  if(active()&&e.target.id==='lightEnabled'&&anchor.contains(e.target))show();
  else if(active()&&anchor.contains(e.target)&&e.target.matches('select')&&!anchor.matches('.background-link,.export-fields'))advance();
  else layout();
 });
 paintHelp();
 let seen=false;try{seen=localStorage.getItem(seenKey)==='1'}catch{}
 if(canStart&&!seen)requestAnimationFrame(()=>{if(!help.open&&!active())start(0)});
};
})();

;
(() => {
 'use strict';
 const $=id=>document.getElementById(id),clone=x=>JSON.parse(JSON.stringify(x));
 const {t}=StudioI18n;
 const KEY='formakim-lighting-v2',MINE_KEY=KEY+'-presets';
 const light=(direction,elevation,power,size,temperature=5600,enabled=true)=>({direction,elevation,power,size,temperature,enabled,sourceType:'basic',beamAngle:24,sunAngle:.53,colorMode:'temperature',color:'#ffffff',softShadow:true,distance:6});
 const LIGHT_NAMES=['메인광','보조광','윤곽광','후광'];
 const BASE={shape:'sphere',objectColor:'#b4b4b4',gloss:.18,material:'basic',glossyStrength:.65,background:'#777980',backgroundMode:'independent',backgroundLight:0,backgroundColorMode:'hex',backgroundTemperature:5600,backgroundPower:1,gradient:.5,reflection:.5,reflectionEnabled:false,ambient:.10,highlightProtection:false,exposure:0,shadows:true,shadowStrength:1,yaw:0,pitch:19,zoom:1,aspect:1,resolution:1024,preset:'soft',modified:false,lights:[light(315,40,1.6,2.4),light(55,20,.3,2),light(155,30,.65,1.4),light(180,15,3,.8,5600,false)]};
 BASE.lights.forEach((l,i)=>l.castsShadow=i===0);
 const products=['bottle','tube','box'];
 const productRanges={scale:[.5,1.5],width:[.65,1.35],height:[.65,1.35],depth:[.65,1.35]};
 BASE.productSizes=Object.fromEntries(products.map(id=>[id,{scale:1,width:1,height:1,depth:1}]));
 BASE.lastProduct='bottle';
 BASE.productLabel=false;
 // Camera-relative rigs. Only the key casts a shadow, and each lamp remains editable.
 const lamp=(sourceType,az,el,power,size,temperature=5600)=>({sourceType,az,el,power,size,temperature});
 const campaign=(category,id,name,tag,settings,...rig)=>({
  id,name,category,note:category.toUpperCase()+' / '+tag,rig,
  settings:{highlightProtection:true,...settings}
 });
 const PRESETS=[
  {id:'soft',name:'소프트 스튜디오',category:'studio',note:'SOFT STUDIO',settings:{}},
  {id:'silhouette',name:'실루엣',category:'product',note:'PRODUCT / SILHOUETTE',settings:{background:'#d8d8d8',backgroundPower:1.1,gradient:.4,ambient:.003,reflection:.42,lights:[light(0,25,0,1,5600,false),light(155,15,2.8,.8),light(205,15,2.8,.8)]}},
  {id:'clean',name:'클린 스튜디오',category:'product',note:'PRODUCT / CLEAN',settings:{background:'#dedee2',backgroundPower:1,gradient:0,ambient:.22,reflection:.12,lights:[light(315,50,1.6,2.8),light(45,25,.8,2.5),light(175,40,.8,2)]}},
  {id:'luxury',name:'로우키',category:'product',note:'PRODUCT / LOW KEY',settings:{background:'#22252c',ambient:.018,reflection:.5,gradient:.9,lights:[light(285,30,1.2,.65),light(45,20,.08,2),light(150,25,2.2,.9)]}},
  campaign('product','pack-label','화장품 · 라벨 강조','LABEL',
   {background:'#f1f0eb',backgroundPower:1.25,gradient:.05,ambient:.23,shadowStrength:.2,exposure:-.2},
   lamp('panel',-38,25,1.45,3.8),lamp('panel',34,-12,.85,3.5),lamp('strip',109,8,.5,2.8)),
  campaign('product','pack-glass','화장품 · 유리병 윤곽','GLASS',
   {background:'#45586b',backgroundPower:1.1,gradient:.75,ambient:.06,shadowStrength:.4,exposure:-.3,reflection:.4},
   lamp('panel',8,6,.45,3.6),lamp('strip',-116,5,1.75,3.5,6500),lamp('strip',116,5,1.65,3.5,6500),lamp('softbox',180,36,.8,2.8,6200)),
  campaign('product','pack-metal','화장품 · 메탈 광택','METAL',
   {background:'#423632',backgroundPower:.95,gradient:.85,ambient:.07,shadowStrength:.55,exposure:-.4,reflection:.55},
   lamp('strip',-68,-5,1.6,3.1,4300),lamp('panel',25,12,.65,3.2),lamp('strip',103,6,1.25,2.6,6200),lamp('softbox',-152,55,1.15,1.6,4800)),
  {id:'warm',name:'따뜻하고 부드럽게',category:'portrait',note:'PORTRAIT / WARM SOFT',settings:{background:'#a69b8c',ambient:.16,gradient:.5,lights:[light(320,30,1.7,2.8,4000),light(40,15,.5,2.5,4800),light(155,35,.65,1.8,4300)]}},
  campaign('portrait','beauty','화장품 광고','CLAMSHELL',
   {background:'#ebecee',backgroundPower:1.28,gradient:.08,ambient:.16,shadowStrength:.25,exposure:-.3},
   lamp('octabox',-29,30,1.6,3.35),lamp('panel',0,-27,.7,3),lamp('strip',132,28,.35,2.45)),
  campaign('portrait','beauty-clean','클린 뷰티','CLEAN',
   {background:'#f5eee3',backgroundPower:1.2,gradient:.15,ambient:.2,shadowStrength:.2,exposure:-.2},
   lamp('panel',39,18,1.6,4,5400),lamp('softbox',-45,-8,.6,3.4),lamp('octabox',-136,30,.7,3.1,5900)),
  campaign('portrait','beauty-dewy','듀이 글로우','DEWY',
   {background:'#d8b5b2',backgroundPower:1.2,gradient:.4,ambient:.1,shadowStrength:.3,exposure:-.4},
   lamp('octabox',-31,22,1.75,1.55,5200),lamp('panel',6,-30,.35,3.2),lamp('strip',96,8,.95,1.55,6000),lamp('strip',-121,18,.65,2.35,4800)),
  campaign('portrait','beauty-luxury','럭셔리 스킨케어','LUXURY',
   {background:'#514039',backgroundPower:.85,gradient:.9,ambient:.05,shadowStrength:.6,exposure:-.4},
   lamp('octabox',-51,27,1.65,2.65,4500),lamp('panel',24,-9,.25,3.1,5100),lamp('strip',127,20,1.3,2.6,3600)),
  campaign('portrait','beauty-natural','내추럴 뷰티','NATURAL',
   {background:'#d2c9aa',backgroundPower:1.05,gradient:.35,ambient:.17,shadowStrength:.4,exposure:-.2},
   {...lamp('sun',-62,21,1.45,2,4600),sunAngle:12},lamp('panel',32,4,.65,4,6500),lamp('softbox',145,29,.45,3,5200)),
  campaign('portrait','beauty-clinical','클리니컬 뷰티','CLINICAL',
   {background:'#e6f3ff',backgroundPower:1.45,gradient:0,ambient:.32,shadowStrength:.1,exposure:-.1},
   lamp('panel',-22,12,1.05,4,6200),lamp('panel',22,9,1,4,6200),lamp('softbox',180,41,.55,3.5,6400)),
  campaign('portrait','beauty-editorial','에디토리얼 뷰티','EDITORIAL',
   {background:'#604152',backgroundPower:.9,gradient:.55,ambient:.04,shadowStrength:.8,exposure:-.3},
   {...lamp('spot',58,31,2.15,.05,5500),beamAngle:36},lamp('panel',-26,-7,.2,2.9,6800),lamp('strip',-113,12,1.25,1.6,8000)),
  {id:'window',name:'창가의 빛',category:'portrait',note:'PORTRAIT / WINDOW',settings:{background:'#8a8b88',ambient:.07,gradient:.5,lights:[light(290,25,2,2.7,6000),light(60,10,.2,2,6000),light(160,30,0,1,5600,false)]}},
  {id:'split',name:'강한 측면 명암',category:'portrait',note:'PORTRAIT / SIDE LIGHT',settings:{background:'#353840',ambient:.025,gradient:.3,lights:[light(270,15,1.8,.25),light(45,15,.02,2),light(160,30,.25,.5)]}},
  {id:'cool',name:'차가운 영화 분위기',category:'portrait',note:'PORTRAIT / COOL MOOD',settings:{background:'#525c70',ambient:.055,gradient:.9,lights:[light(310,30,1.4,1.3,8000),light(55,20,.12,2,6500),light(150,25,1.6,.9,9000)]}},
  {id:'backlit',name:'노을 역광',category:'studio',note:'STUDIO / SUNSET',settings:{background:'#bca48b',ambient:.06,gradient:.8,lights:[light(0,20,.18,2,5600),light(135,15,2.5,1.4,3200),light(225,20,1.2,1.2,3800)]}},
  {id:'dramatic',name:'선명한 명암',category:'studio',note:'STUDIO / HARD LIGHT',settings:{background:'#58585b',ambient:.025,gradient:.2,lights:[light(310,45,1.9,.05),light(45,15,0,1,5600,false),light(150,30,0,1,5600,false)]}},
  {id:'highkey',name:'밝고 가벼운 빛',category:'studio',note:'STUDIO / HIGH KEY',settings:{background:'#e3e3e3',ambient:.28,gradient:0,lights:[light(325,45,1.5,3),light(40,30,1,3),light(180,50,1,2)]}},
  {id:'overhead',name:'상부 집중광',category:'product',note:'PRODUCT / OVERHEAD',settings:{background:'#49494f',ambient:.035,gradient:.85,lights:[light(0,85,2,.7),light(45,10,.08,2),light(180,40,.4,1)]}}
 ];
 const ranges={backgroundTemperature:[1800,10000],shadowStrength:[0,1],gloss:[0,1],glossyStrength:[0,1],backgroundPower:[0,2],gradient:[0,1],reflection:[0,1],ambient:[0,.6],exposure:[-2,2],yaw:[0,360],pitch:[5,85],zoom:[.6,1.8]};
 const lr={beamAngle:[5,90],sunAngle:[.1,15],direction:[0,360],elevation:[-60,85],power:[0,4],size:[.05,4],temperature:[1800,10000],distance:[2,12]};
 function bounded(v,range,fallback){return typeof v==='number'&&Number.isFinite(v)?Math.max(range[0],Math.min(range[1],v)):fallback;}
 function sanitize(raw){
  const s=clone(BASE);if(!raw||typeof raw!=='object')return s;
  for(const [key,range] of Object.entries(ranges))s[key]=bounded(raw[key],range,s[key]);
  for(const key of ['objectColor','background'])if(typeof raw[key]==='string'&&/^#[\da-f]{6}$/i.test(raw[key]))s[key]=raw[key];
  if(raw.backgroundColorMode==='temperature')s.backgroundColorMode='temperature';
  if(raw.backgroundMode==='light')s.backgroundMode='light';
  if(Number.isInteger(raw.backgroundLight)&&raw.backgroundLight>=0&&raw.backgroundLight<4)s.backgroundLight=raw.backgroundLight;
  if(raw.material==='glossy')s.material='glossy';
  if(['sphere','bust',...products].includes(raw.shape))s.shape=raw.shape;
  if(products.includes(raw.lastProduct))s.lastProduct=raw.lastProduct;
  if(products.includes(s.shape))s.lastProduct=s.shape;
  s.productLabel=raw.productLabel===true;
  for(const id of products)for(const [axis,limits] of Object.entries(productRanges)){
   s.productSizes[id][axis]=bounded(raw.productSizes?.[id]?.[axis],limits,1);
  }
  if([1,1.7777777778,.75,.5625].includes(raw.aspect))s.aspect=raw.aspect;
  if([1024,2048,4096].includes(raw.resolution))s.resolution=raw.resolution;
  for(const key of ['shadows','modified','highlightProtection'])if(typeof raw[key]==='boolean')s[key]=raw[key];
  s.reflectionEnabled=typeof raw.reflectionEnabled==='boolean'?raw.reflectionEnabled:typeof raw.reflection==='number'&&raw.reflection>0;
  if(typeof raw.preset==='string')s.preset=raw.preset.slice(0,80);
  if(Array.isArray(raw.lights))raw.lights.slice(0,4).forEach((l,i)=>{if(!l||typeof l!=='object')return;for(const [key,r] of Object.entries(lr))s.lights[i][key]=bounded(l[key],r,s.lights[i][key]);if(['basic','sun','softbox','spot','octabox','strip','panel'].includes(l.sourceType))s.lights[i].sourceType=l.sourceType;if(typeof l.enabled==='boolean')s.lights[i].enabled=l.enabled;if(typeof l.castsShadow==='boolean')s.lights[i].castsShadow=l.castsShadow;if(typeof l.softShadow==='boolean')s.lights[i].softShadow=l.softShadow;if(l.colorMode==='hex')s.lights[i].colorMode='hex';if(typeof l.color==='string'&&/^#[\da-f]{6}$/i.test(l.color))s.lights[i].color=l.color.toLowerCase();});
  return s;
 }
 let state=clone(BASE),mine=[],selectedLight=0,filter='all',renderer,thumbRenderer,raf=0,busy=false,lost=false,toastTimer,storageWarned=false;
 try{state=sanitize(JSON.parse(localStorage.getItem(KEY)));const saved=JSON.parse(localStorage.getItem(MINE_KEY));if(Array.isArray(saved))mine=saved.filter(p=>p&&typeof p.name==='string'&&typeof p.id==='string').slice(0,24).map(p=>({id:p.id.slice(0,80),name:p.name.slice(0,40),category:'mine',note:'MY PRESET',settings:sanitize(p.settings)}));}catch(_){}
 function notify(text){clearTimeout(toastTimer);$('toast').textContent=text;StudioI18n.apply($('toast'));$('toast').classList.add('visible');toastTimer=setTimeout(()=>$('toast').classList.remove('visible'),4000);}
 let practicing=false;
 // Keep an immutable copy of the last scene. Edit handlers mutate nested lights in place.
 const undoStack=[];
 let previous=JSON.stringify(state),group=null,lastWheel=0;
 function finishGroup(){group=null;}
 for(const event of ['change','blur','pointerdown'])document.addEventListener(event,finishGroup,true);
 function recordEdit(modified,source,lightIndex){
  if(practicing){if(modified)state.modified=true;return;}
  const now=performance.now();
  if(source==='zoom'){
   if(now-lastWheel>350)finishGroup();
   lastWheel=now;
  }
  if(JSON.stringify(state)===previous)return;
  if(!source||source!==group){
   undoStack.push({scene:previous,lightIndex});
   if(undoStack.length>30)undoStack.shift();
   group=source;
  }
  if(modified)state.modified=true;
  // Dragging back to the starting value should not leave a redundant undo step.
  if(source){
   const start=undoStack[undoStack.length-1].scene;
   const originalModified=JSON.parse(start).modified;
   if(JSON.stringify({...state,modified:originalModified})===start){
    state.modified=originalModified;undoStack.pop();finishGroup();
   }
  }
  previous=JSON.stringify(state);
 }
 function undo(){
  if(busy||practicing||!$('studioTour').hidden||$('helpDialog').open)return;
  endDrag();finishGroup();
  const entry=undoStack.pop();if(!entry)return;
  previous=entry.scene;state=JSON.parse(previous);selectedLight=entry.lightIndex;
  sync();persist();schedule();refreshThumbnails();notify('이전 설정으로 되돌렸어요.');
 }
 $('undo').addEventListener('click',undo);
 $('highlightProtection').addEventListener('change',()=>{state.highlightProtection=$('highlightProtection').checked;changed(true);});
 document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.isComposing||e.shiftKey||e.altKey||!(e.ctrlKey||e.metaKey))return;
  if(e.key.toLowerCase()!=='z'&&e.code!=='KeyZ')return;
  if(e.target.isContentEditable||e.target.matches?.('input[type=text],input:not([type]),textarea:not([readonly])'))return;
  if(busy||!$('studioTour').hidden||$('helpDialog').open)return;
  e.preventDefault();undo();
 });
 function persist(){if(practicing)return;try{localStorage.setItem(KEY,JSON.stringify(state));}catch(_){if(!storageWarned){notify('설정 자동 저장을 사용할 수 없습니다. 현재 장면은 계속 편집할 수 있습니다.');storageWarned=true;}}}
 const fmt={beamAngle:v=>Math.round(v)+'°',sunAngle:v=>v.toFixed(2)+'°',backgroundTemperature:v=>Math.round(v).toLocaleString()+' K',shadowStrength:v=>Math.round(v*100)+'%',direction:v=>Math.round(v)+'°',elevation:v=>Math.round(v)+'°',power:v=>v.toFixed(2)+'×',size:v=>v.toFixed(2)+' m',temperature:v=>Math.round(v).toLocaleString()+' K',distance:v=>v.toFixed(1)+' m',glossyStrength:v=>Math.round(v*100)+'%',gloss:v=>Math.round(v*100)+'%',ambient:v=>Math.round(v*100)+'%',exposure:v=>(v>=0?'+':'')+v.toFixed(1)+' EV',reflection:v=>Math.round(v*100)+'%',gradient:v=>Math.round(v*100)+'%',backgroundPower:v=>v.toFixed(2)+'×'};
 const controlBindings=[];
 function controlTarget(scope){
  if(scope==='product')return state.productSizes[state.lastProduct];
  return scope==='light'?state.lights[selectedLight]:state;
 }
 function range(parent,key,label,min,max,step,scope='scene'){
  const id=scope+'-'+key,wrap=document.createElement('div');wrap.className='control'+(key==='temperature'?' temperature':'');
  wrap.innerHTML=`<div class="control-label"><label for="${id}">${label}</label><output id="${id}-value" for="${id}"></output></div><input id="${id}" type="range" min="${min}" max="${max}" step="${step}">`;$(parent).append(wrap);
  const input=$(id);input.addEventListener('input',()=>{if(busy)return;controlTarget(scope)[key]=Number(input.value);changed(scope!=='product',input);});controlBindings.push({input,output:$(id+'-value'),scope,key});
 }
 function color(parent,key,label){const wrap=document.createElement('div');wrap.className='color-control';wrap.innerHTML=`<label for="${key}">${label}</label><input type="color" id="${key}">`;$(parent).append(wrap);$(key).addEventListener('input',()=>{state[key]=$(key).value;changed(true,$(key));});}
 $('subjectControls').innerHTML='<label class="control-label" for="shape">피사체 형태</label><select id="shape"><option value="sphere">구체</option><option value="bottle">제품형 · 와인병</option><option value="tube">제품형 · 튜브</option><option value="box">제품형 · 직육면체</option><option value="bust">인물형 · 미니멀 흉상</option></select>';
 $('shape').addEventListener('change',()=>{
  state.shape=$('shape').value;
  if(products.includes(state.shape))state.lastProduct=state.shape;
  changed(false);refreshThumbnails();
 });
 $('subjectTabs').addEventListener('click',e=>{
  const button=e.target.closest('[data-shape]');if(!button||busy)return;
  $('shape').value=button.dataset.shape==='bottle'?state.lastProduct:button.dataset.shape;$('shape').dispatchEvent(new Event('change'));
 });
 for(const button of $('productTabs').children)button.onclick=()=>{
  $('shape').value=button.dataset.product;$('shape').dispatchEvent(new Event('change'));
 };
 for(const [key,label] of Object.entries({scale:'제품 크기',width:'가로',height:'높이',depth:'깊이'})){
  fmt[key]=v=>Math.round(v*100)+'%';
  range(key==='scale'?'productScale':'productRatios',key,label,...productRanges[key],.01,'product');
  $('product-'+key).addEventListener('change',refreshThumbnails);
 }
 $('productRatioToggle').onclick=()=>{
  $('productRatios').hidden=!$('productRatios').hidden;
  $('productRatioToggle').setAttribute('aria-expanded',!$('productRatios').hidden);
 };
 $('resetProductSize').onclick=()=>{
  state.productSizes[state.lastProduct]=clone(BASE.productSizes[state.lastProduct]);
  changed(false);refreshThumbnails();
 };
 $('productLabel').onchange=()=>{state.productLabel=$('productLabel').checked;changed(false);refreshThumbnails();};
 color('subjectControls','objectColor','피사체 색상');
 const objectColorReset=document.createElement('button');objectColorReset.id='resetObjectColor';objectColorReset.type='button';objectColorReset.className='quiet object-color-reset';objectColorReset.title='기본 회색 '+BASE.objectColor.toUpperCase();objectColorReset.setAttribute('aria-label','피사체 색상을 기본 회색으로 되돌리기');objectColorReset.innerHTML='<span class="default-color-swatch" aria-hidden="true"></span>기본색';objectColorReset.querySelector('span').style.backgroundColor=BASE.objectColor;
 $('objectColor').parentElement.classList.add('subject-color-control');$('objectColor').parentElement.append(objectColorReset);
 objectColorReset.addEventListener('click',()=>{if(busy)return;state.objectColor=BASE.objectColor;changed(true);refreshThumbnails();notify('피사체 색상만 기본 회색으로 되돌렸습니다.');});
 const materialControls=document.createElement('div');materialControls.className='material-controls';materialControls.innerHTML='<label class="control-label" for="material">표면 재질</label><select id="material"><option value="basic">기본 · 부드러운 표면</option><option value="glossy">Glossy · 유광 코팅</option></select><p class="hint" id="materialHint"></p>';$('subjectControls').append(materialControls);
 $('material').addEventListener('change',()=>{state.material=$('material').value;changed(false);refreshThumbnails();});
 range('subjectControls','gloss','광택 강도',0,1,.01);range('subjectControls','glossyStrength','광택 강도',0,1,.01);
 for(const key of ['gloss','glossyStrength'])$('scene-'+key).addEventListener('change',refreshThumbnails);
 $('objectColor').addEventListener('change',refreshThumbnails);
 range('temperatureControls','temperature','색온도',1800,10000,100,'light');range('lightControls','power','밝기',0,4,.05,'light');range('lightControls','direction','수평 방향',0,360,1,'light');range('lightControls','elevation','높이 각도',-60,85,1,'light');range('lightControls','distance','피사체와 거리',2,12,.1,'light');
 range('beamControls','beamAngle','빛이 퍼지는 각도',5,90,1,'light');
 range('shadowControls','sunAngle','햇빛 퍼짐 · 그림자 부드러움',.1,15,.01,'light');
 $('lightType').addEventListener('change',()=>{if(busy)return;const l=state.lights[selectedLight];l.sourceType=$('lightType').value;if(['softbox','octabox','strip','panel'].includes(l.sourceType)){l.size={softbox:2.4,octabox:3.35,strip:2.45,panel:3}[l.sourceType];l.softShadow=true;}if(l.sourceType==='spot'){l.size=.05;l.softShadow=true;}changed(true);});
 $('lightColorMode').addEventListener('change',()=>{if(busy)return;state.lights[selectedLight].colorMode=$('lightColorMode').value;changed(true);});
 $('lightColor').addEventListener('input',()=>{if(busy)return;state.lights[selectedLight].color=$('lightColor').value;changed(true,$('lightColor'));});
 function commitLightHex(){
  if(busy)return;let hex=$('lightHex').value.trim().replace(/^#/,'');
  if(!/^([\da-f]{3}|[\da-f]{6})$/i.test(hex)){notify('HEX는 #8B5CF6처럼 3자리 또는 6자리 색상 코드로 입력해주세요.');$('lightHex').value=state.lights[selectedLight].color.toUpperCase();return;}
  if(hex.length===3)hex=[...hex].map(c=>c+c).join('');state.lights[selectedLight].color='#'+hex.toLowerCase();changed(true);
 }
 $('lightHex').addEventListener('change',commitLightHex);
 $('lightHex').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();commitLightHex();$('lightHex').blur();}});
 const backgroundLink=document.createElement('div');backgroundLink.className='background-link';
 backgroundLink.innerHTML='<div class="control-label">배경 색상 방식</div><div class="segmented" role="group" aria-label="배경 색상 방식"><button id="backgroundIndependent" type="button">개별 설정</button><button id="backgroundLinked" type="button">조명과 연동</button></div><div id="backgroundSourceControls" hidden><label class="control-label" for="backgroundLight">연동할 조명</label><select id="backgroundLight"></select></div><p class="hint" id="backgroundLinkHint"></p>';
 $('temperatureControls').before(backgroundLink);
 LIGHT_NAMES.forEach((name,i)=>{const option=document.createElement('option');option.value=i;option.textContent=name;$('backgroundLight').append(option);});
 $('backgroundIndependent').addEventListener('click',()=>{state.backgroundMode='independent';changed(true);});
 $('backgroundLinked').addEventListener('click',()=>{state.backgroundMode='light';changed(true);});
 $('backgroundLight').addEventListener('change',()=>{state.backgroundLight=Number($('backgroundLight').value);changed(true);});
 const backgroundColors=document.createElement('div');backgroundColors.innerHTML='<label class="control-label" for="backgroundColorMode">배경 색상 입력</label><select id="backgroundColorMode"><option value="temperature">색온도 · Kelvin</option><option value="hex">직접 색상 · HEX</option></select><div id="backgroundTemperatureControls"></div><div id="backgroundHexControls"><div id="backgroundPicker"></div><label class="control-label" for="backgroundHex">배경 HEX</label><input id="backgroundHex" class="hex-field" type="text" maxlength="7" spellcheck="false" autocomplete="off" aria-label="배경 HEX"></div>';
 $('environmentControls').append(backgroundColors);
 range('backgroundTemperatureControls','backgroundTemperature','배경 색온도',1800,10000,100);
 color('backgroundPicker','background','배경색');
 $('backgroundColorMode').addEventListener('change',()=>{state.backgroundColorMode=$('backgroundColorMode').value;changed(true);});
 function commitBackgroundHex(){if(busy||state.backgroundMode==='light')return;let hex=$('backgroundHex').value.trim().replace(/^#/,'');if(!/^([\da-f]{3}|[\da-f]{6})$/i.test(hex)){notify('HEX는 #8B5CF6처럼 3자리 또는 6자리로 입력해주세요.');sync();return;}if(hex.length===3)hex=[...hex].map(c=>c+c).join('');state.background='#'+hex.toLowerCase();changed(true);}
 $('backgroundHex').addEventListener('change',commitBackgroundHex);$('backgroundHex').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();commitBackgroundHex();$('backgroundHex').blur();}});
 range('environmentControls','backgroundPower','배경 밝기',0,2,.05);
 range('environmentControls','exposure','전체 노출',-2,2,.1);range('environmentControls','ambient','주변광',0,.6,.01);
 range('advancedControls','gradient','배경 그라데이션',0,1,.05);range('reflectionControls','reflection','반사 강도',0,1,.05);
 $('reflectionEnabled').addEventListener('change',()=>{state.reflectionEnabled=$('reflectionEnabled').checked;if(state.reflectionEnabled&&state.reflection===0)state.reflection=.5;changed(true);});
 $('softShadow').addEventListener('change',()=>{state.lights[selectedLight].softShadow=$('softShadow').checked;changed(true);});
 range('shadowControls','shadowStrength','그림자 강도',0,1,.05);range('shadowControls','size','선택광 크기 · 그림자 부드러움',.05,4,.05,'light');$('shadows').addEventListener('change',()=>{state.shadows=$('shadows').checked;changed(true);});
 LIGHT_NAMES.forEach((name,i)=>{const b=document.createElement('button');b.textContent=name;b.addEventListener('click',()=>{finishGroup();selectedLight=i;sync();});$('lightTabs').append(b);});
 $('lightShadow').addEventListener('change',()=>{state.lights[selectedLight].castsShadow=$('lightShadow').checked;changed(true);});
 $('alignHalo').addEventListener('click',()=>{Object.assign(state.lights[3],{direction:(state.yaw+180)%360,elevation:15,enabled:true});changed(true);});
 $('lightEnabled').addEventListener('change',()=>{state.lights[selectedLight].enabled=$('lightEnabled').checked;changed(true);});
 $('resetLight').addEventListener('click',()=>{state.lights[selectedLight]=clone(BASE.lights[selectedLight]);changed(true);});
 function dimensions(){const n=state.resolution;return state.aspect>=1?[n,Math.round(n/state.aspect)]:[Math.round(n*state.aspect),n];}
 function activePreset(){return [...PRESETS,...mine].find(p=>p.id===state.preset);}
 function sync(){
  lightMap.update(state,selectedLight);
  $('highlightProtection').checked=state.highlightProtection;
  $('undo').disabled=busy||practicing||!undoStack.length;
  const product=products.includes(state.shape);
  for(const b of $('subjectTabs').children)b.setAttribute('aria-pressed',b.dataset.shape==='bottle'?product:b.dataset.shape===state.shape);
  $('productTools').hidden=!product;
  $('views').querySelector('[data-view=back]').hidden=!product;
  for(const b of $('productTabs').children)b.setAttribute('aria-pressed',b.dataset.product===state.shape);
  $('productLabel').checked=state.productLabel;
  $('resetProductSize').disabled=busy||Object.values(controlTarget('product')).every(v=>v===1);
  const glossy=state.material==='glossy';$('material').value=state.material;$('material').disabled=busy;
  $('scene-gloss').parentElement.hidden=glossy;$('scene-glossyStrength').parentElement.hidden=!glossy;
  $('materialHint').textContent=glossy?'빛의 색과 광원 형태가 선명한 하이라이트로 비칩니다. 0%는 반짝임 없음, 100%는 강한 유광입니다.':'현재의 부드러운 표면입니다. 재질을 바꿔도 각각의 광택 강도는 기억됩니다.';
  const selected=state.lights[selectedLight];$('lightColorMode').value=selected.colorMode;$('temperatureControls').hidden=selected.colorMode==='hex';$('hexControls').hidden=selected.colorMode!=='hex';$('lightColor').value=selected.color;$('lightHex').value=selected.color.toUpperCase();for(const id of ['lightColorMode','lightColor','lightHex'])$(id).disabled=busy||!selected.enabled;
  for(const {input,output,scope,key} of controlBindings){const value=controlTarget(scope)[key];input.value=value;input.style.setProperty('--progress',((value-Number(input.min))/(Number(input.max)-Number(input.min))*100)+'%');output.textContent=fmt[key](value);input.disabled=busy||(scope==='light'&&!state.lights[selectedLight].enabled)||(key==='shadowStrength'&&!state.shadows)||(key==='size'&&!state.lights[selectedLight].softShadow)||(key==='reflection'&&!state.reflectionEnabled);}
  for(const key of ['shape','objectColor','background','aspect','resolution'])$(key).value=state[key];$('reflectionEnabled').checked=state.reflectionEnabled;$('shadows').checked=state.shadows;$('softShadow').checked=state.lights[selectedLight].softShadow;$('softShadow').disabled=busy||!state.lights[selectedLight].enabled;$('lightEnabled').checked=state.lights[selectedLight].enabled;$('lightShadow').checked=state.lights[selectedLight].castsShadow;$('lightShadow').disabled=busy;$('alignHalo').hidden=selectedLight!==3;$('selectedLightName').textContent=t('{light} 켜기',{light:t(LIGHT_NAMES[selectedLight])});
  $('resetObjectColor').disabled=busy||state.objectColor.toLowerCase()===BASE.objectColor;
  $('resetObjectColor').title=t('기본 회색 {color}',{color:BASE.objectColor.toUpperCase()});$('language').value=StudioI18n.language;
  const linked=state.backgroundMode==='light',source=state.lights[state.backgroundLight],backgroundMode=linked?source.colorMode:state.backgroundColorMode;
  $('backgroundColorMode').value=backgroundMode;$('backgroundColorMode').disabled=busy||linked;
  $('backgroundTemperatureControls').hidden=backgroundMode!=='temperature';$('backgroundHexControls').hidden=backgroundMode!=='hex';
  if(linked){$('scene-backgroundTemperature').value=source.temperature;$('scene-backgroundTemperature').style.setProperty('--progress',((source.temperature-1800)/8200*100)+'%');$('scene-backgroundTemperature-value').textContent=fmt.backgroundTemperature(source.temperature);}
  $('scene-backgroundTemperature').disabled=busy||linked;$('backgroundHex').disabled=busy||linked;
  $('backgroundHex').value=(linked?source.color:state.background).toUpperCase();
  $('background').value='#'+ReferenceRenderer.backgroundRGB(state).map(c=>Math.round(c*255).toString(16).padStart(2,'0')).join('');$('background').disabled=busy||linked;
  $('backgroundSourceControls').hidden=!linked;$('backgroundLight').value=state.backgroundLight;$('backgroundLight').disabled=busy;
  for(const [id,on] of [['backgroundIndependent',!linked],['backgroundLinked',linked]]){$(id).classList.toggle('active',on);$(id).setAttribute('aria-pressed',on);}
  $('backgroundLinkHint').textContent=linked?t('{light}의 {mode} 색상만 따라갑니다. 배경 밝기는 별도로 조절합니다.',{light:t(LIGHT_NAMES[state.backgroundLight]),mode:source.colorMode==='temperature'?t('색온도'):'HEX'}):'배경색을 따로 설정합니다. 조명과 연동해도 이 색은 기억됩니다.';
  const type=selected.sourceType;
  $('lightType').value=type;$('lightType').disabled=busy||!selected.enabled;$('beamControls').hidden=type!=='spot';
  $('light-distance').disabled=busy||!selected.enabled||type==='sun';
  $('light-size').parentElement.hidden=type==='sun';$('light-sunAngle').parentElement.hidden=type!=='sun';$('light-sunAngle').disabled=busy||!selected.enabled||!selected.softShadow;
  $('lightTypeHint').textContent={panel:'확산 패널을 한 겹 더해 패키지 정면의 강한 반사를 부드럽게 줄입니다.',octabox:'넓은 팔각형 확산광으로 곡면에 부드러운 하이라이트를 만듭니다.',strip:'세로로 긴 4:1 면광원으로 윤곽과 패키지 가장자리를 밝힙니다.',basic:'기존 광원입니다. 크기와 거리를 직접 조절합니다.',sun:'멀리서 같은 방향으로 들어오는 햇빛입니다. 거리는 적용되지 않으며 그림자 패널에서 퍼짐을 조절합니다.',softbox:'피사체를 향한 넓은 면광원입니다. 광원 크기로 빛과 그림자의 부드러움을 조절합니다.',spot:'피사체 중심에 집중되는 빛입니다. 퍼지는 각도로 비추는 범위를 조절합니다.'}[type];
  [...$('lightTabs').children].forEach((b,i)=>{b.classList.toggle('active',i===selectedLight);b.classList.toggle('off',!state.lights[i].enabled);b.setAttribute('aria-pressed',i===selectedLight);});
  $('exportSize').textContent=dimensions().join(' × ');$('sceneLabel').textContent=(activePreset()?presetName(activePreset()):t('사용자 설정'))+(state.modified?t(' · 수정됨'):'');$('editStatus').textContent=state.modified?'CUSTOMIZED':'PRESET';
  $('lightingPrompt').value=LightingPrompt.generate(state);
  $('shadowHint').textContent=t('{light} 선택 중 · 강도 100%는 바닥 그림자 중심을 검정으로 만듭니다. 풀림은 경계의 부드러움을 별도로 조절합니다. 광원 크기 또는 햇빛 퍼짐은 표면 명암에도 영향을 줍니다.',{light:t(LIGHT_NAMES[selectedLight])});
  $('viewLabel').textContent=t('시점 {yaw}° / 높이 {pitch}°',{yaw:Math.round(state.yaw),pitch:Math.round(state.pitch)});
  for(const card of $('presetGrid').children){const active=card.dataset.id===state.preset;card.classList.toggle('selected',active);card.querySelector('button')?.setAttribute('aria-pressed',active);}
  for(const b of $('views').children){const v=VIEWS[b.dataset.view];b.classList.toggle('active',state.yaw===v[0]&&state.pitch===v[1]);b.setAttribute('aria-pressed',state.yaw===v[0]&&state.pitch===v[1]);}
  StudioI18n.apply();
 }
 function fit(){if(!renderer||lost||busy)return;const stage=$('stage'),ratio=state.aspect,w=Math.max(1,Math.min(stage.clientWidth-32,(stage.clientHeight-32)*ratio)),h=w/ratio;$('canvasWrap').style.width=w+'px';$('canvasWrap').style.height=h+'px';const n=1024;renderer.draw(state,ratio>=1?n:Math.round(n*ratio),ratio>=1?Math.round(n/ratio):n);}
 function schedule(){if(raf||busy||lost)return;raf=requestAnimationFrame(()=>{raf=0;try{fit();}catch(e){showError(e);}});}
 function changed(modified,source=null,lightIndex=selectedLight){recordEdit(modified,source,lightIndex);sync();persist();schedule();}
 function presetSettings(p,camera){
  if(!p.rig)return clone(p.settings);
  const lights=BASE.lights.map((base,i)=>{
   if(!p.rig[i])return {...base,enabled:false};
   const {az,el,power,size,temperature,...source}=p.rig[i];
   return {...light(0,0,power,size,temperature),...LightingPrompt.sceneAngles(az,el,camera),...source,castsShadow:i===0};
  });
  return {...p.settings,lights};
 }
 function subjectSettings(){
  const {shape,objectColor,gloss,material,glossyStrength,productSizes,lastProduct,productLabel}=state;
  return {shape,objectColor,gloss,material,glossyStrength,productSizes,lastProduct,productLabel};
 }
 function applyPreset(p){const keep={...subjectSettings(),yaw:state.yaw,pitch:state.pitch,zoom:state.zoom,aspect:state.aspect,resolution:state.resolution};state=sanitize({...clone(BASE),...presetSettings(p,state),reflectionEnabled:p.settings.reflectionEnabled??((p.settings.reflection??0)>0),...keep,preset:p.id,modified:false});changed(false);}
 let thumbnailGeneration=0;
 function refreshThumbnails(){
  if(!thumbRenderer)return;const generation=++thumbnailGeneration;const cards=[...$('presetGrid').children];let i=0;
  const next=()=>{if(generation!==thumbnailGeneration||lost)return;const card=cards[i++];if(!card)return;const p=[...PRESETS,...mine].find(p=>p.id===card.dataset.id);if(p){try{const s=sanitize({...clone(BASE),...presetSettings(p,BASE),reflectionEnabled:p.settings.reflectionEnabled??((p.settings.reflection??0)>0),...subjectSettings(),yaw:0,pitch:19,zoom:.95});thumbRenderer.draw(s,192,144);card.querySelector('img').src=thumbRenderer.canvas.toDataURL('image/png');}catch(_){} }requestAnimationFrame(next);};requestAnimationFrame(next);
 }
 function presetName(p){return p.category==='mine'?p.name:t(p.name);}
 function buildLibrary(){
  $('presetGrid').replaceChildren();const list=[...PRESETS,...mine].filter(p=>filter==='all'||p.category===filter);
  if(!list.length){const text=document.createElement('p');text.className='empty';text.textContent='마음에 드는 설정을 내 프리셋으로 저장해보세요.';$('presetGrid').append(text);}
  for(const p of list){const card=document.createElement('article');card.className='preset-card';card.dataset.id=p.id;card.setAttribute('data-i18n-ignore','');const button=document.createElement('button'),img=document.createElement('img'),text=document.createElement('span'),small=document.createElement('small'),name=document.createElement('strong');button.className='preset';img.alt=t('{name} 조명 미리보기',{name:presetName(p)});text.className='preset-text';small.textContent=p.note;name.textContent=presetName(p);text.append(small,name);button.append(img,text);button.addEventListener('click',()=>applyPreset(p));card.append(button);if(p.category==='mine'){const del=document.createElement('button');del.className='delete-preset';del.textContent='×';del.setAttribute('aria-label',t('{name} 삭제',{name:p.name}));del.addEventListener('click',()=>{const next=mine.filter(x=>x.id!==p.id);try{localStorage.setItem(MINE_KEY,JSON.stringify(next));mine=next;buildLibrary();notify('내 프리셋을 삭제했습니다. 현재 장면은 유지됩니다.');}catch(_){notify('프리셋 삭제를 저장할 수 없습니다.');}});card.append(del);}$('presetGrid').append(card);}sync();refreshThumbnails();
 }
 $('filters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;filter=b.dataset.filter;for(const x of $('filters').children)x.setAttribute('aria-pressed',x===b);buildLibrary();});
 $('savePreset').addEventListener('click',()=>{$('presetForm').hidden=false;$('presetName').focus();});$('cancelPreset').addEventListener('click',()=>{$('presetForm').hidden=true;});
 $('presetForm').addEventListener('submit',e=>{e.preventDefault();const name=$('presetName').value.trim();if(!name)return;if(mine.length>=24){notify('내 프리셋은 최대 24개입니다. 사용하지 않는 프리셋을 삭제해주세요.');return;}const p={id:'mine-'+Date.now(),name,category:'mine',note:'MY PRESET',settings:clone(state)};try{localStorage.setItem(MINE_KEY,JSON.stringify([...mine,p]));mine.push(p);state.preset=p.id;state.modified=false;finishGroup();previous=JSON.stringify(state);$('presetForm').hidden=true;$('presetName').value='';buildLibrary();persist();notify('내 프리셋을 저장했습니다.');}catch(_){notify('이 브라우저에서 프리셋 저장을 사용할 수 없습니다.');}});
 const VIEWS={front:[0,19],quarter:[45,19],side:[90,19],back:[180,19],top:[0,75]};
 $('views').addEventListener('click',e=>{const key=e.target.closest('[data-view]')?.dataset.view;if(!key)return;[state.yaw,state.pitch]=VIEWS[key];changed(false);});$('resetView').addEventListener('click',()=>{Object.assign(state,{yaw:0,pitch:19,zoom:1});changed(false);});
 $('reset').addEventListener('click',()=>{const before=selectedLight;state=clone(BASE);selectedLight=0;changed(false,null,before);refreshThumbnails();notify('장면을 기본 설정으로 되돌렸습니다. 내 프리셋은 유지됩니다.');});
 for(const key of ['aspect','resolution'])$(key).addEventListener('change',()=>{state[key]=Number($(key).value);changed(false);});
 let drag=null;const canvas=$('preview');canvas.addEventListener('pointerdown',e=>{if(busy||e.button!==0)return;drag={x:e.clientX,y:e.clientY,yaw:state.yaw,pitch:state.pitch};canvas.setPointerCapture(e.pointerId);canvas.classList.add('dragging');});canvas.addEventListener('pointermove',e=>{if(!drag||busy)return;state.yaw=((drag.yaw-(e.clientX-drag.x)*.35)%360+360)%360;state.pitch=Math.max(5,Math.min(85,drag.pitch+(e.clientY-drag.y)*.25));sync();schedule();});function endDrag(){if(drag){drag=null;canvas.classList.remove('dragging');changed(false);}}for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,endDrag);
 canvas.addEventListener('wheel',e=>{e.preventDefault();if(busy)return;state.zoom=Math.max(.6,Math.min(1.8,state.zoom*Math.exp(-e.deltaY*.001)));changed(false,'zoom');},{passive:false});canvas.addEventListener('keydown',e=>{if(busy)return;const moves={ArrowLeft:['yaw',-5],ArrowRight:['yaw',5],ArrowUp:['pitch',5],ArrowDown:['pitch',-5]};if(moves[e.key]){e.preventDefault();const [key,delta]=moves[e.key];state[key]=key==='yaw'?(state[key]+delta+360)%360:Math.max(5,Math.min(85,state[key]+delta));changed(false);}});
 function setBusy(value){busy=value;document.body.classList.toggle('busy',value);for(const el of document.querySelectorAll('button,input,select'))el.disabled=value;sync();if(lost)for(const id of ['save','saveTop','copy'])$(id).disabled=true;}
 async function renderPNG(){
  await new Promise(resolve=>requestAnimationFrame(resolve));const gl=renderer.gl,[w,h]=dimensions(),max=gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),viewport=gl.getParameter(gl.MAX_VIEWPORT_DIMS);if(w>max||h>max||w>viewport[0]||h>viewport[1])throw Error('이 기기에서는 선택한 해상도를 지원하지 않습니다. 해상도를 낮춰주세요.');
  renderer.draw(state,w,h);if(gl.drawingBufferWidth!==w||gl.drawingBufferHeight!==h||gl.getError()!==gl.NO_ERROR)throw Error('선택한 해상도로 만들 수 없습니다. 해상도를 낮춰주세요.');
  return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('이미지 생성에 실패했습니다. 해상도를 낮춰주세요.')),'image/png'));
 }
 async function exportImage(copy=false){
  if(busy||lost||!renderer)return;
  if(copy&&(!navigator.clipboard?.write||typeof ClipboardItem==='undefined')){notify('이 브라우저는 이미지 복사를 지원하지 않습니다. PNG 저장을 이용해주세요.');return;}
  if(raf){cancelAnimationFrame(raf);raf=0;}endDrag();setBusy(true);let pending;
  try{notify(copy?'이미지를 복사하는 중입니다…':'PNG 이미지를 만드는 중입니다…');pending=renderPNG();pending.catch(()=>{});
   if(copy){await navigator.clipboard.write([new ClipboardItem({'image/png':pending})]);notify('이미지 복사 완료 · Ctrl+V 또는 ⌘V로 붙여넣으세요.');}
   else{const blob=await pending,url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`FormaKim-Lighting-${dimensions().join('x')}-${Date.now()}.png`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);notify('PNG 저장을 요청했습니다. 브라우저 다운로드를 확인해주세요.');}
  }catch(e){if(pending)await pending.catch(()=>{});notify(e.name==='NotAllowedError'?'클립보드 권한이 필요합니다. PNG 저장을 이용하거나 브라우저 권한을 확인해주세요.':e.message||'이미지를 만들지 못했습니다.');}finally{setBusy(false);schedule();}
 }
 $('copyPrompt').addEventListener('click',async()=>{
  const text=LightingPrompt.generate(state);$('lightingPrompt').value=text;
  try{if(!navigator.clipboard?.writeText)throw Error('unsupported');await navigator.clipboard.writeText(text);notify('라이팅 프롬프트를 복사했습니다.');}
  catch(_){$('lightingPrompt').focus();$('lightingPrompt').select();notify('자동 복사가 허용되지 않았습니다. 선택된 문장을 Ctrl+C 또는 ⌘C로 복사해주세요.');}
 });
 $('save').addEventListener('click',()=>exportImage());$('saveTop').addEventListener('click',()=>exportImage());$('copy').addEventListener('click',()=>exportImage(true));
 document.addEventListener('keydown',e=>{if(busy||!$('studioTour').hidden||$('helpDialog').open||e.ctrlKey||e.metaKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(e.key.toLowerCase()==='s'){e.preventDefault();exportImage();}if(e.key.toLowerCase()==='r')$('reset').click();});
 function showError(e){$('error').hidden=false;$('error').textContent=e.message;StudioI18n.apply();for(const id of ['save','saveTop','copy'])$(id).disabled=true;}
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;showError(Error('그래픽 연결을 복구하는 중입니다. 복구되지 않으면 페이지를 다시 열어주세요.'));});canvas.addEventListener('webglcontextrestored',()=>{try{renderer.init();lost=false;$('error').hidden=true;setBusy(false);schedule();}catch(e){showError(e);}});
 $('language').value=StudioI18n.language;
 $('language').addEventListener('change',()=>{if(busy)return;StudioI18n.setLanguage($('language').value);buildLibrary();});
 const lightMap=window.createLightMap(LIGHT_NAMES,lr,i=>$('lightTabs').children[i].click(),(i,position,source)=>{
  if(busy||selectedLight!==i)return;
  const light=state.lights[i];
  let moved=false;
  for(const key of ['direction','elevation','distance']){
   const value=bounded(position[key],lr[key],light[key]);
   if(value!==light[key]){light[key]=value;moved=true;}
  }
  if(moved)changed(true,source,i);
 });
 sync();
 try{renderer=new ReferenceRenderer(canvas);thumbRenderer=new ReferenceRenderer(document.createElement('canvas'));buildLibrary();sync();new ResizeObserver(schedule).observe($('stage'));schedule();}catch(e){showError(e);}
 function beginPractice(){
  const original={state,selectedLight,filter};
  practicing=true;state=clone(BASE);selectedLight=0;filter='all';
  function refresh(){
   for(const b of $('filters').children)b.setAttribute('aria-pressed',b.dataset.filter===filter);
   buildLibrary();schedule();
  }
  refresh();
  return ()=>{
   endDrag();practicing=false;state=original.state;selectedLight=original.selectedLight;filter=original.filter;
   refresh();
  };
 }
 window.installLightingTours({beginPractice,canStart:!!renderer,isBusy:()=>busy});
})();
