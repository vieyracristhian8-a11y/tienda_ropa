$(document).ready(function () {
  let teclas = 0;

  $(".kpi-card").hide().fadeIn(400);

  $(".kpi-card").hover(
    function () {
      $(this).addClass("activa");
      $("#mensaje").text("Sobre: " + $(this).find("span").text());
    },
    function () {
      $(this).removeClass("activa");
      $("#mensaje").text("Pasa el cursor o haz clic en un elemento.");
    }
  );

  $(".item, .kpi-card").hover(
    function () { $(this).addClass("resaltada"); },
    function () { $(this).removeClass("resaltada"); }
  );

  $(".kpi-card, .item").on("click", function () {
    $("#texto-detalle").text($(this).data("info"));
    $("#detalle").fadeIn(200);
  });

  $("#cerrar").on("click", function () {
    $("#detalle").fadeOut(200);
  });

  $(".btn-vista").on("click", function () {
    $(".btn-vista").removeClass("active");
    $(this).addClass("active");
    const cat = $(this).data("vista");
    if (cat === "todas") {
      $(".bloque").fadeIn(200);
    } else {
      $(".bloque").hide();
      $('.bloque[data-cat="' + cat + '"]').fadeIn(200);
    }
  });

  $(".btn-toggle").on("click", function () {
    $($(this).data("target")).slideToggle(250);
  });

  $("#buscador").on("keydown", function (e) {
    teclas++;
    $("#teclas").text("Teclas: " + teclas);
    if (e.key === "Escape") $(this).val("");
  });

  $("#buscador").on("keyup", function () {
    const q = $(this).val().toLowerCase().trim();
    $(".item").each(function () {
      $(this).toggle($(this).text().toLowerCase().includes(q));
    });
  });
});