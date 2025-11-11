import { MainClass } from './mainClass.js'
import { Ds_button } from "./button.js";
import { Ds_pictogram } from "./pictogram.js";

export class Ds_line_edit extends MainClass{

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

    let div = document.createElement("div");
    $("#" + this.elem_id).html('');
    $("#" + this.elem_id).append(div);

    $("#" + this.elem_id)
      .children()
      .unwrap();

    $(div).addClass("ds-line-edit");

    if (this.settings.mode == undefined || this.settings.mode == "")
      $(div).attr("mode", "outlined");
    else $(div).attr("mode", this.settings.mode);

    if (this.settings.disabled != undefined && this.settings.disabled)
      $(div).attr("disabled", this.settings.disabled);

    if (this.settings.alert != undefined && this.settings.alert)
      $(div).attr("alert", this.settings.alert);

    if(this.settings.readonly != undefined && this.settings.readonly)
      $(div).attr("readonly", true);

    if (this.settings.label != undefined && this.settings.label != "" && this.settings.mode != 'basic'){
      super.ds_pseudo_span(div, "top_label", this.settings.label);
    }

    let line_edit_slot = document.createElement("label");
    line_edit_slot.classList.add("line-edit-slot");
    $(div).append(line_edit_slot);

    if (this.settings.label != undefined && this.settings.label != "" && this.settings.mode != 'basic'){
      $(line_edit_slot).css('margin-top', 'var(--in-In_1)');
    }

    if (this.settings.icon !== undefined && this.settings.icon != "" && this.settings.mode != 'basic')
      super.ds_pseudo_icon(line_edit_slot, "prepend-inner", this.settings.icon);

    let input = document.createElement("input");
    $(input).attr("id", this.elem_id);

    if (this.settings.placeholder !== undefined && this.settings.placeholder != "" && this.settings.mode != 'basic')
      $(input).attr("placeholder", this.settings.placeholder);

    if(this.settings.readonly != undefined && this.settings.readonly)
      $(input).attr("readonly", true);

    if(this.settings.encryption != undefined && this.settings.encryption)
      $(input).attr("type", 'password');

    if(this.settings.readonly == undefined || !this.settings.readonly){
      input.onfocus = function () {
        $(div).attr("active", "true");
      };
      input.addEventListener("focusout", () => {
        $(div).removeAttr("active");
      });
    }

    $(line_edit_slot).append(input);

    if (this.settings.right_delegates != undefined && this.settings.right_delegates.length != 0 && this.settings.mode != 'basic'){

      for (var id in this.settings.right_delegates) {

        let component = document.createElement("component");
        $(component).attr("id", this.elem_id + "_rd_" + id);
        $(line_edit_slot).append(component);

        switch (this.settings.right_delegates[id].type) {
          case 'button':
            this.settings.right_delegates[id].mode = 'empty';
            this.settings.right_delegates[id].size = 'medium';

            this['rd_'+id] = new Ds_button(this.settings.right_delegates[id], this.elem_id + "_rd_" + id);
            this['rd_'+id].init();
          break;
        }

      }
    }

    if (this.settings.helper_text != undefined && this.settings.helper_text != "" && this.settings.mode != 'basic'){
      $(line_edit_slot).css('margin-bottom', 'var(--in-In_1)');
      super.ds_pseudo_span(div, "helper_text", this.settings.helper_text);
    }

    if (this.settings.inputmask) Inputmask(this.settings.inputmask).mask($(input));
    if (this.settings.text) $(input).val(this.settings.text);


    if (this.settings.tooltip != "" && this.settings.tooltip != undefined){
      $(div).attr("tooltip", this.settings.tooltip);
      $(div).on("mouseenter", (e) => {
        super.show_tooltip(e);
      });
      $(div).on("mouseleave", (e) => {
        super.hide_tooltip(e);
      });
    }

  }

  reinit(){

    $('#'+this.elem_id).parent().parent().html('<div id="'+this.elem_id+'"></div>');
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

    let value = this.getValue();

    for (var sett in new_settings) {
      this.settings[sett] = new_settings[sett];
    }

    if(reinit)
      this.reinit();

    this.setValue(new_settings['text'] != undefined ? new_settings['text'] : value);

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

  getValue(){
    return $('#'+this.elem_id).val();
  }

  setValue(value){
    $('#'+this.elem_id).val(value);
  }

  setAlert(status){
    if(!!status){
      $('#'+this.elem_id).closest('.ds-line-edit').attr('alert', true);
      this.settings.alert = true;
    }
    else {
      $('#'+this.elem_id).closest('.ds-line-edit').attr('alert', null);
      this.settings.alert = false;
    }
  }

}
