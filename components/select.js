import { MainClass } from './mainClass.js'
import { Ds_list_view } from "./list_view.js";
import { Ds_select_line } from "./select_line.js";
import { Ds_line_edit } from "./line_edit.js";
import { Ds_button } from "./button.js";

export class Ds_select extends MainClass{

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

    this.selected_result = {};

    let div = document.createElement("div");
    $("#" + this.elem_id).html('');
    $("#" + this.elem_id).append(div);

    $("#" + this.elem_id)
      .children()
      .unwrap();

    $(div).addClass("ds-select");
    $(div).attr('id',this.elem_id);

    let component = document.createElement("component");
    $(component).attr("id", this.elem_id + "_sl");
    $(div).append(component);

    this['sl'] = new Ds_select_line(this.settings.select_line, this.elem_id + "_sl");
    this['sl'].init();

    let drop_down = document.createElement("div");
    $(drop_down).addClass('dss-drop-down');
    $(div).append(drop_down);

    if(this.settings.search != undefined && this.settings.search){
      $(drop_down).css('padding', 'var(--in-In_1) var(--in-In_1) var(--in-In_2) var(--in-In_1)');

      component = document.createElement("component");
      $(component).attr("id", this.elem_id + "_search");
      $(drop_down).append(component);

      let search_conf = {
        type: 'line_edit',
        mode: 'filled',
        icon: 'search',
        placeholder: 'Поиск'
      };

      this['search'] = new Ds_line_edit(search_conf, this.elem_id + "_search");
      this['search'].init();

      $(drop_down).children('.ds-line-edit').css('margin-bottom', 'var(--in-In_1)');

      this['search'].setEventFunc('keyup', function () {
        let search_text = $(this).val();
        $('#search_not_found').remove();
        let s_line_edit = $(this).closest('.ds-line-edit');
        s_line_edit.next().next('.ds-button').find('text').html('Создать "'+search_text+'"');

        if(search_text == ''){
          s_line_edit.next().next('.ds-button').attr('disabled', true);
          s_line_edit.parent().find('.ds-list-view').children().show();
        }
        else {
          s_line_edit.next().next('.ds-button').attr('disabled', null);

          $.each(s_line_edit.parent().find('.ds-list-view').children(), function (key, item) {
            if($(this).find('text').html().toLowerCase().includes(search_text.toLowerCase()))
              $(this).show();
            else
              $(this).hide();
          });

          if(s_line_edit.parent().find('.ds-list-view').children(':visible').length == 0){
            s_line_edit.parent().find('.ds-list-view').append('<div id="search_not_found" disabled class="ds-list-line"><div class="list_line_info"><text>Не найдено</text></div></div>');
          }

        }

      });

    }


    component = document.createElement("component");
    $(component).attr("id", this.elem_id + "_lv");
    $(drop_down).append(component);

    this['lv'] = new Ds_list_view(this.settings.list_view, this.elem_id + "_lv");
    this['lv'].init();

    if(this.settings.adding != undefined && this.settings.search && this.settings.adding){
      component = document.createElement("component");
      $(component).attr("id", this.elem_id + "_adding");
      $(drop_down).append(component);

      let adding_conf = {
        type: 'button',
        // mode: 'empty',
        left_icon: 'add',
        text: 'Создать',
        disabled: true
      };

      this['adding'] = new Ds_button(adding_conf, this.elem_id + "_adding");
      this['adding'].init();

      function func (select) {
        let text = select.search.getValue();
        select.settings.list_view.values.push( { type: 'list_line', text: text } );
        select.lv.init(select.settings.list_view);
        $('#'+select.search.elem_id).keyup();

        $(div).find('.ds-list-view').children().on('click', {class: select}, function(e) {
          click_select(this, e.data.class);
        });
      }

      this['adding'].setEventFunc('click', () => {func(this)});
    }

    $(div).find('.ds-list-view').children().on('click', {class: this}, function(e) {
      click_select(this, e.data.class);
    });

    function click_select(elem, com_class){
      $('.dss-drop-down-active').find('#comp_type_search').val('');
      $('.dss-drop-down-active').find('.ds-list-view').children().show();
      let index = +$(elem).index();

      if($(elem).attr('active') == undefined){
        let text = $(elem).children('.list_line_info').children('text').html();
        $(elem).parents('.dss-drop-down').find('.ds-list-line[active]').attr('active', null);
        $(elem).attr('active', true);
        $(elem).parents('.ds-select').find('.ds-select-line input').val(text).change();
        com_class.selected_result = com_class.lv.values[index];
      }else {
        $(elem).attr('active', null);
        $(elem).parents('.ds-select').find('.ds-select-line input').val('').change();
        com_class.selected_result = {};
      }
      if($(elem).parents('.ds-select').find('.ds-select-line').attr('active') != undefined){
        $(elem).parents('.dss-drop-down').toggleClass('dss-drop-down-active')
        $(elem).parents('.ds-select').find('.ds-select-line')[0].toggleAttribute("active");
      }
    }

    if(this.settings.selected != undefined && $(div).find('.ds-list-view').length != 0)
      $(div).find('.ds-list-view').children()[this.settings.selected].click();

  }

  reinit(){
    let sl_events = this.sl.ev_funcs;

    this.init();

    if(sl_events != undefined){
      for (var ev_func of sl_events) {
        this.sl.setEventFunc(ev_func.event_name, ev_func.func )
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

  removeDefaultSearchFunc(){
    $('#'+this['search'].elem_id).parent().parent().unbind('keyup');
  }

  clearAll(){
    $('#'+this.elem_id).find('.ds-list-view').find('.ds-list-line[active]').click();
  }

}
