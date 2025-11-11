import { MainClass } from './mainClass.js'

export class Ds_tooltip extends MainClass{

  constructor(settings, elem_id) {

    super(settings, elem_id);

  }

// Инициализация (рендер) кнопки
// Если параметры не передаются, берутся настройки из первичного конфига
  init(settings, elem_id){

    if(settings != undefined)
      this.settings = settings;

    if(elem_id != undefined)
      this.elem_id = elem_id;

    let div = document.createElement("div");
    $("#" + this.elem_id).html('');
    $("#"+ this.elem_id).append(div);

    $("#" + this.elem_id).children().unwrap();

    $(div).addClass("ds-tooltip");



    if (this.settings.mode != "" && this.settings.mode != undefined)
      $(div).attr("mode", this.settings.mode);

    if(this.settings.max_width != '' || this.settings.max_width != undefined)
      $(div).css('max-width', this.settings.max_width + 'px');
    else
      $(div).css('max-width', '200px');

    if (this.settings.wrap_mode != undefined || this.settings.wrap_mode == "")
      $(div).attr("wrap_mode", this.settings.wrap_mode);
    else $(div).attr("wrap_mode", "word_wrap");

    let div_hov = document.createElement("div");
    $(div).append(div_hov);

    if (this.elem_id.text != "" && this.elem_id.text != undefined)
      $(div_hov).html(this.elem_id.text);

    $(div_hov).addClass("ds-tooltip-hover");

    $(document).bind("DOMNodeRemoved", (e) => { super.hide_tooltip(e); })

  }

  showEvt(dom_selector){
    $(dom_selector).on("mouseenter", (e) => {
      $('.ds-tooltip').children().html('');
      super.show_tooltip(e);
    });
    $(dom_selector).on("mouseleave", (e) => {
      super.hide_tooltip(e);
    });
  }

}
