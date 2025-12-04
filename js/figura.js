function Figura() {
    //atributos
    this.indice = Math.floor(Math.random() * 5) + 1;

    //metodos
    this.getImagen = function(){

        switch (this.indice) {
          case 1:
            return "imagenes/bar.jpg";
          case 2:
            return "imagenes/campana.jpg";
          case 3:
            return "imagenes/cereza.jpg";
          case 4:
            return "imagenes/limon.jpg";
          case 5:
            return "imagenes/siete.jpg";
        }
    }


}