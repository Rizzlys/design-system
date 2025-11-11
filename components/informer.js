import { MainClass } from './mainClass.js'
import { Ds_pictogram } from './pictogram.js'
import { Ds_button } from './button.js'

export class Ds_informer extends MainClass{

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

    let informers_cont = document.createElement("div");

    $("#" + this.elem_id).html('');
    $("#"+ this.elem_id).append(informers_cont);
    $("#" + this.elem_id).children().unwrap();

    $(informers_cont).addClass("ds-informers-container");
    $(informers_cont).attr("id", this.elem_id);

    if(this.settings.mode != undefined && this.settings.mode != '')
      $(informers_cont).attr("mode", this.settings.mode);

    if( this.settings.positioning != undefined && this.settings.positioning != '' )
      $(informers_cont).attr("pos", this.settings.positioning);
    else
      $(informers_cont).attr("pos", "top-center");

    if( this.settings.positioning_parent != undefined && $(this.settings.positioning_parent).length != 0 ){
      let parent = $(this.settings.positioning_parent);
      switch (this.settings.positioning) {
        case 'top-center':
          setTimeout(function () {
            $(informers_cont).css('top', parent.offset().top );
            $(informers_cont).css('left', parent.offset().left + parent.outerWidth() / 2 );
          }, 50);
        break;
        case 'bottom-left':
          setTimeout(function () {
            $(informers_cont).css('bottom', $(document).height() - parent.offset().top - parent.outerHeight() );
            $(informers_cont).css('left', parent.offset().left );
          }, 50);
        break;
        case 'bottom-right':
          setTimeout(function () {
            $(informers_cont).css('bottom', $(document).height() - parent.offset().top - parent.outerHeight() );
            $(informers_cont).css('right', $(document).width() - parent.offset().left - parent.outerWidth() );
          }, 50);
        break;
        default:
          setTimeout(function () {
            $(informers_cont).css('top', parent.offset().top );
            $(informers_cont).css('left', parent.offset().left + parent.outerWidth() / 2 );
          }, 50);

      }
    }

  }

  showInformer(title_text, subtitle_text, icon, status, timer, width){
    if($('.ds-informers-container').length == 0){
      console.log('Нужно добавть ds-informer на страницу!');
      return;
    }

    let stack = this.settings.stack;
    let limit = this.settings.limit;

    let informer = document.createElement("div");
    $(informer).addClass("ds-informer");
    $('#'+this.elem_id).append(informer);

    let inf_num = Date.now();

    let informer_slot = document.createElement("div");
    $(informer_slot).addClass('informer_slot');

    if($(informer).parent().attr("pos") == "top-center")
      $(informer).prepend(informer_slot);
    else
      $(informer).append(informer_slot);

    if(width != undefined)
      $(informer).css({'width': width, 'min-width': 'unset', 'max-width': 'unset'});


    $(informer).attr('status', status);

    if (icon !== undefined && icon != ""){
      let component = document.createElement("component");
      $(component).attr("id", inf_num + "_info_icon");
      $(informer_slot).append(component);

      let icon_conf = {
        size: 'small',
        icon: icon,
        color: 'var(--controls_colors-active-control_icon_active)'
      };

      this['info_icon'] = new Ds_pictogram(icon_conf, inf_num + "_info_icon");
      this['info_icon'].init();
    }

    let text_slot = document.createElement("div");
    $(text_slot).addClass('text_slot');
    $(informer_slot).append(text_slot);

    if(title_text != undefined && title_text != ''){
      let title = document.createElement("text");
      $(title).html(title_text);
      $(title).addClass('informer_title');
      $(text_slot).append(title);
    }

    if(subtitle_text != undefined && subtitle_text != ''){
      let subtitle = document.createElement("text");
      $(subtitle).html(subtitle_text);
      $(subtitle).addClass('informer_subtitle');
      $(text_slot).append(subtitle);
    }

    let component = document.createElement("component");
    $(component).attr("id", inf_num + "_close_btn");
    $(informer_slot).append(component);

    let button_conf = {
      left_icon: 'cancel',
      size: 'small',
      tooltip: "Закрыть",
      mode: 'empty'
    };

    this['close_btn'] = new Ds_button(button_conf, inf_num + "_close_btn");
    this['close_btn'].init();
    let index = $(informer).index();

    if($(informer).parent().attr("pos") == "bottom-left"){
      $('#' + inf_num + "_close_btn").on('click', function () {
        setTimeout(function () {
          $(informer).css('width', $(informer).width());
        },10);
        $(informer).animate( { 'opacity': 0, "margin-left": 0 - $(informer).outerWidth() - 5 }, 600 );


        if($(informer).parent().children().length > 1 && $(informer).index() > 0)
          $(informer).parent().children().eq($(informer).index() - 1).animate( { "margin-bottom": 0 - $(informer).outerHeight() }, 600 );


        setTimeout(function () {
          $(informer).parent().children().eq($(informer).index() - 1).css("margin-bottom", 'var(--in-In_2)');
          $(informer).remove();
        }, 800);
      });

      if(!stack && index > 0){
        $(informer).parent().children().eq(index - 1).find('.ds-button').click();
      }

      if(index > 0){
        $(informer).parent().children().eq(index - 1).css("margin-bottom", 0 - $(informer).outerHeight());
        $(informer).parent().children().eq(index - 1).animate({"margin-bottom": getComputedStyle(document.documentElement).getPropertyValue('--in-In_2').replaceAll(' ', '')}, 600);
      }

      $(informer).css('width', $('.ds-informer').outerWidth());
      $(informer).css('margin-left', 0 - ($('.ds-informer').outerWidth()));
      $(informer).animate({ "opacity" : 1, "margin-left": 0 }, 600);

      if(stack && limit != undefined && $('.ds-informer').length == limit && $('.ds-informers-container').css('height') != undefined){
        setTimeout(function () {
          $(informer).parent().css('height', $(informer).parent().outerHeight());
        }, 800);
      }

    }else if ($(informer).parent().attr("pos") == "bottom-right") {
      $('#' + inf_num + "_close_btn").on('click', function () {
        $(informer).css('width', $(informer).width());
        $(informer).animate( { 'opacity': 0, "margin-right": 0 - $(informer).outerWidth() - 5 }, 600 );


        if($(informer).parent().children().length > 1 && $(informer).index() > 0)
          $(informer).parent().children().eq($(informer).index() - 1).animate( { "margin-bottom": 0 - $(informer).outerHeight() }, 600 );


        setTimeout(function () {
          $(informer).parent().children().eq($(informer).index() - 1).css("margin-bottom", 'var(--in-In_2)');
          $(informer).remove();
        }, 800);
      });

      if(!stack && index > 0){
        $(informer).parent().children().eq(index - 1).find('.ds-button').click();
      }

      if (index > 0){
        $(informer).parent().children().eq(index - 1).css("margin-bottom", 0 - $(informer).outerHeight());
        $(informer).parent().children().eq(index - 1).animate({"margin-bottom": getComputedStyle(document.documentElement).getPropertyValue('--in-In_2').replaceAll(' ', '')}, 600);
      }


      $(informer).css('width', $('.ds-informer').outerWidth());
      $(informer).css('margin-right', 0 - $('.ds-informer').outerWidth());
      $(informer).animate({ "opacity" : 1, "margin-right": 0 }, 600);

      if(stack && limit != undefined && $('.ds-informer').length == limit && $('.ds-informers-container').css('height') != undefined){
        setTimeout(function () {
          $(informer).parent().css('height', $(informer).parent().outerHeight());
        }, 800);
      }
    }else if ($(informer).parent().attr("pos") == "top-center") {
      $('#' + inf_num + "_close_btn").on('click', function () {
        $(informer).css('height', $(informer).height());
        $(informer).animate( { 'opacity': 0, "margin-top": 0 - $(informer).outerHeight() + "px", "margin-bottom": 0 }, 600 );

        setTimeout(function () {
          $(informer).remove();
        }, 800);
      });

      if(!stack && index > 0){
        $(informer).parent().children().eq(index - 1).find('.ds-button').click();
        setTimeout(function () {
          $(informer).parent().css('left', "calc(50% - " + $('.ds-informer').outerWidth()/2 + "px)");
          $(informer).animate({ "opacity" : 1 }, 600);
        }, 800);
      }else{
        $(informer).parent().css('left', "calc(50% - " + $('.ds-informer').outerWidth()/2 + "px)");
        $(informer).animate({ "opacity" : 1 }, 600);
      }


      if(stack && limit != undefined && $('.ds-informer').length == limit && $('.ds-informers-container').css('height') != undefined){
        $(informer).parent().css('height', $(informer).parent().outerHeight());
      }


    }

    if(timer != undefined && timer != 0){
      if($(informer).parent().attr("pos") == "bottom-left"){
        setTimeout(function () {
          $(informer).css('width', $(informer).width());
          $(informer).animate( { 'opacity': 0, "margin-left": 0 - $(informer).outerWidth() - 5 }, 600 );


          if($(informer).parent().children().length > 1 && $(informer).index() > 0)
            $(informer).parent().children().eq($(informer).index() - 1).animate( { "margin-bottom": 0 - $(informer).outerHeight() }, 600 );


          setTimeout(function () {
            $(informer).parent().children().eq($(informer).index() - 1).css("margin-bottom", 'var(--in-In_2)');
            $(informer).remove();
          }, 800);
        }, ( timer * 1000 + 600 )
        );
      }else if ($(informer).parent().attr("pos") == "bottom-right") {
        setTimeout(function () {
          $(informer).css('width', $(informer).width());
          $(informer).animate( { 'opacity': 0, "margin-right": 0 - $(informer).outerWidth() - 5 }, 600 );


          if($(informer).parent().children().length > 1 && $(informer).index() > 0)
            $(informer).parent().children().eq($(informer).index() - 1).animate( { "margin-bottom": 0 - $(informer).outerHeight() }, 600 );


          setTimeout(function () {
            $(informer).parent().children().eq($(informer).index() - 1).css("margin-bottom", 'var(--in-In_2)');
            $(informer).remove();
          }, 800);
        }, ( timer * 1000 + 600 )
        );
      }else if ($(informer).parent().attr("pos") == "top-center") {
        setTimeout(function () {
          $(informer).css('height', $(informer).height());
          $(informer).animate( { 'opacity': 0, "margin-top": 0 - $(informer).outerHeight() + "px", "margin-bottom": 0 }, 600 );

          setTimeout(function () {
            $(informer).remove();
          }, 800);
          }, ( timer * 1000 + 600 )
        );
      }

    }

  }

}
