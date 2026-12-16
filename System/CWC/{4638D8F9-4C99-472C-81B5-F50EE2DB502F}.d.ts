/** Name: ChartJScwc
* Display name: Chart JS CWC
* Type: {4638D8F9-4C99-472C-81B5-F50EE2DB502F}
* Version: 1.0
* Author: Igor Beloschapkin */interface _4638D8F94C99472C81B5F50EE2DB502F<T> extends HmiCustomWebControlContainer<T,'ChartJScwc'>{Update():void;
/** Default value: TRUE */Animations:DTBool;
/** Default value: 10.000000 */xValueAmount:DTLReal;Scales:_4638D8F94C99472C81B5F50EE2DB502F.Scales;
/** Default value: 0.000000 */maxHeight:DTLReal;
/** Default value: FALSE */legend:DTBool;Lines:[_4638D8F94C99472C81B5F50EE2DB502F.Line];Line:_4638D8F94C99472C81B5F50EE2DB502F.Line}declare namespace _4638D8F94C99472C81B5F50EE2DB502F{interface Line{
/** Default value: Line */Label:DTString;
/** Default value: 4281381677 */Bordercolor:DTLInt;
/** Default value: 4281381677 */Backgroundcolor:DTLInt;
/** Default value: 1.000000 */Borderwidth:DTLReal;
/** Default value: circle */Pointstyle:'circle'|'cross'|'crossRot'|'dash'|'line'|'rect'|'rectRounded'|'rectRot'|'star'|'triangle';
/** Default value: 0.000000 */Radius:DTLReal;
/** Default value: [] */Data:DTString}interface Scales{
/** Default value: FALSE */Activate:DTBool;
/** Default value: 0.000000 */xMin:DTLReal;
/** Default value: 100.000000 */xMax:DTLReal;
/** Default value: 0.000000 */yMin:DTLReal;
/** Default value: 100.000000 */yMax:DTLReal}}
