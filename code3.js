gdjs.moviesCode = {};
gdjs.moviesCode.localVariables = [];
gdjs.moviesCode.idToCallbackMap = new Map();
gdjs.moviesCode.GDthumbnailObjects1= [];
gdjs.moviesCode.GDthumbnailObjects2= [];
gdjs.moviesCode.GDnight_9595walkerObjects1= [];
gdjs.moviesCode.GDnight_9595walkerObjects2= [];


gdjs.moviesCode.mapOfGDgdjs_9546moviesCode_9546GDthumbnailObjects1Objects = Hashtable.newFrom({"thumbnail": gdjs.moviesCode.GDthumbnailObjects1});
gdjs.moviesCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
{gdjs.evtTools.window.openURL("https://sites.google.com/view/snowfellowtest/home", runtimeScene);
}
elseEventsChainSatisfied = true;
}

}


};gdjs.moviesCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
elseEventsChainSatisfied = true;
}

}


};gdjs.moviesCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("thumbnail"), gdjs.moviesCode.GDthumbnailObjects1);
{for(var i = 0, len = gdjs.moviesCode.GDthumbnailObjects1.length ;i < len;++i) {
    gdjs.moviesCode.GDthumbnailObjects1[i].setLoop(true);
}
}
{for(var i = 0, len = gdjs.moviesCode.GDthumbnailObjects1.length ;i < len;++i) {
    gdjs.moviesCode.GDthumbnailObjects1[i].play();
}
}
{gdjs.evtTools.window.openURL("https://sensational-syrniki-cf998a.netlify.app/the%20night%20walker%20downgrade.mp4", runtimeScene);
}
elseEventsChainSatisfied = true;
}

}


{

gdjs.copyArray(runtimeScene.getObjects("thumbnail"), gdjs.moviesCode.GDthumbnailObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.moviesCode.mapOfGDgdjs_9546moviesCode_9546GDthumbnailObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {

{ //Subevents
gdjs.moviesCode.eventsList0(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, gdjs.evtTools.window.getWindowInnerWidth() / 1280, "", 0);
}

{ //Subevents
gdjs.moviesCode.eventsList1(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}

}


{


let isConditionTrue_0 = false;
{
elseEventsChainSatisfied = true;
}

}


};

gdjs.moviesCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.moviesCode.GDthumbnailObjects1.length = 0;
gdjs.moviesCode.GDthumbnailObjects2.length = 0;
gdjs.moviesCode.GDnight_9595walkerObjects1.length = 0;
gdjs.moviesCode.GDnight_9595walkerObjects2.length = 0;

gdjs.moviesCode.eventsList2(runtimeScene);
gdjs.moviesCode.GDthumbnailObjects1.length = 0;
gdjs.moviesCode.GDthumbnailObjects2.length = 0;
gdjs.moviesCode.GDnight_9595walkerObjects1.length = 0;
gdjs.moviesCode.GDnight_9595walkerObjects2.length = 0;


return;

}

gdjs['moviesCode'] = gdjs.moviesCode;
