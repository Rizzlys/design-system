import { Ds_tooltip } from "./components/tooltip.js";
import { Ds_button } from "./components/button.js";
import { Ds_switch } from "./components/switch.js";
import { Ds_radio } from "./components/radio.js";
import { Ds_checkbox } from "./components/checkbox.js";
import { Ds_pictogram } from "./components/pictogram.js";
import { Ds_textfield } from "./components/textfield.js";
import { Ds_line_edit } from "./components/line_edit.js";
import { Ds_list_line } from "./components/list_line.js";
import { Ds_select_line } from "./components/select_line.js";
import { Ds_list_view } from "./components/list_view.js";
import { Ds_select } from "./components/select.js";
import { Ds_table_view } from "./components/table_view.js";
import { Ds_informer } from "./components/informer.js";
import { Ds_combobox } from "./components/combobox.js";
import { Ds_spinbox } from "./components/spinbox.js";
import { Ds_loader } from "./components/loader.js";
import { Ds_tree_view } from "./components/tree_view.js";
import { Ds_tree_line } from "./components/tree_line.js";
import { Ds_base_window } from "./components/base_window.js";
import { Ds_dropdown } from "./components/dropdown.js";

import PrepareStyles from "../assets/prepareStyles.js";
import InputMask from "../assets/jquery.inputmask.min.js";

import style_schema from "../assets/style_schema.json" assert { type: "json" };

export const Ajv = require('ajv');

export class DesignSystem {
  constructor(config, init = true, style_name) {

    console.log('DesignSystem version 0.0.20')

    if(style_name != '' && style_name != undefined)
      this.init_styles(style_name);
    else{
      console.log('If you already select a theme, it`s ok')
    }


    for (var id in config) {

      this.init_components(config[id], id, init);

    }

  }

  init_components(config, id, init = true){

      switch (config.type) {
        case 'tooltip':
          this[id] = new Ds_tooltip(config, id);
        break;
        case 'button':
          this[id] = new Ds_button(config, id);
        break;
        case 'switch':
          this[id] = new Ds_switch(config, id);
        break;
        case 'radio':
          this[id] = new Ds_radio(config, id);
        break;
        case 'checkbox':
          this[id] = new Ds_checkbox(config, id);
        break;
        case 'pictogram':
          this[id] = new Ds_pictogram(config, id);
        break;
        case 'textfield':
          this[id] = new Ds_textfield(config, id);
        break;
        case 'line_edit':
          this[id] = new Ds_line_edit(config, id);
        break;
        case 'list_line':
          this[id] = new Ds_list_line(config, id);
        break;
        case 'select_line':
          this[id] = new Ds_select_line(config, id);
        break;
        case 'list_view':
          this[id] = new Ds_list_view(config, id);
        break;
        case 'select':
          this[id] = new Ds_select(config, id);
        break;
        case 'table_view':
          this[id] = new Ds_table_view(config, id);
        break;
        case 'informer':
          this[id] = new Ds_informer(config, id);
        break;
        case 'combobox':
          this[id] = new Ds_combobox(config, id);
        break;
        case 'spinbox':
          this[id] = new Ds_spinbox(config, id);
        break;
        case 'loader':
          this[id] = new Ds_loader(config, id);
        break;
        case 'tree_view':
          this[id] = new Ds_tree_view(config, id);
        break;
        case 'tree_line':
          this[id] = new Ds_tree_line(config, id);
        break;
        case 'base_window':
          this[id] = new Ds_base_window(config, id);
        break;
        case 'dropdown':
          this[id] = new Ds_dropdown(config, id);
        break;

      }

      if(this[id] != undefined && init)
        this[id].init();
    }

    init_styles(style_name){

      let schema;
      let validate;
      let ajv = new Ajv();

      $.getJSON(window.location.origin+"/assets/"+style_name+".json", function(jd) {
        // validate = ajv.compile(style_schema);
        //
        // if(validate(jd)){
        //   console.log('Styles validation - OK');
          new PrepareStyles(jd);
        // }
        // else{
        //   console.log('Styles validation Failed');
        //   console.log(validate.errors);
          // $.getJSON(window.location.origin + '/assets/styles.json', function(jd) {
          //   new PrepareStyles(jd);
          // });
        // }
      });
    }

