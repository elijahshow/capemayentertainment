gdjs.DesktopCode = {};
gdjs.DesktopCode.localVariables = [];
gdjs.DesktopCode.idToCallbackMap = new Map();
gdjs.DesktopCode.GDdesktop_9595backgroundObjects1= [];
gdjs.DesktopCode.GDdesktop_9595backgroundObjects2= [];
gdjs.DesktopCode.GDfeature_9595filmsObjects1= [];
gdjs.DesktopCode.GDfeature_9595filmsObjects2= [];
gdjs.DesktopCode.GDshort_9595filmsObjects1= [];
gdjs.DesktopCode.GDshort_9595filmsObjects2= [];
gdjs.DesktopCode.GDinteractObjects1= [];
gdjs.DesktopCode.GDinteractObjects2= [];
gdjs.DesktopCode.GDgamesObjects1= [];
gdjs.DesktopCode.GDgamesObjects2= [];
gdjs.DesktopCode.GDcomicsObjects1= [];
gdjs.DesktopCode.GDcomicsObjects2= [];
gdjs.DesktopCode.GDmusicObjects1= [];
gdjs.DesktopCode.GDmusicObjects2= [];
gdjs.DesktopCode.GDphotosObjects1= [];
gdjs.DesktopCode.GDphotosObjects2= [];
gdjs.DesktopCode.GDeventsObjects1= [];
gdjs.DesktopCode.GDeventsObjects2= [];
gdjs.DesktopCode.GDshopObjects1= [];
gdjs.DesktopCode.GDshopObjects2= [];
gdjs.DesktopCode.GDother_9595areaObjects1= [];
gdjs.DesktopCode.GDother_9595areaObjects2= [];


gdjs.DesktopCode.mapOfGDgdjs_9546DesktopCode_9546GDfeature_95959595filmsObjects1Objects = Hashtable.newFrom({"feature_films": gdjs.DesktopCode.GDfeature_9595filmsObjects1});
gdjs.DesktopCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "movies", false);
}
elseEventsChainSatisfied = true;
}

}


};gdjs.DesktopCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{

{ //Subevents
gdjs.DesktopCode.eventsList0(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}

}


};gdjs.DesktopCode.mapOfGDgdjs_9546DesktopCode_9546GDshort_95959595filmsObjects1Objects = Hashtable.newFrom({"short_films": gdjs.DesktopCode.GDshort_9595filmsObjects1});
gdjs.DesktopCode.mapOfGDgdjs_9546DesktopCode_9546GDinteractObjects1Objects = Hashtable.newFrom({"interact": gdjs.DesktopCode.GDinteractObjects1});
gdjs.DesktopCode.mapOfGDgdjs_9546DesktopCode_9546GDgamesObjects1Objects = Hashtable.newFrom({"games": gdjs.DesktopCode.GDgamesObjects1});
gdjs.DesktopCode.mapOfGDgdjs_9546DesktopCode_9546GDcomicsObjects1Objects = Hashtable.newFrom({"comics": gdjs.DesktopCode.GDcomicsObjects1});
gdjs.DesktopCode.mapOfGDgdjs_9546DesktopCode_9546GDmusicObjects1Objects = Hashtable.newFrom({"music": gdjs.DesktopCode.GDmusicObjects1});
gdjs.DesktopCode.mapOfGDgdjs_9546DesktopCode_9546GDphotosObjects1Objects = Hashtable.newFrom({"photos": gdjs.DesktopCode.GDphotosObjects1});
gdjs.DesktopCode.mapOfGDgdjs_9546DesktopCode_9546GDeventsObjects1Objects = Hashtable.newFrom({"events": gdjs.DesktopCode.GDeventsObjects1});
gdjs.DesktopCode.mapOfGDgdjs_9546DesktopCode_9546GDshopObjects1Objects = Hashtable.newFrom({"shop": gdjs.DesktopCode.GDshopObjects1});
gdjs.DesktopCode.mapOfGDgdjs_9546DesktopCode_9546GDother_95959595areaObjects1Objects = Hashtable.newFrom({"other_area": gdjs.DesktopCode.GDother_9595areaObjects1});
gdjs.DesktopCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("comics"), gdjs.DesktopCode.GDcomicsObjects1);
gdjs.copyArray(runtimeScene.getObjects("desktop_background"), gdjs.DesktopCode.GDdesktop_9595backgroundObjects1);
gdjs.copyArray(runtimeScene.getObjects("events"), gdjs.DesktopCode.GDeventsObjects1);
gdjs.copyArray(runtimeScene.getObjects("feature_films"), gdjs.DesktopCode.GDfeature_9595filmsObjects1);
gdjs.copyArray(runtimeScene.getObjects("games"), gdjs.DesktopCode.GDgamesObjects1);
gdjs.copyArray(runtimeScene.getObjects("interact"), gdjs.DesktopCode.GDinteractObjects1);
gdjs.copyArray(runtimeScene.getObjects("music"), gdjs.DesktopCode.GDmusicObjects1);
gdjs.copyArray(runtimeScene.getObjects("other_area"), gdjs.DesktopCode.GDother_9595areaObjects1);
gdjs.copyArray(runtimeScene.getObjects("photos"), gdjs.DesktopCode.GDphotosObjects1);
gdjs.copyArray(runtimeScene.getObjects("shop"), gdjs.DesktopCode.GDshopObjects1);
gdjs.copyArray(runtimeScene.getObjects("short_films"), gdjs.DesktopCode.GDshort_9595filmsObjects1);
{for(var i = 0, len = gdjs.DesktopCode.GDfeature_9595filmsObjects1.length ;i < len;++i) {
    gdjs.DesktopCode.GDfeature_9595filmsObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.DesktopCode.GDshort_9595filmsObjects1.length ;i < len;++i) {
    gdjs.DesktopCode.GDshort_9595filmsObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.DesktopCode.GDinteractObjects1.length ;i < len;++i) {
    gdjs.DesktopCode.GDinteractObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.DesktopCode.GDgamesObjects1.length ;i < len;++i) {
    gdjs.DesktopCode.GDgamesObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.DesktopCode.GDcomicsObjects1.length ;i < len;++i) {
    gdjs.DesktopCode.GDcomicsObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.DesktopCode.GDmusicObjects1.length ;i < len;++i) {
    gdjs.DesktopCode.GDmusicObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.DesktopCode.GDphotosObjects1.length ;i < len;++i) {
    gdjs.DesktopCode.GDphotosObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.DesktopCode.GDeventsObjects1.length ;i < len;++i) {
    gdjs.DesktopCode.GDeventsObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.DesktopCode.GDshopObjects1.length ;i < len;++i) {
    gdjs.DesktopCode.GDshopObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.DesktopCode.GDother_9595areaObjects1.length ;i < len;++i) {
    gdjs.DesktopCode.GDother_9595areaObjects1[i].hide();
}
}
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.DesktopCode.GDdesktop_9595backgroundObjects1.length !== 0 ? gdjs.DesktopCode.GDdesktop_9595backgroundObjects1[0] : null), true, "", 0);
}
{for(var i = 0, len = gdjs.DesktopCode.GDdesktop_9595backgroundObjects1.length ;i < len;++i) {
    gdjs.DesktopCode.GDdesktop_9595backgroundObjects1[i].hide(false);
}
}
{gdjs.evtTools.window.setAdaptGameResolutionAtRuntime(runtimeScene, true);
}
elseEventsChainSatisfied = true;
}

}


