const Usuario = require("../../src/model/Usuario");
const Livro = require("../../src/model/Livro");
const ServicoEmprestimo = require("../../src/service/ServicoEmprestimo");


test('Testa usuário e livro válido', () => {
    // Arrange
    const usuario = new Usuario({id: 1, nome: "Igor", ativo: true, emprestimosAtivos: 1, multaPendente: 30.00});
    const livro = new Livro({ id: 1, titulo: "Dom Casmurro", disponivel: true })

    // Acting
    const saida = ServicoEmprestimo.autorizarEmprestimo(usuario, livro)

    // Assert
    expect(saida).toBe(true);
})