    initScrolls(parent){
      if(parent == undefined) parent = 'body';
      $.each($(parent).find('.ds-scroll-area'), function (key, item) {

        if($(item).parent().hasClass('ds-scroll-parent')){
          $(item).css({ 'width': '', 'height': '' });
          $(item).parent().find('.ds-scroll').remove();
          $(item).unwrap();
        }

        let item_width = $(item).width();
        let item_height = $(item).height();

        let sa_height = $(item).outerHeight();
        let sa_content_height = item.scrollHeight;
        let sa_width = $(item).outerWidth();
        let sa_content_width = item.scrollWidth;


        $(item).wrap('<div class="ds-scroll-parent"></div>');
        $(item).parent().css({ 'width': item_width, 'height': item_height, 'position': 'relative' });
        $(item).parent().attr('visibility-mode', $(item).attr('visibility-mode'));
        // $(item).css({ 'width': ($(item).width() - 10), 'height': ($(item).height() - 10) });

        if( item.scrollWidth > item_width && $(item).attr('scroll-positioning') == 'outside' ){
          $(item).css('height', item_height - 10 );
        }
        if( item.scrollHeight > item_height && $(item).attr('scroll-positioning') == 'outside' ){
          $(item).css('width', item_width - 10 );
        }

        let k =  sa_height / sa_content_height;
        if(k < 1 && k > 0){
          $(item).parent().append('<div class="ds-scroll" orientation="vertical"><div class="ds-scrollbar"></div></div>');
          let scroll = $(item).parent().find('.ds-scroll[orientation="vertical"]');
          scroll.css('height', sa_height);
          let scrollbar = $(scroll).find('.ds-scrollbar');
          scrollbar.css('height', k * sa_height );

            var cursor_scroll_func;
            var hor_scroll;

            scrollbar.on('mousedown', function(start_click_e) {
              let bar = $(this);
              let max_scroll = scroll.outerHeight() - bar.outerHeight();

              let start_pos = start_click_e.pageY;
              let start_top = bar.position().top;



              cursor_scroll_func = function(move_e) {

                let cur_pos = move_e.pageY;
                let kx = ( start_top + (cur_pos - start_pos) ) / max_scroll;

                if(kx > 0 && kx < 1)
                  $(item).scrollTop( kx * (sa_content_height - sa_height) );
                else if (kx > 1) {
                  $(item).scrollTop( (sa_content_height - sa_height) + 1 );
                }else if (kx < 0) {
                  $(item).scrollTop( 0 );
                }

                move_e.preventDefault();
              };

              $(document).bind('mousemove', cursor_scroll_func);

            })
            $(document).mouseup(function() {
                $(document).unbind('mousemove', cursor_scroll_func);
            });

            $(item).on('scroll', function() {
                let kx = $(this).scrollTop() / (sa_content_height - sa_height);

                let max_scroll = sa_content_height - scrollbar.outerHeight();

                // scroll.css('top', $(this).scrollTop());
                //
                // hor_scroll = scroll.parent().parent().find('.ds-scroll[orientation="horizontal"]');
                // if(hor_scroll != undefined) hor_scroll.css('bottom', 0 - $(this).scrollTop());

                if((max_scroll * kx) < max_scroll)
                  scrollbar.css('top', (max_scroll * kx) - $(this).scrollTop() );
                else
                  scrollbar.css('top', max_scroll - $(this).scrollTop() );

            });
        }

        k =  sa_width / sa_content_width;
        if(k < 1 && k > 0){
          $(item).parent().append('<div class="ds-scroll" orientation="horizontal"><div class="ds-scrollbar"></div></div>');
          let scroll = $(item).parent().find('.ds-scroll[orientation="horizontal"]');
          scroll.css('width', sa_width);
          let scrollbar = $(scroll).find('.ds-scrollbar');
          scrollbar.css('width', k * sa_width );

            var cursor_scroll_func;
            var vert_scroll;

            scrollbar.on('mousedown', function(start_click_e) {
              let bar = $(this);
              let max_scroll = scroll.outerWidth() - bar.outerWidth();

              let start_pos = start_click_e.pageX;
              let start_left = bar.position().left;



              cursor_scroll_func = function(move_e) {

                let cur_pos = move_e.pageX;
                let kx = ( start_left + (cur_pos - start_pos) ) / max_scroll;

                if(kx > 0 && kx < 1)
                  $(item).scrollLeft( kx * (sa_content_width - sa_width) );
                else if (kx > 1) {
                  $(item).scrollLeft( (sa_content_width - sa_width) + 1 );
                }else if (kx < 0) {
                  $(item).scrollLeft( 0 );
                }

                move_e.preventDefault();
              };

              $(document).bind('mousemove', cursor_scroll_func);

            })
            $(document).mouseup(function() {
                $(document).unbind('mousemove', cursor_scroll_func);
            });

            $(item).on('scroll', function() {
                let kx = $(this).scrollLeft() / (sa_content_width - sa_width);

                let max_scroll = sa_content_width - scrollbar.outerWidth();

                // scroll.css('left', $(this).scrollLeft());
                // vert_scroll = scroll.parent().parent().find('.ds-scroll[orientation="vertical"]');
                // if(vert_scroll != undefined) vert_scroll.css('right', 0 - $(this).scrollLeft());

                if((max_scroll * kx) < max_scroll)
                  scrollbar.css('left', (max_scroll * kx) - $(this).scrollLeft() );
                else
                  scrollbar.css('left', max_scroll - $(this).scrollLeft() );

            });
        }
      });
    }


