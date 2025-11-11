import { MainClass } from './mainClass.js'
import { Ds_button } from "./button.js";
import { Ds_checkbox } from "./checkbox.js";
import { Ds_pictogram } from "./pictogram.js";

export class Ds_list_line extends MainClass{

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

    $(div).attr("id", this.elem_id);

    $(div).addClass("ds-list-line");

    if (this.settings.disabled != undefined && this.settings.disabled)
      $(div).attr("disabled", this.settings.disabled);

    if (this.settings.left_delegate != undefined && this.settings.left_delegate.length != 0 ){

      let left_del_div = document.createElement("div");
      $(left_del_div).addClass('left_delegates');

      $(div).append(left_del_div);

      for (var id in this.settings.left_delegate) {

        let component = document.createElement("component");
        $(component).attr("id", this.elem_id + "_ld_" + id);
        $(left_del_div).append(component);

        switch (this.settings.left_delegate[id].type) {
          case 'checkbox':
            this['ld_'+id] = new Ds_checkbox(this.settings.left_delegate[id], this.elem_id + "_ld_" + id);
            this['ld_'+id].init();
          break;
          case 'pictogram':
            this['ld_'+id] = new Ds_pictogram(this.settings.left_delegate[id], this.elem_id + "_ld_" + id);
            this['ld_'+id].init();
          break;
        }

      }
    }

    let ll_info_div = document.createElement("div");
    $(ll_info_div).addClass('list_line_info');

    $(div).append(ll_info_div);

    if (this.settings.text !== undefined) {
      let text = document.createElement("text");

      if (this.settings.text != "") $(text).html(this.settings.text);
      else $(text).html("Наименование");

      $(ll_info_div).append(text);
    }

    if (this.settings.additional_text_1 !== undefined && this.settings.additional_text_1 != '') {
      let text = document.createElement("span");
      $(text).html(this.settings.additional_text_1);
      $(text).addClass("ds-list-line-span");
      $(ll_info_div).append(text);
    }
    if (this.settings.additional_text_2 !== undefined && this.settings.additional_text_2 != '') {
      let text = document.createElement("span");
      $(text).html(this.settings.additional_text_2);
      $(text).addClass("ds-list-line-span");
      $(ll_info_div).append(text);
    }
    if (this.settings.additional_text_3 !== undefined && this.settings.additional_text_3 != '') {
      let text = document.createElement("span");
      $(text).html(this.settings.additional_text_3);
      $(text).addClass("ds-list-line-span");
      $(ll_info_div).append(text);
    }
    if (this.settings.additional_text_4 !== undefined && this.settings.additional_text_4 != '') {
      let text = document.createElement("span");
      $(text).html(this.settings.additional_text_4);
      $(text).addClass("ds-list-line-span");
      $(ll_info_div).append(text);
    }

    if (this.settings.right_delegates != undefined && this.settings.right_delegates.length != 0 ){
      $(div).attr("right_delegates", true);

      let right_del_div = document.createElement("div");
      $(right_del_div).addClass('right_delegates');

      $(div).append(right_del_div);

      for (var id in this.settings.right_delegates) {

        let component = document.createElement("component");
        $(component).attr("id", this.elem_id + "_rd_" + id);
        $(right_del_div).append(component);

        switch (this.settings.right_delegates[id].type) {
          case 'button':
            this['rd_'+id] = new Ds_button(this.settings.right_delegates[id], this.elem_id + "_rd_" + id);
            this['rd_'+id].init();
          break;
          case 'checkbox':
            this['rd_'+id] = new Ds_checkbox(this.settings.right_delegates[id], this.elem_id + "_rd_" + id);
            this['rd_'+id].init();
          break;
          case 'pictogram':
            this['rd_'+id] = new Ds_pictogram(this.settings.right_delegates[id], this.elem_id + "_rd_" + id);
            this['rd_'+id].init();
          break;
        }

      }

    }

    if (this.settings.activable !== undefined && this.settings.activable != false) {
      ll_info_div.addEventListener("click", () => {
        div.toggleAttribute("active");
      });
    }

  }

  reinit(){
    let r_delegate_funcs = [];

    for (var i = 0; i < this.settings.right_delegates.length; i++) {
      if(this['rd_'+i].ev_funcs.length != 0){
        r_delegate_funcs['rd_'+i] = this['rd_'+i].ev_funcs;
      }
    }

    let l_delegate_funcs = [];

    for (var i = 0; i < this.settings.left_delegate.length; i++) {
      if(this['ld_'+i].ev_funcs.length != 0){
        l_delegate_funcs['ld_'+i] = this['ld_'+i].ev_funcs;
      }
    }

    this.init();

    if(this.ev_funcs != undefined){
      for (var ev_func of this.ev_funcs) {
        $('#'+this.elem_id).on(ev_func.event_name, ev_func.func )
      }
    }

    for (var i = 0; i < this.settings.right_delegates.length; i++) {
      if(r_delegate_funcs['rd_'+i] != undefined){
        for (var ev_func of r_delegate_funcs['rd_'+i]) {
          this['rd_'+i].setEventFunc(ev_func.event_name, ev_func.func );
        }

      }
    }

    for (var i = 0; i < this.settings.left_delegate.length; i++) {
      if(l_delegate_funcs['ld_'+i] != undefined){
        for (var ev_func of l_delegate_funcs['ld_'+i]) {
          this['ld_'+i].setEventFunc(ev_func.event_name, ev_func.func );
        }

      }
    }

  }

  changeSettings(new_settings, reinit = true){

    for (var sett in new_settings) {
      if(sett == 'right_delegates' || sett == 'left_delegate')
        return;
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

  checkActive(){
    return $('#'+this.elem_id).attr('active') !== undefined;
  }

}
