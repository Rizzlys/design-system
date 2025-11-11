import { MainClass } from './mainClass.js'


export class Ds_select_line extends MainClass{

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

    $(div).addClass("ds-select-line");

    if (this.settings.mode == undefined || this.settings.mode == "")
      $(div).attr("mode", "outlined");
    else $(div).attr("mode", this.settings.mode);

    if (this.settings.disabled != undefined && this.settings.disabled)
      $(div).attr("disabled", this.settings.disabled);

    if (this.settings.alert != undefined && this.settings.alert) $(div).attr("alert", this.settings.alert);

    if (this.settings.label != undefined && this.settings.label != "")
      super.ds_pseudo_span(div, "top_label", this.settings.label);

    let select_line_slot = document.createElement("label");
    select_line_slot.classList.add("ds-select-line-slot");
    $(div).append(select_line_slot);

    if (this.settings.icon !== undefined && this.settings.icon != "")
      super.ds_pseudo_icon(select_line_slot, "prepend-inner", this.settings.icon);

    let input = document.createElement("input");
    $(input).attr("id", this.elem_id);
    $(input).attr("readonly", true);
    $(select_line_slot).append(input);

    if (this.settings.placeholder !== undefined && this.settings.placeholder != "")
      $(input).attr("placeholder", this.settings.placeholder);

    super.ds_pseudo_icon(select_line_slot, "append-inner", "arrow_drop_down");

    if (this.settings.helper_text != undefined && this.settings.helper_text != "")
      super.ds_pseudo_span(div, "helper_text", this.settings.helper_text);

    let event_div = $("#" + this.elem_id)

    div.addEventListener("click", (e) => {
      e.preventDefault();

      if(!$(e.target).closest('.ds-combobox .ds-select-line[active]').length && !$(e.target).closest('.ds-select .ds-select-line[active]').length && !$(e.target).hasClass('icon') ){
        $('.ds-select-line[active]').attr('active', null);
        $('#search_not_found').remove();
        $('.dss-drop-down-active').find('.ds-button').attr('disabled', true);
        $('.dss-drop-down-active').find('#comp_type_search').val('');
        $('.dss-drop-down-active').find('.ds-list-view').children().show();
        $('.dss-drop-down-active').removeClass('dss-drop-down-active');
      }

      $(input).focus();
      div.toggleAttribute("active");
      let parent = div.parentElement;
      let select_list = parent.querySelector(".dss-drop-down");
      if(select_list != undefined){
        select_list.classList.toggle("dss-drop-down-active");
        setTimeout(function () {
          if($(select_list).offset().top + $(select_list).height() > $(window).height())
            $(select_list).css( { 'top': 'unset', 'bottom': 'calc(100% + var(--in-In_1))' } );
          // console.log($(select_list));
        },50);
      }
    });

    $(document).click(function (e) {
      if(!$(e.target).closest('.ds-combobox').length && !$(e.target).closest('.ds-select').length && !$(e.target).hasClass('icon') ){
        $('.ds-select-line[active]').attr('active', null);
        $('#search_not_found').remove();
        $('.dss-drop-down-active').find('.ds-button').attr('disabled', true);
        $('.dss-drop-down-active').find('#comp_type_search').val('');
        $('.dss-drop-down-active').find('.ds-list-view').children().show();
        $('.dss-drop-down-active').removeClass('dss-drop-down-active');
      }
    });
  }


  reinit(){
    $('#'+this.elem_id).parent().parent().html('<div id="'+this.elem_id+'"></div>');
    $("#" + this.elem_id)
      .unwrap();

    this.init();

    if(this.ev_funcs != undefined){
      for (var ev_func of this.ev_funcs) {
        $('#'+this.elem_id).on(ev_func.event_name, ev_func.func )
      }
    }
  }

  changeSettings(new_settings, reinit = true){

    for (var sett in new_settings) {
      this.settings[sett] = new_settings[sett];
    }

    if(reinit)
      this.reinit();
  }

  setEventFunc(event_name, func){
    this.ev_funcs.push( { event_name, func } );
    $('#'+this.elem_id).on(event_name, func);
  }

  setAlert(status){
    if(!!status){
      $('#'+this.elem_id).closest('.ds-select-line').attr('alert', true);
      this.settings.alert = true;
    }
    else {
      $('#'+this.elem_id).closest('.ds-select-line').attr('alert', null);
      this.settings.alert = false;
    }
  }

}
