import { MainClass } from './mainClass.js'
import { Ds_button } from "./button.js";
import { Ds_checkbox } from "./checkbox.js";
import { Ds_pictogram } from "./pictogram.js";
import { Ds_loader } from "./loader.js";

export class Ds_table_view extends MainClass{

  constructor(settings, elem_id) {

    super(settings, elem_id);

  }

// Инициализация (рендер) кнопки
// Если параметры не передаются, берутся настройки из первичного конфига
  init(settings, elem_id){

    if(settings != undefined)
      this.settings = settings;
    else
      settings = this.settings;

    if(elem_id != undefined)
      this.elem_id = elem_id;

    if(settings.childs_bg == undefined)
      settings.childs_bg = 'var(--background_colors-bg_card)';


    let table_cont = document.createElement("div");
    $(table_cont).addClass('ds-tables-container');
    $("#" + this.elem_id).html('');
    $("#" + this.elem_id).append(table_cont);
    $("#" + this.elem_id).children().unwrap();

    $(table_cont).css('width', settings.parent_width);
    $(table_cont).css('height', settings.parent_height);

    if(settings.scrollable != undefined && settings.scrollable)
      $(table_cont).addClass('ds-scroll-area');

    if(settings.scrollable != undefined && settings.scroll_positioning != undefined)
      $(table_cont).attr('scroll-positioning', settings.scroll_positioning);

    if(settings.scrollable != undefined && settings.scroll_visibility_mode != undefined)
      $(table_cont).attr('visibility-mode', settings.scroll_visibility_mode);

    let table = document.createElement("table");
    $(table_cont).append(table);

    let table_array = [];
    let left_padd = settings.vert_heads != undefined ? settings.vert_heads.length : 0;
    let top_padd = settings.hor_heads != undefined ? settings.hor_heads.length : 0;

    $(table).addClass('ds-table-view');
    $(table).attr("id", this.elem_id);
    $(table).css('width', settings.width);
    $(table).css('height', settings.height);

    if(settings.header_sep != undefined && settings.header_sep != '')
      $(table).attr('hs', settings.header_sep);

    if(settings.header_sep_type != undefined && settings.header_sep_type != '')
      $(table).attr('hst', settings.header_sep_type);

    if(settings.body_sep != undefined && settings.body_sep != '')
      $(table).attr('bs', settings.body_sep);

    if(settings.body_sep_type != undefined && settings.body_sep_type != '')
      $(table).attr('bst', settings.body_sep_type);

    if(settings.border_sep != undefined && settings.border_sep != '')
      $(table).attr('brs', settings.border_sep);

    if(settings.border_sep_type != undefined && settings.border_sep_type != '')
      $(table).attr('brst', settings.border_sep_type);

    // заполняем пустые клетки пересечения header-ов
    if( settings.hor_heads != undefined ){
      for (var i = 0; i < settings.hor_heads.length; i++) {
        table_array[i] = [];
        if( settings.vert_heads != undefined ){
          for (var j = 0; j < settings.vert_heads.length; j++) {
            table_array[i][j] = { text: '', type: 'head' };
          }
        }
      }
    }

    // заполняем массив таблицы вертикальными заголовками ( th | type: head )
    $.each(settings.vert_heads, function (key, head) {

      let row_vals = [];

      $.each(head, function (head_key, value) {

        row_vals = [];

        if(value.type == undefined)
          value.type = 'head';

        if(key + 1 == left_padd && settings.boundary_sep)
          value.hb_v = settings.boundary_sep_type;

        if(key == 0){
          row_vals[key] = value;
          table_array.push(row_vals);
        }else
          table_array[top_padd + head_key].push(value);
      });

    });

    // заполняем массив таблицы горизонтальными заголовками ( th | type: head )
    $.each(settings.hor_heads, function (key, head) {

      let row_vals = [];

      $.each(head, function (head_key, value) {

        if(value.type == undefined)
          value.type = 'head';

        if(key + 1 == top_padd && settings.boundary_sep)
          value.hb_h = settings.boundary_sep_type;

        table_array[key].push(value);
      });

    });

    // заполняем массив таблицы данными ( td | type: body )
    $.each(settings.data, function (key, data) {

      let row_vals = [];

      if(table_array[key + top_padd] == undefined)
        table_array[key + top_padd] = [];

      $.each(data, function (data_key, value) {

        if(value.type == undefined)
          value.type = 'body';

        table_array[key + top_padd].push(value);

      });

    });

    let tbody = document.createElement("tbody");
    $(table).append(tbody);



    // на основе массива таблицы отрисовываем tbody
    $.each(table_array, function (row, col_data) {

      if( settings.visible_rows != undefined && !settings.visible_rows.includes(row + 1) && settings.visible_rows.length > 0)
        return;

      let tr = document.createElement("tr");

      if( settings.parents != undefined && settings.parents.length > 0){

        let tcell;

        if(row != 0)
          tcell = document.createElement("td");
        else
          tcell = document.createElement("th");

        $(tcell).css('width', 'calc(var(--pictogram-small) + var(--in-In_1) * 2 )')

        $(tr).append(tcell);

        if(settings.parents.includes(row + 1)){
          $(tr).attr('has_childs', true);

          let arrow_div = document.createElement("div");
          $(arrow_div).attr('id', $(table).attr('id') + '_' + row + '_toggle');
          $(tcell).append(arrow_div);

          let arrow_conf = {
            type: 'button',
            left_icon: 'keyboard_arrow_right',
            mode: 'empty',
            size: 'small',
            tooltip: 'Развернуть/Свернуть'
          };

          let arrow = new Ds_button(arrow_conf, $(table).attr('id') + '_' + row + '_toggle');
          setTimeout(function () {
            arrow.init();
          } ,10);
        }

      }

      if(settings.checkbox){

          let tcell;

          if(col_data[1].type == 'head')
            tcell = document.createElement("th");
          else
            tcell = document.createElement("td");

          $(tr).append(tcell);

          if( (settings.parents != undefined && settings.parents.length > 0 && !settings.childs_checkbox && settings.parents.includes(row + 1) || row == 0) || settings.childs_checkbox){

            let chx_div = document.createElement("div");
            $(chx_div).attr('id', $(table).attr('id') + '_' + row + '_chx');
            $(tcell).append(chx_div);

            let chx_conf = {
              type: 'checkbox',
              tooltip: 'Выбрать/Снять выбор'
            };

            let chx = new Ds_checkbox(chx_conf, $(table).attr('id') + '_' + row + '_chx');
            setTimeout(function () {
              if($('input#'+$(table).attr('id') + '_' + row + '_chx').length == 0){
                chx.init();
              }
            } ,100);

          }
      }

      $.each(col_data, function (col, cell) {

        if( settings.visible_colums != undefined && !settings.visible_colums.includes(col + 1) && settings.visible_colums.length > 0)
          return;

        let tcell;

        switch (cell.type) {
          case 'head':
            tcell = document.createElement("th");
          break;
          case 'body':
            tcell = document.createElement("td");
          break;
          default:
            tcell = document.createElement("td");
            if(settings.body_color != undefined && settings.body_color != '');
              $(tcell).css('background-color', settings.body_color);
        }

        if(cell.type != "custom"){
          $(tcell).html(cell.text);

          if(cell.alert != undefined && cell.alert)
            $(tcell).attr("alert", true);

          if(cell.disabled != undefined && cell.disabled)
            $(tcell).attr("disabled", true);

          if(cell.alignment != undefined && cell.alignment != '')
            $(tcell).attr("al", cell.alignment);

          if(cell.width != undefined && cell.width != '')
            $(tcell).css("width", cell.width);

          if(cell.hb_v != undefined)
            $(tcell).attr("hb_v", cell.hb_v);

          if(cell.hb_h != undefined){
            $(tcell).attr("hb_h", cell.hb_h);
            $(tr).attr("hb_h", cell.hb_h);
          }
        }

        $(tr).append(tcell);

        if (cell.type == "custom" && cell.delegates.length != 0) {


          let del_divs = document.createElement("div");
          $(tcell).append(del_divs);



          if(cell.alignment !=  undefined && cell.alignment != '')
            $(del_divs).css('justify-content', cell.alignment);

          for (var del_index in cell.delegates) {
            let del_conf = cell.delegates[del_index];

            if(cell.alert)
              del_conf.alert = true;

            if(cell.disabled)
              del_conf.disabled = true;

            let del_div = document.createElement("div");
            $(del_div).attr('id', $(table).attr('id') + '_' + row + '_' + col + '_del_' + del_index);

            if(cell.indent != "In_2" || cell.indent == undefined)
              $(tcell).attr("intend", "In_1");
            else
              $(tcell).attr("intend", "In_2");

            $(del_divs).append(del_div);
            $(tcell).attr('type', "custom");

            let cell_del;

              switch (del_conf.type) {
                case 'button':
                cell_del = new Ds_button(del_conf, $(table).attr('id') + '_' + row + '_' + col + '_del_' + del_index);
                break;
                case 'pictogram':
                cell_del = new Ds_pictogram(del_conf, $(table).attr('id') + '_' + row + '_' + col + '_del_' + del_index);
                break;
                case 'table_view':
                cell_del = new Ds_table_view(del_conf, $(table).attr('id') + '_' + row + '_' + col + '_del_' + del_index);
                break;
                case 'loader':
                cell_del = new Ds_loader(del_conf, $(table).attr('id') + '_' + row + '_' + col + '_del_' + del_index);
                break;
                case 'custom_html':
                  $(del_div).html(del_conf.html);
                break;
              }
              if(del_conf.type != 'custom_html'){
                setTimeout(function () {
                  cell_del.init();
                  $('#'+cell_del.elem_id).attr('onclick', 'tableDelegateFunc(\"'+$(table).attr('id')+'\",'+row+','+$('#'+cell_del.elem_id).index()+');');
                } ,10);
              }
          }
        }

      });

      $(tbody).append(tr);

      if(settings.header_color != undefined && settings.header_color != '');
        $(tr).find('th').css('background-color', settings.header_color);

      if(settings.body_color != undefined && settings.body_color != '');
        $(tr).find('td').css('background-color', settings.body_color);

    });

    // заменяем обычные border на прописанные special_separators
    $.each(settings.special_separators, function (index, sep) {
      if(sep.sep == 'row')
        $(table).find('tr:nth-child('+ sep.index +')').attr('ss_h', sep.type);
      if(sep.sep == 'column')
        $(table).find('tr *:nth-child('+ sep.index +')').attr('ss_v', sep.type);
    });

    // фиксируем ячейки строк и устанавливаем сдвиг сверху ( 0...fix_rows )
    if(settings.fix_rows != undefined && settings.fix_rows > 0 && $(table).find('tr').length > settings.fix_rows){
      setTimeout(function () {
        for (var i = 0; i < settings.fix_rows; i++) {
          $(table).find('tr:nth-child('+ (i+1) +') > *').css({
            'position': 'sticky',
            'z-index' : '2',
            'top': (i != 0) ? $(table).find('tr:nth-child('+ i +')').height() + $(table).find('tr:nth-child('+ i +')').position().top : '0'
          });
        }
      }, 50);
    }

    // фиксируем ячейки столбцов и устанавливаем сдвиг слева ( 0...fix_cols )
    if(settings.fix_cols != undefined && settings.fix_cols > 0 && $(table).find('tr > *').length > settings.fix_cols){
      setTimeout(function () {
        for (var i = 0; i < settings.fix_cols; i++) {
          $(table).find('tr > *:nth-child('+ (i+1) +')').css({
            'position': 'sticky',
            'z-index' : '2',
            'left': (i != 0) ? $(table).find('tr > *:nth-child('+ i +')').outerWidth() + $(table).find('tr > *:nth-child('+ i +')').position().left : '0'
          });
        }
      }, 50);
    }

    // ставим перекрестия фиксированных строк/столбцов выше по z-index
    if(settings.fix_cols != undefined && settings.fix_cols > 0 && settings.fix_rows != undefined && settings.fix_rows > 0 && $(table).find('tr > *').length > settings.fix_rows && $(table).find('tr').length > settings.fix_rows){
      setTimeout(function () {
        for (var i = 0; i < settings.fix_cols; i++) {
          for (var j = 0; j < settings.fix_rows; j++) {
            $(table).find('tr:nth-child('+ (j+1) +') > *:nth-child('+ (i+1) +')').css({
              'z-index' : '3',
            });
          }
        }
      }, 50);
    }

    // режимы наведения + подсветка ячеек в фиксированных таблицах
    if(settings.hover_mode != undefined){
      switch (settings.hover_mode) {
        case 'none': break;
        case 'cell':
          $(table).find('tr').children().on('mouseover', function () {
            let row_index = $(this).parent().index() + 1;
            let col_index = $(this).index() + 1;
            $(table).find('tr:nth-child('+row_index+') *:nth-child('+col_index+')').addClass('hovered');
          });
          $(table).find('tr').children().on('mouseout', function () {
            let row_index = $(this).parent().index() + 1;
            let col_index = $(this).index() + 1;
            $(table).find('tr:nth-child('+row_index+') *:nth-child('+col_index+')').removeClass('hovered');
          });
        break;
        case 'row':
          $(table).find('tr').children().on('mouseover', function () {
            let row_index = $(this).parent().index() + 1;
            $(table).find('tr:nth-child('+row_index+')').children().addClass('hovered');
          });
          $(table).find('tr').children().on('mouseout', function () {
            let row_index = $(this).parent().index() + 1;
            $(table).find('tr:nth-child('+row_index+')').children().removeClass('hovered');
          });
        break;
        case 'column':
          $(table).find('tr').children().on('mouseover', function () {
            let col_index = $(this).index() + 1;
            $(table).find('tr *:nth-child('+col_index+')').addClass('hovered');
          });
          $(table).find('tr').children().on('mouseout', function () {
            let col_index = $(this).index() + 1;
            $(table).find('tr *:nth-child('+col_index+')').removeClass('hovered');
          });
        break;
        case 'cross':
          $(table).find('tr').children().on('mouseover', function () {
            let row_index = $(this).parent().index() + 1;
            let col_index = $(this).index() + 1;
            $(table).find('tr:nth-child('+row_index+')').children().addClass('hovered');
            $(table).find('tr *:nth-child('+col_index+')').addClass('hovered');
          });
          $(table).find('tr').children().on('mouseout', function () {
            let row_index = $(this).parent().index() + 1;
            let col_index = $(this).index() + 1;
            $(table).find('tr:nth-child('+row_index+')').children().removeClass('hovered');
            $(table).find('tr *:nth-child('+col_index+')').removeClass('hovered');
          });
        break;
        default:
        $(table).find('tr').children().on('mouseover', function () {
          let row_index = $(this).parent().index() + 1;
          $(table).find('tr:nth-child('+row_index+')').children().addClass('hovered');
        });
        $(table).find('tr').children().on('mouseout', function () {
          let row_index = $(this).parent().index() + 1;
          $(table).find('tr:nth-child('+row_index+')').children().removeClass('hovered');
        });
      }
    }
    else {
      $(table).find('tr').children().on('mouseover', function () {
        let row_index = $(this).parent().index() + 1;
        $(table).find('tr:nth-child('+row_index+')').children().addClass('hovered');
      });
      $(table).find('tr').children().on('mouseout', function () {
        let row_index = $(this).parent().index() + 1;
        $(table).find('tr:nth-child('+row_index+')').children().removeClass('hovered');
      });
    }

    if(settings.hover_mode != undefined && settings.hover_mode != 'none' && settings.active_mode != undefined && settings.active_mode){
      $(table).on('click', function () {
        $(table).find('tr > *[active]').attr('active', null);
        $(table).find('tr > *.hovered').attr('active', true);
      });
    }

    if(settings.checkbox){
      setTimeout(function () {
        $(table).find('tr:nth-child(1) th .ds-checkbox input').on('click', function () {
          $(table).find('tr:not(:nth-child(1)) .ds-checkbox:nth-child(1) input').prop("checked", this.checked);
        });
      }, 100);
    }

    if(settings.parents != undefined && settings.parents.length > 0){
      setTimeout(function () {
        $('tr[has_childs]:last-child').find('td:first-child .ds-button').hide();
        $('tr[has_childs]').next('tr[has_childs]').prev('tr[has_childs]').find('td:first-child .ds-button').hide();

        if($(this).index() != 0){
          $(table).find('tr:not(:nth-child(1)):not([has_childs])').css('background-color', settings.childs_bg).hide();
        }
        $(table).find('tr[has_childs] td:nth-child(1) .ds-button:nth-child(1)').on('click', function () {
          $(this).closest('tr[has_childs]').find('td:nth-child(1) .ds-button:nth-child(1)').toggleClass('rotate90');
          $(this).closest('tr[has_childs]').nextUntil('tr[has_childs]').toggle();
        });
      }, 50);
    }


  }

  reinit(){
    $('#'+this.elem_id).parent().html('<div id="'+this.elem_id+'"></div>');
    $("#" + this.elem_id).unwrap();
    this.init();
  }

  changeSettings(new_settings, reinit = true){

    for (var sett in new_settings) {
      this.settings[sett] = new_settings[sett];
    }

    if(reinit)
      this.reinit();
  }

}
