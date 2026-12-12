import { useEffect, useState } from "react";

export default function useLocalStorage(clave, valorInicial) {
  const [valor, setValor] = useState(() => {
    try {
      const guardado = localStorage.getItem(clave);
      if (guardado !== null) return JSON.parse(guardado);
    } catch {
      localStorage.removeItem(clave);
    }
    return typeof valorInicial === "function" ? valorInicial() : valorInicial;
  });

  useEffect(() => {
    localStorage.setItem(clave, JSON.stringify(valor));
  }, [clave, valor]);

  return [valor, setValor];
}
