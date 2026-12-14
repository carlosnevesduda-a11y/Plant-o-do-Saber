const posts = [
  {
    title: "Onda de calor — 41,5 °C no Piauí",
    category: "Notícias de saúde",
    description: "Alerta do INMET, efeitos do calor no organismo e medidas de proteção.",
    date: "14/12/2026",
    url: "https://www.instagram.com/p/Dg7gakfDAcU/"
  },
  {
    title: "Lei da evidência científica",
    category: "Notícias de saúde",
    description: "Qualidade dos serviços de saúde e comprovação científica.",
    date: "13/12/2026",
    url: "https://www.instagram.com/p/Dg5Q0FWD9dj/"
  },
  {
    title: "Novos remédios para Alzheimer",
    category: "Doenças e ciência",
    description: "Donanemabe e lecanemabe: resultados de estudo brasileiro.",
    date: "12/12/2026",
    url: "https://www.instagram.com/p/Dg2z9r8jukZ/"
  },
  {
    title: "Máscara de LED — riscos",
    category: "Remédios e cuidados",
    description: "Cuidados e possíveis riscos para pele e olhos.",
    date: "12/12/2026",
    url: "https://www.instagram.com/p/Dg2m7kIDNYH/"
  },
  {
    title: "Plantão noturno e risco de câncer",
    category: "Doenças e ciência",
    description: "Trabalho noturno, classificação da IARC e relógio biológico.",
    date: "12/12/2026",
    url: "https://www.instagram.com/p/Dg2C5mBDMNz/"
  },
  {
    title: "Fumaça das queimadas em Santarém",
    category: "Notícias de saúde",
    description: "Poluição atmosférica e consequências para a saúde pública.",
    date: "10/12/2026",
    url: "https://www.instagram.com/p/DgyLZ4DjkM0/"
  },
  {
    title: "Por que a Benzetacil dói tanto",
    category: "Remédios e cuidados",
    description: "Cristais, viscosidade e fatores relacionados à dor.",
    date: "10/12/2026",
    url: "https://www.instagram.com/p/DgxzW4viTJ2/"
  },
  {
    title: "Caso documentado — recaída de cocaína",
    category: "Notícias de saúde",
    description: "Caso clínico publicado na revista Cureus.",
    date: "10/12/2026",
    url: "https://www.instagram.com/p/DgxgHENjwsx/"
  },
  {
    title: "Mounjaro — como funciona",
    category: "Remédios e cuidados",
    description: "Mecanismos de ação da tirzepatida e cuidados.",
    date: "07/12/2026",
    url: "https://www.instagram.com/p/DgqB20IE-z-/"
  },
  {
    title: "Beber pouca água — o que acontece no corpo",
    category: "Doenças e ciência",
    description: "Desidratação e alterações fisiológicas nos órgãos.",
    date: "06/12/2026",
    url: "https://www.instagram.com/p/DgmtwbAjmcI/"
  },
  {
    title: "3 erros comuns com remédios",
    category: "Remédios e cuidados",
    description: "Erros frequentes que interferem nos tratamentos.",
    date: "05/12/2026",
    url: "https://www.instagram.com/p/Dgk6jLvjsJW/"
  },
  {
    title: "Som que bloqueia a ansiedade",
    category: "Cérebro e hábitos",
    description: "Experiência sonora com tons harmônicos e respiração.",
    date: "13/12/2026",
    url: "https://www.instagram.com/reel/Dg5TM40zTC3/"
  },
  {
    title: "Anna Nery — 212 anos",
    category: "Notícias de saúde",
    description: "História e contribuição para a Enfermagem brasileira.",
    date: "13/12/2026",
    url: "https://www.instagram.com/reel/Dg5OCZIhgkF/"
  },
  {
    title: "Seu cérebro se lava enquanto você dorme",
    category: "Cérebro e hábitos",
    description: "Estudos sobre a dinâmica de fluidos cerebrais durante o sono.",
    date: "13/12/2026",
    url: "https://www.instagram.com/reel/Dg48BDZBbpC/"
  },
  {
    title: "Cogumelos e psilocibina nas universidades",
    category: "Doenças e ciência",
    description: "Pesquisas científicas, resultados, limitações e riscos.",
    date: "12/12/2026",
    url: "https://www.instagram.com/reel/Dg2bNcZBQ_g/"
  },
  {
    title: "Acordou no automático? Neuroplasticidade",
    category: "Cérebro e hábitos",
    description: "Hábitos cotidianos e neuroplasticidade.",
    date: "12/12/2026",
    url: "https://www.instagram.com/reel/Dg2PrpghMVB/"
  },
  {
    title: "Vacinação contra HPV ampliada",
    category: "Notícias de saúde",
    description: "Atualização sobre a vacinação contra HPV em grupos específicos.",
    date: "10/12/2026",
    url: "https://www.instagram.com/reel/Dgx8IZQh6g1/"
  }
];
let activeFilter = "Todos";
const grid = document.getElementById("contentGrid");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");
function renderPosts() {
  const search = searchInput.value
    .trim()
    .toLocaleLowerCase("pt-BR");
  const filtered = posts.filter(post => {
    const matchesCategory =
      activeFilter === "Todos" ||
      post.category === activeFilter;
    const matchesSearch =
      post.title.toLocaleLowerCase("pt-BR").includes(search) ||
      post.description.toLocaleLowerCase("pt-BR").includes(search);
    return matchesCategory && matchesSearch;
  });
  grid.innerHTML = filtered.map(post => `
    <article class="content-card">
      <span class="category">${post.category}</span>
      <h3>${post.title}</h3>
      <p>${post.description}</p>
      <div class="card-footer">
        <small>${post.date}</small>
        <a href="${post.url}"
          target="_blank"
          rel="noopener noreferrer">
          Ver publicação ↗
        </a>
      </div>
    </article>
  `).join("");
  emptyMessage.hidden = filtered.length !== 0;
}
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")
      ?.classList.remove("active");
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderPosts();
  });
});
searchInput.addEventListener("input", renderPosts);
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");
menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Fechar menu" : "Abrir menu"
  );
});
navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
document.getElementById("year").textContent =
  new Date().getFullYear();
renderPosts();
