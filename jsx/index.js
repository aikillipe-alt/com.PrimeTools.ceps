(function (thisObj) {// ----- EXTENDSCRIPT INCLUDES ------ //"object"!=typeof JSON&&(JSON={}),function(){"use strict";var rx_one=/^[\],:{}\s]*$/,rx_two=/\\(?:["\\\/bfnrt]|u[0-9a-fA-F]{4})/g,rx_three=/"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,rx_four=/(?:^|:|,)(?:\s*\[)+/g,rx_escapable=/[\\\"\u0000-\u001f\u007f-\u009f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,rx_dangerous=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,gap,indent,meta,rep;function f(t){return t<10?"0"+t:t}function this_value(){return this.valueOf()}function quote(t){return rx_escapable.lastIndex=0,rx_escapable.test(t)?'"'+t.replace(rx_escapable,function(t){var e=meta[t];return"string"==typeof e?e:"\\u"+("0000"+t.charCodeAt(0).toString(16)).slice(-4)})+'"':'"'+t+'"'}function str(t,e){var r,n,o,u,f,a=gap,i=e[t];switch(i&&"object"==typeof i&&"function"==typeof i.toJSON&&(i=i.toJSON(t)),"function"==typeof rep&&(i=rep.call(e,t,i)),typeof i){case"string":return quote(i);case"number":return isFinite(i)?String(i):"null";case"boolean":case"null":return String(i);case"object":if(!i)return"null";if(gap+=indent,f=[],"[object Array]"===Object.prototype.toString.apply(i)){for(u=i.length,r=0;r<u;r+=1)f[r]=str(r,i)||"null";return o=0===f.length?"[]":gap?"[\n"+gap+f.join(",\n"+gap)+"\n"+a+"]":"["+f.join(",")+"]",gap=a,o}if(rep&&"object"==typeof rep)for(u=rep.length,r=0;r<u;r+=1)"string"==typeof rep[r]&&(o=str(n=rep[r],i))&&f.push(quote(n)+(gap?": ":":")+o);else for(n in i)Object.prototype.hasOwnProperty.call(i,n)&&(o=str(n,i))&&f.push(quote(n)+(gap?": ":":")+o);return o=0===f.length?"{}":gap?"{\n"+gap+f.join(",\n"+gap)+"\n"+a+"}":"{"+f.join(",")+"}",gap=a,o}}"function"!=typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+f(this.getUTCMonth()+1)+"-"+f(this.getUTCDate())+"T"+f(this.getUTCHours())+":"+f(this.getUTCMinutes())+":"+f(this.getUTCSeconds())+"Z":null},Boolean.prototype.toJSON=this_value,Number.prototype.toJSON=this_value,String.prototype.toJSON=this_value),"function"!=typeof JSON.stringify&&(meta={"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"},JSON.stringify=function(t,e,r){var n;if(gap="",indent="","number"==typeof r)for(n=0;n<r;n+=1)indent+=" ";else"string"==typeof r&&(indent=r);if(rep=e,e&&"function"!=typeof e&&("object"!=typeof e||"number"!=typeof e.length))throw new Error("JSON.stringify");return str("",{"":t})}),"function"!=typeof JSON.parse&&(JSON.parse=function(text,reviver){var j;function walk(t,e){var r,n,o=t[e];if(o&&"object"==typeof o)for(r in o)Object.prototype.hasOwnProperty.call(o,r)&&(void 0!==(n=walk(o,r))?o[r]=n:delete o[r]);return reviver.call(t,e,o)}if(text=String(text),rx_dangerous.lastIndex=0,rx_dangerous.test(text)&&(text=text.replace(rx_dangerous,function(t){return"\\u"+("0000"+t.charCodeAt(0).toString(16)).slice(-4)})),rx_one.test(text.replace(rx_two,"@").replace(rx_three,"]").replace(rx_four,"")))return j=eval("("+text+")"),"function"==typeof reviver?walk({"":j},""):j;throw new SyntaxError("JSON.parse")})}();// ---------------------------------- //// ----- EXTENDSCRIPT PONYFILLS -----function __objectFreeze(obj) { return obj; }// ---------------------------------- //var version = "0.0.1";

var config = {
  version: version,
  id: "com.PrimeTools.cep",
  displayName: "Prime Tools",
  symlink: "local",
  port: 3000,
  servePort: 5000,
  startingDebugPort: 8860,
  extensionManifestVersion: 6.0,
  requiredRuntimeVersion: 9.0,
  hosts: [{
    name: "AEFT",
    version: "[0.0,99.9]"
  }],
  type: "Panel",
  iconDarkNormal: "./src/assets/light-icon.png",
  iconNormal: "./src/assets/dark-icon.png",
  iconDarkNormalRollOver: "./src/assets/light-icon.png",
  iconNormalRollOver: "./src/assets/dark-icon.png",
  parameters: ["--v=0", "--enable-nodejs", "--mixed-context"],
  width: 330,
  height: 361,
  panels: [{
    mainPath: "./main/index.html",
    name: "main",
    panelDisplayName: "Prime Tools",
    autoVisible: true,
    width: 330,
    height: 361
  }],
  build: {
    jsxBin: "off",
    sourceMap: true
  },
  zxp: {
    country: "US",
    province: "CA",
    org: "MyCompany",
    password: "mypassword",
    tsa: "http://timestamp.digicert.com/",
    sourceMap: false,
    jsxBin: "copy"
  },
  installModules: [],
  copyAssets: [],
  copyZipAssets: []
};

var ns = config.id;

var executeTool = function executeTool(toolName, arg1, arg2) {
  try {
    return tools[toolName](arg1, arg2);
  } catch (error) {
    alert([error.line, error].toString());
  }
};
var getSettings = function getSettings(settings) {
  try {
    var SETTINGS = getSettingsFromUI(settings);
    if (!Folder(SETTINGS.path).exists) {
      alert("Please select folder that exists");
      return false;
    }
    return SETTINGS;
  } catch (error) {
    alert([error.line, error].toString());
  }
};

//prettier-ignore
var tools = {
  // Row 1
  FRZ: function FRZ() {
    return _FRZ();
  },
  FIT: function FIT(alter) {
    return _FIT(alter);
  },
  DSH: function DSH() {
    return _DSH();
  },
  MIR: function MIR(alter) {
    return _MIR(alter);
  },
  ADJ: function ADJ() {
    return _ADJ();
  },
  // Row 2
  SHA: function SHA() {
    return _SHA();
  },
  SOL: function SOL(alter) {
    return _SOL(alter);
  },
  NUL: function NUL() {
    return _NUL();
  },
  CAM: function CAM() {
    return _CAM();
  },
  HUE: function HUE() {
    return _HUE();
  },
  // Row 3 Effects
  FILL: function FILL() {
    return _FILL();
  },
  TINT: function TINT() {
    return _TINT();
  },
  BLUR: function BLUR(alter) {
    return _BLUR(alter);
  },
  LUM: function LUM() {
    return _LUM();
  },
  CURV: function CURV() {
    return _CURV();
  },
  //actions
  PRECOMP: function PRECOMP() {
    return _PRECOMP();
  },
  CENTERINCOMP: function CENTERINCOMP() {
    return _CENTERINCOMP();
  },
  SAVEFRAME: function SAVEFRAME(SETTINGS) {
    return _SAVEFRAME(SETTINGS);
  },
  setAnchorPoint: function setAnchorPoint(pos) {
    return _setAnchorPoint(pos);
  }
};

// ROW 1
function _FRZ() {
  var comp = app.project.activeItem;
  if (!comp || !(comp instanceof CompItem)) {
    return false;
  }
  var selectedLayers = app.project.activeItem.selectedLayers;
  app.beginUndoGroup("Apply Freeze Frames");
  // Get current time
  var currentTime = comp.time;

  // Process each selected layer
  for (var i = 0; i < selectedLayers.length; i++) {
    var layer = selectedLayers[i];

    // Skip if layer doesn't support time remapping
    if (!layer.canSetTimeRemapEnabled) continue;

    //if CTI is out of range of the layer, skip - ??, if alter ignore
    if ((currentTime < layer.inPoint || currentTime > layer.outPoint)) continue;

    // Enable time remapping
    layer.timeRemapEnabled = true;

    // Get time remap property
    layer.property("ADBE Time Remapping");
    app.executeCommand(3695);

    //   // Add keyframe at current time
    //   var currentValue = timeRemap.valueAtTime(currentTime, true);
    //   timeRemap.setValueAtTime(currentTime, currentValue);

    //   // // Add keyframe one frame later with same value to create freeze
    //   // timeRemap.setValueAtTime(currentTime + comp.frameDuration, currentValue);

    //   // Set temporal interpolation to hold
    //   var currentKeyIndex = timeRemap.nearestKeyIndex(currentTime);
    //   timeRemap.setInterpolationTypeAtKey(
    //     currentKeyIndex,
    //     KeyframeInterpolationType.HOLD
    //   );

    //   // Trim layer out point
    //   layer.outPoint = comp.duration;
    // }
  }
  app.endUndoGroup();
  return true;
}
function _FIT(alter) {
  var alter = alter === undefined ? false : alter;
  var comp = app.project.activeItem;
  if (!comp || !(comp instanceof CompItem)) {
    return false;
  }
  var selectedLayers = app.project.activeItem.selectedLayers;
  if (selectedLayers.length == 0) return false;
  app.beginUndoGroup("Fit to Comp");
  alter ? app.executeCommand(2733) : app.executeCommand(2732);
  app.endUndoGroup();
  return true;
}
function _DSH() {
  var comp = app.project.activeItem;
  if (!comp || !(comp instanceof CompItem)) {
    return false;
  }
  var selectedLayers = app.project.activeItem.selectedLayers;
  if (selectedLayers.length == 0) return false;
  app.beginUndoGroup("Add Drop Shadow");
  for (var i = 0; i < selectedLayers.length; i++) {
    var layer = selectedLayers[i];
    var shadow = layer.Effects.addProperty("ADBE Drop Shadow");
    shadow.property(4).setValue(10); // Distance
    shadow.property(5).setValue(100); // Softness
    // shadow.property(2).setValue(75); // Opacity
  }
  app.endUndoGroup();
  return true;
}
function _MIR(alter) {
  var alter = alter === undefined ? false : alter;
  var comp = app.project.activeItem;
  if (!comp || !(comp instanceof CompItem)) {
    return false;
  }
  var selectedLayers = app.project.activeItem.selectedLayers;
  if (selectedLayers.length == 0) return false;
  app.beginUndoGroup("Mirror");
  alter ? app.executeCommand(3767) : app.executeCommand(3766);
  app.endUndoGroup();
  return true;
}
function _ADJ() {
  var comp = app.project.activeItem;
  if (!comp || !(comp instanceof CompItem)) {
    return false;
  }
  var selectedLayers = app.project.activeItem.selectedLayers;
  var hasSelection = comp.selectedLayers.length > 0;
  //   app.project.item(index).layer(index).moveBefore(layer)
  app.beginUndoGroup("Create Adjustment Layer");

  //save selection, because after adding new layer, the selection is
  var targetLayer = hasSelection ? selectedLayers[0] : null;
  var adjLayer = comp.layers.addSolid([1, 1, 1], "Adjustment Layer", comp.width, comp.height, 1);
  adjLayer.adjustmentLayer = true;
  adjLayer.label = 5;
  if (hasSelection) {
    adjLayer.inPoint = targetLayer.inPoint;
    adjLayer.outPoint = targetLayer.outPoint;
    adjLayer.moveBefore(targetLayer);
  }
  app.endUndoGroup();
  return true;
}

// ROW 2
function _SHA() {
  var comp = app.project.activeItem;
  if (!comp || !(comp instanceof CompItem)) {
    return false;
  }
  var selectedLayers = app.project.activeItem.selectedLayers;
  var hasSelection = comp.selectedLayers.length > 0;
  var targetLayer = hasSelection ? selectedLayers[0] : null;
  app.beginUndoGroup("Create Shape Layer");

  // Create shape layer
  var shapeLayer = comp.layers.addShape();

  // Set layer name
  shapeLayer.name = "Shape Layer";
  shapeLayer.label = 8;

  // Calculate dimensions (30% of comp size)
  // var rectWidth = comp.width * 0.3;
  // var rectHeight = comp.height * 0.3;

  // // Generate random color (values between 0 and 1)
  // var randomColor = [
  //   generateRandomNumber(),
  //   generateRandomNumber(),
  //   generateRandomNumber(),
  // ];

  // // Create rectangle shape
  // var shapeGroup = shapeLayer
  //   .property("ADBE Root Vectors Group")
  //   .addProperty("ADBE Vector Group");

  // var vectorShape = shapeGroup
  //   .property("ADBE Vectors Group")
  //   .addProperty("ADBE Vector Shape - Rect");

  // var a = 1;
  // // Set rectangle size
  // vectorShape
  //   .property("ADBE Vector Rect Size")
  //   .setValue([rectWidth, rectHeight]);

  // var fillProperty = shapeGroup
  //   .property("ADBE Vectors Group")
  //   .addProperty("ADBE Vector Graphic - Fill");

  // // Set random fill color
  // fillProperty.property("ADBE Vector Fill Color").setValue(randomColor);

  // // Add stroke with 0 width
  // var strokeProperty = shapeGroup
  //   .property("ADBE Vectors Group")
  //   .addProperty("ADBE Vector Graphic - Stroke");

  // // Set stroke width to 0
  // strokeProperty.property("ADBE Vector Stroke Width").setValue(0);

  // Set in/out points if there's a selection
  if (hasSelection) {
    shapeLayer.inPoint = targetLayer.inPoint;
    shapeLayer.outPoint = targetLayer.outPoint;
    shapeLayer.moveBefore(targetLayer);
  }
  app.endUndoGroup();
  return true;
}
function _SOL(alter) {
  var comp = app.project.activeItem;
  if (!comp || !(comp instanceof CompItem)) {
    return false;
  }
  var selectedLayers = comp.selectedLayers;
  var hasSelection = selectedLayers.length > 0;
  var targetLayer = hasSelection ? selectedLayers[0] : null;
  app.beginUndoGroup("Create Solid Layer");

  // Create a solid layer with any initial color (white, for example)
  var solidLayer = comp.layers.addSolid([0, 0, 0],
  // Initial white color
  "Solid Layer", comp.width, comp.height, 1);

  // Add "Fill" effect
  var fillEffect = solidLayer.Effects.addProperty("ADBE Fill");

  // Generate random color
  var randomColor = [generateRandomNumber(), generateRandomNumber(), generateRandomNumber()];

  // Set the fill color to the random color
  fillEffect.property("ADBE Fill-0002").setValue(alter ? [0, 0, 0] : randomColor);

  // Set layer label
  solidLayer.label = 1;
  // solidLayer.label = Math.floor(generateRandomNumber() * 17);

  if (hasSelection) {
    solidLayer.inPoint = targetLayer.inPoint;
    solidLayer.outPoint = targetLayer.outPoint;
    solidLayer.moveBefore(targetLayer);
  }
  app.endUndoGroup();
  return true;
}
function _NUL() {
  var comp = app.project.activeItem;
  if (!comp || !(comp instanceof CompItem)) {
    return false;
  }
  var selectedLayers = comp.selectedLayers;
  var hasSelection = selectedLayers.length > 0;
  var targetLayer = hasSelection ? selectedLayers[0] : null;
  app.beginUndoGroup("Create Null Object");
  var nullLayer = comp.layers.addNull();
  nullLayer.name = "Null";

  // Set layer label
  nullLayer.label = 1;
  if (hasSelection) {
    nullLayer.inPoint = targetLayer.inPoint;
    nullLayer.outPoint = targetLayer.outPoint;
    nullLayer.moveBefore(targetLayer);
  }
  app.endUndoGroup();
}
function _CAM() {
  var comp = app.project.activeItem;
  if (!comp || !(comp instanceof CompItem)) {
    return false;
  }
  app.beginUndoGroup("Create Camera");
  var selectedLayers = comp.selectedLayers;
  var hasSelection = comp.selectedLayers.length > 0;
  var targetLayer = hasSelection ? selectedLayers[0] : null;
  app.executeCommand(2564);
  // app.executeCommand(app.findMenuCommandId("Camera..."));

  var l = app.project.activeItem.selectedLayers[0];
  if (l && l.matchName == "ADBE Camera Layer") {
    if (hasSelection) {
      l.inPoint = targetLayer.inPoint;
      l.outPoint = targetLayer.outPoint;
      l.moveBefore(targetLayer);
    }
  }
  app.endUndoGroup();
}
function _HUE() {
  var comp = app.project.activeItem;
  if (!comp || !(comp instanceof CompItem)) {
    return false;
  }
  app.beginUndoGroup("Add Hue/saturation");
  var selectedLayers = app.project.activeItem.selectedLayers;
  for (var i = 0; i < selectedLayers.length; i++) {
    var layer = selectedLayers[i];
    layer.Effects.addProperty("ADBE HUE SATURATION");
  }
  app.endUndoGroup();
  return true;
}

// Row 3 Effects
function _FILL() {
  var comp = app.project.activeItem;
  if (!comp || !(comp instanceof CompItem)) {
    return false;
  }
  app.beginUndoGroup("Add Fill Effect");
  var selectedLayers = app.project.activeItem.selectedLayers;
  for (var i = 0; i < selectedLayers.length; i++) {
    var layer = selectedLayers[i];
    layer.Effects.addProperty("ADBE Fill");
  }
  app.endUndoGroup();
  return true;
}
function _TINT() {
  var comp = app.project.activeItem;
  if (!comp || !(comp instanceof CompItem)) {
    return false;
  }
  app.beginUndoGroup("Add Tint Effect");
  var selectedLayers = app.project.activeItem.selectedLayers;
  for (var i = 0; i < selectedLayers.length; i++) {
    var layer = selectedLayers[i];
    layer.Effects.addProperty("ADBE Tint");
  }
  app.endUndoGroup();
  return true;
}
function _BLUR(alter) {
  var comp = app.project.activeItem;
  if (!comp || !(comp instanceof CompItem)) {
    return false;
  }
  app.beginUndoGroup("Add Camera Lens Blur");
  var selectedLayers = app.project.activeItem.selectedLayers;
  for (var i = 0; i < selectedLayers.length; i++) {
    var layer = selectedLayers[i];
    layer.Effects.addProperty(alter ? "ADBE Camera Lens Blur" : "ADBE Gaussian Blur 2");
  }
  app.endUndoGroup();
  return true;
}
function _LUM() {
  var comp = app.project.activeItem;
  if (!comp || !(comp instanceof CompItem)) {
    return false;
  }
  app.beginUndoGroup("Add Lumetri Color");
  var selectedLayers = app.project.activeItem.selectedLayers;
  for (var i = 0; i < selectedLayers.length; i++) {
    var layer = selectedLayers[i];
    layer.Effects.addProperty("ADBE Lumetri");
  }
  app.endUndoGroup();
  return true;
}
function _CURV() {
  var comp = app.project.activeItem;
  if (!comp || !(comp instanceof CompItem)) {
    return false;
  }
  app.beginUndoGroup("Add Curves");
  var selectedLayers = app.project.activeItem.selectedLayers;
  for (var i = 0; i < selectedLayers.length; i++) {
    var layer = selectedLayers[i];
    layer.Effects.addProperty("ADBE CurvesCustom");
  }
  app.endUndoGroup();
  return true;
}

//ACTION BUTTONS
function _PRECOMP() {
  var comp = app.project.activeItem;
  if (!comp || !(comp instanceof CompItem)) {
    alert("Please select a composition first.");
    return false;
  }
  var selectedLayers = comp.selectedLayers;

  // Check if any layers are selected
  if (selectedLayers.length === 0) {
    alert("Please select at least one layer to pre-compose.");
    return false;
  }
  app.beginUndoGroup("PrimeTools Pre-compose"); // Start undo group

  try {
    // Get the earliest start time and latest end time of selected layers
    var earliestStartTime = Number.MAX_VALUE;
    var latestEndTime = 0;

    // Store the indices of selected layers
    var layerIndices = [];
    for (var i = 0; i < selectedLayers.length; i++) {
      var layer = selectedLayers[i];
      layerIndices.push(layer.index);

      // Calculate actual in and out points considering trimmed areas
      var inPoint = layer.inPoint;
      var outPoint = layer.outPoint;
      if (inPoint < earliestStartTime) {
        earliestStartTime = inPoint;
      }
      if (outPoint > latestEndTime) {
        latestEndTime = outPoint;
      }
    }

    // Create name for the pre-comp
    var preCompName = "Pre-comp " + comp.layer(layerIndices[0]).name;

    // Perform the pre-composition
    var preComp = comp.layers.precompose(layerIndices, preCompName, true);

    // Set the duration of the precomp to match the duration of the trimmed layer(s)
    var newDuration = latestEndTime - earliestStartTime;
    if (newDuration > 0 && newDuration < preComp.duration) {
      preComp.duration = newDuration;
    }

    // Adjust all layers in the precomp to account for the earliest start time
    for (var i = 1; i <= preComp.numLayers; i++) {
      var layer = preComp.layer(i);
      layer.startTime -= earliestStartTime;
    }

    // Set the precomp layer to start at the earliestStartTime
    var precompLayer = findPrecompLayer(comp, preComp);
    precompLayer.startTime = earliestStartTime;

    // Return the newly created pre-comp layer
  } catch (err) {
    alert("Error: " + err.toString());
    return false;
  } finally {
    app.endUndoGroup();
    // End undo group
  }
  function findPrecompLayer(comp, precompItem) {
    // Make sure we have valid inputs
    if (!comp || !(comp instanceof CompItem)) {
      return null;
    }
    if (!precompItem || !(precompItem instanceof CompItem)) {
      return null;
    }

    // Search through all layers in the composition
    for (var i = 1; i <= comp.numLayers; i++) {
      var layer = comp.layer(i);

      // Check if this layer is a composition
      if (layer.source instanceof CompItem) {
        // Check if this layer's source is the precomp we're looking for
        if (layer.source.id === precompItem.id) {
          return layer;
        }
      }
    }

    // If we get here, no matching layer was found
    return null;
  }
}
function _CENTERINCOMP() {
  var comp = app.project.activeItem;
  if (!comp || !(comp instanceof CompItem)) {
    return false;
  }
  var selectedLayers = app.project.activeItem.selectedLayers;

  // Check if any layers are selected
  if (selectedLayers.length === 0) {
    return false;
  }
  app.beginUndoGroup("Center In Composition"); // Start undo group

  try {
    // Get composition dimensions
    var compWidth = comp.width;
    var compHeight = comp.height;

    // Get current time
    var currentTime = comp.time;

    // Process each selected layer
    for (var i = 0; i < selectedLayers.length; i++) {
      var layer = selectedLayers[i];

      // Skip camera, light, and null layers (they don't have anchor points)
      if (layer instanceof CameraLayer || layer instanceof LightLayer || layer.nullLayer) {
        continue;
      }

      // Get the layer's position property
      var position = layer.property("ADBE Transform Group").property("ADBE Position");

      // If position is not locked and can be modified
      if (position.canVaryOverTime) {
        // Center the layer
        var newPosition = [compWidth / 2, compHeight / 2];

        // If it's a 3D layer, maintain the z position
        if (layer.threeDLayer) {
          var currentPos = position.valueAtTime(currentTime, true);
          newPosition.push(currentPos[2]);
        }

        // Check if there are any keyframes
        if (position.numKeys > 0) {
          // Set keyframe at current time with centered position
          position.setValueAtTime(currentTime, newPosition);
        } else {
          // Just set the static position
          position.setValue(newPosition);
        }
      }
    }
    return true;
  } catch (err) {
    return false;
  } finally {
    app.endUndoGroup(); // End undo group
  }
}
// var settings = {
//   path: getDesktopPath(),
//   saveFormat: "TIFF",
// };
// SAVEFRAME(settings, false);
function _SAVEFRAME(SETTINGS) {
  // Store original active composition
  var originalComp = app.project.activeItem;
  if (!SETTINGS) {
    alert("Please click gear icon and set settings for frame export");
    return false;
    // SETTINGS = getSettingsFromUI();
    // if (!Folder(SETTINGS.path).exists) {
    //   alert("Please select folder that exists");
    //   return false;
    // }

    // return SETTINGS;
  }
  var Templates = {
    PNG: "PRIMETOOLS_PNG",
    JPG: "PRIMETOOLS_JPG",
    TIFF: "PRIMETOOLS_TIFF"
  };
  var comp = app.project.activeItem;
  if (!comp || !(comp instanceof CompItem)) {
    return false;
  }

  // app.beginUndoGroup("Save Frame");

  try {
    // Create a filename with timestamp
    var time = comp.time;
    var timeStr = timeToTimecode(time, comp.frameRate, true);
    var fileName = comp.name + "_" + timeStr;

    // Save to render queue
    var renderItem = app.project.renderQueue.items.add(comp);
    var omItem = renderItem.outputModule(1);
    try {
      omItem.applyTemplate(Templates[SETTINGS.saveFormat]);
    } catch (e) {
      alert("Cannot export frame. Please create the template in Output Module Template with exact name: " + Templates[SETTINGS.saveFormat] + " (This is one time setup only)\n" + e.toString());
      return SETTINGS;
    }
    var extension = "." + SETTINGS.saveFormat.toLowerCase();
    var outputPath = SETTINGS.path + getSeparator() + "PRIMETOOLSRENAME" + extension;
    omItem.file = new File(outputPath);
    renderItem.timeSpanStart = comp.time;
    renderItem.timeSpanDuration = comp.frameDuration;

    // Store current render queue panel state
    var renderQueuePanel = app.project.renderQueue.showWindow(false);
    app.project.renderQueue.render();

    // Find and rename the rendered file (fixing the frame number issue)
    var folder = new Folder(SETTINGS.path);
    var files = folder.getFiles("PRIMETOOLSRENAME.*");
    if (files.length > 0) {
      var renderedFile = files[0];
      var newFile = new File(SETTINGS.path + getSeparator() + fileName + extension);
      if (newFile.exists) {
        newFile.remove();
      }
      renderedFile.rename(fileName + extension);
    }

    // Remove from render queue after rendering
    renderItem.remove();

    // Close render queue window
    app.project.renderQueue.showWindow(false);

    // Restore original composition
    if (originalComp instanceof CompItem) {
      originalComp.openInViewer();
    }
    return SETTINGS;
  } catch (err) {
    alert("Error saving frame: " + err.toString());
    return SETTINGS;
  } finally {
    // app.endUndoGroup();
    return SETTINGS;
  }
}

//reversed
function _setAnchorPoint(pos) {
  var comp = app.project.activeItem;
  if (!comp || !(comp instanceof CompItem)) {
    return false;
  }
  var selectedLayers = app.project.activeItem.selectedLayers;
  if (selectedLayers.length === 0) {
    return false;
  }
  app.beginUndoGroup("Set Anchor Point");
  try {
    for (var i = 0; i < selectedLayers.length; i++) {
      var layer = selectedLayers[i];
      if (layer instanceof CameraLayer || layer instanceof LightLayer || layer.nullLayer) {
        continue;
      }
      var curTime = comp.time;
      var anchor = layer.property("ADBE Transform Group").property("ADBE Anchor Point");

      // Convert our 1-9 position to row/col format (1-3 top row, 4-6 middle, 7-9 bottom)
      var row = Math.floor((pos - 1) / 3); // 0 (top), 1 (middle), 2 (bottom)
      var col = (pos - 1) % 3; // 0 (left), 1 (center), 2 (right)

      // Check for active masks
      var hasMasks = false;
      if (layer.mask.numProperties != 0) {
        for (var m = 1; m <= layer.mask.numProperties; m++) {
          if (layer.mask(m).maskMode != MaskMode.NONE) {
            hasMasks = true;
            break;
          }
        }
      }
      var x, y;
      if (!hasMasks) {
        // Handle layers without masks
        var rect = layer.sourceRectAtTime(curTime, false);

        // Calculate X position based on column (left to right)
        switch (col) {
          case 0:
            // Left
            x = rect.left;
            break;
          case 1:
            // Center
            x = rect.left + rect.width / 2;
            break;
          case 2:
            // Right
            x = rect.left + rect.width;
            break;
        }

        // Calculate Y position based on row (top to bottom)
        switch (row) {
          case 0:
            // Top
            y = rect.top;
            break;
          case 1:
            // Middle
            y = rect.top + rect.height / 2;
            break;
          case 2:
            // Bottom
            y = rect.top + rect.height;
            break;
        }
      } else {
        // Handle layers with masks
        var xBounds = [];
        var yBounds = [];

        // Collect all mask vertices
        for (var m = 1; m <= layer.mask.numProperties; m++) {
          if (layer.mask(m).maskMode == MaskMode.NONE) {
            continue;
          }
          var vertices = layer.mask(m).maskShape.valueAtTime(curTime, false).vertices;
          for (var v = 0; v < vertices.length; v++) {
            xBounds.push(vertices[v][0]);
            yBounds.push(vertices[v][1]);
          }
        }

        // Sort bounds
        xBounds.sort(function (a, b) {
          return a - b;
        });
        yBounds.sort(function (a, b) {
          return a - b;
        });
        var xl = xBounds[0];
        var xh = xBounds[xBounds.length - 1];
        var yl = yBounds[0];
        var yh = yBounds[yBounds.length - 1];

        // If layer is Text or Shape, intersect with source rect
        if (layer instanceof TextLayer || layer instanceof ShapeLayer) {
          var rect = layer.sourceRectAtTime(curTime, false);
          var xl2 = rect.left;
          var xh2 = xl2 + rect.width;
          var yl2 = rect.top;
          var yh2 = yl2 + rect.height;
          xl = Math.max(xl, xl2);
          xh = Math.min(xh, xh2);
          yl = Math.max(yl, yl2);
          yh = Math.min(yh, yh2);
        }

        // Calculate X position based on column (left to right)
        switch (col) {
          case 0:
            // Left
            x = xl;
            break;
          case 1:
            // Center
            x = xl + (xh - xl) / 2;
            break;
          case 2:
            // Right
            x = xh;
            break;
        }

        // Calculate Y position based on row (top to bottom)
        switch (row) {
          case 0:
            // Top
            y = yl;
            break;
          case 1:
            // Middle
            y = yl + (yh - yl) / 2;
            break;
          case 2:
            // Bottom
            y = yh;
            break;
        }
      }

      // Handle time-varying anchor points
      if (anchor.isTimeVarying) {
        anchor.setValueAtTime(curTime, [x, y]);
      } else {
        var curAnchor = anchor.value;
        var xMove = (x - curAnchor[0]) * (layer.scale.value[0] / 100);
        var yMove = (y - curAnchor[1]) * (layer.scale.value[1] / 100);

        // Handle position with expressions
        var position = layer.property("ADBE Transform Group").property("ADBE Position");
        var posEx = false;
        if (position.expressionEnabled) {
          position.expressionEnabled = false;
          posEx = true;
        }

        // Create temporary duplicate layer
        var dupLayer = layer.duplicate();
        var oldParent = layer.parent;
        dupLayer.moveToEnd();
        if (dupLayer.scale.isTimeVarying) {
          dupLayer.scale.setValueAtTime(curTime, [100, 100]);
        } else {
          dupLayer.scale.setValue([100, 100]);
        }

        // Parent original to duplicate
        layer.parent = dupLayer;
        anchor.setValue([x, y]);

        // Handle time-varying position
        if (position.isTimeVarying) {
          var numKeys = position.numKeys;
          for (var k = 1; k <= numKeys; k++) {
            var curPos = position.keyValue(k);
            position.setValueAtKey(k, [curPos[0] + xMove, curPos[1] + yMove, curPos[2]]);
          }
        } else {
          var curPos = position.value;
          position.setValue([curPos[0] + xMove, curPos[1] + yMove, curPos[2]]);
        }

        // Restore original state
        layer.parent = oldParent;
        if (posEx) {
          position.expressionEnabled = true;
        }
        dupLayer.remove();
      }
    }
    return true;
  } catch (err) {
    return false;
  } finally {
    app.endUndoGroup();
  }
}
// function setAnchorPoint(pos) {
//   var comp = app.project.activeItem;
//   if (!comp || !(comp instanceof CompItem)) {
//     return false;
//   }

//   var selectedLayers = app.project.activeItem.selectedLayers;
//   if (selectedLayers.length === 0) {
//     return false;
//   }

//   app.beginUndoGroup("Set Anchor Point");

//   try {
//     for (var i = 0; i < selectedLayers.length; i++) {
//       var layer = selectedLayers[i];

//       if (
//         layer instanceof CameraLayer ||
//         layer instanceof LightLayer ||
//         layer.nullLayer
//       ) {
//         continue;
//       }

//       var curTime = comp.time;
//       var rect = layer.sourceRectAtTime(curTime, false);
//       var anchor = layer
//         .property("ADBE Transform Group")
//         .property("ADBE Anchor Point");

//       // Convert our 1-9 position to row/col format
//       var row = Math.floor((pos - 1) / 3); // 0, 1, or 2
//       var col = (pos - 1) % 3; // 0, 1, or 2

//       // Calculate new X and Y positions
//       var x = rect.left;
//       var y = rect.top;

//       switch (row) {
//         case 0: // Top
//           y += 0;
//           break;
//         case 1: // Middle
//           y += rect.height / 2;
//           break;
//         case 2: // Bottom
//           y += rect.height;
//           break;
//       }

//       switch (col) {
//         case 0: // Left
//           x += 0;
//           break;
//         case 1: // Center
//           x += rect.width / 2;
//           break;
//         case 2: // Right
//           x += rect.width;
//           break;
//       }

//       // Handle time-varying anchor points differently
//       if (anchor.isTimeVarying) {
//         anchor.setValueAtTime(curTime, [x, y]);
//       } else {
//         var curAnchor = anchor.value;
//         var xMove = (x - curAnchor[0]) * (layer.scale.value[0] / 100);
//         var yMove = (y - curAnchor[1]) * (layer.scale.value[1] / 100);

//         // Handle position with expressions
//         var position = layer
//           .property("ADBE Transform Group")
//           .property("ADBE Position");
//         var posEx = false;
//         if (position.expressionEnabled) {
//           position.expressionEnabled = false;
//           posEx = true;
//         }

//         // Create temporary duplicate layer
//         var dupLayer = layer.duplicate();
//         var oldParent = layer.parent;
//         dupLayer.moveToEnd();

//         if (dupLayer.scale.isTimeVarying) {
//           dupLayer.scale.setValueAtTime(curTime, [100, 100]);
//         } else {
//           dupLayer.scale.setValue([100, 100]);
//         }

//         // Parent original to duplicate
//         layer.parent = dupLayer;
//         anchor.setValue([x, y]);

//         // Handle time-varying position
//         if (position.isTimeVarying) {
//           var numKeys = position.numKeys;
//           for (var k = 1; k <= numKeys; k++) {
//             var curPos = position.keyValue(k);
//             position.setValueAtKey(k, [
//               curPos[0] + xMove,
//               curPos[1] + yMove,
//               curPos[2],
//             ]);
//           }
//         } else {
//           var curPos = position.value;
//           position.setValue([curPos[0] + xMove, curPos[1] + yMove, curPos[2]]);
//         }

//         // Restore original state
//         layer.parent = oldParent;
//         if (posEx) {
//           position.expressionEnabled = true;
//         }
//         dupLayer.remove();
//       }
//     }

//     return true;
//   } catch (err) {
//     return false;
//   } finally {
//     app.endUndoGroup();
//   }
// }
// reverse from eztools
function buildUI(thisObj, cb) {
  var panel = thisObj instanceof Panel ? thisObj : new Window("dialog", "PrimeTools");
  panel.orientation = "column";
  panel.alignChildren = ["center", "top"];
  panel.spacing = 10;
  panel.margins = 16;

  // Main content group
  var mainGroup = panel.add("group");
  mainGroup.orientation = "column";
  mainGroup.alignChildren = ["center", "center"];
  mainGroup.spacing = 20;
  mainGroup.margins = [0, 10, 0, 10];

  // Save Location Group
  var saveLocGroup = mainGroup.add("group");
  saveLocGroup.orientation = "column";
  saveLocGroup.alignChildren = ["center", "center"];
  saveLocGroup.spacing = 5;
  var saveLocText = saveLocGroup.add("statictext", undefined, "Save Location");
  saveLocText.graphics.font = ScriptUI.newFont("Arial", "regular", 18);

  // Path selection group
  var pathGroup = saveLocGroup.add("group");
  pathGroup.orientation = "row";
  pathGroup.spacing = 5;
  var saveLocInput = pathGroup.add("edittext", undefined, cb.path || "Set Path", {
    readonly: true
  });
  saveLocInput.preferredSize.width = 200;

  // Function to truncate path
  function updatePathDisplay(path) {
    if (path.length > 35) {
      if (Folder.fs == "Macintosh") {
        var parts = path.split("/");
      } else {
        var parts = path.split("\\");
      }
      if (parts.length > 2) {
        return "..." + "\\" + parts.slice(-2).join("\\");
      }
    }
    return path;
  }
  saveLocInput.text = updatePathDisplay(saveLocInput.text);
  var browseBtn = pathGroup.add("button", undefined, "Browse");
  browseBtn.preferredSize = [60, 25];

  // File Format Group
  var formatGroup = mainGroup.add("group");
  formatGroup.orientation = "column";
  formatGroup.alignChildren = ["center", "center"];
  formatGroup.spacing = 5;
  var formatText = formatGroup.add("statictext", undefined, "Save File Format");
  formatText.graphics.font = ScriptUI.newFont("Arial", "regular", 18);
  var cbFormat = cb.saveFormat;
  var formatDropdown = formatGroup.add("dropdownlist", undefined, ["PNG", "JPG", "TIFF"]);
  switch (cbFormat) {
    case "PNG":
      formatDropdown.selection = 0;
      break;
    case "JPG":
      formatDropdown.selection = 1; // Fixed index
      break;
    case "TIFF":
      formatDropdown.selection = 2; // Fixed index
      break;
  }
  formatDropdown.preferredSize.width = 265;
  formatDropdown.onChange = function () {
    cbFormat = formatDropdown.selection.toString();
  };

  // Links Group with hover effects
  var linksGroup = mainGroup.add("group");
  linksGroup.orientation = "column";
  linksGroup.alignChildren = ["center", "center"];
  linksGroup.spacing = 10;
  linksGroup.margins = [0, 20, 0, 20];

  // Function to create clickable link
  function createLink(parent, text, url, pathSuffix) {
    var link = parent.add("group");
    link.spacing = 0;
    var linkText = link.add("statictext", undefined, text);
    linkText.graphics.foregroundColor = linkText.graphics.newPen(linkText.graphics.PenType.SOLID_COLOR, [0.4, 0.6, 1], 1);
    linkText.graphics.font = ScriptUI.newFont("Arial", "regular", 14);
    link.addEventListener("mouseover", function () {
      linkText.graphics.foregroundColor = linkText.graphics.newPen(linkText.graphics.PenType.SOLID_COLOR, [0.6, 0.8, 1], 1);
    });
    link.addEventListener("mouseout", function () {
      linkText.graphics.foregroundColor = linkText.graphics.newPen(linkText.graphics.PenType.SOLID_COLOR, [0.4, 0.6, 1], 1);
    });
    link.addEventListener("click", function () {
      openLink(url, pathSuffix);
    });
    return link;
  }
  createLink(linksGroup, "Click Here For Tutorials", "https://www.youtube.com/@NaughtyyJuan", "primetools_tutorial");
  createLink(linksGroup, "Click Here For Editing Resources", "https://naughtyyjuan.shop/", "primetools_resources");
  createLink(linksGroup, "Instagram", "https://www.instagram.com/naughtyyjuan/", "primetools_instagram");

  // Buttons Group
  var buttonsGroup = mainGroup.add("group");
  buttonsGroup.orientation = "row";
  buttonsGroup.alignChildren = ["center", "center"];
  buttonsGroup.spacing = 10;
  var acceptBtn = buttonsGroup.add("button", undefined, "Accept");
  acceptBtn.preferredSize = [100, 30];
  var cancelBtn = buttonsGroup.add("button", undefined, "Cancel");
  cancelBtn.preferredSize = [100, 30];

  // Set accept button as default
  acceptBtn.active = true;
  panel.defaultElement = acceptBtn;

  // Event handlers
  var newPath = cb.path;
  browseBtn.onClick = function () {
    var folder = Folder.selectDialog("Select Save Location");
    if (folder) {
      newPath = folder.fsName;
      saveLocInput.text = updatePathDisplay(folder.fsName);
    }
  };
  cancelBtn.onClick = function () {
    cb.path = newPath;
    cb.saveFormat = cbFormat;
    panel.close();
    // return { path: newPath, saveFormat: cbFormat };
  };
  acceptBtn.onClick = function () {
    cb.path = newPath;
    cb.saveFormat = cbFormat;
    panel.close();
    // return { path: newPath, saveFormat: cbFormat };
  };
  panel.layout.layout(true);
  panel.layout.resize();
  panel.center();
  return panel;
}
// Helper functions for opening URLs
function openLink(url, path) {
  try {
    var URL = new File(Folder.temp.fsName + getSeparator() + path + ".html");
    URL.open("w");
    URL.writeln('<html><HEAD><meta HTTP-EQUIV="REFRESH" content="0; url=' + url + '"></HEAD></HTML>');
    URL.close();
    URL.execute();
  } catch (e) {
    alert("Error, Can Not Open. " + e);
  }
}
function getSeparator() {
  if (Folder.fs == "Macintosh") {
    return "/";
  } else {
    return "\\";
  }
}
function getSettingsFromUI(settings) {
  var cb = {
    path: null,
    saveFormat: null
  };
  if (settings) {
    cb.path = settings.path;
    cb.saveFormat = settings.saveFormat;
  } else {
    cb.path = getDesktopPath();
    cb.saveFormat = "PNG";
  }
  var myPanel = buildUI(this, cb); // Pass default path or omit for "Set Path"
  if (myPanel instanceof Window) {
    myPanel.show();
    return cb;
  }
}
function getDesktopPath() {
  if (Folder.fs === "Macintosh") {
    return new Folder("~/Desktop").fsName;
  } else {
    // Windows
    return Folder.desktop.fsName;
  }
}
function timeToTimecode(time, fps, noPadding) {
  var h = Math.floor(time / 3600);
  var m = Math.floor(time % 3600 / 60);
  var s = Math.floor(time % 60);
  var f = Math.floor(time % 1 * fps);
  if (noPadding) {
    return h + "_" + m + "_" + s + "_" + f;
  }
  return pad(h, 2) + "_" + pad(m, 2) + "_" + pad(s, 2) + "_" + pad(f, 2);
}
function pad(n, width) {
  n = n + "";
  return n.length >= width ? n : new Array(width - n.length + 1).join("0") + n;
}

var aeft = /*#__PURE__*/__objectFreeze({
  __proto__: null,
  executeTool: executeTool,
  getSettings: getSettings
});

var host = typeof $ !== "undefined" ? $ : window;

// A safe way to get the app name since some versions of Adobe Apps broken BridgeTalk in various places (e.g. After Effects 24-25)
// in that case we have to do various checks per app to deterimine the app name

var getAppNameSafely = function getAppNameSafely() {
  var compare = function compare(a, b) {
    return a.toLowerCase().indexOf(b.toLowerCase()) > -1;
  };
  var exists = function exists(a) {
    return typeof a !== "undefined";
  };
  var isBridgeTalkWorking = typeof BridgeTalk !== "undefined" && typeof BridgeTalk.appName !== "undefined";
  if (isBridgeTalkWorking) {
    return BridgeTalk.appName;
  } else if (app) {
    
    if (exists(app.name)) {
      
      var name = app.name;
      if (compare(name, "photoshop")) return "photoshop";
      if (compare(name, "illustrator")) return "illustrator";
      if (compare(name, "audition")) return "audition";
      if (compare(name, "bridge")) return "bridge";
      if (compare(name, "indesign")) return "indesign";
    }
    
    if (exists(app.appName)) {
      
      var appName = app.appName;
      if (compare(appName, "after effects")) return "aftereffects";
      if (compare(appName, "animate")) return "animate";
    }
    
    if (exists(app.path)) {
      
      var path = app.path;
      if (compare(path, "premiere")) return "premierepro";
    }
    
    if (exists(app.getEncoderHost) && exists(AMEFrontendEvent)) {
      return "ame";
    }
  }
  return "unknown";
};
switch (getAppNameSafely()) {
  case "aftereffects":
  case "aftereffectsbeta":
    host[ns] = aeft;
    break;
}

// https://extendscript.docsforadobe.dev/interapplication-communication/bridgetalk-class.html?highlight=bridgetalk#appname
})(this);