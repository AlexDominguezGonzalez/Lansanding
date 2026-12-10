// Unión de clases mínima para los componentes de cliente de la landing.
// Evita meter en el bundle del navegador la librería `cn` (fusión de Tailwind),
// que aquí no hace falta porque no hay clases en conflicto.
export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
