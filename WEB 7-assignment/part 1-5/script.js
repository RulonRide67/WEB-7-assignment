$(document).ready(function() {
    console.log("jQuery ready");

    // TASK 1
    $("#testId").text("Changed by ID");
    $(".testClass").html("<strong>Bold class text</strong>");
    $("span").css("color", "red");

    // TASK 2
    $("#hideBtn").click(function() {
        $("#hideShowText").hide();
    });
    $("#showBtn").click(function() {
        $("#hideShowText").show();
    });
    $("#toggleBtn").click(function() {
        $("#hideShowText").toggle();
    });

    // TASK 3
    $("#fadeInBtn").click(function() {
        $("#fadeImage").fadeIn();
    });
    $("#fadeOutBtn").click(function() {
        $("#fadeImage").fadeOut();
    });

    // TASK 4
    $("#slideBtn").click(function() {
        $("#slidePanel").slideToggle();
    });

    // TASK 5
    let itemCount = 1;
    $("#addBtn").click(function() {
        itemCount++;
        $("#itemList").append("<li>New item " + itemCount + "</li>");
    });
    $("#removeBtn").click(function() {
        $("#itemList li:last").remove();
    });

    // TASK 6
    $("#changeImgBtn").click(function() {
        $("#changeableImg").attr("src", "https://picsum.photos/102");
    });

    // TASK 7
    $("#nameInput").on("input", function() {
        $("#liveText").text($(this).val());
    });

    // TASK 8
    $("#animateBtn1").click(function() {
        $("#animBox").animate({
            left: '200px',
            width: '100px'
        }, 1000);
    });

    // TASK 9  
    $("#animateBtn2").click(function() {
        $("#animBox")
            .animate({left: '200px'}, 500)
            .animate({top: '100px'}, 500)
            .animate({width: '25px', height: '25px'}, 500);
    });

    // TASK 10
    $("#animateBtn3").click(function() {
        $("#animBox").animate({
            left: '150px',
            top: '50px', 
            width: '75px',
            height: '75px',
            opacity: 0.5
        }, 1000);
    });

    // RESET
    $("#resetBtn").click(function() {
        $("#animBox").stop().css({
            left: '0',
            top: '0', 
            width: '50px',
            height: '50px',
            opacity: 1
        });
    });



    // TASK 11 - Image Gallery
$(".galleryThumb").click(function() {
    var bigSrc = $(this).data("big");
    $("#galleryMain").fadeOut(200, function() {
        $(this).attr("src", bigSrc).fadeIn(200);
    });
});

$("#galleryFadeBtn").click(function() {
    $("#galleryMain").fadeToggle();
});

$("#galleryEnlargeBtn").click(function() {
    if ($("#galleryMain").width() === 300) {
        $("#galleryMain").animate({
            width: '400px',
            height: '300px'
        });
    } else {
        $("#galleryMain").animate({
            width: '300px',
            height: '200px'
        });
    }
});
});