{

gdjs.copyArray(runtimeScene.getObjects("feature_films"), gdjs.DesktopCode.GDfeature_9595filmsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.DesktopCode.mapOfGDgdjs_9546DesktopCode_9546GDfeature_95959595filmsObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("desktop_background"), gdjs.DesktopCode.GDdesktop_9595backgroundObjects1);
{for(var i = 0, len = gdjs.DesktopCode.GDdesktop_9595backgroundObjects1.length ;i < len;++i) {
    gdjs.DesktopCode.GDdesktop_9595backgroundObjects1[i].getBehavior("Animation").setAnimationName("feature films");
}
}
{gdjs.evtsExt__CursorType__ChangeCursorType.func(runtimeScene, "grab", null);
}

{ //Subevents
gdjs.DesktopCode.eventsList1(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}

}


{

gdjs.copyArray(runtimeScene.getObjects("short_films"), gdjs.DesktopCode.GDshort_9595filmsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.DesktopCode.mapOfGDgdjs_9546DesktopCode_9546GDshort_95959595filmsObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("desktop_background"), gdjs.DesktopCode.GDdesktop_9595backgroundObjects1);
{for(var i = 0, len = gdjs.DesktopCode.GDdesktop_9595backgroundObjects1.length ;i < len;++i) {
    gdjs.DesktopCode.GDdesktop_9595backgroundObjects1[i].getBehavior("Animation").setAnimationName("short films");
}
}
{gdjs.evtsExt__CursorType__ChangeCursorType.func(runtimeScene, "grab", null);
}
elseEventsChainSatisfied = true;
}

}


