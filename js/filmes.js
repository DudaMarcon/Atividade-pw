const API_KEY = "e7571e0c";

$(document).ready(function() {

    $("#btnBuscar").click(function() {
        const titulo = $("#titulo").val().trim();

        if (titulo === "") {
            alert("Por favor, digite o nome de um filme!");
            return;
        }

        $("#loading").show();
        $("#resultados").empty();
        $("#detalhes").hide();

        $.ajax({
            url: `https://www.omdbapi.com/?s=${encodeURIComponent(titulo)}&language=en&apikey=${API_KEY}`,
            method: "GET",
            dataType: "json",
            success: function(data) {
                $("#loading").hide();

                if (data.Response === "True") {
                    let html = "";
                    data.Search.forEach(function(filme) {
                        html += `
                            <div class="list-group-item list-group-item-action result-item" data-imdbid="${filme.imdbID}">
                                <div class="d-flex">
                                    <img src="${filme.Poster !== "N/A" ? filme.Poster : "https://via.placeholder.com/50x70?text=No+Poster"}" 
                                         width="50" class="mr-3">
                                    <div>
                                        <h6 class="mb-1">${filme.Title}</h6>
                                        <small class="text-muted">${filme.Year} • ${filme.Type}</small>
                                    </div>
                                </div>
                            </div>`;
                    });
                    $("#resultados").html(html);
                } else {
                    $("#resultados").html(`<div class="alert alert-warning">Nenhum filme encontrado. Tente em inglês.</div>`);
                }
            },
            error: function() {
                $("#loading").hide();
                alert("Erro ao buscar filmes. Verifique sua conexão.");
            }
        });
    });

    // Mostrar detalhes ao clicar em um filme
    $(document).on("click", ".result-item", function() {
        const imdbID = $(this).data("imdbid");

        $("#loading").show();
        $("#detalhes").hide();

        $.ajax({
            url: `https://www.omdbapi.com/?i=${imdbID}&plot=full&language=en&apikey=${API_KEY}`,
            method: "GET",
            dataType: "json",
            success: function(filme) {
                $("#loading").hide();

                if (filme.Response === "True") {
                    $("#poster").attr("src", filme.Poster !== "N/A" ? filme.Poster : "https://via.placeholder.com/300x420?text=No+Poster");
                    $("#tituloFilme").text(filme.Title);
                    $("#ano").text(filme.Year);
                    $("#genero").text(filme.Genre);
                    $("#diretor").text(filme.Director);
                    $("#atores").text(filme.Actors);
                    $("#enredo").text(filme.Plot);
                    $("#rating").text(filme.imdbRating + "/10");

                    $("#detalhes").fadeIn(300);
                }
            }
        });
    });

    $("#titulo").keypress(function(e) {
        if (e.which === 13) {
            $("#btnBuscar").click();
        }
    });

});