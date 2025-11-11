import { MainClass } from './mainClass.js'
import { Ds_list_line } from "./list_line.js";

export class Ds_list_view extends MainClass{

  constructor(settings, elem_id) {

    super(settings, elem_id);

  }

// Инициализация (рендер) кнопки
// Если параметры не передаются, берутся настройки из первичного конфига
  init(settings, elem_id){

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

    $(div).addClass("ds-list-view");
    $(div).attr("id", this.elem_id);

    if (this.settings.values != undefined && this.settings.values != 0 ){

      this['values'] = [];

      for (var id in this.settings.values) {
        switch (this.settings.values[id].type) {
          case 'list_line':
            let component = document.createElement("div");
            $(component).attr("id", this.elem_id + "_val_" + id);
            $(div).append(component);

            this['values'][id] = new Ds_list_line(this.settings.values[id], this.elem_id + "_val_" + id);
            this['values'][id].init();
          break;
        }

      }
    }

    if (this.settings.spacing != undefined && this.settings.spacing != undefined){
      $(div).children().css('margin-top', this.settings.spacing + 'px');
      $(div).children().first().css('margin-top', '0px');
    }

  }

  addValues(elem, clear = false){
    if(clear)
      $('#'+this.elem_id).html('');

    for (var id in elem) {
      $(elem[id]).appendTo('#'+this.elem_id);
      console.log(elem[id]);
    }
  }

  reinit(){
    this.init(this.settings);
  }

}
