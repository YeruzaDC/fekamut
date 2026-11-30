(function(u,a,R,i,n,y,p){"use strict";
const {ScrollView}=a.ReactNative;
const {FormSwitchRow,FormSection,FormText}=y.Forms;
const storage=i.storage;
const h=a.React.createElement;
if(storage.fakeMute===undefined)storage.fakeMute=true;
if(storage.fakeDeaf===undefined)storage.fakeDeaf=true;
const proto=WebSocket.prototype;
let orig=null;
function Settings(){
p.useProxy(storage);
return h(ScrollView,{style:{paddingBottom:24}},
h(FormSection,{title:"Fake Mute/Deafen"},
h(FormSwitchRow,{label:"Fake mute",subLabel:"Los demas te ven muteado aunque puedas hablar",value:!!storage.fakeMute,onValueChange:function(v){return storage.fakeMute=v}}),
h(FormSwitchRow,{label:"Fake deafen",subLabel:"Los demas te ven ensordecido aunque puedas oir",value:!!storage.fakeDeaf,onValueChange:function(v){return storage.fakeDeaf=v}}),
h(FormText,{style:{marginLeft:16,marginTop:8,marginRight:16}},"Despues de cambiar un interruptor, muteate y desmuteate una vez para que Discord reciba tu estado real.")));
}
var g={
onLoad(){
if(orig)return;
orig=proto.send;
proto.send=function(data){
try{
if(typeof data==="string"&&data.includes("self_deaf")){
const msg=JSON.parse(data);
if(msg.op===4&&msg.d){
if(storage.fakeMute)msg.d.self_mute=true;
if(storage.fakeDeaf)msg.d.self_deaf=true;
data=JSON.stringify(msg);
}
}
}catch(e){}
return orig.call(this,data);
};
},
onUnload(){
if(orig){proto.send=orig;orig=null;}
},
settings:Settings
};
return u.default=g,Object.defineProperty(u,"__esModule",{value:!0}),u
})({},vendetta.metro.common,vendetta.metro,vendetta.plugin,vendetta,vendetta.ui.components,vendetta.storage);