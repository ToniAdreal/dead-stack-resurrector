/* Fictional legacy sample, written new for this project in October 2026.
 * A small jQuery FAQ accordion plugin: the resurrection input for M2/M3.
 * Legacy markers, kept deliberately: global $, direct DOM manipulation,
 * string-built markup, no modules, no types, no tests. */
(function ($) {
  $.fn.faqAccordion = function (options) {
    var settings = $.extend({ openFirst: false }, options);
    return this.each(function () {
      var $root = $(this);
      $root.find('.faq-item').each(function (index) {
        var $item = $(this);
        var $answer = $item.find('.faq-answer');
        if (!settings.openFirst || index !== 0) {
          $answer.hide();
        }
        $item.find('.faq-question').on('click', function () {
          $root.find('.faq-answer').not($answer).hide();
          $answer.toggle();
        });
      });
    });
  };
})(jQuery);
