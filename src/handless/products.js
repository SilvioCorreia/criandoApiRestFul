const getAll = (request, h) => {
        return "Aqui estamos testando o verbo GET!";
      };

const save = () => {
    return {
    "ID_Cliente": "191817",
    "Nome Cliente": "SD Terraplanagem",
    "Endereço": "Rua Tulipa Dourada, 33",
    "Bairro": "Tipinamba",
    "Cidade": "Osasco",
    "CEP": "06462350",
    "UF": "SP",
    "Celular": "119999-9999",
    "Máquina": "PC",
    "Modelo": "150"
  };
}

module.exports = {
    getAll,
    save
};