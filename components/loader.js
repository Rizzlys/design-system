import { MainClass } from './mainClass.js'

export class Ds_loader extends MainClass{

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

    this.settings.mode = this.settings.mode == 'bar' ? this.settings.mode : 'round';
    if(this.settings.size != 'small' && this.settings.size != 'large' && this.settings.size != 'medium')
      this.settings.size = 'medium';

    if(this.settings.mode == 'round'){
      let svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
      $("#" + this.elem_id).html('');
      $("#"+ this.elem_id).append(svg);

      $("#" + this.elem_id).children().unwrap();

      $(svg).addClass("ds-loader");
      $(svg).attr('id', this.elem_id);
      $(svg).attr('mode', this.settings.mode);
      $(svg).attr('status', this.settings.status);
      if(this.settings.infinity != undefined && this.settings.infinity)
        $(svg).attr('infinity', this.settings.infinity);
      $(svg).attr('size', this.settings.size);

      let cxy;
      let r;

      switch (this.settings.size) {
        case 'small':
          cxy = 10;
          r = 7.5;
        break;
        case 'medium':
          cxy = 17;
          r = 14.5;
        break;
        case 'large':
          cxy = 21;
          r = 18.5;
        break;
        default:
          cxy = 10;
          r = 7.5;
      }

      let bg_circle = document.createElementNS("http://www.w3.org/2000/svg","circle");
      $(bg_circle).attr('cx', cxy);
      $(bg_circle).attr('cy', cxy);
      $(bg_circle).attr('r', r);
      $(bg_circle).addClass('bg-circle');

      $(svg).append(bg_circle);

      let circle = document.createElementNS("http://www.w3.org/2000/svg","circle");
      $(circle).attr('cx', cxy);
      $(circle).attr('cy', cxy);
      $(circle).attr('r', r);
      $(circle).addClass('loader-circle');

      $(svg).append(circle);
    }

    if (this.settings.mode == 'bar') {
      let div = document.createElement('div');

      if (this.settings.tooltip != "" && this.settings.tooltip != undefined){
        $(div).attr("tooltip", this.settings.tooltip);
        $(div).on("mouseenter", (e) => {
          super.show_tooltip(e);
        });
        $(div).on("mouseleave", (e) => {
          super.hide_tooltip(e);
        });
      }

      $("#" + this.elem_id).html('');
      $("#"+ this.elem_id).append(div);
      $(div).addClass("ds-loader");
      $(div).unwrap();

      $(div).attr('id', this.elem_id);
      $(div).attr('mode', this.settings.mode);
      if(this.settings.infinity != undefined && this.settings.infinity)
        $(div).attr('infinity', this.settings.infinity);
      $(div).attr('size', this.settings.size);
      $(div).attr('status', this.settings.status);
      if(this.settings.width != undefined)
        $(div).css('width', this.settings.width);
      else
        $(div).css('width', '100%');

      let progress_div = document.createElement('div');
      $(progress_div).addClass('loader-bar')
      $(div).append(progress_div);

      if(this.settings.infinity != undefined && this.settings.infinity){
        let progress_div_2 = document.createElement('div');
        $(progress_div_2).addClass('loader-bar-2');
        $(div).append(progress_div_2);
      }

    }

    if((this.settings.infinity == undefined || !this.settings.infinity) && (this.settings.progress != undefined && this.settings.progress > 0) ){
      this.setProgress(this.settings.progress);
    }


  }

  setProgress(percent){
    if(this.settings.mode == 'round'){
      let loader = $("#" + this.elem_id).find('.loader-circle');
      let k = loader.attr('r') * 2 * 3.14;
      loader.css('stroke-dashoffset', k * ((100 - percent) / 100));
    }
    else {
      let loader = $("#" + this.elem_id).find('.loader-bar');
      loader.css('width', percent + '%');
    }

  }

}