{

gdjs.copyArray(runtimeScene.getObjects("interact"), gdjs.DesktopCode.GDinteractObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.DesktopCode.mapOfGDgdjs_9546DesktopCode_9546GDinteractObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("desktop_background"), gdjs.DesktopCode.GDdesktop_9595backgroundObjects1);
{for(var i = 0, len = gdjs.DesktopCode.GDdesktop_9595backgroundObjects1.length ;i < len;++i) {
    gdjs.DesktopCode.GDdesktop_9595backgroundObjects1[i].getBehavior("Animation").setAnimationName("ineractive stories");
}
}
{gdjs.evtsExt__CursorType__ChangeCursorType.func(runtimeScene, "grab", null);
}
elseEventsChainSatisfied = true;
}

}


{

gdjs.copyArray(runtimeScene.getObjects("games"), gdjs.DesktopCode.GDgamesObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.DesktopCode.mapOfGDgdjs_9546DesktopCode_9546GDgamesObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("desktop_background"), gdjs.DesktopCode.GDdesktop_9595backgroundObjects1);
{for(var i = 0, len = gdjs.DesktopCode.GDdesktop_9595backgroundObjects1.length ;i < len;++i) {
    gdjs.DesktopCode.GDdesktop_9595backgroundObjects1[i].getBehavior("Animation").setAnimationName("games");
}
}
{gdjs.evtsExt__CursorType__ChangeCursorType.func(runtimeScene, "grab", null);
}
elseEventsChainSatisfied = true;
}

}


{

gdjs.copyArray(runtimeScene.getObjects("comics"), gdjs.DesktopCode.GDcomicsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.DesktopCode.mapOfGDgdjs_9546DesktopCode_9546GDcomicsObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("desktop_background"), gdjs.DesktopCode.GDdesktop_9595backgroundObjects1);
{for(var i = 0, len = gdjs.DesktopCode.GDdesktop_9595backgroundObjects1.length ;i < len;++i) {
    gdjs.DesktopCode.GDdesktop_9595backgroundObjects1[i].getBehavior("Animation").setAnimationName("Comics");
}
}
{gdjs.evtsExt__CursorType__ChangeCursorType.func(runtimeScene, "grab", null);
}
elseEventsChainSatisfied = true;
}

}


{

gdjs.copyArray(runtimeScene.getObjects("music"), gdjs.DesktopCode.GDmusicObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.DesktopCode.mapOfGDgdjs_9546DesktopCode_9546GDmusicObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("desktop_background"), gdjs.DesktopCode.GDdesktop_9595backgroundObjects1);
{for(var i = 0, len = gdjs.DesktopCode.GDdesktop_9595backgroundObjects1.length ;i < len;++i) {
    gdjs.DesktopCode.GDdesktop_9595backgroundObjects1[i].getBehavior("Animation").setAnimationName("music");
}
}
{gdjs.evtsExt__CursorType__ChangeCursorType.func(runtimeScene, "grab", null);
}
elseEventsChainSatisfied = true;
}

}


{

gdjs.copyArray(runtimeScene.getObjects("photos"), gdjs.DesktopCode.GDphotosObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.DesktopCode.mapOfGDgdjs_9546DesktopCode_9546GDphotosObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("desktop_background"), gdjs.DesktopCode.GDdesktop_9595backgroundObjects1);
{for(var i = 0, len = gdjs.DesktopCode.GDdesktop_9595backgroundObjects1.length ;i < len;++i) {
    gdjs.DesktopCode.GDdesktop_9595backgroundObjects1[i].getBehavior("Animation").setAnimationName("photos");
}
}
{gdjs.evtsExt__CursorType__ChangeCursorType.func(runtimeScene, "grab", null);
}
elseEventsChainSatisfied = true;
}

}


{

gdjs.copyArray(runtimeScene.getObjects("events"), gdjs.DesktopCode.GDeventsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.DesktopCode.mapOfGDgdjs_9546DesktopCode_9546GDeventsObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("desktop_background"), gdjs.DesktopCode.GDdesktop_9595backgroundObjects1);
{for(var i = 0, len = gdjs.DesktopCode.GDdesktop_9595backgroundObjects1.length ;i < len;++i) {
    gdjs.DesktopCode.GDdesktop_9595backgroundObjects1[i].getBehavior("Animation").setAnimationName("events");
}
}
{gdjs.evtsExt__CursorType__ChangeCursorType.func(runtimeScene, "grab", null);
}
elseEventsChainSatisfied = true;
}

}


