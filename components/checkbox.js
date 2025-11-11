import { MainClass } from './mainClass.js';

export class Ds_checkbox extends MainClass{

  constructor(settings, elem_id) {

    super(settings, elem_id);

  }

// Инициализация (рендер) кнопки
// Если параметры не передаются, берутся настройки из первичного конфига
  init(settings, elem_id){

    if(this.ev_funcs == undefined)
      this.ev_funcs = [];

    if(settings != undefined)
      this.settings = settings;

    if(elem_id != undefined){
      this.elem_id = elem_id;
    }

    let label = document.createElement("label");
    $("#" + this.elem_id).html('');
    $("#" + this.elem_id).append(label);

    $("#" + this.elem_id)
      .children()
      .unwrap();

    $(label).addClass("ds-checkbox");

    $(label).attr("for", this.elem_id);
    $(label).attr("size", this.settings.size);

    if (this.settings.disabled != undefined && this.settings.disabled)
      $(label).attr("disabled", this.settings.disabled);

    if (this.settings.wrap_mode != undefined || this.settings.wrap_mode == "")
      $(label).attr("wrap_mode", this.settings.wrap_mode);
    else $(label).attr("wrap_mode", "no_wrap");

    let input = document.createElement("input");
    input.type = "checkbox";
    $(input).attr("id", this.elem_id);

    if (this.settings.name != undefined || this.settings.name == "") input.name = this.settings.name;
    else input.name = "checkbox";

    $(label).append(input);

    let icon_div = document.createElement("div");

    $(icon_div).addClass('icon_div');

    $(label).append(icon_div);

    let text = document.createElement("text");

    if(this.settings.text != undefined && this.settings.text != ""){
      $(text).html(this.settings.text);

      if (this.settings.text_width != undefined) text.style.width = this.settings.text_width;

      $(label).append(text);
    }
    // else $(text).html("Наименование");

    super.ds_pseudo_icon(icon_div, "icon", "check");

    if(this.settings.active != undefined && this.settings.active)
      $(input).prop('checked', true);
    else
      $(input).prop('checked', false);

    if (this.settings.tooltip != "" && this.settings.tooltip != undefined){
      $(label).attr("tooltip", this.settings.tooltip);
      $(label).on("mouseenter", (e) => {
        super.show_tooltip(e);
      });
      $(label).on("mouseleave", (e) => {
        super.hide_tooltip(e);
      });
    }

  }

  reinit(){

    $('#'+this.elem_id).parent().html('<div id="'+this.elem_id+'"></div>');
    $("#" + this.elem_id)
      .unwrap();

    this.init();

    if(this.ev_funcs != undefined){
      for (var ev_func of this.ev_funcs) {
        $('#'+this.elem_id).on(ev_func.event_name, ev_func.func )
      }
    }
  }

  changeSettings(new_settings, reinit = true){

    let active = this.getValue();

    for (var sett in new_settings) {
      this.settings[sett] = new_settings[sett];
    }

    if(reinit)
      this.reinit();

    this.setActive(new_settings['active'] != undefined ? new_settings['active'] : active);
  }

  setEventFunc(event_name, func){
    this.ev_funcs.push( { event_name, func } );
    $('#'+this.elem_id).on(event_name, func);
  }

  unbindEventFunc(func_name){
    let ev_hand = '';

    this.ev_funcs.forEach((ev, i) => {
      if(ev.func.name == func_name){
          ev_hand = ev;
          this.ev_funcs.splice(i, 1);
        }
    });

    if(ev_hand == ''){
      console.log(func_name+' function is not handled on '+ this.elem_id);
      return;
    }

    $('#'+this.elem_id).unbind(ev_hand.event_name, ev_hand.func);
  }

  setActive(status){
    if(!!status){
      $('#'+this.elem_id).prop('checked', true);
      this.settings.active = true;
    }
    else {
      $('#'+this.elem_id).prop('checked', false);
      this.settings.active = false;
    }
  }

  getValue(){
    return $('#'+this.elem_id).is(':checked');
  }

}
