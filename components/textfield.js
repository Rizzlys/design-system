import { MainClass } from './mainClass.js'

export class Ds_textfield extends MainClass{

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

    $(label).addClass("ds-text-field");

    $(label).attr("for", this.elem_id);

    if (this.settings.mode == undefined || this.settings.mode == "")
      $(label).attr("mode", "outlined");
    else $(label).attr("mode", this.settings.mode);

    if (this.settings.disabled != undefined && this.settings.disabled)
      $(label).attr("disabled", this.settings.disabled);

    if (this.settings.alert != undefined && this.settings.alert) $(label).attr("alert", this.settings.alert);

    if (this.settings.wrap_mode != undefined || this.settings.wrap_mode == "")
      $(label).attr("wrap_mode", this.settings.wrap_mode);
    else $(label).attr("wrap_mode", "word_wrap");

    if(this.settings.readonly != undefined && this.settings.readonly)
      $(label).attr("readonly", true);

    if (this.settings.height != '' || this.settings.height != undefined)
      $(label).css("height", this.settings.height + 'px');
    else
      $(label).css("height", '50px');

    if (this.settings.label != undefined && this.settings.label != "")
      super.ds_pseudo_span(label, "top_label", this.settings.label);

    let textarea_slot = document.createElement("div");
    textarea_slot.classList.add("text-field-slot");
    $(label).append(textarea_slot);

    if (this.settings.icon !== undefined && this.settings.icon != "")
      super.ds_pseudo_icon(textarea_slot, "prepend-inner", this.settings.icon);

    let textarea = document.createElement("textarea");
    $(textarea).attr("id", this.elem_id);

    if(this.settings.readonly != undefined && this.settings.readonly)
      $(textarea).attr("readonly", true);

    if(this.settings.readonly == undefined || !this.settings.readonly){
      textarea.onfocus = function () {
        $(label).attr("active", "true");
      };
      textarea.addEventListener("focusout", () => {
        $(label).removeAttr("active");
      });
    }

    // -----------
    // Фунция ресайз при наборе текста
    // -----------
    // if (this.settings.height == '' || this.settings.height == undefined)
    //   textarea.addEventListener("keydown", resize);
    //
    // function resize() {
    //   var el = $('#'+this.elem_id);
    //   setTimeout(function () {
    //     $(textarea).css({ "height":"auto", "padding": 0});
    //     $(textarea).css("height", textarea.scrollHeight + "px");
    //   }, 1);
    // }

    $(textarea_slot).append(textarea);

    if (this.settings.helper_text != undefined && this.settings.helper_text != "")
      super.ds_pseudo_span(label, "helper_text", this.settings.helper_text);

    if (this.settings.text)
      $(textarea).html(this.settings.text);

    if (this.settings.alignment != '' || this.settings.alignment != undefined)
      $(textarea).css("text-align", this.settings.alignment);

    if (this.settings.placeholder != '' || this.settings.placeholder != undefined)
      $(textarea).attr("placeholder", this.settings.placeholder);

    if (this.settings.max_length != '' || this.settings.max_length != undefined)
      $(textarea).attr("maxlength", this.settings.max_length);
    else
      $(textarea).attr("maxlength", 250);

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

    $('#'+this.elem_id).parent().parent().html('<div id="'+this.elem_id+'"></div>');
    $("#" + this.elem_id).unwrap();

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

  setValue(text){
    $('#'+this.elem_id).val(text);
  }

  getValue(){
    return $('#'+this.elem_id).val();
  }

  setAlert(status){
    if(!!status){
      $('#'+this.elem_id).closest('.ds-text-field').attr('alert', true);
      this.settings.alert = true;
    }
    else {
      $('#'+this.elem_id).closest('.ds-text-field').attr('alert', null);
      this.settings.alert = false;
    }
  }

}
