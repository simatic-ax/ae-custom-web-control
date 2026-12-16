# Application example: Using a custom web control

## Example description

This project demonstrates how to develop and implement custom web controls (CWC) in SIMATIC AX WinCC Unified Elements. Custom web controls extend the standard functionality of WinCC Unified Elements. They are tailored, reusable UI components designed to meet specific operational and visualization requirements. A CWC is an independent web page connected to the Runtime environment through an interface. This interface lets you add custom functionality beyond what the standard toolbox provides.

## Prerequisites

* The general Prerequisites of using SIMATIC AX Unified Elements  must be met.
* This example uses a custom web control that is already created and ready to import.
* A compatible SIMATIC WinCC Unified engineering and runtime environment is required.

## Installation

1. **Clone the repository**:

   ```bash
   git clone https://github.com/simatic-ax/ae-custom-web-control.git
   cd ae-svg
   ```

2. **Install dependencies**:

   ```bash
   apax install
   ```

3. **Open in AX Code** (VS Code with SIMATIC AX extension):

   ```bash
   axcode .
   ```

AX Code starts with the content of the application example.

## CWC integration

### Import the custom web control

1. Import the custom web control into your Unified Elements project using the following CLI command:

   ```bash
   apax oe import --type custom-web-control --input "<filepath>"
   ```

2. Drag and drop the custom web control from the menu onto each screen where you want to use it.

<video src="docs/img/Insert-CWC.mp4" controls title="Insert CWC"></video>

Bind the properties of the custom web control in the YAML file of each screen, because the screen editor does not yet support individual property configuration.

## How a CWC works

A custom web control (CWC) is an independent web page that communicates with runtime through a defined interface. It allows custom visualization elements and functionality to be added beyond the standard controls. A CWC consists of standard web technologies such as HTML, JavaScript, and CSS, together with a manifest.json file that defines the interface between the CWC and the Runtime.

A CWC is typically structured as follows:

- ``assets/``: Contains resources used to identify the CWC in the engineering environment, such as the control logo.
- ``control/``: Contains the files required to render and operate the CWC at Runtime.
- ``manifest.json``: Defines the CWC and the interface through which it communicates with WinCC Unified Runtime.

### ``assets/`` folder

The logo of the custom web control is stored in the ``assets/`` folder. The logo is used to identify the control in the engineering environment.

### ``control/`` folder

The ``control/ folder`` stores the web application that implements the functionality and appearance of the CWC.

The following files are typically included:

- ``index.html``: Entry point of the web application.
- ``webcc.min.js``: Provides the communication interface between the web application and the runtime. Do not modify this file.
- JavaScript files (``*.js``): Contain the custom behavior and logic of the control.
- CSS files (``*.css``): Define the visual appearance of the control.
- Graphics and icons: Images, SVGs, or other resources required by the control.

### index.html

The ``index.html`` file is the entry point of the CWC web application. It loads the JavaScript resources required by the control, including ``webcc.min.js`` for communication with the runtime and the ``Chart.js`` library used to create and render the chart.

### ``manifest.json``

The ``manifest.json`` file describes the custom web control and defines the interface that is exposed to the runtime.

The manifest contains the following main elements:

- ``mver``: Defines the version of the manifest.
- ``control``: Contains the configuration and interface definition of the CWC.

Within ``control``, the following sections can be defined:

- ``identity``: Defines identification information for the CWC, such as its name.
- ``environment``: Defines environment-specific settings.
- ``metadata``: Contains descriptive information about the CWC.
- ``contracts``: Defines how the CWC interacts with the runtime.
- ``types``: Defines custom data types used by the control.

### Communication between `manifest.json` and the CWC

The properties, methods, and events defined in `manifest.json` form the interface between WinCC Unified Runtime and the web application inside the CWC.

The `webcc.min.js` library provides the communication layer used by the JavaScript application to connect to this interface. When the CWC is loaded, the properties defined in the manifest are made available to the JavaScript code.

When a property value is changed from WinCC Unified Runtime, for example through a tag dynamic or a script, the corresponding value is transferred to the CWC. Callback functions in the JavaScript code can then react to these changes and update the visualization accordingly.

