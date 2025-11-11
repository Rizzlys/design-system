import t from "./css-vars-from-json.module.js";

export default class PrepareStyles {
  styles;
  fonts = {};
  setVarStyle = vars => Object.entries(vars).forEach(v => document.querySelector(':root').style.setProperty(v[0], v[1]));

  constructor(styles) {
    this.styles = styles;

    this.init();
  }

  init() {
    this.convertNumbersToPixels(this.styles);

    const theme = t(this.styles);
    this.setVarStyle(JSON.parse('{'+theme.slice(0, -1)+'}'));
    // document.styleSheets[0].removeRule(":root")
    // document.styleSheets[0].insertRule(":root { " + theme + " }", 0);
  }



  convertNumbersToPixels(obj, flag = false) {
    if (typeof obj === "object" && obj) {
      Object.keys(obj).forEach((key) => {
        if (key == "weight") {
          this.fonts = obj[key];
          return
        }
        if (Object.prototype.hasOwnProperty.call(this.fonts, key)) {
          this.convertNumbersToPixels(obj[key], true);
        }
        if (
          (Number.isInteger(obj[key]) ||
            (obj[key] === +obj[key] && obj[key] !== (obj[key] | 0))) &&
          flag
        ) {
          obj[key] = obj[key] + "rem";
        } else if (Number.isInteger(obj[key]) || parseFloat(obj[key]) === obj[key]) {
          obj[key] = obj[key] + "rem";
        }

        this.convertNumbersToPixels(obj[key]);
      });
    }
  }
}
