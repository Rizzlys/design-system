import { MainClass } from './mainClass.js'
import { Ds_button } from "./button.js";
import { Ds_checkbox } from "./checkbox.js";
import { Ds_pictogram } from "./pictogram.js";
import { Ds_loader } from "./loader.js";

export class Ds_tree_line extends MainClass{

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

    $(div).addClass("ds-tree-line");

    if (this.settings.disabled != undefined && this.settings.disabled)
      $(div).attr("disabled", this.settings.disabled);

    $(div).attr("toolbar_hover", this.settings.toolbar_hover);
    if (this.settings.toolbar_hover != undefined && !this.settings.toolbar_hover)
      $(div).attr("toolbar_hover", undefined);

    if ( this.settings.alert != undefined && this.settings.alert )
      $(div).attr("alert", this.settings.alert);

    if(this.settings.tv_index != undefined && this.settings.tv_index)
      $(div).attr("tv_index", this.settings.tv_index);

    let arrow_div = document.createElement("div");

    $(div).append(arrow_div);
    $(arrow_div).attr("id", this.elem_id + "_arrow");

    this['arrow_btn'] = new Ds_button({ type: 'button', mode: 'empty', left_icon: 'keyboard_arrow_right' }, this.elem_id + "_arrow");
    this['arrow_btn'].init();

    if(this.settings.checkbox != undefined && this.settings.checkbox){
      let checkbox_div = document.createElement("div");

      $(div).append(checkbox_div);
      $(checkbox_div).attr("id", this.elem_id + "_checkbox");
      if(this.settings.disabled != undefined && this.settings.disabled)
        this.settings.checkbox.disabled = this.settings.disabled;

      this['checkbox'] = new Ds_checkbox( this.settings.checkbox === true ? { type: 'checkbox' } : this.settings.checkbox, this.elem_id + "_checkbox");
      this['checkbox'].init();
    }

    if(this.settings.icon != undefined && this.settings.icon != ''){
      let icon_div = document.createElement("div");

      $(div).append(icon_div);
      $(icon_div).attr("id", this.elem_id + "_icon");

      this['icon'] = new Ds_pictogram({ type: 'pictogram', icon: this.settings.icon, size: 'small' }, this.elem_id + "_icon");
      this['icon'].init();
    }

    if (this.settings.additional_text !== undefined && this.settings.additional_text != '') {
      let text = document.createElement("span");
      $(text).html(this.settings.additional_text);
      $(text).addClass("ds-tree-line-span");
      $(div).append(text);
    }

    if (this.settings.text != undefined && this.settings.text != '') {
      let text = document.createElement("text");
      $(text).html(this.settings.text);
      $(div).append(text);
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
            if(this.settings.disabled != undefined && this.settings.disabled)
              this.settings.right_delegates[id].disabled = this.settings.disabled;
            this.settings.right_delegates[id].mode = 'empty';
            this['rd_'+id] = new Ds_button(this.settings.right_delegates[id], this.elem_id + "_rd_" + id);
            this['rd_'+id].init();
          break;
          case 'loader':
            this['rd_'+id] = new Ds_loader(this.settings.right_delegates[id], this.elem_id + "_rd_" + id);
            this['rd_'+id].init();
          break;
        }

      }

    }

  }

  reinit(){

    let r_delegate_funcs = [];

    for (var i = 0; i < this.settings.right_delegates.length; i++) {
      if(this['rd_'+i].ev_funcs.length != 0){
        r_delegate_funcs['rd_'+i] = this['rd_'+i].ev_funcs;
      }
    }

    let checkbox_funcs = [];

    if(this.checkbox.ev_funcs.length != 0){
      checkbox_funcs = this.checkbox.ev_funcs;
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

    // for (var i = 0; i < this.settings.left_delegate.length; i++) {
      if(checkbox_funcs.lenght != 0 && this.checkbox != undefined){
        for (var ev_func of checkbox_funcs) {
          this.checkbox.setEventFunc(ev_func.event_name, ev_func.func );
        }

      }
    // }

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