{

gdjs.copyArray(runtimeScene.getObjects("shop"), gdjs.DesktopCode.GDshopObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.DesktopCode.mapOfGDgdjs_9546DesktopCode_9546GDshopObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("desktop_background"), gdjs.DesktopCode.GDdesktop_9595backgroundObjects1);
{for(var i = 0, len = gdjs.DesktopCode.GDdesktop_9595backgroundObjects1.length ;i < len;++i) {
    gdjs.DesktopCode.GDdesktop_9595backgroundObjects1[i].getBehavior("Animation").setAnimationName("shop");
}
}
{gdjs.evtsExt__CursorType__ChangeCursorType.func(runtimeScene, "grab", null);
}
elseEventsChainSatisfied = true;
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("desktop_background"), gdjs.DesktopCode.GDdesktop_9595backgroundObjects1);
{for(var i = 0, len = gdjs.DesktopCode.GDdesktop_9595backgroundObjects1.length ;i < len;++i) {
    gdjs.DesktopCode.GDdesktop_9595backgroundObjects1[i].getBehavior("Scale").setScale(gdjs.evtTools.window.getGameResolutionWidth(runtimeScene) / 1280);
}
}
elseEventsChainSatisfied = true;
}

}


{

gdjs.copyArray(runtimeScene.getObjects("other_area"), gdjs.DesktopCode.GDother_9595areaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.DesktopCode.mapOfGDgdjs_9546DesktopCode_9546GDother_95959595areaObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
{gdjs.evtsExt__CursorType__ChangeCursorType.func(runtimeScene, "default", null);
}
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

gdjs.DesktopCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.DesktopCode.GDdesktop_9595backgroundObjects1.length = 0;
gdjs.DesktopCode.GDdesktop_9595backgroundObjects2.length = 0;
gdjs.DesktopCode.GDfeature_9595filmsObjects1.length = 0;
gdjs.DesktopCode.GDfeature_9595filmsObjects2.length = 0;
gdjs.DesktopCode.GDshort_9595filmsObjects1.length = 0;
gdjs.DesktopCode.GDshort_9595filmsObjects2.length = 0;
gdjs.DesktopCode.GDinteractObjects1.length = 0;
gdjs.DesktopCode.GDinteractObjects2.length = 0;
gdjs.DesktopCode.GDgamesObjects1.length = 0;
gdjs.DesktopCode.GDgamesObjects2.length = 0;
gdjs.DesktopCode.GDcomicsObjects1.length = 0;
gdjs.DesktopCode.GDcomicsObjects2.length = 0;
gdjs.DesktopCode.GDmusicObjects1.length = 0;
gdjs.DesktopCode.GDmusicObjects2.length = 0;
gdjs.DesktopCode.GDphotosObjects1.length = 0;
gdjs.DesktopCode.GDphotosObjects2.length = 0;
gdjs.DesktopCode.GDeventsObjects1.length = 0;
gdjs.DesktopCode.GDeventsObjects2.length = 0;
gdjs.DesktopCode.GDshopObjects1.length = 0;
gdjs.DesktopCode.GDshopObjects2.length = 0;
gdjs.DesktopCode.GDother_9595areaObjects1.length = 0;
gdjs.DesktopCode.GDother_9595areaObjects2.length = 0;

gdjs.DesktopCode.eventsList2(runtimeScene);
gdjs.DesktopCode.GDdesktop_9595backgroundObjects1.length = 0;
gdjs.DesktopCode.GDdesktop_9595backgroundObjects2.length = 0;
gdjs.DesktopCode.GDfeature_9595filmsObjects1.length = 0;
gdjs.DesktopCode.GDfeature_9595filmsObjects2.length = 0;
gdjs.DesktopCode.GDshort_9595filmsObjects1.length = 0;
gdjs.DesktopCode.GDshort_9595filmsObjects2.length = 0;
gdjs.DesktopCode.GDinteractObjects1.length = 0;
gdjs.DesktopCode.GDinteractObjects2.length = 0;
gdjs.DesktopCode.GDgamesObjects1.length = 0;
gdjs.DesktopCode.GDgamesObjects2.length = 0;
gdjs.DesktopCode.GDcomicsObjects1.length = 0;
gdjs.DesktopCode.GDcomicsObjects2.length = 0;
gdjs.DesktopCode.GDmusicObjects1.length = 0;
gdjs.DesktopCode.GDmusicObjects2.length = 0;
gdjs.DesktopCode.GDphotosObjects1.length = 0;
gdjs.DesktopCode.GDphotosObjects2.length = 0;
gdjs.DesktopCode.GDeventsObjects1.length = 0;
gdjs.DesktopCode.GDeventsObjects2.length = 0;
gdjs.DesktopCode.GDshopObjects1.length = 0;
gdjs.DesktopCode.GDshopObjects2.length = 0;
gdjs.DesktopCode.GDother_9595areaObjects1.length = 0;
gdjs.DesktopCode.GDother_9595areaObjects2.length = 0;


return;

}

gdjs['DesktopCode'] = gdjs.DesktopCode;
