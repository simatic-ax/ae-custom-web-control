export function Button_1_OnUp(item, x, y, modifiers, trigger) {
  let arr = [];
  let yTag = Tags("y").Read();
  let xTag = Tags("x").Read();

  for (let i = 0; i < xTag; i++) {
    arr.push(Math.floor(Math.random() * yTag));
  }
  Screen.Items("CustomWebControlContainer_1").Properties.Lines[0].Data = '[' + arr.toString() + ']';
}
export function Button_2_OnUp(item, x, y, modifiers, trigger) {
  let arr = [];
  let yTag = Tags("y").Read();
  let xTag = Tags("x").Read();

  for (let i = 0; i < xTag; i++) {
    arr.push(Math.floor(Math.random() * yTag));
  }
  Screen.Items("CustomWebControlContainer_1").Properties.Lines[1].Data = '[' + arr.toString() + ']';
}
export function Button_3_OnUp(item, x, y, modifiers, trigger) {
  let arr = [];
  let yTag = Tags("y").Read();
  let xTag = Tags("x").Read();

  for (let i = 0; i < xTag; i++) {
    arr.push(Math.floor(Math.random() * yTag));
  }
  Screen.Items("CustomWebControlContainer_1").Properties.Lines[2].Data = '[' + arr.toString() + ']';
}