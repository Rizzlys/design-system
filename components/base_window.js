import { MainClass } from './mainClass.js';
import { Ds_button } from "./button.js";
import { Ds_pictogram } from "./pictogram.js";

export class Ds_base_window extends MainClass{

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

    if(elem_id != undefined)
      this.elem_id = elem_id;

    let modal = document.createElement("div");
    $("#" + this.elem_id).html('');
    $("#" + this.elem_id).append(modal);

    $("#" + this.elem_id).children().unwrap();

    $(modal).addClass('ds-base-window');
    $(modal).addClass('ds-panel');
    $(modal).attr('id', this.elem_id);

    if(this.settings.modal == true)
      $(modal).wrap('<div class="blackout"></div>')

    if(this.settings.height != undefined)
      $(modal).css('height', this.settings.height);

    if(this.settings.width != undefined)
      $(modal).css('width', this.settings.width);

    let modal_header = document.createElement("div");
    $(modal_header).addClass('modal-header');
    $(modal).append(modal_header);

    let modal_left_header = document.createElement("div");
    $(modal_left_header).addClass('modal-left-header');
    $(modal_header).append(modal_left_header);

    if(this.settings.window_icon != undefined && this.settings.window_icon != ''){
      let window_icon = document.createElement("div");
      $(window_icon).attr('id', this.elem_id + "_wi");
      $(modal_left_header).append(window_icon);

      this['window_icon'] = new Ds_pictogram(this.settings.window_icon, this.elem_id + "_wi");
      this['window_icon'].init();
    }

    if(this.settings.window_title != undefined && this.settings.window_title != ''){
      let window_title = document.createElement("text");
      $(window_title).addClass('modal-title');
      $(modal_left_header).append(window_title);

      $(window_title).html(this.settings.window_title);
    }

    let modal_right_header = document.createElement("div");
    $(modal_right_header).addClass('modal-right-header');
    $(modal_header).append(modal_right_header);

    if (this.settings.additional_buttons != undefined && this.settings.additional_buttons.length != 0 ){
      let add_btns_div = document.createElement("div");
      $(add_btns_div).addClass('additional-buttons');

      $(modal_right_header).append(add_btns_div);

      for (var id in this.settings.additional_buttons) {

        let component = document.createElement("component");
        $(component).attr("id", this.elem_id + "_ab_" + id);
        $(add_btns_div).append(component);

        switch (this.settings.additional_buttons[id].type) {
          case 'button':
            this.settings.additional_buttons[id].mode = 'empty';
            this['ab_'+id] = new Ds_button(this.settings.additional_buttons[id], this.elem_id + "_ab_" + id);
            this['ab_'+id].init();
          break;
        }

      }

    }

    if(this.settings.close_button != undefined && this.settings.close_button){
      let close_btn = document.createElement("div");
      $(close_btn).attr('id', this.elem_id + "_close");
      $(modal_right_header).append(close_btn);

      let close_btn_sett = {
        left_icon: 'close',
        mode: 'default',
        size: 'small',
        tooltip: 'Закрыть'
      };

      this['close_btn'] = new Ds_button(close_btn_sett, this.elem_id + "_close");
      this['close_btn'].init();
    }

    if(this.settings.title != undefined && this.settings.title != ''){
      let window_desc_title = document.createElement("text");
      $(window_desc_title).addClass('modal-desc-title');
      $(modal).append(window_desc_title);

      $(window_desc_title).html(this.settings.title);
    }

    if(this.settings.text != undefined && this.settings.text != ''){
      let window_desc_text = document.createElement("text");
      $(window_desc_text).addClass('modal-desc-text');
      $(modal).append(window_desc_text);

      $(window_desc_text).html(this.settings.text);
    }

    if(this.settings.content != undefined && this.settings.content != ''){
      let modal_content_div = document.createElement("div");
      $(modal_content_div).addClass('modal-content');
      $(modal).append(modal_content_div);

      $(modal_content_div).append($(this.settings.content));
    }

    if (this.settings.buttons != undefined && this.settings.buttons.length != 0 ){
      let btns_div = document.createElement("div");
      $(btns_div).addClass('modal-buttons');

      if(this.settings.buttons_spacing != undefined && this.settings.buttons_spacing != 'In_1')
        $(btns_div).attr('spacing', 2);

      $(modal).append(btns_div);

      for (var id in this.settings.buttons) {

        let component = document.createElement("component");
        $(component).attr("id", this.elem_id + "_b_" + id);
        $(btns_div).append(component);

        switch (this.settings.buttons[id].type) {
          case 'button':
            this.settings.buttons[id].mode = 'default';
            this['b_'+id] = new Ds_button(this.settings.buttons[id], this.elem_id + "_b_" + id);
            this['b_'+id].init();
          break;
        }

      }

    }


    if(this.settings.modal != true){
      setTimeout(function () {
        let height = $(modal).outerHeight();
        let width = $(modal).outerWidth();
        $(modal).css('top', 'calc(50% - '+(height / 2)+'px)');
        $(modal).css('left', 'calc(50% - '+(width / 2)+'px)');
      }, 100);
    }

  }

  // reinit(){
  //
  //   $('#'+this.elem_id).parent().html('<div id="'+this.elem_id+'"></div>');
  //   $("#" + this.elem_id).unwrap();
  //   this.init();
  //
  //   if(this.ev_funcs != undefined){
  //     for (var ev_func of this.ev_funcs) {
  //       $('#'+this.elem_id).on(ev_func.event_name, ev_func.func )
  //     }
  //   }
  // }
  //
  // changeSettings(new_settings, reinit = true){
  //
  //   let active = this.getValue();
  //
  //   for (var sett in new_settings) {
  //     this.settings[sett] = new_settings[sett];
  //   }
  //
  //   if(reinit)
  //     this.reinit();
  //
  //   this.setActive(new_settings['active'] != undefined ? new_settings['active'] : active);
  //
  // }
  //
  // setEventFunc(event_name, func){
  //   this.ev_funcs.push( { event_name, func } );
  //   $('#'+this.elem_id).on(event_name, func);
  // }
  //
  // unbindEventFunc(func_name){
  //   let ev_hand = '';
  //
  //   this.ev_funcs.forEach((ev, i) => {
  //     if(ev.func.name == func_name){
  //         ev_hand = ev;
  //         this.ev_funcs.splice(i, 1);
  //       }
  //   });
  //
  //   if(ev_hand == ''){
  //     console.log(func_name+' function is not handled on '+ this.elem_id);
  //     return;
  //   }
  //
  //   $('#'+this.elem_id).unbind(ev_hand.event_name, ev_hand.func);
  // }
  //
  // setActive(status){
  //   if(!!status){
  //     $('#'+this.elem_id).prop('checked', true);
  //     this.settings.active = true;
  //   }
  //   else {
  //     $('#'+this.elem_id).prop('checked', false);
  //     this.settings.active = false;
  //   }
  // }
  //
  hideModal(){
    $('#'+this.elem_id).parent('.blackout').hide();
  }
  showModal(){
    $('#'+this.elem_id).parent('.blackout').css('display', 'flex');
  }

}
