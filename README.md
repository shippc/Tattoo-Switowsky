# 🎨 Tattoo Switowsky

Website responsivo para um estúdio de tatuagem, desenvolvido como parte do meu portfólio de front-end. O projeto reúne uma apresentação do estúdio, galeria de referências, blog, vitrine de produtos e área de contato.

![Preview do Tattoo Switowsky](image/preview.png)

O site começou durante meus estudos de HTML e CSS. Na refatoração, revisei a estrutura semântica, os estilos e a apresentação da galeria e do blog.

---

## 🌐 Demonstração

[Acessar o Tattoo Switowsky](https://studioswitowsky-shippc.netlify.app/)

---

## ✨ Funcionalidades

- **Página inicial** — apresentação visual do estúdio com navegação entre seções.
- **Galeria** — cards de referências de tatuagem organizados em uma grade responsiva.
- **Visualização de imagens** — links para abrir as imagens da galeria.
- **Blog** — cards com categoria, data, descrição e links para páginas individuais.
- **Vitrine de produtos** — apresentação dos produtos do estúdio.
- **Contato** — seção com informações e opções de contato.
- **Responsividade** — layouts adaptados a celulares, tablets e desktops.
- **Acessibilidade** — textos alternativos, foco visível e respeito à preferência de movimento reduzido.
- **SEO básico** — estrutura semântica para as páginas.

---

## 🚀 Tecnologias

| Tecnologia | Uso |
| --- | --- |
| HTML5 | Estrutura das páginas e marcação semântica |
| CSS3 | Identidade visual, Grid, Flexbox e responsividade |

---

## 📂 Estrutura do projeto

```text
Tattoo-Switowsky/
├── blog/
│   ├── cuidados-pos-tatuagem.html
│   ├── como-escolher-estilo-tatuagem.html
│   └── preparacao-para-tatuagem.html
├── css/
│   └── style.css
├── image/
│   ├── preview.png
│   ├── blog/
│   │   └── blog-1.png
│   └── works/
│       ├── pexels-kevinbidwell-2183132.webp
│       ├── pexels-minimoy-35658333.webp
│       ├── pexels-kevinbidwell-2183131.webp
│       ├── pexels-brett-sayles-2186980.webp
│       ├── pexels-labskiii-12509427.webp
│       └── pexels-bertellifotografia-12802272.webp
├── index.html
└── README.md
```

A árvore destaca os arquivos da galeria e do blog. As demais imagens de apoio ficam em `image/`.

---

## 🖥️ Como executar

1. Baixe ou clone o repositório.
2. Abra `index.html` no navegador.

Também é possível usar a extensão Live Server no VS Code para recarregar a página durante o desenvolvimento.

O HTML principal referencia o CSS assim

```html
<link rel="stylesheet" href="css/style.css" />
```

Nas páginas dentro de `blog/`, o caminho do CSS é `../css/style.css`.

---

## 📝 Blog e galeria

O blog organiza artigos sobre cuidados após a tatuagem, escolha de estilos e preparação para uma sessão. Cada card aponta para um arquivo HTML em `blog/`.

As imagens da galeria são referências visuais. Para divulgar trabalhos próprios de um estúdio, utilize fotografias autorizadas dos trabalhos reais.

---

## 🎯 Objetivos de aprendizado

- Estruturar páginas com HTML semântico.
- Criar layouts responsivos com CSS Grid e Flexbox.
- Organizar os estilos CSS por seção.
- Melhorar a navegação e a acessibilidade.

---

## 👨‍💻 Autor

### Wilhan Mac'Arthur

Desenvolvedor Front-end e fundador da **Wilith Agency**.

- [Portfólio profissional](https://wilithagency.netlify.app/)
- [GitHub](https://github.com/shippc)
- [LinkedIn](https://www.linkedin.com/in/wilhanmacarthur/)

---

⭐ Se este projeto foi útil ou serviu de inspiração, considere deixar uma estrela no repositório.
