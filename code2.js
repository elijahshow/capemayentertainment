gdjs.MobileCode = {};
gdjs.MobileCode.localVariables = [];
gdjs.MobileCode.idToCallbackMap = new Map();
gdjs.MobileCode.GDNewSpriteObjects1= [];
gdjs.MobileCode.GDNewSpriteObjects2= [];
gdjs.MobileCode.GDNewSprite2Objects1= [];
gdjs.MobileCode.GDNewSprite2Objects2= [];
gdjs.MobileCode.GDNewTiledSpriteObjects1= [];
gdjs.MobileCode.GDNewTiledSpriteObjects2= [];


gdjs.MobileCode.mapOfGDgdjs_9546MobileCode_9546GDNewTiledSpriteObjects1Objects = Hashtable.newFrom({"NewTiledSprite": gdjs.MobileCode.GDNewTiledSpriteObjects1});
gdjs.MobileCode.eventsList0 = function(runtimeScene) {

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


};gdjs.MobileCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.MobileCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewTiledSprite"), gdjs.MobileCode.GDNewTiledSpriteObjects1);
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.MobileCode.GDNewSpriteObjects1.length !== 0 ? gdjs.MobileCode.GDNewSpriteObjects1[0] : null), true, "", 0);
}
{gdjs.evtTools.window.setAdaptGameResolutionAtRuntime(runtimeScene, true);
}
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, 0.9, "", 0);
}
{gdjs.deviceSensors.orientation.activateOrientationSensor();
}
{for(var i = 0, len = gdjs.MobileCode.GDNewTiledSpriteObjects1.length ;i < len;++i) {
    gdjs.MobileCode.GDNewTiledSpriteObjects1[i].hide();
}
}
elseEventsChainSatisfied = true;
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.window.getGameResolutionWidth(runtimeScene) > gdjs.evtTools.window.getGameResolutionHeight(runtimeScene));
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, 2, "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, 190, "", 0);
}
elseEventsChainSatisfied = true;
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.window.getGameResolutionHeight(runtimeScene) > gdjs.evtTools.window.getGameResolutionWidth(runtimeScene));
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, 0.9, "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, 400, "", 0);
}
elseEventsChainSatisfied = true;
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewTiledSprite"), gdjs.MobileCode.GDNewTiledSpriteObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.MobileCode.mapOfGDgdjs_9546MobileCode_9546GDNewTiledSpriteObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {

{ //Subevents
gdjs.MobileCode.eventsList0(runtimeScene);} //End of subevents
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

gdjs.MobileCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.MobileCode.GDNewSpriteObjects1.length = 0;
gdjs.MobileCode.GDNewSpriteObjects2.length = 0;
gdjs.MobileCode.GDNewSprite2Objects1.length = 0;
gdjs.MobileCode.GDNewSprite2Objects2.length = 0;
gdjs.MobileCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.MobileCode.GDNewTiledSpriteObjects2.length = 0;

gdjs.MobileCode.eventsList1(runtimeScene);
gdjs.MobileCode.GDNewSpriteObjects1.length = 0;
gdjs.MobileCode.GDNewSpriteObjects2.length = 0;
gdjs.MobileCode.GDNewSprite2Objects1.length = 0;
gdjs.MobileCode.GDNewSprite2Objects2.length = 0;
gdjs.MobileCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.MobileCode.GDNewTiledSpriteObjects2.length = 0;


return;

}

gdjs['MobileCode'] = gdjs.MobileCode;
