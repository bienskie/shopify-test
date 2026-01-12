(function ($, w, d, h, b) {

    var app = {

        initCounterNUmber: function () {
            var boxNumber = localStorage.getItem('on_load_counter');

            if (boxNumber === null) {
                boxNumber = 0;
            }
            boxNumber++;
            localStorage.setItem("on_load_counter", boxNumber);
            jQuery('.main-box-number-counter span').text(boxNumber);
        },
        initForm: function () {
            
            

            $('#submit-btn').click(function(e){
                e.preventDefault();

                var password1 = jQuery('#pass-1').val();
                var password2 = jQuery('#pass-1').val();
                var email = jQuery('#email').val();

                // If password not entered
                if (password1 == '') {
                    alert("Please enter Password");
                }

                if (password2 == '') {
                    alert("Please enter Confrim Password");
                }

                if (password1 == password2) {
                    alert("\nPassword match: Please try again...");
                } else {
                    alert("\nPassword did not match: Please try again...");
                }

                const regex =/^([a-zA-Z0-9_\.\-\+])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
                if (!regex.test(email)) {
                    alert("\nIncorrect Email Format");
                }
                else {
                    alert("\ncorrect Email Format");
                }
            });

        },

    }


    jQuery(document).ready(function () {

        /* Initialize navigation */
        app.initCounterNUmber();
        app.initForm();

    });

    jQuery(window).on('load', function () {


    })


})(jQuery, window, document, 'html', 'body');