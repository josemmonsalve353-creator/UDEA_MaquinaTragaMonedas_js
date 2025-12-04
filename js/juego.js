angular.module("JuegoTragaMonedas", [])
    .controller("ControladorJuegoTragaMonedas", function ($scope) {

    $scope.figuras = [];
    $scope.contador = 0;
    $scope.mensaje = "Gira la Maquina"
    
    if (!($scope.puntajeGanaste = 0)){
      $scope.puntajeGanaste = 0;
    }
    if(!($scope.puntajeCasi = 0)){
      $scope.puntajeCasi = 0;
    }
    if(!($scope.puntajePerdiste = 0)){
      $scope.puntajePerdiste = 0;
    }


    // Función para generar las 3 imágenes de la maquina
    $scope.girar = function() {
      for (i = 0; i <= 2; i++) {
        $scope.figuras[i] = new Figura();

        //Calcular resultado
        console.log($scope.figuras[i]);

      }

      let resultado = $scope.ValidarGiro();

        if (resultado === "tres") {
            $scope.mensaje = "¡Ganaste!";
            $scope.puntajeGanaste = $scope.puntajeGanaste + 1;
        } else if (resultado === "dos") {
            $scope.mensaje = "Casi!";
            $scope.puntajeCasi = $scope.puntajeCasi + 1;
        } else {
            $scope.mensaje = "Perdiste";
            $scope.puntajePerdiste = $scope.puntajePerdiste + 1
        }

    };

    
    //$scope.girar();


    $scope.ValidarGiro = function(){
       //obtenemos los indices
      let valores = $scope.figuras.map(f => f.indice);

      let contador = {};

      valores.forEach(valor => {
        contador[valor] = (contador[valor] || 0) + 1;
      });

      // Convertimos el conteo a solo cantidades
      let cantidades = Object.values(contador);

      if (cantidades.includes(3)) {
        console.log("¡Los 3 son iguales!");
        return "tres";
    }

    if (cantidades.includes(2)) {
        console.log("Hay 2 iguales");
        return "dos";
    }

    console.log("Todos son diferentes");
    return "diferentes";


    }


    $scope.ReiniciarContador = function(){

      $scope.puntajeGanaste = 0;
      $scope.puntajeCasi = 0;
      $scope.puntajePerdiste = 0;
      $scope.mensaje = "Gira la Maquina"
    }
});
