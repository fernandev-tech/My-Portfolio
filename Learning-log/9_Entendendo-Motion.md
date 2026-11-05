# Entendendo O Básico SObre o Motion

**Data: 31-10-2026**
PEquenas anotações sobre a bibloteca Motion. 

Fundamentos que vamos aprender

```
Conceito	Para que serve
motion	Criar elementos animáveis, como motion.div.

initial	Definir o estado inicial. Define como o elemento começa.

animate	Definir o estado final. Define como queremos que termine.

transition	Controlar a duração e a forma da animação. Define como acontece a passagem entre os estados.
- duration: quanto tempo a animação demora.
- delay: quanto tempo espera antes de começar.

whileInView	Animar quando o elemento entra no ecrã.

viewport	Controlar quando a animação é ativada.

whileHover	Animar ao passar o rato.

whileTap	Animar durante o clique ou toque.

AnimatePresence	Animar a entrada e saída de elementos. Permite animar a saída de elementos quando deixam de existir no DOM.

useScroll	Criar animações relacionadas com o scroll.

exit: define como o elemento desaparece.

scale: controla o crescimento ou redução.

opacity: controla a transparência.
```

Aplicações no nosso portfólio

1. Fazer as secções aparecerem suavemente durante o scroll.
2. Animar os cards dos projetos.
3. Melhorar as interações dos botões.
4. Animar a abertura e o fecho do modal.
5. Experimentar efeitos ligados ao scroll.

# Compreender o AnimatePresence

Até agora, utilizámos motion para animar elementos que aparecem na página.

Mas existe um pequeno problema quando trabalhamos com elementos condicionais.

Imagina esta lógica no teu Projects.tsx:

```ts
{selectedProject && (
    <div>
        {/* Conteúdo do modal */}
    </div>
)}
```

Quando selectedProject passa a ser null, o React deixa de renderizar o modal.

Ou seja, o elemento é retirado imediatamente do DOM. Não existe tempo para executar uma animação de saída.

É aqui que entra o AnimatePresence.

Ele permite que o Motion detete quando um elemento está prestes a ser removido e lhe dê tempo para executar a animação definida em exit.

## Diferença ente AnimatePresence e Exit

-`exit`: descreve o estado visual para o qual o elemento deve transitar quando está a sair.

- `AnimatePresence`: permite que o Motion detete a remoção do elemento e mantenha-o temporariamente presente para executar essa transição.

Uma distinção importante: AnimatePresence não define, por si só, a animação de entrada. A entrada é definida através de initial e animate. Ele também gere a saída.