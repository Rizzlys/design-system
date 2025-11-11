import { MainClass } from './mainClass.js';

export class Ds_button extends MainClass{

  constructor(settings, elem_id) {

    super(settings, elem_id);

  }

// Инициализация (рендер) кнопки
// Если параметры не передаются, берутся настройки из первичного конфига
  init(settings, elem_id){

    if(this.ev_funcs == undefined)
      this.ev_funcs = [];

    if(settings != undefined && settings != '')
      this.settings = settings;

    if(elem_id != undefined && elem_id != '')
      this.elem_id = elem_id;

    let button = document.createElement("button");
    $("#" + this.elem_id).html('');
    $("#" + this.elem_id).append(button);

    $("#" + this.elem_id)
      .children()
      .unwrap();

    $(button).addClass("ds-button");

    $(button).attr("id", this.elem_id);
    $(button).attr("size", this.settings.size);

    if (this.settings.mode != "" && this.settings.mode != undefined)
      $(button).attr("mode", this.settings.mode);

    if (this.settings.disabled == true && this.settings.disabled != undefined)
      $(button).attr("disabled", this.settings.disabled);

    if (this.settings.tooltip != "" && this.settings.tooltip != undefined){
      $(button).attr("tooltip", this.settings.tooltip);
      $(button).on("mouseenter", (e) => {
        super.show_tooltip(e);
      });
      $(button).on("mouseleave", (e) => {
        super.hide_tooltip(e);
      });
    }

    if (this.settings.left_icon !== undefined && this.settings.left_icon != '')
      super.ds_pseudo_icon(button, "left-icon", this.settings.left_icon);

    if (this.settings.text !== undefined && this.settings.text != '') {
      let text = document.createElement("text");

      $(text).html(this.settings.text);

      $(button).append(text);
    }

    if (this.settings.right_icon !== undefined && this.settings.right_icon != '') {
      super.ds_pseudo_icon(button, "right-icon", this.settings.right_icon);
    }
    if (this.settings.activable !== undefined && this.settings.activable != false) {
      button.addEventListener("click", () => {
        button.toggleAttribute("active");
      });
    }
    if(this.settings.active)
      $(button).attr('active', this.settings.active);

  }

  reinit(){

    $('#'+this.elem_id).html('<div id="'+this.elem_id+'"></div>');
    $("div#" + this.elem_id)
      .unwrap();

    this.init();

    if(this.ev_funcs != undefined){
      for (var ev_func of this.ev_funcs) {
        $('#'+this.elem_id).on(ev_func.event_name, ev_func.func )
      }
    }
  }

  changeSettings(new_settings, reinit = true){

    for (var sett in new_settings) {
      this.settings[sett] = new_settings[sett];
    }

    if(reinit)
      this.reinit();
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

  toggleActive(){
    $('#'+this.elem_id).attr('active', this.checkActive() ? null : true);
  }

  setActive(status){
    if(!!status){
      $('#'+this.elem_id).attr('active', true);
    }
    else {
      $('#'+this.elem_id).attr('active', null);
    }
  }

  checkActive(){
    return $('#'+this.elem_id).attr('active') !== undefined;
  }

}
