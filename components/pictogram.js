import { MainClass } from './mainClass.js'

export class Ds_pictogram extends MainClass{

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

    let icon = document.createElement("i");
    $("#" + this.elem_id).html('');
    $("#" + this.elem_id).append(icon);

    $("#" + this.elem_id)
      .children()
      .unwrap();

    $(icon).attr("id", this.elem_id);

    $(icon).addClass("ds-pictogram");

    if (this.settings.size != undefined && this.settings.size != "")
      $(icon).attr("size", this.settings.size);

    if(this.settings.ext_icon == undefined){

      if (this.settings.color != undefined && this.settings.color != "")
      $(icon).css("background-color", this.settings.color);

      $(icon).css(
        "-webkit-mask-image",
        "url("+window.location.origin+"/assets/icons/" + this.settings.icon + ".svg)"
      );

    }else {
      $(icon).attr('external', true);
      $(icon).append('<img src="'+this.settings.ext_icon+'"></img>');
    }


    if (this.settings.tooltip != "" && this.settings.tooltip != undefined){
      $(icon).attr("tooltip", this.settings.tooltip);
      $(icon).on("mouseenter", (e) => {
        super.show_tooltip(e);
      });
      $(icon).on("mouseleave", (e) => {
        super.hide_tooltip(e);
      });
    }
  }

  reinit(){
    this.init();
  }

  changeSettings(new_settings, reinit = true){

    for (var sett in new_settings) {
      this.settings[sett] = new_settings[sett];
    }

    if(reinit)
      this.reinit();
  }

  setEventFunc(event_name, func){
    $('#'+this.elem_id).on(event_name, func);
  }

}
