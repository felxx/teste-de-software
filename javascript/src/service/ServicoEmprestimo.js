const constants = require("../util/constants");

class ServicoEmprestimo{
    static autorizarEmprestimo(usuario, livro){
        return this.validarUsuario(usuario);
    }
    
    static validarUsuario(usuario){
        if(!usuario.ativo) return false;
        if(usuario.emprestimosAtivos >= constants.USUARIO_LIMITE_EMPRESTIMO) return false;
        if(usuario.multaPendente >= constants.USUARIO_LIMITE_MULTA) return false;
        return true;
    }
}

module.exports = ServicoEmprestimo;