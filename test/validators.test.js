import { describe, test, expect } from "vitest";
import { validaEmail, validarAuthorID, validarNombre, validarTitle } from "../src/utils/validators.js";


describe("ValidarEmail", ()=> {
    test("aceptar email valido", ()=>{
        expect(validaEmail("georgeshuan@correo.com")).toBe(null)
    })

    test("rechazar email sin @", ()=>{
        expect(validaEmail("georgeshuancorreo.com")).toContain('invalido')
    })

    test("rechazar email sin dominio", ()=>{
        expect(validaEmail('georgeshuan@.com')).toContain('invalido')
    })

    test("rechazar email sin .com", ()=> {
        expect(validaEmail('georgeshuan@correo')).toContain('invalido')
    })
})

describe("validar nombre", ()=>{

    test("nombre valido", ()=> {
        expect(validarNombre('Georgeshuan')).toBe(null)
    })

    test("rechazar nombre vacio", ()=> {
        expect(validarNombre('')).toContain('requerido')
    })

    test("rechazar un nombre que no sea texto", ()=> {
        expect(validarNombre(1234)).toContain('texto')
    })

   
})

describe("validar author id", ()=>{

    test("id del autor valido", ()=> {
        expect(validarAuthorID(1)).toBe(null)
    })

    test("rechazar id vacio", ()=> {
        expect(validarAuthorID('')).toContain('requerido')
    })
    
    test('rechazar id si es texto', ()=> {
        expect(validarAuthorID('es un texto')).toContain('numero')
    })
  
})


describe("validar el titulo", ()=>{

    test("id del autor valido", ()=> {
        expect(validarTitle('Las noches frias')).toBe(null)
    })

    test("rechazar id vacio", ()=> {
        expect(validarTitle('')).toContain('requerido')
    })
    
    test('rechazar id si es texto', ()=> {
        expect(validarTitle(123)).toContain('texto')
    })
  
})