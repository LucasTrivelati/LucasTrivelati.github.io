if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .catch(error => console.error("Erro PWA:", error));
  });
}
        "use strict";

        const defaultFoods = [
            { id: "rice-white", name: "Arroz branco cozido", calories: 130, protein: 2.7, carbs: 28.2, fiber: .4, fat: .3, unit: "g" },
            { id: "rice-brown", name: "Arroz integral cozido", calories: 124, protein: 2.6, carbs: 25.8, fiber: 2.7, fat: 1, unit: "g" },
            { id: "beans", name: "Feijão carioca cozido", calories: 76, protein: 4.8, carbs: 13.6, fiber: 8.5, fat: .5, unit: "g" },
            { id: "black-beans", name: "Feijão preto cozido", calories: 77, protein: 4.5, carbs: 14, fiber: 8.4, fat: .5, unit: "g" },
            { id: "pasta", name: "Macarrão cozido", calories: 158, protein: 5.8, carbs: 30.9, fiber: 1.8, fat: .9, unit: "g" },
            { id: "potato", name: "Batata inglesa cozida", calories: 52, protein: 1.2, carbs: 11.9, fiber: 1.3, fat: .1, unit: "g" },
            { id: "sweet-potato", name: "Batata-doce cozida", calories: 77, protein: .6, carbs: 18.4, fiber: 2.2, fat: .1, unit: "g" },
            { id: "cassava", name: "Mandioca cozida", calories: 125, protein: .6, carbs: 30.1, fiber: 1.6, fat: .3, unit: "g" },
            { id: "bread", name: "Pão de forma", calories: 265, protein: 9, carbs: 49, fiber: 2.7, fat: 3.2, unit: "g" },
            { id: "french-bread", name: "Pão francês", calories: 280, protein: 7, carbs: 50.6, fiber: 2.3, fat: 3.1, unit: "g" },
            { id: "whole-wheat-bread", name: "Pão integral", calories: 247, protein: 13, carbs: 41, fiber: 7, fat: 4, unit: "g" },
            { id: "oats", name: "Aveia em flocos", calories: 389, protein: 16.9, carbs: 66.3, fiber: 10.6, fat: 6.9, unit: "g" },
            { id: "tapioca", name: "Tapioca preparada sem recheio", calories: 230, protein: .2, carbs: 57, fiber: .2, fat: .1, unit: "g" },
            { id: "couscous", name: "Cuscuz de milho cozido", calories: 113, protein: 2.2, carbs: 25.3, fiber: 2, fat: .7, unit: "g" },
            { id: "whole-milk", name: "Leite integral", calories: 61, protein: 3.2, carbs: 4.8, fiber: 0, fat: 3.3, unit: "ml" },
            { id: "skim-milk", name: "Leite desnatado", calories: 35, protein: 3.4, carbs: 5, fiber: 0, fat: .2, unit: "ml" },
            { id: "milk-powder", name: "Leite em pó integral", calories: 496, protein: 26, carbs: 38, fiber: 0, fat: 27, unit: "g" },
            { id: "yogurt", name: "Iogurte natural integral", calories: 61, protein: 3.5, carbs: 4.7, fiber: 0, fat: 3.3, unit: "g" },
            { id: "cheese", name: "Queijo muçarela", calories: 300, protein: 22, carbs: 3, fiber: 0, fat: 22, unit: "g" },
            { id: "chicken", name: "Filé de frango grelhado", calories: 159, protein: 32, carbs: 0, fiber: 0, fat: 3.2, unit: "g" },
            { id: "beef", name: "Carne bovina magra grelhada", calories: 217, protein: 30, carbs: 0, fiber: 0, fat: 10, unit: "g" },
            { id: "egg", name: "Ovo inteiro cozido", calories: 155, protein: 13, carbs: 1.1, fiber: 0, fat: 11, unit: "g" },
            { id: "fish", name: "Tilápia grelhada", calories: 128, protein: 26, carbs: 0, fiber: 0, fat: 2.7, unit: "g" },
            { id: "tuna", name: "Atum em água escorrido", calories: 116, protein: 26, carbs: 0, fiber: 0, fat: .8, unit: "g" },
            { id: "lentils", name: "Lentilha cozida", calories: 116, protein: 9, carbs: 20.1, fiber: 7.9, fat: .4, unit: "g" },
            { id: "chickpeas", name: "Grão-de-bico cozido", calories: 164, protein: 8.9, carbs: 27.4, fiber: 7.6, fat: 2.6, unit: "g" },
            { id: "banana", name: "Banana", calories: 89, protein: 1.1, carbs: 22.8, fiber: 2.6, fat: .3, unit: "g" },
            { id: "apple", name: "Maçã com casca", calories: 52, protein: .3, carbs: 13.8, fiber: 2.4, fat: .2, unit: "g" },
            { id: "orange", name: "Laranja", calories: 47, protein: .9, carbs: 11.8, fiber: 2.4, fat: .1, unit: "g" },
            { id: "papaya", name: "Mamão", calories: 43, protein: .5, carbs: 10.8, fiber: 1.7, fat: .3, unit: "g" },
            { id: "strawberry", name: "Morango", calories: 32, protein: .7, carbs: 7.7, fiber: 2, fat: .3, unit: "g" },
            { id: "avocado", name: "Abacate", calories: 160, protein: 2, carbs: 8.5, fiber: 6.7, fat: 14.7, unit: "g" },
            { id: "peanut", name: "Amendoim torrado", calories: 585, protein: 24, carbs: 21, fiber: 8, fat: 50, unit: "g" },
            { id: "lettuce", name: "Alface", calories: 15, protein: 1.4, carbs: 2.9, fiber: 1.3, fat: .2, unit: "g" },
            { id: "tomato", name: "Tomate", calories: 18, protein: .9, carbs: 3.9, fiber: 1.2, fat: .2, unit: "g" },
            { id: "broccoli", name: "Brócolis cozido", calories: 35, protein: 2.4, carbs: 7.2, fiber: 3.3, fat: .4, unit: "g" },
            { id: "carrot", name: "Cenoura cozida", calories: 35, protein: .8, carbs: 8.2, fiber: 3, fat: .2, unit: "g" },
            { id: "olive-oil", name: "Azeite de oliva", calories: 884, protein: 0, carbs: 0, fiber: 0, fat: 100, unit: "g" },
            { id: "butter", name: "Manteiga", calories: 717, protein: .9, carbs: .1, fiber: 0, fat: 81, unit: "g" },
            { id: "sugar", name: "Açúcar", calories: 400, protein: 0, carbs: 100, fiber: 0, fat: 0, unit: "g" },
            { id: "chocolate", name: "Chocolate ao leite", calories: 535, protein: 7.6, carbs: 59.4, fiber: 3.4, fat: 29.7, unit: "g" },
            { id: "popcorn", name: "Pipoca sem óleo", calories: 387, protein: 13, carbs: 78, fiber: 15, fat: 4.5, unit: "g" },
            { id: "pizza", name: "Pizza de muçarela", calories: 266, protein: 11, carbs: 33, fiber: 2, fat: 10, unit: "g" },
            { id: "soda", name: "Refrigerante comum", calories: 42, protein: 0, carbs: 10.6, fiber: 0, fat: 0, unit: "ml" },
            { id: "orange-juice", name: "Suco de laranja sem açúcar", calories: 45, protein: .7, carbs: 10.4, fiber: .2, fat: .2, unit: "ml" },
            { id: "whey", name: "Whey protein em pó (referência genérica)", calories: 400, protein: 80, carbs: 8, fiber: 0, fat: 6, unit: "g" },

            /* ===== 200 ALIMENTOS E BEBIDAS EXTRAS ===== */

            { id: "extra-001", name: "Arroz parboilizado cozido", calories: 123, protein: 2.6, carbs: 25.6, fiber: 1.6, fat: 0.4, unit: "g" },
            { id: "extra-002", name: "Arroz à grega", calories: 135, protein: 3, carbs: 25, fiber: 1.5, fat: 2.5, unit: "g" },
            { id: "extra-003", name: "Arroz carreteiro", calories: 160, protein: 7, carbs: 22, fiber: 1.2, fat: 5, unit: "g" },
            { id: "extra-004", name: "Risoto de queijo", calories: 170, protein: 5, carbs: 25, fiber: 0.8, fat: 5, unit: "g" },
            { id: "extra-005", name: "Risoto de frango", calories: 155, protein: 8, carbs: 22, fiber: 1, fat: 4, unit: "g" },
            { id: "extra-006", name: "Feijão branco cozido", calories: 139, protein: 9.7, carbs: 25.1, fiber: 6.3, fat: 0.4, unit: "g" },
            { id: "extra-007", name: "Feijão vermelho cozido", calories: 127, protein: 8.7, carbs: 22.8, fiber: 6.4, fat: 0.5, unit: "g" },
            { id: "extra-008", name: "Feijão-fradinho cozido", calories: 116, protein: 7.7, carbs: 20.8, fiber: 6.5, fat: 0.5, unit: "g" },
            { id: "extra-009", name: "Ervilha seca cozida", calories: 118, protein: 8.3, carbs: 21.1, fiber: 8.3, fat: 0.4, unit: "g" },
            { id: "extra-010", name: "Quinoa cozida", calories: 120, protein: 4.4, carbs: 21.3, fiber: 2.8, fat: 1.9, unit: "g" },
            { id: "extra-011", name: "Cevada cozida", calories: 123, protein: 2.3, carbs: 28.2, fiber: 3.8, fat: 0.4, unit: "g" },
            { id: "extra-012", name: "Trigo para quibe cozido", calories: 83, protein: 3.1, carbs: 18.6, fiber: 4.5, fat: 0.2, unit: "g" },
            { id: "extra-013", name: "Polenta cozida", calories: 70, protein: 1.7, carbs: 15.3, fiber: 1.2, fat: 0.3, unit: "g" },
            { id: "extra-014", name: "Purê de batata", calories: 88, protein: 1.9, carbs: 14.5, fiber: 1.3, fat: 2.5, unit: "g" },
            { id: "extra-015", name: "Batata-doce assada", calories: 90, protein: 2, carbs: 20.7, fiber: 3.3, fat: 0.2, unit: "g" },
            { id: "extra-016", name: "Batata inglesa assada", calories: 93, protein: 2.5, carbs: 21.2, fiber: 2.2, fat: 0.1, unit: "g" },
            { id: "extra-017", name: "Batata frita", calories: 312, protein: 3.4, carbs: 41, fiber: 3.8, fat: 15, unit: "g" },
            { id: "extra-018", name: "Mandioca frita", calories: 300, protein: 1.5, carbs: 45, fiber: 2, fat: 12, unit: "g" },
            { id: "extra-019", name: "Inhame cozido", calories: 97, protein: 1.5, carbs: 23.2, fiber: 3.9, fat: 0.2, unit: "g" },
            { id: "extra-020", name: "Cará cozido", calories: 78, protein: 1.5, carbs: 18.1, fiber: 2.5, fat: 0.1, unit: "g" },
            { id: "extra-021", name: "Mandioquinha cozida", calories: 80, protein: 0.9, carbs: 18.9, fiber: 1.8, fat: 0.2, unit: "g" },
            { id: "extra-022", name: "Abóbora cabotiá cozida", calories: 48, protein: 1.4, carbs: 10.8, fiber: 2.5, fat: 0.7, unit: "g" },
            { id: "extra-023", name: "Abóbora moranga cozida", calories: 20, protein: 0.7, carbs: 4.8, fiber: 1.7, fat: 0.1, unit: "g" },
            { id: "extra-024", name: "Milho verde cozido", calories: 98, protein: 3.3, carbs: 21, fiber: 2.4, fat: 1.2, unit: "g" },
            { id: "extra-025", name: "Ervilha fresca cozida", calories: 84, protein: 5.4, carbs: 15.6, fiber: 5.5, fat: 0.2, unit: "g" },
            { id: "extra-026", name: "Soja cozida", calories: 173, protein: 16.6, carbs: 9.9, fiber: 6, fat: 9, unit: "g" },
            { id: "extra-027", name: "Tofu firme", calories: 144, protein: 17.3, carbs: 2.8, fiber: 2.3, fat: 8.7, unit: "g" },
            { id: "extra-028", name: "Proteína de soja texturizada hidratada", calories: 120, protein: 15, carbs: 10, fiber: 5, fat: 2, unit: "g" },
            { id: "extra-029", name: "Macarrão integral cozido", calories: 149, protein: 5.5, carbs: 30.1, fiber: 3.9, fat: 1.1, unit: "g" },
            { id: "extra-030", name: "Macarrão instantâneo preparado", calories: 150, protein: 4.5, carbs: 19, fiber: 1.5, fat: 6.5, unit: "g" },
            { id: "extra-031", name: "Lasanha à bolonhesa", calories: 135, protein: 7.5, carbs: 14, fiber: 1.2, fat: 5.5, unit: "g" },
            { id: "extra-032", name: "Nhoque de batata cozido", calories: 145, protein: 3.5, carbs: 30, fiber: 2, fat: 1.2, unit: "g" },
            { id: "extra-033", name: "Panqueca simples", calories: 227, protein: 6.5, carbs: 28, fiber: 1, fat: 9, unit: "g" },
            { id: "extra-034", name: "Cuscuz paulista", calories: 150, protein: 5, carbs: 25, fiber: 2, fat: 3.5, unit: "g" },
            { id: "extra-035", name: "Farofa pronta", calories: 400, protein: 2, carbs: 80, fiber: 5, fat: 8, unit: "g" },
            { id: "extra-036", name: "Farinha de mandioca", calories: 365, protein: 1.6, carbs: 88, fiber: 6.5, fat: 0.3, unit: "g" },
            { id: "extra-037", name: "Farinha de milho", calories: 353, protein: 7.2, carbs: 78, fiber: 4.5, fat: 1.5, unit: "g" },
            { id: "extra-038", name: "Fubá", calories: 360, protein: 7.2, carbs: 79, fiber: 4.4, fat: 1.5, unit: "g" },
            { id: "extra-039", name: "Tapioca granulada seca", calories: 350, protein: 0.5, carbs: 86, fiber: 0.5, fat: 0.2, unit: "g" },
            { id: "extra-040", name: "Pão sírio", calories: 275, protein: 9.1, carbs: 55.7, fiber: 2.2, fat: 1.2, unit: "g" },
            { id: "extra-041", name: "Pão de centeio", calories: 259, protein: 8.5, carbs: 48, fiber: 5.8, fat: 3.3, unit: "g" },
            { id: "extra-042", name: "Pão de hambúrguer", calories: 279, protein: 9, carbs: 50, fiber: 2.2, fat: 4.2, unit: "g" },
            { id: "extra-043", name: "Pão de hot dog", calories: 280, protein: 8.5, carbs: 52, fiber: 2, fat: 4, unit: "g" },
            { id: "extra-044", name: "Pão de queijo", calories: 363, protein: 5.5, carbs: 34, fiber: 0.5, fat: 22, unit: "g" },
            { id: "extra-045", name: "Torrada integral", calories: 390, protein: 12, carbs: 68, fiber: 8, fat: 6, unit: "g" },
            { id: "extra-046", name: "Biscoito água e sal", calories: 430, protein: 10, carbs: 70, fiber: 3, fat: 12, unit: "g" },
            { id: "extra-047", name: "Biscoito cream cracker", calories: 432, protein: 9.5, carbs: 69, fiber: 3, fat: 13, unit: "g" },
            { id: "extra-048", name: "Biscoito de polvilho", calories: 430, protein: 1.5, carbs: 85, fiber: 1, fat: 10, unit: "g" },
            { id: "extra-049", name: "Bolacha maisena", calories: 435, protein: 8, carbs: 77, fiber: 2, fat: 12, unit: "g" },
            { id: "extra-050", name: "Granola tradicional", calories: 450, protein: 10, carbs: 64, fiber: 7, fat: 16, unit: "g" },
            { id: "extra-051", name: "Farelo de aveia", calories: 246, protein: 17.3, carbs: 66.2, fiber: 15.4, fat: 7, unit: "g" },
            { id: "extra-052", name: "Farinha de aveia", calories: 404, protein: 14.7, carbs: 65.7, fiber: 6.5, fat: 9.1, unit: "g" },
            { id: "extra-053", name: "Farinha de trigo", calories: 364, protein: 10.3, carbs: 76.3, fiber: 2.7, fat: 1, unit: "g" },
            { id: "extra-054", name: "Farinha de arroz", calories: 366, protein: 6, carbs: 80, fiber: 2.4, fat: 1.4, unit: "g" },
            { id: "extra-055", name: "Goma de tapioca hidratada", calories: 230, protein: 0.2, carbs: 57, fiber: 0.2, fat: 0.1, unit: "g" },
            { id: "extra-056", name: "Cereal matinal de milho", calories: 370, protein: 7, carbs: 84, fiber: 3, fat: 1, unit: "g" },
            { id: "extra-057", name: "Muesli", calories: 360, protein: 10, carbs: 64, fiber: 8, fat: 7, unit: "g" },
            { id: "extra-058", name: "Pipoca preparada sem óleo", calories: 375, protein: 12.9, carbs: 74, fiber: 14.5, fat: 4.5, unit: "g" },
            { id: "extra-059", name: "Tortilha de trigo", calories: 310, protein: 8, carbs: 52, fiber: 3, fat: 8, unit: "g" },
            { id: "extra-060", name: "Wrap integral", calories: 290, protein: 9, carbs: 48, fiber: 6, fat: 7, unit: "g" },
            { id: "extra-061", name: "Peito de frango cozido", calories: 165, protein: 31, carbs: 0, fiber: 0, fat: 3.6, unit: "g" },
            { id: "extra-062", name: "Coxa de frango assada sem pele", calories: 179, protein: 27, carbs: 0, fiber: 0, fat: 7.5, unit: "g" },
            { id: "extra-063", name: "Sobrecoxa assada sem pele", calories: 195, protein: 25, carbs: 0, fiber: 0, fat: 10, unit: "g" },
            { id: "extra-064", name: "Frango desfiado cozido", calories: 163, protein: 30, carbs: 0, fiber: 0, fat: 3.5, unit: "g" },
            { id: "extra-065", name: "Peito de peru assado", calories: 135, protein: 29, carbs: 0, fiber: 0, fat: 1.5, unit: "g" },
            { id: "extra-066", name: "Peru moído cozido", calories: 170, protein: 27, carbs: 0, fiber: 0, fat: 7, unit: "g" },
            { id: "extra-067", name: "Carne moída magra cozida", calories: 217, protein: 26, carbs: 0, fiber: 0, fat: 12, unit: "g" },
            { id: "extra-068", name: "Patinho grelhado", calories: 219, protein: 35, carbs: 0, fiber: 0, fat: 7.5, unit: "g" },
            { id: "extra-069", name: "Coxão mole grelhado", calories: 220, protein: 32, carbs: 0, fiber: 0, fat: 9, unit: "g" },
            { id: "extra-070", name: "Alcatra grelhada", calories: 239, protein: 31, carbs: 0, fiber: 0, fat: 12, unit: "g" },
            { id: "extra-071", name: "Contrafilé grelhado", calories: 278, protein: 31, carbs: 0, fiber: 0, fat: 17, unit: "g" },
            { id: "extra-072", name: "Filé-mignon grelhado", calories: 220, protein: 32, carbs: 0, fiber: 0, fat: 9, unit: "g" },
            { id: "extra-073", name: "Costela bovina assada", calories: 360, protein: 25, carbs: 0, fiber: 0, fat: 29, unit: "g" },
            { id: "extra-074", name: "Lombo suíno assado", calories: 196, protein: 29, carbs: 0, fiber: 0, fat: 8, unit: "g" },
            { id: "extra-075", name: "Pernil suíno assado", calories: 242, protein: 27, carbs: 0, fiber: 0, fat: 14, unit: "g" },
            { id: "extra-076", name: "Bisteca suína grelhada", calories: 231, protein: 28, carbs: 0, fiber: 0, fat: 13, unit: "g" },
            { id: "extra-077", name: "Bacon frito", calories: 541, protein: 37, carbs: 1.4, fiber: 0, fat: 42, unit: "g" },
            { id: "extra-078", name: "Presunto cozido", calories: 145, protein: 21, carbs: 1.5, fiber: 0, fat: 6, unit: "g" },
            { id: "extra-079", name: "Peito de peru fatiado", calories: 104, protein: 18, carbs: 3, fiber: 0, fat: 2, unit: "g" },
            { id: "extra-080", name: "Mortadela", calories: 300, protein: 12, carbs: 3, fiber: 0, fat: 27, unit: "g" },
            { id: "extra-081", name: "Linguiça calabresa", calories: 300, protein: 15, carbs: 2, fiber: 0, fat: 26, unit: "g" },
            { id: "extra-082", name: "Linguiça de frango", calories: 220, protein: 16, carbs: 2, fiber: 0, fat: 16, unit: "g" },
            { id: "extra-083", name: "Salsicha cozida", calories: 290, protein: 11, carbs: 3, fiber: 0, fat: 26, unit: "g" },
            { id: "extra-084", name: "Hambúrguer bovino grelhado", calories: 250, protein: 26, carbs: 0, fiber: 0, fat: 16, unit: "g" },
            { id: "extra-085", name: "Carne seca dessalgada cozida", calories: 250, protein: 35, carbs: 0, fiber: 0, fat: 11, unit: "g" },
            { id: "extra-086", name: "Bacalhau cozido", calories: 105, protein: 23, carbs: 0, fiber: 0, fat: 1, unit: "g" },
            { id: "extra-087", name: "Sardinha assada", calories: 208, protein: 25, carbs: 0, fiber: 0, fat: 11, unit: "g" },
            { id: "extra-088", name: "Sardinha enlatada em óleo", calories: 208, protein: 25, carbs: 0, fiber: 0, fat: 11, unit: "g" },
            { id: "extra-089", name: "Salmão grelhado", calories: 206, protein: 22, carbs: 0, fiber: 0, fat: 12, unit: "g" },
            { id: "extra-090", name: "Atum fresco grelhado", calories: 184, protein: 30, carbs: 0, fiber: 0, fat: 6, unit: "g" },
            { id: "extra-091", name: "Merluza cozida", calories: 90, protein: 19, carbs: 0, fiber: 0, fat: 1.5, unit: "g" },
            { id: "extra-092", name: "Camarão cozido", calories: 99, protein: 24, carbs: 0.2, fiber: 0, fat: 0.3, unit: "g" },
            { id: "extra-093", name: "Lula cozida", calories: 92, protein: 15.6, carbs: 3.1, fiber: 0, fat: 1.4, unit: "g" },
            { id: "extra-094", name: "Polvo cozido", calories: 164, protein: 30, carbs: 4.4, fiber: 0, fat: 2.1, unit: "g" },
            { id: "extra-095", name: "Ovo mexido sem óleo", calories: 149, protein: 10, carbs: 1.6, fiber: 0, fat: 11, unit: "g" },
            { id: "extra-096", name: "Clara de ovo cozida", calories: 52, protein: 11, fiber: 0, carbs: 0.7, fat: 0.2, unit: "g" },
            { id: "extra-097", name: "Omelete simples", calories: 154, protein: 10.6, carbs: 1.5, fiber: 0, fat: 11.5, unit: "g" },
            { id: "extra-098", name: "Queijo minas frescal", calories: 264, protein: 17.4, carbs: 3.2, fiber: 0, fat: 20.2, unit: "g" },
            { id: "extra-099", name: "Queijo cottage", calories: 98, protein: 11.1, carbs: 3.4, fiber: 0, fat: 4.3, unit: "g" },
            { id: "extra-100", name: "Queijo ricota", calories: 140, protein: 12, carbs: 3, fiber: 0, fat: 8, unit: "g" },
            { id: "extra-101", name: "Queijo parmesão", calories: 431, protein: 38, carbs: 4.1, fiber: 0, fat: 29, unit: "g" },
            { id: "extra-102", name: "Queijo prato", calories: 360, protein: 23, carbs: 2, fiber: 0, fat: 29, unit: "g" },
            { id: "extra-103", name: "Requeijão cremoso", calories: 257, protein: 9.6, carbs: 3.5, fiber: 0, fat: 23, unit: "g" },
            { id: "extra-104", name: "Cream cheese", calories: 342, protein: 6, carbs: 4.1, fiber: 0, fat: 34, unit: "g" },
            { id: "extra-105", name: "Iogurte natural desnatado", calories: 41, protein: 4.3, carbs: 5.8, fiber: 0, fat: 0.2, unit: "g" },
            { id: "extra-106", name: "Iogurte grego natural", calories: 97, protein: 9, carbs: 3.9, fiber: 0, fat: 5, unit: "g" },
            { id: "extra-107", name: "Iogurte proteico", calories: 65, protein: 10, carbs: 4, fiber: 0, fat: 0.5, unit: "g" },
            { id: "extra-108", name: "Leite semidesnatado", calories: 46, protein: 3.3, carbs: 4.8, fiber: 0, fat: 1.5, unit: "ml" },
            { id: "extra-109", name: "Leite sem lactose integral", calories: 61, protein: 3.2, carbs: 4.8, fiber: 0, fat: 3.3, unit: "ml" },
            { id: "extra-110", name: "Leite de cabra", calories: 69, protein: 3.6, carbs: 4.5, fiber: 0, fat: 4.1, unit: "ml" },
            { id: "extra-111", name: "Bebida de soja sem açúcar", calories: 33, protein: 3.3, carbs: 0.7, fiber: 0.6, fat: 1.8, unit: "ml" },
            { id: "extra-112", name: "Bebida de amêndoas sem açúcar", calories: 15, protein: 0.6, carbs: 0.3, fiber: 0.2, fat: 1.2, unit: "ml" },
            { id: "extra-113", name: "Leite de coco culinário", calories: 197, protein: 2, carbs: 2.8, fiber: 0, fat: 21, unit: "ml" },
            { id: "extra-114", name: "Creme de leite", calories: 200, protein: 2.5, carbs: 4, fiber: 0, fat: 20, unit: "g" },
            { id: "extra-115", name: "Leite condensado", calories: 321, protein: 7.9, carbs: 54.4, fiber: 0, fat: 8.7, unit: "g" },
            { id: "extra-116", name: "Iogurte de morango", calories: 95, protein: 3.5, carbs: 15, fiber: 0.2, fat: 2.5, unit: "g" },
            { id: "extra-117", name: "Coalhada natural", calories: 60, protein: 3.5, carbs: 4.5, fiber: 0, fat: 3, unit: "g" },
            { id: "extra-118", name: "Kefir natural", calories: 55, protein: 3.5, carbs: 4.5, fiber: 0, fat: 2.5, unit: "g" },
            { id: "extra-119", name: "Leite em pó desnatado", calories: 360, protein: 36, carbs: 52, fiber: 0, fat: 1, unit: "g" },
            { id: "extra-120", name: "Bebida láctea achocolatada", calories: 75, protein: 2.5, carbs: 12, fiber: 0.5, fat: 2, unit: "ml" },
            { id: "extra-121", name: "Banana-prata", calories: 98, protein: 1.3, carbs: 26, fiber: 2, fat: 0.1, unit: "g" },
            { id: "extra-122", name: "Banana-nanica", calories: 92, protein: 1.4, carbs: 23.8, fiber: 2, fat: 0.1, unit: "g" },
            { id: "extra-123", name: "Banana-da-terra cozida", calories: 116, protein: 1.5, carbs: 31, fiber: 2.3, fat: 0.2, unit: "g" },
            { id: "extra-124", name: "Pera", calories: 57, protein: 0.4, carbs: 15.2, fiber: 3.1, fat: 0.1, unit: "g" },
            { id: "extra-125", name: "Uva verde", calories: 69, protein: 0.7, carbs: 18.1, fiber: 0.9, fat: 0.2, unit: "g" },
            { id: "extra-126", name: "Uva roxa", calories: 69, protein: 0.7, carbs: 18.1, fiber: 0.9, fat: 0.2, unit: "g" },
            { id: "extra-127", name: "Manga", calories: 60, protein: 0.8, carbs: 15, fiber: 1.6, fat: 0.4, unit: "g" },
            { id: "extra-128", name: "Abacaxi", calories: 50, protein: 0.5, carbs: 13.1, fiber: 1.4, fat: 0.1, unit: "g" },
            { id: "extra-129", name: "Melancia", calories: 30, protein: 0.6, carbs: 7.6, fiber: 0.4, fat: 0.2, unit: "g" },
            { id: "extra-130", name: "Melão", calories: 34, protein: 0.8, carbs: 8.2, fiber: 0.9, fat: 0.2, unit: "g" },
            { id: "extra-131", name: "Kiwi", calories: 61, protein: 1.1, carbs: 14.7, fiber: 3, fat: 0.5, unit: "g" },
            { id: "extra-132", name: "Goiaba", calories: 68, protein: 2.6, carbs: 14.3, fiber: 5.4, fat: 1, unit: "g" },
            { id: "extra-133", name: "Maracujá", calories: 97, protein: 2.2, carbs: 23.4, fiber: 10.4, fat: 0.7, unit: "g" },
            { id: "extra-134", name: "Acerola", calories: 32, protein: 0.4, carbs: 7.7, fiber: 1.1, fat: 0.3, unit: "g" },
            { id: "extra-135", name: "Jabuticaba", calories: 58, protein: 0.6, carbs: 15.3, fiber: 2.3, fat: 0.1, unit: "g" },
            { id: "extra-136", name: "Caqui", calories: 70, protein: 0.6, carbs: 18.6, fiber: 3.6, fat: 0.2, unit: "g" },
            { id: "extra-137", name: "Ameixa fresca", calories: 46, protein: 0.7, carbs: 11.4, fiber: 1.4, fat: 0.3, unit: "g" },
            { id: "extra-138", name: "Pêssego", calories: 39, protein: 0.9, carbs: 9.5, fiber: 1.5, fat: 0.3, unit: "g" },
            { id: "extra-139", name: "Nectarina", calories: 44, protein: 1.1, carbs: 10.6, fiber: 1.7, fat: 0.3, unit: "g" },
            { id: "extra-140", name: "Cereja", calories: 63, protein: 1.1, carbs: 16, fiber: 2.1, fat: 0.2, unit: "g" },
            { id: "extra-141", name: "Framboesa", calories: 52, protein: 1.2, carbs: 11.9, fiber: 6.5, fat: 0.7, unit: "g" },
            { id: "extra-142", name: "Amora", calories: 43, protein: 1.4, carbs: 9.6, fiber: 5.3, fat: 0.5, unit: "g" },
            { id: "extra-143", name: "Mirtilo", calories: 57, protein: 0.7, carbs: 14.5, fiber: 2.4, fat: 0.3, unit: "g" },
            { id: "extra-144", name: "Limão", calories: 29, protein: 1.1, carbs: 9.3, fiber: 2.8, fat: 0.3, unit: "g" },
            { id: "extra-145", name: "Tangerina", calories: 53, protein: 0.8, carbs: 13.3, fiber: 1.8, fat: 0.3, unit: "g" },
            { id: "extra-146", name: "Coco fresco", calories: 354, protein: 3.3, carbs: 15.2, fiber: 9, fat: 33.5, unit: "g" },
            { id: "extra-147", name: "Damasco seco", calories: 241, protein: 3.4, carbs: 62.6, fiber: 7.3, fat: 0.5, unit: "g" },
            { id: "extra-148", name: "Uva-passa", calories: 299, protein: 3.1, carbs: 79.2, fiber: 3.7, fat: 0.5, unit: "g" },
            { id: "extra-149", name: "Tâmara seca", calories: 282, protein: 2.5, carbs: 75, fiber: 8, fat: 0.4, unit: "g" },
            { id: "extra-150", name: "Figo fresco", calories: 74, protein: 0.8, carbs: 19.2, fiber: 2.9, fat: 0.3, unit: "g" },
            { id: "extra-151", name: "Pepino", calories: 15, protein: 0.7, carbs: 3.6, fiber: 0.5, fat: 0.1, unit: "g" },
            { id: "extra-152", name: "Couve-flor cozida", calories: 23, protein: 1.8, carbs: 4.1, fiber: 2.3, fat: 0.5, unit: "g" },
            { id: "extra-153", name: "Repolho cru", calories: 25, protein: 1.3, carbs: 5.8, fiber: 2.5, fat: 0.1, unit: "g" },
            { id: "extra-154", name: "Couve refogada", calories: 90, protein: 2.5, carbs: 6, fiber: 3.5, fat: 6, unit: "g" },
            { id: "extra-155", name: "Espinafre cozido", calories: 23, protein: 3, carbs: 3.8, fiber: 2.4, fat: 0.3, unit: "g" },
            { id: "extra-156", name: "Beterraba cozida", calories: 44, protein: 1.7, carbs: 10, fiber: 2, fat: 0.2, unit: "g" },
            { id: "extra-157", name: "Abobrinha cozida", calories: 17, protein: 1.2, carbs: 3.1, fiber: 1, fat: 0.3, unit: "g" },
            { id: "extra-158", name: "Berinjela assada", calories: 35, protein: 1, carbs: 8.7, fiber: 2.5, fat: 0.2, unit: "g" },
            { id: "extra-159", name: "Pimentão vermelho", calories: 31, protein: 1, carbs: 6, fiber: 2.1, fat: 0.3, unit: "g" },
            { id: "extra-160", name: "Vagem cozida", calories: 35, protein: 1.9, carbs: 7.9, fiber: 3.2, fat: 0.3, unit: "g" },
            { id: "extra-161", name: "Aspargos cozidos", calories: 22, protein: 2.4, carbs: 4.1, fiber: 2, fat: 0.2, unit: "g" },
            { id: "extra-162", name: "Cogumelo champignon", calories: 22, protein: 3.1, carbs: 3.3, fiber: 1, fat: 0.3, unit: "g" },
            { id: "extra-163", name: "Palmito em conserva", calories: 28, protein: 2.5, carbs: 4.6, fiber: 2.4, fat: 0.6, unit: "g" },
            { id: "extra-164", name: "Quiabo cozido", calories: 33, protein: 1.9, carbs: 7.5, fiber: 3.2, fat: 0.2, unit: "g" },
            { id: "extra-165", name: "Jiló cozido", calories: 38, protein: 1.4, carbs: 8.7, fiber: 2.8, fat: 0.2, unit: "g" },
            { id: "extra-166", name: "Rabanete", calories: 16, protein: 0.7, carbs: 3.4, fiber: 1.6, fat: 0.1, unit: "g" },
            { id: "extra-167", name: "Cebola refogada", calories: 75, protein: 1.5, carbs: 9, fiber: 1.5, fat: 4, unit: "g" },
            { id: "extra-168", name: "Alho", calories: 149, protein: 6.4, carbs: 33.1, fiber: 2.1, fat: 0.5, unit: "g" },
            { id: "extra-169", name: "Azeitona verde", calories: 145, protein: 1, fiber: 3.3, carbs: 3.8, fat: 15.3, unit: "g" },
            { id: "extra-170", name: "Azeitona preta", calories: 115, protein: 0.8, carbs: 6, fiber: 3.2, fat: 10.7, unit: "g" },
            { id: "extra-171", name: "Castanha-do-pará", calories: 659, protein: 14.3, carbs: 11.7, fiber: 7.5, fat: 67.1, unit: "g" },
            { id: "extra-172", name: "Castanha-de-caju", calories: 553, protein: 18.2, carbs: 30.2, fiber: 3.3, fat: 43.9, unit: "g" },
            { id: "extra-173", name: "Amêndoas", calories: 579, protein: 21.2, carbs: 21.6, fiber: 12.5, fat: 49.9, unit: "g" },
            { id: "extra-174", name: "Nozes", calories: 654, protein: 15.2, carbs: 13.7, fiber: 6.7, fat: 65.2, unit: "g" },
            { id: "extra-175", name: "Pistache", calories: 562, protein: 20.2, carbs: 27.2, fiber: 10.6, fat: 45.3, unit: "g" },
            { id: "extra-176", name: "Semente de chia", calories: 486, protein: 16.5, carbs: 42.1, fiber: 34.4, fat: 30.7, unit: "g" },
            { id: "extra-177", name: "Semente de linhaça", calories: 534, protein: 18.3, carbs: 28.9, fiber: 27.3, fat: 42.2, unit: "g" },
            { id: "extra-178", name: "Semente de abóbora", calories: 559, protein: 30.2, carbs: 10.7, fiber: 6, fat: 49, unit: "g" },
            { id: "extra-179", name: "Tahine", calories: 595, protein: 17, carbs: 21.2, fiber: 9.3, fat: 53.8, unit: "g" },
            { id: "extra-180", name: "Pasta de amendoim", calories: 588, protein: 25, carbs: 20, fiber: 6, fat: 50, unit: "g" },
            { id: "extra-181", name: "Mel", calories: 304, protein: 0.3, carbs: 82.4, fiber: 0.2, fat: 0, unit: "g" },
            { id: "extra-182", name: "Geleia de frutas", calories: 250, protein: 0.5, carbs: 65, fiber: 1, fat: 0.1, unit: "g" },
            { id: "extra-183", name: "Doce de leite", calories: 315, protein: 6, carbs: 57, fiber: 0, fat: 7, unit: "g" },
            { id: "extra-184", name: "Goiabada", calories: 290, protein: 0.6, carbs: 75, fiber: 3, fat: 0.1, unit: "g" },
            { id: "extra-185", name: "Paçoca", calories: 490, protein: 16, carbs: 52, fiber: 4, fat: 28, unit: "g" },
            { id: "extra-186", name: "Brigadeiro", calories: 330, protein: 5, carbs: 55, fiber: 1.5, fat: 10, unit: "g" },
            { id: "extra-187", name: "Bolo de cenoura com cobertura", calories: 380, protein: 5, carbs: 58, fiber: 2, fat: 14, unit: "g" },
            { id: "extra-188", name: "Bolo simples", calories: 320, protein: 5.5, carbs: 52, fiber: 1.2, fat: 10, unit: "g" },
            { id: "extra-189", name: "Brownie", calories: 405, protein: 5, carbs: 55, fiber: 2.5, fat: 19, unit: "g" },
            { id: "extra-190", name: "Chocolate amargo 70%", calories: 598, protein: 7.8, carbs: 45.9, fiber: 10.9, fat: 42.6, unit: "g" },
            { id: "extra-191", name: "Água de coco", calories: 19, protein: 0.7, carbs: 3.7, fiber: 0.2, fat: 0.2, unit: "ml" },
            { id: "extra-192", name: "Suco de uva integral", calories: 60, protein: 0.4, carbs: 14.5, fiber: 0.2, fat: 0.1, unit: "ml" },
            { id: "extra-193", name: "Suco de maçã", calories: 46, protein: 0.1, carbs: 11.3, fiber: 0.2, fat: 0.1, unit: "ml" },
            { id: "extra-194", name: "Suco de abacaxi", calories: 53, protein: 0.4, carbs: 12.9, fiber: 0.2, fat: 0.1, unit: "ml" },
            { id: "extra-195", name: "Suco de maracujá adoçado", calories: 55, protein: 0.5, carbs: 13, fiber: 0.2, fat: 0.1, unit: "ml" },
            { id: "extra-196", name: "Limonada sem açúcar", calories: 10, protein: 0.2, carbs: 2.5, fiber: 0.1, fat: 0, unit: "ml" },
            { id: "extra-197", name: "Chá mate adoçado", calories: 35, protein: 0, carbs: 8.8, fiber: 0, fat: 0, unit: "ml" },
            { id: "extra-198", name: "Café com leite integral sem açúcar", calories: 30, protein: 1.8, carbs: 2.4, fiber: 0, fat: 1.6, unit: "ml" },
            { id: "extra-199", name: "Café com açúcar", calories: 20, protein: 0.1, carbs: 4.8, fiber: 0, fat: 0, unit: "ml" },
            { id: "extra-200", name: "Refrigerante zero", calories: 0, protein: 0, carbs: 0, fiber: 0, fat: 0, unit: "ml" },
            // Cereais, grãos e preparações
            { id: "extra-201", name: "Arroz selvagem cozido", calories: 101, protein: 4, carbs: 21.3, fiber: 1.8, fat: 0.3, unit: "g" },
            { id: "extra-202", name: "Arroz vermelho cozido", calories: 111, protein: 2.6, carbs: 23, fiber: 1.8, fat: 0.9, unit: "g" },
            { id: "extra-203", name: "Arroz negro cozido", calories: 145, protein: 4, carbs: 30, fiber: 2.2, fat: 1.2, unit: "g" },
            { id: "extra-204", name: "Trigo-sarraceno cozido", calories: 92, protein: 3.4, carbs: 19.9, fiber: 2.7, fat: 0.6, unit: "g" },
            { id: "extra-205", name: "Amaranto cozido", calories: 102, protein: 3.8, carbs: 18.7, fiber: 2.1, fat: 1.6, unit: "g" },
            { id: "extra-206", name: "Painço cozido", calories: 119, protein: 3.5, carbs: 23.7, fiber: 1.3, fat: 1, unit: "g" },
            { id: "extra-207", name: "Cuscuz marroquino cozido", calories: 112, protein: 3.8, carbs: 23.2, fiber: 1.4, fat: 0.2, unit: "g" },
            { id: "extra-208", name: "Trigo em grãos cozido", calories: 111, protein: 4.1, carbs: 23.2, fiber: 3.9, fat: 0.5, unit: "g" },
            { id: "extra-209", name: "Aveia cozida em água", calories: 71, protein: 2.5, carbs: 12, fiber: 1.7, fat: 1.5, unit: "g" },
            { id: "extra-210", name: "Creme de arroz preparado", calories: 60, protein: 1.2, carbs: 12.5, fiber: 0.4, fat: 0.5, unit: "g" },
            { id: "extra-211", name: "Mingau de aveia com leite", calories: 95, protein: 4, carbs: 14, fiber: 1.5, fat: 2.5, unit: "g" },
            { id: "extra-212", name: "Canjica de milho cozida", calories: 119, protein: 2.5, carbs: 25, fiber: 2, fat: 0.8, unit: "g" },
            { id: "extra-213", name: "Canjica doce com leite", calories: 150, protein: 3.5, carbs: 27, fiber: 1.5, fat: 3, unit: "g" },
            { id: "extra-214", name: "Pipoca feita com óleo", calories: 500, protein: 9, carbs: 57, fiber: 10, fat: 28, unit: "g" },
            { id: "extra-215", name: "Cereal de granola sem açúcar", calories: 400, protein: 12, carbs: 60, fiber: 9, fat: 13, unit: "g" },
            { id: "extra-216", name: "Biscoito integral", calories: 420, protein: 8, carbs: 67, fiber: 6, fat: 14, unit: "g" },
            { id: "extra-217", name: "Torrada tradicional", calories: 390, protein: 10, carbs: 72, fiber: 3, fat: 6, unit: "g" },
            { id: "extra-218", name: "Pão australiano", calories: 300, protein: 10, carbs: 48, fiber: 5, fat: 7, unit: "g" },
            { id: "extra-219", name: "Pão de fermentação natural", calories: 260, protein: 9, carbs: 49, fiber: 2.5, fat: 2.5, unit: "g" },
            { id: "extra-220", name: "Pão de milho", calories: 290, protein: 8, carbs: 52, fiber: 3, fat: 5, unit: "g" },

            // Massas, salgados e pratos preparados
            { id: "extra-221", name: "Espaguete integral cozido", calories: 149, protein: 5.5, carbs: 30, fiber: 3.9, fat: 1, unit: "g" },
            { id: "extra-222", name: "Macarrão de arroz cozido", calories: 109, protein: 1.8, carbs: 24, fiber: 1, fat: 0.2, unit: "g" },
            { id: "extra-223", name: "Macarrão de lentilha cozido", calories: 150, protein: 10, carbs: 25, fiber: 5, fat: 1.5, unit: "g" },
            { id: "extra-224", name: "Ravióli de queijo cozido", calories: 180, protein: 7, carbs: 25, fiber: 1.5, fat: 6, unit: "g" },
            { id: "extra-225", name: "Capeletti de carne cozido", calories: 190, protein: 9, carbs: 25, fiber: 1.5, fat: 6, unit: "g" },
            { id: "extra-226", name: "Espaguete ao molho de tomate", calories: 120, protein: 3.5, carbs: 22, fiber: 2, fat: 2, unit: "g" },
            { id: "extra-227", name: "Macarrão ao molho branco", calories: 170, protein: 5, carbs: 22, fiber: 1.5, fat: 7, unit: "g" },
            { id: "extra-228", name: "Macarrão à bolonhesa", calories: 150, protein: 8, carbs: 20, fiber: 2, fat: 4.5, unit: "g" },
            { id: "extra-229", name: "Escondidinho de carne", calories: 165, protein: 9, carbs: 17, fiber: 1.5, fat: 7, unit: "g" },
            { id: "extra-230", name: "Escondidinho de frango", calories: 145, protein: 10, carbs: 16, fiber: 1.5, fat: 4.5, unit: "g" },
            { id: "extra-231", name: "Strogonoff de frango", calories: 155, protein: 13, carbs: 5, fiber: 0.5, fat: 9, unit: "g" },
            { id: "extra-232", name: "Strogonoff de carne", calories: 180, protein: 14, carbs: 5, fiber: 0.5, fat: 11, unit: "g" },
            { id: "extra-233", name: "Feijoada pronta", calories: 130, protein: 8, carbs: 12, fiber: 5, fat: 5.5, unit: "g" },
            { id: "extra-234", name: "Moqueca de peixe", calories: 125, protein: 13, carbs: 4, fiber: 1, fat: 6, unit: "g" },
            { id: "extra-235", name: "Bobó de camarão", calories: 160, protein: 10, carbs: 12, fiber: 1.5, fat: 8, unit: "g" },
            { id: "extra-236", name: "Frango ao curry", calories: 145, protein: 18, carbs: 4, fiber: 1, fat: 6, unit: "g" },
            { id: "extra-237", name: "Yakissoba de frango", calories: 135, protein: 8, carbs: 17, fiber: 2, fat: 4, unit: "g" },
            { id: "extra-238", name: "Risoto de cogumelos", calories: 145, protein: 4, carbs: 23, fiber: 1.5, fat: 4, unit: "g" },
            { id: "extra-239", name: "Quibe assado", calories: 200, protein: 14, carbs: 16, fiber: 2, fat: 9, unit: "g" },
            { id: "extra-240", name: "Quibe frito", calories: 270, protein: 13, carbs: 22, fiber: 2, fat: 15, unit: "g" },

            // Carnes, aves e ovos
            { id: "extra-241", name: "Fígado bovino grelhado", calories: 175, protein: 26, carbs: 5, fiber: 0, fat: 5, unit: "g" },
            { id: "extra-242", name: "Fígado de frango cozido", calories: 167, protein: 24, carbs: 1, fiber: 0, fat: 7, unit: "g" },
            { id: "extra-243", name: "Moela de frango cozida", calories: 154, protein: 30, carbs: 0, fiber: 0, fat: 3.5, unit: "g" },
            { id: "extra-244", name: "Coração de frango grelhado", calories: 185, protein: 26, carbs: 0, fiber: 0, fat: 8.5, unit: "g" },
            { id: "extra-245", name: "Frango assado com pele", calories: 239, protein: 27, carbs: 0, fiber: 0, fat: 14, unit: "g" },
            { id: "extra-246", name: "Asa de frango assada", calories: 254, protein: 23, carbs: 0, fiber: 0, fat: 17, unit: "g" },
            { id: "extra-247", name: "Peito de pato assado", calories: 201, protein: 25, carbs: 0, fiber: 0, fat: 11, unit: "g" },
            { id: "extra-248", name: "Carne de cordeiro assada", calories: 294, protein: 25, carbs: 0, fiber: 0, fat: 21, unit: "g" },
            { id: "extra-249", name: "Costelinha suína assada", calories: 292, protein: 24, carbs: 0, fiber: 0, fat: 21, unit: "g" },
            { id: "extra-250", name: "Cupim bovino assado", calories: 330, protein: 25, carbs: 0, fiber: 0, fat: 25, unit: "g" },
            { id: "extra-251", name: "Fraldinha grelhada", calories: 220, protein: 29, carbs: 0, fiber: 0, fat: 11, unit: "g" },
            { id: "extra-252", name: "Lagarto bovino cozido", calories: 190, protein: 32, carbs: 0, fiber: 0, fat: 6, unit: "g" },
            { id: "extra-253", name: "Músculo bovino cozido", calories: 194, protein: 31, carbs: 0, fiber: 0, fat: 7, unit: "g" },
            { id: "extra-254", name: "Carne de panela magra", calories: 180, protein: 28, carbs: 2, fiber: 0.5, fat: 6, unit: "g" },
            { id: "extra-255", name: "Rocambole de carne", calories: 230, protein: 20, carbs: 5, fiber: 0.5, fat: 14, unit: "g" },
            { id: "extra-256", name: "Almôndega bovina assada", calories: 250, protein: 20, carbs: 8, fiber: 1, fat: 15, unit: "g" },
            { id: "extra-257", name: "Carne de porco desfiada", calories: 220, protein: 29, carbs: 0, fiber: 0, fat: 11, unit: "g" },
            { id: "extra-258", name: "Tender suíno assado", calories: 180, protein: 24, carbs: 3, fiber: 0, fat: 8, unit: "g" },
            { id: "extra-259", name: "Ovo pochê", calories: 143, protein: 13, carbs: 1, fiber: 0, fat: 9.5, unit: "g" },
            { id: "extra-260", name: "Ovo frito", calories: 196, protein: 13, carbs: 1, fiber: 0, fat: 15, unit: "g" },

            // Peixes e frutos do mar
            { id: "extra-261", name: "Pescada branca grelhada", calories: 117, protein: 24, carbs: 0, fiber: 0, fat: 2, unit: "g" },
            { id: "extra-262", name: "Robalo assado", calories: 124, protein: 24, carbs: 0, fiber: 0, fat: 3, unit: "g" },
            { id: "extra-263", name: "Linguado grelhado", calories: 117, protein: 24, carbs: 0, fiber: 0, fat: 2, unit: "g" },
            { id: "extra-264", name: "Truta assada", calories: 168, protein: 24, carbs: 0, fiber: 0, fat: 7, unit: "g" },
            { id: "extra-265", name: "Cavala grelhada", calories: 262, protein: 24, carbs: 0, fiber: 0, fat: 18, unit: "g" },
            { id: "extra-266", name: "Anchova fresca assada", calories: 131, protein: 20, carbs: 0, fiber: 0, fat: 5, unit: "g" },
            { id: "extra-267", name: "Pintado grelhado", calories: 130, protein: 26, carbs: 0, fiber: 0, fat: 3, unit: "g" },
            { id: "extra-268", name: "Pirarucu assado", calories: 120, protein: 26, carbs: 0, fiber: 0, fat: 2, unit: "g" },
            { id: "extra-269", name: "Mexilhão cozido", calories: 172, protein: 24, carbs: 7, fiber: 0, fat: 5, unit: "g" },
            { id: "extra-270", name: "Ostra cozida", calories: 102, protein: 11, carbs: 5, fiber: 0, fat: 4, unit: "g" },
            { id: "extra-271", name: "Vieira cozida", calories: 111, protein: 21, carbs: 5, fiber: 0, fat: 1, unit: "g" },
            { id: "extra-272", name: "Caranguejo cozido", calories: 97, protein: 19, carbs: 0, fiber: 0, fat: 2, unit: "g" },
            { id: "extra-273", name: "Lagosta cozida", calories: 89, protein: 19, carbs: 0, fiber: 0, fat: 1, unit: "g" },
            { id: "extra-274", name: "Surimi", calories: 99, protein: 15, carbs: 7, fiber: 0, fat: 1, unit: "g" },
            { id: "extra-275", name: "Salmão defumado", calories: 117, protein: 18, carbs: 0, fiber: 0, fat: 4.3, unit: "g" },
            { id: "extra-276", name: "Arenque defumado", calories: 217, protein: 25, carbs: 0, fiber: 0, fat: 12, unit: "g" },
            { id: "extra-277", name: "Truta defumada", calories: 150, protein: 22, carbs: 0, fiber: 0, fat: 6, unit: "g" },
            { id: "extra-278", name: "Atum em óleo escorrido", calories: 198, protein: 29, carbs: 0, fiber: 0, fat: 8, unit: "g" },
            { id: "extra-279", name: "Sardinha em molho de tomate", calories: 160, protein: 20, carbs: 2, fiber: 0, fat: 8, unit: "g" },
            { id: "extra-280", name: "Peixe empanado assado", calories: 200, protein: 17, carbs: 15, fiber: 1, fat: 8, unit: "g" },

            // Leguminosas e alimentos vegetais proteicos
            { id: "extra-281", name: "Edamame cozido", calories: 121, protein: 12, carbs: 9, fiber: 5.2, fat: 5.2, unit: "g" },
            { id: "extra-282", name: "Tempeh", calories: 192, protein: 20.3, carbs: 7.6, fiber: 5.4, fat: 10.8, unit: "g" },
            { id: "extra-283", name: "Seitan preparado", calories: 141, protein: 25, carbs: 6, fiber: 1, fat: 2, unit: "g" },
            { id: "extra-284", name: "Hambúrguer vegetal de soja", calories: 180, protein: 15, carbs: 12, fiber: 4, fat: 8, unit: "g" },
            { id: "extra-285", name: "Hambúrguer vegetal de ervilha", calories: 190, protein: 17, carbs: 10, fiber: 5, fat: 9, unit: "g" },
            { id: "extra-286", name: "Feijão-mungo cozido", calories: 105, protein: 7, carbs: 19, fiber: 7.6, fat: 0.4, unit: "g" },
            { id: "extra-287", name: "Feijão-azuki cozido", calories: 128, protein: 7.5, carbs: 25, fiber: 7.3, fat: 0.1, unit: "g" },
            { id: "extra-288", name: "Fava cozida", calories: 110, protein: 7.6, carbs: 19.7, fiber: 5.4, fat: 0.4, unit: "g" },
            { id: "extra-289", name: "Ervilha partida cozida", calories: 118, protein: 8.3, carbs: 21.1, fiber: 8.3, fat: 0.4, unit: "g" },
            { id: "extra-290", name: "Pasta de grão-de-bico", calories: 166, protein: 8, carbs: 14, fiber: 6, fat: 8, unit: "g" },

            // Frutas frescas
            { id: "extra-291", name: "Pitaya", calories: 57, protein: 1.2, carbs: 13, fiber: 3.1, fat: 0.1, unit: "g" },
            { id: "extra-292", name: "Açaí puro sem açúcar", calories: 70, protein: 1.5, carbs: 4, fiber: 2.6, fat: 5, unit: "g" },
            { id: "extra-293", name: "Açaí com xarope de guaraná", calories: 110, protein: 1.2, carbs: 24, fiber: 2, fat: 2, unit: "g" },
            { id: "extra-294", name: "Caju", calories: 43, protein: 1, carbs: 10.3, fiber: 1.7, fat: 0.2, unit: "g" },
            { id: "extra-295", name: "Jaca", calories: 95, protein: 1.7, carbs: 23.3, fiber: 1.5, fat: 0.6, unit: "g" },
            { id: "extra-296", name: "Graviola", calories: 66, protein: 1, carbs: 16.8, fiber: 3.3, fat: 0.3, unit: "g" },
            { id: "extra-297", name: "Cupuaçu polpa", calories: 49, protein: 1.2, carbs: 10.4, fiber: 3.1, fat: 0.6, unit: "g" },
            { id: "extra-298", name: "Umbu", calories: 37, protein: 0.8, carbs: 9.4, fiber: 2, fat: 0.2, unit: "g" },
            { id: "extra-299", name: "Seriguela", calories: 76, protein: 1.4, carbs: 18.9, fiber: 3.9, fat: 0.4, unit: "g" },
            { id: "extra-300", name: "Pitanga", calories: 41, protein: 0.9, carbs: 10.2, fiber: 3.2, fat: 0.2, unit: "g" },

                        // ===== PRATOS PRONTOS BRASILEIROS =====
            { id: "extra-301", name: "Baião de dois", calories: 145, protein: 7, carbs: 23, fiber: 3, fat: 3, unit: "g" },
            { id: "extra-302", name: "Galinhada", calories: 145, protein: 9, carbs: 19, fiber: 1, fat: 4, unit: "g" },
            { id: "extra-303", name: "Arroz de forno com presunto e queijo", calories: 165, protein: 7, carbs: 22, fiber: 1, fat: 5, unit: "g" },
            { id: "extra-304", name: "Arroz com brócolis e alho", calories: 125, protein: 3, carbs: 23, fiber: 2, fat: 2, unit: "g" },
            { id: "extra-305", name: "Tutu de feijão", calories: 150, protein: 6, carbs: 20, fiber: 5, fat: 5, unit: "g" },
            { id: "extra-306", name: "Virado à paulista", calories: 190, protein: 9, carbs: 20, fiber: 4, fat: 8, unit: "g" },
            { id: "extra-307", name: "Vaca atolada", calories: 175, protein: 12, carbs: 14, fiber: 1, fat: 8, unit: "g" },
            { id: "extra-308", name: "Pirão de peixe", calories: 95, protein: 4, carbs: 17, fiber: 1, fat: 1, unit: "g" },
            { id: "extra-309", name: "Arroz de polvo", calories: 145, protein: 9, carbs: 22, fiber: 1, fat: 3, unit: "g" },
            { id: "extra-310", name: "Arroz com lentilha e cebola caramelizada", calories: 155, protein: 5, carbs: 27, fiber: 3, fat: 3, unit: "g" },
            { id: "extra-311", name: "Virado de banana", calories: 165, protein: 2, carbs: 31, fiber: 3, fat: 4, unit: "g" },
            { id: "extra-312", name: "Angu com molho de carne", calories: 125, protein: 6, carbs: 15, fiber: 1, fat: 4, unit: "g" },
            { id: "extra-313", name: "Cuscuz nordestino com manteiga", calories: 175, protein: 3, carbs: 25, fiber: 2, fat: 7, unit: "g" },
            { id: "extra-314", name: "Cuscuz nordestino com ovo", calories: 155, protein: 6, carbs: 22, fiber: 2, fat: 5, unit: "g" },
            { id: "extra-315", name: "Maria-isabel (arroz com carne seca)", calories: 165, protein: 9, carbs: 23, fiber: 1, fat: 4, unit: "g" },
            { id: "extra-316", name: "Pato no tucupi", calories: 170, protein: 17, carbs: 3, fiber: 1, fat: 9, unit: "g" },
            { id: "extra-317", name: "Tacacá preparado", calories: 75, protein: 5, carbs: 10, fiber: 1, fat: 2, unit: "g" },
            { id: "extra-318", name: "Caldo de mocotó", calories: 95, protein: 8, carbs: 3, fiber: 0, fat: 6, unit: "g" },
            { id: "extra-319", name: "Caldo verde", calories: 85, protein: 3, carbs: 9, fiber: 2, fat: 4, unit: "g" },
            { id: "extra-320", name: "Canja de galinha", calories: 55, protein: 4, carbs: 7, fiber: 1, fat: 1, unit: "g" },
            { id: "extra-321", name: "Sopa de legumes com carne", calories: 65, protein: 5, carbs: 8, fiber: 2, fat: 2, unit: "g" },
            { id: "extra-322", name: "Sopa de ervilha com bacon", calories: 110, protein: 6, carbs: 13, fiber: 4, fat: 4, unit: "g" },
            { id: "extra-323", name: "Creme de abóbora com frango", calories: 90, protein: 8, carbs: 8, fiber: 2, fat: 3, unit: "g" },
            { id: "extra-324", name: "Sopa de cebola gratinada", calories: 95, protein: 4, carbs: 10, fiber: 1, fat: 4, unit: "g" },

            // ===== PRATOS COM CARNE, FRANGO E PEIXE =====
            { id: "extra-325", name: "Frango à parmegiana", calories: 235, protein: 22, carbs: 10, fiber: 1, fat: 12, unit: "g" },
            { id: "extra-326", name: "Frango xadrez", calories: 135, protein: 13, carbs: 7, fiber: 2, fat: 6, unit: "g" },
            { id: "extra-327", name: "Frango com quiabo", calories: 145, protein: 17, carbs: 4, fiber: 2, fat: 7, unit: "g" },
            { id: "extra-328", name: "Frango ensopado com batata", calories: 125, protein: 12, carbs: 9, fiber: 1, fat: 5, unit: "g" },
            { id: "extra-329", name: "Frango à passarinho frito", calories: 280, protein: 24, carbs: 4, fiber: 0, fat: 19, unit: "g" },
            { id: "extra-330", name: "Filé de frango empanado", calories: 250, protein: 22, carbs: 16, fiber: 1, fat: 11, unit: "g" },
            { id: "extra-331", name: "Frango recheado com queijo e presunto", calories: 205, protein: 23, carbs: 3, fiber: 0, fat: 11, unit: "g" },
            { id: "extra-332", name: "Peito de frango ao molho de mostarda", calories: 175, protein: 27, carbs: 3, fiber: 0, fat: 6, unit: "g" },
            { id: "extra-333", name: "Frango com creme de milho", calories: 155, protein: 15, carbs: 8, fiber: 1, fat: 7, unit: "g" },
            { id: "extra-334", name: "Carne de panela com legumes", calories: 135, protein: 17, carbs: 6, fiber: 2, fat: 5, unit: "g" },
            { id: "extra-335", name: "Bife à rolê", calories: 185, protein: 23, carbs: 4, fiber: 1, fat: 8, unit: "g" },
            { id: "extra-336", name: "Bife à parmegiana", calories: 255, protein: 22, carbs: 12, fiber: 1, fat: 14, unit: "g" },
            { id: "extra-337", name: "Picadinho bovino ao molho", calories: 155, protein: 20, carbs: 4, fiber: 1, fat: 7, unit: "g" },
            { id: "extra-338", name: "Carne moída com abobrinha", calories: 145, protein: 17, carbs: 4, fiber: 1, fat: 7, unit: "g" },
            { id: "extra-339", name: "Almôndegas ao molho de tomate", calories: 185, protein: 15, carbs: 8, fiber: 1, fat: 10, unit: "g" },
            { id: "extra-340", name: "Charque com abóbora", calories: 155, protein: 18, carbs: 5, fiber: 2, fat: 7, unit: "g" },
            { id: "extra-341", name: "Rabada com agrião", calories: 220, protein: 19, carbs: 2, fiber: 1, fat: 15, unit: "g" },
            { id: "extra-342", name: "Dobradinha com feijão branco", calories: 125, protein: 10, carbs: 10, fiber: 3, fat: 5, unit: "g" },
            { id: "extra-343", name: "Buchada de bode", calories: 165, protein: 17, carbs: 2, fiber: 0, fat: 10, unit: "g" },
            { id: "extra-344", name: "Lombo suíno ao molho de laranja", calories: 190, protein: 26, carbs: 5, fiber: 0, fat: 7, unit: "g" },
            { id: "extra-345", name: "Costelinha suína com barbecue", calories: 290, protein: 22, carbs: 12, fiber: 0, fat: 18, unit: "g" },
            { id: "extra-346", name: "Pernil suíno com molho de ervas", calories: 215, protein: 27, carbs: 2, fiber: 0, fat: 11, unit: "g" },
            { id: "extra-347", name: "Peixe ao molho de camarão", calories: 145, protein: 19, carbs: 3, fiber: 0, fat: 6, unit: "g" },
            { id: "extra-348", name: "Filé de peixe à parmegiana", calories: 215, protein: 19, carbs: 12, fiber: 1, fat: 10, unit: "g" },
            { id: "extra-349", name: "Salmão ao molho de maracujá", calories: 220, protein: 22, carbs: 5, fiber: 0, fat: 12, unit: "g" },
            { id: "extra-350", name: "Bacalhau à Brás", calories: 190, protein: 13, carbs: 13, fiber: 1, fat: 10, unit: "g" },
            { id: "extra-351", name: "Bacalhau com natas", calories: 205, protein: 14, carbs: 8, fiber: 1, fat: 14, unit: "g" },
            { id: "extra-352", name: "Peixe ensopado com legumes", calories: 105, protein: 15, carbs: 5, fiber: 2, fat: 3, unit: "g" },
            { id: "extra-353", name: "Camarão ao alho e óleo", calories: 155, protein: 22, carbs: 2, fiber: 0, fat: 7, unit: "g" },

            // ===== MASSAS, TORTAS E PREPARAÇÕES DE FORNO =====
            { id: "extra-354", name: "Rondelli de presunto e queijo", calories: 195, protein: 9, carbs: 21, fiber: 1, fat: 8, unit: "g" },
            { id: "extra-355", name: "Canelone de ricota ao molho", calories: 155, protein: 8, carbs: 20, fiber: 1, fat: 5, unit: "g" },
            { id: "extra-356", name: "Canelone de frango", calories: 165, protein: 11, carbs: 19, fiber: 1, fat: 5, unit: "g" },
            { id: "extra-357", name: "Lasanha de frango", calories: 145, protein: 10, carbs: 15, fiber: 1, fat: 5, unit: "g" },
            { id: "extra-358", name: "Lasanha de berinjela", calories: 110, protein: 6, carbs: 9, fiber: 3, fat: 6, unit: "g" },
            { id: "extra-359", name: "Lasanha de quatro queijos", calories: 195, protein: 9, carbs: 17, fiber: 1, fat: 10, unit: "g" },
            { id: "extra-360", name: "Macarrão ao pesto", calories: 185, protein: 5, carbs: 24, fiber: 2, fat: 8, unit: "g" },
            { id: "extra-361", name: "Macarrão carbonara", calories: 210, protein: 8, carbs: 23, fiber: 1, fat: 10, unit: "g" },
            { id: "extra-362", name: "Macarrão à primavera", calories: 115, protein: 4, carbs: 20, fiber: 3, fat: 2, unit: "g" },
            { id: "extra-363", name: "Ravioli de carne ao molho", calories: 175, protein: 8, carbs: 23, fiber: 2, fat: 6, unit: "g" },
            { id: "extra-364", name: "Torta salgada de frango", calories: 260, protein: 11, carbs: 25, fiber: 1, fat: 13, unit: "g" },
            { id: "extra-365", name: "Torta de palmito", calories: 230, protein: 5, carbs: 26, fiber: 2, fat: 12, unit: "g" },
            { id: "extra-366", name: "Empadão de frango", calories: 295, protein: 10, carbs: 27, fiber: 1, fat: 17, unit: "g" },
            { id: "extra-367", name: "Quiche de alho-poró", calories: 270, protein: 8, carbs: 19, fiber: 1, fat: 18, unit: "g" },
            { id: "extra-368", name: "Quiche de espinafre", calories: 245, protein: 10, carbs: 14, fiber: 2, fat: 17, unit: "g" },
            { id: "extra-369", name: "Suflê de legumes", calories: 115, protein: 6, carbs: 9, fiber: 2, fat: 6, unit: "g" },
            { id: "extra-370", name: "Suflê de queijo", calories: 175, protein: 9, carbs: 6, fiber: 0, fat: 13, unit: "g" },
            { id: "extra-371", name: "Panqueca de carne ao molho", calories: 180, protein: 10, carbs: 19, fiber: 1, fat: 7, unit: "g" },
            { id: "extra-372", name: "Panqueca de frango com requeijão", calories: 185, protein: 12, carbs: 18, fiber: 1, fat: 7, unit: "g" },
            { id: "extra-373", name: "Crepe de queijo e presunto", calories: 225, protein: 11, carbs: 22, fiber: 1, fat: 10, unit: "g" },
            { id: "extra-374", name: "Pizza de calabresa", calories: 285, protein: 12, carbs: 32, fiber: 2, fat: 12, unit: "g" },
            { id: "extra-375", name: "Pizza de frango com catupiry", calories: 275, protein: 13, carbs: 31, fiber: 2, fat: 11, unit: "g" },
            { id: "extra-376", name: "Pizza portuguesa", calories: 265, protein: 12, carbs: 30, fiber: 2, fat: 10, unit: "g" },

            // ===== LANCHES E SALGADOS PRONTOS =====
            { id: "extra-377", name: "Coxinha de frango frita", calories: 300, protein: 10, carbs: 32, fiber: 2, fat: 15, unit: "g" },
            { id: "extra-378", name: "Coxinha de frango assada", calories: 245, protein: 11, carbs: 30, fiber: 2, fat: 9, unit: "g" },
            { id: "extra-379", name: "Pastel de carne frito", calories: 320, protein: 10, carbs: 32, fiber: 1, fat: 17, unit: "g" },
            { id: "extra-380", name: "Pastel de queijo frito", calories: 340, protein: 9, carbs: 31, fiber: 1, fat: 20, unit: "g" },
            { id: "extra-381", name: "Esfiha de carne assada", calories: 265, protein: 11, carbs: 34, fiber: 2, fat: 9, unit: "g" },
            { id: "extra-382", name: "Esfiha de queijo", calories: 285, protein: 10, carbs: 32, fiber: 1, fat: 12, unit: "g" },
            { id: "extra-383", name: "Empada de frango", calories: 330, protein: 9, carbs: 29, fiber: 1, fat: 20, unit: "g" },
            { id: "extra-384", name: "Enroladinho de salsicha assado", calories: 305, protein: 9, carbs: 34, fiber: 1, fat: 14, unit: "g" },
            { id: "extra-385", name: "Joelho de presunto e queijo", calories: 310, protein: 12, carbs: 35, fiber: 1, fat: 13, unit: "g" },
            { id: "extra-386", name: "Croquete de carne frito", calories: 290, protein: 12, carbs: 24, fiber: 2, fat: 16, unit: "g" },
            { id: "extra-387", name: "Bolinho de bacalhau", calories: 250, protein: 11, carbs: 20, fiber: 1, fat: 14, unit: "g" },
            { id: "extra-388", name: "Acarajé com vatapá e camarão", calories: 280, protein: 9, carbs: 27, fiber: 5, fat: 15, unit: "g" },

        ];




        /* =========================================
           CONFIGURAÇÃO E ARMAZENAMENTO
        ========================================= */

        const STORAGE_KEY = "fitcalc_data_v1";
        const $ = id => document.getElementById(id);

        const initialState = () => ({
            version: 3,
            foods: [],
            exercises: [],
            customFoods: [],
            bodyMeasurements: [],
            profile: {
                age: "",
                sex: "male",
                height: "",
                weight: "",
                activityLevel: "1.55"
            },
            goals: {
                calories: "",
                protein: "",
                carbs: "",
                fiber: "",
                fat: ""
            }
        });

        let state;
        let selectedFoodId = null;
        let toastTimer = null;
        let chartResizeTimer = null;

        function localDateString(date = new Date()) {
            const y = date.getFullYear();
            const m = String(date.getMonth() + 1).padStart(2, "0");
            const d = String(date.getDate()).padStart(2, "0");
            return `${y}-${m}-${d}`;
        }

        function makeId() {
            return window.crypto?.randomUUID?.() ||
                Date.now().toString(36) +
                Math.random().toString(36).slice(2);
        }

        function esc(value) {
            return String(value ?? "").replace(/[&<>"']/g, c => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[c]);
        }

        function n(value) {
            if (value === "" || value == null) return 0;
            const v = Number(value);
            return Number.isFinite(v) ? v : 0;
        }

        function fmt(value, decimals = 1) {
            return n(value).toLocaleString("pt-BR", {
                maximumFractionDigits: decimals
            });
        }

        function showToast(message) {
            const toast = $("toast");
            if (!toast) return;

            toast.textContent = message;
            toast.classList.remove("show");
            void toast.offsetWidth;
            toast.classList.add("show");

            clearTimeout(toastTimer);
            toastTimer = setTimeout(
                () => toast.classList.remove("show"),
                2600
            );
        }

        function currentDate() {
            return $("selectedDate")?.value || localDateString();
        }

        function dateFromEntry(item) {
            if (
                item.date &&
                /^\d{4}-\d{2}-\d{2}$/.test(item.date)
            ) {
                return item.date;
            }

            if (item.createdAt) {
                const d = new Date(item.createdAt);
                if (!Number.isNaN(d.getTime())) {
                    return localDateString(d);
                }
            }

            return localDateString();
        }

        function normalizeMeasurement(item) {
            return {
                ...item,
                id: item.id || makeId(),
                date: dateFromEntry(item),
                weight: n(item.weight),
                fat: item.fat === "" || item.fat == null
                    ? null : n(item.fat),
                arm: item.arm === "" || item.arm == null
                    ? null : n(item.arm),
                leg: item.leg === "" || item.leg == null
                    ? null : n(item.leg),
                waist: item.waist === "" || item.waist == null
                    ? null : n(item.waist)
            };
        }

        function loadState() {
            const fresh = initialState();

            try {
                const raw = localStorage.getItem(STORAGE_KEY);
                if (!raw) return fresh;

                const parsed = JSON.parse(raw);
                if (!parsed || typeof parsed !== "object") {
                    return fresh;
                }

                const result = {
                    ...fresh,
                    ...parsed,
                    foods: Array.isArray(parsed.foods)
                        ? parsed.foods : [],
                    exercises: Array.isArray(parsed.exercises)
                        ? parsed.exercises : [],
                    customFoods: Array.isArray(parsed.customFoods)
                        ? parsed.customFoods : [],
                    bodyMeasurements: Array.isArray(parsed.bodyMeasurements)
                        ? parsed.bodyMeasurements.map(normalizeMeasurement)
                        : [],
                    profile: {
                        ...fresh.profile,
                        ...(parsed.profile || {})
                    },
                    goals: {
                        ...fresh.goals,
                        ...(parsed.goals || {})
                    }
                };

                result.foods = result.foods.map(x => ({
                    ...x,
                    date: dateFromEntry(x)
                }));

                result.exercises = result.exercises.map(x => ({
                    ...x,
                    date: dateFromEntry(x)
                }));

                result.customFoods = result.customFoods.map(x => ({
                    fiber: 0,
                    carbs: 0,
                    fat: 0,
                    ...x
                }));

                result.bodyMeasurements =
                    result.bodyMeasurements.filter(x => x.weight > 0);

                return result;
            } catch (error) {
                console.error("Erro ao carregar os dados:", error);
                return fresh;
            }
        }

        state = loadState();

        function saveState() {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
                return true;
            } catch (error) {
                console.error("Erro ao salvar os dados:", error);
                showToast("Falha ao salvar. Exporte um backup.");
                return false;
            }
        }

        /* =========================================
           ALIMENTOS
           A lista defaultFoods fica acima deste código.
        ========================================= */

        function allFoods() {
            return [...defaultFoods, ...state.customFoods];
        }

        function findFood(id) {
            return allFoods().find(food => food.id === id);
        }

        function totalsForDate(date) {
            const foods = state.foods.filter(x => x.date === date);
            const exercises = state.exercises.filter(x => x.date === date);

            return {
                calories: foods.reduce((s, x) => s + n(x.calories), 0),
                protein: foods.reduce((s, x) => s + n(x.protein), 0),
                carbs: foods.reduce((s, x) => s + n(x.carbs), 0),
                fiber: foods.reduce((s, x) => s + n(x.fiber), 0),
                fat: foods.reduce((s, x) => s + n(x.fat), 0),
                exercise: exercises.reduce((s, x) => s + n(x.calories), 0)
            };
        }

        function searchFoods() {
            const query = $("foodSearch").value
                .trim()
                .toLocaleLowerCase("pt-BR");

            if (!query) {
                $("foodResults").innerHTML =
                    '<div class="empty">Digite o nome de um alimento.</div>';
                return;
            }

            const matches = allFoods()
                .filter(f => f.name.toLocaleLowerCase("pt-BR").includes(query))
                .slice(0, 30);

            $("foodResults").innerHTML = matches.length
                ? matches.map(f => `
      <button class="food-result" type="button"
        data-food-id="${esc(f.id)}">
        <span>
          <strong>${esc(f.name)}</strong>
          <small>Por 100 ${esc(f.unit)}</small>
        </span>
        <strong>${fmt(f.calories, 0)} kcal</strong>
      </button>
    `).join("")
                : '<div class="empty">Nenhum resultado encontrado.</div>';
        }

        function selectFood(id) {
            const food = findFood(id);
            if (!food) return;

            selectedFoodId = id;

            $("selectedFood").innerHTML = `
    <h3>${esc(food.name)}</h3>
    <p class="muted">Valores por 100 ${esc(food.unit)}.</p>

    <div class="field" style="margin-top:12px">
      <label for="foodQuantity">Quantidade (${esc(food.unit)})</label>
      <input id="foodQuantity" type="number"
        min="0.1" max="100000" step="any" value="100">
    </div>

    <div class="result">
      <strong id="previewCalories">0 kcal</strong>
      <p id="previewMacros" class="muted"></p>
    </div>

    <div class="actions">
      <button class="btn primary" id="addFoodButton" type="button">
        Adicionar ao dia
      </button>
      <button class="btn secondary" id="cancelFoodButton" type="button">
        Cancelar
      </button>
    </div>
  `;

            $("foodQuantity").addEventListener("input", updateFoodPreview);
            $("addFoodButton").addEventListener("click", addSelectedFood);
            $("cancelFoodButton").addEventListener("click", cancelSelectedFood);

            updateFoodPreview();
        }

        function updateFoodPreview() {
            const food = findFood(selectedFoodId);
            const input = $("foodQuantity");
            if (!food || !input) return;

            const quantity = n(input.value);

            $("previewCalories").textContent =
                `${fmt(food.calories * quantity / 100)} kcal`;

            $("previewMacros").textContent =
                `P ${fmt(food.protein * quantity / 100)} g · ` +
                `C ${fmt(food.carbs * quantity / 100)} g · ` +
                `Fibras ${fmt(food.fiber * quantity / 100)} g · ` +
                `Gorduras ${fmt(food.fat * quantity / 100)} g`;
        }

        function cancelSelectedFood() {
            selectedFoodId = null;
            $("selectedFood").innerHTML = "";
        }

        function addSelectedFood() {
            const food = findFood(selectedFoodId);
            const quantity = n($("foodQuantity")?.value);

            if (!food || quantity <= 0 || quantity > 100000) {
                showToast("Informe uma quantidade válida.");
                return;
            }

            const item = {
                id: makeId(),
                foodId: food.id,
                name: food.name,
                quantity,
                unit: food.unit,
                calories: food.calories * quantity / 100,
                protein: food.protein * quantity / 100,
                carbs: food.carbs * quantity / 100,
                fiber: food.fiber * quantity / 100,
                fat: food.fat * quantity / 100,
                date: currentDate(),
                createdAt: new Date().toISOString()
            };

            state.foods.push(item);

            if (!saveState()) {
                state.foods.pop();
                return;
            }

            cancelSelectedFood();
            renderAll();
            showToast("Alimento adicionado!");
        }

        function removeFood(id) {
            const previous = state.foods;
            state.foods = state.foods.filter(x => x.id !== id);

            if (!saveState()) {
                state.foods = previous;
                return;
            }

            renderAll();
            showToast("Registro removido.");
        }

        function renderFoodList() {
            const items = state.foods.filter(x => x.date === currentDate());

            $("foodList").innerHTML = items.length
                ? items.map(x => `
      <div class="entry">
        <div class="entry-info">
          <strong>${esc(x.name)}</strong>
          <small>
            ${fmt(x.quantity)} ${esc(x.unit)} ·
            P ${fmt(x.protein)} g · C ${fmt(x.carbs)} g ·
            Fibras ${fmt(x.fiber)} g · G ${fmt(x.fat)} g
          </small>
        </div>
        <div class="entry-right">
          <div class="entry-number">${fmt(x.calories, 0)} kcal</div>
          <button class="btn danger small" type="button"
            data-remove-food="${esc(x.id)}">Excluir</button>
        </div>
      </div>
    `).join("")
                : '<div class="empty">Nenhum alimento registrado nesta data.</div>';
        }

        /* =========================================
           ALIMENTOS PERSONALIZADOS
        ========================================= */

        $("customFoodForm").addEventListener("submit", event => {
            event.preventDefault();

            const food = {
                id: "custom-" + makeId(),
                name: $("customFoodName").value.trim(),
                calories: Number($("customFoodCalories").value),
                protein: Number($("customFoodProtein").value),
                carbs: Number($("customFoodCarbs").value),
                fiber: Number($("customFoodFiber").value),
                fat: Number($("customFoodFat").value),
                unit: $("customFoodUnit").value
            };

            if (
                !food.name ||
                [food.calories, food.protein, food.carbs, food.fiber, food.fat]
                    .some(v => !Number.isFinite(v) || v < 0)
            ) {
                showToast("Confira os valores nutricionais.");
                return;
            }

            state.customFoods.push(food);

            if (!saveState()) {
                state.customFoods.pop();
                return;
            }

            $("customFoodForm").reset();
            renderCustomFoods();
            searchFoods();
            showToast("Alimento cadastrado!");
        });

        function removeCustomFood(id) {
            if (
                state.foods.some(x => x.foodId === id) &&
                !confirm("Há registros desse alimento. Excluir apenas do cadastro?")
            ) {
                return;
            }

            const previous = state.customFoods;
            state.customFoods = state.customFoods.filter(x => x.id !== id);

            if (!saveState()) {
                state.customFoods = previous;
                return;
            }

            if (selectedFoodId === id) cancelSelectedFood();

            renderCustomFoods();
            searchFoods();
            showToast("Cadastro removido.");
        }

        function renderCustomFoods() {
            $("customFoodList").innerHTML = state.customFoods.length
                ? state.customFoods.map(f => `
      <div class="entry">
        <div class="entry-info">
          <strong>${esc(f.name)}</strong>
          <small>
            ${fmt(f.calories)} kcal · P ${fmt(f.protein)} g ·
            C ${fmt(f.carbs)} g · Fibras ${fmt(f.fiber)} g ·
            G ${fmt(f.fat)} g / 100 ${esc(f.unit)}
          </small>
        </div>
        <button class="btn danger small" type="button"
          data-remove-custom="${esc(f.id)}">Excluir cadastro</button>
      </div>
    `).join("")
                : '<div class="empty">Nenhum alimento personalizado cadastrado.</div>';
        }

        /* =========================================
           EXERCÍCIOS
        ========================================= */

        const exerciseTypes = {
            walking: { name: "Caminhada moderada", met: 3.5 },
            briskWalking: { name: "Caminhada rápida", met: 5 },
            running: { name: "Corrida", met: 9.8 },
            weightTraining: { name: "Musculação", met: 5 },
            volleyball: { name: "Vôlei", met: 4 },
            soccer: { name: "Futebol", met: 7 },
            cycling: { name: "Ciclismo", met: 6.8 }
        };

        $("exerciseType").addEventListener("change", () => {
            $("customExerciseField").hidden =
                $("exerciseType").value !== "custom";
        });

        $("exerciseForm").addEventListener("submit", event => {
            event.preventDefault();

            const type = $("exerciseType").value;
            const minutes = Number($("exerciseMinutes").value);
            const weight = Number($("exerciseWeight").value) ||
                Number(state.profile.weight);

            if (
                !(minutes > 0 && minutes <= 1440 &&
                    weight > 0 && weight <= 500)
            ) {
                showToast("Informe duração e peso válidos.");
                return;
            }

            let name;
            let met;

            if (type === "custom") {
                name = $("customExerciseName").value.trim();

                if (!name) {
                    showToast("Informe o nome da atividade.");
                    return;
                }

                met = 4;
            } else {
                name = exerciseTypes[type].name;
                met = exerciseTypes[type].met;
            }

            const item = {
                id: makeId(),
                name,
                type,
                minutes,
                weight,
                met,
                calories: met * 3.5 * weight / 200 * minutes,
                date: currentDate(),
                createdAt: new Date().toISOString()
            };

            state.exercises.push(item);

            if (!saveState()) {
                state.exercises.pop();
                return;
            }

            $("exerciseForm").reset();
            $("customExerciseField").hidden = true;

            renderAll();
            showToast("Atividade registrada!");
        });

        function removeExercise(id) {
            const previous = state.exercises;
            state.exercises = state.exercises.filter(x => x.id !== id);

            if (!saveState()) {
                state.exercises = previous;
                return;
            }

            renderAll();
            showToast("Atividade removida.");
        }

        function renderExerciseList() {
            const items = state.exercises.filter(x => x.date === currentDate());

            $("exerciseList").innerHTML = items.length
                ? items.map(x => `
      <div class="entry">
        <div class="entry-info">
          <strong>${esc(x.name)}</strong>
          <small>${fmt(x.minutes, 0)} min · Peso: ${fmt(x.weight)} kg</small>
        </div>
        <div class="entry-right">
          <div class="entry-number">${fmt(x.calories, 0)} kcal</div>
          <button class="btn danger small" type="button"
            data-remove-exercise="${esc(x.id)}">Excluir</button>
        </div>
      </div>
    `).join("")
                : '<div class="empty">Nenhum exercício nesta data.</div>';
        }

        /* =========================================
           CALCULADORA METABÓLICA
        ========================================= */

        function populateProfile() {
            for (const key of ["age", "sex", "height", "weight", "activityLevel"]) {
                $(key).value = state.profile[key] ?? "";
            }
        }

        function calculateMetabolism() {
            const p = state.profile;
            const age = n(p.age);
            const height = n(p.height);
            const weight = n(p.weight);
            const factor = n(p.activityLevel);

            if (!(age > 0 && height > 0 && weight > 0 && factor > 0)) {
                $("tmbResult").textContent = "— kcal/dia";
                $("tdeeResult").textContent = "— kcal/dia";
                return;
            }

            const tmb = 10 * weight + 6.25 * height - 5 * age +
                (p.sex === "male" ? 5 : -161);

            $("tmbResult").textContent = `${fmt(tmb, 0)} kcal/dia`;
            $("tdeeResult").textContent = `${fmt(tmb * factor, 0)} kcal/dia`;
        }

        $("profileForm").addEventListener("submit", event => {
            event.preventDefault();

            const profile = {
                age: Number($("age").value),
                sex: $("sex").value,
                height: Number($("height").value),
                weight: Number($("weight").value),
                activityLevel: $("activityLevel").value
            };

            if (
                !(profile.age >= 1 && profile.age <= 120 &&
                    profile.height >= 50 && profile.height <= 250 &&
                    profile.weight >= 10 && profile.weight <= 500)
            ) {
                showToast("Confira idade, altura e peso.");
                return;
            }

            const previous = state.profile;
            state.profile = profile;

            if (!saveState()) {
                state.profile = previous;
                return;
            }

            calculateMetabolism();
            renderAll();
            showToast("Dados salvos!");
        });

        /* =========================================
           METAS NUTRICIONAIS
        ========================================= */

        const goalFields = {
            calories: "goalCalories",
            protein: "goalProtein",
            carbs: "goalCarbs",
            fiber: "goalFiber",
            fat: "goalFat"
        };

        const nutrientLabels = {
            calories: { label: "Calorias", unit: "kcal" },
            protein: { label: "Proteínas", unit: "g" },
            carbs: { label: "Carboidratos", unit: "g" },
            fiber: { label: "Fibras", unit: "g" },
            fat: { label: "Gorduras", unit: "g" }
        };

        function populateGoals() {
            for (const [key, id] of Object.entries(goalFields)) {
                $(id).value = state.goals[key] ?? "";
            }
        }

        $("goalsForm").addEventListener("submit", event => {
            event.preventDefault();

            const next = {};

            for (const [key, id] of Object.entries(goalFields)) {
                const raw = $(id).value;
                const value = Number(raw);

                if (
                    raw !== "" &&
                    (!Number.isFinite(value) || value < 0)
                ) {
                    showToast("Confira os valores das metas.");
                    return;
                }

                next[key] = raw;
            }

            const previous = state.goals;
            state.goals = next;

            if (!saveState()) {
                state.goals = previous;
                return;
            }

            renderDashboard();
            showToast("Metas salvas!");
        });

        function renderProgress(totals) {
            $("progressList").innerHTML =
                Object.entries(nutrientLabels).map(([key, info]) => {
                    const goal = n(state.goals[key]);
                    const current = n(totals[key]);

                    if (goal <= 0) {
                        return `
          <div class="progress-item">
            <div class="progress-top">
              <span>${info.label}</span>
              <span>Meta não definida</span>
            </div>
            <div class="track"><div class="fill" style="width:0"></div></div>
          </div>
        `;
                    }

                    const percentage = current / goal * 100;

                    return `
        <div class="progress-item">
          <div class="progress-top">
            <span>${info.label}</span>
            <span>${fmt(current)} / ${fmt(goal)} ${info.unit}
              · ${fmt(percentage, 0)}%</span>
          </div>
          <div class="track">
            <div class="fill" style="width:${Math.min(100, percentage)}%"></div>
          </div>
        </div>
      `;
                }).join("");
        }

        /* =========================================
           PAINEL DIÁRIO
        ========================================= */

        function renderDashboard() {
            const totals = totalsForDate(currentDate());

            $("totalCalories").innerHTML =
                `${fmt(totals.calories, 0)} <span>kcal</span>`;
            $("totalProtein").innerHTML =
                `${fmt(totals.protein)} <span>g</span>`;
            $("totalCarbs").innerHTML =
                `${fmt(totals.carbs)} <span>g</span>`;
            $("totalFat").innerHTML =
                `${fmt(totals.fat)} <span>g</span>`;
            $("totalFiber").innerHTML =
                `${fmt(totals.fiber)} <span>g</span>`;

            const p = state.profile;

            if (n(p.age) > 0 && n(p.height) > 0 && n(p.weight) > 0) {
                const tmb = 10 * n(p.weight) + 6.25 * n(p.height) -
                    5 * n(p.age) + (p.sex === "male" ? 5 : -161);

                $("totalTDEE").innerHTML =
                    `${fmt(tmb * n(p.activityLevel), 0)} <span>kcal</span>`;
            } else {
                $("totalTDEE").innerHTML = '— <span>kcal</span>';
            }

            renderProgress(totals);
        }

        /* =========================================
           GRÁFICO E TABELA DE NUTRIÇÃO
        ========================================= */

        const chartMetrics = {
            calories: {
                label: "Calorias consumidas",
                unit: "kcal",
                color: "#b9f66b"
            },
            protein: {
                label: "Proteínas",
                unit: "g",
                color: "#ff9a55"
            },
            carbs: {
                label: "Carboidratos",
                unit: "g",
                color: "#55d9ff"
            },
            fat: {
                label: "Gorduras",
                unit: "g",
                color: "#fff100"
            },
            fiber: {
                label: "Fibras",
                unit: "g",
                color: "#64e879"
            },
            exercise: {
                label: "Gasto com exercícios",
                unit: "kcal",
                color: "#c7a5ff"
            }
        };

        function formatDate(date) {
            const [year, month, day] = date.split("-");
            return `${day}/${month}/${year}`;
        }

        function getPeriodData(period) {
            const end = new Date(currentDate() + "T12:00:00");
            const data = [];

            for (let i = period - 1; i >= 0; i--) {
                const date = new Date(end);
                date.setDate(date.getDate() - i);

                const key = localDateString(date);
                data.push({ date: key, totals: totalsForDate(key) });
            }

            return data;
        }

        function drawLineChart(canvas, values, labels, color, unit, options = {}) {
            if (!canvas) return;

            const ctx = canvas.getContext("2d");
            if (!ctx) return;

            const wrap = canvas.parentElement;
            const width = Math.max(260, Math.floor(wrap.clientWidth));
            const height = Math.max(180, Math.floor(wrap.clientHeight));
            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            canvas.style.width = "100%";
            canvas.style.height = "100%";

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, width, height);

            const left = 48;
            const right = 12;
            const top = 16;
            const bottom = 32;
            const plotW = width - left - right;
            const plotH = height - top - bottom;

            const positive = values.filter(v => Number.isFinite(v));
            const maxValue = Math.max(...positive, 1);
            const step = Math.pow(10, Math.floor(Math.log10(maxValue)));
            const topValue = Math.ceil(maxValue / (step / 2)) * (step / 2) || 1;

            ctx.font = "10px system-ui,sans-serif";
            ctx.lineWidth = 1;
            ctx.textAlign = "right";
            ctx.textBaseline = "middle";

            for (let i = 0; i <= 4; i++) {
                const value = topValue * i / 4;
                const y = top + plotH - plotH * i / 4;

                ctx.strokeStyle = "#2b372b";
                ctx.beginPath();
                ctx.moveTo(left, y);
                ctx.lineTo(width - right, y);
                ctx.stroke();

                ctx.fillStyle = "#9aa69a";
                ctx.fillText(fmt(value), left - 7, y);
            }

            const xAt = i => values.length <= 1
                ? left + plotW / 2
                : left + i / (values.length - 1) * plotW;

            const yAt = value =>
                top + plotH - value / topValue * plotH;

            if (values.length && values.some(v => Number.isFinite(v))) {
                ctx.beginPath();

                values.forEach((value, i) => {
                    const x = xAt(i);
                    const y = yAt(value);

                    if (i === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                });

                ctx.strokeStyle = color;
                ctx.lineWidth = 2.5;
                ctx.lineJoin = "round";
                ctx.lineCap = "round";
                ctx.stroke();

                values.forEach((value, i) => {
                    if (!Number.isFinite(value)) return;

                    ctx.beginPath();
                    ctx.arc(xAt(i), yAt(value), 3, 0, Math.PI * 2);
                    ctx.fillStyle = color;
                    ctx.fill();
                });
            } else {
                ctx.fillStyle = "#9aa69a";
                ctx.textAlign = "center";
                ctx.font = "12px system-ui,sans-serif";
                ctx.fillText(
                    options.emptyText || "Adicione registros para visualizar",
                    left + plotW / 2,
                    top + plotH / 2
                );
            }

            ctx.fillStyle = "#9aa69a";
            ctx.font = "10px system-ui,sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "top";

            const labelCount = Math.min(6, labels.length);

            for (let i = 0; i < labelCount; i++) {
                const index = labelCount <= 1
                    ? 0
                    : Math.round(i * (labels.length - 1) / (labelCount - 1));

                ctx.fillText(labels[index], xAt(index), top + plotH + 8);
            }
        }

        function drawEvolutionChart() {
            const period = Number($("chartPeriod").value) || 7;
            const metric = $("chartMetric").value;
            const config = chartMetrics[metric] || chartMetrics.calories;
            const data = getPeriodData(period);

            const values = data.map(p => n(p.totals[metric]));
            const labels = data.map(p => {
                const [, month, day] = p.date.split("-");
                return `${day}/${month}`;
            });

            drawLineChart(
                $("evolutionChart"),
                values,
                labels,
                config.color,
                config.unit,
                { emptyText: "Adicione registros para visualizar a evolução" }
            );

            const average = values.reduce((s, v) => s + v, 0) / values.length;
            const maximum = Math.max(...values, 0);
            const last = values[values.length - 1] || 0;

            $("chartSummary").innerHTML = `
    <div class="chart-stat">
      <div class="chart-stat-label">Média diária</div>
      <div class="chart-stat-value green">${fmt(average)} ${config.unit}</div>
    </div>
    <div class="chart-stat">
      <div class="chart-stat-label">Maior valor</div>
      <div class="chart-stat-value orange">${fmt(maximum)} ${config.unit}</div>
    </div>
    <div class="chart-stat">
      <div class="chart-stat-label">Data selecionada</div>
      <div class="chart-stat-value blue">${fmt(last)} ${config.unit}</div>
    </div>
  `;

            renderEvolutionTable();
        }

        function renderEvolutionTable() {
            const period = Number($("tablePeriod").value) || 10;
            const data = getPeriodData(period).reverse();

            const hasRecords = data.some(p => {
                const t = p.totals;
                return t.calories > 0 || t.protein > 0 || t.carbs > 0 ||
                    t.fat > 0 || t.fiber > 0 || t.exercise > 0;
            });

            $("chartEmpty").hidden = hasRecords;

            $("chartTableBody").innerHTML = data.map(p => `
    <tr>
      <td>${esc(formatDate(p.date))}</td>
      <td>${fmt(p.totals.calories, 0)} kcal</td>
      <td>${fmt(p.totals.protein)} g</td>
      <td>${fmt(p.totals.carbs)} g</td>
      <td>${fmt(p.totals.fat)} g</td>
      <td>${fmt(p.totals.fiber)} g</td>
      <td>${fmt(p.totals.exercise, 0)} kcal</td>
    </tr>
  `).join("");
        }

        /* =========================================
           EVOLUÇÃO CORPORAL
        ========================================= */

        function sortedMeasurements() {
            return [...state.bodyMeasurements].sort((a, b) =>
                a.date.localeCompare(b.date)
            );
        }

        function latestMeasurements() {
            return sortedMeasurements().reverse();
        }

        function average(values) {
            const valid = values.filter(v =>
                v != null && Number.isFinite(Number(v))
            );

            if (!valid.length) return null;

            return valid.reduce((sum, v) => sum + Number(v), 0) / valid.length;
        }

        function weekStart(dateString) {
            const date = new Date(dateString + "T12:00:00");
            const day = date.getDay();
            date.setDate(date.getDate() - ((day + 6) % 7));
            return localDateString(date);
        }

        function weekLabel(dateString) {
            const start = weekStart(dateString);
            const date = new Date(start + "T12:00:00");
            date.setDate(date.getDate() + 6);

            return `${formatDate(start)} – ${formatDate(localDateString(date))}`;
        }

        function renderBodySummary() {
            const target = $("bodySummary");
            const records = latestMeasurements();

            if (!records.length) {
                target.innerHTML =
                    '<div class="body-empty" style="grid-column:1/-1">Registre sua primeira medição para começar.</div>';
                return;
            }

            const latest = records[0];
            const latestWeekStart = weekStart(latest.date);

            const weekRecords = records.filter(x =>
                weekStart(x.date) === latestWeekStart
            );

            const previousWeekStart = localDateString(
                new Date(new Date(latestWeekStart + "T12:00:00").getTime() - 7 * 86400000)
            );

            const previousWeek = records.filter(x =>
                weekStart(x.date) === previousWeekStart
            );

            const currentAverage = average(weekRecords.map(x => x.weight));
            const previousAverage = average(previousWeek.map(x => x.weight));

            let weeklyChange = null;

            if (currentAverage != null && previousAverage != null) {
                weeklyChange = currentAverage - previousAverage;
            }

            const metrics = [
                ["Peso mais recente", latest.weight, "kg"],
                ["Média da semana", currentAverage, "kg"],
                ["Variação semanal", weeklyChange, "kg"],
                ["Gordura corporal", latest.fat, "%"],
                ["Braço", latest.arm, "cm"],
                ["Perna", latest.leg, "cm"],
                ["Cintura", latest.waist, "cm"],
                ["Registros", records.length, ""]
            ];

            target.innerHTML = metrics.map(([label, value, unit]) => `
    <div class="body-metric">
      <span>${label}</span>
      <strong>${value == null
                    ? "—"
                    : `${fmt(value)}${unit ? " " + unit : ""}`}</strong>
    </div>
  `).join("");
        }

        function renderWeightChart() {
            const weeks = Number($("bodyChartPeriod").value) || 12;
            const records = sortedMeasurements();
            const grouped = new Map();

            records.forEach(item => {
                const key = weekStart(item.date);

                if (!grouped.has(key)) grouped.set(key, []);
                grouped.get(key).push(item);
            });

            const latestDate = currentDate();
            const end = new Date(latestDate + "T12:00:00");
            const start = new Date(end);
            start.setDate(start.getDate() - (weeks * 7 - 1));

            const labels = [];
            const averages = [];

            for (let i = weeks - 1; i >= 0; i--) {
                const date = new Date(end);
                date.setDate(date.getDate() - i * 7);

                const key = weekStart(localDateString(date));
                const items = grouped.get(key) || [];
                const avg = average(items.map(x => x.weight));

                labels.push(formatDate(key).slice(0, 5));
                averages.push(avg);
            }

            const canvas = $("weightChart");
            drawLineChart(
                canvas,
                averages,
                labels,
                "#b9f66b",
                "kg",
                { emptyText: "Registre medições de peso" }
            );

            const valid = averages.filter(v => v != null);
            const first = valid.length ? valid[0] : null;
            const last = valid.length ? valid[valid.length - 1] : null;
            const difference = first != null && last != null
                ? last - first : null;

            $("weightChartSummary").innerHTML = `
    <div class="chart-stat">
      <div class="chart-stat-label">Semanas no período</div>
      <div class="chart-stat-value green">${weeks}</div>
    </div>
    <div class="chart-stat">
      <div class="chart-stat-label">Última média semanal</div>
      <div class="chart-stat-value blue">${last == null ? "—" : fmt(last) + " kg"}</div>
    </div>
    <div class="chart-stat">
      <div class="chart-stat-label">Diferença entre médias</div>
      <div class="chart-stat-value orange">${difference == null ? "—" : (difference > 0 ? "+" : "") + fmt(difference) + " kg"}</div>
    </div>
  `;
        }

        function renderBodyFatChart() {
            const records = sortedMeasurements().filter(x => x.fat != null);

            drawLineChart(
                $("bodyFatChart"),
                records.map(x => x.fat),
                records.map(x => formatDate(x.date).slice(0, 5)),
                "#ff9a55",
                "%",
                { emptyText: "Registre o percentual de gordura" }
            );
        }

        function renderBodyMeasureChart() {
            const metric = $("bodyMeasureMetric").value;
            const records = sortedMeasurements().filter(x => x[metric] != null);

            drawLineChart(
                $("bodyMeasureChart"),
                records.map(x => x[metric]),
                records.map(x => formatDate(x.date).slice(0, 5)),
                "#55d9ff",
                "cm",
                { emptyText: "Registre medidas corporais" }
            );
        }

        function renderBodyHistory() {
            const records = latestMeasurements();
            const target = $("bodyHistory");

            if (!records.length) {
                target.innerHTML =
                    '<div class="body-empty">Nenhuma medição registrada.</div>';
                return;
            }

            const grouped = new Map();

            records.forEach(item => {
                const key = weekStart(item.date);

                if (!grouped.has(key)) grouped.set(key, []);
                grouped.get(key).push(item);
            });

            target.innerHTML = [...grouped.entries()].map(([week, items]) => `
    <div class="body-week">
      <div class="body-week-header">
        <strong>Semana de ${formatDate(week)}</strong>
        <span class="muted">${items.length} registro(s)</span>
      </div>
      <div class="entry-list">
        ${items.map(item => `
          <div class="entry">
            <div class="entry-info">
              <strong>${formatDate(item.date)} · ${fmt(item.weight)} kg</strong>
              <small>
                ${item.fat == null ? "Gordura: —" : "Gordura: " + fmt(item.fat) + "%"}
                · ${item.arm == null ? "Braço: —" : "Braço: " + fmt(item.arm) + " cm"}
                · ${item.leg == null ? "Perna: —" : "Perna: " + fmt(item.leg) + " cm"}
                · ${item.waist == null ? "Cintura: —" : "Cintura: " + fmt(item.waist) + " cm"}
              </small>
            </div>
            <button class="btn danger small" type="button"
              data-remove-measurement="${esc(item.id)}">Excluir</button>
          </div>
        `).join("")}
      </div>
    </div>
  `).join("");
        }

        function renderBodyEvolution() {
            renderBodySummary();
            renderWeightChart();
            renderBodyFatChart();
            renderBodyMeasureChart();
            renderBodyHistory();
        }

        $("bodyForm").addEventListener("submit", event => {
            event.preventDefault();

            const date = $("bodyDate").value;
            const weight = Number($("bodyWeight").value);

            if (!date || !(weight >= 10 && weight <= 500)) {
                showToast("Informe uma data e um peso válidos.");
                return;
            }

            function optionalNumber(id) {
                const raw = $(id).value.trim();
                return raw === "" ? null : Number(raw);
            }

            const measurement = {
                id: makeId(),
                date,
                weight,
                fat: optionalNumber("bodyFat"),
                arm: optionalNumber("bodyArm"),
                leg: optionalNumber("bodyLeg"),
                waist: optionalNumber("bodyWaist"),
                createdAt: new Date().toISOString()
            };

            const optionalFields = [
                ["fat", 1, 70],
                ["arm", 1, 150],
                ["leg", 1, 200],
                ["waist", 1, 250]
            ];

            for (const [key, min, max] of optionalFields) {
                const value = measurement[key];

                if (value != null &&
                    (!Number.isFinite(value) || value < min || value > max)) {
                    showToast("Confira as medidas informadas.");
                    return;
                }
            }

            const previous = state.bodyMeasurements;

            // Uma medição por data: salva a nova no lugar da anterior.
            state.bodyMeasurements = state.bodyMeasurements.filter(
                x => x.date !== date
            );
            state.bodyMeasurements.push(measurement);

            if (!saveState()) {
                state.bodyMeasurements = previous;
                return;
            }

            $("bodyForm").reset();
            $("bodyDate").value = localDateString();

            renderBodyEvolution();
            showToast("Medição salva!");
        });

        function removeMeasurement(id) {
            const previous = state.bodyMeasurements;

            state.bodyMeasurements = state.bodyMeasurements.filter(
                x => x.id !== id
            );

            if (!saveState()) {
                state.bodyMeasurements = previous;
                return;
            }

            renderBodyEvolution();
            showToast("Medição removida.");
        }

        /* =========================================
           ATUALIZAÇÃO GERAL
        ========================================= */

        function renderAll() {
            renderFoodList();
            renderExerciseList();
            renderCustomFoods();
            renderDashboard();
            calculateMetabolism();
            drawEvolutionChart();
            renderBodyEvolution();
        }

        function changeDate(date) {
            $("selectedDate").value = date;
            cancelSelectedFood();
            renderAll();
        }

        $("chartMetric").addEventListener("change", drawEvolutionChart);
        $("chartPeriod").addEventListener("change", drawEvolutionChart);
        $("tablePeriod").addEventListener("change", renderEvolutionTable);

        $("bodyChartPeriod").addEventListener("change", renderWeightChart);
        $("bodyMeasureMetric").addEventListener("change", renderBodyMeasureChart);

        window.addEventListener("resize", () => {
            clearTimeout(chartResizeTimer);

            chartResizeTimer = setTimeout(() => {
                drawEvolutionChart();
                renderWeightChart();
                renderBodyFatChart();
                renderBodyMeasureChart();
            }, 120);
        });
        
        /*
        Progress bar e Posição y       
         */
         
window.addEventListener("scroll", () => {
  const posicaoY = window.scrollY;
  const Ytotal = document.documentElement.scrollHeight - window.innerHeight; 
  const pbar = document.getElementById('pbar');
  pbar.value = (posicaoY / Ytotal) * 100;
});

        
        


        /* =========================================
           NAVEGAÇÃO DE DATAS
        ========================================= */

        $("selectedDate").addEventListener("change", () => {
            if ($("selectedDate").value) {
                changeDate($("selectedDate").value);
            }
        });

        $("todayButton").addEventListener("click", () => {
            changeDate(localDateString());
        });

        $("previousDay").addEventListener("click", () => {
            const date = new Date(currentDate() + "T12:00:00");
            date.setDate(date.getDate() - 1);
            changeDate(localDateString(date));
        });

        $("nextDay").addEventListener("click", () => {
            const date = new Date(currentDate() + "T12:00:00");
            date.setDate(date.getDate() + 1);
            changeDate(localDateString(date));
        });

        /* =========================================
           EVENTOS DE EXCLUSÃO
        ========================================= */

        $("foodSearch").addEventListener("input", searchFoods);

        $("foodResults").addEventListener("click", event => {
            const button = event.target.closest("[data-food-id]");
            if (button) selectFood(button.dataset.foodId);
        });

        $("foodList").addEventListener("click", event => {
            const button = event.target.closest("[data-remove-food]");
            if (button) removeFood(button.dataset.removeFood);
        });

        $("exerciseList").addEventListener("click", event => {
            const button = event.target.closest("[data-remove-exercise]");
            if (button) removeExercise(button.dataset.removeExercise);
        });

        $("customFoodList").addEventListener("click", event => {
            const button = event.target.closest("[data-remove-custom]");
            if (button) removeCustomFood(button.dataset.removeCustom);
        });

        $("bodyHistory").addEventListener("click", event => {
            const button = event.target.closest("[data-remove-measurement]");
            if (button) removeMeasurement(button.dataset.removeMeasurement);
        });

        /* =========================================
           BACKUP E IMPORTAÇÃO
        ========================================= */

        $("exportData").addEventListener("click", () => {
            const backup = {
                app: "FitCalc",
                version: 3,
                exportedAt: new Date().toISOString(),
                data: state
            };

            const blob = new Blob(
                [JSON.stringify(backup, null, 2)],
                { type: "application/json" }
            );

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = "fitcalc-backup.json";
            document.body.appendChild(link);
            link.click();
            link.remove();

            setTimeout(() => URL.revokeObjectURL(url), 1000);
            showToast("Backup exportado!");
        });

        $("importDataButton").addEventListener("click", () => {
            $("importDataFile").click();
        });

        $("importDataFile").addEventListener("change", async event => {
            const file = event.target.files[0];
            if (!file) return;

            try {
                const parsed = JSON.parse(await file.text());
                const data = parsed.data || parsed;

                if (
                    !data ||
                    !Array.isArray(data.foods) ||
                    !Array.isArray(data.exercises) ||
                    !Array.isArray(data.customFoods) ||
                    !data.profile ||
                    !data.goals
                ) {
                    throw new Error("Formato de backup inválido");
                }

                if (!confirm(
                    "Importar o backup substituirá os dados atuais. Continuar?"
                )) {
                    return;
                }

                const previous = state;
                const fresh = initialState();

                state = {
                    ...fresh,
                    ...data,
                    version: 3,
                    foods: data.foods.map(x => ({
                        ...x,
                        date: dateFromEntry(x)
                    })),
                    exercises: data.exercises.map(x => ({
                        ...x,
                        date: dateFromEntry(x)
                    })),
                    customFoods: data.customFoods.map(x => ({
                        fiber: 0,
                        carbs: 0,
                        fat: 0,
                        ...x
                    })),
                    bodyMeasurements: Array.isArray(data.bodyMeasurements)
                        ? data.bodyMeasurements.map(normalizeMeasurement)
                            .filter(x => x.weight > 0)
                        : [],
                    profile: { ...fresh.profile, ...data.profile },
                    goals: { ...fresh.goals, ...data.goals }
                };

                if (!saveState()) {
                    state = previous;
                    return;
                }

                populateProfile();
                populateGoals();
                changeDate(localDateString());
                $("bodyDate").value = localDateString();
                searchFoods();

                showToast("Backup importado!");
            } catch (error) {
                console.error("Erro ao importar backup:", error);
                showToast("Não foi possível importar esse arquivo.");
            } finally {
                event.target.value = "";
            }
        });

        /* =========================================
           APAGAR DADOS
        ========================================= */

        $("clearData").addEventListener("click", () => {
            if (!confirm(
                "Apagar alimentos, exercícios, medições corporais, metas e cadastros? Exporte um backup antes, se precisar dos dados."
            )) {
                return;
            }

            const previous = state;
            state = initialState();

            if (!saveState()) {
                state = previous;
                return;
            }

            populateProfile();
            populateGoals();
            $("foodSearch").value = "";
            $("bodyDate").value = localDateString();

            changeDate(localDateString());
            searchFoods();

            showToast("Dados apagados.");
        });

        /* =========================================
           ANIMAÇÕES DE ENTRADA
        ========================================= */

        function initScrollAnimations() {
            const targets = document.querySelectorAll(
                ".hero .eyebrow, .hero h1, .hero p, .hero .actions, .section, footer .container"
            );

            const reduceMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            if (reduceMotion || !("IntersectionObserver" in window)) {
                targets.forEach(element => {
                    element.classList.add("is-visible");
                });
                return;
            }

            const observer = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.08,
                rootMargin: "0px 0px -35px 0px"
            });

            targets.forEach((element, index) => {
                element.classList.add("reveal");
                element.style.setProperty(
                    "--reveal-delay",
                    `${Math.min(index % 4, 3) * 65}ms`
                );
                observer.observe(element);
            });
        }

        /* =========================================
           INICIALIZAÇÃO
        ========================================= */

        function initialize() {
            $("selectedDate").value = localDateString();
            $("bodyDate").value = localDateString();

            populateProfile();
            populateGoals();
            searchFoods();
            renderAll();
            initScrollAnimations();
        }

        initialize();
