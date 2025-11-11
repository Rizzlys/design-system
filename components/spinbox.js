import { MainClass } from './mainClass.js'
import { Ds_button } from "./button.js";
import { Ds_line_edit } from "./line_edit.js"

export class Ds_spinbox extends MainClass{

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

    if(this.settings.spintype == undefined || (this.settings.spintype != 'left' && this.settings.spintype != 'right'))
      this.settings.spintype = 'center';

    if(this.settings.width == undefined)
      this.settings.width = 'fit-content';

    if(this.settings.step == undefined || this.settings.step <= 0 )
      this.settings.step = 1;

    if(this.settings.default_value == undefined )
      this.settings.default_value = 0;

    let le_config = {
      type: 'line_edit',
      mode: 'basic'
    };

    let plus_config = {
      type: 'button',
      size: 'medium',
      mode: 'empty',
      left_icon: 'add'
    };
    if(this.settings.plus_button != undefined) plus_config = this.settings.plus_button

    let minus_config = {
      type: 'button',
      size: 'medium',
      mode: 'empty',
      left_icon: 'horizontal_rule'
    };
    if(this.settings.minus_button != undefined) minus_config = this.settings.minus_button

    $(div).addClass("ds-spinbox");
    $(div).attr('id', this.elem_id);

    if (this.settings.mode == undefined || this.settings.mode == "")
      $(div).attr("mode", "outlined");
    else $(div).attr("mode", this.settings.mode);

    if (this.settings.disabled != undefined && this.settings.disabled){
      $(div).attr("disabled", this.settings.disabled);
      minus_config.disabled = true;
      plus_config.disabled = true;
      le_config.disabled = true;
    }

    if (this.settings.alert != undefined && this.settings.alert)
      $(div).attr("alert", this.settings.alert);

    $(div).attr("spintype", this.settings.spintype);

    if(this.settings.spintype == 'right'){
      let line_edit_div = document.createElement("div");
      $(line_edit_div).attr("id", this.elem_id + "_le");
      $(div).append(line_edit_div);

      let line_edit = new Ds_line_edit(le_config, this.elem_id + "_le");
      line_edit.init();
    }

    let minus_div = document.createElement("div");
    $(minus_div).attr("id", this.elem_id + "_minus_btn");
    $(div).append(minus_div);

    let minus_btn = new Ds_button(minus_config, this.elem_id + "_minus_btn");
    minus_btn.init();

    if(this.settings.spintype == 'center' || this.settings.spintype == undefined){
      let line_edit_div = document.createElement("div");
      $(line_edit_div).attr("id", this.elem_id + "_le");
      $(div).append(line_edit_div);

      let line_edit = new Ds_line_edit(le_config, this.elem_id + "_le");
      line_edit.init();
    }

    let plus_div = document.createElement("div");
    $(plus_div).attr("id", this.elem_id + "_plus_btn");
    $(div).append(plus_div);

    let plus_btn = new Ds_button(plus_config, this.elem_id + "_plus_btn");
    plus_btn.init();

    if(this.settings.spintype == 'left'){
      let line_edit_div = document.createElement("div");
      $(line_edit_div).attr("id", this.elem_id + "_le");
      $(div).append(line_edit_div);

      let line_edit = new Ds_line_edit(le_config, this.elem_id + "_le");
      line_edit.init();
    }

    $('#'+this.elem_id + "_le").val(this.settings.default_value+this.settings.symbol);

    if(this.settings.manual_input != undefined && !this.settings.manual_input)
      $('#'+this.elem_id + "_le").attr('readonly', true);

    let rounding = this.settings.rounding;

    let symbol = this.settings.symbol != undefined ? this.settings.symbol : '';

    $('#'+this.elem_id + "_le").on('change', () => manual_input(this));

    $('#'+this.elem_id + "_plus_btn").on('click', () => plus(this));

    $('#'+this.elem_id + "_minus_btn").on('click', () => minus(this));

    function manual_input(class_var) {
      let val = $('#'+class_var.elem_id + "_le").val();
      val = val.replace(/[^0-9.]/g, '').replace(/^\./, '0.').replace(/(\..*?)\..*/g, '$1').replace(/^0[^.]/, '0');

      if(val < class_var.settings.min_value){
        val = class_var.settings.min_value
      }

      if(val > class_var.settings.max_value){
        val = class_var.settings.max_value
      }

      if(val < class_var.settings.max_value && val > class_var.settings.min_value){
        $('#'+class_var.elem_id + "_minus_btn").attr('disabled', false);
        $('#'+class_var.elem_id + "_plus_btn").attr('disabled', false);
      }

      if(val == class_var.settings.min_value){
        $('#'+class_var.elem_id + "_minus_btn").attr('disabled', true);
        $('#'+class_var.elem_id + "_plus_btn").attr('disabled', false);
      }

      if(val == class_var.settings.max_value){
        $('#'+class_var.elem_id + "_plus_btn").attr('disabled', true);
        $('#'+class_var.elem_id + "_minus_btn").attr('disabled', false);
      }

      if(symbol != undefined)
        val = val+symbol;

      $('#'+class_var.elem_id + "_le").val(val);
    }

    function minus(class_var) {
      let val = parseFloat($('#'+class_var.elem_id + "_le").val());

      if ($('#'+class_var.elem_id + "_le").val() == '') val = 0;

      val -= parseFloat(class_var.settings.step);

      if(rounding != undefined)
        val = val.toFixed(rounding)

      $('#'+class_var.elem_id + "_le").val(val).trigger('input').trigger('change');
    }

    function plus(class_var) {
      let val = parseFloat($('#'+class_var.elem_id + "_le").val());

      if ($('#'+class_var.elem_id + "_le").val() == '') val = 0;

      val += parseFloat(class_var.settings.step);

      if(rounding != undefined)
        val = val.toFixed(rounding)

      $('#'+class_var.elem_id + "_le").val(val).trigger('input').trigger('change');
    }

  }

  reinit(){

    $('#'+this.elem_id).html('');

    this.init();

    if(this.ev_funcs != undefined){
      for (var ev_func of this.ev_funcs) {
        $('#'+this.elem_id+"_le").on(ev_func.event_name, ev_func.func )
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

    this.setValue(new_settings['default_value'] != undefined ? new_settings['default_value'] : value);
  }

  setEventFunc(event_name, func){
    this.ev_funcs.push( { event_name, func } );
    $('#'+this.elem_id+"_le").on(event_name, func);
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

    $('#'+this.elem_id+"_le").unbind(ev_hand.event_name, ev_hand.func);
  }

  getValue(){
    let value = $('#'+this.elem_id+"_le").val();

    if(this.settings.symbol != undefined)
      value = value.replace(this.settings.symbol, '');

    return value;
  }

  setValue(value){
    $('#'+this.elem_id+"_le").val(value);
  }

  setAlert(status){
    if(!!status){
      $('#'+this.elem_id).attr('alert', true);
      this.settings.alert = true;
    }
    else {
      $('#'+this.elem_id).attr('alert', null);
      this.settings.alert = false;
    }
  }

}
