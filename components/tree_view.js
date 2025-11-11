import { MainClass } from './mainClass.js'
import { Ds_tree_line } from "./tree_line.js";

export class Ds_tree_view extends MainClass{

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

    $(div).addClass("ds-tree-view");
    $(div).attr("id", this.elem_id);

    if (this.settings.values != undefined && this.settings.values != 0 ){

      this['values'] = [];

      for (var id in this.settings.values) {
        switch (this.settings.values[id].type) {
          case 'tree_line':
            let component = document.createElement("div");
            $(component).attr("id", this.elem_id + "_val_" + id);

            if(this.settings.values[id].parent != undefined && $(div).find('.ds-tree-view-childs[tv_child_index='+this.settings.values[id].parent+']').length == 0){

              let child_div = document.createElement("div");
              $(child_div).addClass('ds-tree-view-childs');
              $(child_div).attr('tv_child_index', this.settings.values[id].parent);

              $(child_div).append('<div class="tv-line"></div>');

              $(div).find('.ds-tree-line[tv_index='+this.settings.values[id].parent+']').attr('tv_has_child', true);

              $(child_div).insertAfter("#"+ this.elem_id +' .ds-tree-line[tv_index='+this.settings.values[id].parent+']');
              $(child_div).append(component);

              $(div).find('.ds-tree-line[tv_index='+this.settings.values[id].parent+'] > .ds-button:first-child').on('click', function () {
                let reveal_status = $(this).parent().attr('reveal');
                let tree_line = $(this).parent();

                if (reveal_status) {
                  $(this).attr('active', null);
                  tree_line.attr('reveal', null);
                  tree_line.next().hide();
                }else {
                  $(this).attr('active', true);
                  tree_line.attr('reveal', true);
                  tree_line.next().show();
                }
              });
            }
            else if (this.settings.values[id].parent != undefined && $(div).find('.ds-tree-view-childs[tv_child_index='+this.settings.values[id].parent+']').length > 0) {
              $(div).find('.ds-tree-view-childs[tv_child_index='+this.settings.values[id].parent+']').append(component);
            }
            else {
              $(div).append(component);
            }

            this.settings.values[id].tv_index = [id];
            this['values'][id] = new Ds_tree_line(this.settings.values[id], this.elem_id + "_val_" + id);
            this['values'][id].init();
          break;
        }

      }
    }

    if (this.settings.spacing != undefined && this.settings.spacing != ''){
      $(div).find('.ds-tree-line').css('margin-top', this.settings.spacing + 'px');
      $(div).children('.ds-tree-line').first().css('margin-top', '0px');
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
