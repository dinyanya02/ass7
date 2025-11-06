$(function() {
    console.log("jQuery is ready!");
    $('p').text('this text has been changed by selecting the tag (p)');
    $('.highlight').text('this text has been changed by class selection (.highlight)');
    $('#container').html('new content');
    $('#box').css({
        'background-color': 'blue',
        'width': '150px',
        'height': '100px',
    });
    $("#btnHide").click(function(){
        $("#textToToggle").hide();
    });
    $("#btnShow").click(function(){
        $("#textToToggle").show();
    });
    $("#btnToggle").click(function(){
        $("#textToToggle").toggle();
    });
    $("#btnFadeOut").click(function(){
        $("#imageToFade").fadeOut(500);
    });
    $("#btnFadeIn").click(function(){
        $("#imageToFade").fadeIn("slow");
    });
    $("#btnFadeToggle").click(function(){
        $("#imageToFade").fadeToggle();
    });
    $("#flipPanel").click(function(){
        $("#collapsiblePanel").slideToggle("fast");
    });
});

$(function() {
    $("#btnAdd").click(function(){
        $("#myList").append("<li>new element (append)</li>");
    });

    $("#btnPrepend").click(function(){
        $("#myList").prepend("<li>new element (prepend)</li>");
    });

    $("#btnRemove").click(function(){
        $("#myList li:last-child").remove();
    });

    $("#btnChangeImage").click(function(){
        $("#imageToChange").attr("src", "https://tse1.explicit.bing.net/th/id/OIP.ZbiPRjbFBE0RA9_1TKr4uAHaFe?rs=1&pid=ImgDetMain&o=7&rm=3");
    });

    $("#btnChangeLink").click(function(){
        $("#linkToChange")
            .attr("href", "https://www.google.com")
            .text("go to google");
    });

    $("#inputName, #inputEmail").on("keyup", function(){
        let name = $("#inputName").val();
        let email = $("#inputEmail").val();
        
        $("#liveOutput").text("live data: " + name + " | " + email);
    });

});

$(function() {
    $("#btnAnimateBasic").click(function(){
        $("#animateBox").animate({
            width: "150px",
            height: "150px",
            left: "100px",
            top: "50px"
        }, 1000);
    });
    $("#btnAnimateSeq").click(function(){
        let box = $("#animateBox");

        box.animate({left: "250px"}, "slow")
           .animate({top: "150px"}, "slow")
           .animate({width: "50px", height: "50px"}, "fast") 
           .animate({
                left: "10px", 
                top: "10px", 
                width: "80px", 
                height: "80px"
            }, 1000);
    });

    $("#btnAnimateCombined").click(function(){
        $("#animateBox").animate({
            width: "200px",
            height: "50px",
            left: "150px",
            top: "100px",
            opacity: 0.5 
        }, "slow");
    });

    $("#btnAnimateReset").click(function(){
        $("#animateBox").stop().css({
            width: "80px",
            height: "80px",
            left: "10px",
            top: "10px",
            opacity: 1.0
        });
    });
});