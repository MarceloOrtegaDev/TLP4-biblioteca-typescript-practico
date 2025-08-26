import { Libro, Revista } from "./models/clasesHijas.js";
import { Usuario } from "./models/claseUsuario.js";

const tomSoyer = new Libro(300, 1, "Las aventuras de Tom Sawyer", "Mark Twain", "Ficción");
const deathNote = new Libro(200, 3, "Death Note", "Tsugumi Ohba", "Manga");
const natGeo = new Revista("2023-09", 2, "National Geographic", "Varios Autores");

const usuario = new Usuario([], "Ninguna", 1, "Marcelo Ortega");

// Probando prestar la de tomsoyer
usuario.prestar(tomSoyer);
usuario.mostrarPrestados();
usuario.mostrarUltimaPrestacion();

// Probando prestar la de natgeo
usuario.prestar(natGeo);
usuario.mostrarPrestados();
usuario.mostrarUltimaPrestacion();

// Probando prestar la de deathnote y mostrando las que presté
usuario.prestar(deathNote);
usuario.mostrarPrestados();
usuario.mostrarUltimaPrestacion();

// Probando mis validaciones
usuario.prestar(deathNote); 
usuario.prestar(natGeo);
usuario.prestar(tomSoyer);
usuario.mostrarPrestados();
usuario.mostrarUltimaPrestacion();
