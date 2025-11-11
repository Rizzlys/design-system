import { MainClass } from './mainClass.js';
import { Ds_button } from "./button.js";
import { Ds_pictogram } from "./pictogram.js";

export class Ds_dropdown extends MainClass{

  constructor(settings, elem_id) {

    super(settings, elem_id);

  }

// Инициализация (рендер) кнопки
// Если параметры не передаются, берутся настройки из первичного конфига
  init(settings, elem_id){

    if(settings != undefined)
      this.settings = settings;

    if(elem_id != undefined)
      this.elem_id = elem_id;

    $(this.settings.target).wrap('<div class="dropdown-parent"></div>');
    let parent = $(this.settings.target).closest('.dropdown-parent');

    let dropdown = document.createElement("div");
    $(dropdown).addClass('ds-dropdown');
    parent.append(dropdown);

    if(this.settings.height != undefined)
      $(dropdown).css('height', this.settings.height);

    if(this.settings.spacing != undefined && this.settings.spacing != 'In_2')
      $(dropdown).attr('spacing', 1);

    if (this.settings.delegates != undefined && this.settings.delegates.length != 0 ){
      for (var id in this.settings.delegates) {

        let component = document.createElement("component");
        $(component).attr("id", this.elem_id + "_del_" + id);
        $(dropdown).append(component);

        switch (this.settings.delegates[id].type) {
          case 'button':
            this.settings.delegates[id].mode = 'default';
            this['del_'+id] = new Ds_button(this.settings.delegates[id], this.elem_id + "_del_" + id);
            this['del_'+id].init();
          break;
        }

      }

    }

    let position = this.settings.positioning != undefined ? this.settings.positioning : 'center';

    $(this.settings.target).on('click', function () {
      $(dropdown).css('display', 'flex');

      let width = $(dropdown).width();
      let height = $(dropdown).outerHeight();
      let pos = $(dropdown).position().top;

      switch (position) {
        case 'center':
          $(dropdown).css('left', 'calc(50% - ' + width / 2 + 'px');
        break;
        case 'left':
          $(dropdown).css('left', '0px');
        break;
        case 'right':
          $(dropdown).css('right', '0px');
        break;
        default:
          $(dropdown).css('left', 0 - width / 4 + 'px');
      }

      if(pos + height > $(window).height())
        $(dropdown).css( { 'top': 'unset', 'bottom': 'calc(100% + var(--in-In_1))' } );
    });

    $(window).on('click', function (e) {
      if($(e.target).closest('.dropdown-parent').length == 0)
        $('.ds-dropdown').hide();
    })

  }

  // reinit(){
  //   this.init();
  // }
  //
  // changeSettings(new_settings, reinit = true){
  //
  //   for (var sett in new_settings) {
  //     this.settings[sett] = new_settings[sett];
  //   }
  //
  //   if(reinit)
  //     this.reinit();
  // }
  //
  // setEventFunc(event_name, func){
  //   $('#'+this.elem_id).on(event_name, func);
  // }

}