    addComponents(config, init = true) {

      for (var id in config) {

        this.init_components(config[id], id, init);

      }

    }

    removeComponents(ids, removeAll = false){

      if(typeof ids == 'string')
        ids = [ ids ];

      for (var id in ids) {

        id = ids[id];

        if(this[id] == undefined){
          console.log('Component not found in config');
          return false;
        }

        if(this[id] != undefined && $('#'+this[id].elem_id) == undefined){
          console.log('Component not found in dom');
          return false;
        }

        if($('#'+this[id].elem_id).attr('class') != undefined && $('#'+this[id].elem_id).attr('class').includes('ds-'))
          $('#'+this[id].elem_id).wrap('<div id="'+this[id].elem_id+'"></div>').remove();
        else if($('#'+this[id].elem_id).parent().attr('class') != undefined && $('#'+this[id].elem_id).parent().attr('class').includes('ds-'))
          $('#'+this[id].elem_id).parent().wrap('<div id="'+this[id].elem_id+'"></div>').remove();
        else if($('#'+this[id].elem_id).parent().parent().attr('class').includes('ds-'))
          $('#'+this[id].elem_id).parent().parent().wrap('<div id="'+this[id].elem_id+'"></div>').remove();

        if(removeAll)
          delete this[id];

      }

    }

    hideComponents(ids){

      if(typeof ids == 'string')
        ids = [ ids ];

      for (var id in ids) {

        id = ids[id];

        if(this[id] == undefined){
          console.log('Component not found in config');
          return false;
        }

        if(this[id] != undefined && $('#'+this[id].elem_id) == undefined){
          console.log('Component not found in dom');
          return false;
        }

        if($('#'+this[id].elem_id).attr('class') != undefined && $('#'+this[id].elem_id).attr('class').includes('ds-'))
          $('#'+this[id].elem_id).hide();
        else if($('#'+this[id].elem_id).parent().attr('class') != undefined && $('#'+this[id].elem_id).parent().attr('class').includes('ds-'))
          $('#'+this[id].elem_id).parent().hide();
        else if($('#'+this[id].elem_id).parent().parent().attr('class').includes('ds-'))
          $('#'+this[id].elem_id).parent().parent().hide();

      }

    }

    showComponents(ids){

      if(typeof ids == 'string')
        ids = [ ids ];

        for (var id in ids) {

          id = ids[id];

          if(this[id] == undefined){
            console.log('Component not found in config');
            return false;
          }

          if(this[id] != undefined && $('#'+this[id].elem_id) == undefined){
            console.log('Component not found in dom');
            return false;
          }

          if($('#'+this[id].elem_id).attr('class') != undefined && $('#'+this[id].elem_id).attr('class').includes('ds-'))
            $('#'+this[id].elem_id).show();
          else if($('#'+this[id].elem_id).parent().attr('class') != undefined && $('#'+this[id].elem_id).parent().attr('class').includes('ds-'))
            $('#'+this[id].elem_id).parent().show();
          else if($('#'+this[id].elem_id).parent().parent().attr('class').includes('ds-'))
            $('#'+this[id].elem_id).parent().parent().show();

        }

    }

}
