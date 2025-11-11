export class MainClass {
  constructor(settings, elem_id) {

    this.elem_id = elem_id;

    this.start_settings = {...settings};
    this.settings = settings;

  }

  ds_pseudo_icon(parent, i_class, i_data) {
    let icon = document.createElement("i");
    $(icon).addClass(i_class);
    $(icon).css("-webkit-mask-image", "url("+window.location.origin+"/assets/icons/" + i_data + ".svg)");
    $(parent).append(icon);
  }

  ds_pseudo_span(parent, classes, text) {
    let span = document.createElement("span");
    $(span).addClass(classes);
    $(span).html(text);
    $(parent).append(span);
  }

  show_tooltip(e) {
    let target = e.target;
    if($(target).attr('class') && !$(target).attr('class').includes('ds') && $(target).attr('tooltip') == undefined)
      target = $(target).closest('*[tooltip]');

    if($('.ds-tooltip:visible').length > 0)
      return;

    // if($(target).attr('tooltip') == undefined)
    //   target = $(target).closest('*[tooltip]');

    $('.ds-tooltip').children().html($(target).attr('tooltip'));
    $('.ds-tooltip').addClass('tooltip__active');
    if(($(target).offset().top - $('.ds-tooltip').outerHeight() - 5) > 0)
      $('.ds-tooltip').css('top', $(target).offset().top - $('.ds-tooltip').outerHeight() - 5);
    else
      $('.ds-tooltip').css('top', $(target).offset().top + $(target).outerHeight() + 5);
    if(e.pageX + $('.ds-tooltip').outerWidth() < $(document).width())
      $('.ds-tooltip').css('left', e.pageX );
    else
      $('.ds-tooltip').css('left', e.pageX - $('.ds-tooltip').outerWidth());
  }

  hide_tooltip(e) {
    if(!$(e.relatedTarget).hasClass('ds-tooltip'))
      $('.ds-tooltip').removeClass('tooltip__active');
  }
}
