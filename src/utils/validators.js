export function validaEmail(email) {

    if (!email) {
        return "El email es requerido"
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

    if (!emailRegex.test(email)) {
        return 'El formato del email es invalido'
    }
    return null;
}


export function validarNombre(name) {
    if (!name) {
        return 'El nombre es requrido'
    }

    if (typeof name != "String") {
        return "El nombre debe de ser un texto"
    }

    if (name.trim().length == 0) {
        return 'El nombre no puede estar vacio'
    }


    return null
}

export function validarAuthorID(author_id) {
    if (!author_id) {
        return 'El nombre es requrido'
    }

    if (typeof author_id != "Number") {
        return "El nombre debe de ser un texto"
    }

    if (author_id.trim().length == 0) {
        return 'El nombre no puede estar vacio'
    }


    return null
}


export function validarTitle(title) {
    if (!title) {
        return 'El nombre es requrido'
    }

    if (typeof title != "String") {
        return "El nombre debe de ser un texto"
    }

    if (title.trim().length == 0) {
        return 'El nombre no puede estar vacio'
    }


    return null
}