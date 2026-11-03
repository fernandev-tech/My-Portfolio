export const revealUp = (delay: number = 0) => ({
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.8, delay },
});

/*
initial	Elemento começa invisível e deslocado 30px para baixo.

whileInView	Fica visível e regressa à posição original quando entra no ecrã.

viewport	Configura a deteção e impede repetições.
    onde:
         once: true: anima apenas na primeira entrada.
         amount: 0.2: ativa quando aproximadamente 20% do elemento estiver visível.

transition	Controla a duração e o atraso.

Novidade:

delay: number = 0

Significa que o parâmetro delay é opcional. Se não fornecermos um valor, a animação começa sem atraso adicional.

*/