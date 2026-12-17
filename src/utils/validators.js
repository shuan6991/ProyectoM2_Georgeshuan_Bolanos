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
        return 'El nombre es requerido'
    }

    if (typeof name != "string") {
        return "El nombre debe de ser un texto"
    }

    if (name.trim().length == 0) {
        return 'El nombre no puede estar vacio'
    }


    return null
}

export function validarAuthorID(author_id) {
    if (!author_id) {
        return 'El id del autor es requerido'
    }

    if (typeof author_id != "number" || isNaN(author_id)) {
        return "El id del autor debe de ser un numero"
    }

    return null
}

export function validarPostID(id) {
    if (!id) {
        return 'El id del post es requerido'
    }

    if (typeof id != "number" || isNaN(id)) {
        return "El id del post debe de ser un numero"
    }

    return null
}


export const validarContent = (content) => {
    if (!content) {
        return 'El contenido es requerido'
    }

    if (typeof content != "string") {
        return "El contenido debe de ser un texto"
    }

    if (content.trim().length == 0) {
        return 'El contenido no puede estar vacio'
    }

    return null
}

export const validarPublished = (published) => {
    if (typeof published != "boolean") {
        return "El campo publicado debe de ser un booleano"
    }

    return null
}

export function validarTitle(title) {
    if (!title) {
        return 'El titulo es requerido'
    }

    if (typeof title != "string") {
        return "El titulo debe de ser un texto"
    }

    if (title.trim().length == 0) {
        return 'El el titulo no puede estar vacio'
    }


    return null
}