## ChartJScwc configuration

### Function: Drawing data

The ``DrawChart(string data, int lineNumber)`` function takes data as its first argument and updates the chart.
The data string must follow this format: ``"[1,2,3,4,5]"``.
The second argument is the index of the line to update: the first line is ``0``, the second line is ``1``, and the third line is ``2``.
Example: The following code draws random data on line 1:

```yaml
export function Button_1_OnUp(item, x, y, modifiers, trigger) {
  let arr = [];
  let yTag = Tags("y").Read();
  let xTag = Tags("x").Read();

  for (let i = 0; i < xTag; i++) {
    arr.push(Math.floor(Math.random() * yTag));
  }
  Screen.Items("CustomWebControlContainer_1").Properties.Lines[0].Data = '[' + arr.toString() + ']';
}
```

### Property: Lines

Define each line you want to display as a member of the custom array property ``Lines``. For each line, you should configure its background color, border color, width, data, label, and point style.

#### Property: pointStyles

Each line can take a ``pointStyle`` string as an interface parameter. The following values are supported: ``circle``, ``cross``, ``crossRot``, ``dash``, ``line``, ``rect``, ``rectRounded``, ``rectRot``, ``star``, and ``triangle``.

### Property: maxHeight

Limits the height of the chart. This is especially useful for smaller charts.
To deactivate the height limit, set this to ``0``.

### Property: radius

Sets the size of the data points.
To hide the data points, set this to ``0``.

## How to use a CWC in your screen

Instantiate the custom web control in the corresponding screen file, for example ``Home.screen.hmi.yml``, and set its properties — in this case Lines, maxHeight, and Scales — as shown below:

```yaml title="Home.screen.hmi.yml"
# Version: 2.0

CustomWebControlContainer_1:
  ObjectType: CustomWebControlContainer
  Height: 885
  Width: 960
  Left: 225
  Top: 36
  WindowFlags: ShowCaption | ShowBorder | CanSize | CanMove | CanMaximize | CanClose
  ContainedType: ChartJScwc
  .Properties.Lines:
    ObjectType: CustomArrayProperty
    Length: 3
    .0.Backgroundcolor: 
      Value: 0xFF22B14C
    .0.Bordercolor: 
      Value: 0xFF22B14C
    .0.Borderwidth: 
      Value: 1
    .0.Data:
      Value: [0,1,2,3,4,5,6,7,8,9]
    .0.Label:
      Value: line
    .0.Pointstyle:
      Value: circle
    .1.Backgroundcolor: 
      Value: 0xFFFF0000
    .1.Bordercolor: 
      Value: 0xFFFF0000
    .1.Borderwidth: 
      Value: 1
    .1.Data:
      Value: [0,1,2,3,4,5,6,7,8,9]
    .1.Label:
      Value: line
    .1.Pointstyle:
      Value: circle
    .2.Backgroundcolor: 
      Value: 0xFF0000FF
    .2.Bordercolor: 
      Value: 0xFF0000FF
    .2.Borderwidth: 
      Value: 1
    .2.Data:
      Value: [0,1,2,3,4,5,6,7,8,9]
    .2.Label:
      Value: line
    .2.Pointstyle:
      Value: circle
  .Properties.maxHeight:
    Value: 780
  Dynamics:
    TagDynamic_1:
      ObjectType: TagDynamic
      Property: .Properties.xValueAmount#Value
      Direction: biDirectional
      Indirect: False
      Tag: x
    Dynamics_2:
      ObjectType: TagDynamic
      Tag: x 
      Direction: biDirectional
      Property: .Properties.Scales.xMax#Value
    Dynamics_3:
      ObjectType: TagDynamic
      Tag: y
      Direction: biDirectional
      Property: .Properties.Scales.yMax#Value
```
``ContainedType`` specifies the custom web control that is instantiated in the container. The ``.Properties`` entries correspond to the properties exposed by the CWC interface in ``manifest.json``. For example, ``.Properties.Lines`` initializes the line configuration, while the dynamics connect CWC properties to tags whose values are updated during Runtime.

